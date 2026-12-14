(function(){
var C=SSU_COLLEGES,L=SSU_LESSONS,G=SSU_GLOSSARY,R=SSU_REFS;
var APP_VER="0٫82";
if(window.SSU_NUMERALS)window.SSU_NUMERALS.apply();
var KEY="ssu_db_v1";
/* ===== نص شاشة التعريف الأول ===== */
var APP_INTRO={
  title:"جامعة علوم الرياضة",
  points:[
    "16 كلية: تشريح، فسيولوجيا، تدريب، تغذية، إصابات، تحليل أداء.",
    "دروس مشروحة بمراجع، وقاموس مصطلحات، وبطاقات مراجعة.",
    "الدروس تُضاف مرحلة بمرحلة."
  ],
  cta:"ابدأ",
  reopen:"عن التطبيق"
};

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]}).replace(/\uE000/g,'<span class="en">').replace(/\uE001/g,"</span>").replace(/\uE002/g,'<span class="calc">').replace(/\uE003/g,"</span>").replace(/\uE004/g,'<span class="code">').replace(/\uE005/g,"</span>").replace(/\uE006/g,'<span class="coda">').replace(/\uE007/g,"</span>")}
function emptyDB(){return {version:1,seenIntro:false,profile:{name:"",goal:3,created:Date.now()},progress:{},notes:{},bookmarks:{},quizzes:[],flash:{},history:[],hard:{},lastLesson:null}}
var DB;try{DB=JSON.parse(localStorage.getItem(KEY))||emptyDB()}catch(e){DB=emptyDB()}
if(typeof DB.seenIntro!=="boolean")DB.seenIntro=false;
if(!DB.profile||typeof DB.profile!=="object")DB.profile={name:"",goal:3,created:Date.now()};
if(!DB.profile.goal||DB.profile.goal<1)DB.profile.goal=3;
if(!DB.progress)DB.progress={};if(!DB.quizzes)DB.quizzes=[];if(!DB.notes)DB.notes={};if(!DB.bookmarks)DB.bookmarks={};if(!DB.hard)DB.hard={};if(!DB.history)DB.history=[];if(!DB.flash)DB.flash={};
["progress","notes","bookmarks","flash","hard"].forEach(function(k){if(!DB[k])DB[k]={}});if(!DB.quizzes)DB.quizzes=[];if(!DB.history)DB.history=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function lesson(id){return L.find(function(l){return l.id===id})}
function college(id){return C.find(function(c){return c.id===id})}
function term(id){return G.find(function(g){return g.id===id})}
function lessonsOf(cid){return L.filter(function(l){return l.college===cid}).sort(function(a,b){return a.order-b.order})}
function done(id){return !!(DB.progress[id]&&DB.progress[id].done)}
function pct(cid){var ls=lessonsOf(cid);if(!ls.length)return 0;return Math.round(100*ls.filter(function(l){return done(l.id)}).length/ls.length)}
function overall(){return L.length?Math.round(100*L.filter(function(l){return done(l.id)}).length/L.length):0}
function best(id){var b=null;DB.quizzes.forEach(function(q){if(q.lesson===id&&(b===null||q.pct>b))b=q.pct});return b}
function log(t,id){DB.history.push({t:Date.now(),type:t,id:id});if(DB.history.length>500)DB.history.shift()}
function nextLesson(){
  for(var i=0;i<L.length;i++){var l=L[i];if(done(l.id))continue;
    var pre=(l.prereq||"").split(/[ ,،]+/).filter(function(x){return /^L\d+$/.test(x)});
    if(pre.every(done))return l}
  return null}
function weekCount(){var w=Date.now()-7*864e5;var s={};DB.history.forEach(function(h){if(h.type==="complete"&&h.t>w)s[h.id]=1});return Object.keys(s).length}
function stateLabel(s){return {"Draft":"مسودة","Needs Review":"بانتظار مراجعة مختص","Verified":"موثّق","Published":"منشور"}[s]||s}

var AR_MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
function arDate(iso){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(iso||"");if(!m)return ar(iso||"");var y=parseInt(m[1],10),mo=parseInt(m[2],10),d=parseInt(m[3],10);return ar(d)+" "+AR_MONTHS[mo-1]+" "+ar(y)}
var app=document.getElementById("app"),nav=document.getElementById("nav");
var IC={
 home:'<path d="M3 11.2 12 4l9 7.2"/><path d="M5.6 9.8V20h12.8V9.8"/><path d="M9.9 20v-5.3h4.2V20"/>',
 cap:'<path d="M2.6 8.7 12 4.3l9.4 4.4L12 13.1z"/><path d="M6.5 10.7v4.5c0 1.6 2.5 2.8 5.5 2.8s5.5-1.2 5.5-2.8v-4.5"/><path d="M21.4 8.7v5.1"/>',
 dumb:'<rect x="2.2" y="9.6" width="2.2" height="4.8" rx="1.1" fill="currentColor" stroke="none"/><rect x="5" y="7.1" width="3.1" height="9.8" rx="1.5" fill="currentColor" stroke="none"/><rect x="15.9" y="7.1" width="3.1" height="9.8" rx="1.5" fill="currentColor" stroke="none"/><rect x="19.6" y="9.6" width="2.2" height="4.8" rx="1.1" fill="currentColor" stroke="none"/><path d="M8.1 12h7.8"/>',
 book:'<path d="M4 5.3c2.9-1 5.3-.7 8 1.1 2.7-1.8 5.1-2.1 8-1.1v12.8c-2.9-1-5.3-.7-8 1.1-2.7-1.8-5.1-2.1-8-1.1z"/><path d="M12 6.4v13.8"/>',
 books:'<rect x="3.2" y="4.8" width="3.6" height="13.6" rx="0.9"/><rect x="8.2" y="4.8" width="3.6" height="13.6" rx="0.9"/><path d="M13.8 6.4l3.6.9-3 11.9-3.6-.9z"/><path d="M2.6 20h18.8"/>',
 user:'<circle cx="12" cy="8.5" r="3.5"/><path d="M4.9 20.1c1.2-3.5 3.9-5.3 7.1-5.3s5.9 1.8 7.1 5.3"/>',
 cards:'<rect x="3.5" y="7.2" width="11.8" height="11.8" rx="2.2"/><path d="M7.2 4.6h11c1.3 0 2.3 1 2.3 2.3v10.9"/>',
 compass:'<circle cx="12" cy="12" r="8.5"/><path d="M15.3 8.7 13.1 13.1 8.7 15.3 10.9 10.9z"/>',
 star:'<path d="M12 3.9l2.5 5.1 5.6.8-4.1 3.9 1 5.6L12 16.6 7 19.3l1-5.6L3.9 9.8l5.6-.8z"/>',
 lock:'<rect x="4.6" y="10.4" width="14.8" height="9.4" rx="2.2"/><path d="M8.2 10.4V7.9a3.8 3.8 0 0 1 7.6 0v2.5"/>',
 medal:'<circle cx="12" cy="14.4" r="5.2"/><path d="M8.4 3.9l2.6 4.6"/><path d="M15.6 3.9l-2.6 4.6"/>'
};
function ic(k,fill){return '<svg class="ic" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+IC[k]+'</svg>'}
function badge(n){return '<svg class="cbadge" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><circle cx="24" cy="24" r="21" fill="#1f2328" stroke="#1f2328" stroke-width="2"/><text x="24" y="31" text-anchor="middle" font-size="20" font-weight="700" fill="#fffaf0" font-family="sans-serif">'+ar(n)+'</text></svg>'}
function setNav(k,title){var hd=document.getElementById("hdt");if(hd){var T={home:"جامعة علوم الرياضة",colleges:"الكليات",exercises:"تمارين",glossary:"القاموس",library:"المكتبة",me:"حسابي"};hd.textContent=title||T[k]||"جامعة علوم الرياضة";var b=document.getElementById("hbk");if(b)b.hidden=(k==="home"&&!title)}nav.innerHTML=[["home","home","الرئيسية"],["colleges","cap","الكليات"],["exercises","dumb","تمارين"],["glossary","book","القاموس"],["library","books","المكتبة"],["me","user","حسابي"]].map(function(x){return '<a href="#/'+x[0]+'" class="'+(k===x[0]?"on":"")+'">'+ic(x[1])+'<span>'+x[2]+'</span></a>'}).join("")}
function bar(p){return '<div class="bar"><i style="width:'+p+'%"></i></div>'}
function ar(x){return String(x).replace(/[0-9]/g,function(d){return "0123456789"[+d]})}
function arN(n){return ar(n)}
function enc(s){return '<span class="en">'+esc(s)+'</span>'}

function home(){
  var nl=nextLesson(),last=DB.lastLesson&&lesson(DB.lastLesson);
  var h='<div class="hero"><div class="brandrow"><span class="brandmark"><svg viewBox="0 0 1024 1024" aria-hidden="true"><defs> <linearGradient id="bm_bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b2543"/><stop offset="0.55" stop-color="#0e1526"/><stop offset="1" stop-color="#060910"/></linearGradient> <linearGradient id="bm_fl" x1="0.15" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#ffc76e"/><stop offset="0.4" stop-color="#ff8a3d"/><stop offset="1" stop-color="#d92f27"/></linearGradient> <linearGradient id="bm_co" x1="0.5" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#ffe3ab"/><stop offset="1" stop-color="#d97706"/></linearGradient> </defs> <rect width="1024" height="1024" rx="228" fill="url(#bm_bg)"/> <path d="M512 168 C562 272 686 348 686 470 C686 578 608 652 512 652 C416 652 338 578 338 470 C338 404 372 362 398 322 C409 392 443 422 470 434 C454 362 470 240 512 168 Z" fill="url(#bm_fl)"/> <path d="M512 396 C542 452 582 492 582 540 C582 586 550 614 512 614 C474 614 442 586 442 540 C442 504 466 476 486 450 C492 484 505 496 518 500 C509 468 506 432 512 396 Z" fill="url(#bm_co)" opacity="0.92"/> <path d="M172 748 H372 L414 692 L462 838 L522 662 L574 748 H852" fill="none" stroke="#d97706" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/> </svg></span><span class="logo">جامعة علوم الرياضة</span></div><h1>أهلًا'+(DB.profile.name?' يا '+esc(DB.profile.name):'')+'</h1><div class="sub">افهم الجسم، واتقن الحركة، وابنِ الأداء.</div></div>';
  h+='<div class="card"><div class="row"><b>تقدمك الإجمالي</b><span class="sp"></span><span class="pill g num">إنجاز '+arN(overall())+'٪</span></div>'+bar(overall())+'<small>'+arN(L.filter(function(l){return done(l.id)}).length)+' من '+arN(L.length)+' '+pl(L.length,'دروس متاحة','درسًا متاحًا')+' حاليًا. الدروس تُضاف مرحلة بمرحلة.</small></div>';
  var wc=weekCount();h+='<div class="card"><div class="row"><b>هدف الأسبوع</b><span class="sp"></span><span class="pill num">'+arN(wc)+' من '+arN(DB.profile.goal)+' '+pl(DB.profile.goal,'دروس','درسًا')+'</span></div>'+bar(Math.min(100,Math.round(100*wc/DB.profile.goal)))+'</div>';
  if(last)h+='<a class="card" href="#/lesson/'+last.id+'"><span class="tag">آخر درس</span><h3>'+esc(last.ar)+'</h3>'+'</a>';
  if(nl)h+='<a class="card" href="#/lesson/'+nl.id+'"><span class="tag">اقتراح الدرس التالي</span><h3>'+esc(nl.ar)+'</h3>'+'<div class="sub">'+esc(college(nl.college).ar)+' · '+esc(nl.level)+' · '+ar(nl.minutes)+' دقيقة</div></a>';
  else h+='<div class="card">أنهيت كل الدروس المتاحة حاليًا. دروس جديدة تضاف في المراحل القادمة.</div>';
  h+='<h2>اختصارات</h2><div class="grid"><a class="card" href="#/colleges">'+ic("cap")+' الكليات ('+ar(16)+')</a><a class="card" href="#/glossary">'+ic("book")+' القاموس ('+ar(G.length)+' '+pl(G.length,'مصطلحات','مصطلحًا')+')</a><a class="card" href="#/glossary/flash">'+ic("cards")+' بطاقات المراجعة</a><a class="card" href="#/about">'+ic("medal")+' عن التطبيق</a><a class="card" href="#/status">'+ic("compass")+' حالة التطبيق</a></div>';
  h+='<h2>المواد المسجل بها</h2>';
  C.filter(function(c){return lessonsOf(c.id).length}).forEach(function(c){h+='<a class="card" href="#/college/'+c.id+'"><div class="row">'+badge(c.n)+'<b>'+esc(c.ar)+'</b><span class="sp"></span><span class="pill num">'+arN(pct(c.id))+'٪</span></div>'+bar(pct(c.id))+'</a>'});
  h+='<div class="card warn"><b>ملاحظة تعليمية</b><div class="sub">محتوى التطبيق تعليمي عام ولا يغني عن الطبيب أو أخصائي التأهيل. الشهادات الداخلية ليست اعتمادًا جامعيًا أو مهنيًا رسميًا.</div></div>';
  app.innerHTML=h;setNav("home")}

function colleges(q,lvl){
  q=(q||"").trim();var h='<h1>الكليات</h1><div class="card"><input id="q" placeholder="ابحث في الكليات والدروس والمصطلحات…" value="'+esc(q)+'"><select id="lv" style="margin-top:8px"><option value="">كل المستويات</option><option value="b">المتاح فيه دروس الآن</option></select></div><div id="res"></div>';
  app.innerHTML=h;setNav("colleges");
  var sel=document.getElementById("lv");sel.value=lvl||"";
  function draw(){
    var t=document.getElementById("q").value.trim().toLowerCase(),f=sel.value,o="";
    var cs=C.filter(function(c){if(f==="b"&&!lessonsOf(c.id).length)return false;if(!t)return true;return (c.ar+c.en+c.desc+c.topics.join(" ")).toLowerCase().indexOf(t)>-1});
    cs.forEach(function(c){var n=lessonsOf(c.id).length;o+='<a class="card" href="#/college/'+c.id+'"><div class="row">'+badge(c.n)+'<div class="sp"><b>'+ar(c.n)+'. '+esc(c.ar)+'</b><br>'+'</div></div><div class="sub">'+esc(c.desc)+'</div><div class="row"><span class="pill">'+esc(c.level)+'</span><span class="pill num '+(n?'o':'')+'">'+(n?arN(n)+' '+pl(n,'دروس متاحة','درسًا متاحًا'):'قيد البناء')+'</span><span class="sp"></span><span class="pill g num">'+arN(pct(c.id))+'٪</span></div>'+bar(pct(c.id))+'</a>'});
    if(t){var ls=L.filter(function(l){return (l.ar+l.en).toLowerCase().indexOf(t)>-1});if(ls.length){o+='<h2>دروس</h2>';ls.forEach(function(l){o+='<a class="card" href="#/lesson/'+l.id+'"><b>'+esc(l.ar)+'</b><br>'+'</a>'})}
      var gs=G.filter(function(g){return (g.ar+g.en+g.pron).toLowerCase().indexOf(t)>-1});if(gs.length){o+='<h2>مصطلحات</h2>';gs.slice(0,8).forEach(function(g){o+='<a class="card" href="#/glossary/'+g.id+'"><b>'+esc(g.ar)+'</b> '+enc(g.en)+'</a>'})}}
    if(!o)o='<div class="card">لا نتائج.</div>';document.getElementById("res").innerHTML=o}
  document.getElementById("q").oninput=draw;sel.onchange=draw;draw()}

function nw(n,w){return '<i class="n">'+ar(n)+'</i><span>'+w+'</span>'}
function cnt(n,one,two,many,acc){if(n===1)return one;if(n===2)return two;return nw(n,(n>=3&&n<=10)?many:(acc||many))}
function pl(n,few,many){return (n>=3&&n<=10)?few:many}
function collegePage(id){
  var c=college(id);if(!c)return notFound();var ls=lessonsOf(id);
  var h='<a href="#/colleges" class="sub">← الكليات</a><div class="hero"><div class="cbig">'+badge(c.n)+'</div><h1>'+esc(c.ar)+'</h1>'+'<p class="sub">'+esc(c.desc)+'</p>'+bar(pct(id))+(pct(id)?'<div class="pct"><span>إنجازك</span><b>'+arN(pct(id))+'٪</b></div>':'<div class="pct"><span>إنجازك: '+arN(ls.filter(function(x){return done(x.id)}).length)+' من '+arN(ls.length)+' '+pl(ls.length,'دروس','درسًا')+'</span></div>')+'</div>';
  if(c.courses.length){var flat=[];c.courses.forEach(function(k){flat=flat.concat(ls.filter(function(l){return l.course===k.id}).sort(function(a,b){return a.order-b.order}))});var oidx={};flat.forEach(function(l,i){oidx[l.id]=i+1});h+='<h2>المقررات</h2>';c.courses.forEach(function(k){var kl=ls.filter(function(l){return l.course===k.id}).sort(function(a,b){return a.order-b.order});h+='<div class="card"><b>'+esc(k.ar)+'</b><br>'+'<div class="row"><span class="pill">'+esc(k.level)+'</span><span class="pill num">'+cnt(kl.length,'درس','درسان','دروس','درسًا')+'</span></div><div class="mindwrap" style="margin-top:10px">'+courseMind(k,kl)+'</div></div>';kl.forEach(function(l){h+='<a class="card" href="#/lesson/'+l.id+'"><div class="lrow"><span class="lnum">'+ar(oidx[l.id]||1)+'</span><b>'+esc(l.ar)+'</b></div>'+'<div class="row" style="margin-top:6px">'+(l.steps?'<span class="pill g">درس كامل</span>':'')+'<span class="pill">'+esc(l.level)+'</span><span class="pill num">'+nw(l.minutes,'د')+'</span>'+(done(l.id)?'<span class="pill o">مكتمل</span>':'')+(best(l.id)!=null?'<span class="pill num">أفضل اختبار '+arN(best(l.id))+'٪</span>':'')+'</div></a>'})})}
  else h+='<div class="card"><small>مفيش دروس منشورة في هذه الكلية بعد.</small></div>';
  var planned=[];c.topics.forEach(function(t){var hit=false;ls.forEach(function(l){if(l.covers&&l.covers.indexOf(t)>-1)hit=true;if(l.ar.indexOf(t)>-1||t.indexOf(l.ar)>-1)hit=true});if(!hit)planned.push(t)});
  var covT=c.topics.filter(function(t){return ls.some(function(l){return (l.covers||[]).indexOf(t)>-1})}).length;
  h+='<h2>حالة المحتوى</h2><div class="card"><div class="row"><span class="pill g num">'+cnt(ls.length,'درس جاهز','درسان جاهزان','دروس جاهزة','درسًا جاهزًا')+'</span><span class="pill num">'+arN(covT)+' من '+arN(c.topics.length)+' '+pl(c.topics.length,'موضوعات مغطّاة','موضوعًا مغطّى')+'</span></div>';
  var plan=c.plan||[];
  if(plan.length){h+='<div class="card"><div class="sub" style="text-align:right;font-size:.95rem">مكتوب '+arN(ls.length)+' '+pl(ls.length,'دروس','درسًا')+'، وفاضل '+arN(plan.length)+' '+pl(plan.length,'دروس','درسًا')+' في الخطة.</div></div>'}
  app.innerHTML=h;setNav("colleges",c.ar)}

function wrapAr(t,max){var w=String(t).split(/\s+/),lines=[],cur="";w.forEach(function(x){var t2=(cur?cur+" ":"")+x;if(t2.length<=max)cur=t2;else{if(cur)lines.push(cur);cur=x}});if(cur)lines.push(cur);return lines}
function mindSVG(title,branches){
  var W=340,top=10,out=[],y=top;
  var tl=wrapAr(title,24),ch=tl.length*20+18;
  out.push('<rect x="6" y="'+y+'" width="'+(W-12)+'" height="'+ch+'" rx="14" fill="#1f2328"/>');
  tl.forEach(function(t,i){out.push('<text x="'+(W/2)+'" y="'+(y+24+i*20)+'" text-anchor="middle" fill="#fffaf0" font-size="15" font-weight="700">'+esc(t)+'</text>')});
  y+=ch+16;
  var spineX=W-18;
  var blocks=[];
  branches.forEach(function(b){
    var hl=wrapAr(b.h,30),ll=(b.leaves||[]).length?wrapAr((b.leaves||[]).join(" · "),40):[];
    var bh=hl.length*17+(ll.length?ll.length*14+4:0)+14;
    blocks.push({hl:hl,ll:ll,bh:bh});
  });
  var totalH=y+blocks.reduce(function(a,b){return a+b.bh+12},0)+6;
  out.push('<line x1="'+spineX+'" y1="'+(top+ch)+'" x2="'+spineX+'" y2="'+(totalH-14)+'" stroke="#c8102e" stroke-width="2" opacity="0.5"/>');
  blocks.forEach(function(b){
    var cy=y+b.bh/2;
    out.push('<path d="M'+spineX+' '+cy+' H'+(W-30)+'" stroke="#c8102e" stroke-width="2" fill="none" opacity="0.5"/>');
    out.push('<circle cx="'+spineX+'" cy="'+cy+'" r="4" fill="#c8102e"/>');
    out.push('<rect x="8" y="'+y+'" width="'+(W-46)+'" height="'+b.bh+'" rx="10" fill="#fffaf0" stroke="#e2d9c6"/>');
    var cx=8+(W-54)/2;
    b.hl.forEach(function(t,i){out.push('<text x="'+cx+'" y="'+(y+20+i*17)+'" text-anchor="middle" fill="#1f2328" font-size="13" font-weight="700">'+esc(t)+'</text>')});
    b.ll.forEach(function(t,i){out.push('<text x="'+cx+'" y="'+(y+20+b.hl.length*17+i*14)+'" text-anchor="middle" fill="#5b636b" font-size="11">'+esc(t)+'</text>')});
    y+=b.bh+12;
  });
  return '<svg viewBox="0 0 '+W+' '+totalH+'" width="100%" style="direction:ltr" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+esc(title)+'">'+out.join("")+'</svg>';
}
function lessonMind(l){
  var secs=(l.sections||[]).slice(0,6),branches=[];
  secs.forEach(function(sec){
    var txt=(sec.h+" "+sec.p.join(" "));
    var leaves=[];
    (l.terms||[]).forEach(function(t){var g=term(t);if(g&&leaves.length<2&&txt.indexOf(g.ar)>-1)leaves.push(g.ar)});
    if(!leaves.length){leaves=[sec.h];}
    branches.push({h:sec.h,leaves:leaves});
  });
  if(!branches.length)branches.push({h:l.ar,leaves:(l.terms||[]).slice(0,2).map(function(t){var g=term(t);return g?g.ar:t})});
  return mindSVG(l.ar,branches);
}
function courseMind(k,kl){
  var branches=kl.slice(0,8).map(function(l){return {h:l.ar,leaves:[]}});
  return mindSVG(k.ar,branches);
}

function lessonPage(id){
  var l=lesson(id);if(!l)return notFound();DB.lastLesson=id;save();log("open",id);
  var i=L.indexOf(l),pv=L[i-1],nx=L[i+1];var c=college(l.college);
  var h='<a href="#/college/'+c.id+'" class="sub">← '+esc(c.ar)+'</a><h1>'+esc(l.ar)+'</h1>'+'<div class="row" style="flex-wrap:wrap;margin:8px 0"><span class="pill">'+esc(l.level)+'</span><span class="pill num">'+ar(l.minutes)+' دقيقة</span><span class="pill num">مراجعة '+arDate(l.reviewed)+'</span></div>';

  h+='<div class="card simp"><h2>شرح مبسّط</h2><p>'+esc(l.simple)+'</p></div>';
  h+='<div class="card"><h2>خريطة الدرس الذهنية</h2><div class="mindwrap">'+lessonMind(l)+'</div></div>';
  h+='<div class="card"><h3>المتطلبات السابقة</h3>'+esc(l.prereq.replace(/L\d+/g,function(x){var q=lesson(x);return q?q.ar:x}))+'<h3>أهداف التعلم</h3><ul>'+l.objectives.map(function(o){return '<li>'+esc(o)+'</li>'}).join("")+'</ul></div>';
  l.sections.forEach(function(s){h+='<div class="card sec"><h2>'+esc(s.h)+'</h2>'+s.p.map(function(p){return '<p>'+esc(p)+'</p>'}).join("")+'</div>'});
  if(l.diagram){h+='<div class="card"><h2>'+esc(l.diagram.title)+'</h2>'+fitSvg(l.diagram.svg)+'<div class="sub" style="margin-top:8px">'+esc(l.diagram.caption)+'</div></div>'}
  if(l.steps&&l.steps.items){h+='<div class="card"><h2>'+esc(l.steps.title)+'</h2>'+l.steps.items.map(function(s){return '<div style="margin:10px 0"><b>'+esc(s.h)+'</b><p>'+esc(s.p)+'</p></div>'}).join("")+'</div>'}
  var exl=exFor(l.id);if(exl.length){h+='<div class="card"><h2>تمارين هذا الدرس</h2>'+exl.map(function(e){return '<a class="card" href="#/exercise/'+e.id+'"><div class="row"><b> '+esc(e.ar)+'</b><span class="sp"></span><span class="pill g">رسم متحرك</span></div><div class="sub">'+esc(e.focus)+'</div></a>'}).join("")+'</div>'}
  h+='<div class="card"><h2>المصطلحات</h2>'+l.terms.map(function(t){var g=term(t);return g?'<div style="margin:8px 0"><b>'+esc(g.ar)+'</b> '+enc(g.en)+' <span class="pill">النطق: '+esc(g.pron)+'</span><div class="sub">'+esc(g.def)+'</div></div>':''}).join("")+'<small>النطق بالعربية تقريبي.</small></div>';
  h+='<div class="card"><h2>أمثلة تطبيقية</h2>'+l.examples.map(function(e){return '<p><b>'+esc(e.t)+':</b> '+esc(e.x)+'</p>'}).join("")+'</div>';
  h+='<div class="card"><h2>الأخطاء الشائعة</h2><ul>'+l.mistakes.map(function(m){return '<li>'+esc(m)+'</li>'}).join("")+'</ul></div>';
  h+='<div class="box"><b>الملخص</b><p>'+esc(l.summary)+'</p></div>';
  h+='<div class="card"><h2>أسئلة للمراجعة</h2><ul>'+l.review.map(function(m){return '<li>'+esc(m)+'</li>'}).join("")+'</ul></div>';
  if(l.coach&&l.coach.length){h+='<div class="card coach"><h2>المدرب يعمل إيه في التمرينة الجاية؟</h2><ul>'+l.coach.map(function(m){return '<li>'+esc(m)+'</li>'}).join("")+'</ul></div>';}
  h+='<div class="card"><h2>المراجع</h2>'+l.refs.map(function(r){var x=R[r];return '<p><b>'+enc(x.title)+'</b><br><span class="sub">'+esc(x.pub)+' · '+esc(x.type)+'</span><br><a href="'+esc(x.url)+'" target="_blank" rel="noopener" style="color:var(--pri);word-break:break-all">'+esc(x.url)+'</a></p>'}).join("")+'</div>';
  h+='<div class="card"><h2>ملاحظاتي</h2><textarea id="note" placeholder="اكتب ملاحظة…">'+esc(DB.notes[id]||"")+'</textarea></div>';
  h+='<div class="row" style="flex-wrap:wrap"><button id="cmp" class="'+(done(id)?'alt':'')+'">'+(done(id)?'مكتمل (إلغاء)':'تحديد كمكتمل')+'</button><button id="bk" class="alt">'+(DB.bookmarks[id]?ic('star',1)+' محفوظ':ic('star')+' حفظ')+'</button><a class="btn alt" href="#/quiz/'+id+'">'+ic("book")+' اختبار قصير</a></div>';
  h+='<div class="row" style="margin-top:14px">'+(pv?'<a class="btn alt" href="#/lesson/'+pv.id+'">السابق</a>':'')+'<span class="sp"></span>'+(nx?'<a class="btn" href="#/lesson/'+nx.id+'">التالي</a>':'')+'</div>';
  app.innerHTML=h;setNav("colleges",l.ar);window.scrollTo(0,0);
  document.getElementById("note").onblur=function(){var v=this.value.trim();if(v)DB.notes[id]=v;else delete DB.notes[id];save()};
  document.getElementById("cmp").onclick=function(){var p=DB.progress[id]||(DB.progress[id]={});p.done=!p.done;p.at=Date.now();if(p.done)log("complete",id);save();lessonPage(id)};
  document.getElementById("bk").onclick=function(){if(DB.bookmarks[id])delete DB.bookmarks[id];else DB.bookmarks[id]=Date.now();save();this.innerHTML=DB.bookmarks[id]?ic('star',1)+' محفوظ':ic('star')+' حفظ'}}

function quizPage(id){
  var l=lesson(id);if(!l)return notFound();var qs=l.quiz,idx=0,score=0,wrong=[];
  setNav("colleges","اختبار الدرس");
  function ask(){var q=qs[idx];
    app.innerHTML='<a href="#/lesson/'+id+'" class="sub">← الدرس</a><h1>اختبار: '+esc(l.ar)+'</h1><div class="card"><small>سؤال '+(idx+1)+' من '+qs.length+'</small>'+bar(100*idx/qs.length)+'<h3>'+esc(q.q)+'</h3><div id="ops"></div><div id="why"></div></div>';
    var ops=document.getElementById("ops");q.o.forEach(function(o,k){var b=document.createElement("button");b.className="opt";b.innerHTML=esc(o);b.onclick=function(){
      var bs=ops.children;for(var j=0;j<bs.length;j++){bs[j].disabled=true;if(j===q.a)bs[j].classList.add("ok")}
      if(k===q.a)score++;else{b.classList.add("bad");wrong.push(idx)}
      document.getElementById("why").innerHTML='<div class="box"><b>'+(k===q.a?'إجابة صحيحة':'إجابة خاطئة')+'</b><p>'+esc(q.why)+'</p></div><button id="nx">'+(idx<qs.length-1?'التالي':'النتيجة')+'</button>';
      document.getElementById("nx").onclick=function(){idx++;if(idx<qs.length)ask();else fin()}};ops.appendChild(b)})}
  function fin(){var p=Math.round(100*score/qs.length);DB.quizzes.push({lesson:id,pct:p,score:score,total:qs.length,t:Date.now()});log("quiz",id);save();
    app.innerHTML='<h1>النتيجة</h1><div class="card" style="text-align:center"><div style="font-size:2.4rem;color:var(--pri)">'+ar(p)+'٪</div>'+ar(score)+' من '+ar(qs.length)+'<p>'+(p>=80?'ممتاز. ثبّت المعلومة بالمراجعة بعد أيام.':p>=60?'جيد. راجع الأسئلة التي أخطأت فيها.':'راجع الدرس ثم أعد المحاولة.')+'</p></div>'+(wrong.length?'<h2>راجع أخطاءك</h2>'+wrong.map(function(i){return '<div class="card"><b>'+esc(qs[i].q)+'</b><div class="sub">الصحيح: '+esc(qs[i].o[qs[i].a])+'</div><p>'+esc(qs[i].why)+'</p></div>'}).join(""):'')+'<div class="row"><a class="btn alt" href="#/lesson/'+id+'">للدرس</a><a class="btn" href="#/quiz/'+id+'">إعادة</a></div>'}
  ask()}

function glossary(arg){
  setNav("glossary");
  if(arg==="flash")return flash();
  if(arg&&term(arg)){var g=term(arg);app.innerHTML='<a href="#/glossary" class="sub">← القاموس</a><div class="card"><h1>'+esc(g.ar)+'</h1>'+enc(g.en)+'<p><span class="pill">النطق: '+esc(g.pron)+'</span></p><p>'+esc(g.def)+'</p><a class="btn alt" href="#/lesson/'+g.lesson+'">الدرس المرتبط: '+esc(lesson(g.lesson).ar)+'</a><p><button id="hd" class="alt sm">'+(DB.hard[g.id]?ic('star',1)+' في قائمة الصعب':ic('star')+' أضف لقائمة الصعب')+'</button></p></div>';document.getElementById("hd").onclick=function(){if(DB.hard[g.id])delete DB.hard[g.id];else DB.hard[g.id]=1;save();glossary(g.id)};return}
  app.innerHTML='<h1>القاموس الرياضي</h1><div class="card"><input id="q" placeholder="ابحث بالعربي أو الإنجليزي…"></div><a class="btn" href="#/glossary/flash">'+ic("cards")+' مراجعة بالبطاقات</a><div id="res"></div>';
  function draw(){var t=document.getElementById("q").value.trim().toLowerCase();var o="";G.filter(function(g){return !t||(g.ar+g.en+g.pron+g.def).toLowerCase().indexOf(t)>-1}).forEach(function(g){o+='<a class="card" href="#/glossary/'+g.id+'"><b>'+esc(g.ar)+'</b> '+enc(g.en)+'<div class="sub">'+esc(g.def)+'</div></a>'});document.getElementById("res").innerHTML=o||'<div class="card">لا نتائج.</div>'}
  document.getElementById("q").oninput=draw;draw()}

function flash(){
  var now=Date.now(),due=G.filter(function(g){var f=DB.flash[g.id];return !f||f.next<=now});var cur=due[0];
  if(!cur){app.innerHTML='<a href="#/glossary" class="sub">← القاموس</a><div class="card">لا بطاقات مستحقة الآن. عد لاحقًا (مراجعة متباعدة: يوم، 3 أيام، 7، 14).</div>';return}
  app.innerHTML='<a href="#/glossary" class="sub">← القاموس</a><h1>بطاقات المراجعة</h1><small>مستحق: '+ar(due.length)+' بطاقة</small><div class="card flash"><h1>'+esc(cur.en)+'</h1><div class="sub">'+esc(cur.pron)+'</div><div id="bk"></div></div><button id="sh" class="alt">أظهر الإجابة</button>';
  document.getElementById("sh").onclick=function(){document.getElementById("bk").innerHTML='<h2>'+esc(cur.ar)+'</h2><div>'+esc(cur.def)+'</div>';this.outerHTML='<div class="row"><button id="no" class="alt sp">لم أعرفها</button><button id="yes" class="sp">عرفتها</button></div>';
    var iv=[1,3,7,14];function set(ok){var f=DB.flash[cur.id]||{box:0};f.box=ok?Math.min(3,f.box+1):0;f.next=Date.now()+iv[f.box]*864e5;DB.flash[cur.id]=f;if(!ok)DB.hard[cur.id]=1;save();flash()}
    document.getElementById("yes").onclick=function(){set(true)};document.getElementById("no").onclick=function(){set(false)}}}

function library(f){
  setNav("library");var o='<h1>المكتبة العلمية</h1><div class="card"><select id="f"><option value="">كل التصنيفات</option>'+C.filter(function(c){return lessonsOf(c.id).length}).map(function(c){return '<option value="'+c.id+'">'+esc(c.ar)+'</option>'}).join("")+'</select></div><div id="res"></div><div class="card warn"><small>المكتبة تعرض فقط المراجع التي فُتحت وقُرئت فعلًا أثناء بناء الدروس. تتوسع مع كل مرحلة.</small></div>';
  app.innerHTML=o;function draw(){var v=document.getElementById("f").value,seen={},h="";L.filter(function(l){return !v||l.college===v}).forEach(function(l){l.refs.forEach(function(r){if(seen[r])return;seen[r]=1;var x=R[r];h+='<div class="card"><b>'+enc(x.title)+'</b><br><span class="sub">'+esc(x.pub)+' · '+esc(x.type)+'</span><br><a href="'+esc(x.url)+'" target="_blank" rel="noopener" style="color:var(--pri);word-break:break-all">'+esc(x.url)+'</a><br><small>مستخدم في: <a href="#/lesson/'+l.id+'" style="color:var(--pri)">'+esc(l.ar)+'</a></small></div>'})});document.getElementById("res").innerHTML=h}
  document.getElementById("f").onchange=draw;draw()}

function intro(back){
  setNav("home",back?"عن التطبيق":"");
  var qn=L.reduce(function(a,l){return a+(l.quiz?l.quiz.length:0)},0);
  var rn=Object.keys(R).length;
  var withL=C.filter(function(c){return lessonsOf(c.id).length}).length;
  var stats=[[C.length,'كلية'],[L.length,'درسًا'],[G.length,'مصطلحًا'],[qn,'سؤالًا']];
  var h='<div class="aboutwrap"><div class="card intro">'+
   '<h1>جامعة علوم الرياضة</h1>'+
   (APP_INTRO.quote?('<blockquote class="mq">«'+esc(APP_INTRO.quote)+'»</blockquote>'):'')+
   '<h2>ما هو التطبيق</h2>'+
   '<p>تطبيق تعليمي عربي في علوم الرياضة، مبني على شكل جامعة من الكليات: كل كلية تجمع مقررات، وكل مقرر يجمع دروسًا مكتوبة بمراجع حقيقية. الغرض أن يكون عند الطالب أو المدرب مرجع عربي منظم في التشريح والفسيولوجيا والميكانيكا والتغذية والإصابات والتأهيل وتدريب الناشئين، بدل أن تكون المعرفة مبعثرة بين مقاطع وفيديوهات بلا مصدر.</p>'+
   '<h2>الفايدة</h2>'+
   '<p>يفهم المستخدم كيف يعمل الجسم أثناء الحركة، ولماذا تُبنى الحصة بالطريقة التي تُبنى بها، وكيف يقرأ دراسة علمية أو مصطلحًا إنجليزيًا دون أن يتوقف. كل درس مكتوب ليُقرأ كاملًا في جلسة واحدة، وينتهي بخلاصة وأسئلة مراجعة واختبار قصير، فالمستخدم لا يخرج بمعلومة محفوظة بل بفهم يمكن أن يشرحه لغيره.</p>'+
   '<h2>هيوصّلك لإيه</h2>'+
   '<p>بعد إتمام كلية كاملة يستطيع المستخدم أن يشرح موضوعاتها بلغته، وأن يبني حصة أو برنامجًا مبنيًا على سبب لا على تقليد، وأن يميز بين ما تقوله المصادر وما هو رأي شائع. وعلى مستوى أضيق: يعرف حدود معرفته، وهي أهم نتيجة، لأنها تمنعه من تطبيق ما لا يفهمه على لاعب حقيقي.</p>'+
   '<h2>لمين</h2>'+
   '<p>لطالب التربية الرياضية أو العلوم الرياضية الذي يريد مرجعًا عربيًا مرتبًا، وللمدرب المبتدئ الذي يبني أساسه، وللمدرب المتقدم الذي يريد مراجعة مبنية على مصادر، وللاعب الذي يريد أن يفهم ما يُطلب منه في التدريب، ولكل مهتم بالجسم والحركة من غير تخصص سابق. الدروس مكتوبة بترتيب تصاعدي، ويستطيع المبتدئ أن يبدأ من أول كلية.</p>'+
   '<h2>إيه اللي جواه</h2>'+
   '<div class="statgrid">'+stats.map(function(x){return '<div class="st"><b>'+ar(x[0])+'</b><span>'+esc(x[1])+'</span></div>'}).join("")+'</div>'+
   '<ul class="ipl">'+
   '<li>'+ar(C.length)+' كلية، منها '+ar(withL)+' كلية فيها دروس مكتوبة الآن، ولكل كلية مقرراتها وموضوعاتها.</li>'+
   '<li>'+ar(L.length)+' درسًا كاملًا، كل درس بأقسام ومصطلحات وأسئلة مراجعة واختبار.</li>'+
   '<li>'+ar(qn)+' سؤال اختبار مع شرح الإجابة الصحيحة.</li>'+
   '<li>'+ar(G.length)+' مصطلحًا في القاموس، بالنطق التقريبي والتعريف وربط كل مصطلح بدرسه.</li>'+
   '<li>بطاقات مراجعة، وملاحظات ومفضلة وقائمة مصطلحات صعبة، وتقدم محفوظ على الجهاز.</li>'+
   '<li>'+ar(rn)+' مرجعًا في المكتبة العلمية، كل مرجع مفتوح ومقروء فعلًا أثناء بناء الدروس.</li>'+
   '<li>تمارين عملية مرقّمة الخطوات مع رسم متحرك داخل التطبيق.</li>'+
   '</ul>'+
   '<h2>إزاي تستخدمه</h2>'+
   '<ol class="steps">'+
   '<li>اضغط «ابدأ» من هذه الشاشة لتفتح الرئيسية.</li>'+
   '<li>افتح «الكليات» واختر الكلية التي تهمك، ثم افتح أول درس فيها.</li>'+
   '<li>اقرأ الدرس كاملًا، ثم راجع أسئلة المراجعة في آخره.</li>'+
   '<li>اعمل اختبار الدرس، وارجع للأخطاء من صفحة «حسابي» بعد أيام.</li>'+
   '<li>ابحث في «القاموس» عن أي مصطلح يمر بك، وأضف الصعب منه إلى قائمتك.</li>'+
   '<li>ارجع إلى «المكتبة» لترى المرجع الذي بُني عليه كل درس.</li>'+
   '</ol>'+
   '<h2>حدود التطبيق</h2>'+
   '<p>المحتوى تعليمي ولا يُستخدم للتشخيص أو العلاج بدلًا من المختص، ولا يغني عن طبيب أو أخصائي تأهيل. الدروس مكتوبة بمراجعة مصادر، لكنها لم تُراجع بعد من مختص بشري، ولذلك تحمل حالة «بانتظار مراجعة مختص». التطبيق لا يمنح شهادة معتمدة، ولا يحتوي فيديوهات، ولا حسابات سحابية: البيانات محفوظة على الجهاز وحده. وما زالت بعض الكليات ناقصة الدروس، وتُضاف كلية كلية.</p>'+
   '<h2>مصادر المحتوى والإصدار</h2>'+
   '<p>كل درس يُبنى على مراجع فُتحت وقُرئت، وتظهر في آخر الدرس وفي «المكتبة»، وأي تطبيق عملي من إعداد التطبيق مكتوب صراحة أنه كذلك. النسخة الحالية: '+esc(APP_VER)+'. التطبيق بيتكمّل كلية كلية.</p>'+
   '<button id="go" class="btn">'+esc(APP_INTRO.cta)+'</button></div></div>';
  app.innerHTML=h;
  document.getElementById("go").onclick=function(){
    if(!DB.seenIntro){DB.seenIntro=true;save()}
    var t="#/home";
    if(location.hash===t)route();else location.hash=t;
  };
}
function me(){
  setNav("me");var qn=DB.quizzes.length,avg=qn?Math.round(DB.quizzes.reduce(function(a,q){return a+q.pct},0)/qn):0;
  var h='<h1>حسابي</h1><div class="card"><label class="sub">الاسم</label><input id="nm" value="'+esc(DB.profile.name)+'"><label class="sub">هدف أسبوعي (عدد الدروس)</label><input id="gl" type="number" min="1" max="20" value="'+DB.profile.goal+'"><p class="sub">بياناتك محفوظة على هذا الجهاز فقط ولا تُرسل لأي خادم.</p></div>';
  var dc=L.filter(function(l){return done(l.id)}).length,mins=L.filter(function(l){return done(l.id)}).reduce(function(a,l){return a+l.minutes},0);
  h+='<h2>الإنجازات</h2><div class="grid"><div class="card">الدروس المكتملة<br><b class="num">'+arN(dc)+'</b></div><div class="card">دقائق التعلم المقدّرة<br><b class="num">'+arN(mins)+'</b></div><div class="card">اختبارات<br><b class="num">'+arN(qn)+'</b></div><div class="card">متوسط الاختبارات<br><b class="num">'+arN(avg)+'٪</b></div></div>';
  var ach=[["أول درس",dc>=1],["5 اختبارات",qn>=5],["نتيجة 100%",DB.quizzes.some(function(q){return q.pct===100})],["أنهيت كلية متاحة",C.some(function(c){return lessonsOf(c.id).length&&pct(c.id)===100})]];
  h+='<div class="card">'+ach.map(function(a){return '<div class="ach">'+(a[1]?ic('medal'):ic('lock'))+' <span>'+a[0]+'</span></div>'}).join("")+'<small>شارات داخلية للتحفيز فقط، وليست شهادة أو اعتمادًا رسميًا.</small></div>';
  var bk=Object.keys(DB.bookmarks);h+='<h2>الدروس المحفوظة</h2>'+(bk.length?bk.map(function(i){var l=lesson(i);return l?'<a class="card" href="#/lesson/'+i+'">'+esc(l.ar)+'</a>':''}).join(""):'<div class="card sub">لا شيء.</div>');
  var nk=Object.keys(DB.notes);h+='<h2>ملاحظاتي</h2>'+(nk.length?nk.map(function(i){var l=lesson(i);return l?'<a class="card" href="#/lesson/'+i+'"><b>'+esc(l.ar)+'</b><div class="sub">'+esc(DB.notes[i])+'</div></a>':''}).join(""):'<div class="card sub">لا شيء.</div>');
  var hd=Object.keys(DB.hard);h+='<h2>مصطلحات صعبة</h2><div class="card">'+(hd.length?hd.map(function(i){var g=term(i);return g?'<a class="pill g" href="#/glossary/'+i+'">'+esc(g.ar)+'</a> ':''}).join(""):'<span class="sub">لا شيء.</span>')+'</div>';
  var ws=DB.quizzes.slice(-30).filter(function(q){return q.pct<60}).map(function(q){return q.lesson});ws=ws.filter(function(v,i){return ws.indexOf(v)===i});
  h+='<h2>مراجعة الأخطاء</h2>'+(ws.length?ws.map(function(i){return '<a class="card" href="#/quiz/'+i+'">أعد اختبار: '+esc(lesson(i).ar)+'</a>'}).join(""):'<div class="card sub">لا اختبارات تحتاج إعادة.</div>');
  h+='<div class="card"><button id="exp" class="alt sm">تصدير بياناتي</button> <button id="rst" class="alt sm" style="color:var(--bad)">مسح كل بياناتي</button></div><a class="card" href="#/status">'+ic("compass")+' حالة التطبيق</a>';
  app.innerHTML=h;
  document.getElementById("nm").onchange=function(){DB.profile.name=this.value.trim();save()};
  document.getElementById("gl").onchange=function(){var v=parseInt(this.value,10);if(v>0&&v<=20){DB.profile.goal=v;save()}};
  document.getElementById("exp").onclick=function(){var t=JSON.stringify(DB,null,1);var a=document.createElement("a");a.href="data:application/json;charset=utf-8,"+encodeURIComponent(t);a.download="ssu-data.json";a.click()};
  var abtEl=document.getElementById("abt");if(abtEl)abtEl.onclick=function(){intro(true)};
  document.getElementById("rst").onclick=function(){if(confirm("مسح كل التقدم والملاحظات؟")){DB=emptyDB();save();me()}}}


function exList(){return window.SSU_EX||[]}
function exFor(lid){return exList().filter(function(e){return e.lesson===lid})}
function exercises(){
  setNav("exercises");var X=exList();
  var h='<h1>تمارين عملية</h1><div class="card"><div class="sub">كل تمرين هنا مرقّم بخطوات، ومعه رسم متحرك داخل التطبيق يتحرك بين الخطوات. كل حاجة يعمل دون اتصال.</div></div>';
  h+='<div class="card warn"><small>الرسوم من إعداد التطبيق لتوضيح الحركة، وليست صورًا من مرجع.</small></div>';
  X.forEach(function(e){var l=lesson(e.lesson);h+='<a class="card" href="#/exercise/'+e.id+'"><div class="row"><b>'+esc(e.ar)+'</b><span class="sp"></span><span class="pill g num">'+ar(e.steps.length)+' '+pl(e.steps.length,'خطوات','خطوة')+'</span></div><div class="sub">'+esc(e.focus)+' · الدرس: '+esc(l?l.ar:e.lesson)+'</div></a>'});
  app.innerHTML=h;
}
function exercisePage(id){
  setNav("exercises");var X=exList(),e=null;
  X.forEach(function(x){if(x.id===id)e=x});
  if(!e)return notFound();
  var l=lesson(e.lesson),i=X.indexOf(e),pv=X[i-1],nx=X[i+1];
  var h='<a href="#/exercises" class="sub">← التمارين</a><h1>'+esc(e.ar)+'</h1>'+enc(e.en)+'<div class="row" style="flex-wrap:wrap;margin:8px 0"><span class="pill">'+esc(e.focus)+'</span><span class="pill g num">'+ar(e.steps.length)+' '+pl(e.steps.length,'خطوات','خطوة')+'</span></div>';
  h+='<div class="card"><h2>الحركة خطوة بخطوة</h2><div id="exanim"></div><div class="sub" style="margin-top:6px">الرسم من إعداد التطبيق: يمثّل الحركة ولا يُغني عن مدرب يشاهدك.</div></div>';
  h+='<div class="card"><h2>الخطوات</h2>'+e.steps.map(function(s,k){return '<div class="exstep" data-k="'+k+'"><div class="row"><span class="exn">'+ar(k+1)+'</span><b>'+esc(s.h)+'</b></div><p>'+esc(s.p)+'</p></div>'}).join("")+'</div>';
  h+='<div class="box"><b>الهدف</b><p>'+esc(e.aim)+'</p><p class="sub">'+esc(e.cue)+'</p></div>';
  h+='<div class="card"><h2>أخطاء شائعة</h2><ul>'+e.mistakes.map(function(m){return '<li>'+esc(m)+'</li>'}).join("")+'</ul></div>';
  if(l)h+='<a class="card" href="#/lesson/'+l.id+'"><span class="tag">الدرس المرتبط</span><b>'+esc(l.ar)+'</b></a>';
  h+='<div class="row" style="margin-top:14px">'+(pv?'<a class="btn alt" href="#/exercise/'+pv.id+'">السابق</a>':'')+'<span class="sp"></span>'+(nx?'<a class="btn" href="#/exercise/'+nx.id+'">التالي</a>':'')+'</div>';
  app.innerHTML=h;window.scrollTo(0,0);
  if(window.SSU_ANIM)window.SSU_ANIM.mount(document.getElementById("exanim"),e);
}

function status(){
  setNav("me");
  var tot=C.reduce(function(a,c){return a+c.topics.length},0);
  var withL=C.filter(function(c){return lessonsOf(c.id).length}).length;
  var emptyC=C.filter(function(c){return !lessonsOf(c.id).length}).map(function(c){return c.ar});
  app.innerHTML='<a href="#/me" class="sub">← حسابي</a><h1>عن التطبيق وحدود المحتوى</h1><p class="sub">ما يحتويه التطبيق، وما هي حدوده.</p>'+
  '<div class="card"><h2>ما يحتويه</h2><ul><li>'+ar(C.length)+' كلية مع وصفها وخريطة موضوعاتها ('+ar(tot)+' '+pl(tot,'موضوعات','موضوعًا')+')</li><li>'+ar(L.length)+' درسًا كاملًا في '+ar(withL)+' كلية</li><li>'+ar(G.length)+' مصطلحًا في القاموس مع النطق التقريبي</li><li>'+ar(L.reduce(function(a,l){return a+l.quiz.length},0))+' '+pl(L.reduce(function(a,l){return a+l.quiz.length},0),'أسئلة اختبار','سؤالًا')+' مع شرح الإجابة</li><li>حفظ التقدم والملاحظات والمفضلة وبطاقات المراجعة محليًا على الجهاز</li><li>بحث وفلاتر، وعمل دون اتصال بعد أول فتح</li></ul></div>'+
  '<div class="card"><h2>حدود المحتوى</h2><ul><li>المحتوى تعليمي، ولا يُستخدم للتشخيص أو العلاج بدلًا من المختص.</li><li>كل درس يستند إلى مرجع مذكور في آخره، والمراجع فُتحت وقُرئت فعليًا.</li><li>ما هو من إعداد التطبيق موسوم صراحةً بعبارة «من إعداد التطبيق».</li><li>في حالة إصابة أو حالة طبية طارئة اتصل بالإسعاف فورًا.</li></ul></div>'+
  
  '<div class="card"><h2>المراجع</h2><small>كل مرجع مستخدم في التطبيق مسجل بصفحته، ويظهر في آخر الدرس الذي يستند إليه.</small></div>';}
function notFound(){app.innerHTML='<div class="card">الصفحة مش موجودة. <a href="#/home" style="color:var(--pri)">الرئيسية</a></div>';setNav("home")}
function fitSvg(svg){var m=svg.match(/viewBox=['"]\s*0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)\s*['"]/);if(!m)return svg;var W=+m[1],H=+m[2];
svg=svg.replace(/font-size=(['"])(\d+(?:\.\d+)?)\1/g,function(a,q,v){return "font-size="+q+Math.max(18,+v)+q});
svg=svg.replace(/<svg /,'<svg width="'+W+'" height="'+H+'" font-size="18" style="display:block;max-width:none" ');
return '<div class="dgs">'+svg+'</div>'}
function route(){if(!DB.seenIntro){intro(false);return}var p=(location.hash||"#/home").replace(/^#\/?/,"").split("/");var a=p[0]||"home",b=p[1];
  try{({home:home,colleges:colleges,college:function(){b?collegePage(b):colleges()},lesson:function(){b?lessonPage(b):library()},quiz:function(){b?quizPage(b):library()},glossary:function(){(b&&b!=='flash')?glossary(b):glossary()},exercise:function(){library()},library:library,me:me,status:status,about:function(){intro(true)},exercises:exercises,exercise:function(){exercisePage(b)}}[a]||notFound)()}catch(e){app.innerHTML='<div class="card warn">حدث خطأ: '+esc(e.message)+'</div>'}}
var _bk=document.getElementById("hbk"),_hm=document.getElementById("hm");
if(_bk)_bk.onclick=function(){if(history.length>1)history.back();else location.hash="#/home"};
if(_hm)_hm.onclick=function(){location.hash="#/home"};
window.addEventListener("hashchange",route);route();
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0)navigator.serviceWorker.register("sw.js").catch(function(){});
})();
