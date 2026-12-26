import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const start = source.indexOf('function topicKey(');
const end = source.indexOf('function availablePracticeTopics(', start);
assert.ok(start >= 0 && end > start, 'practice topic matcher is present');
const ctx = vm.createContext({});
vm.runInContext(source.slice(start, end), ctx);
const match = (q, t) => vm.runInContext(`matchesPracticeTopic(${JSON.stringify(q)},${JSON.stringify(t)})`, ctx);
const target = 'Blood and body fluids';
const prefix = 'phys-owner100-20261209-';
for (const suffix of ['0167','0168','0169']) {
 const q={s:'Physiology',t:'Blood & Haemostasis',id:prefix+suffix};
 assert.equal(match(q,target),true);
 assert.equal(match(q,'Blood & Haemostasis'),true);
}
for (const suffix of ['0172','0173','0174','0175']) {
 const q={s:'Physiology',t:'Body Fluids & Thermoregulation',id:prefix+suffix};
 assert.equal(match(q,target),['0174','0175'].includes(suffix));
 assert.equal(match(q,q.t),true);
}
const early={s:'Obstetrics & Gynaecology',t:'Early pregnancy',id:'draft-0032'};
assert.equal(match(early,'Reproductive endocrinology and early pregnancy'),true);
assert.equal(match(early,early.t),true);
assert.equal(match({...early,s:'Physiology'},'Reproductive endocrinology and early pregnancy'),false);
assert.equal(match({s:'Anatomy',t:'Blood & Haemostasis',id:prefix+'0167'},target),false);
assert.equal(match({s:'Anatomy',t:'Body Fluids & Thermoregulation',id:prefix+'0174'},target),false);
for (const t of ['Cubital fossa','Shoulder muscles','Rotator cuff']) assert.equal(match({s:'Anatomy',t},'Upper limb'),true);
assert.equal(match({s:'Anatomy',t:'Cardiovascular embryology'},'Embryology'),true);
console.log('PASS: canonical topic aliases, legacy filters, exclusion of thermoregulation, subject isolation and Anatomy aggregation');

// Item-specific Anatomy objectives must remain reachable without changing IDs
// or enrolling unrelated questions from the broad original topic.
const anatomyPrefix='owner-pack-anat-pdf-03-';
const histology=['029','030','031','032','075','076','077','078','079','080','081','082','083','084','085'].map(n=>anatomyPrefix+n);
const embryo=['006','007','022','023','027','028','049','050','051','055','056','068','069','074','087','089','090','096'].map(n=>anatomyPrefix+n);
const imaging=['anat-cv-embryology-pdf-053','anat-abdomen-pdf-060','anat-thorax-pdf-071','anat-thorax-pdf-077','anat-neuro-pdf-076','anat-neuro-pdf-092','anat-gi-bulk-20261211-009'];
const groups=[['Histology and genetics',histology],['Embryology',embryo],['Cross-sectional and applied anatomy',imaging]];
for(const [topic,ids] of groups){
 for(const id of ids){
  const q={s:'Anatomy',t:'General anatomy',id};
  assert.equal(match(q,topic),true,`${id} must appear under ${topic}`);
  assert.equal(match(q,'General anatomy'),true);
  assert.equal(match({...q,s:'Physiology'},topic),false);
 }
 for(const [other,excluded] of groups.filter(([other])=>other!==topic)){
  for(const id of excluded)assert.equal(match({s:'Anatomy',t:'General anatomy',id},topic),false,`${id}: unrelated ${other}`);
 }
}
console.log('PASS: 40 item-specific Anatomy aliases and negative matches');

const ophthalmologyAliases = [
  [
    "Basic optics and refraction",
    [
      "Optics and refraction"
    ]
  ],
  [
    "Conjunctiva and cornea",
    [
      "Conjunctiva",
      "Cornea"
    ]
  ],
  [
    "Retina and vitreous",
    [
      "Retina"
    ]
  ],
  [
    "Uvea",
    [
      "Uvea and uveitis"
    ]
  ]
];
for (const [chapter, labels] of ophthalmologyAliases) {
 for (const label of labels) {
  const question = {s:'Ophthalmology',t:label};
  assert.equal(match(question,chapter),true);
  assert.equal(match(question,label),true);
  assert.equal(match({...question,s:'Anatomy'},chapter),false);
  for (const [other] of ophthalmologyAliases) {
   if (other!==chapter) assert.equal(match(question,other),false);
  }
 }
}
for (const label of ['Eyelid disorders','Lacrimal apparatus','Sclera and episclera','Ocular anatomy and physiology']) {
 for (const [chapter] of ophthalmologyAliases) {
  assert.equal(match({s:'Ophthalmology',t:label},chapter),false);
 }
}
console.log('PASS: Ophthalmology chapter aliases and subject isolation');
