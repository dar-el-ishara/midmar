// ===== أدوات مشتركة =====
function $(s,r){return (r||document).querySelector(s)}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var ST={get:function(k,d){try{var v=localStorage.getItem("bio_"+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem("bio_"+k,JSON.stringify(v))}catch(e){}}};
function nf(x,d){if(!isFinite(x))return "—";return (Math.round(x*Math.pow(10,d==null?3:d))/Math.pow(10,d==null?3:d)).toString()}
// ===== رسم هيكل عظمي توضيحي (تخطيطي وليس قياسيا) =====
// p: lean (ميل الجذع°), nT (زاوية فخذ القريب عن الرأسي، موجبة للأمام), nK (ثني ركبة القريب), fT, fK (البعيد), arm
function drawFigure(cv,p){
 if(!cv||!cv.getContext)return; var c=cv.getContext("2d"); if(!c)return; var W=cv.width,H=cv.height;c.clearRect(0,0,W,H);
 var dark=document.body.classList.contains("dark");
 var red="#ef5350",org="#ff9800",far=dark?"#a03a3a":"#b45a5a",gnd="#777",jnt="#1b2340";
 var L=H*0.22,S=H*0.22,T=H*0.30,px=W*0.45,py=H*0.50;
 function d(a){return a*Math.PI/180}
 function joint(x,y){c.fillStyle=jnt;c.beginPath();c.arc(x,y,3,0,7);c.fill()}
 function foot(x,y,ang,col){var ex=x+H*0.058*Math.cos(d(ang)),ey=y+H*0.012*Math.sin(d(ang));c.strokeStyle=col;c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.stroke()}
 function leg(th,kn,col){
  var kx=px+L*Math.sin(d(th)),ky=py+L*Math.cos(d(th)),sa=th-kn;
  var fx=kx+S*Math.sin(d(sa)),fy=ky+S*Math.cos(d(sa));
  c.strokeStyle=col;c.lineWidth=7;c.lineCap="round";
  c.beginPath();c.moveTo(px,py);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke();
  joint(kx,ky);foot(fx,fy,sa,col);
  return [kx,ky,fx,fy];
 }
 leg(p.fT,p.fK,far);
 var n=leg(p.nT,p.nK,red);
 var tx=px+T*Math.sin(d(p.lean)),ty=py-T*Math.cos(d(p.lean));
 var ca=Math.cos(d(p.lean)),sa2=Math.sin(d(p.lean)),hw=H*0.032,sw=H*0.052;
 c.fillStyle=red;c.beginPath();
 c.moveTo(px+ca*hw,py-sa2*hw);
 c.lineTo(tx+ca*sw,ty-sa2*sw);
 c.lineTo(tx-ca*sw,ty+sa2*sw);
 c.lineTo(px-ca*hw,py+sa2*hw);
 c.closePath();c.fill();
 joint(px,py);
 var hcx=tx+H*0.075*Math.sin(d(p.lean)),hcy=ty-H*0.075*Math.cos(d(p.lean));
 c.strokeStyle=red;c.lineWidth=6;c.beginPath();c.moveTo(tx,ty);c.lineTo(hcx,hcy);c.stroke();
 c.fillStyle=red;c.beginPath();c.arc(hcx,hcy,H*0.052,0,7);c.fill();
 var ar=p.arm==null?-p.nT:p.arm;
 var sx=tx,sy=ty+H*0.02;
 var ex=sx+H*0.15*Math.sin(d(ar)),ey=sy+H*0.15*Math.cos(d(ar));
 c.strokeStyle=org;c.lineWidth=6;c.lineCap="round";c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.lineTo(ex+H*0.1*Math.sin(d(ar+55)),ey+H*0.1*Math.cos(d(ar+55)));c.stroke();
 joint(sx,sy);
 c.fillStyle="rgba(0,0,0,.26)";c.beginPath();c.ellipse(n[2],py+L+S+3,H*0.1,H*0.02,0,0,7);c.fill();
 c.strokeStyle=gnd;c.lineWidth=3;c.beginPath();c.moveTo(10,py+L+S+5);c.lineTo(W-10,py+L+S+5);c.stroke();
 c.fillStyle=dark?"#9fb0d0":"#51607f";c.font="12px sans-serif";c.textAlign="right";c.fillText("اتجاه الحركة ←",W-12,20);
}
var PHASES={
 run:[["الملامسة الأولى","Initial contact",{lean:8,nT:25,nK:20,fT:-25,fK:70},"القدم تلامس الأرض أمام مركز الثقل تقريبا؛ بداية امتصاص الطاقة."],
  ["منتصف الارتكاز","Midstance",{lean:8,nT:0,nK:40,fT:45,fK:100},"أقصى ثني للركبة والكاحل في الارتكاز، الرجل التانية تمر للأمام."],
  ["الدفع وترك الأرض","Toe-off",{lean:8,nT:-25,nK:15,fT:50,fK:90},"بسط الفخذ والركبة والكاحل لتوليد الدفع."],
  ["الطيران","Float",{lean:8,nT:-10,nK:100,fT:35,fK:45},"لا قدم على الأرض؛ تتراجع العقبان نحو الحوض."],
  ["منتصف التأرجح","Mid swing",{lean:8,nT:30,nK:100,fT:-15,fK:20},"الرجل الحرة تتحرك للأمام بركبة مثنية."],
  ["نهاية التأرجح","Terminal swing",{lean:8,nT:30,nK:30,fT:0,fK:40},"تمد الرجل استعدادا للملامسة التالية."]],
 jump:[["الوقوف","Standing",{lean:0,nT:0,nK:0,fT:0,fK:0,arm:0},"بداية من الثبات."],
  ["الانحناء السريع","Countermovement",{lean:30,nT:40,nK:80,fT:40,fK:80,arm:-60},"ثني الكاحل والركبة والفخذ مع تأرجح الذراعين للخلف (انقباض لامركزي)."],
  ["الدفع","Push-off",{lean:12,nT:5,nK:10,fT:5,fK:10,arm:70},"بسط المفاصل الثلاثة بسرعة، الذراعان للأعلى."],
  ["الطيران","Flight",{lean:0,nT:0,nK:25,fT:0,fK:25,arm:60},"لا يمكن تغيير مسار مركز الثقل في الهواء."],
  ["ملامسة الهبوط","Landing contact",{lean:15,nT:10,nK:25,fT:10,fK:25,arm:20},"أول ملامسة؛ الكعب والمقدمة، ركبة شبه مفرودة."],
  ["أقصى امتصاص","Peak absorption",{lean:35,nT:55,nK:90,fT:55,fK:90,arm:-20},"ثني أكبر لإطالة زمن التوقف وتقليل القوة."],
  ["الثبات","Stabilization",{lean:10,nT:10,nK:20,fT:10,fK:20,arm:0},"اتزان كامل بعد الهبوط."]],
 cod:[["الاقتراب","Approach",{lean:10,nT:20,nK:40,fT:-20,fK:60},"جري بسرعة ثابتة."],
  ["الكبح","Braking",{lean:-5,nT:35,nK:35,fT:-5,fK:60},"خطوات أقصر، مركز ثقل منخفض، جذع للخلف قليلا."],
  ["غرس القدم","Plant",{lean:15,nT:25,nK:60,fT:10,fK:70},"القدم خارج مسقط الجسم؛ انقباض لامركزي كبير."],
  ["الدفع","Push-off",{lean:22,nT:-10,nK:20,fT:40,fK:90},"دفع بالاتجاه الجديد."],
  ["إعادة التسارع","Re-acceleration",{lean:20,nT:-20,nK:15,fT:30,fK:90},"ميل أمامي وخطوات تسارع."]],
 kick:[["الاقتراب","Approach",{lean:5,nT:25,nK:40,fT:-20,fK:60},"خطوة أخيرة أطول."],
  ["غرس الرجل الداعمة","Plant support foot",{lean:-5,nT:5,nK:25,fT:-35,fK:50},"الرجل الداعمة بجانب الكرة، والركبة مرنة."],
  ["الأرجحة الخلفية","Backswing",{lean:-8,nT:5,nK:25,fT:-40,fK:100},"بسط الفخذ وثني الركبة الشديد."],
  ["تقدم الفخذ","Thigh forward",{lean:0,nT:5,nK:25,fT:-5,fK:100},"الفخذ تتقدم والركبة لا تزال مثنية."],
  ["الاصطدام","Ball contact",{lean:-5,nT:5,nK:25,fT:30,fK:15},"بسط الركبة السريع، تثبيت الكاحل."],
  ["المتابعة","Follow-through",{lean:5,nT:5,nK:25,fT:65,fK:40},"استمرار الحركة بعد الاصطدام."]]
};
// ===== مختبر القياسات =====
var CALCS=[
 {id:"angle",t:"زاوية بين ثلاث نقاط",f:"θ = arccos[(BA·BC)/(|BA||BC|)]  ،  النقطة B هي رأس الزاوية",u:"درجة (°)",fields:[["ax","A x"],["ay","A y"],["bx","B x (الرأس)"],["by","B y (الرأس)"],["cx","C x"],["cy","C y"]],ex:{ax:0,ay:10,bx:0,by:0,cx:10,cy:0},exnote:"A=(0,10)، B=(0,0)، C=(10,0): زاوية قائمة 90°.",fn:function(v){var ux=v.ax-v.bx,uy=v.ay-v.by,wx=v.cx-v.bx,wy=v.cy-v.by;var m=Math.hypot(ux,uy)*Math.hypot(wx,wy);if(!m)return "نقطتان متطابقتان";var a=Math.acos(Math.max(-1,Math.min(1,(ux*wx+uy*wy)/m)))*180/Math.PI;return nf(a,2)+" °"}},
 {id:"speed",t:"السرعة من المسافة والزمن",f:"v = Δx / Δt",u:"م/ث (وكم/س)",fields:[["d","المسافة (م)"],["t","الزمن (ث)"]],ex:{d:20,t:3},exnote:"20 م في 3 ث = 6٫67 م/ث = 24 كم/س.",fn:function(v){if(!v.t)return "الزمن لا يساوي صفرا";var s=v.d/v.t;return nf(s,3)+" م/ث = "+nf(s*3.6,2)+" كم/س"}},
 {id:"frames",t:"الزمن من عدد الإطارات",f:"t = N / fps",u:"ثانية",fields:[["n","عدد الإطارات"],["fps","معدل الإطارات (fps)"]],ex:{n:45,fps:30},exnote:"45 إطارا عند 30 إطار/ث = 1٫5 ث.",fn:function(v){if(!v.fps)return "fps لا يساوي صفرا";return nf(v.n/v.fps,4)+" ث"}},
 {id:"acc",t:"التسارع من تغير السرعة",f:"a = (v₂ − v₁) / Δt",u:"م/ث²",fields:[["v1","السرعة الابتدائية (م/ث)"],["v2","السرعة النهائية (م/ث)"],["t","الزمن (ث)"]],ex:{v1:0,v2:6.67,t:3},exnote:"من 0 إلى 6٫67 م/ث في 3 ث: 2٫22 م/ث².",fn:function(v){if(!v.t)return "الزمن لا يساوي صفرا";return nf((v.v2-v.v1)/v.t,3)+" م/ث²"}},
 {id:"force",t:"القوة (قانون نيوتن الثاني)",f:"F = m · a",u:"نيوتن (N)",fields:[["m","الكتلة (كجم)"],["a","التسارع (م/ث²)"]],ex:{m:70,a:3},exnote:"70 كجم × 3 م/ث² = 210 N.",fn:function(v){return nf(v.m*v.a,2)+" N"}},
 {id:"torque",t:"العزم",f:"τ = F · d · sin θ",u:"N·m",fields:[["F","القوة (N)"],["d","ذراع العزم (م)"],["th","الزاوية θ (°)"]],ex:{F:300,d:0.05,th:90},exnote:"300 N × 0٫05 م × sin90° = 15 N·m.",fn:function(v){return nf(v.F*v.d*Math.sin(v.th*Math.PI/180),3)+" N·m"}},
 {id:"work",t:"الشغل",f:"W = F · d · cos θ",u:"جول (J)",fields:[["F","القوة (N)"],["d","الإزاحة (م)"],["th","الزاوية بين القوة والإزاحة (°)"]],ex:{F:200,d:3,th:0},exnote:"200 N على 3 م في نفس الاتجاه = 600 J.",fn:function(v){return nf(v.F*v.d*Math.cos(v.th*Math.PI/180),3)+" J"}},
 {id:"power",t:"القدرة الميكانيكية",f:"P = W / t",u:"واط (W)",fields:[["W","الشغل (J)"],["t","الزمن (ث)"]],ex:{W:600,t:0.3},exnote:"600 J في 0٫3 ث = 2000 W.",fn:function(v){if(!v.t)return "الزمن لا يساوي صفرا";return nf(v.W/v.t,2)+" W"}},
 {id:"ke",t:"الطاقة الحركية والزخم",f:"KE = ½mv²  ،  p = m·v",u:"J وكجم·م/ث",fields:[["m","الكتلة (كجم)"],["v","السرعة (م/ث)"]],ex:{m:70,v:7},exnote:"70 كجم بسرعة 7 م/ث: KE=1715 J و p=490.",fn:function(v){return "KE = "+nf(0.5*v.m*v.v*v.v,2)+" J  |  p = "+nf(v.m*v.v,2)+" كجم·م/ث"}},
 {id:"jump",t:"ارتفاع القفز من سرعة الانطلاق",f:"h = v² / (2g) ، g = 9٫81",u:"متر",fields:[["v","سرعة الانطلاق (م/ث)"]],ex:{v:3},exnote:"3 م/ث: h ≈ 0٫459 م.",fn:function(v){return nf(v.v*v.v/(2*9.81),3)+" م"}},
 {id:"flight",t:"ارتفاع القفز من زمن الطيران",f:"h = g · t² / 8",u:"متر",fields:[["t","زمن الطيران (ث)"]],ex:{t:0.5},exnote:"0٫5 ث: h ≈ 0٫307 م. (يفترض الهبوط بنفس وضع الانطلاق)",fn:function(v){return nf(9.81*v.t*v.t/8,3)+" م"}},
 {id:"step",t:"السرعة من طول الخطوة والتردد",f:"v = طول الخطوة × التردد",u:"م/ث",fields:[["sl","طول الخطوة (م)"],["sf","التردد (خطوة/ث)"]],ex:{sl:1.9,sf:4.2},exnote:"1٫9 م × 4٫2 = 7٫98 م/ث.",fn:function(v){return nf(v.sl*v.sf,3)+" م/ث"}},
 {id:"fric",t:"أقصى قوة احتكاك",f:"f = μ · N",u:"نيوتن",fields:[["mu","معامل الاحتكاك μ"],["N","القوة العمودية (N)"]],ex:{mu:0.6,N:700},exnote:"0.6 × 700 = 420 N.",fn:function(v){return nf(v.mu*v.N,2)+" N"}}
];
var CONV=[["م/ث → كم/س",3.6],["كم/س → م/ث",1/3.6],["متر → قدم",3.28084],["قدم → متر",0.3048],["كجم → رطل",2.20462],["رطل → كجم",0.453592],["نيوتن → رطل-قوة",0.224809],["درجة → راديان",Math.PI/180],["راديان → درجة",180/Math.PI],["واط → حصان (ميكانيكي)",1/745.7],["جول → سعر حراري صغير (cal)",0.239006]];
// ===== مختبر الفيديو =====
var VL={ann:{},notes:[],marks:{a:null,b:null},fps:30,cal:null,tool:"none",pts:[],name:"",file:"",cap:{A:null,B:null},blobId:null};
function idb(cb){var r=indexedDB.open("biovid",1);r.onupgradeneeded=function(){r.result.createObjectStore("v")};r.onsuccess=function(){cb(r.result)};r.onerror=function(){cb(null)}}
function idbPut(k,b,done){idb(function(db){if(!db)return done&&done(false);var t=db.transaction("v","readwrite");t.objectStore("v").put(b,k);t.oncomplete=function(){done&&done(true)};t.onerror=function(){done&&done(false)}})}
function idbGet(k,done){idb(function(db){if(!db)return done(null);var q=db.transaction("v").objectStore("v").get(k);q.onsuccess=function(){done(q.result)};q.onerror=function(){done(null)}})}
function frameOf(){var v=$("#vid");return Math.round(v.currentTime*VL.fps)}
/* ربط آمن: بيدوّر بالـid في المستند، ولو العنصر لسه ما تركّبش مبيرميش استثناء
   (الاستثناء كان بيقطع توصيل أزرار الحفظ والتصدير اللي بعده). */
function bind(id,fn){try{var el=document.getElementById(id);if(!el)el=$(id);if(!el){try{console.warn("[biomech] missing:",id)}catch(e){}return false}el.onclick=fn;return true}catch(e){return false}}
/* تفويض على المستند لأزرار الحفظ والتصدير: لو الربط المباشر اتخطى لأي سبب،
   الضغط بيوصل للدالة المحفوظة من آخر رسم. */
document.addEventListener("click",function(e){
  var t=e.target&&e.target.closest?e.target.closest("#sv,#png,#save"):null;
  if(!t)return;
  var A=window.__bioAct;if(!A)return;
  if(t.id==="sv"&&A.sv){A.sv()}
  else if(t.id==="png"&&A.png){A.png()}
  else if(t.id==="save"&&A.save){A.save()}
},true);
function renderVideoLab(root){
 root.innerHTML='<h2>مختبر الفيديو وتحليل الحركة</h2>'+
'<div class="card"><h3>كيف تستخدم المختبر</h3><ol style="list-style:none;padding:0">'+['اختر ملف فيديو من جهازك؛ يبقى الملف على جهازك ولا يُرفع إلى أي مكان.','اضبط المعايرة على مسافة أو ارتفاع معلوم في الصورة حتى تصح القياسات.','حدد النقاط على المفاصل في الإطار الذي تريد قياسه.','احسب الزاوية أو السرعة، أضف ملاحظة، ثم احفظ الجلسة وصدّر التقرير.'].map(function(x,i){return '<li style="display:flex;gap:10px;margin:8px 0"><span style="color:#F07827;font-weight:700;min-width:20px">'+arNum(i+1)+'.</span><span>'+x+'</span></li>'}).join('')+'<div class="mut">قبل اختيار فيديو تظهر الأدوات جاهزة وفارغة، وهذا طبيعي.</div></div>'+'<div class="mut">أداة تعليمية: القياسات تعتمد على جودة الفيديو وزاوية الكاميرا ومعايرة المقياس. مفيش تحليل ثلاثي الأبعاد ولا قياس لقوى الأرض. الزوايا الآن يدوية بتحديد النقاط (التقدير الآلي للوضعيات غير مفعّل في هذه النسخة).</div>'+
 '<div class="card"><label>اختر فيديو من الهاتف</label><input type="file" id="vf" accept="video/*"><div class="row"><div><label>معدل الإطارات fps (حسب تصويرك)</label><input id="fps" type="number" value="'+VL.fps+'" min="1" max="240"></div><div><label>اسم الجلسة</label><input id="sname" placeholder="مثال: ركل لاعب 2012" value="'+esc(VL.name)+'"></div></div></div>'+
 '<div class="vid" id="vbox" style="aspect-ratio:16/9"><video id="vid" playsinline muted preload="auto"></video><canvas id="ov"></canvas></div>'+
 '<input type="range" id="sc" min="0" max="1000" value="0" style="margin-top:6px"><div class="mut" id="tinfo">0٫000 ث | الإطار 0</div>'+
 '<div class="row"><button class="s" id="pp">تشغيل/إيقاف</button><button class="s" id="b10m">−10 إ</button><button class="s" id="b1m">−1 إ</button><button class="s" id="b1p">+1 إ</button><button class="s" id="b10p">+10 إ</button></div>'+
 '<div class="row"><label style="flex:1">سرعة العرض<select id="rate"><option value="0.1">0٫1×</option><option value="0.25">0٫25×</option><option value="0.5">0٫5×</option><option value="1" selected>1×</option><option value="2">2×</option></select></label><button class="s" id="ma">علّم البداية</button><button class="s" id="mb">علّم النهاية</button></div>'+
 '<div class="card"><b>أدوات الرسم على الإطار الحالي</b><div id="tools" class="row"></div><div class="mut" id="thelp">اختر أداة ثم اضغط على الصورة.</div>'+
 '<div class="row"><label>اسم علامة المفصل<select id="jn"><option>كاحل</option><option>ركبة</option><option>فخذ (ورك)</option><option>كتف</option><option>مرفق</option><option>رسغ</option><option>قدم</option><option>كرة</option></select></label><label>الطول الحقيقي للمقياس (م)<input id="calv" type="number" step="0.01" value="1"></label></div>'+
 '<button class="s" id="clr">مسح رسوم هذا الإطار</button></div>'+
 '<div class="card"><b>قياسات الجلسة</b><div id="meas" class="mut"></div></div>'+
 '<div class="card"><b>مقارنة إطارين</b><div class="row"><button class="s" id="capA">احفظ الإطار الحالي كـ A</button><button class="s" id="capB">احفظ الإطار الحالي كـ B</button></div><div class="row"><img id="imgA" style="width:48%;border-radius:8px"><img id="imgB" style="width:48%;border-radius:8px"></div><div id="cmp" class="mut"></div></div>'+
 '<div class="card"><b>الملاحظات</b><textarea id="nt" rows="2" placeholder="اكتب ملاحظتك على هذا الإطار"></textarea><button class="s" id="addn">أضف ملاحظة</button><div id="nl"></div></div>'+
 '<div class="card"><b>الجلسة والتقرير</b><div class="row"><button class="b" id="save">حفظ الجلسة</button><button class="s" id="rep">إنشاء التقرير</button><button class="s" id="png">تصدير الإطار PNG</button></div><div id="sl"></div><textarea id="rt" rows="8" style="display:none"></textarea><div id="rbtn" style="display:none"><button class="s" id="cp">نسخ</button><button class="s" id="sv">حفظ كملف</button></div></div>';
 var v=$("#vid"),ov=$("#ov"),ctx=ov&&ov.getContext?ov.getContext("2d"):null;
 var toolsDef=[["none","بدون"],["line","خط/مسافة"],["angle","زاوية (3 نقاط)"],["joint","علامة مفصل"],["cal","معايرة المقياس"],["text","نص"]];
 var tw=$("#tools");toolsDef.forEach(function(t){var b=document.createElement("button");b.className="s"+(VL.tool===t[0]?" on":"");b.textContent=t[1];b.onclick=function(){VL.tool=t[0];VL.pts=[];[].forEach.call(tw.children,function(x){x.classList.remove("on")});b.classList.add("on");$("#thelp").textContent={none:"اختر أداة.",line:"اضغط نقطتين لقياس المسافة (بالبكسل، وبالمتر بعد المعايرة).",angle:"اضغط ثلاث نقاط: الأولى، ثم رأس الزاوية، ثم الثالثة.",joint:"اضغط موضع المفصل.",cal:"اضغط طرفي جسم معروف الطول في نفس مستوى الحركة، ثم أدخل طوله.",text:"اضغط موضع النص."}[t[0]]};tw.appendChild(b)});
 function key(){return frameOf()}
 function draw(){ov.width=v.videoWidth||640;ov.height=v.videoHeight||360;ctx.clearRect(0,0,ov.width,ov.height);var k=key();var list=VL.ann[k]||[];var lw=Math.max(2,ov.width/300);ctx.lineWidth=lw;ctx.font=(lw*7)+"px sans-serif";
  list.forEach(function(a){ctx.strokeStyle=a.type==="cal"?"#F07827":"#f5b942";ctx.fillStyle=ctx.strokeStyle;
   if(a.type==="line"||a.type==="cal"){ctx.beginPath();ctx.moveTo(a.p[0].x,a.p[0].y);ctx.lineTo(a.p[1].x,a.p[1].y);ctx.stroke();ctx.fillText(a.label,(a.p[0].x+a.p[1].x)/2+6,(a.p[0].y+a.p[1].y)/2-6)}
   else if(a.type==="angle"){ctx.beginPath();ctx.moveTo(a.p[0].x,a.p[0].y);ctx.lineTo(a.p[1].x,a.p[1].y);ctx.lineTo(a.p[2].x,a.p[2].y);ctx.stroke();ctx.fillText(a.label,a.p[1].x+8,a.p[1].y-8)}
   else if(a.type==="joint"){ctx.beginPath();ctx.arc(a.p[0].x,a.p[0].y,lw*3,0,7);ctx.fill();ctx.fillText(a.label,a.p[0].x+8,a.p[0].y-8)}
   else if(a.type==="text"){ctx.fillText(a.label,a.p[0].x,a.p[0].y)}});
  ctx.fillStyle="#fff";VL.pts.forEach(function(p){ctx.beginPath();ctx.arc(p.x,p.y,lw*2,0,7);ctx.fill()});
  $("#tinfo").textContent=nf(v.currentTime,3).replace(/\d/g,function(d){return "0123456789"[+d]}).replace(".","٫")+" ث | الإطار "+String(k).replace(/\d/g,function(d){return "0123456789"[+d]})+(VL.marks.a!=null?" | بداية "+nf(VL.marks.a,3):"")+(VL.marks.b!=null?" | نهاية "+nf(VL.marks.b,3):"");
  if(v.duration)$("#sc").value=Math.round(v.currentTime/v.duration*1000);meas();}
 function meas(){var rows=[];Object.keys(VL.ann).sort(function(a,b){return a-b}).forEach(function(k){VL.ann[k].forEach(function(a){rows.push("إطار "+k+": "+a.label)})});
  var s="",m=VL.marks;if(m.a!=null&&m.b!=null){var dt=Math.abs(m.b-m.a);s+="<div>الزمن بين العلامتين: <b>"+nf(dt,3)+" ث</b> ("+nf(dt*VL.fps,1)+" إطار)</div>";if(VL.cal){s+="<div class='mut'>المعايرة: "+nf(VL.cal.mpp*1000,3)+" مم/بكسل</div>"}}
  $("#meas").innerHTML=s+(rows.length?rows.map(esc).join("<br>"):"مفيش قياسات بعد")}
 function add(a){var k=key();(VL.ann[k]=VL.ann[k]||[]).push(a);VL.pts=[];draw()}
 function pt(e){var r=ov.getBoundingClientRect();var t=e.touches?e.touches[0]||e.changedTouches[0]:e;return {x:(t.clientX-r.left)/r.width*ov.width,y:(t.clientY-r.top)/r.height*ov.height}}
 ov.addEventListener("click",function(e){if(VL.tool==="none"||!v.videoWidth)return;var p=pt(e);VL.pts.push(p);var t=VL.tool;
  if(t==="line"&&VL.pts.length===2){var px=Math.hypot(VL.pts[0].x-VL.pts[1].x,VL.pts[0].y-VL.pts[1].y);var lb=nf(px,1)+" px";if(VL.cal)lb+=" = "+nf(px*VL.cal.mpp,3)+" م";add({type:"line",p:VL.pts.slice(),label:lb})}
  else if(t==="cal"&&VL.pts.length===2){var pxx=Math.hypot(VL.pts[0].x-VL.pts[1].x,VL.pts[0].y-VL.pts[1].y);var real=parseFloat($("#calv").value);if(pxx>0&&real>0){VL.cal={mpp:real/pxx,real:real};add({type:"cal",p:VL.pts.slice(),label:"معايرة "+real+" م"})}else VL.pts=[]}
  else if(t==="angle"&&VL.pts.length===3){var A=VL.pts[0],B=VL.pts[1],C=VL.pts[2];var ux=A.x-B.x,uy=A.y-B.y,wx=C.x-B.x,wy=C.y-B.y;var ang=Math.acos(Math.max(-1,Math.min(1,(ux*wx+uy*wy)/(Math.hypot(ux,uy)*Math.hypot(wx,wy)))))*180/Math.PI;add({type:"angle",p:VL.pts.slice(),label:nf(ang,1)+"°",val:ang})}
  else if(t==="joint"){add({type:"joint",p:[p],label:$("#jn").value})}
  else if(t==="text"){var tx=prompt("النص:");if(tx)add({type:"text",p:[p],label:tx});else VL.pts=[]}
  else draw()});
 function seek(t){v.currentTime=Math.max(0,Math.min(v.duration||0,t))}
 function step(n){v.pause();seek((frameOf()+n)/VL.fps+0.0001)}
 v.onseeked=draw;v.ontimeupdate=draw;v.onloadedmetadata=function(){$("#vbox").style.aspectRatio=v.videoWidth+"/"+v.videoHeight;draw()};
 if($("#pp"))$("#pp").onclick=function(){v.paused?v.play():v.pause()};if($("#b1m"))$("#b1m").onclick=function(){step(-1)};if($("#b1p"))$("#b1p").onclick=function(){step(1)};if($("#b10m"))$("#b10m").onclick=function(){step(-10)};if($("#b10p"))$("#b10p").onclick=function(){step(10)};
 if($("#rate"))$("#rate").onchange=function(){v.playbackRate=parseFloat(this.value)};if($("#fps"))$("#fps").onchange=function(){VL.fps=Math.max(1,parseFloat(this.value)||30);draw()};
 if($("#sc"))$("#sc").oninput=function(){v.pause();seek(this.value/1000*v.duration)};
 if($("#ma"))$("#ma").onclick=function(){VL.marks.a=v.currentTime;draw()};if($("#mb"))$("#mb").onclick=function(){VL.marks.b=v.currentTime;draw()};
 if($("#clr"))$("#clr").onclick=function(){delete VL.ann[key()];draw()};
 if($("#vf"))if($("#vf"))$("#vf").onchange=function(){var f=this.files[0];if(!f)return;VL.file=f.name;VL.blob=f;v.src=URL.createObjectURL(f);v.load();VL.ann={};VL.notes=[];VL.marks={a:null,b:null};VL.cal=null;VL.pts=[];renderNotes()};
 function snap(){if(!v||!v.videoWidth)return null;var c=document.createElement("canvas");c.width=v.videoWidth;c.height=v.videoHeight;var x=c.getContext("2d");if(!x)return null;x.drawImage(v,0,0);if(ov)x.drawImage(ov,0,0);return c}
 function cap(w){if(!v.videoWidth)return;var c=snap();var url=c.toDataURL("image/jpeg",0.85);VL.cap[w]={url:url,frame:key(),t:v.currentTime,ang:(VL.ann[key()]||[]).filter(function(a){return a.type==="angle"}).map(function(a){return a.val})};$("#img"+w).src=url;var A=VL.cap.A,B=VL.cap.B;if(A&&B){var s="الزمن بين A و B: "+nf(Math.abs(B.t-A.t),3)+" ث";A.ang.forEach(function(x,i){if(B.ang[i]!=null)s+="<br>زاوية "+(i+1)+": A="+nf(x,1)+"° ، B="+nf(B.ang[i],1)+"° ، الفرق="+nf(B.ang[i]-x,1)+"°"});$("#cmp").innerHTML=s}}
 if($("#capA"))$("#capA").onclick=function(){cap("A")};if($("#capB"))$("#capB").onclick=function(){cap("B")};
 function renderNotes(){$("#nl").innerHTML=VL.notes.map(function(n,i){return "<div class='card'>إطار "+n.f+" ("+nf(n.t,2)+" ث): "+esc(n.x)+" <button class='s' data-i='"+i+"'>حذف</button></div>"}).join("");[].forEach.call($("#nl").querySelectorAll("button"),function(b){b.onclick=function(){VL.notes.splice(+b.dataset.i,1);renderNotes()}})}
 if($("#addn"))$("#addn").onclick=function(){var x=$("#nt").value.trim();if(!x)return;VL.notes.push({f:key(),t:v.currentTime,x:x});$("#nt").value="";renderNotes()};
 function report(){var m=VL.marks;var L=["تقرير تحليل حركة (تعليمي)","الجلسة: "+($("#sname").value||"بدون اسم"),"الملف: "+VL.file,"معدل الإطارات المستخدم: "+VL.fps,"التاريخ: "+new Date().toLocaleString("ar-EG"),""];
  if(m.a!=null)L.push("بداية الحركة: "+nf(m.a,3)+" ث");if(m.b!=null)L.push("نهاية الحركة: "+nf(m.b,3)+" ث");if(m.a!=null&&m.b!=null)L.push("المدة: "+nf(Math.abs(m.b-m.a),3)+" ث");
  if(VL.cal)L.push("المعايرة: "+nf(VL.cal.mpp*1000,3)+" مم/بكسل (طول مرجعي "+VL.cal.real+" م)");L.push("","القياسات:");
  Object.keys(VL.ann).sort(function(a,b){return a-b}).forEach(function(k){VL.ann[k].forEach(function(a){L.push("- إطار "+k+" ("+nf(k/VL.fps,3)+" ث): "+a.label)})});
  L.push("","الملاحظات:");VL.notes.forEach(function(n){L.push("- إطار "+n.f+": "+n.x)});
  L.push("","حدود التحليل: قياسات ثنائية الأبعاد بتحديد يدوي للنقاط. الدقة تتأثر بجودة الفيديو وزاوية الكاميرا (الانحراف عن عمود المستوى يغير الزوايا) والمعايرة. لا يمثل قياسا معمليا ولا تشخيصا لإصابة.");return L.join("\n")}
 if($("#rep"))$("#rep").onclick=function(){$("#rt").style.display="block";$("#rbtn").style.display="block";$("#rt").value=report()};
 if($("#cp"))$("#cp").onclick=function(){var t=$("#rt");t.select();try{navigator.clipboard?navigator.clipboard.writeText(t.value):document.execCommand("copy");alert("تم النسخ")}catch(e){document.execCommand("copy")}};
 function saveText(name,text){if(window.MidmarNative&&MidmarNative.saveText){MidmarNative.saveText(name,text);return}if(window.Android&&Android.saveText){Android.saveText(name,text);return}var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));a.download=name;a.click()}
 var hSv=function(){var t=document.getElementById("rt");saveText("biomech-report-"+Date.now()+".txt",t?t.value:"")};bind("sv",hSv);
 var hPng=function(){if(!v.videoWidth)return;var u=snap().toDataURL("image/png");if(window.MidmarNative&&MidmarNative.savePng){MidmarNative.savePng("frame-"+Date.now()+".png",u.split(",")[1]);return}if(window.Android&&Android.savePng){Android.savePng("frame-"+Date.now()+".png",u.split(",")[1]);return}var a=document.createElement("a");a.href=u;a.download="frame.png";a.click()};bind("png",hPng);
 var hSave=function(){var id="s"+Date.now();var rec={id:id,name:$("#sname").value,date:Date.now(),ann:VL.ann,notes:VL.notes,marks:VL.marks,fps:VL.fps,cal:VL.cal,file:VL.file};
  var done=function(saved){var ss=sessions();ss.unshift(rec);ST.set("sessions",ss);renderSessions();alert(saved?"تم حفظ الجلسة مع الفيديو.":"تم حفظ القياسات والملاحظات. الفيديو لم يُحفظ (حجمه أو الذاكرة)، اخترْه تاني عند الفتح.")};
  if(VL.blob&&VL.blob.size<200*1024*1024)idbPut(id,VL.blob,done);else done(false)}; bind("save",hSave);
 function sessions(){return ST.get("sessions",[])}
 function renderSessions(){var s=sessions();$("#sl").innerHTML=s.length?"<h3>جلسات محفوظة</h3>"+s.map(function(x,i){return "<div class='card'><b>"+esc(x.name||"بدون اسم")+"</b> <span class='mut'>"+new Date(x.date).toLocaleString("ar-EG")+"</span><br><button class='s' data-o='"+i+"'>فتح</button><button class='s' data-d='"+i+"'>حذف</button></div>"}).join(""):"<div class='mut'>مفيش جلسات محفوظة.</div>";
  [].forEach.call($("#sl").querySelectorAll("button"),function(b){b.onclick=function(){var ss=sessions();if(b.dataset.d!=null){ss.splice(+b.dataset.d,1);ST.set("sessions",ss);renderSessions();return}var x=ss[+b.dataset.o];VL.ann=x.ann;VL.notes=x.notes;VL.marks=x.marks;VL.fps=x.fps;VL.cal=x.cal;VL.file=x.file;$("#fps").value=VL.fps;$("#sname").value=x.name;renderNotes();
   idbGet(x.id,function(blob){if(blob){VL.blob=blob;v.src=URL.createObjectURL(blob);v.load()}else alert("تم تحميل القياسات والملاحظات. الفيديو نفسه لم يُحفظ في الجلسة، اخترْه تاني بنفس الاسم: "+x.file)});}})
bind("save",hSave);
 window.__bioAct={sv:hSv,png:hPng,save:hSave};
 renderNotes();renderSessions();draw();
 /* إعادة ربط بعد ما الشاشة تخلص تركّب: لو أي ربط فوق اتخطى، التلاتة دول بيتوصلوا هنا */
 bind("sv",hSv);bind("png",hPng);bind("save",hSave);
 window.__bioAct={sv:hSv,png:hPng,save:hSave};
}
function renderMeasure(root){
 var h='<h2>مختبر القياسات والزوايا</h2><div class="warn">أدوات حسابية تعليمية. أدخل القيم بالوحدات الموضحة. النتيجة بقدر دقة القيم المدخلة.</div>';
 CALCS.forEach(function(c){h+='<div class="card" id="c_'+c.id+'"><b>'+c.t+'</b><div class="fm">'+c.f+'</div><div class="mut">الوحدة: '+c.u+'</div><div class="row">'+c.fields.map(function(f){return '<div><label>'+f[1]+'</label><input type="number" step="any" data-k="'+f[0]+'"></div>'}).join("")+'</div><button class="b" data-run="'+c.id+'">احسب</button><button class="s" data-ex="'+c.id+'">جرّب المثال المحلول</button><div class="mut">مثال: '+c.exnote+'</div><div style="font-weight:700;color:var(--ok)" class="res"></div></div>'});
 h+='<div class="card"><b>تحويل الوحدات</b><div class="row"><select id="cvs">'+CONV.map(function(c,i){return '<option value="'+i+'">'+c[0]+'</option>'}).join("")+'</select><input id="cvv" type="number" step="any" placeholder="القيمة"></div><button class="b" id="cvb">حوّل</button><div id="cvr" style="font-weight:700;color:var(--ok)"></div><div class="mut">مثال: 7 م/ث → كم/س = 25٫2.</div></div>';
 root.innerHTML=h;
 function vals(el){var o={};[].forEach.call(el.querySelectorAll("input"),function(i){o[i.dataset.k]=parseFloat(i.value)});return o}
 [].forEach.call(root.querySelectorAll("[data-run]"),function(b){b.onclick=function(){var c=CALCS.filter(function(x){return x.id===b.dataset.run})[0],el=$("#c_"+c.id);var v=vals(el);var bad=c.fields.some(function(f){return isNaN(v[f[0]])});el.querySelector(".res").textContent=bad?"أدخل كل القيم":c.fn(v)}});
 [].forEach.call(root.querySelectorAll("[data-ex]"),function(b){b.onclick=function(){var c=CALCS.filter(function(x){return x.id===b.dataset.ex})[0],el=$("#c_"+c.id);[].forEach.call(el.querySelectorAll("input"),function(i){i.value=c.ex[i.dataset.k]});el.querySelector(".res").textContent=c.fn(c.ex)}});
 if($("#cvb"))$("#cvb").onclick=function(){var c=CONV[+$("#cvs").value],x=parseFloat($("#cvv").value);$("#cvr").textContent=isNaN(x)?"أدخل قيمة":nf(x*c[1],4)}
}
function stickLab(root,key,title,lessonId,extra){
 var ph=PHASES[key];root.innerHTML='<h2>'+title+'</h2><div class="warn">رسم تخطيطي توضيحي لمراحل الحركة (ليس قياسا لحركة حقيقية). الهدف: فهم التسلسل.</div><div class="card"><canvas id="fig" width="360" height="260" style="width:100%;background:var(--card2);border-radius:10px"></canvas><div class="row" id="pb"></div><div id="pd"></div></div>'+(extra||"")+'<a class="b" href="#/lesson/'+lessonId+'">افتح الدرس المرتبط</a>';
 var i=0;function show(){var _f=$("#fig"),_pd=$("#pd");if(!_f||!_pd)return;drawFigure(_f,ph[i][2]);_pd.innerHTML='<h3>'+arNum(i+1)+' من '+arNum(ph.length)+': '+ph[i][0]+' <span class="ltr mut">'+ph[i][1]+'</span></h3><p>'+ph[i][3]+'</p>';var _pb=$("#pb");if(_pb)[].forEach.call(_pb.children,function(b,j){b.classList.toggle("on",j===i)})}
 ph.forEach(function(p,j){var b=document.createElement("button");b.className="s";b.textContent=arNum(j+1);b.onclick=function(){i=j;show()};$("#pb").appendChild(b)});
 var pb=document.createElement("button");pb.className="s";pb.textContent="تشغيل متتابع";pb.onclick=function(){var n=0;var t=setInterval(function(){if(!$("#pd")||!$("#fig")){clearInterval(t);return}i=n%ph.length;show();n++;if(n>ph.length*2)clearInterval(t)},700)};$("#pb").appendChild(pb);show()
}
function drawStep(cv,p,num){
 if(!cv||!cv.getContext)return; var c=cv.getContext("2d"); if(!c)return; var W=cv.width,H=cv.height;c.clearRect(0,0,W,H);
 var red="#ef5350",org="#ff9800",body="#e14b4b",gnd="#777",jnt="#1b2340",footc="#ff9800";
 function d(a){return a*Math.PI/180}
 function pt(x,y,ang,len){return [x+len*Math.sin(d(ang)),y+len*Math.cos(d(ang))]}
 function limb(x,y,ang,len,col,w){var e=pt(x,y,ang,len);c.strokeStyle=col;c.lineWidth=w||7;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(e[0],e[1]);c.stroke();return e}
 function joint(x,y){c.fillStyle=jnt;c.beginPath();c.arc(x,y,2.8,0,7);c.fill()}
 function footDraw(x,y,ang,col){var e=pt(x,y,ang+90,H*0.052);c.strokeStyle=col;c.lineWidth=5;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(e[0],e[1]);c.stroke();return e}
 var gy=H*0.92,S=H*0.21,L=H*0.21,T=H*0.26,mode=p.m||"up",hx,hy,kx,ky;
 function torso(hx,hy,ang,arm){
  var sh=pt(hx,hy,ang-180,T);
  var ca=Math.cos(d(ang)),sa=Math.sin(d(ang));
  var hwid=H*0.033,swid=H*0.055;
  c.fillStyle=body;c.beginPath();
  c.moveTo(hx+ca*hwid,hy-sa*hwid);
  c.lineTo(sh[0]+ca*swid,sh[1]-sa*swid);
  c.lineTo(sh[0]-ca*swid,sh[1]+sa*swid);
  c.lineTo(hx-ca*hwid,hy+sa*hwid);
  c.closePath();c.fill();
  var hc=pt(sh[0],sh[1],ang-180,H*0.095);
  c.strokeStyle=body;c.lineWidth=6;c.beginPath();c.moveTo(sh[0],sh[1]);c.lineTo(hc[0],hc[1]);c.stroke();
  c.fillStyle=red;c.beginPath();c.arc(hc[0],hc[1],H*0.055,0,7);c.fill();
  if(arm!=null){var el=limb(sh[0],sh[1],arm,H*0.13,org,6);limb(el[0],el[1],arm+(arm<0?-25:25),H*0.12,org,5)}
  joint(hx,hy);return sh;
 }
 if(mode==="up"){
  hx=W*(p.hx==null?0.5:p.hx);hy=gy-H*(p.hh==null?0.46:p.hh);
  if(p.t2!=null){var k2=limb(hx,hy,p.t2,L,org);joint(k2[0],k2[1]);var a2=limb(k2[0],k2[1],p.t2-(p.k2==null?0:p.k2),S,org);footDraw(a2[0],a2[1],p.t2-p.k2,footc)}
  var k1=limb(hx,hy,p.t||0,L,body);joint(k1[0],k1[1]);
  var a1=limb(k1[0],k1[1],(p.t||0)-(p.k||0),S,body);joint(a1[0],a1[1]);footDraw(a1[0],a1[1],(p.t||0)-(p.k||0),footc);
  c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(a1[0],gy-1,H*0.085,H*0.02,0,0,7);c.fill();
  torso(hx,hy,p.tr||0,p.arm==null?-(p.t||0):p.arm);
 }else if(mode==="kneel"){
  kx=W*0.5;ky=gy-6;
  var kn=limb(kx,ky,90,S*0.9,org);joint(kx,ky);
  var hp=limb(kx,ky,180+(p.fwd||0),L,body);joint(hp[0],hp[1]);
  footDraw(kn[0],kn[1],90,footc);
  torso(hp[0],hp[1],(p.fwd||0)+(p.tr||0),p.arm);
 }else if(mode==="quad"){
  var sx=W*0.26,sy=gy-H*0.3;hx=W*0.64;hy=sy;
  var qa=p.qa==null?0:p.qa,ql=p.ql==null?0:p.ql;
  var sh2=limb(sx,sy,-90,T*1.15,body);joint(sx,sy);
  c.fillStyle=red;c.beginPath();c.arc(sh2[0],sh2[1]-H*0.05,H*0.06,0,7);c.fill();
  limb(sx,sy,-(12+qa*95),H*0.3,org,6);
  var kk=limb(hx,hy,ql*100,H*0.34,org);joint(hx,hy);joint(kk[0],kk[1]);
  if(ql<0.5)footDraw(kk[0],kk[1],-90+ql*60,footc);
  c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(W*0.42,gy+2,H*0.16,H*0.018,0,0,7);c.fill();
 }else if(mode==="plank"){
  var gyl=gy-(p.dy||0);
  var ax2=W*0.8,ay2=gyl,sx2=W*0.26,sy2=gyl-H*0.36;
  limb(sx2,sy2,0,H*0.33,body,7);joint(sx2,sy2);joint(ax2,ay2);
  limb(ax2,ay2,145,S*1.0,org);
  c.strokeStyle=body;c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(sx2,sy2);c.lineTo(ax2,ay2-H*0.02);c.stroke();
  c.fillStyle=red;c.beginPath();c.arc(sx2-H*0.06,sy2+H*0.02,H*0.06,0,7);c.fill();
  footDraw(ax2,ay2,0,footc);
  c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(W*0.53,gyl+2,H*0.2,H*0.018,0,0,7);c.fill();
 }else if(mode==="bridge"){
  var sx3=W*0.18,sy3=gy-6,hx3=W*0.46,hy3=gy-H*(p.hp==null?0.3:p.hp),kx3=W*0.64,ky3=gy-H*0.1,ax3=W*0.8,ay3=gy;
  c.strokeStyle=body;c.lineWidth=8;c.lineCap="round";c.beginPath();c.moveTo(sx3,sy3);c.lineTo(hx3,hy3);c.stroke();
  limb(hx3,hy3,60,H*0.19,body,7);limb(kx3,ky3,150,H*0.17,body,7);
  joint(hx3,hy3);joint(kx3,ky3);footDraw(ax3,ay3,0,footc);
  c.fillStyle=red;c.beginPath();c.arc(sx3-H*0.05,sy3-H*0.02,H*0.058,0,7);c.fill();
  limb(sx3,sy3,150,H*0.14,org,6);
  c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.ellipse(W*0.5,gy+2,H*0.22,H*0.018,0,0,7);c.fill();
 }
 c.strokeStyle=gnd;c.lineWidth=3;c.beginPath();c.moveTo(8,gy+3);c.lineTo(W-8,gy+3);c.stroke();
 if(num){c.fillStyle=red;c.beginPath();c.arc(17,17,12,0,7);c.fill();c.fillStyle="#fff";c.font="bold 14px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText(String(num).replace(/\d/g,function(d){return "0123456789"[+d]}),17,18)}
}
}
