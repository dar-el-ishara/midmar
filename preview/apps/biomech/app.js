var APP=$("#app");
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return "0123456789"[+d]})}
function z(n){return arNum(n)}

var SICO={
 academy:["#F07827",'<svg viewBox="0 0 24 24"><path d="M4 5h9a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3z"/><path d="M20 5h-4v14h4z"/></svg>'],
 muscles:["#F07827",'<svg viewBox="0 0 24 24"><path d="M6 5c4 0 6 2 6 6s-2 8-6 8"/><path d="M18 5c-3 1-4 4-4 7"/></svg>'],
 joints:["#8c1c2b",'<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="16" r="3"/><path d="M10 10l4 4"/></svg>'],
 running:["#F07827",'<svg viewBox="0 0 24 24"><circle cx="14" cy="4" r="2"/><path d="M12 7l-3 5 4 3-2 5"/><path d="M9 12l-4 1"/></svg>'],
 kick:["#1f2328",'<svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M12 13l7-6"/><path d="M15 4l4 3"/></svg>'],
 jump:["#F07827",'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><path d="M12 8v5l-3 4"/><path d="M12 13l3 4"/><path d="M5 21h14"/></svg>'],
 cod:["#8c1c2b",'<svg viewBox="0 0 24 24"><path d="M4 18l6-8 4 4 6-9"/><path d="M16 5h4v4"/></svg>'],
 video:["#1f2328",'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10l6-3v10l-6-3"/></svg>'],
 measure:["#1f2328",'<svg viewBox="0 0 24 24"><path d="M4 14l10-10 6 6-10 10z"/><path d="M8 10l2 2M11 7l2 2"/></svg>'],
 tests:["#F07827",'<svg viewBox="0 0 24 24"><path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M12 15v5"/><path d="M8 20h8"/></svg>'],
 exercises:["#F07827",'<svg viewBox="0 0 24 24"><path d="M4 12h4l2-4 3 8 2-4h5"/></svg>'],
 sim:["#1f2328",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 12l5-3"/></svg>'],
 football:["#8c1c2b",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8l4 3-2 5h-4l-2-5z"/></svg>'],
 youth:["#1f2328",'<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="2"/><path d="M12 9v6"/><path d="M8 12h8"/><path d="M9 21l3-6 3 6"/></svg>'],
 gloss:["#F07827",'<svg viewBox="0 0 24 24"><path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M9 8h5M9 12h5"/></svg>'],
 assistant:["#F07827",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><path d="M12 17h.01"/></svg>'],
 refs:["#1f2328",'<svg viewBox="0 0 24 24"><path d="M6 4h9l4 4v12H6z"/><path d="M9 9h6M9 13h6"/></svg>'],
 status:["#8c1c2b",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>'],
 def:["#F07827",'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></svg>']
};
var APP_INTRO={t:"",sub:"علم الميكانيكا الحيوية لكل حركة في جسم اللاعب، وكيف يتحرك.",pts:["مشروح بطريقة بسيطة وتفاعلية، وبأسلوب مفهوم","الرسومات والتفاعل يوضحان لك كل وضعية","دروس واختبارات وتمارين بصور متحركة تشرح كل وضعية"],btn:"ابدأ"};

function numSize(root){
 var g=/[0-9]+(?:[٫][0-9]+)?/g;
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
 var pn=n.parentNode;
 if(!pn||pn.nodeType!==1)return;
 if(/^(SELECT|OPTION|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(pn.tagName||""))return;
 if(pn.classList&&pn.classList.contains("n18"))return;
 var v=n.nodeValue||"";g.lastIndex=0;if(!g.test(v))return;
 if(parseFloat(getComputedStyle(pn).fontSize)>=18)return;
 var frag=document.createDocumentFragment(),last=0,m;g.lastIndex=0;
 while((m=g.exec(v))){
 if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
 var sp=document.createElement("span");sp.className="n18";sp.textContent=m[0];frag.appendChild(sp);
 last=m.index+m[0].length;
 }
 if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
 pn.replaceChild(frag,n);
 });
}

function numSizeAndFix(root){
 numSize(root);
 setTimeout(function(){try{numSize(root)}catch(e){}},180);
 var g=/([0-9]+(?:[-\/\.][0-9]+)+)/g;
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
 var pn=n.parentNode;if(pn&&/^(SELECT|OPTION|INPUT|TEXTAREA|SCRIPT|STYLE)$/.test(pn.tagName||""))return;
 var v=n.nodeValue;g.lastIndex=0;if(!g.test(v))return;
 var frag=document.createDocumentFragment(),last=0,m;g.lastIndex=0;
 while((m=g.exec(v))){
 if(m.index>last)frag.appendChild(document.createTextNode(v.slice(last,m.index)));
 var sp=document.createElement("span");
 sp.setAttribute("style","direction:ltr;unicode-bidi:isolate-override");
 sp.textContent=m[1];frag.appendChild(sp);last=m.index+m[1].length;
 }
 if(last<v.length)frag.appendChild(document.createTextNode(v.slice(last)));
 if(n.parentNode)n.parentNode.replaceChild(frag,n);
 });
}

function showIntro(force){var box=$("#intro");if(!box)return;if(!force&&ST.get("intro_done",false))return;box.innerHTML='<div class="ib"><div class="icard"><h2>الميكانيكا الحيوية الرياضية</h2><p class="isub">'+APP_INTRO.sub+'</p><ol style="list-style:none;padding:0">'+APP_INTRO.pts.map(function(x,i){return '<li style="display:flex;gap:10px;align-items:flex-start"><span style="color:#F07827;font-weight:700;min-width:22px">'+arNum(i+1)+'.</span><span>'+x+"</span></li>"}).join("")+'</ol><button class="b" id="istart">'+APP_INTRO.btn+'</button></div></div>';box.style.display="flex";$("#istart").onclick=function(){ST.set("intro_done",true);box.style.display="none";location.hash="#/"};}

var SECTIONS=[["academy","الأكاديمية التعليمية","21 درسًا متدرجًا"],["muscles","التشريح الوظيفي","33 عضلة مع خريطة"],["joints","مختبر المفاصل","8 مفاصل"],["running","تحليل الجري","مراحل دورة الجري"],["kick","تحليل الركل","مراحل وأنواع"],["jump","القفز والهبوط","مراحل متسلسلة"],["cod","تغيير الاتجاه","تغيير الاتجاه والرشاقة"],["video","مختبر الفيديو","أداة تحليل فعلية"],["measure","القياسات والزوايا","حاسبات بمعادلات"],["tests","تقييم الحركة","7 اختبارات"],["exercises","مكتبة التمارين","16 تمرينًا"],["sim","المحاكي","5 سيناريوهات"],["football","تطبيقات كرة القدم","10 محاور"],["youth","البراعم والناشئون","7 مبادئ"],["gloss","القاموس","50 مصطلحًا بالنطق"],["assistant","المساعد","قاعدة معرفة محلية"],["refs","المراجع","مراجع موثقة"],["status","حالة التطبيق","المبني والناقص"]];
function refList(ids){return '<div class="card"><b>المراجع</b><ul>'+ids.map(function(k){var r=R[k];return '<li><a href="'+r.u+'" target="_blank">'+esc(r.t)+'</a>'+(r.note?' <span class="mut">('+r.note+')</span>':'')+'</li>'}).join("")+'</ul><div class="mut">آخر مراجعة: '+REVIEWED+'</div></div>'}
var REVIEWWARN='';
function prog(){return ST.get("prog",{done:{},quiz:{}})}
function route(){if(window._anims){window._anims.forEach(function(cv){cancelAnimationFrame(cv._raf)});window._anims=[]}var h=location.hash.replace(/^#\/?/,"")||"";var p=h.split("/");var k=p[0],id=p[1];
 [].forEach.call(document.querySelectorAll("nav a"),function(a){a.classList.toggle("on",a.dataset.k===k)});window.scrollTo(0,0);
 try{(PAGES[k]||PAGES[""])(id,APP)}catch(e){APP.innerHTML='<div class="warn">خطأ: '+esc(e.message)+'</div>'}
try{numSizeAndFix(APP)}catch(e){}}
function lerpPose(a,b,f){var o={m:a.m},k;for(k in a){if(k==="m")continue;var va=a[k],vb=(b[k]==null?va:b[k]);if(typeof va==="number"&&typeof vb==="number")o[k]=va+(vb-va)*f;else o[k]=f<0.5?va:vb}for(k in b){if(!(k in a)&&k!=="m")o[k]=b[k]}return o}
function startAnims(r){window._anims=window._anims||[];[].forEach.call(r.querySelectorAll(".animfig"),function(cv){
 var e=EXERCISES.filter(function(x){return x[0]===cv.dataset.e})[0];if(!e)return;
 var poses=e[9];if(!poses||!poses.length)return;
 if(poses.length<2){drawStep(cv,poses[0],null);return}
 var txt=r.querySelector('.animtxt[data-e="'+e[0]+'"]'),btn=r.querySelector('.animp[data-e="'+e[0]+'"]');
 var SEG=1300,elapsed=0,last=performance.now(),playing=true;
 function frame(now){if(!cv||!cv.isConnected){return}if(!playing){last=now;return}
 elapsed=Math.max(0,elapsed+now-last);last=now;
 var t=(elapsed/SEG)%poses.length;var i=Math.floor(t),f=t-i;f=f*f*(3-2*f);
 drawStep(cv,lerpPose(poses[i],poses[(i+1)%poses.length],f),null);
 if(txt)txt.textContent="الخطوة "+arNum(i+1)+" من "+arNum(poses.length)+(e[5][i]?": "+e[5][i]:"");
 cv._raf=requestAnimationFrame(frame)}
 cv._raf=requestAnimationFrame(frame);
 if(btn)btn.onclick=function(){playing=!playing;btn.textContent=playing?"إيقاف مؤقت":"تشغيل";if(playing){last=performance.now();cv._raf=requestAnimationFrame(frame)}else cancelAnimationFrame(cv._raf)};
 window._anims.push(cv)})}
var MIND_FONT='"Cairo","Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif';
var _mindM=null;
function mindM(){
 if(_mindM)return _mindM;
 var cv=document.createElement("canvas"),cx=cv.getContext("2d");
 _mindM=function(str,fs,w){cx.font=(w||"400")+" "+fs+"px "+MIND_FONT;return cx.measureText(String(str)).width};
 return _mindM;
}
function mindEsc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function mindClean(s){return String(s==null?"":s).replace(/[\u0660-\u06690-9]/g,"").replace(/[\u00ab\u00bb\u201c\u201d"]/g,"").replace(/\s+/g," ").replace(/^[\s\u060c.:\u061b\-\u2013\u2014\u2022]+/,"").replace(/[\s\u060c.:\u061b\-\u2013\u2014\u2022]+$/,"").trim()}
function mindLines(str,maxW,fs,w,maxLines){
 var m=mindM(),words=String(str||"").split(" ").filter(function(x){return x}),lines=[],cur="";
 for(var i=0;i<words.length;i++){var test=cur?cur+" "+words[i]:words[i];if(!cur||m(test,fs,w)*1.09<=maxW)cur=test;else{lines.push(cur);cur=words[i]}}
 if(cur)lines.push(cur);
 if(!lines.length)lines=[""];
 if(lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]=lines[maxLines-1]+"\u2026"}
 return lines;
}
function mindSVG(rootTxt,branches){
 var W=340,L=8,R=328,SP=336,IL=34,IR=314;
 var cA="#1f2328",cB="#f6f1e7",cR="#F07827",cC="#fffaf0",cL="#b9ae9a",cT="#1f2328";
 var m=mindM(),o=[];
 function txt(x,y,s,fs,w,fill){
 return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" font-size="'+fs+'" font-weight="'+w+'" fill="'+fill+'">'+mindEsc(s)+'</text>';
 }
 var rFs=17,rPad=26,rTop=21,rLH=23,rBot=8;
 var rl=mindLines(mindClean(rootTxt),R-L-rPad,rFs,"700",3);
 var rh=rTop+(rl.length-1)*rLH+rBot;
 o.push('<rect x="'+L+'" y="0" width="'+(R-L)+'" height="'+rh+'" rx="14" fill="'+cA+'"/>');
 for(var i=0;i<rl.length;i++){var w=m(rl[i],rFs,"700");o.push(txt((L+R)/2, rTop+i*rLH, rl[i], rFs,"700",cB))}
 var ty=rh+12,spineTop=ty;
 o.push('<path d="M'+((L+R)/2)+' '+rh+' V'+ty+' H'+SP+'" fill="none" stroke="'+cL+'" stroke-width="2"/>');
 var y=ty+14,last=ty;
 branches.forEach(function(b){
 var bFs=16,bPad=14,bTop=20,bLH=22,bBot=7;
 var bl=mindLines(mindClean(b.t),R-L-bPad*2,bFs,"700",3),bh=bTop+(bl.length-1)*bLH+bBot,cy=y+bh/2;
 o.push('<rect x="'+L+'" y="'+y+'" width="'+(R-L)+'" height="'+bh+'" rx="10" fill="'+cC+'" stroke="'+cR+'" stroke-width="1.4"/>');
 o.push('<rect x="'+(R-6)+'" y="'+(y+7)+'" width="4" height="'+(bh-14)+'" rx="2" fill="'+cR+'"/>');
 for(var j=0;j<bl.length;j++){var bw=m(bl[j],bFs,"700")*1.09;o.push(txt(R-17-bw/2, y+bTop+j*bLH, bl[j], bFs,"700",cR))}
 o.push('<path d="M'+R+' '+cy+' H'+SP+'" stroke="'+cL+'" stroke-width="1.5"/>');
 o.push('<circle cx="'+SP+'" cy="'+cy+'" r="3.2" fill="'+cR+'"/>');
 var cFs=14.5,cPad=12,cTop=18,cLH=20,cBot=6,cyy=y+bh+6,cys=[];
 (b.c||[]).forEach(function(c){
 var cl=mindLines(mindClean(c),IR-IL-cPad*2,cFs,"400",2),ch=cTop+(cl.length-1)*cLH+cBot,k=cyy+ch/2;
 var cwMax=0;for(var q0=0;q0<cl.length;q0++)cwMax=Math.max(cwMax,m(cl[q0],cFs,"400")*1.09);
 var cwid=Math.min(IR-IL,Math.round(cwMax+cPad*2)),cx=IR-cwid;
 o.push('<rect x="'+cx+'" y="'+cyy+'" width="'+cwid+'" height="'+ch+'" rx="9" fill="'+cB+'" stroke="#ddd3c0"/>');
 for(var q=0;q<cl.length;q++){var cw=m(cl[q],cFs,"400")*1.09;o.push(txt(IR-cPad-cw/2, cyy+cTop+q*cLH, cl[q], cFs,"400",cT))}
 o.push('<path d="M'+IR+' '+k+' H'+(IR+7)+'" stroke="'+cL+'" stroke-width="1.2"/>');
 cys.push(k);cyy+=ch+5;
 });
 if(cys.length){o.push('<path d="M'+(IR+7)+' '+(y+bh)+' V'+cys[cys.length-1]+'" stroke="'+cL+'" stroke-width="1.2"/>');y=cyy+12}
 else y=y+bh+12;
 last=cy;
 });
 o.push('<path d="M'+SP+' '+spineTop+' V'+last+'" stroke="'+cL+'" stroke-width="2"/>');
 var H=y+10;
 return '<svg class="mindsvg" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMin meet" role="img" aria-label="\u062e\u0631\u064a\u0637\u0629 \u0630\u0647\u0646\u064a\u0629">'+o.join("")+'</svg>';
}
function mindUsed(){var u={};return function(s){if(u[s])return false;u[s]=1;return true}}
function lessonMind(x){
 var cand=(x.body||[]).map(function(sec,i){
 var txt=sec.h+" "+(sec.ps||[]).join(" ")+" "+(sec.ol||[]).join(" ")+" "+(sec.ul||[]).join(" "),terms=[];
 (x.terms||[]).forEach(function(t){var n=String(t[0]||"");if(n.length>3&&n!==sec.h&&txt.indexOf(n)>=0&&terms.indexOf(n)<0)terms.push(n)});
 if(!terms.length){
 var items=(sec.ol||[]).concat(sec.ul||[]);
 for(var q=0;q<items.length&&terms.length<2;q++){
 var cl=mindClean(String(items[q]).split(/[.:\u061b\u060c]/)[0]);
 if(cl.length>=10&&cl.length<=40&&terms.indexOf(cl)<0)terms.push(cl);
 }
 }
 return {i:i,t:sec.h,terms:terms};
 });
 var order=cand.filter(function(c){return c.terms.length}).sort(function(a,b){return b.terms.length-a.terms.length});
 var used={},picked=[];
 order.forEach(function(c){
 if(picked.length>=4)return;
 var kids=[];
 c.terms.forEach(function(n){if(kids.length<2&&!used[n]){used[n]=1;kids.push(n)}});
 if(kids.length)picked.push({t:c.t,c:kids,i:c.i});
 });
 picked.sort(function(a,b){return a.i-b.i});
 var br=picked.map(function(p){return {t:p.t,c:p.c}});
 var errs=[],usedE={};
 (x.err||[]).forEach(function(e){
 if(errs.length>=2)return;
 var cl=mindClean(String(e).split(/[.:\u061b]/)[0]);
 if(cl.length>=12&&cl.length<=44&&!usedE[cl]){usedE[cl]=1;errs.push(cl)}
 });
 if(errs.length)br.push({t:"أخطاء شائعة يجب تجنبها",c:errs});
 return {root:x.t,branches:br};
}
function levelMind(lvl){
 var names=["","\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u0623\u0648\u0644: \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u062d\u0631\u0643\u0629","\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062b\u0627\u0646\u064a: \u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0627\u0644\u0645\u064a\u0643\u0627\u0646\u064a\u0643\u0627","\u0627\u0644\u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u062b\u0627\u0644\u062b: \u0627\u0644\u0645\u064a\u0643\u0627\u0646\u064a\u0643\u0627 \u0627\u0644\u062d\u064a\u0648\u064a\u0629 \u0627\u0644\u0631\u064a\u0627\u0636\u064a\u0629"];
 var used=mindUsed();
 var br=LESSONS.filter(function(x){return x.lvl===lvl}).map(function(x){
 var kids=[];
 (x.terms||[]).forEach(function(t){var n=String(t[0]||"");if(kids.length<1&&n.length>3&&used(n))kids.push(n)});
 return {t:x.t,c:kids};
 });
 return {root:names[lvl],branches:br};
}
function mindCard(title,map,cap){
 return '<div class="card mind"><h3>'+title+'</h3>'+mindSVG(map.root,map.branches)+(cap?'<div class="mindcap">'+cap+'</div>':'')+'</div>';
}
var PAGES={
"":function(id,r){var p=prog();var n=Object.keys(p.done).length;
 r.innerHTML='<h2 class="page">الميكانيكا الحيوية الرياضية وتحليل الحركة</h2><div class="mut">مختبر الميكانيكا الحيوية وتحليل الحركة لكرة القدم</div><div class="card"><p>'+APP_INTRO.sub+'</p><ul class="ipl">'+APP_INTRO.pts.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul><div class="row"><button class="s" id="hintro">ما هذا التطبيق؟</button><button class="s" id="hsearch">ابحث في المحتوى</button></div></div>'+(n?'<div class="bar"><i style="width:'+(n/LESSONS.length*100)+'%"></i></div>':'')+'<div class="counter">اللي خلصته: <b>'+arNum(n)+'</b> من '+arNum(LESSONS.length)+'</div>'+'</div><div class="grid">'+SECTIONS.map(function(s){return '<a class="tile" style="--sc:'+(SICO[s[0]]||SICO.def)[0]+'" href="#/'+s[0]+'">'+(SICO[s[0]]||SICO.def)[1]+'<b>'+s[1]+'</b><span>'+s[2]+'</span></a>'}).join("")+'</div>'+REVIEWWARN;
 var hi=$("#hintro"),hs=$("#hsearch");if(hi)hi.onclick=function(){showIntro(true)};if(hs)hs.onclick=function(){location.hash="#/assistant"}},
academy:function(id,r){var p=prog();var h='<h2>الأكاديمية التعليمية</h2>';[1,2,3].forEach(function(l){h+='<h3>المستوى '+["الأول: أساسيات الحركة","الثاني: أساسيات الميكانيكا","الثالث: الميكانيكا الحيوية الرياضية"][l-1]+'</h3>';h+=mindCard('خريطة المستوى',levelMind(l),'خريطة تجمع دروس هذا المستوى ومصطلحاته الأساسية، وكل درس فيه خريطته التفصيلية.');LESSONS.filter(function(x){return x.lvl===l}).forEach(function(x){h+='<a class="tile" style="margin:6px 0;min-height:0" href="#/lesson/'+x.id+'"><b>'+x.t+'</b><span>'+(p.done[x.id]?'تم':'')+'</span></a>'})});r.innerHTML=h},
lesson:function(id,r){var x=LESSONS.filter(function(l){return l.id===id})[0];if(!x){location.hash="#/academy";return}var p=prog();
 var h='<h2 class="page">'+x.t+'</h2><div class="ltr mut">'+'</div>';
 if(SIMP[x.id])h+='<div class="card simp"><h3>شرح مبسّط</h3>'+SIMP[x.id].map(function(t){return '<p>'+esc(t)+'</p>'}).join("")+'</div>';
 if(DEMO[x.id])h+=demoCard(x.id);
 h+=mindCard('خريطة الدرس الذهنية',lessonMind(x),'كل فرع هنا مأخوذ من عناوين هذا الدرس ومصطلحاته، وتفصيله في الشرح العلمي بعده.');
 h+='<div class="card">'+esc(x.sum)+'</div>'+REVIEWWARN;
 if(x.body){x.body.forEach(function(s){h+='<div class="card"><h3>'+esc(s.h)+'</h3>'+(s.ps||[]).map(function(t){return '<p>'+esc(t)+'</p>'}).join("")+(s.ol?'<ol>'+s.ol.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ol>':"")+(s.ul?'<ul>'+s.ul.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul>':"")+'</div>'})}
 else{h+='<div class="card"><h3>الشرح العلمي</h3><ul>'+x.pts.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul></div>'}
 if(x.formula)h+='<div class="card"><h3>المعادلة</h3><div class="fm">'+esc(x.formula)+'</div></div>';
 if(x.terms)h+='<div class="card"><h3>مصطلحات الدرس</h3><table>'+x.terms.map(function(t){return '<tr><td><b>'+esc(t[0])+'</b></td><td>'+esc(t[1])+'</td></tr>'}).join("")+'</table></div>';
 h+='<div class="card"><h3>مثال من كرة القدم</h3>'+esc(x.ex)+'</div><div class="card"><h3>تطبيق عملي</h3>'+(Array.isArray(x.prac)?'<ol>'+x.prac.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ol>':esc(x.prac))+'</div><div class="card"><h3>أخطاء شائعة</h3><ul>'+x.err.map(function(t){return '<li>'+esc(t)+'</li>'}).join("")+'</ul></div>';
 h+='<div class="card"><h3>أسئلة تقييمية</h3><div id="qz"></div><div id="qs"></div></div>'+refList(x.refs);
 h+='<button class="b" id="dn">'+(p.done[x.id]?'تم الإنجاز':'علّم الدرس كمكتمل')+'</button>';r.innerHTML=h;
 var score=0,ans=0;x.q.forEach(function(q,qi){var d=document.createElement("div");d.innerHTML='<p><b>'+arNum(qi+1)+') '+esc(q[0])+'</b></p>';q[1].forEach(function(o,oi){var b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=function(){if(d.dataset.a)return;d.dataset.a=1;ans++;if(oi===q[2]){score++;b.classList.add("ok")}else{b.classList.add("bad");d.children[1+q[2]].classList.add("ok")}var e=document.createElement("div");e.className="mut";e.textContent="الشرح: "+q[3];d.appendChild(e);if(ans===x.q.length){$("#qs").innerHTML='<b>النتيجة: '+z(score)+' من '+arNum(x.q.length)+'</b>';var pp=prog();pp.quiz[x.id]=score+"/"+x.q.length;ST.set("prog",pp)}};d.appendChild(b)});$("#qz").appendChild(d)});
 if(DEMO[x.id])demoWire(x.id);
 $("#dn").onclick=function(){var pp=prog();pp.done[x.id]=true;ST.set("prog",pp);this.textContent="تم الإنجاز "}},
muscles:function(id,r){var reg=ST.get("reg","");var h='<h2>مختبر التشريح الوظيفي</h2>'+REVIEWWARN+'<div class="card"><b>خريطة الجسم (اضغط منطقة)</b><svg viewBox="0 0 200 330" style="width:100%;max-height:320px"><g id="bm"></g></svg><div class="row" id="rg"></div></div><input id="ms" placeholder="ابحث عن عضلة (عربي أو إنجليزي)"><div id="ml"></div>';r.innerHTML=h;
 var zones={arm:[60,70,80,30,"الكتف والذراع"],trunk:[75,75,50,45,"الجذع"],back:[75,125,50,25,"الظهر"],pelvis:[72,150,56,30,"الحوض"],thigh:[72,185,56,50,"الفخذ"],leg:[72,240,56,50,"الساق"],foot:[70,295,60,24,"القدم والكاحل"]};
 var s='<circle cx="100" cy="35" r="20" fill="none" stroke="#9fb0d0" stroke-width="2"/>';Object.keys(zones).forEach(function(k){var z=zones[k];s+='<rect data-r="'+k+'" x="'+z[0]+'" y="'+z[1]+'" width="'+z[2]+'" height="'+z[3]+'" rx="8" fill="'+(reg===k?"#f5b942":"#26345a")+'" fill-opacity="0.75" stroke="#9fb0d0"/><text x="'+(z[0]+z[2]/2)+'" y="'+(z[1]+z[3]/2+4)+'" font-size="9" text-anchor="middle" fill="#fff">'+z[4]+'</text>'});$("#bm").innerHTML=s;
 $("#rg").innerHTML='<button class="s" data-r="">الكل</button>'+Object.keys(REGIONS).map(function(k){return '<button class="s'+(reg===k?" on":"")+'" data-r="'+k+'">'+REGIONS[k]+'</button>'}).join("");
 function list(){var q=($("#ms").value||"").toLowerCase();var rr=ST.get("reg","");$("#ml").innerHTML=MUSCLES.filter(function(m){return (!rr||m[4]===rr)&&(!q||(m[1]+m[2]).toLowerCase().indexOf(q)>=0)}).map(function(m){return '<a class="tile" style="margin:6px 0;min-height:0" href="#/muscle/'+m[0]+'"><b>'+m[1]+'</b><span class="ltr">'+m[2]+'</span> <span class="tag">'+REGIONS[m[4]]+'</span></a>'}).join("")||'<div class="mut">لا نتائج</div>'}
 function pick(e){var k=e.currentTarget.dataset.r;ST.set("reg",k);PAGES.muscles(null,r)}
 [].forEach.call(r.querySelectorAll("[data-r]"),function(e){e.onclick=pick});$("#ms").oninput=list;list()},
muscle:function(id,r){var m=MUSCLES.filter(function(x){return x[0]===id})[0];if(!m)return;var h='<h2 class="page">'+m[1]+'</h2><div class="tag">النطق: '+m[3]+'</div><div class="tag">'+REGIONS[m[4]]+'</div><div class="card"><table>'+[["المنشأ",m[5]],["المرتكز",m[6]],["الوظيفة الأساسية",m[7]],["الحركات والمفاصل",m[8]],["الدور الرياضي",m[9]],["تمارين مرتبطة",m[10]],["خطأ شائع في الفهم",m[11]]].map(function(a){return '<tr><td><b>'+a[0]+'</b></td><td>'+esc(a[1])+'</td></tr>'}).join("")+'</table></div>'+REVIEWWARN+refList(["oa_leg","oa_move"]);r.innerHTML=h},
joints:function(id,r){r.innerHTML='<h2>مختبر المفاصل</h2><div class="warn">المدى الحركي المذكور تقريبي ويختلف بين المراجع والأفراد. الاختلافات الفردية طبيعية ولا تعني خطأ أو إصابة بحد ذاتها.</div>'+JOINTS.map(function(j){return '<a class="tile" style="margin:6px 0;min-height:0" href="#/joint/'+j[0]+'"><b>'+j[1]+'</b><span class="ltr">'+j[3]+'</span></a>'}).join("")},
joint:function(id,r){var j=JOINTS.filter(function(x){return x[0]===id})[0];var L=["التركيب التشريحي","أنواع الحركة","المدى الحركي","العضلات المسؤولة","الحركات الرياضية المرتبطة","القوى المؤثرة","الثبات والتحكم الحركي","مثال من كرة القدم"];r.innerHTML='<h2>'+j[1]+'</h2><div class="ltr mut">'+j[2]+' | '+j[3]+'</div><div class="card"><table>'+L.map(function(l,i){return '<tr><td><b>'+(i+1)+'. '+l+'</b></td><td>'+esc(j[4+i])+'</td></tr>'}).join("")+'</table></div><div class="warn">الفرق الطبيعي بين الأفراد: لا تعتبر أي اختلاف عن النموذج خطأ أو إصابة.</div>'+refList(["oa_syn","oa_cls","oa_move"])},
running:function(id,r){stickLab(r,"run","مختبر تحليل الجري والسرعة","l12",'<div class="card"><h3>ما الذي تقيسه؟</h3><ul><li>طول الخطوة وتردد الخطوات ← السرعة</li><li>زمن الملامسة: عدد الإطارات في مرحلة الارتكاز ÷ fps</li><li>ميل الجذع، وضع الحوض والذراعين</li></ul><a class="b" href="#/video">افتح مختبر الفيديو</a></div>'+refList(["nov","isb"]))},
kick:function(id,r){stickLab(r,"kick","مختبر تحليل ركل الكرة","l16",'<div class="card"><h3>أنواع الركل</h3>'+KICKS.map(function(k){return '<h3>'+k.t+'</h3><p>'+esc(k.d)+'</p>'}).join("")+'<div class="warn">الاختلافات الفنية بين اللاعبين لا يُحكم عليها من زاوية واحدة أو إطار واحد.</div></div>'+refList(["lees","nunome"]))},
jump:function(id,r){stickLab(r,"jump","مختبر القفز والهبوط","l14",'<div class="card"><h3>عوامل الأداء</h3><ul><li>سرعة الانطلاق وعمق الانحناء</li><li>تأرجح الذراعين</li><li>القوة والتوقيت في الكاحل والركبة والفخذ</li><li>جودة الهبوط: ثني المفاصل وثبات الركبة والجذع</li></ul></div>'+refList(["hewett","less","up_mom"]))},
cod:function(id,r){stickLab(r,"cod","مختبر تغيير الاتجاه والرشاقة","l15",'<div class="card"><h3>الفرق</h3><p>تغيير الاتجاه (COD): مسار محدد مسبقا. الرشاقة (Agility): تغيير الاتجاه استجابة لمثير غير متوقع.</p></div>'+refList(["cod","decel"]))},
video:function(id,r){renderVideoLab(r)},
measure:function(id,r){renderMeasure(r)},
tests:function(id,r){r.innerHTML='<h2>مختبر تقييم الحركة</h2><div class="warn">اختبارات تعليمية وتدريبية فقط، وليست فحصا طبيا ولا تشخيصا. لا يصدر تشخيص إصابة من فيديو أو اختبار منفرد.</div>'+TESTS.map(function(t,i){return '<div class="card"><h3>'+t.t+'</h3><div class="ltr mut">'+t.en+'</div><table>'+[["الهدف",t.goal],["الأدوات",t.tools],["التنفيذ",t.how],["خطوات الملاحظة",t.obs.join(" • ")],["الأخطاء المحتملة",t.err.join(" • ")],["حدود الاختبار",t.limit]].map(function(a){return '<tr><td><b>'+a[0]+'</b></td><td>'+esc(a[1])+'</td></tr>'}).join("")+'</table>'+'<div class="mut">'+t.refs.map(function(k){return '<a href="'+R[k].u+'" target="_blank">'+esc(R[k].t)+'</a>'}).join("<br>")+'</div></div>'}).join("")},
exercises:function(id,r){var c=ST.get("excat","");r.innerHTML='<h2 class="page">مكتبة التمارين وتصحيح الحركة</h2>'+REVIEWWARN+'<div class="row chips"><button class="s" data-c="">الكل</button>'+Object.keys(EXCAT).map(function(k){return '<button class="s'+(c===k?" on":"")+'" data-c="'+k+'">'+EXCAT[k]+'</button>'}).join("")+'</div>'+EXERCISES.filter(function(e){return !c||e[3]===c}).map(function(e){return '<div class="card"><h3>'+e[1]+'</h3><span class="tag">'+EXCAT[e[3]]+'</span><span class="tag">'+e[8]+'</span><div class="anim"><canvas class="animfig" data-e="'+e[0]+'" width="260" height="210"></canvas><div class="animrow"><button class="s animp" data-e="'+e[0]+'">إيقاف مؤقت</button><span class="animtxt" data-e="'+e[0]+'"></span></div></div><p><b>العضلات والمفاصل:</b> '+esc(e[4])+'</p><h3>الخطوات بالترتيب</h3>'+e[5].map(function(st,i){return '<div class="step"><canvas class="stepfig" data-e="'+e[0]+'" data-s="'+i+'" width="150" height="180"></canvas><div><b style="color:var(--red);font-size:14px">الخطوة '+arNum(i+1)+'</b><p>'+esc(st)+'</p></div></div>'}).join("")+'<table>'+[["أخطاء شائعة",e[6]],["التدرج",e[7]]].map(function(a){return '<tr><td><b>'+a[0]+'</b></td><td>'+esc(a[1])+'</td></tr>'}).join("")+'</table></div>'}).join("");
 [].forEach.call(r.querySelectorAll("[data-c]"),function(b){b.onclick=function(){ST.set("excat",b.dataset.c);PAGES.exercises(null,r)}});
 [].forEach.call(r.querySelectorAll(".stepfig"),function(cv){var e=EXERCISES.filter(function(x){return x[0]===cv.dataset.e})[0];if(e&&e[9]&&e[9][+cv.dataset.s])drawStep(cv,e[9][+cv.dataset.s],+cv.dataset.s+1)});
 startAnims(r)},
sim:function(id,r){r.innerHTML='<h2>محاكي تحليل الحركة</h2><div class="warn">الرسوم تخطيطية. مفيش فيديوهات حقيقية للحالات في هذه النسخة.</div>'+SCEN.map(function(s){return '<a class="tile" style="margin:6px 0;min-height:0" href="#/scen/'+s.id+'"><b>'+s.t+'</b><span>'+esc(s.desc)+'</span></a>'}).join("")},
scen:function(id,r){var s=SCEN.filter(function(x){return x.id===id})[0];r.innerHTML='<h2>'+s.t+'</h2><div class="card"><canvas id="fg" width="360" height="240" style="width:100%;background:var(--card2);border-radius:10px"></canvas><p>'+esc(s.desc)+'</p></div><div class="card"><h3>1) حدد ملاحظاتك</h3>'+s.obs.map(function(o,i){return '<label style="color:var(--tx);font-size:15px"><input type="checkbox" class="ob"> '+esc(o)+'</label>'}).join("")+'<textarea id="mynote" rows="2" placeholder="ملاحظاتك الخاصة"></textarea></div><div class="card"><h3>2) أسئلة تساعدك على التفكير</h3><ul>'+s.q.map(function(q){return '<li>'+esc(q)+'</li>'}).join("")+'</ul></div><button class="b" id="rv">اعرض التحليل التعليمي النموذجي</button><div id="rvd"></div>';
 drawFigure($("#fg"),{lean:s.pose.lean,nT:20,nK:s.pose.knee,fT:-15,fK:s.pose.knee+20});
 $("#rv").onclick=function(){$("#rvd").innerHTML='<div class="card"><h3>3) التحليل التعليمي النموذجي</h3><p>'+esc(s.model)+'</p><h3>ما لا يمكن استنتاجه</h3><p>'+esc(s.cannot)+'</p><h3>تمارين مقترحة للملاحظة والتدريب</h3>'+s.ex.map(function(k){var e=EXERCISES.filter(function(z){return z[0]===k})[0];return '<span class="tag">'+e[1]+'</span>'}).join("")+'</div>'}},
football:function(id,r){r.innerHTML='<h2>تطبيقات الميكانيكا الحيوية في كرة القدم</h2>'+FBAPPS.map(function(a){return '<div class="card"><b>'+a[0]+'</b><p>'+esc(a[1])+'</p>'+(a[2]?'<a class="s" style="display:inline-block;text-decoration:none" href="#/lesson/'+a[2]+'">الدرس المرتبط</a>':'')+'</div>'}).join("")+REVIEWWARN},
youth:function(id,r){r.innerHTML='<h2>تحليل حركة البراعم والناشئين</h2><div class="warn">لا تقارن الطفل بنموذج حركة بالغ، ولا تستخدم نتيجة تقييم واحدة للحكم على قدراته المستقبلية.</div>'+YOUTH.map(function(a){return '<div class="card"><b>'+a[0]+'</b><p>'+esc(a[1])+'</p></div>'}).join("")+refList(["ypd"])},
gloss:function(id,r){r.innerHTML='<h2>قاموس المصطلحات</h2><input id="gq" placeholder="ابحث"><div id="gl"></div>';function l(){var q=($("#gq").value||"").toLowerCase();$("#gl").innerHTML='<table>'+GLOSS.filter(function(g){return !q||(g[0]+g[1]+g[2]).toLowerCase().indexOf(q)>=0}).map(function(g){return '<tr><td class="ltr">'+g[0]+'</td><td>'+g[1]+'</td><td>'+g[2]+'</td></tr>'}).join("")+'</table><div class="mut">النطق العربي تقريبي.</div>'}$("#gq").oninput=l;l()},
refs:function(id,r){r.innerHTML='<h2>مكتبة المصادر العلمية</h2><div class="card">كل رابط هنا ظهر في بحث حقيقي أو فُتحت صفحته أثناء بناء التطبيق. حيث لم تُفتح الصفحة كاملة ذُكر ذلك. آخر مراجعة: '+REVIEWED+'.</div><div class="card"><ul>'+Object.keys(R).map(function(k){return '<li><a href="'+R[k].u+'" target="_blank">'+esc(R[k].t)+'</a>'+(R[k].note?' <span class="mut">('+R[k].note+')</span>':'')+'</li>'}).join("")+'</ul></div><div class="warn">لم تُضَف مراجع ACSM وNSCA وGoogle Scholar كمقالات محددة بعد، لأنه لم يتم التحقق من صفحات بعينها. الموجود فقط ما تم التحقق منه.</div>'},
assistant:function(id,r){r.innerHTML='<h2>مساعد الميكانيكا الحيوية</h2><div class="warn">هذا ليس ذكاء اصطناعيا. هو قاعدة معرفة محلية تبحث في محتوى التطبيق وتعرض أقرب ما فيه. لا يشخص إصابات ولا يحلل فيديو لم تعالجه أنت في المختبر.</div><div class="card"><p>اكتب سؤالا عن أي مفهوم في التطبيق: العزم أو السرعة أو القوة أو زوايا المفاصل أو عضلات الركل أو الهبوط أو تغيير الاتجاه. يعرض المساعد أقرب ما في محتوى التطبيق نفسه.</p><input id="aq" placeholder="اسأل: ما هو العزم؟ / كيف أحسب السرعة؟ / عضلات الركل"><button class="b" id="ab">بحث</button><button class="s" id="qb">اسألني سؤالا تدريبيا</button></div><div class="mut">أمثلة جاهزة:</div><div class="row"><button class="s" data-ex="ما هو العزم؟">ما هو العزم؟</button><button class="s" data-ex="كيف أحسب السرعة من فيديو؟">كيف أحسب السرعة؟</button><button class="s" data-ex="عضلات الركل">عضلات الركل</button><button class="s" data-ex="امتصاص القوة في الهبوط">امتصاص القوة في الهبوط</button></div></div><div id="ar"></div>';
 $("#ab").onclick=function(){var q=$("#aq").value.trim();$("#ar").innerHTML=answer(q)};
 [].forEach.call(r.querySelectorAll("[data-ex]"),function(c){c.onclick=function(){$("#aq").value=c.dataset.ex;$("#ab").onclick()}});$("#aq").onkeydown=function(e){if(e.key==="Enter")$("#ab").onclick()};
 $("#qb").onclick=function(){var ls=LESSONS.filter(function(x){return x.q.length});var l=ls[Math.floor(Math.random()*ls.length)];var q=l.q[Math.floor(Math.random()*l.q.length)];var box=$("#ar");box.innerHTML='<div class="card"><b>'+esc(q[0])+'</b><div id="qo"></div><div class="mut">من درس: '+l.t+'</div></div>';q[1].forEach(function(o,i){var b=document.createElement("button");b.className="opt";b.textContent=o;b.onclick=function(){b.classList.add(i===q[2]?"ok":"bad");$("#qo").insertAdjacentHTML("beforeend",'<div class="mut">'+esc(q[3])+'</div>')};$("#qo").appendChild(b)})}},
status:function(id,r){r.innerHTML='<h2>حالة التطبيق (بصراحة)</h2><div class="card"><h3>اللي مش موجود فيه</h3><ol class="limits"><li>مفيش فيديوهات جاهزة جوّه التطبيق: تبويب «الفيديو» مختبر بتحمّل فيه فيديو من جهازك وتحلله، مش مكتبة مقاطع.</li><li>المشاهد المتحركة موجودة في 7 دروس من 21، وباقي الدروس فيها نص وخريطة ورسم ثابت.</li><li>الخريطة الذهنية ملخص لأهم 4–5 فروع في الدرس، مش كل الدرس.</li><li>مفيش تحليل أوتوماتيك من الكاميرا؛ كل قياس بتعمله بإيدك.</li><li>الرسوم التشريحية تخطيطية، مش صور حقيقية.</li><li>مفيش صوت ولا شرح مسموع.</li><li>المحتوى تعليمي وليس تشخيص إصابات، والمساعد قاعدة معرفة وليس ذكاءً اصطناعيًا.</li><li>أرقام القياسات في الدروس أمثلة تعليمية، مش بيانات لاعبين حقيقيين.</li></ol></div><div class="card"><h3>حدود التطبيق والمراجع</h3><p>المحتوى مكتوب بصياغة تعليمية من معرفة عامة، وروابط المراجع حقيقية، لكن لم يراجعه متخصص بشري بعد. تحقق من المرجع قبل الاعتماد على أي رقم. الرسوم بجوار كل خطوة رسوم تخطيطية مرسومة داخل التطبيق توضح الشكل العام للوضعية، وليست تصويرا حقيقيا ولا نموذجا إلزاميا، ومفيش روابط فيديو لأنه لم يتأكد لنا مصدر مجاني مطابق لكل تمرين.</p></div><div class="card"><h3>يعمل فعليا</h3><ul><li>21 درسًا معمقا (متوسط نحو 700 كلمة للدرس: شرح من الصفر وخطوات وأمثلة ومصطلحات معرفة) مع اختبارات ومراجع مقروءة، وحفظ التقدم</li><li>33 عضلة و8 مفاصل مع خريطة بحث</li><li>مختبر الفيديو: رفع، تشغيل، إطار بإطار، سرعة العرض، علامات بداية/نهاية، خط وزاوية ونص وعلامات مفاصل، معايرة بمقياس، مقارنة إطارين، ملاحظات، حفظ الجلسة، تقرير، تصدير الإطار</li><li>13 حاسبة وتحويل وحدات بمعادلات وأمثلة محلولة</li><li>7 اختبارات حركية، 16 تمرينًا بخطوات مرقمة وأنيميشن مرسوم متحرك لكل تمرين، 5 سيناريوهات، قاموس 50 مصطلحًا</li><li>الوضع الليلي والبحث والعمل دون اتصال</li></ul></div><div class="card"><h3>غير مكتمل</h3><ul><li>التقدير الآلي للوضعيات (MediaPipe/MoveNet): غير مبني</li><li>رسوم الحركة وأنيميشن التمارين تخطيطية مرسومة داخل التطبيق وليست تصويرا حقيقيا؛ مفيش صور فوتوغرافية أو فيديوهات يوتيوب لأنه لم يتأكد لنا مصدر مجاني مطابق لكل تمرين</li><li>خريطة العضلات منطقية مبسطة وليست رسما تشريحيا</li><li>لا مساعد ذكاء اصطناعي: قاعدة معرفة محلية فقط</li><li>مراجع ACSM وNSCA وGoogle Scholar لم تُدرج لعدم التحقق من صفحات محددة</li><li>لا مراجعة متخصص بشري للمحتوى</li><li>لم يُجرَّب على هاتف حقيقي</li></ul></div><div class="card"><h3>حدود علمية</h3><ul><li>القياسات ثنائية الأبعاد من فيديو، ودقتها تعتمد على الكاميرا والمعايرة</li><li>لا قياس لقوى الأرض ولا تحليل ثلاثي الأبعاد</li><li>مفيش تشخيص إصابات</li></ul></div>'}
};
// مساعد: بحث محلي
function norm(s){return String(s).toLowerCase().replace(/[ًٌٍَُِّْ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")}
var STOP=["ما","هو","هي","كيف","ماذا","في","من","علي","على","عن","هل","اشرح","لي","ال","و"];
function answer(q){if(!q)return "";var toks=norm(q).split(/[\s؟?،,.]+/).filter(function(t){return t.length>1&&STOP.indexOf(t)<0});if(!toks.length)return '<div class="warn">اكتب كلمة مفتاحية.</div>';
 var items=[];function sc(text){var n=norm(text),s=0;toks.forEach(function(t){if(n.indexOf(t)>=0)s++});return s}
 LESSONS.forEach(function(l){var s=sc(l.t+" "+(l.en||"")+" "+(l.sum||"")+" "+(l.pts||[]).join(" "))*2;if(s)items.push([s,'درس: <a href="#/lesson/'+l.id+'">'+l.t+'</a><br>'+esc(l.sum)])});
 GLOSS.forEach(function(g){var s=sc(g[0]+" "+g[1])*3;if(s)items.push([s,'مصطلح: <b>'+esc(g[1])+'</b> <span class="ltr">('+g[0]+')</span> النطق: '+g[2]])});
 MUSCLES.forEach(function(m){var s=sc(m[1]+" "+m[2]+" "+m[7]+" "+m[8]+" "+m[9])*2;if(s)items.push([s,'عضلة: <a href="#/muscle/'+m[0]+'">'+m[1]+'</a> ← '+esc(m[7])])});
 JOINTS.forEach(function(j){var s=sc(j[1]+" "+j[2]+" "+j[5]+" "+j[8])*2;if(s)items.push([s,'مفصل: <a href="#/joint/'+j[0]+'">'+j[1]+'</a> ← '+esc(j[5])])});
 CALCS.forEach(function(c){var s=sc(c.t+" "+c.f)*2;if(s)items.push([s,'حاسبة: <a href="#/measure">'+c.t+'</a> <span class="fm">'+esc(c.f)+'</span>'])});
 TESTS.forEach(function(t){var s=sc(t.t+" "+t.goal)*2;if(s)items.push([s,'اختبار: <a href="#/tests">'+t.t+'</a>: '+esc(t.goal)])});
 EXERCISES.forEach(function(e){var s=sc(e[1]+" "+e[2]+" "+e[4])*2;if(s)items.push([s,'تمرين: <a href="#/exercises">'+e[1]+'</a>: '+esc(e[4])])});
 items.sort(function(a,b){return b[0]-a[0]});if(!items.length)return '<div class="warn">لم أجد حاجة في محتوى التطبيق عن هذا السؤال. جرّب كلمات أخرى، أو راجع قائمة الدروس. لن أخمّن إجابة مش موجودة.</div>';
 return items.slice(0,6).map(function(i){return '<div class="card">'+i[1]+'</div>'}).join("")+'<div class="mut">النتائج من محتوى التطبيق فقط.</div>'}
// بحث عام
$("#bsearch").onclick=function(){location.hash="#/assistant"};
$("#bhome").onclick=function(){location.hash="#/"};
$("#bback").onclick=function(){if(history.length>1)history.back();else location.hash="#/"};
$("#bsearch").onclick=function(){location.hash="#/assistant"};
showIntro(false);
window.addEventListener("hashchange",route);route();
