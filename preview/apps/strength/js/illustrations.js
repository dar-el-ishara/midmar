// رسوم توضيحية أصلية مرسومة خصيصاً لهذا التطبيق (أنماط حركية تخطيطية) — ترخيص: الملكية العامة CC0
// Self-drawn schematic movement-pattern illustrations, original artwork for this app, released under CC0.
window.ILLS = (function(){
const W = (inner)=>`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const H = (x,y)=>`<circle cx="${x}" cy="${y}" r="5"/>`;
return {
// قرفصاء: وضع نزول مع ذراعين أمامياً
squat: W(`${H(32,13)}<path d="M32 19v15"/><path d="M32 34 22 43l3 13"/><path d="M32 34l8 9-1 13"/><path d="M32 22l12 6"/><path d="M32 22l-11 8"/>`),
// مفصلة: ظهر مستقيم مائل من الورك
hinge: W(`${H(45,25)}<path d="M41 29 24 39"/><path d="M24 39l3 19"/><path d="M24 39l-5 18"/><path d="M39 31l-7 16"/><path d="M39 31l9 14"/>`),
// طعن: خطوة أمامية وركبة خلفية قرب الأرض
lunge: W(`${H(29,13)}<path d="M29 19v17"/><path d="M29 36l11 9v13"/><path d="M29 36l-9 9-6 11"/><path d="M29 22l-8 11"/><path d="M29 22l9 10"/>`),
// دفع: وضع ضغط جانبي
push: W(`${H(13,38)}<path d="M18 41l27 5"/><path d="M22 43l-2 15"/><path d="M45 48l12 3"/><path d="M57 51l1 7"/>`),
// سحب: تجديف منحني الظهر مستقيم
pull: W(`${H(41,22)}<path d="M37 26 20 37"/><path d="M20 37l2 21"/><path d="M20 37l-6 19"/><path d="M35 28l-9 15 8-1"/>`),
// حمل: مشي أمامي بثقلين على الجانبين
carry: W(`${H(32,11)}<path d="M32 17v20"/><path d="M32 19l-7 20"/><path d="M32 19l7 20"/><path d="M25 39h8v10h-8z"/><path d="M31 39h8v10h-8z" transform="translate(8 0)"/><path d="M32 37l-5 21"/><path d="M32 37l5 21"/>`),
// جذع: بلانك جانبي على الساعد
core: W(`${H(15,34)}<path d="M20 37l29 4"/><path d="M25 39l-3 17"/><path d="M25 39h7"/><path d="M49 41l7 15"/>`),
// قفز: جسم في الهواء بذراعين مرفوعتين
jump: W(`${H(32,15)}<path d="M32 21v14"/><path d="M32 23l-10-9"/><path d="M32 23l10-9"/><path d="M32 35l-6 9 2 7"/><path d="M32 35l6 9-2 7"/>`),
// عدو: وضع انطلاق بميل أمامي
sprint: W(`${H(39,11)}<path d="M36 17l-6 16"/><path d="M30 33l12 8 2 14"/><path d="M30 33l-12 6-6 12"/><path d="M35 19l-11 8"/><path d="M35 19l10 5"/>`),
// قطع: ميل جانبي وقدم زرع مع سهم اتجاه
cut: W(`${H(25,13)}<path d="M26 19l6 15"/><path d="M32 34l9 13 1 12"/><path d="M32 34l-10 9-4 10"/><path d="M27 21l-11 8"/><path d="M27 21l9 4"/><path d="M47 21l9-9m0 0h-6m6 0v6"/>`),
// رشاقة: وضع استعداد مع أسهم اتجاهات
agility: W(`${H(32,15)}<path d="M32 21v16"/><path d="M32 37l-6 17"/><path d="M32 37l6 17"/><path d="M32 23l-12 6"/><path d="M32 23l12 6"/><path d="M9 12l7 5m-7-5v5m0-5h5"/><path d="M55 12l-7 5m7-5v5m0-5h-5"/>`),
// جري: خطوة معتدلة منتصبة
run: W(`${H(35,11)}<path d="M34 17v16"/><path d="M34 33l7 12 4 11"/><path d="M34 33l-8 10-2 12"/><path d="M34 19l-8 8 2 6"/><path d="M34 19l8 6-2 6"/>`),
// لعبة: ركل كرة
game: W(`${H(28,11)}<path d="M28 17v16"/><path d="M28 33l10 11 9 3"/><path d="M28 33l-3 14v11"/><path d="M28 19l-8 8"/><path d="M28 19l9 5"/><circle cx="54" cy="53" r="4"/>`),
// توازن: وقوف على رجل واحدة
balance: W(`${H(32,11)}<path d="M32 17v20"/><path d="M32 37v21"/><path d="M32 37l-10 7 2 8"/><path d="M32 19l-14 3"/><path d="M32 19l14 3"/>`),
// حركية: إطالة طعن عميق
mob: W(`${H(25,17)}<path d="M26 23l4 16"/><path d="M30 39l12 8v12"/><path d="M30 39l-14 10-6 9"/><path d="M27 25l11 7"/><path d="M27 25l-9 9"/>`),
// سمانة: وقوف على المشطين
calf: W(`${H(32,10)}<path d="M32 16v20"/><path d="M32 36l-1 16 3 6"/><path d="M32 36l3 15 2 7"/><path d="M32 18l-6 15"/><path d="M32 18l6 15"/>`),
// نوردك: راكع مائل للأمام
nordic: W(`${H(45,20)}<path d="M41 25 25 52"/><path d="M25 52l-14 5"/><path d="M25 52l-10-4"/><path d="M39 28l8 11"/><path d="M39 28l-3 14"/>`)
};
})();

// ===== رسوم الخطوات المرقمة: هياكل عظمية تخطيطية مولّدة من زوايا المفاصل (رُسمت خصيصاً لهذا التطبيق، CC0) =====
// الرسم يوضح الوضعيات الأساسية لنمط الحركة، والنص المكتوب هو المرجع في التفاصيل.
window.POSES=(function(){
const S={t:0,ua:0,fa:0,tn:0,sn:0};
const P=(o)=>Object.assign({},S,o);
const stand=P({ua:8,fa:15});
return {
squat:[stand,P({t:25,ua:60,fa:75,tn:55,sn:-15}),P({t:40,ua:85,fa:90,tn:85,sn:-5})],
hinge:[stand,P({t:40,ua:5,fa:5,tn:14,sn:-4}),P({t:75,ua:5,fa:5,tn:12,sn:-3})],
lunge:[stand,P({tn:50,sn:5,tf:-25,sf:-30,ua:20,fa:30}),P({tn:88,sn:0,tf:-12,sf:-85,ua:20,fa:30})],
push:[P({t:66,tn:-66,sn:-66}),P({t:73,tn:-73,sn:-73,ua:-45,fa:0}),P({t:79,tn:-79,sn:-79,ua:-90,fa:0})],
pull:[P({t:55,tn:14,sn:-4,ua:5,fa:3}),P({t:55,tn:14,sn:-4,ua:-35,fa:4}),P({t:55,tn:14,sn:-4,ua:-75,fa:0})],
carry:[P({tn:0,sn:0}),P({tn:22,sn:6,tf:-20,sf:-26}),P({tn:-20,sn:-26,tf:22,sf:6})],
core:[P({t:78,tn:-78,sn:-78,ua:0,fa:90}),P({t:78,tn:-78,sn:-78,ua:0,fa:90,tf:-100,sf:-100}),P({t:78,tn:-78,sn:-78,ua:0,fa:90,ua2:80,fa2:90})],
jump:[P({t:35,ua:-50,fa:-40,tn:60,sn:-25}),P({t:0,ua:160,fa:170,tn:5,sn:-5,lift:9}),P({t:30,ua:40,fa:60,tn:50,sn:-20})],
sprint:[P({t:50,tn:45,sn:-35,tf:-20,sf:-50,ua:-30,fa:0,ua2:60,fa2:140}),P({t:35,tn:85,sn:10,tf:-35,sf:-70,ua:70,fa:150,ua2:-50,fa2:-10,lift:8}),P({t:10,tn:60,sn:-10,tf:-45,sf:-85,ua:-40,fa:-10,ua2:60,fa2:140,lift:8})],
cut:[P({t:10,tn:50,sn:-10,tf:-30,sf:-60,ua:-35,fa:-10,ua2:55,fa2:130,lift:4}),P({t:30,tn:50,sn:-35,tf:-5,sf:-10,ua:40,fa:70}),P({t:20,tn:30,sn:-40,tf:-50,sf:-85,ua:50,fa:90,lift:5})],
agility:[P({t:20,tn:40,sn:-30,ua:50,fa:90}),P({t:15,tn:25,sn:-15,tf:-25,sf:-15,ua:50,fa:90}),P({t:20,tn:40,sn:-30,ua:50,fa:90})],
run:[P({t:10,tn:50,sn:-10,tf:-25,sf:-60,ua:-45,fa:-20,ua2:50,fa2:120,lift:4}),P({t:8,tn:5,sn:-5,tf:-5,sf:-60,ua:0,fa:90,lift:0}),P({t:10,tn:-25,sn:-60,tf:50,sf:-10,ua:50,fa:120,ua2:-45,fa2:-20,lift:4})],
game:[P({t:20,tn:35,sn:-25,ua:45,fa:80}),P({t:10,tn:50,sn:-10,tf:-30,sf:-60,ua:-40,fa:-10,ua2:50,fa2:130,lift:4}),P({t:-5,tn:5,sn:0,tf:75,sf:80,ua:60,fa:60,ua2:-40,fa2:-40})],
balance:[stand,P({ua:50,fa:50,tf:85,sf:0}),P({ua:85,fa:85,tf:85,sf:5})],
mob:[stand,P({tn:88,sn:0,tf:-12,sf:-85,ua:20,fa:30}),P({tn:88,sn:0,tf:-12,sf:-85,ua:170,fa:175})],
calf:[stand,P({lift:5,foot:[3,4.5]}),P({lift:5,foot:[3,4.5],ua:80,fa:85})],
nordic:[P({tn:0,sn:-90,t:0,ua:10,fa:30}),P({tn:0,sn:-90,t:45,ua:70,fa:80}),P({tn:0,sn:-90,t:80,ua:90,fa:90})]
};})();
window.ARNUM=["","1","2","3","4"];
window.stepsFig=function(p,dxo,mode){
 const r=d=>d*Math.PI/180,v=(a,l)=>[l*Math.sin(r(a)),l*Math.cos(r(a))];
 const hip=[0,0],tv=v(p.t,22),neck=[tv[0],-tv[1]],sh=[tv[0]*.92,-tv[1]*.92],head=[neck[0]+tv[0]*.27,neck[1]-tv[1]*.27];
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const arm=(ua,fa)=>{const e=add(sh,v(ua,11));return [sh,e,add(e,v(fa,10))]};
 const leg=(a,b)=>{const k=add(hip,v(a,15));const an=add(k,v(b,15));const f=p.foot||[5,0];return [hip,k,an,add(an,f)]};
 const tf=p.tf==null?p.tn:p.tf,sf=p.sf==null?p.sn:p.sf;
 const A1=arm(p.ua,p.fa),A2=arm(p.ua2==null?p.ua:p.ua2,p.fa2==null?p.fa:p.fa2),L1=leg(p.tn,p.sn),L2=leg(tf,sf);
 const all=[].concat(A1,A2,L1,L2,[hip,neck,head]);
 let minX=1e9,maxX=-1e9,maxY=-1e9;all.forEach(q=>{minX=Math.min(minX,q[0]);maxX=Math.max(maxX,q[0]);maxY=Math.max(maxY,q[1])});
 if(mode==='b')return [minX,maxX];const lift=p.lift||0,dx=dxo==null?40-(minX+maxX)/2:dxo,dy=80-maxY-lift;
 const pt=q=>(q[0]+dx).toFixed(1)+","+(q[1]+dy).toFixed(1);
 const pl=(a,c,w)=>`<polyline points="${a.map(pt).join(" ")}" stroke="${c}" stroke-width="${w}"/>`;
 const hd=[head[0]+dx,head[1]+dy];
 return `<svg viewBox="0 0 80 90" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="81.5" x2="76" y2="81.5" stroke="#3A2A2A" stroke-width="1.5"/>${lift?`<ellipse cx="40" cy="83" rx="${10-lift*.2}" ry="1.2" fill="#3A2A2A" stroke="none"/>`:""}${pl(L2,"#9A3412",3)}${pl(A2,"#9A3412",3)}${pl([hip,neck],"#F59E0B",4)}${pl(L1,"#FB923C",3.4)}${pl(A1,"#FB923C",3.4)}<circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="5.2" stroke="#EF4444" stroke-width="2.4" fill="#1A0F0F"/></svg>`;
};
window.stepsHtml=function(e,esc){
 const po=(window.POSES||{})[e.pat];if(!po||!e.how)return "";
 let parts=e.how.split(/[،؛.]|\s+ثم\s+/).map(x=>x.trim()).filter(x=>x.length>3);
 if(!parts.length)return "";
 if(parts.length>3){const n=parts.length,g=[[],[],[]];parts.forEach((x,i)=>g[Math.min(2,Math.floor(i*3/n))].push(x));parts=g.map(a=>a.join("، "))}
 const idx=parts.length==1?[2]:parts.length==2?[0,2]:[0,1,2];
 return `<div class="steps"><h3>حركة الأداء خطوة بخطوة</h3><div class="anim" data-pat="${esc(e.pat)}" data-idx="${idx.join(",")}"><div class="afig"></div><div class="actl"><button type="button" class="abtn" aria-label="تشغيل أو إيقاف">⏸ إيقاف</button>${e.vid?`<a class="abtn vb" href="https://www.youtube.com/watch?v=${esc(e.vid)}">▶ فيديو (يوتيوب)</a>`:""}</div></div><h3>خطوات الأداء مصوّرة</h3>`+parts.map((t,i)=>`<div class="stp" data-s="${i}"><div class="fig">${window.stepsFig(po[idx[i]])}<span class="nb">${ARNUM[i+1]}</span></div><p>${esc(t)}</p></div>`).join("")+`</div>`;
};

// ===== محرك الحركة: استيفاء زوايا المفاصل بين الوضعيات بسلاسة (SVG + requestAnimationFrame، يعمل دون اتصال) =====
(function(){
const D={t:0,ua:0,fa:0,tn:0,sn:0},KEYS=["t","ua","fa","tn","sn","tf","sf","ua2","fa2","lift"];
const norm=p=>{const q=Object.assign({},D,p);if(q.tf==null)q.tf=q.tn;if(q.sf==null)q.sf=q.sn;if(q.ua2==null)q.ua2=q.ua;if(q.fa2==null)q.fa2=q.fa;q.lift=q.lift||0;q.foot=q.foot||[5,0];return q};
const mix=(a,b,k)=>{const o={foot:[a.foot[0]+(b.foot[0]-a.foot[0])*k,a.foot[1]+(b.foot[1]-a.foot[1])*k]};KEYS.forEach(n=>o[n]=a[n]+(b[n]-a[n])*k);return o};
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const H=350,M=1000;
function start(el){
 if(el._on)return;el._on=true;
 const po=(window.POSES||{})[el.dataset.pat];if(!po)return;
 const P=po.map(norm),idx=el.dataset.idx.split(",").map(Number),three=idx.length>=3;
 const path=three?[0,1,2,1]:[0,2],cyc=path.length*(H+M);
 let dx=0;{let a=1e9,b=-1e9;P.forEach(q=>{const r=window.stepsFig(q,null,'b');a=Math.min(a,r[0]);b=Math.max(b,r[1])});dx=40-(a+b)/2}
 const fig=el.querySelector(".afig"),btn=el.querySelector("button"),rows=[...el.parentNode.querySelectorAll(".stp")];
 const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 let playing=!reduce,t0=performance.now(),off=0,last=-1;
 const lbl=()=>{btn.textContent=playing?"⏸ إيقاف":"▶ تشغيل"};lbl();
 btn.onclick=()=>{if(playing){playing=false;off=(performance.now()-t0+off)}else{playing=true;t0=performance.now()}lbl()};
 const frame=(now)=>{
  if(!el.isConnected)return;
  const T=((playing?(now-t0+off):off)%cyc+cyc)%cyc,n=Math.floor(T/(H+M)),r=T-n*(H+M);
  const a=path[n],b=path[(n+1)%path.length],k=r<H?0:ease((r-H)/M);
  const pose=mix(P[a],P[b],k),u=a+(b-a)*k;
  fig.innerHTML=window.stepsFig(pose,dx);
  let bi=0,bd=1e9;idx.forEach((v,i)=>{const d=Math.abs(u-v);if(d<bd){bd=d;bi=i}});
  if(bi!==last){last=bi;rows.forEach((x,i)=>x.classList.toggle("on",i===bi))}
  requestAnimationFrame(frame)};
 requestAnimationFrame(frame);
}
window.poseMix=(a,b,k)=>mix(norm(a),norm(b),k);
window.animInit=function(){document.querySelectorAll(".anim").forEach(start)};
})();
