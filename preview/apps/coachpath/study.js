/* خطة المذاكرة: 26 أسبوع (6 شهور) بالترتيب — الأساسيات، ثم الميكانيكا، ثم التكتيك.
 كل بند في اليوم يفتح صفحة حقيقية داخل التطبيق (درس / إنجليزي / تمارين / وحدة تدريب).
 لا يوجد محتوى جديد هنا: الخطة تنظّم الموجود، وأي فراغ يُقال صريحًا. */
window.STUDY=(function(){
const KEY='study';
/* توزيع وحدات التدريب: أسبوع الخطة → فئة سنية وأسبوع داخل الفئة (الفئات الذي فيها 12 أسبوع) */
const TRAIN=[{from:1,to:8,y:'2017'},{from:9,to:16,y:'2015'},{from:17,to:26,y:'2013'}];
function trainFor(w){
 const t=TRAIN.find(x=>w>=x.from&&w<=x.to)||TRAIN[0];
 const data=(window.DATA||{})[t.y];
 const n=data&&data.weeks?data.weeks.length:0;
 const k=n?((w-t.from)%n)+1:1;
 return {y:t.y,k,n,hash:'#/train/'+t.y+'/'+k};
}
const WEEKS=[];
function build(){
 WEEKS.length=0;
 const order=[];
 ['s1','s2','s3'].forEach(sid=>{const S=window.ACAD&&window.ACAD[sid];if(!S)return;
 S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>order.push({sid,sar:S.ar,lv:lv.k,ch:c.h,lid:l.id,ar:l.ar,drill:!!l.drill}))))});
 const defs=[];
 for(let w=1;w<=6;w++)defs.push({w,sid:'s1',n:3});
 for(let w=7;w<=13;w++)defs.push({w,sid:'s2',n:3});
 defs.push({w:14,sid:'s2',n:4});
 for(let w=15;w<=26;w++)defs.push({w,sid:'s3',n:4});
 const EN=(window.EN&&window.EN.groups)||[];
 let i=0;
 defs.forEach(d=>{
 const ls=order.slice(i,i+d.n);i+=d.n;
 if(!ls.length)return;
 const tr=trainFor(d.w);
 const days=[];
 const les=l=>({kind:'lesson',sid:l.sid,lid:l.lid,t:l.ar,sub:l.sar+' · '+String(l.ch).replace(/^الباب [^:]*: /,''),hash:'#/acad/'+l.sid+'/l/'+l.lid});
 ls.forEach((l,ix)=>{
 const items=[les(l)];
 if(ix===0)items.push({kind:'train',t:'تحضير وحدة تدريب '+tr.y+' — الأسبوع '+AR(tr.k),sub:'افتح الوحدة واقرا التمرين والهدف قبل الحصة',hash:tr.hash});
 if(ix===2&&EN.length){const g=EN[(d.w-1)%EN.length];items.push({kind:'en',t:g.g,sub:'إنجليزي الملعب — كلمات الأسبوع',hash:'#/en'})}
 if(ix===ls.length-1){
 items.push({kind:'drill',t:'تمرين الملعب',sub:'نفّذ تمرين من تمارين '+l.sar,hash:'#/acad/'+l.sid+'/drills'});
 items.push({kind:'log',t:'سجّل الحضور وخطة الحصة',sub:'ورقة الحضور + خطة الحصة + مراجعة بعد الحصة',hash:'#/sheet'});
 }
 days.push({items});
 });
 WEEKS.push({w:d.w,sid:d.sid,days});
 });
}
let BUILT=0;
function ensure(){const n=window.ACAD?Object.keys(window.ACAD).length:0;if(n&&BUILT!==n+':'+(window.DATA?Object.keys(window.DATA).length:0)){BUILT=n+':'+(window.DATA?Object.keys(window.DATA).length:0);build()}}
function steps(){
 ensure();
 const out=[];
 WEEKS.forEach(wk=>wk.days.forEach(d=>out.push({w:wk.w,items:d.items})));
 out.forEach((s,i)=>s.n=i+1);
 return out;
}
const S=()=>steps();
function manual(){try{return LS.get(KEY,{})||{}}catch(e){return {}}}
function mark(n,on){const m=manual();if(on===false)delete m['d'+n];else m['d'+n]=1;LS.set(KEY,m)}
function isDone(s){
 const les=(s.items||[]).filter(i=>i.kind==='lesson');
 if(les.length){const dn=AS.get().done||{};return les.every(i=>!!dn[i.lid])}
 return !!manual()['d'+s.n];
}
function current(){return S().find(x=>!isDone(x))||null}
function idx(n){return S().find(x=>x.n===n)||null}
function doneCount(){return S().filter(isDone).length}
function title(s){const it=(s.items||[])[0];return it?it.t:'خطوة'}
function sub(s){const it=(s.items||[])[0];return it?(it.sub||''):''}
const KIND={lesson:'درس',en:'إنجليزي',drill:'تمرين',train:'تحضير',log:'متابعة'};
function itemRow(it,dayN){
 return `<button class="wk" onclick="location.hash='${it.hash}'"><i>${KIND[it.kind]==='درس'?'▶':(it.kind==='train'?'':it.kind==='en'?'Aa':it.kind==='drill'?' ':' ')}</i><div><b>${esc(it.t)}</b><br><small style="color:var(--mute)">${KIND[it.kind]}${it.sub?' · '+esc(it.sub):''}</small></div></button>`;
}
function dayCard(s,big){
 const dn=isDone(s);
 const tr=trainFor(s.w);
 return `<div class="card" id="todaycard"><h2 class="sec">${big?'خطوة النهارده':'اليوم '+AR(s.n)}</h2>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px"><span class="hchip">الأسبوع ${AR(s.w)}</span><span class="hchip">يوم ${AR(s.n)} من ${AR(S().length)}</span>${dn?'<span class="hchip">أُتمّ </span>':''}</div>
 <p style="margin:0 0 10px;color:var(--mute);font-size:15px">النهارده ${AR(s.items.length)} بنود. افتحهم واحد واحد بالترتيب.</p>
 ${s.items.map(it=>itemRow(it,s.n)).join('')}
 ${dn?'':`<button class="btn alt" style="width:100%;margin-top:8px" onclick="STUDY.toggle(${s.n});STUDY.render()">علّم أنك أتممت هذا اليوم </button>`}
 <div class="grid" style="margin-top:10px"><button class="back" onclick="location.hash='#/study/${Math.max(1,s.n-1)}'">← اليوم اللي فات</button><button class="back" onclick="location.hash='#/study/${Math.min(S().length,s.n+1)}'">اليوم اللي بعده →</button></div>
 <p style="margin:10px 0 0;color:var(--mute);font-size:13px">وحدة التدريب المقترحة للفئة ${tr.y} — لو فريقك فئة تانية افتح «المواد» وغيّرها، الأرقام مش إلزامية.</p>
 </div>`;
}
function weekBlock(wk,cur){
 const isCur=!!(cur&&cur.w===wk.w);
 const days=wk.days.map((d,i)=>{const s=S().find(x=>x.w===wk.w&&x.items===d.items);return {s,d}});
 return `<details class="mg" ${isCur?'open':''}><summary><i>${AR(wk.w)}</i>الأسبوع ${AR(wk.w)}<small>${AR(days.filter(x=>isDone(x.s)).length)}/${AR(days.length)} يوم</small></summary>
 ${days.map(({s,d})=>{const dn=isDone(s);return `<button class="wk" onclick="location.hash='#/study/${s.n}'" style="${isCur&&cur&&cur.n===s.n?'border-color:var(--em)':''}"><i>${dn?' ':AR(s.n)}</i><div><b>${esc(title(s))}</b><br><small style="color:var(--mute)">يوم ${AR(s.n)} · ${AR(d.items.length)} بنود${d.items[1]?' · '+esc(KIND[d.items[1].kind]):''}</small></div></button>`}).join('')}
 </details>`;
}
function page(sub){
 const all=S(),cur=current(),dn=doneCount();
 const one=sub?idx(+sub):null;
 const p=all.length?Math.round(dn*100/all.length):0;
 let h=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('خطة المذاكرة','26 أسبوع · 6 شهور · '+AR(all.length)+' يوم');
 h+=`<div class="card"><p style="margin:0 0 10px;color:var(--mute)">الخطة بالترتيب: النمو والتطور الحركي (شهر 1–2)، بعدها الميكانيكا والفحص (شهر 3–4)، بعدها التكتيك (شهر 5–6). كل يوم فيه بنود بتفتح على صفحتها جوه التطبيق: درس، إنجليزي، تمرين، وحدة تدريب، ورقة متابعة. ${AR(dn)} من ${AR(all.length)} يوم خلصت.</p><div class="pb"><i style="width:${p}%"></i></div></div>`;
 if(one)h+=dayCard(one,false);
 else if(cur)h+=dayCard(cur,true);
 else h+=`<div class="card"><h2 class="sec">أتممت الخطة كلها</h2><p style="margin:0;color:var(--mute)">${AR(all.length)} يوم. راجع الأخطاء وامتحانات المستويات، وابدأ تدريب فريق حقيقي.</p></div>`;
 const phases=[{from:1,to:6,ar:'الشهر 1–2 · النمو والتطور الحركي'},{from:7,to:14,ar:'الشهر 3–4 · الميكانيكا والفحص'},{from:15,to:26,ar:'الشهر 5–6 · التكتيك وخطط اللعب'}];
 h+=phases.map(ph=>{const ws=WEEKS.filter(w=>w.w>=ph.from&&w.w<=ph.to);if(!ws.length)return '';
 const days=ws.reduce((a,w)=>a+w.days.length,0),dd=ws.reduce((a,w)=>a+w.days.filter(d=>{const s=S().find(x=>x.items===d.items);return s&&isDone(s)}).length,0);
 return `<div class="card"><h2 class="sec">${esc(ph.ar)}</h2><small style="color:var(--mute)">${AR(dd)} من ${AR(days)} يوم · ${AR(ws.length)} أسبوع</small>${ws.map(w=>weekBlock(w,cur)).join('')}</div>`}).join('');
 h+=`<div class="card"><h2 class="sec">إزاي تستخدم الخطة</h2><p style="margin:0;color:var(--mute);font-size:15px">يوم واحد في اليوم كفاية: الدرس ١٥–20 دقيقة، والتمرين بتطبّقه في أول حصة. لو فاتك يوم، كمّل من اللي وقفت عنده — الخطة مش امتحان. علامة الدرس بتتحط لوحدها لما تخلّص اختباره، والباقي بتعلّمه بنفسك.</p></div>`;
 h+=`<div class="card"><h2 class="sec">الفراغات</h2><p style="margin:0;color:var(--mute);font-size:15px">الخطة دي بتمشي على تلات مواد بالترتيب: نمو وتطور حركي، ميكانيكا وفحص، تكتيك — لأن دي اللي بتتدرّس الأول. باقي الأربعتاشر مادة موجودة كاملة في «المواد» وبتتفتح منها على طول، وهتدخل الخطة بالترتيب بعد ما تخلص التلاتة.</p></div>`;
 A.innerHTML=h;scrollTo(0,0);
 navRender('lib');
}
function todayCard(){
 const cur=current();if(!cur)return '';
 const all=S(),dn=doneCount();
 return `<div class="card sh2" id="todaycard"><div class="gtag">خطة المذاكرة · 6 شهور</div><h2 class="sec">خطوة النهارده</h2><div class="stp"><div><i>${AR(cur.n)}</i><span><b>${esc(title(cur))}</b><br><small style="color:var(--mute)">يوم ${AR(cur.n)} من ${AR(all.length)} · الأسبوع ${AR(cur.w)} · ${AR(cur.items.length)} بنود</small></span></div></div><div class="pb" style="margin:10px 0"><i style="width:${all.length?Math.round(dn*100/all.length):0}%"></i></div><button class="btn" style="width:100%" onclick="location.hash='#/study/${cur.n}'">افتح يوم النهارده</button><button class="btn alt" style="width:100%;margin-top:8px" onclick="location.hash='#/study'">الخطة كاملة (${AR(dn)}/${AR(all.length)})</button></div>`;
}
function render(){
 if(location.hash.indexOf('#/study')===0){const p=location.hash.replace(/^#\/?/,'').split('/');page(p[1])}
}
let ORIG0=null;
function studyRoute(){
 if(window.SRV&&!SRV.ready()){T.innerHTML='';return SRV.enter()}
 if(!ok()){T.innerHTML='';return ORIG0()}
 const p=location.hash.replace(/^#\/?/,'').split('/');
 paint('lib');A.classList.remove('in');void A.offsetWidth;A.classList.add('in');
 return page(p[1]);
}
function install(){
 if(typeof window.route0==='function'&&!window.__STUDYRT){
 window.__STUDYRT=1;
 const _r0=window.route0;ORIG0=_r0;
 window.route0=function(){
 const p=location.hash.replace(/^#\/?/,'').split('/');
 if(p[0]==='study')return studyRoute();
 return _r0();
 };
 }
 if(typeof window.acadRoute==='function'&&!window.__STUDYAR){
 window.__STUDYAR=1;
 const _ar=window.acadRoute;
 window.acadRoute=async function(p){
 await _ar(p);
 if(p&&p.length)return;
 try{
 const app=document.getElementById('app');
 if(!app||document.getElementById('studyent'))return;
 const w=app.querySelector('.warn');
 const html=`<button class="wk" id="studyent" onclick="location.hash='#/study'" style="margin-top:8px"><i data-mdm-ic="pin"></i><div><b>خطة المذاكرة (6 شهور)</b><br><small style="color:var(--mute)">26 أسبوع · يوم بيوم · من الأساسيات للتكتيك</small></div></button>`;
 if(w)w.insertAdjacentHTML('afterend',html);else app.insertAdjacentHTML('afterbegin',html);
 }catch(e){}
 };
 }
 if(!window.__STUDYMO){
 window.__STUDYMO=1;
 const put=()=>{
 try{
 const h=location.hash.replace(/^#\/?/,'');
 if(h!==''||document.getElementById('todaycard'))return;
 const app=document.getElementById('app');if(!app||!window.ACAD||!Object.keys(window.ACAD).length)return;
 const bb=app.querySelector('.bigb');if(!bb)return;
 const html=todayCard();if(!html)return;
 const sc=app.querySelector('.sh2');
 if(sc)sc.insertAdjacentHTML('beforebegin',html);else bb.insertAdjacentHTML('afterend',html);
 }catch(e){}
 };
 try{new MutationObserver(put).observe(document.getElementById('app'),{childList:true})}catch(e){}
 addEventListener('hashchange',()=>setTimeout(put,50));
 setTimeout(put,300);
 }
}
window.STUDY={steps:S,current,idx,isDone,mark,toggle:(n)=>{const s=idx(n);if(s)mark(n,!isDone(s))},doneCount,page,render,todayCard,install,trainFor,weeks:()=>{ensure();return WEEKS}};
if(document.readyState!=='loading')install();else addEventListener('DOMContentLoaded',install);
addEventListener('load',install);
return window.STUDY;
})();
