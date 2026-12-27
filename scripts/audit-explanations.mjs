import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {explanationIssues,words} from './lib/explanation-quality.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const args=process.argv.slice(2),strict=args[0]==='--strict';
if(strict)args.shift();
const manifest=read('question-bank/manifest.json');
const subjects=Object.fromEntries(read('question-bank/topic-map.json').subjects.map(s=>[s.subject,{count:0,brief:0,needsUpgrade:0}]));
let total=0,brief=0,needsUpgrade=0;
const seen=new Set(),findings=[];
for(const file of args.length?args:manifest.batches.map(b=>b.path)){
 const batch=read(file);
 for(const q of batch.questions){
   if(seen.has(q.id))throw Error('Duplicate ID: '+q.id);
   seen.add(q.id); total++;
   const subject=subjects[q.s]; if(!subject)throw Error('Unknown subject: '+q.s);
   subject.count++;
   if(words(q.x)<40){brief++;subject.brief++;}
   const issues=explanationIssues(q.x,q.w);
   if(issues.length){needsUpgrade++;subject.needsUpgrade++;findings.push({id:q.id,file,issues});}
 }
}
console.log(JSON.stringify({scope:args.length?'explicit batches':'registered manifest batches only',total,brief,needsUpgrade,structuralPass:total-needsUpgrade,subjects,...(strict?{findings}:{}),note:'Structural heuristic only; not medical approval or playable count.'},null,2));
if(strict&&needsUpgrade)process.exitCode=1;
