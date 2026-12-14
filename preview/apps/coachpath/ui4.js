/* ui4: Body-OS look: top bar, home grid */
(function(){
const A=document.getElementById('app');
function bar(){if(document.getElementById('tb'))return;const d=document.createElement('div');d.id='tb';
 d.innerHTML='<button class="tbb" id="tbback" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button><div class="tbt" id="tbt">مرجع المدرب</div><button class="tbb" id="tbhome" aria-label="الرئيسية"><svg viewBox="0 0 24 24"><path d="M4 11.5l8-6.5 8 6.5"/><path d="M6.5 10.5V19h11v-8.5"/></svg></button>';
 document.body.insertBefore(d,A);
 d.querySelector('#tbback').onclick=()=>{try{if(history.length>1){history.back();return}}catch(e){}location.hash='#/'};
 d.querySelector('#tbhome').onclick=()=>{location.hash='#/'};
}
window.__setTitle=function(t){const e=document.getElementById('tbt');if(e&&t)e.textContent=t;window.__titleSet=true};
function titleFallback(){const h1=document.querySelector('#app h1');if(window.__titleSet||!h1)return;const t=h1.textContent.trim();if(t)window.__setTitle(t)}
addEventListener('hashchange',()=>{window.__titleSet=false;[400,900,1600].forEach(ms=>setTimeout(titleFallback,ms))});
bar();
const card=(k,t,s,h)=>`<button class="hc" onclick="location.hash='${h}'"><span class="e">${window.illo?illo(k):''}</span><span><b>${t}</b><small>${s}</small></span></button>`;
window.__homeBody=function(g,st,ll){
 const subs=A.querySelector('.cards2');const n=g.subs.length;
 const hero=`<div class="hb"><div class="nm"><b>${g.p?PC(g.p):'صفر٪'}</b><small>تقدّمك</small></div><div class="tx"><h1>مرجع المدرب</h1><p>أكاديمية تدريب كرة القدم: اتعلّم، درّب، قيّم.</p></div></div>`;
 const cont=ll?`<button class="hc wide" onclick="location.hash='#/acad/${ll[0].id}/l/${ll[1].id}'"><span class="e" style="color:#f07827">${ico('play',30)}</span><span><b>كمّل من حيث وقفت</b><small>${esc(ll[1].ar)}</small></span></button>`:'';
 const grid=`<div class="hg">${cont}`+card('grid','الأكاديمية',AR(n)+' مادة','#/spec')+card('video','الفيديوهات','شروحات الدروس','#/acad/vids')+card('tools','استوديو المدرب','أدوات الحصة','#/tools')+card('book','المكتبة','دوّر وصفّي الدروس','#/lib')+card('doc','المصطلحات','قاموس المدرب','#/acad/terms')+card('refs','المراجع','مصادر الدروس','#/acad/refs')+card('training','مسبح التمارين','تمارين جاهزة','#/drills')+card('load','متابعة الأحمال','حمل التدريب','#/load')+card('calendar','تصميم الوحدة','حضّر حصتك','#/plan')+card('players','تقييم اللاعبين','ورقة التقييم','#/sheet')+card('tactics','لوحة التشكيل','رتّب اللاعبين','#/board')+card('trophy','ملف المدرب','إنجازك','#/portfolio')+`</div>`;
 A.innerHTML=hero+`<div class="gl">الأقسام</div>`+grid+`<div class="gl">مواد الأكاديمية</div>`+(subs?subs.outerHTML:'');
};

/* one fixed bottom bar everywhere */
(function(){const TB=document.getElementById('tabs');if(!TB)return;
const TABS5=[['','home','الرئيسية'],['spec','grid','الأكاديمية'],['tools','tools2','الاستوديو'],['lib','lib','المكتبة'],['me','user','حسابي']];
const act=()=>{const k=(location.hash||'#/').replace(/^#\/?/,'').split('/')[0];if(k===''||k==='home')return '';if(k==='lib')return 'lib';if(k==='me')return 'me';if(k==='tools'||['plan','sheet','review','board','match','noeq','aid','water','study','field','train','drills','flash','load','portfolio','offline'].includes(k))return 'tools';return 'spec'};
let busy=false;const fix=()=>{if(busy||!TB.children.length)return;const a=act();if(TB.dataset.k===a&&TB.children.length===TABS5.length)return;busy=true;TB.dataset.k=a;TB.innerHTML=TABS5.map(n=>`<button class="${n[0]===a?'on':''}" onclick="location.hash='#/${n[0]}'" aria-label="${n[2]}">${ico(n[1],23)}<span>${n[2]}</span></button>`).join('');busy=false};
new MutationObserver(fix).observe(TB,{childList:true});addEventListener('hashchange',()=>setTimeout(fix,0));fix();})();
try{const T=LS.get('theme','light')==='dark'?'dark':'light';LS.set('theme',T);document.documentElement.setAttribute('data-theme',T);const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#F4F1EA'}catch(e){}
setTimeout(()=>{try{window.route()}catch(e){}},0);
})();

/* ===== شاشة تعريف أول مرة (APP_INTRO) ===== */
(function(){
 const css=document.createElement('style');
 css.textContent=`#intro{position:fixed;inset:0;z-index:99999;background:#F4F1EA;display:flex;align-items:center;justify-content:center;padding:20px;direction:rtl}
 #intro .ib{width:100%;max-width:420px;background:#F4F1EA;border:1px solid #30343A;border-radius:20px;padding:24px 20px;text-align:center;color:#1B1F24}
 #intro .il{display:block;font:700 14px Cairo;letter-spacing:1px;color:#3E3A34;margin-bottom:6px}
 #intro h1{font:800 25px/1.45 Cairo;margin:0 0 10px;color:#f87171}
 #intro p{font:600 18px/1.7 Cairo;color:#3E3A34;margin:0 0 18px}
 #intro ul{list-style:none;padding:0;margin:0 0 22px;text-align:right}
 #intro li{font:600 18px/1.7 Cairo;color:#1B1F24;background:#EDE7D8;border:1px solid #30343A;border-radius:14px;padding:12px 14px;margin-bottom:10px;display:flex;gap:10px}
 #intro li:before{content:'';flex:none;width:9px;height:9px;border-radius:50%;background:#f07827;margin-top:11px}
 #intro .ib button{width:100%;font:800 20px Cairo;padding:15px;border:0;border-radius:14px;background:#f07827;color:#1a1000}
 #intro .ib button:active{background:#f87171}`;
 document.head.appendChild(css);
 window.showIntro=function(){
  if(document.getElementById('intro'))return;
  const d=document.createElement('div');d.id='intro';
  const I=window.APP_INTRO||{brand:'مرجع المدرب',title:'',line:'',points:[]};
  d.innerHTML=`<div class="ib"><span class="il">${I.brand||'مرجع المدرب'}</span><h1>${I.title}</h1><p>${I.line}</p><ul>${(I.points||[]).map(p=>`<li><span>${p}</span></li>`).join('')}</ul><button id="istart">ابدأ</button></div>`;
  document.body.appendChild(d);
  d.querySelector('#istart').onclick=()=>{try{localStorage.setItem('intro1','1')}catch(e){}d.remove()};
 };
 try{if(!localStorage.getItem('intro1'))setTimeout(()=>window.showIntro(),700)}catch(e){}
})();
