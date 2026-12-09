#!/usr/bin/env python3
"""Build practice PDFs and a deterministic author queue from registered question data."""
import argparse
import hashlib
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from pypdf import PdfReader

ROOT = Path(__file__).resolve().parents[1]
FONT = Path("/usr/share/fonts/truetype/dejavu")
def read(rel):
    return json.loads((ROOT / rel).read_text(encoding="utf-8"))
def norm(value):
    return " ".join(unicodedata.normalize("NFKC", value or "").casefold().split())
def stem_key(value):
    return " ".join(re.sub(r"[^\w]+", " ", norm(value), flags=re.UNICODE).split())
def slug(value):
    return re.sub(r"[^a-z0-9]+", "-", norm(value)).strip("-") or "topic"
def eligible(q):
    return (q.get("permission_verified") is True and
            (q.get("source_type"), q.get("rights_status")) in {
              ("original", "original"), ("licensed", "licensed"),
              ("open_license", "open_license_verified"), ("public_domain", "public_domain_verified")
            } and q.get("publication_status") in {"draft", "published"} and
            q.get("medical_review_status") in {"pending", "approved"} and
            q.get("question_type") != "image_based" and not q.get("image_url"))
def inventory():
    manifest = read("question-bank/manifest.json")
    blueprint = read("question-bank/topic-map.json")
    canonical = {(norm(s["subject"]), norm(t)): (s["subject"], t)
                 for s in blueprint["subjects"] for t in s["topics"]}
    groups, subgroups = defaultdict(list), defaultdict(list)
    seen, ids, unmapped = set(), set(), defaultdict(int)
    excluded = 0
    aliases = {"abdominal anatomy": "Abdomen and pelvis", "pelvis and perineum": "Abdomen and pelvis",
               "cardiovascular embryology": "General anatomy and embryology",
               "cubital fossa": "Upper limb", "shoulder muscles": "Upper limb", "rotator cuff": "Upper limb"}
    for entry in manifest["batches"]:
        rel = entry["path"]
        if not re.fullmatch(r"question-bank/batches/[a-z0-9-]+\.json", rel):
            raise ValueError("Invalid shard path: " + rel)
        batch = read(rel)
        if len(batch["questions"]) != entry["question_count"]:
            raise ValueError("Manifest count mismatch: " + rel)
        for q in batch["questions"]:
            if not eligible(q):
                excluded += 1
                continue
            key = stem_key(q["q"])
            if key in seen or q["id"] in ids:
                raise ValueError("Duplicate eligible question: " + q["id"])
            seen.add(key)
            ids.add(q["id"])
            subject = q["s"]
            rawtopic = q["t"]
            subgroups[(subject, rawtopic)].append(q)
            chapter = None
            for name in (rawtopic, entry.get("topic", ""), batch.get("topic", "")):
                candidate = aliases.get(norm(name), name) if subject == "Anatomy" else name
                chapter = canonical.get((norm(subject), norm(candidate)))
                if chapter:
                    break
            if chapter:
                groups[chapter].append(q)
            else:
                unmapped[(subject,rawtopic)] += 1
    return canonical, groups, subgroups, unmapped, excluded

def write_pdf(questions, subject, topic, output):
    pdfmetrics.registerFont(TTFont("Body", str(FONT / "DejaVuSans.ttf")))
    pdfmetrics.registerFont(TTFont("BoldBody", str(FONT / "DejaVuSans-Bold.ttf")))
    ink, muted, accent = colors.HexColor("#182638"), colors.HexColor("#536477"), colors.HexColor("#14685e")
    styles = {
        "title": ParagraphStyle("title", fontName="BoldBody", fontSize=25, leading=31, textColor=ink, spaceAfter=12),
        "sub": ParagraphStyle("sub", fontName="BoldBody", fontSize=12, leading=17, textColor=accent, spaceAfter=8),
        "meta": ParagraphStyle("meta", fontName="Body", fontSize=8, leading=12, textColor=muted, spaceAfter=6, splitLongWords=True),
        "question": ParagraphStyle("question", fontName="BoldBody", fontSize=11, leading=16, textColor=ink, spaceBefore=8, spaceAfter=8),
        "option": ParagraphStyle("option", fontName="Body", fontSize=10, leading=15, textColor=ink, leftIndent=8, spaceAfter=4),
        "answer": ParagraphStyle("answer", fontName="BoldBody", fontSize=10, leading=15, textColor=accent, spaceBefore=8, spaceAfter=5),
        "reason": ParagraphStyle("reason", fontName="Body", fontSize=9, leading=14, textColor=ink, spaceAfter=5),
    }
    def p(text, style):
        return Paragraph(escape(str(text)), styles[style])
    def footer(canvas, doc):
        width, height = A4
        canvas.setFont("Body", 8)
        canvas.setFillColor(muted)
        canvas.drawString(42, height-26, "PONNU'S PRACTICE STUDIO  /  NEET PG & INI-CET")
        canvas.setStrokeColor(colors.HexColor("#d4dce2"))
        canvas.line(42, 36, width-42, 36)
        canvas.drawString(42, 23, "Supplementary practice | not a verified mock")
        canvas.drawRightString(width-42, 23, str(doc.page))
    story = [p(subject, "sub"), p(topic, "title"),
             p(f"{len(questions)} MCQs | Four options and full answer rationales", "sub"),
             p("Supplementary study material. Draft questions have not received qualified medical approval. Source references and review status are recorded below each question. Not a past-paper collection or a verified mock.", "meta"), Spacer(1, 12)]
    for i, q in enumerate(questions, 1):
        opts=q["o"]; ans=q["a"]; wrong=iter(q["w"])
        if len(opts)!=4 or type(ans) is not int or not 0<=ans<4 or len(q["w"])!=3:
            raise ValueError("Invalid question shape: "+q["id"])
        letters="ABCD"
        block=[p(f"Q{i:03d}. {q['q']}", "question")]
        block.extend(p(f"{letters[j]}. {o}", "option") for j,o in enumerate(opts))
        block.append(p(f"Answer Q{i:03d}: {letters[ans]}. {opts[ans]}", "answer"))
        for j in range(4):
            explanation=q["x"] if j==ans else next(wrong)
            block.append(p(f"{letters[j]} {'(correct)' if j==ans else '(incorrect)'}: {explanation}", "reason"))
        block.append(p(f"ID: {q['id']} | Review: {q['medical_review_status']} | Source: {q['source_reference']}", "meta"))
        story.extend([KeepTogether(block), Spacer(1, 9)])
    output.parent.mkdir(parents=True, exist_ok=True)
    SimpleDocTemplate(str(output), pagesize=A4, leftMargin=42, rightMargin=42, topMargin=45, bottomMargin=48,
                      title=f"{subject} - {topic}", author="Ponnu's Practice Studio").build(story,onFirstPage=footer,onLaterPages=footer)
    reader=PdfReader(str(output))
    alltext=" ".join(" ".join((page.extract_text() or "").split()) for page in reader.pages)
    for i,q in enumerate(questions,1):
        if f"Q{i:03d}." not in alltext or q["id"] not in alltext:
            raise ValueError("PDF verification missing question: "+q["id"])
    for i,q in enumerate(questions,1):
        marker=f"Answer Q{i:03d}: {'ABCD'[q['a']]}. "
        if alltext.count(marker)!=1:
            raise ValueError("PDF answer marker mismatch: "+q["id"])
    return {"pages":len(reader.pages),"questions":len(questions),"sha256":hashlib.sha256(output.read_bytes()).hexdigest()}

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--out", type=Path, required=True)
    p.add_argument("--subject")
    p.add_argument("--topic")
    p.add_argument("--all-ready", action="store_true")
    p.add_argument("--allow-partial", action="store_true")
    p.add_argument("--target", type=int, default=100, choices=range(1,101), metavar="1..100")
    args=p.parse_args()
    canonical, groups, subgroups, unmapped, excluded=inventory()
    args.out.mkdir(parents=True,exist_ok=True)
    queue=[{"subject":s,"topic":t,"eligible":len(groups[(s,t)]),"needed":max(0,100-len(groups[(s,t)]))}
           for s,t in canonical.values()]
    queue.sort(key=lambda x:(-x["needed"],x["subject"],x["topic"]))
    coverage={"scope":"registered, rights-eligible, text-based questions only; unmapped topics not assumed absent; not live-site counts",
              "target_per_blueprint_topic":100,"chapters":queue,
              "unmapped":[{"subject":s,"topic":t,"count":n} for (s,t),n in sorted(unmapped.items())],
              "excluded":excluded}
    (args.out/"coverage-queue.json").write_text(json.dumps(coverage,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    exports=[]
    if bool(args.subject)!=bool(args.topic) or (args.all_ready and args.subject):
        p.error("Specify both subject and topic, or --all-ready")
    selected=[]
    if args.subject:
        pair=(norm(args.subject),norm(args.topic))
        chapter=canonical.get(pair)
        if chapter:
            selected=[(chapter,groups[chapter])]
        else:
            selected=[(k,v) for k,v in subgroups.items() if (norm(k[0]),norm(k[1]))==pair]
        if not selected:
            p.error("No matching eligible topic")
    elif args.all_ready:
        selected=[(k,v) for k,v in sorted(groups.items()) if len(v)>=args.target]
    for (subject,topic),qs in selected:
        if len(qs)<args.target and not args.allow_partial:
            raise ValueError(f"{subject} / {topic}: only {len(qs)} eligible, requested {args.target}")
        qs=qs[:args.target]
        if not qs:
            raise ValueError("No eligible questions")
        name=f"{slug(subject)}--{slug(topic)}--{len(qs)}.pdf"
        output=args.out/name
        exports.append({"subject":subject,"topic":topic,"file":name,**write_pdf(qs,subject,topic,output)})
        print("Exported",name,exports[-1]["pages"],"pages")
    if (args.subject or args.all_ready) and not exports:
        raise ValueError("No PDFs met the requested threshold")
    (args.out/"export-index.json").write_text(json.dumps(exports,indent=2)+"\n",encoding="utf-8")
    print("Coverage:",len(queue),"blueprint topics;",len(exports),"PDFs;",excluded,"excluded records")
if __name__=="__main__":
    main()
