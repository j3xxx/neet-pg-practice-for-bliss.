import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const source=fs.readFileSync(process.argv[2]||new URL("../index.html",import.meta.url),"utf8");
const extract=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);assert(i>=0&&j>i,a);return source.slice(i,j)};
const KEY="ponnu-neetpg-v2",LANG_KEY=KEY+":roast-language-count-v5";
const storage=(values=new Map())=>({getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,v)});
function boot(store=storage()){
 const context=vm.createContext({localStorage:store});
 vm.runInContext('const KEY='+JSON.stringify(KEY)+';\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function fmtTime"),context);
 return code=>vm.runInContext(code,context);
}
const draw=(run,q,i,mood="tease",chapter=q.t)=>run("selectQuestionReaction("+[mood,q,i,chapter].map(JSON.stringify).join(",")+")");
const run=boot(),records=JSON.parse(run("JSON.stringify(CURATED_ROASTS_V7)"));
const subjects=new Set(records.map(r=>r.subject));
assert.equal(subjects.size,19);
const registeredPaths=["question-bank/batches/draft-ent-uploaded-otology-batch-01-20261230.json","question-bank/batches/draft-ent-uploaded-otology-batch-02-20261230.json","question-bank/batches/draft-ent-uploaded-otology-batch-03-20261230.json","question-bank/batches/draft-ent-uploaded-otology-batch-04-20261230.json","question-bank/batches/draft-ent-uploaded-otology-batch-05-20261230.json","question-bank/batches/draft-ent-ear-audiology-20261230.json","question-bank/batches/draft-ophthalmology-lens-revision-20261228.json","question-bank/batches/draft-ophthalmology-revision-emb-20261228.json","question-bank/batches/draft-ophthalmology-revision-surgery-20261228.json","question-bank/batches/draft-ophthalmology-pyqconcept-lens-20261228.json","question-bank/batches/draft-ophthalmology-pyqconcept-anatomy-20261228.json","question-bank/batches/draft-ent-nose-pharynx-20261230.json","question-bank/batches/draft-anatomy-head-neck-pdf-024.json","question-bank/batches/draft-anatomy-neuroanatomy-pdf-021.json","question-bank/batches/draft-physiology-priority-hard-20261227-membrane.json","question-bank/batches/draft-physiology-priority-hard-20261227-adrenal-repro.json","question-bank/batches/draft-physiology-priority-hard-20261227-renal-tubular.json","question-bank/batches/draft-autogen-pilot-chatgpt-respiratory-20261209-screened.json","question-bank/batches/draft-owner177-surgery-20261209.json","question-bank/batches/draft-owner177-obstetrics-gynaecology-20261209.json","question-bank/batches/draft-owner177-paediatrics-20261209.json","question-bank/batches/draft-owner177-psychiatry-20261209.json","question-bank/batches/draft-owner177-forensic-medicine-20261209.json","question-bank/batches/draft-dermatology-extended-2-20261230.json","question-bank/batches/draft-dermatology-extended-3-20261230.json","question-bank/batches/draft-owner177-pathology-20261209.json","question-bank/batches/draft-owner177-pharmacology-20261209.json","question-bank/batches/draft-owner177-microbiology-20261209.json","question-bank/batches/draft-owner177-medicine-20261209.json","question-bank/batches/draft-community-epidemiology-005.json","question-bank/batches/draft-community-screening-007.json","question-bank/batches/draft-anatomy-upper-limb-owner-pdf-20261209-a.json","question-bank/batches/draft-anatomy-cv-embryology-pdf-029.json","question-bank/batches/draft-physiology-cardiovascular-pdf-020.json","question-bank/batches/draft-physiology-renal-hard-20261226.json","question-bank/batches/draft-owner-pdf-rotator-cuff-20261209-e.json"];
let questions;
if(process.env.ROAST_QA_FIXTURES)questions=JSON.parse(fs.readFileSync(process.env.ROAST_QA_FIXTURES,"utf8"));
else{
 const manifest=JSON.parse(fs.readFileSync(new URL("../question-bank/manifest.json",import.meta.url),"utf8"));
 const registered=new Set(manifest.batches.map(b=>b.path));
 questions=[];
 const start=source.indexOf("let bank=["),tail=source.indexOf("bank.push(...supplementaryDraftBank008",start),end=source.indexOf("\n",tail);assert(start>=0&&tail>start&&end>tail);
 questions.push(...vm.runInNewContext(source.slice(start,end)+"\nbank"));
 for(const path of registeredPaths){
  assert(registered.has(path),path+" must be registered");
  const batch=JSON.parse(fs.readFileSync(new URL("../"+path,import.meta.url),"utf8"));
  questions.push(...(Array.isArray(batch)?batch:batch.questions));
 }
}
const lookup=new Map(questions.map(q=>[String(q.id),q]));
const pairKeys=new Set(),lines=new Set();
for(const r of records){
 const q=lookup.get(String(r.id));
 assert(q,"missing source id "+r.id);assert.equal(q.s,r.subject);assert.equal(q.o[q.a],r.right);
 const wrongIndex=q.o.indexOf(r.wrong);assert(wrongIndex>=0&&wrongIndex!==q.a);
 const key=JSON.stringify([String(r.id),r.subject,r.wrong,r.right]);assert(!pairKeys.has(key));pairKeys.add(key);
 for(const [lang,start] of [["en",0],["ml",1]]){
  const line=r[lang];assert.equal(run("validShortRoastV7("+JSON.stringify(line)+")"),true,line);
  assert(!lines.has(line.toLowerCase()));lines.add(line.toLowerCase());
  for(const opt of [r.wrong,r.right])if(opt.split(/\s+/).length>=5)assert(!line.toLowerCase().includes(opt.toLowerCase()),"full option copied");
  const test=boot(storage(new Map([[LANG_KEY,String(start)]])));
  assert.equal(draw(test,q,wrongIndex),line,JSON.stringify({id:r.id,lang,wrong:r.wrong}));
 }
}
const values=new Map(),store=storage(values);let rotating=boot(store);
const served=new Set(),langs=[];
const cycleCount=Math.floor(records.length/10)*10;
for(let i=0;i<cycleCount;i++){
 const r=records[i],q=lookup.get(String(r.id)),count=rotating("roastLanguageCount()");
 const lang=rotating("ROAST_LANGUAGE_SCHEDULE_V5["+count+"%10]");
 const line=draw(rotating,q,q.o.indexOf(r.wrong),i%3===0?"rescue":"tease");
 assert.equal(line,r[lang]);assert(!served.has(line));served.add(line);langs.push(lang);
 if(i%5===0)rotating=boot(store);
}
assert.equal(langs.filter(l=>l==="en").length,cycleCount*0.6);assert.equal(langs.filter(l=>l==="ml").length,cycleCount*0.4);
const sample=lookup.get("ent-20261230-phar-002"),otosclerosis=lookup.get("ent-otology-original-057");
assert(sample&&otosclerosis);
const mastoiditis=lookup.get("ent-otology-original-060");assert(mastoiditis);
for(let i=0;i<mastoiditis.o.length;i++)if(i!==mastoiditis.a){const r=records.find(r=>r.id===mastoiditis.id&&r.wrong===mastoiditis.o[i]);assert(r,"missing mastoiditis wrong choice");assert.equal(draw(boot(),mastoiditis,i),r.en);assert.equal(draw(boot(storage(new Map([[LANG_KEY,"1"]]))),mastoiditis,i),r.ml);}
const sampleWrong=sample.o.indexOf("Staphylococcus aureus");
const screenRecord=records.find(r=>r.id==="ent-otology-original-057"&&r.wrong.startsWith("Type C"));
assert(screenRecord);const screenWrong=otosclerosis.o.indexOf(screenRecord.wrong);
const fresh=boot();assert.equal(draw(fresh,otosclerosis,screenWrong),screenRecord.en);
assert.equal(draw(fresh,otosclerosis,screenWrong),screenRecord.ml);
assert.equal(draw(fresh,otosclerosis,screenWrong),"");
assert.equal(fresh("roastLanguageCount()"),2);
const shifted={...otosclerosis,o:[otosclerosis.o[otosclerosis.a],otosclerosis.o[screenWrong],"other","fourth"],a:0};
assert.equal(draw(boot(),shifted,1),screenRecord.en);
const changed={...otosclerosis,o:[...otosclerosis.o]};changed.o[screenWrong]="Modified answer";
assert.equal(draw(boot(),changed,screenWrong),"");
const wrongKey={...otosclerosis,a:screenWrong};assert.equal(draw(boot(),wrongKey,otosclerosis.a),"");
assert.equal(draw(boot(),{...otosclerosis,id:"no-curated-joke",practiceRoast:"This is a generic motivational filler."},screenWrong),"");
assert.equal(draw(boot(),{...otosclerosis,q:"A case involving sexual assault"},screenWrong),"");
assert.equal(draw(boot(),otosclerosis,99),"");
const blocked=boot({getItem(){throw Error("blocked")},setItem(){throw Error("blocked")}});
assert.equal(draw(blocked,otosclerosis,screenWrong),screenRecord.en);
assert.equal(draw(blocked,otosclerosis,screenWrong),screenRecord.ml);
assert.equal(draw(blocked,otosclerosis,screenWrong),"");
const correct=boot();assert(draw(correct,otosclerosis,otosclerosis.a,"pleased"));assert.equal(correct("roastLanguageCount()"),0);
const render=vm.createContext({document:{addEventListener(){}}});
vm.runInContext(source.match(/const esc=s=>String\(s\)\.replace\([^\n]+?;\n/)[0]+extract("const STUDY_REACTION_DECKS=","function renderPracticeFeedback"),render);
assert.equal(vm.runInContext("renderStudyReaction({mood:'tease',message:''},false)",render),"");
const rendered=vm.runInContext("renderStudyReaction({mood:'tease',message:"+JSON.stringify(screenRecord.en)+"},false)",render);
assert(rendered.includes(screenRecord.en));
const completion=JSON.parse(source.match(/const completionRoasts=(\[[^\n]+\]);/)[1]);
for(const tier of completion)for(const [type,deck] of [["title",tier.titles],["line",tier.lines]]){
 const e="takeUnseenReaction("+JSON.stringify("finish-"+type+"-"+tier.min)+","+JSON.stringify(deck)+")";
 const got=deck.map(()=>run(e));assert.equal(new Set(got).size,deck.length);assert.equal(run(e),"");
}
assert.equal(run("answerFeedbackMood('tease',5,1)"),"rescue");
for(const marker of ["ANSWER_ROAST_FORMS_V6","ANSWER_CLUE_FORMS_V6","ROAST_GENERAL_V4","existingEnglishRoast"])assert(!source.includes(marker),marker);
for(const match of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(match[1].trim())new Function(match[1]);
console.log("CURATED ROAST PASS",JSON.stringify({subjects:subjects.size,questions:new Set(records.map(r=>String(r.id))).size,pairs:records.length,punchlines:lines.size,english:cycleCount*0.6,manglish:cycleCount*0.4,allPairsMatched:true,screenshot:true,mastoiditisAllDistractors:true,shuffle:true,changedOptionsSuppressed:true,noGenericFallback:true,repeatAndReload:true,sensitiveSuppressed:true,lengthChecked:true,correctAndCompletion:true,inlineSyntax:true}));
const flow=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext('const KEY="test-flow";\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function fmtTime"),flow);
vm.runInContext("const pool="+JSON.stringify([sample,{...sample,id:"next"}])+";"+"let answered=false,chosen=null,index=0,startedAt=1,timerInt=null,session=0,runAnswered=0,runCorrect=0;\nconst saved={attempts:{},reviewCards:{},mistakes:[]},revisionRunMistakes=new Map(),catReactionState={correct:0,wrong:0,best:0};\nconst day={mcqs:0},options={children:Array.from({length:4},()=>({disabled:false,marks:[],classList:{add(x){this.owner.marks.push(x)}}}))},nextBtn={};\nfor(const b of options.children)b.classList.owner=b;\nlet feedback=[],writes=0;\nfunction current(){return pool[index]} function clearPracticeCountdown(){} function plannerDay(){return day}\nfunction persist(){writes++} function $(id){return id===\"options\"?options:nextBtn}\nfunction practiceChapter(){return \"Autoimmune blistering and connective tissue disease\"}\nfunction renderPracticeFeedback(q,i,reaction){feedback.push({id:q.id,i,reaction})}",flow);
vm.runInContext("answer(1); answer(1);",flow);
const outcome=JSON.parse(vm.runInContext("JSON.stringify({runAnswered,runCorrect,session,writes,mcqs:day.mcqs,feedback,marks:options.children.map(b=>b.marks),mistakes:saved.mistakes})",flow));
assert.equal(outcome.runAnswered,1);assert.equal(outcome.runCorrect,0);assert.equal(outcome.session,1);assert.equal(outcome.writes,1);assert.equal(outcome.mcqs,1);assert.equal(outcome.feedback.length,1);assert.equal(outcome.feedback[0].reaction.message,records.find(r=>r.id===sample.id&&r.wrong===sample.o[1]).en);assert.deepEqual(outcome.marks,[[],["wrong"],[],["correct"]]);assert.deepEqual(outcome.mistakes,[sample.id]);
vm.runInContext("index=1; answered=false; answer(3);",flow);
assert.equal(vm.runInContext("runAnswered",flow),2);assert.equal(vm.runInContext("runCorrect",flow),1);assert.equal(vm.runInContext("feedback[1].reaction.mood",flow),"comeback");
console.log("ANSWER FLOW PASS (mock DOM)",JSON.stringify({wrongAndCorrectFeedback:true,doubleTapSingleCount:true,correctWrongHighlight:true,progressWrite:true}));
