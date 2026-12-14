/* واجهة زجاجية: شاشة اختيار الدور (أول فتحة) + كروت إحصائيات حقيقية في الرئيسية. */
(function(){
const AR2=n=>String(n).replace(/[0-9]/g,d=>'0123456789'[d]);
const ROLES=[['coach','<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z"/><path d="M12 3v5M15.5 10.5l5-1.5M14.2 14.5l3 4M9.8 14.5l-3 4M8.5 10.5L3.5 9"/></svg>','مدرب ميداني','عايز أحضّر حصة وأتعلم وأدرّب','#/'],['mgr','<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.5"/><path d="M3 9.5h3v5H3M21 9.5h-3v5h3"/></svg>','مدير أكاديمية','إدارة الأكاديمية وتخطيط الموسم','#/acad/s14'],['learn','<svg viewBox="0 0 24 24"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><path d="M9 8h6"/></svg>','بتعلّم التدريب','ابدأ من دروس الأكاديمية بالترتيب','#/acad']];
function role(){try{return LS.get('role','')}catch(e){return ''}}
function showRole(force){
  if(document.getElementById('rolescr'))return;
  const d=document.createElement('div');d.id='rolescr';
  d.innerHTML='<h1>أهلاً بيك في مرجع المدرب</h1><p>اختار إنت مين، وهنفتحلك على الصفحة المناسبة. تقدر تغيّره بعدين من حسابي.</p>'+ROLES.map(r=>`<button class="rl" data-r="${r[0]}"><span class="ic">${r[1]}</span><span><b>${r[2]}</b><small>${r[3]}</small></span></button>`).join('')+'<div class="nt">كل الدروس مفتوحة من الأول في كل الأحوال.</div>';
  document.body.appendChild(d);
  d.onclick=e=>{const b=e.target.closest('.rl');if(!b)return;const r=ROLES.find(x=>x[0]===b.dataset.r);try{LS.set('role',r[0])}catch(_){}d.remove();location.hash=r[4];if(r[4]==='#/')setTimeout(inject,100)}
}
function stats(){const st=AS.get();const done=Object.keys(st.done||{}).filter(k=>st.done[k]).length,save=Object.keys(st.save||{}).filter(k=>st.save[k]).length,qz=Object.keys(st.quiz||{}).length;const TOT=239;return [['دروس مُنجزة',done,TOT],['محفوظة',save,0],['اختبارات مُنجزة',qz,0]]}
function inject(){
  const a=document.getElementById('app');if(!a)return;
  const h=(location.hash||'#/').replace(/^#\/?/,'');
  if(h!==''&&h!=='home')return;
  if(a.querySelector('.qsg')){return}
  const hb=a.querySelector('.hb');if(!hb)return;
  const S=stats();const g=document.createElement('div');g.className='qsg';
  g.innerHTML=S.map(s=>`<div class="qs"><b>${s[1]===0?'صفر':AR2(s[1])}</b><small>${s[0]}${s[2]?' من '+AR2(s[2]):''}</small>${s[2]?`<i><u style="width:${Math.min(100,Math.round(s[1]*100/s[2]))}%"></u></i>`:''}</div>`).join('');
  hb.insertAdjacentElement('afterend',g);
}
function meBtn(){
  const h=(location.hash||'').replace(/^#\/?/,'');if(h!=='me')return;const a=document.getElementById('app');if(!a||a.querySelector('#rolebtn'))return;
  const c=a.querySelector('.card');if(!c)return;const b=document.createElement('button');b.id='rolebtn';b.className='btn alt';b.style.marginTop='10px';b.textContent='غيّر الدور';b.onclick=()=>{showRole(true)};c.appendChild(b)}
function tick(){if(!role()&&!document.getElementById('gate')&&!document.querySelector('.pin')&&document.getElementById('app')&&document.getElementById('app').children.length)showRole();inject();meBtn()}
try{new MutationObserver(tick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
window.addEventListener('hashchange',()=>setTimeout(tick,50));
window.addEventListener('load',()=>setTimeout(tick,300));
})();

/* ===== تنقية الشكل: بلا إيموجي، والأسهم والعلامات أيقونات SVG مرسومة ===== */
(function(){
const EMO=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F1E6}-\u{1F1FF}\u{2022}]/u;
const MAP={
 '\u2190':['M15 5l-7 7 7 7'], '\u2192':['M9 5l7 7-7 7'], '\u21BB':['M4 12a8 8 0 1 1 3 6.2','M4 5v5h5'],
 '\u25B6':['M8 5l11 7-11 7z'], '\u2713':['M4 12l5 5L20 6'], '\u2715':['M6 6l12 12','M18 6L6 18'],
 '\u270E':['M4 20l1-4L16 5l3 3L8 19z'], '\u25B2':['M12 5l7 12H5z'], '\u2699':['M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6','M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'],
 '\u{1F512}':['M7 11V8a5 5 0 0 1 10 0v3','M5 11h14v9H5z']
};
function svg(paths){return '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true">'+paths.map(d=>'<path d="'+d+'"/>').join('')+'</svg>'}
function fix(n){
  const t=n.nodeValue; if(!t||!t.trim())return false;
  if(!EMO.test(t)&&!/[\u2190\u2192\u21BB\u25B6\u2713\u2715\u270E\u25B2\u2699]/.test(t))return false;
  const frag=document.createDocumentFragment(); let buf='';
  for(const ch of t){
    if(MAP[ch]){ if(buf){frag.appendChild(document.createTextNode(buf));buf='';} const s=document.createElement('span');s.innerHTML=svg(MAP[ch]);frag.appendChild(s.firstChild);continue }
    if(EMO.test(ch))continue;
    buf+=ch;
  }
  if(buf)frag.appendChild(document.createTextNode(buf));
  n.parentNode.replaceChild(frag,n); return true;
}
let busy=false;
function run(){ if(busy)return; busy=true;
  try{
    const roots=[document.getElementById('app'),document.getElementById('tb'),document.getElementById('tabs')].filter(Boolean);
    for(const r of roots){const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null);const L=[];while(w.nextNode())L.push(w.currentNode);for(const n of L)fix(n)}
  }catch(e){} busy=false;
}
setTimeout(run,400);
try{new MutationObserver(()=>{if(!busy)setTimeout(run,60)}).observe(document.body,{childList:true,subtree:true})}catch(e){}
addEventListener('hashchange',()=>setTimeout(run,120));
})();
