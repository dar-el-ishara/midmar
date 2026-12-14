/* app.js */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function num(v){var x=parseFloat(String(v).replace(',','.'));return isFinite(x)?x:NaN}
function r1(x){return Math.round(x*10)/10}
function r0(x){return Math.round(x)}
/* ---------- arabic digits layer ---------- */
var ARD={'0':'\u0660','1':'\u0661','2':'\u0662','3':'\u0663','4':'\u0664','5':'\u0665','6':'\u0666','7':'\u0667','8':'\u0668','9':'\u0669'};
var SKIPN={'SCRIPT':1,'STYLE':1,'CODE':1,'TEXTAREA':1,'INPUT':1};
function arText(s){return String(s);} /* الأرقام لاتينية دائمًا */
function latinBlock(node){
 var p=node.parentNode;
 for(var i=0;i<3&&p&&p.className!==undefined;i++,p=p.parentNode){
 var c=String(p.className||'');
 if(/(^|\s)en(\s|$)|refen|(^|\s)src(\s|$)|srclink/.test(c))return true;
 }
 return false;
}
function arNode(t){
 if(!t||!t.nodeValue)return;
 var p=t.parentNode;if(!p||SKIPN[p.nodeName])return;
 var v=t.nodeValue;
 if(!/[0-9\u0660-\u0669]/.test(v))return;
 if(/[0-9\u0660-\u0669]/.test(v)&&p.nodeType===1){var cs=window.getComputedStyle(p);if(cs&&parseFloat(cs.fontSize)<18)p.classList.add('num18')}
 if(!/[\u0600-\u06FF]/.test(v)&&latinBlock(t))return;
 var nv=arText(v);if(nv!==v)t.nodeValue=nv;
}
var ARSEEN=window.WeakSet?new WeakSet():null;
function arDigits(root){
 if(!root||!document.createTreeWalker)return;
 if(ARSEEN&&root.nodeType===1){if(ARSEEN.has(root))return;ARSEEN.add(root)}
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),n;
 while((n=w.nextNode()))arNode(n);
 var els=root.querySelectorAll?root.querySelectorAll('[placeholder]'):[];
 for(var i=0;i<els.length;i++){var ph=els[i].getAttribute('placeholder');if(ph&&/[0-9]/.test(ph))els[i].setAttribute('placeholder',arText(ph))}
}
function startArObs(){
 if(!window.MutationObserver)return;
 var mo=new MutationObserver(function(ms){
 for(var i=0;i<ms.length;i++){var m=ms[i];
 if(m.type==='characterData'){arNode(m.target);continue}
 for(var j=0;j<m.addedNodes.length;j++){var nd=m.addedNodes[j];
 if(nd.nodeType===3)arNode(nd);
 else if(nd.nodeType===1&&!SKIPN[nd.nodeName])arDigits(nd);
 }}
 });
 ['app','hd','nav'].forEach(function(id){var el=document.getElementById(id);if(el)mo.observe(el,{childList:true,subtree:true,characterData:true})});
}
/* ---------- storage ---------- */
var KEY='snpp_v1';
var S;
function load(){try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
 S.done=S.done||{};S.quiz=S.quiz||{};S.profiles=S.profiles||[];S.custom=S.custom||[];S.seen=S.seen||0;S.active=S.active||null}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
load();
function applyTheme(){document.body.className=''}
applyTheme();
/* ---------- helpers ---------- */
function Z(n){return n===0?'0':n}
function fmtz(v,d){return Number(v)===0?'صفر':fmt(v,d)}
function rz0(v){return Number(v)===0?'صفر':r0(v)}
function rz1(v){return Number(v)===0?'صفر':r1(v)}
function U(n){return n===1?'درس واحد':n===2?'درسان':(n<=10?n+' دروس':n+' درسا')}
var ORD=['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة','الثالثة عشرة','الرابعة عشرة','الخامسة عشرة'];
var SUPPS=[
{id:'protein',ar:'مكملات البروتين',en:'Protein supplements',what:'مساحيق أو مشروبات تزيد البروتين اليومي.',ev:'تحليل Morton 2018 (49 دراسة، 1863 مشاركا): تحسّن طفيف في القوة والكتلة الخالية من الدهون مع التمرين المقاوم لدى الأصحاء البالغين، ونص الملخص: تقل فعالية المكمل مع تقدم العمر وتزيد مع خبرة التدريب.',lim:'لا تضيف مكسبا بعد نحو 1.6 جم/كجم/يوم إجمالا. معظم الدراسات على بالغين؛ UEFA تذكر أن من 1.6 إلى 2.2 جم/كجم يمكن تحقيقها من الغذاء المختلط.',risk:'لم تُقرأ مصادر عن مخاطر محددة. جودة المنتج غير مضمونة.',cau:'مصدر الأمان: لم يُتحقق من مصدر. استشر مختصا.',avoid:'القاصرون: موقف SDA أن المكملات للأداء غير مناسبة وغير ضرورية.',dop:'لم يتحقق التطبيق من موقف المكافحة لهذا المكمل.',src:['PROT','UEFA','SDA']},
{id:'creatine',ar:'الكرياتين',en:'Creatine',what:'مركب طبيعي في اللحم والسمك، يُباع مكملا (مونوهيدرات غالبا).',ev:'ISSN: يرفع مخزون الكرياتين في العضلة ويحسّن الأداء عالي الشدة المتقطع في دراسات كثيرة؛ NIH ODS: فائدة قليلة في رياضات التحمل.',lim:'تفاوت في الاستجابة بين الأفراد، وبعض الدراسات تشير لمكسب أقل لدى النساء؛ أغلب الدراسات على الرجال.',risk:'ODS: زيادة وزن بسبب احتباس الماء، وغثيان وإسهال وتشنج عضلي كحالات متفرقة. ISSN: لم تجد أن الكرياتين يزيد الجفاف أو التشنج في دراسات ذكرتها.',cau:'ODS: الدراسات على بالغين رياضيين مدربين.',avoid:'القاصرون (SDA)، ومن لديه مرض كلوي أو يتناول أدوية: يُسأل الطبيب (تحذير عام من التطبيق).',dop:'ISSN: لا تحظره أي منظمة رياضية، لكن بعضها يمنع تقديم بعض المكملات للرياضيين من الفرق.',src:['CRE','ODS','SDA']},
{id:'caffeine',ar:'الكافيين',en:'Caffeine',what:'منبه موجود في القهوة والشاي والمشروبات والأقراص.',ev:'ISSN 2021: فائدة صغيرة إلى متوسطة في التحمل والسرعة والقفز والقوة عند من 3 إلى 6 ملجم/كجم لدى البالغين، وأكثر ثباتا في التحمل. جرعات عالية جدا (9 ملجم/كجم) ترفع الآثار الجانبية.',lim:'التفاوت بين الأفراد كبير (وراثي وتعوّد).',risk:'تأثير على النوم والقلق عند بعض الأشخاص.',cau:'ISSN: التوقيت الأكثر شيوعا قبل التمرين بـ60 دقيقة.',avoid:'القاصرون (غير مناسب)، الحوامل، القلبيون: يُسأل الطبيب.',dop:'ISSN: كافيين مُراقَب من WADA وليس محظورا حاليا؛ حد البول 12 ميكروجرام/مل يعادل نحو 10 ملجم/كجم عن طريق الفم.',src:['CAF','SDA']},
{id:'arginine',ar:'أرجينين',en:'Arginine',what:'حمض أميني يُسوّق لتحسين تدفق الدم.',ev:'ODS: تجارب محدودة بنتائج متضاربة؛ أثر ضئيل أو معدوم على توسع الأوعية.',lim:'لا دليل كاف.',risk:'ODS: أعراض معدية (إسهال، غثيان) مع الجرعات الأكبر.',cau:'',avoid:'القاصرون.',dop:'لم يتحقق.',src:['ODS']},
{id:'betaine',ar:'بيتايين',en:'Betaine',what:'مركب يُسوّق لزيادة القوة.',ev:'ODS: تحسن محتمل متواضع في القوة والقدرة في دراسات صغيرة ونتائجها متضاربة.',lim:'تجارب قليلة على رجال.',risk:'ODS: لا آثار جانبية معروفة.',cau:'',avoid:'القاصرون.',dop:'لم يتحقق.',src:['ODS']},
{id:'tribulus',ar:'تريبولوس',en:'Tribulus terrestris',what:'نبات يُسوّق لرفع التستوستيرون.',ev:'ODS: لا أثر على القوة أو كتلة الجسم الخالية من الدهون أو الهرمونات.',lim:'تجارب صغيرة وقصيرة.',risk:'ODS: الأمان غير مدروس جيدا.',cau:'',avoid:'القاصرون.',dop:'لم يتحقق.',src:['ODS']},
{id:'antler',ar:'قرن الأيل المخملي',en:'Deer antler velvet',what:'منتج يُسوّق لعوامل نمو.',ev:'ODS: لا دليل على تحسين التحمل أو القوة.',lim:'تجارب قليلة.',risk:'ODS: الأمان غير مدروس جيدا.',cau:'',avoid:'القاصرون.',dop:'لم يتحقق.',src:['ODS']},
{id:'balanine',ar:'بيتا-ألانين',en:'Beta-alanine',what:'حمض أميني غير بروتيني يرفع الكارنوسين في العضلة، وهو يخفف حموضة العضلة أثناء الجهد.',ev:'ISSN 2015: جرعة من 4 إلى 6 جم يوميا لمدة من 2 إلى 4 أسابيع على الأقل تحسّن الأداء، والأثر أوضح في المهام المفتوحة التي تدوم من 1 إلى 4 دقائق. الدراسات على جهد يزيد عن 25 دقيقة قليلة.',lim:'ISSN: يحتاج أبحاثا أكثر للقوة وللتحمل بعد 25 دقيقة. الأثر يحتاج أسابيع، وليس جرعة قبل المباراة.',risk:'ISSN: العَرَض الوحيد المسجل هو التنميل (باريستيزيا)، شائع فوق 800 ملجم دفعة واحدة، ويزول عادة خلال 60 إلى 90 دقيقة، ويقل بجرعات مقسمة أو بالمنتج بطيء الإطلاق. لا دليل أنه ضار.',cau:'الموقف يصف الأمان للأصحاء البالغين بجرعات الدراسات (معلومات محدودة).',avoid:'القاصرون (لم يُقرأ مصدر للفئة العمرية).',dop:'لم يتحقق.',src:['BA']},
{id:'bcaa',ar:'الأحماض الأمينية متفرعة السلسلة',en:'BCAAs',what:'ليوسين وأيزوليوسين وفالين.',ev:'ODS: دليل ضعيف على تحسين أداء التحمل الهوائي؛ قد تؤخر الإحساس بالتعب لدى البعض.',lim:'أبحاث محدودة.',risk:'لم تُقرأ تفاصيل.',cau:'',avoid:'القاصرون.',dop:'لم يتحقق.',src:['ODS']}
];
var PENDING_SUPP=['إلكتروليتات (لم تُقرأ مصادرها بعد)','فيتامينات ومعادن (لم تُقرأ مصادرها بعد)','مكملات أخرى (لم تُقرأ بعد)'];

function srcList(keys){return '<ul class="srcs">'+keys.map(function(k){var s=SRC[k],ar=(typeof SRCT!=='undefined'&&SRCT[k])?SRCT[k]:'';return '<li class="sref">'+(ar?'<div class="refar">'+esc(ar)+'</div>':'')+'<div class="refen">'+esc(s.n)+'</div><div class="src">'+esc(s.r)+'</div><a class="btn alt sm srclink" href="'+s.u+'" target="_blank" rel="noopener">افتح المصدر</a></li>'}).join('')+'</ul>'}
function allFoods(){return FOODS.concat(S.custom.map(function(c){return {id:c.id,ar:c.ar,en:c.ar,usda:'',cat:c.cat,state:'ready',n:c.n,portion:null,custom:true}}))}
function foodById(id){var a=allFoods();for(var i=0;i<a.length;i++)if(a[i].id===id)return a[i];return null}
function nv(f,k,g){var v=f.n[k];return v==null?null:v*g/100}
function lessonList(){return Object.keys(LESSONS)}
function pct(){var t=lessonList().length,d=lessonList().filter(function(k){return S.done[k]}).length;return {t:t,d:d,p:t?r0(d*100/t):0}}
function disc(){return '<div class="card"><h2 style="margin-top:0">حدود التطبيق</h2><div>تعليمي فقط. ليس بديلا عن الطبيب أو أخصائي التغذية الرياضية المرخص، ولا يقدم تشخيصا أو خطة علاجية. المحتوى من إعداد الباني من مصادر منشورة، وآخر مراجعة: '+(typeof REVIEWED_AR!=='undefined'?REVIEWED_AR:REVIEWED)+'.</div><div class="tag">في الطوارئ الطبية اتصل بالإسعاف فورا.</div></div>'}
function head(t,back){var hd=document.getElementById('hd');
 if(hd){hd.innerHTML='<a class="hbtn'+(back?'':' off')+'" href="#'+(back||'/home')+'" aria-label="رجوع">'+ICO.back+'</a><div class="httl">'+t+'</div><a class="hbtn" href="#/home" aria-label="الرئيسية">'+ICO.home+'</a>'}
 return ''}
/* ---------- router ---------- */
var ICO={
back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
home:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.8 12 3.5l9 7.3"/><path d="M5.6 9.6V20h12.8V9.6"/><path d="M9.8 20v-5.4h4.4V20"/></svg>',
academy:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5z"/><path d="M6 10.6V15c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.4"/><path d="M21.5 8.5v5"/></svg>',
exam:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M9.4 12.6l1.8 1.8 3.6-3.8"/></svg>',
tools:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V11"/><path d="M10 20V5"/><path d="M16 20v-6"/><path d="M22 20H2"/></svg>',
foods:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8.4c-1-1.2-2.4-1.9-4-1.9C5.4 6.5 3.5 8.8 3.5 12c0 4 2.6 7.8 5.2 7.8 1 0 1.7-.4 3.3-.4s2.3.4 3.3.4c2.6 0 5.2-3.8 5.2-7.8 0-3.2-1.9-5.5-4.5-5.5-1.6 0-3 .7-4 1.9z"/><path d="M12 8.4V6.6c0-1.7 1.1-3 2.7-3.4"/></svg>',
more:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
sweat:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5c3.2 4 5.5 6.6 5.5 9.4A5.5 5.5 0 0 1 12 18.4a5.5 5.5 0 0 1-5.5-5.5c0-2.8 2.3-5.4 5.5-9.4z"/></svg>',
supp:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-35 12 12)"/><path d="M9.5 9.2 14.5 14.8"/></svg>',
cases:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l2.6 4.9-2.6 1.4-2.6-1.4L12 7.5z"/><path d="M12 13.8V16"/></svg>',
profile:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
qa:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5h16v10H9l-5 4v-14z"/><path d="M8.5 10.5h7"/></svg>',
status:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 3.5h6v3H9z"/><path d="M8.5 12h7M8.5 15.5h5"/></svg>',
sources:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.4 5.3 8.4 4.8 5 5v13c3.4-.2 5.4.3 7 1.5 1.6-1.2 3.6-1.7 7-1.5V5c-3.4-.2-5.4.3-7 1.5z"/><path d="M12 6.5V19"/></svg>',
intro:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3v18"/><path d="M6.5 4.5h11l-2.6 4 2.6 4h-11"/></svg>',
 calc:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M8 7.5h8"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
meal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.5h17"/><path d="M5 11.5a7 7 0 0 1 14 0"/><path d="M12 20v-3"/><path d="M8 20h8"/></svg>'
};
var routes={};
function actP(){return ((S.profiles||[]).filter(function(p){return p.id===S.active})[0])||null}
function actLine(){var p=actP();if(!p)return null;var d=document.createElement('div');d.className='card tag';d.textContent='اللاعب النشط: '+p.name+(p.age?' · '+p.age+' سنة':'')+(p.level?' · '+p.level:'');return d}
function go(){var h=location.hash.replace(/^#/,'')||'/home';var p=h.split('?')[0].split('/').filter(Boolean);var name=p[0]||'home';var f=routes[name]||routes.home;try{$('#app').innerHTML=f(p.slice(1),h.indexOf('?')>0?decodeURIComponent(h.split('?')[1]):'')}catch(e){$('#app').innerHTML='<div class="card bad">حدث خطأ: '+esc(e.message)+'</div>'}
 arDigits(document.getElementById('app'));arDigits(document.getElementById('hd'));
 window.scrollTo(0,0);nav(name);arDigits(document.getElementById('nav'));if(!window.__arObs){window.__arObs=1;startArObs()}try{if(name==='calc'||name==='meal'||name==='sweat'){var _d=actLine(),_ap=document.getElementById('app');if(_d&&_ap){if(_ap.firstChild)_ap.insertBefore(_d,_ap.firstChild);else _ap.appendChild(_d)}}}catch(e){}
 if(window._after){var a=window._after;window._after=null;a()}}
function nav(n){var items=[['home','home','الرئيسية'],['academy','academy','الأكاديمية'],['tools','tools','الأدوات'],['foods','foods','الأطعمة'],['more','more','المزيد']];
 var grp={home:'home',academy:'academy',module:'academy',lesson:'academy',tools:'tools',calc:'tools',meal:'tools',sweat:'tools',cases:'tools',case:'tools',exam:'academy',foods:'foods',food:'foods'};var cur=grp[n]||'more';
 $('#nav').innerHTML=items.map(function(i){return '<a href="#/'+i[0]+'" class="'+(i[0]===cur?'on':'')+'"><b>'+ICO[i[1]]+'</b><span>'+i[2]+'</span></a>'}).join('');
 var nv=document.getElementById('nav'),ap=document.getElementById('app');
 if(nv&&ap){ap.style.paddingBottom=Math.max(90,Math.ceil(nv.getBoundingClientRect().height+24))+'px'}}
window.addEventListener('hashchange',go);
/* ---------- first-run intro ---------- */
var APP_INTRO={
 t:'التغذية الرياضية والأداء',
 s:'مرجع عربي مبني على مصادر قُرئت فعلًا، يشرح تغذية اللاعب من الأساس إلى يوم المباراة: الأكل، والسوائل، والمكملات، والاستشفاء، بأرقام محسوبة وخطوات تنفيذ.',
 b:['دروس معمّقة، كل درس بمصادره والجزء المأخوذ منها.',
 'أدوات حساب: الطاقة والماكرو، وفقد السوائل، ومصمم وجبات من قاعدة بيانات الأطعمة.',
 'اختبار شامل من سؤال لكل درس، وملف لاعب يحفظ تقدمك على جهازك.']
};
routes.intro=function(){
 var I=APP_INTRO;
 return head('ما هذا التطبيق؟','/home')+
 '<div class="card"><h1 style="color:var(--pri);margin:0 0 10px;font-size:1.25rem">'+esc(I.t)+'</h1><div>'+esc(I.s)+'</div></div>'+
 '<div class="card"><h2 style="margin-top:0">ماذا يفعل هذا التطبيق</h2><ul>'+I.b.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>'+disc()+
 '<button class="btn" id="introGo" style="width:100%">ابدأ</button>';
};
document.addEventListener('click',function(e){if(e.target&&e.target.id==='introGo'){S.seen=1;save();location.hash='#/home'}});
/* ---------- home ---------- */
routes.home=function(){var p=pct();var last=S.last&&LESSONS[S.last]?S.last:null;var next=lessonList().filter(function(k){return !S.done[k]})[0];
 return head('التغذية الرياضية والأداء','')+'<div class="card"><div class="row" style="align-items:center"><div class="tag" style="flex:2">نظام متكامل للتغذية الرياضية والاستشفاء</div></div></div>'+
 '<input id="q" placeholder="ابحث في الدروس والأطعمة والمصطلحات..." onkeydown="if(event.key===\'Enter\')location.hash=\'#/search?\'+encodeURIComponent(this.value)">'+
 '<div class="card"><b>تقدمك التعليمي</b><div class="bar"><i style="width:'+p.p+'%"></i></div><div class="tag">'+(p.d?'<span class="num">'+p.d+' من '+p.t+'</span> درسا'+(p.d===p.t?' (أكملت كل الدروس)':''):'لم تبدأ أي درس بعد، من أصل <span class="num">'+p.t+'</span> درسا')+' (التطبيق فيه 15 وحدة، منها '+MODULES.filter(function(m){return m.l.length}).length+' لها دروس حاليا)</div></div>'+
 (next?'<div class="card click" onclick="location.hash=\'#/lesson/'+next+'\'"><div class="tag">'+(last?'أكمل':'ابدأ')+' الدرس التالي</div><b>'+esc(LESSONS[next].ar)+'</b></div>':'')+
 '<div class="grid">'+
 [['#/academy','academy','الأكاديمية','وحدات ودروس معمقة'],['#/calc','calc','مختبر الاحتياجات','حسابات الجسم والطاقة'],['#/meal','meal','مصمم الوجبات','من قاعدة بيانات'],['#/foods','foods','مكتبة الأطعمة',allFoods().length+' صنفا'],['#/sweat','sweat','الترطيب','حاسبة العرق'],['#/supp','supp','المكملات','موسوعة محايدة'],['#/exam','exam','الاختبار الشامل','سؤال من كل درس'],['#/cases','cases','حالات تطبيقية',CASES.length+' حالات'],['#/profile','profile','ملف اللاعب','يحفظ على جهازك']].map(function(c){return '<div class="card sc click" onclick="location.hash=\''+c[0]+'\'"><div class="ico">'+ICO[c[1]]+'</div><b>'+c[2]+'</b><div class="tag">'+c[3]+'</div></div>'}).join('')+'</div>'+
 '<div class="card click" onclick="location.hash=\'#/qa\'"><span class="ico inl">'+ICO.qa+'</span> <b>مساعد التغذية (أسئلة وأجوبة محلية)</b><div class="tag">ليس ذكاء اصطناعيا، بل قاعدة أجوبة مكتوبة مسبقا</div></div>'+
 '<div class="card click" onclick="location.hash=\'#/status\'"><span class="ico inl">'+ICO.status+'</span> <b>حالة التطبيق</b><div class="tag">ما اكتمل وما لم يكتمل</div></div>';
};
/* ---------- final exam ---------- */
function examSet(){
 var ks=Object.keys(LESSONS);var n=(S.examN||0);S.examN=n+1;save();
 var out=[];
 ks.forEach(function(k,i){
 var L=LESSONS[k],D=(typeof DEEP!=='undefined'&&DEEP[k])||{},Q=(D.quiz||L.quiz||[]);
 if(!Q.length)return;
 var q=Q[(i+n)%Q.length],opts=q.o.slice(),a=q.a;
 if((i+n)%2===1){opts=opts.slice().reverse();a=opts.length-1-q.a}
 out.push({k:k,ar:L.ar,q:q.q,o:opts,a:a,e:q.e});
 });
 return out;
}
routes.exam=function(){
 var set=examSet();
 var best=S.exam?'<div class="tag">أفضل نتيجة سابقة: '+Z(S.exam.score)+' من '+S.exam.total+'</div>':'<div class="tag">لم تُجرِ هذا الاختبار من قبل.</div>';
 var html=set.map(function(q,qi){return '<div class="card"><b>'+(qi+1)+'. '+esc(q.q)+'</b><div class="tag">درس: '+esc(q.ar)+'</div>'+q.o.map(function(o,oi){return '<button class="opt" data-q="'+qi+'" data-o="'+oi+'">'+esc(o)+'</button>'}).join('')+'<div class="tag" id="x'+qi+'"></div></div>'}).join('');
 window._after=function(){
 var done={},sc=0,wrong=[];
 [].forEach.call(document.querySelectorAll('.opt'),function(b){b.onclick=function(){
 var qi=+b.dataset.q;if(done[qi])return;done[qi]=1;var q=set[qi],o=+b.dataset.o;
 if(o===q.a){sc++;b.classList.add('right')}else{b.classList.add('wrong');wrong.push(q)}
 var ex=document.getElementById('x'+qi);if(ex)ex.textContent=(o===q.a?'صحيح. ':'خطأ. ')+q.e;
 if(Object.keys(done).length===set.length){
 var p=r0(sc*100/set.length);
 var msg='نتيجتك: '+Z(sc)+' من '+set.length+' ('+p+'%). ';
 if(!S.exam||sc>S.exam.score){S.exam={score:sc,total:set.length,at:new Date().toISOString()};save();msg+='وهذه أفضل نتيجة لك حتى الآن.'}
 var wl=wrong.length?'<h2>راجع هذه الدروس</h2>'+wrong.map(function(w){return '<div class="card click" onclick="location.hash=\'#/lesson/'+w.k+'\'"><b>'+esc(w.ar)+'</b><div class="tag">'+esc(w.q)+'</div></div>'}).join(''):'<div class="card ok">كل الإجابات صح.</div>';
 var box=document.getElementById('xr');if(box)box.innerHTML='<div class="card ok">'+esc(msg)+'</div>'+wl;
 }
 }});
 };
 return head('الاختبار الشامل','/academy')+'<div class="card"><b>'+set.length+' سؤالًا، سؤال من كل درس</b><div class="tag">يتغيّر ترتيب الأسئلة والخيارات في كل مرة تفتحه. أجب لتعرف التصحيح فورًا، وفي النهاية ترى الدروس التي تحتاج مراجعة.</div>'+best+'</div>'+html+'<div id="xr"></div>';
};
/* ---------- academy ---------- */
routes.academy=function(){var q='';var ks=Object.keys(LESSONS);var tw=0;ks.forEach(function(k){tw+=lessonWords((typeof DEEP!=='undefined'&&DEEP[k])||{},LESSONS[k])});return head('الأكاديمية','/home')+'<div class="card click" onclick="location.hash=\'#/exam\'"><b>الاختبار الشامل</b><div class="tag">'+ks.length+' سؤالا، سؤال من كل درس، وتصحيح فوري</div></div>'+'<div class="tag">'+ks.length+' درسا معمقا، مجموع '+tw+' كلمة، بمتوسط '+Math.round(tw/ks.length)+' كلمة للدرس. كل درس فيه شرح من الصفر وخطوات وأمثلة ومصطلحات وأخطاء شائعة ومصادر مقروءة.</div>'+MODULES.map(function(m,i){var has=m.l.length;var d=m.l.filter(function(k){return S.done[k]}).length;return '<div class="card click" onclick="location.hash=\'#/module/'+m.id+'\'"><div class="tag">'+(ORD[i]?'الوحدة '+ORD[i]:'')+'</div><b>'+m.ar+'</b><div class="tag">'+(d?(d===has?'أنجزت '+(has===1?'الدرس الوحيد':'كل الدروس'):'<span class="num">'+d+' من '+has+'</span> '+(has===2?'درسين':has<=10?'دروس':'درسا')):'لم تبدأ'+(has===1?' الدرس':has===2?' أي درس من درسين':' أي درس من <span class="num">'+has+'</span> دروس'))+'</div></div>'}).join('')};
routes.module=function(a){var m=MODULES.filter(function(x){return x.id===a[0]})[0];if(!m)return head('غير موجود','/academy');
 var tw=0;m.l.forEach(function(k){tw+=lessonWords((typeof DEEP!=='undefined'&&DEEP[k])||{},LESSONS[k])});
 var intro=m.intro?'<div class="card">'+esc(m.intro)+'</div>':'';
 var d=m.l.filter(function(k){return S.done[k]}).length;
 var meta='<div class="tag">'+U(m.l.length)+'، مجموع '+tw+' كلمة، '+(d?'أنجزت <span class="num">'+d+'</span> منها':'لم تبدأ أي درس منها')+'.</div>';
 return head(m.ar,'/academy')+intro+meta+(m.l.length?m.l.map(function(k){var L=LESSONS[k];return '<div class="card click" onclick="location.hash=\'#/lesson/'+k+'\'"><b>'+esc(L.ar)+'</b> <span class="tag">'+L.lvl+(S.done[k]?' ':'')+'</span><div class="tag">'+lessonWords((typeof DEEP!=='undefined'&&DEEP[k])||{},L)+' كلمة</div></div>'}).join(''):'')};
routes.lesson=function(a){var k=a[0],L=LESSONS[k];if(!L)return head('غير موجود','/academy');S.last=k;save();
 var D=(typeof DEEP!=='undefined'&&DEEP[k])||{};
 var QZ=D.quiz||L.quiz, TR=D.terms||L.terms, MS=D.mist||L.mist, RF=D.refs||L.refs;
 var qz=QZ.map(function(q,qi){return '<div class="card"><b>'+(qi+1)+'. '+esc(q.q)+'</b>'+q.o.map(function(o,oi){return '<button class="opt" data-l="'+k+'" data-q="'+qi+'" data-o="'+oi+'">'+esc(o)+'</button>'}).join('')+'<div class="tag" id="ex'+qi+'"></div></div>'}).join('');
 window._after=function(){var done={},sc=0;[].forEach.call(document.querySelectorAll('.opt'),function(b){b.onclick=function(){var qi=+b.dataset.q;if(done[qi])return;done[qi]=1;var q=QZ[qi],o=+b.dataset.o;if(o===q.a){sc++;b.classList.add('right')}else{b.classList.add('wrong')}$('#ex'+qi).textContent=(o===q.a?'صحيح. ':'خطأ. ')+q.e;if(Object.keys(done).length===QZ.length){S.quiz[k]={score:sc,total:QZ.length};save();$('#qr').textContent='نتيجتك: '+Z(sc)+' من '+QZ.length}}})};
 var B='';
 if(D.intro){B+='<h2>الشرح من الصفر</h2>'+D.intro.split('\n\n').map(function(p){return '<div class="card">'+esc(p)+'</div>'}).join('')}
 else{B+='<h2>شرح مبسط</h2><div class="card">'+esc(L.simple)+'</div>'}
 if(typeof FIGS!=='undefined'&&FIGS[k]){B+='<h2>رسم توضيحي</h2>'+FIGS[k]}
 if(D.secs){B+=D.secs.map(function(sc){return '<h2>'+esc(sc.h)+'</h2>'+sc.p.map(function(p){return '<div class="card">'+esc(p)+'</div>'}).join('')}).join('')}
 B+='<h2>تعريف علمي</h2><div class="card">'+esc(D.def||L.def)+'</div>';
 if(D.steps){B+='<h2>خطوات التنفيذ</h2><div class="card"><ol>'+D.steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol></div>'}
 if(D.ex){B+='<h2>أمثلة محسوبة</h2>'+D.ex.map(function(e){return '<div class="card"><b>'+esc(e.h)+'</b><div>'+esc(e.b)+'</div></div>'}).join('')}
 B+='<h2>مثال من كرة القدم</h2><div class="card">'+esc(D.fb||L.fb)+'</div><h2>تطبيق عملي</h2><div class="card">'+esc(D.prac||L.prac)+'</div>';
 B+='<h2>أخطاء شائعة</h2><div class="card"><ul>'+MS.map(function(m){return '<li>'+esc(m)+'</li>'}).join('')+'</ul></div>';
 B+='<h2>المصطلحات</h2><div class="card"><table>'+TR.map(function(t){return '<tr><td class="en">'+esc(t[0])+'</td><td>'+esc(t[1])+(t[3]?'<div class="tag">'+esc(t[3])+'</div>':'')+'</td><td class="tag">'+esc(t[2])+'</td></tr>'}).join('')+'</table></div>';
 B+='<h2>اختبار قصير</h2>'+qz+'<div id="qr" class="ok"></div>';
 B+='<h2>المراجع وما أُخذ منها</h2><div class="card">'+RF.map(function(r){var s=SRC[r[0]];if(!s)return '';return '<div><div class="refar">'+esc(r[1])+'</div><div class="refen">'+esc(s.n)+'</div><div class="src">'+esc(s.r)+'</div><a class="btn alt sm srclink" href="'+s.u+'" target="_blank" rel="noopener">افتح المصدر</a></div><hr>'}).join('')+'</div>';
 B+='<div class="tag">طول الدرس: '+lessonWords(D,L)+' كلمة.</div>';
 return head(esc(L.ar),'/academy')+'<div class="card lv"><h1>'+esc(L.ar)+'</h1><div class="tag">المستوى: '+L.lvl+'</div>'+(L.en?'<div class="en">'+esc(L.en)+'</div>':'')+'<div class="tag">طول الدرس: '+lessonWords(D,L)+' كلمة · مراجع: '+RF.length+' · أسئلة: '+QZ.length+'</div></div>'+B+
 '<button class="btn" id="dn">'+(S.done[k]?'مكتمل (إلغاء)':'تحديد الدرس كمكتمل')+'</button>';
};
function wc1(s){return s?String(s).trim().split(/\s+/).filter(Boolean).length:0}
function lessonWords(D,L){var w=0,i;
 var add=function(x){if(typeof x==='string'){w+=wc1(x)}else if(Array.isArray(x)){x.forEach(add)}else if(x&&typeof x==='object'){Object.keys(x).forEach(function(k2){add(x[k2])})}};
 add(D.intro||L.simple);add(D.secs);add(D.def||L.def);add(D.steps);add(D.ex);add(D.fb||L.fb);add(D.prac||L.prac);add(D.mist||L.mist);add(D.terms||L.terms);add(D.quiz||L.quiz);add(D.refs||L.refs);return w}
window.__lw=lessonWords;

document.addEventListener('click',function(e){if(e.target&&e.target.id==='dn'){var k=location.hash.split('/')[2];S.done[k]=!S.done[k];save();go()}});
/* ---------- tools hub ---------- */
routes.tools=function(){return head('الأدوات','/home')+[['#/calc','calc','مختبر الاحتياجات الغذائية','كتلة الجسم والحرق والسعرات والماكرو'],['#/meal','meal','مصمم الوجبات','حسابات من قاعدة الأطعمة'],['#/sweat','sweat','حاسبة فقد السوائل','تقدير معدل التعرق'],['#/cases','cases','حالات تطبيقية','حلل ثم قارن']].map(function(c){return '<div class="card click" onclick="location.hash=\''+c[0]+'\'"><span class="ico inl">'+ICO[c[1]]+'</span> <b>'+c[2]+'</b><div class="tag">'+c[3]+'</div></div>'}).join('')};
/* ---------- calculators ---------- */
var PAL=[['1.2','قليل الحركة: عمل مكتبي وتمرين قليل أو لا تمرين'],['1.375','خفيف: تمرين من 1 إلى 3 أيام أسبوعيا'],['1.55','متوسط: تمرين من 3 إلى 5 أيام'],['1.725','عال: تمرين شاق من 6 إلى 7 أيام'],['1.9','عال جدا: تمرين شاق يوميا مع عمل بدني']];
var CALC={tab:'bmi',v:{sex:'m',age:'',h:'',w:'',pal:'1.55',scen:'train'}};
routes.calc=function(){var c=CALC,v=c.v;var _p=actP();if(_p){if(_p.age&&!v.age)v.age=_p.age;if(_p.weight&&!v.w)v.w=_p.weight;if(_p.height&&!v.h)v.h=_p.height;}
 window._after=function(){[].forEach.call(document.querySelectorAll('[data-t]'),function(b){b.onclick=function(){c.tab=b.dataset.t;go()}});
 [].forEach.call(document.querySelectorAll('[data-v]'),function(i){i.oninput=i.onchange=function(){v[i.dataset.v]=i.value}});
 var b=$('#go');if(b)b.onclick=function(){$('#res').innerHTML=calcResult();};};
 var tabs=[['bmi','BMI'],['bmr','BMR / TDEE'],['macro','الماكرو']].map(function(t){return '<span class="chip '+(c.tab===t[0]?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</span>'}).join('');
 return head('مختبر الاحتياجات الغذائية','/tools')+'<div class="card warn tag">هذه أرقام تقديرية للتعلم، وليست احتياجا طبيا دقيقا. المعادلات التقديرية لا تصلح وحدها للأطفال أو للحالات الطبية. للبالغين 18 سنة فأكثر فقط.</div>'+tabs+
 '<div class="card"><div class="row"><div><label>الجنس</label><select data-v="sex"><option value="m"'+(v.sex==='m'?' selected':'')+'>ذكر</option><option value="f"'+(v.sex==='f'?' selected':'')+'>أنثى</option></select></div><div><label>العمر (سنة)</label><input data-v="age" type="number" value="'+esc(v.age)+'"></div></div>'+
 '<div class="row"><div><label>الطول (سم)</label><input data-v="h" type="number" value="'+esc(v.h)+'"></div><div><label>الوزن (كجم)</label><input data-v="w" type="number" value="'+esc(v.w)+'"></div></div>'+
 (c.tab!=='bmi'?'<label>مستوى النشاط (عامل شائع الاستخدام، ليس مرجعا رسميا)</label><select data-v="pal">'+PAL.map(function(p){return '<option value="'+p[0]+'"'+(v.pal===p[0]?' selected':'')+'>'+p[0]+' - '+p[1]+'</option>'}).join('')+'</select>':'')+
 (c.tab==='macro'?'<label>السيناريو</label><select data-v="scen"><option value="train"'+(v.scen==='train'?' selected':'')+'>يوم تدريب عادي</option><option value="md1"'+(v.scen==='md1'?' selected':'')+'>اليوم السابق للمباراة (MD-1)</option><option value="md"'+(v.scen==='md'?' selected':'')+'>يوم المباراة (MD)</option></select>':'')+
 '<br><button class="btn" id="go">احسب</button></div><div id="res"></div>'};
function adultCheck(v){var a=num(v.age),h=num(v.h),w=num(v.w);if(!(a>0&&h>0&&w>0))return 'أدخل العمر والطول والوزن بأرقام صحيحة.';if(a<18)return 'العمر أقل من 18 سنة: لا يعرض التطبيق حسابا لأن معادلات البالغين وحدودها لا تنطبق تلقائيا على الأطفال والناشئين (يختلف النمو والنضج). استشر أخصائي تغذية أو طبيبا.';if(a>100||h<100||h>230||w<30||w>300)return 'القيم خارج النطاق المعقول. راجع الأرقام.';return null}
function calcResult(){var v=CALC.v,err=adultCheck(v);if(err)return '<div class="card bad">'+err+'</div>';var a=num(v.age),h=num(v.h),w=num(v.w);var out='';
 var bmi=w/Math.pow(h/100,2);
 if(CALC.tab==='bmi'){var cat=bmi<18.5?'أقل من الطبيعي':bmi<25?'ضمن المدى الطبيعي':bmi<30?'زيادة وزن':'سمنة';
 return '<div class="card"><h3>BMI = '+r1(bmi)+' كجم/م²</h3><div>التصنيف وفق حدود WHO للبالغين: '+cat+'</div><div class="src">الخطوات: الوزن ÷ (الطول بالمتر)² = '+w+' ÷ ('+(h/100)+')² = '+r1(bmi)+'. الحدود (WHO 1995): أقل من 18.5 / من 18.5 إلى 24.9 / 25 فأكثر / 30 فأكثر.</div></div><div class="card warn">حدود BMI: لا يفرق بين العضلات والدهون، فقد يصنف رياضي عضلي كزيادة وزن. لا يُستخدم وحده لتقييم صحة أو أداء لاعب، ولا يُستخدم للناشئين.</div>'+srcList(['WHOBMI'])}
 var bmr=10*w+6.25*h-5*a+(v.sex==='m'?5:-161);var pal=num(v.pal);var tdee=bmr*pal;
 if(CALC.tab==='bmr'){return '<div class="card"><h3>BMR ≈ '+r0(bmr)+' سعر/يوم</h3><div class="src">المعادلة (Mifflin-St Jeor): '+(v.sex==='m'?'10×الوزن + 6.25×الطول − 5×العمر + 5':'10×الوزن + 6.25×الطول − 5×العمر − 161')+'<br>= 10×'+w+' + 6.25×'+h+' − 5×'+a+' '+(v.sex==='m'?'+ 5':'− 161')+' = '+r0(bmr)+'</div></div>'+
 '<div class="card"><h3>TDEE ≈ '+r0(tdee)+' سعر/يوم</h3><div class="src">TDEE = BMR × عامل النشاط = '+r0(bmr)+' × '+pal+' = '+r0(tdee)+'</div><div>مجال عدم اليقين المعقول: قد يختلف الرقم الحقيقي بمئات السعرات، فاعتبره نقطة بداية (مثلا '+r0(tdee-300)+' إلى '+r0(tdee+300)+' كتقريب توضيحي، وليس مجالا إحصائيا موثقا).</div></div>'+
 '<div class="card warn tag">المعادلة اشتُقت من أشخاص أعمارهم من 19 إلى 78 سنة، وعامل النشاط عرف شائع. ليست مناسبة للأطفال أو الحمل أو الحالات الطبية.</div>'+srcList(['MIF','PAL'])}
 var sc={train:{c:[3,6],l:'يوم تدريب عادي (UEFA: من 3 إلى 6 جم/كجم قد تكفي)'},md1:{c:[6,8],l:'MD-1 (UEFA: لا تقل عن من 6 إلى 8 جم/كجم)'},md:{c:[6,8],l:'يوم المباراة (UEFA: ضمن 6 إلى 8 جم/كجم يوميا)'}}[v.scen];
 var cl=sc.c[0]*w,ch=sc.c[1]*w,pl=1.6*w,ph=2.2*w;
 var kc=function(g){return g*4};
 var mid=kc((cl+ch)/2)+kc((pl+ph)/2);var fatKcal=tdee-mid;var fatG=fatKcal/9;var fp=fatKcal/tdee*100;
 var fatNote=fatKcal<=0?'مجموع الكربوهيدرات والبروتين (عند منتصف المدى) يتجاوز TDEE المقدر، فلا يتبقى للدهون حاجة: راجع الافتراضات.':'الباقي للدهون ≈ '+r0(fatG)+' جم ('+r0(fp)+'% من TDEE). نطاق WHO العام للبالغين: 15% إلى 30% '+(fp<15?'(أقل من 15%: خارج النطاق)':fp>30?'(أعلى من 30%)':'(داخل النطاق)');
 return '<div class="card"><h3>'+sc.l+'</h3><table><tr><th></th><th>من</th><th>إلى</th></tr><tr><td>كربوهيدرات (جم)</td><td>'+r0(cl)+'</td><td>'+r0(ch)+'</td></tr><tr><td>بروتين (جم) من 1.6 إلى 2.2 جم/كجم</td><td>'+r0(pl)+'</td><td>'+r0(ph)+'</td></tr></table><div class="src">الخطوات: الجرام = جم/كجم × الوزن ('+w+' كجم). السعرات = 4 لكل جم كربوهيدرات أو بروتين.</div></div>'+
 '<div class="card">TDEE التقديري: '+r0(tdee)+' سعر. سعرات الكربوهيدرات والبروتين عند منتصف المدى: '+r0(mid)+'.<br>'+fatNote+'</div>'+
 barMacro(kc((cl+ch)/2),kc((pl+ph)/2),Math.max(fatKcal,0))+
 '<div class="card"><h3>مقارنة السيناريوهات</h3><table><tr><th></th><th>كربوهيدرات (جم)</th></tr><tr><td>تدريب عادي</td><td>'+r0(3*w)+' - '+r0(6*w)+'</td></tr><tr><td>MD-1 / MD</td><td>'+r0(6*w)+' - '+r0(8*w)+'</td></tr><tr><td>يوم راحة</td><td>لا رقم موثقا لدى التطبيق بعد (لم يُقرأ مصدر)</td></tr></table></div>'+
 '<div class="card warn tag">أرقام UEFA موجهة لمحترفي كرة القدم البالغين. ليست احتياجا طبيا دقيقا ولا تصلح للناشئين أو الحالات الطبية. جميع المدى التقديري يحتاج مراجعة أخصائي.</div>'+srcList(['UEFA','WHO','MIF','PAL'])}
function barMacro(c,p,f){var t=c+p+f||1;var w=function(x){return Math.round(x/t*100)};return '<div class="card"><div class="tag">توزيع سعرات الماكرو (تقديري)</div><div style="display:flex;height:22px;border-radius:8px;overflow:hidden"><div style="width:'+w(c)+'%;background:#f5b942" title="كربوهيدرات"></div><div style="width:'+w(p)+'%;background:#c77700"></div><div style="width:'+w(f)+'%;background:#6aa8ff"></div></div><div class="tag">كربوهيدرات '+w(c)+'% | بروتين '+w(p)+'% | دهون '+w(f)+'%</div></div>'}
/* ---------- sweat ---------- */
routes.sweat=function(){window._after=function(){var _ps=actP(),_s1=$('#s1');if(_ps&&_ps.weight&&_s1&&!_s1.value)_s1.value=_ps.weight;$('#sg').onclick=function(){var pre=num($('#s1').value),post=num($('#s2').value),fl=num($('#s3').value)||0,ur=num($('#s4').value)||0,mn=num($('#s5').value);
 if(!(pre>0&&post>0&&mn>0)){$('#sr').innerHTML='<div class="card bad">أدخل وزن قبل وبعد ومدة التمرين.</div>';return}
 var loss=pre-post;var sweat=loss+fl-ur;var rate=sweat/(mn/60);var pc=loss/pre*100;
 var st=pc>3?'العجز أكبر من 3%: أعلى من مرجع UEFA':pc>2?'بين 2% و3%: فوق حد ACSM (2%) وضمن مرجع UEFA (من 2 إلى 3%)':pc<-0.5?'زيادة وزن: ربما شربت أكثر من اللازم':'أقل من 2%';
 $('#sr').innerHTML='<div class="card"><b>فقد وزن الجسم: '+r1(loss)+' كجم ('+r1(pc)+'%)</b><div>'+st+'</div></div><div class="card"><b>العرق التقديري: '+r1(sweat)+' لتر</b>، أي نحو '+r1(rate)+' لتر/ساعة.<div class="src">الخطوات: العرق = (وزن قبل − وزن بعد) + السوائل المشروبة − البول = ('+pre+' − '+post+') + '+fl+' − '+ur+' = '+r1(sweat)+' لتر؛ المعدل = '+r1(sweat)+' ÷ ('+mn+'/60).</div></div>'+
 '<div class="card warn tag">حدود الحاسبة: تتجاهل فقد الماء بالتنفس وبقاء السوائل في المعدة وتغير الوزن من الطعام. المرجع: UEFA ذكرت معدلات من 0.5 إلى 2.5 لتر/ساعة بين لاعبين رجال. تقدير تعليمي وليس بديلا عن التقييم المختص.</div>'+srcList(['ACSMF','UEFA'])}};
 return head('حاسبة فقد السوائل','/tools')+'<div class="card"><label>الوزن قبل التمرين (كجم)</label><input id="s1" type="number" step="0.1"><label>الوزن بعد التمرين (كجم)</label><input id="s2" type="number" step="0.1"><label>السوائل المشروبة (لتر)</label><input id="s3" type="number" step="0.1"><label>البول أثناء التمرين (لتر)</label><input id="s4" type="number" step="0.1"><label>مدة التمرين (دقيقة)</label><input id="s5" type="number"><br><button class="btn" id="sg">احسب</button></div><div id="sr"></div><div class="card"><a href="#/lesson/L6">درس الترطيب</a></div>'};
/* ---------- foods ---------- */
var FF={cat:'',q:'',sort:'ar'};
routes.foods=function(){window._after=function(){$('#fq').oninput=function(){FF.q=this.value;$('#fl').innerHTML=foodRows()};[].forEach.call(document.querySelectorAll('[data-c]'),function(b){b.onclick=function(){FF.cat=b.dataset.c;go()}});$('#fs').onchange=function(){FF.sort=this.value;$('#fl').innerHTML=foodRows()}};
 var chips='<span class="chip '+(FF.cat===''?'on':'')+'" data-c="">الكل</span>'+Object.keys(FOOD_CATS).map(function(k){return '<span class="chip '+(FF.cat===k?'on':'')+'" data-c="'+k+'">'+FOOD_CATS[k]+'</span>'}).join('');
 return head('مكتبة الأطعمة','/home')+'<div class="card warn tag">القيم لكل 100 جم من USDA FoodData Central (SR Legacy 2018)، منسوخة كما هي. الفئة "الأطعمة الشائعة في مصر" ممثلة هنا بما وُجد في قاعدة USDA فقط (فول، عدس، حمص، طحينة، برغل، تمر، فلافل بوصفة USDA). قيم غائبة تظهر "-" ولا يخترعها التطبيق. الأرز والمكرونة وغيرها تُذكر بحالتها (نيء/مطبوخ).</div>'+chips+'<input id="fq" placeholder="بحث..." value="'+esc(FF.q)+'"><label>الترتيب</label><select id="fs"><option value="ar"'+(FF.sort==='ar'?' selected':'')+'>الاسم</option><option value="p"'+(FF.sort==='p'?' selected':'')+'>الأعلى بروتينا</option><option value="c"'+(FF.sort==='c'?' selected':'')+'>الأعلى كربوهيدرات</option><option value="k"'+(FF.sort==='k'?' selected':'')+'>الأعلى سعرات</option></select><div id="fl">'+foodRows()+'</div>'};
function foodRows(){var a=allFoods().filter(function(f){return (!FF.cat||f.cat===FF.cat)&&(!FF.q||(f.ar+' '+f.en).toLowerCase().indexOf(FF.q.toLowerCase())>=0)});
 var key={p:'p',c:'c',k:'kcal'}[FF.sort];if(key)a.sort(function(x,y){return (y.n[key]||0)-(x.n[key]||0)});else a.sort(function(x,y){return x.ar.localeCompare(y.ar,'ar')});
 return a.map(function(f){var n=f.n;return '<div class="card click" onclick="location.hash=\'#/food/'+f.id+'\'"><b>'+esc(f.ar)+'</b> <span class="tag">('+(FOOD_STATE[f.state]||'')+')'+(f.custom?' - من إدخالك بلا مصدر':'')+'</span><div class="tag en">'+esc(f.en)+'</div><div class="tag">لكل 100 جم: '+fmt(n.kcal,0)+' سعر | بروتين '+fmtz(n.p,1)+' | كربوهيدرات '+fmtz(n.c,1)+' | دهون '+fmtz(n.f,1)+'</div></div>'}).join('')||'<div class="card">لا نتائج.</div>'}
function fmt(v,d){return v==null?'-':(d?r1(v):r0(v))}
routes.food=function(a){var f=foodById(a[0]);if(!f)return head('غير موجود','/foods');var n=f.n;
 var rows=[['السعرات','kcal','سعر'],['البروتين','p','جم'],['الكربوهيدرات','c','جم'],['الدهون','f','جم'],['الألياف','fib','جم'],['الصوديوم','na','ملجم'],['البوتاسيوم','k','ملجم'],['الكالسيوم','ca','ملجم'],['الحديد','fe','ملجم'],['المغنيسيوم','mg','ملجم'],['الزنك','zn','ملجم'],['فيتامين C','vc','ملجم']];
 var bars=[['بروتين',n.p,'#96480A'],['كربوهيدرات',n.c,'#f5b942'],['دهون',n.f,'#6aa8ff']].map(function(b){return '<div class="tag">'+b[0]+' '+fmt(b[1],1)+' جم</div><div class="bar"><i style="width:'+Math.min(100,b[1]||0)+'%;background:'+b[2]+'"></i></div>'}).join('');
 return head(esc(f.ar),'/foods')+'<div class="tag en">'+esc(f.en)+'</div><div class="card"><b>الحالة:</b> '+(FOOD_STATE[f.state]||'')+(f.portion?'<br><b>حصة مرجعية (USDA):</b> '+esc(f.portion.d)+' = '+f.portion.g+' جم':'<br>مفيش حصة مرجعية في USDA لهذا الصنف.')+'</div>'+
 '<div class="card"><table>'+rows.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+fmt(n[r[1]],r[1]==='kcal'?0:1)+' '+(n[r[1]]==null?'':r[2])+'</td></tr>'}).join('')+'</table><div class="tag">لكل 100 جم</div></div><div class="card">'+bars+'</div>'+
 '<div class="card src">'+(f.custom?'صنف أضفته بنفسك بلا مصدر موثق.<br><button class="btn alt sm" id="dc" data-id="'+f.id+'">حذف</button>':'المصدر: '+esc(SRC.USDA.n)+'<br>الاسم في USDA: '+esc(f.usda)+'<br>FDC ID: '+f.id+'<br><a href="'+SRC.USDA.u+'" target="_blank" rel="noopener">'+SRC.USDA.u+'</a>')+'</div>'};
document.addEventListener('click',function(e){if(e.target&&e.target.id==='dc'){var id=e.target.dataset.id;S.custom=S.custom.filter(function(c){return c.id!==id});save();location.hash='#/foods'}});
/* ---------- meal designer ---------- */
var MEAL={type:'general',timing:'general',goal:'general',bw:'',items:[]};
routes.meal=function(){var _pm=actP();if(_pm&&_pm.weight&&!MEAL.bw)MEAL.bw=_pm.weight;window._after=function(){
 [].forEach.call(document.querySelectorAll('[data-m]'),function(i){i.onchange=function(){MEAL[i.dataset.m]=i.value;go()}});
 $('#ma').onclick=function(){var id=$('#mf').value,g=num($('#mg').value);if(!id||!(g>0)){alert('اختر صنفا ووزنا بالجرام');return}MEAL.items.push({id:id,g:g});go()};
 [].forEach.call(document.querySelectorAll('[data-rm]'),function(b){b.onclick=function(){MEAL.items.splice(+b.dataset.rm,1);go()}});
 [].forEach.call(document.querySelectorAll('[data-alt]'),function(b){b.onclick=function(){MEAL.items[+b.dataset.alt].id=b.dataset.to;go()}});
 $('#cf').onclick=function(){var n=$('#cn').value.trim();var v=function(i){var x=num($(i).value);return isFinite(x)?x:null};if(!n||v('#ck')==null||v('#cp')==null||v('#cc')==null||v('#cfa')==null){alert('أدخل الاسم والسعرات والبروتين والكربوهيدرات والدهون لكل 100 جم');return}
 S.custom.push({id:'c'+Date.now(),ar:n,cat:'veg',n:{kcal:v('#ck'),p:v('#cp'),c:v('#cc'),f:v('#cfa'),fib:null,na:null,k:null,ca:null,fe:null,mg:null,vc:null,zn:null}});save();go()}};
 var opts=allFoods().sort(function(x,y){return x.ar.localeCompare(y.ar,'ar')}).map(function(f){return '<option value="'+f.id+'">'+esc(f.ar)+' ('+(FOOD_STATE[f.state]||'')+')</option>'}).join('');
 var sel=function(k,list){return '<select data-m="'+k+'">'+list.map(function(o){return '<option value="'+o[0]+'"'+(MEAL[k]===o[0]?' selected':'')+'>'+o[1]+'</option>'}).join('')+'</select>'};
 var tot={kcal:0,p:0,c:0,f:0,fib:0},miss=false;
 var items=MEAL.items.map(function(it,i){var f=foodById(it.id);if(!f)return '';['kcal','p','c','f','fib'].forEach(function(k){var x=nv(f,k,it.g);if(x==null)miss=true;else tot[k]+=x});
 var alts=allFoods().filter(function(o){return o.cat===f.cat&&o.id!==f.id&&o.n.kcal!=null}).sort(function(x,y){return Math.abs(x.n.kcal-f.n.kcal)-Math.abs(y.n.kcal-f.n.kcal)}).slice(0,3);
 return '<div class="card"><b>'+esc(f.ar)+'</b> '+it.g+' جم <button class="btn alt sm" data-rm="'+i+'">حذف</button><div class="tag">سعرات '+fmt(nv(f,'kcal',it.g),0)+' | بروتين '+fmtz(nv(f,'p',it.g),1)+' | كربوهيدرات '+fmtz(nv(f,'c',it.g),1)+' | دهون '+fmtz(nv(f,'f',it.g),1)+'</div><div class="tag">بدائل مقاربة في السعرات لكل 100 جم: '+alts.map(function(a){return '<span class="chip" data-alt="'+i+'" data-to="'+a.id+'">'+esc(a.ar)+'</span>'}).join('')+'</div></div>'}).join('');
 var bw=num(MEAL.bw);var why='';
 if(MEAL.items.length){
 if(MEAL.timing==='pre'&&bw>0){var lo=bw*1,hi=bw*3;why+='<li>قبل المباراة من 3 إلى 4 ساعات: مرجع UEFA من 1 إلى 3 جم/كجم كربوهيدرات، أي '+r0(lo)+'-'+r0(hi)+' جم لوزنك. وجبتك: '+r0(tot.c)+' جم '+(tot.c<lo?'(أقل من المدى)':tot.c>hi?'(أعلى من المدى)':'(داخل المدى)')+'.</li>'}
 if(MEAL.timing==='pre'&&!(bw>0))why+='<li>أدخل وزنك لأقارن الكربوهيدرات بمدى UEFA (من 1 إلى 3 جم/كجم قبل المباراة من 3 إلى 4 ساعات).</li>';
 if(MEAL.timing==='post'&&bw>0){var pl=bw*.25,ph=bw*.4;why+='<li>بعد التمرين: ISSN يشير لجرعة بروتين من 0.25 إلى 0.40 جم/كجم ('+r0(pl)+'-'+r0(ph)+' جم لوزنك). وجبتك: '+r0(tot.p)+' جم '+(tot.p<pl?'(أقل)':tot.p>ph?'(أعلى)':'(داخل)')+'. والكربوهيدرات المستهدفة بعد المباراة نحو 1 جم/كجم/ساعة لـ4 ساعات (UEFA)، وهي لمجموع الساعات وليست لوجبة واحدة.</li>'}
 if(MEAL.timing==='post'&&!(bw>0))why+='<li>أدخل وزنك لأقارن بمدى البروتين (من 0.25 إلى 0.40 جم/كجم) بعد التمرين.</li>';
 if(MEAL.timing==='general'||MEAL.timing==='train')why+='<li>مفيش لدى التطبيق رقم موثق لهذا التوقيت من المصادر التي قُرئت؛ الحساب أعلاه وصفي.</li>';
 var ms=tot.c*4+tot.p*4+tot.f*9;var es=ms>0?'كربوهيدرات '+rz0(tot.c*4/ms*100)+'% | بروتين '+rz0(tot.p*4/ms*100)+'% | دهون '+rz0(tot.f*9/ms*100)+'% من سعرات الماكرو (حساب 4/4/9، قد لا يطابق سعرات USDA بالضبط).':'';
 why+='<li>'+es+'</li>'}
 return head('مصمم الوجبات','/tools')+'<div class="card warn tag">أداة تعليمية. ليست نظاما علاجيا ولا خطة غذائية لحالة طبية. الحساب من قاعدة الأطعمة فعليا. القيم الغائبة لا تُحسب.</div>'+
 '<div class="card"><label>نوع الوجبة</label>'+sel('type',[['general','وجبة عامة'],['breakfast','فطور'],['lunch','غداء'],['dinner','عشاء'],['snack','وجبة خفيفة']])+'<label>التوقيت بالنسبة للتدريب</label>'+sel('timing',[['general','غير محدد'],['pre','قبل المباراة من 3 إلى 4 ساعات'],['post','بعد التدريب أو المباراة'],['train','قبل تدريب عادي']])+'<label>الهدف التعليمي</label>'+sel('goal',[['general','وجبة متوازنة'],['energy','طاقة قبل مجهود'],['recovery','استشفاء']])+'<label>وزنك (كجم) لمقارنة المدى (اختياري)</label><input data-m="bw" type="number" value="'+esc(MEAL.bw)+'"></div>'+
 '<div class="card"><label>أضف صنفا</label><select id="mf">'+opts+'</select><label>الكمية (جم)</label><input id="mg" type="number" value="100"><br><button class="btn" id="ma">إضافة</button></div>'+items+
 (MEAL.items.length?'<div class="card"><h3>المجموع</h3><div>السعرات '+r0(tot.kcal)+' | بروتين '+rz1(tot.p)+' جم | كربوهيدرات '+rz1(tot.c)+' جم | دهون '+rz1(tot.f)+' جم | ألياف '+rz1(tot.fib)+' جم</div>'+(miss?'<div class="tag">بعض القيم مش متاحة في USDA ولم تُحسب.</div>':'')+barMacro(tot.c*4,tot.p*4,tot.f*9)+'<h3>لماذا تصلح للموقف؟</h3><ul>'+why+'</ul></div>':'')+
 '<div class="card"><h3>إضافة صنف خاص بك (بلا مصدر)</h3><div class="tag">لكل 100 جم. يظهر بعلامة "من إدخالك". يحفظ على جهازك.</div><input id="cn" placeholder="الاسم"><div class="row"><input id="ck" type="number" placeholder="سعرات"><input id="cp" type="number" placeholder="بروتين"></div><div class="row"><input id="cc" type="number" placeholder="كربوهيدرات"><input id="cfa" type="number" placeholder="دهون"></div><br><button class="btn alt" id="cf">إضافة الصنف</button></div>'+srcList(['USDA','UEFA','TIM'])};
/* ---------- supplements ---------- */
routes.supp=function(a){if(a[0]){var s=SUPPS.filter(function(x){return x.id===a[0]})[0];if(!s)return head('غير موجود','/supp');
 return head(s.ar,'/supp')+'<div class="tag en">'+s.en+'</div><div class="card warn tag">تعليمي محايد. لا يشجع التطبيق على شراء أو استخدام أي مكمل، ولا يقدم جرعات شخصية أو توصيات للقاصرين. المنتجات قد تكون مغشوشة أو ملوثة؛ استشر الطبيب أو أخصائي التغذية الرياضية.</div>'+
 [['ما هو؟',s.what],['الأدلة على الفعالية',s.ev],['حدود الأدلة',s.lim],['المخاطر والآثار الجانبية',s.risk],['تداخلات وتحذيرات',s.cau||'لم تُقرأ تفاصيل في المصادر.'],['من يتجنبه',s.avoid],['مكافحة المنشطات',s.dop]].map(function(r){return '<h3>'+r[0]+'</h3><div class="card">'+esc(r[1])+'</div>'}).join('')+srcList(s.src)}
 return head('موسوعة المكملات','/home')+'<div class="card warn tag">تعليمية محايدة. المنتجات قد تحتوي مكونات غير معلنة أو ملوثة، واستشارة الطبيب أو أخصائي التغذية الرياضية ضرورية. لا توصيات شراء.</div>'+SUPPS.map(function(s){return '<div class="card click" onclick="location.hash=\'#/supp/'+s.id+'\'"><b>'+s.ar+'</b> <span class="tag en">'+s.en+'</span></div>'}).join('')};
/* ---------- cases ---------- */
routes.cases=function(){return head('حالات تطبيقية','/tools')+'<div class="card warn tag">6 حالات حقيقية التركيب: تقرأ المعلومات، تكتب تحليلك، ثم تفتح الإجابة النموذجية وسبب الاختيارات وما ينقص الحالة.</div>'+CASES.map(function(c,i){return '<div class="card click" onclick="location.hash=\'#/case/'+i+'\'"><b>'+(i+1)+'. '+esc(c.t)+'</b><div class="tag">'+esc(c.info)+'</div><div class="tag">اضغط للتحليل وكتابة إجابتك</div></div>'}).join('')};
routes.case=function(a){var c=CASES[+a[0]];if(!c)return head('غير موجود','/cases');window._after=function(){$('#cs').onclick=function(){$('#cm').style.display='block';this.style.display='none'}};
 return head(esc(c.t),'/cases')+'<div class="card"><b>المعلومات المتاحة</b><br>'+esc(c.info)+'</div><div class="card"><b>المطلوب منك</b><br>'+esc(c.task)+'<textarea rows="4" placeholder="اكتب تحليلك هنا قبل أن ترى الإجابة النموذجية..."></textarea></div><button class="btn" id="cs">اعرض الإجابة النموذجية</button><div id="cm" style="display:none"><div class="card"><b>الإجابة النموذجية (تعليمية)</b><br>'+esc(c.model)+'</div><div class="card"><b>سبب الاختيارات</b><br>'+esc(c.why)+'</div><div class="card warn"><b>معلومات ناقصة تمنع استنتاجا دقيقا</b><br>'+esc(c.missing)+'</div>'+srcList(['UEFA','TIM','ACSMF','SDA'])+'</div>'};
/* ---------- QA ---------- */
routes.qa=function(a,q){window._after=function(){$('#qi').onkeydown=function(e){if(e.key==='Enter')location.hash='#/qa?'+encodeURIComponent(this.value)}};
 var res='';if(q){var t=q.toLowerCase();var sc=QA.map(function(x){var s=0;x.k.forEach(function(k){if(t.indexOf(k)>=0)s++});return [s,x]}).filter(function(p){return p[0]>0}).sort(function(a,b){return b[0]-a[0]});
 res=sc.length?sc.slice(0,2).map(function(p){var x=p[1];return '<div class="card"><b>'+esc(x.q)+'</b><div>'+esc(x.a)+'</div><div class="tag">مستوى الثقة: '+esc(x.c)+' | <a href="#/lesson/'+x.l+'">الدرس المرتبط</a></div></div>'}).join(''):'<div class="card warn">مفيش جواب جاهز لسؤالك في قاعدة الأسئلة المحلية. هذا ليس ذكاء اصطناعيا ولن يخمّن. جرّب البحث في الدروس أو اسأل مختصا.</div>'}
 return head('مساعد التغذية','/home')+'<div class="card warn tag">هذا ليس ذكاء اصطناعيا. هو قاعدة أسئلة وأجوبة مكتوبة مسبقا ('+QA.length+' سؤالا) تعمل دون اتصال، وكل جواب مرتبط بمصدر.</div><input id="qi" placeholder="اكتب سؤالك واضغط Enter" value="'+esc(q||'')+'">'+res+'<h3>أسئلة جاهزة</h3>'+QA.map(function(x){return '<div class="card click" onclick="location.hash=\'#/qa?\'+encodeURIComponent(\''+x.k.join(' ')+'\')">'+esc(x.q)+'</div>'}).join('')};
/* ---------- profile ---------- */
routes.profile=function(){var P=S.profiles.filter(function(p){return p.id===S.active})[0];
 window._after=function(){
 var add=$('#pa');if(add)add.onclick=function(){var n=$('#pn').value.trim(),a=num($('#pg').value);if(!n){alert('أدخل اسما أو رمزا');return}var wv=num(($('#pw')||{}).value),hv=num(($('#ph')||{}).value);var p={id:'p'+Date.now(),name:n,age:isFinite(a)?a:null,weight:(isFinite(wv)&&wv>0)?wv:null,height:(isFinite(hv)&&hv>0)?hv:null,sport:$('#ps').value,level:$('#pl').value,logs:[]};S.profiles.push(p);S.active=p.id;save();go()};
 [].forEach.call(document.querySelectorAll('[data-sel]'),function(b){b.onclick=function(){S.active=b.dataset.sel;save();go()}});
 var lg=$('#la');if(lg)lg.onclick=function(){var t=$('#lt').value,v=$('#lv').value.trim();if(!v){alert('أدخل قيمة أو ملاحظة');return}P.logs.unshift({d:(function(){var n=new Date();return n.getFullYear()+'-'+('0'+(n.getMonth()+1)).slice(-2)+'-'+('0'+n.getDate()).slice(-2)})(),t:t,v:v});save();go()};
 [].forEach.call(document.querySelectorAll('[data-dl]'),function(b){b.onclick=function(){P.logs.splice(+b.dataset.dl,1);save();go()}});
 var dp=$('#dp');if(dp)dp.onclick=function(){if(confirm('حذف الملف وكل سجلاته نهائيا؟')){S.profiles=S.profiles.filter(function(p){return p.id!==P.id});S.active=null;save();go()}};
 var ex=$('#ex');if(ex)ex.onclick=function(){$('#exo').value=JSON.stringify(P,null,1);$('#exo').style.display='block';$('#exo').select()};
 var rs=$('#rs');if(rs)rs.onclick=function(){if(confirm('مسح كل بيانات التطبيق من هذا الجهاز؟')){localStorage.removeItem(KEY);load();location.hash='#/home';go()}}};
 var T={meal:'وجبة',hyd:'ترطيب (مل أو لتر)',train:'تدريب (مدة/نوع)',rec:'استشفاء (ملاحظة)'};
 var list=S.profiles.map(function(p){return '<span class="chip '+(p.id===S.active?'on':'')+'" data-sel="'+p.id+'">'+esc(p.name)+'</span>'}).join('');
 return head('ملف اللاعب','/home')+'<div class="card warn tag">البيانات تُحفظ على جهازك فقط، وتحذف وتصدّر من هنا. لا نجمع معلومات حساسة. لا نقيّم صحة أو أداء ناشئ بالوزن أو BMI وحده. تعليمي وليس سجلا طبيا.</div>'+list+
 '<div class="card"><h3>إنشاء ملف</h3><input id="pn" placeholder="الاسم أو رمز اللاعب"><div class="row"><input id="pg" type="number" placeholder="العمر"><input id="pw" type="number" placeholder="الوزن (كجم)"><input id="ph" type="number" placeholder="الطول (سم)"><select id="ps"><option>كرة القدم</option><option>رياضة أخرى</option></select></div><label>مستوى النشاط</label><select id="pl"><option>ترفيهي</option><option>منتظم</option><option>تنافسي</option></select><br><button class="btn" id="pa">إنشاء</button></div>'+
 (P?'<div class="card"><b>'+esc(P.name)+'</b> '+(P.age?'('+P.age+' سنة)':'')+' | '+esc(P.sport)+' | '+esc(P.level)+'</div><div class="card"><h3>سجل جديد</h3><select id="lt">'+Object.keys(T).map(function(k){return '<option value="'+k+'">'+T[k]+'</option>'}).join('')+'</select><input id="lv" placeholder="التفاصيل"><br><button class="btn" id="la">حفظ</button></div>'+
 '<div class="card"><h3>السجل ('+P.logs.length+')</h3>'+(P.logs.map(function(l,i){return '<div>'+l.d+' | '+(T[l.t]||l.t||'سجل')+': '+esc(l.v)+' <button class="btn alt sm" data-dl="'+i+'">حذف</button></div>'}).join('')||'لا سجلات.')+'</div><button class="btn alt" id="ex">تصدير البيانات (نص JSON)</button> <button class="btn alt" id="dp">حذف هذا الملف</button><textarea id="exo" rows="8" style="display:none;direction:ltr"></textarea>':'')+
 '<div class="card"><button class="btn alt" id="rs">مسح كل بيانات التطبيق</button></div>'};
/* ---------- search ---------- */
routes.search=function(a,q){q=(q||'').trim();var t=q.toLowerCase();var out=[];
 if(t){lessonList().forEach(function(k){var L=LESSONS[k];if((L.ar+' '+L.en+' '+L.simple).toLowerCase().indexOf(t)>=0)out.push(['درس',L.ar,'#/lesson/'+k])});
 allFoods().forEach(function(f){if((f.ar+' '+f.en).toLowerCase().indexOf(t)>=0)out.push(['طعام',f.ar,'#/food/'+f.id])});
 GLOSS.forEach(function(g){if((g[0]+' '+g[1]).toLowerCase().indexOf(t)>=0)out.push(['مصطلح',g[0]+' - '+g[1],'#/gloss?'+encodeURIComponent(g[0])])});
 SUPPS.forEach(function(s){if((s.ar+' '+s.en).toLowerCase().indexOf(t)>=0)out.push(['مكمل',s.ar,'#/supp/'+s.id])})}
 return head('بحث: '+esc(q),'/home')+(out.map(function(r){return '<div class="card click" onclick="location.hash=\''+r[2]+'\'"><span class="tag">'+r[0]+'</span> '+esc(r[1])+'</div>'}).join('')||'<div class="card">لا نتائج.</div>')};
routes.gloss=function(a,q){var t=(q||'').toLowerCase();
 var rows=GLOSS.filter(function(g){return !t||(g[0]+g[1]+g[2]+g[3]).toLowerCase().indexOf(t)>=0});
 var head1=head('المصطلحات','/more')+'<div class="card warn tag">قاموس المصطلحات: '+GLOSS.length+' مصطلحا. العربي أولا، وتحته المصطلح الإنجليزي والنطق التقريبي والمعنى. اكتب في البحث للتصفية.</div><input id="gq" placeholder="ابحث في المصطلحات" value="'+esc(q||'')+'" onkeydown="if(event.key===\'Enter\')location.hash=\'#/gloss?\'+encodeURIComponent(this.value)">';
 if(!rows.length)return head1+'<div class="card"><b>لا نتائج لـ«'+esc(q||'')+'»</b><div class="tag">جرّب كلمة أقصر، أو بالإنجليزي مثل creatine، أو افتح القائمة كاملة من غير بحث.</div><a class="btn alt sm" href="#/gloss">عرض كل المصطلحات ('+GLOSS.length+')</a></div>';
 return head1+'<div class="tag">'+rows.length+' من '+GLOSS.length+' مصطلحا</div>'+rows.map(function(g){return '<div class="card"><b>'+esc(g[1])+'</b><div class="en">'+esc(g[0])+'</div><div class="tag">النطق (تقريبي): '+esc(g[2])+'</div><div>'+esc(g[3])+'</div></div>'}).join('')};
routes.sources=function(){return head('المصادر والمراجع','/more')+'<div class="card warn tag">آخر مراجعة من الباني: '+(typeof REVIEWED_AR!=='undefined'?REVIEWED_AR:REVIEWED)+'. المراجع الموضحة هي ما فتحه الباني فعلا، وكل مصدر مكتوب بجانبه مقدار ما قُرئ منه. لم يُنسب أي رقم لمصدر لم يُفتح. IOC وFIFA غير مستخدمين بعد لأن صفحاتهم لم تُقرأ.</div>'+srcList(Object.keys(SRC))};
routes.status=function(){
 var ks=Object.keys(LESSONS),tw=0,deepN=0;
 ks.forEach(function(k){var D=(typeof DEEP!=='undefined'&&DEEP[k])||{};if(D.intro)deepN++;tw+=lessonWords(D,LESSONS[k])});
 var done=['الهيكل والتصميم RTL مع وضع ليلي ونهاري بلا أي لون أخضر',
 'أكاديمية: '+MODULES.length+' وحدة و'+ks.length+' درسا، منها '+deepN+' درسا معمقا. مجموع '+tw+' كلمة، بمتوسط '+Math.round(tw/ks.length)+' كلمة للدرس (كان المتوسط 161 كلمة قبل التعميق)',
 'كل درس معمق فيه: شرح من الصفر، أقسام مفصلة، تعريف علمي، خطوات تنفيذ مرقمة، أمثلة محسوبة بأرقام من قاعدة USDA، مثال من كرة القدم، تطبيق عملي، أخطاء شائعة، مصطلحات بتعريفها، اختبار، ومصادر بما أُخذ منها',
 'كل الدروس مفتوحة من البداية. مفيش قفل ولا شرط إكمال درس سابق',
 '8 رسومات توضيحية SVG داخل الدروس، مرسومة بالكود وتعمل بلا إنترنت وبلا صور خارجية',
 'مكتبة أطعمة: '+FOODS.length+' صنفا من USDA بقيمها كما هي، مع بحث وفلتر وترتيب',
 'حاسبات: BMI، BMR، TDEE، ماكرو، فقد السوائل، مع الخطوات والمصادر وحجب الأقل من 18',
 'مصمم وجبات يحسب من القاعدة، مع بدائل وإضافة صنف خاص',
 'موسوعة مكملات: 9 مواد من مصادر مقروءة',
 '6 حالات تطبيقية',
 'ملف لاعب محلي مع حذف وتصدير',
 'مساعد أسئلة وأجوبة محلي (ليس ذكاء اصطناعيا)',
 'كل المحتوى داخل التطبيق ويعمل بلا إنترنت. لا صور تُحمَّل من روابط ولا انتظار تحميل'];
 var todo=['لم يراجع المحتوى أخصائي تغذية أو طبيب. كل ما هنا تعليمي',
 'الرسومات: 8 رسومات SVG مرسومة بالكود داخل 8 دروس (L1، L2، L4، L6، L7، L11، L12، L15)؛ باقي الدروس بلا رسم حتى الآن',
 'مفيش أي فيديو مضاف، لأنه لم يُتحقق من تشغيل أي رابط فيديو، والقاعدة: لا نضيف ما لم يُتأكد',
 'المكملات: 9 مواد فقط؛ الإلكتروليتات والفيتامينات كأدوات مكملة لم تُكتب كصفحات مستقلة',
 'أطعمة مصرية محدودة بما هو في USDA (لا ملوخية ولا كشري ولا خبز بلدي بقيم موثقة)',
 'قيم 4 و4 و9 سعرة لكل جرام وعوامل النشاط من 1.2 إلى 1.9 عرف شائع في الحاسبات، ولم يُقرأ لها مرجع أولي في هذا البناء',
 'النطق العربي للمصطلحات الإنجليزية تقريبي',
 'لم يُجرَّب على هاتف أندرويد حقيقي؛ الاختبار آلي في متصفح فقط',
 'مفيش محتوى مخصص للاعبات الحوامل أو المصابات بأمراض مزمنة؛ التطبيق يحيل لمختص'];
 return head('حالة التطبيق','/more')+'<div class="card"><h3 class="ok">مكتمل</h3><ul>'+done.map(function(d){return '<li>'+d+'</li>'}).join('')+'</ul></div><div class="card bad"><h3>غير مكتمل أو محدود</h3><ul>'+todo.map(function(d){return '<li>'+d+'</li>'}).join('')+'</ul></div><div class="card"><h3>يعمل دون اتصال</h3>كل حاجة. لا خدمات خارجية مطلوبة ولا تحميل صور. روابط المصادر فقط تفتح في المتصفح عند الضغط عليها.</div>';
};
routes.more=function(){return head('المزيد','/home')+[['#/intro','intro','ما هذا التطبيق؟','شاشة التعريف بالنظام وأهم ما يفعله'],['#/supp','supp','موسوعة المكملات','المواد التي قرأت مصادرها، بمستوى الدليل والتحذيرات'],['#/qa','qa','مساعد التغذية','أجوبة مكتوبة مسبقا من الدروس، وليست ذكاء اصطناعيا'],['#/cases','cases','حالات تطبيقية','حالات لاعبين حقيقية التركيب لتحليلها بنفسك'],['#/profile','profile','ملف اللاعب','بياناتك محفوظة على جهازك فقط'],['#/gloss','status','المصطلحات','مصطلحات إنجليزي وعربي مع النطق والتعريف'],['#/sources','sources','المصادر والمراجع','كل مرجع ومقدار ما قُرئ منه'],['#/status','status','حالة التطبيق','ما اكتمل وما لم يكتمل بصراحة']].map(function(r){return '<div class="card click" onclick="location.hash=\''+r[0]+'\'"><span class="ico inl">'+ICO[r[1]]+'</span> <b>'+r[2]+'</b><div class="tag">'+r[3]+'</div></div>'}).join('')};
if(!S.seen)location.hash='#/intro';
go();
window.__SNP={routes:routes,S:function(){return S},MEAL:MEAL,CALC:CALC,calcResult:calcResult};
})();
