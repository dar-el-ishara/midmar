"use strict";
/* Exercise Physiology Pro - engine. Content lives in content*.js (window.D). */
const D=window.D;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const LS="epp_v1";

/* ===== شاشة التعريف: النص كله هنا في ثابت واحد ===== */
const APP_INTRO={
 key:"epp_intro_v1",
 en:"Exercise Physiology Pro",
 t:"فسيولوجيا التمرين برو",
 s:"مرجع عربي عملي لفسيولوجيا التمرين: تفهم استجابة الجسم للجهد، وتقرأ أرقام لاعبك، وتختار الحمل على أساس علمي.",
 points:[
  "38 درساً موزّعة على 18 وحدة، من العضلة والتنفس إلى الهرمونات والتغذية والتأهيل.",
  "حاسبات واختبارات ميدانية تحسب النتيجة وتفسّرها لك بحدودها.",
  "كل معلومة لها مصدر مذكور، وما هو ناقص مكتوب بصراحة."
 ],
 btn:"ابدأ",
 menu:"ما هذا التطبيق؟"
};
function introSeen(){try{return !!localStorage.getItem(APP_INTRO.key)}catch(e){return true}}
/* ===== عزل الأكواد المركّبة (خطط/نتائج/تواريخ/نطاقات) ===== */
function isoCodes(root){
 if(!root)return;
 const NUM='[\\u0660-\\u0669]{1,4}(?:\\.[\\u0660-\\u0669]{1,4})?';
 const RE=new RegExp('(?<![\\u0660-\\u0669.])('+NUM+'(?:[-\\u2013]'+NUM+')+)(?![\\u0660-\\u0669.])','g');
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[];
 let n;while(n=w.nextNode()){const p=n.parentNode;if(!p)continue;
  if(/^(SCRIPT|STYLE|INPUT|TEXTAREA|TITLE)$/.test(p.nodeName))continue;
  if(p.closest&&p.closest(".en,code,[dir=ltr],.iso"))continue;
  RE.lastIndex=0;if(RE.test(n.nodeValue))list.push(n);}
 for(const t of list){
  const str=t.nodeValue;RE.lastIndex=0;
  const frag=document.createDocumentFragment();let last=0,m;
  while((m=RE.exec(str))){
   if(m.index>last)frag.appendChild(document.createTextNode(str.slice(last,m.index)));
   const parts=m[1].split(/[-\u2013]/);
   const b=document.createElement("bdi");
   b.className="iso"+((parts.length>=3&&str.trim()===m[1])?" plan":"");
   b.textContent=m[1];frag.appendChild(b);last=m.index+m[1].length;}
  if(last<str.length)frag.appendChild(document.createTextNode(str.slice(last)));
  if(t.parentNode)t.parentNode.replaceChild(frag,t);}
}
function showIntro(){
 if(document.getElementById("introOv"))return;
 const o=document.createElement("div");o.className="intro";o.id="introOv";
 o.innerHTML=`<div class="intro-card"><div class="intro-en" dir="ltr">${esc(APP_INTRO.en)}</div><h2>${esc(APP_INTRO.t)}</h2><p>${esc(APP_INTRO.s)}</p><ul>${APP_INTRO.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><button class="b" id="introGo">${esc(APP_INTRO.btn)}</button></div>`;
 document.body.appendChild(o);document.body.classList.add("intro-open");
 const g=document.getElementById("introGo");
 if(g)g.onclick=()=>{try{localStorage.setItem(APP_INTRO.key,"1")}catch(e){}o.remove()};
 arNum(o);
}

let S;
function load(){try{S=JSON.parse(localStorage.getItem(LS))}catch(e){S=null}
 S=Object.assign({done:{},scores:[],tests:[],loads:[],well:[],ans:{}},S||{})}
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){alert("تعذر الحفظ على الجهاز (التخزين ممتلئ أو معطل).")}}
load();
const fmt=(n,d=1)=>Number.isFinite(n)?(+n.toFixed(d)).toLocaleString("en"):"-";
const mods=D.modules, allLessons=mods.flatMap(m=>m.lessons.map(l=>Object.assign({},l,{mod:m.id})));
const lessonById=id=>allLessons.find(l=>l.id===id)||allLessons.find(l=>(D.alias&&D.alias[id])===l.id), modById=id=>mods.find(m=>m.id===id);
const total=allLessons.length, doneN=()=>allLessons.filter(l=>S.done[l.id]).length;

/* ---------- blocks ---------- */
function blocks(bs){return bs.map(b=>{
 if(b.t==="p")return `<p>${b.x}</p>`;
 if(b.t==="h")return `<h3>${b.x}</h3>`;
 if(b.t==="ul")return `<ul>${b.x.map(i=>`<li>${i}</li>`).join("")}</ul>`;
 if(b.t==="note")return `<div class="note"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3l10 18H2zM12 10v5M12 18h.01'/></svg> ${b.x}</div>`;
 if(b.t==="warn")return `<div class="warn"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 6l12 12M18 6L6 18'/></svg> ${b.x}</div>`;
 if(b.t==="fb")return `<div class="fb"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8l3 2-1 4h-4l-1-4zM12 8V3M15 10l5-2M14 14l3 5M10 14l-3 5M9 10L4 8'/></svg> <b>في كرة القدم:</b> ${b.x}</div>`;
 if(b.t==="table")return `<div class="tw"><table><thead><tr>${b.x[0].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${b.x.slice(1).map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
 if(b.t==="viz")return `<div class="card" id="viz-${b.x}">${(VIZ[b.x]||(()=>"?"))()}</div>`;
 if(b.t==="calc")return `<div class="card">${calcHTML(b.x)}</div>`;
 return ""}).join("")}
function termsHTML(ids){if(!ids||!ids.length)return"";
 return `<div class="card"><h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> مصطلحات الدرس</h3>${ids.map(i=>{const t=D.terms.find(x=>x.id===i);if(!t)return"";
 return `<div class="term"><b>${esc(t.ar)}</b> <span class="en">${esc(t.en)}</span> <small>(النطق: ${esc(t.pr)})</small><br><small>${t.d}</small></div>`}).join("")}</div>`}

/* ---------- visualizations ---------- */
const VIZ={};
VIZ.energy=()=>{return `<h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M13 2L4 14h7l-1 8 9-12h-7z'/></svg> منحنى مساهمة أنظمة الطاقة (رسم توضيحي)</h3>
<svg viewBox="0 0 340 210" id="enSvg" style="width:100%">
<rect x="35" y="10" width="295" height="150" fill="none" stroke="var(--bd)"/>
<path d="M35 12 C60 12 70 60 100 110 S150 158 180 160" fill="none" stroke="var(--atp)" stroke-width="3"/>
<path d="M35 158 C60 150 80 90 110 70 S160 70 200 110 S270 156 330 160" fill="none" stroke="var(--gly)" stroke-width="3" stroke-dasharray="6 3"/>
<path d="M35 160 C100 158 140 150 190 125 S270 60 330 30" fill="none" stroke="var(--aer)" stroke-width="3" stroke-dasharray="2 3"/>
<line id="enLine" x1="35" x2="35" y1="10" y2="160" stroke="var(--tx)" stroke-width="1.5"/>
<text x="38" y="178" font-size="9" fill="var(--mut)">1 ث</text><text x="95" y="178" font-size="9" fill="var(--mut)">10 ث</text><text x="140" y="178" font-size="9" fill="var(--mut)">1 د</text><text x="195" y="178" font-size="9" fill="var(--mut)">10 د</text><text x="250" y="178" font-size="9" fill="var(--mut)">1 س</text><text x="300" y="178" font-size="9" fill="var(--mut)">2 س+</text>
<text x="170" y="198" font-size="10" fill="var(--tx)" text-anchor="middle">زمن الجهد الأقصى (مقياس لوغاريتمي تقريبي)</text>
<text x="8" y="90" font-size="9" fill="var(--mut)" transform="rotate(-90 8 90)">المساهمة النسبية (شكل تخطيطي)</text></svg>
<p><span style="color:var(--atp)">━</span> <span style="color:var(--tx)">ATP-PCr</span> &nbsp; <span style="color:var(--gly)">╍</span> <span style="color:var(--tx)">تحلل سكري</span> &nbsp; <span style="color:var(--aer)">┅</span> <span style="color:var(--tx)">تأكسدي</span></p>
<label>حرّك الشريط لتختار زمن الجهد: <b id="enT"></b></label>
<input type="range" dir="ltr" id="enR" min="0" max="100" value="3">
<div class="res" id="enTxt"></div>
<div class="note">الرسم تخطيطي لتوضيح الفكرة: لا يعطي نسباً رقمية، لأن المساهمات الفعلية تختلف باختلاف اللاعب ونوع التمرين وطريقة القياس. الأنظمة الثلاثة تعمل معاً دائماً ولا يتوقف أحدها تماماً.</div>`};
const ENP=[[0,"1 ثانية","نظام ATP-PCr هو الأعلى مساهمة في الثواني الأولى من الجهد الأقصى. الأكسجين موجود لكن إمداده أبطأ."],
[18,"10 ثواني","ما زال ATP-PCr كبيراً، والتحلل السكري (Glycolysis) يرتفع بسرعة."],
[34,"30 ثانية","التحلل السكري اللاهوائي مساهمته كبيرة، ومخزون PCr ينخفض بوضوح."],
[50,"1–2 دقيقة","مرحلة انتقالية: مساهمة التحلل السكري عالية ومساهمة النظام الهوائي تتزايد."],
[70,"10 دقائق","النظام الهوائي (Oxidative) هو المسيطر على إنتاج ATP."],
[86,"30 دقيقة – ساعة","الهوائي هو المصدر الرئيسي، والدهون تزيد مساهمتها كلما قلّت الشدة وطالت المدة."],
[100,"ساعتان فأكثر","جهد طويل بشدة أقل: النظام الهوائي، مع أهمية المخزون من الجلايكوجين والتغذية والسوائل."]];
VIZ.sarc=()=>`<h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12'/></svg> السارْكومير (وحدة الانقباض)</h3><svg viewBox="0 0 320 150" id="sarSvg" style="width:100%"></svg>
<label>طول السارْكومير: <b id="sarT"></b></label><input type="range" dir="ltr" id="sarR" min="0" max="100" value="20">
<div class="res" id="sarTxt"></div>
<div class="note">رسم تعليمي مبسط. الأطوال الحقيقية بالميكرون تختلف، ولا نعرض أرقاماً هنا.</div>`;
VIZ.heart=()=>`<h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z'/></svg> دورة القلب (رسم مبسط)</h3><svg viewBox="0 0 300 220" id="hSvg" style="width:100%"></svg>
<div class="row"><button class="b s" data-hp="0">انبساط (Diastole)</button><button class="b s" data-hp="1">انقباض الأذينين</button><button class="b s" data-hp="2">انقباض البطينين</button></div>
<div class="res" id="hTxt"></div>`;
VIZ.body=()=>`<h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 8v7M8 11h8M12 15l-3 6M12 15l3 6'/></svg> خريطة أجهزة الجسم أثناء الجهد (اضغط على العضو)</h3>
<svg viewBox="0 0 220 300" id="bodySvg" style="width:100%;max-height:340px">
<circle cx="110" cy="40" r="26" fill="#303030"/><rect x="82" y="68" width="56" height="110" rx="22" fill="#303030"/>
<rect x="46" y="72" width="24" height="95" rx="11" fill="#303030"/><rect x="150" y="72" width="24" height="95" rx="11" fill="#303030"/>
<rect x="84" y="176" width="24" height="115" rx="11" fill="#303030"/><rect x="112" y="176" width="24" height="115" rx="11" fill="#303030"/>
<g data-o="brain" style="cursor:pointer"><circle cx="110" cy="38" r="15" fill="#FF8C3A"/><path transform='translate(100.7,29.9) scale(0.779)' d='M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V4a3 3 0 0 0-3 0zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></g>
<g data-o="lungs" style="cursor:pointer"><ellipse cx="92" cy="105" rx="13" ry="22" fill="#FF8C3A"/><ellipse cx="128" cy="105" rx="13" ry="22" fill="#FF8C3A"/><path transform='translate(100.7,97.9) scale(0.779)' d='M12 4v9M11 8C8 8 5 12 4 17c0 3 3 3 5 1l2-3M13 8c3 0 6 4 7 9 0 3-3 3-5 1l-2-3' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></g>
<g data-o="heart" style="cursor:pointer"><circle cx="112" cy="122" r="11" fill="#F07827"/></g>
<g data-o="muscle" style="cursor:pointer"><rect x="86" y="200" width="20" height="60" rx="9" fill="#F07827"/><rect x="114" y="200" width="20" height="60" rx="9" fill="#F07827"/><path transform='translate(100.7,222.9) scale(0.779)' d='M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></g>
<g data-o="skin" style="cursor:pointer"><rect x="48" y="90" width="20" height="40" rx="9" fill="#d97706"/><path transform='translate(48.6,102.9) scale(0.779)' d='M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></g>
<g data-o="gut" style="cursor:pointer"><rect x="94" y="148" width="32" height="22" rx="9" fill="#e6b84c"/><path transform='translate(100.7,151.9) scale(0.779)' d='M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-2 6 0 8v10' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/></g>
</svg><div class="res" id="bodyTxt">اختر عضواً لترى دوره أثناء التمرين.</div>`;
const BODY={brain:["الجهاز العصبي المركزي","يرسل أوامر التجنيد العضلي، وينظم التنفس والدورة الدموية، ويسهم في الإحساس بالتعب.","neuro-1"],
lungs:["الجهاز التنفسي","يزيد التهوية (Ventilation) لتبادل O₂ و CO₂.","resp-1"],
heart:["القلب","يرفع النتاج القلبي (Cardiac output) بزيادة معدل النبض وحجم الضربة.","cardio-1"],
muscle:["العضلات الهيكلية","تحوّل الطاقة الكيميائية (ATP) إلى قوة وحركة وحرارة.","musc-1"],
skin:["الجلد والتعرق","يفقد الحرارة بالعرق والتبخر وبزيادة تدفق الدم للجلد.","thermo-1"],
gut:["الجهاز الهضمي والتغذية","مصدر الوقود والسوائل؛ يقلّ تدفق الدم إليه أثناء الجهد الشديد.","nut-1"]};
function initViz(){
 const r=$("#enR");if(r){const upd=()=>{const v=+r.value;let c=ENP[0];ENP.forEach(p=>{if(v>=p[0])c=p});$("#enT").textContent=c[1];$("#enTxt").textContent=c[2];$("#enLine").setAttribute("x1",35+v*2.95);$("#enLine").setAttribute("x2",35+v*2.95)};r.oninput=upd;upd()}
 const s=$("#sarR");if(s){const upd=()=>{const v=+s.value/100;const W=300,zl=20,zr=zl+W*(1-0.35*v)*0.9;
  const L=W*(1-0.35*v)*0.9,mid=zl+L/2,thick=L*0.5+10;const th0=zl,th1=mid-thick/2;
  let h=`<rect x="${zl}" y="20" width="4" height="110" fill="var(--tx)"/><rect x="${zl+L}" y="20" width="4" height="110" fill="var(--tx)"/>`;
  for(let i=0;i<4;i++){const y=30+i*26;
   h+=`<line x1="${zl+4}" x2="${zl+4+L*0.42}" y1="${y}" y2="${y}" stroke="var(--atp)" stroke-width="3"/><line x1="${zl+L}" x2="${zl+L-L*0.42}" y1="${y}" y2="${y}" stroke="var(--atp)" stroke-width="3"/>`}
  for(let i=0;i<3;i++){const y=43+i*26;h+=`<line x1="${mid-L*0.3}" x2="${mid+L*0.3}" y1="${y}" y2="${y}" stroke="var(--aer)" stroke-width="7" stroke-linecap="round"/>`}
  h+=`<text x="${zl}" y="142" font-size="9" fill="var(--mut)">Z</text><text x="${zl+L}" y="142" font-size="9" fill="var(--mut)">Z</text><text x="${mid}" y="12" font-size="10" text-anchor="middle" fill="var(--aer)">ميوسين (خيوط سميكة)</text><text x="${zl+L*0.2}" y="144" font-size="10" fill="var(--atp)">أكتين (خيوط رفيعة)</text>`;
  $("#sarSvg").innerHTML=h;$("#sarT").textContent=v<.33?"مسترخٍ / ممتد":v<.66?"انقباض متوسط":"منقبض بشدة";
  $("#sarTxt").innerHTML=v<.33?"الخيوط الرفيعة (أكتين) والسميكة (ميوسين) متداخلة جزئياً فقط.":v<.66?"رؤوس الميوسين تشدّ الأكتين نحو المركز، فتقترب خطوط Z من بعضها.":"تداخل أكبر بين الخيوط وقصر السارْكومير. الخيوط نفسها لا تتقصّر؛ تنزلق فوق بعضها (Sliding filament theory).";};s.oninput=upd;upd()}
 const hs=$("#hSvg");if(hs){const T=["الأذينان والبطينان مسترخيان، والدم يدخل الأذينين ثم يمتلئ البطينان معظمهما بشكل سلبي.","الأذينان ينقبضان ويدفعان باقي الدم إلى البطينين.","البطينان ينقبضان: الأيمن يدفع الدم إلى الرئتين والأيسر إلى الشريان الأورطي وبقية الجسم. الصمامات الأذينية البطينية تُغلق."];
  const draw=p=>{const c=(a)=>a?"#e74c3c":"#f5a3a3";let h=`<rect x="40" y="30" width="95" height="50" rx="18" fill="${p==1?"#F07827":"#d97706"}" opacity=".85"/><rect x="165" y="30" width="95" height="50" rx="18" fill="${p==1?"#F07827":"#e67e73"}" opacity=".85"/><rect x="40" y="90" width="95" height="100" rx="22" fill="${p==2?"#8e1b10":"#d97706"}" opacity=".85"/><rect x="165" y="90" width="95" height="100" rx="22" fill="${p==2?"#8e1b10":"#e67e73"}" opacity=".85"/>`;
   h+=`<text x="88" y="60" font-size="11" text-anchor="middle" fill="#fff">أذين أيمن</text><text x="212" y="60" font-size="11" text-anchor="middle" fill="#fff">أذين أيسر</text><text x="88" y="145" font-size="11" text-anchor="middle" fill="#fff">بطين أيمن</text><text x="212" y="145" font-size="11" text-anchor="middle" fill="#fff">بطين أيسر</text>`;
   h+=`<text x="150" y="16" font-size="10" text-anchor="middle" fill="var(--mut)">الأزرق: دم قليل الأكسجين — الأحمر: دم غني بالأكسجين (تصوير مبسط)</text>`;
   h+=p==0?`<text x="150" y="208" font-size="11" text-anchor="middle" fill="var(--tx)">↓ امتلاء</text>`:p==1?`<text x="150" y="208" font-size="11" text-anchor="middle" fill="var(--tx)">↓ الأذينان ← البطينان</text>`:`<text x="150" y="208" font-size="11" text-anchor="middle" fill="var(--tx)">↑ البطينان ← الرئتان / الجسم</text>`;
   hs.innerHTML=h;$("#hTxt").textContent=T[p]};
  document.querySelectorAll("[data-hp]").forEach(b=>b.onclick=()=>draw(+b.dataset.hp));draw(0)}
 document.querySelectorAll("#bodySvg g[data-o]").forEach(g=>g.onclick=()=>{const b=BODY[g.dataset.o];$("#bodyTxt").innerHTML=`<b>${b[0]}</b><br>${b[1]}<br><a class="b" href="#/lesson/${b[2]}">افتح الدرس</a>`});
}

/* ---------- calculators ---------- */
const num=(id)=>{const v=$("#"+id).value.trim().replace(",",".");return v===""?NaN:Number(v)};
const CALCS={
hrmax:{t:"HRmax التقديري",en:"Estimated maximal heart rate",f:[["age","العمر","سنة",5,90]],
 fn:v=>{const tan=208-0.7*v.age,fox=220-v.age;return `<b>${fmt(tan,0)}</b> نبضة/د (معادلة Tanaka)<br>للمقارنة: <b>${fmt(fox,0)}</b> نبضة/د (220 − العمر)<div class="note">تقدير إحصائي لمتوسط مجموعة، وليس قياساً لك. الفرق الفردي قد يصل إلى عشر نبضات أو أكثر. المعادلتان وُضعتا من بيانات بالغين، ولا تُستخدمان بحذر مع الأطفال. القياس الميداني أو المعملي أدق.</div>`},
 form:"HRmax = 208 − 0.7 × العمر (Tanaka وزملاؤه, 2001) ، والقديمة: 220 − العمر"},
hrz:{t:"مناطق النبض",en:"Heart-rate zones",f:[["hrmax","HRmax (مقاس أو مقدر)","نبضة/د",120,230],["hrrest","النبض وقت الراحة (اختياري لطريقة Karvonen)","نبضة/د",30,100,1]],
 fn:v=>{const z=[[50,60,"استشفاء/خفيف جدا"],[60,70,"خفيف"],[70,80,"متوسط"],[80,90,"شديد"],[90,100,"شديد جداً"]];let h="";
  if(Number.isFinite(v.hrrest)){if(v.hrrest>=v.hrmax)return "ERR:النبض وقت الراحة يجب أن يكون أقل من HRmax.";
   h+="<b>طريقة Karvonen (احتياطي النبض HRR)</b><table><tr><th>المنطقة</th><th>%HRR</th><th>النبض</th></tr>"+z.map(a=>`<tr><td>${a[2]}</td><td>${a[0]}–${a[1]}%</td><td>${fmt(v.hrrest+(v.hrmax-v.hrrest)*a[0]/100,0)} – ${fmt(v.hrrest+(v.hrmax-v.hrrest)*a[1]/100,0)}</td></tr>`).join("")+"</table>"}
  h+="<b>طريقة %HRmax</b><table><tr><th>المنطقة</th><th>%HRmax</th><th>النبض</th></tr>"+z.map(a=>`<tr><td>${a[2]}</td><td>${a[0]}–${a[1]}%</td><td>${fmt(v.hrmax*a[0]/100,0)} – ${fmt(v.hrmax*a[1]/100,0)}</td></tr>`).join("")+"</table>";
  return h+`<div class="note">تقسيم 5 مناطق بخطوات 10% هو اصطلاح شائع في التدريب وليس حداً فسيولوجياً ثابتاً. حدود العتبات تختلف من لاعب لآخر.</div>`},
 form:"معادلة كارفونين: النبض المستهدف = نبض الراحة + النسبة × (أقصى نبض − نبض الراحة) ؛ وبنسبة من أقصى نبض: النبض = النسبة × أقصى نبض"},
co:{t:"النتاج القلبي",en:"Cardiac output",f:[["hr","معدل النبض","نبضة/د",20,240],["sv","حجم الضربة","مل",20,250]],
 fn:v=>`النتاج القلبي = <b>${fmt(v.hr*v.sv/1000,2)}</b> لتر/دقيقة`+`<div class="note">قيمة حسابية من رقمين تدخلهما أنت، وليست قياساً طبياً للنتاج القلبي. القياس الفعلي يحتاج أجهزة (مثل إيكو القلب أو طرق إعادة التنفس).</div>`,
 form:"Q = HR × SV  (مل/د ÷ 1000 = لتر/د)"},
fick:{t:"معادلة فيك لـ VO₂",en:"Fick equation",f:[["hr","معدل النبض","نبضة/د",30,230],["sv","حجم الضربة","مل",30,250],["avo2","فرق الأكسجين الشرياني الوريدي (a-vO₂diff)","مل O₂ / 100 مل دم",1,25,.1],["bm","كتلة الجسم (اختياري)","كجم",15,150,.1]],
 fn:v=>{const q=v.hr*v.sv/1000,vo2=q*v.avo2*10;let h=`Q = <b>${fmt(q,2)}</b> لتر/د<br>VO₂ = <b>${fmt(vo2/1000,2)}</b> لتر/د (مطلق)`;if(Number.isFinite(v.bm))h+=`<br>VO₂ النسبي = <b>${fmt(vo2/v.bm,1)}</b> مل/كجم/د`;return h+`<div class="note">تمرين تعليمي لفهم أن VO₂ = توصيل (القلب) × استخلاص (العضلات). القيم التي تدخلها هي افتراضاتك، لذلك النتيجة ليست قياساً.</div>`},
 form:"VO₂ = Q × (a-v̄O₂diff) ؛ مل/100مل × 10 = مل/لتر"},
vo2c:{t:"تحويل VO₂ المطلق والنسبي و METs",en:"Absolute / relative VO₂",f:[["abs","VO₂ مطلق","لتر/د",0.2,8,.01],["bm","كتلة الجسم","كجم",15,150,.1]],
 fn:v=>{const r=v.abs*1000/v.bm;return `VO₂ النسبي = <b>${fmt(r,1)}</b> مل/كجم/د<br>= <b>${fmt(r/3.5,1)}</b> METs (1 MET ≈ 3.5 مل/كجم/د بالاتفاق)`},
 form:"نسبي = (مطلق × 1000) ÷ الكتلة ؛ MET = نسبي ÷ 3.5"},
cooper:{t:"اختبار كوبر 12 دقيقة → VO₂max تقديري",en:"Cooper 12-min run",f:[["d","المسافة في 12 دقيقة","متر",800,5000,1]],
 fn:v=>{const r=(v.d-504.9)/44.73;return `VO₂max التقديري = <b>${fmt(r,1)}</b> مل/كجم/د`+`<div class="note">تقدير من أداء ميداني وليس قياساً معملياً لـ VO₂max. يتأثر بالدافعية وطريقة التوزيع والتجربة في الجري. المعادلة مأخوذة من دراسة على بالغين، ولا تُطبق على الأطفال كأنها قياس. للمقارنة بنفس اللاعب عبر الزمن استخدم المسافة نفسها.</div>`},
 form:"VO₂max ≈ (المسافة بالمتر − 504.9) ÷ 44.73 (معادلة كوبر الشائعة للبالغين)"},
rock:{t:"اختبار روكبورت للمشي (بالغون)",en:"روكبورت 1-mile walk",f:[["wt","كتلة الجسم","كجم",35,200,.1],["age","العمر (الدراسة الأصلية 30–69)","سنة",18,79],["sex","الجنس: 1 = ذكر ، 0 = أنثى","",0,1,1],["tm","زمن مشي 1 ميل (1609 م)","دقيقة",8,30,.01],["hr","النبض عند نهاية المشي","نبضة/د",60,220]],
 fn:v=>{if(v.sex!==0&&v.sex!==1)return"ERR:الجنس يجب أن يكون 0 أو 1.";const lb=v.wt*2.20462;const r=132.853-0.0769*lb-0.3877*v.age+6.315*v.sex-3.2649*v.tm-0.1565*v.hr;return `VO₂max التقديري = <b>${fmt(r,1)}</b> مل/كجم/د`+(v.age<30||v.age>69?`<div class="warn">العمر خارج مدى الدراسة الأصلية (30–69). النتيجة أقل موثوقية.</div>`:"")+`<div class="note">تقدير من عينة بالغين. غير مناسب للأطفال والناشئين.</div>`},
 form:"VO₂max = 132.853 − 0.0769×الوزن(رطل) − 0.3877×العمر + 6.315×الجنس − 3.2649×الزمن(د) − 0.1565×HR (Kline وزملاؤه, 1987)"},
uth:{t:"نسبة النبض",en:"HRmax/HRrest method",f:[["hrmax","HRmax (مقاس)","نبضة/د",120,230],["hrrest","نبض الراحة","نبضة/د",30,100]],
 fn:v=>{if(v.hrrest>=v.hrmax)return"ERR:نبض الراحة يجب أن يكون أقل من HRmax.";return `VO₂max التقديري = <b>${fmt(15.3*v.hrmax/v.hrrest,1)}</b> مل/كجم/د<div class="note">فكرة الطريقة أن VO₂max يتناسب مع النسبة HRmax÷HRrest. تقدير تقريبي وليس قياساً، وخطؤه الفردي ملحوظ. HRmax الأفضل أن يكون مقاساً.</div>`},
 form:"VO₂max ≈ 15.3 × (HRmax ÷ HRrest) (Uth وزملاؤه, 2004)"},
yoyo:{t:"اختبار اليويو المتقطع IR1 → VO₂max تقديري",en:"اختبار اليويو المتقطع IR1 estimate",f:[["d","إجمالي المسافة","متر",40,4000,20]],
 fn:v=>{if(v.d%20!==0)return"ERR:مسافة اليويو تُحسب بمضاعفات 20 م (كل مكوك 2×20 م = 40 م؛ الأرقام المسجلة تكون مضاعفات 40 عادة).";return `VO₂max التقديري = <b>${fmt(0.0084*v.d+36.4,1)}</b> مل/كجم/د<div class="note">المعادلة نُشرت من دراسة على بالغين مدرّبين، وغير موصى باستخدامها كقياس للأطفال. الاختبار نفسه يقيس القدرة على الجري المتقطع، والمسافة هي النتيجة الأهم للمقارنة.</div>`},
 form:"VO₂max ≈ 0.0084 × المسافة(م) + 36.4 (بانغسبو وزملاؤه, 2008)"},
spd:{t:"السرعة من المسافة والزمن",en:"Speed from distance/time",f:[["d","المسافة","متر",1,20000,.1],["t","الزمن","ثانية",0.5,7200,.01]],
 fn:v=>`السرعة = <b>${fmt(v.d/v.t,2)}</b> م/ث = <b>${fmt(v.d/v.t*3.6,1)}</b> كم/س`,form:"v = d ÷ t ؛ كم/س = م/ث × 3.6"},
jump:{t:"ارتفاع القفز من زمن الطيران",en:"Jump height (flight time)",f:[["t","زمن الطيران","ثانية",0.1,1.2,.001]],
 fn:v=>`الارتفاع = <b>${fmt(9.81*v.t*v.t/8*100,1)}</b> سم<div class="note">الطريقة تفترض أن الجسم يهبط في نفس وضع الإقلاع (لا تثني الركبتين في الهواء)، وأن القياس بجهاز دقيق. التطبيق على فيديو أو ساعة توقيت عادية يعطي خطأ كبيراً.</div>`,form:"h = g × t² ÷ 8 ، g = 9.81 م/ث²"},
wing:{t:"وينجيت: القدرة والتعب",en:"وينجيت power",f:[["load","الحمل (المقاومة)","كجم",1,15,.1],["dpr","مسافة الدورة الواحدة للعجلة (Monark 894E ≈ 6)","متر",1,10,.1],["pk","أعلى دورات في 5 ثوان","دورة",3,40,.1],["mn","أقل دورات في 5 ثوان","دورة",1,40,.1],["tot","إجمالي الدورات في 30 ثانية","دورة",15,200,.1],["bm","كتلة الجسم","كجم",15,150,.1]],
 fn:v=>{if(v.mn>v.pk)return"ERR:أقل دورات يجب ألا تزيد عن أعلى دورات.";const k=v.load*9.81*v.dpr;const pp=k*v.pk/5,mp=k*v.tot/30,mnp=k*v.mn/5;return `أعلى قدرة (5 ث) = <b>${fmt(pp,0)}</b> واط (${fmt(pp/v.bm,1)} واط/كجم)<br>القدرة المتوسطة (30 ث) = <b>${fmt(mp,0)}</b> واط (${fmt(mp/v.bm,1)} واط/كجم)<br>مؤشر التعب = <b>${fmt((pp-mnp)/pp*100,0)}</b>%<div class="note">يعتمد على إعداد جهاز الدراجة وبروتوكول الحمل الذي يحدده المختبر. لا تقارن نتائجك بجداول بدون نفس البروتوكول.</div>`},
 form:"القدرة (واط) = الحمل(كجم)×9.81×مسافة الدورة×الدورات ÷ الزمن ؛ مؤشر التعب = (أعلى − أقل) ÷ أعلى × 100"},
rsa:{t:"اختبار تكرار العدو (RSA)",en:"Repeated sprint ability",f:[["times","أزمنة العدوات (ثواني) مفصولة بفواصل","ثانية",0,0]],text:true,
 fn:v=>{const a=String(v.times).split(/[,،\s;]+/).filter(Boolean).map(Number);if(a.length<2)return"ERR:أدخل عدوتين على الأقل.";if(a.some(x=>!(x>0.5&&x<60)))return"ERR:كل زمن يجب أن يكون رقماً بين 0.5 و 60 ثانية.";const best=Math.min(...a),sum=a.reduce((x,y)=>x+y,0),dec=100*(sum/(best*a.length)-1);return `عدد العدوات: ${a.length}<br>أفضل زمن: <b>${fmt(best,2)}</b> ث ، متوسط: <b>${fmt(sum/a.length,2)}</b> ث ، المجموع: <b>${fmt(sum,2)}</b> ث<br>نسبة التراجع (Sdec) = <b>${fmt(dec,1)}</b>%<div class="note">قارن بنفس اللاعب وبنفس البروتوكول فقط (عدد العدوات والمسافة والراحة).</div>`},
 form:"Sdec% = 100 × (مجموع الأزمنة ÷ (أفضل زمن × العدد) − 1) (جليستر وزملاؤه, 2008)"},
hrr:{t:"استشفاء النبض",en:"Heart-rate recovery",f:[["pk","النبض عند نهاية الجهد","نبضة/د",80,230],["r1","النبض بعد دقيقة راحة","نبضة/د",40,220]],
 fn:v=>{if(v.r1>v.pk)return"ERR:نبض بعد الدقيقة لا يجب أن يزيد عن نبض نهاية الجهد في هذه الحالة.";return `HRR(1 د) = <b>${fmt(v.pk-v.r1,0)}</b> نبضة<div class="note">كل لاعب يقارَن بنفسه عبر الزمن بنفس شدة الجهد ونفس وضع الراحة. تأثر الاستشفاء بالحرارة والجفاف والنوم والتوتر. لا نعطي حدوداً للتشخيص.</div>`},form:"HRR = HR(نهاية الجهد) − HR(بعد 1 دقيقة)"},
srpe:{t:"حمل الجلسة (sRPE)",en:"Session RPE load",f:[["rpe","RPE (مقياس CR10: 0–10)","",0,10,.5],["min","مدة الجلسة","دقيقة",5,300,1]],
 fn:v=>`حمل الجلسة = <b>${fmt(v.rpe*v.min,0)}</b> وحدة اعتباطية (AU)`,form:"حمل الجلسة = RPE × المدة بالدقائق (فوستر وزملاؤه, 2001)"},
sweat:{t:"معدل التعرق ونسبة فقد الوزن",en:"Sweat rate",f:[["pre","الوزن قبل","كجم",15,150,.01],["post","الوزن بعد (بنفس الملابس وبعد المسح)","كجم",15,150,.01],["fl","السوائل المشروبة","لتر",0,5,.01],["ur","البول أثناء الجلسة","لتر",0,2,.01],["min","مدة الجلسة","دقيقة",10,300,1]],
 fn:v=>{const loss=v.pre-v.post+v.fl-v.ur;if(loss<-1)return"ERR:الأرقام غير منطقية (الوزن بعد أعلى جداً من قبل).";const pct=(v.pre-v.post)/v.pre*100;return `معدل التعرق = <b>${fmt(loss/(v.min/60),2)}</b> لتر/ساعة<br>نسبة تغير كتلة الجسم = <b>${fmt(pct,1)}</b>%`+(pct>=2?`<div class="warn">فقد كتلة الجسم 2% أو أكثر يُعد جفافاً أثناء الجهد في توصيات ACSM ويؤثر على الأداء. اشرب بحسب الخطة وراقب الأعراض.</div>`:"")+`<div class="note">1 كجم ≈ 1 لتر ماء تقريباً. المعدل يتغير مع الحرارة والشدة وارتداء الملابس.</div>`},form:"عرق (لتر) = وزن قبل − وزن بعد + سوائل − بول ؛ المعدل = عرق ÷ الساعات"},
beep:{t:"اختبار البيب: المسافة المقطوعة",en:"20 m shuttle distance",f:[["sh","إجمالي المكاكيك المكتملة (كل مكوك = 20 م)","مكوك",1,300,1]],
 fn:v=>`المسافة = <b>${fmt(v.sh*20,0)}</b> م`+`<div class="note">تحويل المستوى/المكوك إلى VO₂max يحتاج جدولاً أو معادلة ليجيه الأصلية حسب العمر والبروتوكول، ولا نقدّم رقماً لا نتأكد منه. سجّل المستوى والمكوك ثم قارن بنفس اللاعب.</div>`,form:"المسافة = عدد المكاكيك × 20 م"}
};
const calcOrder=["hrmax","hrz","co","fick","vo2c","cooper","rock","uth","yoyo","beep","spd","jump","wing","rsa","hrr","srpe","sweat"];
function calcHTML(id){const c=CALCS[id];if(!c)return"";
 return `<div data-calc="${id}"><h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2'/></svg> ${c.t}</h3>`+
 c.f.map(f=>f[0]==="times"?`<label>${f[1]}</label><input id="c-${id}-${f[0]}" placeholder="مثال: 6.9, 7.0, 7.1" dir="ltr">`:`<label>${f[1]}${f[2]?` (${f[2]})`:""}</label><input id="c-${id}-${f[0]}" type="number" inputmode="decimal" step="${f[5]||"any"}" min="${f[3]}" max="${f[4]}" dir="ltr">`).join("")+
 `<button class="b g" data-run="${id}">احسب</button><div class="res" id="r-${id}" style="display:none"></div><div class="src"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2'/></svg> ${c.form}</div></div>`}
function runCalc(id){const c=CALCS[id],box=$("#r-"+id),v={};let err=null;
 for(const f of c.f){const el=$(`#c-${id}-${f[0]}`);if(f[0]==="times"){v.times=el.value;if(!el.value.trim())err="أدخل الأزمنة.";continue}
  const raw=el.value.trim().replace(",",".");const x=raw===""?NaN:Number(raw);
  const optional=/اختياري/.test(f[1]);
  if(raw===""&&optional){v[f[0]]=NaN;continue}
  if(!Number.isFinite(x)){err=`أدخل رقماً صحيحاً في: ${f[1]}`;break}
  if(x<f[3]||x>f[4]){err=`القيمة خارج المدى المنطقي (${f[3]} إلى ${f[4]}) في: ${f[1]}`;break}
  v[f[0]]=x}
 box.style.display="block";
 if(err){box.innerHTML=`<span class="err"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 6l12 12M18 6L6 18'/></svg> ${err}</span>`;return}
 const o=c.fn(v);box.innerHTML=typeof o==="string"&&o.startsWith("ERR:")?`<span class="err"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 6l12 12M18 6L6 18'/></svg> ${o.slice(4)}</span>`:o}

/* ---------- tests registry ---------- */
const TESTS=[
["cooper","كوبر 12 د (مسافة)","م","hi"],["yoyo","اختبار اليويو المتقطع IR1 (مسافة)","م","hi"],["sixmin","6 دقائق جري (مسافة)","م","hi"],["beep","البيب (مكاكيك)","مكوك","hi"],
["sprint","عدو (زمن)","ث","lo"],["rsabest","RSA أفضل زمن","ث","lo"],["rsadec","RSA نسبة التراجع","%","lo"],["cmj","قفز (ارتفاع)","سم","hi"],["agil","رشاقة (زمن)","ث","lo"],
["rhr","نبض الراحة","نبضة/د","lo"],["hrr","استشفاء النبض 1 د","نبضة","hi"],["wpeak","وينجيت أعلى قدرة","واط","hi"],["vo2lab","VO₂max معملي","مل/كجم/د","hi"],["vo2est","VO₂max تقديري","مل/كجم/د","hi"]];

/* ---------- charts ---------- */
function lineChart(pts,unit){if(pts.length<1)return"";const W=320,H=160,p=34;
 const ys=pts.map(a=>a.y),mn=Math.min(...ys),mx=Math.max(...ys),rg=(mx-mn)||1;
 const X=i=>p+(pts.length===1?(W-2*p)/2:i*(W-2*p)/(pts.length-1)),Y=y=>H-p-(y-mn)/rg*(H-2*p);
 let s=`<svg viewBox="0 0 ${W} ${H}" style="width:100%"><rect x="${p}" y="10" width="${W-p-8}" height="${H-p-10}" fill="none" stroke="var(--bd)"/>`;
 s+=`<polyline fill="none" stroke="var(--pri)" stroke-width="2.5" points="${pts.map((a,i)=>X(i)+","+Y(a.y)).join(" ")}"/>`;
 pts.forEach((a,i)=>{s+=`<circle cx="${X(i)}" cy="${Y(a.y)}" r="4" fill="var(--pri2)"/><text x="${X(i)}" y="${Y(a.y)-7}" font-size="9" text-anchor="middle" fill="var(--tx)">${fmt(a.y,2)}</text><text x="${X(i)}" y="${H-14}" font-size="8" text-anchor="middle" fill="var(--mut)">${esc(a.x)}</text>`});
 return s+`<text x="4" y="12" font-size="9" fill="var(--mut)">${esc(unit)}</text></svg>`}
function barChart(items,unit){const mx=Math.max(1,...items.map(i=>i.y));return `<div>${items.map(i=>`<div style="margin:4px 0"><small>${esc(i.x)} — <b>${fmt(i.y,0)}</b> ${unit}</small><div class="bar"><i style="width:${i.y/mx*100}%"></i></div></div>`).join("")}</div>`}

/* ---------- pages ---------- */
const V=()=>$("#view");
const pct=()=>Math.round(doneN()/total*100);
function weak(){const m={};S.scores.forEach(s=>{(m[s.topic]=m[s.topic]||{n:0,ok:0,mod:s.mod}).n++;if(s.ok)m[s.topic].ok++});
 return Object.entries(m).filter(([k,x])=>x.n>=2&&x.ok/x.n<0.6).map(([k,x])=>({topic:k,mod:x.mod,rate:x.ok/x.n}))}
const pages={
home(){const w=weak();const nextL=allLessons.find(l=>!S.done[l.id]);
 return `<div class="card"><h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5'/></svg> جامعة فسيولوجيا التمرين</h2><p>منصة عربية تعليمية لفسيولوجيا التمرين وعلوم الرياضة، من الصفر حتى المستوى المتقدم، مع تطبيق في كرة القدم.</p>
 <div class="bar"><i style="width:${pct()}%"></i></div><small>أنجزت ${doneN()} من ${total} درساً (${pct()}%)</small>
 ${nextL?`<p><a class="b" href="#/lesson/${nextL.id}">▶ أكمل: ${nextL.t}</a></p>`:"<p><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3l2.5 6 6.5.5-5 4.3 1.6 6.4L12 16.5 6.4 20.2 8 13.8 3 9.5 9.5 9z'/></svg> أنهيت كل الدروس!</p>"}
 ${w.length?`<div class="note"><b>مواضيع ضعيفة تحتاج مراجعة:</b> ${w.map(x=>`<a href="#/quiz/${x.mod}">${esc(x.topic)}</a>`).join("، ")}</div>`:""}</div>
 <div class="card">${VIZ.body()}</div>
 <h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> المنهج</h3><div class="grid">${mods.slice(0,2).map(modCard).join("")}</div><p><a href="#/curriculum" style="display:inline-block;margin-top:8px;padding:9px 14px;border-radius:10px;background:#F07827;color:#14161A;font-weight:800;text-decoration:none">شوف المنهج كله ←</a></p>
 `},
curriculum(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> المنهج الدراسي</h2><div class="grid">${mods.map(modCard).join("")}</div>`},
module(id){const m=modById(id);if(!m)return"غير موجود";
 return `<div class="card" style="border-top:5px solid ${m.c}"><h2>${m.ic} ${m.t}</h2><p>${m.d}</p>
 <a class="b g" href="#/quiz/${m.id}"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h4L19 9l-4-4L4 16zM13 7l4 4'/></svg> اختبار الوحدة (${(D.quiz[m.id]||[]).length} سؤال)</a></div>
 ${m.lessons.map((l,i)=>`<a class="card" style="display:block;text-decoration:none;color:var(--tx)" href="#/lesson/${l.id}"><b>${S.done[l.id]?"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg>":"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 4h16v16H4z'/></svg>"} ${i+1}. ${l.t}</b> <span class="pill">${l.lv}</span></a>`).join("")}`},
lesson(id){const l=lessonById(id);if(!l)return"غير موجود";const m=modById(l.mod),i=m.lessons.findIndex(x=>x.id===l.id);
 const prev=m.lessons[i-1],next=m.lessons[i+1];
 return `<p><a href="#/module/${m.id}"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 5l7 7-7 7'/></svg> ${m.t}</a></p><div class="card" style="border-top:5px solid ${m.c}"><h2>${l.t}</h2> <span class="pill">${l.lv}</span>
 ${blocks(l.b)}
 ${l.key?`<div class="fb" style="background:rgba(217,119,6,.12);border-color:var(--pri)"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M14 10a4 4 0 1 0-1 2.5L21 20v-3h-3v-3h-3zM8 8h.01'/></svg> <b>أهم النقاط:</b><ul>${l.key.map(k=>`<li>${k}</li>`).join("")}</ul></div>`:""}
 ${l.src?`<div class="src"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8'/></svg> المصادر: ${l.src.map(s=>{const r=D.refs.find(x=>x.id===s);return r?`<a href="#/more/refs">${esc(r.short)}</a>`:""}).join("، ")}</div>`:""}
 <button class="b g" id="doneBtn">${S.done[id]?"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg> تم الإنجاز (اضغط للإلغاء)":"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg> أنهيت هذا الدرس"}</button></div>
 ${termsHTML(l.terms)}
 <div class="row">${prev?`<a class="b s" href="#/lesson/${prev.id}">→ ${prev.t}</a>`:""}${next?`<a class="b" href="#/lesson/${next.id}">${next.t} ←</a>`:`<a class="b" href="#/quiz/${m.id}"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h4L19 9l-4-4L4 16zM13 7l4 4'/></svg> اختبار الوحدة</a>`}</div>`},
tools(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 8h18v12H3zM9 8V5h6v3M3 13h18'/></svg> الأدوات</h2><div class="grid">
 <a class="mod" href="#/calc" style="--c:var(--pri2)"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2'/></svg></span><b>الحاسبات (${calcOrder.length})</b></a>
 <a class="mod" href="#/lab" style="--c:var(--pri)"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2l-5-10V3M8 15h8'/></svg></span><b>مختبر الاختبارات وتسجيل النتائج</b></a>
 <a class="mod" href="#/monitor" style="--c:var(--acc)"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 20h18M5 16l4-5 4 3 6-8'/></svg></span><b>مراقبة التدريب والحمل</b></a>
 <a class="mod" href="#/vizlab" style="--c:var(--aer)"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4'/></svg></span><b>الرسوم التفاعلية</b></a>
 <a class="mod" href="#/more/glossary" style="--c:var(--gly)"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg></span><b>قاموس المصطلحات</b></a></div>`},
calc(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2'/></svg> الحاسبات</h2><div class="note">كل الحاسبات تتحقق من المدخلات وتعرض المعادلة والمصدر. النتائج تقديرات تعليمية وليست قياسات طبية.</div>${calcOrder.map(i=>`<div class="card">${calcHTML(i)}</div>`).join("")}`},
vizlab(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4'/></svg> الرسوم التفاعلية</h2><div class="card">${VIZ.energy()}</div><div class="card">${VIZ.sarc()}</div><div class="card">${VIZ.heart()}</div><div class="card">${VIZ.body()}</div>`},
lab(){const sel=S.labSel||"cooper";const t=TESTS.find(x=>x[0]===sel);
 const players=[...new Set(S.tests.map(x=>x.p))];
 const rows=S.tests.filter(x=>x.k===sel).sort((a,b)=>a.d.localeCompare(b.d));
 const byP={};rows.forEach(r=>(byP[r.p]=byP[r.p]||[]).push(r));
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M9 3h6M10 3v6L5 19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2l-5-10V3M8 15h8'/></svg> مختبر الاختبارات</h2>
 <div class="card"><h3>سجّل نتيجة</h3>
 <label>الاختبار</label><select id="tk">${TESTS.map(x=>`<option value="${x[0]}" ${x[0]===sel?"selected":""}>${x[1]}</option>`).join("")}</select>
 <label>اسم اللاعب / الكود (يُخزّن على جهازك فقط)</label><input id="tp" list="pl" placeholder="مثال: لاعب 1"><datalist id="pl">${players.map(p=>`<option value="${esc(p)}">`).join("")}</datalist>
 <div class="row"><div><label>التاريخ</label><input id="td" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div><label>النتيجة (${t[2]})</label><input id="tv" type="number" step="any" inputmode="decimal" dir="ltr"></div></div>
 <label>ملاحظة (ظروف الاختبار: حرارة، ملعب...)</label><input id="tn">
 <button class="b g" id="tadd">حفظ</button><div class="err" id="terr"></div></div>
 <div class="card"><h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 20V12M10 20V6M15 20V10M20 20V4'/></svg> ${t[1]}</h3>${rows.length?Object.entries(byP).map(([p,a])=>`<h4>${esc(p)} ${a.some(x=>x.demo)?'<span class="pill">تجريبي</span>':""}</h4>${lineChart(a.map(r=>({x:r.d.slice(5),y:r.v})),t[2])}${a.length>1?cmpText(a,t):""}`).join(""):"لا نتائج بعد لهذا الاختبار."}
 <div class="note">المقارنة هنا بين نتائج نفس اللاعب في نفس الاختبار فقط. لا نعرض معايير عامة لأن المعايير تعتمد على العمر والجنس والبروتوكول، ولا تُطبق معايير الكبار على الأطفال.</div></div>
 <div class="card"><h3>كل السجلات</h3>${S.tests.length?`<table><tr><th>التاريخ</th><th>اللاعب</th><th>الاختبار</th><th>النتيجة</th><th></th></tr>${S.tests.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(r=>`<tr><td>${r.d}</td><td>${esc(r.p)}</td><td>${(TESTS.find(x=>x[0]===r.k)||[0,r.k])[1]}</td><td dir="ltr">${r.v}</td><td><button class="b r" data-deltest="${r.id}">حذف</button></td></tr>`).join("")}</table>`:"لا سجلات."}
 <button class="b s" id="tdemo"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 5v14M5 12h14'/></svg> تحميل بيانات تجريبية</button> <button class="b r" id="tdemoDel"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13'/></svg> حذف التجريبية فقط</button></div>
 <h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> بطاقات شرح الاختبارات</h3><div class="grid">${D.testcards.map(c=>`<a class="mod" href="#/test/${c.id}"><b>${c.t}</b></a>`).join("")}</div>`},
test(id){const c=D.testcards.find(x=>x.id===id);if(!c)return"غير موجود";
 return `<p><a href="#/lab">← المختبر</a></p><div class="card"><h2>${c.t}</h2><span class="pill">${c.cat}</span>
 <table>${[["الهدف",c.purpose],["المعدات",c.equip],["البروتوكول",c.proto],["وحدة القياس",c.unit],["الحساب",c.calc],["التفسير",c.interp],["حدود الاختبار",c.lim],["احتياطات السلامة",c.safe]].map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table>
 ${window.animHTML?animHTML(c.id):""}${window.vidHTML?vidHTML(c.id):""}
 ${window.stepArt?stepArt(c.id):""}
 ${c.calcId?`<div class="card">${calcHTML(c.calcId)}</div>`:""}
 ${c.src?`<div class="src"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M20 11l-8 8a5 5 0 0 1-7-7l9-9a3.5 3.5 0 0 1 5 5l-9 9a2 2 0 0 1-3-3l8-8'/></svg> ${c.src}</div>`:""}</div>`},
monitor(){const L=S.loads.slice().sort((a,b)=>a.d.localeCompare(b.d));
 const week=weekSummary();
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 20h18M5 16l4-5 4 3 6-8'/></svg> مراقبة التدريب</h2>
 <div class="card"><h3>سجّل جلسة (sRPE)</h3><div class="row"><div><label>التاريخ</label><input id="ld" type="date" value="${new Date().toISOString().slice(0,10)}"></div><div><label>RPE (0–10)</label><input id="lr" type="number" min="0" max="10" step="0.5" dir="ltr"></div><div><label>المدة (دقيقة)</label><input id="lm" type="number" min="5" max="300" dir="ltr"></div></div>
 <button class="b g" id="ladd">إضافة</button><div class="err" id="lerr"></div>
 <div class="src"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 17L17 3l4 4L7 21zM8 12l2 2M11 9l2 2M14 6l2 2'/></svg> الحمل = RPE × الدقائق (فوستر وزملاؤه, 2001). RPE مقياس شخصي: يُسأل اللاعب بعد 20–30 دقيقة من انتهاء الجلسة ليعكس الجلسة كلها.</div></div>
 <div class="card"><h3>ملخص الأسبوع الأخير (آخر 7 أيام ميلادية)</h3>${week}</div>
 <div class="card"><h3>سجل الجلسات</h3>${L.length?barChart(L.slice(-14).map(x=>({x:x.d+(x.demo?" (تجريبي)":""),y:x.rpe*x.min})),"AU"):"لا جلسات."}
 ${L.length?`<table><tr><th>التاريخ</th><th>RPE</th><th>دقائق</th><th>الحمل</th><th></th></tr>${L.slice().reverse().map(x=>`<tr><td>${x.d}</td><td>${x.rpe}</td><td>${x.min}</td><td>${x.rpe*x.min}</td><td><button class="b r" data-delload="${x.id}">حذف</button></td></tr>`).join("")}</table>`:""}
 <button class="b s" id="ldemo"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 5v14M5 12h14'/></svg> بيانات تجريبية</button> <button class="b r" id="ldemoDel"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13'/></svg> حذف التجريبية فقط</button></div>
 <div class="card"><h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11h.01'/></svg> جاهزية يومية (مؤشرات ذاتية)</h3><p>قيّم 1 (سيئ جداً) إلى 5 (ممتاز). المقارنة بخط الأساس الشخصي للاعب، لا بحدود عامة.</p>
 <div class="row"><div><label>النوم</label><input id="w1" type="number" min="1" max="5" dir="ltr"></div><div><label>الإجهاد العضلي</label><input id="w2" type="number" min="1" max="5" dir="ltr"></div><div><label>المزاج</label><input id="w3" type="number" min="1" max="5" dir="ltr"></div><div><label>التعب العام</label><input id="w4" type="number" min="1" max="5" dir="ltr"></div></div>
 <button class="b g" id="wadd">حفظ</button><div class="err" id="werr"></div>${wellView()}
 <div class="note">الاستبيان الذاتي أداة مساعدة، وليس تشخيصاً. الانخفاض عن المتوسط الشخصي لعدة أيام سبب لمحادثة مع اللاعب وضبط الحمل، لا لقرار آلي.</div></div>
 <div class="card">${calcHTML("hrz")}</div><div class="card">${calcHTML("srpe")}</div>`},
quiz(id){return quizPage(id)},
tutor(){return tutorPage()},
progress(){const sc=S.scores,ok=sc.filter(x=>x.ok).length;const w=weak();
 const perMod=mods.map(m=>{const ls=m.lessons,d=ls.filter(l=>S.done[l.id]).length;const qs=sc.filter(s=>s.mod===m.id);return {m,d,n:ls.length,q:qs.length,ok:qs.filter(x=>x.ok).length}});
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4'/></svg> تقدمي</h2><div class="card"><b>الدروس:</b> ${doneN()}/${total} (${pct()}%)<div class="bar"><i style="width:${pct()}%"></i></div><br><b>الأسئلة المجابة:</b> ${sc.length} — صحيح ${ok}${sc.length?` (${Math.round(ok/sc.length*100)}%)`:""}</div>
 <div class="card"><h3>حسب الوحدة</h3>${perMod.map(p=>`<div style="margin:8px 0"><a href="#/module/${p.m.id}">${p.m.ic} ${p.m.t}</a><br><small>دروس ${p.d}/${p.n} — أسئلة ${p.ok}/${(D.quiz[p.m.id]||[]).length}</small><div class="bar"><i style="width:${p.d/p.n*100}%"></i></div></div>`).join("")}</div>
 <div class="card"><h3>المواضيع الضعيفة</h3>${w.length?w.map(x=>`<p><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 3l10 18H2zM12 10v5M12 18h.01'/></svg> ${esc(x.topic)} — نجاح ${Math.round(x.rate*100)}% <a href="#/quiz/${x.mod}">راجع واختبر</a></p>`).join(""):"مفيش (يظهر الموضوع هنا بعد إجابتين على الأقل مع نجاح أقل من 60%)."}</div>
 <div class="card"><h3>توصية المراجعة</h3>${w.length?"ابدأ بالمواضيع أعلاه ثم أعد اختبار الوحدة.":(nextLessonRec())}</div>
 <div class="card"><button class="b r" id="resetAll"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13'/></svg> مسح كل بياناتي (دروس، نتائج، سجلات)</button></div>`},
more(sub){if(sub==="refs")return refsPage();if(sub==="glossary")return glossPage();if(sub==="honest")return honestPage();
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'/></svg> المزيد</h2><div class="grid">
 <a class="mod" href="#/more/refs"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg></span><b>المراجع العلمية</b></a>
 <a class="mod" href="#/more/glossary"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg></span><b>القاموس والنطق</b></a>
 <a class="mod" href="#/progress"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4'/></svg></span><b>تقدمي</b></a>
 <a class="mod" href="#/more/honest"><span class="ic"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg></span><b>ما هو كامل وما هو ناقص</b></a></div>
 <div class="card"><h3>عن التطبيق</h3><button class="b s" id="introBtn">${esc(APP_INTRO.menu)}</button></div>`}
};
function modCard(m){const d=m.lessons.filter(l=>S.done[l.id]).length;return `<a class="mod" href="#/module/${m.id}" style="--c:${m.c}"><span class="ic">${m.ic}</span><b>${m.t}</b><div class="bar"><i style="width:${d/m.lessons.length*100}%"></i></div><small class="cnt">${d} من ${m.lessons.length} درساً</small></a>`}
function nextLessonRec(){const l=allLessons.find(x=>!S.done[x.id]);return l?`الدرس التالي المقترح: <a href="#/lesson/${l.id}">${l.t}</a>`:"أنهيت كل الدروس. أعد اختبارات الوحدات للتثبيت."}
function cmpText(a,t){const f=a[0].v,l=a[a.length-1].v,d=l-f;const dir=t[3];const better=dir==="hi"?d>0:dir==="lo"?d<0:null;
 return `<p>من ${a[0].d} إلى ${a[a.length-1].d}: تغيّر ${d>0?"+":""}${fmt(d,2)} ${t[2]} (${f} ← ${l}) ${d===0?"":better?"في الاتجاه الأفضل":"في الاتجاه الأسوأ"}.<br><small>الفرق قد يكون ضمن الخطأ الطبيعي للاختبار. لا تفسّره بدون النظر لظروف الاختبار.</small></p>`}
function weekSummary(){const end=new Date();const days=[];for(let i=6;i>=0;i--){const d=new Date(end);d.setDate(d.getDate()-i);days.push(d.toISOString().slice(0,10))}
 const ld=days.map(d=>S.loads.filter(x=>x.d===d).reduce((s,x)=>s+x.rpe*x.min,0));const tot=ld.reduce((a,b)=>a+b,0);
 if(!tot)return"لا جلسات في آخر 7 أيام.";
 const mean=tot/7,sd=Math.sqrt(ld.reduce((s,x)=>s+(x-mean)**2,0)/6);const mono=sd>0?mean/sd:NaN;
 return `<table><tr><th>اليوم</th>${days.map(d=>`<th>${d.slice(5)}</th>`).join("")}</tr><tr><td>الحمل</td>${ld.map(x=>`<td>${x}</td>`).join("")}</tr></table>
 المجموع الأسبوعي: <b>${fmt(tot,0)}</b> AU ، المتوسط اليومي: ${fmt(mean,0)}<br>الرتابة (Monotony) = ${Number.isFinite(mono)?fmt(mono,2):"غير معرّفة (الانحراف المعياري 0)"} ، الإجهاد (Strain) = ${Number.isFinite(mono)?fmt(tot*mono,0):"-"}
 <div class="note">الرتابة = المتوسط ÷ الانحراف المعياري للأحمال اليومية، والإجهاد = المجموع × الرتابة (فوستر 1998). هي مؤشرات وصفية، ولا توجد حدود عالمية تؤكد الإصابة أو الإفراط في التدريب.</div>`}
function wellView(){const w=S.well.slice(-7);if(!w.length)return"<p>لا تسجيلات بعد.</p>";
 const avg=w.reduce((s,x)=>s+x.s,0)/w.length;const last=w[w.length-1];
 return `${lineChart(w.map(x=>({x:x.d.slice(5),y:x.s})),"المجموع (4–20)")}<p>آخر تسجيل: ${last.s} من 20 — متوسط آخر ${w.length} تسجيلات: ${fmt(avg,1)}.</p>`}
function refsPage(){const types=[...new Set(D.refs.map(r=>r.type))];
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> المراجع العلمية</h2><div class="note">كل رابط هنا فتحناه وتأكدنا أنه صفحة المرجع المقصود وقت بناء التطبيق. نميّز بين: كتاب مفتوح (كتاب التشريح ووظائف الأعضاء المفتوح)، أبحاث محكّمة (ملخصها في PubMed)، وبيانات موقف الجمعيات. دروس التطبيق ملخصات تعليمية بصياغتنا، ولا تنسخ نصوص هذه المراجع. بعض الأبحاث قد يتطلب اشتراكاً لقراءة النص الكامل؛ الملخص متاح مجاناً.</div>
 ${types.map(t=>`<h3>${t}</h3>${D.refs.filter(r=>r.type===t).map(r=>`<div class="card"><b>${esc(r.title)}</b><br><small>${esc(r.auth)}</small><br>${esc(r.note)}<br><a href="${r.url}" target="_blank" rel="noopener"><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1'/></svg> افتح المصدر</a></div>`).join("")}`).join("")}`}
function glossPage(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M5 3h10a2 2 0 0 1 2 2v15H7a2 2 0 0 1-2-2zM17 5h2v15h-2M8 7h6M8 11h6'/></svg> قاموس المصطلحات</h2><input id="gq" placeholder="ابحث بالعربي أو الإنجليزي"><div id="gl"></div>`}
function glossList(q){q=norm(q||"");const l=D.terms.filter(t=>!q||norm(t.en+" "+t.ar+" "+t.d).includes(q));
 $("#gl").innerHTML=l.map(t=>`<div class="term card"><b>${esc(t.ar)}</b> <span class="en">${esc(t.en)}</span><br><small>النطق: ${esc(t.pr)}</small><br>${t.d}</div>`).join("")||"لا نتائج."}
function honestPage(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg> الحالة الصادقة للتطبيق</h2><p><small>هذا التطبيق محتوى تعليمي، وليس استشارة طبية أو علاجية. القيم والمعادلات تقديرات تعليمية ما لم يُذكر أنها قياس معملي.</small></p><div class="card">${D.honest}</div>`}

/* ---------- quiz ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
let QZ=null;
function quizPage(id){const pool=id==="final"?Object.entries(D.quiz).flatMap(([m,a])=>a.map(q=>Object.assign({mod:m},q))):(D.quiz[id]||[]).map(q=>Object.assign({mod:id},q));
 const m=modById(id);
 if(!pool.length)return"لا أسئلة.";
 const n=Math.min(id==="final"?20:10,pool.length);
 QZ={id,items:shuffle(pool).slice(0,n),i:0,ok:0};
 return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 20h4L19 9l-4-4L4 16zM13 7l4 4'/></svg> ${id==="final"?"الاختبار الشامل":"اختبار: "+(m?m.t:"")}</h2><div id="qbox"></div>`}
function showQ(){const q=QZ.items[QZ.i],box=$("#qbox");
 if(!q){const r=Math.round(QZ.ok/QZ.items.length*100);box.innerHTML=`<div class="card"><h3>النتيجة: ${QZ.ok}/${QZ.items.length} (${r}%)</h3><p>${r>=80?"ممتاز! تقدر تنتقل للوحدة التالية.":r>=60?"جيد. راجع الأسئلة التي أخطأت فيها.":"تحتاج مراجعة للدروس ثم إعادة الاختبار."}</p><a class="b" href="#/quiz/${QZ.id}">إعادة بأسئلة مختلفة</a> <a class="b s" href="#/progress">تقدمي</a></div>`;return}
 const head=`<div class="card"><small>سؤال ${QZ.i+1} من ${QZ.items.length} — ${esc(q.topic)}${q.ty==="case"?" — دراسة حالة":""}</small>${q.sc?`<div class="note">${q.sc}</div>`:""}<h3>${q.q}</h3>`;
 const fin=(ok)=>{S.scores.push({id:q.id||q.q.slice(0,20),mod:q.mod,topic:q.topic,ok,ts:Date.now()});if(ok)QZ.ok++;save()};
 const nextBtn=`<button class="b" id="qnext">${QZ.i+1<QZ.items.length?"التالي ←":"عرض النتيجة"}</button>`;
 const showEx=(ok,extra)=>{$("#qex").innerHTML=`<div class="res">${ok?"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M4 12.5l5 5L20 6.5'/></svg> إجابة صحيحة":"<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 6l12 12M18 6L6 18'/></svg> إجابة مش صحيحة"}${extra||""}<br>${q.e}</div>${nextBtn}`;$("#qnext").onclick=()=>{QZ.i++;showQ()}};
 if(q.ty==="num"){box.innerHTML=head+`<input id="qn" type="number" step="any" dir="ltr" inputmode="decimal" placeholder="الإجابة${q.u?" ("+q.u+")":""}"><button class="b g" id="qgo">تحقق</button><div id="qex"></div></div>`;
  $("#qgo").onclick=()=>{const x=Number(($("#qn").value||"").replace(",","."));if(!$("#qn").value.trim()||!Number.isFinite(x)){$("#qex").innerHTML='<span class="err">أدخل رقماً.</span>';return}
   const ok=Math.abs(x-q.a)<=(q.tol||0.01);$("#qgo").disabled=true;fin(ok);showEx(ok,ok?"":`<br>الإجابة الصحيحة: <b>${q.a}</b> ${q.u||""}`)};return}
 if(q.ty==="label"){box.innerHTML=head+q.items.map((it,i)=>`<label>${it.l}</label><select id="ql${i}"><option value="">اختر...</option>${shuffle(it.o).map(o=>`<option>${o}</option>`).join("")}</select>`).join("")+`<button class="b g" id="qgo">تحقق</button><div id="qex"></div></div>`;
  $("#qgo").onclick=()=>{const sel=q.items.map((it,i)=>$("#ql"+i).value);if(sel.some(x=>!x)){$("#qex").innerHTML='<span class="err">اختر لكل عنصر.</span>';return}
   const ok=sel.every((s,i)=>s===q.items[i].a);$("#qgo").disabled=true;fin(ok);showEx(ok,ok?"":"<br>الصحيح: "+q.items.map(i=>i.l+" ← "+i.a).join("، "))};return}
 const opts=q.ty==="tf"?["صح","خطأ"]:q.o;const ai=q.ty==="tf"?(q.a?0:1):q.a;
 box.innerHTML=head+opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join("")+`<div id="qex"></div></div>`;
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;document.querySelectorAll(".opt").forEach(x=>{x.disabled=true;if(+x.dataset.i===ai)x.classList.add("ok")});if(i!==ai)b.classList.add("no");const ok=i===ai;fin(ok);showEx(ok)})}

/* ---------- tutor (offline, rule-based) ---------- */
function norm(s){return String(s).replace(/₂/g,"2").replace(/₃/g,"3").toLowerCase().replace(/[\u064B-\u0652\u0640]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\u0621-\u064Aa-z0-9 ]/g," ")}
const STOP=new Set("ما هو هي ماذا كيف لماذا اشرح لي اشرحلي عن في من علي على الي إلى هل ان او و يا ايه يعني معني ازاي ليه عاوز اعرف شرح موضوع the a of is what how".split(" "));
const plainText=l=>l.t+" "+l.en+" "+l.b.map(b=>Array.isArray(b.x)?b.x.flat().join(" "):b.x).join(" ");
const IDX=allLessons.map(l=>({l,n:norm(plainText(l)+" "+(l.terms||[]).map(i=>{const t=D.terms.find(x=>x.id===i);return t?t.en+" "+t.ar:""}).join(" "))}));
function findLesson(q){const toks=norm(q).split(" ").filter(w=>w.length>1&&!STOP.has(w));if(!toks.length)return[];
 return IDX.map(o=>({l:o.l,s:toks.reduce((s,t)=>s+(norm(o.l.t+" "+o.l.en).includes(t)?5:0)+(o.n.includes(t)?1:0),0)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,3)}
function strip(h){return h.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ")}
function tutorReply(q){const n=norm(q);
 if(/اختبر|اسئله|سؤال|تمرين|quiz|practice/.test(n)){const f=findLesson(q.replace(/اختبرني|اسئلة|سؤال|تمرين|quiz|practice/g," "))[0];
  let pool=f?(D.quiz[f.l.mod]||[]).map(x=>Object.assign({mod:f.l.mod},x)):Object.entries(D.quiz).flatMap(([m,a])=>a.map(x=>Object.assign({mod:m},x)));
  const w=weak();if(!f&&w.length)pool=pool.filter(x=>w.some(y=>y.topic===x.topic))||pool;const qs=shuffle(pool).slice(0,3);
  return `<b>أسئلة تدريب${f?" حول "+f.l.t:""}:</b><ol>${qs.map(x=>`<li>${x.q}${x.o?"<br><small>"+x.o.join(" | ")+"</small>":""}<details><summary>الإجابة</summary>${x.ty==="tf"?(x.a?"صح":"خطأ"):x.o?x.o[x.a]:x.a} — ${x.e}</details></li>`).join("")}</ol><a href="#/quiz/${f?f.l.mod:"final"}">ابدأ اختباراً تفاعلياً</a>`}
 if(/مسار|خطه|خطة|learning path|ابدا منين|ابدأ/.test(n)){const rest=allLessons.filter(l=>!S.done[l.id]).slice(0,6),w=weak();
  return `<b>مسارك المقترح:</b><ol>${rest.map(l=>`<li><a href="#/lesson/${l.id}">${l.t}</a></li>`).join("")||"<li>أنهيت كل الدروس.</li>"}</ol>${w.length?"<b>راجع أولاً:</b> "+w.map(x=>x.topic).join("، "):"مفيش مواضيع ضعيفة مسجلة بعد."}<br><small>المسار مبني على الدروس التي لم تنجزها ونتائج اختباراتك فقط.</small>`}
 if(/قارن|الفرق|مقارنه|compare|versus| vs /.test(n)&&/هوائي|لاهوائي|aerobic|anaerobic/.test(n))return D.compareAer;
 if(/تاهيل|اصابه|rehab/.test(n))return `<b>علاقة الفسيولوجيا بالتأهيل:</b> ${D.rehab}<br><a href="#/lesson/${D.rehabLesson}">افتح الدرس</a>`;
 if(/نتيجه|نتائج|فسر|interpret|اختبار كوبر|يويو|yo-yo|cooper|wingate|beep/.test(n)){const f=findLesson(q)[0];const tc=D.testcards.find(c=>norm(c.t+" "+c.en).split(" ").some(w=>w.length>3&&n.includes(w)));
  if(tc)return `<b>تفسير نتائج: ${tc.t}</b><br>${tc.interp}<br><b>حدود الاختبار:</b> ${tc.lim}<br><a href="#/test/${tc.id}">بطاقة الاختبار كاملة</a><br><small>أدخل نتيجتك في <a href="#/lab">المختبر</a> وقارنها بنتائجك السابقة. لا أعطي معايير عامة غير مؤكدة.</small>`}
 if(/ملخص|مراجعه|revision|summary|نقاط/.test(n)){const f=findLesson(q.replace(/ملخص|مراجعه|مراجعة|revision|summary|نقاط/g," "))[0];
  if(f)return `<b>ملخص مراجعة: ${f.l.t}</b><ul>${(f.l.key||[]).map(k=>`<li>${k}</li>`).join("")}</ul><a href="#/lesson/${f.l.id}">افتح الدرس</a>`}
 const t=D.terms.find(x=>n.split(" ").some(w=>w.length>2&&(norm(x.en)===w||norm(x.ar)===w)));
 const fl=findLesson(q);
 if(!fl.length&&!t)return `ما لقيتش درس مطابق لسؤالك في المحتوى الموجود. جرّب كلمة مفتاحية أدق (مثل: VO2max، لاكتات، ATP، التعرق). أنا مدرّس يعتمد على محتوى التطبيق فقط ولا أخترع معلومات.`;
 let out="";if(t)out+=`<b>${esc(t.en)}</b> = ${esc(t.ar)} (${esc(t.pr)}): ${t.d}<br><br>`;
 if(fl.length){const f=fl[0].l;const ps=f.b.filter(b=>b.t==="p").slice(0,2).map(b=>strip(b.x));out+=`<b>من درس «${f.t}»:</b><br>${ps.join("<br>")}${f.key?`<ul>${f.key.slice(0,4).map(k=>`<li>${k}</li>`).join("")}</ul>`:""}<a href="#/lesson/${f.id}">افتح الدرس كاملاً</a>${fl.length>1?"<br>دروس ذات صلة: "+fl.slice(1).map(x=>`<a href="#/lesson/${x.l.id}">${x.l.t}</a>`).join("، "):""}`}
 return out+`<br><small>الإجابة مقتبسة من دروس التطبيق (محتوى مراجَع بالمصادر)، وليست توليداً حراً.</small>`}
function tutorPage(){return `<h2><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M6 9h12a1 1 0 0 1 1 1v8H5v-8a1 1 0 0 1 1-1zM12 5v4M9 13h.01M15 13h.01M9 16h6M2 12v3M22 12v3'/></svg> مدرّس الفسيولوجيا</h2><div class="note">مدرّس مجاني يعمل بدون إنترنت: يبحث في دروس التطبيق ويلخص ويولّد أسئلة ويقترح مساراً. هو ليس نموذج ذكاء اصطناعي توليدياً، ولا يخترع معلومات أو مراجع. إذا لم يجد إجابة يقول ذلك.</div>
 <div class="card"><div class="tut" id="tchat"><div class="msg a">اسألني: «اشرح ATP»، «قارن بين الهوائي واللاهوائي»، «ملخص مراجعة اللاكتات»، «اختبرني في القلب»، «اقترح لي مسار»، «فسر نتيجة كوبر».</div></div>
 <div class="row" style="margin-top:6px"><input id="tq" placeholder="اكتب سؤالك..."><button class="b" id="tgo" style="flex:0 0 80px">إرسال</button></div>
 <div class="row"><button class="b s tq">قارن بين الهوائي واللاهوائي</button><button class="b s tq">اقترح لي مسار تعلم</button><button class="b s tq">اختبرني</button><button class="b s tq">اشرح VO2max</button></div></div>`}

/* ---------- router & events ---------- */
function route(){const h=location.hash.replace(/^#\/?/,"")||"home";const [p,a]=h.split("/");
 const fn=(p==='lesson'&&!a)?(pages.curriculum||pages.home):(pages[p]||pages.home);V().innerHTML=fn(a);window.scrollTo(0,0);
 document.querySelectorAll("nav.tabs a").forEach(x=>x.classList.toggle("on",x.dataset.t===({home:"home",curriculum:"curriculum",module:"curriculum",lesson:"curriculum",quiz:"curriculum",tools:"tools",calc:"tools",lab:"tools",test:"tools",monitor:"tools",vizlab:"tools",tutor:"tutor",progress:"progress",more:"progress"}[p]||"home")));
 bind();
 const t=$("#ttl"),h2=document.querySelector("#view h2"); document.querySelectorAll("#view > .card").forEach((c,i)=>{c.classList.add("sec");if(i%2)c.classList.add("acc")});arNum(V());isoCodes(V());
 if(t){const nm="فسيولوجيا التمرين برو";const tx=h2?h2.textContent.replace(/[\u2000-\u2BFF\uFE0F]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g,"").trim():""; t.textContent=(p==="home"||!tx)?nm:tx;}}
function bind(){initViz();document.querySelectorAll('#view table').forEach(function(t){var n=t.rows[0]?t.rows[0].cells.length:0;if(n===2){t.querySelectorAll('tr>*:first-child').forEach(function(c){c.style.width='35%'});t.querySelectorAll('tr>*:nth-child(2)').forEach(function(c){c.style.width='65%'})}});if(window.animInit)animInit();
 document.querySelectorAll("[data-run]").forEach(b=>b.onclick=()=>runCalc(b.dataset.run));const ib=$("#introBtn");if(ib)ib.onclick=showIntro;
 const d=$("#doneBtn");if(d)d.onclick=()=>{const id=location.hash.split("/")[2];S.done[id]?delete S.done[id]:S.done[id]=Date.now();save();route()};
 if($("#qbox"))showQ();
 const tk=$("#tk");if(tk)tk.onchange=()=>{S.labSel=tk.value;save();route()};
 const ta=$("#tadd");if(ta)ta.onclick=()=>{const p=$("#tp").value.trim(),d=$("#td").value,v=Number($("#tv").value),k=$("#tk").value;const e=$("#terr");
  if(!p){e.textContent="اكتب اسم/كود اللاعب.";return}if(!d){e.textContent="اختر التاريخ.";return}if(!$("#tv").value.trim()||!Number.isFinite(v)||v<0){e.textContent="أدخل نتيجة رقمية صحيحة (غير سالبة).";return}
  if(p.length>40){e.textContent="الاسم طويل.";return}
  S.tests.push({id:"t"+Date.now(),k,p,d,v,n:$("#tn").value.slice(0,200)});save();route()};
 document.querySelectorAll("[data-deltest]").forEach(b=>b.onclick=()=>{S.tests=S.tests.filter(x=>x.id!==b.dataset.deltest);save();route()});
 const td=$("#tdemo");if(td)td.onclick=()=>{[["cooper","لاعب تجريبي A",[2450,2520,2600],"م"],["sprint","لاعب تجريبي A",[4.9,4.85,4.78]],["cmj","لاعب تجريبي A",[31,32.5,34]]].forEach(([k,p,vs])=>vs.forEach((v,i)=>S.tests.push({id:"d"+k+i+Date.now(),k,p,d:`2026-0${i+1}-15`,v,demo:1,n:"بيانات تجريبية"})));save();route()};
 const tdd=$("#tdemoDel");if(tdd)tdd.onclick=()=>{S.tests=S.tests.filter(x=>!x.demo);save();route()};
 const la=$("#ladd");if(la)la.onclick=()=>{const d=$("#ld").value,r=Number($("#lr").value),m=Number($("#lm").value),e=$("#lerr");
  if(!d){e.textContent="اختر التاريخ.";return}if(!$("#lr").value.trim()||!(r>=0&&r<=10)){e.textContent="RPE بين 0 و 10.";return}if(!$("#lm").value.trim()||!(m>=5&&m<=300)){e.textContent="المدة بين 5 و 300 دقيقة.";return}
  S.loads.push({id:"l"+Date.now(),d,rpe:r,min:m});save();route()};
 document.querySelectorAll("[data-delload]").forEach(b=>b.onclick=()=>{S.loads=S.loads.filter(x=>x.id!==b.dataset.delload);save();route()});
 const ld=$("#ldemo");if(ld)ld.onclick=()=>{const t=new Date();[[6,5,90],[5,7,75],[4,3,40],[3,8,95],[2,5,60],[0,6,80]].forEach(([b,r,m],i)=>{const x=new Date(t);x.setDate(x.getDate()-b);S.loads.push({id:"dl"+i+Date.now(),d:x.toISOString().slice(0,10),rpe:r,min:m,demo:1})});save();route()};
 const ldd=$("#ldemoDel");if(ldd)ldd.onclick=()=>{S.loads=S.loads.filter(x=>!x.demo);save();route()};
 const wa=$("#wadd");if(wa)wa.onclick=()=>{const v=[1,2,3,4].map(i=>Number($("#w"+i).value)),e=$("#werr");if([1,2,3,4].some(i=>!$("#w"+i).value.trim())||v.some(x=>!(x>=1&&x<=5))){e.textContent="كل بند من 1 إلى 5.";return}
  S.well.push({d:new Date().toISOString().slice(0,10),s:v.reduce((a,b)=>a+b,0)});save();route()};
 const ra=$("#resetAll");if(ra)ra.onclick=()=>{if(confirm("مسح كل بياناتك من هذا الجهاز؟")){localStorage.removeItem(LS);load();route()}};
 const gq=$("#gq");if(gq){gq.oninput=()=>glossList(gq.value);glossList("")}
 const tg=$("#tgo");if(tg){const send=t=>{const q=(t||$("#tq").value).trim();if(!q)return;const c=$("#tchat");c.innerHTML+=`<div class="msg u">${esc(q)}</div><div class="msg a">${tutorReply(q)}</div>`;$("#tq").value="";c.scrollTop=c.scrollHeight};tg.onclick=()=>send();$("#tq").onkeydown=e=>{if(e.key==="Enter")send()};document.querySelectorAll(".tq").forEach(b=>b.onclick=()=>send(b.textContent))}
}
window.addEventListener("hashchange",route);
var ARD="0123456789";
function arNum(root){
 if(!root)return;
 try{
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
  while(n=w.nextNode()){
   var v=n.nodeValue;if(!v||v.indexOf("0")<0&&!/[1-9]/.test(v))continue;
   var p=n.parentNode;if(!p)continue;
   if(/^(SCRIPT|STYLE|INPUT|TEXTAREA|TITLE)$/.test(p.nodeName))continue;
   if(p.closest&&p.closest(".en,code,[dir=ltr]"))continue;
   list.push(n)}
  for(var i=0;i<list.length;i++)list[i].nodeValue=list[i].nodeValue.replace(/[0-9]/g,function(d){return ARD[+d]}).replace(/%/g,"٪");
 }catch(e){}
}
function goBack(){if(history.length>1)history.back();else location.hash="#/home"}
let numObs=null,numBusy=false,numRuns=0;
var dfLast=0,dfTotal=0;
function digitFloor(root){
 dfLast=0;
 if(!root)return 0;
 try{
  var w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT,null),el=w.currentNode;
  while(el){
   var cn=el.childNodes,has=false;
   for(var i=0;i<cn.length;i++){var c=cn[i];if(c.nodeType===3&&/[\u0660-\u0669]/.test(c.nodeValue)){has=true;break}}
   if(has&&el.classList&&!el.classList.contains("d18")){
    var fs=parseFloat(getComputedStyle(el).fontSize)||0;
    if(fs&&fs<18){dfLast++;if(!window.__noDigitFloor){el.classList.add("d18")}}
   }
   el=w.nextNode();
  }
 }catch(e){}
 dfTotal+=dfLast;window.__dfLast=dfLast;
 return dfLast;
}
function numSweep(){
 if(numBusy)return;
 numBusy=true;
 try{if(numObs)numObs.disconnect();arNum(V());isoCodes(V());digitFloor(V());numRuns++;}
 catch(e){}
 finally{if(numObs)numObs.observe(V(),{childList:true,subtree:true,characterData:true});numBusy=false}
}
window.addEventListener("DOMContentLoaded",()=>{const bb=$("#btnBack"),bh=$("#btnHome");if(bb)bb.onclick=goBack;if(bh)bh.onclick=()=>{location.hash="#/home"};route();if(!introSeen())showIntro();try{numObs=new MutationObserver(function(){numSweep()});numObs.observe(V(),{childList:true,subtree:true,characterData:true})}catch(e){}});
window.addEventListener("error",e=>{const v=$("#view");if(v&&!v.dataset.err){v.dataset.err=1;v.insertAdjacentHTML("afterbegin",`<div class="warn">حدث خطأ غير متوقع: ${esc(e.message)}. أعد فتح الصفحة.</div>`)}});
window.__epp={CALCS,runCalc,tutorReply,allLessons,mods,S:()=>S,numRuns:()=>numRuns};
