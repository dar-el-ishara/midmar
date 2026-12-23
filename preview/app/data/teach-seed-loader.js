/* مِضمار — محمّل «اشرحهلي مع المدرّس».
   ملف صغير: بيحمّل ملف القسم لما درس من القسم ده يتفتح (مش مع تحميل التطبيق).
   كل ملف قسم بيضيف على window.MDM_TEACH_SEED و window.MDM_TEACH_SCI،
   واللورد بينقلهم لـ TSEED و TSCI اللي المحرّك بيقرأ منهم. */
(function(){
'use strict';
window.TSEED=window.TSEED||{};window.TSCI=window.TSCI||{};
window.MDM_DATA_V=window.MDM_DATA_V||'2026-12-22.158';
window.TSEED_FILES={
  anatomy:'data/teach-seed-anatomy.js',
  biomech:'data/teach-seed-biomech.js',
  centers:'data/teach-seed-centers.js',
  coached:'data/teach-seed-coached.js',
  fitness:'data/teach-seed-fitness.js',
  football:'data/teach-seed-football.js',
  growth:'data/teach-seed-growth.js',
  injury:'data/teach-seed-injury.js',
  laws:'data/teach-seed-laws.js',
  manage:'data/teach-seed-manage.js',
  measure:'data/teach-seed-measure.js',
  motor:'data/teach-seed-motor.js',
  nutrition:'data/teach-seed-nutrition.js',
  physio:'data/teach-seed-physio.js',
  psych:'data/teach-seed-psych.js',
  socio:'data/teach-seed-socio.js',
  training:'data/teach-seed-training.js'
};
window.TSEED_DONE={};window.TSEED_LOADING={};
/* القسم بييجي من ميتاداتا الدرس نفسها (LBYID[id].s)، مش من رقم الدرس:
   الأرقام ٠٩ و١٠ و١١ و١٣ و١٦ متوزعة على أكتر من قسم. */
window.TSEEDWhich=function(lid){
  try{var L=(typeof LBYID!=='undefined')?LBYID:{};var l=L[lid];if(l&&l.s&&window.TSEED_FILES[l.s])return l.s;}catch(e){}
  return '';
};
window.TSEEDMerge=function(){
  var S=window.MDM_TEACH_SEED||{},C=window.MDM_TEACH_SCI||{},k;
  for(k in S){window.TSEED[k]=S[k];}
  for(k in C){window.TSCI[k]=C[k];}
};
window.TSEEDEnsure=function(lid){
  var k=window.TSEEDWhich(lid);
  if(!k||window.TSEED_DONE[k]||window.TSEED_LOADING[k])return;
  window.TSEED_LOADING[k]=1;
  var s=document.createElement('script');s.src=window.TSEED_FILES[k]+'?v='+(window.MDM_DATA_V||'');s.async=true;
  s.onload=function(){
    window.TSEED_DONE[k]=1;window.TSEED_LOADING[k]=0;
    try{
      window.TSEEDMerge();
      if(window.CACHE)delete window.CACHE[lid];   /* نلغي الكاش عشان الأجزاء تتبني من جديد */
      if(typeof render==='function'&&/^#\/lesson\//.test(location.hash||'')){
        var y=window.scrollY||0;render();window.scrollTo(0,y);
      }
    }catch(e){}
  };
  s.onerror=function(){window.TSEED_LOADING[k]=0;};
  (document.head||document.documentElement).appendChild(s);
};
/* تشغيل تلقائي عند فتح درس أو التنقل بين الدروس */
(function(){
  function chk(){
    var m=/^#\/lesson\/([^\/?&]+)/.exec(location.hash||'');
    if(m&&window.TSEEDEnsure)window.TSEEDEnsure(decodeURIComponent(m[1]));
  }
  window.addEventListener('hashchange',chk);
  if(document.readyState!=='loading')setTimeout(chk,0);
  else document.addEventListener('DOMContentLoaded',function(){setTimeout(chk,0);});
})();
})();
