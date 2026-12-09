import { SimilarQuestionIndex } from "./lib/similar-question-index.mjs";
function parityTest(Index,extra=[]){
  const normalize=v=>String(v??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const index=new Index(),groups=new Map();let checked=0,matched=0;
  function check(s,answer,stem){
    stem=normalize(stem);answer=normalize(answer);const at=String(checked++);
    const terms=new Set(stem.split(" ").filter(t=>t.length>2));
    const key=JSON.stringify([s,answer]);const group=groups.get(key)??[];
    const expected=[];
    if(terms.size>=6&&answer){
      for(const p of group){if(p.stem===stem)continue;const overlap=[...terms].filter(t=>p.terms.has(t)).length;if(overlap/(p.terms.size+terms.size-overlap)>=0.7)expected.push(p.at);}
      group.push({at,stem,terms});groups.set(key,group);
    }
    const actual=index.add(s,answer,stem,at);
    if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error("Mismatch for "+at+": "+JSON.stringify({expected,actual}));
    matched+=actual.length;
  }
  check("A","answer","alpha bravo charlie delta echo foxtrot golf hotel india juliet");
  check("A","answer","alpha bravo charlie delta echo foxtrot golf");
  check("B","answer","alpha bravo charlie delta echo foxtrot golf");
  check("A","answer","alpha bravo charlie delta echo foxtrot golf");
  check("A","answer","tiny stem");
  check("A","","alpha bravo charlie delta echo foxtrot golf");
  let seed=931;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;};
  for(let i=0;i<1000;i++){
    const terms=new Set(["common","clinical","patient"]);
    const count=6+rand(18),cluster=rand(12);
    for(let j=0;j<count;j++)terms.add("term"+(cluster*30+rand(30)));
    check("A"+rand(3),"answer"+rand(4),[...terms].join(" "));
    if(i%10===0)check("A0","answer0",[...terms,"variant"].join(" "));
  }
  for(const q of extra)check(q.s,q.o?.[q.a],q.q);
  return {checked,matched,comparisons:index.comparisons,baselineComparisons:index.possibleComparisons};
}
import { readFileSync } from "node:fs";
const readJson = relative => JSON.parse(readFileSync(new URL(relative, import.meta.url),"utf8"));
const manifest=readJson("../question-bank/manifest.json");
const questions=manifest.batches.flatMap(entry=>{
  if(!/^question-bank\/batches\/[a-z0-9-]+\.json$/.test(entry.path))throw Error("Invalid manifest path");
  const batch=readJson("../"+entry.path);
  if(batch.questions.length!==entry.question_count)throw Error("Count mismatch: "+entry.path);
  return batch.questions;
});
console.log("Synthetic duplicate parity:", parityTest(SimilarQuestionIndex));
console.log("Registered bank duplicate parity:", {questions:questions.length,...parityTest(SimilarQuestionIndex,questions)});
