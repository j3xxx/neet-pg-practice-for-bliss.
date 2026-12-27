import importlib.util, pathlib, tempfile, unittest, json
from unittest.mock import patch
from urllib.error import HTTPError
spec=importlib.util.spec_from_file_location("hq",pathlib.Path(__file__).with_name("agent-hq.py"))
hq=importlib.util.module_from_spec(spec); spec.loader.exec_module(hq)
X="\n".join(label+": "+" ".join(["synthetic"]*16) for label in hq.EXPLANATION_STANDARD["sections"])
W=[("Fixture rationale "+str(i)+" makes a distinct test string without asserting any actual medical concept or fact.") for i in range(3)]
class Fake:
    calls=0
    def discover(self): pass
    def call(self,prompt,prefer_reverse=False):
        self.calls+=1
        if self.calls in (1,4):
            return [dict(q=f"Example synthetic question number {self.calls}-{i}?",o=["one","two","three","four"],a=i%4,x=X,w=W) for i in range(5)],"mock"
        rows=json.loads(prompt[prompt.index("[{"):])
        return [dict(id=q["id"],answer=((int(q["id"].split("-")[-1])-1)%5)%4,verdict="flag" if q["id"].endswith("-2") else "pass",rationale="Synthetic review",reference_hint="not verified") for q in rows],"mock"
class Tests(unittest.TestCase):
    def test_explanation_gate(self):
        self.assertEqual(hq.explanation_issues(X,W),[])
        self.assertTrue(hq.explanation_issues("Too brief",W))
        self.assertTrue(hq.explanation_issues(X,["short"]*3))
        self.assertTrue(hq.explanation_issues(X,[W[0]]*3))
    def test_pipeline(self):
        with tempfile.TemporaryDirectory() as d,patch.object(hq,"OUT",pathlib.Path(d)):
            hq.pipeline(Fake(),"1-1",set())
            r=json.loads((pathlib.Path(d)/"report.json").read_text())
            self.assertEqual((r["generated"],r["screened"],r["flagged"]),(10,9,1))
            self.assertFalse(r["medical_approval"])
            qs=json.loads((pathlib.Path(d)/"drafts.json").read_text())["questions"]
            self.assertTrue(all(q["e"]==["NEET PG","INI-CET"] and q["medical_review_status"]=="pending" for q in qs))
    def test_partial(self):
        class Fail(Fake):
            def call(self,prompt,prefer_reverse=False):
                if self.calls==1: raise hq.Blocked("mock outage")
                return super().call(prompt,prefer_reverse)
        with tempfile.TemporaryDirectory() as d,patch.object(hq,"OUT",pathlib.Path(d)):
            with self.assertRaises(hq.Blocked): hq.pipeline(Fail(),"1-1",set())
            r=json.loads((pathlib.Path(d)/"report.json").read_text())
            self.assertEqual((r["generated"],r["unreviewed"]),(5,5))
    def test_quota_no_retry(self):
        c=hq.Gemini("mock"); c.available=list(hq.MODELS)
        with patch.object(hq,"api",side_effect=HTTPError("https://example.test",429,"quota",None,None)):
            with self.assertRaises(hq.Blocked): c.call("test")
        self.assertEqual(c.calls,1)
    def test_404_fallback(self):
        c=hq.Gemini("mock"); c.available=list(hq.MODELS)
        response={"candidates":[{"finishReason":"STOP","content":{"parts":[{"text":"[]"}]}}]}
        with patch.object(hq,"api",side_effect=[HTTPError("https://example.test",404,"missing",None,None),response]):
            self.assertEqual(c.call("test"),([],hq.MODELS[1]))
    def test_timeout_bound(self):
        c=hq.Gemini("mock"); c.available=list(hq.MODELS)
        with patch.object(hq,"api",side_effect=TimeoutError),patch.object(hq.time,"sleep"):
            with self.assertRaises(hq.Blocked): c.call("test")
        self.assertEqual(c.calls,2)
    def test_numeric_false_pass(self):
        v=dict(answer=0,verdict="pass",rationale="The calculation is inconsistent, closest option.")
        q=dict(q="Calculate the result",o=["27.3%","15%","10%","20%"],a=0)
        self.assertEqual(hq.screening_reasons(q,v,v),["review_rationale_uncertainty","numeric_options_require_independent_calculation"])
    def test_confounded_direction_false_pass(self):
        v=dict(answer=0,verdict="pass",rationale="Reviewer agrees.")
        q=dict(q="What is the causal role?",o=["Toward the null","Away from the null","No bias","Other"],a=0)
        self.assertEqual(hq.screening_reasons(q,v,v),["causal_direction_requires_independent_premise_check"])
    def test_absolute_threshold_claim(self):
        v=dict(answer=0,verdict="pass",rationale="Reviewer agrees.")
        q=dict(q="What is the inevitable effect of lowering the cutoff?",o=["Increase PPV","Decrease PPV","No effect","Other"],a=0)
        self.assertEqual(hq.screening_reasons(q,v,v),["absolute_or_threshold_claim_requires_independent_check"])
    def test_inventory_and_selection(self):
        with tempfile.TemporaryDirectory() as d:
            root=pathlib.Path(d); (root/"batches").mkdir();(root/"staging").mkdir()
            (root/"topic-map.json").write_text(json.dumps({"subjects":[{"subject":"Anatomy","topics":["Upper limb","General anatomy and embryology"]},{"subject":"Physiology","topics":["Nerve and muscle"]}]}))
            (root/"manifest.json").write_text(json.dumps({"batches":[{"path":"question-bank/batches/example.json"}]}))
            a=dict(id="a1",s="Anatomy",t="Upper limb",q="A unique registered question")
            duplicate=dict(a,id="a2")
            unmapped=dict(a,id="a3",t="Alias",q="A question with an unmapped alias")
            (root/"batches/example.json").write_text(json.dumps({"questions":[a,duplicate,unmapped]}))
            b=dict(id="b1",s="Physiology",t="Nerve and muscle",q="A staged screened candidate")
            c=dict(id="b2",s="Anatomy",t="General anatomy and embryology",q="A staged flagged candidate")
            (root/"staging/agent-hq-1-1.json").write_text(json.dumps({"kind":"agent-hq-artifact-v1","drafts":{"questions":[b,c]},"screening_decisions":{"b1":[],"b2":["flag"]}}))
            stems,counts,unmapped=hq.inventory(root)
            self.assertEqual(len(stems),4); self.assertEqual(unmapped,1)
            self.assertEqual(counts[("Anatomy","Upper limb")],1)
            self.assertEqual(counts[("Physiology","Nerve and muscle")],1)
            self.assertEqual(hq.choose_topic(counts,"1-1"),("Anatomy","General anatomy and embryology"))
    def test_non_psm_pipeline(self):
        with tempfile.TemporaryDirectory() as d,patch.object(hq,"OUT",pathlib.Path(d)):
            hq.pipeline(Fake(),"1-1",set(),"Physiology","Nerve and muscle",{"method":"test"})
            batch=json.loads((pathlib.Path(d)/"drafts.json").read_text())
            self.assertEqual((batch["subject"],batch["topic"]),("Physiology","Nerve and muscle"))
            self.assertTrue(all(q["s"]=="Physiology" and q["t"]=="Nerve and muscle" and "Park" not in q["source_reference"] for q in batch["questions"]))
    def test_malformed_review(self):
        with self.assertRaises(hq.Blocked): hq.review_index([{"id":"fake"}],[{"id":"real"}])
if __name__=="__main__": unittest.main()
