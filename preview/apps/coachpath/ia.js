/* v65: بنية بسيطة — الرئيسية 7 أقسام كبيرة، شريط سفلي 4 تابات، رجوع واحد ثابت، بدون مسار ولا قائمة ممتلئة. */
window.IA=(function(){
const SEC7=[
 {k:'train',ic:'train',t:'التدريب',s:'12 فئة · 92 أسبوع',h:'#/train',g1:'#c8102e',g2:'#c8102e'},
 {k:'plan',ic:'star',t:'خطة النهارده',s:'6 شهور · يوم بيوم',h:'#/study',g1:'#1f2328',g2:'#1d4ed8'},
 {k:'acad',ic:'subj',t:'المواد',s:'3 مواد · 91 درس',h:'#/acad',g1:'#b45309',g2:'#c8102e'},
 {k:'tools',ic:'tools2',t:'أدوات الحصة',s:'حضور · تحضير · لوحة',h:'#/tools',g1:'#6d28d9',g2:'#9a3412'},
 {k:'en',ic:'terms',t:'الإنجليزي',s:'96 عبارة',h:'#/en',g1:'#b45309',g2:'#d97706'},
 {k:'terms',ic:'lib',t:'المصطلحات',s:'قاموس الكورة',h:'#/terms',g1:'#b45309',g2:'#0ea5e9'},
 {k:'me',ic:'user',t:'حسابي',s:'بياناتك · القفل · الصور',h:'#/me',g1:'#334155',g2:'#475569'}
];
function secCard(x){
 return `<button class="sectile" data-ia="1" style="--g1:${x.g1};--g2:${x.g2}" onclick="location.hash='${x.h}'"><span class="ti">${ico(x.ic,26)}</span><b>${x.t}</b><small>${x.s}</small></button>`;
}
function homeHtml(){
 const g=(typeof stats==='function')?stats():{done:0,tot:0,saved:0,p:0};
 const cur=(window.STUDY&&STUDY.current)?STUDY.current():null;
 const all=(window.STUDY&&STUDY.steps)?STUDY.steps().length:0;
 const dn=(window.STUDY&&STUDY.doneCount)?STUDY.doneCount():0;
 const cta=cur?`<button class="ctacard" data-ia="1" onclick="location.hash='#/study/${cur.n}'"><span class="pl">${ico('play',22)}</span><span><small>${dn?'كمّل من حيث وقفت':'ابدأ من هنا'} · يوم ${AR(cur.n)} من ${AR(all)}</small><b>${esc(cur.items[0].t)}</b></span><em>‹</em></button>`:'';
 const rows=HOME6.map(x=>`<button class="bigrow" data-ia="1" style="--g1:${x.g1};--g2:${x.g2}" onclick="location.hash='${x.h}'"><span class="bico">${ico(x.ic,24)}</span><span class="btx"><b>${x.t}</b><small>${x.s}</small></span><em>‹</em></button>`).join('');
 const chips=CHIPS.map(x=>`<button data-ia="1" onclick="location.hash='${x.h}'">${x.t}</button>`).join('');
 return `<div class="brandbar" data-ia="1"><img class="blogo" src="${logoImg()}" alt=""><b>مرجع المدرب</b><small>دفترك في الملعب</small></div>`+
 `<div class="hero h2c" data-ia="1"><img class="himg" src="${(window.GEN&&GEN.hero)||'img/hero.webp'}" alt=""><div class="hinfo"><div class="htx"><small>أهلاً بيك يا كابتن</small><h1>محمد علي حمزة</h1><div class="hs"><span>${NZ(g.done)} من ${AR(g.tot)} درس</span><span>${NZ(g.saved)} محفوظ</span></div></div>${ring(g.p,84)}</div></div>`+
 `<div class="hsearch" data-ia="1"><input id="hq" class="srch" type="search" placeholder="دوّر: تمرين، مصطلح، قسم…" autocomplete="off"><div id="hres"></div></div>`+
 cta+
 `<div class="gl" data-ia="1">اختار من هنا</div>`+rows+
 `<div class="gl" data-ia="1">كمان</div><div class="hchips" data-ia="1">${chips}</div>`;
}
function bindHome(){
 const i=document.getElementById('hq');if(!i)return;
 const box=document.getElementById('hres');
 const run=()=>{const v=i.value.trim();box.innerHTML=qResults(v,8);box.querySelectorAll('button').forEach(b=>b.setAttribute('data-ia','1'))};
 i.addEventListener('input',run);
 i.addEventListener('keydown',e=>{if(e.key==='Enter'){const v=i.value.trim();if(v.length>1)location.hash='#/q/'+encodeURIComponent(v)}});
}
const HOME6=[
 {ic:'train',t:'التدريب حسب سنة الميلاد',s:'12 فئة · حصة أسبوع بأسبوع',h:'#/train',g1:'#c8102e',g2:'#c8102e'},
 {ic:'ball',t:'التمارين',s:'كل التمارين مجمّعة · دوّر ودوس',h:'#/drills',g1:'#b45309',g2:'#0ea5e9'},
 {ic:'grow',t:'النمو الحركي',s:'الطفل بيكبر إزاي · تناسق وتوازن',h:'#/grow',g1:'#6d28d9',g2:'#9a3412'},
 {ic:'drop',t:'الفسيولوجيا والتعب',s:'الماية والحر · التعب والراحة',h:'#/tired',g1:'#b45309',g2:'#d97706'},
 {ic:'psy',t:'علم النفس',s:'الأطفال وأولياء الأمور',h:'#/psy',g1:'#be123c',g2:'#f43f5e'},
 {ic:'terms',t:'المصطلحات',s:'قاموس الكورة عربي وإنجليزي',h:'#/terms',g1:'#b45309',g2:'#d97706'}
];
const CHIPS=[{t:'المواد',h:'#/acad'},{t:'خطة النهارده',h:'#/study'},{t:'أدوات الحصة',h:'#/tools'},{t:'الإنجليزي',h:'#/en'},{t:'مكتبتي',h:'#/lib'},{t:'حسابي',h:'#/me'},{t:'عن التطبيق',h:'#/acad/about'}];
function searchIndex(){
 const out=[];
 try{(TABS||[]).forEach(t=>out.push({k:'قسم',t:t[2],s:t[3]||'',h:'#/'+t[0],en:''}))}catch(e){}
 try{Object.keys(DATA||{}).forEach(y=>{(DATA[y].weeks||[]).forEach(w=>{const d=w.drill||{};out.push({k:'تمرين',t:d.theme_ar||'',s:'مواليد '+AR(y)+' · أسبوع '+AR(w.n),h:'#/train/'+y+'/'+w.n,en:(d.title_ar||'')+' '+(d.theme_en||'')})})})}catch(e){}
 try{(window.TERMS||[]).forEach(gr=>(gr.t||[]).forEach(it=>out.push({k:'مصطلح',t:it[0],s:(it[1]||'')+' · '+String(it[2]||'').slice(0,70),h:'#/terms',en:it[1]||''})))}catch(e){}
 return out;
}
function qResults(q,cap){
 const s=String(q||'').trim().toLowerCase();
 if(s.length<2)return '';
 const hits=searchIndex().filter(x=>((x.t||'')+' '+(x.en||'')+' '+(x.s||'')).toLowerCase().indexOf(s)>=0).slice(0,cap||8);
 if(!hits.length)return `<div class="hres" data-ia="1"><div class="card" style="margin:0">لا توجد نتيجة لـ«${esc(q)}». جرّب كلمة أخرى مثل «تمرير» أو «حارس» أو «حر».</div></div>`;
 return `<div class="hres" data-ia="1">`+hits.map(x=>`<button data-ia="1" onclick="location.hash='${x.h}'"><span class="kt">${x.k}</span><b>${esc(x.t)}</b><em>‹</em></button>`).join('')+`</div>`;
}
function drillsPage(){
 const rows=[];
 try{Object.keys(DATA||{}).forEach(y=>{(DATA[y].weeks||[]).forEach(w=>{const d=w.drill||{};rows.push({y:y,n:w.n,t:d.theme_ar||'',ti:cleanT(d.title_ar||''),en:(d.theme_en||'')+' '+(d.title_ar||''),mins:d.duration_minutes||''})})})}catch(e){}
 rows.sort((a,b)=>String(a.t).localeCompare(String(b.t),'ar')||String(a.y).localeCompare(String(b.y)));
 A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('التمارين',AR(rows.length)+' تمرين في التطبيق · دوس على التمرين تروح لحصته')+
 `<input id="dq" class="srch" type="search" placeholder="دوّر على تمرين… مثال: تمرير، حارس، ضغط" autocomplete="off"><div class="gl" id="dcount"></div><div id="dl"></div>`;
 const draw=q=>{
 const s=String(q||'').trim().toLowerCase();
 const f=s?rows.filter(r=>((r.t+' '+r.ti+' '+r.en+' '+AR(r.y)+' '+r.y).toLowerCase().indexOf(s)>=0)):rows;
 document.getElementById('dcount').textContent=AR(f.length)+' تمرين';
 document.getElementById('dl').innerHTML=f.length?f.map(r=>`<button class="drow" onclick="location.hash='#/train/${r.y}/${r.n}'"><img src="${drImg(r.t,r.y+'-'+r.n)}" alt="" loading="lazy"><span class="dtx"><b>${esc(r.t)}</b><small>${esc(r.ti)}</small><em>مواليد ${AR(r.y)} · أسبوع ${AR(r.n)}${r.mins?' · '+esc(r.mins)+' دقيقة':''}</em></span><i>‹</i></button>`).join(''):`<div class="card">لا يوجد تمرين بهذه الكلمة. جرّب كلمة أخرى.</div>`;
 };
 draw('');
 const i=document.getElementById('dq');i.addEventListener('input',()=>draw(i.value));
 scrollTo(0,0);
}
function qPage(term){
 A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('نتيجة البحث','«'+esc(term)+'»')+`<div id="qall"></div>`;
 document.getElementById('qall').innerHTML=qResults(term,40);
 scrollTo(0,0);
}
const _dash=window.dash;
window.dash=async function(){
 A.innerHTML='<div class="card" data-ia="1">بيحمّل...</div>';
 try{await loadSubj()}catch(e){}
 A.innerHTML=homeHtml();
 try{bindHome()}catch(e){}
 const tc=document.getElementById('todaycard');if(tc)tc.setAttribute('data-ia','1');
 scrollTo(0,0);
 clean();
};
function clean(){
 if(location.hash.replace(/^#\/?/,'')!=='')return;
 const app=document.getElementById('app');if(!app)return;
 if(!app.querySelector('.secs'))return;
 [...app.children].forEach(el=>{if(!el.hasAttribute('data-ia')&&el.id!=='crumb')el.remove()});
}
function navMap(k){
 if(k==='train')return 'train';
 if(['acad','terms','lib','en','grow','psy','tired'].indexOf(k)>=0)return 'acad';
 if(k==='me')return 'me';
 if(['tools','sheet','plan','review','board','field','match','aid','water','noeq'].indexOf(k)>=0)return 'tools';
 return '';
}
function patchNav(){
 let N;try{N=NAV}catch(e){return}
 if(!Array.isArray(N))return;
 const want=[['','home','الرئيسية'],['train','train','التدريب'],['acad','subj','المواد'],['tools','tools2','الأدوات'],['me','user','حسابي']];
 if(N.length===want.length&&N[1]&&N[1][2]==='التدريب')return;
 N.length=0;want.forEach(x=>N.push(x));
}
function patchNavRender(){
 if(typeof window.navRender!=='function'||window.__IANR)return;
 window.__IANR=1;
 const _nr=window.navRender;
 window.navRender=function(k){patchNav();return _nr(navMap(k||''))};
}
/* رجوع واحد ثابت: أول زر رجوع في الصفحة يتوحّد شكله وكلامه، وإن لم يوجد يُضاف واحد */
function backPass(){
 const h=location.hash.replace(/^#\/?/,'');
 const app=document.getElementById('app');if(!app)return;
 if(app.querySelector('.pin'))return;
 const b=app.querySelector('.back');
 const k=h.split('/')[0];
 if(['','spec','lib','tools','me','drills','flash','load','portfolio','offline'].includes(k)){return}
 if(b){if(b.textContent.trim()!=='← رجوع')b.textContent='← رجوع';return}
 const top=document.createElement('button');
 top.className='back';top.textContent='← رجوع';
 top.onclick=()=>{location.hash='#/'};
 app.insertBefore(top,app.firstChild);
}
/* زر كبير «كمّل الدرس» فوق قايمة الأبواب في صفحة المادة (زي المرجع) */
function subjectCover(){
 const m=location.hash.match(/^#\/acad\/(s[123])$/);if(!m)return;
 const svg=document.querySelector('#app svg.cov');if(!svg||svg.getAttribute('data-ph')==='1')return;
 const img=document.createElement('img');
 img.className='covimg';img.alt='';img.src=(window.GEN&&GEN.cov&&GEN.cov[m[1]])||('img/cov-'+m[1]+'.webp');img.setAttribute('data-ph','1');
 svg.replaceWith(img);
}
function subjectCta(){
 const m=location.hash.match(/^#\/acad\/(s[123])$/);if(!m)return;
 const app=document.getElementById('app');if(!app||document.getElementById('gocta'))return;
 const S=(window.ACAD||{})[m[1]];if(!S||typeof allLessons!=='function')return;
 const st=(window.AS&&AS.get)?AS.get():{done:{}};
 const ls=allLessons(S);if(!ls.length)return;
 const nxt=ls.find(l=>!st.done[l.id])||ls[0];
 const dn=ls.filter(l=>st.done[l.id]).length;
 const html=`<button class="ctacard" id="gocta" style="margin:0 0 14px" onclick="location.hash='#/acad/${S.id}/l/${nxt.id}'"><span class="pl">${ico('play',22)}</span><span><small>${dn?'كمّل':'ابدأ'} · خلصت ${AR(dn)} من ${AR(ls.length)} درس</small><b>${esc(nxt.ar)}</b></span></button>`;
 const cards=app.querySelectorAll('.card');
 if(cards.length)cards[0].insertAdjacentHTML('afterend',html);else app.insertAdjacentHTML('afterbegin',html);
}
function patchMenu(){
 if(window.__IAMENU)return;
 window.__IAMENU=1;
 const fix=()=>{
 const s=document.getElementById('side');
 if(!s||!s.innerHTML.trim())return;
 if(s.getAttribute('data-ia')==='1'&&s.innerHTML.indexOf('الأقسام')>0)return;
 s.setAttribute('data-ia','1');
 s.innerHTML=`<div class="sh"><b>الأقسام</b><button id="mx" aria-label="إغلاق"><span data-mdm-ic="x"></span></button></div>`+
 SEC7.map(x=>`<a href="${x.h}" class="mt"><i>${ico(x.ic,20)}</i>${x.t}</a>`).join('');
 const mx=s.querySelector('#mx');if(mx)mx.onclick=()=>document.body.classList.remove('mopen');
 };
 try{new MutationObserver(fix).observe(document.body,{childList:true,subtree:true})}catch(e){}
 fix();
}
function boot(){
 const css=document.createElement('style');
 css.textContent=`
 .secgrid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:6px 0 18px}
 .sectile{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-height:122px;padding:15px 14px;border:0;border-radius:22px;background:linear-gradient(150deg,var(--g1),var(--g2));color:#fff;font-family:Cairo;text-align:right;box-shadow:0 12px 26px -16px #1f232877;cursor:pointer}
 .sectile:active{transform:scale(.985)}
 .sectile .ti{width:46px;height:46px;border-radius:15px;background:#ffffff2e;display:grid;place-items:center;color:#fff}
 .sectile b{font:800 19px Cairo;line-height:1.25;margin-top:auto}
 .sectile small{font:600 12.5px Tajawal;opacity:.92;line-height:1.4}
 .sectile:nth-child(7){grid-column:span 2;min-height:96px;flex-direction:row;align-items:center;gap:12px}
 .sectile:nth-child(7) b{margin:0}
 .sectile:nth-child(7) small{display:none}
 #crumb{display:none!important}
 #app>.hero{margin-top:44px}
 .hero.h2c{display:block;padding:0;margin:0 0 14px;overflow:hidden;border-radius:26px;background:#1f2328;color:#fff}
 .hero.h2c .himg{display:block;width:100%;height:196px;object-fit:cover;object-position:center 42%}
 .hero.h2c .hinfo{position:relative;margin-top:-52px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:26px 16px 16px;background:linear-gradient(180deg,#1f232800 0%,#1f2328e0 38%,#1f2328 100%)}
 .hero.h2c .htx{min-width:0}
 .hero.h2c small{display:block;font:600 13px Tajawal;color:#ffffffb8}
 .hero.h2c h1{font:800 26px Cairo;color:#fff;margin:2px 0 6px}
 .hero.h2c .hs{display:flex;gap:8px;flex-wrap:wrap}
 .hero.h2c .hs span{background:#ffffff1f;border-radius:99px;padding:3px 10px;font:600 12.5px Tajawal;color:#ffffffdd}
 .covimg{display:block;width:100%;height:158px;object-fit:cover;border-radius:18px;margin:0 0 12px}
 .ctacard{display:flex;align-items:center;gap:12px;width:100%;margin:0;padding:13px 14px;border:0;border-radius:18px;background:linear-gradient(135deg,#c8102e,#b45309);color:#fff;font-family:Cairo;text-align:right;box-shadow:0 10px 24px -14px #c8102e99;cursor:pointer}
 .ctacard .pl{flex:none;width:46px;height:46px;border-radius:14px;background:#ffffff2e;display:grid;place-items:center;color:#fff}
 .ctacard>span{flex:1;min-width:0}
 .ctacard small{display:block;font:600 12.5px Tajawal;opacity:.94}
 .ctacard b{display:block;font:800 17px Cairo;line-height:1.35;margin-top:2px}
 .ctacard em{font-style:normal;color:#ffffffcc;font-size:22px}
 #app .tiles .tile{min-height:104px;padding:16px 14px}
 #app .tiles .tile .ic{width:52px;height:52px;border-radius:16px}
 #app .tiles .tile .tx b{font:800 17px Cairo}
 #app .tiles .tile .tx small{font:600 12.5px Tajawal;line-height:1.4}
 .drhero{display:block;width:calc(100% + 36px);height:186px;object-fit:cover;margin:0 -18px 14px;border-radius:0}
 .cap{font:600 11.5px Tajawal;color:var(--mute);margin:0 0 12px}
 .topv{display:block;width:100%;border-radius:16px;margin:6px 0;background:#1f2328}
 .step.s-main{padding-top:0;overflow:hidden}
 #app .wk{padding:9px 11px;gap:10px}
 .wkt{width:48px;height:48px;border-radius:14px;object-fit:cover;flex:none;border:1px solid #00000014}
 #app .wk i{min-width:34px;height:34px;font-size:15px;border-radius:11px}
 .secgrid .sectile:first-child{background-image:linear-gradient(160deg,#c8102eb8,#c8102e5c),url(img/dr-cone.webp);background-size:cover;background-position:center 45%}
 html[data-theme=light] .bigsec .em{background:#f7eee2}
 `;
 document.head.appendChild(css);
 patchNav();patchNavRender();patchMenu();
 try{new MutationObserver(()=>{backPass();clean();subjectCover();subjectCta()}).observe(document.getElementById('app'),{childList:true})}catch(e){}
 addEventListener('hashchange',()=>setTimeout(()=>{backPass();clean();subjectCover();subjectCta()},60));
 setTimeout(()=>{backPass();clean();subjectCover();subjectCta()},400);
 const _r0=window.route0;
 window.route0=function(){
 const k=location.hash.replace(/^#\/?/,'').split('/');
 if(k[0]==='drills'){drillsPage();try{navRender('train')}catch(e){}return}
 if(k[0]==='q'){qPage(decodeURIComponent(k.slice(1).join('/')||''));return}
 return _r0.apply(this,arguments);
 };
 setTimeout(()=>{const k0=location.hash.replace(/^#\/?/,'').split('/')[0];if(k0==='drills'||k0==='q')try{window.route0()}catch(e){}},600);
}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot);else boot();
addEventListener('load',boot);
window.IA={home:homeHtml,secs:()=>SEC7,clean,backPass,drills:drillsPage,q:qPage};
return window.IA;
})();
