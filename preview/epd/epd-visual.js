/* مِضمار — EPD: «افهم التمرين قبل ما تنفذه» + «شاهد التمرين عمليًا» جوه بطاقة التمرين.
   البيانات من data/epd.js (مولّدة من explain/ drawings/ videos/) — مفيش أي تعديل على حقول التمرين المعتمدة. */
(function(){
'use strict';
var AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function ar(n){return String(n==null?'':n).replace(/[0-9]/g,function(d){return AR[+d]})}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function txt(v){return v==null?'':String(v).trim()}
function has(v){return txt(v).length>0}

/* ---------- تحميل البيانات (ملف واحد، بيتحمّل أول تمرين يتفتح) ---------- */
var _load=false;
window.epdEnsure=function(cb){
  if(window.MIDMAR_EPD_VISUAL){if(cb)cb();return}
  if(_load){if(cb)window.epdQueue=(window.epdQueue||[]).concat(cb);return}
  _load=true;window.epdQueue=cb?[cb]:[];
  var s=document.createElement('script');
  s.src='data/epd.js?v='+(window.MDM_DATA_V||'');
  s.onload=function(){_load=false;var q=window.epdQueue||[];window.epdQueue=[];
    try{var y=window.scrollY||0;if(typeof render==='function'){render();window.scrollTo(0,y)}}catch(e){}
    q.forEach(function(f){try{f()}catch(e){}})};
  s.onerror=function(){_load=false};
  (document.head||document.documentElement).appendChild(s);
};
/* المفتاح: drill.id الأول، وبعدين خريطة المسارات لو موجودة */
/* مخزن مستقل للبيانات المحمّلة عند الطلب — مابيتأثرش لو التطبيق استبدل كائن MIDMAR_EPD_VISUAL */
var EPD_D={};
function epdStore(){
  var B=window.MIDMAR_EPD_VISUAL;
  if(!B)return EPD_D;
  if(!B.d)B.d={};
  for(var k in EPD_D)if(!B.d[k])B.d[k]=EPD_D[k];
  return B.d;
}
function entry(drill){
  var d=epdStore();
  var id=drill&&drill.id; if(!id)return null;
  if(d[id])return {key:id,rec:d[id]};
  var B=window.MIDMAR_EPD_VISUAL||{},m=B.map||{},alt=m[id];
  if(alt&&d[alt])return {key:alt,rec:d[alt]};
  return null;
}
window.epdHas=function(drill){return !!entry(drill)};

/* ---------- «تحتاج مراجعة المدرب» ---------- */
function miss(what){
  return '<div class="epd-miss"><span class="epd-mi">!</span><span>تحتاج مراجعة المدرب'+(what?' — '+esc(what):'')+'</span></div>';
}
function field(label,val,what){
  if(!has(val))return '<div class="epd-f"><div class="epd-fl">'+esc(label)+'</div>'+miss(what||label)+'</div>';
  return '<div class="epd-f"><div class="epd-fl">'+esc(label)+'</div><div class="epd-fv">'+esc(val)+'</div></div>';
}

/* ---------- وضع «اشرحلي كمدرب مبتدئ» ---------- */
function termsHTML(terms){
  if(!terms||!terms.length)return '';
  return '<div class="epd-terms">'+terms.map(function(t){
    if(!t)return '';
    return '<span class="epd-term"><bdi dir="ltr">'+esc(t.en||'')+'</bdi>'
      +(has(t.ar)?' · '+esc(t.ar):'')+(has(t.pron)?'<i>'+esc(t.pron)+'</i>':'')+'</span>';
  }).join('')+'</div>';
}
function errorsHTML(list){
  if(!list||!list.length)return miss('أخطاء متوقعة وتصحيحها');
  return '<div class="epd-errs">'+list.map(function(x){
    if(!x)return '';
    return '<div class="epd-err"><div class="epd-err-a">'+esc(x.error||'')+'</div>'
      +(has(x.fix)?'<div class="epd-err-b"><b>التصحيح:</b> '+esc(x.fix)+'</div>':'<div class="epd-err-b">'+miss('التصحيح')+'</div>')
      +'</div>';
  }).join('')+'</div>';
}
function stepsHTML(steps){
  if(!steps||!steps.length)return miss('خطوات التنفيذ');
  return '<ol class="epd-steps">'+steps.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ol>';
}
function beginnerHTML(x){
  var h='';
  h+=field('الفكرة الأساسية',x.core_idea_ar);
  h+='<div class="epd-two">'+field('الهدف الفني',x.technical_goal_ar)+field('الهدف التكتيكي',x.tactical_goal_ar)+'</div>';
  h+=field('ليه بنستخدم التمرين ده',x.why_we_use_it_ar);
  h+=field('تجهيز الملعب',x.pitch_setup_ar);
  h+=field('أماكن اللاعبين (بالرموز اللي في الرسمة)',x.player_positions_ar);
  h+='<div class="epd-f"><div class="epd-fl">الخطوات</div>'+stepsHTML(x.steps_ar)+'</div>';
  h+=field('حركة اللاعب',x.player_movement_ar);
  h+=field('حركة الكرة',x.ball_movement_ar);
  h+=field('اللي تقوله للاعبين قبل البداية',x.coach_cues_ar);
  h+=field('راقب إيه أثناء التنفيذ',x.watch_for_ar);
  h+='<div class="epd-f"><div class="epd-fl">أخطاء متوقعة وإزاي تصلحها</div>'+errorsHTML(x.expected_errors_ar)+'</div>';
  h+='<div class="epd-two">'+field('لو عايز تسهّله',x.easier_ar)+field('لو عايز تصعّبه',x.harder_ar)+'</div>';
  h+=field('مثال من المباراة',x.match_example_ar);
  if(x.terms&&x.terms.length)h+='<div class="epd-f"><div class="epd-fl">مصطلحات التمرين</div>'+termsHTML(x.terms)+'</div>';
  return h;
}
/* ---------- وضع «ملخص سريع قبل التدريب» ---------- */
function quickHTML(x){
  var q=x.quick_summary||{};
  var h='';
  h+=field('التجهيزات',q.setup,'التجهيزات');
  h+=field('التنظيم',q.organization,'التنظيم');
  h+=field('التنفيذ',q.execution,'التنفيذ');
  var wp=Array.isArray(q.watch_points)?q.watch_points.slice(0,3):[];
  h+='<div class="epd-f"><div class="epd-fl">أهم ٣ نقاط مراقبة</div>'
    +(wp.length?'<ul class="epd-watch">'+wp.map(function(w){return '<li>'+esc(w)+'</li>'}).join('')+'</ul>':miss('نقاط المراقبة'))+'</div>';
  return h;
}

/* ---------- ملاحظات «تحتاج مراجعة المدرب»: تاج + الحقل + الأصل المقتبس + التعارض ---------- */
var TAGMAP={'سلامة':'safety','توقيت':'time','عدد لاعبين':'players','تجهيزات':'kit','نص مصدر مقطوع':'cut','مصدر غير متوفر':'nosrc','أخرى':'other'};
function noteParse(str){
  var t=txt(str),tag='',body=t;
  var m=t.match(/^\s*\[([^\]]+)\]\s*/);
  if(m){tag=m[1].trim();body=t.slice(m[0].length).replace(/^[\s·•\-–]+/,'')}
  var segs=body.split(' · ').map(function(x){return x.trim()}).filter(Boolean);
  var o={tag:tag,cls:TAGMAP[tag]||'other',field:'',original:'',conflict:'',text:''};
  var rest=[];
  segs.forEach(function(s2){
    if(/^الحقل\s*:/.test(s2))o.field=s2.replace(/^الحقل\s*:\s*/,'');
    else if(/^(الأصل|المصدر)\s*:/.test(s2))o.original=s2.replace(/^(الأصل|المصدر)\s*:\s*/,'').replace(/^«|»$/g,'');
    else if(/^(التعارض|التناقض)\s*:/.test(s2))o.conflict=s2.replace(/^(التعارض|التناقض)\s*:\s*/,'');
    else rest.push(s2);
  });
  /* الصيغة القديمة: أول جزء اسم حقل لاتيني/سnake_case — بيتعرض كاسم حقل، والنص ما بيتغيّرش */
  if(!o.field&&rest.length&&/^[a-z][a-z0-9_]{1,30}$/i.test(rest[0]))o.field=rest.shift();
  o.text=rest.join(' · ').replace(/\s*·?\s*تحتاج مراجعة المدرب\s*$/,'').trim();
  return o;
}
function noteHTML(str){
  var n=noteParse(str);
  var h='<li class="epd-note epd-t-'+n.cls+'">';
  h+='<span class="epd-tag epd-t-'+n.cls+'">'+esc(n.tag||'ملاحظة')+'</span>';
  h+='<div class="epd-nb">';
  if(n.field)h+='<div class="epd-nf"><b>الحقل:</b> '+esc(n.field)+'</div>';
  if(n.original)h+='<blockquote class="epd-quote">'+esc(n.original)+'</blockquote>';
  if(n.conflict)h+='<div class="epd-nc"><b>التعارض:</b> '+esc(n.conflict)+'</div>';
  if(n.text)h+='<div class="epd-nt">'+esc(n.text)+'</div>';
  h+='</div></li>';
  return h;
}
function notesSection(list,ready){
  var items=[];
  (list||[]).forEach(function(x){var t=txt(x);if(t)items.push(t)});
  if(!items.length&&ready!==false)return '';
  var safety=items.filter(function(t){return /^\s*\[سلامة\]/.test(t)}).length;
  var h='<section class="epd-notes" id="epd-notes">';
  h+='<div class="epd-notes-h"><h2>ملاحظات تحتاج مراجعة المدرب</h2>'
    +'<span class="epd-cnt'+(safety?' bad':'')+'">'+ar(items.length)+'</span></div>';
  /* البانر الأحمر بيتقرأ من وجود سطر [سلامة] نفسه — مش من فلاج ready */
  if(safety)h+='<div class="epd-ready bad"><b>مش جاهز للتنفيذ قبل المراجعة</b><span>فيه ملاحظة سلامة موثّقة لازم المدرب يحلها الأول.</span></div>';
  if(safety)h+='<div class="epd-ready warn"><b>فيها '+ar(safety)+' ملاحظة سلامة</b><span>راجعها قبل أي تنفيذ.</span></div>';
  h+='<ul class="epd-notes-l">'+items.map(noteHTML).join('')+'</ul>';
  return h+'</section>';
}
function epdSafety(id){var e=byId(id);if(!e)return 0;var x=e.rec.explain||{},g=e.rec.drawing||{};
  return (x.missing||[]).concat(g.missing||[]).filter(function(t){return /^\s*\[سلامة\]/.test(txt(t))}).length}
window.epdSafetyCount=epdSafety;
window.epdReadyBadge=function(id){
  var e=byId(id)||entry({id:id}); if(!e)return epdLazy(id,'badge')||'';
  var x=(e.rec.explain||{});
  if(epdSafety(id))return '<div class="epd-ready bad top"><b>مش جاهز للتنفيذ قبل المراجعة</b><span>التمرين فيه ملاحظة سلامة موثّقة — شوف ملاحظات المراجعة تحت.</span></div>';
  if(x.ready_for_execution===true)return '<div class="epd-ready ok top"><b>جاهز للتنفيذ</b></div>';
  return '';
};
window.epdNotesById=function(id){var e=byId(id);if(!e)return epdLazy(id,'notes')||'';var x=e.rec.explain||{},g=e.rec.drawing||{};
  return notesSection((x.missing||[]).concat(g.missing||[]),x.ready_for_execution)};

/* ---------- القسم الكامل ---------- */
window.epdExplainHTML=function(drill){
  var ent=entry(drill); if(!ent){var _i=drill&&drill.id;return _i?(epdLazy(_i,'explain')||''):''}
  var x=ent.rec.explain||{}, g=ent.rec.drawing||{}, v=ent.rec.video||{};
  var open=localStorage.getItem('epd_open')!=='0';
  var mode=localStorage.getItem('epd_mode')==='qk'?'qk':'beg';
  var h='<section class="epd" data-epd="'+esc(ent.key)+'">'
    +'<button class="epd-hd" type="button" onclick="epdToggle(this)" aria-expanded="'+(open?'true':'false')+'">'
    +'<span class="epd-hd-t">افهم التمرين قبل ما تنفذه</span>'
    +'<span class="epd-chev'+(open?' on':'')+'">‹</span></button>'
    +'<div class="epd-bd"'+(open?'':' hidden')+'>';
  h+='<div class="epd-seg" role="tablist">'
    +'<button type="button" class="epd-seg-b'+(mode==='beg'?' on':'')+'" data-m="beg" onclick="epdMode(this,\'beg\')">اشرحلي كمدرب مبتدئ</button>'
    +'<button type="button" class="epd-seg-b'+(mode==='qk'?' on':'')+'" data-m="qk" onclick="epdMode(this,\'qk\')">ملخص سريع قبل التدريب</button>'
    +'</div>';
  var svg=window.EPD_RENDER?window.EPD_RENDER.render(g):'';
  if(svg)h+='<figure class="epd-fig">'+svg+'</figure>'+window.EPD_RENDER.legend(g);
  else h+=miss('رسمة التمرين');
  h+='<div class="epd-view" data-v="beg"'+(mode==='beg'?'':' hidden')+'>'+beginnerHTML(x)+'</div>';
  h+='<div class="epd-view" data-v="qk"'+(mode==='qk'?'':' hidden')+'>'+quickHTML(x)+'</div>';
  h+='</div></section>';
  return h;
};
window.epdVideoHTML=function(drill){var e=entry(drill);if(!e){var _i=drill&&drill.id;return _i?(epdLazy(_i,'video')||''):''}return videoSection(e.key,(e.rec.video||{}))};
/* ---------- تحميل عند الطلب: بيانات كل مسار/سنة في ملف لوحده ---------- */
var EPD_CH={}, EPD_PEND={}, EPD_RERENDER=0;
function epdYear(id){return String(id||'').slice(0,4)}
function epdLoadYear(y,cb){
  if(EPD_CH[y]){if(cb)try{cb()}catch(e){};return}
  EPD_PEND[y]=EPD_PEND[y]||[];
  if(cb)EPD_PEND[y].push(cb);
  if(EPD_PEND[y]._on)return; EPD_PEND[y]._on=1;
  fetch('data/epd/'+y+'.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(j){
    var d=(j&&j.d)||{},st=epdStore(); for(var k in d){EPD_D[k]=d[k];st[k]=d[k]}
    EPD_CH[y]=1; var q=EPD_PEND[y]||[]; delete EPD_PEND[y];
    q.forEach(function(f){try{f&&f()}catch(e){}});
    epdFillAll();
    if(!document.querySelector('.epd')&&!EPD_RERENDER){
      EPD_RERENDER=1; setTimeout(function(){EPD_RERENDER=0;
        var m=String(location.hash||'').match(/^#\/epd\/card\//);
        if(m){try{window.dispatchEvent(new HashChangeEvent('hashchange'))}catch(e){location.hash=location.hash}}
      },60);
    }
  }).catch(function(){delete EPD_PEND[y]});
}
window.epdLoadAll=function(){var ys=(window.MIDMAR_EPD_VISUAL&&window.MIDMAR_EPD_VISUAL.years)||[];
  return Promise.all(ys.map(function(y){return new Promise(function(r){epdLoadYear(y,r)})}))};
function epdLazy(id,part){
  var y=epdYear(id);
  if(EPD_CH[y])return null;
  epdLoadYear(y,function(){epdFill(id)});
  return '<div class="epd-lazy" data-epd-lazy="'+esc(id)+'" data-part="'+esc(part)+'">بيتحمّل شرح التمرين…</div>';
}
window.epdFillDebug=function(id){return epdFill(id)};
function epdFillAll(){
  var ns=document.querySelectorAll('[data-epd-lazy]'),seen={};
  for(var i=0;i<ns.length;i++){var k=ns[i].getAttribute('data-epd-lazy');if(k&&!seen[k]){seen[k]=1;epdFill(k)}}
}
function epdFill(id){
  var nodes=document.querySelectorAll('[data-epd-lazy="'+id+'"]');
  if(!nodes.length)return;
  for(var i=0;i<nodes.length;i++){
    var n=nodes[i],part=n.getAttribute('data-part'),html='';
    if(part==='explain')html=window.epdExplainById(id);
    else if(part==='notes')html=window.epdNotesById(id);
    else if(part==='video')html=window.epdVideoById(id);
    else if(part==='badge')html=window.epdReadyBadge(id);
    if(html){(function(nn,hh){var w=document.createElement('div');w.innerHTML=hh;
      var frag=document.createDocumentFragment();while(w.firstChild)frag.appendChild(w.firstChild);
      nn.parentNode.replaceChild(frag,nn)})(n,html)}
  }
}
/* واجهة بالمفتاح المباشر — لكارت الـEPD (#/epd/card/<drillId>/<unitId>) */
function byId(id){var d=epdStore();return d[id]?{key:id,rec:d[id]}:null}
window.epdExplainById=function(id){var e=byId(id);if(!e)return epdLazy(id,'explain')||'';return window.epdExplainHTML({id:id})};
window.epdVideoById=function(id){var e=byId(id);if(!e)return epdLazy(id,'video')||'';return videoSection(id,(e.rec.video||{}))};
window.epdSectionsById=function(id){return window.epdExplainById(id)+window.epdNotesById(id)+window.epdVideoById(id)};
window.epdSectionsHTML=function(drill){return window.epdExplainHTML(drill)+window.epdNotesById(drill&&drill.id)+window.epdVideoHTML(drill)};
/* ---------- «شاهد التمرين عمليًا» ---------- */
function vidId(u){var m=String(u||'').match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);return m?m[1]:''}
function openHref(u){var id=vidId(u);if(!id)return String(u||'');
  return 'intent://www.youtube.com/watch?v='+id+'#Intent;scheme=https;package=io.yash.meetube;S.browser_fallback_url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+';end'}
function ovGet(key){try{var r=localStorage.getItem('epd_ov:'+key);return r?JSON.parse(r):null}catch(e){return null}}
function videoSection(key,v){
  var st=String(v.status||'none').toLowerCase();
  var ov=ovGet(key);
  var cur=ov?{title:ov.title||'',channel:ov.channel||'',url:ov.url||'',thumbnail:ov.thumbnail||'',duration:''}:(v.video||{});
  var title=st==='similar'?'مرجع مشابه، وليس نفس التمرين':'شاهد التمرين عمليًا';
  var h='<section class="epd-vid" data-epd="'+esc(key)+'"><h2>'+esc(title)+'</h2>';
  var badge=ov?'<span class="epd-badge ov">رابط معدّل يدويًا</span>'
    :(st==='exact'?'<span class="epd-badge ok">نفس التمرين</span>'
    :(st==='similar'?'<span class="epd-badge sim">مش نفس التمرين بالظبط</span>':''));
  if(st==='none'&&!ov){
    h+='<div class="card epd-none"><b>لا يوجد فيديو موثوق حتى الآن</b>'
      +(has(v.why_chosen_ar)?'<p class="mut">'+esc(v.why_chosen_ar)+'</p>':'')+'</div>';
  }else if(has(cur.url)){
    var id=vidId(cur.url), th=cur.thumbnail||(id?'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg':'');
    h+='<div class="epd-vcard">'
      +'<a class="epd-vth" href="'+esc(openHref(cur.url))+'" rel="noopener">'
      +(th?'<img loading="lazy" src="'+esc(th)+'" alt="" onerror="this.style.display=\'none\'">':'')
      +'<i class="epd-play"></i></a>'
      +'<div class="epd-vmeta"><b class="epd-vt">'+esc(cur.title||'فيديو التمرين')+'</b>'
      +'<span class="epd-vc">'+esc(cur.channel||'')+(has(cur.duration)?' · '+esc(cur.duration):'')+'</span>'+badge+'</div>'
      +'<a class="btn epd-vbtn" href="'+esc(openHref(cur.url))+'" rel="noopener">افتح الفيديو في مي تيوب</a>'
      +'</div>';
    var why=[['ليه اخترت الفيديو ده',v.why_chosen_ar],['إيه اللي شبه التمرين',v.similarities_ar],['إيه اللي مختلف',v.differences_ar]]
      .filter(function(p){return has(p[1])});
    if(why.length)h+='<details class="epd-vwhy"><summary>الفيديو ده بيشرح إيه بالظبط؟</summary>'
      +why.map(function(p){return '<div class="epd-f"><div class="epd-fl">'+esc(p[0])+'</div><div class="epd-fv">'+esc(p[1])+'</div></div>'}).join('')+'</details>';
  }else{
    h+='<div class="card epd-none"><b>لا يوجد فيديو موثوق حتى الآن</b></div>';
  }
  h+='<div class="epd-ov">'
    +'<button type="button" class="epd-ovb" onclick="epdOvOpen(this)">'+(ov?'عدّل الرابط اللي انت حاطه':'المدرب يضيف رابط بنفسه')+'</button>'
    +'<div class="epd-ovf" hidden><label>رابط يوتيوب</label><input type="url" dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value="'+esc(ov?ov.url:'')+'">'
    +'<label>عنوان الفيديو (اختياري)</label><input type="text" placeholder="اسم الفيديو" value="'+esc(ov?ov.title:'')+'">'
    +'<div class="epd-ovr"><button type="button" class="btn sm" onclick="epdOvSave(this)">احفظ</button>'
    +'<button type="button" class="btn ghost sm" onclick="epdOvOpen(this)">إلغاء</button>'
    +(ov?'<button type="button" class="btn ghost sm" onclick="epdOvClear(this)">رجّع الأصل</button>':'')+'</div></div>'
    +'</div>';
  return h+'</section>';
}

/* ---------- التفاعل ---------- */
function sec(el){return el&&el.closest?el.closest('.epd, .epd-vid'):null}
function rerender(){try{var y=window.scrollY||0;if(typeof render==='function'){render();window.scrollTo(0,y)}}catch(e){}}
window.epdToggle=function(btn){
  var s=sec(btn),bd=s&&s.querySelector('.epd-bd');if(!bd)return;
  var open=bd.hasAttribute('hidden');
  if(open)bd.removeAttribute('hidden');else bd.setAttribute('hidden','');
  btn.setAttribute('aria-expanded',open?'true':'false');
  var c=btn.querySelector('.epd-chev');if(c)c.classList.toggle('on',open);
  localStorage.setItem('epd_open',open?'1':'0');
};
window.epdMode=function(btn,m){
  var s=sec(btn);if(!s)return;
  s.querySelectorAll('.epd-seg-b').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')===m)});
  s.querySelectorAll('.epd-view').forEach(function(v){var on=v.getAttribute('data-v')===m;if(on)v.removeAttribute('hidden');else v.setAttribute('hidden','')});
  localStorage.setItem('epd_mode',m);
};
window.epdOvOpen=function(btn){
  var f=btn.parentNode.querySelector('.epd-ovf');if(!f)return;
  if(f.hasAttribute('hidden'))f.removeAttribute('hidden');else f.setAttribute('hidden','');
};
window.epdOvSave=function(btn){
  var s=sec(btn);if(!s)return;
  var key=s.getAttribute('data-epd'),f=s.querySelector('.epd-ovf');
  var ins=f.querySelectorAll('input'),url=(ins[0].value||'').trim(),title=(ins[1].value||'').trim();
  if(!url){ins[0].focus();return}
  var id=vidId(url);
  if(!id){ins[0].value='';ins[0].placeholder='الرابط مش يوتيوب صحيح';ins[0].focus();return}
  try{localStorage.setItem('epd_ov:'+key,JSON.stringify({url:url,title:title,thumbnail:'https://i.ytimg.com/vi/'+id+'/mqdefault.jpg'}))}catch(e){}
  rerender();
};
window.epdOvClear=function(btn){
  var s=sec(btn);if(!s)return;
  try{localStorage.removeItem('epd_ov:'+s.getAttribute('data-epd'))}catch(e){}
  rerender();
};
})();
