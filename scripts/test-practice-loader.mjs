import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import path from 'node:path';

const args=process.argv.slice(2);
const option=name=>args.includes(name)?args[args.indexOf(name)+1]:undefined;
const repo=path.resolve(option('--repo')??process.cwd());
const baselineRef=option('--baseline-ref');
const baseline=baselineRef?execFileSync('git',['-C',repo,'show',baselineRef+':index.html'],{encoding:'utf8'}):null;
const current=fs.readFileSync(path.join(repo,'index.html'),'utf8');
function extract(source) {
  const start = source.indexOf('let practiceBankLoadState=');
  const end = source.indexOf('\nfillSubjects();updateStats();renderQuestion();loadRemoteQuestionBank();', start);
  assert.ok(start >= 0 && end > start, 'loader script anchors found');
  return source.slice(start,end);
}
function makeHarness(source, responder, initialBank = []) {
  let now = 1700000000000, id = 0;
  const requestTimes = [], timers = new Map(), warnings=[];
  const epoch = now;
  const label = {textContent:'',attributes:{},setAttribute(k,v){this.attributes[k]=v;}};
  class SimDate extends Date {
    constructor(...args) {super(...(args.length ? args : [now]));}
    static now() {return now;}
  }
  const env = { 
    console:{warn(...a){warnings.push(a.map(String).join(' '));}},
    Date:SimDate,
    AbortController,
    Math:Object.assign(Object.create(Math), {random:()=>0.5}),
    setTimeout(fn,delay){const token=++id;timers.set(token,{delay,at:now+delay,fn});return token;},
    clearTimeout(token){timers.delete(token);},
    fetch: async(path, options)=>{
      requestTimes.push({path,elapsed:now-epoch});
      const r = await responder({path,options,elapsed:now-epoch,requestTimes,now});
      if(r.waitForAbort) {
        await new Promise((resolve,reject)=>{
          if(options.signal.aborted) reject(new DOMException('The operation was aborted','AbortError'));
          else options.signal.addEventListener('abort',()=>reject(new DOMException('The operation was aborted','AbortError')),{once:true});
        });
      }
      if (r.error) throw new TypeError(r.error);
      return {ok:r.status >= 200 && r.status<300,status:r.status,headers:{get(k){return r.headers?.[k.toLowerCase()] ?? null;}},json:async()=>{if(r.jsonError)throw new SyntaxError(r.jsonError);return r.data??{ok:true};}};
    },
    $:id=>id==='bankCountLabel'?label:null,
    bank:[...initialBank],
    duplicatePracticeIds:new Set(),
    normalizedQuestionStem:x=>x.toLowerCase().trim(),
    readableQuestionMath:x=>x,
    isVerifiedMockQuestion:()=>false,
    normalizeQuestionDisplay:()=>{},
    updateTopicOptions:()=>{},
    renderTopicOverview:()=>{},
    renderTopicBrowser:()=>{},
    view:'home',
    practiceSetKey:null,
    current:()=>null,
    startAnotherPracticeSet:()=>{throw new Error('unexpected startPractice')},
    renderMockLauncher:()=>{},
    mockStarted:false,
  };
  const ctx=vm.createContext(env);
  vm.runInContext(extract(source),ctx);
  const run=async exp=>{
    let result, error, done=false;
    Promise.resolve(vm.runInContext(exp,ctx)).then(v=>{result=v;done=true;},e=>{error=String(e);done=true;});
    for(let step=0;step<100 && !done;step++){
      await new Promise(setImmediate); // settle Promise chains before considering any timeout
      if(done) break;
      const next=[...timers.entries()].sort((a,b)=>a[1].at-b[1].at)[0];
      if(!next) throw Error('unresolved promise, no timer');
      timers.delete(next[0]);now=next[1].at;next[1].fn();
    }
    if(!done) throw Error('virtual timer budget exceeded');
    return {result,error,requestTimes,warnings,elapsed:now-epoch,label:label.textContent,labelState:label.attributes['data-load-state'],state:vm.runInContext('practiceBankLoadState',ctx),bank:env.bank.map(q=>q.id),excluded:[...env.duplicatePracticeIds]};
  };
  return run;
}
const fetchTest=(source,responder)=>makeHarness(source,responder)("fetchPracticeJSON('test.json')");
const rateLimitedThenOk=({elapsed})=> elapsed>=1000?{status:200}:{status:429,headers:{'retry-after':'1'}};
if(baseline) {
  const baseline429=await fetchTest(baseline,rateLimitedThenOk);
  console.log('BASELINE 429',JSON.stringify(baseline429));
  assert.match(baseline429.error,/HTTP 429/);
  assert.deepEqual(baseline429.requestTimes.map(r=>r.elapsed),[0,0]);
}
if(args.includes('--baseline-only')) {
  assert.ok(baseline,'--baseline-only requires --baseline-ref');
  process.exit(0);
}
const passed=[];
function check(name,testResult,checks){
  console.log(name,JSON.stringify(testResult));
  checks(testResult);
  passed.push(name);
}
check('rate-limit-seconds',await fetchTest(current,rateLimitedThenOk),r=>{
  assert.equal(r.error,undefined);
  assert.equal(r.requestTimes.length,2);
  assert.ok(r.requestTimes[1].elapsed>=1000);
});
check('rate-limit-date',await fetchTest(current,({elapsed})=>elapsed>=2000?{status:200}:{status:429,headers:{'retry-after':new Date(1700000002000).toUTCString()}}),r=>{
  assert.equal(r.error,undefined);assert.equal(r.requestTimes.length,2);assert.ok(r.requestTimes[1].elapsed>=2000);
});
check('transient-503',await fetchTest(current,({requestTimes})=>requestTimes.length===1?{status:503}:{status:200}),r=>{
  assert.equal(r.error,undefined);assert.equal(r.requestTimes.length,2);assert.ok(r.requestTimes[1].elapsed>0);
});
check('network-error',await fetchTest(current,({requestTimes})=>requestTimes.length===1?{error:'Failed to fetch'}:{status:200}),r=>{
  assert.equal(r.error,undefined);assert.equal(r.requestTimes.length,2);assert.ok(r.requestTimes[1].elapsed>0);
});
check('timeout-recovery',await fetchTest(current,({requestTimes})=>requestTimes.length===1?{waitForAbort:true}:{status:200}),r=>{
  assert.equal(r.error,undefined);assert.equal(r.requestTimes.length,2);assert.ok(r.requestTimes[1].elapsed>=15000);
});
check('permanent-404',await fetchTest(current,()=>({status:404})),r=>{
  assert.match(r.error,/HTTP 404/);assert.equal(r.requestTimes.length,1);
});
check('long-retry-after',await fetchTest(current,()=>({status:429,headers:{'retry-after':'120'}})),r=>{
  assert.match(r.error,/HTTP 429/);assert.equal(r.requestTimes.length,1);assert.ok(r.elapsed<120000);
});
check('persistent-429',await fetchTest(current,()=>({status:429})),r=>{
  assert.match(r.error,/HTTP 429/);assert.ok(r.requestTimes.length>1&&r.requestTimes.length<=5);assert.ok(r.requestTimes.every((v,i,a)=>!i||v.elapsed>a[i-1].elapsed));
});
check('malformed-json',await fetchTest(current,()=>({status:200,jsonError:'bad JSON'})),r=>{
  assert.match(r.error,/SyntaxError/);assert.equal(r.requestTimes.length,1);
});
const manifest={batches:[
  {path:'question-bank/batches/good.json',status:'draft',medical_review_status:'pending'},
  {path:'question-bank/batches/bad.json',status:'draft',medical_review_status:'pending'}
]};
const draft={id:'draft-local-1',q:'Unique test question',o:['one','two','three','four'],a:0,w:['why two','why three','why four'],source_type:'original',rights_status:'original',permission_verified:true,publication_status:'draft',medical_review_status:'pending',s:'Anatomy',t:'Upper limb'};
const legacy={...draft,id:'legacy',q:'Original embedded question'};
function loaderResponder({path}){
  if(path.endsWith('manifest.json'))return {status:200,data:manifest};
  if(path.endsWith('good.json'))return {status:200,data:{questions:[draft]}};
  return {status:429};
}
check('partial-loader-failure',await makeHarness(current,loaderResponder,[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.error,undefined);assert.equal(r.state,'partial');assert.deepEqual(r.bank,['legacy','draft-local-1']);assert.match(r.label,/2/);assert.match(r.label,/partial|incomplete|missing|could not|unavailable/i);assert.equal(r.labelState,'partial');
});
check('manifest-failure',await makeHarness(current,()=>({status:404}),[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.error,undefined);assert.equal(r.state,'partial');assert.deepEqual(r.bank,['legacy']);assert.match(r.label,/1/);assert.match(r.label,/partial|incomplete|missing|could not|unavailable/i);assert.equal(r.labelState,'partial');
});
const groupManifest={batches:Array.from({length:5},(_,i)=>({path:'question-bank/batches/group'+i+'.json',status:'draft',medical_review_status:'pending'}))};
function groupResponder({path,elapsed}) {
  if(path.endsWith('manifest.json'))return{status:200,data:groupManifest};
  if(path.endsWith('group0.json')&&elapsed<2000)return{status:429,headers:{'retry-after':'2'}};
  if(path.endsWith('group1.json')&&elapsed<1000)return{status:503};
  const id=path.match(/group(\d+)\.json$/)?.[1];return{status:200,data:{questions:[{...draft,id:'group-'+id,q:'Unique group '+id}]}};
}
check('shared-cooldown-full-recovery',await makeHarness(current,groupResponder,[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'ready');assert.equal(r.bank.length,6);assert.ok(!/partial/i.test(r.label));assert.equal(r.labelState,'ready');
  const group1=r.requestTimes.filter(v=>v.path.endsWith('group1.json'));assert.ok(group1.length===2&&group1[1].elapsed>=2000);
  assert.ok(r.requestTimes.find(v=>v.path.endsWith('group4.json')).elapsed>=2000);
});
check('long-cooldown-stops-later-groups',await makeHarness(current,({path})=>{
  if(path.endsWith('manifest.json'))return {status:200,data:groupManifest};
  if(path.endsWith('group0.json'))return {status:429,headers:{'retry-after':'120'}};
  return {status:200,data:{questions:[{...draft,id:path,q:path}]}};
},[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'partial');assert.ok(/partial/i.test(r.label));assert.equal(r.bank.length,4);
  assert.ok(!r.requestTimes.some(v=>v.path.endsWith('group4.json')));
  assert.equal(r.requestTimes.filter(v=>v.path.endsWith('group0.json')).length,1);
});
check('exhausted-429-stops-later-groups',await makeHarness(current,({path})=>{
  if(path.endsWith('manifest.json'))return {status:200,data:groupManifest};
  if(path.endsWith('group0.json'))return {status:429};
  return {status:200,data:{questions:[{...draft,id:path,q:path}]}};
},[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'partial');assert.ok(/partial/i.test(r.label));assert.equal(r.bank.length,4);
  assert.ok(!r.requestTimes.some(v=>v.path.endsWith('group4.json')));
  assert.equal(r.requestTimes.filter(v=>v.path.endsWith('group0.json')).length,3);
});
// Regressions for reviewed same-objective copies: both source IDs stay
// loaded for history, but the redundant practice choice disappears only
// when its retained representative is also available.
const redundant={...draft,id:'owner-pack-anat-pdf-04-028',q:'Which roots form the upper trunk?'};
const representative={...draft,id:'anat-upper-pdf-028',q:'Which roots form the upper trunk of the brachial plexus?'};
function pairResponder(missing){
  return ({path})=>{
    if(path.endsWith('manifest.json'))return {status:200,data:manifest};
    const q=path.endsWith('good.json')?redundant:representative;
    return q.id===missing?{status:404}:{status:200,data:{questions:[q]}};
  };
}
check('reviewed-pair-preserves-both-ids-and-masks-one',await makeHarness(current,pairResponder(null),[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'ready');assert.deepEqual(r.bank,['legacy',redundant.id,representative.id]);
  assert.deepEqual(r.excluded,[redundant.id]);assert.match(r.label,/^2 questions/);
});
check('reviewed-pair-missing-representative-keeps-fallback',await makeHarness(current,pairResponder(representative.id),[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'partial');assert.deepEqual(r.bank,['legacy',redundant.id]);assert.deepEqual(r.excluded,[]);assert.match(r.label,/^2 questions/);
});
check('reviewed-pair-missing-duplicate-keeps-representative',await makeHarness(current,pairResponder(redundant.id),[legacy])('loadRemoteQuestionBank()'),r=>{
  assert.equal(r.state,'partial');assert.deepEqual(r.bank,['legacy',representative.id]);assert.deepEqual(r.excluded,[]);assert.match(r.label,/^2 questions/);
});
// Use the actual reviewed-pair declarations and rotation function. Stored
// arrays and other filter keys must not be mutated by alias-aware seen checks.
const rotationContext=vm.createContext({saved:{practiceSeen:{old:[redundant.id],other:[]}},matching:[representative],duplicatePracticeIds:new Set([redundant.id]),bank:[redundant,representative]});
const pairStart=current.indexOf('const reviewedPracticeDuplicatePairs=');
const pairEnd=current.indexOf('function maskReviewedPracticeDuplicates(',pairStart);
const rotationStart=current.indexOf('function unseenPracticeQuestions(');
const rotationEnd=current.indexOf('function resetPracticeRun(',rotationStart);
assert.ok(pairStart>=0&&pairEnd>pairStart&&rotationStart>=0&&rotationEnd>rotationStart);
vm.runInContext(current.slice(pairStart,pairEnd)+current.slice(rotationStart,rotationEnd),rotationContext);
const oldHistory=JSON.stringify(rotationContext.saved);
assert.equal(vm.runInContext("unseenPracticeQuestions(matching,'old').length",rotationContext),0);
assert.equal(vm.runInContext("unseenPracticeQuestions(matching,'other').length",rotationContext),1);
assert.equal(JSON.stringify(rotationContext.saved),oldHistory);
passed.push('reviewed-pair-seen-history-within-filter-only');
// Cross-filter reviewed copies: test that all variants remain loaded for
// review history, while a selection picks the best matching one.
const preferred={...draft,id:'draft-0080',s:'Community Medicine',t:'Epidemiology and study designs',d:'Moderate',e:['NEET PG','INI-CET'],q:'A screening test found 90 of 100 diseased participants positive.'};
const alternative={...draft,id:'draft-0108',s:'Community Medicine',t:'Biostatistics and screening',d:'Easy',e:['NEET PG','INI-CET'],q:'A test detects 90 out of 100 people with disease.'};
function crossResponder(missing){
 return ({path})=>{
  if(path.endsWith('manifest.json'))return {status:200,data:manifest};
  const row=path.endsWith('good.json')?alternative:preferred;
  return row.id===missing?{status:404}:{status:200,data:{questions:[row]}};
 };
}
check('cross-filter-equivalents-keep-all-rows-count-one',await makeHarness(current,crossResponder(null),[legacy])('loadRemoteQuestionBank()'),r=>{
 assert.equal(r.state,'ready');assert.deepEqual(r.bank,['legacy',alternative.id,preferred.id]);assert.deepEqual(r.excluded,[]);assert.match(r.label,/^2 questions/);
});
check('cross-filter-missing-preferred-keeps-alternate',await makeHarness(current,crossResponder(preferred.id),[legacy])('loadRemoteQuestionBank()'),r=>{
 assert.equal(r.state,'partial');assert.deepEqual(r.bank,['legacy',alternative.id]);assert.deepEqual(r.excluded,[]);assert.match(r.label,/^2 questions/);
});
const crossCtx=vm.createContext({bank:[alternative,preferred],duplicatePracticeIds:new Set(),isVerifiedMockQuestion:()=>false,
 matchesPracticeTopic:(x,t)=>t==='all'||x.t.toLowerCase()===t,saved:{practiceSeen:{old:['owner-pack-anat-pdf-01-153'],other:[]}}});
const chapterStart=current.indexOf('const TOPIC_BLUEPRINT='),chapterEnd=current.indexOf('function renderTopicBrowser',chapterStart);
assert.ok(chapterStart>=0&&chapterEnd>chapterStart);
const crossStart=current.indexOf('const reviewedPracticeDuplicatePairs='),crossEnd=current.indexOf('function maskReviewedPracticeDuplicates(',crossStart);
const filterStart=current.indexOf('function filterPracticeRows('),filterEnd=current.indexOf('function matchingPracticeQuestions(',filterStart);
assert.ok(crossStart>=0&&crossEnd>crossStart&&filterStart>=0&&filterEnd>filterStart);
vm.runInContext(current.slice(chapterStart,chapterEnd)+current.slice(crossStart,crossEnd)+current.slice(filterStart,filterEnd)+current.slice(rotationStart,rotationEnd),crossCtx);
const f={subject:'Community Medicine',exam:'NEET PG',difficulty:'all',topic:'all',search:''};
const ids=spec=>JSON.parse(vm.runInContext(`JSON.stringify(filterPracticeQuestions(${JSON.stringify({...f,...spec})}).map(q=>q.id))`,crossCtx));
assert.deepEqual(ids({}),[preferred.id]);
assert.deepEqual(ids({topic:alternative.t}),[alternative.id]);
assert.deepEqual(ids({difficulty:'Easy'}),[alternative.id]);
assert.deepEqual(ids({search:'detects 90'}),[alternative.id]);
assert.deepEqual(ids({topic:preferred.t}),[preferred.id]);
crossCtx.matching=[{id:'anat-head-neck-pdf-097'},{id:'anat-neuro-pdf-050'}];
const beforeHistory=JSON.stringify(crossCtx.saved);
assert.equal(vm.runInContext("unseenPracticeQuestions(matching,'old').length",crossCtx),0);
assert.equal(vm.runInContext("unseenPracticeQuestions(matching,'other').length",crossCtx),2);
assert.equal(JSON.stringify(crossCtx.saved),beforeHistory);
passed.push('cross-filter-fallback-and-transitive-seen-history');
console.log('PASS',passed.length,passed.join(', '));
