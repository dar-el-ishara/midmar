(function(){
// Generates numbered step illustrations (stick figures) for exercises. Coordinates: x, h (height above ground). Colors: dark/red/orange only.
const G=140, W=240, HH=150;
const OR='#ff8c2a', FAR='#a8461f', RED='#ff4d4d', BG='#1a0f14', GR='#7a2e2e', PROP='#5a2a2a', PS='#e0552b';
const AR=['0','1','2','3','4','5'];
const cv=p=>[p[0],G-p[1]];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,k)=>[a[0]*k,a[1]*k];
const len=a=>Math.hypot(a[0],a[1]);
function ik(a,b,L1,L2,bend){ // svg coords
  let d=len(sub(b,a)); const dd=Math.min(d,L1+L2-0.01); const u=mul(sub(b,a),1/(d||1));
  const x=(L1*L1-L2*L2+dd*dd)/(2*dd); const h=Math.sqrt(Math.max(0,L1*L1-x*x));
  const base=add(a,mul(u,x)); const n=[-u[1],u[0]];
  const c1=add(base,mul(n,h)), c2=add(base,mul(n,-h));
  const pick=(f)=>f(c1)>=f(c2)?c1:c2;
  if(bend==='f')return pick(p=>p[0]); if(bend==='b')return pick(p=>-p[0]);
  if(bend==='u')return pick(p=>-p[1]); return pick(p=>p[1]);
}
const L=(a,b,c,w=5)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
function limb(root,end,len1,len2,bend,col,K){
  const k=K?cv(K):ik(root,end,len1,len2,bend); return L(root,k,col)+L(k,end,col);
}
let LAST=null,REC=[];const MARK='<!--FIG-->';const STEPS={};
function fig(o){LAST=o;return MARK;}
function figBody(o){
  const P=cv(o.P),S=cv(o.S); let s='';
  const toe=(A,T,dir)=>{ if(T)return L(A,cv(T),OR+'',4); return L(A,add(A,mul(dir||[1,0],10)),OR,4)};
  // far limbs
  if(o.A2){const A2=cv(o.A2);s+=limb(P,A2,32,32,o.kb2||o.kb||'f',FAR,o.K2);s+=(o.T2?L(A2,cv(o.T2),FAR,4):L(A2,add(A2,mul(o.d2||o.d||[1,0],10)),FAR,4));}
  if(o.H2){const H2=cv(o.H2);s+=limb(S,H2,22,20,o.eb2||o.eb||'d',FAR,o.E2);}
  s+=L(P,S,OR,6);
  if(o.A){const A=cv(o.A);s+=limb(P,A,32,32,o.kb||'f',OR,o.K);s+=(o.T?L(A,cv(o.T),OR,4):L(A,add(A,mul(o.d||[1,0],10)),OR,4));}
  if(o.H){const H=cv(o.H);s+=limb(S,H,22,20,o.eb||'d',OR,o.E);}
  const u=mul(sub(S,P),1/len(sub(S,P))); const hc=add(S,mul(u,12));
  s+=`<circle cx="${hc[0].toFixed(1)}" cy="${hc[1].toFixed(1)}" r="8" fill="${BG}" stroke="${OR}" stroke-width="3"/>`;
  if(o.eyes==='closed'){s+=L(add(hc,[1,-1]),add(hc,[6,-1]),OR,2);}
  else {s+=`<circle cx="${(hc[0]+3).toFixed(1)}" cy="${(hc[1]-1).toFixed(1)}" r="1.4" fill="${OR}"/>`;}
  return s;
}
const ground=`<line x1="6" y1="${G}" x2="234" y2="${G}" stroke="${GR}" stroke-width="3"/>`;
const rect=(x,h,w,hh,r=3)=>`<rect x="${x}" y="${G-h-hh}" width="${w}" height="${hh}" rx="${r}" fill="${PROP}" stroke="${PS}" stroke-width="2"/>`;
const arr=(x1,h1,x2,h2)=>{const a=cv([x1,h1]),b=cv([x2,h2]);const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);const hx=(r)=>[b[0]-9*Math.cos(ang+r),b[1]-9*Math.sin(ang+r)];const p1=hx(0.5),p2=hx(-0.5);
 return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${RED}" stroke-width="3" stroke-linecap="round"/><polygon points="${b[0]},${b[1]} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${RED}"/>`};
const hold=`<g transform="translate(212,22)"><circle r="12" fill="none" stroke="${RED}" stroke-width="3"/><line x1="0" y1="0" x2="0" y2="-8" stroke="${RED}" stroke-width="2.5"/><line x1="0" y1="0" x2="6" y2="3" stroke="${RED}" stroke-width="2.5"/></g>`;
const dash=(x1,h1,x2,h2)=>{const a=cv([x1,h1]),b=cv([x2,h2]);return `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${RED}" stroke-width="2" stroke-dasharray="4 3"/>`};
const ball=(x,h,r=7)=>{const c=cv([x,h]);return `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${PROP}" stroke="${RED}" stroke-width="2.5"/>`};
const check=(x,h)=>{const c=cv([x,h]);return `<polyline points="${c[0]-6},${c[1]} ${c[0]-2},${c[1]+5} ${c[0]+7},${c[1]-6}" fill="none" stroke="${OR}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`};
function compose(n,inner){return `<svg viewBox="0 0 ${W} ${HH}" width="100%" role="img" aria-label="رسم توضيحي للخطوة ${AR[n]}"><rect width="${W}" height="${HH}" rx="10" fill="${BG}" stroke="#4a1f1f"/><g transform="translate(120 140) scale(.82) translate(-120 -140)">${inner}</g><g><circle cx="20" cy="20" r="13" fill="${RED}"/><text x="20" y="26" text-anchor="middle" font-size="17" font-weight="700" fill="#1a0f14" font-family="sans-serif">${AR[n]}</text></g></svg>`}
function palFig(o){const hx=o.hx,hy=o.hy;return `<line x1="98" y1="104" x2="${hx}" y2="${hy}" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><line x1="142" y1="104" x2="${hx}" y2="${hy}" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="5" fill="${RED}"/><line x1="${hx}" y1="${hy}" x2="214" y2="96" stroke="${PS}" stroke-width="3"/>`}
function berFig(o){const tx=o.tx,ty=o.ty;return `<line x1="142" y1="104" x2="146" y2="84" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><line x1="146" y1="84" x2="${tx}" y2="${ty}" stroke="${OR}" stroke-width="5" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="5" fill="${RED}"/><line x1="${tx}" y1="${ty}" x2="26" y2="84" stroke="${PS}" stroke-width="2" stroke-dasharray="2 4"/>`}
function realFig(o){if(o.top==='pal')return palFig(o);if(o.top==='ber')return berFig(o);return figBody(o)}
function wrap(n,inner){REC.push({n:n,pose:LAST,inner:inner});return compose(n,inner.split(MARK).join(realFig(LAST)))}
const STAND={P:[120,64],S:[120,106],A:[120,0],A2:[120,0],H:[120,66]};
const E=new Proxy({},{set(t,k,v){t[k]=v;STEPS[k]=REC;REC=[];return true}});
// ---------- quadset
const qs={P:[150,8],S:[108,8],H:[148,5],A:[214,8],A2:[214,7],kb:'u',d:[0,1],d2:[0,1]};
E.quadset=[
 wrap(1,ground+rect(176,0,14,6)+fig(qs)+arr(183,34,183,14)),
 wrap(2,ground+rect(176,0,14,6)+fig(qs)+hold),
 wrap(3,ground+fig(Object.assign({},qs,{A:[208,7],A2:[208,6]})))];
// ---------- bridge
const bs={P:[140,8],S:[100,8],H:[138,5],A:[176,4],A2:[178,4],kb:'u'};
const br={P:[140,34],S:[100,8],H:[138,5],A:[176,4],A2:[178,4],kb:'u'};
E.bridge=[wrap(1,ground+fig(br)+arr(140,70,140,48)),wrap(2,ground+fig(br)+hold),wrap(3,ground+fig(bs)+arr(140,50,140,24))];
// ---------- slbalance
const wall=`<line x1="186" y1="${G}" x2="186" y2="10" stroke="${PS}" stroke-width="4"/>`;
const sl={P:[100,64],S:[100,106],A:[100,0],A2:[114,22],kb:'f',kb2:'f',H:[130,84],eb:'d'};
E.slbalance=[wrap(1,ground+wall+fig(sl)),
 wrap(2,ground+wall+fig(sl)+dash(70,64,134,64)+dash(100,40,100,86)),
 wrap(3,ground+wall+rect(78,0,44,5,2)+fig(Object.assign({},sl,{A:[100,5],A2:[114,26],eyes:'closed'})))];
// ---------- stepdown
const bx=rect(60,0,90,30);
E.stepdown=[
 wrap(1,ground+bx+fig({P:[104,86],S:[106,128],A:[104,30],T:[114,30],A2:[134,22],T2:[144,22],kb:'f',H:[130,100]})+arr(138,60,138,34)),
 wrap(2,ground+bx+fig({P:[104,80],S:[108,122],A:[104,30],T:[114,30],A2:[134,6],T2:[144,6],kb:'f',H:[130,96]})+dash(114,0,114,100)),
 wrap(3,ground+bx+fig({P:[106,88],S:[108,130],A:[106,30],T:[116,30],A2:[126,36],T2:[136,36],kb:'f',kb2:'f',H:[128,100]})+arr(150,30,150,56))];
// ---------- landing
const ld={P:[100,48],S:[124,86],A:[112,0],A2:[124,0],kb:'f',H:[150,72]};
E.landing=[wrap(1,ground+fig({P:[100,48],S:[124,86],A:[112,0],A2:[124,0],kb:'f',H:[150,72]})+arr(110,126,110,86)),
 wrap(2,ground+fig(ld)+dash(112,0,112,100)+dash(124,0,124,100)),
 wrap(3,ground+fig(ld)+hold)];
// ---------- hopstab
E.hopstab=[
 wrap(1,ground+fig({P:[130,78],S:[134,120],A:[130,28],A2:[142,34],kb:'b',kb2:'b',H:[156,100],H2:[108,100],eb2:'b'})+arr(96,86,150,86)),
 wrap(2,ground+fig({P:[176,56],S:[182,98],A:[176,0],A2:[192,26],kb:'f',kb2:'f',H:[200,84]})+`<ellipse cx="96" cy="${G-2}" rx="10" ry="3" fill="none" stroke="${RED}" stroke-width="2"/>`),
 wrap(3,ground+fig({P:[100,64],S:[100,106],A:[100,0],A2:[114,24],kb:'f'})+check(180,100)+check(180,76)+check(180,52)+`<line x1="196" y1="${G-100}" x2="226" y2="${G-100}" stroke="${OR}" stroke-width="3"/><line x1="196" y1="${G-76}" x2="226" y2="${G-76}" stroke="${OR}" stroke-width="3"/><line x1="196" y1="${G-52}" x2="226" y2="${G-52}" stroke="${OR}" stroke-width="3"/>`)];
// ---------- cutting
const cone=(x)=>{const c=cv([x,0]);return `<polygon points="${c[0]-8},${c[1]} ${c[0]+8},${c[1]} ${c[0]},${c[1]-18}" fill="${PS}" stroke="${RED}" stroke-width="2"/>`};
E.cutting=[
 wrap(1,ground+cone(180)+cone(214)+fig({P:[80,66],S:[90,108],A:[92,0],A2:[56,16],kb:'f',kb2:'b',H:[110,80],H2:[66,86],eb:'b'})),
 wrap(2,ground+cone(190)+cone(220)+fig({P:[130,48],S:[148,88],A:[152,0],A2:[104,0],kb:'f',kb2:'f',H:[170,70]})+arr(100,110,100,76)),
 wrap(3,ground+cone(200)+fig({P:[84,62],S:[114,98],A:[112,0],A2:[40,24],kb:'f',kb2:'b',H:[134,76],H2:[60,80],eb:'b'})+dash(10,100,40,100)+dash(6,84,36,84)+dash(14,68,44,68))];
// ---------- ankleabc
const chair=rect(60,0,6,40,2)+rect(60,34,60,6,2);
E.ankleabc=[wrap(1,ground+chair+fig({P:[96,44],S:[96,86],A:[176,50],kb:'d',T:[184,60],H:[120,62]})+`<path d="M196 ${G-62} q10 -14 20 0 q8 12 -6 14 q-14 2 -4 -12" fill="none" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`)];
// ---------- bandeversion
E.bandeversion=[
 wrap(1,ground+chair+rect(214,0,12,60,2)+fig({P:[96,44],S:[96,86],A:[148,8],kb:'f',T:[158,12],H:[120,62]})+`<line x1="158" y1="${G-12}" x2="214" y2="${G-34}" stroke="${PS}" stroke-width="3"/>`+arr(160,50,178,36)),
 wrap(2,ground+chair+rect(214,0,12,60,2)+fig({P:[96,44],S:[96,86],A:[148,8],kb:'f',T:[158,6],H:[120,62]})+`<line x1="158" y1="${G-6}" x2="214" y2="${G-34}" stroke="${PS}" stroke-width="3"/>`+arr(178,40,160,52))];
// ---------- calfraise
const wallR=`<line x1="168" y1="${G}" x2="168" y2="10" stroke="${PS}" stroke-width="4"/>`;
const hd={H:[166,84],eb:'b'};
E.calfraise=[
 wrap(1,ground+wallR+fig(Object.assign({P:[120,70],S:[120,112],A:[120,10],T:[130,0],kb:'f'},hd))+arr(92,10,92,36)),
 wrap(2,ground+wallR+fig(Object.assign({P:[120,64],S:[120,106],A:[120,4],kb:'f'},hd))+arr(92,36,92,10)),
 wrap(3,ground+wallR+fig(Object.assign({P:[116,56],S:[118,98],A:[120,10],T:[130,0],kb:'f'},hd))+arr(92,10,92,32))];
// ---------- eccheel
const stp=rect(70,0,60,24);
E.eccheel=[wrap(1,ground+stp+fig({P:[100,86],S:[100,128],A:[100,30],T:[116,24],A2:[96,28],T2:[112,24],kb:'f',H:[116,100]})+arr(64,52,64,80)+arr(140,60,140,40))];
// ---------- adsqueeze
const ads={P:[140,8],S:[100,8],H:[138,5],A:[176,4],A2:[178,4],kb:'u'};
E.adsqueeze=[
 wrap(1,ground+fig(ads)+ball(158,30)+arr(130,30,146,30)+arr(186,30,170,30)),
 wrap(2,ground+fig(ads)+ball(158,30)+hold),
 wrap(3,ground+fig(ads)+ball(158,30,6))];
// ---------- copenhagen (front view)
const bench=rect(168,0,34,48,3);
E.copenhagen=[wrap(1,ground+bench+fig({P:[120,44],S:[66,36],A2:[176,48],T2:[184,48],A:[176,30],T:[184,30],kb:'d',kb2:'d',H:[92,3],E:[66,3]})+arr(120,84,120,60)+arr(140,60,140,84))];
// ---------- deadbug
E.deadbug=[
 wrap(1,ground+fig({P:[150,8],S:[108,8],H:[62,12],E:[86,10],H2:[108,52],E2:[108,30],A:[182,40],K:[150,40],T:[190,40],A2:[214,12],K2:[182,10],T2:[222,12]})),
 wrap(2,ground+fig({P:[150,8],S:[108,8],H:[62,12],E:[86,10],H2:[108,52],E2:[108,30],A:[182,40],K:[150,40],T:[190,40],A2:[214,12],K2:[182,10],T2:[222,12]})+dash(100,1,170,1)+check(130,28))];
// ---------- hipflexor
const hf={S:[100,76],K2:[96,2],A2:[64,4],T2:[56,4],K:[132,36],A:[140,4],kb:'f'};
E.hipflexor=[wrap(1,ground+fig(Object.assign({P:[104,34]},hf,{S:[104,76]}))+arr(76,40,92,40)),
 wrap(2,ground+fig(Object.assign({P:[116,34]},hf,{S:[116,76],K2:[110,2],A2:[78,4],T2:[70,4]}))+hold)];
// ---------- birddog
const bd={P:[86,42],S:[130,44],A:[56,3],T:[48,3],A2:[34,38],K:[84,4],K2:[60,32]};
E.birddog=[
 wrap(1,ground+fig({P:[86,42],S:[130,44],H:[190,48],E:[160,46],H2:[134,4],A:[56,4],T:[48,4],K:[84,4],A2:[26,42],K2:[56,42],kb:'b'})),
 wrap(2,ground+fig({P:[86,42],S:[130,44],H:[190,48],E:[160,46],H2:[134,4],A:[56,4],T:[48,4],K:[84,4],A2:[26,42],K2:[56,42],kb:'b'})+dash(26,48,196,48)+hold)];
// ---------- sidebridge (front view)
E.sidebridge=[wrap(1,ground+fig({P:[126,20],S:[80,34],A:[190,4],A2:[192,4],kb:'d',H:[106,3],E:[80,3]})+arr(126,66,126,40))];
// ---------- isomknee
const seat=rect(60,0,6,36,2)+rect(60,30,50,6,2);
E.isomknee=[
 wrap(1,ground+seat+fig({P:[92,40],S:[92,82],A:[146,22],T:[154,26],kb:'d',H:[116,58]})+rect(148,12,8,22,3)+arr(120,14,142,16)),
 wrap(2,ground+seat+fig({P:[92,40],S:[92,82],A:[128,6],T:[138,6],kb:'f',H:[116,58]}))];
// ---------- sldeadlift
E.sldeadlift=[
 wrap(1,ground+fig({P:[100,64],S:[142,66],A:[100,0],A2:[36,66],kb:'f',H:[142,32],E:[142,48]})+arr(156,56,156,36)),
 wrap(2,ground+fig({P:[100,64],S:[100,106],A:[100,0],A2:[92,6],kb:'f',H:[100,66]}))];
// ---------- nordic
E.nordic=[
 wrap(1,ground+rect(40,0,50,6,3)+rect(56,6,6,6,1)+fig({P:[118,32],S:[142,64],K:[100,5],A:[66,5],kb:'f',H:[174,40],eb:'d'})+arr(150,100,150,70)),
 wrap(2,ground+rect(40,0,50,6,3)+fig({P:[130,22],S:[170,32],K:[100,5],A:[66,5],kb:'f',H:[190,5],E:[188,22]})+arr(120,70,150,50))];
// ---------- top-down views (pallof, bandER)
const body=`<ellipse cx="120" cy="112" rx="10" ry="6" fill="${PROP}" stroke="${OR}" stroke-width="2"/><line x1="98" y1="104" x2="142" y2="104" stroke="${OR}" stroke-width="7" stroke-linecap="round"/><circle cx="120" cy="104" r="9" fill="${BG}" stroke="${OR}" stroke-width="3"/><ellipse cx="108" cy="132" rx="6" ry="9" fill="${PROP}" stroke="${OR}" stroke-width="2"/><ellipse cx="132" cy="132" rx="6" ry="9" fill="${PROP}" stroke="${OR}" stroke-width="2"/>`;
const anch=`<rect x="214" y="82" width="12" height="30" rx="3" fill="${PROP}" stroke="${PS}" stroke-width="2"/>`;
const anchL=`<rect x="14" y="70" width="12" height="30" rx="3" fill="${PROP}" stroke="${PS}" stroke-width="2"/>`;
E.pallof=[wrap(1,body+anch+fig({top:'pal',hx:120,hy:48})+arr(120,60,120,82)),wrap(2,body+anch+fig({top:'pal',hx:120,hy:86})+arr(120,84,120,62))];
E.bandER=[wrap(1,body+anchL+fig({top:'ber',tx:184,ty:74})+arr(150,76,176,66))];
E.wallslide=[wrap(1,ground+`<line x1="176" y1="${G}" x2="176" y2="6" stroke="${PS}" stroke-width="4"/>`+fig({P:[150,64],S:[152,106],A:[150,0],H:[174,128],E:[174,106],kb:'f',H2:[174,124],E2:[174,104]})+arr(190,60,190,120))];

// ---------- keyframes for animation (id -> [[stepIndex, pose], ...]); default is one keyframe per step
const X={};
const bp=(id,i)=>STEPS[id][i].pose, ov=(p,o)=>Object.assign({},p,o);
{const b=bp('eccheel',0);X.eccheel=[[0,b],[0,ov(b,{P:[100,92],S:[100,134],A:[100,36],A2:[96,34]})],[0,b]];}
{const b=bp('copenhagen',0);X.copenhagen=[[0,ov(b,{P:[120,26],S:[66,30],A:[176,14]})],[0,b],[0,ov(b,{P:[120,26],S:[66,30],A:[176,14]})]];}
{const b=bp('sidebridge',0);X.sidebridge=[[0,ov(b,{P:[126,6],S:[80,34]})],[0,b],[0,ov(b,{P:[126,6],S:[80,34]})]];}
{const b=bp('wallslide',0);X.wallslide=[[0,ov(b,{H:[174,84],E:[170,92],H2:[174,80],E2:[170,88]})],[0,b],[0,ov(b,{H:[174,84],E:[170,92],H2:[174,80],E2:[170,88]})]];}
{const b=bp('bandER',0);X.bandER=[[0,ov(b,{tx:146,ty:56})],[0,b],[0,ov(b,{tx:146,ty:56})]];}
{const b=bp('ankleabc',0);const a=(x,h)=>ov(b,{A:[x,h],T:[x+8,h+8]});X.ankleabc=[[0,a(176,50)],[0,a(184,42)],[0,a(176,36)],[0,a(168,44)],[0,a(176,50)]];}
const S0=(id,i)=>STEPS[id][i].pose;
const START={quadset:()=>S0('quadset',2),bridge:()=>S0('bridge',2),stepdown:()=>S0('stepdown',2),
 slbalance:()=>ov(S0('slbalance',0),{A2:[112,0]}),landing:()=>ov(S0('landing',1),{P:[104,62],S:[108,104],A:[112,0],A2:[124,0],H:[128,64]}),
 hopstab:()=>S0('hopstab',2),calfraise:()=>S0('calfraise',1),adsqueeze:()=>S0('adsqueeze',2),
 deadbug:()=>ov(S0('deadbug',0),{H:[108,52],E:[108,30],A2:[182,40],K2:[150,40],T2:[190,40]}),
 pallof:()=>S0('pallof',1),nordic:()=>ov(S0('nordic',0),{P:[100,36],S:[100,78],H:[104,40],E:[104,58]}),
 hipflexor:()=>ov(S0('hipflexor',0),{P:[104,34],S:[104,76]}),
 birddog:()=>ov(S0('birddog',0),{H:[134,4],E:[132,24],A2:[56,4],K2:[84,4]}),
 isomknee:()=>S0('isomknee',1),sldeadlift:()=>S0('sldeadlift',1),bandeversion:()=>S0('bandeversion',1)};
for(const k in STEPS){ if(!X[k]){ X[k]=STEPS[k].map((r,i)=>[i,r.pose]); if(START[k])X[k].unshift([-1,START[k]()]); } }
window.EXIMG=E;window.EXSTEPS=STEPS;window.EXKEYS=X;window.EXFRAME=function(id,step,pose){var r=STEPS[id][step];return compose(r.n,r.inner.split(MARK).join(realFig(pose)))};
})();
