/* data22.js — v34: sections that are drills/summaries cite the lesson's own sources instead of "عام" */
(function(){
  var DERIVED=/خطوات|الخلاصة|أخطاء|مثال|طبّق|تطبيق|إزاي|مراحل|الوقاية|التدرج|فرز/;
  function fix(D){
    var srcs=[];
    D.sec.forEach(function(s){if(s.s&&srcs.indexOf(s.s)<0)srcs.push(s.s);});
    if(!srcs.length)return 0;
    var n=0;
    D.sec.forEach(function(s){
      if(!s.g||s.s)return;
      if(!DERIVED.test(s.h||''))return;
      s.msrc=srcs.slice(0,4); delete s.g; n++;
    });
    return n;
  }
  var n=0;
  Object.keys(DEEP).forEach(function(k){n+=fix(DEEP[k]);});
  Object.keys(DEEPINJ).forEach(function(k){n+=fix(DEEPINJ[k]);});
  if(typeof window!=="undefined")window.__msrcFixed=n;
})();
