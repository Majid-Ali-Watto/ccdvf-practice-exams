// Shared by all papers and the topic drill. Each page defines KEY (storage key), MIN (minutes) and Q (questions) first.
document.body.insertAdjacentHTML("afterbegin",`<header><div><b>${document.title}</b><br><small id="status"></small></div><div id="timer"></div></header><main id="main" tabindex="-1"></main><footer>Made by <b>Majid Ali</b> · <a href="https://majidev.netlify.app">Website</a> · <a href="https://github.com/Majid-Ali-Watto">GitHub</a> · <a href="https://www.linkedin.com/in/majid-ali-074b97245/">LinkedIn</a></footer>`);
const PER=Math.round(MIN*60/Q.length),L="ABCDE",$=id=>document.getElementById(id);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Like the real exam: 10 of the 70 questions don't count. One per domain and a second one in the two largest,
// so that the 60 scored questions keep the official domain weights. In a shorter test (drill, selected domains), every question counts.
const FULL=70;
function pickUnscored(order){if(order.length<FULL)return[];const by={};order.forEach(i=>(by[Q[i].d]??=[]).push(i));
  return Object.values(by).sort((a,b)=>b.length-a.length).flatMap((a,k)=>shuffle(a).slice(0,k<2?2:1))}
let S=null;
function load(){S=null;try{S=JSON.parse(localStorage.getItem(KEY))}catch{}
  if(S){S.hint??={};S.seen??={};S.t??={};S.un??=S.done?[]:pickUnscored(S.order)}}  // attempts saved by older versions
load();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const mmss=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;
const item=i=>Q[S.order[i]],picked=i=>S.ans[i]||[];
const scored=i=>!S.un.includes(S.order[i]);
const full=i=>picked(i).length===item(i).n,used=i=>S.t[i]||0;
let last=Date.now();
// Question time runs only while the question is open and not yet answered. It is information, never a limit.
function clock(){const now=Date.now(),i=S.cur;if(!S.done&&i>=0&&!full(i))S.t[i]=used(i)+(now-last)/1000;last=now}
function pace(i){const s=used(i),late=s>PER,t=`${mmss(s)} of ${mmss(PER)}`;
  return `<span class="${late?"late":full(i)?"intime":""}">${full(i)?`Answered ${late?"late":"on time"}: ${t}`:`${S.done?"Not answered":late?"Over time":"Question time"}: ${t}`}</span>`}
const right=i=>{const n=item(i).n,p=picked(i);return p.length===n&&p.every(o=>o<n)};  // options 0..n-1 are correct
// Domains selected on the start page; none selected means all.
const DOMS=[...new Set(Q.map(q=>q.d))].sort();let doms=[];
const chosen=()=>Q.map((_,i)=>i).filter(i=>!doms.length||doms.includes(Q[i].d)),minutes=n=>Math.round(MIN*n/Q.length);
function pickDomain(k){const d=DOMS[k];doms=k<0?[]:doms.includes(d)?doms.filter(x=>x!==d):[...doms,d];show()}
function start(){const order=shuffle(chosen());S={order,opts:[],ans:{},flag:{},hint:{},seen:{},t:{},un:pickUnscored(order),cur:0,end:Date.now()+minutes(order.length)*60000,done:false};
  last=Date.now();S.opts=S.order.map(q=>shuffle(Q[q].o.map((_,i)=>i)));save();show()}
function reset(){if(confirm("Delete this attempt and start again?")){localStorage.removeItem(KEY);S=null;show()}}
function submit(ask){clock();const open=S.order.filter((_,i)=>!full(i)).length;
  if(ask&&!confirm(open?`${open} question(s) are not fully answered. Submit anyway?`:"Submit the exam?"))return;
  S.done=true;S.cur=-1;save();show()}
function go(i){clock();S.cur=i;save();show();scrollTo(0,0)}
const mark=(k,i)=>{S[k][i]=true;save();show()};
function choose(o){clock();const i=S.cur,n=item(i).n;let p=picked(i);
  if(n===1)p=[o];else if(p.includes(o))p=p.filter(x=>x!==o);else if(p.length<n)p=[...p,o];
  S.ans[i]=p;save();show()}
function result(){const by={},n=S.order.length-S.un.length,part=S.order.length<FULL;let s=0,extra=0;
  S.order.forEach((_,i)=>{const r=right(i);if(!scored(i)){extra+=r;return}const d=by[item(i).d]??=[0,0];d[1]++;d[0]+=r;s+=r});
  const scaled=Math.round(100+900*s/n);
  return `<div class="card"><h2>${part?"Result":scaled>=720?"Pass":"Not yet"}: ${s} of ${n} ${part?"":"scored "}questions correct (${Math.round(100*s/n)}%)</h2>
  <p>${part?"Aim for 85% or more.":`Estimated scaled score: <b>${scaled}</b> of 1000, pass mark 720. The real scaling is not published, so aim for 85% or more on a paper that you see for the first time, and at least 80% in each domain.`}</p>
  ${S.un.length?`<p>As in the real exam, ${S.un.length} questions did not count. You had ${extra} of them right. They are marked "not scored" in the review.</p>`:""}
  <p>Help used: ${Object.keys(S.hint).length} hint(s), ${Object.keys(S.seen).length} answer(s) shown before submitting.</p>
  <p>Pace: ${S.order.filter((_,i)=>full(i)&&used(i)<=PER).length} of ${S.order.filter((_,i)=>full(i)).length} answered questions were on time (${mmss(PER)} each).</p>
  <table>${Object.entries(by).sort().map(([d,[a,b]])=>`<tr><td>${d}</td><td>${a} / ${b}</td><td>${Math.round(100*a/b)}%</td></tr>`).join("")}</table>
  <p>Click a number below to review a question with its explanation.</p></div>`}
function question(){const i=S.cur,q=item(i),p=picked(i),t=q.n===1?"radio":"checkbox",open=S.done||S.seen[i];
  return `<div class="card"><div class="meta"><span>Question ${i+1} of ${S.order.length}${S.done?" · "+q.d+(scored(i)?"":" · not scored"):""}</span>${open||S.hint[i]?`<span class="topic">${q.t}</span>`:""}<span id="pace">${pace(i)}</span></div>${q.q}
  <p class="pick">Select ${q.n===1?"ONE answer":"TWO answers"}.</p>
  ${S.opts[i].map((o,k)=>`<label class="${open?(o<q.n?"ok":p.includes(o)?"bad":""):""}"><input type="${t}" name="a" ${p.includes(o)?"checked":""} ${open||(q.n>1&&p.length>=q.n&&!p.includes(o))?"disabled":""} onchange="choose(${o})"><span><b>${L[k]}.</b> ${q.o[o]}</span></label>`).join("")}
  ${S.hint[i]&&!open?`<div class="hint"><b>Hint:</b> ${q.h}</div>`:""}${open?`<div class="exp"><b>${right(i)?"Correct.":p.length?"Wrong.":"Not answered."}</b> ${q.e}</div>`:""}</div>
  ${open?"":`<div class="bar">${S.hint[i]?"":`<button class="alt" onclick="mark('hint',${i})">Show hint</button>`}${p.length===q.n?`<button onclick="mark('seen',${i})">Show answer</button>`:""}</div>`}
  <div class="bar"><button ${i?"":"disabled"} onclick="go(${i-1})">Previous</button><button ${i<S.order.length-1?"":"disabled"} onclick="go(${i+1})">Next</button>
  ${S.done?`<button class="alt" onclick="go(-1)">Results</button>`:`<button class="alt" onclick="S.flag[${i}]=!S.flag[${i}];go(${i})">${S.flag[i]?"Remove flag":"Flag for review"}</button>`}</div>`}
// Drawing replaces the buttons and options, so the keyboard focus is put back on the one that had it.
function show(){const main=$("main"),el=document.activeElement,had=main.contains(el),options=()=>[...main.querySelectorAll("input")];
  const at=options().indexOf(el),text=el.textContent;draw();
  if(!had)return;
  (at<0?[...main.querySelectorAll("button")].find(b=>b.textContent===text&&!b.disabled):options()[at])?.focus({preventScroll:true});
  if(!main.contains(document.activeElement))main.focus({preventScroll:true})}
function draw(){
  if(!S){const N=chosen().length;$("status").textContent="";$("timer").textContent="";$("main").innerHTML=`<div class="card"><h2>Before you start</h2><ul>
    <li>${N} scenario questions, ${minutes(N)} minutes, closed book.</li><li>Each question says if you must select one or two answers. Two-answer questions need both to count.</li>
    ${N<FULL?"":"<li>10 of the questions are not scored, as in the real exam. You see which ones only after you submit.</li>"}
    <li>Each question shows its own time, with a target of ${mmss(PER)}. It is only for your information and does not change your score.</li><li>There is no penalty for guessing. You can flag questions and come back to them.</li>
    <li>Each question has a hint. After you select an answer, you can show the correct one with a short explanation. Your answer is then final.</li><li>For real exam conditions, use neither: exam domains and all explanations appear after you submit. The topic of a question appears only with its hint or answer, because it would give away too much.</li><li>Your progress is saved in this browser. The clock keeps running if you close the page.</li></ul>
    <fieldset><legend>Domains in this test</legend><label><input type="checkbox" ${doms.length?"":"checked"} onchange="pickDomain(-1)">All domains (${Q.length})</label>
    ${DOMS.map((d,k)=>`<label><input type="checkbox" ${doms.includes(d)?"checked":""} onchange="pickDomain(${k})">${d} (${Q.filter(q=>q.d===d).length})</label>`).join("")}</fieldset>
    <button onclick="start()">Start exam</button></div>`;return}
  const n=S.order.filter((_,i)=>full(i)).length,ds=[...new Set(S.order.map(i=>Q[i].d))];
  $("status").textContent=(ds.length<DOMS.length?(ds.length>1?ds.length+" domains":ds[0])+" · ":"")+(S.done?"Review":`${n} of ${S.order.length} answered`);if(S.done)$("timer").textContent="";
  $("main").innerHTML=(S.cur<0?result():question())+`<div class="card"><div id="grid">${S.order.map((_,i)=>`<button class="${S.done||S.seen[i]?(right(i)?"right":"wrong"):(full(i)?"ans":"")} ${S.flag[i]?"flag":""} ${i===S.cur?"cur":""}" onclick="go(${i})">${i+1}</button>`).join("")}</div>
  <div class="bar">${S.done?"":`<button onclick="submit(true)">Submit exam</button>`}<button class="alt" onclick="reset()">Start again</button></div></div>`}
function tick(){if(!S||S.done)return;clock();save();if(S.cur>=0)$("pace").innerHTML=pace(S.cur);const s=Math.max(0,Math.round((S.end-Date.now())/1000));
  $("timer").textContent=`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  $("timer").className=s<S.order.length*PER/12?"low":"";if(!s)submit(false)}
// The same paper open in a second tab: both show one attempt. Without this, each would overwrite the other's answers.
addEventListener("storage",e=>{if(e.key!==KEY&&e.key!==null)return;
  const seen=()=>JSON.stringify(S&&{...S,t:0}),before=seen();load();last=Date.now();if(seen()!==before)show()});
show();tick();setInterval(tick,1000);
