/* c32: numbered step illustrations for the 11 field tests (drawn SVG, no external files). */
(function(){
const O="#F07827",R="#F07827",Y="#D9A24A",W="#FFFFFF",M="#AAAAAA",BG="#171717",LN="#303030";
const st=(c,w)=>`stroke="${c}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
// stick figure; pose: stand, run, crouch, lie, jump, hands
function fig(x,y,pose,c){c=c||O;let h=`<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`,s=st(c,3.2);
 if(pose==="run")return h+`<path ${s} d="M${x} ${y+7}L${x+4} ${y+26}M${x+4} ${y+14}L${x+16} ${y+8}M${x+4} ${y+14}L${x-10} ${y+20}M${x+4} ${y+26}L${x+16} ${y+38}M${x+4} ${y+26}L${x-8} ${y+40}"/>`;
 if(pose==="crouch")return h+`<path ${s} d="M${x} ${y+7}L${x+6} ${y+22}M${x+3} ${y+13}L${x+14} ${y+24}M${x+6} ${y+22}L${x+18} ${y+28}L${x+10} ${y+40}M${x+6} ${y+22}L${x-8} ${y+30}L${x-6} ${y+40}"/>`;
 if(pose==="lie")return `<circle cx="${x-22}" cy="${y+20}" r="7" fill="${c}"/><path ${s} d="M${x-14} ${y+20}L${x+22} ${y+20}M${x-4} ${y+20}L${x} ${y+30}M${x+22} ${y+20}L${x+36} ${y+22}"/>`;
 if(pose==="jump")return h+`<path ${s} d="M${x} ${y+7}L${x} ${y+26}M${x} ${y+12}L${x-14} ${y-2}M${x} ${y+12}L${x+14} ${y-2}M${x} ${y+26}L${x-7} ${y+38}M${x} ${y+26}L${x+7} ${y+38}"/>`;
 if(pose==="hands")return h+`<path ${s} d="M${x} ${y+7}L${x} ${y+26}M${x} ${y+13}L${x-12} ${y+18}L${x-5} ${y+24}M${x} ${y+13}L${x+12} ${y+18}L${x+5} ${y+24}M${x} ${y+26}L${x-7} ${y+40}M${x} ${y+26}L${x+7} ${y+40}"/>`;
 return h+`<path ${s} d="M${x} ${y+7}L${x} ${y+26}M${x} ${y+13}L${x-11} ${y+24}M${x} ${y+13}L${x+11} ${y+24}M${x} ${y+26}L${x-7} ${y+40}M${x} ${y+26}L${x+7} ${y+40}"/>`}
const clock=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="17" ${st(Y,3)}/><path ${st(Y,2.5)} d="M${x} ${y}L${x} ${y-10}M${x} ${y}L${x+7} ${y+3}"/><text x="${x}" y="${y+33}" text-anchor="middle" font-size="12" fill="${Y}" font-weight="700">${t}</text>`;
const cone=(x,y)=>`<path d="M${x-7} ${y}L${x} ${y-16}L${x+7} ${y}Z" fill="${R}"/>`;
const line=(x1,y1,x2,y2,c,d)=>`<path d="M${x1} ${y1}L${x2} ${y2}" ${st(c||M,2.5)}${d?` stroke-dasharray="${d}"`:""}/>`;
const arrow=(x1,y,x2,c)=>{const d=x2>x1?-6:6;return `<path ${st(c||O,3)} d="M${x1} ${y}L${x2} ${y}M${x2} ${y}L${x2+d} ${y-5}M${x2} ${y}L${x2+d} ${y+5}"/>`};
const txt=(x,y,t,c,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s||12}" fill="${c||W}" font-weight="700">${t}</text>`;
const track=()=>`<rect x="14" y="30" width="136" height="52" rx="26" ${st(M,3)}/><rect x="34" y="44" width="96" height="24" rx="12" ${st(LN,2)}/>`;
const heart=(x,y,c)=>`<path d="M${x} ${y+14}C${x-24} ${y-2} ${x-12} ${y-18} ${x} ${y-6}C${x+12} ${y-18} ${x+24} ${y-2} ${x} ${y+14}Z" fill="${c||R}"/>`;
const pulse=(x,y)=>`<path ${st(W,2.4)} d="M${x-30} ${y}L${x-14} ${y}L${x-8} ${y-12}L${x} ${y+12}L${x+8} ${y-4}L${x+14} ${y}L${x+30} ${y}"/>`;
const bike=(x,y)=>`<circle cx="${x-26}" cy="${y+22}" r="14" ${st(M,3)}/><circle cx="${x+26}" cy="${y+22}" r="14" ${st(M,3)}/><path ${st(O,3.2)} d="M${x-26} ${y+22}L${x-6} ${y+2}L${x+14} ${y+2}L${x+26} ${y+22}M${x-6} ${y+2}L${x} ${y+22}L${x-26} ${y+22}M${x+14} ${y+2}L${x+12} ${y-6}"/><circle cx="${x-4}" cy="${y-20}" r="6.5" fill="${O}"/><path ${st(O,3.2)} d="M${x-4} ${y-13}L${x-6} ${y+2}M${x-4} ${y-8}L${x+12} ${y-6}"/>`;
const note=(x,y,bare)=>`<rect x="${x-24}" y="${y-26}" width="48" height="52" rx="5" ${st(Y,2.6)}/>`+(bare?"":`<path ${st(M,2.2)} d="M${x-12} ${y-12}L${x+12} ${y-12}M${x-12} ${y-3}L${x+12} ${y-3}M${x-12} ${y+6}L${x+4} ${y+6}"/>`);
const xm=(x,y)=>`<path ${st(R,4)} d="M${x-9} ${y-9}L${x+9} ${y+9}M${x+9} ${y-9}L${x-9} ${y+9}"/>`;
const gate=(x)=>`<path ${st(Y,3)} d="M${x} 28L${x} 96"/><circle cx="${x}" cy="28" r="4" fill="${R}"/>`;
const bed=(x,y)=>`<rect x="${x-44}" y="${y+16}" width="92" height="16" rx="6" ${st(M,2.6)}/>`;
// wrap caption: split by words, max ~24 chars per line
function wrap(t,n){const w=t.split(" "),L=[];let c="";for(const x of w){if((c+" "+x).trim().length>n){L.push(c);c=x}else c=(c+" "+x).trim()}if(c)L.push(c);return L}
function panel(i,t,art){const L=wrap(t,17),y0=62-(L.length-1)*10;
 return `<svg viewBox="0 0 360 116" role="img" aria-label="${t}" style="width:100%;height:auto;display:block;margin:6px 0"><rect x="1" y="1" width="358" height="114" rx="12" fill="${BG}" stroke="${LN}" stroke-width="2"/><g>${art}</g><line x1="186" y1="14" x2="186" y2="102" stroke="${LN}" stroke-width="1.5"/><circle cx="334" cy="24" r="14" fill="${R}"/><text x="334" y="30" text-anchor="middle" font-size="18" font-weight="800" fill="#1A1000">${i}</text>${L.map((s,k)=>`<text x="260" y="${y0+k*20}" text-anchor="middle" font-size="14" fill="${W}">${s}</text>`).join("")}</svg>`}
const S={
cooper:[["إحماء 10 دقائق قبل الاختبار",clock(52,44,"10 د")+fig(116,38,"run")],
 ["يجري اللاعب أبعد مسافة ممكنة في 12 دقيقة",track()+fig(80,26,"run")+arrow(40,95,130)+clock(150,16,"")],
 ["تُسجَّل المسافة لأقرب 10 م",note(62,56)+txt(120,60,"م",Y,22)+arrow(150,90,98)]],
beep:[["مسافة 20 م بين خطين محددين",line(24,30,24,96,R)+line(136,30,136,96,R)+arrow(34,88,126,Y)+arrow(126,88,34,Y)+txt(80,74,"20 م",Y,13)],
 ["يجري ذهاباً وإياباً مع الإشارة الصوتية",line(24,30,24,96,R)+line(136,30,136,96,R)+fig(70,34,"run")+arrow(40,100,120)],
 ["تزداد السرعة كل دقيقة",arrow(20,90,60,M)+arrow(20,70,100,O)+arrow(20,50,140,R)+txt(80,24,"أسرع",Y,12)],
 ["ينتهي عند فشل اللحاق بإشارتين متتاليتين",line(24,30,24,96,R)+fig(86,38,"stand",M)+xm(110,30)+xm(138,30)]],
yoyo:[["مكوك 2×20 م بين الخطين",line(24,30,24,96,R)+line(136,30,136,96,R)+arrow(34,88,126,Y)+arrow(126,88,34,Y)+txt(80,72,"20 م",Y,13)],
 ["السرعة تزداد مع الإشارة",arrow(20,90,60,M)+arrow(20,70,100,O)+arrow(20,50,140,R)+fig(120,30,"run",O)],
 ["10 ثوانٍ جري خفيف للتعافي (5 م)",clock(52,44,"10 ث")+cone(104,90)+cone(140,90)+fig(122,40,"stand")+line(104,94,140,94,Y)],
 ["ينتهي بعد فشل التمرير مرتين",xm(60,60)+xm(96,60)+fig(130,30,"stand",M)]],
sixmin:[["إحماء قبل الاختبار",clock(52,44,"")+fig(116,38,"run")],
 ["أقصى مسافة ممكنة في 6 دقائق",track()+fig(80,26,"run")+arrow(40,95,130)+txt(150,18,"6 د",Y,13)],
 ["تُسجَّل المسافة المقطوعة",note(62,56)+txt(120,60,"م",Y,22)]],
wingate:[["إحماء على الدراجة",bike(80,40)+txt(80,106,"إحماء",Y,12)],
 ["30 ثانية جهد أقصى بحمل ثابت",bike(60,40)+clock(132,32,"30 ث")+arrow(100,90,150,R)],
 ["تُسجَّل الدورات كل 5 ثوانٍ",clock(52,44,"5 ث")+note(120,52,1)+txt(120,50,"6×",Y,14)]],
rsa:[["ثبّت بروتوكولاً واحداً (مثال: 6 عدوات × 30 م)",note(60,54,1)+txt(60,59,"6×30",Y,13)+cone(120,90)+cone(150,90)],
 ["عدو أقصى لمسافة 30 م",line(20,96,150,96,M)+fig(60,30,"run")+arrow(30,104,140)+txt(90,22,"30 م",Y,12)],
 ["راحة قصيرة بين العدوات",fig(80,34,"stand")+clock(130,40,"")+txt(130,78,"راحة",Y,11)],
 ["كرّر العدو حتى نهاية البروتوكول",arrow(20,36,140,O)+arrow(140,60,20,O)+arrow(20,84,140,O)]],
rhr:[["في الصباح بعد الاستيقاظ",clock(52,40,"")+txt(52,92,"صباحاً",Y,12)+bed(112,38)],
 ["استلقِ بهدوء",bed(80,34)+fig(88,20,"lie")],
 ["قِس النبض",heart(52,40)+pulse(120,50)],
 ["كرّر عدة أيام وخذ القيمة المتوسطة",note(52,54)+heart(120,50,O)+txt(120,92,"متوسط",Y,12)]],
hrr:[["جهد منتظم بنفس الشدة في كل مرة",fig(70,26,"run")+arrow(30,96,120)],
 ["سجّل النبض عند الانتهاء",heart(50,44)+pulse(120,50)+txt(86,98,"عند الانتهاء",Y,11)],
 ["راحة دقيقة واحدة",fig(60,34,"stand")+clock(120,38,"1 د")],
 ["سجّل النبض بعد دقيقة راحة",heart(50,44,O)+pulse(120,50)+txt(86,98,"بعد دقيقة",Y,11)]],
sprint:[["إحماء كامل قبل العدو",clock(52,44,"")+fig(116,38,"run")],
 ["وقفة بدء ثابتة",line(30,96,150,96,M)+fig(70,34,"crouch")+gate(50)],
 ["عدو أقصى عبر الخلايا الضوئية",line(20,96,150,96,M)+gate(46)+gate(134)+fig(90,32,"run")],
 ["راحة 2 إلى 3 دقائق، وأفضل محاولتين من ثلاث",clock(52,40,"2-3 د")+note(120,52,1)+txt(120,50,"2/3",Y,15)]],
jump:[["اليدان على الخصر",fig(80,24,"hands")+line(30,96,130,96,M)],
 ["اقفز لأعلى بأقصى جهد",fig(80,20,"jump")+line(30,96,130,96,M)],
 ["3 محاولات مع راحة بينها",txt(52,56,"3 مرات",Y,18)+clock(122,42,"")+txt(122,88,"راحة",Y,11)]],
agility:[["اختر الاختبار الرسمي المطلوب",note(80,54,1)+txt(80,60,"مخطط",Y,13)],
 ["ثبّت المسافات بالأقماع كما في المخطط",cone(30,90)+cone(80,50)+cone(130,90)+line(30,96,130,96,M,"4 4")],
 ["اجرِ على المسار بدقة",cone(30,90)+cone(80,50)+cone(130,90)+fig(56,40,"run")+arrow(40,100,120)]]
};
window.stepArt=function(id){const a=S[id];if(!a)return"";return `<div class="card steps"><h3>خطوات الاختبار مصوّرة</h3>${a.map((s,i)=>panel(i+1,s[0],s[1])).join("")}<div class="src">الرسوم تخطيطية للتوضيح، وتتبع نص البروتوكول المكتوب في الجدول أعلاه.</div></div>`};
window.stepCount=Object.keys(S).length;
})();
