import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const source=fs.readFileSync(process.argv[2]||new URL("../index.html",import.meta.url),"utf8");
const local=new Map();
const store={getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)};
const extract=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);assert(i>=0&&j>i,a);return source.slice(i,j)};
function boot(storage=store){
 const context=vm.createContext({localStorage:storage});
 vm.runInContext('const KEY="ponnu-neetpg-v2";\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function reactionVariants"),context);
 return code=>vm.runInContext(code,context);
}
let run=boot();
const subjects=JSON.parse(run("JSON.stringify(SUBJECT_ROAST_DECKS)"));
const decks=JSON.parse(run("JSON.stringify(STUDY_REACTION_DECKS)"));
const fin=JSON.parse(source.match(/const completionRoasts=(\[[^\n]+\]);/)[1]);
const lines=[...Object.values(subjects).flat(),...Object.values(decks).flat(),...fin.flatMap(t=>[...t.titles,...t.lines])];
assert.equal(Object.keys(subjects).length,19);
assert.equal(new Set(lines).size,lines.length,"all active roast/reaction lines distinct");
// Preserve historical lines that were shown before this release.
const key="ponnu-neetpg-v2:reaction-history:study-feedback-tease";
const legacy=decks.tease.at(-1);local.set(key,JSON.stringify([legacy]));
for(const [subject,deck] of Object.entries(subjects)){
 const drawn=new Set();
 for(let i=0;i<deck.length;i++){
  const line=run("selectStudyReaction('tease',"+JSON.stringify(subject)+")");
  assert(deck.includes(line));assert(!drawn.has(line));drawn.add(line);
  if(i===0)run=boot(); // fresh runtime, same persistent storage
 }
 assert.equal(drawn.size,deck.length);
}
const general=new Set();
for(let i=0;i<decks.tease.length-1;i++){
 const line=run("selectStudyReaction('tease','Physiology')");
 assert(decks.tease.includes(line));assert(!general.has(line)&&line!==legacy);general.add(line);
}
assert.equal(run("selectStudyReaction('tease','Physiology')"),"");
run=boot();assert.equal(run("selectStudyReaction('tease','Physiology')"),"");
// Other categories do not consume subject/general history.
for(const mood of ["sideeye","rescue","pleased","streak","fire","comeback"]){
 const deck=decks[mood],got=[];
 for(let i=0;i<deck.length;i++)got.push(run("selectStudyReaction("+JSON.stringify(mood)+",'Physiology')"));
 assert.equal(new Set(got).size,deck.length);
 assert(got.every(x=>deck.includes(x)));
 assert.equal(run("selectStudyReaction("+JSON.stringify(mood)+",'Physiology')"),"");
}
for(const tier of fin)for(const [type,deck] of [["title",tier.titles],["line",tier.lines]]){
 const expr="takeUnseenReaction("+JSON.stringify("finish-"+type+"-"+tier.min)+","+JSON.stringify(deck)+")";
 const got=deck.map(()=>run(expr));assert.equal(new Set(got).size,deck.length);
 run=boot();assert.equal(run(expr),"");
}
const blocked=boot({getItem(){throw Error("blocked")},setItem(){throw Error("blocked")}});
assert.equal(blocked("takeUnseenReaction('x',['only'])"),"only");
assert.equal(blocked("takeUnseenReaction('x',['only'])"),"");
const topicLocal=new Map();
const chapters=JSON.parse(run("JSON.stringify(TOPIC_ROAST_DECKS)"));
const chapterLines=Object.values(chapters).flatMap(x=>Object.values(x).flat());
assert.equal(new Set([...lines,...chapterLines]).size,lines.length+chapterLines.length);
let topicRun=boot({getItem:k=>topicLocal.get(k)||null,setItem:(k,v)=>topicLocal.set(k,v)});
for(const [subject,topics] of Object.entries(chapters))for(const [topic,deck] of Object.entries(topics)){
 const expr="selectStudyReaction('tease',"+JSON.stringify(subject)+","+JSON.stringify(topic)+")";
 const got=deck.map(()=>topicRun(expr));
 assert.equal(new Set(got).size,deck.length);
 assert(got.every(x=>deck.includes(x)),subject+" / "+topic);
 topicRun=boot({getItem:k=>topicLocal.get(k)||null,setItem:(k,v)=>topicLocal.set(k,v)});
 assert(!deck.includes(topicRun(expr)), "exhausted chapter cannot recycle");
}

assert.equal(source.includes('message:selectQuestionReaction(feedbackMood,x,i,practiceChapter(x))'),true);
const blueprint=JSON.parse(source.match(/const TOPIC_BLUEPRINT=(\[[^\n]+\]);/)[1]);
assert.equal(Object.keys(chapters).length,19);
for(const {subject,topics} of blueprint)for(const topic of topics)assert(chapters[subject]?.[topic]?.length>=5,subject+" / "+topic+" must retain at least five distinct lines");
for (const alias of ["General anatomy","Embryology"]) {
 const session=boot({getItem:()=>null,setItem:()=>{}});
 assert(chapters.Anatomy["General anatomy and embryology"].includes(session("selectStudyReaction('tease','Anatomy',"+JSON.stringify(alias)+")")));
}
const noTease=boot({getItem:()=>null,setItem:()=>{}});
assert(decks.rescue.includes(noTease("selectStudyReaction('rescue','Anatomy','Upper limb')")));
console.log("TOPIC PASS",JSON.stringify({subjects:Object.keys(chapters).length,chapters:Object.values(chapters).reduce((n,x)=>n+Object.keys(x).length,0),chapterLines:chapterLines.length,globalUnique:lines.length+chapterLines.length}));
assert.equal(source.includes("||tier.titles[0]"),false);
assert.equal(source.includes("||tier.lines[0]"),false);
for(const match of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(match[1].trim())new Function(match[1]);
console.log("PASS",JSON.stringify({subjects:Object.keys(subjects).length,subjectRoasts:Object.values(subjects).flat().length,allActive:lines.length,unique:new Set(lines).size,legacyHistory:true,reload:true,exhaustion:true,categorySeparation:true,storageBlockedSession:true,inlineSyntax:true}));

const awareLocal=new Map(), awareStore={getItem:k=>awareLocal.get(k)||null,setItem:(k,v)=>awareLocal.set(k,v)};
let aware=boot(awareStore);
const sample={id:"jo1-test",s:"Dermatology",q:"A patient has mechanic’s hands and inflammatory myopathy. Which antibody is associated?",o:["Anti-Mi-2","Anti-SRP","Anti-histidyl tRNA synthetase (Jo-1)","Anti-type VII collagen"],a:2};
const expr=(m,q,i,c="Autoimmune blistering and connective tissue disease")=>"selectQuestionReaction("+[m,q,i,c].map(JSON.stringify).join(",")+")";
const draw=(m,q=sample,i=3,c)=>aware(expr(m,q,i,c));
const first=draw("tease");
assert(first.includes("Mechanic's hands")&&first.includes("Anti-type VII collagen")&&first.includes("Anti-histidyl tRNA synthetase (Jo-1)"),first);
const seen=new Set([first]);
aware=boot(awareStore);
for(let i=1;i<23;i++){const line=draw("tease");assert(line&&line.includes(sample.o[3])&&line.includes(sample.o[2]),line);assert(!seen.has(line));seen.add(line);}
assert.equal(seen.size,23);
assert.equal(draw("tease"),"");
aware=boot(awareStore);assert.equal(draw("tease"),"");
const swapped={...sample,id:"same-pair",o:[sample.o[3],sample.o[2],sample.o[0],sample.o[1]],a:1};
assert.equal(draw("tease",swapped,0),"","same pair with shuffled choices must not recycle");
const other=draw("tease",sample,1);assert(other.includes("Anti-SRP")&&other.includes(sample.o[2]));
const neg={...sample,id:"negative",q:"Which is NOT associated with mechanic's hands?"};
const negativeStore=new Map();let isolated=boot({getItem:k=>negativeStore.get(k)||null,setItem:(k,v)=>negativeStore.set(k,v)});
const negativeLine=isolated(expr("tease",neg,3));assert(negativeLine&&!negativeLine.includes("Mechanic's hands"));
const reverse={...sample,a:3};
const reverseLine=isolated(expr("tease",reverse,2));assert(!reverseLine.includes("workshop maari"));
const rescue=draw("rescue");assert(rescue.includes(sample.o[3])&&rescue.includes(sample.o[2]));assert(!rescue.includes("workshop"));
assert.equal(aware("answerFeedbackMood('tease',5,1)"),"rescue");
assert.equal(aware("answerFeedbackMood('tease',5,4)"),"tease");
assert.equal(aware("answerFeedbackMood('fire',5,5)"),"fire");
assert.equal(aware("studyCatStep({correct:0,wrong:2,best:0},false).mood"),"rescue");
const harshCase={...sample,q:"A case involving sexual assault; identify the keyed option."};
assert(aware(expr("tease",harshCase,3,"Violence and sexual offences")).includes(sample.o[2]));
const long={...sample,o:["🧬".repeat(150),"a".repeat(140),"same ".repeat(30)+"right","same ".repeat(30)+"wrong"],a:2};
const longLine=draw("tease",long,3);assert(longLine.includes("Option D")&&longLine.includes("Option C")&&longLine.includes("…")&&longLine.length<400);
assert.equal(draw("tease",{...sample,o:[]},3),"");
assert.equal(draw("tease",sample,2),"");
assert.equal(draw("tease",sample,9),"");
const invalid={...sample,o:[null,"valid","right","wrong"]};
assert.equal(draw("tease",invalid,0),"");
const htmlSample={...sample,q:"A question",o:["a","b","correct","<img onerror=alert(1)>"],a:2};
const htmlLine=draw("tease",htmlSample,3);assert(htmlLine.includes("<img onerror=alert(1)>"));
const render=vm.createContext({});
vm.runInContext(source.match(/const esc=s=>String\(s\)\.replace\([^\n]+?;\n/)[0]+extract("const STUDY_REACTION_DECKS=","function renderPracticeFeedback"),render);
const rendered=vm.runInContext("renderStudyReaction({mood:'tease',message:"+JSON.stringify(htmlLine)+"},false)",render);
assert(rendered.includes("&lt;img")&&!rendered.includes("<img"));
const corrupt=boot({getItem:()=>"{broken",setItem:()=>{}});assert(corrupt(expr("tease",sample,3)));
const noStore=boot({getItem(){throw Error("blocked")},setItem(){throw Error("blocked")}});let blockedSeen=new Set();for(let i=0;i<23;i++){let line=noStore(expr("tease",sample,3));assert(line&&!blockedSeen.has(line));blockedSeen.add(line)}assert.equal(noStore(expr("tease",sample,3)),"");
const recentLocal=new Map(), recentStorage={getItem:k=>recentLocal.get(k)||null,setItem:(k,v)=>recentLocal.set(k,v)};
let rotation=boot(recentStorage),last=[];
for(let i=0;i<50;i++){
 let q={id:"q"+i,s:"Medicine",q:"Which option is best?",o:["Wrong "+i,"Right "+i,"other","fourth"],a:1};
 let line=rotation(expr("tease",q,0));assert(line.includes("Wrong "+i)&&line.includes("Right "+i));
 let ring=JSON.parse(recentLocal.get("ponnu-neetpg-v2:answer-aware-recent-v1")),id=ring.at(-1);assert(!last.includes(id),"recent template repeated");last=[...last,id].slice(-8);if(i%3===0)rotation=boot(recentStorage);
}
for(const mood of ["pleased","streak","fire","comeback"])assert(decks[mood].includes(isolated(expr(mood,sample,2))));
console.log("ANSWER-AWARE PASS",JSON.stringify({actualOptionPair:true,focusedHook:true,negativeStem:true,shuffle:true,distinctDistractors:true,pairExhaustion:23,reload:true,storageBlocked:true,corruptStorage:true,htmlEscaping:true,longOptions:true,sensitiveCase:true,lowScore:true,recentTemplateRotation:50,correctUnchanged:true}));

const flow=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext('const KEY="test-flow";\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function fmtTime"),flow);
vm.runInContext("const pool="+JSON.stringify([sample,{...sample,id:"next"}])+";"+"let answered=false,chosen=null,index=0,startedAt=1,timerInt=null,session=0,runAnswered=0,runCorrect=0;\nconst saved={attempts:{},reviewCards:{},mistakes:[]},revisionRunMistakes=new Map(),catReactionState={correct:0,wrong:0,best:0};\nconst day={mcqs:0},options={children:Array.from({length:4},()=>({disabled:false,marks:[],classList:{add(x){this.owner.marks.push(x)}}}))},nextBtn={};\nfor(const b of options.children)b.classList.owner=b;\nlet feedback=[],writes=0;\nfunction current(){return pool[index]} function clearPracticeCountdown(){} function plannerDay(){return day}\nfunction persist(){writes++} function $(id){return id===\"options\"?options:nextBtn}\nfunction practiceChapter(){return \"Autoimmune blistering and connective tissue disease\"}\nfunction renderPracticeFeedback(q,i,reaction){feedback.push({id:q.id,i,reaction})}",flow);
vm.runInContext("answer(3); answer(3);",flow);
const outcome=JSON.parse(vm.runInContext("JSON.stringify({runAnswered,runCorrect,session,writes,mcqs:day.mcqs,feedback,marks:options.children.map(b=>b.marks),mistakes:saved.mistakes})",flow));
assert.equal(outcome.runAnswered,1);assert.equal(outcome.runCorrect,0);assert.equal(outcome.session,1);assert.equal(outcome.writes,1);assert.equal(outcome.mcqs,1);assert.equal(outcome.feedback.length,1);assert(outcome.feedback[0].reaction.message.includes(sample.o[3]));assert.deepEqual(outcome.marks,[[],[],["correct"],["wrong"]]);assert.deepEqual(outcome.mistakes,[sample.id]);
vm.runInContext("index=1; answered=false; answer(2);",flow);
assert.equal(vm.runInContext("runAnswered",flow),2);assert.equal(vm.runInContext("runCorrect",flow),1);assert.equal(vm.runInContext("feedback[1].reaction.mood",flow),"comeback");
console.log("ANSWER FLOW PASS (mock DOM)",JSON.stringify({wrongAndCorrectFeedback:true,doubleTapSingleCount:true,correctWrongHighlight:true,progressWrite:true}));
