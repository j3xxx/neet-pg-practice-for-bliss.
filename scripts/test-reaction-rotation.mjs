import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const source=fs.readFileSync(process.argv[2]||new URL("../index.html",import.meta.url),"utf8");
const extract=(a,b)=>{const i=source.indexOf(a),j=source.indexOf(b,i);assert(i>=0&&j>i,a);return source.slice(i,j)};
const local=new Map(), store={getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)};
function boot(storage=store){
 const context=vm.createContext({localStorage:storage});
 vm.runInContext('const KEY="ponnu-neetpg-v2";\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function fmtTime"),context);
 return {context,run:code=>vm.runInContext(code,context)};
}
let {run}=boot();
const sample={id:"ent-20261230-phar-002",s:"ENT",q:"A previously healthy 20-year-old develops rigors, unilateral tenderness along the sternocleidomastoid and dyspnea several days after severe pharyngitis. Imaging shows thrombosis of the internal jugular vein and multiple cavitating pulmonary nodules. Which pathogen is most characteristically associated with this syndrome?",o:["Streptococcus pyogenes","Staphylococcus aureus","Mycoplasma pneumoniae","Fusobacterium necrophorum"],a:3};
const expr=(m,q,i,c="Nose and pharynx")=>"selectQuestionReaction("+[m,q,i,c].map(JSON.stringify).join(",")+")";
const draw=(m,q=sample,i=1,c)=>run(expr(m,q,i,c));
const first=draw("rescue");assert.match(first,/Staph aureus/);assert.match(first,/Fusobacterium/i);assert.match(first,/Lemierre|jugular/);
const second=draw("rescue",sample,0);assert.match(second,/Strep pyogenes/);assert.match(second,/Fusobacterium/);
const third=draw("tease",sample,2);assert.match(third,/Mycoplasma pneumoniae/);assert.match(third,/Fusobacterium necrophorum/);
assert.equal(run("roastLanguageCount()"),3);
({run}=boot());assert.equal(run("roastLanguageCount()"),3);
const repeated=new Set([first,second,third]);
for(let i=0;i<18;i++){const line=draw("rescue");if(!line)break;assert(!repeated.has(line));repeated.add(line);assert.match(line,/Staph(?:ylococcus)? aureus/i);assert.match(line,/Fusobacterium/i);}
assert(repeated.size>=12);
const fresh=new Map();({run}=boot({getItem:k=>fresh.get(k)||null,setItem:(k,v)=>fresh.set(k,v)}));
let result=[],recentIds=[];
for(let i=0;i<60;i++){
 const q={id:"x"+i,s:"Physiology",q:"Calculate the value.",o:["Wrong "+i,"Right "+i,"other","fourth"],a:1};
 const count=run("roastLanguageCount()");
 const lang=run("ROAST_LANGUAGE_SCHEDULE_V5["+count+"%10]");
 const line=draw(i%2?"rescue":"tease",q,0);
 assert(line.includes(q.o[0])&&line.includes(q.o[1]));
 const recent=JSON.parse(fresh.get("ponnu-neetpg-v2:answer-roast-recent-v6"));
 const id=recent.at(-1);assert(id.startsWith(lang+":"));assert(!recentIds.includes(id),"recent form repeats");
 recentIds=[...recentIds,id].slice(-8);result.push(lang);
 if(i%3===0)({run}=boot({getItem:k=>fresh.get(k)||null,setItem:(k,v)=>fresh.set(k,v)}));
}
assert.equal(result.filter(x=>x==="en").length,36);assert.equal(result.filter(x=>x==="ml").length,24);
assert.equal(draw("tease",{...sample,q:"Case of sexual assault"},0),"");
assert.equal(draw("rescue",{...sample,q:"A child died following injury"},0),"");
assert.equal(draw("tease",sample,9),"");assert.equal(draw("tease",{...sample,o:[null,"b","c","d"]},0),"");
const neg={...sample,q:"Which is NOT associated with pharyngitis?"};assert(!/Lemierre|jugular/.test(draw("tease",neg,0)));
const negativeCount=run("roastLanguageCount()");
assert(draw("pleased",sample,3));assert.equal(run("roastLanguageCount()"),negativeCount);
const long={...sample,q:"Which option is best?",o:["🧬".repeat(150),"b","c","right".repeat(100)]};const longLine=draw("tease",long,0);assert(longLine.includes("Option A")&&longLine.includes("Option D")&&longLine.includes("…"));
const html={...sample,q:"Which option?",o:["<img onerror=alert(1)>","b","c","right"]};const htmlLine=draw("tease",html,0);assert(htmlLine.includes("<img"));
const render=vm.createContext({document:{addEventListener(){}}});
vm.runInContext(source.match(/const esc=s=>String\(s\)\.replace\([^\n]+?;\n/)[0]+extract("const STUDY_REACTION_DECKS=","function renderPracticeFeedback"),render);
const rendered=vm.runInContext("renderStudyReaction({mood:'tease',message:"+JSON.stringify(htmlLine)+"},false)",render);
assert(rendered.includes("&lt;img")&&!rendered.includes("<img"));
const bad=boot({getItem(){throw Error("blocked")},setItem(){throw Error("blocked")}}).run;
const blocked=new Set();
for(let i=0;i<100;i++){const line=bad(expr("tease",sample,1));if(!line)break;assert(!blocked.has(line));blocked.add(line);}
assert(blocked.size>=12);assert.equal(bad(expr("tease",sample,1)),"");
const corrupt=boot({getItem:()=>"{broken",setItem:()=>{}}).run;assert(corrupt(expr("tease",sample,1)));
const completion=JSON.parse(source.match(/const completionRoasts=(\[[^\n]+\]);/)[1]);
for(const tier of completion)for(const [type,deck] of [["title",tier.titles],["line",tier.lines]]){
 const e="takeUnseenReaction("+JSON.stringify("finish-"+type+"-"+tier.min)+","+JSON.stringify(deck)+")";
 const got=deck.map(()=>run(e));assert.equal(new Set(got).size,deck.length);assert.equal(run(e),"");
}
assert.equal(run("answerFeedbackMood('tease',5,1)"),"rescue");assert.equal(run("answerFeedbackMood('tease',5,4)"),"tease");
for(const match of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(match[1].trim())new Function(match[1]);
console.log("ROAST PASS",JSON.stringify({lemierreDistractors:3,english:36,manglish:24,moodRescue:true,reload:true,recentRotation:60,blockedStorageUnique:blocked.size,pairExhaustion:true,sensitiveSuppressed:true,invalidOptions:true,negativeStem:true,longOptions:true,htmlEscaped:true,correctAndCompletion:true,inlineSyntax:true}));
const flow=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}}});
vm.runInContext('const KEY="test-flow";\n'+extract("const STUDY_REACTION_DECKS=","function renderStudyReaction")+extract("const reactionMemory=","function fmtTime"),flow);
vm.runInContext("const pool="+JSON.stringify([sample,{...sample,id:"next"}])+";"+"let answered=false,chosen=null,index=0,startedAt=1,timerInt=null,session=0,runAnswered=0,runCorrect=0;\nconst saved={attempts:{},reviewCards:{},mistakes:[]},revisionRunMistakes=new Map(),catReactionState={correct:0,wrong:0,best:0};\nconst day={mcqs:0},options={children:Array.from({length:4},()=>({disabled:false,marks:[],classList:{add(x){this.owner.marks.push(x)}}}))},nextBtn={};\nfor(const b of options.children)b.classList.owner=b;\nlet feedback=[],writes=0;\nfunction current(){return pool[index]} function clearPracticeCountdown(){} function plannerDay(){return day}\nfunction persist(){writes++} function $(id){return id===\"options\"?options:nextBtn}\nfunction practiceChapter(){return \"Autoimmune blistering and connective tissue disease\"}\nfunction renderPracticeFeedback(q,i,reaction){feedback.push({id:q.id,i,reaction})}",flow);
vm.runInContext("answer(1); answer(1);",flow);
const outcome=JSON.parse(vm.runInContext("JSON.stringify({runAnswered,runCorrect,session,writes,mcqs:day.mcqs,feedback,marks:options.children.map(b=>b.marks),mistakes:saved.mistakes})",flow));
assert.equal(outcome.runAnswered,1);assert.equal(outcome.runCorrect,0);assert.equal(outcome.session,1);assert.equal(outcome.writes,1);assert.equal(outcome.mcqs,1);assert.equal(outcome.feedback.length,1);assert.match(outcome.feedback[0].reaction.message,/Staph(?:ylococcus)? aureus/);assert.deepEqual(outcome.marks,[[],["wrong"],[],["correct"]]);assert.deepEqual(outcome.mistakes,[sample.id]);
vm.runInContext("index=1; answered=false; answer(3);",flow);
assert.equal(vm.runInContext("runAnswered",flow),2);assert.equal(vm.runInContext("runCorrect",flow),1);assert.equal(vm.runInContext("feedback[1].reaction.mood",flow),"comeback");
console.log("ANSWER FLOW PASS (mock DOM)",JSON.stringify({wrongAndCorrectFeedback:true,doubleTapSingleCount:true,correctWrongHighlight:true,progressWrite:true}));
