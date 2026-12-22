"use strict";
const $=id=>document.getElementById(id);
let BANK=[],PROBLEMS=[],exam=[],picked={},finished=false,deadline=null,timerInt=null,seed=0;
const KEY="chm3101-final-exam-v2",EKEY="chm3101-final-essays-v2";let essays={};try{essays=JSON.parse(localStorage.getItem(EKEY))||{}}catch(e){} Object.values(essays).forEach(st=>{if(st)st.revealed=false});try{localStorage.removeItem("chm3101-final-exam-v1");localStorage.removeItem("chm3101-final-essays-v1")}catch(e){} function saveEssays(){try{localStorage.setItem(EKEY,JSON.stringify(essays))}catch(e){}}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,rng){const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function glossify(text,gl){let out=esc(text);Object.keys(gl||{}).sort((a,b)=>b.length-a.length).forEach(term=>{const re=new RegExp("("+term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","i");out=out.replace(re,'<button type="button" class="gloss" data-meaning="'+esc(gl[term])+'">$1</button>')});return out}
function save(){try{localStorage.setItem(KEY,JSON.stringify({seed,ids:exam.map(q=>q.id),optOrder:exam.map(q=>q.options.map(o=>o.id)),picked,finished,deadline,cat:$("cat").value,count:$("count").value,mins:$("mins").value,mode:$("mode").value,lang:$("lang").value}))}catch(e){}}
function score(){let c=0;exam.forEach(q=>{if(picked[q.id]===q.correctId)c++});return c}
function updateBar(){const a=Object.keys(picked).length;$("score").textContent=`Score: ${score()} / ${exam.length} · Answered: ${a} / ${exam.length} · Seed: ${seed}`;$("barFill").style.width=(exam.length?a/exam.length*100:0)+"%"}
function whyNot(q){return q.options.filter(o=>o.id!==q.correctId).map(o=>`<li dir="ltr"><b>${esc(o.text)}</b> — does not match the principle in the explanation above. <span class="ar" lang="ar" dir="rtl">لا يطابق المبدأ المشروح فوق.</span></li>`).join("")}
function feedbackHTML(q){const lang=$("lang").value,correct=q.options.find(o=>o.id===q.correctId);let h=`<p><span class="label">Correct:</span> <span dir="ltr">${esc(correct.text)}</span></p>`;
 if(lang!=="ar")h+=`<p><span class="label">Explanation:</span> ${esc(q.explanationEn)}</p>`;
 if(lang!=="en")h+=`<p class="ar" lang="ar" dir="rtl"><span class="label">الشرح:</span> ${esc(q.explanationAr)}</p>`;
 h+=`<p><span class="label">Why not the others? / ليه الباقي غلط؟</span></p><ul class="why">${whyNot(q)}</ul>`;return h}
function renderCard(q,idx){const card=document.createElement("section");card.className="q-card";card.id="card-"+q.id;
 const showFb=finished||($("mode").value==="practice"&&picked[q.id]);
 card.innerHTML=`<div class="q-meta"><span class="badge">${esc(q.source)}</span><span class="badge">${esc(q.category)}</span><span class="badge topic">${esc(q.topic)} · ${esc(q.topicAr)}</span></div>
 <h2 class="q-title" lang="en" dir="ltr">${idx+1}. ${glossify(q.question,q.glossary)}</h2><div class="options"></div>
 ${showFb?`<div class="feedback">${feedbackHTML(q)}</div>`:""}`;
 const box=card.querySelector(".options");
 q.options.forEach((o,i)=>{const b=document.createElement("button");b.type="button";b.className="opt";b.textContent="ABCDE"[i]+". "+o.text;
  if(picked[q.id]===o.id)b.classList.add("picked");
  if(showFb){b.disabled=true;if(o.id===q.correctId)b.classList.add("correct");else if(picked[q.id]===o.id)b.classList.add("wrong")}
  b.onclick=()=>{if(finished)return;picked[q.id]=o.id;save();const fresh=renderCard(q,idx);card.replaceWith(fresh);updateBar();
   const nb=fresh.querySelectorAll(".opt")[i];if(nb)nb.focus({preventScroll:true})};
  box.appendChild(b)});
 card.querySelectorAll(".gloss").forEach(g=>g.onclick=e=>{e.stopPropagation();showPop(g)});
 return card}
function showPop(el){document.querySelectorAll(".pop").forEach(p=>p.remove());const p=document.createElement("div");p.className="pop";p.lang="ar";p.dir="rtl";p.textContent=el.dataset.meaning;document.body.appendChild(p);
 const r=el.getBoundingClientRect();let top=r.bottom+scrollY+6;if(r.bottom+70>innerHeight)top=r.top+scrollY-46;
 p.style.top=top+"px";p.style.left=Math.max(12,Math.min(r.left+scrollX,innerWidth-p.offsetWidth-12))+"px";
 setTimeout(()=>document.addEventListener("click",()=>p.remove(),{once:true}),0)}
function renderAll(onlyWrong){const root=$("quiz");root.innerHTML="";exam.forEach((q,i)=>{if(onlyWrong&&picked[q.id]===q.correctId)return;root.appendChild(renderCard(q,i))});updateBar()}
function topics(){const m={};exam.forEach(q=>{m[q.topic]=m[q.topic]||{n:0,c:0,ar:q.topicAr};if(picked[q.id]){m[q.topic].n++;if(picked[q.id]===q.correctId)m[q.topic].c++}});return m}
function renderResults(){const m=topics();let h=`<h2>Result / النتيجة: ${score()} / ${exam.length} (${exam.length?Math.round(score()/exam.length*100):0}%)</h2>`;
 Object.entries(m).sort((a,b)=>(a[1].c/Math.max(1,a[1].n))-(b[1].c/Math.max(1,b[1].n))).forEach(([t,v])=>{const pct=v.n?Math.round(v.c/v.n*100):0;const weak=v.n>=3&&pct<70;
  h+=`<div class="topic-row"><span>${esc(t)} · <span class="ar" lang="ar" dir="rtl">${esc(v.ar)}</span> ${weak?"⚠️ weak / ضعيف":""}</span><b>${v.c}/${v.n} (${pct}%)</b></div><div class="bar"><i style="width:${pct}%"></i></div>`});
 const done=PROBLEMS.filter((p,i)=>(essays[i]&&essays[i].text&&essays[i].text.trim())).length;h+=`<p><b>Essay problems / الأسئلة المقالية:</b> ${done}/${PROBLEMS.length} attempted / تمت محاولتها — self-checked, not auto-graded / مراجعة ذاتية بدون تصحيح تلقائي.</p>`;$("results").innerHTML=h;$("results").hidden=false}
function startTimer(){clearInterval(timerInt);const tick=()=>{if(!deadline){$("timer").textContent="";return}let s=Math.max(0,Math.round((deadline-Date.now())/1000));
  $("timer").textContent="⏱ "+String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
  if(s<=0&&!finished)finish()};tick();timerInt=setInterval(tick,500)}
function newExam(pool){seed=($("seed").value?parseInt($("seed").value,10):Math.floor(Math.random()*1e9))>>>0;$("seed").value=seed;
 const rng=mulberry32(seed);let src=pool||BANK.filter(q=>$("cat").value==="All"||q.category===$("cat").value);
 const n=$("count").value==="all"?src.length:Math.min(parseInt($("count").value,10),src.length);
 exam=shuffle(src,rng).slice(0,n).map(q=>({...q,options:shuffle(q.options,rng)}));
 picked={};finished=false;deadline=Date.now()+parseInt($("mins").value,10)*60000;
 $("results").hidden=true;renderAll(false);startTimer();save();scrollTo({top:0})}
function finish(){finished=true;deadline=null;clearInterval(timerInt);$("timer").textContent="⏱ 00:00";renderAll(false);renderProblems();renderResults();save()}
function restore(){try{const s=JSON.parse(localStorage.getItem(KEY));if(!s||!s.ids||!s.ids.length)return false;
  if(s.finished){try{localStorage.removeItem(KEY)}catch(e){} return false} seed=s.seed;$("seed").value=seed;$("cat").value=s.cat;$("count").value=s.count;$("mins").value=s.mins;$("mode").value=s.mode;$("lang").value=s.lang;
  exam=s.ids.map((id,i)=>{const q=BANK.find(x=>x.id===id);if(!q)return null;return{...q,options:s.optOrder[i].map(oid=>q.options.find(o=>o.id===oid))}}).filter(Boolean);
  picked=s.picked||{};finished=!!s.finished;deadline=finished?null:s.deadline;
  renderAll(false);if(finished)renderResults();startTimer();return true}catch(e){return false}}

const RUBRICS=[
[["Set up calibration / slope from standards","عملت المعايرة وحسبت الميل من القياسيات"],["Used sample signal 238 in the calibration equation","استخدمت إشارة العينة 238 في معادلة المعايرة"],["Got about 5.28 mg Na/L with units","وصلت لحوالي 5.28 mg Na/L بالوحدات"]],
[["Regression slope and intercept calculated","حسبت ميل الانحدار والجزء المقطوع"],["Found phosphorus concentration about 5146 mg/L","وجدت تركيز الفوسفور حوالي 5146 mg/L"],["Converted P mass to Na₂HPO₄ mass using molar masses","حوّلت كتلة الفوسفور لكتلة Na₂HPO₄ بالكتل المولية"],["Purity about 95.5%","النقاوة حوالي 95.5%"]]];
function renderProblems(){const root=$("problems");root.innerHTML="";PROBLEMS.forEach((p,i)=>{essays[i]=essays[i]||{text:"",revealed:false,checks:[]};const st=essays[i];const card=document.createElement("article");card.className="essay-card";
card.innerHTML=`<h3 dir="ltr">Essay ${i+1}. ${esc(p.title)}</h3><p dir="ltr">${esc(p.body)}</p><label class="essay-label">Your solution / حلك<textarea rows="7" dir="auto" placeholder="Write your steps, equations, units and final answer… / اكتب الخطوات والمعادلات والوحدات والنتيجة النهائية…">${esc(st.text||"")}</textarea></label><div class="row"><button type="button" class="btn amber reveal">Reveal model solution / اظهر الحل النموذجي</button><span class="essay-status">${st.text&&st.text.trim()?"Attempt saved ✓ / المحاولة محفوظة":"Write an attempt first / اكتب محاولة الأول"}</span></div><div class="model" ${st.revealed?"":"hidden"}><p dir="ltr"><b>Model solution:</b> ${esc(p.sol_en)}</p><p class="ar" lang="ar" dir="rtl"><b>الحل النموذجي:</b> ${esc(p.sol_ar)}</p><h4>Self-check / راجع نفسك</h4>${(RUBRICS[i]||[]).map((r,j)=>`<label class="check"><input type="checkbox" data-j="${j}" ${st.checks&&st.checks[j]?"checked":""}> <span>${esc(r[0])} — <span class="ar" lang="ar" dir="rtl">${esc(r[1])}</span></span></label>`).join("")}</div>`;
const ta=card.querySelector("textarea"),btn=card.querySelector(".reveal"),status=card.querySelector(".essay-status"),model=card.querySelector(".model");
const sync=()=>{btn.disabled=!(ta.value.trim()||finished);status.textContent=ta.value.trim()?"Attempt saved ✓ / المحاولة محفوظة":"Write an attempt first / اكتب محاولة الأول"};
ta.oninput=()=>{st.text=ta.value;saveEssays();sync()};sync();
btn.onclick=()=>{st.revealed=true;saveEssays();model.hidden=false;btn.disabled=true};
card.querySelectorAll(".check input").forEach(c=>c.onchange=()=>{st.checks=st.checks||[];st.checks[+c.dataset.j]=c.checked;saveEssays()});
root.appendChild(card)})}
async function init(){const r=await fetch("questions.json?v=20261223b");const d=await r.json();BANK=d.questions;PROBLEMS=d.problems;
 $("bankInfo").textContent=`${BANK.length} questions · Final 2026 (45) · Final 2025 (28) · Mid Term (22) · 2nd Exam (14) · AFS (7) · Misc/Num (12) · + 2 worked problems`;
 const cats=["All",...new Set(BANK.map(q=>q.category))];$("cat").innerHTML=cats.map(c=>`<option>${esc(c)}</option>`).join("");
 renderProblems();
 try{localStorage.removeItem(KEY)}catch(e){} newExam()}
$("newBtn").onclick=()=>{$("seed").value="";newExam()};
$("seedBtn").onclick=()=>newExam();
$("finishBtn").onclick=finish;
$("wrongBtn").onclick=()=>{if(!finished)finish();renderAll(true)};
$("allBtn").onclick=()=>renderAll(false);
$("weakBtn").onclick=()=>{const m=topics();const weak=Object.keys(m).filter(t=>m[t].n>=3&&m[t].c/m[t].n<0.7);
 if(!weak.length){alert("No weak topic yet (needs ≥3 answered and <70%). / مفيش موضوع ضعيف لسه.");return}
 $("seed").value="";newExam(BANK.filter(q=>weak.includes(q.topic)))};
$("lang").onchange=()=>{renderAll(false);save()};
init().catch(e=>{$("quiz").innerHTML="<p>Failed to load question bank. Reload. / فشل تحميل البنك، حدّث الصفحة.</p>"});
