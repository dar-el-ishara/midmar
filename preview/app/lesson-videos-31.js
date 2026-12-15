/* ===== مِضمار — فيديوهات الشرح (دفعة ٣١) — ملف مستقل، بيتحمّل من index.html بسطر واحد ===== */
(function(){
'use strict';
if(typeof VMEDIA==='undefined'||typeof VM_L==='undefined')return;
var BASE='media/lesson-videos/',POSKEY='midmar_mv31_pos';
var MV=[{"f": "05-003", "l": "05-003", "t": "الاستجابة الحادة والتكيف المزمن والاتزان الداخلي ومتغيرات الحمل", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 72.7}, {"f": "05-004", "l": "05-004", "t": "الطاقة السريعة في الخلية، أدينوسين ثلاثي الفوسفات وفسفاجين الكرياتين: عملة الطاقة وأسرع نظام", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 69.5}, {"f": "05-005", "l": "05-005", "t": "التحلل السكري اللاهوائي وتداخل أنظمة الطاقة", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 71.6}, {"f": "05-006", "l": "05-006", "t": "النظام الهوائي وعجز الأكسجين والأكسجين الزيادة اللي الجسم بيستهلكه بعد التمرين", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 73.7}, {"f": "05-007", "l": "05-007", "t": "استخدام الوقود: كربوهيدرات ودهون", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 69.4}, {"f": "05-010", "l": "05-010", "t": "القوة وتجنيد الوحدات الحركية واستجابة العضلة لأنواع التدريب", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 68.7}, {"f": "05-018", "l": "05-018", "t": "العتبات: اللاكتات والتهوية وتقدير أقصى كمية أكسجين بيستهلكها الجسم في الدقيقة ميدانياً وحدوده", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 80.2}, {"f": "05-021", "l": "05-021", "t": "القدرة على تكرار العدو: ليه العدوة العاشرة بتفرق أكتر من الأولى", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 83.9}, {"f": "05-023", "l": "05-023", "t": "أنواع التعب: المحيطي والمركزي والجلايكوجين والتعب الأيضي", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 83.0}, {"f": "05-031", "l": "05-031", "t": "مبادئ الاختبار الجيد وهل التغير حقيقي أم خطأ قياس", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 72.3}, {"f": "seed-ph1", "l": "seed-ph1", "t": "أنظمة الطاقة الثلاثة: من أين تأتي طاقة الحركة؟", "s": "physio", "ser": "فسيولوجيا الرياضة", "d": 81.4}, {"f": "02-018", "l": "02-018", "t": "ميكانيكا الركل في كرة القدم", "s": "biomech", "ser": "الميكانيكا الحيوية", "d": 68.4}, {"f": "seed-bi1", "l": "seed-bi1", "t": "القوة والعزم والرافعات في جسم اللاعب", "s": "biomech", "ser": "الميكانيكا الحيوية", "d": 79.7}, {"f": "09-069", "l": "09-069", "t": "تمرين مجمّع ولا عشوائي: خلط المهارات في الحصة", "s": "motor", "ser": "علم الحركة والتعلم الحركي", "d": 73.8}, {"f": "09-072", "l": "09-072", "t": "ماذا تقول للاعب: تركيز على النتيجة لا على الجسم", "s": "motor", "ser": "علم الحركة والتعلم الحركي", "d": 76.3}, {"f": "seed-mo1", "l": "seed-mo1", "t": "مراحل تعلّم المهارة: من التفكير إلى التلقائية", "s": "motor", "ser": "علم الحركة والتعلم الحركي", "d": 66.9}, {"f": "13-017", "l": "13-017", "t": "مقياس الجهد المدرك وحساب حمل الجلسة", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 66.6}, {"f": "16-056", "l": "16-056", "t": "الدورة الكبرى والوسطى والصغرى", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 65.1}, {"f": "16-059", "l": "16-059", "t": "التخفيف قبل المباراة المهمة", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 82.7}, {"f": "seed-tr1", "l": "seed-tr1", "t": "مبادئ الحمل والتكيّف: لماذا يتحسّن اللاعب أصلًا؟", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 83.9}, {"f": "08-039", "l": "08-039", "t": "دورة الشد والتقصير وميكانيكا القفز", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 80.4}, {"f": "08-044", "l": "08-044", "t": "تغيير الاتجاه المخطط مقابل الرشاقة التفاعلية", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 78.2}, {"f": "04-013", "l": "04-013", "t": "التغذية قبل التمرين وأثناءه وبعده", "s": "nutrition", "ser": "التغذية الرياضية", "d": 76.5}, {"f": "seed-nu2", "l": "seed-nu2", "t": "البروتين والترطيب: البناء وتعويض العرق", "s": "nutrition", "ser": "التغذية الرياضية", "d": 78.9}, {"f": "06-006", "l": "06-006", "t": "الضغط بعد الفقدان", "s": "football", "ser": "التدريب التخصصي لكرة القدم", "d": 72.6}, {"f": "06-018", "l": "06-018", "t": "رفع الرأس وقراءة اللعب", "s": "football", "ser": "التدريب التخصصي لكرة القدم", "d": 75.4}, {"f": "17-007", "l": "17-007", "t": "الثقة: كيف يبنيها المدرب", "s": "psych", "ser": "علم النفس الرياضي", "d": 81.5}, {"f": "17-010", "l": "17-010", "t": "القلق عند الأطفال ودورك فيه", "s": "psych", "ser": "علم النفس الرياضي", "d": 76.7}, {"f": "09-004", "l": "09-004", "t": "الفروق في النضج وتأثير شهر الميلاد", "s": "growth", "ser": "علم النمو", "d": 76.1}, {"f": "10-100", "l": "10-100", "t": "المراحل العمرية والتدريب المناسب لكل مرحلة", "s": "growth", "ser": "علم النمو", "d": 81.8}, {"f": "seed-gr1", "l": "seed-gr1", "t": "النمو والنضج: لماذا يختلف أبناء العمر الواحد؟", "s": "growth", "ser": "علم النمو", "d": 77.9}, {"f": "10-015", "l": "10-015", "t": "مبادئ التدريب: الحمل الزائد والتخصص والتباين ومتلازمة التكيف", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 76.0}, {"f": "10-018", "l": "10-018", "t": "متغيرات الحمل: الشدة والحجم والراحة ومناطق الشدة الأربع", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 80.5}, {"f": "13-013", "l": "13-013", "t": "الحمل الخارجي والحمل الداخلي", "s": "training", "ser": "التدريب الرياضي وتخطيط الأحمال", "d": 75.4}, {"f": "seed-fi1", "l": "seed-fi1", "t": "القوة العضلية: التكيّف العصبي والتضخم", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 79.3}, {"f": "08-020", "l": "08-020", "t": "السرعة وأنواعها", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 73.0}, {"f": "08-021", "l": "08-021", "t": "القدرة العضلية", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 77.2}, {"f": "08-023", "l": "08-023", "t": "التحمل", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 81.2}, {"f": "08-035", "l": "08-035", "t": "التسارع والسرعة القصوى", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 79.2}, {"f": "08-071", "l": "08-071", "t": "النوم والاستشفاء: ما تقوله الأدلة", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 69.9}, {"f": "seed-bi2", "l": "seed-bi2", "t": "مركز الكتلة والاتزان والقفز العمودي", "s": "biomech", "ser": "الميكانيكا الحيوية", "d": 75.7}, {"f": "02-009", "l": "02-009", "t": "قوانين نيوتن للحركة", "s": "biomech", "ser": "الميكانيكا الحيوية", "d": 73.7}, {"f": "02-013", "l": "02-013", "t": "حركة المقذوفات: مسار الكرة والقفز", "s": "biomech", "ser": "الميكانيكا الحيوية", "d": 85.7}, {"f": "seed-ps1", "l": "seed-ps1", "t": "الدافعية ووضع الأهداف: وقود الاستمرار", "s": "psych", "ser": "علم النفس الرياضي", "d": 75.4}, {"f": "17-013", "l": "17-013", "t": "تركيز اللاعب: خارجي ولا داخلي", "s": "psych", "ser": "علم النفس الرياضي", "d": 80.3}, {"f": "09-003", "l": "09-003", "t": "تغيّر شكل الجسم وطفرة النمو (قمة سرعة الطول)", "s": "growth", "ser": "علم النمو", "d": 69.2}, {"f": "seed-nu1", "l": "seed-nu1", "t": "الكربوهيدرات والتعافي السريع: وقود اللاعب الأول", "s": "nutrition", "ser": "التغذية الرياضية", "d": 68.8}, {"f": "04-011", "l": "04-011", "t": "الطاقة والسعرات: كيف نقدّر الاحتياج؟", "s": "nutrition", "ser": "التغذية الرياضية", "d": 87.8}, {"f": "seed-fb1", "l": "seed-fb1", "t": "متطلبات مباراة كرة القدم: ماذا يفعل اللاعب فعلًا؟", "s": "football", "ser": "التدريب التخصصي لكرة القدم", "d": 76.4}, {"f": "08-087", "l": "08-087", "t": "العودة إلى اللعب بعد الإصابة: معايير لا تقويم", "s": "fitness", "ser": "الإعداد البدني واللياقة", "d": 67.1}];
var BY={},HAS={},N=MV.length;
MV.forEach(function(v){BY[v.f]=v;HAS[v.l]=1});
/* 1) ضيف الفيديوهات لمكتبة الوسائط ولخريطة الدرس */
MV.forEach(function(v){
  var e={f:v.f,t:v.t,ser:v.ser,s:v.s,l:v.l,d:v.d,mv:1,ok:1,dy:null};
  VMEDIA.push(e);
});
/* 2) مسار الملفات: media/lesson-videos (مش videos/) */
var _vmUrl=window.vmUrl;
window.vmUrl=function(v){return (v&&v.mv)?(BASE+v.f+'.mp4'):_vmUrl(v)};
/* 3) حفظ موضع المشاهدة لكل فيديو (مفتاح مستقل عن تقدم الدروس) */
function posGet(f){try{var m=JSON.parse(localStorage.getItem(POSKEY)||'{}');return m[f]||0}catch(e){return 0}}
function posSet(f,s){try{var m=JSON.parse(localStorage.getItem(POSKEY)||'{}');if(s>3)m[f]=Math.round(s);else delete m[f];localStorage.setItem(POSKEY,JSON.stringify(m))}catch(e){}}
function dur(d){d=Math.round(d||0);var m=Math.floor(d/60),s=d%60;return m+':'+(s<10?'0':'')+s}
function esc2(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
/* 4) المشغّل داخل التطبيق */
var CUR=null;
window.mvClose=function(){
  var w=document.querySelector('[data-mvp]');
  if(w){var vid=w.querySelector('video');if(vid&&CUR)posSet(CUR,vid.currentTime);w.remove()}
  CUR=null;
};
window.addEventListener('hashchange',function(){
  var w=document.querySelector('[data-mvp]');
  if(w){var vid=w.querySelector('video');if(vid&&CUR)posSet(CUR,vid.currentTime);w.remove();CUR=null}
});
window.mvRate=function(btn,r){
  var w=document.querySelector('[data-mvp]');if(!w)return;
  var vid=w.querySelector('video');if(vid)vid.playbackRate=parseFloat(r);
  var bs=w.querySelectorAll('[data-mvrate]');
  for(var i=0;i<bs.length;i++){bs[i].style.background=bs[i]===btn?'rgba(255,122,24,.85)':'rgba(255,255,255,.12)';bs[i].style.color=bs[i]===btn?'#111':'#fff'}
};
window.mvFs=function(){
  var w=document.querySelector('[data-mvp]');if(!w)return;
  var vid=w.querySelector('video');
  try{ if(vid&&vid.webkitEnterFullscreen){vid.webkitEnterFullscreen();return} }catch(e){}
  try{ if(w.requestFullscreen){w.requestFullscreen();return} }catch(e){}
  try{ if(vid&&vid.requestFullscreen)vid.requestFullscreen() }catch(e){}
};
window.mvPlay=function(f){
  var v=BY[f];if(!v)return;
  var old=document.querySelector('[data-mvp]');if(old)old.remove();
  CUR=f;
  var w=document.createElement('div');w.setAttribute('data-mvp','1');
  w.style.cssText='position:fixed;top:0;right:0;bottom:0;left:0;z-index:999;background:#05070b;display:flex;flex-direction:column;gap:9px;padding:12px;overflow:auto';
  w.innerHTML='<div style="display:flex;align-items:flex-start;gap:9px">'
    +'<b style="flex:1;font-size:13.5px;line-height:1.55;color:#fff;font-weight:800">'+esc2(v.t)+'</b>'
    +'<button style="color:#fff;font-size:12.5px;background:rgba(255,255,255,.15);border-radius:12px;padding:7px 13px" onclick="mvClose()">إغلاق</button></div>'
    +'<video id="mvpvid" src="'+BASE+v.f+'.mp4" poster="thumbs/'+v.f+'.webp" controls autoplay playsinline preload="metadata" style="width:100%;aspect-ratio:16/9;border-radius:14px;background:#000;max-height:70vh"></video>'
    +'<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">'
      +'<span id="mvpst" style="flex:1 1 100%;color:#9BA8B6;font-size:11.5px;line-height:1.6">بيتحمّل…</span>'
      +'<span style="color:#9BA8B6;font-size:11px">السرعة</span>'
      +'<button data-mvrate="1" onclick="mvRate(this,0.75)" style="color:#fff;font-size:11.5px;background:rgba(255,255,255,.12);border-radius:9px;padding:5px 10px">٠٫٧٥×</button>'
      +'<button data-mvrate="1" onclick="mvRate(this,1)" style="color:#fff;font-size:11.5px;background:rgba(255,255,255,.12);border-radius:9px;padding:5px 10px">١×</button>'
      +'<button data-mvrate="1" onclick="mvRate(this,1.25)" style="color:#fff;font-size:11.5px;background:rgba(255,255,255,.12);border-radius:9px;padding:5px 10px">١٫٢٥×</button>'
      +'<button onclick="mvFs()" style="color:#fff;font-size:11.5px;background:rgba(255,255,255,.12);border-radius:9px;padding:5px 10px">ملء الشاشة</button>'
    +'</div>'
    +'<div style="color:#9BA8B6;font-size:11px;line-height:1.7;text-align:center">'+esc2(v.ser)+' · '+dur(v.d)+' · ١٩٢٠×١٠٨٠ بجودة أصلية. أول تشغيل محتاج إنترنت، وبعد كده بيتحفظ على الجهاز ويشتغل أوفلاين.</div>';
  document.body.appendChild(w);
  var vid=w.querySelector('#mvpvid'),st=w.querySelector('#mvpst');
  var lastSave=0,resumed=false;
  vid.addEventListener('loadedmetadata',function(){
    var p=posGet(f);
    if(p>5&&vid.duration&&p<vid.duration-8){try{vid.currentTime=p;resumed=true;st.textContent='بيكمّل من '+dur(p)}catch(e){}}
  });
  vid.addEventListener('waiting',function(){st.textContent='بيتحمّل…'});
  vid.addEventListener('playing',function(){if(!resumed)st.textContent='بيشتغل';resumed=false});
  vid.addEventListener('canplay',function(){if(!vid.currentTime)st.textContent='جاهز للتشغيل'});
  vid.addEventListener('timeupdate',function(){
    var t=Date.now();if(t-lastSave>3000){lastSave=t;posSet(f,vid.currentTime)}
  });
  vid.addEventListener('ended',function(){posSet(f,0)});
  vid.addEventListener('error',function(){st.textContent='الفيديو مش راضي يفتح — اتأكد من النت وجرّب تاني'});
};
/* 4b) مكتبة الوسائط بتستخدم vmPlay بتاع التطبيق — وجّه فيديوهاتنا للمشغّل بتاعنا */
var _vmPlay=window.vmPlay;
if(typeof _vmPlay==='function'){
  window.vmPlay=function(f){
    if(BY[f])return window.mvPlay(f);
    return _vmPlay.apply(null,arguments);
  };
}
/* 5) كارت الفيديو + بلوك الدرس */
function card(v){
  return '<div class="vitem" onclick="mvPlay(\''+v.f+'\')">'
   +'<div class="vth"><img loading="lazy" src="thumbs/'+v.f+'.webp" alt="" onerror="this.remove()"><span class="pl">▶</span></div>'
   +'<div style="min-width:0"><div class="vt">'+esc2(v.t)+'</div><div class="vm">فيديو الشرح · '+dur(v.d)+'</div></div></div>';
}
function block(lid){
  var list=[];for(var i=0;i<MV.length;i++)if(MV[i].l===lid)list.push(MV[i]);
  if(!list.length)return '';
  var h='<div class="mblock" id="mv31"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو الشرح</h2><div class="vlist">';
  h+=list.map(card).join('');
  h+='</div><p class="mut" style="font-size:11.5px;margin:9px 0 0;line-height:1.7">جودة أصلية ١٩٢٠×١٠٨٠ بصوت وشرح مكتوب جوّه الفيديو. أول تشغيل محتاج إنترنت، وبعد كده بيتحفظ على الجهاز ويشتغل أوفلاين.</p>';
  h+='<a class="btn ghost sm" style="margin-top:9px" href="#/media" onclick="mvAll(event)">كل فيديوهات الشرح ('+N+')</a></div>';
  return h;
}
window.mvAll=function(e){
  if(e&&e.preventDefault)e.preventDefault();
  try{MTAB='vid'}catch(_){}
  if((location.hash||'')==='#/media'){try{render()}catch(_){}}
  else location.hash='#/media';
  return false;
};
var _lm=window.lessonMediaHTML;
window.lessonMediaHTML=function(lid){
  var b=block(lid);
  var o='';try{o=_lm?_lm(lid):''}catch(e){o=''}
  return b?b+o:o;
};
/* 5b) لو الصفحة اتعملت قبل تحميل الملف، أعد الرسم مرة عشان البلوك يظهر */
function mvEnsure(){
  try{
    if(/^#\/lesson\//.test(location.hash||'')&&!document.getElementById('mv31')&&typeof render==='function')render();
  }catch(e){}
}
function mvMediaFix(){
  try{
    if((location.hash||'').indexOf('#/media')===0&&!window.__mvMediaFixed){
      window.__mvMediaFixed=1;
      if(typeof render==='function')render();
    }
  }catch(e){}
}
setTimeout(mvEnsure,0);setTimeout(mvMediaFix,0);
window.addEventListener('load',function(){setTimeout(mvEnsure,0);setTimeout(mvEnsure,700);setTimeout(mvMediaFix,0)});
/* 6) علامة صغيرة في القوائم إن الدرس ليه فيديو */
var _lr=window.lessonRow;
if(typeof _lr==='function'){
  window.lessonRow=function(l,idx){
    var h=_lr(l,idx);
    if(l&&HAS[l.id])h=h.replace('<span class="n">','<span class="n"><span style="display:inline-block;font-size:9.5px;font-weight:800;color:#FF7A18;background:rgba(255,122,24,.13);border-radius:6px;padding:1px 6px;margin-bottom:3px">▶ فيديو</span>');
    return h;
  };
}
})();
