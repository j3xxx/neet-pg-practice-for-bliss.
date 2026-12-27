import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
const root=path.resolve(import.meta.dirname,"..");
const read=p=>fs.readFileSync(path.resolve(root,p),"utf8");
const source=read("index.html");
const blueprint=JSON.parse(read("question-bank/topic-map.json")).subjects;
const extract=(s,a,b)=>{const start=s.indexOf(a),end=s.indexOf(b,start);assert(start>=0&&end>start,a);return s.slice(start,end)};
const get=(s,name,next)=>extract(s,"function "+name,"function "+next);
async function load(s){
 const elements=new Map();
 const context=vm.createContext({console,fetchPracticeJSON:async p=>JSON.parse(read(p)),$:id=>elements.get(id)||null,updateTopicOptions(){},renderTopicOverview(){},view:"none",practiceSetKey:null,practiceFetchPaused:false,practiceBankLoadState:"loading"});
 vm.runInContext([
 extract(s,"let bank=[","const KEY="),
 extract(s,"const TOPIC_BLUEPRINT=","function renderTopicBrowser"),
 get(s,"isVerifiedMockQuestion","mockQuestionsForSubject"),
 extract(s,"const reviewedPracticeDuplicatePairs=","const PRACTICE_RETRY_WAIT_BUDGET_MS"),
 extract(s,"async function loadRemoteQuestionBank()","fillSubjects();updateStats();renderQuestion();loadRemoteQuestionBank();"),
 get(s,"filterPracticeRows","matchingPracticeQuestions"),
 get(s,"practiceRotationKey","resetPracticeRun"),
 'const saved={practiceSeen:{},attempts:{}}; globalThis.inspect=()=>({bank,duplicatePracticeIds,playable:collapseReviewedPracticeSelection(bank.filter(q=>!duplicatePracticeIds.has(String(q.id)))),blueprint:TOPIC_BLUEPRINT,loadState:practiceBankLoadState});'
 ].join("\n"),context);
 await vm.runInContext("loadRemoteQuestionBank()",context);
 return {context,info:context.inspect(),run:code=>vm.runInContext(code,context)};
}
const result=await load(source);
const {run,info}=result;
assert.equal(info.loadState,"ready");
assert.deepEqual(JSON.parse(JSON.stringify(info.blueprint)),blueprint);
assert.equal(blueprint.length,19);
const filters=(subject,topic="all",exam="all",difficulty="all",search="")=>({subject,exam,difficulty,topic,search});
const filter=(...args)=>run("filterPracticeQuestions("+JSON.stringify(filters(...args))+")");
const counts={};
for(const {subject,topics} of blueprint){
 const all=filter(subject);
 const raw=run("filterPracticeRows("+JSON.stringify(filters(subject))+")");
 const opts=run("availablePracticeTopics(filterPracticeRows("+JSON.stringify(filters(subject))+"),"+JSON.stringify(subject)+")");
 assert.equal(new Set(opts.map(x=>x.toLowerCase())).size,opts.length);
 const chapterIds=new Set(opts.flatMap(t=>filter(subject,t).map(q=>String(q.id))));
 for(const q of all)assert(chapterIds.has(String(q.id)),subject+" missing "+q.id);
 for(const t of topics)assert(filter(subject,t).every(q=>q.s===subject),subject+" cross-subject leak");
 counts[subject]={playable:all.length,chapters:opts.length,canonical:topics.map(t=>[t,filter(subject,t).length]),rawRows:raw.length};
}
const renal=filter("Physiology","Renal physiology and acid-base");
const renalExpected=run('collapseReviewedPracticeSelection(filterPracticeRows({subject:"Physiology",exam:"all",difficulty:"all",topic:"all",search:""}).filter(q=>["renal physiology and acid base","renal physiology","acid base physiology"].includes(topicKey(q.t))))');
assert.deepEqual(Array.from(renal,q=>String(q.id)),Array.from(renalExpected,q=>String(q.id)));
assert.equal(filter("Physiology","Renal Physiology").length,renal.length);
assert.equal(filter("Physiology","Acid-Base Physiology").length,renal.length);
assert.equal(counts.Physiology.chapters,10);
assert.equal(run('restoredPracticeTopic(bank,"Physiology","Renal Physiology",availablePracticeTopics(bank,"Physiology"))'),"Renal physiology and acid-base");
assert.equal(run('restoredPracticeTopic([],"Physiology","Renal Physiology",[])'),"Renal physiology and acid-base");
assert.equal(run('restoredPracticeTopic(bank,"Anatomy","General anatomy and embryology",availablePracticeTopics(bank,"Anatomy"))'),"General anatomy and embryology");
assert.equal(filter("Anatomy","General anatomy and embryology").length,filter("Anatomy","General anatomy").length+filter("Anatomy","Embryology").length);
const [a,b,c]=renal.slice(0,3).map(q=>String(q.id));
const canonical="physiology|neet pg|all|renal physiology and acid-base|";
const seen={"physiology|neet pg|all|renal physiology|":[a],"physiology|neet pg|all|acid-base physiology|":[b],"physiology|neet pg|hard|renal physiology|":[c]};
run("saved.practiceSeen="+JSON.stringify(seen));
const remaining=run("unseenPracticeQuestions(filterPracticeQuestions("+JSON.stringify(filters("Physiology","Renal physiology and acid-base"))+"),"+JSON.stringify(canonical)+")").map(q=>String(q.id));
assert(!remaining.includes(a)&&!remaining.includes(b)&&remaining.includes(c));
assert.deepEqual(JSON.parse(run("JSON.stringify(saved.practiceSeen)")),seen);
const mockIds=info.playable.filter(q=>run("isVerifiedMockQuestion("+JSON.stringify(q)+")")).map(q=>String(q.id));
if(process.argv[2]){
 const baseline=await load(fs.readFileSync(process.argv[2],"utf8"));
 assert.deepEqual(JSON.parse(JSON.stringify(info.bank)),JSON.parse(JSON.stringify(baseline.info.bank)),"loaded question rows changed");
 assert.deepEqual(Array.from(info.playable,q=>String(q.id)),Array.from(baseline.info.playable,q=>String(q.id)),"playable IDs changed");
 assert.deepEqual(Array.from(mockIds),Array.from(baseline.info.playable.filter(q=>baseline.run("isVerifiedMockQuestion("+JSON.stringify(q)+")")),q=>String(q.id)),"mock eligibility changed");
 console.log("Baseline rows and playable IDs identical.");
}
console.log(JSON.stringify({bankRows:info.bank.length,playable:info.playable.length,renal:renal.length,verifiedMocks:mockIds.length,counts},null,2));
