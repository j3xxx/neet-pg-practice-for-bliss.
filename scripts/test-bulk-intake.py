import importlib.util
from pathlib import Path
spec=importlib.util.spec_from_file_location("intake",Path(__file__).with_name("bulk-intake.py"))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
lookup,topics=m.taxonomy()
def row(i,**kw):
    r={"id":str(i),"question":"Synthetic fixture distinct question "+str(i),"opa":"alpha","opb":"beta","opc":"gamma","opd":"delta","cop":1,"choice_type":"single","exp":"Synthetic explanatory text for offline testing only.","subject_name":"Anesthesia","topic_name":"Airway management"}
    r.update(kw);return r
rows=[row(1),row(2,subject_name="Social & Preventive Medicine",topic_name="Biostatistics"),row(3,choice_type="multi"),row(4,cop=0),row(5,opd="alpha"),row(6,subject_name="Dental"),row(7,question="See image below to identify the structure"),row(8,exp=None),row(9,question=row(1)["question"]),row(10,topic_name=None),row(11,question="Synthetic existing question number eleven")]
r=m.preview(rows,1,{m.digest(m.norm(rows[-1]["question"]))},{},lookup,topics)
assert r["counts"]=={"scanned":11,"structural_candidates":4,"non_single":1,"invalid_answer":1,"malformed":1,"unsupported_subject":1,"scope_or_image_flag":1,"missing_or_short_explanation":1,"exact_duplicate":2},r
assert r["subject_candidates"]=={"Anaesthesia":3,"Community Medicine":1}
assert r["unmapped_by_subject"]=={"Anaesthesia":1}
assert r["imported"]==0 and r["rights_cleared"]==0
assert m.preview([row(12,cop=0),row(13,cop=4)],0,set(),{},lookup,topics)["counts"]["structural_candidates"]==1
assert "Synthetic fixture" not in str(r)
print("PASS: answer bases, subject aliases, missing explanations, unsupported rows, exact duplicates, aggregate-only output and rights gate")
