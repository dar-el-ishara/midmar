(function(){
"use strict";
// ===== شاشة التعريف: النص كله هنا في مكان واحد ليُستبدل بسهولة =====
const APP_INTRO={
 title:"القوة والإعداد البدني للمحترفين",
 lead:"تطبيق عمل للمدرب: يبني الإعداد البدني للاعب كرة القدم، ويشرح العلم الذي يقوم عليه كل قرار، ويعمل دون إنترنت بعد أول فتح.",
 points:["برامج وحصص إعداد بدني بجرعات مكتوبة وواضحة","دروس كاملة في الفسيولوجيا والميكانيكا والتخطيط وإدارة الحمل","اختبارات بدنية ومتابعة أحمال لكل لاعب على جهازك"],
 start:"ابدأ",
 reopen:"ما هذا التطبيق؟",
 seenKey:"introSeen"
};
const $=(s,r)=> (r||document).querySelector(s);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const REF={}; (window.REFS||[]).forEach(r=>REF[r.id]=r);
const LSB={}; LS.forEach(l=>LSB[l.id]=l);
const EXB={}; EX.forEach(e=>EXB[e.id]=e);
// ===== قاعدة البيانات المحلية =====
const TABLES=["Users","Athletes","Teams","AgeGroups","PhysicalPrograms","TrainingSessions","Exercises","ExerciseCategories","TrainingPlans","PeriodizationPlans","TrainingLoads","PhysicalTests","TestResults","PerformanceProfiles","Attendance","Videos","Courses","Lessons","References","ProgressRecords","WeekPlans","QuizAttempts"];
let DB; try{DB=JSON.parse(localStorage.getItem("scpro_db")||"{}")}catch(e){DB={}}
TABLES.forEach(t=>{if(!Array.isArray(DB[t]))DB[t]=[]});
if(!DB.Settings)DB.Settings={pin:null,privacy:false};
if(!DB.Users.length)DB.Users.push({id:"u1",name:"المدرب",role:"coach"});
if(!DB.Teams.length)DB.Teams.push({id:"t1",name:"فريقي"});
const save=()=>localStorage.setItem("scpro_db",JSON.stringify(DB));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function toast(m){const t=document.createElement("div");t.className="toast";t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2200)}
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return String(h)}
function uniqWc(l){const norm=s=>String(s).replace(/[\u064B-\u0652\u0670]/g,"").replace(/[إأآا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ").trim();const seen=new Set();let n=0;const chunks=[].concat(Array.isArray((l.p||[])[0])?l.p[0]:(l.p||[]),(l.d||[]).map(s=>s[1].join(" ")));chunks.forEach(t=>String(t).split(/(?<=[.؟!])\s+/).forEach(x=>{const k=norm(x);if(!k||seen.has(k))return;seen.add(k);n+=x.split(/\s+/).filter(Boolean).length}));return n}
function kpi(n,one,two,few,many,zp){return `<div><b>${z(n)}</b>${arCount(n,one,two,few,many,zp)}</div>`}
function z(v){return v}
function arCount(n,one,two,few,many,zero){n=+n||0;if(n===0)return zero||many;if(n===1)return one;if(n===2)return two;if(n>=3&&n<=10)return few;return many}
function pname(a){if(!DB.Settings.privacy)return a.name;return a.name.split(" ").map(x=>x[0]||"").join(".")+"."}
function refsHtml(ids){ids=ids||[];if(!ids.length)return '';
 return '<ul class="refs">'+ids.map(i=>{const r=REF[i];if(!r)return"";const a=(window.REFS_AR||{})[r.id];
 return `<li><a href="${esc(r.url)}"><b>${esc(a||r.title)}</b></a><br><small>${esc(r.authors)} (${r.year}) · <i>${esc(r.journal)}</i></small>${a?`<br><div class="srclab">المصدر الأصلي:<span dir="ltr">${esc(r.title)}</span></div>`:""}<br><small>${esc(r.type)} · ${esc(r.limits)}</small></li>`}).join("")+"</ul>"}
function lineChart(pts,unit){ // pts [{x:label,y:number}]
 if(pts.length<1)return '<div class="note">لا بيانات كافية للرسم.</div>';
 const W=320,H=140,p=26,ys=pts.map(a=>a.y),mn=Math.min(...ys),mx=Math.max(...ys),rg=(mx-mn)||1;
 const X=i=>p+(pts.length==1?(W-2*p)/2:i*(W-2*p)/(pts.length-1)),Y=v=>H-p-((v-mn)/rg)*(H-2*p);
 let d=pts.map((a,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(a.y).toFixed(1)).join(" ");
 return `<svg viewBox="0 0 ${W} ${H}" class="chart" dir="ltr"><path d="${d}" fill="none" stroke="#c8102e" stroke-width="2.5"/>`+pts.map((a,i)=>`<circle cx="${X(i)}" cy="${Y(a.y)}" r="4" fill="#c8102e"/><text x="${X(i)}" y="${Y(a.y)-8}" font-size="10" fill="#1f2328" text-anchor="middle">${a.y}</text><text x="${X(i)}" y="${H-6}" font-size="8" fill="#5b636b" text-anchor="middle">${esc(a.x.slice(5))}</text>`).join("")+`<text x="4" y="12" font-size="9" fill="#5b636b">${esc(unit||"")}</text></svg>`}
function barChart(items){const mx=Math.max(1,...items.map(i=>i.v));return '<div class="bars">'+items.map(i=>`<div class="bar"><div class="fill" style="height:${Math.round(i.v/mx*100)}%"></div><b>${Math.round(i.v)}</b><small>${esc(i.l)}</small></div>`).join("")+"</div>"}
// ===== الواجهة =====
const view=$("#view"),nav=$("#nav");
function fixNums(root){
 if(!root||window.__LATIN_DIGITS)return;
 const RE=/[\u0660-\u0669]+(?:[\/\-:.\u066b\u066c][\u0660-\u0669]+)*%?/g;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),jobs=[];
 while(w.nextNode()){const n=w.currentNode,p=n.parentElement;
 if(!n.nodeValue||!p)continue;
 if(p.closest&&p.closest(".num"))continue;
 if(/^(SCRIPT|STYLE|OPTION|TEXTAREA|INPUT)$/.test(p.tagName))continue;
 if(/^[\s]*\u0660[\s]*$/.test(n.nodeValue)){n.nodeValue="0";continue;}
 RE.lastIndex=0;if(!RE.test(n.nodeValue))continue;
 jobs.push(n);}
 jobs.forEach(n=>{const t=n.nodeValue,frag=document.createDocumentFragment();let last=0,m;RE.lastIndex=0;
 while((m=RE.exec(t))){if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
 if(m[0]==="\u0660"){frag.appendChild(document.createTextNode("0"));}
 else{const sp=document.createElement("span");sp.className="num";sp.textContent=m[0];frag.appendChild(sp);}
 last=m.index+m[0].length;}
 if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
 n.parentNode.replaceChild(frag,n);});
}
if(window.MutationObserver&&view){let busy=false;new MutationObserver(ms=>{if(busy||window.__LATIN_DIGITS)return;busy=true;try{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1&&!n.closest(".num")){arDigits(n);fixNums(n)}}))}finally{busy=false}}).observe(view,{childList:true,subtree:true})}
const ICO=(()=>{const w='fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
const f=(inner)=>`<svg viewBox="0 0 24 24" ${w} aria-hidden="true">${inner}</svg>`;
return {
home:f('<path d="M3 11.2 12 3.5l9 7.7"/><path d="M5.5 10v9.5h13V10"/><path d="M9.8 19.5v-5h4.4v5"/>'),
book:f('<path d="M4.2 5.2h6a2 2 0 0 1 2 2v12"/><path d="M19.8 5.2h-6a2 2 0 0 0-2 2v12"/><path d="M4.2 5.2v13h6M19.8 5.2v13h-6"/>'),
dumbbell:f('<path d="M7 7.5v9M4 9.5v5M17 7.5v9M20 9.5v5M7 12h10"/>'),
barbell:f('<path d="M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10"/>'),
gear:f('<rect x="3.2" y="8.6" width="17.6" height="11" rx="2.2"/><path d="M8.6 8.6V6.9a3.4 3.4 0 0 1 6.8 0v1.7"/><path d="M3.2 13.4h17.6"/><path d="M10.2 13.4v2.2h3.6v-2.2"/>'),
menu:f('<path d="M4 7h16M4 12h16M4 17h16"/>'),
search:f('<circle cx="10.8" cy="10.8" r="6.2"/><path d="M15.4 15.4 20 20"/>'),
bolt:f('<path d="M13 2.8 5.5 13.4h5l-1 7.8 7.8-10.8h-5z"/>'),
ball:f('<circle cx="12" cy="12" r="8.6"/><path d="M12 6.2 15.6 9l-1.4 4.3h-4.4L8.4 9z"/><path d="M12 3.4v2.8M4.2 9.6l3.4 1.1M19.8 9.6l-3.4 1.1M7.6 20.2l2.2-3.9M16.4 20.2l-2.2-3.9"/>'),
arrow:f('<path d="M4.5 12h13"/><path d="M13 7.5 17.5 12 13 16.5"/>'),
arrowUp:f('<path d="M12 19.5V5"/><path d="M7.5 9.5 12 5l4.5 4.5"/>'),
zigzag:f('<path d="M3.5 15.5 8 8.5l4 5 4-7 4.5 5.5"/>'),
infinity:f('<path d="M8.4 12c-1.5 0-2.7-1.2-2.7-2.6S6.9 6.8 8.4 6.8c2.6 0 4.6 10.4 7.2 10.4 1.5 0 2.7-1.2 2.7-2.6s-1.2-2.6-2.7-2.6c-2.6 0-4.6 10.4-7.2 10.4"/>'),
user:f('<circle cx="12" cy="8.4" r="3.6"/><path d="M4.8 20c.9-3.6 3.7-5.6 7.2-5.6s6.3 2 7.2 5.6"/>'),
clock:f('<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.4 2.2"/>'),
bars:f('<path d="M5 19.5V12M12 19.5V6.5M19 19.5v-4.5"/>'),
check:f('<path d="M4.8 12.6 9.6 17.4 19.2 7"/>'),
info:f('<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4"/><path d="M12 7.6v.2"/>'),
play:f('<path d="M8.5 5.8 18.5 12l-10 6.2z"/>'),
box:f('<path d="M4.6 8.2 12 4.2l7.4 4v8L12 20.2l-7.4-4z"/><path d="M4.6 8.2 12 12.2l7.4-4M12 12.2v8"/>'),
chev:f('<path d="M14.5 5.5 8 12l6.5 6.5"/>'),
figure:f('<circle cx="12" cy="4.8" r="1.9"/><path d="M12 7.2v6.2M12 13.4 8.6 20.4M12 13.4l3.4 7M8.2 9.8h7.6"/>')
};})();

const NAV=[["#/","الرئيسية","home"],["#/academy","الأكاديمية","book"],["#/exercises","التمارين","dumbbell"],["#/tools","الأدوات","gear"],["#/more","المزيد","menu"]];
function shell(title,body,back){return `<header class="top">${back?`<a class="back" href="${back}" aria-label="رجوع">${ICO.chev}</a>`:""}<h1>${esc(title)}</h1>${back?`<a class="home" href="#/" aria-label="الرئيسية">${ICO.home}</a>`:""}</header><main>${body}</main>`}
const AR_DIGITS='0123456789';
const AR_SKIP='.en,.refs,.doi,code,pre,input,select,textarea,script,style,[dir="ltr"],[data-latin],.srcs';
function dmy(s){return s.slice(8)+"/"+s.slice(5,7)}
function arDigits(root){
 if(!root||window.__LATIN_DIGITS)return;
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){
 if(!/[0-9]/.test(n.nodeValue))return NodeFilter.FILTER_REJECT;
 let p=n.parentElement;
 while(p&&p!==root){try{if(p.matches(AR_SKIP))return NodeFilter.FILTER_REJECT}catch(e){}p=p.parentElement}
 return NodeFilter.FILTER_ACCEPT}});
 const hits=[];while(walk.nextNode())hits.push(walk.currentNode);
 hits.forEach(n=>{n.nodeValue=n.nodeValue.replace(/[0-9]/g,c=>AR_DIGITS[+c])});
}
function draw(t,b,back){view.innerHTML=shell(t,b,back);window.scrollTo(0,0);arDigits(view);fixNums(view);const hh=location.hash||"#/";nav.innerHTML=NAV.map(n=>`<a href="${n[0]}" class="${(n[0]=="#/"?hh=="#/":hh.startsWith(n[0]))?"on":""}"><span class="ni">${ICO[n[2]]||""}</span><b>${n[1]}</b></a>`).join("")}
const card=(href,t,s,ic)=>`<a class="card" href="${href}"><div class="ic">${ICO[ic]||ICO.box}</div><div><b>${esc(t)}</b><small>${esc(s||"")}</small></div></a>`;
const progress=()=>{const p={};DB.ProgressRecords.forEach(r=>{if(r.kind=="lesson")p[r.id]=r});return p};

const R={};
R["/"]=()=>{
 const pl=DB.Athletes.length,lessons=progress(),done=Object.keys(lessons).length;
 const cnt=t=>LS.filter(l=>l.t==t).length;
 const lastT=DB.TestResults.slice(-3).reverse(),lastL=DB.TrainingLoads.slice(-3).reverse();
 const wk=weekStats(null);
 draw("القوة والإعداد البدني",`<div class="hero"><small>القوة والسرعة والأداء: إعداد بدني متكامل للاعبي كرة القدم</small><b>مركز قيادة الأداء البدني</b></div>
 <div class="kpis">${kpi(pl,'لاعب واحد','لاعبان','لاعبين','لاعباً','لاعبين')}${kpi(DB.PhysicalPrograms.length,'برنامج محفوظ','برنامجان محفوظان','برامج محفوظة','برنامجاً محفوظاً','برامج محفوظة')}${kpi(DB.TrainingSessions.length,'حصة محفوظة','حصتان محفوظتان','حصص محفوظة','حصة محفوظة','حصص محفوظة')}<div><b>${z(done)} من ${LS.length}</b>دروس مكتملة</div></div>
 <div class="quick"><a href="#/program">+ برنامج</a><a href="#/test-log">+ اختبار</a><a href="#/player-new">+ لاعب</a><a href="#/session">+ حصة</a><a href="#/search">${ICO.search}<span>بحث</span></a></div>
 <h3>الأحمال التدريبية (آخر أسبوع مسجل)</h3>${wk?`<div class="note">الحمل الأسبوعي: <b>${wk.load}</b> وحدة حمل (AU) · الرتابة ${wk.mono} · الجهد ${wk.strain}</div>`:'<div class="note">لم تُسجَّل أي حصة حمل بعد. الحمل الأسبوعي يُحسب من شدة الحصة كما يقدرها اللاعب (RPE) مضروبة في مدتها. <a href="#/loads">سجّل حصة</a> أو ابدأ من <a href="#/session">مصمم الحصة</a> لتحديد مدتها وأنواع بلوكاتها.</div>'}
 <h3>آخر الاختبارات</h3>${lastT.length?lastT.map(r=>{const t=TESTS.find(x=>x.id==r.test),a=DB.Athletes.find(x=>x.id==r.athlete);return `<div class="row"><span>${esc(a?pname(a):"—")} · ${esc(t?t.n:"")}</span><b>${r.value} ${t?t.u:""}</b><small>${r.date}</small></div>`}).join(""):'<div class="note">لا نتائج اختبار بعد. أضف لاعباً من <a href="#/players">صفحة اللاعبين</a>، اختر اختباراً من <a href="#/tests">مركز الاختبارات</a>، ثم سجّل النتيجة ليظهر هنا آخر ثلاث نتائج.</div>'}
 <h3>آخر الدروس</h3>${LS.filter(l=>lessons[l.id]).slice(-3).map(l=>`<a class="row" href="#/lesson/${l.id}"><span>${esc(l.ar)}</span></a>`).join("")||'<div class="note">لم تُكمل درساً بعد. ابدأ من <a href="#/academy">المستوى الأول في الأكاديمية</a>؛ في نهاية كل درس زر «أكملت الدرس» يُسجّل تقدمك ويظهر هنا.</div>'}
 <h3>أقسام التطبيق</h3><div class="grid">${card("#/academy","الأكاديمية","4 مستويات",'book')}${card("#/biomotor","القدرات البدنية","7 قدرات",'bolt')}${card("#/football","كرة القدم","المراكز",'ball')}${card("#/exercises","مكتبة التمارين",EX.length+" تمريناً",'dumbbell')}${card("#/lab/ST","مختبر القوة",cnt("ST")+' دروس','barbell')}${card("#/lab/SP","السرعة",cnt("SP")+' دروس','arrow')}${card("#/lab/PL","البليومتري",cnt("PL")+' دروس','arrowUp')}${card("#/lab/AG","الرشاقة",cnt("AG")+' دروس','zigzag')}${card("#/lab/EN","التحمل",cnt("EN")+' دروس','infinity')}${card("#/youth","الناشئون","5 فئات",'user')}${card("#/tests","الاختبارات",TESTS.length+" اختباراً",'clock')}${card("#/loads","الأحمال","شدة الحصة × المدة",'bars')}</div>
 <div class="note warn">الصفحة تعرض بيانات حقيقية فقط: ما سجلته أنت. لا توجد أرقام تجريبية.</div>
 <h3>ماذا يوجد داخل التطبيق</h3>
 <div class="note">${LS.length} درساً موثقاً، ${REFS.length} مرجعاً محكماً، مكتبة ${EX.length} تمريناً، ${TESTS.length} اختباراً بدنيّاً، و${VID.length} فيديو تعليمياً. كل درس يشرح من الصفر: مصطلحات بالعربية والإنجليزية، مثال رياضي، تطبيق عملي، أخطاء شائعة، أسئلة مراجعة، ومراجع قرأناها فعلاً مع حدود نتائجها.</div>
 <a class="row" href="#/academy"><span>ابدأ بالأكاديمية: أربعة مستويات من الأساسيات إلى التخطيط<small class="cnt">${z(done)} من ${LS.length} درساً مكتملاً</small></span>${ICO.chev}</a>
 <a class="row" href="#/exercises"><span>مكتبة التمارين: بحث وتصفية حسب القدرة<small>${EX.length} تمريناً بصور توضيحية</small></span>${ICO.chev}</a>
 <a class="row" href="#/refs"><span>المراجع: كل مصدر ببياناته وحدوده<small>${REFS.length} مرجعاً</small></span>${ICO.chev}</a>`)};
 const _homeTail=1;

// الأكاديمية
R["/academy"]=()=>{const p=progress();draw("الأكاديمية",`<input id="lq" aria-label="بحث في الدروس" placeholder="ابحث في كل الدروس (عربي أو إنجليزي)..."><div id="lres"></div>`+["L1","L2","L3","L4"].map(k=>{const ls=LS.filter(l=>l.t==k),d=ls.filter(l=>p[l.id]).length;return `<h3>${TRACKS[k][0]} <small class="cnt">${z(d)} من ${ls.length} دروس</small></h3>`+ls.map(l=>`<a class="row" href="#/lesson/${l.id}"><span>${p[l.id]?ICO.check:""}${esc(l.ar)}</span></a>`).join("")}).join("")+'<div class="note">كل درس يحتوي: شرح، مصطلحات بالإنجليزية والعربية والنطق، مثال رياضي، تطبيق عملي، أسئلة، ومراجع مُتحقق منها.</div>');
 $("#lq").oninput=ev=>{const q=ev.target.value.trim().toLowerCase(),r=$("#lres");if(!q){r.innerHTML="";return}const hits=LS.filter(l=>(l.ar+" "+l.en).toLowerCase().includes(q));r.innerHTML=hits.map(l=>`<a class="row" href="#/lesson/${l.id}"><span>${p[l.id]?ICO.check:""}${esc(l.ar)}<small>${(TRACKS[l.t]||[l.t])[0]}</small></span></a>`).join("")||'<div class="note">لا نتائج مطابقة</div>'}};
R["/lesson"]=id=>{const l=LSB[id];if(!l)return R["/academy"]();const p=progress()[id];
 const back=({L1:"#/academy",L2:"#/academy",L3:"#/academy",L4:"#/academy",BM:"#/biomotor"})[l.t]||"#/lab/"+l.t;
 const rel=EX.filter(e=>(l.t=="ST"&&e.cats.includes("str"))||(l.t=="SP"&&(e.cats.includes("spd")||e.cats.includes("acc")))||(l.t=="PL"&&e.cats.includes("pow"))||(l.t=="AG"&&e.cats.includes("agi"))||(l.t=="EN"&&e.cats.includes("end"))||(l.t=="IN"&&e.cats.includes("prv"))).slice(0,6);
 const wcAll=l.d?uniqWc(l):0;
 draw(l.ar,`<h1 class="lt">${esc(l.ar)}</h1>${l.d?`<div class="note">درس موسّع · نحو ${wcAll} كلمة · قراءة ${Math.max(4,Math.round(wcAll/170))} دقيقة</div>`:""}${l.p.map(x=>`<p>${esc(x)}</p>`).join("")}${l.d?l.d.map(s=>`<h3>${esc(s[0])}</h3>${s[1].map(x=>`<p>${esc(x)}</p>`).join("")}`).join(""):""}${l.st?`<h3>خطوات التنفيذ</h3><ol class="steps">${l.st.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:""}${l.eg?`<h3>أمثلة تطبيقية</h3>${l.eg.map(g=>`<div class="note"><b>${esc(g[0])}</b><br>${esc(g[1])}</div>`).join("")}`:""}${l.mis?`<h3>أخطاء شائعة</h3><table class="tb"><tr><th>الخطأ</th><th>التصحيح</th></tr>${l.mis.map(m=>`<tr><td>${esc(m[0])}</td><td>${esc(m[1])}</td></tr>`).join("")}</table>`:""}${l.gl?`<h3>مصطلحات الدرس</h3><dl class="gl">${l.gl.map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])}</dd>`).join("")}</dl>`:""}<h3>نقاط أساسية</h3><ul>${l.k.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
 <h3>المصطلحات</h3><table class="tb"><tr><th>بالإنجليزية</th><th>عربي</th><th>النطق</th></tr>${l.terms.map(t=>`<tr><td dir="ltr">${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td></tr>`).join("")}</table>
 <h3>مثال رياضي</h3><p>${esc(l.ex)}</p><h3>تطبيق عملي</h3><p>${esc(l.pr)}</p>
 ${rel.length?`<h3>تمارين مرتبطة</h3>${rel.map(e=>`<a class="row" href="#/ex/${e.id}"><span>${esc(e.ar)}<small dir="ltr">${esc(e.en)}</small></span></a>`).join("")}`:""}
 <h3>أسئلة</h3><div id="quiz">${l.q.map((q,i)=>`<div class="q"><b>${esc(q[0])}</b>${q[1].map((o,j)=>`<button class="opt" data-q="${i}" data-j="${j}">${esc(o)}</button>`).join("")}</div>`).join("")}</div>
 <h3>المراجع</h3>${refsHtml(l.r)}
 <button class="btn" id="done">${p?ICO.check+" مكتمل":"تحديد الدرس كمكتمل"}</button>`,back);
 document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const q=l.q[+b.dataset.q],ok=+b.dataset.j==q[2];b.classList.add(ok?"ok":"bad");if(!ok){const g=b.parentNode.querySelectorAll(".opt")[q[2]];g.classList.add("ok")}b.parentNode.querySelectorAll(".opt").forEach(x=>x.disabled=true)});
 $("#done").onclick=()=>{if(!DB.ProgressRecords.find(r=>r.kind=="lesson"&&r.id==id)){DB.ProgressRecords.push({kind:"lesson",id,date:today()});save()}toast("تم الحفظ");R["/lesson"](id)}};
const m0=t=>["ST","SP","PL","AG","EN","PR","IN","NU","TS"].includes(t);
const labPage=(t,title,extra)=>{const ls=LS.filter(l=>l.t==t);draw(title,ls.map(l=>`<a class="row" href="#/lesson/${l.id}"><span>${esc(l.ar)}</span></a>`).join("")+(extra||""),"#/tools")};
R["/biomotor"]=()=>labPage("BM","مختبر القدرات البدنية",'<div class="note">القدرات البدنية في كرة القدم سبع: القوة، السرعة، القدرة الانفجارية، الرشاقة وتغيير الاتجاه، التحمل، المرونة والمدى الحركي، والتوازن والثبات. كل قدرة هنا درس مستقل يشرح من الصفر: ما هي، ولماذا تهم لاعب كرة القدم، وكيف تُدرَّب، وأخطاء شائعة، ومراجع قرأناها. ابدأ بالقوة إن كان اللاعب مبتدئاً، ثم السرعة والقدرة الانفجارية، وأضف التحمل والرشاقة حسب مركزه وموسمه.</div><h3>دروس القدرات</h3>');
R["/lab"]=t=>{if(!m0(t)){location.replace("#/tools");return}const m={ST:"مختبر القوة",SP:"مركز تطوير السرعة",PL:"مختبر البليومتري",AG:"مختبر الرشاقة",EN:"مختبر التحمل",PR:"التخطيط وإدارة الأحمال",IN:"الوقاية والأداء",NU:"مختبر التغذية والاستشفاء",TS:"مركز الاختبارات"};
 const cmap={ST:["str"],SP:["spd","acc"],PL:["pow"],AG:["agi"],EN:["end"],IN:["prv"]}[t];
 const ex=cmap?EX.filter(e=>e.cats.some(c=>cmap.includes(c))):[];
 labPage(t,m[t]||"مختبر",ex.length?`<h3>تمارين المختبر</h3>`+ex.map(e=>`<a class="row" href="#/ex/${e.id}"><span>${esc(e.ar)}<small dir="ltr">${esc(e.en)}</small></span></a>`).join(""):"")};
R["/football"]=()=>draw("الأداء البدني في كرة القدم",`<div class="note warn">${esc(POSNOTE)}</div>`+POS.map(p=>`<div class="pcard"><b>${p[1]} <small dir="ltr">${p[2]}</small></b><p>${esc(p[3])}</p><small>المحاور التي نراجعها لكل مركز: ${POSCOLS.join("، ")}</small></div>`).join("")+`<h3>المراجع</h3>${refsHtml(["stolen2005","turner2014","haugen2014"])}`,"#/tools");
R["/youth"]=()=>draw("إعداد البراعم والناشئين",`<div class="note warn">راعِ النضج البيولوجي والفروق الفردية وليس العمر الزمني وحده. للصغار التعلم يقوم على اللعب والحركة الآمنة. لا نمنع القوة عن الأطفال ولا نطبق عليهم برامج البالغين، والتدريب تحت إشراف مؤهل.</div>`+YOUTH.map(y=>`<div class="pcard"><b>${y[1]}</b><p><b>${YOUTH_COLS[0]}:</b> ${esc(y[2])}</p><p><b>${YOUTH_COLS[1]}:</b> ${esc(y[3])}</p><p><b>${YOUTH_COLS[2]}:</b> ${esc(y[4])}</p></div>`).join("")+LS.filter(l=>l.t=="YT").map(l=>`<a class="row" href="#/lesson/${l.id}"><span>${esc(l.ar)}</span></a>`).join("")+`<h3>المراجع</h3>${refsHtml(["lloyd2014","faig2009","lloyd2012","lesinski2020","meylan2014"])}<p><a href="${EXTRA_LINKS[2][1]}">${EXTRA_LINKS[2][0]}</a></p>`,"#/tools");

// مكتبة التمارين
let exF={q:"",c:""};
R["/exercises"]=()=>{const all=EX.concat(DB.Exercises.map(e=>Object.assign({custom:1},e)));
 const f=all.filter(e=>(!exF.c||e.cats.includes(exF.c))&&(!exF.q||(e.ar+e.en).toLowerCase().includes(exF.q.toLowerCase())));
 draw("مكتبة التمارين",`<input id="q" aria-label="بحث في التمارين" placeholder="ابحث بالعربي أو بالإنجليزية" value="${esc(exF.q)}"><div class="chips"><a data-c="" class="${exF.c?"":"on"}">الكل</a>${CATS.map(c=>`<a data-c="${c[0]}" class="${exF.c==c[0]?"on":""}">${c[1]}</a>`).join("")}</div><small>${f.length} تمريناً · <a href="#/ex-new" style="display:inline-flex;align-items:center;min-height:40px">+ إضافة تمرين</a></small>`+f.map(e=>`<a class="row" href="#/ex/${e.id}"><span>${esc(e.ar)}${e.custom?" (مخصص)":""}<small dir="ltr">${esc(e.en)}</small></span><small>${esc(e.lv||"")}</small></a>`).join(""));
 $("#q").oninput=ev=>{exF.q=ev.target.value;const p=ev.target.selectionStart;R["/exercises"]();const q=$("#q");q.focus();q.setSelectionRange(p,p)};
 document.querySelectorAll(".chips a").forEach(a=>a.onclick=()=>{exF.c=a.dataset.c;R["/exercises"]()})};
const pic=e=>{const ill=(window.ILLS||{})[e.pat];const g=ICO.figure;return `<div class="pic${ill?" svg":""}">${ill||g}<small>${esc(window.PATS[e.pat]||"")}</small></div>`};
R["/ex"]=id=>{const e=EXB[id]||DB.Exercises.find(x=>x.id==id);if(!e)return R["/exercises"]();
 const cats=e.cats.map(c=>(CATS.find(x=>x[0]==c)||[0,c])[1]).join("، ");
 const L=(a,b)=>b?`<tr><th>${a}</th><td>${esc(b)}</td></tr>`:"";
 draw(e.ar,`<div class="note en" dir="ltr">${esc(e.en)}</div>${e.pat?((window.stepsHtml&&window.stepsHtml(e,esc))||pic(e)):""}<div class="note">الرسوم المرقمة تخطيطية أصلية (رُسمت خصيصاً لهذا التطبيق، CC0) وتبيّن الوضعيات الأساسية لنمط الحركة فقط؛ النص المكتوب هو المرجع في التفاصيل. ${e.vid?"":"لا فيديو موثق لهذا التمرين بعد."}</div>
 <table class="tb v">${L("التصنيف",cats)}${L("الهدف",e.goal)}${L("القدرة المستهدفة",e.ab)}${L("العضلات",e.mu)}${L("المستوى",e.lv)}${L("العمر المناسب",e.age)}${L("الأدوات",e.eq)}${L("مساحة التنفيذ",e.sp)}${L("طريقة الأداء",e.how)}${e.dose?L("المجموعات",e.dose[0])+L("التكرارات",e.dose[1])+L("زمن الراحة",e.dose[2])+L("الشدة",e.dose[3]):""}${L("الأخطاء الشائعة",e.err)}${L("طرق التصحيح",e.fix)}${L("التدرج",e.prog)}${L("التسهيل",e.easy)}${L("التصعيب",e.hard)}${L("معايير الجودة",e.qual)}${L("احتياطات السلامة",e.safe)}${L("متى لا يناسب",e.unfit)}</table>
 <div class="note warn">الأرقام نقطة بداية قابلة للتعديل حسب العمر والمستوى والهدف والخبرة، وليست جرعة ثابتة لكل اللاعبين.</div><h3>المراجع</h3>${refsHtml(e.ref)}`,"#/exercises");window.animInit&&window.animInit()};
R["/ex-new"]=()=>{draw("إضافة تمرين",`<form id="f"><input name="ar" placeholder="الاسم العربي" required><input name="en" placeholder="الاسم بالإنجليزية"><select name="cat">${CATS.map(c=>`<option value="${c[0]}">${c[1]}</option>`).join("")}</select><input name="goal" placeholder="الهدف"><textarea name="how" placeholder="طريقة الأداء"></textarea><input name="sets" placeholder="المجموعات"><input name="reps" placeholder="التكرارات"><input name="rest" placeholder="الراحة"><input name="err" placeholder="أخطاء شائعة"><button class="btn">حفظ</button></form>`,"#/exercises");
 $("#f").onsubmit=ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));DB.Exercises.push({id:uid("x"),ar:d.ar,en:d.en||d.ar,cats:[d.cat],goal:d.goal,how:d.how,dose:[d.sets,d.reps,d.rest,"—"],err:d.err,ref:[],safe:"تنبيه: تمرين أضافه المستخدم ولم يُراجع علمياً.",lv:"—",unfit:"—"});save();toast("تمت الإضافة");location.hash="#/exercises"}};

// اللاعبون
R["/players"]=()=>draw("اللاعبون",`<a class="btn" href="#/player-new">+ إضافة لاعب</a>`+(DB.Athletes.length?DB.Athletes.map(a=>`<a class="row" href="#/player/${a.id}"><span>${esc(pname(a))}<small>${a.age||"?"} سنة · ${esc(a.pos||"")}</small></span></a>`).join(""):'<div class="note">لا لاعبين بعد. أضف لاعباً واحداً على الأقل ليصبح لكل لاعب ملف يجمع اختباراته وأحماله وحصصه: <a href="#/player-new">إضافة لاعب</a>. الاسم المختصر يكفي، وبيانات اللاعبين تبقى على هذا الجهاز فقط.</div>')+`<div class="note">بيانات اللاعبين، خصوصاً الأطفال، محفوظة على هذا الجهاز فقط. فعّل وضع الخصوصية والقفل من الإعدادات.</div>`,"#/tools");
R["/player-new"]=()=>{draw("لاعب جديد",`<form id="f" class="pf">
 <label for="pf-name">الاسم</label><input id="pf-name" name="name" required><div class="hint">اسم مختصر يكفي. بيانات اللاعب تبقى على هذا الجهاز فقط.</div>
 <label for="pf-age">العمر</label><input id="pf-age" name="age" type="number" min="5" max="60"><div class="hint">بالسنوات. اختياري، ويظهر في ملف اللاعب.</div>
 <label for="pf-pos">المركز</label><select id="pf-pos" name="pos"><option>حارس مرمى</option><option>قلب دفاع</option><option>ظهير</option><option>وسط</option><option>جناح</option><option>مهاجم</option></select><div class="hint">مركز اللعب الأساسي.</div>
 <label for="pf-h">الطول (سم)</label><input id="pf-h" name="h" type="number" step="0.1" min="80" max="230"><div class="hint">اختياري. يظهر في ملف اللاعب.</div>
 <label for="pf-w">الوزن (كجم)</label><input id="pf-w" name="w" type="number" step="0.1" min="15" max="160"><div class="hint">اختياري. يظهر في ملف اللاعب.</div>
 <button class="btn">حفظ اللاعب</button>
 <div class="hint">بعد الحفظ يُفتح ملف اللاعب، ومنه تسجّل الاختبارات والأحمال والحصص.</div>
</form>`,"#/players");
 $("#f").onsubmit=ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));d.id=uid("a");d.team="t1";DB.Athletes.push(d);save();toast("تم إنشاء اللاعب");location.hash="#/player/"+d.id}};
function rankPos(tid,val,dir){const latest={};DB.TestResults.filter(r=>r.test==tid).forEach(r=>{const c=latest[r.athlete];if(!c||String(r.date)>String(c.date))latest[r.athlete]=r});const vals=Object.values(latest).map(r=>r.value).sort((x,y)=>dir=="low"?x-y:y-x);if(vals.length<2)return "—";const pos=vals.indexOf(val)+1;return pos?pos+" / "+vals.length:"—"}
function rankTxt(aid,tid,val,dir){const latest={};DB.TestResults.filter(r=>r.test==tid).forEach(r=>{const c=latest[r.athlete];if(!c||String(r.date)>String(c.date))latest[r.athlete]=r});const vals=Object.values(latest).map(r=>r.value).sort((x,y)=>dir=="low"?x-y:y-x);if(vals.length<2)return "";const pos=vals.indexOf(val)+1;return pos?" · الترتيب "+pos+" من "+vals.length+" في الفريق":""}
R["/player"]=id=>{const a=DB.Athletes.find(x=>x.id==id);if(!a)return R["/players"]();
 const res=DB.TestResults.filter(r=>r.athlete==id);const byT={};res.forEach(r=>(byT[r.test]=byT[r.test]||[]).push(r));
 const prof=Object.keys(byT).map(tid=>{const t=TESTS.find(x=>x.id==tid),rs=byT[tid].sort((a,b)=>a.date.localeCompare(b.date)),f=rs[0],l=rs[rs.length-1];let st="قياس واحد فقط";if(rs.length>1){const ch=(l.value-f.value)/f.value*100;const better=t.dir=="low"?ch<0:ch>0;st=(Math.abs(ch)<0.5?"بدون تغير يذكر":(better?"تحسن":"تراجع")+" "+"<span class=\"num\">"+Math.abs(ch).toFixed(1)+"%</span>"+" عن أول قياس")}
 return `<div class="pcard"><b>${esc(t.n)}</b> <small>${t.g}</small><p>آخر نتيجة: ${l.value} ${t.u} (${l.date}) · ${st}${rankTxt(id,tid,l.value,t.dir)}</p>${lineChart(rs.map(r=>({x:r.date,y:r.value})),t.u)}</div>`}).join("");
 const ex=DB.PerformanceProfiles.find(p=>p.athlete==id)||{};
 draw(pname(a),`<div class="note">${a.age||"?"} سنة · ${esc(a.pos||"")}${a.h?` · ${a.h} سم`:""}${a.w?` · ${a.w} كجم`:""}</div><a class="btn" href="#/test-log/${id}">+ تسجيل اختبار</a><a class="btn" href="#/report/${id}">تقرير اللاعب (طباعة/PDF)</a>${prof||'<div class="note">لا اختبارات مسجلة. التقييم هنا مقارنة اللاعب بنفسه فقط، بلا معايير عمرية مخترعة.</div>'}
 <h3>نقاط القوة / التحسين / الأهداف (ملاحظات المدرب)</h3><textarea id="s" placeholder="نقاط القوة">${esc(ex.s||"")}</textarea><textarea id="i" placeholder="نقاط التحسين">${esc(ex.i||"")}</textarea><textarea id="g" placeholder="الأهداف القادمة">${esc(ex.g||"")}</textarea><button class="btn" id="sv">حفظ الملاحظات</button><button class="btn danger" id="del">حذف اللاعب وبياناته</button>`,"#/players");
 $("#sv").onclick=()=>{DB.PerformanceProfiles=DB.PerformanceProfiles.filter(p=>p.athlete!=id);DB.PerformanceProfiles.push({athlete:id,s:$("#s").value,i:$("#i").value,g:$("#g").value});save();toast("تم الحفظ")};
 $("#del").onclick=()=>{if(!confirm("حذف اللاعب وكل اختباراته وأحماله؟"))return;DB.Athletes=DB.Athletes.filter(x=>x.id!=id);DB.TestResults=DB.TestResults.filter(r=>r.athlete!=id);DB.TrainingLoads=DB.TrainingLoads.filter(r=>r.athlete!=id);save();location.hash="#/players"}};

// الاختبارات
R["/tests"]=()=>{const g={};TESTS.forEach(t=>(g[t.g]=g[t.g]||[]).push(t));draw("مركز الاختبارات البدنية",`<a class="btn" href="#/test-log">+ تسجيل نتيجة اختبار</a><a class="btn" href="#/squad">مقارنة الفريق في اختبار</a>`+Object.keys(g).map(k=>`<h3>${k}</h3>`+g[k].map(t=>`<a class="row" href="#/test/${t.id}"><span>${esc(t.n)}<small dir="ltr">${esc(t.en)}</small></span></a>`).join("")).join(""),"#/tools")};
R["/test"]=id=>{const t=TESTS.find(x=>x.id==id);if(!t)return R["/tests"]();draw(t.n,`<div class="note en" dir="ltr">${esc(t.en)}</div><table class="tb v"><tr><th>الهدف</th><td>${esc(t.aim)}</td></tr><tr><th>الأدوات</th><td>${esc(t.eq)}</td></tr><tr><th>خطوات التنفيذ</th><td>${esc(t.steps)}</td></tr><tr><th>تسجيل النتيجة</th><td>${esc(t.rec)} (الوحدة: ${t.u})</td></tr><tr><th>توحيد الظروف</th><td>${esc(t.std)}</td></tr><tr><th>أخطاء محتملة</th><td>${esc(t.err)}</td></tr><tr><th>التفسير</th><td>قارن اللاعب بنتائجه السابقة بنفس البروتوكول. ${t.dir=="low"?"الأقل زمناً أفضل.":"الأعلى قيمة أفضل."} لا معايير عمرية جاهزة.</td></tr></table><h3>المراجع</h3>${refsHtml(t.ref)}<a class="btn" href="#/test-log/_/${t.id}">تسجيل نتيجة</a>`,"#/tests")};
R["/test-log"]=(aid,tid)=>{if(!DB.Athletes.length){draw("تسجيل اختبار",'<div class="note">تسجيل النتيجة يحتاج لاعباً واحداً على الأقل، لأن كل نتيجة تُحفظ في ملف لاعب وتُقارن بنتائجه السابقة بنفس البروتوكول، لا بمعايير عمرية جاهزة.</div><ol class="steps"><li>أضف اللاعب من زر «إضافة لاعب» (اسم مختصر يكفي).</li><li>اختر الاختبار من مركز الاختبارات.</li><li>سجّل القيمة والوحدة، وأعد القياس بنفس الأدوات ونفس وقت اليوم.</li></ol><a class="btn" href="#/player-new">+ لاعب</a>',"#/tests");return}
 draw("تسجيل نتيجة",`<form id="f"><select name="athlete">${DB.Athletes.map(a=>`<option value="${a.id}" ${a.id==aid?"selected":""}>${esc(pname(a))}</option>`).join("")}</select><select name="test">${TESTS.map(t=>`<option value="${t.id}" ${t.id==tid?"selected":""}>${t.n} (${t.u})</option>`).join("")}</select><input name="value" type="number" step="0.01" placeholder="القيمة" required><input name="date" type="date" value="${today()}"><input name="note" placeholder="ملاحظات الظروف"><button class="btn">حفظ</button></form><div id="calc"></div>`,"#/tests");
 $("#f").onsubmit=ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));d.value=parseFloat(d.value);d.id=uid("r");DB.TestResults.push(d);save();toast("تم تسجيل النتيجة");location.hash="#/player/"+d.athlete}};

// مقارنة الفريق في اختبار واحد (مقارنة داخلية فقط، بلا معايير خارجية)
let SQUADTEST=null;
R["/squad"]=()=>{const ids=[...new Set(DB.TestResults.map(r=>r.test))].filter(x=>TESTS.some(t=>t.id==x));
 if(!ids.length){draw("مقارنة الفريق في اختبار",'<div class="note">لا نتائج مسجلة بعد. المقارنة تعمل عندما يسجّل لاعبون اثنان أو أكثر نفس الاختبار: أضف اللاعبين من <a href="#/players">صفحة اللاعبين</a>، سجّل النتيجة من صفحة الاختبار في <a href="#/tests">مركز الاختبارات</a>، ثم عُد إلى هنا.</div><a class="btn" href="#/tests">مركز الاختبارات</a>',"#/tests");return}
 const tid=ids.indexOf(SQUADTEST)>=0?SQUADTEST:ids[0],t=TESTS.find(x=>x.id==tid);
 const latest={};DB.TestResults.filter(r=>r.test==tid).forEach(r=>{const c=latest[r.athlete];if(!c||String(r.date)>String(c.date))latest[r.athlete]=r});
 const rows=Object.keys(latest).map(k=>({a:k,v:latest[k].value,d:latest[k].date}));
 rows.sort((x,y)=>t.dir=="low"?x.v-y.v:y.v-x.v);
 const v=rows.map(r=>r.v),n=v.length,mean=v.reduce((a,b)=>a+b,0)/n,sd=n>1?Math.sqrt(v.reduce((a,b)=>a+(b-mean)*(b-mean),0)/(n-1)):0;
 const best=t.dir=="low"?Math.min(...v):Math.max(...v);
 const body=rows.map((r,i)=>{const a=DB.Athletes.find(x=>x.id==r.a),pct=mean?((r.v-mean)/mean*100):0,dz=n>1&&sd?(r.v-mean)/sd:0;
 return `<tr><td>${i+1}</td><td>${esc(a?pname(a):"لاعب محذوف")}</td><td>${r.v} ${t.u}</td><td>${r.d}</td><td><span dir="ltr">${pct>0?"+":""}${pct.toFixed(1)}%</span></td><td><span dir="ltr">${n>1&&sd?(dz>0?"+":"")+dz.toFixed(1):"—"}</span></td></tr>`}).join("");
 draw("مقارنة الفريق في اختبار",`<form id="sqf"><label>الاختبار<select id="sq" aria-label="اختر الاختبار">${ids.map(x=>{const tt=TESTS.find(y=>y.id==x);return `<option value="${x}" ${x==tid?"selected":""}>${esc(tt.n)} (${tt.u})</option>`}).join("")}</select></label></form>
 <div class="note">مقارنة داخل الفريق فقط: نفس الاختبار ونفس البروتوكول، بأحدث نتيجة لكل لاعب. لا معايير خارجية ولا مستويات عمرية هنا. ${t.dir=="low"?"الأقل زمناً أفضل، والترتيب يبدأ بالأفضل.":"الأعلى قيمة أفضل، والترتيب يبدأ بالأفضل."}</div>
 <div class="kpis"><div><b>${n}</b>لاعبون لديهم نتيجة</div><div><b>${mean.toFixed(2)}</b>متوسط ${t.u}</div><div><b>${sd.toFixed(2)}</b>انحراف معياري</div><div><b>${best}</b>أفضل قيمة</div></div>
 <table class="tb"><tr><th>#</th><th>اللاعب</th><th>آخر نتيجة</th><th>التاريخ</th><th>عن المتوسط</th><th>بالانحرافات</th></tr>${body}</table>
 ${n<5?'<div class="note warn">عدد اللاعبين قليل: المتوسط والانحراف لا يمثلان الفريق بعد، ولا تُبنى قرارات على مقارنة بين لاعبين فقط.</div>':""}
 <div class="note">القراءة: قارن اللاعب بخط أساسه أولاً ثم بزملائه في نفس الاختبار. فرق أصغر من خطأ القياس المعتاد للاختبار لا يُقرأ كتغيّر حقيقي.</div>
 <a class="btn" href="#/test/${tid}">بروتوكول الاختبار</a><a class="btn" href="#/tests">مركز الاختبارات</a>`,"#/tests");
 if($("#sq"))$("#sq").onchange=e=>{SQUADTEST=e.target.value;R["/squad"]()}};

// الأحمال
function weekKey(d){const x=new Date(d);const day=(x.getDay()+1)%7;x.setDate(x.getDate()-day);return ymd(x)}
function weekStats(aid){const L=DB.TrainingLoads.filter(l=>!aid||l.athlete==aid);if(!L.length)return null;const wk=weekKey(L.map(l=>l.date).sort().pop());return calcWeek(L.filter(l=>weekKey(l.date)==wk))}
function calcWeek(L){const days={};const s=new Date(weekKey(L[0].date));for(let i=0;i<7;i++){const d=new Date(s);d.setDate(d.getDate()+i);days[ymd(d)]=0}L.forEach(l=>days[l.date]=(days[l.date]||0)+l.rpe*l.min);const v=Object.values(days),m=v.reduce((a,b)=>a+b,0)/7,sd=Math.sqrt(v.reduce((a,b)=>a+(b-m)*(b-m),0)/7);const load=v.reduce((a,b)=>a+b,0);const mono=sd?m/sd:null;return{load:Math.round(load),mono:mono?mono.toFixed(2):"—",strain:mono?Math.round(load*mono):"—"}}
function squadLoadTable(){const out=[];DB.Athletes.forEach(at=>{const mine=DB.TrainingLoads.filter(l=>l.athlete==at.id);if(!mine.length)return;const weeks={};mine.forEach(l=>{(weeks[weekKey(l.date)]=weeks[weekKey(l.date)]||[]).push(l)});const keys=Object.keys(weeks).sort();const cur=calcWeek(weeks[keys[keys.length-1]]);const pr=keys.length>1?calcWeek(weeks[keys[keys.length-2]]).load:null;out.push({at:at,cur:cur.load,pr:pr,mono:cur.mono})});
 if(out.length<2)return "";
 out.sort((x,y)=>y.cur-x.cur);
 return `<h3>جدول الفريق الأسبوعي</h3><table class="tb"><tr><th>اللاعب</th><th>الأسبوع الأخير AU</th><th>الأسبوع السابق</th><th>التغير</th><th>الرتابة</th></tr>`+out.map(o=>`<tr><td>${esc(pname(o.at))}</td><td>${o.cur}</td><td>${o.pr==null?"—":o.pr}</td><td>${o.pr?`<span dir="ltr">${o.cur>=o.pr?"+":""}${Math.round((o.cur-o.pr)/o.pr*100)}%</span>`:"—"}</td><td>${o.mono}</td></tr>`).join("")+`</table><div class="note">الأسبوع الأخير لكل لاعب قد يبدأ من تاريخ مختلف إن لم يسجل في نفس الأيام. الجدول لتنظيم الحمل ومقارنة داخل الفريق، وليس إنذار إصابة.</div>`;
}
R["/loads"]=()=>{const sel=DB.Athletes;draw("الأحمال التدريبية",`<div class="note warn">الحمل = RPE × مدة الحصة بالدقائق (Foster 2001). لا يوجد مؤشر منفرد يتنبأ بالإصابة، والأرقام للمتابعة واتخاذ قرار بشري فقط.</div><form id="f"><select name="athlete" aria-label="اللاعب أو الفريق"><option value="">الفريق كله</option>${sel.map(a=>`<option value="${a.id}">${esc(pname(a))}</option>`).join("")}</select><label>التاريخ<input name="date" type="date" value="${today()}"></label><label>نوع الحمل<select name="k" aria-label="نوع الحمل: تدريب أو مباراة"><option value="t">تدريب</option><option value="m">مباراة</option></select></label><label>من حصة محفوظة (اختياري)<select id="fsel" aria-label="اختر حصة محفوظة لملء المدة"><option value="">— اختر حصة —</option>${DB.TrainingSessions.slice(-12).reverse().map(x=>`<option value="${x.id}">${esc((x.goal||"حصة")+" · "+x.total+" د · "+x.date)}</option>`).join("")}</select></label><label>مدة الحصة بالدقائق<input name="min" type="number" placeholder="مثال: 75" required></label><label>شدة الجهد RPE من 0 إلى 10<input name="rpe" type="number" min="0" max="10" step="0.5" placeholder="مثال: 6" required></label><label>عدد التسارعات (إن توفرت)<input name="acc" type="number" placeholder="اختياري"></label><label>عدد الانطلاقات السريعة (إن توفرت)<input name="spr" type="number" placeholder="اختياري"></label><label>التعب (1 قليل - 5 شديد)<input name="fat" type="number" min="1" max="5"></label><label>ساعات النوم<input name="sleep" type="number" step="0.5" placeholder="مثال: 8"></label><label>الاستشفاء (1 ضعيف - 5 ممتاز)<input name="rec" type="number" min="1" max="5"></label><button class="btn">حفظ</button></form><div id="out"></div><a class="btn" href="#/readiness">لوحة الجاهزية (نوم وتعب واستشفاء)</a>`,"#/tools");
 $("#f").onsubmit=ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));["min","rpe","acc","spr","fat","sleep","rec"].forEach(k=>d[k]=d[k]===""?null:parseFloat(d[k]));d.k=d.k==="m"?"m":"t";d.id=uid("l");DB.TrainingLoads.push(d);save();toast("تم الحفظ");R["/loads"]()};
 if(LPREF.min!=null){const mi=$("#f input[name=min]");if(mi)mi.value=LPREF.min;const fs=$("#fsel");if(fs&&LPREF.sid)fs.value=LPREF.sid;toast("المدة من الحصة: "+LPREF.min+" دقيقة");LPREF={min:null,sid:null}}
 if($("#fsel"))$("#fsel").onchange=e=>{const x=DB.TrainingSessions.find(t=>t.id==e.target.value);if(!x)return;const mi=$("#f input[name=min]");if(mi)mi.value=x.total||"";toast("المدة من الحصة المحفوظة: "+(x.total||"—")+" دقيقة، أضف RPE")};
 const L=DB.TrainingLoads;const groups={};L.forEach(l=>(groups[l.athlete||""]=groups[l.athlete||""]||[]).push(l));
 $("#out").innerHTML=Object.keys(groups).map(k=>{const a=DB.Athletes.find(x=>x.id==k),ws={};groups[k].forEach(l=>(ws[weekKey(l.date)]=ws[weekKey(l.date)]||[]).push(l));const keys=Object.keys(ws).sort().slice(-8);const st=keys.map(w=>Object.assign({w},calcWeek(ws[w]),{m:ws[w].filter(l=>l.k=="m").reduce((x,y)=>x+(y.rpe||0)*(y.min||0),0)}));return `<h3>${a?esc(pname(a)):"الفريق"}</h3>${barChart(st.map(s=>({l:dmy(s.w),v:s.load})))}<table class="tb"><tr><th>الأسبوع</th><th>الحمل AU</th><th>منها مباريات</th><th>الرتابة</th><th>الجهد</th><th>التغير</th></tr>${st.map((s,i)=>`<tr><td>${dmy(s.w)}</td><td>${s.load}</td><td>${s.m}</td><td>${s.mono}</td><td>${s.strain}</td><td>${i&&st[i-1].load?`${Math.round((s.load-st[i-1].load)/st[i-1].load*100)}%`:"—"}</td></tr>`).join("")}</table>`}).join("")+squadLoadTable()+(L.length?`<div class="note">الرتابة = متوسط الحمل اليومي ÷ الانحراف المعياري (7 أيام). الجهد = الحمل الأسبوعي × الرتابة. لا نعرض ACWR كإنذار لأنه موضع نقد منهجي (Impellizzeri 2020).</div>${refsHtml(["foster2001","foster2017","imp2019","imp2020","gabbett2016"])}`:"")};

// لوحة الجاهزية: متوسطات النوم والتعب والاستشفاء المسجلة مع الأحمال
R["/readiness"]=()=>{const now=new Date();const cut=ymd(new Date(now.getTime()-13*864e5)),prevCut=ymd(new Date(now.getTime()-27*864e5));
 const avg=(arr,k)=>{const v=arr.filter(x=>x[k]!=null).map(x=>x[k]);return v.length?v.reduce((s,x)=>s+x,0)/v.length:null};
 const rows=DB.Athletes.map(at=>{const L=DB.TrainingLoads.filter(l=>l.athlete==at.id&&(l.sleep!=null||l.fat!=null||l.rec!=null));const cur=L.filter(l=>l.date>=cut),prev=L.filter(l=>l.date<cut&&l.date>=prevCut);
 return {at:at,n:cur.length,sleep:avg(cur,"sleep"),fat:avg(cur,"fat"),rec:avg(cur,"rec"),psleep:avg(prev,"sleep"),pfat:avg(prev,"fat"),prec:avg(prev,"rec")}}).filter(r=>r.n>0);
 const num=(v,suf)=>v==null?"—":v.toFixed(1)+(suf||"");
 const delta=(c,p,lowerBetter)=>{if(c==null||p==null)return "";const d=c-p;if(Math.abs(d)<0.1)return " · ثابت";const worse=lowerBetter?d>0:d<0;return ` · <span dir="ltr">${d>0?"+":""}${d.toFixed(1)}</span> ${worse?"أسوأ":"أفضل"}`};
 draw("لوحة الجاهزية",`<div class="note">تقرأ هذه الصفحة ما سُجّل مع كل حمل: ساعات النوم، التعب (1-5)، الاستشفاء (1-5). تقارن آخر 14 يوماً بالأسبوعين اللذين قبلهما. ليست درجة جاهزية ولا إنذاراً، بل اتجاهات للحوار مع اللاعب.</div>`+
 (rows.length?`<table class="tb"><tr><th>اللاعب</th><th>قياسات</th><th>نوم (س)</th><th>تعب</th><th>استشفاء</th></tr>`+rows.map(r=>`<tr><td>${esc(pname(r.at))}</td><td>${r.n}</td><td><span dir="ltr">${num(r.sleep)}</span>${delta(r.sleep,r.psleep,false)}</td><td><span dir="ltr">${num(r.fat)}</span>${delta(r.fat,r.pfat,true)}</td><td><span dir="ltr">${num(r.rec)}</span>${delta(r.rec,r.prec,false)}</td></tr>`).join("")+`</table><div class="note">قياس واحد أو قياسان لا يكفيان لقراءة اتجاه. الأفضل جمع 5 قياسات على الأقل في كل فترة، وتسجيلها في نفس الوقت من اليوم.</div>`:'<div class="note">لا قياسات نوم أو تعب أو استشفاء بعد. تُسجَّل هذه الحقول في صفحة الأحمال مع كل حمل تدريبي.</div>')+
 `<a class="btn" href="#/loads">تسجيل حمل</a><a class="btn" href="#/lesson/pr8">درس استبيان الجاهزية</a>`,"#/tools")};

// مصمم البرامج
const GOALS={speed:["سرعة وتسارع",["acc","spd","str","stb","prv"]],strength:["قوة",["str","stb","prv","mob"]],power:["قدرة انفجارية",["pow","str","acc","prv"]],agility:["رشاقة",["agi","bal","stb","prv"]],endurance:["تحمل",["end","fb","stb","prv"]],prev:["وقاية وتهيئة",["prv","bal","stb","mob","str"]],general:["إعداد عام",["str","spd","agi","end","stb","mob"]]};
function pickEx(cats,age,level,seed,eq){let pool=EX.filter(e=>e.cats.some(c=>cats.includes(c)));
 pool=pool.filter(e=>{if(e.id=="assisted")return age>=18&&level=="adv";if(age<10)return ["bal","crd","mob","agi","stb","fb"].some(c=>e.cats.includes(c))&&!/ثقل|بار|دمبل/.test(e.eq);if(age<13&&/بار/.test(e.eq)&&!/وزن الجسم/.test(e.eq))return false;if(level=="beg"&&/متقدم/.test(e.lv)&&!/مبتدئ/.test(e.lv))return false;if(eq=="none"&&!/بدون|وزن الجسم|أقماع|أرض|حائط|كرة/.test(e.eq))return false;return true});return pool}
function buildProgram(o){const g=GOALS[o.goal],days=[],age=o.age,rnd=(a,n)=>{let s=o.seed+n;return a[Math.abs(Math.floor(Math.sin(s*9301+49297)*233280))%a.length]};
 const slots=[["إحماء وتهيئة",["prv","mob","bal"]],["محور اليوم",null],["محور ثانٍ",null],["ثبات / وقاية",["stb","prv"]]];
 for(let d=0;d<o.days;d++){const main=g[1][d%g[1].length],sec=g[1][(d+1)%g[1].length];const items=[];const used={};
 [["prv","mob","bal"],[main],[sec],["stb","prv"]].forEach((cs,i)=>{const pool=pickEx(cs,age,o.level,o.seed,o.eq).filter(e=>!used[e.id]);if(!pool.length)return;const e=rnd(pool,d*7+i);used[e.id]=1;items.push(e.id)});
 days.push({name:"اليوم "+(d+1),ex:items})}
 return days}
let PG=null;
R["/program"]=()=>{draw("مصمم البرامج",`<form id="f"><label>العمر<input name="age" type="number" value="14" min="5" max="60"></label><label>الجنس (عند الحاجة العلمية)<select name="sex"><option value="">غير محدد</option><option>ذكر</option><option>أنثى</option></select></label><label>المستوى التدريبي<select name="level"><option value="beg">مبتدئ</option><option value="mid">متوسط</option><option value="adv">متقدم</option></select></label><label>المركز<select name="pos"><option value="">غير محدد</option>${POS.map(p=>`<option>${p[1]}</option>`).join("")}</select></label><label>الهدف<select name="goal">${Object.keys(GOALS).map(k=>`<option value="${k}">${GOALS[k][0]}</option>`).join("")}</select></label><label>أيام التدريب أسبوعياً<input name="days" type="number" min="1" max="6" value="3"></label><label>مدة البرنامج (أسابيع)<input name="weeks" type="number" min="2" max="16" value="6"></label><label>الأدوات المتاحة<select name="eq"><option value="none">بدون أدوات تقريباً</option><option value="gym">أدوات متاحة</option></select></label><label>جدول المباريات (يوم المباراة)<input name="match" placeholder="مثال: السبت"></label><label>تاريخ آخر اختبار<input name="test" type="date"></label><button class="btn">إنشاء البرنامج</button></form><div id="out"></div><h3>برامج محفوظة</h3>${DB.PhysicalPrograms.map(p=>`<a class="row" href="#/prog/${p.id}"><span>${esc(p.title)}<small>${p.date}</small></span></a>`).join("")||'<div class="note">لا برامج محفوظة بعد. املأ النموذج بالأعلى واضغط «إنشاء البرنامج» ليُحفظ البرنامج هنا، ويمكن بعدها فتحه أو نسخه أو تصديره PDF.</div>'}${DB.PhysicalPrograms.length>1?'<a class="btn" href="#/compare">مقارنة برنامجين</a>':""}`,"#/tools");
 $("#f").onsubmit=ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));d.age=+d.age;d.days=+d.days;d.weeks=+d.weeks;d.seed=1;PG={meta:d,days:buildProgram(d)};showProg()}};
function progMeta(m){return `العمر ${m.age} · ${({beg:"مبتدئ",mid:"متوسط",adv:"متقدم"})[m.level]} · ${GOALS[m.goal][0]} · ${m.days} أيام/أسبوع · ${m.weeks} أسابيع${m.pos?" · "+m.pos:""}${m.match?" · مباراة: "+m.match:""}`}
function progHtml(p,edit){const m=p.meta;
 const wk=[];for(let w=1;w<=m.weeks;w++){const dl=w%4==0;wk.push(`<tr><td>${w}</td><td>${dl?"أخف (تخفيف الحمل)":(w==1?"أساس: جودة التقنية":"زيادة تدريجية صغيرة إن كانت التقنية ثابتة")}</td><td>${dl?"قلّل الحجم نحو الثلث تقريباً (تقدير، عدّله)":"حجم تدريجي حسب الاستجابة"}</td></tr>`)}
 return `<div class="note">${esc(progMeta(m))}</div>`+(m.age<10?'<div class="note warn">أقل من 10 سنوات: التمارين ألعاب وحركة آمنة بوزن الجسم فقط.</div>':"")+(m.age<18?'<div class="note warn">لاعب ناشئ: يُنفذ بإشراف مؤهل، والجرعات بداية تُعدّل حسب النضج.</div>':"")+p.days.map((d,di)=>`<div class="pcard"><b>${esc(d.name)}</b>${d.ex.map((id,i)=>{const e=EXB[id]||{ar:id,dose:[]};return `<div class="prow"><a href="#/ex/${id}">${esc(e.ar)}</a><small>${e.dose?esc(e.dose[0])+" مجموعات × "+esc(e.dose[1])+" · راحة "+esc(e.dose[2])+" · "+esc(e.dose[3]):""}</small>${edit?`<select data-d="${di}" data-i="${i}">${EX.filter(x=>x.cats.some(c=>e.cats&&e.cats.includes(c))).map(x=>`<option value="${x.id}" ${x.id==id?"selected":""}>${esc(x.ar)}</option>`).join("")}</select><button class="x" data-rd="${di}" data-ri="${i}">حذف</button>`:""}</div>`}).join("")}</div>`).join("")+`<h3>التدرج الأسبوعي</h3><table class="tb"><tr><th>الأسبوع</th><th>التركيز</th><th>الحجم</th></tr>${wk.join("")}</table><h3>مؤشرات التقييم</h3><p>${esc(m.test?"إعادة اختبار مماثل لآخر اختبار ("+m.test+") بعد نهاية البرنامج":"اختر اختباراً مناسباً للهدف وسجله قبل البرنامج وبعده")} ومقارنة اللاعب بنفسه، مع متابعة RPE والتقنية.</p><div class="note warn">البرنامج مولّد بقواعد بسيطة من مكتبة التمارين، وهو اقتراح عملي للمدرب وليس وصفة علمية فردية. راجعه قبل التطبيق.</div>`}
function showProg(){const hh=progHtml(PG,true);$("#out").innerHTML=`<h3>البرنامج</h3>${hh}<button class="btn" id="alt">إنشاء برنامج بديل</button><button class="btn" id="sv">حفظ</button><button class="btn" id="pdf">تصدير PDF / طباعة</button>`;
 $("#out").querySelectorAll("select[data-d]").forEach(s=>s.onchange=()=>{PG.days[+s.dataset.d].ex[+s.dataset.i]=s.value;showProg()});
 $("#out").querySelectorAll("button.x").forEach(b=>b.onclick=()=>{PG.days[+b.dataset.rd].ex.splice(+b.dataset.ri,1);showProg()});
 $("#alt").onclick=()=>{PG.meta.seed=(PG.meta.seed||1)+1;PG.days=buildProgram(PG.meta);showProg()};
 $("#sv").onclick=()=>{DB.PhysicalPrograms.push({id:uid("p"),title:GOALS[PG.meta.goal][0]+" · "+PG.meta.age+" سنة",date:today(),meta:PG.meta,days:PG.days});save();toast("تم حفظ البرنامج")};
 $("#pdf").onclick=printPage}
function printPage(){document.body.classList.add("printing");setTimeout(()=>{try{if(window.AndroidBridge&&AndroidBridge.printPage)AndroidBridge.printPage();else window.print()}catch(e){toast("الطباعة مش متاحة")}setTimeout(()=>document.body.classList.remove("printing"),1500)},100)}
R["/prog"]=id=>{const p=DB.PhysicalPrograms.find(x=>x.id==id);if(!p)return R["/program"]();draw(p.title,progHtml(p,false)+`<button class="btn" id="cp">نسخ البرنامج</button><button class="btn" id="pdf">تصدير PDF / طباعة</button><button class="btn danger" id="del">حذف</button>`,"#/program");
 $("#cp").onclick=()=>{DB.PhysicalPrograms.push(Object.assign(JSON.parse(JSON.stringify(p)),{id:uid("p"),title:p.title+" (نسخة)",date:today()}));save();toast("تم النسخ");location.hash="#/program"};$("#pdf").onclick=printPage;$("#del").onclick=()=>{if(confirm("حذف؟")){DB.PhysicalPrograms=DB.PhysicalPrograms.filter(x=>x.id!=id);save();location.hash="#/program"}}};
R["/compare"]=()=>{const P=DB.PhysicalPrograms;if(P.length<2){draw("مقارنة البرامج",'<div class="note">تحتاج برنامجين محفوظين على الأقل لعرض المقارنة. أنشئ برنامجاً أولاً من مصمم البرامج، وسيظهر هنا للمقارنة.</div><a class="btn" href="#/program">مصمم البرامج</a>',"#/program");return}const opts=P.map(p=>`<option value="${p.id}">${esc(p.title)} (${p.date})</option>`).join("");draw("مقارنة البرامج",`<select id="a">${opts}</select><select id="b">${opts}</select><div id="o"></div>`,"#/program");
 const go=()=>{const a=P.find(x=>x.id==$("#a").value),b=P.find(x=>x.id==$("#b").value);const sum=p=>{const ids=[].concat(...p.days.map(d=>d.ex));const cats={};ids.forEach(i=>(EXB[i]?EXB[i].cats:[]).forEach(c=>cats[c]=(cats[c]||0)+1));return `<div class="pcard"><b>${esc(p.title)}</b><p>${esc(progMeta(p.meta))}</p><p>عدد التمارين: ${ids.length} · مميزة: ${new Set(ids).size}</p><p>${Object.keys(cats).map(c=>(CATS.find(x=>x[0]==c)||[0,c])[1]+": "+cats[c]).join(" · ")}</p></div>`};$("#o").innerHTML='<div class="two">'+sum(a)+sum(b)+"</div>"};$("#a").onchange=$("#b").onchange=go;if(P.length>1)$("#b").selectedIndex=1;go()};

// مصمم الحصص
const BLK=[["warm","إحماء",["prv","mob","bal"]],["spd","سرعة",["spd","acc"]],["str","قوة",["str"]],["agi","رشاقة",["agi"]],["pow","قدرة انفجارية",["pow"]],["end","تحمل",["end","fb"]],["prv","وقاية",["prv","stb"]],["rec","استشفاء",["mob"]]];
let SS={total:60,blocks:[]};
const sugFor=(k,i)=>{const bk=BLK.find(x=>x[0]==k)||["",k,[]];const pool=EX.filter(e=>e.cats.some(c=>bk[2].includes(c)));if(!pool.length)return null;return pool[(i*3+k.length)%pool.length]};
const applyEx=(b,ex)=>{if(!ex)return;b.ex=ex.id;const d=ex.dose||[];b.sets=d[0]||"";b.reps=d[1]||"";b.rest=d[2]||"";b.int=d[3]||""};
// قوالب تخطيطية: توزّع زمن الحصة على أنواع البلوكات فقط (اختيار التمرين يبقى للمدرب)
const TPL=[
 {id:"spd",ar:"حصة سرعة وتسارع",tot:60,les:"sp2",b:[["warm",15],["spd",25],["prv",10],["rec",10]]},
 {id:"str",ar:"حصة قوة في الصالة",tot:75,les:"s2",b:[["warm",15],["str",45],["prv",10],["rec",5]]},
 {id:"pow",ar:"حصة قدرة انفجارية",tot:60,les:"bm3",b:[["warm",15],["pow",20],["spd",10],["prv",10],["rec",5]]},
 {id:"agi",ar:"حصة رشاقة وتغيير اتجاه",tot:55,les:"ag1",b:[["warm",15],["agi",25],["prv",10],["rec",5]]},
 {id:"end",ar:"حصة تحمل ولياقة",tot:70,les:"en2",b:[["warm",15],["end",40],["rec",15]]},
 {id:"wu",ar:"إحماء ما قبل المباراة",tot:30,les:"a4",b:[["warm",20],["spd",5],["rec",5]]},
 {id:"rec",ar:"حصة استشفاء",tot:35,les:"a3",b:[["warm",10],["rec",25]]}
];
R["/session"]=()=>{draw("مصمم حصة الإعداد البدني",`<form id="g"><input id="goal" placeholder="هدف الحصة" value="${esc(SS.goal||"")}"><input id="age" placeholder="الفئة العمرية" value="${esc(SS.age||"U14")}"><label>زمن الحصة (دقيقة)<input id="tot" type="number" value="${SS.total}"></label></form><h3>قوالب جاهزة</h3><div class="tpls">${TPL.map(t=>`<div class="tpl"><a data-t="${t.id}" href="#/session"><b>${esc(t.ar)}</b><small>${t.tot} دقيقة · ${t.b.map(x=>(BLK.find(y=>y[0]==x[0])||["",x[0]])[1]+" "+x[1]).join(" · ")}</small></a><a class="basis" href="#/lesson/${t.les}">الأساس</a></div>`).join("")}</div><div class="note">القالب يوزّع زمن الحصة على أنواع البلوكات فقط ويترك اختيار التمرين لك، فعدّل الأزمنة حسب الفئة والمرحلة.</div><h3>أضف بلوكات</h3><div class="chips blks">${BLK.map(b=>`<a data-b="${b[0]}">+ ${b[1]}</a>`).join("")}</div><div id="bl"></div><div id="sum"></div>`,"#/tools");
 const rend=()=>{$("#bl").innerHTML=SS.blocks.map((b,i)=>{const bk=BLK.find(x=>x[0]==b.k);const ex=EX.filter(e=>e.cats.some(c=>bk[2].includes(c)));return `<div class="pcard"><b>${bk[1]}</b><select data-i="${i}" data-f="ex"><option value="">اختر تمرين</option>${ex.map(e=>`<option value="${e.id}" ${e.id==b.ex?"selected":""}>${esc(e.ar)}</option>`).join("")}</select><div class="three"><input data-i="${i}" data-f="min" type="number" value="${b.min}" placeholder="دقائق"><input data-i="${i}" data-f="sets" value="${esc(b.sets||"")}" placeholder="مجموعات"><input data-i="${i}" data-f="reps" value="${esc(b.reps||"")}" placeholder="تكرارات"><input data-i="${i}" data-f="rest" value="${esc(b.rest||"")}" placeholder="راحة"><input data-i="${i}" data-f="int" value="${esc(b.int||"")}" placeholder="شدة"></div><input data-i="${i}" data-f="ins" value="${esc(b.ins||"")}" placeholder="تعليمات / تدرج">${b.ex?"":`<button class="sug" data-sug="${i}">اقترح تمريناً</button>`}<button class="x" data-r="${i}">حذف</button></div>`}).join("");
 const s=SS.blocks.reduce((a,b)=>a+(+b.min||0),0),ok=s==SS.total;$("#sum").innerHTML=`<div class="note ${ok?"":"warn"}">مجموع الأزمنة: <b class="cnt">${z(s)}</b> من <span class="cnt">${SS.total}</span> دقيقة ${ok?"متوافق":"غير متوافق"}</div><button class="btn" id="fit">ضبط الأزمنة تلقائياً</button><button class="btn" id="sv">حفظ الحصة</button><div class="note">«اقترح تمريناً» يختار من مكتبة التمارين داخل التطبيق حسب نوع البلوك، وجرعة التمرين من بطاقته. الاقتراح آلي، راجعه وعدّله قبل الاستخدام.</div><div class="note warn">احتياطات السلامة: إحماء كافٍ، سطح مناسب، راحة كافية قبل التمارين السريعة، وتوقف عند الألم. قسم الحصة هنا تخطيطي ولا يغني عن إشراف مؤهل.</div>`;
 $("#fit").onclick=()=>{const s=SS.blocks.reduce((a,b)=>a+(+b.min||0),0)||1;let acc=0;SS.blocks.forEach((b,i)=>{b.min=i==SS.blocks.length-1?SS.total-acc:Math.max(1,Math.round(b.min*SS.total/s));acc+=b.min});rend()};
 $("#sv").onclick=()=>{if(s!=SS.total)return toast("مجموع الأزمنة لا يطابق زمن الحصة");DB.TrainingSessions.push({id:uid("s"),date:today(),goal:$("#goal").value,age:$("#age").value,total:SS.total,blocks:JSON.parse(JSON.stringify(SS.blocks))});save();toast("تم حفظ الحصة");setTimeout(()=>{try{R["/session"]()}catch(e){}},400)}};
 document.querySelectorAll(".blks a").forEach(a=>a.onclick=()=>{SS.blocks.push({k:a.dataset.b,min:10});rend()});
 $("#goal").oninput=e=>{SS.goal=e.target.value};$("#age").oninput=e=>{SS.age=e.target.value};
 document.querySelectorAll(".tpls a[data-t]").forEach(a=>a.onclick=()=>{const t=TPL.find(x=>x.id==a.dataset.t);if(!t)return;SS.total=t.tot;SS.blocks=t.b.map(x=>({k:x[0],min:x[1]}));SS.blocks.forEach((b,i)=>applyEx(b,sugFor(b.k,i)));const ti=$("#tot");if(ti)ti.value=t.tot;const g=$("#goal"),cur=g?g.value.trim():"";if(g&&(!cur||TPL.some(x=>x.ar==cur))){g.value=t.ar;SS.goal=t.ar}rend();toast("تم تطبيق قالب: "+t.ar)});
 $("#tot").oninput=e=>{SS.total=+e.target.value||0;rend()};
 $("#bl").addEventListener("change",e=>{const t=e.target;if(t.dataset.f){const b=SS.blocks[+t.dataset.i];b[t.dataset.f]=t.value;if(t.dataset.f=="ex"&&EXB[t.value]){const d=EXB[t.value].dose;b.sets=d[0];b.reps=d[1];b.rest=d[2];b.int=d[3]}rend()}});
 $("#bl").addEventListener("click",e=>{const r=e.target.dataset.r;if(r!=null){SS.blocks.splice(+r,1);rend();return}const g=e.target.dataset.sug;if(g!=null){const i=+g,b=SS.blocks[i],ex=sugFor(b.k,i);if(!ex)return toast("مفيش تمرين مناسب لهذا البلوك");applyEx(b,ex);rend();toast("اقتراح من المكتبة: "+ex.ar)}});rend();
 const sv=DB.TrainingSessions;if(sv.length){view.querySelector("main").insertAdjacentHTML("beforeend","<h3>حصص محفوظة</h3>"+sv.slice(-8).reverse().map(s=>`<a class="row" href="#/session-view/${s.id}"><span>${esc(s.goal||"حصة")} · ${s.total} د<small>${s.date} · ${esc(s.age)}</small></span></a>`).join("")+"<div class=\"note\">اضغط أي حصة لعرض تفاصيلها أو طباعتها.</div>")}};
R["/session-view"]=id=>{const s=DB.TrainingSessions.find(x=>x.id==id);if(!s)return R["/session"]();
 const rows=(s.blocks||[]).map((b,i)=>{const bk=BLK.find(x=>x[0]==b.k)||["","بلوك"];const ex=b.ex?EX.find(e=>e.id==b.ex):null;
 return `<tr><td>${i+1}</td><td>${esc(bk[1])}</td><td>${ex?esc(ex.ar):"—"}</td><td>${b.min||""}</td><td>${esc(b.sets||"")}</td><td>${esc(b.reps||"")}</td></tr>`}).join("");
 draw(s.goal||"حصة محفوظة",`<div class="note">${esc(s.date)} · ${esc(s.age||"")} · زمن الحصة ${s.total} دقيقة</div>`+
 `<table class="tb"><tr><th>#</th><th>البلوك</th><th>التمرين</th><th>دقائق</th><th>مجموعات</th><th>تكرار</th></tr>${rows}</table>`+
 `<button class="btn" id="slog">سجّل حمل هذه الحصة</button><button class="btn" id="sload">تحميل في المصمم</button><button class="btn" id="sprint">طباعة / PDF</button><button class="btn danger" id="sdel">حذف الحصة</button>`,"#/session");
 $("#slog").onclick=()=>{LPREF={min:s.total||null,sid:s.id};location.hash="#/loads"};
 $("#sload").onclick=()=>{SS.total=s.total;SS.goal=s.goal;SS.age=s.age;SS.blocks=(s.blocks||[]).map(b=>({k:b.k,min:b.min||10,ex:b.ex,sets:b.sets,reps:b.reps,rest:b.rest,int:b.int,ins:b.ins}));location.hash="#/session"};
 $("#sprint").onclick=printPage;
 $("#sdel").onclick=()=>{if(confirm("حذف هذه الحصة؟")){DB.TrainingSessions=DB.TrainingSessions.filter(x=>x.id!=id);save();toast("تم الحذف");location.hash="#/session"}}};

// خطة الأسبوع
const DAR=["الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت","الأحد"];
let WP={week:null};
let LPREF={min:null,sid:null};
let AT={date:null};
const ymd=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
function wkStart(d){const x=new Date((d||today())+"T00:00:00");const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return ymd(x)}
function addDays(d,n){const x=new Date(d+"T00:00:00");x.setDate(x.getDate()+n);return ymd(x)}
R["/week"]=()=>{
 const wk=WP.week||wkStart(today());
 let plan=DB.WeekPlans.find(p=>p.week==wk);if(!plan)plan={id:"w"+wk,week:wk,items:[]};
 const sess=DB.TrainingSessions;
 const mins=sid=>{const x=sess.find(s=>s.id==sid);return x?(+x.total||0):0};
 const total=plan.items.reduce((a,i)=>a+mins(i.sid),0);
 const dayHtml=Array.from({length:7},(_,d)=>{
 const date=addDays(wk,d),its=plan.items.map((i,ix)=>({i,ix})).filter(o=>o.i.day==d);
 const dm=its.reduce((a,o)=>a+mins(o.i.sid),0);
 return `<div class="pcard"><b>${DAR[d]} · ${dmy(date)}</b>${its.length?`<small> · ${dm} دقيقة</small>`:""}
 ${its.map(o=>{const x=sess.find(s=>s.id==o.i.sid);return `<div class="wkrow"><a href="#/session-view/${o.i.sid}">${esc(x?(x.goal||"حصة"):"حصة محذوفة")}${x?" · "+x.total+" د":""}</a><button class="x" data-del="${o.ix}">حذف</button></div>`}).join("")}
 ${sess.length?`<select data-add="${d}" aria-label="أضف حصة إلى ${DAR[d]}"><option value="">أضف حصة...</option>${sess.map(x=>`<option value="${x.id}">${esc((x.goal||"حصة")+" · "+x.total+" د · "+x.date)}</option>`).join("")}</select>`:""}
 </div>`}).join("");
 draw("خطة الأسبوع",`<label>بداية الأسبوع (الاثنين)<input id="wk" type="date" value="${wk}"></label>
 <div class="note ${total?"":"warn"}">مجموع الأسبوع: <b>${total}</b> دقيقة · ${arCount(plan.items.length,"حصة","حصتان","حصص","حصة","حصة")}. الخطة تخطيطية، وتوزيع الحصص على الأيام قرار المدرب.</div>
 ${sess.length?"":'<div class="note warn">لا حصص محفوظة بعد، لذلك لا يمكن إضافة حصص إلى الأيام. ابدأ من <a href="#/session">مصمم الحصة</a>: اختر قالباً، عدّل الأزمنة حتى يطابق مجموعها زمن الحصة، ثم احفظها لتصبح قابلة للإضافة هنا.</div>'}${dayHtml}<button class="btn" id="wpr">طباعة / PDF</button>`,"#/tools");
 $("#wk").onchange=e=>{WP.week=wkStart(e.target.value||today());R["/week"]()};
 view.querySelectorAll("select[data-add]").forEach(sel=>sel.onchange=e=>{
 if(!e.target.value)return;
 if(!DB.WeekPlans.find(p=>p.week==wk))DB.WeekPlans.push(plan);
 plan.items.push({day:+sel.dataset.add,sid:e.target.value});save();R["/week"]()});
 view.querySelectorAll("button[data-del]").forEach(b=>b.onclick=()=>{plan.items.splice(+b.dataset.del,1);save();R["/week"]()});
 $("#wpr").onclick=printPage;
};

// المساعد
const QS=["صمم برنامج سرعة للاعبي كرة القدم","كيف أطور التسارع؟","اشرح الفرق بين القوة والقدرة العضلية","كيف أختبر الرشاقة؟","ما الفرق بين التدريب المتقطع عالي الشدة (HIIT) وتدريب السرعة المتكرر (RST)؟","كيف أضع برنامج إعداد بدني لعمر 14 سنة؟","كيف أنظم القوة مع مباريات الأسبوع؟"];
const QMAP=[[/برنامج.*سرعة|speed program/i,"form:speed"],[/تسارع/,"sp2"],[/قوة.*قدرة|قدرة.*قوة/,"bm3"],[/رشاقة.*اخت|اخت.*رشاقة|اختبر/,"ag1|ttest"],[/hiit|rsa|انطلاقات/i,"en2"],[/14|عمر|ناشئ/,"form:general"],[/مباري|أسبوع/,"pr3"],[/تعاف|استشف|recovery/i,"a3"],[/هبوط|الهبوط|القفز|landing/i,"b5"],[/إحماء|احماء|warm.?up/i,"a4"]];
R["/assistant"]=()=>{draw("المساعد الذكي (قائم على قواعد)",`<div class="note warn">هذا مساعد يعمل بدون إنترنت أو API مدفوع، ويعتمد على دروس التطبيق ومراجعه وقواعد بسيطة. ليس نموذج ذكاء اصطناعي توليدياً، ولا يخترع نتائج. يفرّق بين الأدلة (مراجع الدرس) والاقتراحات العملية.</div><div class="chips">${QS.map((q,i)=>`<a data-q="${i}">${q}</a>`).join("")}</div><input id="ask" placeholder="اكتب سؤالك"><button class="btn" id="go">اسأل</button><div id="ans"></div>`,"#/tools");
 const answer=t=>{let hit=null;for(const [re,v] of QMAP)if(re.test(t)){hit=v;break}
 if(!hit){const STOP=new Set(["كيف","ماذا","لماذا","متى","أين","هل","ما","من","عن","في","على","إلى","مع","هذا","هذه","ذلك","التي","الذي","أفضل","أحسن","تحسين","أطور","بعد","قبل","عند","عندما","بين","طريقة","طرق","أريد","يكون","لدي","عندي","التدريب","تدريب","أقوي","تقوية","كرة","القدم","لاعب","لاعبي"]);const w=t.replace(/[؟?!.,،؛:"'()]/g," ").split(/\s+/).filter(x=>x.length>2&&!STOP.has(x));let best=null,bs=0;LS.forEach(l=>{const hd=(l.ar+" "+l.en).toLowerCase(),bd=l.p.join(" ").toLowerCase();let s=0;w.forEach(x=>{const q=x.toLowerCase();if(hd.includes(q))s+=3;else if(bd.includes(q))s+=1});if(s>bs){bs=s;best=l}});if(best)hit=best.id}
 if(!hit){$("#ans").innerHTML='<div class="note">لم أجد درساً مطابقاً. جرّب كلمات مثل: تسارع، قوة، رشاقة، تحمل، بليومتري. لا أخمّن إجابة بلا مصدر.</div>';return}
 if(hit.startsWith("form:")){const goal=hit=="form:speed"?"speed":"general";$("#ans").innerHTML=`<div class="pcard"><b>أحتاج بيانات قبل التصميم</b><form id="af"><label>العمر<input name="age" type="number" value="${/14/.test(t)?14:15}"></label><label>المستوى<select name="level"><option value="beg">مبتدئ</option><option value="mid">متوسط</option></select></label><label>أيام أسبوعياً<input name="days" type="number" value="3"></label><label>أدوات<select name="eq"><option value="none">بدون</option><option value="gym">متاحة</option></select></label><button class="btn">صمم</button></form><div id="ao"></div></div>`;
 $("#af").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.age=+d.age;d.days=+d.days;d.goal=goal;d.weeks=6;d.seed=1;const days=buildProgram(d);$("#ao").innerHTML=`<p><b>لماذا هذه التمارين؟</b> تغطي هدف "${GOALS[goal][0]}" مع إحماء وثبات ووقاية، وتستبعد التمارين غير المناسبة للعمر والمستوى. <b>اقتراح عملي</b> وليس حكماً علمياً.</p>`+progHtml({meta:d,days},false)};return}
 const ids=hit.split("|");const out=ids.map(i=>{const l=LSB[i];if(l)return `<div class="pcard"><b>${esc(l.ar)}</b><p>${esc(l.p[0])}</p><ul>${l.k.map(k=>`<li>${esc(k)}</li>`).join("")}</ul><p><b>الدليل (مراجع الدرس):</b></p>${refsHtml(l.r)}<a class="btn" href="#/lesson/${l.id}">افتح الدرس</a></div>`;const t=TESTS.find(x=>x.id==i);return t?`<div class="pcard"><b>${esc(t.n)}</b><p>${esc(t.steps)}</p><a class="btn" href="#/test/${t.id}">تفاصيل الاختبار</a></div>`:""}).join("");$("#ans").innerHTML=out};
 document.querySelectorAll(".chips a").forEach(a=>a.onclick=()=>{$("#ask").value=QS[+a.dataset.q];answer(QS[+a.dataset.q])});$("#go").onclick=()=>answer($("#ask").value)};

// فيديو ومراجع وإعدادات
R["/videos"]=()=>{const g={};VID.forEach(v=>(g[v[3]]=g[v[3]]||[]).push(v));draw("مكتبة الفيديوهات",`<div class="note warn">${esc(VIDNOTE)}</div>`+Object.keys(g).map(k=>`<h3>${k}</h3>`+g[k].map(v=>`<a class="row" href="https://www.youtube.com/watch?v=${v[0]}"><span dir="ltr" style="text-align:left">${esc(v[2])}<small>${esc(v[1])} · المستوى: ${v[4]}</small></span></a>`).join("")).join(""),"#/more")};
R["/refs"]=()=>draw("المراجع العلمية",`<div class="note">${REFS.length} مرجعاً. بيانات كل مرجع (المؤلفون، السنة، العنوان، المجلة، DOI) مأخوذة من سجل Crossref، ولا يُدرج التطبيق مصدراً لا يستطيع تحديد رابطه.</div>`+REFS.map(r=>{const a=(window.REFS_AR||{})[r.id];return `<div class="pcard"><a href="${esc(r.url)}"><b>${esc(a||r.title)}</b></a>${a?`<div class="srclab">المصدر الأصلي:<span dir="ltr">${esc(r.title)}</span></div>`:""}<p>${esc(r.authors)} · ${r.year} · <i>${esc(r.journal)}</i></p><small>DOI: <span class="doi" dir="ltr">${esc(r.doi)}</span> · ${esc(r.type)}</small><p><small>حدود النتائج: ${esc(r.limits)}</small></p></div>`}).join("")+`<h3>روابط رسمية</h3>`+EXTRA_LINKS.map(l=>`<a class="row" href="${l[1]}"><span>${esc(l[0])}</span></a>`).join(""),"#/more");
// ===== مراجعة سريعة: أسئلة عشوائية من كل الدروس =====
const QZ={items:[],i:0,score:0,done:false,answered:false,pick:null,track:"",miss:[]};
function qzShuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a}
function qzPool(track){
 const pool=[];
 LS.forEach(l=>{if(track&&l.t!==track)return;(l.q||[]).forEach(q=>pool.push({lid:l.id,lt:l.ar,q:q}))});
 return pool;
}
function qzStart(n){
 const pool=qzShuffle(qzPool(QZ.track));
 QZ.items=pool.slice(0,Math.min(n,pool.length));
 QZ.i=0;QZ.score=0;QZ.done=false;QZ.answered=false;QZ.pick=null;QZ.miss=[];
 R["/quiz"]();
}
function qzMissedLessons(){
 const c={};
 (DB.QuizAttempts||[]).forEach(a=>(a.miss||[]).forEach(id=>{c[id]=(c[id]||0)+1}));
 return Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,5).map(id=>({id:id,n:c[id],l:LSB[id]}));
}
R["/quiz"]=()=>{
 const total=QZ.items.length;
 const hist=(DB.QuizAttempts||[]).slice(-8).reverse();
 const histTbl=hist.length?'<h3>محاولاتك السابقة</h3><table class="tb"><tr><th>التاريخ</th><th>النتيجة</th><th>النسبة</th></tr>'+hist.map(h=>'<tr><td>'+esc(h.date)+'</td><td>'+h.score+'/'+h.total+'</td><td>'+Math.round(h.score/h.total*100)+'%</td></tr>').join('')+'</table>':'';
 if(!total){
 const keys=[""].concat(Object.keys(TRACKS).filter(k=>LS.some(l=>l.t===k)));
 let body='<div class="note">مراجعة سريعة: أسئلة عشوائية من دروس التطبيق ('+LS.length+' درساً). النتيجة تُحفظ على هذا الجهاز فقط، والدرس المرتبط يظهر بعد كل إجابة.</div>';
 body+='<h3>اختر المجال</h3><div class="chips">'+keys.map(k=>{const n=qzPool(k).length;const lb=k?(TRACKS[k]?TRACKS[k][0]:k):"كل الدروس";return '<a data-t="'+k+'" class="'+(QZ.track===k?"on":"")+'">'+esc(lb)+' <small>('+n+')</small></a>'}).join('')+'</div>';
 body+='<div class="grid"><a class="card" id="q10" href="#/quiz"><div class="ic">10</div><div><b>مراجعة قصيرة</b><small>10 أسئلة</small></div></a>'+
 '<a class="card" id="q20" href="#/quiz"><div class="ic">20</div><div><b>مراجعة أطول</b><small>20 سؤالاً</small></div></a></div>';
 const miss=qzMissedLessons();
 if(miss.length) body+='<h3>دروس أخطأت فيها</h3>'+miss.map(m=>'<a class="row" href="#/lesson/'+m.id+'"><span>'+esc(m.l?m.l.ar:m.id)+'<small>أخطأت فيها '+m.n+' مرة</small></span></a>').join('');
 body+=histTbl;
 draw("مراجعة سريعة",body,"#/tools");
 document.querySelectorAll(".chips a[data-t]").forEach(a=>{a.onclick=ev=>{ev.preventDefault();QZ.track=a.dataset.t;R["/quiz"]()}});
 $("#q10").onclick=ev=>{ev.preventDefault();qzStart(10)};
 $("#q20").onclick=ev=>{ev.preventDefault();qzStart(20)};
 return;
 }
 if(QZ.done){
 const pct=Math.round(QZ.score/total*100);
 const msg=pct>=80?"ممتاز. جرّب مراجعة أطول أو مجالاً آخر.":(pct>=50?"جيد. راجع الدروس التي أخطأت فيها ثم أعد المحاولة.":"الأفضل مراجعة الدروس الأساسية أولاً ثم إعادة المحاولة.");
 let body='<div class="pcard"><b>النتيجة: '+QZ.score+' من '+total+' ('+pct+'%)</b><p>'+msg+'</p></div>';
 if(QZ.miss.length){
 const byT={};QZ.miss.forEach(id=>{const l=LSB[id];const k=l?l.t:"—";byT[k]=(byT[k]||0)+1});
 body+='<h3>أخطاؤك حسب المجال</h3><table class="tb"><tr><th>المجال</th><th>عدد الأخطاء</th></tr>'+Object.keys(byT).sort((a,b)=>byT[b]-byT[a]).map(k=>'<tr><td>'+esc(TRACKS[k]?TRACKS[k][0]:k)+'</td><td>'+byT[k]+'</td></tr>').join('')+'</table>';
 body+='<h3>راجع هذه الدروس</h3>'+[...new Set(QZ.miss)].map(id=>'<a class="row" href="#/lesson/'+id+'"><span>'+esc(LSB[id]?LSB[id].ar:id)+'</span></a>').join('');
 }
 body+='<a class="btn" id="again" href="#/quiz">محاولة جديدة</a><a class="btn" href="#/academy">الأكاديمية</a>'+histTbl;
 draw("نتيجة المراجعة",body,"#/tools");
 $("#again").onclick=ev=>{ev.preventDefault();QZ.items=[];QZ.done=false;R["/quiz"]()};
 return;
 }
 const it=QZ.items[QZ.i], q=it.q, les=LSB[it.lid];
 let body='<div class="note">سؤال '+(QZ.i+1)+' من '+total+' · النتيجة حتى الآن '+QZ.score+(QZ.track?' · '+esc(TRACKS[QZ.track]?TRACKS[QZ.track][0]:QZ.track):"")+'</div><div class="pcard"><b>'+esc(q[0])+'</b></div><div class="chips">';
 body+=q[1].map((o,k)=>'<a data-k="'+k+'" class="'+(QZ.answered?(k===q[2]?"ok":(k===QZ.pick?"bad":"")):"")+'">'+esc(o)+'</a>').join('');
 body+='</div>';
 if(QZ.answered){
 body+='<div class="note '+(QZ.pick===q[2]?"":"warn")+'">'+(QZ.pick===q[2]?"إجابة صحيحة.":"الإجابة الصحيحة: "+esc(q[1][q[2]]))+'</div>';
 body+='<div class="note">الدرس: <a href="#/lesson/'+it.lid+'">'+esc(les?les.ar:it.lt)+'</a></div>';
 body+='<a class="btn" id="next" href="#/quiz">'+(QZ.i+1<total?"التالي":"عرض النتيجة")+'</a>';
 }
 draw("مراجعة سريعة",body,"#/tools");
 document.querySelectorAll(".chips a[data-k]").forEach(a=>{
 if(!QZ.answered) a.onclick=()=>{QZ.pick=+a.dataset.k;QZ.answered=true;if(QZ.pick===q[2])QZ.score++;else QZ.miss.push(it.lid);R["/quiz"]()};
 });
 if($("#next")) $("#next").onclick=ev=>{
 ev.preventDefault();
 if(QZ.i+1<total){QZ.i++;QZ.answered=false;QZ.pick=null;R["/quiz"]()}
 else{QZ.done=true;DB.QuizAttempts.push({id:uid("qz"),date:today(),score:QZ.score,total:QZ.items.length,miss:QZ.miss.slice()});save();R["/quiz"]()}
 };
};

R["/tools"]=()=>draw("الأدوات والمختبرات",`<div class="grid">${card("#/players","اللاعبون","ملفات بدنية",'user')}${card("#/attendance","حضور الحصص","تسجيل ومتابعة",'check')}${card("#/tests","الاختبارات","",'clock')}${card("#/loads","الأحمال","",'bars')}${card("#/readiness","لوحة الجاهزية","نوم وتعب واستشفاء",' ')}${card("#/squad","مقارنة الفريق","اختبار واحد لكل اللاعبين",'⇄')}${card("#/program","مصمم البرامج","",' ')}${card("#/session","مصمم الحصص","",'⏲')}${card("#/week","خطة الأسبوع","",'bars')}${card("#/quiz","مراجعة سريعة","أسئلة عشوائية من كل الدروس",'check')}${card("#/assistant","المساعد","",' ')}${card("#/biomotor","القدرات","",'bolt')}${card("#/football","كرة القدم","",'ball')}${card("#/youth","الناشئون","",'user')}${card("#/lab/SP","السرعة","",'arrow')}${card("#/lab/PL","البليومتري","",'arrowUp')}${card("#/lab/AG","الرشاقة","",'zigzag')}${card("#/lab/EN","التحمل","",'infinity')}${card("#/lab/ST","القوة","",'barbell')}${card("#/lab/PR","التخطيط","",'bars')}${card("#/lab/IN","الوقاية","",' ')}${card("#/lab/NU","التغذية","",'◉')}</div>`);
R["/more"]=()=>draw("المزيد",card("#/search","البحث الشامل","دروس وتمارين واختبارات ومراجع في مكان واحد","search")+card("#/videos","مكتبة الفيديو",VID.length+" فيديو موثقاً",'play')+card("#/refs","المراجع العلمية",REFS.length+" مرجعاً",'book')+card("#/about",APP_INTRO.reopen,"فكرة التطبيق وما يفعله",'info')+card("#/settings","الإعدادات والخصوصية","",'gear'));
R["/settings"]=()=>{draw("الإعدادات والخصوصية",`<div class="note warn">كل البيانات محفوظة على هذا الجهاز فقط (التخزين المحلي) وتعمل دون اتصال. لا يوجد خادم أو حسابات متعددة، لذلك الصلاحيات هنا محدودة بقفل شخصي ووضع خصوصية.</div><label class="sw"><input type="checkbox" id="pv" ${DB.Settings.privacy?"checked":""}> وضع الخصوصية (إخفاء أسماء اللاعبين واختصارها)</label><h3>قفل التطبيق (رمز PIN)</h3><input id="pin" type="password" aria-label="رمز PIN جديد" placeholder="رمز جديد (4 أرقام أو أكثر)"><button class="btn" id="spin">${DB.Settings.pin?"تغيير الرمز":"تفعيل القفل"}</button>${DB.Settings.pin?'<button class="btn" id="rpin">إلغاء القفل</button>':""}<div class="note">القفل بسيط لمنع الاطلاع العابر، وليس تشفيراً قوياً للبيانات.</div><h3>البيانات</h3><button class="btn" id="exp">نسخ البيانات كنص (JSON)</button><textarea id="jx" style="display:none" readonly></textarea><h3>استعادة نسخة</h3><textarea id="imp" aria-label="نص النسخة الاحتياطية" placeholder="الصق هنا نص النسخة الاحتياطية (JSON)"></textarea><button class="btn" id="restore">استعادة من نسخة</button><div class="note">الاستعادة تستبدل كل البيانات الحالية على هذا الجهاز. تحقق من النسخة قبل المتابعة.</div><button class="btn danger" id="wipe">حذف كل بيانات التطبيق</button>`,"#/more");
 $("#pv").onchange=e=>{DB.Settings.privacy=e.target.checked;save()};$("#spin").onclick=()=>{const v=$("#pin").value;if(v.length<4)return toast("4 أرقام على الأقل");DB.Settings.pin=hash(v);save();toast("تم تفعيل القفل");R["/settings"]()};if($("#rpin"))$("#rpin").onclick=()=>{DB.Settings.pin=null;save();R["/settings"]()};
 $("#exp").onclick=()=>{const t=$("#jx");t.style.display="block";t.value=JSON.stringify(DB);t.select();try{document.execCommand("copy");toast("تم النسخ")}catch(e){}};$("#restore").onclick=()=>{const raw=($("#imp").value||"").trim();if(!raw)return toast("الصق نص النسخة أولاً");let o;try{o=JSON.parse(raw)}catch(e){return toast("النص ليس JSON صالحاً")};if(!o||typeof o!=="object"||Array.isArray(o))return toast("الملف لا يحتوي كائناً صالحاً");const known=["Athletes","PhysicalPrograms","TestResults","TrainingLoads","TrainingSessions","PerformanceProfiles","ProgressRecords","Exercises","Users","Teams","WeekPlans","Attendance"];if(!known.some(k=>Array.isArray(o[k]))||typeof o.Settings!=="object")return toast("هذه ليست نسخة من بيانات التطبيق");if(!confirm("استبدال كل البيانات الحالية بهذه النسخة؟"))return;DB=o;save();toast("تمت الاستعادة");setTimeout(()=>location.reload(),600)};$("#wipe").onclick=()=>{if(confirm("حذف كل البيانات نهائياً؟")){localStorage.removeItem("scpro_db");location.reload()}}};
R["/status"]=()=>draw("حالة التطبيق",`<div class="pcard"><b>مكتمل ومُختبر منطقياً</b><ul><li>لوحة القيادة ببيانات المستخدم فقط</li><li>${LS.length} درساً في 4 مستويات و10 مختبرات مع أسئلة ومراجع</li><li>${EX.length} تمريناً بكل الحقول المطلوبة وإضافة تمرين مخصص</li><li>الاختبارات (${TESTS.length}) مع تسجيل وحساب ورسوم مقارنة</li><li>تسجيل الأحمال وحساب الحمل والرتابة والجهد</li><li>مصمم برامج (تعديل، حفظ، نسخ، مقارنة، بديل، طباعة/PDF)</li><li>مصمم حصص بمطابقة الأزمنة وقوالب جاهزة</li><li>خطة أسبوعية تجمع الحصص المحفوظة على أيام الأسبوع مع الطباعة</li><li>ملفات اللاعبين ورسوم التطور مع ترتيب اللاعب داخل الفريق</li><li>مقارنة الفريق في اختبار واحد (متوسط وانحراف وترتيب)</li><li>لوحة الجاهزية: متوسطات النوم والتعب والاستشفاء من الأحمال المسجلة</li><li>تقرير لاعب قابل للطباعة/PDF يجمع آخر النتائج والأحمال وملاحظات المدرب</li><li>مراجعة سريعة: أسئلة عشوائية من كل الدروس مع نتيجة محفوظة على الجهاز</li><li>مساعد قائم على قواعد</li><li>بحث شامل في الدروس والتمارين والاختبارات والمراجع والصفحات (يتجاهل التشكيل ويوحّد الهمزة)</li></ul></div><div class="pcard"><b>ناقص أو محدود</b><ul><li>الرسوم توضيحية أصلية لنمط الحركة متاحة لكل تمرين (ليست تصويراً دقيقاً للأداء)، والفيديو الموثق لبعض التمارين فقط</li><li>الفيديوهات تفتح في يوتيوب خارج التطبيق</li><li>لا خادم ولا حسابات وصلاحيات متعددة الأدوار</li><li>لا معايير عمرية للاختبارات (عمداً)</li><li>لا معايير مرجعية (نورمز) للاختبارات: التفسير بمقارنة اللاعب بنفسه عبر الزمن. المراجع موجودة لكل اختبار لكن نوع الدليل وحدوده صياغتنا</li><li>المحتوى العلمي كُتب بصياغتنا ويحتاج مراجعة متخصص</li><li>لم يُجرَّب على هاتف حقيقي بعد</li></ul></div>`,"#/more");




// حضور الحصص
const ATT_LBL={present:"حاضر",late:"متأخر",absent:"غائب"};
function attSummary(aid,days){
 const since=new Date();since.setDate(since.getDate()-(days||28));const lim=ymd(since);
 const rs=DB.Attendance.filter(r=>r.athlete==aid&&r.date>=lim);
 if(!rs.length)return null;
 const ok=rs.filter(r=>r.st!="absent").length;
 return {n:rs.length,ok,pc:Math.round(ok/rs.length*100)};
}
R["/attendance"]=()=>{
 const d=AT.date||today();
 const recs=DB.Attendance.filter(r=>r.date==d);
 const body=DB.Athletes.length?`<form id="f">${DB.Athletes.map(a=>{const cur=(recs.find(r=>r.athlete==a.id)||{}).st||"present";return `<label>${esc(pname(a))}<select name="a_${a.id}" aria-label="حضور ${esc(pname(a))}">${Object.keys(ATT_LBL).map(k=>`<option value="${k}" ${cur==k?"selected":""}>${ATT_LBL[k]}</option>`).join("")}</select></label>`}).join("")}<button class="btn">حفظ الحضور</button></form>`:'<div class="note">أضف لاعبين أولاً من صفحة اللاعبين.</div>';
 const sum=DB.Athletes.map(a=>{const st=attSummary(a.id,28);return st?`<tr><td>${esc(pname(a))}</td><td>${st.n}</td><td>${st.ok}</td><td>${st.pc}%</td></tr>`:""}).join("");
 draw("حضور الحصص",`<div class="note">الحضور يُسجل على هذا الجهاز فقط، ويُحسب كنسبة آخر 28 يوماً. الحضور المنتظم شرط لأي خطة تدريب، لكنه ليس مؤشراً على الأداء.</div><label>التاريخ<input type="date" id="ad" value="${d}"></label>${body}<h3>آخر 28 يوماً</h3>${sum?`<table class="tb"><tr><th>اللاعب</th><th>حصص مسجلة</th><th>حضور</th><th>النسبة</th></tr>${sum}</table>`:'<div class="note">لا حضور مسجل بعد.</div>'}`,"#/tools");
 $("#ad").onchange=e=>{AT.date=e.target.value||null;R["/attendance"]()};
 if($("#f"))$("#f").onsubmit=ev=>{ev.preventDefault();const fd=new FormData(ev.target);let n=0;
 DB.Attendance=DB.Attendance.filter(r=>r.date!=d);
 DB.Athletes.forEach(a=>{const v=fd.get("a_"+a.id);if(!v)return;DB.Attendance.push({id:uid("at"),athlete:a.id,date:d,st:v});n++});
 save();toast("تم حفظ حضور "+n+" لاعبين");R["/attendance"]()};
};

// تقرير اللاعب القابل للطباعة
R["/report"]=id=>{const a=DB.Athletes.find(x=>x.id==id);if(!a)return R["/players"]();
 const res=DB.TestResults.filter(r=>r.athlete==id);const byT={};res.forEach(r=>(byT[r.test]=byT[r.test]||[]).push(r));
 const rows=Object.keys(byT).map(tid=>{const t=TESTS.find(x=>x.id==tid);const rs=byT[tid].slice().sort((x,y)=>x.date.localeCompare(y.date));const f=rs[0],l=rs[rs.length-1];let ch="قياس واحد";if(rs.length>1){const pc=(l.value-f.value)/f.value*100;const better=t&&t.dir=="low"?pc<0:pc>0;ch=Math.abs(pc)<0.5?"بدون تغير":(better?"تحسن":"تراجع")+" "+"<span class=\"num\">"+Math.abs(pc).toFixed(1)+"%</span>"}return `<tr><td>${esc(t?t.n:tid)}</td><td>${l.value} ${t?esc(t.u):""}</td><td>${l.date}</td><td>${ch}</td><td><span dir="ltr">${rankPos(tid,l.value,t?t.dir:"high")}</span></td></tr>`}).join("");
 const LD=DB.TrainingLoads.filter(x=>x.athlete==id);const ws={};LD.forEach(x=>{const k=weekKey(x.date);(ws[k]=ws[k]||[]).push(x)});
 const weeks=Object.keys(ws).sort().slice(-4).map(k=>Object.assign({w:k},calcWeek(ws[k]),{m:ws[k].filter(l=>l.k=="m").reduce((x,y)=>x+(y.rpe||0)*(y.min||0),0)}));
 const ex=DB.PerformanceProfiles.find(p=>p.athlete==id)||{};
 draw("تقرير اللاعب",`<div class="pcard"><b>${esc(pname(a))}</b><p>${a.age||"?"} سنة${a.pos?" · "+esc(a.pos):""}${a.h?" · "+a.h+" سم":""}${a.w?" · "+a.w+" كجم":""}</p><p><small>تاريخ التقرير: ${today()}</small></p></div>
 ${(()=>{const RD=DB.TrainingLoads.filter(x=>x.athlete==id&&(x.sleep!=null||x.fat!=null||x.rec!=null)&&x.date>=ymd(new Date(Date.now()-13*864e5)));if(!RD.length)return "";const av=k=>{const v=RD.filter(x=>x[k]!=null).map(x=>x[k]);return v.length?(v.reduce((s,x)=>s+x,0)/v.length).toFixed(1):"—"};return `<h3>الجاهزية (آخر 14 يوماً)</h3><p>متوسط النوم <span dir="ltr">${av("sleep")}</span> ساعة · التعب <span dir="ltr">${av("fat")}</span> من 5 · الاستشفاء <span dir="ltr">${av("rec")}</span> من 5 · عدد القياسات <span dir="ltr">${RD.length}</span></p><div class="note">متوسطات مسجلة مع الأحمال، للاتجاه فقط ولا تُقرأ كدرجة جاهزية.</div>`})()}<h3>نتائج الاختبارات</h3>${rows?`<table class="tb"><tr><th>الاختبار</th><th>آخر نتيجة</th><th>التاريخ</th><th>التغير</th><th>الترتيب في الفريق</th></tr>${rows}</table>`:'<div class="note">لا اختبارات مسجلة.</div>'}
 <h3>الأحمال (آخر 4 أسابيع)</h3>${weeks.length?`<table class="tb"><tr><th>الأسبوع</th><th>الحمل AU</th><th>منها مباريات</th><th>الرتابة</th><th>الجهد</th></tr>${weeks.map(w=>`<tr><td>${w.w}</td><td>${w.load}</td><td>${w.m}</td><td>${w.mono}</td><td>${w.strain}</td></tr>`).join("")}</table>`:'<div class="note">لا أحمال مسجلة لهذا اللاعب.</div>'}
 <h3>الحضور (آخر 28 يوماً)</h3>${attSummary(id,28)?`<div class="note">${attSummary(id,28).pc}% حضور من ${attSummary(id,28).n} حصة مسجلة.</div>`:'<div class="note">لا حضور مسجل.</div>'}
 <h3>ملاحظات المدرب</h3><div class="pcard"><p><b>نقاط القوة:</b> ${esc(ex.s||"—")}</p><p><b>نقاط التحسين:</b> ${esc(ex.i||"—")}</p><p><b>الأهداف:</b> ${esc(ex.g||"—")}</p></div>
 <div class="note">هذا التقرير يقارن اللاعب بنفسه عبر الزمن فقط. لا معايير عمرية ولا تصنيفات جاهزة، ولا تنبؤ بالإصابة، والأرقام تُقرأ مع سياق التدريب والنوم.</div>
 <button class="btn" id="rptp">طباعة / PDF</button>`,"#/player/"+id);
 $("#rptp").onclick=printPage;
};

// ===== البحث الشامل =====
const NORM=s=>(s==null?"":String(s)).toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\w\u0600-\u06FF ]+/g," ").replace(/\s+/g," ").trim();
const PAGES=[["#/academy","الأكاديمية","الدروس والمستويات"],["#/exercises","مكتبة التمارين","بحث وتصفية التمارين"],["#/videos","مكتبة الفيديو","فيديوهات موثقة"],["#/tests","مركز الاختبارات البدنية","الاختبارات وطريقة تنفيذها"],["#/loads","الأحمال التدريبية","الحمل والرتابة والجهد"],["#/week","الخطة الأسبوعية","توزيع الحصص على الأيام"],["#/session","مصمم حصة الإعداد البدني","بناء حصة بمطابقة الأزمنة"],["#/program","مصمم البرامج","بناء برنامج تدريبي"],["#/players","اللاعبون","ملفات اللاعبين وتطورهم"],["#/report","تقرير اللاعب","تقرير قابل للطباعة"],["#/attendance","حضور الحصص","تسجيل حضور اللاعبين ونسبتهم"],["#/compare","مقارنة البرامج",""],["#/assistant","المساعد","قواعد بسيطة دون إنترنت"],["#/football","الأداء البدني في كرة القدم",""],["#/youth","إعداد البراعم والناشئين",""],["#/biomotor","المختبرات الحيوية",""],["#/refs","المراجع العلمية",""],["#/settings","الإعدادات والخصوصية",""],["#/status","حالة التطبيق",""]];
function searchAll(q){
 const n=NORM(q);if(n.length<2)return null;
 const m=s=>NORM(s).includes(n);
 const L=LS.filter(l=>m(l.ar)||m(l.en)||(l.p||[]).some(m)).map(l=>({h:"#/lesson/"+l.id,t:l.ar,s:(l.en||"")+" · "+((TRACKS[l.t]||[l.t])[0])}));
 const X=EX.filter(e=>m(e.ar)||m(e.en)||m(e.mu)||m(e.goal)||m(e.ab)).map(e=>({h:"#/ex/"+e.id,t:e.ar,s:(e.en||"")+" · "+(e.ab||"")}));
 const T=TESTS.filter(t=>m(t.n)||m(t.en)||m(t.aim)||m(t.g)).map(t=>({h:"#/test/"+t.id,t:t.n,s:(t.en||"")+" · "+(t.g||"")}));
 const F=REFS.filter(r=>m(r.title)||m(r.authors)||m(r.journal)||m(r.id)).map(r=>({h:"#/refs",t:r.title,s:(r.authors||"")+" · "+(r.year||"")+" · "+(r.journal||"")}));
 const P=PAGES.filter(p=>m(p[1])||m(p[2])).map(p=>({h:p[0],t:p[1],s:p[2]}));
 return {L,X,T,F,P};
}
const resRow=r=>`<a class="row" href="${r.h}"><span>${esc(r.t)}<small>${esc(r.s||"")}</small></span></a>`;
R["/search"]=()=>{
 draw("البحث الشامل",`<input id="gq" autofocus aria-label="بحث شامل في التطبيق" placeholder="ابحث في الدروس والتمارين والاختبارات والمراجع والصفحات..."><div id="gres"></div>`);
 const empty='<div class="note">اكتب حرفين على الأقل. البحث يتجاهل التشكيل ويوحّد الألف والهمزة والتاء المربوطة والياء.</div>';
 const render=q=>{const o=$("#gres");const r=searchAll(q);if(!r){o.innerHTML=empty;return}
 const tot=r.L.length+r.X.length+r.T.length+r.F.length+r.P.length;
 if(!tot){o.innerHTML='<div class="note">لا نتائج مطابقة. جرّب كلمة أقصر أو مرادفاً عربياً أو إنجليزياً.</div>';return}
 const grp=(t,a,max)=>a.length?`<h3>${t} <small>${a.length}</small></h3>`+a.slice(0,max).map(resRow).join("")+(a.length>max?`<div class="note">تُعرض أول <span class="cnt">${max}</span> نتيجة من <span class="cnt">${a.length}</span>.</div>`:""):"";
 o.innerHTML=`<div class="note">${tot} نتيجة</div>`+grp("الدروس",r.L,15)+grp("التمارين",r.X,15)+grp("الاختبارات",r.T,10)+grp("المراجع",r.F,10)+grp("الصفحات",r.P,20)};
 $("#gres").innerHTML=empty;
 $("#gq").oninput=ev=>render(ev.target.value);
};

// ===== التوجيه والقفل =====
function route(){const h=(location.hash||"#/").slice(1);const p=h.split("/").filter(Boolean);const base="/"+(p[0]||"");const fn=R[base]||R["/"];try{fn(...p.slice(1))}catch(e){view.innerHTML='<main><div class="note warn">خطأ: '+esc(e.message)+'</div><a class="btn" href="#/">الرئيسية</a></main>'}}
function lock(){if(!DB.Settings.pin){route();return}view.innerHTML='<main class="lock"><h2>القوة والإعداد البدني</h2><p style="margin:0 0 14px">للمحترفين: برنامج إعداد بدني كامل</p><input id="lp" type="password" placeholder="رمز الدخول"><button class="btn" id="lg">دخول</button></main>';nav.innerHTML="";$("#lg").onclick=()=>{if(hash($("#lp").value)==DB.Settings.pin)route();else toast("رمز خاطئ")}}
window.addEventListener("hashchange",()=>{if(!DB.Settings.pin||nav.innerHTML)route()});
function introBody(){const p=APP_INTRO;return `<div class="intro"><h2 class="it">${esc(p.title)}</h2><p class="il">${esc(p.lead)}</p><ul class="ip">${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`}
R["/about"]=()=>{draw(APP_INTRO.reopen,introBody()+`<h3>حدود التطبيق</h3><ul class="steps"><li>المحتوى تعليمي للمدرب، وليس تشخيصاً ولا علاجاً ولا بديلاً عن طبيب أو أخصائي تغذية أو فسيولوجي.</li><li>في الطوارئ الطبية اتصل بالإسعاف ولا تنتظر التطبيق.</li><li>لا يعرض التطبيق معايير عمرية جاهزة للاختبارات لأنها غير موثقة، ويقارن اللاعب بنفسه عبر الزمن.</li><li>لا يتنبأ بالإصابات، ولا يعرض مؤشرات إنذار مثل نسبة الحمل الحاد إلى المزمن.</li><li>لا يوصف مكمل ولا جرعة، ولا يبيع شيئاً.</li><li>بيانات المراجع مأخوذة من Crossref، ووصف نوع الدليل وحدوده صياغتنا.</li></ul><a class="btn" href="#/">${esc(APP_INTRO.start)}</a>`,"#/more")};
function firstRun(){view.innerHTML=`<main>${introBody()}<button class="btn" id="istart">${esc(APP_INTRO.start)}</button></main>`;nav.innerHTML="";arDigits(view);fixNums(view);$("#istart").onclick=()=>{DB.Settings[APP_INTRO.seenKey]=true;save();lock()}}
if(DB.Settings[APP_INTRO.seenKey])lock();else firstRun();
})();
