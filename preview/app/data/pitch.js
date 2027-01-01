/* مِضمار — مقاسات الملاعب اللي المدرب بيختار منها، وكل مقاس بسنده.
   الاختيار محفوظ في المتصفح (mdm_pitch). الافتراضي: خماسي ٤٠×٢٠ (ملعب الأكاديمية).
   كل حاجة في التطبيق بتعتمد على المقاس (المساحات · قاعدة +١٠ م · ملاحظات التمارين · الرسم) بتقرا من هنا.
   official:false معناها إن المقاس مش منصوص عليه في قانون — ومكتوب جنبه إنه مشتق وإزاي. */
window.MDM_PITCHES={
  half_futsal:{id:'half_futsal',ar:'نص خماسي',l:20,w:20,perSide:5,label:'٢٠×٢٠ متر',
    range:'مشتق: نص طول ملعب الفوتسال (٤٠÷٢=٢٠) والعرض زي ما هو ٢٠',
    src:'مشتق من FIFA Futsal Laws of the Game — Law 1 (قانون الفوتسال مابيعرّفش نص ملعب)',
    url:'https://www.thefa.com/football-rules-governance/lawsandrules/laws/futsal/law-1---the-pitch',official:false},
  futsal:{id:'futsal',ar:'خماسي',l:40,w:20,perSide:5,label:'٤٠×٢٠ متر',
    range:'الطول ٣٨–٤٢ م · العرض ٢٠–٢٥ م — والتطبيق بياخد ٤٠×٢٠ (جوه المدى)',
    src:'FIFA Futsal Laws of the Game — Law 1 (The Pitch)',
    url:'https://www.thefa.com/football-rules-governance/lawsandrules/laws/futsal/law-1---the-pitch',official:true},
  seven:{id:'seven',ar:'سباعي',l:55,w:37,perSide:7,label:'٥٥×٣٧ متر',
    range:'قانون الصغير: الطول ٥٠–٦٠ م · العرض ٣٠–٤٠ م — والموصى به لتحت ٩ و١٠ سنين ٥٥×٣٧ م',
    src:'The FA — Section 34 (Small-Sided Football), Law 1 + جدول FutureFit لمقاسات الفئات العمرية',
    url:'https://www.thefa.com/-/media/files/thefaportal/governance-docs/rules-of-the-association/2026-27/section-34---small-sided-football.ashx',official:true},
  half_eleven:{id:'half_eleven',ar:'نص حداشر',l:52.5,w:68,perSide:11,label:'٥٢٫٥×٦٨ متر',
    range:'مشتق: نص طول الملعب الموصى به (١٠٥÷٢=٥٢٫٥) والعرض زي ما هو ٦٨',
    src:'مشتق من FIFA/IFAB — Law 1 (الموصى به ١٠٥×٦٨)؛ القانون مابيعرّفش نص ملعب',
    url:'https://www.theifab.com/laws/latest/the-field-of-play/',official:false},
  eleven:{id:'eleven',ar:'حداشر كامل',l:105,w:68,perSide:11,label:'١٠٥×٦٨ متر',
    range:'قانون اللعبة: الطول ٩٠–١٢٠ م · العرض ٤٥–٩٠ م — والموصى به ١٠٥×٦٨ م',
    src:'IFAB — Laws of the Game, Law 1 (The Field of Play)',
    url:'https://www.theifab.com/laws/latest/the-field-of-play/',official:true}
};
window.MDM_PITCH_ID=function(){var id='futsal';try{id=localStorage.getItem('mdm_pitch')||'futsal'}catch(e){}return window.MDM_PITCHES[id]?id:'futsal'};
window.MDM_PITCH=function(){return window.MDM_PITCHES[window.MDM_PITCH_ID()]};
window.MDM_SET_PITCH=function(id){if(!window.MDM_PITCHES[id])return;try{localStorage.setItem('mdm_pitch',id)}catch(e){};try{render()}catch(e){}};
window.MDM_AR=function(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]}).replace(/\./g,'٫')};
