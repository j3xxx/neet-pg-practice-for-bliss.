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
assert.equal(source.includes('message:selectStudyReaction(cat.mood,x.s)'),true);
assert.equal(source.includes("||tier.titles[0]"),false);
assert.equal(source.includes("||tier.lines[0]"),false);
for(const match of source.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g))if(match[1].trim())new Function(match[1]);
console.log("PASS",JSON.stringify({subjects:Object.keys(subjects).length,subjectRoasts:Object.values(subjects).flat().length,allActive:lines.length,unique:new Set(lines).size,legacyHistory:true,reload:true,exhaustion:true,categorySeparation:true,storageBlockedSession:true,inlineSyntax:true}));
