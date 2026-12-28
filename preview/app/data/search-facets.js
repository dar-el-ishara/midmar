/* مِضمار — بحث بيضيّق تدريجي (faceted) + فهرس + بحث بالمشكلة.
   كل حاجة أوفلاين: الفهرس ملف ثابت data/search-index.js، والفلتر محفوظ في localStorage. */
(function(){
'use strict';

/* ---------- الحالة ---------- */
var SF={gen:null,sk:null,pl:null,sp:null,du:null,ty:null};
var SKEY='mdm_sf_v1';
var META=null, LOADING=0, META_IDX=null;
var LASTQ='', PROBLEMQ='', PARSED_FOR=null, SF_NOTE='';
var SF_SHOWN=40, SF_SIG='';

function loadSF(){
  try{var s=JSON.parse(localStorage.getItem(SKEY)||'{}');if(s&&typeof s==='object'){for(var k in SF)if(s[k]!==undefined)SF[k]=s[k];}}catch(e){}
}
function saveSF(){try{localStorage.setItem(SKEY,JSON.stringify(SF))}catch(e){}}
loadSF();

/* ---------- تحميل الفهرس ---------- */
function sfDedupeBooks(M){
  /* المرجع الواحد = عنوان واحد: نفس منطق مكتبة الكتب، عشان الفهرس والمكتبة يعرضوا نفس الرقم */
  try{
    if(!M||!Array.isArray(M.library)||M.__bd)return;
    var normT=function(t){return String(t||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/\s+/g,' ').trim().toLowerCase()};
    var seen={},out=[];
    M.library.forEach(function(b){var k=normT(b.t);if(seen[k])return;seen[k]=1;out.push(b)});
    M.library=out;M.__bd=1;
  }catch(e){}
}
function ensureMeta(cb){
  if(META){if(cb)cb();return true}
  if(window.MDM_SEARCH){META=window.MDM_SEARCH;sfDedupeBooks(META);META_IDX=null;if(cb)cb();return true}
  if(LOADING===2)return false;
  if(!LOADING){
    LOADING=1;
    var s=document.createElement('script');
    s.src='data/search-index.js?v='+(window.MDM_DATA_V||'');
    var done=function(ok){
      if(LOADING!==1)return;
      LOADING=0;
      if(ok&&window.MDM_SEARCH){META=window.MDM_SEARCH;sfDedupeBooks(META);META_IDX=null}else if(ok===false){LOADING=2}
      if(cb)cb();
      try{if((location.hash||'').indexOf('#/search')===0||(location.hash||'').indexOf('#/index')===0)render()}catch(e){}
    };
    s.onload=function(){done(true)};
    s.onerror=function(){done(false)};
    document.head.appendChild(s);
    /* شبكة أمان: لو onload ما جاش (سيرفس وركر/أوفلاين)، نلقط الفهرس بمحاولة دورية */
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      if(window.MDM_SEARCH){clearInterval(iv);done(true);return}
      if(tries>=60){clearInterval(iv);done(false)}
    },120);
  }
  return false;
}

/* ---------- تطبيع عربي ---------- */
function nrm(s){
  return String(s==null?'':s).toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g,'')
    .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
    .replace(/ؤ/g,'و').replace(/ئ/g,'ي')
    .replace(/[^\u0600-\u06FF0-9a-zA-Z\s]/g,' ')
    .replace(/\s+/g,' ').trim();
}
var ARD='٠١٢٣٤٥٦٧٨٩';
function latin(s){return String(s==null?'':s).replace(/[٠-٩]/g,function(d){return ARD.indexOf(d)})}
var WORDNUM={'عشرين':20,'عشرون':20,'خمستاشر':15,'ستاشر':16,'سبعتاشر':17,'تمنتاشر':18,'اتناشر':12,'عشره':10,'عشر':10,'تمان':8,'تمانيه':8,'سته':6,'سبعه':7,'خمسه':5,'اربعه':4,'تلاته':3,'اتنين':2,'اثنين':2,'واحد':1};

/* ---------- بناء خريطة الميتاداتا ---------- */
function metaIndex(){
  if(META_IDX)return META_IDX;
  var m={lesson:{},drill:{},term:{},match:{},book:{}};
  (META.lessons||[]).forEach(function(l){m.lesson[l.i]=l});
  (META.drills||[]).forEach(function(d){m.drill[d.i]=d});
  (META.terms||[]).forEach(function(t){m.term[t.t]=t});
  (META.matches||[]).forEach(function(x){m.match[x.t]=x});
  (META.library||[]).forEach(function(b){m.book[b.i]=b});
  META_IDX=m;return m;
}

/* ---------- الفلاتر ---------- */
var GEN_LIST=[2018,2017,2016,2015,2014,2013,2012,2011,2010,2009,2008];
var PL_LIST=[4,6,8,10,12,14,16,18,20,24];
var SP_LIST=[{id:'small',n:'مساحة صغيرة',test:function(a){return a!=null&&a<200}},{id:'mid',n:'متوسطة',test:function(a){return a!=null&&a>=200&&a<=400}},{id:'big',n:'كبيرة',test:function(a){return a!=null&&a>400}}];
var DU_LIST=[{id:'s',n:'≤ ١٠ دقايق',test:function(d){return d!=null&&d<=10}},{id:'m',n:'١١–٢٠',test:function(d){return d!=null&&d>10&&d<=20}},{id:'l',n:'٢١–٤٠',test:function(d){return d!=null&&d>20&&d<=40}},{id:'xl',n:'أكتر من ٤٠',test:function(d){return d!=null&&d>40}}];
var TY_LIST=[{id:'درس',n:'دروس'},{id:'تمرين',n:'تمارين'},{id:'تحليل',n:'تحليل'},{id:'ورشة',n:'ورشة'},{id:'مدير فني',n:'مدير فني'},{id:'صورة',n:'صور'},{id:'فيديو',n:'فيديوهات'}];

function activeCount(){var n=0;for(var k in SF)if(SF[k]!=null)n++;return n}
/* عنوان مميّز لكل صورة: اسم القسم/الدرس + ترتيبها جواه (زي شاشة الوسائط) */
var IMG_IDX=null;
function imgCapMap(IMGS){
  if(IMG_IDX&&IMG_IDX.n===IMGS.length)return IMG_IDX.m;
  var counts={},seen={},m={},i,x,cap,key;
  for(i=0;i<IMGS.length;i++){x=IMGS[i];cap=(typeof mLabel==='function')?(mLabel(x.sec||x[1]||'')||'مرجع عام'):(x.sec||x[1]||'مرجع عام');counts[cap]=(counts[cap]||0)+1}
  for(i=0;i<IMGS.length;i++){x=IMGS[i];cap=(typeof mLabel==='function')?(mLabel(x.sec||x[1]||'')||'مرجع عام'):(x.sec||x[1]||'مرجع عام');seen[cap]=(seen[cap]||0)+1;key=x.f||x[0];m[key]={cap:cap,n:seen[cap],tot:counts[cap]}}
  IMG_IDX={n:IMGS.length,m:m};return m;
}
function imgRealTitle(fn){return (fn&&!/\.(jpe?g|png|webp|gif|svg)$/i.test(fn))?fn:''}
function activeNonTy(){var n=0;for(var k in SF)if(k!=='ty'&&SF[k]!=null)n++;return n}
function clearF(){for(var k in SF)SF[k]=null;saveSF();LASTQ='';render()}
function setF(k,v){SF[k]=(SF[k]===v?null:v);saveSF();render()}

/* ---------- فهم النية من الكتابة ---------- */
function parseQuery(q){
  var raw=String(q||'');
  var t=nrm(latin(raw));
  var add={},rest=t;
  var y=rest.match(/(?:مواليد\s*)?(20\d\d)/);
  if(y){var yr=+y[1];if(yr>=2008&&yr<=2018)add.gen=yr;rest=rest.replace(y[0],' ')}
  var pm=rest.match(/(\d{1,2})\s*(?:لاعب|لاعبين|لاعبًا|لاعبا|طفل|اطفال)/);
  if(pm){add.pl=+pm[1];rest=rest.replace(pm[0],' ')}
  else{for(var w in WORDNUM){if(new RegExp(w+'\\s*(?:لاعب|لاعبين|طفل)').test(rest)){add.pl=WORDNUM[w];rest=rest.replace(new RegExp(w+'\\s*(?:لاعب|لاعبين|طفل)'),' ');break}}}
  var pv=rest.match(/(\d{1,2})\s*(?:ضد|vs)\s*(\d{1,2})/);
  if(pv){var tot=(+pv[1])+(+pv[2]);if(tot>=4&&tot<=24)add.pl=tot;rest=rest.replace(pv[0],' ')}
  /* الرقم لو مش في الشرائح: قرّبه لأقرب شريحة وقولها صريح — وممنوع بحث نصي على رقم */
  if(add.pl!=null){
    var snapped=PL_LIST[0];
    for(var pi=1;pi<PL_LIST.length;pi++){if(Math.abs(PL_LIST[pi]-add.pl)<Math.abs(snapped-add.pl))snapped=PL_LIST[pi]}
    if(snapped!==add.pl){SF_NOTE='مفيش '+arNum(add.pl)+' لاعب في الشرائح — دي نتايج '+arNum(snapped)+' لاعب';add.pl=snapped}
    else SF_NOTE='';
  }
  if(META&&META.skills){
    for(var i=0;i<META.skills.length;i++){
      var sk=META.skills[i];
      var kws=(SK_KW[sk.id]||[]).concat([sk.n]);
      for(var j=0;j<kws.length;j++){
        if(kws[j]&&rest.indexOf(nrm(kws[j]))>=0){add.sk=sk.id;rest=rest.replace(nrm(kws[j]),' ');break}
      }
      if(add.sk)break;
    }
  }
  return {text:rest.replace(/\s+/g,' ').trim(),add:add,raw:raw};
}
var SK_KW={
  dribble:['مراوغ','مراوغه','عاوز يعدي','فرديه','مهاره فرديه','بيغلط في المراوغه'],
  receive:['استلام','يستلم','لمسه اولي','تسلم','مش بيعرف يستلم','بيستلم وحش'],
  pass:['تمرير','بيمرر','تمريره'],
  finish:['تسديد','تسجيل','انهاء','بيضيع','مش بيسجل'],
  cross:['عرضيه','عرضيات'],
  press:['ضغط','بيضغط'],
  defend:['دفاع','يدافع','تغطيه','بيخاف يدخل'],
  gk:['حراسه','حارس','المرمي'],
  movement:['تمركز','تحرك بدون كره','بيتحرك غلط'],
  transition:['تحول','تحولات','مرتده'],
  speed:['سرعه','بطيء','مش سريع'],
  endurance:['تحمل','بيتعب بسرعه','نفسه يقصر'],
  strength:['قوه','ضعيف في القوه','ضعيف'],
  agility:['رشاقه','توازن','بيقع'],
  analysis:['تحليل','بيحلل'],
  nutrition:['تغذيه','وزن','الاكل'],
  injury:['اصابه','تأهيل','وجع','الم'],
  psych:['نفسي','تركيز','ثقه','خوف','متوتر']
};

/* ---------- مطابقة ---------- */
function hitFacets(m){
  if(!m)return activeCount()===0;
  if(SF.gen!=null&&!(m.gen||[]).some(function(y){return y===SF.gen}))return false;
  if(SF.sk!=null&&!(m.sk||[]).some(function(s){return s===SF.sk}))return false;
  if(SF.pl!=null&&!(m.pl||[]).some(function(p){return p===SF.pl}))return false;
  if(SF.sp!=null){var sp=SP_LIST.filter(function(x){return x.id===SF.sp})[0];if(!sp||!sp.test(m.sp?m.sp.area:null))return false}
  if(SF.du!=null){var du=DU_LIST.filter(function(x){return x.id===SF.du})[0];if(!du||!du.test(m.du))return false}
  if(SF.ty!=null&&m.ty!==SF.ty)return false;
  return true;
}
function scoreText(text,heads,terms,q){
  if(!q)return 0;
  var s=0;
  var t=nrm(text||'');
  if(t.indexOf(q)===0)s+=60;
  else if(t.indexOf(q)>=0)s+=40;
  else{var tks=q.split(' ').filter(Boolean);var all=tks.every(function(k){return t.indexOf(k)>=0});if(!all)return -1;s+=10}
  var first3=nrm((text||'').split(' ').slice(0,3).join(' '));
  if(first3.indexOf(q)>=0)s+=25;
  if(heads&&nrm(heads.join(' ')).indexOf(q)>=0)s+=18;
  if(terms&&nrm(terms.join(' ')).indexOf(q)>=0)s+=14;
  return s;
}
function snippet(text,q){
  var t=String(text||'');
  var f=findIn(t,q);
  if(!f)return t.slice(0,110);
  var a=Math.max(0,f.start-50),b=Math.min(t.length,f.end+90);
  return (a>0?'… ':'')+t.slice(a,b)+(b<t.length?' …':'');
}
function nrmMap(t){
  t=String(t||'');
  var out='',map=[],prevSpace=false;
  for(var i=0;i<t.length;i++){
    var c=t.charAt(i),lc=c.toLowerCase();
    if(/[\u064B-\u0652\u0670\u0640]/.test(lc))continue;
    if(lc==='\u0623'||lc==='\u0625'||lc==='\u0622'||lc==='\u0671')lc='\u0627';
    else if(lc==='\u0649')lc='\u064A';else if(lc==='\u0629')lc='\u0647';else if(lc==='\u0624')lc='\u0648';else if(lc==='\u0626')lc='\u064A';
    if(!/[\u0600-\u06FF0-9a-z\s]/.test(lc))lc=' ';
    if(lc===' '){if(prevSpace)continue;prevSpace=true}else prevSpace=false;
    out+=lc;map.push(i);
  }
  return {s:out.trim(),map:map};
}
function findIn(txt,q){
  var nm=nrmMap(txt),nq=nrm(q);
  if(!nq)return null;
  var at=nm.s.indexOf(nq);
  if(at<0)return null;
  var s0=nm.map[at],s1=nm.map[Math.min(at+nq.length-1,nm.map.length-1)]+1;
  return {start:s0,end:s1};
}
function mark(txt,q){
  var t=String(txt||'');
  if(!q)return esc(t);
  var f=findIn(t,q);
  if(!f)return esc(t);
  return esc(t.slice(0,f.start))+'<mark class="hl">'+esc(t.slice(f.start,f.end))+'</mark>'+esc(t.slice(f.end));
}

/* ---------- البحث ---------- */
function runSearch(q){
  if(!META)return {items:[],total:0,nq:''};
  var parsed=parseQuery(q);
  var nq=nrm(parsed.text).replace(/[0-9]+/g,'').trim();
  var HQ=parsed.raw;
  var items=[];
  var wantTy=SF.ty;
  if(wantTy!=='تمرين'&&wantTy!=='تحليل'&&wantTy!=='ورشة'){
    (META.lessons||[]).forEach(function(l){
      if(!hitFacets(l))return;
      var sc=nq?scoreText(l.t+' '+l.u+' '+l.tp,l.h,l.g,nq):5;
      if(sc<0){if(!activeCount())return;sc=1}
      items.push({k:'درس',id:l.i,href:'#/lesson/'+l.i,title:l.t,sub:(SEC[l.s]?SEC[l.s].name:''),snip:nq?snippet((l.e||'')+' '+((l.h||[]).join(' · ')),nq):'',sc:sc+(l.y&&l.y.indexOf(SF.gen)>=0?6:0)});
    });
  }
  if(wantTy!=='درس'&&wantTy!=='تحليل'&&wantTy!=='ورشة'){
    (META.drills||[]).forEach(function(d){
      if(!hitFacets(d))return;
      var sc=nq?scoreText(d.n+' '+d.tp+' '+d.goal,[],[],nq):5;
      if(sc<0){if(!activeCount())return;sc=1}
      items.push({k:'تمرين',id:d.i,href:'#/drill/'+d.i,title:d.n,sub:(d.bl||'')+(d.age&&d.age[0]!=null?' · سن '+arNum(d.age[0])+'–'+arNum(d.age[1]):''),snip:nq?snippet(d.x,nq):'',sc:sc});
    });
  }
  /* الصور والفيديوهات: من الفهرس لو موجود، وإلا من بيانات الشاشة نفسها */
  var qIV=nrm(parsed.raw);
  if((wantTy==='صورة')||(!wantTy&&!activeCount())){
    var IMGS=(META.images||(typeof IMGALL!=='undefined'?IMGALL:null));
    var capMap=IMGS?imgCapMap(IMGS):{};
    if(IMGS)for(var ii=0;ii<IMGS.length;ii++){
      var im=IMGS[ii],fid=im[0]||im.f||'',lab=im[1]||im.sec||'',fn=im[2]||'';
      var lab2=(typeof mLabel==='function')?mLabel(lab):'';
      var sIm=qIV?scoreText(fn+' '+fid+' '+lab2+' '+lab,[],[],qIV):0;
      if(sIm<0)continue;
      var cm=(capMap[fid]||{cap:(lab2||'مرجع عام'),n:0,tot:0});
      var capFull=cm.cap+(cm.n?(' · صورة '+arNum(cm.n)+' من '+arNum(cm.tot)):'');
      var realT=imgRealTitle(fn);
      items.push({k:'صورة',id:fid,href:'#/media',click:"mLight('"+String(fid).replace(/'/g,'')+"')",title:(realT||capFull),sub:(realT?capFull:''),snip:'',sc:sIm-8,thumb:((typeof imgSrc==='function')?imgSrc(fid):('media/'+fid))});
    }
  }
  if((wantTy==='فيديو')||(!wantTy&&!activeCount())){
    /* من غير كلمة بحث: المكتبة كلها زي شاشة الوسائط. مع كلمة: فهرس البحث */
    var VIDS=(!qIV&&typeof VMEDIA!=='undefined'&&VMEDIA)?VMEDIA:(META.videos||(typeof VMEDIA!=='undefined'?VMEDIA:null));
    if(VIDS)for(var vi=0;vi<VIDS.length;vi++){
      var vd=VIDS[vi];if(!vd||vd.ok===-1)continue;
      if(qIV&&vd.hide)continue;
      var sVd=qIV?scoreText((vd.t||vd.f)+' '+(vd.ser||''),[],[],qIV):0;
      if(sVd<0)continue;
      var vsub='فيديو'+(vd.ser?' · '+vd.ser:'')+((vd.d&&typeof vmDur==='function')?' · '+vmDur(vd.d):'');
      items.push({k:'فيديو',id:vd.f,href:'#/media',click:"vmPlay('"+String(vd.f).replace(/'/g,'')+"')",title:(vd.t||vd.f),sub:vsub,snip:'',sc:sVd-9,thumb:((typeof vmPoster==='function')?vmPoster(vd):('thumbs/'+vd.f+'.webp'))});
    }
  }
  if(!nq||wantTy==null||wantTy==='تحليل'){
    (META.matches||[]).forEach(function(x){
      if(SF.ty&&SF.ty!=='تحليل')return;
      if(activeCount()&&SF.ty!=='تحليل'&&SF.gen!=null)return;
      var sc=nq?scoreText(x.t,[],[],nq):0;
      if(nq&&sc<0)return;
      if(!nq&&activeCount())return;
      items.push({k:'تحليل',id:x.i,href:'#/lesson/'+x.i,title:x.t,sub:'فيديو · '+(x.ch||''),snip:'',sc:sc});
    });
  }
  /* مدير فني — قسم منفصل */
  if(!SF.ty||SF.ty==='مدير فني'||SF.ty==='درس'){
    (META.td||[]).forEach(function(x){
      var sc=nq?scoreText(x.t,x.h,[],nq):0;
      if(nq&&sc<0)return;
      if(!nq&&!activeCount())return;
      items.push({k:'مدير فني',id:x.i,href:x.href,title:x.t,sub:'فصل '+arNum(x.ch)+' · درس '+arNum(x.ord),snip:nq?snippet((x.h||[]).join(' · ')+' '+x.e,nq):'',sc:sc});
    });
  }
  if(!activeCount()){
    (META.terms||[]).forEach(function(t){
      var sc=nq?scoreText(t.t,[],[],nq):-1;
      if(sc<0)return;
      items.push({k:'مصطلح',id:t.i,href:'#/lesson/'+t.i,title:t.t,sub:'مصطلح',snip:'',sc:sc-4});
    });
    (META.library||[]).forEach(function(b){
      var sc=nq?scoreText(b.t+' '+b.au+' '+b.d,[],[],nq):-1;
      if(sc<0)return;
      items.push({k:'ورشة',id:b.i,href:'#/book/'+encodeURIComponent(b.i),title:b.t,sub:'مرجع · '+(b.au||''),snip:nq?snippet(b.d,nq):'',sc:sc-6});
    });
  }
  items.sort(function(a,b){return b.sc-a.sc});
  return {items:items,total:items.length,nq:nq,parsed:parsed};
}

/* ---------- شرائح ---------- */
function chipRow(label,list,key,valOf,nameOf){
  var h='<div class="sf-row"><span class="sf-lbl">'+label+'</span><div class="sf-chips">';
  for(var i=0;i<list.length;i++){
    var v=valOf?valOf(list[i]):list[i];
    var n=nameOf?nameOf(list[i]):list[i];
    h+='<span class="chip'+(String(SF[key])===String(v)?' on':'')+'" onclick="SFset(\''+key+'\',\''+v+'\')">'+esc(String(n))+'</span>';
  }
  return h+'</div></div>';
}
function skillName(id){var out=id;((META&&META.skills)||[]).forEach(function(s){if(s.id===id)out=s.n});return out}
function activeChips(){
  var out=[];
  if(SF.gen!=null)out.push(['gen','مواليد '+arNum(SF.gen)]);
  if(SF.sk!=null)out.push(['sk',skillName(SF.sk)]);
  if(SF.pl!=null)out.push(['pl',arNum(SF.pl)+' لاعب']);
  if(SF.sp!=null)out.push(['sp',(SP_LIST.filter(function(x){return x.id===SF.sp})[0]||{}).n||SF.sp]);
  if(SF.du!=null)out.push(['du',(DU_LIST.filter(function(x){return x.id===SF.du})[0]||{}).n||SF.du]);
  if(SF.ty!=null)out.push(['ty',SF.ty]);
  return out;
}

/* ---------- شاشة البحث ---------- */
function sfSearchScreen(){
  var m=(location.hash.match(/[?&]q=([^&]*)/)||[])[1];
  var q=m?decodeURIComponent(m):'';
  if(q!==LASTQ||(q&&META&&PARSED_FOR!==q)){LASTQ=q;var parsed=parseQuery(q);for(var k in parsed.add)SF[k]=parsed.add[k];if(Object.keys(parsed.add).length)saveSF();if(META)PARSED_FOR=q;}
  var _sig=q+'|'+JSON.stringify(SF);
  if(_sig!==SF_SIG){SF_SIG=_sig;SF_SHOWN=40}
  if(!META&&LOADING!==2){ensureMeta();}
  var h='<h1>بحث</h1>';
  h+='<div class="sf-bar"><input type="search" id="sfq" value="'+esc(q)+'" placeholder="اكتب: مراوغة · مواليد ٢٠١٣ · ٢٠ لاعب · استلام تحت ضغط" oninput="SFtype(this.value)" autocomplete="off"></div>';
  if(!META)return h+'<div class="card"><b>بنجهّز الفهرس</b><p class="mut" style="margin:6px 0 0">'+(LOADING===2?'الفهرس مش متحمّل — وصّل النت أو افتح التطبيق أوفلاين مرة.':'بيتحمّل مرة واحدة وبعدها البحث فوري وأوفلاين.')+'</p></div>';
  var ch=activeChips();
  if(ch.length){
    h+='<div class="sf-active">';
    ch.forEach(function(c){h+='<span class="chip on" onclick="SFset(\''+c[0]+'\',null)">'+esc(c[1])+' <b style="opacity:.7">×</b></span>'});
    h+='<span class="chip" onclick="SFclear()">مسح الكل</span></div>';
  }
  h+='<div class="sf-facets">';
  h+=chipRow('الجيل',GEN_LIST,'gen',null,function(y){return arNum(y)});
  h+=chipRow('المهارة',(META.skills||[]).slice(0,12),'sk',function(s){return s.id},function(s){return s.n});
  h+=chipRow('عدد اللاعبين',PL_LIST,'pl',null,function(p){return arNum(p)});
  h+=chipRow('المساحة',SP_LIST,'sp',function(s){return s.id},function(s){return s.n});
  h+=chipRow('المدة',DU_LIST,'du',function(d){return d.id},function(d){return d.n});
  h+=chipRow('النوع',TY_LIST,'ty',function(t){return t.id},function(t){return t.n});
  h+='</div>';
  var HQ=q;
  var r=runSearch(q);
  if(!q&&!activeCount())return h+'<p class="mut">اكتب كلمة، أو دوس على فلتر فوق. الفلتر بيتراكم — كل اختيار بيضيّق النتايج.</p>';
  if(!r.total){
    var near=(META.skills||[]).filter(function(s){return nrm(s.n).indexOf(nrm(q||''))>=0||nrm(q||'').indexOf(nrm(s.n))>=0}).slice(0,3);
    h+='<div class="card"><b>مفيش نتايج</b><p class="mut" style="margin:6px 0 0">جرّب تشيل فلتر، أو كلمة أقصر.</p>';
    if(near.length)h+='<p class="mut" style="margin:8px 0 0">قريب من: '+near.map(function(s){return '<span class="chip" onclick="SFset(\'sk\',\''+s.id+'\')">'+esc(s.n)+'</span>'}).join(' ')+'</p>';
    h+='</div>';
    return h;
  }
  if(SF_NOTE)h+='<div class="card tight" style="border-color:rgba(255,194,75,.5);margin:8px 0 0"><span style="font-size:12.5px">'+esc(SF_NOTE)+'</span></div>';
  h+='<p class="mut" style="margin:12px 0 6px">'+arNum(r.total)+' نتيجة'+(q?' لـ «'+esc(q)+'»':'')+(activeCount()?' · فلتر '+arNum(activeCount()):'')+'</p>';
  h+='<div class="sf-res">';
  var _shown=Math.min(SF_SHOWN,r.items.length);
  r.items.slice(0,_shown).forEach(function(it){
    h+='<a class="sf-item" href="'+it.href+'"'+(it.click?' onclick="'+it.click+'"':'')+'>'
      +(it.thumb?'<img loading="lazy" decoding="async" alt="" src="'+esc(it.thumb)+'" style="width:48px;height:48px;border-radius:10px;object-fit:cover;flex:none;background:var(--bg2)" onerror="this.style.visibility=\'hidden\'">':'')
      +'<span class="sf-k">'+esc(it.k)+'</span>'
      +'<span class="sf-n"><b>'+mark(it.title,HQ)+'</b>'
      +(it.sub?'<i>'+esc(it.sub)+'</i>':'')
      +(it.snip?'<em>'+mark(it.snip,HQ)+'</em>':'')
      +'</span></a>';
  });
  h+='</div>';
  if(r.total>_shown)h+='<p class="hint"><button class="btn ghost sm" onclick="SFmore()" style="min-height:44px">عرض المزيد ('+arNum(r.total-_shown)+' متبقي)</button></p>';
  return h;
}

/* ---------- بحث بالمشكلة ---------- */
function problemMatch(txt){
  var t=nrm(latin(txt));
  var best=null,bestScore=0;
  if(!META)return null;
  (META.skills||[]).forEach(function(s){
    var kws=(SK_KW[s.id]||[]).concat([s.n]);
    var sc=0;
    kws.forEach(function(k){var nk=nrm(k);if(nk&&t.indexOf(nk)>=0)sc+=nk.length});
    if(sc>bestScore){bestScore=sc;best=s.id}
  });
  return best;
}
function sfProblemScreen(){
  var mq=(location.hash.match(/[?&]q=([^&]*)/)||[])[1];
  if(mq!==undefined&&decodeURIComponent(mq)!==PROBLEMQ)PROBLEMQ=decodeURIComponent(mq);
  var q=PROBLEMQ;
  if(!META){ensureMeta();return '<h1>عندي مشكلة</h1><div class="card"><b>بنجهّز الفهرس</b><p class="mut">ثانية واحدة…</p></div>'}
  var h='<h1>عندي مشكلة</h1>';
  h+='<div class="sf-bar"><input type="search" id="sfp" value="'+esc(q)+'" placeholder="مثال: لاعب مش بيعرف يستلم تحت ضغط" oninput="SFproblem(this.value)" autocomplete="off"></div>';
  if(!q)return h+'<p class="mut">اكتب المشكلة بكلامك — البحث بيفهم المقصد: «مش بيعرف»، «ضعيف في»، «بيغلط»، «بيتعب بسرعة»، «بيخاف».</p>';
  var sk=problemMatch(q);
  if(!sk)return h+'<div class="card"><b>مش فاهم المشكلة</b><p class="mut" style="margin:6px 0 0">جرّب كلمة واحدة: استلام · مراوغة · ضغط · سرعة · تحمل · تسديد · حراسة.</p></div>';
  var nm=skillName(sk);
  var drills=(META.drills||[]).filter(function(d){return (d.sk||[]).indexOf(sk)>=0}).slice(0,8);
  var lessons=(META.lessons||[]).filter(function(l){return (l.sk||[]).indexOf(sk)>=0}).slice(0,4);
  h+='<div class="card" style="border-color:rgba(232,92,8,.35)"><b style="font-size:15px">المهارة: '+esc(nm)+'</b><p class="mut" style="margin:6px 0 0;font-size:12.5px">دي المهارة اللي المشكلة بتقع تحتها، ومعاها تمارينها والدرس العلمي اللي وراها.</p></div>';
  if(drills.length){
    h+='<h2>تمارين للمشكلة دي</h2><div class="sf-res">';
    drills.forEach(function(d){h+='<a class="sf-item" href="#/drill/'+d.i+'"><span class="sf-k">تمرين</span><span class="sf-n"><b>'+esc(d.n)+'</b><i>'+esc(d.bl||'')+'</i></span></a>'});
    h+='</div>';
  }
  if(lessons.length){
    h+='<h2>الدرس العلمي</h2><div class="sf-res">';
    lessons.forEach(function(l){h+='<a class="sf-item" href="#/lesson/'+l.i+'"><span class="sf-k">درس</span><span class="sf-n"><b>'+esc(l.t)+'</b><i>'+esc(SEC[l.s]?SEC[l.s].name:'')+'</i></span></a>'});
    h+='</div>';
  }
  h+='<p style="margin-top:12px"><span class="chip on" onclick="SFset(\'sk\',\''+sk+'\');location.hash=\'#/search\'">افتح كل حاجة في «'+esc(nm)+'»</span></p>';
  return h;
}

/* ---------- الفهرس ---------- */
var SF_OPEN={};
function sfIndexPage(){
  if(!META){ensureMeta();return '<h1>الفهرس</h1><div class="card"><b>بنجهّز الفهرس</b><p class="mut">ثانية واحدة…</p></div>'}
  var bySec={};
  (META.lessons||[]).forEach(function(l){(bySec[l.s]=bySec[l.s]||[]).push(l)});
  var secName={};META.sections.forEach(function(s){secName[s.i]=s.n});
  var h='<h1>الفهرس</h1>';
  h+='<div class="sf-bar"><input type="search" placeholder="دوّر في الفهرس" oninput="location.hash=\'#/search?q=\'+encodeURIComponent(this.value)" autocomplete="off"></div>';
  (META.groups||[]).forEach(function(g){
    var total=0;g.secs.forEach(function(s){total+=(bySec[s]||[]).length});
    h+='<h2>'+esc(g.name)+' <span class="mut" style="font-size:12px">'+arNum(total)+' درس</span></h2>';
    g.secs.forEach(function(s){
      var arr=bySec[s]||[];if(!arr.length)return;
      var open=!!SF_OPEN[s];
      h+='<div class="sf-sec"><div class="sf-sech" onclick="SFtog(\''+s+'\')"><b>'+esc(secName[s]||s)+'</b><span class="mut">'+arNum(arr.length)+'</span><span style="margin-right:auto">'+(open?'▾':'▸')+'</span></div>';
      if(open){
        h+='<div class="sf-secl">';
        arr.slice(0,60).forEach(function(l){h+='<a href="#/lesson/'+l.i+'">'+esc(l.t)+'</a>'});
        if(arr.length>60)h+='<a href="#/section/'+s+'"><b>كل '+arNum(arr.length)+' درس ←</b></a>';
        h+='</div>';
      }
      h+='</div>';
    });
  });
  var TDL=(META.td||[]);
  if(TDL.length){
    h+='<h2>مدير فني <span class="mut" style="font-size:12px">'+arNum(TDL.length)+' درسًا</span></h2>';
    h+='<div class="sf-sec"><div class="sf-sech" onclick="SFtog(\'__td\')"><b>مدير فني (قسم مستقل)</b><span style="margin-right:auto">'+(SF_OPEN['__td']?'▾':'▸')+'</span></div>';
    if(SF_OPEN['__td']){h+='<div class="sf-secl">';TDL.forEach(function(x){h+='<a href="'+x.href+'">'+esc(x.t)+'</a>'});h+='<a href="#/learn/td"><b>افتح القسم ←</b></a></div>'}
    h+='</div>';
  }
  var WS=(window.MIDMAR_WORKSHOP&&window.MIDMAR_WORKSHOP.skills)||[];
  h+='<h2>ورشة التمرين <span class="mut" style="font-size:12px">'+arNum(WS.length)+' مهارة</span></h2>';
  if(WS.length){
    h+='<div class="sf-sec"><div class="sf-sech" onclick="SFtog(\'__ws\')"><b>ورشة التمرين</b><span style="margin-right:auto">'+(SF_OPEN['__ws']?'▾':'▸')+'</span></div>';
    if(SF_OPEN['__ws']){h+='<div class="sf-secl">';WS.forEach(function(w){h+='<a href="#/workshop/skill/'+w.id+'">'+esc(w.title||w.id)+'</a>'});h+='<a href="#/workshop"><b>افتح الورشة ←</b></a></div>'}
    h+='</div>';
  }
  h+='<h2>التمارين <span class="mut" style="font-size:12px">'+arNum((META.drills||[]).length)+'</span></h2>';
  h+='<div class="sf-sec"><div class="sf-sech" onclick="SFtog(\'__drills\')"><b>كل التمارين</b><span style="margin-right:auto">'+(SF_OPEN['__drills']?'▾':'▸')+'</span></div>';
  if(SF_OPEN['__drills']){
    var byTopic={};(META.drills||[]).forEach(function(d){var k=d.tp||d.bl||'عام';(byTopic[k]=byTopic[k]||[]).push(d)});
    h+='<div class="sf-secl">';
    Object.keys(byTopic).slice(0,80).forEach(function(k){
      h+='<a href="#/search?q='+encodeURIComponent(k)+'">'+esc(k)+' <span class="mut">('+arNum(byTopic[k].length)+')</span></a>';
    });
    h+='</div>';
  }
  h+='</div>';
  h+='<h2>المكتبة <span class="mut" style="font-size:12px">'+arNum((META.library||[]).length)+' مرجع</span></h2>';
  h+='<div class="sf-sec"><div class="sf-sech" onclick="SFtog(\'__lib\')"><b>المراجع</b><span style="margin-right:auto">'+(SF_OPEN['__lib']?'▾':'▸')+'</span></div>';
  if(SF_OPEN['__lib']){h+='<div class="sf-secl">';(META.library||[]).forEach(function(b){h+='<a href="#/book/'+encodeURIComponent(b.i)+'">'+esc(b.t)+'</a>'});h+='</div>'}
  h+='</div>';
  return h;
}

/* ---------- ربط بالواجهة ---------- */
window.SFset=function(k,v){if(v==null){SF[k]=null;saveSF();render();return}setF(k,v)};
window.SFclear=function(){clearF()};
window.SFmore=function(){SF_SHOWN+=40;render()};
window.SFtog=function(k){SF_OPEN[k]=!SF_OPEN[k];render()};
var _t=null;
window.SFtype=function(v){clearTimeout(_t);_t=setTimeout(function(){LASTQ=v;var p=parseQuery(v);for(var k in p.add)SF[k]=p.add[k];if(Object.keys(p.add).length)saveSF();var cur=(location.hash.match(/[?&]q=([^&]*)/)||[])[1];var q=cur?decodeURIComponent(cur):'';if(q!==v){history.replaceState(null,'','#/search?q='+encodeURIComponent(v))}render();var el=document.getElementById('sfq');if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}},140)};
window.SFproblem=function(v){clearTimeout(_t);_t=setTimeout(function(){PROBLEMQ=v;render();var el=document.getElementById('sfp');if(el){el.focus();try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}}},140)};
window.sfSearchScreen=sfSearchScreen;
window.sfProblemScreen=sfProblemScreen;
window.sfIndexPage=sfIndexPage;
window.SFstate=SF;
})();
