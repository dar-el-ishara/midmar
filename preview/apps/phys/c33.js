/* c33: animated step-by-step exercise player for the 11 field tests. Pure SVG + JS, offline, no external files. */
(function(){
const O="#F07827",R="#F07827",R2="#FF8C3A",Y="#D9A24A",W="#FFFFFF",M="#AAAAAA",BG="#171717",LN="#303030",GR=150;
const AR="٠١٢٣٤٥٦٧٨٩",ar=n=>String(Math.round(n)).replace(/\d/g,d=>String.fromCharCode(1632 + (+d)));
const rad=d=>d*Math.PI/180,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,lerp=(a,b,u)=>a+(b-a)*u;
const sk=(c,w)=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const P=(x0,y0,a,l)=>[x0+l*Math.sin(rad(a)),y0+l*Math.cos(rad(a))];
// articulated figure: o={x,gy,dir,lean,hipH,legs:[[th,be],[th,be]],arms:[[sh,el],[sh,el]],head}
function fig(o){const dir=o.dir||1,lean=o.lean||0,hipH=o.hipH==null?40:o.hipH,hx=0,hy=-hipH;
 const sx=hx+28*Math.sin(rad(lean)),sy=hy-28*Math.cos(rad(lean)),hd=[sx+11*Math.sin(rad(lean+(o.head||0))),sy-11*Math.cos(rad(lean+(o.head||0)))];
 const L=(l,c)=>{const k=P(hx,hy,l[0],20),f=P(k[0],k[1],l[0]-l[1],20);return `<path ${sk(c,6.5)} d="M${hx} ${hy}L${k[0].toFixed(1)} ${k[1].toFixed(1)}L${f[0].toFixed(1)} ${f[1].toFixed(1)}"/>`};
 const A=(a,c)=>{const e=P(sx,sy,a[0],15),h=P(e[0],e[1],a[0]+a[1],14);return `<path ${sk(c,5.5)} d="M${sx.toFixed(1)} ${sy.toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}L${h[0].toFixed(1)} ${h[1].toFixed(1)}"/>`};
 const lg=o.legs||[[0,0],[0,0]],ar2=o.arms||[[0,0],[0,0]];
 return `<g transform="translate(${o.x.toFixed(1)} ${o.gy}) scale(${dir} 1)">${L(lg[1],R2)}${A(ar2[1],R2)}<path ${sk(O,7.5)} d="M${hx} ${hy}L${sx.toFixed(1)} ${sy.toFixed(1)}"/><circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="8.5" fill="${O}"/>${L(lg[0],O)}${A(ar2[0],O)}</g>`}
function runPose(T,amp,x,dir,sp){const f=T*(sp||9),s=Math.sin(f),c=Math.cos(f),s2=Math.sin(f+Math.PI),c2=Math.cos(f+Math.PI);
 const leg=(s,c)=>[amp*40*s,amp*(14+58*Math.max(0,c))];
 return {x,gy:GR,dir,lean:amp*14,hipH:40-amp*3+Math.abs(c)*2*amp,legs:[leg(s,c),leg(s2,c2)],arms:[[-amp*38*s,60+amp*20],[-amp*38*s2,60+amp*20]]}}
const standPose=(x,dir,T)=>({x,gy:GR,dir,lean:0,hipH:41+Math.sin(T*3)*.6,legs:[[3,0],[-3,0]],arms:[[4,6],[-4,6]]});
const ground=(off)=>{let s=`<path d="M0 ${GR} L360 ${GR}" ${sk(M,2.5)}/>`;for(let i=-1;i<13;i++){const x=((i*32-off)%384+384)%384-12;s+=`<path d="M${x} ${GR+6}l-5 8" ${sk(LN,2.5)}/>`}return s};
const flat=()=>`<path d="M0 ${GR} L360 ${GR}" ${sk(M,2.5)}/>`;
function clock(x,y,r,turns){const a=rad(turns*360-90);return `<circle cx="${x}" cy="${y}" r="${r}" ${sk(Y,3)}/><path d="M${x} ${y}L${x+Math.cos(a)*(r-4)} ${y+Math.sin(a)*(r-4)}" ${sk(Y,3)}/><circle cx="${x}" cy="${y}" r="2.5" fill="${Y}"/>`}
const tx=(x,y,t,s,c,a)=>`<text x="${x}" y="${y}" text-anchor="${a||"middle"}" font-size="${s||15}" font-weight="700" fill="${c||Y}">${t}</text>`;
const bar=(x,y,w,u,c)=>`<rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="${LN}"/><rect x="${x}" y="${y}" width="${Math.max(0,w*cl(u,0,1))}" height="7" rx="3.5" fill="${c||O}"/>`;
const cone=(x,y,s)=>{s=s||1;return `<path d="M${x-7*s} ${y}L${x} ${y-17*s}L${x+7*s} ${y}Z" fill="${R}"/><rect x="${x-9*s}" y="${y}" width="${18*s}" height="3" rx="1.5" fill="${Y}"/>`};
const vline=(x,c)=>`<path d="M${x} ${GR-62}L${x} ${GR+4}" ${sk(c||R,4)}/>`;
const clip=(x,y,lines,sc)=>`<g transform="translate(${x} ${y}) scale(${sc==null?1:sc})"><rect x="-27" y="-32" width="54" height="64" rx="6" fill="${BG}" stroke="${Y}" stroke-width="3"/><rect x="-10" y="-37" width="20" height="9" rx="3" fill="${Y}"/>${lines}</g>`;
const heart=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14C-24 -2 -12 -18 0 -6C12 -18 24 -2 0 14Z" fill="${c||R}"/></g>`;
const ecg=(x,y,T,sp)=>{let d="";const w=100;for(let i=0;i<=w;i+=2){const ph=((i/w*2.2)-(T*sp))%1,p=(ph+1)%1;let v=0;if(p>.42&&p<.48)v=-18;else if(p>.48&&p<.54)v=14;else if(p>.54&&p<.6)v=-4;else if(p>.7&&p<.8)v=-5;d+=(i?"L":"M")+(x-50+i)+" "+(y+v)}return `<path d="${d}" ${sk(W,2.4)}/>`};
function bike(cx,gy,crank,ride){const wr=22,x1=cx-34,x2=cx+34,wy=gy-wr;let s="";
 for(const x of [x1,x2]){s+=`<circle cx="${x}" cy="${wy}" r="${wr}" ${sk(M,3.5)}/>`;for(let k=0;k<4;k++){const a=crank*.9+k*Math.PI/2;s+=`<path d="M${x} ${wy}L${x+Math.cos(a)*wr} ${wy+Math.sin(a)*wr}" ${sk(LN,1.6)}/>`}}
 const bx=cx-6,by=wy+2;s+=`<path d="M${x1} ${wy}L${bx} ${by}L${cx+14} ${wy-26}L${x2-4} ${wy-26}L${x2} ${wy}M${bx} ${by}L${cx-12} ${wy-26}L${cx+14} ${wy-26}" ${sk(O,4)}/><path d="M${cx-12} ${wy-26}l-4 -4h12" ${sk(O,4)}/><path d="M${x2-4} ${wy-26}l-3 -10h10" ${sk(O,4)}/>`;
 const hipX=cx-10,hipY=wy-44,pr=11;const pedal=(a)=>[bx+Math.cos(a)*pr,by+Math.sin(a)*pr];
 const ik=(p)=>{const dx=p[0]-hipX,dy=p[1]-hipY,d=Math.min(Math.hypot(dx,dy),38.5),a=Math.atan2(dy,dx),b=Math.acos(cl((d*d)/(2*d*20),-1,1)),k=[hipX+20*Math.cos(a-b),hipY+20*Math.sin(a-b)];return k};
 const pa=pedal(crank),pb=pedal(crank+Math.PI),ka=ik(pa),kb=ik(pb);
 s+=`<path d="M${hipX} ${hipY}L${kb[0]} ${kb[1]}L${pb[0]} ${pb[1]}" ${sk(R2,6.5)}/><path d="M${hipX} ${hipY}L${cx+12} ${wy-72}" ${sk(O,7.5)}/><circle cx="${cx+19}" cy="${wy-82}" r="8.5" fill="${O}"/><path d="M${cx+12} ${wy-70}L${x2-4} ${wy-38}" ${sk(O,5.5)}/><path d="M${hipX} ${hipY}L${ka[0]} ${ka[1]}L${pa[0]} ${pa[1]}" ${sk(O,6.5)}/>`;
 return s}
// ---- scenes ----
const jog=(u,T,amp,sp,x0,x1,dir)=>fig(runPose(T,amp,lerp(x0,x1,u),dir||-1,sp));
const S={};
const capRun=["إحماء 10 دقائق قبل الاختبار"];
S.cooper=[
 {c:"إحماء 10 دقائق قبل الاختبار",d:4500,f:(u,T)=>ground(T*60)+jog(0,T,.55,6,180,180,-1)+clock(300,40,20,u)+tx(300,80,"10 د",14)+bar(40,24,200,u)},
 {c:"يجري اللاعب أبعد مسافة ممكنة في 12 دقيقة",d:6000,f:(u,T)=>ground(T*190)+jog(0,T,1,10,180,180,-1)+clock(300,40,20,u*1)+tx(300,80,ar(u*12)+" د من 12",12)+bar(40,24,200,u,R)+tx(140,16,"أبعد مسافة ممكنة",12,W)},
 {c:"تُسجَّل المسافة لأقرب 10 م",d:4500,f:(u,T)=>{const sl=ease(cl(u*2,0,1)),sp=1-ease(cl(u*3,0,1));return ground(T*60*sp)+fig(u<.35?runPose(T,.5*sp,160,-1,6):standPose(160,-1,T))+clip(lerp(420,285,sl),70,`<path d="M-15 -14H15M-15 -4H15M-15 6H5" ${sk(M,2.5)}/>`+tx(0,26,"م",15))+tx(285,128,"لأقرب 10 م",12,W)}}];
S.sixmin=[
 {c:"إحماء قبل الاختبار",d:4000,f:(u,T)=>ground(T*60)+jog(0,T,.55,6,180,180,-1)+clock(300,40,20,u)},
 {c:"أقصى مسافة ممكنة في 6 دقائق",d:6000,f:(u,T)=>ground(T*190)+jog(0,T,1,10,180,180,-1)+clock(300,40,20,u)+tx(300,80,ar(u*6)+" د من 6",12)+bar(40,24,200,u,R)},
 {c:"تُسجَّل المسافة المقطوعة",d:4500,f:(u,T)=>{const sl=ease(cl(u*2,0,1)),sp=1-ease(cl(u*3,0,1));return ground(T*60*sp)+fig(u<.35?runPose(T,.5*sp,160,-1,6):standPose(160,-1,T))+clip(lerp(420,285,sl),70,`<path d="M-15 -14H15M-15 -4H15M-15 6H5" ${sk(M,2.5)}/>`+tx(0,26,"م",15))}}];
const XA=70,XB=290;
const shuttle=(pos,T,amp,dir)=>fig(runPose(T,amp,pos,dir,11));
const tri=(p)=>{p=((p%2)+2)%2;return p<1?p:2-p}; // 0..1..0
function shut(u,T,rounds,speedUp,extra){const ph=speedUp?(u*u*rounds*.9+u*rounds*.4):u*rounds;const t=tri(ph),pos=lerp(XA,XB,t),dir=(((ph%2)+2)%2)<1?-1:1;
 const beep=Math.abs(Math.sin(ph*Math.PI*1))<.12;
 return flat()+vline(XA)+vline(XB)+`<path d="M${XA} 40L${XB} 40" ${sk(Y,2)} stroke-dasharray="5 5"/>`+tx(180,26,"20 م",14)+shuttle(pos,T,1,-dir)+(beep?`<path d="M170 60q10 -12 20 0M162 54q18 -20 36 0" ${sk(Y,3)}/>`:"")+(extra||"")}
S.beep=[
 {c:"مسافة 20 م بين خطين محددين",d:4500,f:(u,T)=>{const a=ease(cl(u*2,0,1));return flat()+`<path d="M${XA} ${GR-62}L${XA} ${lerp(GR-62,GR+4,a)}" ${sk(R,4)}/><path d="M${XB} ${GR-62}L${XB} ${lerp(GR-62,GR+4,a)}" ${sk(R,4)}/>`+(u>.4?`<path d="M${XA+4} 100L${lerp(XA+4,XB-4,ease(cl((u-.4)*2,0,1)))} 100" ${sk(Y,3)}/>`+tx(180,90,"20 م",16):"")+fig(standPose(XA+22,-1,T))}},
 {c:"يجري ذهاباً وإياباً مع الإشارة الصوتية",d:7000,f:(u,T)=>shut(u,T,3,false)},
 {c:"تزداد السرعة كل دقيقة",d:7000,f:(u,T)=>shut(u,T,5,true,tx(40,24,"المستوى "+ar(1+Math.floor(u*3)),13,Y,"start")+bar(40,34,90,u,R))},
 {c:"ينتهي عند فشل اللحاق بإشارتين متتاليتين",d:6500,f:(u,T)=>{const run=u<.55;const t=tri(u*3.2),pos=run?lerp(XA,XB,t):lerp(XA,XB,tri(.55*3.2));let f=flat()+vline(XA)+vline(XB);
   if(run)f+=shuttle(pos,T,1,-1);else f+=fig({...standPose(pos,-1,T),lean:12,head:20,hipH:39});
   const x1=u>.62,x2=u>.8;if(x1)f+=`<path d="M150 50l18 18m0 -18l-18 18" ${sk(R,5)}/>`;if(x2)f+=`<path d="M192 50l18 18m0 -18l-18 18" ${sk(R,5)}/>`;return f}}];
S.yoyo=[
 {c:"مكوك 2×20 م بين الخطين",d:6000,f:(u,T)=>shut(u,T,2,false)},
 {c:"السرعة تزداد مع الإشارة",d:6500,f:(u,T)=>shut(u,T,5,true,bar(40,26,90,u,R)+tx(40,18,"أسرع",12,Y,"start"))},
 {c:"10 ثوانٍ جري خفيف للتعافي (5 م)",d:6000,f:(u,T)=>{const t=tri(u*5),x=lerp(XB-40,XB+0,t);return flat()+vline(XB-60,R)+cone(XB-6,GR)+cone(XB+30,GR)+`<path d="M${XB+6} ${GR-28}L${XB+40} ${GR-28}" ${sk(Y,2)}/>`+tx(XB+23,GR-34,"5 م",12)+fig(runPose(T,.4,lerp(XB-26,XB+2,t),t>.99?1:-1,6))+clock(70,52,20,u)+tx(70,92,ar(10-u*10)+" ث",14)}},
 {c:"ينتهي بعد فشل التمرير مرتين",d:6000,f:(u,T)=>{const run=u<.5,t=tri(u*3),pos=run?lerp(XA,XB,t):lerp(XA,XB,tri(1.5));let f=flat()+vline(XA)+vline(XB);f+=run?shuttle(pos,T,1,-1):fig({...standPose(pos,-1,T),lean:12,head:20});
   if(u>.58)f+=`<path d="M150 50l18 18m0 -18l-18 18" ${sk(R,5)}/>`;if(u>.78)f+=`<path d="M192 50l18 18m0 -18l-18 18" ${sk(R,5)}/>`;return f}}];
const bikeScene=(u,T,spd,extra)=>`<path d="M20 ${GR} L340 ${GR}" ${sk(M,2.5)}/>`+bike(150,GR,T*spd,1)+extra;
S.wingate=[
 {c:"إحماء على الدراجة",d:5000,f:(u,T)=>bikeScene(u,T,4,clock(300,40,20,u)+tx(300,80,"إحماء",13))},
 {c:"30 ثانية جهد أقصى بحمل ثابت",d:7000,f:(u,T)=>bikeScene(u,T,16,clock(300,40,20,u)+tx(300,80,ar(30-u*30)+" ث",14)+`<path d="M238 ${GR-60}v14" ${sk(M,2)}/><rect x="226" y="${GR-46}" width="24" height="20" rx="4" fill="${R}"/>`+tx(238,GR-14,"حمل ثابت",12,W))},
 {c:"تُسجَّل الدورات كل 5 ثوانٍ",d:7000,f:(u,T)=>{let d="";for(let i=0;i<6;i++){const on=u*6>i;d+=`<rect x="${52+i*22}" y="24" width="16" height="${on?30:10}" rx="4" fill="${on?O:LN}"/>`}return bikeScene(u,T,16,d+tx(110,74,"كل 5 ث",13,W)+clip(300,60,`<path d="M-15 -12H15M-15 -2H15M-15 8H5" ${sk(M,2.5)}/>`,.9))}}];
S.rsa=[
 {c:"ثبّت بروتوكولاً واحداً (مثال: 6 عدوات × 30 م)",d:5000,f:(u,T)=>{const a=ease(cl(u*2,0,1));let d="";for(let i=0;i<6;i++)d+=`<circle cx="${150+i*30}" cy="100" r="9" fill="${a*6>i?O:LN}"/>`;return flat()+clip(70,80,tx(0,6,"6×30",15),1.15)+d+tx(210,70,"6 عدوات × 30 م",14,W)+fig(standPose(300,-1,T))}},
 {c:"عدو أقصى لمسافة 30 م",d:5000,f:(u,T)=>{const x=lerp(300,60,ease(u));return flat()+vline(300,Y)+vline(60,R)+`<path d="M62 40L298 40" ${sk(Y,2)} stroke-dasharray="5 5"/>`+tx(180,32,"30 م",14)+fig(runPose(T,1.05,x,-1,13))}},
 {c:"راحة قصيرة بين العدوات",d:5000,f:(u,T)=>flat()+fig({...standPose(150,-1,T),lean:10,head:14})+clock(280,50,20,u)+tx(280,90,"راحة",13)+tx(150,70,"…",24,W)},
 {c:"كرّر العدو حتى نهاية البروتوكول",d:9000,f:(u,T)=>{const n=Math.min(5,Math.floor(u*6)),w=(u*6)%1;const sprint=w<.55;const x=sprint?lerp(300,60,ease(w/.55)):60;let d="";for(let i=0;i<6;i++)d+=`<circle cx="${140+i*26}" cy="26" r="8" fill="${i<n||(i===n&&w>.5)?O:LN}"/>`;
   return flat()+vline(300,Y)+vline(60,R)+d+(sprint?fig(runPose(T,1.05,x,-1,13)):fig({...standPose(x,-1,T),lean:10,head:14}))+tx(180,60,ar(n+1)+" / 6",13,W)}}];
const lie=(T,x,y)=>{const br=Math.sin(T*2.2)*1.6;return `<rect x="${x-80}" y="${y+4}" width="170" height="14" rx="6" fill="${BG}" stroke="${M}" stroke-width="2.5"/><circle cx="${x-60}" cy="${y-8}" r="9" fill="${O}"/><path d="M${x-48} ${y-4}L${x+34} ${y-4}M${x+34} ${y-4}L${x+62} ${y-2}M${x-6} ${y-4}L${x+4} ${y+1}" ${sk(O,7)}/><ellipse cx="${x-20}" cy="${y-10-br}" rx="10" ry="${4+br*.6}" fill="${R2}"/>`};
S.rhr=[
 {c:"في الصباح بعد الاستيقاظ",d:5000,f:(u,T)=>{const sy=lerp(130,40,ease(u));return `<circle cx="300" cy="${sy}" r="18" fill="${Y}"/>`+Array.from({length:8},(_,i)=>{const a=i*Math.PI/4+T;return `<path d="M${300+Math.cos(a)*24} ${sy+Math.sin(a)*24}l${Math.cos(a)*8} ${Math.sin(a)*8}" ${sk(Y,3)}/>`}).join("")+flat()+lie(T,150,GR-24)+tx(80,30,"صباحاً",15)}},
 {c:"استلقِ بهدوء",d:5500,f:(u,T)=>flat()+lie(T,180,GR-24)+tx(180,60,"تنفّس هادئ",15,W)+bar(130,74,100,u)},
 {c:"قِس النبض",d:6000,f:(u,T)=>{const s=1+.18*Math.pow(Math.max(0,Math.sin(T*6)),6);return flat()+lie(T,130,GR-24)+heart(280,70,s*1.4)+ecg(280,118,T,.5)+tx(280,30,"نبض",13)}},
 {c:"كرّر عدة أيام وخذ القيمة المتوسطة",d:7000,f:(u,T)=>{const vals=[.62,.55,.6,.5,.57];let d="";const n=u*6;for(let i=0;i<5;i++){const h=60*vals[i]*cl(n-i,0,1);d+=`<rect x="${70+i*44}" y="${130-h}" width="26" height="${h}" rx="5" fill="${O}"/>`+tx(83+i*44,146,"يوم "+ar(i+1),10,M)}const a=cl(n-5,0,1);return `<path d="M50 130H290" ${sk(M,2)}/>`+d+(a>0?`<path d="M50 ${130-60*.57}H${lerp(50,290,a)}" ${sk(R,3)} stroke-dasharray="6 5"/>`+tx(318,96,"متوسط",12,Y):"")}}];
S.hrr=[
 {c:"جهد منتظم بنفس الشدة في كل مرة",d:6000,f:(u,T)=>ground(T*150)+fig(runPose(T,.9,170,-1,9.5))+heart(300,52,1+.2*Math.pow(Math.max(0,Math.sin(T*10)),4))+tx(300,90,"نبض عالٍ",12)},
 {c:"سجّل النبض عند الانتهاء",d:5500,f:(u,T)=>{const sp=1-ease(cl(u*3,0,1));return ground(T*80*sp)+(u<.4?fig(runPose(T,.7*sp,150,-1,9)):fig({...standPose(150,-1,T),lean:12,head:16}))+heart(290,50,1+.2*Math.pow(Math.max(0,Math.sin(T*10)),4))+(u>.5?clip(lerp(420,215,ease(cl((u-.5)*3,0,1))),100,tx(0,6,"نبض 1",12),.85):"")}},
 {c:"راحة دقيقة واحدة",d:6000,f:(u,T)=>{const rate=lerp(10,6,u);return flat()+fig({...standPose(150,-1,T),lean:5})+clock(290,50,22,u)+tx(290,92,"1 د",14)+heart(70,50,1+.15*Math.pow(Math.max(0,Math.sin(T*rate)),4))}},
 {c:"سجّل النبض بعد دقيقة راحة",d:5500,f:(u,T)=>flat()+fig(standPose(150,-1,T))+heart(70,50,1+.12*Math.pow(Math.max(0,Math.sin(T*6)),4))+clip(lerp(420,280,ease(cl(u*2,0,1))),80,tx(0,6,"نبض 2",12),.9)}];
S.sprint=[
 {c:"إحماء كامل قبل العدو",d:4500,f:(u,T)=>ground(T*70)+jog(0,T,.55,6,180,180,-1)+clock(300,40,20,u)},
 {c:"وقفة بدء ثابتة",d:5000,f:(u,T)=>{const b=Math.sin(T*4)*.8;return flat()+vline(120,Y)+fig({x:128,gy:GR,dir:-1,lean:52,hipH:30+b,head:-18,legs:[[40,60],[-30,40]],arms:[[10,0],[14,0]]})+tx(180,40,"جاهز",16,W)}},
 {c:"عدو أقصى عبر الخلايا الضوئية",d:5000,f:(u,T)=>{const x=lerp(300,60,ease(u)),fl=(a)=>a?`<circle cx="${a}" cy="${GR-62}" r="5" fill="${R}"/>`:"";const hit=(Math.abs(x-250)<12||Math.abs(x-110)<12);return flat()+vline(250,Y)+vline(110,Y)+`<path d="M250 ${GR-40}L110 ${GR-40}" ${sk(hit?R:LN,2)} stroke-dasharray="4 4"/>`+fig(runPose(T,1.1,x,-1,14))+tx(180,32,"بوابات التوقيت",13,W)}},
 {c:"راحة 2 إلى 3 دقائق، وأفضل محاولتين من ثلاث",d:7500,f:(u,T)=>{const n=u*3;let d="";for(let i=0;i<3;i++){const best=i!==1;d+=`<rect x="${130+i*50}" y="26" width="34" height="34" rx="6" fill="${n>i?(best?O:LN):BG}" stroke="${n>i?(best?Y:M):LN}" stroke-width="2.5"/>`+tx(147+i*50,50,ar(i+1),15,n>i?"#101826":M)}
   return flat()+fig({...standPose(100,-1,T),lean:8,head:12})+clock(300,100,18,u)+d+(u>.8?tx(215,84,"الأفضل: محاولتان",12,Y):"")}}];
const jumpPose=(u)=>{ // 0..1 cycle: stand, crouch, extend+air, land
 const k=[[0,0,0],[.25,1,0],[.4,.2,0],[.55,-.3,48],[.75,-.1,0],[.9,.6,0],[1,0,0]];let a=k[0],b=k[1];for(let i=0;i<k.length-1;i++)if(u>=k[i][0]&&u<=k[i+1][0]){a=k[i];b=k[i+1];break}
 const t=(u-a[0])/(b[0]-a[0]||1),cr=lerp(a[1],b[1],ease(cl(t,0,1))),air=lerp(a[2],b[2],ease(cl(t,0,1)));
 return {air,cr}};
const jumpFig=(x,u,arms)=>{const p=jumpPose(u),cr=p.cr,thigh=cr>0?cr*55:cr*8;return fig({x,gy:GR-p.air,dir:-1,lean:cr>0?cr*22:0,hipH:41-cr*14,legs:[[thigh,thigh*1.7],[thigh,thigh*1.7]].map(l=>cr>0?l:[l[0],Math.max(0,l[1])]),arms:arms||[[cr*-20,0],[cr*-20,0]]})};
S.jump=[
 {c:"اليدان على الخصر",d:4500,f:(u,T)=>flat()+fig({x:180,gy:GR,dir:-1,lean:0,hipH:41+Math.sin(T*3)*.5,legs:[[3,0],[-3,0]],arms:[[-35,-90],[35,-90]]})+tx(180,40,"اليدان على الخصر",15,W)},
 {c:"اقفز لأعلى بأقصى جهد",d:5000,f:(u,T)=>{const p=jumpPose(u);return flat()+jumpFig(180,u,[[-35,-90],[35,-90]]).replace("","")+`<ellipse cx="180" cy="${GR+4}" rx="${22-p.air*.2}" ry="4" fill="${LN}"/>`+(p.air>10?`<path d="M180 ${GR-p.air-70}l0 -14m-6 6l6 -6l6 6" ${sk(Y,3)}/>`:"")}},
 {c:"3 محاولات مع راحة بينها",d:9000,f:(u,T)=>{const n=Math.min(2,Math.floor(u*3)),w=(u*3)%1;const jumping=w<.6;let d="";for(let i=0;i<3;i++)d+=`<circle cx="${150+i*30}" cy="26" r="9" fill="${i<n||(i===n&&w>.55)?O:LN}"/>`;
   return flat()+(jumping?jumpFig(150,w/.6,[[-35,-90],[35,-90]]):fig(standPose(150,-1,T)))+d+(jumping?"":clock(290,60,18,(w-.6)/.4)+tx(290,98,"راحة",13))+tx(180,56,ar(n+1)+" / 3",13,W)}}];
S.agility=[
 {c:"اختر الاختبار الرسمي المطلوب",d:4500,f:(u,T)=>flat()+clip(120,80,tx(0,-12,"مخطط",13)+`<path d="M-13 22l13 -14l13 14" ${sk(R,2.5)}/>`,1.5)+fig(standPose(260,-1,T))},
 {c:"ثبّت المسافات بالأقماع كما في المخطط",d:6000,f:(u,T)=>{const pts=[70,180,290];let s=flat();pts.forEach((p,i)=>{const a=cl(u*3-i,0,1);if(a>0)s+=cone(p,lerp(GR-70,GR,ease(a)),1.3)});if(u>.7){s+=`<path d="M70 ${GR-30}L290 ${GR-30}" ${sk(Y,2)} stroke-dasharray="5 5"/>`+tx(180,GR-36,"مسافات ثابتة",12,W)}return s}},
 {c:"اجرِ على المسار بدقة",d:7500,f:(u,T)=>{const pts=[290,180,70,180,290];const seg=u*4,i=Math.min(3,Math.floor(seg)),w=seg-i;const x=lerp(pts[i],pts[i+1],w);const dir=pts[i+1]<pts[i]?-1:1;let s=flat();[70,180,290].forEach(p=>s+=cone(p,GR,1.3));
   s+=`<path d="M290 ${GR-34}L180 ${GR-34}L70 ${GR-34}" ${sk(Y,2)} stroke-dasharray="4 5"/>`+fig(runPose(T,.9,x,dir,11));return s}}];
// ---- player ----
let raf=0,state=null;
function totalOf(id){return S[id].reduce((a,s)=>a+s.d,0)}
window.animHTML=function(id){const sc=S[id];if(!sc)return"";
 return `<div class="card animc" id="animbox" data-id="${id}"><h3><svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path d='M3 5h18v14H3zM7 5v14M17 5v14M3 10h4M3 14h4M17 10h4M17 14h4'/></svg> حركة الاختبار خطوة بخطوة</h3><svg id="animsvg" viewBox="0 0 360 190" role="img" aria-label="حركة توضيحية للاختبار" style="width:100%;height:auto;display:block;background:${BG};border:2px solid ${LN};border-radius:14px"></svg>
 <div id="animcap" style="min-height:48px;margin:8px 0 4px;font-size:16px;font-weight:700"></div>
 <div id="animchips" class="row" style="flex-wrap:wrap;gap:6px">${sc.map((s,i)=>`<button type="button" class="b s" data-st="${i}" style="min-width:38px;padding:6px 12px">${ar(i+1)}</button>`).join("")}</div>
 <div class="row" style="gap:6px;margin-top:6px"><button type="button" class="b" id="animplay">⏸ إيقاف</button><button type="button" class="b s" id="animprev">السابق</button><button type="button" class="b s" id="animnext">التالي</button></div>
 <div class="src">الحركة رسم توضيحي يتبع نص البروتوكول، ويعمل بدون إنترنت.</div></div>`};
window.animInit=function(){cancelAnimationFrame(raf);state=null;const box=document.getElementById("animbox");if(!box)return;const id=box.dataset.id,sc=S[id],svg=document.getElementById("animsvg");
 state={step:0,t0:performance.now(),T0:performance.now(),paused:false,pu:0};
 const cap=document.getElementById("animcap"),chips=[...box.querySelectorAll("[data-st]")],pb=document.getElementById("animplay");
 const go=(i)=>{state.step=(i+sc.length)%sc.length;state.pu=0;state.t0=performance.now()};
 chips.forEach(b=>b.onclick=()=>go(+b.dataset.st));document.getElementById("animprev").onclick=()=>go(state.step-1);document.getElementById("animnext").onclick=()=>go(state.step+1);
 pb.onclick=()=>{state.paused=!state.paused;if(!state.paused)state.t0=performance.now()-state.pu*sc[state.step].d;pb.textContent=state.paused?"▶ تشغيل":"⏸ إيقاف"};
 let last=-1;const frame=(now)=>{if(!document.getElementById("animbox"))return;const s=sc[state.step];
  if(!state.paused){state.pu=(now-state.t0)/s.d;if(state.pu>=1){state.step=(state.step+1)%sc.length;state.t0=now;state.pu=0}}
  const st=sc[state.step],T=(now-state.T0)/1000;let html="";try{html=st.f(cl(state.pu,0,1),T)}catch(e){html=""}
  svg.innerHTML=html+`<g><circle cx="22" cy="20" r="13" fill="${R}"/><text x="22" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#1A1000">${ar(state.step+1)}</text></g>`;
  if(last!==state.step){last=state.step;cap.textContent=ar(state.step+1)+". "+st.c;chips.forEach((b,i)=>{b.className="b "+(i===state.step?"":"s")})}
  raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame)};
window.animCount=Object.keys(S).length;
window.animAt=function(id,i,u,T){try{return S[id][i].f(u,T)}catch(e){return ""}};
window.animIds=function(){return Object.keys(S)};
window.animSteps=function(id){return (S[id]||[]).map(function(s){return s.c})};
})();
