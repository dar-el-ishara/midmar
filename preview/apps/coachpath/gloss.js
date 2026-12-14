/* قاموس المصطلحات: أبواب + بحث + نطق + رسم بالكود للي يُرسم بدقة (ملعب، مراكز، تشكيلات). البيانات من السيرفر (window.GL). */
(function(){
const S=6.35,OX=18,OY=16,PW=105,PH=68;
const X=m=>(OX+m*S).toFixed(1),Y=m=>(OY+m*S).toFixed(1),R=m=>(m*S).toFixed(1);
const HL='#c8102e',HLF='rgba(255,90,60,.38)',LN='#f3ead9',GR='#475569',GR2='#475569';
function pitchBase(){
 let s='<rect x="0" y="0" width="'+(OX*2+PW*S).toFixed(0)+'" height="'+(OY*2+PH*S).toFixed(0)+'" fill="#475569"/>';
 for(let i=0;i<7;i++){s+='<rect x="'+X(i*PW/7)+'" y="'+Y(0)+'" width="'+R(PW/7)+'" height="'+R(PH)+'" fill="'+(i%2?GR2:GR)+'"/>'}
 return s;
}
function lines(op){
 op=op||{};
 const l='fill="none" stroke="'+LN+'" stroke-width="2"';
 let s='<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+R(PW)+'" height="'+R(PH)+'" '+l+'/>';
 s+='<line x1="'+X(PW/2)+'" y1="'+Y(0)+'" x2="'+X(PW/2)+'" y2="'+Y(PH)+'" '+l+'/>';
 s+='<circle cx="'+X(PW/2)+'" cy="'+Y(PH/2)+'" r="'+R(9.15)+'" '+l+'/>';
 s+='<circle cx="'+X(PW/2)+'" cy="'+Y(PH/2)+'" r="3" fill="'+LN+'"/>';
 [0,1].forEach(side=>{
 const f=side?-1:1,x0=side?PW:0;
 const bx=m=>X(x0+f*m);
 s+='<rect x="'+(side?X(PW-16.5):X(0))+'" y="'+Y(13.84)+'" width="'+R(16.5)+'" height="'+R(40.32)+'" '+l+'/>';
 s+='<rect x="'+(side?X(PW-5.5):X(0))+'" y="'+Y(24.84)+'" width="'+R(5.5)+'" height="'+R(18.32)+'" '+l+'/>';
 s+='<circle cx="'+bx(11)+'" cy="'+Y(PH/2)+'" r="2.6" fill="'+LN+'"/>';
 const a=Math.acos((16.5-11)/9.15),ry=PH/2;
 const ax=x0+f*(11+9.15*Math.cos(a)),y1=ry-9.15*Math.sin(a),y2=ry+9.15*Math.sin(a);
 s+='<path d="M'+X(ax)+' '+Y(y1)+' A'+R(9.15)+' '+R(9.15)+' 0 0 '+(side?0:1)+' '+X(ax)+' '+Y(y2)+'" '+l+'/>';
 s+='<rect x="'+(side?X(PW):X(-2))+'" y="'+Y(PH/2-3.66)+'" width="'+R(2)+'" height="'+R(7.32)+'" fill="none" stroke="'+LN+'" stroke-width="2"/>';
 });
 [[0,0,0,90],[PW,0,90,180],[PW,PH,180,270],[0,PH,270,360]].forEach(c=>{
 const r=1,a0=c[2]*Math.PI/180,a1=c[3]*Math.PI/180;
 s+='<path d="M'+X(c[0]+r*Math.cos(a0))+' '+Y(c[1]+r*Math.sin(a0))+' A'+R(r)+' '+R(r)+' 0 0 1 '+X(c[0]+r*Math.cos(a1))+' '+Y(c[1]+r*Math.sin(a1))+'" '+l+'/>';
 });
 return s;
}
const hs='fill="'+HLF+'" stroke="'+HL+'" stroke-width="4"',hl='fill="none" stroke="'+HL+'" stroke-width="5"';
const HLS={
 pa:()=>[0,1].map(f=>'<rect x="'+(f?X(PW-16.5):X(0))+'" y="'+Y(13.84)+'" width="'+R(16.5)+'" height="'+R(40.32)+'" '+hs+'/>').join(''),
 six:()=>[0,1].map(f=>'<rect x="'+(f?X(PW-5.5):X(0))+'" y="'+Y(24.84)+'" width="'+R(5.5)+'" height="'+R(18.32)+'" '+hs+'/>').join(''),
 spot:()=>[11,PW-11].map(m=>'<circle cx="'+X(m)+'" cy="'+Y(PH/2)+'" r="14" '+hs+'/>').join(''),
 arc:()=>[0,1].map(side=>{const f=side?-1:1,x0=side?PW:0,a=Math.acos(5.5/9.15),ry=PH/2,ax=x0+f*(11+9.15*Math.cos(a));
 return '<path d="M'+X(ax)+' '+Y(ry-9.15*Math.sin(a))+' A'+R(9.15)+' '+R(9.15)+' 0 0 '+(side?0:1)+' '+X(ax)+' '+Y(ry+9.15*Math.sin(a))+'" '+hl+'/>'}).join(''),
 half:()=>'<line x1="'+X(PW/2)+'" y1="'+Y(0)+'" x2="'+X(PW/2)+'" y2="'+Y(PH)+'" '+hl+'/>',
 cspot:()=>'<circle cx="'+X(PW/2)+'" cy="'+Y(PH/2)+'" r="15" '+hs+'/>',
 circle:()=>'<circle cx="'+X(PW/2)+'" cy="'+Y(PH/2)+'" r="'+R(9.15)+'" '+hl+'/>',
 corner:()=>[[0,0],[PW,0],[PW,PH],[0,PH]].map(c=>'<circle cx="'+X(c[0])+'" cy="'+Y(c[1])+'" r="15" '+hs+'/>').join(''),
 goalline:()=>[0,PW].map(m=>'<line x1="'+X(m)+'" y1="'+Y(0)+'" x2="'+X(m)+'" y2="'+Y(PH)+'" '+hl+'/>').join(''),
 touch:()=>[0,PH].map(m=>'<line x1="'+X(0)+'" y1="'+Y(m)+'" x2="'+X(PW)+'" y2="'+Y(m)+'" '+hl+'/>').join(''),
 wide:()=>[0,PH-PH/5].map(m=>'<rect x="'+X(0)+'" y="'+Y(m)+'" width="'+R(PW)+'" height="'+R(PH/5)+'" '+hs+'/>').join(''),
 halfsp:()=>[PH/5,PH-2*PH/5].map(m=>'<rect x="'+X(0)+'" y="'+Y(m)+'" width="'+R(PW)+'" height="'+R(PH/5)+'" '+hs+'/>').join(''),
 own:()=>'<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+R(PW/2)+'" height="'+R(PH)+'" fill="rgba(90,170,255,.30)"/><rect x="'+X(PW/2)+'" y="'+Y(0)+'" width="'+R(PW/2)+'" height="'+R(PH)+'" fill="rgba(255,90,60,.30)"/>',
 thirds:()=>'<rect x="'+X(0)+'" y="'+Y(0)+'" width="'+R(PW/3)+'" height="'+R(PH)+'" fill="rgba(90,170,255,.32)"/><rect x="'+X(PW/3)+'" y="'+Y(0)+'" width="'+R(PW/3)+'" height="'+R(PH)+'" fill="rgba(255,200,60,.30)"/>',
 final:()=>'<rect x="'+X(2*PW/3)+'" y="'+Y(0)+'" width="'+R(PW/3)+'" height="'+R(PH)+'" '+hs+'/>',
 none:()=>''
};
function pitchSvg(keys){
 return '<svg class="gsv" viewBox="0 0 '+(OX*2+PW*S).toFixed(0)+' '+(OY*2+PH*S).toFixed(0)+'" role="img" aria-label="رسم الملعب">'+pitchBase()+lines()+(keys.map(k=>HLS[k]?HLS[k]():'').join(''))+'</svg>';
}
/* تشكيلات: عدد اللاعبين في كل خط، من الدفاع للهجوم. الهجوم ناحية اليمين. */
function layout(counts,over){
 const pts=[[5,PH/2,'g']];
 const n=counts.length;
 counts.forEach((k,li)=>{
 const x=n===1?50:24+li*(66/(n-1));
 for(let i=0;i<k;i++){
 let y=PH*(i+.5)/k;
 if(k===4)y=[9,25,43,59][i];
 pts.push([x,y,'p']);
 }
 });
 (over||[]).forEach(o=>{const p=pts[o[0]];if(p){if(o[1]!=null)p[0]=o[1];if(o[2]!=null)p[1]=o[2]}});
 return pts;
}
function dotsSvg(pts,hi,faint){
 hi=hi||[];
 let s='<svg class="gsv" viewBox="0 0 '+(OX*2+PW*S).toFixed(0)+' '+(OY*2+PH*S).toFixed(0)+'" role="img" aria-label="تشكيل">'+pitchBase()+lines();
 pts.forEach((p,i)=>{
 const on=hi.indexOf(i)>=0;
 if(hi.length&&!on)s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="10" fill="#e2d9c6" fill-opacity=".55" stroke="#1f2328" stroke-width="2"/>';
 });
 pts.forEach((p,i)=>{
 const on=hi.indexOf(i)>=0;
 if(!hi.length||on){
 const gk=p[2]==='g';
 s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="'+(on?15:11)+'" fill="'+(on?HL:(gk?'#d97706':'#f3ead9'))+'" stroke="#1f2328" stroke-width="2.5"/>';
 }
 });
 return s+'</svg>';
}
function goalSvg(part){
 const L=part==='post'?hl:'fill="none" stroke="'+LN+'" stroke-width="8" stroke-linecap="round"';
 const hp='stroke="'+HL+'" stroke-width="12" stroke-linecap="round" fill="none"';
 const np=part==='net'?'stroke="'+HL+'"':'stroke="rgba(244,239,226,.55)"';
 const post='stroke="'+(part==='post'||part==='all'&&0?HL:LN)+'"';
 let s='<svg class="gsv" viewBox="0 0 360 200" role="img" aria-label="المرمى"><rect width="360" height="200" fill="#475569"/><rect y="168" width="360" height="32" fill="#475569"/>';
 for(let i=0;i<=12;i++){const x=60+i*20;s+='<line x1="'+x+'" y1="40" x2="'+x+'" y2="170" '+np+' stroke-width="1.6"/>'}
 for(let j=0;j<=6;j++){const y=40+j*21.6;s+='<line x1="60" y1="'+y+'" x2="300" y2="'+y+'" '+np+' stroke-width="1.6"/>'}
 s+='<line x1="60" y1="170" x2="60" y2="40" '+(part==='post'?hp:'stroke="'+LN+'" stroke-width="9" stroke-linecap="round"')+'/>';
 s+='<line x1="300" y1="170" x2="300" y2="40" '+(part==='post'?hp:'stroke="'+LN+'" stroke-width="9" stroke-linecap="round"')+'/>';
 s+='<line x1="56" y1="40" x2="304" y2="40" '+(part==='bar'?hp:'stroke="'+LN+'" stroke-width="9" stroke-linecap="round"')+'/>';
 return s+'</svg>';
}
const FM={
 '4-3-3':[[4,3,3],[]],'4-4-2':[[4,4,2],[]],'4-2-3-1':[[4,2,3,1],[]],'3-5-2':[[3,5,2],[]],'3-4-3':[[3,4,3],[]],'5-3-2':[[5,3,2],[]],
 '4-1-4-1':[[4,1,4,1],[]],'4-4-1-1':[[4,4,1,1],[]],'diamond':[[4,1,2,1,2],[]],'xmas':[[4,3,2,1],[]],
 'wb':[[3,5,2],[[4,40],[8,40]]],'sw':[[1,2,4,3],[[1,14]]],
 'fn':[[4,3,3],[[9,52]]],'123':[[4,1,2,3],[]]
};
function fm(k,hi){const f=FM[k];return dotsSvg(layout(f[0],f[1]),hi)}
/* خريطة الصور: "رقم الباب|الاسم الإنجليزي" */
const PIC={};
function P(ch,en,fn){PIC[ch+'|'+en]=fn}
P(0,'Pitch',()=>pitchSvg([]));
P(0,'Goal',()=>goalSvg('all'));P(0,'Goalpost',()=>goalSvg('post'));P(0,'Crossbar',()=>goalSvg('bar'));P(0,'Net',()=>goalSvg('net'));
P(0,'Penalty area / Box',()=>pitchSvg(['pa']));P(0,'Six-yard box / Goal area',()=>pitchSvg(['six']));
P(0,'Penalty spot',()=>pitchSvg(['spot']));P(0,'Penalty arc / D',()=>pitchSvg(['arc']));
P(0,'Halfway line',()=>pitchSvg(['half']));P(0,'Centre spot',()=>pitchSvg(['cspot']));
P(0,'Corner arc',()=>pitchSvg(['corner']));P(0,'Corner flag',()=>pitchSvg(['corner']));
P(0,'Byline / Goal line',()=>pitchSvg(['goalline']));P(0,'Touchline / Sideline',()=>pitchSvg(['touch']));
P(0,'Flank / Wing',()=>pitchSvg(['wide']));P(0,'Channel',()=>pitchSvg(['halfsp']));
P(0,'Own half / Opposition half',()=>pitchSvg(['own']));P(0,'Defensive third / Middle third',()=>pitchSvg(['thirds']));
P(1,'Goalkeeper (GK)',()=>fm('4-3-3',[0]));P(1,'Defender',()=>fm('4-3-3',[1,2,3,4]));
P(1,'Centre-back (CB)',()=>fm('4-3-3',[2,3]));P(1,'Full-back (FB)',()=>fm('4-3-3',[1,4]));P(1,'Right-back / Left-back',()=>fm('4-3-3',[1,4]));
P(1,'Wing-back',()=>fm('wb',[4,8]));P(1,'Sweeper',()=>fm('sw',[1]));P(1,'Libero',()=>fm('sw',[1]));
P(1,'Midfielder',()=>fm('4-4-2',[5,6,7,8]));P(1,'Defensive midfielder (CDM / DM)',()=>fm('4-1-4-1',[5]));P(1,'Holding midfielder',()=>fm('4-1-4-1',[5]));
P(1,'Central midfielder (CM)',()=>fm('4-4-2',[6,7]));P(1,'Attacking midfielder (CAM / AM)',()=>fm('4-2-3-1',[8]));P(1,'Number 10',()=>fm('4-2-3-1',[8]));
P(1,'Number 6 / Number 8',()=>fm('123',[5,6,7]));P(1,'Winger (LW / RW)',()=>fm('4-3-3',[8,10]));P(1,'Wide midfielder',()=>fm('4-4-2',[5,8]));
P(1,'Striker (ST)',()=>fm('4-2-3-1',[10]));P(1,'Centre-forward (CF)',()=>fm('4-2-3-1',[10]));P(1,'Target man',()=>fm('4-2-3-1',[10]));
P(1,'Second striker / Shadow striker',()=>fm('4-4-1-1',[9]));P(1,'False nine',()=>fm('fn',[9]));
['4-4-2','4-3-3','4-2-3-1','3-5-2','3-4-3','5-3-2','4-1-4-1','4-4-1-1'].forEach(k=>P(2,k,()=>fm(k,[])));
P(2,'Diamond (4-3-1-2)',()=>fm('diamond',[]));P(2,'Christmas tree (4-3-2-1)',()=>fm('xmas',[]));P(2,'Double pivot',()=>fm('4-2-3-1',[5,6]));
P(3,'Half-space',()=>pitchSvg(['halfsp']));P(3,'Final third',()=>pitchSvg(['final']));
P(7,'Corner kick',()=>pitchSvg(['corner']));P(7,'Penalty',()=>pitchSvg(['spot']));P(7,'Penalty shoot-out',()=>pitchSvg(['spot']));
P(7,'Goal kick',()=>pitchSvg(['six']));P(7,'Throw-in',()=>pitchSvg(['touch']));
window.GLOSSPIC={count:()=>Object.keys(PIC).length,has:(c,e)=>!!PIC[c+'|'+e],svg:(c,e)=>PIC[c+'|'+e]?PIC[c+'|'+e]():''};

const norm=s=>String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');
const key=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'');
function build(){
 const GLd=(window.GL&&window.GL.ch)||[];
 const G=GLd.map((c,ci)=>({ci,ar:c.ar,en:c.en,items:c.items.map((t,ti)=>({k:ci+'-'+ti,en:t[0],pr:t[1],ar:t[2],ex:t[3],ch:c.ar,pic:GLOSSPIC.has(ci,t[0])?ci:-1,src:''}))}));
 const seen={};G.forEach(g=>g.items.forEach(i=>{seen[key(i.en)]=1}));
 const add=[];
 try{Object.values(window.ACAD||{}).forEach(S=>{const items=[];
 (S.levels||[]).forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>(l.terms||[]).forEach(t=>{const k=key(t[1]);if(!k||seen[k])return;seen[k]=1;items.push({en:t[1]||'',pr:(t[3]||''),ar:(t[0]||'')+(t[2]?' — '+t[2]:''),ex:'',pic:-1,src:S.ar})}))));
 if(items.length)add.push({ar:'مصطلحات دروس '+S.ar,en:'Academy lessons',items:items.map(function(x){x.ch='مصطلحات دروس '+S.ar;return x;})})})}catch(e){}
 try{(window.TERMS||[]).forEach(g=>{});}catch(e){}
 const old=window.OLDTERMS||[];
 const oi=[];old.forEach(g=>(g.t||[]).forEach(t=>{const k=key(t[1]);if(!k||seen[k])return;let hit=false;for(const s in seen){if(s===k||(s.length>5&&k.length>5&&(s.includes(k)||k.includes(s)))){hit=true;break}}if(hit)return;seen[k]=1;oi.push({en:t[1],pr:'',ar:t[0]+' — '+t[2],ex:'',pic:-1,src:''})}));
 if(oi.length)add.push({ar:'مصطلحات إضافية',en:'Extra terms',items:oi.map(function(x){x.ch='مصطلحات إضافية';return x;})});
 add.forEach((g,i)=>{g.ci=G.length+i;G.push(g)});
 return G;
}
function card(i,ci){
 const pic=i.pic>=0?'<div class="gpic">'+GLOSSPIC.svg(i.pic,i.en)+(i.pic===1||i.pic===2?'<div class="gdir">الهجوم ناحية اليمين، والدواير الحمرا هي المقصودة</div>':'')+'</div>':'';
 /* قاموس عربي: المصطلح ومعناه بالعربي + «فين تستخدمه». عمود الإنجليزي والنطق اتشال
    لأن المحتوى ده بتاع تطبيق إنجليزي المدرب، وممنوع يتكرر في تطبيقين. */
 var _chp = i.ch || '';
 /* أي قوس فيه حروف لاتينية بيتشال من المعنى — الشاشة عربية بالكامل */
 function arOnly(t){
  return String(t||'')
   .replace(/\s*\([^)]*[A-Za-z][^)]*\)/g,'')
   .replace(/\s*\[[^\]]*[A-Za-z][^\]]*\]/g,'')
   .replace(/[A-Za-z][A-Za-z0-9\-'\/ ]*[A-Za-z0-9]/g,'')
   .replace(/[A-Za-z]/g,'')
   .replace(/\s*([،,؛;])\s*(?=[،,؛;]|\.|$)/g,'')
   .replace(/\s{2,}/g,' ')
   .replace(/\s+([،.])/g,'$1')
   .trim();
 }
 var _ex = (window.MDM_TERM_EX || {})[i.k] || '';
 return '<div class="gterm">'+
 '<div class="gar">'+esc(arOnly(i.ar))+'</div>'+
 (_chp?'<div class="gsrc"><span>فين تستخدمه</span> '+esc(_chp)+'</div>':'')+
 (_ex?'<div class="gex2">'+esc(_ex)+'</div>':'')+
 (i.src?'<div class="gsrc">'+esc(i.src)+'</div>':'')+pic+'</div>';
}
const MAX=60;
window.termsPage=async function(){
 tabs('terms');
 A.innerHTML='<div class="card">بيحمّل...</div>';
 try{await loadSubj()}catch(e){}
 const G=build();
 const total=G.reduce((a,g)=>a+g.items.length,0);
 const pics=G.reduce((a,g)=>a+g.items.filter(i=>i.pic>=0).length,0);
 const h=location.hash.replace(/^#\/?/,'').split('/');
 const ch=h[1]!==undefined&&h[1]!==''?+h[1]:-1;
 let q='';
 const back=ch>=0?'<button class="back" onclick="location.hash=\'#/terms\'">← كل الأبواب</button>':'<button class="back" onclick="location.hash=\'#/\'">← الرئيسية</button>';
 if(ch>=0&&G[ch]){
 const g=G[ch];
 A.innerHTML=back+hdr('الباب '+AR(ch+1)+' · '+esc(g.ar),esc(g.en)+' · '+AR(g.items.length)+' مصطلح')+
 '<input id="q" class="srch" placeholder=" دوّر جوه الباب ده..." autocomplete="off"><div id="tl"></div><div id="tc" class="gcount"></div>'+
 (ch+1<G.length?'<button class="gnext" onclick="location.hash=\'#/terms/'+(ch+1)+'\'">الباب الجاي: '+esc(G[ch+1].ar)+' ←</button>':'');
 const draw=()=>{const nq=norm(q);const it=g.items.filter(i=>!nq||norm(i.en+' '+i.pr+' '+i.ar).indexOf(nq)>=0);
 $('#tl').innerHTML=it.map(i=>card(i)).join('');$('#tc').textContent=it.length?(nq?'ظهر '+AR(it.length)+' مصطلح':''):'مفيش نتائج للبحث ده. جرّب كلمة تانية.'};
 draw();$('#q').oninput=e=>{q=e.target.value;draw()};scrollTo(0,0);return;
 }
 A.innerHTML=back+hdr('قاموس المصطلحات','مصطلحات الكورة بالإنجليزي والنطق والمعنى')+
 '<div class="card" style="padding:14px"><b style="display:block;margin-bottom:6px">'+AR(total)+' مصطلح في '+AR(G.length)+' باب</b><small style="color:var(--mute)">الأبواب مترتبة من الأسهل للأصعب. كل مصطلح: الكلمة بالإنجليزي، نطقها بالعربي، معناها، ومثال. النطق تقريبي. '+(pics?'فيه '+AR(pics)+' مصطلح معاهم رسمة للملعب أو التشكيل. ':'')+'الشرح من إعداد المساعد («عام») مش من كتاب بعينه.</small></div>'+
 '<input id="q" class="srch" placeholder=" دوّر بالإنجليزي أو بالعربي أو بالنطق..." autocomplete="off"><div id="tl"></div><div id="tc" class="gcount"></div>';
 const draw=()=>{
 const nq=norm(q.trim());
 if(!nq){
 $('#tl').innerHTML='<div class="gchs">'+G.map((g,i)=>'<a class="gch" href="#/terms/'+i+'"><i>'+AR(i+1)+'</i><span><b>'+esc(g.ar)+'</b><small dir="ltr">'+esc(g.en)+'</small></span><em>'+AR(g.items.length)+'</em></a>').join('')+'</div>';
 $('#tc').textContent='';return;
 }
 const res=[];
 G.forEach(g=>g.items.forEach(i=>{if(norm(i.en+' '+i.pr+' '+i.ar).indexOf(nq)>=0)res.push([g,i])}));
 const shown=res.slice(0,MAX);
 $('#tl').innerHTML=shown.map(r=>'<div class="gwhere">'+esc(r[0].ar)+'</div>'+card(r[1])).join('');
 $('#tc').textContent=res.length?('ظهر '+AR(res.length)+' مصطلح'+(res.length>MAX?' (أول '+AR(MAX)+' بس، اكتب أكتر للتحديد)':'')):'مفيش نتائج للبحث ده. جرّب كلمة تانية.';
 };
 draw();$('#q').oninput=e=>{q=e.target.value;draw()};scrollTo(0,0);
};
})();
