/* v18: رسوم متحركة للتمارين (SVG + JS أوفلاين، حركة سلسة بين الأوضاع) */
const AN_DEF={tl:26,ll:24,sl:24,al:17,hl:6.5};
const AN_KEYS=['hx','hy','t','a1','a2','a3','a4','fa','fl','tl','ll','sl','al','hl'];
function anNorm(p,k){if(p[k]!==undefined&&p[k]!==null)return +p[k];
 if(k==='a4')return p.a3!==undefined?+p.a3:10;
 if(k==='hx')return 42;if(k==='hy')return 58;if(k==='t')return 0;
 if(k==='a1'||k==='a2')return 0;if(k==='a3')return 10;if(k==='fa')return 0;if(k==='fl')return 9;
 return AN_DEF[k];}
function anLerp(a,b,u){const o={};for(const k of AN_KEYS){const av=anNorm(a,k),bv=anNorm(b,k);o[k]=av+(bv-av)*u}return o}
function anNormAll(p){const o={};for(const k of AN_KEYS)o[k]=anNorm(p,k);return o}
function anPose(p0){const p=anNormAll(p0);const d=x=>x*Math.PI/180,hip=[p.hx,p.hy];
 const tl=p.tl,ll=p.ll,sl=p.sl,al=p.al,hl=p.hl,T=d(p.t);
 const sh=[hip[0]+Math.sin(T)*tl,hip[1]-Math.cos(T)*tl];
 const hd=[sh[0]+Math.sin(T)*(hl+2),sh[1]-Math.cos(T)*(hl+2)];
 const kn=[hip[0]+Math.sin(d(p.a1))*ll,hip[1]+Math.cos(d(p.a1))*ll];
 const an=[kn[0]+Math.sin(d(p.a2))*sl,kn[1]+Math.cos(d(p.a2))*sl];
 const fa=d(p.fa),fl=p.fl;
 const toe=[an[0]+Math.cos(fa)*fl,an[1]+Math.sin(fa)*fl];
 const a3=d(p.a3),a4=d(p.a4);
 const el=[sh[0]+Math.sin(a3)*al,sh[1]+Math.cos(a3)*al];
 const ha=[el[0]+Math.sin(a4)*al,el[1]+Math.cos(a4)*al];
 return {hip,sh,hd,kn,an,toe,el,ha,r:hl};}
const AN_AR=['0','1','2','3','4','5','6','7','8','9'];
const anNum=n=>String(n).split('').map(c=>AN_AR[+c]).join('');
const AN_HOLD=650,AN_TR=900;
const AN_RUN={};
function animStopAll(){Object.keys(AN_RUN).forEach(k=>{const r=AN_RUN[k];if(r&&r.raf)cancelAnimationFrame(r.raf);if(r&&r.io)r.io.disconnect();delete AN_RUN[k]})}
function animBox(eid){
 const cfg=(typeof EXFIG!=='undefined')?EXFIG[eid]:null;if(!cfg)return '';
 const it=cfg.it,gnd=cfg.gnd===undefined?96:cfg.gnd,n=it.length;
 const bb=(function(){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
  it.forEach(k=>{const j=anPose(k.p);[[j.hip],[j.sh],[j.hd],[j.kn],[j.an],[j.toe],[j.el],[j.ha]].forEach((q)=>{x1=Math.min(x1,q[0][0]);y1=Math.min(y1,q[0][1]);x2=Math.max(x2,q[0][0]);y2=Math.max(y2,q[0][1])})});
  y2=Math.max(y2,gnd+3);const pad=9;return {x1:x1-pad,y1:y1-pad,w:(x2-x1)+pad*2,h:(y2-y1)+pad*2}})();
 let svg=`<svg class="ansvg" viewBox="${bb.x1.toFixed(1)} ${bb.y1.toFixed(1)} ${bb.w.toFixed(1)} ${bb.h.toFixed(1)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسم متحرك لخطوات التمرين">
 <defs><filter id="anGlow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="0" stdDeviation="1.1" flood-color="#f5a524" flood-opacity="0.55"/></filter></defs>
 <line x1="8" y1="${gnd}" x2="92" y2="${gnd}" stroke="#8fb3bb" stroke-width="1.4" opacity="0.55" stroke-linecap="round"/>
 <ellipse class="anshadow" cx="42" cy="${gnd}" rx="14" ry="2.6" fill="#e5484d" opacity="0.18"/>
 <g class="far" fill="none" stroke="#c98a2a" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.42">
  <line class="f1"/><line class="f2"/><line class="f3"/><line class="f4"/></g>
 <g fill="none" stroke="#f5a524" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#anGlow)">
  <line class="l1"/><line class="l2"/><line class="l3"/><line class="l4"/><line class="l5"/><line class="l6"/>
  <circle class="hd" fill="none"/></g>
 <circle class="j1" r="2.5" fill="#e5484d"/><circle class="j2" r="2.5" fill="#e5484d"/>
 </svg>`;
 return `<div class="dia animbox" data-ex="${eid}"><div class="diat">رسم متحرك داخل التطبيق · ${anNum(n)} أوضاع متتابعة</div>
 <div class="anwrap">${svg}<div class="anbadge" data-n="1">${anNum(1)}</div></div>
 <div class="anbar"><span class="ancap">—</span><button class="anbtn" data-act="toggle" aria-label="تشغيل أو إيقاف">إيقاف مؤقت</button><button class="anbtn" data-act="speed">سرعة ×1</button></div>
 <div class="antrack"><i></i></div>
 <p class="annote">الحركة تتبع نص الخطوات بالترتيب وتتكرر. الرسم توضيحي تعليمي وليس صورة فوتوغرافية.</p></div>`;}
function animInit(box){
 const eid=box.dataset.ex,cfg=EXFIG[eid],it=cfg.it,n=it.length;
 const q=s=>box.querySelector(s);
 const el={l1:q('.l1'),l2:q('.l2'),l3:q('.l3'),l4:q('.l4'),l5:q('.l5'),l6:q('.l6'),f1:q('.f1'),f2:q('.f2'),f3:q('.f3'),f4:q('.f4'),hd:q('.hd'),j1:q('.j1'),j2:q('.j2'),sh:q('.anshadow'),cap:q('.ancap'),badge:q('.anbadge'),track:q('.antrack i')};
 if(!el.l1)return;
 const set=(l,a,b)=>{l.setAttribute('x1',a[0].toFixed(2));l.setAttribute('y1',a[1].toFixed(2));l.setAttribute('x2',b[0].toFixed(2));l.setAttribute('y2',b[1].toFixed(2))};
 function draw(p){const j=anPose(p);
  set(el.l1,j.hip,j.sh);set(el.l2,j.hip,j.kn);set(el.l3,j.kn,j.an);set(el.l4,j.an,j.toe);set(el.l5,j.sh,j.el);set(el.l6,j.el,j.ha);
  el.hd.setAttribute('cx',j.hd[0].toFixed(2));el.hd.setAttribute('cy',j.hd[1].toFixed(2));el.hd.setAttribute('r',j.r.toFixed(2));
  el.j1.setAttribute('cx',j.hip[0].toFixed(2));el.j1.setAttribute('cy',j.hip[1].toFixed(2));
  el.j2.setAttribute('cx',j.kn[0].toFixed(2));el.j2.setAttribute('cy',j.kn[1].toFixed(2));
  const off=(a,d)=>[a[0]+d,a[1]];
  set(el.f1,j.hip,off(j.kn,-3.2));set(el.f2,off(j.kn,-3.2),off(j.an,-3.2));set(el.f3,j.sh,off(j.el,-2.2));set(el.f4,off(j.el,-2.2),off(j.ha,-2.2));
  const lo=Math.max(j.an[1],j.toe[1],j.kn[1]);el.sh.setAttribute('cx',((j.hip[0]+j.an[0])/2).toFixed(2));el.sh.setAttribute('cy',(Math.max(gnd(),lo+1)).toFixed(2));}
 const gnd=()=>cfg.gnd===undefined?96:cfg.gnd;
 const cycle=n*(AN_HOLD+AN_TR);
 const st=AN_RUN[eid]={t:0,speed:1,playing:true,raf:0,io:null,last:0};
 draw(it[0].p);el.cap.textContent=it[0].c||'';el.badge.textContent=anNum(1);
 const ease=u=>u<0.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
 function frame(ts){
  if(!st.playing)return;
  if(!st.last)st.last=ts;
  let dt=ts-st.last;st.last=ts;if(dt>120)dt=120;
  st.t=(st.t+dt*st.speed)%cycle;
  const seg=Math.floor(st.t/(AN_HOLD+AN_TR))%n,local=st.t%(AN_HOLD+AN_TR);
  const next=(seg+1)%n;let u=0,idx=seg;
  if(local>AN_HOLD){u=ease(Math.min(1,(local-AN_HOLD)/AN_TR));idx=next}
  draw(anLerp(it[seg].p,it[next].p,u));
  const capIdx=(local>AN_HOLD&&u>0.5)?next:seg;
  if(el.cap.dataset.i!=String(capIdx)){el.cap.dataset.i=capIdx;el.cap.textContent=it[capIdx].c||'';el.badge.textContent=anNum(capIdx+1)}
  el.track.style.width=(st.t/cycle*100).toFixed(1)+'%';
  st.raf=requestAnimationFrame(frame);
 }
 const play=()=>{if(st.playing)return;st.playing=true;st.last=0;st.raf=requestAnimationFrame(frame)};
 const pause=()=>{st.playing=false;if(st.raf)cancelAnimationFrame(st.raf);st.raf=0};
 const qt=(function(){try{return new URLSearchParams(location.search).get('t')}catch(e){return null}})();
 if(qt!==null){const T=+qt||0,seg=Math.floor(T/(AN_HOLD+AN_TR))%n,local=T%(AN_HOLD+AN_TR);
  let u=0;if(local>AN_HOLD)u=ease(Math.min(1,(local-AN_HOLD)/AN_TR));
  draw(anLerp(it[seg].p,it[(seg+1)%n].p,u));
  const ci=(local>AN_HOLD&&u>0.5)?(seg+1)%n:seg;el.cap.dataset.i=ci;el.cap.textContent=it[ci].c||'';el.badge.textContent=anNum(ci+1);
  el.track.style.width=(T/cycle*100).toFixed(1)+'%';st.playing=false;box.querySelector('[data-act=toggle]').textContent='تشغيل الحركة';return}
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){st.playing=false;box.querySelector('[data-act=toggle]').textContent='تشغيل الحركة'}
 else st.raf=requestAnimationFrame(frame);
 box.querySelector('[data-act=toggle]').onclick=e=>{const b=e.currentTarget;if(st.playing){pause();b.textContent='تشغيل الحركة'}else{play();b.textContent='إيقاف مؤقت'}};
 box.querySelector('[data-act=speed]').onclick=e=>{const b=e.currentTarget;st.speed=st.speed===1?0.5:(st.speed===0.5?1.5:1);b.textContent='سرعة ×'+(st.speed===0.5?'0٫5':st.speed===1.5?'1٫5':'1')};
 if('IntersectionObserver' in window){st.io=new IntersectionObserver(es=>{es.forEach(x=>{if(x.isIntersecting){if(!reduced&&!box.dataset.manualPause)play()}else pause()})},{threshold:0.15});st.io.observe(box)}
}
function animScan(){document.querySelectorAll('.animbox:not([data-anim])').forEach(b=>{b.dataset.anim='1';animInit(b)})}
