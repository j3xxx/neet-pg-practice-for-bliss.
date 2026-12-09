import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {plan,makeIndex,accept,run,gemini} from "./autogen.mjs";
const pack={subject:"Physiology",topic:"Respiratory physiology",concepts:Array.from({length:100},(_,i)=>({id:"fixture-"+i,fact:"Synthetic fixture only, never a medical claim or real question.",reference:"https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing"}))};
const jobs=plan(pack);
assert.equal(jobs.length,10);
const raw=j=>j.concepts.map((c,i)=>({concept_id:c.id,q:"Synthetic fixture question "+c.id+" with unique token"+c.id,o:["key-"+c.id,"wrong-one","wrong-two","wrong-three"],a:0,explanations:["Synthetic correct rationale with sufficient length.","First distractor rationale.","Second distractor rationale.","Third distractor rationale."],d:"Moderate",question_type:"conceptual"}));
const out=fs.mkdtempSync(path.join(os.tmpdir(),"bliss-fixtures-"));
try{
 let active=0,peak=0,calls=0;
 const provider=async j=>{calls++;active++;peak=Math.max(peak,active);await new Promise(r=>setTimeout(r,2));active--;return {result:raw(j),usage:{}};};
 const r=await run({pack,jobs,out,index:makeIndex([]),provider,delayMs:0});
 assert.equal(r.newDrafts,100);assert.equal(calls,10);assert.equal(peak,2);
 const again=await run({pack,jobs,out,index:makeIndex([]),provider,delayMs:0});assert.equal(again.newDrafts,0);assert.equal(calls,10);
 const batch=JSON.parse(fs.readFileSync(path.join(out,jobs[0].id+".json")));
 for(const q of batch.questions){assert.match(q.o[q.a],/^key-/);assert.equal(q.w[0],"First distractor rationale.");assert.equal(q.medical_review_status,"pending");}
 const duplicates=accept(raw(jobs[0]),jobs[0],pack,makeIndex(batch.questions));assert.equal(duplicates.accepted.length,0);
 const normalized=raw(jobs[0]);normalized[0].d=" moderate ";normalized[0].question_type="Clinical Vignette";
 const normalizedResult=accept(normalized,jobs[0],pack,makeIndex([]));assert.equal(normalizedResult.accepted.length,10);assert.equal(normalizedResult.accepted[0].question_type,"clinical_vignette");
 const invalid=raw(jobs[0]);invalid[0].a=4;invalid[0].explanations=["short"];invalid[1].d="unknown";
 const rejected=accept(invalid,jobs[0],pack,makeIndex([]));assert.equal(rejected.accepted.length,8);assert.match(rejected.rejected[0].reason,/zero-based answer index; four explanations/);assert.equal(rejected.rejected[1].reason,"difficulty enum");
 const mock=await gemini(jobs[0],pack,{key:"test",model:"test",fetcher:async(_url,opts)=>{const p=JSON.parse(opts.body).generationConfig.responseSchema.items.properties;assert.deepEqual(p.d.enum,["Easy","Moderate","Hard"]);assert.equal(p.explanations.minItems,4);assert.equal(p.concept_id.enum.length,10);return {ok:true,json:async()=>({candidates:[{finishReason:"STOP",content:{parts:[{text:JSON.stringify(raw(jobs[0]))}]}}]})};}});assert.equal(mock.result.length,10);
 const throttle=path.join(out,"throttle");let limited=0;
 const bad=await run({pack,jobs,out:throttle,index:makeIndex([]),provider:async()=>{limited++;const e=Error("rate limited");e.status=429;throw e;},delayMs:0});assert.equal(limited,2);assert.equal(bad.stopped,true);
 await assert.rejects(()=>gemini(jobs[0],pack,{key:"test",model:"test",fetcher:async()=>({ok:false,status:403})}),/HTTP 403/);
 const low=await gemini(jobs[0],pack,{key:"test",model:"gemini-3.5-flash",fetcher:async(_url,opts)=>{assert.equal(JSON.parse(opts.body).generationConfig.thinkingConfig.thinkingLevel,"LOW");return {ok:true,json:async()=>({candidates:[{finishReason:"STOP",content:{parts:[{text:JSON.stringify(raw(jobs[0]))}]}}]})};}});assert.equal(low.result.length,10);
 await assert.rejects(()=>gemini(jobs[0],pack,{key:"test",model:"gemini-3.5-flash",fetcher:async()=>{throw new DOMException("deadline","TimeoutError");}}),/Gemini request timed out/);
 let timed=0;const timedOut=await run({pack,jobs,out:path.join(out,"timeout"),index:makeIndex([]),provider:async()=>{timed++;return gemini(jobs[0],pack,{key:"test",model:"gemini-3.5-flash",fetcher:async()=>{throw new DOMException("deadline","TimeoutError");}});},delayMs:0});assert.equal(timed,2);assert.equal(timedOut.stopped,true);assert.equal(timedOut.results[0].error,"Gemini request timed out");
 console.log("PASS: 100 synthetic records, 10 requests, concurrency cap, checkpoint resume, duplicates, option mapping and rate-limit stop. No live AI calls.");
}finally{fs.rmSync(out,{recursive:true,force:true});}
