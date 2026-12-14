(function(){
 try{document.documentElement.style.overscrollBehavior='auto';document.body.style.overscrollBehavior='auto';}catch(e){}
 var CREAM='#F2E7D3', CARD='#FBF4E6', TEXT='#231F1C', RED='#B4181F', ORANGE='#C4691B', MUTED='#6B5F52';
 function rgb(s){var m=/rgba?\(([^)]+)\)/.exec(s||'');if(!m)return null;var p=m[1].split(',').map(parseFloat);return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
 function lum(c){if(!c)return 1;var f=function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)};return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
 function isDark(c){return c&&c.a>0.35&&lum(c)<0.28;}
 function isLightText(c){return c&&c.a>0.3&&lum(c)>0.55;}
 function isBlue(c){return c&&c.a>0.35&&c.b>c.r+25&&c.b>c.g+15;}
 function isGreen(c){return c&&c.a>0.35&&c.g>c.r+20&&c.g>c.b+20;}
 function fix(el){
 if(el.dataset&&el.dataset.mdmSolid)return;
 if(el.closest&&el.closest('#mmBack,#mdmAboutBtn,#mdmBar,[data-mdm-hdr]'))return;
 if(el.tagName==='HEADER'||el.id==='top'){
 el.style.setProperty('background','#B3261E','important');
 el.style.setProperty('background-image','none','important');
 el.style.setProperty('border','0','important');
 el.style.setProperty('border-radius','0','important');
 el.style.setProperty('box-shadow','none','important');
 el.querySelectorAll('*').forEach(function(x){x.style.setProperty('color','#fff','important');x.style.setProperty('-webkit-text-fill-color','#fff','important');x.style.setProperty('fill','#fff','important');});
 var lg=el.querySelector('.logo'); if(lg) lg.style.setProperty('display','none','important');
 return;
 }
 var cs=getComputedStyle(el), bg=rgb(cs.backgroundColor), col=rgb(cs.color);
 if(isBlue(bg)||isDark(bg)){
 var r=el.getBoundingClientRect();
 var big=(r.width>=window.innerWidth*0.8&&r.height>=window.innerHeight*0.28);
 /* الزرار مايتحولش كريمي على خلفية كريمي: يتلون برتقالي يبان قابل للضغط */
 var isBtn=(el.tagName==='BUTTON'||el.getAttribute('role')==='button'||/(^|\s)(btn|button|cta)(\s|$)/.test(String(el.className||'')));
 el.style.setProperty('background', isBtn?'#e0762f':(big?CREAM:CARD),'important');
 if(isBtn){ el.style.setProperty('color','#fff6e9','important'); el.style.setProperty('-webkit-text-fill-color','#fff6e9','important'); el.style.setProperty('border','0','important'); el.style.setProperty('border-radius','12px','important'); }
 else if(isLightText(col)||isBlue(col)||isGreen(col)) el.style.setProperty('color',TEXT,'important');
 }
 if(isBlue(col)||isGreen(col)) el.style.setProperty('color',RED,'important');
 else if(isLightText(col)) el.style.setProperty('color',TEXT,'important');
 // نص أبيض على خلفية فاتحة = مش مقروء: نغمّقه
 if(isLightText(col)){
 var bn=el,bgc=null;
 while(bn&&bn!==document.documentElement){var bb=rgb(getComputedStyle(bn).backgroundColor);if(bb&&bb.a>0.5){bgc=bb;break}bn=bn.parentElement;}
 if(bgc&&lum(bgc)>0.6) el.style.setProperty('color',TEXT,'important');
 }
 if(isDark(bg)&&/^(H1|H2|H3|STRONG|B)$/.test(el.tagName)) el.style.setProperty('color',RED,'important');
 var bc=rgb(cs.borderTopColor);
 if(bc&&bc.a>0.3&&isBlue(bc)) el.style.setProperty('border-color','#D2C3A6','important');
 // خلفيات متدرجة غامقة (زي هييرو التطبيقات) -> كريمي
 try{
 var bi=cs.backgroundImage||'';
 if(bi&&bi!=='none'&&/gradient/i.test(bi)){
 var cols=(bi.match(/rgba?\([^)]+\)/g)||[]).map(rgb).filter(Boolean);
 var darkG=cols.some(function(c){return c.a>0.25&&lum(c)<0.32;});
 if(darkG){
 el.style.setProperty('background-image','none','important');
 el.style.setProperty('background',CARD,'important');
 el.style.setProperty('color',TEXT,'important');
 var ks=el.getElementsByTagName('*');
 for(var q=0;q<ks.length;q++){ var cq=rgb(getComputedStyle(ks[q]).color); if(isLightText(cq)) ks[q].style.setProperty('color',TEXT,'important'); }
 }
 }
 // صورة خلفية كبيرة على غلاف الصفحة -> تتشال وتتحول كريمي
 if(bi&&/url\(/i.test(bi)){
 var isRoot=(el===document.body||el.id==='app'||el.id==='root'||/^(main|section)$/i.test(el.tagName)&&el.parentElement===document.body);
 var rr=el.getBoundingClientRect();
 if(isRoot&&rr.width>=window.innerWidth*0.8&&rr.height>=window.innerHeight*0.3){
 el.style.setProperty('background-image','none','important');
 el.style.setProperty('background',CREAM,'important');
 }
 }
 }catch(e){}
 // شبكة أمان: أي نص تباينه أقل من 4.5 على خلفيته يتغمّق مع الحفاظ على لونه
 try{
 var c2=rgb(getComputedStyle(el).color); var b2=rgb(getComputedStyle(el).backgroundColor);
 var bgc=b2&&b2.a>0.6?b2:(function(){var n=el.parentElement;while(n){var q=rgb(getComputedStyle(n).backgroundColor);if(q&&q.a>0.6)return q;n=n.parentElement}return {r:251,g:244,b:230,a:1}})();
 if(c2&&c2.a>0.1){
 var f2={r:c2.r*c2.a+bgc.r*(1-c2.a),g:c2.g*c2.a+bgc.g*(1-c2.a),b:c2.b*c2.a+bgc.b*(1-c2.a)};
 var ratio=(Math.max(lum(f2),lum(bgc))+.05)/(Math.min(lum(f2),lum(bgc))+.05);
 if(ratio<4.5){
 var pick = (c2.r>c2.g+70&&c2.g>=c2.b-20)?'#8E1216':((c2.r>c2.b+50&&c2.g>c2.b+20)?'#96480A':TEXT);
 el.style.setProperty('color',pick,'important');
 }
 }
 }catch(e){}
 }
 function scan(){var all=document.body.getElementsByTagName('*');for(var i=0;i<all.length;i++){try{fix(all[i])}catch(e){}}}
 /* بدل المؤقت الدائم: تنفيذ محدود + مراقب تغييرات */
 function rep(fn){
 try{fn();}catch(e){}
 [300,900,1800,3200].forEach(function(t){setTimeout(function(){try{fn();}catch(e){}},t);});
 try{
 if(!window.__mdmRepObs){
 window.__mdmRepQ=[];
 window.__mdmRepObs=new MutationObserver(function(){
 if(window.__mdmRepT) return;
 window.__mdmRepT=setTimeout(function(){
 window.__mdmRepT=null;
 window.__mdmRepQ.forEach(function(f){try{f();}catch(e){}});
 },120);
 });
 window.__mdmRepObs.observe(document.body,{childList:true,subtree:true,characterData:true});
 }
 window.__mdmRepQ.push(fn);
 }catch(e){}
 }
 function skipCtx(el){
 var SEL='[dir="ltr"],.doi,.srclab,.en,.srcs,[data-latin],code,pre';
 for(var p=el;p&&p!==document.documentElement;p=p.parentElement){
 if(!p.matches)continue;
 try{if(p.matches(SEL))return true;}catch(e){}
 }
 return false;
 }
 function digits(){ return; /* الأرقام العربي بتفضل عربي — _ar-digits.js هو المسؤول */ }

 // قاعدة محمد: أي رقم فيه 5 في مكان صغير يتكتب بالكلام (5 بتترسم دايرة وتتقري صفر)
 var W5={
 5:['خمسة','خمس'],15:['خمسة عشر','خمس عشرة'],25:['خمسة وعشرون','خمس وعشرون'],
 35:['خمسة وثلاثون','خمس وثلاثون'],45:['خمسة وأربعون','خمس وأربعون'],
 50:['خمسون','خمسون'],51:['واحد وخمسون','واحدة وخمسون'],52:['اثنان وخمسون','اثنتان وخمسون'],
 53:['ثلاثة وخمسون','ثلاث وخمسون'],54:['أربعة وخمسون','أربع وخمسون'],55:['خمسة وخمسون','خمس وخمسون'],
 56:['ستة وخمسون','ست وخمسون'],57:['سبعة وخمسون','سبع وخمسون'],58:['ثمانية وخمسون','ثماني وخمسون'],
 59:['تسعة وخمسون','تسع وخمسون'],65:['خمسة وستون','خمس وستون'],75:['خمسة وسبعون','خمس وسبعون'],
 85:['خمسة وثمانون','خمس وثمانون'],95:['خمسة وتسعون','خمس وتسعون']
 };
 function isFem(next){return /(ة|ات)\b|ة\s|ات\s|ة$|ات$/.test(next||'');}
 function words(){ return; /* تعطيل: الأرقام تفضل لاتينية */ 
 var all=document.body.getElementsByTagName('*');
 for(var i=0;i<all.length;i++){
 var el=all[i];
 if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|INPUT|OPTION)$/.test(el.tagName))continue;
 if(skipCtx(el))continue;
 var fs=parseFloat(getComputedStyle(el).fontSize)||18;
 var onlyNum=/^[0-9]+$/.test((el.textContent||'').trim());
 if(fs>19.5&&!onlyNum&&!/^(B|STRONG)$/.test(el.tagName)&&!el.closest('.stats'))continue;
 for(var k=0;k<el.childNodes.length;k++){
 var n=el.childNodes[k];
 if(n.nodeType!==3)continue;
 var v=n.nodeValue;
 if(!v||v.length>70||!/[0-9]/.test(v))continue;
 if(!/[0-9]*5[0-9]*/.test(v)&&v.trim()!=='0')continue;
 var nv=v.replace(/[0-9]+/g,function(tok){
 if(tok==='0'&&/^0$/.test(v.trim())) return 'صفر';
 var num=0,ds='0123456789';
 for(var q=0;q<tok.length;q++)num=num*10+ds.indexOf(tok[q]);
 var w=W5[num]; if(!w)return tok;
 var after=v.slice(v.indexOf(tok)+tok.length, v.indexOf(tok)+tok.length+12);
 return isFem(after)?w[1]:w[0];
 });
 if(nv!==v)n.nodeValue=nv;
 }
 }
 }


 // عربي بس: قاموس بيستبدل عناوين إنجليزية ظاهرة في الواجهة
 var EN2AR={
 "Match Analysis Studio Pro":"استوديو تحليل المباريات برو",
 "Modules":"الوحدات","Home":"الرئيسية","Matches":"المباريات","Squad":"الفريق",
 "Formation":"التشكيل","Tagging":"الوسم","Video":"الفيديو","Possession":"الاستحواذ",
 "Passing network":"شبكة التمرير","Phases":"المراحل","Players":"اللاعبون","Opponent":"الخصم",
 "Stats":"الإحصاءات","Board":"اللوحة","Local analyst":"المحلل المحلي","Report":"التقرير",
 "Education":"التعليم","Settings":"الإعدادات",
 "Sports Psychology Pro":"علم النفس الرياضي برو",
 "Motor Learning Academy":"أكاديمية التعلم الحركي",
 "Football Talent Scout Pro":"كشف المواهب برو",
 "Exercise Physiology Pro":"فسيولوجيا التمرين برو",
 "Testing Assessment Pro":"اختبارات وتقييم اللاعبين برو",
 "Body OS":"نظام الجسم",
 "CoachPath":"مرجع المدرب",
 "Player OS":"ملف اللاعب",
 "FitPlayer":"لياقة اللعب",
 "Biomechanics Motion Lab":"مختبر الميكانيكا الحيوية",
 "Sports Injury Rehab Pro":"تأهيل الإصابات الرياضية برو",
 "Coach Development Academy":"أكاديمية تطوير المدربين",
 "FP":"ل",
 "Football Coach English":"إنجليزي المدرب",
 "English Mastery":"إتقان الإنجليزية",
 "From Zero English to Professional Football Coach":"من الصفر لإنجليزي مدرب محترف",
 "Football Coach":"مدرب كرة القدم"
 };
 function en2ar(){
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),n;
 while((n=w.nextNode())){
 var t=(n.nodeValue||"").trim();
 if(!t||t.length>60)continue;
 var ar=EN2AR[t];
 if(ar&&/[A-Za-z]/.test(t)) n.nodeValue=(n.nodeValue||"").replace(t,ar);
 }
 }

 function boot(){
 scan(); digits();
 setTimeout(function(){scan();digits();words();en2ar();},400); setTimeout(function(){scan();digits();words();en2ar();},1200);
 rep(function(){scan();digits();words();en2ar();});
 var t=null;
 try{new MutationObserver(function(){ if(t)clearTimeout(t); t=setTimeout(function(){scan();digits();words();en2ar();},120); }).observe(document.body,{childList:true,subtree:true,characterData:true});}catch(e){}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ===== «عن القسم» — وصف ثابت لكل تطبيق، متاح في أي وقت ===== */
window.__MDM_ABOUT = {"plan":{"t":"مخطط التدريب والتحميل","what":"القسم ده بيبني خطة الحمل عندك من الموسم كله لحد الوحدة الواحدة. بتحدد طول الموسم وعدد الوحدات، وبعدها توزع أنواع الوحدات على الأسبوع وتضبط الشدة والحجم، وتراجع التحميل قبل المباراة.","study":["أنواع وحدات الحمل: استشفاء نشط، تكتيك ضغط، مهارة وتمرير، تحمل متقطع، تحمل هوائي، قوة وقدرة، سرعة وتغيير اتجاه، وألعاب مصغرة","إزاي الوحدة بتتكتب: الهدف، الزمن، الشدة، عدد اللاعبين، والأدوات","توزيع الأسبوع: يوم تحميل عالي، يوم متوسط، يوم تفريغ، ويوم استشفاء","إشارات التحميل الزيادة: نزول الأداء، طول الاستشفاء، وشكوى اللاعبين"],"order":["حدد طول الموسم وعدد الوحدات اللي هتشتغل عليها","وزع أنواع الوحدات على أيام الأسبوع حسب مبارياتك","اضبط الشدة والحجم لكل وحدة واكتب هدفها في سطر","راجع التحميل آخر الأسبوع وخفف قبل المباراة"]},"test":{"t":"اختبارات وتقييم اللاعبين","what":"القسم ده بيخليك تعمل اختبار مقيس وتسجل نتيجته وتقارنها بتاريخ اللاعب. فيه بطاريات اختبارات جاهزة وقوالب تعليمية بتشرح الاختبار وعلاقته بكرة القدم.","study":["بطاريات الاختبارات: السرعة، التحمل، القوة، والمهارة","قوالب الاختبار: إيه اللي بيقيسه، وخطوات تنفيذه، وأخطاء القياس","ترتيب الاختبارات في الجلسة الواحدة عشان النتايج ما تتأثرش ببعضها","تاريخ الاختبارات والتطور: مقارنة نتيجة اللاعب بنفسه على أسابيع"],"order":["اختار البطارية اللي تناسب هدفك من التقييم","اقرا قالب الاختبار قبل ما تنفذه عشان القياس يبقى صح","نفذ الاختبار وسجل النتيجة في تاريخ اللاعب","قارن النتيجة بالقياسات السابقة وطلّع التقرير"]},"phys":{"t":"فسيولوجيا التمرين","what":"القسم ده بيربط فسيولوجيا الجسم بالملعب: إزاي الجسم بيشتغل أثناء الجهد وإزاي بيتكيف مع التدريب. الوحدات مربوطة بمواقف كورة حقيقية، وفيه فيديوهات شرح جوه القسم.","study":["أجهزة الطاقة الثلاثة وإمتى كل جهاز بيشتغل في المباراة","الاستجابة للجهد: النبض، التنفس، وحرارة الجسم","التكيفات التدريبية: القلب، العضلة، والدم بعد أسابيع من الحمل","الاستشفاء: النوم، التغذية، واليوم اللي بعد المباراة","فيديوهات الشرح المرفقة بكل وحدة"],"order":["ابدأ من أجهزة الطاقة عشان تفهم أساس كل تدريب","اقرا الوحدة وبعدها شوف الفيديو المرتبط بيها","طبق اللي فهمته على وحدة من وحدات أسبوعك","ارجع للوحدة قبل ما تغير شدة أي تمرين"]},"nutrition":{"t":"التغذية الرياضية","what":"القسم ده بيغطي تغذية اللاعب من الحساب للتطبيق: كام يحتاج، وإمتى ياكل، وإيه اللي بيشرب حول المباراة. فيه وحدات بمصادر وحاسبات وفيديوهات شرح.","study":["الماكروز: البروتين والكارب والدهون ودور كل واحد للاعب","السوائل والأملاح قبل وأثناء وبعد المباراة","توقيت الوجبات حول التدريب والمباراة","المكملات: إيه اللي له دليل علمي وإيه اللي كلام دعاية","الحاسبات: احتياج الطاقة والبروتين والسوائل"],"order":["احسب احتياج اللاعب من الطاقة والبروتين","وزع الوجبات على يوم التدريب أو المباراة","اضبط السوائل حسب الجو ومدة الجهد","راجع الوزن والأداء كل أسبوعين وعدّل"]},"biomech":{"t":"الميكانيكا الحيوية","what":"القسم ده بيشرح حركة الجسم رياضياً: القوة، السرعة، الزوايا، والمفاصل. فيه أكاديمية تعليمية ومختبرات (تشريح وظيفي، مفاصل، تقييم حركة) ومكتبة تمارين لتصحيح الحركة.","study":["المفاهيم: القوة، العزم، مركز الثقل، والرافعة في حركة اللاعب","التشريح الوظيفي: أي عضلة بتعمل إيه في أي حركة","مختبر المفاصل: مدى الحركة الطبيعي والمقيد","تقييم الحركة: ملاحظة الخطأ وتصحيحه بتمرين محدد","حاسبات الميكانيكا للسرعة والقوة"],"order":["ابدأ بالأكاديمية التعليمية للمفاهيم","جرّب مختبر المفاصل والتشريح الوظيفي على حركة من مباراة","قيّم حركة اللاعب وسجل الخطأ","اختار تمرين تصحيح من المكتبة وراجعه بعد أسبوعين"]},"tracking":{"t":"متابعة أداء اللاعبين","what":"القسم ده مكان واحد لمتابعة اللاعبين: ملف لكل لاعب، تقييم، اختبارات، مراكز، وحضور. بيربط القياس بالتطور على أسابيع.","study":["ملف اللاعب: البيانات، المركز، والقياسات","التقييم: نقاط القوة والضعف وملخص لكل لاعب","الاختبارات ونتايجها على أسابيع","الحضور والانتظام وأثره على التطور"],"order":["أضف اللاعب وبياناته ومركزه","اعمل تقييم أول وسجل نقاط القوة والضعف","سجل الحضور والاختبارات كل أسبوع","راجع الملف قبل اختيار التشكيل أو التقرير"]},"injury":{"t":"الإصابات والتأهيل","what":"القسم ده بيغطي الإصابة من لحظة الحدوث لحد العودة للملعب: أكاديمية بمراحل، إصابات شائعة، بروتوكولات، اختبارات، ومكتبة تمارين تأهيل وبرامج وقاية.","study":["الأكاديمية: مراحل التأهيل من الالتهاب للعودة الكاملة","الإصابات الشائعة في كرة القدم: العضلة، الرباط، الوتر، والكاحل","البروتوكولات: إيه اللي يتعمل في كل مرحلة وإمتى تتقدم","اختبارات العودة للملعب ومعاييرها","برامج الوقاية قبل الإصابة"],"order":["حدد الإصابة والمرحلة اللي فيها اللاعب","اقرا بروتوكول المرحلة قبل أي تمرين","نفذ تمارين التأهيل من المكتبة وسجل الاستجابة","اختبر اللاعب باختبارات العودة قبل ما يدخل تدريب كامل"]},"strength":{"t":"القوة والتحضير البدني","what":"القسم ده مسارات تدريب القوة والتحضير البدني للاعب: تمارين مصنفة، مسارات جاهزة، ومكتبة مصادر علمية بتشرح أساس كل تمرين.","study":["أنواع القوة: القوة القصوى، القدرة، وتحمل القوة","التمارين الأساسية للجزء السفلي والعلوي والجذع","المسارات الجاهزة: من إعداد بدني عام لقوة خاصة بالمباراة","قراءة المصادر: إزاي تاخد قاعدة من بحث وتطبقها في الجلسة"],"order":["اختار المسار اللي يناسب مرحلة الموسم","اقرا التمرين والمصدر المرتبط بيه","نفذ الجلسة وسجل الأوزان والتكرارات","راجع التقدم كل أربع أسابيع وغيّر الحمل"]},"motionlab":{"t":"معمل حركة الميكانيكا","what":"القسم ده معمل حركة: دروس برسوم متحركة بتوضح إزاي الحركة بتحصل، وتمارين مرتبطة بكل درس.","study":["الحركة في صورة: زوايا الدفع، خطوة الإقلاع، والاتزان","الفرق بين الحركة الخطية والدورانية في مهارات الكرة","تحليل حركة اللاعب خطوة بخطوة","التمرين اللي بيصلح كل خطأ حركي"],"order":["شوف الرسم المتحرك للحركة","اقرا شرح الزوايا والقوى","جرّب التمرين المرتبط بالدرس","ارجع للرسم وقارن حركة لاعبك بالحركة الصح"]},"anatomy":{"t":"التشريح ثلاثي الأبعاد","what":"القسم ده مجسم تشريحي كامل يفتح من غير إنترنت: أعضاء وعضلات بمجسمات ثلاثية الأبعاد تنزلها وتلفها.","study":["العضلات الأساسية في كرة القدم وموضع كل واحدة","الأربطة والمفاصل المعرضة للإصابة","ربط العضلة بالحركة اللي بتعملها في الملعب","التمارين اللي تقوي كل عضلة"],"order":["اختار المنطقة اللي عايز تفهمها","لف المجسم وحدد العضلة","اقرا وظيفتها وربطها بالحركة","روح لتمرين يقويها من مكتبة التمارين"]},"sportsci":{"t":"جامعة علوم الرياضة","what":"القسم ده منهج علوم رياضة كامل بفصول ومقررات ومراجع: كل درس فيه شرح مبسط وخريطة ذهنية ومصطلحات.","study":["المقررات وفصولها وترتيبها","شرح مبسّط لكل درس قبل التفاصيل","خريطة الدرس الذهنية لتثبيت الأفكار","المصطلحات والمراجع لكل مقرر"],"order":["سجل في المقرر اللي محتاجه","اقرا الشرح المبسّط الأول","بعدها التفاصيل وخريطة الدرس","راجع المصطلحات والمراجع في الآخر"]},"rehab":{"t":"التأهيل الرياضي برو","what":"القسم ده بروتوكولات تأهيل كاملة ومراحل العودة للملعب: لكل إصابة مراحل، تمارين مرتبطة، اختبارات، ومراجع.","study":["المراحل: من التحكم في الالتهاب للعودة الكاملة","التمارين المرتبطة بكل مرحلة ومعايير التقدم","الإصابات المرتبطة بكل بروتوكول","اختبارات العودة والمراجع العلمية"],"order":["اختار البروتوكول حسب الإصابة","اقرا مراحل البروتوكول بالترتيب","نفذ تمارين المرحلة وسجل ملاحظاتك","اختبر اللاعب قبل الانتقال للمرحلة اللي بعدها"]},"fcp":{"t":"مدرب كرة القدم المحترف","what":"القسم ده موسوعة تدريب للمدرب: خطط ووحدات تدريبية ومصطلحات، بتغطي إعداد الفريق من أول الموسم لآخره.","study":["بناء الوحدة التدريبية بأجزائها","الخطط والتشكيلات وواجبات كل مركز","المصطلحات التدريبية بمعناها","إدارة الفريق خلال الموسم"],"order":["حدد هدف الفترة اللي بتدربها","اختار الوحدة المناسبة من الموسوعة","اقرا الوحدة وطبقها زي ما هي أو عدّلها","سجل اللي اشتغل واللي محتاج تعديل"]},"acad":{"t":"أكاديمية المدربين","what":"القسم ده مسار تعليمي للمدرب: دروس مرتبة وشهادات بتتابع فيها تقدمك خطوة بخطوة.","study":["أساسيات مهنة التدريب","دروس مرتبة من المبتدئ للمتقدم","متابعة التقدم والشهادات","التطبيق العملي بعد كل مجموعة دروس"],"order":["ابدأ من أول درس في المسار","خلّص الدرس وسجل اللي فهمته","كمّل للدرس اللي بعده بالترتيب","راجع المسار كله قبل الشهادة"]},"ftl":{"t":"معمل التكتيك","what":"القسم ده لوحة تكتيك تفاعلية: تحط اللاعبين والأسهم، تجرب خطط جاهزة، وتحفظ خططك وتحليلاتك.","study":["المراكز والواجبات على اللوحة","رسم الأسهم والحركات والتحولات","خطط جاهزة تقدر تعدل عليها","تحليل المباريات والفرق المحفوظة"],"order":["افتح لوحة جديدة وحدد التشكيل","حرك اللاعبين وارسم الحركة اللي عايزها","احفظ الخطة باسم واضح","ارجع للخطة في التحليل أو التدريب"]},"fitplayer":{"t":"لياقة اللعب","what":"القسم ده برامج لياقة جاهزة للاعب: سرعة، قوة انفجارية، رشاقة وتغيير اتجاه، لياقة قلبية، ووقاية وإحماء. كل برنامج فيه تمارينه وأيامه.","study":["برامج السرعة وتغيير الاتجاه","القوة الانفجارية والقوة العامة","اللياقة القلبية والتحمل","إحماء يوم المباراة والوقاية من الإصابة","برنامج وسط الموسم لحفظ المستوى"],"order":["اختار البرنامج اللي يناسب هدفك","اقرا تمارين البرنامج وأيامه","نفذ وسجل ما خلصته","راجع مستوى اللياقة وبدّل البرنامج كل فترة"]},"matchstudio":{"t":"استوديو تحليل المباريات","what":"القسم ده بيحوّل المباراة لتحليل: بيانات وإحصاءات وأحداث شوطًا بشوط، وبعدها ملخص ونقاط قوة ومشاكل متكررة وأهداف تدريبية.","study":["بيانات المباراة وإحصاءات الفريق","الأحداث شوطًا بشوط","ملخص الأداء ونقاط القوة","المشاكل المتكررة والأهداف التدريبية المقترحة"],"order":["أنشئ مباراة وسجل بياناتها","سجل الأحداث والإحصاءات شوطًا بشوط","اطلع الملخص والمشاكل المتكررة","اختار أهداف تدريبية للأسبوع اللي بعده"]},"talentscout":{"t":"كشف المواهب","what":"القسم ده لتقييم اللاعبين واختيار المواهب بمعايير واضحة بدل الانطباع. بتقيّم كل لاعب على المعايير وتقارن بينهم.","study":["المعايير: المهاري، البدني، الذهني، والسلوكي","إزاي تسجل التقييم من غير تحيز","مقارنة اللاعبين وترتيب المواهب","ربط التقييم باحتياج الفريق"],"order":["أضف اللاعبين اللي بتقيمهم","قيّم كل واحد على المعايير","قارن النتايج وحدد المواهب","راجع التقييم بعد فترة قصيرة"]},"academypro":{"t":"إدارة الأكاديمية برو","what":"القسم ده إدارة أكاديمية كاملة: لاعبين وفرق واشتراكات، جدول تدريب وأجندة، بطولات، ودفاتر ونماذج.","study":["اللاعبين والفرق وتوزيعهم","الاشتراكات والمدفوعات","جدول التدريب والأجندة","البطولات والفعاليات والدفاتر"],"order":["سجل بيانات الأكاديمية والفرق","أضف اللاعبين واشتراكاتهم","ظبط جدول التدريب الأسبوعي","تابع الاشتراكات والبطولات أول بأول"]},"units":{"t":"الوحدات التدريبية","what":"القسم ده وحدات حصة كاملة: تسخين، ألعاب وبوابات، وتقسيمات. كل وحدة بأجزائها وزمنها وعدد لاعبيها.","study":["تركيب الوحدة: تسخين، جزء رئيسي، جزء ختامي","ألعاب البوابات والتقسيمات المصغرة","زمن كل جزء وعدد اللاعبين والأدوات","إزاي تعدّل الوحدة على عدد لاعبين مختلف"],"order":["اختار الوحدة حسب هدف الحصة","اقرا أجزاءها وأزمنتها","ظبط العدد والأدوات على فريقك","نفذها وسجل ملاحظاتك بعد الحصة"]},"coachpath":{"t":"مرجع المدرب","what":"القسم ده مرجع للمدرب المتدرب: دروس ومسارات، وكمان متابعة لاعبين (حضور وتقييم ومراجعات) وإطالة وتسخين وجملة اليوم.","study":["دروس ومسارات المدرب المتدرب","متابعة اللاعبين: الحضور والتقييم والمراجعات","التقييمات السابقة ومقارنتها","جمل اليوم والتسخين والإطالة"],"order":["اختار المسار أو الدرس اللي محتاجه","سجل اللاعبين والحضور","اعمل تقييم وراجعه بعد فترة","ارجع للمراجعات قبل تدريب الأسبوع"]},"psych":{"t":"علم النفس الرياضي","what":"القسم ده دروس نفسية للاعب والمدرب: مهارات ذهنية بتتدرّب زي العضلة، وشرح لكل مهارة وتطبيقها في الملعب.","study":["المهارات التسع الأساسية للاعب","التركيز والثقة والتعامل مع الضغط","التحفيز وإدارة الخوف من الخطأ","تطبيق كل مهارة في تدريب أو مباراة"],"order":["اقرا المهارة الأولى وطبقها أسبوع","سجل ملاحظاتك على اللاعب","كمّل للمهارة اللي بعدها","راجع المهارات قبل المباريات الكبيرة"]},"motor":{"t":"أكاديمية التعلم الحركي","what":"القسم ده بيتكلم عن إزاي اللاعب بيتعلم المهارة ويتحكم في حركته: من التصور للتمرين للتثبيت.","study":["مراحل تعلم المهارة","التحكم الحركي والتوازن","التغذية الراجعة للمدرب واللاعب","تصميم تمرين يثبّت المهارة"],"order":["اقرا مرحلة التعلم اللي فيها اللاعب","اختار التمرين المناسب للمرحلة","نفذه وراقب التطور","زوّد الصعوبة بعد التثبيت"]}};

(function(){
 var CSS_ID='mdmAboutCss', BTN_ID='mdmAboutBtn', ABOUT_LBL='عن القسم';
 function slug(){var m=/\/apps\/([a-z0-9]+)\//.exec(location.pathname||'');return m?m[1]:'';}
 function css(){
 if(document.getElementById(CSS_ID))return;
 var s=document.createElement('style');s.id=CSS_ID;
 s.textContent=[
 'body{padding-bottom:calc(118px + env(safe-area-inset-bottom,0px))!important}',
 '#mdmBar{position:sticky;top:0;z-index:9990;display:flex;align-items:center;gap:8px;background:#B3261E!important;color:#FFF6E9!important;padding:8px 12px;min-height:56px;direction:rtl;box-shadow:0 2px 10px rgba(35,31,28,.20)}',
 '#mdmBar #mdmBarT{color:#FFF6E9!important;flex:1 1 auto;min-width:0;font-family:Vazirmatn,system-ui,sans-serif;font-weight:700;font-size:15.5px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
 '#mmBack,#'+BTN_ID+'{position:static!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;z-index:auto!important;display:inline-flex;align-items:center;gap:5px;',
 'font-family:var(--ar-font, Cairo, system-ui, sans-serif);font-size:12.5px;font-weight:700;line-height:1.2;border:1px solid currentColor;background:transparent;color:inherit;border-radius:999px;padding:6px 11px;',
 'text-decoration:none;white-space:nowrap;cursor:pointer;flex:0 0 auto;box-shadow:none;opacity:.95}',
 '#mdmAboutOv{position:fixed;inset:0;z-index:9999;background:rgba(35,31,28,.45);display:flex;align-items:flex-end;justify-content:center;direction:rtl;overscroll-behavior:auto}',
 '#mdmAboutBox{width:100%;max-width:560px;max-height:92vh;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:auto;',
 'background:#F2E7D3;border-radius:20px 20px 0 0;padding:14px 16px calc(20px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(35,31,28,.22);',
 "font-family:'Cairo',system-ui,sans-serif;color:#231F1C;font-size:15px;line-height:1.95}",
 '#mdmAboutBox h3{font-family:Vazirmatn,system-ui,sans-serif;color:#B4181F;margin:0 0 2px;font-size:20px;line-height:1.5}',
 '#mdmAboutBox .mdmSub{color:#6B5F52;font-size:13px;margin-bottom:10px}',
 '#mdmAboutBox h4{font-family:Vazirmatn,system-ui,sans-serif;color:#96480A;font-size:15.5px;margin:16px 0 6px}',
 '#mdmAboutBox p{margin:0 0 8px}',
 '#mdmAboutBox ul{margin:0;padding-inline-start:18px}',
 '#mdmAboutBox li{margin-bottom:6px}',
 '#mdmAboutBox ol{margin:0;padding-inline-start:22px;list-style-type:arabic-indic}',
 '#mdmAboutBox ol li{margin-bottom:7px}',
 '#mdmAboutClose{position:sticky;top:0;float:left;background:#FBF4E6;border:1px solid #D2C3A6;color:#96480A;border-radius:999px;width:32px;height:32px;font-size:17px;font-weight:700;line-height:1;cursor:pointer;z-index:2}',
 '#mdmAboutBox .mdmCard{background:#FBF4E6;border:1px solid #D2C3A6;border-radius:14px;padding:12px 14px;margin-top:8px}',
 'header[data-mdm-hdr]{display:flex!important;align-items:center!important;gap:8px!important;min-width:0!important;box-sizing:border-box!important}',
 'header[data-mdm-hdr] #ttl,#mdmBarT{flex:1 1 0%!important;width:auto!important;min-width:0!important;max-width:none!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important}',
 '#mmBack,#mdmAboutBtn,header[data-mdm-hdr] #back,header[data-mdm-hdr] #home{flex:0 0 auto!important;white-space:nowrap!important}',
 '#mdmAboutBtn span:last-child{display:none!important}',
 '@media(max-width:430px){#mdmAboutBtn{padding:6px 8px!important;font-size:11px!important;gap:3px!important}header[data-mdm-hdr]{padding:8px 8px!important;gap:5px!important;justify-content:flex-start!important}header[data-mdm-hdr] #ttl{font-size:13.5px!important}#mdmAboutBtn span:last-child{display:none!important}}',
 '@media(max-width:350px){#mdmAboutBtn span:last-child{display:none!important}}'
 ].join('');
 document.head.appendChild(s);
 }
 function openAbout(a){
 if(document.getElementById('mdmAboutOv'))return;
 var ov=document.createElement('div');ov.id='mdmAboutOv';
 var box=document.createElement('div');box.id='mdmAboutBox';
 var h='<button id="mdmAboutClose" type="button" aria-label="قفل"><span data-mdm-ic="x"></span></button>'+
 '<h3>'+ABOUT_LBL+(a.t&&a.t!==ABOUT_LBL?': '+a.t:'')+'</h3><div class="mdmSub">الوصف متاح في أي وقت من الزرار ده</div>'+
 '<h4>القسم ده بيعمل إيه</h4><p>'+a.what+'</p>'+
 '<h4>بتذاكر فيه إيه</h4><div class="mdmCard"><ul>';
 for(var i=0;i<a.study.length;i++)h+='<li>'+a.study[i]+'</li>';
 h+='</ul></div><h4>ترتيب اللي المفروض تعمله</h4><div class="mdmCard"><ol>';
 for(var j=0;j<a.order.length;j++)h+='<li>'+a.order[j]+'</li>';
 h+='</ol></div>';
 box.innerHTML=h;
 ov.appendChild(box);
 ov.addEventListener('click',function(e){if(e.target===ov)ov.remove();});
 document.body.appendChild(ov);
 var c=document.getElementById('mdmAboutClose');
 if(c)c.addEventListener('click',function(){ov.remove();});
 }
 // مفيش أي زر عائم: «عن القسم» والرجوع بيتحطوا جوه صف الهيدر.
 // لو التطبيق مالوش هيدر، بنبني شريط أحمر ثابت في أول الصفحة.
 var BAR_ID='mdmBar', BAR_T='mdmBarT', BACK_ID='mmBack';
 function styleChip(el){
 el.dataset.mdmSolid='1';
 el.style.cssText='position:static;left:auto;right:auto;top:auto;bottom:auto;z-index:auto;display:inline-flex;align-items:center;gap:5px;'
 +'font-family:inherit;font-size:12.5px;font-weight:700;line-height:1.2;border:1px solid currentColor;background:transparent;color:inherit;'
 +'border-radius:999px;padding:6px 11px;text-decoration:none;white-space:nowrap;flex:0 0 auto;box-shadow:none;margin:0';
 el.style.setProperty('color','#FFF6E9','important');
 el.style.setProperty('border-color','rgba(255,246,233,.55)','important');
 el.style.setProperty('background','rgba(255,255,255,.10)','important');
 }
 var TABMAP={'الأكاديمية':'المنهج','الدروس':'المنهج','الكليات':'المنهج','المناهج':'المنهج','تمارين':'التمارين','اختبار':'القياس','التقييم':'القياس','قياس':'القياس','المعلم':'المساعد','المدرّس':'المساعد','أنا':'حسابي','حسابى':'حسابي','تقدمي':'حسابي','تقدّمي':'حسابي'};
 function normTabs(){
 var cands=document.querySelectorAll('nav,.tabbar,.tabs,.bottom-nav,.bnav,#tabbar');
 var best=null,bd=1e9;
 Array.prototype.forEach.call(cands,function(n){
 if(n.closest('header,.header,.topbar,.appbar'))return;
 var r=n.getBoundingClientRect();
 if(r.height<40||r.height>120||r.width<200)return;
 var d=Math.abs(window.innerHeight-r.bottom);
 if(d<bd){bd=d;best=n;}
 });
 if(!best)return;
 if(best.dataset.mdmTabs!=='1')best.dataset.mdmTabs='1';
 Array.prototype.forEach.call(best.querySelectorAll('a,button'),function(t){
 var w=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null,false),n;
 while((n=w.nextNode())){
 var s=(n.nodeValue||'').trim();
 if(!s||s.length>12)continue;
 var key=s.replace(/[^\u0600-\u06FF\s]/g,'').trim();
 if(TABMAP[key]&&n.nodeValue.indexOf(TABMAP[key])<0){ n.nodeValue=n.nodeValue.replace(key,TABMAP[key]); }
 }
 });
 }
 function place(){
 var sl=slug();var a=window.__MDM_ABOUT&&window.__MDM_ABOUT[sl];
 if(!document.body)return;
 var hasAbout=!!a;
 if(!a) a={t:((document.title||'').trim()||'القسم')};
 css();
 var btn=document.getElementById(BTN_ID);
 if(!btn){
 btn=document.createElement('button');btn.id=BTN_ID;btn.type='button';
 btn.innerHTML='<span aria-hidden="true">\u24d8</span><span>'+ABOUT_LBL+'</span>';
 btn.addEventListener('click',function(){openAbout(a);});
 btn.setAttribute('aria-label',ABOUT_LBL);
 }
 var back=document.getElementById(BACK_ID);
 if(!back){back=document.createElement('a');back.id=BACK_ID;back.href='../../index.html';back.textContent='رجوع';}
 var hdr=document.querySelector('header,.header,.topbar,.appbar,#hdr,#topbar');
 var hasHdr=!!(hdr&&hdr.parentNode&&hdr.offsetHeight>0&&hdr.id!==BAR_ID);
 /* لو التطبيق عنده زرار رجوع بتاعه، مش بنحط زرار تاني جنبه */
 var ownBack=hasHdr?hdr.querySelector('#back,[aria-label="رجوع"],.back,[data-back]'):null;
 /* اسم الزرار = اسم الوجهة: ناخد عنوان الهيدر نفسه */
 try{
 var _tEl=hasHdr?hdr.querySelector('#ttl,.title,.ttl,h1,h2'):null;
 var _tv=_tEl?((_tEl.textContent||'').replace(/\s+/g,' ').trim()):'';
 if(_tv&&_tv.length<=24){ABOUT_LBL=_tv;var _sp=btn.querySelectorAll('span');if(_sp.length>1)_sp[1].textContent=_tv;}
 }catch(e){}
 var target=hasHdr?hdr:document.getElementById(BAR_ID);
 if(target&&btn.parentNode===target&&back.parentNode===target){
 try{
 if(target&&!document.getElementById('mdmBarTtl')){
 var _t2=(target.innerText||'').replace(/\s+/g,' ');
 var _b2=(back.innerText||'').trim(), _a3=(btn.innerText||'').trim();
 if(_b2)_t2=_t2.split(_b2).join(' '); if(_a3)_t2=_t2.split(_a3).join(' ');
 _t2=_t2.replace(/[\u2192\u24d8]/g,'').replace(/مِضمار/g,' ').replace(/\s+/g,' ').trim();
 if(!_t2){
 var _tt2=(a&&a.t)||((document.title||'').trim())||'القسم';
 var _s2=document.createElement('span');_s2.id='mdmBarTtl';_s2.textContent=_tt2;
 _s2.style.setProperty('flex','1','important');_s2.style.setProperty('font-weight','700','important');
 _s2.style.setProperty('font-size','17px','important');_s2.style.setProperty('color','#fff','important');
 _s2.style.setProperty('text-align','center','important');_s2.style.setProperty('overflow','hidden','important');
 _s2.style.setProperty('text-overflow','ellipsis','important');_s2.style.setProperty('white-space','nowrap','important');
 if(back.nextSibling)target.insertBefore(_s2,back.nextSibling);else target.appendChild(_s2);
 }
 }
 }catch(e){}
 return;
 }
 styleChip(back);styleChip(btn);
 try{
 if(target&&!document.getElementById('mdmBarTtl')){
 var _t=(target.innerText||'').replace(/\s+/g,' ');
 var _b=(back.innerText||'').trim(), _a2=(btn.innerText||'').trim();
 if(_b)_t=_t.split(_b).join(' '); if(_a2)_t=_t.split(_a2).join(' ');
 _t=_t.replace(/[\u2192\u24d8]/g,'').replace(/مِضمار/g,' ').replace(/\s+/g,' ').trim();
 if(!_t){
 var _tt=(a&&a.t)||((document.title||'').trim())||'القسم';
 var _sp=document.createElement('span');_sp.id='mdmBarTtl';_sp.textContent=_tt;
 _sp.style.setProperty('flex','1','important');_sp.style.setProperty('font-weight','700','important');
 _sp.style.setProperty('font-size','17px','important');_sp.style.setProperty('color','#fff','important');
 _sp.style.setProperty('text-align','center','important');_sp.style.setProperty('overflow','hidden','important');
 _sp.style.setProperty('text-overflow','ellipsis','important');_sp.style.setProperty('white-space','nowrap','important');
 if(back.nextSibling)target.insertBefore(_sp,back.nextSibling);else target.appendChild(_sp);
 }
 }
 }catch(e){}

 if(hasHdr){
 if(hdr.dataset.mdmHdr!=='1'){
 hdr.dataset.mdmHdr='1';hdr.dataset.mdmSolid='1';
 hdr.style.setProperty('background','#B3261E','important');
 hdr.style.setProperty('background-image','none','important');
 hdr.style.setProperty('color','#fff','important');
 hdr.style.setProperty('min-height','56px','important');
 hdr.style.setProperty('height','56px','important');
 hdr.style.setProperty('max-height','56px','important');
 hdr.style.setProperty('overflow','hidden','important');
 hdr.style.setProperty('box-sizing','border-box','important');
 hdr.style.setProperty('display','flex','important');
 hdr.style.setProperty('align-items','center','important');
 hdr.style.setProperty('gap','8px','important');
 hdr.style.setProperty('padding','8px 12px','important');
 hdr.style.setProperty('font-family','var(--ar-font, Cairo, system-ui, sans-serif)','important');
 hdr.style.setProperty('border-radius','0','important');
 hdr.style.setProperty('box-shadow','none','important');
 var lg0=hdr.querySelector('.logo');if(lg0)lg0.style.setProperty('display','none','important');
 Array.prototype.forEach.call(hdr.querySelectorAll('*'),function(x){
 if(x.dataset&&x.dataset.mdmSolid)return;
 try{ x.style.setProperty('margin-top','0','important'); x.style.setProperty('margin-bottom','0','important'); x.style.setProperty('line-height','1.25','important'); }catch(e){}
 x.style.setProperty('color','#fff','important');
 x.style.setProperty('fill','#fff','important');
 x.style.setProperty('-webkit-text-fill-color','#fff','important');
 x.style.setProperty('font-family','var(--ar-font, Cairo, system-ui, sans-serif)','important');
 });
 }
 var bar0=document.getElementById(BAR_ID);if(bar0&&bar0.parentNode)bar0.parentNode.removeChild(bar0);
 if(ownBack){if(back.parentNode)back.parentNode.removeChild(back);}
 else if(back.parentNode!==hdr)hdr.insertBefore(back,hdr.firstChild);
 if(hasAbout&&btn.parentNode!==hdr)hdr.appendChild(btn);
 }else{
 var bar=document.getElementById(BAR_ID);
 if(!bar){bar=document.createElement('div');bar.id=BAR_ID;document.body.insertBefore(bar,document.body.firstChild);}
 bar.dataset.mdmSolid='1';
 bar.style.setProperty('background','#B3261E','important');
 bar.style.setProperty('background-image','none','important');
 bar.style.setProperty('color','#FFF6E9','important');
 if(back.parentNode!==bar)bar.appendChild(back);
 var t=document.getElementById(BAR_T);
 if(!t){t=document.createElement('span');t.id=BAR_T;bar.appendChild(t);}
 t.dataset.mdmSolid='1';
 t.style.setProperty('color','#FFF6E9','important');
 if((t.textContent||'')!==a.t)t.textContent=a.t;
 if(hasAbout&&btn.parentNode!==bar)bar.appendChild(btn);
 }
 }
 try{rep(place);}catch(e){}
 /* ===== شاشة «الصفحة مش موجودة» موحّدة بدل رسائل الخطأ ===== */
 var ERR_RE=/(حدث خطأ في العرض|^غير موجود|^مش موجود|الدرس غير موجود|المصطلح غير موجود|الصفحة اللي بتدور عليها مش موجودة|^الدرس$)/;
 function notFound(){
 var box=document.getElementById('app')||document.body;
 if(!box||box.querySelector('.mdmNF'))return;
 var t=(box.innerText||'').replace(/\s+/g,' ').trim();
 if(!t||t.length>220||!ERR_RE.test(t))return;
 box.innerHTML='';
 try{
 if(sessionStorage.getItem('mdmNF')!=='1'){ sessionStorage.setItem('mdmNF','1'); location.replace('../../index.html'); return; }
 }catch(e){}
 }
 try{rep(notFound);}catch(e){}
 /* ===== زرار التأكيد في الحوارات: ممتلئ بلون واضح ===== */
 function dedupeTitle(){
 try{
 var hdr=document.querySelector('#topTitle, header .title, header h1, .topbar .title, .appbar .title, #hdr .title');
 if(!hdr||hdr.dataset.mdmT)return;
 var h1=document.querySelector('main h1, #view h1, #app h1, h1');
 if(!h1||h1===hdr)return;
 var a=(hdr.innerText||'').replace(/\s+/g,' ').trim(), b=(h1.innerText||'').replace(/\s+/g,' ').trim();
 if(!a||!b)return;
 if(a===b||b.indexOf(a)===0||a.indexOf(b)===0){ hdr.style.setProperty('visibility','hidden','important'); hdr.dataset.mdmT='1'; }
 }catch(e){}
 }
 function fixWordZero(){
 return;
 try{
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false),n;
 while((n=w.nextNode())){
 var t=(n.nodeValue||'').trim();
 if(t!=='صفر'&&t!=='صفر٪'&&t!=='صفر%')continue;
 var p=n.parentNode;
 if(!p||p.closest&&p.closest('svg,script,style,.en,[dir="ltr"]'))continue;
 if((parseFloat(getComputedStyle(p).fontSize)||0)>=15)continue;
 n.nodeValue=(t.indexOf('٪')>0)?'0٪':(t.indexOf('%')>0?'0%':'0');
 }
 }catch(e){}
 }
 function fixZeros(){
 try{
 var els=document.querySelectorAll('body *'), n=0;
 for(var i=0;i<els.length&&n<4;i++){
 var el=els[i];
 if(el.children.length||el.dataset.mdmZ)continue;
 var t=(el.textContent||'').trim();
 if(!/^0(٪|%)?$/.test(t))continue;
 if(el.closest('svg')||el.closest('.noz'))continue;
 var fs=parseFloat(getComputedStyle(el).fontSize)||0;
 if(fs<15)continue;
 el.dataset.mdmZ='1';
 /* الأرقام تفضل أرقام */
 n++;
 }
 }catch(e){}
 }
 function fixCta(){
 var list=document.querySelectorAll('#dok,.dlgbox .btn:not(.ghost),dialog .btn:not(.ghost),dialog button:not([disabled]):not(.ghost)');
 for(var i=0;i<list.length;i++){
 var b=list[i];
 if(/إلغاء|إغلاق|تراجع/.test(b.textContent||''))continue;
 b.style.setProperty('background','#B4181F','important');
 b.style.setProperty('color','#FBF4E6','important');
 b.style.setProperty('border','0','important');
 b.style.setProperty('border-radius','12px','important');
 b.style.setProperty('padding','12px 22px','important');
 b.style.setProperty('font-weight','700','important');
 b.style.setProperty('font-size','16px','important');
 b.style.setProperty('display','block','important');
 b.style.setProperty('width','100%','important');
 b.dataset.mdmSolid='1';
 }
 }
 function fixDeadButtons(){
 try{
 var bs=document.querySelectorAll('button,.btn,[role=button]');
 for(var i=0;i<bs.length;i++){
 var b=bs[i];
 var t=(b.textContent||'').replace(/\s+/g,' ').trim();
 if(!t||t.length>18)continue;
 if(b.offsetWidth<40)continue;
 var cs=getComputedStyle(b);
 if(cs.display==='none'||cs.visibility==='hidden')continue;
 var m=(cs.backgroundColor||'').match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
 if(!m)continue;
 var r=+m[1],g=+m[2],bl=+m[3];
 if(!(r>235&&g>225&&bl>195))continue;
 b.style.setProperty('background','#e0762f','important');
 b.style.setProperty('color','#fff6e9','important');
 b.style.setProperty('border','0','important');
 b.style.setProperty('border-radius','12px','important');
 b.style.setProperty('padding','12px 22px','important');
 b.style.setProperty('font-weight','700','important');
 }
 }catch(e){}
 }
 try{rep(function(){fixCta();fixZeros();dedupeTitle();fixWordZero();fixDeadButtons();});}catch(e){}


 if(document.readyState!=='loading')place();else document.addEventListener('DOMContentLoaded',place);
 [0,600,1800].forEach(function(t){setTimeout(function(){try{normTabs();}catch(e){}},t);});
 window.addEventListener('load',place);
 [300,900,2000].forEach(function(t){setTimeout(place,t);});
})();

/* ===== رجوع آمن: لو مفيش سجل تنقّل، ارجع للشل بدل ما الصفحة تبقى about:blank ===== */
(function(){
 try{
 if(window.__mdmBackFix) return; window.__mdmBackFix=1;
 var orig=history.back;
 history.back=function(){
 if(history.length<=1){ try{ location.replace('../../index.html'); }catch(e){} return; }
 return orig.apply(history,arguments);
 };
 }catch(e){}
})();

/* PHASE 5: every tappable control gets a >=40px hit area */
(function(){
 function ctl(e){
 var t=e.tagName;
 if(t==='BUTTON'||t==='SELECT')return true;
 if(t==='INPUT')return (e.type!=='hidden');
 if(e.getAttribute&&e.getAttribute('role')==='button')return true;
 if(e.hasAttribute&&e.hasAttribute('onclick'))return true;
 if(t==='A'){var h=e.getAttribute('href');return !!h&&h!=='#';}
 return false;
 }
 function fix(){
 var els=document.querySelectorAll('a,button,input,select,[role=button],[onclick]');
 for(var i=0;i<els.length;i++){
 var e=els[i],r=e.getBoundingClientRect();
 if(!r.width||!r.height)continue;
 if(!ctl(e))continue;
 if(e.closest('[data-mdm-tabs]'))continue;
 var tp=(e.type||'').toLowerCase();
 if(tp==='checkbox'||tp==='radio'){
 var p=e.parentElement;
 if(p&&!p.__mdmTapWrap){
 p.__mdmTapWrap=1;
 p.style.minHeight='40px';
 var pd=getComputedStyle(p).display;
 if(pd==='inline'||pd==='inline-block'){p.style.display='inline-flex';p.style.alignItems='center';}
 p.style.cursor='pointer';
 p.addEventListener('click',function(ev){var t=ev.target;if(t===e)return;if(t.closest&&t.closest('a,button,input,select,textarea'))return;e.click();});
 }
 continue;
 }
 if(r.height<40){
 e.style.boxSizing='border-box';
 e.style.minHeight='40px';
 var cs=getComputedStyle(e);
 if(cs.display==='inline'||cs.display==='inline-block'||cs.display==='block'){
 e.style.display='inline-flex';e.style.alignItems='center';e.style.justifyContent='center';
 }
 }
 if(r.width<40&&((e.textContent||'').trim().length<=4)){
 e.style.boxSizing='border-box';
 e.style.minWidth='40px';
 var c2=getComputedStyle(e);
 if(c2.display==='inline'||c2.display==='inline-block'){e.style.display='inline-flex';e.style.alignItems='center';e.style.justifyContent='center';}
 }
 }
 }
 function run(){try{fix();}catch(err){}}
 if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
 window.addEventListener('load',run);
 [300,900,2000,3500].forEach(function(t){setTimeout(run,t);});
 try{new MutationObserver(function(){run();}).observe(document.body,{childList:true,subtree:true});}catch(err){}
})();

/* PHASE 5b: short pages centre their content instead of leaving a dead band */
(function(){
 function centre(){
 try{
 if(document.body.__mdmCentred)return;
 var vh=window.innerHeight||844;
 if(document.documentElement.scrollHeight>vh+8)return;
 var main=document.querySelector('[data-mdm-tabs]')?(document.querySelector('[data-mdm-tabs]').parentElement):document.body;
 var kids=[].filter.call(main.children,function(c){var r=c.getBoundingClientRect();return r.height>40&&r.width>0;});
 if(kids.length!==1)return;
 var k=kids[0];
 if(k.getBoundingClientRect().height>vh*0.82)return;
 k.style.minHeight='calc(100vh - 96px)';
 k.style.display='flex';
 k.style.flexDirection='column';
 k.style.justifyContent='center';
 document.body.__mdmCentred=1;
 }catch(e){}
 }
 window.addEventListener('load',function(){setTimeout(centre,600);});
 [900,2200,3600].forEach(function(t){setTimeout(centre,t);});
})();

