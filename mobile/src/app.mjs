import {filterSubjects} from "./catalog.mjs";
import {createSession,answer,advance,summary,readProgress,saveProgress} from "./practice.mjs";
import {demoQuestions} from "./demo.mjs";
import {routes,getRoute,dashboardStats} from "./navigation.mjs";
const $=id=>document.getElementById(id);
const search=$("search"), grid=$("subjects"), count=$("count"), selection=$("selection"), view=$("practice-view");
let selected="", session=null, progress=readProgress({getItem:k=>window.localStorage.getItem(k)});
const storage={setItem:(k,v)=>window.localStorage.setItem(k,v)};
function element(tag,text,cls){const el=document.createElement(tag);el.textContent=text;if(cls)el.className=cls;return el;}
function button(text,fn,cls="secondary"){const b=element("button",text,cls);b.type="button";b.addEventListener("click",fn);return b;}
function renderSubjects(){
 const results=filterSubjects(search.value); count.textContent=results.length+" subjects";
 grid.replaceChildren(...results.map(subject=>{const b=button(subject,()=>{selected=subject;selection.textContent=subject+" selected. Medical practice awaits content clearance.";for(const child of grid.children)child.setAttribute("aria-pressed",String(child.textContent===selected));},"");b.setAttribute("aria-pressed",String(subject===selected));return b;}));
}
function progressLabel(){const d=dashboardStats(progress);$("practice-progress").textContent=d.sessions+" demo sets completed on this device";$("home-sessions").textContent=d.sessions+(d.sessions===1?" set":" sets");$("stat-sessions").textContent=d.sessions;$("stat-seen").textContent=d.uniqueAnswered;$("progress-status").textContent="Saved on this device only.";}
function renderPractice(){
 view.replaceChildren(); if(!session)return;
 if(session.finished){const a=summary(session);view.append(element("h3","Set complete"),element("p",a.correct+" correct · "+a.wrong+" incorrect · "+a.skipped+" skipped"),element("p",a.correct+" / "+a.total+" correct"));$("start-demo").disabled=false;return;}
 const q=session.questions[session.index],result=session.answers[session.index];
 view.append(element("p","Question "+(session.index+1)+" of "+session.questions.length,"eyebrow"),element("h3",q.q));
 q.o.forEach((option,i)=>{const b=button(option,()=>{session=answer(session,i);renderPractice();},"option");if(result){b.disabled=true;if(i===q.a){b.classList.add("correct");b.textContent+=" — Correct answer";}else if(result.choice===i){b.classList.add("wrong");b.textContent+=" — Your answer";}}view.append(b);});
 if(!result){view.append(button("Skip",()=>{session=answer(session,null);renderPractice();}));return;}
 const feedback=element("div","","feedback");feedback.append(element("strong",result.skipped?"Skipped":result.correct?"Correct":"Not quite"),element("p",q.x));let j=0;q.o.forEach((option,i)=>{if(i!==q.a)feedback.append(element("p",option+": "+q.w[j++]));});view.append(feedback);
 view.append(button(session.index+1===session.questions.length?"Finish set":"Next question",()=>{session=advance(session);if(session.finished){const saved=saveProgress(storage,progress,session);progress=saved.progress;progressLabel();renderPractice();if(!saved.saved)view.append(element("p","Progress could not be saved permanently on this device."));}else renderPractice();},"primary"));
}
$("start-demo").addEventListener("click",()=>{session=createSession(demoQuestions);$("start-demo").disabled=true;renderPractice();});
$("reset-progress").addEventListener("click",()=>{if(!window.confirm("Clear local demo progress?"))return;try{window.localStorage.removeItem("bliss-medical.preview.v1");}catch{ $("progress-status").textContent="Unable to clear saved progress.";return;}progress={seen:[],sessions:0};session=null;view.replaceChildren();$("start-demo").disabled=false;progressLabel();});
function renderRoute(){const route=getRoute(window.location.hash);for(const id of routes)$(id).hidden=id!==route;for(const link of document.querySelectorAll("[data-tab]")){if(link.dataset.tab===route)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");}window.scrollTo(0,0);}
window.addEventListener("hashchange",renderRoute);
search.addEventListener("input",renderSubjects);renderSubjects();progressLabel();renderRoute();
