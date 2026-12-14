/* أنيميشن التمارين: SVG + JS بدون إنترنت. الحركة مبنية من أسهم الرسمة نفسها، والخطوات المكتوبة تُظلَّل بالترتيب. */
window.ANIM=(function(){
let UID=0;const R=window.ANIMREG={};
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function build(g){
  const act=[];let id=0;
  (g.items||[]).forEach(i=>{if(i.t==='p'||i.t==='q'||i.t==='g'||i.t==='ball')act.push({id:id++,t:i.t,l:i.l||'',x:i.x,y:i.y,x0:i.x,y0:i.y})});
  const arrows=(g.items||[]).filter(i=>i.t==='arrow');
  const segs=[];
  const pos=act.map(a=>({x:a.x0,y:a.y0}));
  arrows.forEach(ar=>{
    const s={x:ar.x1,y:ar.y1},e={x:ar.x2,y:ar.y2};
    let best=-1,bd=1e9;
    act.forEach((a,k)=>{if(a.t!=='ball')return;const d=dist(pos[k],s);if(d<bd){bd=d;best=k}});
    if(best<0||bd>9){best=-1;bd=1e9;act.forEach((a,k)=>{if(a.t==='ball')return;const d=dist(pos[k],s);if(d<bd){bd=d;best=k}})}
    if(best<0||bd>12){act.push({id:id++,t:'ghost',x:s.x,y:s.y,x0:s.x,y0:s.y});pos.push({x:s.x,y:s.y});best=act.length-1}
    segs.push({k:best,from:{x:pos[best].x,y:pos[best].y},to:e,ball:act[best].t==='ball',dash:!!ar.d});
    pos[best]={x:e.x,y:e.y};
    /* اللاعب الذي مرّر يتحرك حتى يستلم: لو الكرة وصلت قريب من لاعب، اللاعب يمشي لمكان الكرة */
    if(act[best].t==='ball'){let c=-1,cd=1e9;act.forEach((a,k)=>{if(a.t==='ball'||a.t==='ghost')return;const d=dist(pos[k],e);if(d<cd){cd=d;c=k}});if(c>=0&&cd<14&&cd>0.5){segs.push({k:c,from:{x:pos[c].x,y:pos[c].y},to:{x:e.x-(e.x>pos[c].x?2:-2)*0,y:e.y},ball:false,par:true});pos[c]={x:e.x,y:e.y}}}
  });
  /* بعد آخر سهم: لو التمرين فيه سهم أو اتنين فقط، الكرة بترجع (تمريرة راجعة) لت الحركة تفضل مستمرة */
  if(arrows.length&&arrows.length<=2){const bs=segs.filter(s=>s.ball&&!s.par);bs.slice().reverse().forEach(s=>{segs.push({k:s.k,from:{x:s.to.x,y:s.to.y},to:{x:s.from.x,y:s.from.y},ball:true})})}
  if(!arrows.length){
    const P=[],C=[];act.forEach((a,k)=>{if(a.t==='p'||a.t==='q'||a.t==='g')P.push(k)});(g.items||[]).forEach(i=>{if(i.t==='cone')C.push({x:i.x,y:i.y})});
    const bk=act.findIndex(a=>a.t==='ball');
    const reds=P.filter(k=>act[k].t==='p');
    if(C.length>=3&&reds.length>=1&&reds.length<=3){
      const k=reds[0],xs=C.map(c=>c.x),ys=C.map(c=>c.y),horiz=(Math.max(...xs)-Math.min(...xs))>=(Math.max(...ys)-Math.min(...ys));
      const cs=C.slice().sort((a,b)=>horiz?a.x-b.x:a.y-b.y);
      let cur={x:act[k].x0,y:act[k].y0};
      cs.forEach((c,i)=>{const side=(i%2?1:-1)*4;const to=horiz?{x:c.x,y:c.y+side}:{x:c.x+side,y:c.y};segs.push({k:k,from:{x:cur.x,y:cur.y},to,ball:false});if(bk>=0)segs.push({k:bk,from:{x:cur.x+2.5,y:cur.y},to:{x:to.x+2.5,y:to.y},ball:true,par:true});cur=to});
    }else if(P.length>=2){
      const order=(reds.length>=2?reds:P);let cur=bk>=0?{x:act[bk].x0,y:act[bk].y0}:{x:act[order[0]].x0,y:act[order[0]].y0};
      if(bk>=0){order.forEach((k,i)=>{const nx=order[(i+1)%order.length];const a=act[nx];segs.push({k:bk,from:{x:cur.x,y:cur.y},to:{x:a.x0+2.5,y:a.y0},ball:true});cur={x:a.x0+2.5,y:a.y0}})}
    }
  }
  if(!segs.length){
    const goals=(g.items||[]).filter(i=>i.t==='goal');const reds=[];act.forEach((a,k)=>{if(a.t==='p')reds.push(k)});
    if(goals.length&&reds.length>=2){
      const W=g.w||100,H=g.h||70,r0=act[reds[0]];act.push({id:id++,t:'ball',x:r0.x0+2.5,y:r0.y0,x0:r0.x0+2.5,y0:r0.y0});const bk=act.length-1;let cur={x:r0.x0+2.5,y:r0.y0};
      const far=goals.reduce((b,a)=>{const cx=a.x+(a.w||14)/2;return Math.abs(cx-r0.x0)>Math.abs(b.x-r0.x0)?{x:cx,y:a.y+(a.h||3)/2}:b},{x:goals[0].x+(goals[0].w||14)/2,y:goals[0].y+(goals[0].h||3)/2});
      reds.slice(1,5).forEach(k=>{const a=act[k];segs.push({k:bk,from:{x:cur.x,y:cur.y},to:{x:a.x0+2.5,y:a.y0},ball:true});cur={x:a.x0+2.5,y:a.y0}});
      segs.push({k:bk,from:{x:cur.x,y:cur.y},to:{x:far.x,y:far.y},ball:true});
      segs.push({k:bk,from:{x:far.x,y:far.y},to:{x:r0.x0+2.5,y:r0.y0},ball:true,par:true});
    }
  }
  return {act,segs,arrows};
}
const ORD=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة'];
const CNT=['','واحدة','اتنين','ثلاث','أربع','خمس','ست','سبع','ثمان','تسع','عشر'];
function capText(i,n,txt){const o=ORD[i]||'الحالية';const c=CNT[n]||'';return 'الخطوة '+o+(c?' من '+c:'')+(txt?' — '+txt:'')}
function html(g,how){
  const n=++UID,W=g.w||100,H=g.h||70,B=build(g);
  const m=B.segs.filter(s=>!s.par).length;
  let o=`<div class="anim" id="an${n}"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" direction="ltr" style="width:100%;display:block;border-radius:16px;background:linear-gradient(160deg,#0f1b3d,#0a1330);border:2px solid #d97706">`;
  o+=`<defs><marker id="ma${n}" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 z" fill="#d97706"/></marker></defs>`;
  o+=`<rect x="2" y="2" width="${W-4}" height="${H-4}" fill="none" stroke="#d9770666" stroke-width=".7" stroke-dasharray="3 2" rx="2"/>`;
  if(g.mid)o+=`<line x1="${W/2}" y1="2" x2="${W/2}" y2="${H-2}" stroke="#d9770633" stroke-width=".6" stroke-dasharray="2 2"/><circle cx="${W/2}" cy="${H/2}" r="${H*0.14}" fill="none" stroke="#d9770633" stroke-width=".6"/>`;
  (g.items||[]).forEach(i=>{
    if(i.t==='cone')o+=`<path d="M${i.x-2},${i.y+2} L${i.x},${i.y-3} L${i.x+2},${i.y+2} z" fill="#d97706" stroke="#b45309" stroke-width=".3"/>`;
    else if(i.t==='goal')o+=`<rect x="${i.x}" y="${i.y}" width="${i.w||14}" height="${i.h||3}" fill="#ffffff22" stroke="#e2d9c6" stroke-width=".8"/>`;
    else if(i.t==='zone')o+=`<rect x="${i.x}" y="${i.y}" width="${i.w||20}" height="${i.h||20}" fill="#c8102e14" stroke="#c8102e" stroke-width=".6" stroke-dasharray="2 2" rx="1"/>`;
    else if(i.t==='line')o+=`<line x1="${i.x}" y1="${i.y}" x2="${i.x2||i.x}" y2="${i.y2||i.y}" stroke="#c8102e" stroke-width=".7" stroke-dasharray="2 2"/>`;
    else if(i.t==='arrow')o+=`<line x1="${i.x1}" y1="${i.y1}" x2="${i.x2}" y2="${i.y2}" stroke="#d9770688" stroke-width=".7" stroke-dasharray="2 2" marker-end="url(#ma${n})"/>`;
    else if(i.t==='txt')o+=`<text x="${i.x}" y="${i.y}" font-size="${i.a==='m'?4.8:3.8}" fill="#d8cdb6" font-family="Cairo" text-anchor="${i.a==='m'?'middle':'start'}">${esc2(i.l)}</text>`;
  });
  B.act.forEach(a=>{
    if(a.t==='ball')o+=`<circle id="an${n}_${a.id}" cx="${a.x}" cy="${a.y}" r="2" fill="#fff" stroke="#0b1226" stroke-width=".6"/>`;
    else if(a.t==='ghost')o+=`<circle id="an${n}_${a.id}" cx="${a.x}" cy="${a.y}" r="3.2" fill="#ea580c" stroke="#fff" stroke-width=".5" opacity=".0"/>`;
    else{const f=a.t==='p'?'#c8102e':a.t==='q'?'#475569':'#ea580c';o+=`<g id="an${n}_${a.id}" transform="translate(${a.x},${a.y})"><circle r="3.6" fill="${f}" stroke="#fff" stroke-width=".5"/><text y="1.2" font-size="3.4" fill="#fff" text-anchor="middle" font-family="Cairo">${esc2(a.l)}</text></g>`}
  });
  o+=`</svg><div class="animbar"><button type="button" class="animb" data-an="${n}" data-a="play">⏸ إيقاف</button><button type="button" class="animb" data-an="${n}" data-a="rst">↻ من الأول</button><span class="animc" id="anc${n}">${(how&&how.length)?capText(0,how.length,how[0]):''}</span></div></div>`;
  R[n]={g,B,how:how||[],m,n};
  setTimeout(()=>start(n),50);
  return o;
}
function setPos(n,a,x,y){const e=document.getElementById('an'+n+'_'+a.id);if(!e)return;if(e.tagName==='g')e.setAttribute('transform',`translate(${x},${y})`);else{e.setAttribute('cx',x);e.setAttribute('cy',y)}}
function start(n){
  const r=R[n];if(!r)return;const root=document.getElementById('an'+n);if(!root){return}
  if(r.raf)return;
  const SEG=1300,GAP=350;let t0=performance.now(),paused=false,off=0;
  r.pause=()=>{paused=!paused;const b=root.querySelector('[data-a=play]');if(paused){off=performance.now()-t0;b.textContent='▶ تشغيل'}else{t0=performance.now()-off;b.textContent='⏸ إيقاف';}};
  r.rst=()=>{t0=performance.now();off=0;if(paused)r.pause()};
  const total=r.B.segs.length*(SEG+GAP)+1200;
  const cap=document.getElementById('anc'+n);
  const lis=()=>{const c=root.closest('.card');return c?[...c.querySelectorAll('ul li, ol li, .ps p')].filter(li=>r.how.length&&r.how.indexOf(li.textContent.trim())>=0):[]};
  function frame(now){
    if(!document.getElementById('an'+n)){r.raf=0;return}
    let t=paused?off:now-t0;if(t>total){t0=now;t=0}
    const pos=r.B.act.map(a=>({x:a.x0,y:a.y0,v:a.t!=='ghost'}));
    let cur=-1;
    r.B.segs.forEach((s,i)=>{
      const st=i*(SEG+GAP);
      if(t>=st+SEG){pos[s.k]={x:s.to.x,y:s.to.y,v:true}}
      else if(t>=st){const u=(t-st)/SEG,e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;pos[s.k]={x:s.from.x+(s.to.x-s.from.x)*e,y:s.from.y+(s.to.y-s.from.y)*e,v:true};cur=i}
    });
    r.B.act.forEach((a,k)=>{setPos(n,a,pos[k].x,pos[k].y);if(a.t==='ghost'){const e=document.getElementById('an'+n+'_'+a.id);if(e)e.setAttribute('opacity',(cur>=0&&r.B.segs[cur].k===k)?'1':'0')}});
    const steps=r.how.length;
    if(steps&&r.B.segs.length){const act=cur>=0?cur:Math.min(r.B.segs.length-1,Math.floor(t/(SEG+GAP)));const si=Math.max(0,Math.min(steps-1,Math.floor(act*steps/r.B.segs.length)));
      if(r._si!==si){r._si=si;if(cap)cap.textContent=capText(si,steps,r.how[si]||'');const L=lis();L.forEach((li,j)=>{li.style.background=(j===si)?'#d9770622':'';li.style.borderRadius='8px'})}}
    r.raf=requestAnimationFrame(frame)
  }
  r.raf=requestAnimationFrame(frame);
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.animb');if(!b)return;const r=R[b.getAttribute('data-an')];if(!r)return;if(b.getAttribute('data-a')==='play'&&r.pause)r.pause();else if(r.rst)r.rst()});

const ND=t=>String(t||'').replace(/[0-9]/g,c=>'0123456789'.indexOf(c));
function weekly(d){
  const tx=ND([d.title_ar,d.setup_tag,(d.setup||[]).join?d.setup.join(' '):d.setup].join(' | '));
  const tag=ND(d.setup_tag||'');
  let W=100,H=62;const dm=tag.match(/(\d+)\s*[×x]\s*(\d+)/)||tx.match(/(\d+)\s*[×x]\s*(\d+)/);
  if(dm){const a=+dm[1],b=+dm[2];H=Math.max(40,Math.min(80,Math.round(100*b/a)))}
  const it=[];const vs=tx.match(/(\d+)\s*ضد\s*(\d+)/);
  const goals=/هدفين|مرميين/.test(tag)?2:(/هدف|مرمى/.test(tag)?1:0);
  if(goals>=1)it.push({t:'goal',x:W/2-8,y:2,w:16,h:3});if(goals>=2)it.push({t:'goal',x:W/2-8,y:H-5,w:16,h:3});
  let nature='';
  if(vs){
    const a=Math.min(8,+vs[1]),b=Math.min(8,+vs[2]);nature='teams';
    const row=(n,y0,t)=>{for(let i=0;i<n;i++){const x=12+(W-24)*(n===1?.5:i/(n-1));it.push({t:t,x:Math.round(x),y:y0+(i%2)*7,l:''})}};
    row(a,H*0.58,'p');row(b,H*0.3,'q');it.push({t:'ball',x:it.find(i=>i.t==='p').x+2.5,y:it.find(i=>i.t==='p').y});
    if(!goals){it.push({t:'cone',x:6,y:6},{t:'cone',x:W-6,y:6},{t:'cone',x:6,y:H-6},{t:'cone',x:W-6,y:H-6})}
  }else if(/مربع/.test(tag+d.title_ar)){
    nature='rondo';const cx=W/2,cy=H/2,r=Math.min(W,H)*0.36;
    [[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]].slice(0,6).forEach((v,i)=>{const p=[[-1,-1],[1,-1],[1,0],[1,1],[-1,1],[-1,0]][i];it.push({t:'p',x:Math.round(cx+p[0]*r),y:Math.round(cy+p[1]*r*0.8),l:''})});
    it.push({t:'q',x:cx-4,y:cy,l:''},{t:'q',x:cx+4,y:cy+3,l:''});it.push({t:'ball',x:it[goals?goals:0].x+2.5,y:it[goals?goals:0].y});
    [[8,6],[W-8,6],[8,H-6],[W-8,H-6]].forEach(c=>it.push({t:'cone',x:c[0],y:c[1]}));
  }else{
    nature='pairs';const ys=[H*0.25,H*0.5,H*0.75];
    ys.forEach((y,i)=>{it.push({t:'p',x:20,y:Math.round(y),l:String(i*2+1)},{t:'p',x:W-20,y:Math.round(y),l:String(i*2+2)});it.push({t:'ball',x:23,y:Math.round(y)});it.push({t:'arrow',x1:25,y1:Math.round(y),x2:W-25,y2:Math.round(y)})});
    it.push({t:'cone',x:8,y:6},{t:'cone',x:W-8,y:6},{t:'cone',x:8,y:H-6},{t:'cone',x:W-8,y:H-6});
  }
  const g={w:W,h:H,items:it};
  return '<div class="lab">رسم متحرك للمساحة والأعداد</div>'+html(g,d.steps||[])+'<div class="cap" style="font-size:13px;color:var(--mute)">رسم تخطيطي مبني على المساحة والأعداد في الإعداد. الحركة توضيحية للفكرة العامة، والنص هو المرجع للتفاصيل.</div>';
}
return {html,build,weekly};
})();
