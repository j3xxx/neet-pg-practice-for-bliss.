#!/usr/bin/env python3
"""Read-only intake preview. External text stays in memory; no bank mutations."""
import argparse
import collections
import csv
import hashlib
import json
import pathlib
import re
import unicodedata
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATASET = "budecosystem/medmcqa"
def norm(v):
    return " ".join(re.sub(r"[\W_]+", " ", unicodedata.normalize("NFKC", str(v or "")).casefold()).split())
def digest(v):
    return hashlib.sha256(v.encode("utf-8")).hexdigest()
def read(p):
    return json.loads(p.read_text(encoding="utf-8"))
def taxonomy():
    subjects = read(ROOT/"question-bank/topic-map.json")["subjects"]
    lookup = {norm(s["subject"]):s["subject"] for s in subjects}
    aliases = {"anesthesia":"Anaesthesia","orthopedics":"Orthopaedics","pediatrics":"Paediatrics",
       "skin":"Dermatology","social preventive medicine":"Community Medicine","preventive social medicine":"Community Medicine",
       "preventive and social medicine":"Community Medicine","psm":"Community Medicine","forensic medicine fm":"Forensic Medicine",
       "gynaecology obstetrics":"Obstetrics & Gynaecology","obstetrics and gynecology":"Obstetrics & Gynaecology",
       "obstetrics gynecology":"Obstetrics & Gynaecology","obstetrics gynaecology":"Obstetrics & Gynaecology",
       "obstetrics and gynecology o g":"Obstetrics & Gynaecology"}
    lookup.update(aliases)
    topics={(s["subject"],norm(t)):t for s in subjects for t in s["topics"]}
    topic_alias={"embryology":"General anatomy and embryology","general anatomy":"General anatomy and embryology",
                 "biostatistics":"Biostatistics and screening","kidney":"Nephrology and electrolyte disorders"}
    scoped={("Anatomy",k):v for k,v in topic_alias.items() if k in ("embryology","general anatomy")}
    scoped.update({("Community Medicine","biostatistics"):topic_alias["biostatistics"],("Medicine","kidney"):topic_alias["kidney"]})
    topics.update(scoped)
    return lookup,topics
def existing_index():
    manifest=read(ROOT/"question-bank/manifest.json")
    records=[]
    for b in manifest["batches"]:
        if not re.fullmatch(r"question-bank/batches/[a-z0-9-]+\.json",b["path"]):
            raise ValueError("Invalid manifest path")
        qs=read(ROOT/b["path"])["questions"]
        if len(qs)!=b["question_count"]: raise ValueError("Manifest count mismatch")
        records.extend(qs)
    registered=len(records)
    for f in sorted((ROOT/"question-bank/staging").glob("*.json")):
        v=read(f)
        if isinstance(v,dict) and isinstance(v.get("questions"),list):
            records.extend(v["questions"])
    lookup,topics=taxonomy()
    coverage=collections.Counter()
    for q in records[:registered]:
        subject=lookup.get(norm(q.get("s")))
        topic=topics.get((subject,norm(q.get("t"))))
        if topic: coverage[(subject,topic)]+=1
    return {digest(norm(q["q"])) for q in records if isinstance(q,dict) and q.get("q")}, coverage, registered,len(records)-registered
def rows_local(file):
    with file.open(encoding="utf-8-sig",newline="") as f:
        if file.suffix.lower()==".csv":
            yield from csv.DictReader(f)
        else:
            for line in f:
                if line.strip(): yield json.loads(line)
def remote_rows(limit):
    # HF viewer ClassLabel is zero-based; verify feature names before reading any rows.
    for start in range(0,limit,100):
        query=urllib.parse.urlencode({"dataset":DATASET,"config":"default","split":"train","offset":start,"length":min(100,limit-start)})
        url="https://datasets-server.huggingface.co/rows?"+query
        req=urllib.request.Request(url,headers={"User-Agent":"BLISS-intake-preview/1.0","Accept":"application/json"})
        with urllib.request.urlopen(req,timeout=30) as response:
            raw=response.read(8*1024*1024+1)
            if len(raw)>8*1024*1024: raise ValueError("Response size exceeds limit")
            page=json.loads(raw)
        cop=next((x.get("type",{}) for x in page["features"] if x.get("name")=="cop"),{})
        if cop.get("names")!=["a","b","c","d"]: raise ValueError("Unverified answer label encoding")
        for item in page["rows"]:
            yield item["row"]
        if len(page["rows"])<min(100,limit-start): break
def preview(rows, base, existing, coverage, lookup, topics):
    counts=collections.Counter()
    subjects=collections.Counter()
    mapped=collections.Counter()
    unmapped=collections.Counter()
    seen=set()
    ids=set()
    for r in rows:
        counts["scanned"]+=1
        if not isinstance(r,dict):
            counts["malformed"]+=1;continue
        if norm(r.get("choice_type")) not in {"single","single choice"}:
            counts["non_single"]+=1;continue
        q=r.get("question")
        opts=[r.get(k) for k in ("opa","opb","opc","opd")]
        a=r.get("cop")
        if isinstance(a,str) and re.fullmatch(r"[0-4]",a):a=int(a)
        if type(a) is not int or not 0<=a-base<=3:
            counts["invalid_answer"]+=1;continue
        if not isinstance(q,str) or len(norm(q))<10 or any(not isinstance(o,str) or not norm(o) for o in opts) or len(set(map(norm,opts)))!=4:
            counts["malformed"]+=1;continue
        if re.search(r"\b(?:neet\s*ug|aipmt|aiims\s*ug|undergraduate|see (?:the )?(?:image|figure)|shown (?:in|below)|image based|recall based|memory based)\b",norm(q)):
            counts["scope_or_image_flag"]+=1;continue
        subject=lookup.get(norm(r.get("subject_name")))
        if not subject:
            counts["unsupported_subject"]+=1;continue
        stem=digest(norm(q))
        source_id=r.get("id")
        if not isinstance(source_id,str) or not source_id.strip():
            counts["missing_id"]+=1;continue
        if stem in existing or stem in seen or source_id in ids:
            counts["exact_duplicate"]+=1;continue
        seen.add(stem);ids.add(source_id)
        counts["structural_candidates"]+=1
        subjects[subject]+=1
        if not isinstance(r.get("exp"),str) or len(r["exp"].strip())<30:counts["missing_or_short_explanation"]+=1
        topic=topics.get((subject,norm(r.get("topic_name"))))
        if topic:mapped[(subject,topic)]+=1
        else:unmapped[subject]+=1
    return {"counts":dict(counts),"subject_candidates":dict(sorted(subjects.items())),
        "mapped_candidates":[{"subject":s,"topic":t,"count":n,"registered_exact_topic_count":coverage.get((s,t),0),"gap_to_100":max(0,100-coverage.get((s,t),0))} for (s,t),n in sorted(mapped.items())],
        "unmapped_by_subject":dict(sorted(unmapped.items())),
        "rights_cleared":0,"imported":0,
        "limitations":["Structural candidates are not rights-cleared or medically validated.","Dataset labels do not establish exam provenance or accuracy.","All candidates require four-option rationales, semantic and embedded-pool deduplication, source review and topic confirmation.","Exact topic coverage is registered JSON only; does not include all aliases, staging or live-app totals."]}
def main():
    p=argparse.ArgumentParser()
    source=p.add_mutually_exclusive_group(required=True)
    source.add_argument("--input",type=pathlib.Path,help="MedMCQA-shaped local JSONL or CSV")
    source.add_argument("--remote-preview",type=int,choices=range(1,1001),metavar="1..1000")
    p.add_argument("--answer-base",type=int,choices=[0,1])
    p.add_argument("--out",type=pathlib.Path,required=True)
    args=p.parse_args()
    if args.input and args.answer_base is None:p.error("Local files require an explicit answer-index base, 0 or 1")
    if args.remote_preview and args.answer_base is not None:p.error("Remote answer base verified from feature metadata")
    out=args.out.resolve()
    if out.is_relative_to(ROOT/"question-bank"):p.error("Write preview outside question-bank")
    lookup,topics=taxonomy()
    existing,coverage,registered,staged=existing_index()
    rows=rows_local(args.input) if args.input else remote_rows(args.remote_preview)
    result=preview(rows,args.answer_base if args.input else 0,existing,coverage,lookup,topics)
    result.update({"source":args.input.name if args.input else DATASET+"/train prefix sample","registered_records_checked":registered,"staged_records_checked":staged,"answer_base":args.answer_base if args.input else 0})
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_text(json.dumps(result,indent=2)+"\n",encoding="utf-8")
    print(json.dumps(result,indent=2))
if __name__=="__main__":main()
