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
