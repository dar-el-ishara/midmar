(function(){
var D=window.DATA;window.__D=D;
var APP_VERSION='1.5 (15)'; $=function(s){return document.querySelector(s)};
var LS={get:function(k,d){try{var v=localStorage.getItem('lq_'+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem('lq_'+k,JSON.stringify(v))}catch(e){}}};
var app=$('#app'), stack=[];
function h(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function mins(d){if(!d)return '';var m=Math.floor(d/60),s=d%60;return m+':'+(s<10?'0':'')+s}
var CAT={};D.cats.forEach(function(c){CAT[c[0]]=c});
function catOf(c){return CAT[c]||['','أخرى','•']}
var SPEC={squat:1,rdl:1,nordic:1,bss:1,boxjump:1,medball:1,yoyo:1,ladder:1};
function vidsFor(e){if(e.vids&&e.vids.length)return e.vids.filter(function(x){return D.videos[x]});var g=D.groups[e.vg]||[];if(SPEC[e.vg])return g.slice(0,e.n).filter(function(x){return D.videos[x]});var h=0;for(var i=0;i<e.id.length;i++)h+=e.id.charCodeAt(i);var out=[];for(var j=0;j<Math.min(e.n,g.length);j++)out.push(g[(h+j*3)%g.length]);return out.filter(function(x,i,a){return a.indexOf(x)==i&&D.videos[x]})}
function thumb(id){var v=D.videos[id];var d=v?mins(v.d):'';return '<div class="th" style="background-image:url(https://i.ytimg.com/vi/'+id+'/mqdefault.jpg)"><span class="play">▶</span><span class="dur">'+d+'</span></div>'}

function exStat(){
 try{
 var ids={};
 (D.programs||[]).forEach(function(p){(p.sessions||[]).forEach(function(sx){(sx.items||sx.ex||[]).forEach(function(it){
 if(!it)return; var k=it.en||it.ar||it.id||it.n||''; if(k)ids[k]=1;
 })});});
 var n=Object.keys(ids).length;
 if(!n&&D.ex) n=Object.keys(D.ex).length;
 if(!n) return '';
 return '<span><b>'+n+'</b> تمرينًا</span>';
 }catch(e){return ''}
}

function vcard(id){var v=D.videos[id];if(!v)return '';return '<div class="vc" data-v="'+id+'">'+thumb(id)+'<div class="vt" dir="auto">'+h(v.t)+'</div><div class="vch" dir="auto">'+h(v.ch)+'</div></div>'}
function playVideo(id){var v=D.videos[id];
 var m=document.createElement('div');m.className='modal';
 m.innerHTML='<div class="mbox"><button class="x" id="mx"><span data-mdm-ic="x"></span></button><div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/'+id+'?rel=0&playsinline=1&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="vt" dir="auto">'+h(v.t)+'</div><div class="vch" dir="auto">'+h(v.ch)+'</div><p class="note">. العنوان واسم القناة كما هما على يوتيوب.</p></div>';
 document.body.appendChild(m);
 function close(){m.remove();modalOpen=null}
 modalOpen=close;
 m.querySelector('#mx').onclick=close;
}
window.__vidsFor=vidsFor;
var modalOpen=null;
function go(fn,arg){stack.push([fn,arg]);render()}
function back(){if(modalOpen){modalOpen();return true}if(stack.length>1){stack.pop();render();return true}return false}
window.__back=back;
function render(){var t=stack[stack.length-1];window.scrollTo(0,0);VIEWS[t[0]](t[1]);bind();
 var b=$('#back');b.style.display=stack.length>1?'block':'none';var rt=stack[0][0];document.querySelectorAll('#nav button').forEach(function(x){x.classList.toggle('on',x.dataset.t==rt)});}
function bind(){
 app.querySelectorAll('[data-go]').forEach(function(el){el.onclick=function(){window._dayCtx=(el.dataset.day||null);go(el.dataset.go,el.dataset.arg)}});
 app.querySelectorAll('[data-v]').forEach(function(el){el.onclick=function(){playVideo(el.dataset.v)}});
}
function top(title){$('#title').textContent=title}
var VIEWS={};
// simple side-view figures: [head,neck,pelvis,elbow,hand,legs:[[knee,foot,toe]...]]
var FIG={
 goblet:{c:['البداية: واقف','أسفل القرفصاء'],p:[
 [[60,10],[60,20],[60,44],[67,32],[63,25],[[[60,57],[58,70],[66,70]]]],
 [[52,24],[54,32],[40,54],[62,40],[60,32],[[[62,52],[54,70],[62,70]]]]]},
 squatjump:{c:['أسفل القرفصاء','في الهواء'],p:[
 [[52,24],[54,32],[40,54],[44,44],[40,38],[[[62,52],[54,70],[62,70]]]],
 [[58,2],[58,12],[58,34],[64,22],[68,14],[[[58,48],[56,60],[64,60]]]]]},
 plank:{c:['وضع الثبات'],p:[
 [[14,40],[22,46],[62,56],[22,62],[34,62],[[[80,61],[98,66],[104,66]]]]]},
 pushup:{c:['الأعلى','الأسفل'],p:[
 [[16,34],[24,40],[62,50],[24,52],[24,64],[[[80,56],[98,64],[104,64]]]],
 [[16,54],[24,58],[62,60],[34,62],[24,66],[[[80,63],[98,66],[104,66]]]]]},
 bridge:{c:['مستلقٍ','الورك مرتفع'],p:[
 [[10,66],[20,66],[46,66],[34,67],[46,67],[[[64,50],[74,68],[82,68]]]],
 [[10,66],[20,66],[46,46],[34,67],[46,67],[[[68,38],[74,68],[82,68]]]]]},
 lunge:{c:['الوقوف','أسفل الطعنة'],p:[
 [[60,10],[60,20],[60,44],[64,32],[66,42],[[[62,57],[62,70],[70,70]],[[58,57],[50,70],[58,70]]]],
 [[58,20],[58,30],[56,52],[62,40],[64,50],[[[74,54],[74,70],[82,70]],[[42,64],[28,66],[22,70]]]]]},
 rdl:{c:['الوقوف','الورك للخلف والظهر مستقيم'],p:[
 [[60,10],[60,20],[60,44],[60,34],[60,46],[[[60,57],[60,70],[68,70]]]],
 [[84,38],[76,40],[44,42],[70,52],[70,60],[[[46,56],[46,70],[54,70]]]]]},
 calf:{c:['القدم على الأرض','على مقدمة القدم'],p:[
 [[60,10],[60,20],[60,44],[56,32],[56,44],[[[60,57],[60,70],[68,70]]]],
 [[60,4],[60,14],[60,38],[56,26],[56,38],[[[60,51],[62,62],[68,70]]]]]},
 dynwarm:{c:["أرجحة الرجل للأمام","أرجحة الرجل للخلف"],p:[
 [[58,10],[58,20],[58,44],[64,32],[60,24],[[[58,57],[56,70],[64,70]],[[70,50],[82,52],[88,48]]]],
 [[58,10],[58,20],[58,44],[52,32],[56,24],[[[58,57],[56,70],[64,70]],[[50,52],[38,58],[34,64]]]]]},
 hipmob:{c:["وضع 90/90 على الأرض","بدّل الجانبين ببطء"],p:[
 [[50,22],[50,34],[52,62],[44,48],[38,62],[[[70,62],[70,70],[78,70]],[[36,66],[28,70],[36,70]]]],
 [[70,22],[70,34],[68,62],[76,48],[82,62],[[[50,62],[50,70],[42,70]],[[84,66],[92,70],[84,70]]]]]},
 static:{c:["إطالة الخلفية بظهر مستقيم","إطالة الأمامية واقفًا"],p:[
 [[70,22],[64,28],[52,48],[68,40],[80,52],[[[50,60],[50,70],[58,70]],[[72,56],[92,66],[100,64]]]],
 [[58,10],[58,20],[58,44],[64,30],[52,44],[[[58,57],[58,70],[66,70]],[[54,58],[50,46],[58,44]]]]]},
 wall:{c:["جسم مائل 45 درجة على الحائط","ارفع الركبة لمستوى الحوض"],p:[
 [[80,20],[74,27],[56,47],[86,28],[100,32],[[[62,57],[48,70],[56,70]],[[70,52],[66,60],[72,64]]],{a:[[84,36],[99,40]],p:[['r',100,6,4,65]]}],
 [[80,20],[74,27],[56,47],[86,28],[100,32],[[[62,57],[48,70],[56,70]],[[72,46],[72,58],[80,56]]],{a:[[84,36],[99,40]],p:[['r',100,6,4,65]]}]]},
 askip:{c:["الركبة بزاوية 90 والقدم مثنية","اضرب الأرض تحت مركز الجسم"],p:[
 [[58,8],[58,18],[58,42],[66,26],[72,20],[[[56,55],[56,70],[64,70]],[[74,42],[74,56],[80,50]]],{a:[[50,28],[44,36]]}],
 [[58,8],[58,18],[58,42],[66,26],[72,20],[[[60,55],[60,70],[68,70]],[[50,56],[44,62],[48,70]]],{a:[[50,28],[44,36]]}]]},
 accel:{c:["أمِل الجسم ككتلة واحدة","أول خطوة قصيرة قوية"],p:[
 [[66,12],[68,22],[72,46],[74,32],[72,44],[[[68,58],[62,70],[70,70]]]],
 [[52,16],[54,26],[60,48],[62,34],[70,26],[[[76,54],[88,66],[96,64]],[[48,56],[36,62],[30,68]]],{a:[[52,34],[44,44]]}]]},
 sprint20:{c:["بداية من وضع منخفض","عدو بأقصى سرعة"],p:[
 [[44,26],[46,34],[56,50],[40,44],[38,68],[[[70,56],[76,70],[84,70]],[[44,56],[38,68],[46,70]]]],
 [[60,6],[60,16],[58,40],[68,22],[74,16],[[[74,38],[76,54],[82,50]],[[46,52],[34,64],[28,70]]],{a:[[50,24],[42,34]]}]]},
 fly:{c:["تسارع تدريجي حتى القمع الثاني","أقصى سرعة بين القمعين"],p:[
 [[50,14],[52,24],[58,46],[60,32],[68,24],[[[72,54],[84,66],[92,64]],[[46,56],[36,62],[32,68]]],{p:[['r',18,64,6,7],['r',58,64,6,7],['r',98,64,6,7]]}],
 [[60,6],[60,16],[58,40],[68,22],[74,16],[[[74,38],[76,54],[82,50]],[[46,52],[34,64],[28,70]]],{a:[[50,24],[42,34]],p:[['r',18,64,6,7],['r',58,64,6,7],['r',98,64,6,7]]}]]},
 ladder:{c:["خطوة واحدة في كل مربع","النمط الجانبي"],p:[
 [[56,8],[56,18],[56,42],[64,28],[70,22],[[[54,55],[50,70],[58,70]],[[64,50],[70,60],[78,62]]],{p:[['l',10,66,110,66],['l',10,73,110,73],['l',30,66,30,73],['l',50,66,50,73],['l',70,66,70,73],['l',90,66,90,73]]}],
 [[56,8],[56,18],[58,42],[50,28],[44,22],[[[50,54],[42,62],[46,70]],[[66,52],[72,62],[80,64]]],{p:[['l',10,66,110,66],['l',10,73,110,73],['l',30,66,30,73],['l',50,66,50,73],['l',70,66,70,73],['l',90,66,90,73]]}]]},
 shuffle:{c:["وقفة منخفضة بقدمين واسعتين","ادفع وتحرك جانبًا دون تقاطع"],p:[
 [[60,12],[60,22],[60,46],[68,30],[62,38],[[[46,58],[36,70],[44,70]],[[74,58],[84,70],[76,70]]]],
 [[66,12],[66,22],[64,44],[72,28],[66,36],[[[56,56],[52,70],[60,70]],[[48,54],[34,66],[28,71]]]]]},
 t510:{c:["اجرِ من القمع الأوسط","انخفض والمس الخط ثم اقطع"],p:[
 [[60,10],[60,20],[58,44],[66,26],[72,20],[[[74,44],[78,58],[86,56]],[[48,54],[38,64],[34,70]]],{p:[['r',14,64,6,7],['r',57,64,6,7],['r',100,64,6,7]]}],
 [[40,30],[44,38],[56,54],[40,50],[30,66],[[[70,58],[84,68],[92,68]],[[44,62],[36,70],[44,70]]],{p:[['r',14,64,6,7],['r',57,64,6,7],['r',100,64,6,7]]}]]},
 tdrill:{c:["جرٍ للأمام نحو قاعدة T","خطوات جانبية بين العرضيين"],p:[
 [[60,34],[60,42],[58,56],[66,46],[72,40],[[[74,60],[80,70],[88,70]],[[48,64],[40,70],[48,70]]],{p:[['r',20,14,6,7],['r',57,14,6,7],['r',94,14,6,7],['r',57,58,6,7]]}],
 [[60,32],[60,40],[60,56],[68,44],[62,50],[[[48,62],[40,70],[48,70]],[[72,62],[80,70],[72,70]]],{p:[['r',20,14,6,7],['r',57,14,6,7],['r',94,14,6,7],['r',57,58,6,7]]}]]},
 zigzag:{c:["اقطع عند القمع بالقدم الخارجية","تسارع بخطوتين بعد القطع"],p:[
 [[46,26],[50,34],[58,50],[42,42],[36,52],[[[72,56],[86,66],[94,66]],[[46,60],[38,70],[46,70]]],{p:[['r',20,58,6,7],['r',45,34,6,7],['r',65,58,6,7],['r',85,34,6,7],['r',105,58,6,7]]}],
 [[60,12],[60,22],[58,44],[66,28],[72,22],[[[74,44],[78,58],[86,56]],[[48,54],[38,64],[34,70]]],{p:[['r',20,58,6,7],['r',45,34,6,7],['r',65,58,6,7],['r',85,34,6,7],['r',105,58,6,7]]}]]},
 mirror:{c:["القائد يتحرك يمينًا ويسارًا","الثاني يعكس حركته"],p:[
 [[36,16],[36,26],[36,48],[44,32],[50,40],[[[26,56],[18,68],[26,68]],[[46,56],[54,68],[46,68]]]],
 [[84,16],[84,26],[84,48],[76,32],[70,40],[[[94,56],[102,68],[94,68]],[[74,56],[66,68],[74,68]]]]]},
 react:{c:["ابدأ من وضع على الأرض","عند الإشارة انهض واجرِ"],p:[
 [[30,50],[36,54],[52,60],[28,62],[22,68],[[[70,64],[88,66],[96,64]]]],
 [[56,10],[56,20],[56,44],[64,26],[70,20],[[[72,46],[78,60],[86,58]],[[46,54],[36,64],[32,70]]],{a:[[48,26],[40,36]]}]]},
 cut45:{c:["ثبّت القدم الخارجية","اقطع بزاوية 45 أو 90"],p:[
 [[50,20],[52,28],[56,48],[58,34],[64,28],[[[74,52],[92,62],[100,60]],[[44,58],[36,70],[44,70]]],{p:[['r',90,50,6,7]]}],
 [[64,14],[64,24],[60,46],[70,30],[76,24],[[[76,50],[82,62],[90,62]],[[48,52],[36,62],[32,68]]],{p:[['r',90,50,6,7]]}]]},
 bss:{c:["القدم الخلفية على المقعد","انزل بالركبة الأمامية فوق القدم"],p:[
 [[62,8],[62,18],[62,42],[68,28],[64,22],[[[62,55],[62,70],[70,70]],[[38,40],[24,42],[16,42]]],{p:[['r',6,44,18,27]]}],
 [[62,14],[62,24],[60,48],[66,32],[62,26],[[[64,58],[60,70],[68,70]],[[38,44],[24,46],[16,46]]],{p:[['r',6,44,18,27]]}]]},
 stepup:{c:["قدم كاملة على المقعد","ادفع الجسم للأعلى بهذه القدم"],p:[
 [[58,10],[58,20],[58,44],[64,30],[58,24],[[[50,56],[50,70],[58,70]],[[74,44],[86,48],[90,56]]],{p:[['r',78,46,22,25]]}],
 [[76,2],[76,12],[76,26],[82,18],[76,12],[[[76,36],[78,46],[86,46]],[[66,30],[60,44],[66,50]]],{p:[['r',72,46,28,25]]}]]},
 row:{c:["جذع مائل وظهر مستقيم","اسحب نحو الخصر"],p:[
 [[78,26],[72,30],[52,44],[76,42],[88,50],[[[48,57],[44,70],[52,70]],[[56,58],[60,70],[68,70]]],{p:[['c',90,54,4]]}],
 [[78,26],[72,30],[52,44],[66,38],[58,44],[[[48,57],[44,70],[52,70]],[[56,58],[60,70],[68,70]]],{p:[['c',56,48,4]]}]]},
 nordic:{c:["جثو والكعب مثبت","انزل ببطء بجسم مستقيم"],p:[
 [[58,16],[58,26],[58,52],[64,36],[58,44],[[[58,62],[58,70],[50,70]]],{p:[['r',42,66,16,5]]}],
 [[86,40],[80,44],[58,54],[84,52],[94,58],[[[56,62],[56,70],[48,70]]],{p:[['r',42,66,16,5]]}]]},
 boxjump:{c:["اقفز بذراعين للأعلى","اهبط بقدمين على الصندوق"],p:[
 [[52,14],[52,24],[52,48],[46,32],[40,24],[[[52,60],[48,70],[56,70]],[[58,60],[62,70],[70,70]]],{p:[['r',78,44,26,27]]}],
 [[80,10],[80,20],[80,36],[86,12],[90,6],[[[72,34],[74,44],[82,44]],[[88,34],[90,44],[98,44]]],{a:[[74,12],[70,6]],p:[['r',70,44,34,27]]}]]},
 broad:{c:["ارجع بالذراعين واقفز","اهبط بثبات"],p:[
 [[54,14],[54,24],[54,48],[44,36],[36,44],[[[54,60],[50,70],[58,70]],[[60,60],[64,70],[72,70]]]],
 [[76,16],[74,24],[66,42],[82,22],[90,16],[[[56,52],[44,62],[38,68]],[[60,56],[52,66],[46,70]]],{a:[[70,20],[62,14]]}]]},
 hop:{c:["اقفز على رجل واحدة","اهبط على نفس الرجل واثبت"],p:[
 [[58,10],[58,20],[58,44],[66,28],[72,22],[[[58,57],[58,70],[66,70]],[[50,50],[44,56],[48,62]]]],
 [[62,8],[62,18],[60,42],[70,24],[76,18],[[[66,52],[72,62],[80,62]],[[52,46],[44,50],[46,56]]],{a:[[52,24],[44,32]]}]]},
 skater:{c:["ادفع واقفز جانبًا","اهبط على الرجل المقابلة"],p:[
 [[56,12],[56,22],[56,46],[64,30],[70,24],[[[48,56],[40,70],[48,70]],[[64,52],[74,58],[82,56]]]],
 [[70,12],[68,22],[66,44],[76,28],[82,22],[[[74,54],[82,68],[90,68]],[[56,48],[46,52],[42,58]]],{a:[[58,28],[50,34]]}]]},
 slam:{c:["ارفع الكرة فوق الرأس","اقذفها بقوة نحو الأرض"],p:[
 [[58,10],[58,20],[58,44],[64,16],[62,6],[[[54,57],[50,70],[58,70]],[[62,57],[66,70],[74,70]]],{a:[[52,16],[54,6]],p:[['c',58,4,4]]}],
 [[62,18],[60,26],[58,48],[66,38],[74,48],[[[54,59],[50,70],[58,70]],[[62,59],[66,70],[74,70]]],{a:[[54,38],[46,48]],p:[['c',76,62,4]]}]]},
 pogo:{c:["قفز خفيف بمقدمة القدم","أقل زمن ممكن على الأرض"],p:[
 [[58,8],[58,18],[58,42],[64,28],[58,22],[[[58,55],[57,68],[65,68]],[[62,55],[63,68],[71,68]]]],
 [[58,4],[58,14],[58,38],[64,24],[58,18],[[[57,51],[55,62],[63,62]],[[61,51],[64,62],[72,62]]]]]},
 sideplank:{c:["استند على ساعد والحوض مرتفع","جسم مستقيم من الكتف للقدم"],p:[
 [[24,34],[30,40],[62,50],[26,52],[24,66],[[[84,58],[102,66],[110,66]]]],
 [[24,30],[30,36],[62,46],[26,48],[24,64],[[[84,54],[102,64],[110,64]]]]]},
 deadbug:{c:["الذراعان لأعلى والركبتان 90","مدّ ذراعًا ورجلًا معاكسة"],p:[
 [[16,64],[24,64],[52,64],[20,52],[16,42],[[[64,54],[64,64],[72,64]],[[76,54],[76,64],[84,64]]]],
 [[16,64],[24,64],[52,64],[14,56],[4,52],[[[70,60],[92,62],[100,60]],[[76,54],[76,64],[84,64]]]]]},
 birddog:{c:["على اليدين والركبتين","مدّ ذراعًا وساقًا معاكسة"],p:[
 [[28,44],[34,48],[62,54],[32,58],[30,70],[[[62,64],[62,70],[70,70]],[[74,64],[74,70],[82,70]]]],
 [[22,40],[28,44],[62,52],[16,44],[2,42],[[[78,48],[102,46],[110,48]],[[74,62],[74,70],[82,70]]]]]},
 copenhagen:{c:["الساق العلوية على المقعد","ارفع الحوض وثبت"],p:[
 [[24,44],[30,48],[58,54],[28,58],[26,70],[[[76,50],[96,46],[104,48]],[[70,58],[88,64],[96,64]]],{p:[['r',90,46,20,25]]}],
 [[24,38],[30,42],[58,46],[28,52],[26,68],[[[76,44],[96,42],[104,44]],[[70,50],[82,52],[90,50]]],{p:[['r',90,46,20,25]]}]]},
 cont:{c:["جري خفيف مريح","تحدث بجمل كاملة بدون لهاث"],p:[
 [[58,10],[58,20],[57,42],[64,28],[70,24],[[[70,48],[76,60],[84,58]],[[48,52],[40,62],[36,68]]],{a:[[50,28],[44,34]]}],
 [[58,10],[58,20],[57,42],[64,28],[70,24],[[[66,50],[64,62],[72,64]],[[50,50],[44,58],[46,66]]],{a:[[50,28],[44,34]]}]]},
 int1515:{c:["15 ثانية سريع","15 ثانية خفيف ثم كرر"],p:[
 [[60,6],[60,16],[58,40],[68,22],[74,16],[[[74,38],[76,54],[82,50]],[[46,52],[34,64],[28,70]]],{a:[[50,24],[42,34]]}],
 [[58,12],[58,22],[57,44],[64,30],[70,26],[[[70,50],[76,62],[84,60]],[[48,54],[40,64],[36,70]]],{a:[[50,30],[44,36]]}]]},
 rsa:{c:["30 مترًا بأقصى سرعة","راحة 20 ثانية مشي ثم كرر"],p:[
 [[60,6],[60,16],[58,40],[68,22],[74,16],[[[74,38],[76,54],[82,50]],[[46,52],[34,64],[28,70]]],{a:[[50,24],[42,34]],p:[['r',14,64,6,7],['r',98,64,6,7]]}],
 [[56,12],[56,22],[56,46],[62,32],[68,28],[[[64,56],[72,66],[80,66]],[[50,58],[44,68],[52,68]]],{p:[['r',14,64,6,7],['r',98,64,6,7]]}]]},
 ssg:{c:["لعب بشدة عالية على مساحة صغيرة","حركة مستمرة ولمس قليل"],p:[
 [[44,16],[44,26],[46,48],[52,32],[58,26],[[[58,52],[66,62],[74,62]],[[36,56],[28,66],[34,70]]],{p:[['c',80,62,4],['l',8,20,8,70],['l',8,20,40,20],['l',80,20,112,20],['l',112,20,112,70]]}],
 [[72,14],[72,24],[70,46],[78,30],[84,24],[[[82,50],[90,60],[98,60]],[[60,54],[52,64],[48,70]]],{p:[['c',80,62,4],['l',8,20,8,70],['l',8,20,40,20],['l',80,20,112,20],['l',112,20,112,70]]}]]},
 yoyotest:{c:["اجرِ 20 مترًا مع الإشارة","عُد قبل الإشارة التالية"],p:[
 [[58,8],[58,18],[56,42],[66,24],[72,18],[[[72,42],[76,56],[84,54]],[[46,50],[36,60],[32,66]]],{a:[[50,24],[42,32]],p:[['l',16,40,16,71],['l',100,40,100,71]]}],
 [[62,10],[62,20],[60,44],[52,26],[46,20],[[[48,44],[44,58],[36,56]],[[74,52],[84,62],[88,68]]],{a:[[70,26],[78,34]],p:[['l',16,40,16,71],['l',100,40,100,71]]}]]},
 balance:{c:["قف على رجل واحدة 30 ثانية","للتقدم: أغمض العينين"],p:[
 [[58,8],[58,18],[58,42],[50,26],[40,24],[[[58,55],[58,70],[66,70]],[[52,48],[46,52],[48,58]]],{a:[[66,26],[76,24]]}],
 [[58,8],[58,18],[58,42],[50,26],[40,24],[[[58,55],[58,70],[66,70]],[[50,50],[42,54],[44,60]]],{a:[[66,26],[76,24]]}]]},
 ankle:{c:["قف على أطراف القدمين","مشي على الجانب الخارجي للقدم"],p:[
 [[58,6],[58,16],[58,40],[64,26],[58,20],[[[58,53],[60,66],[68,68]],[[62,53],[64,66],[72,68]]]],
 [[58,10],[58,20],[58,44],[64,30],[58,24],[[[56,57],[52,70],[58,72]],[[64,55],[72,64],[78,68]]]]]},
 hipabd:{c:["استلقِ على جانبك","ارفع الرجل العلوية مستقيمة"],p:[
 [[14,60],[22,62],[50,64],[20,56],[12,50],[[[70,66],[92,66],[100,66]],[[68,60],[90,58],[98,58]]]],
 [[14,60],[22,62],[50,64],[20,56],[12,50],[[[70,66],[92,66],[100,66]],[[62,44],[74,26],[80,18]]]]]},
 fifa11:{c:["جري وتمارين تحريك","قوة وتوازن ثم جري وقطع"],p:[
 [[56,10],[56,20],[55,42],[62,28],[68,24],[[[68,48],[74,60],[82,58]],[[46,52],[38,62],[34,68]]],{a:[[48,28],[42,34]]}],
 [[58,16],[58,26],[58,50],[64,34],[58,28],[[[54,60],[50,70],[58,70]],[[62,60],[66,70],[74,70]]]]]},
 foam:{c:["دحرج الفخذ ببطء على الرولر","توقف عند النقطة المؤلمة"],p:[
 [[20,40],[26,44],[54,52],[24,54],[20,68],[[[72,58],[92,62],[100,60]]],{p:[['c',78,66,5]]}],
 [[20,46],[26,50],[54,56],[24,58],[20,70],[[[72,62],[92,64],[100,62]]],{p:[['c',66,66,5]]}]]},
 sleep:{c:["نوم في مواعيد ثابتة","ابتعد عن الشاشات قبل النوم"],p:[
 [[16,58],[24,60],[50,62],[22,54],[14,50],[[[68,64],[92,64],[100,64]]],{p:[['r',8,66,104,4],['c',12,52,6]]}],
 [[16,58],[24,60],[50,62],[22,54],[14,50],[[[68,64],[92,64],[100,64]]],{p:[['r',8,66,104,4],['c',12,52,6],['l',96,8,104,16],['l',104,8,96,16]]}]]},
 walk:{c:["مشي خفيف 15–20 دقيقة","ثم إطالة خفيفة"],p:[
 [[56,10],[56,20],[56,44],[62,30],[68,26],[[[64,56],[72,66],[80,66]],[[50,56],[44,66],[52,68]]],{a:[[50,30],[44,36]]}],
 [[60,26],[62,32],[52,50],[64,42],[76,50],[[[50,60],[48,70],[56,70]],[[70,58],[88,66],[96,64]]]]]}
};
window.__FIG=FIG;
function figSvg(id){var f=FIG[id];if(!f)return '';
 var w=f.p.length;var out='<div class="figs">';
 f.p.forEach(function(q,i){var s='<svg viewBox="0 0 120 76" class="fig"><line x1="4" y1="71" x2="116" y2="71" stroke="#2a3647" stroke-width="1.5"/>';
 var o=q[6]||{};
 (o.p||[]).forEach(function(pr){
 if(pr[0]=='r')s+='<rect x="'+pr[1]+'" y="'+pr[2]+'" width="'+pr[3]+'" height="'+pr[4]+'" fill="#33445a" rx="1.5"/>';
 else if(pr[0]=='c')s+='<circle cx="'+pr[1]+'" cy="'+pr[2]+'" r="'+pr[3]+'" fill="none" stroke="#54637a" stroke-width="2"/>';
 else if(pr[0]=='l')s+='<line x1="'+pr[1]+'" y1="'+pr[2]+'" x2="'+pr[3]+'" y2="'+pr[4]+'" stroke="#54637a" stroke-width="2"/>'});
 function L(a,b){s+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#f5a524" stroke-width="3.2" stroke-linecap="round"/>'}
 L(q[1],q[2]);L(q[1],q[3]);L(q[3],q[4]);
 if(o.a){L(q[1],o.a[0]);L(o.a[0],o.a[1])}
 q[5].forEach(function(l){L(q[2],l[0]);L(l[0],l[1]);L(l[1],l[2])});
 s+='<circle cx="'+q[0][0]+'" cy="'+q[0][1]+'" r="5.5" fill="#f5a524"/></svg>';
 out+='<div class="fg">'+s+'<div>'+(i+1)+'. '+h(f.c[i])+'</div></div>'});
 return out+'</div><p class="note">رسم توضيحي مبسط يطابق خطوات الشرح. استخدم الفيديو لتفاصيل الحركة.</p>'}

// ---------- home
VIEWS.home=function(){top('لياقة اللاعب');
 var done=LS.get('done',{}),n=Object.keys(done).length;
 var html='<div class="hero"><p style="margin:0 0 4px"><span class="tag">الإصدار '+APP_VERSION+'</span></p><h1>برامج اللياقة البدنية للاعب كرة القدم</h1><p>برامج جاهزة بالأسابيع والحصص، وشرح كل تمرين بالخطوات داخل التطبيق.</p><div class="stats"><span><b>'+D.programs.length+'</b> برنامجًا</span>'+exStat()+'</div></div>';
 html+='<input class="search" id="q" placeholder="ابحث عن تمرين أو برنامج أو فيديو..." dir="rtl"><div id="res"></div><div id="home">';
 html+='<h2>البرامج</h2><div class="grid">'+D.programs.map(function(p){return '<div class="card" data-go="program" data-arg="'+p.id+'"><div class="ic">'+catOf(p.cat)[2]+'</div><div class="ct">'+h(p.title)+'</div><div class="cs">'+p.weeks+' أسابيع · '+p.days+' حصص أسبوعيًا</div><div class="cs lv">'+h(p.level)+'</div></div>'}).join('')+'</div>';
 html+='<h2>الأقسام</h2><div class="grid">'+
 '<div class="card" data-go="ages"><div class="ic"><span data-mdm-ic="calendar"></span></div><div class="ct">خطط حسب السن وسنة الميلاد</div><div class="cs">أنظمة جاهزة كاملة من 6 سنوات حتى الكبار</div></div>'+
 '<div class="card" data-go="exlist" data-arg="all"><div class="ic"><span data-mdm-ic="book"></span></div><div class="ct">مكتبة التمارين</div><div class="cs">شرح وفيديو لكل تمرين</div></div>'+
 '<div class="card" data-go="videos"><div class="ic"><span data-mdm-ic="play"></span></div><div class="ct">مكتبة الفيديوهات</div><div class="cs">مرتبة حسب القسم</div></div>'+
 '<div class="card" data-go="tests"><div class="ic"><span data-mdm-ic="clock"></span></div><div class="ct">الاختبارات والمعايير</div><div class="cs">قارن نتيجتك (من دراسة)</div></div>'+
 '<div class="card" data-go="nutrition"><div class="ic"><span data-mdm-ic="food"></span></div><div class="ct">التغذية والاستشفاء</div><div class="cs">من بيان UEFA</div></div>'+
 '<div class="card" data-go="tools"><div class="ic"><span data-mdm-ic="dot"></span></div><div class="ct">الأدوات</div><div class="cs">نبض، 1RM، سرعة، وقت</div></div>'+
 '<div class="card" data-go="progress"><div class="ic"><span data-mdm-ic="chart"></span></div><div class="ct">متابعتي</div><div class="cs">'+n+' حصة مكتملة · سجل الاختبارات</div></div>'+
 '<div class="card" data-go="about"><div class="ic">ℹ</div><div class="ct">عن التطبيق</div><div class="cs">كيف يعمل وملاحظات الأمان</div></div></div></div>';
 app.innerHTML=html;
 var q=$('#q');q.oninput=function(){var s=q.value.trim().toLowerCase();var r=$('#res'),hm=$('#home');
 if(!s){r.innerHTML='';hm.style.display='';return}hm.style.display='none';
 var out='';
 D.programs.forEach(function(p){if((p.title+p.goal).toLowerCase().indexOf(s)>=0)out+='<div class="row" data-go="program" data-arg="'+p.id+'"> '+h(p.title)+'</div>'});
 Object.keys(D.ex).forEach(function(k){var e=D.ex[k];if((e.ar+' '+e.en+' '+e.purpose).toLowerCase().indexOf(s)>=0)out+='<div class="row" data-go="exercise" data-arg="'+k+'"> '+h(e.ar)+' <small>'+h(e.en)+'</small></div>'});
 Object.keys(D.videos).forEach(function(k){var v=D.videos[k];if((v.t+' '+v.ch).toLowerCase().indexOf(s)>=0)out+='<div class="row" data-v="'+k+'">▶ <span dir="auto">'+h(v.t)+'</span></div>'});
 r.innerHTML=out||'<p class="note">لا نتائج.</p>';bind()};
};
// ---------- program
VIEWS.program=function(id){var p=D.programs.filter(function(x){return x.id==id})[0];if(!p){top('البرنامج');app.innerHTML='<div class="box"><p>هذا البرنامج مش موجود في هذه النسخة. حدّث التطبيق لآخر نسخة.</p></div>';return}top(p.title);
 var wk=LS.get('wk_'+id,1);
 var html='<div class="box"><p>'+h(p.goal)+'</p><ul>'+p.features.map(function(f){return '<li>'+h(f)+'</li>'}).join('')+'</ul><div class="chips"><span>المدة: '+p.weeks+' أسابيع</span><span>'+p.days+' حصص أسبوعيًا</span><span>'+h(p.level)+'</span>'+(p.agemin!=null?'<span>السن المناسب: '+(p.agemax>=99?'من '+p.agemin+' سنة فما فوق':('من '+p.agemin+' إلى '+p.agemax+' سنة'))+'</span>':'')+'</div><p class="warn">'+h(p.note)+'</p></div>';
 if(p.apply)html+='<h2> كيف أطبقه</h2><div class="box apply">'+(p.apply.who?'<p><b>لمين:</b> '+h(p.apply.who)+'</p>':'')+(p.apply.notwho?'<p><b>لا يناسب:</b> '+h(p.apply.notwho)+'</p>':'')+(p.apply.when?'<p><b>إمتى:</b> '+h(p.apply.when)+'</p>':'')+(p.apply.where?'<p><b>فين:</b> '+h(p.apply.where)+'</p>':'')+(p.apply.tools?'<p><b>الأدوات وبدائلها:</b> '+h(p.apply.tools)+'</p>':'')+(p.apply.plan?'<p><b>خطة خطوة بخطوة:</b> '+h(p.apply.plan)+'</p>':'')+(p.apply.mode?'<p><b>مع الكورة ولا فردي؟</b> '+h(p.apply.mode)+'</p>':'')+'</div>';
 html+='<div class="tabs">';for(var w=1;w<=p.weeks;w++)html+='<button class="tab'+(w==wk?' on':'')+'" data-w="'+w+'">الأسبوع '+w+'</button>';html+='</div>';
 var done=LS.get('done',{});
 p.sessions.forEach(function(s,si){var key=p.id+'_'+wk+'_'+si;
 html+='<div class="sess"><div class="sh daylink" data-go="day" data-arg="'+p.id+':'+si+'"><b>'+h(s.name)+'</b><small>'+h(s.focus)+' — اضغط هنا لعرض كل تمارين اليوم </small></div><button class="daybtn" data-go="day" data-arg="'+p.id+':'+si+'"> شرح اليوم كامل — كل التمارين في صفحة واحدة</button><table>';
 s.blocks.forEach(function(b){var e=D.ex[b.ex];var idx=p.weeks==b.p.length?wk-1:(b.p.length==1?0:Math.floor((wk-1)/(p.weeks/b.p.length)));var pat=b.p[idx];
 var lab=pat==='1'?'':h(pat);
 html+='<tr data-go="exercise" data-arg="'+b.ex+'" data-day="'+p.id+':'+si+'"><td class="en">'+h(e.ar)+'<br><small class="gochip">شرح التمرين ›</small></td><td class="sr">'+lab+'</td><td class="rs">'+(b.rest!=='—'&&b.rest?'راحة '+h(b.rest):'')+'</td></tr>'});
 html+='</table><button class="daybtn" data-go="day" data-arg="'+p.id+':'+si+'"> كل تمارين اليوم في صفحة واحدة</button><button class="done'+(done[key]?' on':'')+'" data-k="'+key+'">'+(done[key]?' تمت الحصة':'تمت الحصة')+'</button></div>'});
 app.innerHTML=html;
 app.querySelectorAll('.tab').forEach(function(t){t.onclick=function(){LS.set('wk_'+id,+t.dataset.w);render()}});
 app.querySelectorAll('.done').forEach(function(b){b.onclick=function(e){e.stopPropagation();var d=LS.get('done',{});if(d[b.dataset.k])delete d[b.dataset.k];else d[b.dataset.k]=new Date().toISOString().slice(0,10);LS.set('done',d);render()}});
};
// ---------- exercise
function exHtml(id){var e=D.ex[id];if(!e)return '<div class="box"><p>هذا التمرين مش موجود في هذه النسخة.</p></div>';
 var vs=vidsFor(e);
 var html='<div class="box"><div class="en2">'+h(e.en)+'</div><span class="tag">'+catOf(e.cat)[2]+' '+h(catOf(e.cat)[1])+'</span>'+(e.age?'<span class="tag age"> '+h(e.age)+'</span>':'')+'<h3 style="margin:6px 0 2px">لماذا هذا التمرين؟</h3><p>'+h(e.purpose)+'</p><p><b>الأدوات:</b> '+h(e.equip)+'</p>'+(e.m?'<p><b>العضلات الرئيسية:</b> '+e.m.map(h).join('، ')+'</p>':'')+'</div>';
 html+=(FIG[id]?'<h2>رسم الحركة</h2>'+figSvg(id):'')+'<h2>طريقة الأداء</h2><ol class="steps">'+e.steps.map(function(s){return '<li>'+h(s)+'</li>'}).join('')+'</ol>';
 if(e.c)html+='<h2>نقاط فنية مهمة</h2><ul class="bad">'+e.c.map(function(s){return '<li>'+h(s)+'</li>'}).join('')+(e.b?'<li><b>التنفس:</b> '+h(e.b)+'</li>':'')+'</ul>';
 html+='<h2>أخطاء شائعة</h2><ul class="bad">'+e.mistakes.map(function(s){return '<li>'+h(s)+'</li>'}).join('')+'</ul>';
 if(e.s)html+='<div class="box"><p class="warn"> '+h(e.s)+'</p></div>';
 if(e.pe||e.ph)html+='<h2>التدرج</h2><ul class="bad">'+(e.pe?'<li><b>أسهل:</b> '+h(e.pe)+'</li>':'')+(e.ph?'<li><b>أصعب:</b> '+h(e.ph)+'</li>':'')+'</ul>';
 if(e.d)html+='<div class="box"><p><b>الجرعة المقترحة:</b> '+h(e.d)+'</p></div>';
 if(e.terms)html+='<h2> مصطلحات إنجليزي</h2><div class="box terms">'+e.terms.map(function(t){return '<p class="term"><b dir="ltr">'+h(t[0])+'</b> = '+h(t[1])+' <span class="pron">(تُنطق: '+h(t[2])+')</span></p>'}).join('')+'</div>';
 if(e.note)html+='<p class="note"> '+h(e.note)+'</p>';
 html+=((e.vids&&e.vids.length)||SPEC[e.vg]?'<h2>فيديوهات شرح التمرين</h2><p class="note">مختارة بحسب العنوان. شاهد أكثر من فيديو وقارن.</p>':'<h2>فيديوهات من قسم: '+h(catOf(e.cat)[1])+'</h2><p class="note">فيديوهات عامة في نفس المجال وليست شرحًا لهذا التمرين بالذات. شاهد العنوان قبل التشغيل. المزيد في مكتبة الفيديوهات.</p>')+'<div class="vgrid">'+vs.map(vcard).join('')+'</div>';
 return html;
};
VIEWS.exercise=function(id){var e=D.ex[id];if(!e){top('التمرين');app.innerHTML='<div class="box"><p>هذا التمرين مش موجود في هذه النسخة. حدّث التطبيق لآخر نسخة.</p></div>';return}top(e.ar);
 var ctx=window._dayCtx;
 app.innerHTML=(ctx?'<button class="daybtn" data-go="day" data-arg="'+ctx+'"> هذا التمرين ضمن يوم كامل — اضغط لعرض كل تمارين اليوم</button>':'')+exHtml(id)+(ctx?'<button class="daybtn" data-go="day" data-arg="'+ctx+'"> عرض كل تمارين اليوم في صفحة واحدة</button>':'');
};
VIEWS.day=function(arg){var parts=String(arg).split(':');var pid=parts[0],si=+parts[1];
 var p=D.programs.filter(function(x){return x.id==pid})[0];
 if(!p||!p.sessions[si]){top('اليوم');app.innerHTML='<div class="box"><p>هذا اليوم مش موجود.</p></div>';return}
 var s=p.sessions[si];var wk=LS.get('wk_'+pid,1);
 top(p.title+' — '+s.name);
 var html='<div class="box"><h3>'+h(s.name)+'</h3><p>'+h(s.focus)+'</p><p class="note">شرح كل تمارين اليوم بالترتيب — الأسبوع '+wk+'. اضغط "فتح منفصلًا" لصفحة التمرين وحدها.</p></div>';
 s.blocks.forEach(function(b){var e=D.ex[b.ex];if(!e)return;
 var idx=p.weeks==b.p.length?wk-1:(b.p.length==1?0:Math.floor((wk-1)/(p.weeks/b.p.length)));var pat=b.p[idx];
 var lab=pat==='1'?'':h(pat);var rest=(b.rest!=='—'&&b.rest)?' · راحة '+h(b.rest):'';
 html+='<div class="dayex"><div class="dayexh"><b>'+h(e.ar)+'</b><span class="tag">'+lab+rest+'</span><small class="gochip" data-go="exercise" data-arg="'+b.ex+'">فتح منفصلًا ›</small></div>'+exHtml(b.ex)+'</div>'});
 app.innerHTML=html;
};

VIEWS.ages=function(){top('خطط حسب السن');
 var y=new Date().getFullYear();
 var html='<div class="box"><p>اختار سنة ميلاد اللاعب أو عمره، وخذ نظامًا جاهزًا كاملًا مركّبًا من برامج التطبيق — لا حاجة لتجميع تمارين بنفسك.</p></div>';
 D.bands.forEach(function(b){
 var by1=y-b.amax,by2=y-b.amin;
 html+='<div class="card" data-go="ageband" data-arg="'+b.id+'"><div class="ic"><span data-mdm-ic="calendar"></span></div><div class="ct">'+h(b.title)+'</div><div class="cs">مواليد '+by1+' - '+by2+' · '+b.phases.length+' مراحل جاهزة</div></div>'});
 app.innerHTML=html;
};
VIEWS.ageband=function(id){var b=D.bands.filter(function(x){return x.id==id})[0];
 if(!b){top('الخطة');app.innerHTML='<div class="box"><p>هذه الفئة مش موجودة.</p></div>';return}
 var y=new Date().getFullYear();top(b.title);
 var html='<div class="box"><div class="chips"><span>العمر: من '+b.amin+' إلى '+(b.amax>=99?'فما فوق':b.amax+' سنة')+'</span><span>مواليد '+(y-b.amax)+' - '+(y-b.amin)+'</span></div></div>';
 html+='<div class="box"><p class="warn"> '+h(b.safety)+'</p></div>';
 html+='<h2>النظام الجاهز</h2>';
 b.phases.forEach(function(ph){var pr=D.programs.filter(function(x){return x.id==ph.prog})[0];
 html+='<div class="card" data-go="program" data-arg="'+ph.prog+'"><div class="ic">'+catOf(pr.cat)[2]+'</div><div class="ct">'+h(ph.span)+': '+h(pr.title)+'</div><div class="cs">'+h(ph.layout)+'</div></div>'});
 html+='<p class="note">كل مرحلة تفتح برنامجًا كاملًا بجداوله وأسابيعه داخل التطبيق. التدرج بين المراحل بالترتيب المعروض.</p>';
 if(b.home)html+='<h2> في البيت: استشفاء ونوم وإطالات</h2><div class="box"><ul class="bad">'+b.home.map(function(x){return '<li>'+h(x)+'</li>'}).join('')+'</ul></div>';
 if(b.food)html+='<h2> التغذية: قبل وبعد ويوميًا والترطيب</h2><div class="box"><ul class="bad">'+b.food.map(function(x){return '<li>'+h(x)+'</li>'}).join('')+'</ul></div>';
 if(b.avoid)html+='<h2> ما يُتجنَّب يوم المباراة وحول التدريب</h2><div class="box"><ul class="bad">'+b.avoid.map(function(x){return '<li>'+h(x)+'</li>'}).join('')+'</ul></div>';
 if(b.qa)html+='<h2> أسئلة اللاعبين والأهالي</h2>'+b.qa.map(function(q){return '<div class="box"><p><b>س: '+h(q[0])+'</b></p><p>ج: '+h(q[1])+'</p></div>'}).join('');
 html+='<p class="note">مصادر الإرشادات داخل البنود بين قوسين: بيان UEFA للتغذية 2021 (أرقامه للكبار المحترفين)، مقالات النوم والفوم رولينج والإحماء (Science for Sport)، بيان إجماع تدريب قوة الناشئين 2014. ما ليس له مصدر مذكور "إرشاد عام". هذه إرشادات عامة وليست نصيحة طبية؛ الحالات الخاصة (مرض، وزن، ألم مستمر) تُراجع فيها طبيب أو أخصائي تغذية.</p>';
 app.innerHTML=html;
};
VIEWS.exlist=function(cat){top('مكتبة التمارين');
 var html='<div class="tabs">'+[['all','الكل']].concat(D.cats.map(function(c){return [c[0],c[1]]})).map(function(c){return '<button class="tab'+(c[0]==cat?' on':'')+'" data-c="'+c[0]+'">'+c[1]+'</button>'}).join('')+'</div>';
 Object.keys(D.ex).forEach(function(k){var e=D.ex[k];if(cat!='all'&&e.cat!=cat)return;html+='<div class="row" data-go="exercise" data-arg="'+k+'"><span>'+catOf(e.cat)[2]+' '+h(e.ar)+'</span><small>'+h(e.en)+'</small></div>'});
 app.innerHTML=html;
 app.querySelectorAll('.tab').forEach(function(t){t.onclick=function(){stack[stack.length-1][1]=t.dataset.c;render()}});
};
VIEWS.videos=function(g){g=g||'speed';top('مكتبة الفيديوهات');
 var names={speed:'السرعة',ladder:'سلم السرعة',cod:'الرشاقة',strength:'القوة',squat:'القرفصاء',rdl:'الرفعة الرومانية',nordic:'نوردك',bss:'القرفصاء البلغاري',power:'القوة الانفجارية',boxjump:'القفز على الصندوق',medball:'الكرة الطبية',endurance:'التحمل',yoyo:"Yo-Yo",mobility:'المرونة',warmup:'الإحماء',core:'الجذع',injury:'الوقاية',recovery:'الاستشفاء',kids:'الفئات السنية',gym:'الجيم'};
 var html='<div class="tabs">'+Object.keys(D.groups).map(function(k){return '<button class="tab'+(k==g?' on':'')+'" data-g="'+k+'">'+(names[k]||k)+' ('+D.groups[k].length+')</button>'}).join('')+'</div><p class="note">كل الفيديوهات من يوتيوب وتُشغَّل داخل التطبيق. تحتاج إنترنت.</p><div class="vgrid">'+D.groups[g].map(vcard).join('')+'</div>';
 app.innerHTML=html;
 app.querySelectorAll('.tab').forEach(function(t){t.onclick=function(){stack[stack.length-1][1]=t.dataset.g;render()}});
};
// ---------- tools
VIEWS.tools=function(){top('الأدوات');
 app.innerHTML='<div class="box"><h3>مناطق النبض</h3><label>العمر <input id="age" type="number" value="18"></label><label>نبض الراحة (اختياري) <input id="rhr" type="number" placeholder="60"></label><div id="o1" class="out"></div><p class="note">تقدير بالمعادلة 220 ناقص العمر. هو تقدير عام فقط وقد يختلف عنك بعشرات النبضات.</p></div>'+
 '<div class="box"><h3>تقدير 1RM (أقصى وزن لتكرار واحد)</h3><label>الوزن (كجم) <input id="w" type="number"></label><label>التكرارات (1 إلى 10) <input id="r" type="number"></label><div id="o2" class="out"></div><p class="note">معادلة Epley. لا تحاول رفع 1RM فعلي بدون مشرف.</p></div>'+
 '<div class="box"><h3>السرعة من زمن المسافة</h3><label>المسافة (م) <input id="dist" type="number" value="30"></label><label>الزمن (ثانية) <input id="tm" type="number" step="0.01"></label><div id="o3" class="out"></div></div>'+
 '<div class="box"><h3>مدة الراحة الموصى بها</h3><div class="out">سرعة وقفز قصوى: 90 ثانية إلى 3 دقائق<br>قوة: 2 إلى 3 دقائق<br>رشاقة: 60 إلى 90 ثانية<br>تحمل متقطع: حسب البرنامج</div></div>';
 function c1(){var a=+$('#age').value,r=+$('#rhr').value;if(!a)return $('#o1').textContent='';var mx=220-a,o='أقصى نبض تقديري: '+mx+'<br>';
 [[50,60,'استشفاء'],[60,70,'هوائي خفيف'],[70,80,'هوائي متوسط'],[80,90,'عتبة / فترات'],[90,100,'أقصى']].forEach(function(z){var lo,hi;if(r){lo=Math.round(r+(mx-r)*z[0]/100);hi=Math.round(r+(mx-r)*z[1]/100)}else{lo=Math.round(mx*z[0]/100);hi=Math.round(mx*z[1]/100)}o+=z[2]+': '+lo+' إلى '+hi+'<br>'});$('#o1').innerHTML=o}
 function c2(){var w=+$('#w').value,r=+$('#r').value;if(!w||!r||r<1||r>10)return $('#o2').textContent='';var m=Math.round(w*(1+r/30));$('#o2').innerHTML='1RM تقديري: '+m+' كجم<br>'+[60,70,80,90].map(function(p){return p+'%: '+Math.round(m*p/100)+' كجم'}).join(' · ')}
 function c3(){var d=+$('#dist').value,t=+$('#tm').value;if(!d||!t)return $('#o3').textContent='';var ms=d/t;$('#o3').innerHTML='السرعة: '+ms.toFixed(2)+' م/ث = '+(ms*3.6).toFixed(1)+' كم/س'}
 ['age','rhr'].forEach(function(i){$('#'+i).oninput=c1});['w','r'].forEach(function(i){$('#'+i).oninput=c2});['dist','tm'].forEach(function(i){$('#'+i).oninput=c3});c1();
};
// ---------- progress
VIEWS.progress=function(){top('متابعتي');
 var done=LS.get('done',{}),log=LS.get('log',[]);
 var keys=Object.keys(done);
 var html='<div class="box"><p style="margin:0"><span class="tag">إصدار التطبيق: '+APP_VERSION+'</span></p></div><div class="box"><h3>الحصص المكتملة: '+keys.length+'</h3>';
 var by={};keys.forEach(function(k){var p=k.split('_')[0];by[p]=(by[p]||0)+1});
 Object.keys(by).forEach(function(p){var pr=D.programs.filter(function(x){return x.id==p})[0];if(pr)html+='<div class="row nop">'+h(pr.title)+' <small>'+by[p]+' حصة</small></div>'});
 if(!keys.length)html+='<p class="note">اضغط "تمت الحصة" داخل أي برنامج لتظهر هنا.</p>';html+='</div>';
 html+='<div class="box"><h3>سجل الاختبارات</h3><label>نوع الاختبار <select id="tt"><option>سرعة 10م (ث)</option><option>سرعة 20م (ث)</option><option>سرعة 30م (ث)</option><option>5-10-5 (ث)</option><option>قفز أفقي (سم)</option><option>قفز عمودي (سم)</option><option>Yo-Yo (مستوى/مسافة)</option><option>الوزن (كجم)</option></select></label><label>القيمة <input id="tv" type="number" step="0.01"></label><button class="btn" id="ts">حفظ</button>';
 var types={};log.forEach(function(l){(types[l.t]=types[l.t]||[]).push(l)});
 Object.keys(types).forEach(function(t){var a=types[t];html+='<div class="lg"><b>'+h(t)+'</b>';a.slice(-8).forEach(function(l){html+='<span>'+l.d+': '+l.v+'</span>'});
 if(a.length>1){var d=a[a.length-1].v-a[0].v;html+='<em>التغير من أول قياس: '+(d>0?'+':'')+Math.round(d*100)/100+'</em>'}html+='</div>'});
 html+='<p class="note">البيانات محفوظة على هاتفك فقط.</p></div>';
 app.innerHTML=html;
 $('#ts').onclick=function(){var v=parseFloat($('#tv').value);if(isNaN(v))return;log.push({t:$('#tt').value,v:v,d:new Date().toISOString().slice(0,10)});LS.set('log',log);render()};
};
VIEWS.about=function(){top('عن التطبيق');
 app.innerHTML='<div class="box"><p style="margin:0"><span class="tag">الإصدار '+APP_VERSION+'</span></p><h3>كيف يعمل</h3><p>البرامج والتمارين والشرح مكتوبة داخل التطبيق وتعمل بدون إنترنت. الفيديوهات تُشغَّل داخل التطبيق من يوتيوب وتحتاج إنترنت.</p><h3>الفيديوهات</h3><p>اخترنا الفيديوهات من نتائج البحث حسب العنوان والقناة، ولم تُراجَع كلها مشاهدةً كاملة. إن لم يناسبك فيديو فجرّب غيره في نفس التمرين.</p><h3>الأمان</h3><p>البرامج عامة وليست علاجًا طبيًا. ابدأ بالتقنية قبل الشدة. الأوزان الثقيلة والقفز العالي تحت إشراف مدرب للفئات الصغيرة. أي ألم حاد أو دوار: توقف فورًا وراجع مختصًا.</p><h3>الخصوصية</h3><p>لا حسابات ولا إعلانات ولا ذكاء اصطناعي. سجلك محفوظ على الهاتف فقط.</p><h3>خطط حسب السن (v15)</h3><p>صفحة "خطط حسب السن وسنة الميلاد" في الرئيسية تعطي نظامًا جاهزًا لكل فئة عمرية (6-9، 10-12، 13-15، 16-18، فوق 18) مركّبًا من برامج التطبيق نفسها بالترتيب، مع ملصق السن المناسب على كل برنامج وكل تمرين. أعمار FIFA 11+ (من 14) و11+ Kids (7-13) من دراسات منشورة؛ باقي الحدود إرشاد عام مُشار إليه.</p><h3>التنقل (v14)</h3><p>اضغط اسم الحصة أو زر "شرح اليوم كامل" (أعلى وأسفل كل حصة) لعرض كل تمارين اليوم في صفحة واحدة. ومن صفحة أي تمرين داخل برنامج يوجد زر للعودة لصفحة اليوم الكاملة.</p><h3>كيف أطبقه (v13)</h3><p>كل برنامج يعرض: لمين يناسب ومن لا يناسبه، إمتى تطبقه في الأسبوع والموسم وعلاقته بالمباريات، أين تتدرب، الأدوات وبدائلها الرخيصة، خطة خطوة بخطوة، وهل يعمل بجانب تدريب الكرة أم فرديًا. ما ليس مربوطًا بدراسة محددة مُشار إليه كإرشاد عام.</p><h3>مصطلحات إنجليزي (v13)</h3><p>كل تمرين يعرض أهم المصطلحات الإنجليزية المستخدمة في اسمه وخطواته مع المعنى والنطق بالحروف العربية.</p><h3>مصادر الشرح الموسع (v12) — قُرئت فعلًا</h3><p style="font-size:13px">صفحات تمارين ExRx.net (قرفصاء، طعنات، ضغط، سحب، رفعة رومانية، سمانة، صعود، بلانك أمامي وجانبي، بيرد دوج، سبليت سكوات، جلوت هام، جسر أرداف، قفز صندوق، قفز أفقي)؛ مقالات Science for Sport (تطوير السرعة في الكرة، البليومترك، الرشاقة، المباريات المصغرة، اختبار Yo-Yo IR1، الإحماء، القفز الرأسي، 10x10، الفوم رولينج، النوم والرياضة)؛ مكتبة ACE (Dead Bug)؛ مراجعة كوبنهاجن المنهجية PMC8486394؛ Helgerud 2006 لفترات 15/15 عبر ملخص SDSU؛ World Athletics (بناء القاعدة الهوائية)؛ معايير الاختبارات من PMC11751035.</p></div>'};
// ---------- tests & norms (v2)
var NORMS={
 src:{title:'Normative and limit values of speed, endurance and power tests results of young football players (Frontiers/PMC, 2025)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11751035/',note:'491 لاعبًا ذكرًا تقريبًا (495 في الدراسة) من أكاديمية واحدة في بولندا، أعمار 12 إلى 16. القيم مرجع للمقارنة وليست معايير مصرية.'},
 cols:['P3','P10','P25','P50','P75','P90','P97'],
 tests:{
 s5:{n:'سرعة 5 م (ث)',low:true,d:{12:[1.323,1.239,1.217,1.17,1.117,1.078,1.033],13:[1.367,1.269,1.193,1.147,1.099,1.061,1.036],14:[1.25,1.182,1.141,1.087,1.033,0.98,0.967],15:[1.251,1.176,1.109,1.068,1.025,0.992,0.961],16:[1.197,1.152,1.1,1.053,1.007,0.969,0.941]}},
 s10:{n:'سرعة 10 م (ث)',low:true,d:{12:[2.149,2.102,2.059,1.984,1.928,1.873,1.813],13:[2.192,2.115,2.009,1.935,1.869,1.812,1.769],14:[2.028,1.967,1.9,1.842,1.788,1.746,1.725],15:[1.964,1.937,1.864,1.803,1.764,1.719,1.688],16:[1.965,1.904,1.844,1.788,1.729,1.69,1.651]}},
 s30:{n:'سرعة 30 م (ث)',low:true,d:{12:[5.292,5.063,4.974,4.862,4.683,4.554,4.395],13:[5.08,4.963,4.809,4.65,4.484,4.352,4.312],14:[4.825,4.663,4.5,4.372,4.282,4.17,4.126],15:[4.617,4.461,4.348,4.268,4.172,4.122,4.093],16:[4.573,4.462,4.315,4.22,4.123,4.046,3.957]}},
 lj:{n:'قفز أفقي (سم)',low:false,d:{12:[170,177,180,195,204,214,227],13:[180,187,196,203,218,232,246],14:[195,201,210,223,234,248,268],15:[201,212,222,232,240,246,252],16:[201,212,228,235,244,255,260]}},
 mas:{n:'السرعة الهوائية القصوى MAS من اختبار 30-15 (م/ث)',low:false,d:{12:[4.0,4.1,4.2,4.3,4.6,4.7,4.8],13:[4.1,4.2,4.3,4.4,4.7,4.8,4.9],14:[4.1,4.2,4.4,4.7,4.9,5.0,5.0],15:[4.1,4.2,4.6,4.8,4.9,5.1,5.2],16:[4.3,4.4,4.7,4.9,5.0,5.1,5.4]}}
 }};
var HOW=[
 ['سرعة 5 و10 و30 م','علّم الخطوط. ابدأ من وقفة ثابتة والقدم الأمامية خلف خط البداية. اجرِ بأقصى سرعة وقس الزمن بساعة توقيت أو بوابات ضوئية. التوقيت اليدوي أقل دقة. خذ أفضل محاولة من 2 إلى 3 مع راحة كاملة.'],
 ['القفز الأفقي','قدمان خلف خط، ارجع بالذراعين واقفز للأمام لأبعد مسافة. اهبط بثبات وقس من الخط إلى أقرب كعب. خذ أفضل 3 محاولات.'],
 ['اختبار 30-15 (IFT)','اختبار تحمل متقطع بجري 30 ثانية وراحة 15 ثانية مع صوت مسجل خاص. ينتج منه سرعة VIFT وتُقدَّر MAS = VIFT × 0.8 كما في الدراسة. يحتاج التسجيل الرسمي ومشرف.'],
 ['اختبار Yo-Yo IR1','موصوف في تمرين Yo-Yo داخل مكتبة التمارين. الجري بين خطين (20م ذهاب وعودة) مع إشارة صوتية و10 ثوانٍ راحة بين كل جولتين. النتيجة = إجمالي المسافة بالمتر. سجّلها في متابعتي وقارنها بالجدول أدناه.'],
 ['5-10-5','موصوف في مكتبة التمارين. سجل الزمن في متابعتي. لا نعرض له معايير.']];
var YOYO=[
 ['منتخب وطني','رجال','18','2260 ± 80'],
 ['منتخب وطني','رجال','24','2040 ± 60'],
 ['منتخب وطني','رجال','17','2092 ± 260'],
 ['منتخب وطني','سيدات','17','1224 ± 255'],
 ['تحت 17 سنة','رجال','60','1556 ± 478']];
VIEWS.tests=function(){top('الاختبارات والمعايير');
 var opts='';Object.keys(NORMS.tests).forEach(function(k){opts+='<option value="'+k+'">'+NORMS.tests[k].n+'</option>'});
 var html='<div class="box"><h3>قارن نتيجتك</h3><label>الاختبار <select id="nt">'+opts+'</select></label><label>العمر (12 إلى 16) <input id="na" type="number" value="14"></label><label>نتيجتك <input id="nv" type="number" step="0.001"></label><div class="out" id="no">أدخل نتيجتك.</div><p class="note">'+NORMS.src.note+' العمر خارج 12 إلى 16 مفيش له جدول هنا.</p></div>';
 html+='<div id="nt2"></div><div class="box"><h3>طريقة الاختبارات</h3>'+HOW.map(function(x){return '<p><b>'+h(x[0])+':</b> '+h(x[1])+'</p>'}).join('')+'</div>';
 html+='<div class="box"><h3>المصدر</h3><p class="note" dir="ltr">'+h(NORMS.src.title)+'<br>'+h(NORMS.src.url)+'</p><p class="note">قرأت جداول الدراسة نفسها. لا تقيّم نفسك بنتيجة واحدة. النمو يختلف من لاعب لآخر.</p></div>';
 html+='<div class="box"><h3>اختبار Yo-Yo IR1: متوسطات مقروءة من الأدبيات (كرة القدم)</h3><div class="sc"><table class="nt"><tr><th>الفئة</th><th>الجنس</th><th>العدد</th><th>المتوسط ± الانحراف (م)</th></tr>'+YOYO.map(function(x){return '<tr><td>'+x[0]+'</td><td>'+x[1]+'</td><td>'+x[2]+'</td><td dir="ltr">'+x[3]+'</td></tr>'}).join('')+'</table></div><p class="note">هذه متوسطات مستويات مختلفة وليست جدول نسب مئوية. قارن بحذر: ظروف الاختبار والصوت الرسمي تؤثر على النتيجة.</p><p class="note" dir="ltr">Source (read): sportscienceinsider.com/yo-yo-test, table adapted from Haff & Triplett (2015), Essentials of Strength Training and Conditioning.</p></div>';
 app.innerHTML=html;
 function tbl(){var t=NORMS.tests[$('#nt').value],r='<div class="box"><h3>'+h(t.n)+' (حسب العمر والنسبة المئوية)</h3><div class="sc"><table class="nt"><tr><th>العمر</th>'+NORMS.cols.map(function(c){return '<th>'+c+'</th>'}).join('')+'</tr>';
 [12,13,14,15,16].forEach(function(a){r+='<tr><td>'+a+'</td>'+t.d[a].map(function(x){return '<td>'+x+'</td>'}).join('')+'</tr>'});$('#nt2').innerHTML=r+'</table></div><p class="note">P50 = المتوسط. في اختبارات الزمن القيمة الأقل أفضل.</p></div>'}
 function cmp(){tbl();var t=NORMS.tests[$('#nt').value],a=+$('#na').value,v=parseFloat($('#nv').value),o=$('#no');
 if(!(a>=12&&a<=16)||isNaN(v)){o.textContent='أدخل العمر بين 12 و16 ونتيجتك.';return}
 var d=t.d[a],pos=-1;
 for(var i=0;i<7;i++){var ok=t.low?v<=d[i]:v>=d[i];if(ok)pos=i}
 var txt;if(pos<0)txt='أقل من P3 في هذه المجموعة.';else if(pos==6)txt='عند P97 أو أفضل.';else txt='أفضل من حوالي '+['3%','10%','25%','50%','75%','90%','97%'][pos]+' من اللاعبين في عينة الدراسة (بين '+NORMS.cols[pos]+' و'+NORMS.cols[pos+1]+').';
 o.textContent=txt}
 $('#nt').onchange=cmp;$('#na').oninput=cmp;$('#nv').oninput=cmp;cmp();
};
// ---------- nutrition (v2)
VIEWS.nutrition=function(){top('التغذية والاستشفاء');
 app.innerHTML='<div class="box warn">المصدر بيان خبراء UEFA للتغذية عند لاعبي كرة القدم المحترفين الكبار. الأرقام لهم. للاعب تحت 18 أو للحالات الخاصة (وزن، مرض، حساسية) راجع مدربك أو أخصائي تغذية.</div>'+
 '<div class="box"><h3>حاسبة بالجرام حسب وزنك</h3><label>وزنك (كجم) <input id="bw" type="number" placeholder="70"></label><div class="out" id="no2">أدخل وزنك.</div></div>'+
 '<div class="box"><h3>أهم النقاط (من البيان)</h3><ul>'+
 '<li><b>قبل المباراة بيوم:</b> كربوهيدرات 6 إلى 8 جم لكل كجم من وزن الجسم في اليوم.</li>'+
 '<li><b>وجبة ما قبل المباراة:</b> 1 إلى 3 جم كربوهيدرات لكل كجم قبل المباراة بـ3 إلى 4 ساعات، سهلة الهضم وتشعرك بالراحة.</li>'+
 '<li><b>أثناء المباراة:</b> نحو 30 إلى 60 جم كربوهيدرات في الساعة بعد الإحماء وفي الاستراحة، مع سوائل.</li>'+
 '<li><b>بعد المباراة:</b> نحو 1 جم كربوهيدرات لكل كجم في الساعة لمدة 4 ساعات، مع بروتين وسوائل.</li>'+
 '<li><b>البروتين:</b> 1.6 إلى 2.2 جم لكل كجم في اليوم، موزعة على 3 إلى 4 وجبات بنحو 0.4 جم لكل كجم للوجبة. غالبًا تكفي الأطعمة العادية.</li>'+
 '<li><b>السوائل:</b> لا تعتمد على العطش وحده في التدريب والمباريات. اعرف كم تفقد من عرق وضع خطة شرب.</li></ul></div>'+
 '<div class="box"><h3>الاستشفاء</h3><p>جرّب الإحماء والتبريد والإطالة والتدليك بالرولر من مكتبة التمارين، وشاهد فيديوهات الاستشفاء والنوم في مكتبة الفيديوهات. ننصح بنوم كافٍ، لكن لا نذكر رقمًا لأنني لم أقرأ مصدرًا له.</p><div class="row" data-go="exlist" data-arg="recovery">تمارين الاستشفاء ›</div><div class="row" data-go="videos" data-arg="recovery">فيديوهات الاستشفاء ›</div></div>'+
 '<div class="box"><h3>المصدر</h3><p class="note" dir="ltr">Collins J, et al. UEFA expert group statement on nutrition in elite football. Br J Sports Med 2021;55:416-442.<br>https://bjsm.bmj.com/content/bjsports/55/8/416.full.pdf</p></div>';
 $('#bw').oninput=function(){var w=+$('#bw').value;if(!w)return $('#no2').textContent='أدخل وزنك.';
 $('#no2').innerHTML='قبل المباراة بيوم: '+Math.round(w*6)+' إلى '+Math.round(w*8)+' جم كربوهيدرات يوميًا<br>وجبة قبل المباراة بـ3-4 ساعات: '+Math.round(w)+' إلى '+Math.round(w*3)+' جم كربوهيدرات<br>بعد المباراة: نحو '+Math.round(w)+' جم كربوهيدرات في الساعة لـ4 ساعات<br>بروتين يوميًا: '+Math.round(w*1.6)+' إلى '+Math.round(w*2.2)+' جم<br>بروتين لكل وجبة: نحو '+Math.round(w*0.4)+' جم'};
};
VIEWS.programs=function(){top('البرامج');
 var html='<div class="grid">'+D.programs.map(function(p){return '<div class="card" data-go="program" data-arg="'+p.id+'"><div class="ic">'+catOf(p.cat)[2]+'</div><div class="ct">'+h(p.title)+'</div><div class="cs">'+p.weeks+' أسابيع · '+p.days+' حصص أسبوعيًا</div><div class="cs lv">'+h(p.level)+'</div></div>'}).join('')+'</div>';
 app.innerHTML=html};
function tab(t){stack=[[t,t=='exlist'?'all':undefined]];render()}
document.querySelectorAll('#nav button').forEach(function(b){b.onclick=function(){tab(b.dataset.t)}});
var _srch=$('#srch');if(_srch)_srch.onclick=function(){stack=[['home']];render();setTimeout(function(){var q=$('#q');if(q){q.focus()}},50)};
// start
$('#back').onclick=function(){back()};
stack=[['home']];if(location.hash.length>1){var hp=location.hash.slice(1).split('/');stack.push([hp[0],hp[1]])}render();
})();
