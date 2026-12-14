/* data25.js — شاشة التعريف بأول فتح. النص كله في الثابت APP_INTRO لتغييره من مكان واحد. */
const arDigits = n => String(n).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[+d]);
const APP_INTRO = {
  t: "مختبر الإصابات الرياضية والتأهيل",
  p: "كل ما يحتاجه المدرب — بسيطًا كان أو معقدًا — ليعرف متى يعود اللاعب إلى الرياضة.",
  get b() {
    return [
      "مكتبة " + arDigits(INJ.length) + " إصابة: التشريح وآلية الحدوث وعلامات الخطر",
      "معمل تقييم وتأهيل باختبارات وظيفية",
      "معايير العودة إلى الملعب، بالمعايير لا بالمواعيد"
    ];
  },
  cta: "ابدأ",
  note: "تعليمي فقط، وليس تشخيصًا ولا بديلًا عن الطبيب."
};
function showIntro(){
  if(document.getElementById('intro'))return;
  var a = (typeof APP_INTRO!=='undefined')?APP_INTRO:null;
  if(!a)return;
  var d=document.createElement('div');
  d.id='intro'; d.className='intro';
  d.innerHTML='<div class="icard"><h1>'+a.t+'</h1><p>'+a.p+'</p><ul>'+a.b.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><button class="btn" id="introgo">'+a.cta+'</button>'+(a.note?'<p class="gen intronote">'+a.note+'</p>':'')+'</div>';
  document.body.appendChild(d);
  document.getElementById('introgo').onclick=function(){
    try{localStorage.setItem('sirl_intro_seen','1');}catch(e){}
    d.parentNode.removeChild(d);
  };
}
