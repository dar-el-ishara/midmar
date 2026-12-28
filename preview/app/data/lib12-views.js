/* ================= المكتبة: ١٢ تخصصًا + فلاتر العمر والمستوى والهدف والنوع =================
   المصدر: preview/data/lib-facets.js (شريحة مولّدة وقت البناء من حزمة المكتبة)
   لو الشريحة مش موجودة: التطبيق بيفضل شغال، والفلاتر بتقول إنها محتاجة الملف. مفيش كسر.
*/
var LIB12=[
  {id:'football',n:'كرة القدم',d:'التمرين والخطط وتأسيس البراعم.',secs:['football','centers'],drills:1},
  {id:'sport',n:'علوم الرياضة',d:'التغذية وعلم النفس والاجتماع والنمو وقوانين اللعبة.',secs:['nutrition','psych','socio','growth','laws']},
  {id:'anatomy',n:'التشريح',d:'العظام والمفاصل والعضلات، وبنية الجسم اللي بتتحرك.',secs:['anatomy']},
  {id:'physio',n:'الفسيولوجيا',d:'الطاقة والقلب والتنفس، وإزاي الجسم يتكيّف مع الجهد.',secs:['physio']},
  {id:'motor',n:'علم الحركة والميكانيكا الحيوية',d:'إزاي الحركة بتحصل، والقوى اللي وراها.',secs:['motor','biomech']},
  {id:'fitness',n:'الإعداد البدني',d:'القوة والسرعة والتحمل واللياقة والمرونة.',secs:['fitness']},
  {id:'injury',n:'الإصابات والتأهيل',d:'الوقاية والإسعاف والتأهيل والرجوع للملعب.',secs:['injury']},
  {id:'training',n:'التدريب الرياضي',d:'تخطيط الأحمال والموسم والحصص.',secs:['training']},
  {id:'analysis',n:'التحليل والأداء',d:'القياس والاختبارات وتقييم الأداء.',secs:['measure']},
  {id:'coached',n:'تعليم المدربين',d:'مسار المدرب وأدواته.',secs:['coached']},
  {id:'academy',n:'إدارة الأكاديميات',d:'التنظيم والإدارة وتشغيل الأكاديمية.',secs:['manage']}
];
var LV_AR={1:'مبتدئ',2:'متوسط',3:'متقدم'};
var L12={age:0,lv:0,g:'',b:'',t:'',kind:'field',shown:40};
function lib12Spec(id){for(var i=0;i<LIB12.length;i++)if(LIB12[i].id===id)return LIB12[i];return null}
function lib12Facets(){var F=window.MIDMAR_DRILL_FACETS;return (F&&F.drills)?F.drills:null}
function lib12Goals(){var F=window.MIDMAR_DRILL_FACETS;return (F&&F.meta&&F.meta.goals)?F.meta.goals:[]}
function lib12Lessons(sp){if(!sp||!sp.secs.length)return 0;var seen={},n=0;for(var i=0;i<DATA.lessons.length;i++){var l=DATA.lessons[i];if(sp.secs.indexOf(l.s)>=0&&!seen[l.id]){seen[l.id]=1;n++}}return n}
function lib12Drills(sp){
  if(!sp||!sp.secs||!sp.secs.length)return 0;
  var P=window.MDM_LESSON_DRILLS||{},LK=P.links||{},ids={},n=0;
  for(var lid in LK){
    var l=(typeof LBYID!=='undefined')?LBYID[lid]:null;
    if(!l||sp.secs.indexOf(l.s)<0)continue;
    var d=LK[lid];
    if(Object.prototype.toString.call(d)==='[object Array]'){for(var i=0;i<d.length;i++){var k=d[i]&&(d[i].id||d[i]);if(k&&!ids[k]){ids[k]=1;n++}}}
    else if(d&&!ids[d]){ids[d]=1;n++}
  }
  return n;
}
/* عدد الدروس في الـ١٢ تخصص بمعرّفات فريدة — مش مجموع صفوف ومش رقم مكتوب بالإيد */
function lib12LessonsUnique(){var seen={},n=0;for(var i=0;i<LIB12.length;i++){var sp=LIB12[i];for(var j=0;j<DATA.lessons.length;j++){var l=DATA.lessons[j];if(sp.secs.indexOf(l.s)>=0&&!seen[l.id]){seen[l.id]=1;n++}}}return n}
/* تدقيق: أي درس في التطبيق مش تابع لأي تخصص من الـ١٢ (المفروض صفر) */
function lib12Orphans(){var seen={},out=[];for(var i=0;i<LIB12.length;i++){var sp=LIB12[i];for(var j=0;j<DATA.lessons.length;j++){if(sp.secs.indexOf(DATA.lessons[j].s)>=0)seen[DATA.lessons[j].id]=1}}for(var k=0;k<DATA.lessons.length;k++)if(!seen[DATA.lessons[k].id])out.push(DATA.lessons[k].id);return out}
function lib12Reset(){L12.age=0;L12.lv=0;L12.g='';L12.b='';L12.t='';L12.kind='field';L12.shown=40}

function vLib12(){
  var F=lib12Facets(),nd=F?Object.keys(F).length:0,h='';
  h+='<h1>المكتبة</h1>';
  h+='<p class="mut">'+arNum(LIB12.length)+' تخصصًا · '+arNum(lib12LessonsUnique())+' درسًا · '+arNum((typeof TOT!=='undefined'&&TOT)?TOT.drills:nd)+' تمرينًا ('+arNum((typeof TOT!=='undefined'&&TOT)?TOT.drillLessons:0)+' مربوط بدروس + '+arNum((typeof TOT!=='undefined'&&TOT)?TOT.boards:0)+' لوح مرسوم)'+'</p>';
  for(var i=0;i<LIB12.length;i++){
    var sp=LIB12[i],ls=lib12Lessons(sp),dr=lib12Drills(sp),sub='';
    if(ls)sub=arNum(ls)+' درسًا';
    if(dr)sub+=(sub?' · ':'')+arNum(dr)+' تمرينًا';
    h+='<a class="row" href="#/lib/'+sp.id+'"><span class="n"><span class="t">'+esc(sp.n)+'</span><span class="s">'+(sub?sub:'مفيش دروس ولا تمارين')+'</span></span>';
    if(!sub)h+='<span class="badge" style="align-self:center">لسه</span>';
    h+='<svg class="ico chev"><use href="#i-chev"/></svg></a>';
  }
  h+='<a class="scard" href="#/courses" style="display:block;margin-top:12px"><div class="hd"><b>كورسات</b><span class="en">Courses</span></div><p>'+arNum(((window.MDM_COURSES||{}).courses||[]).length)+' كورس يوتيوب كامل مرتب بالموضوع — فسيولوجيا، تشريح، ميكانيكا، تغذية، نفس، إصابات، تحليل، إدارة.</p></a>';
  h+='<p class="hint" style="margin-top:14px">التمارين كلها في كرة القدم. باقي التخصصات دروس علمية، ومفيش عليها تمارين مسجّلة.</p>';
  return h;
}

/* روابط تخصص «تعليم المدربين»: دروس موجودة في أقسام تانية بتخدم المدرب — روابط بالمعرّف، مفيش نسخ */
var LIB12_COACHED=[
  {t:'1. إدارة المكان',ids:['15-017','15-018','15-019','15-020','15-021','15-016']},
  {t:'2. التعامل مع العامل واللاعب',ids:['socio-001','socio-002','socio-003','socio-004','17-016','15-011']},
  {t:'3. قراءة نفسية اللاعب',ids:['17-002','17-004','17-010','17-013']},
  {t:'4. حساب الشدة',ids:['13-014','13-017','13-018','10-018']},
  {t:'5. تحليل أداء الماتش',ids:['21-001','21-002','21-005','21-008']},
  {t:'6. بناء الهجمة',ids:['06-021','06-022','06-023','16-013','16-014','16-015','16-016','16-024']},
  {t:'7. بناء الخطة (تدريب وموسم)',ids:['16-055','16-056','16-057','16-058','16-070','13-021','13-022']},
  {t:'8. تكييف التمرين',ids:['08-100','08-101','08-102','08-103','08-104','08-105','08-106']}
];
function lib12CoachedLinks(){
  var h='',n=0;
  for(var i=0;i<LIB12_COACHED.length;i++){
    var g=LIB12_COACHED[i],rows='';
    for(var j=0;j<g.ids.length;j++){
      var id=g.ids[j],l=(typeof LBYID!=='undefined'&&LBYID[id])?LBYID[id]:null;
      if(!l)continue;
      n++;
      rows+='<a class="row" href="#/lesson/'+id+'"><span class="n"><span class="t">'+esc(l.t)+'</span><span class="s">'+esc((typeof SEC!=='undefined'&&SEC[l.s])?SEC[l.s].name:'')+'</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
    }
    if(rows)h+='<h3 style="font-size:14px;margin:14px 0 6px">'+esc(g.t)+'</h3><div class="card">'+rows+'</div>';
  }
  return n?('<h2>دروس بتخدم المدرب ('+arNum(n)+')</h2>'+h):'';
}
function vLibSpec(id){
  var sp=lib12Spec(id);if(!sp)return '<h1>التخصص غير موجود</h1>';
  var ls=lib12Lessons(sp),dr=lib12Drills(sp);
  var h='<button class="backbtn" onclick="go(\'#/lib\')"><svg class="ico sm"><use href="#i-chev"/></svg>المكتبة</button>';
  h+='<h1>'+esc(sp.n)+'</h1>';
  if(sp.d)h+='<p class="mut">'+esc(sp.d)+'</p>';
  h+='<div class="card tight"><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">';
  h+='<span class="badge">'+arNum(ls)+' درسًا</span>';
  if(dr)h+='<span class="badge org">'+arNum(dr)+' تمرينًا</span>';
  h+='</div></div>';
  if(!sp.secs.length){
    h+='<div class="card"><p style="margin:0">التخصص ده موجود في البلوبرنت باسمه، ومحتواه لسه ما اتعملش. مفيش دروس ولا تمارين مسجّلة عليه دلوقتي، ومش هنعرض حاجة مش موجودة.</p></div>';
    return h;
  }
  h+='<h2>الأقسام</h2>';
  for(var i=0;i<sp.secs.length;i++){
    var sid=sp.secs[i],sec=(typeof SEC!=='undefined'&&SEC[sid])?SEC[sid]:null;
    if(!sec)continue;
    var n=0;for(var j=0;j<DATA.lessons.length;j++)if(DATA.lessons[j].s===sid)n++;
    h+='<a class="row" href="#/section/'+sid+'"><span class="n"><span class="t">'+esc(sec.name)+'</span><span class="s">'+arNum(n)+' درسًا</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
  }
  h+='<h2>دروس التخصص</h2>';
  for(var i2=0;i2<sp.secs.length;i2++){
    var sid2=sp.secs[i2],sec2=(typeof SEC!=='undefined'&&SEC[sid2])?SEC[sid2]:null;
    if(!sec2)continue;
    var l2=DATA.lessons.filter(function(x){return x.s===sid2});
    if(!l2.length)continue;
    h+='<details class="mdet" style="margin-bottom:10px"><summary>'+esc(sec2.name)+' ('+arNum(l2.length)+')</summary>';
    h+='<div style="margin-top:8px">'+l2.map(function(x){
      return '<a class="row" href="#/lesson/'+encodeURIComponent(x.id)+'"><span class="n"><span class="t">'+esc(x.t)+'</span><span class="s">'+esc(x.id)+(x.lv?' · مستوى '+arNum(x.lv):'')+'</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
    }).join('')+'</div></details>';
  }
  if(sp.id==='coached')h+=lib12CoachedLinks();
  if(sp.drills)h+=lib12DrillBlock(sp);
  return h;
}

function lib12DrillBlock(sp){
  var F=lib12Facets(),h='';
  h+='<h2>التمارين</h2>';
  if(!F){
    h+='<div class="card"><p style="margin:0">ملف فلاتر التمارين مش محمّل، فالتمارين بتظهر كلها من غير فلترة. الفلاتر بترجع أول ما الملف يوصل.</p></div>';
    h+='<div id="l12rows"></div>';
    h+='<p class="hint" id="l12more" style="text-align:center;margin:14px 0"></p>';
    return h;
  }
  var h2='';
  h2+='<input type="search" id="l12q" placeholder="ابحث باسم التمرين…" oninput="lib12Filter()" style="min-height:44px">';
  h2+=lib12Chips('العمر',ageItems(),'age');
  h2+=lib12Chips('المستوى',[{v:1,t:'مبتدئ'},{v:2,t:'متوسط'},{v:3,t:'متقدم'}],'lv');
  h2+=lib12Chips('الهدف',goalItems(),'g');
  h2+=lib12Chips('نوع التمرين',[{v:'field',t:'حصص/ملعب'},{v:'theory',t:'نظري'}],'kind');
  h2+=lib12Chips('النوع',blockItems(F),'b');
  h2+=lib12Chips('الموضوع',topicItems(F),'t');
  h2+='<div style="display:flex;gap:8px;align-items:center;margin-top:6px"><p class="hint" id="l12count" style="margin:0;flex:1"></p><button class="btn ghost sm" onclick="lib12Clear()" style="min-height:44px">مسح الفلاتر</button></div>';
  h+='<div class="card">'+h2+'</div>';
  h+='<div id="l12rows"></div>';
  h+='<p class="hint" id="l12more" style="text-align:center;margin:14px 0"></p>';
  /* بند ٢: التمارين اللي بالرسمة كانت مبنية في كود مش موصول بأي صفحة — بتتضاف هنا بنفس البحث والفلتر */
  var SD=lib12SpecDrillIds(sp);L12.ids=SD?SD.ids:null;L12.idSet=SD?SD.set:null;
  if(typeof mmpCardsHTML==='function')h+=mmpCardsHTML(sp);
  return h;
}

/* تمارين التخصص بالظبط: معرّفات التمارين المربوطة بدروس أقسام التخصص (نفس حساب العدّاد) */
function lib12SpecDrillIds(sp){
  if(!sp||!sp.secs||!sp.secs.length)return null;
  var P=window.MDM_LESSON_DRILLS||{},LK=P.links||{},set={},ids=[],lid,l,d,k,i;
  for(lid in LK){
    l=(typeof LBYID!=='undefined')?LBYID[lid]:null;
    if(!l||sp.secs.indexOf(l.s)<0)continue;
    d=LK[lid];
    if(Object.prototype.toString.call(d)==='[object Array]'){for(i=0;i<d.length;i++){k=d[i]&&(d[i].id||d[i]);if(k&&!set[k]){set[k]=1;ids.push(k)}}}
    else if(d&&!set[d]){set[d]=1;ids.push(d)}
  }
  return {ids:ids,set:set};
}
function ageItems(){var a=[];for(var i=4;i<=14;i++)a.push({v:i,t:arNum(i)});return a}
function goalItems(){
  var gs=lib12Goals(),a=[];
  for(var i=0;i<gs.length;i++)a.push({v:gs[i].id,t:gs[i].name});
  a.push({v:'__none__',t:'بدون هدف'});
  return a;
}
function blockItems(F){
  var m={},k;for(k in F){var b=F[k].b;if(b)m[b]=(m[b]||0)+1}
  var a=[];for(k in m)a.push({v:k,t:k,n:m[k]});
  a.sort(function(x,y){return y.n-x.n});
  return a;
}
function topicItems(F){
  var m={},k,n=0;for(k in F){var t=F[k].t;if(t)m[t]=(m[t]||0)+1;else n++}
  var a=[{v:'__none__',t:'غير مصنّف',n:n}];
  for(k in m)a.push({v:k,t:k,n:m[k]});
  a.sort(function(x,y){return y.n-x.n});
  return a;
}
function lib12Chips(label,items,kind){
  var cur=L12[kind],h='';
  var short=(kind==='age'||kind==='lv'||kind==='b');
  h+='<div class="hint" style="margin:10px 0 0">'+esc(label)+'</div>';
  h+='<div class="chips"'+(short?' style="flex-wrap:wrap;overflow:visible"':'')+'>';
  h+='<span class="chip'+(!cur?' on':'')+'" data-k="'+kind+'" data-v="" onclick="lib12Pick(this)" style="min-height:44px">الكل</span>';
  for(var i=0;i<items.length;i++){
    var it=items[i],on=(String(cur)===String(it.v)&&cur!=='');
    h+='<span class="chip'+(on?' on':'')+'" data-k="'+kind+'" data-v="'+esc(String(it.v))+'" onclick="lib12Pick(this)" style="min-height:44px">'+esc(it.t)+'</span>';
  }
  return h+'</div>';
}
function lib12Pick(el){
  var k=el.dataset.k,v=el.dataset.v||'';
  if(k==='age'||k==='lv')L12[k]=v?+v:0;else L12[k]=v;
  L12.shown=40;
  var box=el.parentNode;box.querySelectorAll('.chip').forEach(function(c){c.classList.remove('on')});
  el.classList.add('on');
  lib12Filter();
}
function lib12Clear(){
  lib12Reset();
  var box=$('l12rows');
  if(box)box.innerHTML='';
  render();
}
function lib12Row(d){
  var F=lib12Facets(),f=(F&&F[d.id])||{};
  var nm=norm(d.n+' '+(d.name_en||'')+' '+(d.goal||''));
  var sub=[];
  sub.push(f.t?f.t:'غير مصنّف');
  if(f.lv&&LV_AR[f.lv])sub.push(LV_AR[f.lv]);
  if(d.minutes)sub.push(arNum(d.minutes)+' د');
  var kk=(d.kind==='theory'||f.b==='نظري'||f.t==='تطبيق نظري')?'theory':'field';
  return '<a class="row drillrow" data-kind="'+kk+'" data-a0="'+(f.a0==null?'':f.a0)+'" data-a1="'+(f.a1==null?'':f.a1)+'" data-lv="'+(f.lv==null?'':f.lv)+'" data-g="'+(f.g||'')+'" data-b="'+(f.b||'')+'" data-t="'+(f.t||'')+'" data-name="'+esc(nm)+'" href="#/drill/'+d.id+'"><span class="n"><span class="t">'+esc(d.n)+'</span><span class="s">'+esc(sub.join(' · '))+'</span></span>'+(typeof drillChip==='function'?drillChip(d):'')+'<svg class="ico chev"><use href="#i-chev"/></svg></a>';
}
function lib12Src(){
  if(!L12.ids)return DATA.drills;
  if(L12.__srcFor===L12.ids.length&&L12.__src)return L12.__src;
  var out=[],i;
  for(i=0;i<L12.ids.length;i++){var d=DBYID[L12.ids[i]];if(d)out.push(d)}
  L12.__src=out;L12.__srcFor=L12.ids.length;return out;
}
function lib12Load(n){
  var box=$('l12rows');if(!box)return;
  var have=box.querySelectorAll('.drillrow').length;
  var src=lib12Src();
  if(n>have){
    var html='',i=have;
    for(;i<n&&i<src.length;i++)html+=lib12Row(src[i]);
    box.insertAdjacentHTML('beforeend',html);
  }
}
function lib12Filter(){
  var box=$('l12rows');if(!box)return;
  var q=norm(($('l12q')||{value:''}).value);
  var anyFilter=(L12.age||L12.lv||L12.g||L12.b||L12.t||(L12.kind&&L12.kind!=='field'));
  var paginate=!q&&!anyFilter;
  var total=lib12Src().length;
  lib12Load(paginate?Math.max(40,L12.shown):total);
  var rows=box.querySelectorAll('.drillrow'),vis=0,i,r,d,ok;
  for(i=0;i<rows.length;i++){
    r=rows[i];d=r.dataset;ok=true;
    if(L12.age&&ok){var a0=+d.a0,a1=+d.a1;ok=(d.a0!==''&&a0<=L12.age&&a1>=L12.age)}
    if(L12.lv&&ok)ok=(+d.lv===L12.lv);
    if(L12.g&&ok)ok=(L12.g==='__none__')?(!d.g):(d.g===L12.g);
    if(L12.b&&ok)ok=(d.b===L12.b);
    if(L12.t&&ok)ok=(L12.t==='__none__')?(!d.t):(d.t===L12.t);
    if(L12.kind&&ok)ok=(d.kind===L12.kind);
    if(q&&ok)ok=(d.name||'').indexOf(q)>=0;
    var show=ok&&(!paginate||i<L12.shown);
    r.style.display=show?'':'none';
    if(show)vis++;
  }
  /* بند ٢: التمارين بالرسمة بتدخل نفس البحث والفلتر والعدّاد */
  var mmpAll=document.querySelectorAll('#dmmps .mmpitem'),mmpVis=0;
  for(i=0;i<mmpAll.length;i++){
    var it=mmpAll[i],ds=it.dataset,ok2=true,ma0=+ds.a0,ma1=+ds.a1;
    if(L12.age&&ok2)ok2=(ds.a0!==''&&ds.a0!=null&&ma0<=L12.age&&ma1>=L12.age);
    if(L12.lv&&ok2)ok2=(+ds.lv===L12.lv);
    if(L12.g&&ok2)ok2=(L12.g==='__none__')?(!ds.g):(ds.g===L12.g);
    if(L12.b&&ok2)ok2=(ds.b===L12.b);
    if(L12.t&&ok2)ok2=(L12.t==='__none__')?(!ds.topic):(ds.topic===L12.t);
    if(L12.kind&&ok2)ok2=(ds.kind===L12.kind);
    if(q&&ok2)ok2=(ds.name||'').indexOf(q)>=0;
    it.style.display=ok2?'':'none';
    if(ok2)mmpVis++;
  }
  var mh=$('dmmpsh'); if(mh)mh.style.display=mmpVis?'':'none';
  var c=$('l12count');
  if(c)c.textContent=(anyFilter||q)?('النتائج: '+vis+' من '+total+' تمرينًا'+(mmpVis?' · منها '+mmpVis+' بالرسمة':'')):('كل التمارين: '+total+' تمرينًا — '+vis+' ظاهر'+(mmpVis?' · +'+mmpVis+' بالرسمة':''));
  var m=$('l12more');
  if(m){
    var left=paginate?Math.max(0,total-L12.shown):0;
    m.innerHTML=left?'<button class="btn ghost sm" onclick="lib12More()" style="min-height:44px">عرض المزيد ('+arNum(left)+' متبقي)</button>':'';
  }
}
function lib12More(){L12.shown+=40;lib12Filter()}
/* ترتيب الوحدات: وحدات المراكز (order ١..٣٥) ثم الوحدات العمرية من الأصغر للأكبر */
function unitsSorted(){
  /* الترتيب المحفوظ: وحدات المراكز الـ٣٥ بترتيبها الأصلي، وبعدها الوحدات العمرية
     من الأصغر للأكبر (الدمج بيضيفهم في الآخر بالترتيب ده). مفيش فرز بيعيد خلط المراكز. */
  return DATA.units.slice();
}
function lib12Init(){try{lib12Load(L12.shown);lib12Filter()}catch(e){}}

/* ===== دمج الوحدات العمرية (data/lib-units.js) — الملف داتا خالصة، والدمج هنا =====
   الدمج بينده قبل أول رسم (عشان الشاشة تفتح على ١٠٥ وحدة من غير وميض)،
   وربط الوحدة بتمارينها بينده بعد ما MIDMAR_LINKS يتعرّف (هو آخر حاجة محتاجاها). */
function lib12MergeUnits(){
  window.__LIB_UNITS={state:'absent'};
  try{
    var S=window.MIDMAR_UNITS_SLICE;
    if(!S||Object.prototype.toString.call(S.units)!=='[object Array]'||!S.units.length)return;
    var U=(window.__M||{}).U||UBYID;
    var need=['id','title','goal','total_minutes','split','blocks'],added=0,skipped=[],i,k,ok,u;
    for(i=0;i<S.units.length;i++){
      u=S.units[i];
      if(!u||!u.id){skipped.push('(بلا معرّف)');continue}
      if(U[u.id]){skipped.push(u.id+':موجودة');continue}
      ok=true;
      for(k=0;k<need.length;k++){if(u[need[k]]==null){ok=false;break}}
      if(!ok){skipped.push(u.id+':شكل مختلف');continue}
      DATA.units.push(u);U[u.id]=u;added++;
    }
    if(added){try{TOT.units=DATA.units.length}catch(e){}}
    window.__LIB_UNITS={state:added?'merged':'shape-mismatch',added:added,skipped:skipped.length,why:skipped.slice(0,3)};
  }catch(e){window.__LIB_UNITS={state:'error',error:String((e&&e.message)||e)}}
}
function lib12PatchU2D(){
  try{
    var S=window.MIDMAR_UNITS_SLICE;if(!S||!S.appDrillIds)return;
    window.MIDMAR_LINKS=window.MIDMAR_LINKS||{d2l:{},u2d:{}};
    var u2d=window.MIDMAR_LINKS.u2d=window.MIDMAR_LINKS.u2d||{};
    for(var k in S.appDrillIds)if(!u2d[k])u2d[k]=S.appDrillIds[k];
    window.__LIB_U2D={keys:Object.keys(u2d).length};
  }catch(e){window.__LIB_U2D={error:String((e&&e.message)||e)}}
}
