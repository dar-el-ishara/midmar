/* شاشة مشاهدة التمرين: مقطع فيديو + طبقة رسم فوقه (مسارات ولاعب واحد) + بطاقة تعليمية.
   الطبقة بتتحرك بتعديل خصائص SVG بس (مش إعادة بناء) عشان مفيش إعادة رسم للصفحة كل إطار. */
window.WATCH=(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ARD=s=>String(s).replace(/\d/g,d=>'0123456789'[d]);
const D=()=>window.WATCHDATA||{};
const INK='#F4F1EA', PAPER='#14171B', RED='#F87171', BLUE='#7FA7F0';
let S=null;

function has(key){return !!D()[key]}
function drillOf(sid,lid){
  try{const b=window.__BUNDLE||{},sub=b.subjects&&b.subjects[sid];if(!sub)return null;
    for(const lv of sub.levels||[])for(const ch of lv.chapters||[])for(const l of ch.lessons||[])if(l.id===lid)return {l,sid};
  }catch(e){}
  return null;
}

const CSS=`
.wpage{padding-bottom:104px}
.wtop{background:#EDE7D8;color:#14171b;border-radius:18px;padding:14px 16px;margin:0 0 12px}
.wtop b{display:block;font-size:19px;color:#14171b}
.wtop small{color:#3E3A34;font-size:14px}
.wback{display:inline-block;background:#DED6C4;color:#14171b;border-radius:12px;padding:9px 13px;font:700 14px Cairo;margin-bottom:10px;cursor:pointer}
.wstage{position:relative;border-radius:16px;overflow:hidden;background:#141719;aspect-ratio:16/9;touch-action:none;border:1px solid #d9d0be}
.wzoom{position:absolute;inset:0;transform-origin:50% 50%;will-change:transform}
.wzoom video{width:100%;height:100%;display:block;object-fit:cover;background:#141719}
.wzoom svg{position:absolute;inset:0;width:100%;height:100%}
.wbadge{position:absolute;top:8px;left:8px;right:auto;background:#EDE7D8;color:#14171b;border-radius:10px;padding:6px 10px;font-size:13px}
.wse{width:100%;accent-color:#c8102e;margin-top:10px}
.wtime{font-size:12px;color:#3E3A34;display:flex;justify-content:space-between;margin-top:2px}
.wrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}
.wlab{font-size:13px;color:#3E3A34;font-weight:700;width:100%}
.wb{background:#EDE7D8;color:#14171b;border:0;border-radius:12px;padding:12px 14px;font-family:inherit;font-size:15px;font-weight:700;min-height:46px;cursor:pointer}
.wb.on{background:#c8102e;color:#14171b}
.wb.pri{background:#c8102e;flex:1;min-width:130px}
.wb.wide{flex:1}
.wph{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.wph button{background:#EDE7D8;color:#14171b;border:0;border-radius:12px;padding:12px 6px;font-family:inherit;font-weight:700;font-size:14px;cursor:pointer;white-space:nowrap}
.wph button.on{background:#c8102e}
.wone{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}
.wone button{background:#EDE7D8;color:#14171b;border:0;border-radius:20px;padding:10px 6px;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer}
.wone button.on{background:#c8102e}
.wcard2{background:#F4F1EA;border:1px solid #d9d0be;border-radius:16px;padding:12px;margin-top:12px}
.wfld{display:flex;gap:6px;flex-wrap:wrap;margin-top:2px}
.wfld span{background:#f2ece0;border-radius:9px;padding:6px 9px;font-size:14px;color:#1f2328}
.wcard2 h3{margin:14px 0 4px;font-size:16px;color:#1f2328}
.wcard2 ul{margin:4px 0;padding-inline-start:18px}
.wcard2 li{font-size:15px;line-height:1.7;margin-bottom:4px;color:#1f2328}
.wnote{color:#3E3A34;font-size:13px;margin-top:10px}
`;

function style(){if(document.getElementById('wcss'))return;const s=document.createElement('style');s.id='wcss';s.textContent=CSS;document.head.appendChild(s)}

function page(sid,lid){
  style();
  const key=sid+'/'+lid,d=D()[key],rec=drillOf(sid,lid);
  if(!d||!rec){location.hash='#/acad/'+sid+'/l/'+lid;return}
  const dr=rec.l.drill||{},ph=d.phases;
  const two=!!(d.clips&&d.clips.top&&d.clips.side),src=two?d.clips.top:(d.clips.main||d.clips.top||''),
   hasPh=!!(ph&&ph.length),hasOv=!!(d.kf&&d.kf.top&&d.players&&d.players.length);
  S={key,d,phase:0,rate:1,zoom:1,tx:0,ty:0,cam:'top',trail:true,sel:null,playing:false,raf:0,two,hasPh,hasOv};
  document.querySelector('#app').innerHTML=
  `<div class="wpage">
    <div class="wtop"><span class="wback" role="button" tabindex="0" onclick="location.hash='#/acad/${sid}/l/${lid}'">← رجوع للدرس</span>
      <b>مشاهدة التمرين</b><small>${esc(dr.title||rec.l.ar)}</small></div>
    <div class="wstage" id="wst"><div class="wzoom" id="wzw">
      <video id="wv" playsinline preload="auto" muted src="${src}"></video>
      <svg id="wov" viewBox="0 0 ${d.canvas.w} ${d.canvas.h}" preserveAspectRatio="none"></svg>
    </div>${two?'<div class="wbadge" id="wbd">عرض من أعلى</div>':''}</div>
    <input class="wse" id="wse" type="range" min="0" max="${d.dur}" step="0.05" value="0" aria-label="موضع المقطع">
    <div class="wtime"><span id="wcur">0:00</span><span id="wtot">0:08</span></div>
    <div class="wrow"><button class="wb pri" id="wplay">تشغيل</button><button class="wb" id="wrep">إعادة المشهد</button><button class="wb" id="wmut">الصوت مكتوم</button></div>
    <div class="wrow"><span class="wlab">السرعة</span>
      <button class="wb wspd" data-r="0.5">0٫5</button>
      <button class="wb wspd" data-r="0.75">0٫75</button>
      <button class="wb wspd on" data-r="1">1</button></div>
    ${hasPh?`<div class="wrow"><span class="wlab">المراحل</span>
      <button class="wb wide" id="wprev">اللي قبلها</button>
      <button class="wb wide" id="wnext">المرحلة اللي بعدها</button></div>
    <div class="wph" id="wph">${ph.map((p,i)=>`<button data-i="${i}" class="${i?'':'on'}">${ARD(i+1)} · ${esc(p.n)}</button>`).join('')}</div>`:''}
    <div class="wrow"><span class="wlab">الصورة</span>
      <button class="wb" id="wzin">تكبير +</button>
      <button class="wb" id="wzout">تصغير −</button>
      <button class="wb" id="wzrst">الحجم الأصلي</button>
      ${two?'<button class="wb" id="wcam">عرض من الجانب</button>':''}
      ${hasOv?'<button class="wb on" id="wtrail">المسارات ظاهرة</button><button class="wb" id="wone">شاهد لاعب واحد</button>':''}</div>
    ${hasOv?`<div class="wone" id="wonel" style="display:none">${d.players.map(p=>`<button data-p="${p.id}">${esc(p.lab)}</button>`).join('')}<button data-p="">الكل</button></div>`:''}
    <div class="wcard2">
      <div class="wfld"><span>لاعبين: ${esc(dr.n||'')}</span><span>مساحة: ${esc(dr.area||'')}</span><span>وقت: ${esc(dr.time||'')}</span><span>شدة: ${esc(dr.int||'')}</span><span>راحة: ${esc(dr.rest||'')}</span></div>
      <h3>طريقة التنفيذ</h3><ul>${(dr.how||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      ${(dr.up&&dr.up.length)?`<h3>طوّر التمرين</h3><ul>${dr.up.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      ${(dr.down&&dr.down.length)?`<h3>بسّط التمرين</h3><ul>${dr.down.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      ${(dr.err&&dr.err.length)?`<h3>تجنّب</h3><ul>${dr.err.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
      <div class="wnote">${esc(dr.note||'الأرقام تقديرية وتتعدل حسب مستوى الأولاد.')}</div>
    </div>
  </div>`;
  wire();scrollTo(0,0);
}

function buildOverlay(){
  const ov=document.getElementById('wov');if(!ov)return;
  if(!S||!S.d||!S.d.players||!S.d.kf||!S.d.kf[S.cam])return;
  const d=S.d,tr=(S.cam==='side'?(d.trailsSide||d.trails):d.trails);
  let g=`<g id="wtr">`;
  d.players.forEach(p=>{
    const pts=tr[p.id]||[];if(pts.length<2)return;
    const x0=pts[0][0],y0=pts[0][1],x1=pts[pts.length-1][0],y1=pts[pts.length-1][1];
    if(Math.hypot(x1-x0,y1-y0)<12)return;
    g+=`<path data-p="${p.id}" d="${pts.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join(' ')}" fill="none" stroke="${p.t==='a'?RED:BLUE}" stroke-opacity="0.4" stroke-width="3.5" stroke-linecap="round"/>`;
  });
  g+=`</g>`;
  g+=`<defs><mask id="wmk"><rect x="0" y="0" width="${d.canvas.w}" height="${d.canvas.h}" fill="#fff"/><circle id="wmkc" r="40" cx="-99" cy="-99" fill="#000"/></mask></defs>
    <rect id="wdim" x="0" y="0" width="${d.canvas.w}" height="${d.canvas.h}" fill="#1f2328" fill-opacity="0.5" mask="url(#wmk)" style="display:none"/>`;
  d.players.forEach((p,i)=>{
    g+=`<g data-i="${i}"><circle class="wring" r="24" fill="none" stroke="${RED}" stroke-width="4" cx="0" cy="0" style="display:none"/>
      <text class="wlab2" text-anchor="middle" font-size="17" font-weight="700" fill="${p.t==='a'?RED:BLUE}" stroke="${PAPER}" stroke-width="4" paint-order="stroke" x="0" y="0">${esc(p.lab)}</text></g>`;
  });
  g+=`<circle id="wb" r="10" fill="none" stroke="#1f2328" stroke-width="2.5" stroke-dasharray="3 3" cx="0" cy="0"/>`;
  ov.innerHTML=g;
  applyTrail();
}
function applyTrail(){
  const g=document.getElementById('wtr');if(!g)return;
  g.setAttribute('opacity',S.trail?1:0);
  g.querySelectorAll('path').forEach(p=>{p.style.display=(S.sel&&S.sel!==p.dataset.p)?'none':''});
}

function kfAt(list,t){
  if(!list.length)return null;
  if(t<=list[0].t)return list[0];
  for(let i=0;i<list.length-1;i++){
    const a=list[i],b=list[i+1];
    if(t>=a.t&&t<=b.t){
      const u=b.t===a.t?0:(t-a.t)/(b.t-a.t);
      return {p:a.p.map((pt,j)=>[pt[0]+(b.p[j][0]-pt[0])*u,pt[1]+(b.p[j][1]-pt[1])*u]),
              b:[a.b[0]+(b.b[0]-a.b[0])*u,a.b[1]+(b.b[1]-a.b[1])*u]};
    }
  }
  return list[list.length-1];
}

function tick(){
  const v=document.getElementById('wv');if(!v||!S)return;
  const ov=document.getElementById('wov');if(!ov)return;
  const t=v.currentTime||0;
  const cur=document.getElementById('wcur');if(cur)cur.textContent=ARD(Math.floor(t/60))+':'+ARD(String(Math.floor(t%60)).padStart(2,'0'));
  const se=document.getElementById('wse');if(se&&document.activeElement!==se)se.value=t;
  if(!S.d.kf||!S.d.kf[S.cam])return;
  const f=kfAt(S.d.kf[S.cam],t);if(!f)return;
  S.d.players.forEach((p,i)=>{
    const pt=f.p[i];if(!pt)return;
    const g=ov.querySelector(`g[data-i="${i}"]`);if(!g)return;
    const ring=g.querySelector('.wring'),tx=g.querySelector('.wlab2');
    const isSel=S.sel===p.id,isDim=!!S.sel&&!isSel;
    ring.setAttribute('cx',pt[0]);ring.setAttribute('cy',pt[1]);ring.style.display=isSel?'':'none';
    tx.setAttribute('x',pt[0]);tx.setAttribute('y',pt[1]-26);tx.setAttribute('opacity',isDim?0.45:1);
    if(isSel){const m=ov.querySelector('#wmkc');if(m){m.setAttribute('cx',pt[0]);m.setAttribute('cy',pt[1])}}
  });
  const drect=ov.querySelector('#wdim');
  if(drect)drect.style.display=S.sel?'':'none';
  const b=document.getElementById('wb');
  if(b){b.setAttribute('cx',f.b[0]);b.setAttribute('cy',f.b[1])}
}

function wire(){
  const v=document.getElementById('wv'),se=document.getElementById('wse'),$=id=>document.getElementById(id);
  const setPhase=i=>{
    S.phase=(i+S.d.phases.length)%S.d.phases.length;
    const p=S.d.phases[S.phase];
    v.currentTime=p.a;S.rate=p.r;v.playbackRate=p.r;
    document.querySelectorAll('#wph button').forEach(b=>b.classList.toggle('on',+b.dataset.i===S.phase));
    document.querySelectorAll('.wspd').forEach(b=>b.classList.toggle('on',+b.dataset.r===p.r));
    play(true);
  };
  const play=on=>{if(on){v.play().catch(()=>{});S.playing=true;$('wplay').textContent='إيقاف'}else{v.pause();S.playing=false;$('wplay').textContent='تشغيل'}};
  $('wplay').onclick=()=>play(!S.playing);
  $('wrep').onclick=()=>{v.currentTime=S.hasPh?S.d.phases[S.phase].a:0;play(true)};
  document.querySelectorAll('.wspd').forEach(b=>b.onclick=()=>{S.rate=+b.dataset.r;v.playbackRate=S.rate;
    document.querySelectorAll('.wspd').forEach(x=>x.classList.toggle('on',x===b))});
  if($('wprev'))$('wprev').onclick=()=>setPhase(S.phase-1);
  if($('wnext'))$('wnext').onclick=()=>setPhase(S.phase+1);
  document.querySelectorAll('#wph button').forEach(b=>b.onclick=()=>setPhase(+b.dataset.i));
  se.oninput=()=>{v.currentTime=+se.value;tick()};
  const mut=$('wmut');if(mut)mut.onclick=()=>{v.muted=!v.muted;mut.textContent=v.muted?'الصوت مكتوم':'الصوت شغال';mut.classList.toggle('on',!v.muted)};

  const zoomBy=dz=>{S.zoom=Math.max(1,Math.min(2.5,S.zoom+dz));if(S.zoom===1){S.tx=0;S.ty=0}clampPan();applyZoom()};
  $('wzin').onclick=()=>zoomBy(0.25);
  $('wzout').onclick=()=>zoomBy(-0.25);
  $('wzrst').onclick=()=>{S.zoom=1;S.tx=0;S.ty=0;applyZoom()};
  if($('wcam'))$('wcam').onclick=()=>{
    const t=v.currentTime,was=S.playing;
    S.cam=S.cam==='top'?'side':'top';
    v.src=S.d.clips[S.cam];v.load();
    v.addEventListener('loadedmetadata',function once(){v.removeEventListener('loadedmetadata',once);
      v.currentTime=Math.min(t,S.d.dur);v.playbackRate=S.rate;if(was)play(true);tick()},{once:true});
    $('wcam').textContent=S.cam==='top'?'عرض من الجانب':'عرض من أعلى';
    $('wbd').textContent=S.cam==='top'?'عرض من أعلى':'عرض من الجانب';
    buildOverlay();tick();
  };
  if($('wtrail'))$('wtrail').onclick=()=>{S.trail=!S.trail;$('wtrail').classList.toggle('on',S.trail);
    $('wtrail').textContent=S.trail?'المسارات ظاهرة':'المسارات مخفية';applyTrail()};
  if($('wone'))$('wone').onclick=()=>{
    const box=$('wonel'),open=box.style.display==='none';
    box.style.display=open?'grid':'none';$('wone').classList.toggle('on',open);
    if(!open){S.sel=null;applyTrail();tick()}
  };
  document.querySelectorAll('#wonel button').forEach(b=>b.onclick=()=>{
    S.sel=b.dataset.p||null;
    document.querySelectorAll('#wonel button').forEach(x=>x.classList.toggle('on',x===b));
    applyTrail();tick();
  });

  const st=$('wst');let drag=null;
  st.addEventListener('pointerdown',e=>{if(S.zoom<=1)return;drag={x:e.clientX,y:e.clientY,tx:S.tx,ty:S.ty};try{st.setPointerCapture(e.pointerId)}catch(_){}});
  st.addEventListener('pointermove',e=>{if(!drag)return;S.tx=drag.tx+(e.clientX-drag.x);S.ty=drag.ty+(e.clientY-drag.y);clampPan();applyZoom()});
  st.addEventListener('pointerup',()=>{drag=null});
  st.addEventListener('pointercancel',()=>{drag=null});

  v.addEventListener('timeupdate',()=>{if(se)se.value=v.currentTime;tick()});
  v.addEventListener('play',()=>{S.playing=true;$('wplay').textContent='إيقاف';loop()});
  v.addEventListener('pause',()=>{S.playing=false;$('wplay').textContent='تشغيل'});
  v.addEventListener('loadedmetadata',tick);
  buildOverlay();tick();
}

function clampPan(){
  const st=document.getElementById('wst');if(!st)return;
  const mx=st.clientWidth*(S.zoom-1)/2,my=st.clientHeight*(S.zoom-1)/2;
  S.tx=Math.max(-mx,Math.min(mx,S.tx));S.ty=Math.max(-my,Math.min(my,S.ty));
}
function applyZoom(){const z=document.getElementById('wzw');if(z)z.style.transform=`translate(${S.tx}px,${S.ty}px) scale(${S.zoom})`}

function loop(){
  cancelAnimationFrame(S.raf);
  const step=()=>{
    if(!S)return;const v=document.getElementById('wv');if(!v)return;
    const ph=S.hasPh?S.d.phases[S.phase]:null;
    if(ph&&v.currentTime>=ph.b-0.03){
      if(S.phase===S.d.phases.length-1){v.pause();v.currentTime=ph.b;tick();return}
      S.phase++;const np=S.d.phases[S.phase];v.currentTime=np.a;S.rate=np.r;v.playbackRate=np.r;
      document.querySelectorAll('#wph button').forEach(b=>b.classList.toggle('on',+b.dataset.i===S.phase));
      document.querySelectorAll('.wspd').forEach(b=>b.classList.toggle('on',+b.dataset.r===np.r));
    }
    tick();
    if(S.playing)S.raf=requestAnimationFrame(step);
  };
  if(S.playing)S.raf=requestAnimationFrame(step);
}

const _r0=window.route0;
window.route0=function(){
  const p=location.hash.replace(/^#\/?/,'').split('/');
  if(p[0]==='watch'){try{window.paint&&window.paint('acad')}catch(e){}return page(p[1],p[2])}
  return _r0.apply(this,arguments);
};

return {has,page};
})();
