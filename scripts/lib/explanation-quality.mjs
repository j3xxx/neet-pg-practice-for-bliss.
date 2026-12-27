import fs from 'node:fs';
export const standard=JSON.parse(fs.readFileSync(new URL('../../question-bank/explanation-standard.json',import.meta.url),'utf8'));
export const words=s=>typeof s==='string'?s.trim().split(/\s+/u).filter(Boolean).length:0;
export function explanationIssues(x,w){
 const issues=[];
 if(words(x)<standard.min_correct_words)issues.push('correct rationale too brief');
 const sections=typeof x==='string'?x.trim().split(/\r?\n/).filter(l=>l.trim()):[];
 if(sections.length!==standard.sections.length||standard.sections.some((label,i)=>!sections[i]?.startsWith(label+':')||words(sections[i].slice(label.length+1))<standard.min_section_words))
   issues.push('six ordered substantive sections required');
 if(!Array.isArray(w)||w.length!==3||w.some(v=>words(v)<standard.min_distractor_words))issues.push('three substantive distractor rationales required');
 else if(new Set(w.map(v=>v.trim().toLowerCase())).size!==3)issues.push('repeated distractor rationale');
 return issues;
}
