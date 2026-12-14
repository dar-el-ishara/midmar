const APP_INTRO={
 brand:'مرجع المدرب',
 title:'أكاديمية تدريب كرة القدم',
 line:'تتعلّم، تحضّر حصتك، وتقيّم لاعبيك في مكان واحد.',
 points:[
 'منهج مرتّب من الأساسيات إلى التكتيك: كل درس فيه شرح وتمرين واختبار ومراجع.',
 'أدوات حصة جاهزة: تصميم الوحدة، متابعة الحمل، تقييم اللاعب، ولوحة التشكيل.',
 'يُحفظ تقدمك على هاتفك، وكل الدروس وصورها تفتح بدون إنترنت.'
 ]};
window.APP_INTRO=APP_INTRO;
const BRAND='مرجع المدرب';
const logoImg=()=>((window.GEN&&GEN.logo)||'icons/logo.webp');
const $=s=>document.querySelector(s),A=$('#app'),T=$('#tabs');
const AR=n=>String(n).replace(/\d/g,d=>'0123456789'[d]);
const NZ=n=>AR(n);window.NZ=NZ;
const PC=p=>(String(p)==='0'||p===0)?AR(0)+'٪':AR(p)+'٪';window.PC=PC;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={"train": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4.5\"/><circle cx=\"12\" cy=\"12\" r=\"1\" fill=\"currentColor\"/>", "terms": "<path d=\"M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z\"/><path d=\"M5 17a3 3 0 0 1 3-3h11\"/><path d=\"M9 8h6\"/>", "grow": "<path d=\"M12 21v-9\"/><path d=\"M12 12c0-4 3-6 7-6 0 4-3 6-7 6z\"/><path d=\"M12 15c0-3-2-5-6-5 0 3 2 5 6 5z\"/>", "psy": "<path d=\"M4 5h16v11H9l-5 4z\"/><path d=\"M8 10h8M8 13h5\"/>", "tired": "<rect x=\"3\" y=\"8\" width=\"16\" height=\"9\" rx=\"2.5\"/><path d=\"M21 11v3\"/><path d=\"M6 12h4\"/>", "noeq": "<path d=\"M4 9h16v11H4z\"/><path d=\"M9 9V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3\"/><path d=\"M4 14h16\"/>", "field": "<circle cx=\"12\" cy=\"7\" r=\"3\"/><path d=\"M5 21v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3\"/>", "match": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M12 5v14\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M3 9.5h3v5H3M21 9.5h-3v5h3\"/>", "aid": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/><path d=\"M12 8v8M8 12h8\"/>", "drop": "<path d=\"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z\"/>", "sheet": "<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><path d=\"M9 4V3h6v1\"/><path d=\"M8.5 11l1.5 1.5L13 9.5M8.5 17h7\"/>", "plan": "<path d=\"M4 20l1-4L16 5l3 3L8 19z\"/><path d=\"M14 7l3 3\"/>", "star": "<path d=\"M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z\"/>", "ball": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8l3.5 2.5-1.3 4h-4.4l-1.3-4z\"/><path d=\"M12 3v5M15.5 10.5l5-1.5M14.2 14.5l3 4M9.8 14.5l-3 4M8.5 10.5L3.5 9\"/>"};const ico=(k,s)=>`<svg class="ico" viewBox="0 0 24 24" width="${s||26}" height="${s||26}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[k]||IC.ball}</svg>`;
const TABS=[
['acad','terms','الأكاديمية','مواد ومستويات ودروس واختبارات','main'],
['train','train','التدريب','حصص كل الفئات بالأسبوع','main'],
['terms','terms','المصطلحات','مجمّعة بالعربي والإنجليزي','know'],
['grow','grow','النمو والحركة','الطفل بيكبر إزاي','know'],
['psy','psy','علم النفس','الأطفال وأولياء الأمور','know'],
['tired','tired','التعب والراحة','إزاي تعرف اللاعب تعبان','know'],
['field','field','المدرب في الملعب','وقفتك وصوتك والحصة','pitch'],
['match','match','المباريات والخطط','تشكيلات وضغط وحارس','pitch'],
['noeq','noeq','لو الأدوات ناقصة','بدائل الكونات والكور','pitch'],
['aid','aid','إسعافات الملعب','أنفية، التواء، ضربة، حر','pitch'],
['water','water','الماية والحر والأكل','قبل وأثناء وبعد الحصة','pitch'],
['sheet','sheet','الحضور والتقييم','ورقة لكل لاعب','tools'],
['plan','plan','تحضير الحصة','ورقة فاضية تملّيها','tools'],
['review','star','مراجعة المدرب','5 أسئلة بعد كل حصة','tools']];
const GROUPS={main:'',know:'اعرف أكتر',pitch:'في الملعب',tools:'أدواتي'};
const SEC={acad:['#c8102e','#f7e6e2'],train:['#ea580c','#fbe9d9'],terms:['#d97706','#fbeed3'],grow:['#c8102e','#f7e6e2'],psy:['#9a3412','#f6e3d8'],tired:['#b45309','#f9e7d5'],noeq:['#d97706','#fbeed3'],field:['#1f2328','#e7e3da'],match:['#8b0a1e','#f7e0e4'],aid:['#b91c1c','#f9e0e0'],water:['#e11d48','#fbe2e6'],sheet:['#475569','#e8eaed'],plan:['#c8102e','#f7e6e2'],review:['#9a3412','#f6e3d8'],'':['#c8102e','#f7e6e2']};
function paint(k){const c=SEC[k]||SEC[''],r=document.documentElement.style;r.setProperty('--a',c[0]);r.setProperty('--ac',c[0]);r.setProperty('--sky',c[1]);r.setProperty('--ab',c[1]);const m=document.querySelector('meta[name=theme-color]');if(m)m.content='#1f2328'}
const YEARS=['2024','2023','2022','2020','2017','2015','2013'],CLR={2022:0,2020:1,2017:2,2015:3,2013:4};
/* البوابة اتشالت: مفيش كود مدرب ولا رقم سري. المحتوى محلي، والدخول مباشر. */
const ok=()=>true;
const li=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'';
function tabs(cur){T.innerHTML=''}
const hdr=(t,s)=>{if(window.__setTitle)__setTitle(String(t).replace(/<[^>]*>/g,''));return ''}
function mainHomeOld(){tabs();const grp=g=>TABS.filter(t=>t[4]===g).map(t=>`<button class="tile ${g==='main'?'wide':''}" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],g==='main'?34:28)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
A.innerHTML=`<div class="cover"><div class="crest"><img src="${logoImg()}" alt=""></div><div class="cv"><small>${BRAND}</small><h1>محمد علي حمزة</h1><div class="ph">01094099234</div></div></div>`+Object.keys(GROUPS).map(g=>`${GROUPS[g]?`<div class="gl">${GROUPS[g]}</div>`:''}<div class="tiles ${g}">${grp(g)}</div>`).join('');scrollTo(0,0)}
function home(){tabs();const PH=[['التأسيس · 2 إلى 8 سنين','تأسيس حب الكورة والتناسق',['2024','2023','2022','2020','2019','2018']],['البراعم · 9 إلى 11 سنة','استلام وتسليم وتسديد ومبادئ جماعية',['2017','2016','2015']],['تطوير الشباب · 12 إلى 16 سنة','فهم تكتيكي واستحواذ وتحولات',['2014','2013','2012']]];
A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('التدريب','اختار المرحلة والفئة ثم الأسبوع')+`<div class="card" style="display:flex;gap:10px;align-items:center"><div style="flex:1"><b class="h">الخطة الرسمية</b><p style="margin:4px 0;color:var(--mute)">3 مراحل · 10 / 12 / 12 أسبوع — أسبوع بالاسم من المنهج</p></div><button class="btn" onclick="location.hash='#/curriculum'">افتح</button></div>`+PH.map((p,pi)=>`<div class="card"><h2 class="sec">${p[0]}</h2><p style="margin:0 0 10px;color:var(--mute)">${p[1]} · حصة 60 دقيقة</p><div class="grid">`+p[2].map(y=>{const Y=DATA[y];return `<button class="yr c${pi}" onclick="location.hash='#/train/${y}'"><b>${AR(y)}</b><span>${esc(Y.age)}</span><br><span>${AR(Y.weeks.length)} أسبوع</span></button>`}).join('')+`</div></div>`).join('')+`<div class="card"><b class="h">إزاي تستخدمه</b><p>كل أسبوع فيه حصة كاملة: إحماء، تمرين رئيسي برسومات الخطوات ورابط فيديو، تمرين تطبيقي، ومباراة صغيرة.</p></div>`}
const DRIMG=[['تسديد','dr-net'],['إنهاء','dr-net'],['عرضي','dr-net'],['رأس','dr-net'],['مراوغ','dr-dribble'],['جري بالكرة','dr-dribble'],['دوران','dr-dribble'],['استدارة','dr-dribble'],['سرعة','dr-ladder'],['تقييم','dr-ladder'],['لمسة','dr-foot'],['استلام','dr-foot'],['استقبال','dr-foot'],['سيطرة','dr-foot'],['استحواذ','dr-group'],['هجوم','dr-group'],['دفاع','dr-group'],['ضغط','dr-group'],['تحول','dr-group'],['بناء','dr-group'],['خطوط','dr-group'],['أطراف','dr-group'],['مرتدة','dr-group'],['قرار','dr-group'],['ثابتة','dr-group'],['تكتيك','dr-group'],['ثنائي','dr-group'],['ثلاثي','dr-group'],['تمرير','dr-cone'],['قمع','dr-cone'],['حارس','dr-net']];
function cleanT(t){t=String(t||'').trim();const p=t.split(/\s*[—–:]\s*/);const a=p[0]&&p[0].trim();return (a&&a.length>2)?a:t}
function drImg(t,key){if(key&&window.GEN&&GEN.drill&&GEN.drill[key])return GEN.drill[key];t=t||'';for(const k of DRIMG){if(t.indexOf(k[0])>=0)return 'img/'+k[1]+'.webp'}return 'img/dr-ball.webp'}
function isGenDrill(y,n){const k=y+'-'+n;return !!(window.GEN&&GEN.drill&&GEN.drill[k])}
function topView(y,n,d){const k=y+'-'+n,g=(window.GEN&&GEN.top&&GEN.top[k]);if(g)return '<div class="lab">شكل التمرين من فوق</div><img class="topv" src="'+g+'" alt=""><div class="cap">رسم توضيحي مولّد · التخطيط تقريبي</div>';
const TB=(window.GEN&&GEN.topBy)||{};const tx=((d&&d.theme_ar)||'')+' '+((d&&d.title_ar)||'')+' '+((d&&d.theme_en)||'');
const MAPK=[['rondo',['روندو','استحواذ','الاحتفاظ','possession','rondo']],['passing',['تمرير','التمرير','بناء اللعب','passing']],['slalom',['مراوغة','تحكم','dribbl','slalom','لمسة','المراوغة']],['zigzag',['تغيير الاتجاه','زجزاج','zigzag','الاستدارة','الدوران']],['shooting',['تسديد','ضرب الكرة','shooting','إنهاء','التسديد']],['ssg',['مباراة','مصغر','ضغط','تحول','small-sided','لعب حر','الانتقال','حارس']]];
for(const mk of MAPK){const low=tx.toLowerCase();if(TB[mk[0]]&&mk[1].some(w=>low.indexOf(w.toLowerCase())>=0))return '<div class="lab">شكل التمرين من فوق</div><img class="topv" src="'+TB[mk[0]]+'" alt=""><div class="cap">رسم توضيحي مولّد · التخطيط تقريبي</div>'}if(d&&d.g&&d.generated)return '<div class="lab">شكل التمرين من فوق</div>'+drillSvg(d.g)+'<div class="warn" style="font-size:14px;margin-top:6px">رسم تخطيطي تقريبي للمساحة — الأرقام والتفاصيل في النص تحته.</div>';return ''}
function cdrillPage(sk,wn){tabs('train');const P=(window.__BUNDLE&&window.__BUNDLE.plan)||null;
const st=P&&P.stages.find(x=>x.key===sk);const it=st&&st.items.find(x=>x.week===wn);
if(!st||!it||it.state!=='general'||!it.drill){location.hash='#/curriculum';return}
const g=it.drill,se=it.session;
let h=`<button class="back" onclick="location.hash='#/curriculum'">← الخطة الرسمية</button>`+hdr(it.name,st.ar+' · الأسبوع '+AR(it.week));
h+=`<div class="card"><span class="tag">تمرين عام</span><b class="h" style="display:block;margin-top:8px">هدف الأسبوع</b><p style="margin:4px 0">${esc(g.goal)}</p><p style="margin:0;color:var(--mute)">${esc(g.age||'')}</p></div>`;
h+=`<div class="card"><b class="h">أجزاء الوحدة · ${AR(se.total)} دقيقة</b><p style="margin:4px 0;color:var(--mute)">${esc(st.split)}</p><p style="margin:0;color:var(--mute)">الوحدة مش من خططك: التمرين الرئيسي تمرين عام معروف، وباقي الأجزاء على القواعد المتعارف عليها.</p></div>`;
se.parts.forEach(p=>{
 h+=`<div class="card"><span class="min">${AR(p.min)} د</span><span class="lab" style="margin:0">${esc(p.part)}</span><b class="h" style="display:block;margin-top:6px">${esc(p.title)}</b>`;
 if(p.org)h+=`<p style="margin:6px 0"><b>التنظيم:</b> ${esc(p.org)}</p>`;
 h+=`<ol style="margin:6px 0;padding-inline-start:20px">${p.steps.map(x=>`<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ol>`;
 if(p.points)h+=`<p style="margin:6px 0 2px"><b>نقاط التدريب:</b></p><ul style="margin:0;padding-inline-start:20px">${p.points.map(x=>`<li style="margin-bottom:6px">${esc(x)}</li>`).join('')}</ul>`;
 if(p.easy)h+=`<p style="margin:8px 0 0;color:var(--mute)">أسهل: ${esc(p.easy)}</p><p style="margin:2px 0 0;color:var(--mute)">أصعب: ${esc(p.hard)}</p>`;
 h+=`</div>`;
});
A.innerHTML=h}
function cntW(n){return n===10?'عشرة':n===11?'أحد عشر':n===12?'اثنا عشر':AR(n)}
function weeksW(n){return n===10?'عشرة أسابيع':n===11?'أحد عشر أسبوعًا':n===12?'اثنا عشر أسبوعًا':cntW(n)+' أسبوعًا'}
function agesW(a){const m=String(a||'').match(/(\d+)\D+(\d+)/);if(!m)return String(a||'');const ar=x=>String(x).replace(/\d/g,d=>'0123456789'[+d]);const hi=+m[2];return 'من '+ar(+m[1])+' إلى '+ar(hi)+' '+(hi<=8?'سنوات':'سنة')}
function splitChips(txt){
 const W={'10':'عشر دقائق','15':'خمس عشرة','20':'عشرون','25':'خمس وعشرون','30':'ثلاثون','5':'خمس'};
 const parts=String(txt||'').split(' / ');
 let h='<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:2px 0 10px">';
 parts.forEach(x=>{const m=x.match(/^(.*?)\s+([0-9]+)$/);
 const lab=m?(W[m[2]]||m[2]+' دقيقة'):'';
 h+='<span style="display:inline-block;border:1px solid #e7ddc9;border-radius:10px;padding:5px 10px;font:700 15px Cairo,sans-serif;color:#1f2328">'+
 esc(m?m[1]:x)+(lab?' <b style="font-weight:800">'+esc(lab)+'</b>':'')+'</span>'});
 h+='<span style="color:#6b7280;font:700 15px Cairo,sans-serif">= ستون دقيقة</span></div>';
 return h}
function curriculumPage(){tabs('train');const P=(window.__BUNDLE&&window.__BUNDLE.plan)||null;
if(!P||!P.stages||!P.stages.length){A.innerHTML=`<button class="back" onclick="location.hash='#/train'">← الفئات</button>`+hdr('الخطة الرسمية','10 / 12 / 12 أسبوع')+`<div class="card"><p>الخطة مش موجودة في النسخة دي. اقفل التطبيق وافتحه تاني عشان تسحب المحتوى من السيرفر.</p></div>`;return}
const cnt=st=>P.stages.reduce((a,s)=>a+s.items.filter(i=>i.state==='ok').length,0);
const ok=cnt(),miss=P.stages.reduce((a,s)=>a+s.items.filter(i=>i.state!=='ok').length,0);
let h=`<button class="back" onclick="location.hash='#/train'">← الفئات</button>`+hdr('الخطة الرسمية','أسبوع بالاسم من المنهج الرسمي')+`<div class="card"><b class="h">3 مراحل · 10 / 12 / 12 أسبوع</b><p style="margin:4px 0">كل أسبوع في المنهج مربوط بوحدة من خططك بنفس الموضوع. الأسبوع اللي ملهوش مطابق في خططك بياخد تمرين عام متعارف عليه بنفس الهدف ومناسب للسن، ومعلّم «تمرين عام».</p><p style="margin:0;color:var(--mute)">من خططك: ${AR(ok)} · تمرين عام: ${AR(miss)}</p></div>`;
P.stages.forEach(st=>{
 h+=`<div class="card"><h2 class="sec">${esc(st.ar)} <span class="tag">${weeksW(st.weeks)}</span></h2><p style="margin:0 0 6px;color:var(--mute)">${esc(agesW(st.ages))}</p>${splitChips(st.split)}`+((window.MIND&&MIND.stage)?'<div class="lab" style="margin:8px 0 4px">الخريطة الذهنية للقسم</div><div style="margin:0 0 12px">'+MIND.stage(st)+'</div>':'');
 st.items.forEach(it=>{
 if(it.state==='ok'){h+=`<button class="wk" onclick="location.hash='#/train/${it.year}/${it.n}'"><i>${AR(it.week)}</i><div><b>${esc(it.name)}</b> <span class="tag">من خططك</span><br><small style="color:var(--mute)">مواليد ${AR(it.year)} · الأسبوع ${AR(it.n)}</small></div></button>`}
 else if(it.state==='general'){h+=`<button class="wk" onclick="location.hash='#/cdrill/${st.key}/${it.week}'"><i>${AR(it.week)}</i><div><b>${esc(it.name)}</b> <span class="tag">تمرين عام</span><br><small style="color:var(--mute)">${esc(it.drill.title)}</small></div></button>`}
 else{h+=`<div class="wk" style="opacity:.8"><i>${AR(it.week)}</i><div><b>${esc(it.name)}</b><br><small style="color:var(--mute)">ناقص</small></div></div>`}
 });
 h+=`</div>`;
});
A.innerHTML=h}
function year(y){const Y=DATA[y];tabs('train');A.innerHTML=`<button class="back" onclick="location.hash='#/train'">← الفئات</button>`+hdr('مواليد '+AR(y),Y.age)+`<span class="phase">${esc(Y.phase)}</span><div style="height:12px"></div>`+Y.weeks.map(w=>`<button class="wk ${w.n>10?'ex':''}" onclick="location.hash='#/train/${y}/${w.n}'"><img class="wkt" src="${drImg(w.drill.theme_ar,y+'-'+w.n)}" alt="" loading="lazy"><i>${AR(w.n)}</i><div><b>${esc(w.drill.theme_ar)}</b>${w.plan?'<span class="tag" style="margin-inline-start:6px">خطة '+AR(w.plan.week)+'</span>':''}<br><small style="color:var(--mute)">${esc(cleanT(w.drill.title_ar))}</small></div></button>`).join('')}
function stepGallery(y,n){const G=window.GEN||{};let S=G.steps&&G.steps[y+'-'+n];if(S&&!Array.isArray(S))S=Object.keys(S).sort((a,b)=>a-b).map(k=>S[k]);if(!S||!S.length)return '';return '<div class="lab">الخطوات بالصور</div><div class="sgallery">'+S.map((u,i)=>`<figure><img src="${u}" alt=""><figcaption>${AR(i+1)}</figcaption></figure>`).join('')+'</div><div class="cap">صور مولّدة للخطوات · الترتيب والنص هو المرجع</div>'}
function step(cls,name,min,title,body,media){return `<div class="card step ${cls}">${media||''}<span class="min">${AR(min)} د</span><span class="lab" style="margin:0">${name}</span><div class="h">${esc(title)}</div><div>${body}</div></div>`}
function scrimBody(sm){
 let b=`<p style="margin:4px 0"><b>الهدف:</b> ${esc(sm.goal)}</p>`;
 b+=`<p style="margin:4px 0"><b>التنظيم:</b> ${esc(sm.organization)}</p>`;
 b+=`<p style="margin:8px 0 2px"><b>كيف تعمل:</b></p><ol style="margin:0;padding-inline-start:20px">${sm.steps.map(x=>`<li style="margin-bottom:4px">${esc(x)}</li>`).join('')}</ol>`;
 b+=`<p style="margin:8px 0 2px"><b>نقاط التدريب:</b></p><ul style="margin:0;padding-inline-start:20px">${sm.coaching_points.map(x=>`<li style="margin-bottom:4px">${esc(x)}</li>`).join('')}</ul>`;
 b+=`<p style="margin:8px 0 2px"><b>أخطاء شائعة:</b></p><ul style="margin:0;padding-inline-start:20px">${sm.mistakes.map(x=>`<li style="margin-bottom:4px">${esc(x)}</li>`).join('')}</ul>`;
 b+=`<p style="margin:8px 0 0"><b>التقدم:</b> ${esc(sm.progression)}</p>`;
 if(sm.cooldown)b+=`<div class="warn" style="margin-top:8px"><b>آخر 5 دقائق:</b> ${esc(sm.cooldown)}</div>`;
 return b}
function week(y,n){const Y=DATA[y],w=Y.weeks.find(x=>x.n==n);if(!w)return home();const d=w.drill,s=w.session,st=s.structure;tabs('train');
const m=i=>st[i]?parseInt(String(st[i].minutes).replace(/[0-9]/g,c=>'0123456789'.indexOf(c))):0;
const mins=p=>{const f=st.find(x=>x.part===p);return f?String(f.minutes).replace(/[0-9]/g,c=>'0123456789'.indexOf(c)):'';};
let h=`<button class="back" onclick="location.hash='#/train/${y}'">← أسابيع ${AR(y)}</button>`+hdr('الأسبوع '+AR(n)+' · '+esc(d.theme_ar),esc(d.theme_en)+' · مواليد '+AR(y));
h+=`<div class="card"><b class="h">فوائد الأسبوع</b><p style="margin:4px 0">${esc(d.goal)}</p>${s.coach_note?`<div class="warn">ملاحظة المدرب: <b>${esc(s.coach_note.title)}</b><br>${esc(s.coach_note.text)}</div>`:''}</div>`;
const SM=window.KG&&KG.M[y];if(SM)h+=`<div class="callout use"><b>مواليد ${AR(y)} (6 سنين وأصغر): ألعاب بس</b>الطفل يحس إنه بيلعب وكل لعبة بتبني مهارة. لعبة الأسبوع من الكتب اللي في مكتبتك، وباقي الأسبوع من الخطة القديمة بعد ما صغّرت الأعداد.</div>`+KG.gameCard(y,n);
h+=step('s-warm','1 · إحماء',mins('إحماء'),s.warm_up.title,esc(s.warm_up.text));
const still=`<img class="still" data-asset="stills/${y}-${n}.webp" alt="" onerror="this.remove()">`;
if(window.VIZ2&&window.DATA){try{VIZ2.apply(DATA)}catch(e){}}
const SK=(window.STILLS||{})[y+'-'+n];const stepsHtml=SK?`<div class="lab">الخطوات بالصور</div><div class="warn" style="font-size:14px">رسومات توضيحية من فوق: الدائرة الصفراء لاعب، الحمراء مدافع، الذهبية حارس، البرتقالي قمع. النص هو المرجع. صور اللاعب الأصفر رسومات بالذكاء الاصطناعي (التكنيك تقريبي)، والرسم من فوق هو المرجع للعدد والأماكن.</div>${d.steps.map((x,i)=>`<div class="ps"><div class="pn">${AR(i+1)}</div>${SK[i]?`<img data-asset="stills/${esc(SK[i].replace('.jpg','-pose.jpg'))}" alt="" loading="lazy" onerror="this.remove()"><img data-asset="stills/${esc(SK[i])}" alt="" loading="lazy">`:''}<p>${esc(x)}</p></div>`).join('')+((window.ASSUMED||[]).includes(y+'-'+n)?'<div class="warn" style="font-size:14px">العدد مفترض، عدّله حسب مجموعتك.</div>':'')+((window.NOTES||{})[y+'-'+n]?'<div class="warn" style="font-size:14px">'+esc(NOTES[y+'-'+n])+'</div>':'')+topView(y,n,d)}`:`<div class="lab">الخطوات</div><ol>${d.steps.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${topView(y,n,d)}`;
const dBody=`<span class="tag">${esc(d.setup_tag||'')}</span><span class="tag">${esc(d.video_length&&d.youtube_url?'فيديو '+d.video_length:'')}</span><div class="lab">الإعداد</div>${li(d.setup)}${window.ANIM?ANIM.weekly(d):''}${stepsHtml}${d.youtube_url?`<a class="yt" href="${esc(d.youtube_url)}" target="_blank" rel="noopener">▶ شاهد فيديو التمرين</a>`:''}${stepGallery(y,n)}<div class="lab">ركّز على</div>${li(d.coaching_points)}<div class="lab">تجنّب</div>${li(d.mistakes)}<div class="lab">تصعيب التمرين</div>${li(d.progression)}`;
h+=step('s-main',SM?'2 · نشاط من الخطة القديمة':'2 · تمرين رئيسي',mins('رئيسي'),cleanT(d.title_ar),dBody,'<img class="drhero" src="'+drImg(d.theme_ar,y+'-'+n)+'" alt="" loading="lazy"><div class="cap">'+(isGenDrill(y,n)?'رسم توضيحي مولّد · مش صورة من التمرين نفسه':'صورة تعبيرية · ليست صورة من التمرين نفسه')+'</div>');
const t=s.tactical_or_scrimmage;
if(s.scrimmage){h+=step('s-tac','3 · تكتيكي',mins('تكتيكي'),t.title,esc(t.text));h+=step('s-game',SM?'4 · لعب حر':'4 · تقسيمة',mins('تقسيمة'),s.scrimmage.title,scrimBody(s.scrimmage))}
else if(s.scrimmage_rule){h+=step('s-tac','3 · تكتيكي',mins('تكتيكي'),t.title,esc(t.text));h+=step('s-game',SM?'4 · لعب حر':'4 · تقسيمة',mins('تقسيمة'),'قاعدة التقسيمة',esc(s.scrimmage_rule.text))}
else{const p3=st[2]?st[2].part:'تطبيقي',p4=st[3];if(s.game_situation){h+=step('s-tac','3 · موقف لعب',mins('موقف لعب'),s.game_situation.title,esc(s.game_situation.text));if(s.five_v_five)h+=step('s-game','4 · تقسيمة 5 ضد 5',mins('تقسيمة 5 ضد 5'),s.five_v_five.title,esc(s.five_v_five.text))}else{h+=step('s-tac','3 · '+p3,mins(p3),t.title,esc(t.text));if(p4)h+=step('s-cool','4 · '+p4.part,p4.minutes.replace(/[0-9]/g,c=>'0123456789'.indexOf(c)),'',s.coach_note?esc(s.coach_note.text):'')}}
const nx=Y.weeks.find(x=>x.n==n+1),pv=Y.weeks.find(x=>x.n==n-1);
h+=`<div class="grid">${nx?`<button class="back" onclick="location.hash='#/train/${y}/${n+1}'">الأسبوع التالي →</button>`:'<span></span>'}${pv?`<button class="back" onclick="location.hash='#/train/${y}/${n-1}'">← الأسبوع السابق</button>`:'<span></span>'}</div>`;
A.innerHTML=h;scrollTo(0,0)}

const srcHtml=t=>(t.src&&String(t.src).indexOf('المصدر موثّق')===0)?'<a class="ok" href="#/acad/refs" style="display:block;margin-bottom:10px;font-size:15px;color:inherit;text-decoration:none;font-weight:800">'+esc(t.src)+' ←</a>':'<div class="ok" style="margin-bottom:10px;font-size:15px">'+esc(t.src||'')+'</div>';
function page(k){const P=PAGES[k],t=TABS.find(x=>x[0]===k);tabs();let h=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr(P.title,P.sub);
h+=`<div class="warn" style="margin-bottom:14px">${esc(P.label)}</div>`;
if(P.topics){if(k==='grow')h+=`<button class="newb" onclick="location.hash='#/acad/s1'"><b>النسخة المرئية الجديدة</b><span>النمو والتطور الحركي: رسومات وخطوات واختبارات ومراجع بصفحاتها ←</span></button>`;P.topics.forEach(t=>{h+=`<div class="card"><h2 class="sec">${esc(t.h)}</h2>${srcHtml(t)}`+(t.links?`<div class="lk">${t.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${({v:'▶ فيديو',m:' موقع'})[l[2]]||''} ${esc(l[0])}</a>`).join('')}</div>`:'')+t.parts.map((p,i)=>blk(p,i)).join('')+`</div>`});A.innerHTML=h;scrollTo(0,0);return}
P.blocks.forEach(b=>{h+=`<div class="card"><h2 class="sec">${esc(b.h)}</h2>`;if(b.book)h+=`<div class="ok" style="margin-bottom:8px"> من الكتاب: ${esc(b.book)}</div>`;
if(b.p)h+=`<p>${esc(b.p)}</p>`;
if(b.cards)h+=b.cards.map((c,i)=>`<div class="mini m${i%5}"><b>${esc(c[0])}</b><div>${esc(c[1])}</div></div>`).join('');
if(b.steps)h+='<ol>'+b.steps.map(x=>`<li>${esc(x)}</li>`).join('')+'</ol>';
if(b.say)h+=`<div class="say"><b> قل هكذا</b>${li(b.say)}</div>`;
if(b.list)h+=li(b.list);
if(b.two)h+=`<div class="two"><div class="good"><b> الصح</b>${li(b.two.good)}</div><div class="bad"><b> الغلط</b>${li(b.two.bad)}</div></div>`;
if(b.note)h+=`<div class="warn">${esc(b.note)}</div>`;h+=`</div>`});A.innerHTML=h;scrollTo(0,0)}

function termsPage(){tabs();const all=TERMS;A.innerHTML=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr('المصطلحات','مصطلحات الكورة مجمّعة بالعربي والإنجليزي')+`<div class="warn" style="margin-bottom:12px">شرح مبسط من إعداد المساعد، ليس من كتاب بعينه.</div><input id="q" class="srch" placeholder=" دوّر عن مصطلح...">`+`<div class="gtabs" id="gt"></div><div id="tl"></div>`;let cur=-1;
const draw=q=>{q=q.trim().toLowerCase();$('#gt').innerHTML=`<button class="gt ${cur<0?'on':''}" data-i="-1">الكل</button>`+all.map((g,i)=>`<button class="gt ${cur===i?'on':''}" data-i="${i}">${esc(g.g)}</button>`).join('');$('#gt').querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw($('#q').value)});$('#tl').innerHTML=all.map((g,gi)=>{if(cur>=0&&gi!==cur)return '';const it=g.t.filter(x=>!q||(x[0]+x[1]+x[2]).toLowerCase().includes(q));return it.length?`<div class="card"><h2 class="sec">${esc(g.g)} <span class="tag">${AR(it.length)}</span></h2>`+it.map(x=>`<div class="term ${g.c}"><b>${esc(x[0])}</b> <span class="en">${esc(x[1])}</span><div>${esc(x[2])}</div></div>`).join('')+`</div>`:''}).join('')||'<div class="card soon">مفيش نتيجة.</div>'};
draw('');$('#q').oninput=e=>draw(e.target.value);scrollTo(0,0)}

function soon(k){location.hash='#/';return}
function guide(k){const P=PAGES[k];if(!P)return '';let h=`<h2 class="sec" style="margin:22px 0 10px">${esc(P.title)}</h2>`;P.topics.forEach(t=>{h+=`<div class="card"><h2 class="sec">${esc(t.h)}</h2>${srcHtml(t)}`+t.parts.map((p,i)=>blk(p,i)).join('')+`</div>`});return h}
function enPage(){const E=window.EN||{groups:[]};tabs();let h=`<button class="back" onclick="location.hash='#/'">← الرئيسية</button>`+hdr(E.title,E.sub)+`<div class="warn" style="margin-bottom:12px">${esc(E.label)}</div><div class="card"><input id="enq" placeholder="دوّر على كلمة بالعربي أو بالإنجليزي…" autocomplete="off" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:inherit;font-family:Cairo;font-size:16px"></div>`;
h+='<div id="enlist">'+E.groups.map(g=>`<div class="card" data-g><h2 class="sec">${esc(g.g)}</h2>`+g.items.map(it=>`<div class="enrow" data-k="${esc((it[0]+' '+it[1]+' '+it[2]).toLowerCase())}"><div class="enw" dir="ltr">${esc(it[0])}</div><div class="enp">${esc(it[1])}</div><div class="enm">${esc(it[2])}</div></div>`).join('')+`</div>`).join('')+'</div>';
A.innerHTML=h;scrollTo(0,0);const q=document.getElementById('enq');if(q)q.oninput=()=>{const v=q.value.trim().toLowerCase();document.querySelectorAll('#enlist [data-g]').forEach(c=>{let n=0;c.querySelectorAll('.enrow').forEach(r=>{const s=!v||r.dataset.k.indexOf(v)>=0;r.style.display=s?'':'none';if(s)n++});c.style.display=n?'':'none'})}}
function route0(){if(!ok())return gate();if(!window.DATA||!Object.keys(window.DATA).length){A.innerHTML='<div class="card"><h2 class="sec">محتاج تحديث</h2><p>بيانات التدريب مش موجودة في النسخة دي. اقفل التطبيق وافتحه تاني عشان تسحب المحتوى من السيرفر.</p></div>';return}const p=location.hash.replace(/^#\/?/,'').split('/');paint(p[0]);A.classList.remove('in');void A.offsetWidth;A.classList.add('in');if(!p[0])return mainHome();if(p[0]==='train'){if(p[1]&&DATA[p[1]]){return p[2]?week(p[1],+p[2]):year(p[1])}return home()}p[0]==='cdrill'?cdrillPage(p[1],+p[2]):p[0]==='curriculum'?curriculumPage():p[0]==='en'?enPage():p[0]==='acad'?acadRoute(p.slice(1)):p[0]==='terms'?termsPage():p[0]==='sheet'?(sheetPage(p[1]),(!p[1]||!p[1].startsWith('p'))&&A.insertAdjacentHTML('beforeend',guide('sheetg'))):p[0]==='plan'?(planPage(p[1]),!p[1]&&A.insertAdjacentHTML('beforeend',guide('plang'))):p[0]==='review'?(reviewPage(),A.insertAdjacentHTML('beforeend',guide('reviewg'))):PAGES[p[0]]?page(p[0]):soon(p[0])}

if('serviceWorker' in navigator){
 const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
 if(!had||window.__reloaded)return;window.__reloaded=1;
 const go=()=>{const busy=document.getElementById('offp')||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName));if(busy){setTimeout(go,4000)}else location.reload()};
 setTimeout(go,600)});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update&&r.update()}).catch(()=>{}));
}
