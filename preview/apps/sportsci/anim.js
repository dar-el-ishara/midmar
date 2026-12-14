/* محرك رسم وتحريك الشكل الآدمي داخل التطبيق.
   كل تمرين = أوضاع مرقّمة، والمحرك يحرّك المفاصل بينها بحركة سلسة (لا صور، لا شبكة).
   كل شيء SVG محلي: يعمل دون اتصال، بلا نص إنجليزي، بلا لون أخضر. */
(function(){
var D=Math.PI/180;
var LT=62, LTH=46, LSH=46, LUA=34, LFA=32, LN=13, HR=12, GROUND=262;

function ikLeg(hip,target,flip){
  var dx=target[0]-hip[0], dy=target[1]-hip[1];
  var d=Math.sqrt(dx*dx+dy*dy);
  var dmin=Math.abs(LTH-LSH)+2, dmax=LTH+LSH-2;
  if(d<dmin)d=dmin; if(d>dmax)d=dmax;
  var phi=Math.atan2(dx,dy);
  var cosA=(LTH*LTH+d*d-LSH*LSH)/(2*LTH*d);
  cosA=Math.max(-1,Math.min(1,cosA));
  var alpha=Math.acos(cosA);
  var th=phi+(flip?-alpha:alpha);
  var knee=[hip[0]+LTH*Math.sin(th),hip[1]+LTH*Math.cos(th)];
  var ank=[hip[0]+d*Math.sin(phi),hip[1]+d*Math.cos(phi)];
  return [knee,ank];
}
function armPts(sh,au,al){
  var el=[sh[0]+LUA*Math.sin(au*D),sh[1]+LUA*Math.cos(au*D)];
  var ha=[el[0]+LFA*Math.sin((au+al)*D),el[1]+LFA*Math.cos((au+al)*D)];
  return [el,ha];
}

function rig(p){
  var hip=[p.hx,p.hy];
  var sh=[hip[0]+LT*Math.sin(p.t*D),hip[1]-LT*Math.cos(p.t*D)];
  var A=ikLeg(hip,p.ankA,false), B=ikLeg(hip,p.ankB||p.ankA,true);
  var arA=armPts(sh,p.au,p.al), arB=armPts(sh,p.au2===undefined?p.au:p.au2,p.al2===undefined?p.al:p.al2);
  var hd=[sh[0]+(LN+HR)*Math.sin(p.t*D),sh[1]-(LN+HR)*Math.cos(p.t*D)];
  return {hip:hip,sh:sh,kneeA:A[0],ankA:A[1],kneeB:B[0],ankB:B[1],elA:arA[0],haA:arA[1],elB:arB[0],haB:arB[1],hd:hd};
}
function P(x,y){return (Math.round(x*10)/10)+","+(Math.round(y*10)/10)}

function svgShell(){
  return '<svg class="exsvg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true">'+
  '<defs><linearGradient id="exg" gradientUnits="userSpaceOnUse" x1="120" y1="60" x2="300" y2="290">'+
  '<stop offset="0" stop-color="#ffc266"/><stop offset="0.45" stop-color="#ff8a3d"/><stop offset="1" stop-color="#d92f27"/></linearGradient></defs>'+
  '<line x1="26" y1="'+GROUND+'" x2="374" y2="'+GROUND+'" stroke="#2b3f6e" stroke-width="3" stroke-linecap="round"/>'+
  '<ellipse id="ex_sh" cx="200" cy="'+(GROUND+3)+'" rx="66" ry="7" fill="#0a1228" opacity="0.5"/>'+
  '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+
  '<polyline id="ex_footB" stroke="#a8331c" stroke-width="11"/>'+
  '<polyline id="ex_legB" stroke="#a8331c" stroke-width="15"/>'+
  '<polyline id="ex_armB" stroke="#a8331c" stroke-width="12"/>'+
  '<polyline id="ex_torso" stroke="url(#exg)" stroke-width="21"/>'+
  '<polyline id="ex_legA" stroke="url(#exg)" stroke-width="16"/>'+
  '<polyline id="ex_footA" stroke="url(#exg)" stroke-width="12"/>'+
  '<polyline id="ex_armA" stroke="url(#exg)" stroke-width="13"/>'+
  '</g>'+
  '<circle id="ex_head" r="'+HR+'" fill="#f4f6fb" stroke="#ff8a3d" stroke-width="3"/>'+
  '<circle id="ex_j1" r="3.4" fill="#d97706"/><circle id="ex_j2" r="3.4" fill="#d97706"/>'+
  '</svg>';
}

function draw(svg,p){
  var r=rig(p), q=function(s){return svg.querySelector(s)};
  var toeA=[r.ankA[0]+17,Math.min(GROUND,r.ankA[1]+5)], toeB=[r.ankB[0]+17,Math.min(GROUND,r.ankB[1]+5)];
  q("#ex_legB").setAttribute("points",P(r.hip[0],r.hip[1])+" "+P(r.kneeB[0],r.kneeB[1])+" "+P(r.ankB[0],r.ankB[1]));
  q("#ex_footB").setAttribute("points",P(r.ankB[0],r.ankB[1])+" "+P(toeB[0],toeB[1]));
  q("#ex_legA").setAttribute("points",P(r.hip[0],r.hip[1])+" "+P(r.kneeA[0],r.kneeA[1])+" "+P(r.ankA[0],r.ankA[1]));
  q("#ex_footA").setAttribute("points",P(r.ankA[0],r.ankA[1])+" "+P(toeA[0],toeA[1]));
  q("#ex_armB").setAttribute("points",P(r.sh[0],r.sh[1])+" "+P(r.elB[0],r.elB[1])+" "+P(r.haB[0],r.haB[1]));
  q("#ex_armA").setAttribute("points",P(r.sh[0],r.sh[1])+" "+P(r.elA[0],r.elA[1])+" "+P(r.haA[0],r.haA[1]));
  q("#ex_torso").setAttribute("points",P(r.hip[0],r.hip[1])+" "+P(r.sh[0],r.sh[1]));
  q("#ex_head").setAttribute("cx",r.hd[0]);q("#ex_head").setAttribute("cy",r.hd[1]);
  q("#ex_j1").setAttribute("cx",r.kneeA[0]);q("#ex_j1").setAttribute("cy",r.kneeA[1]);
  q("#ex_j2").setAttribute("cx",r.sh[0]);q("#ex_j2").setAttribute("cy",r.sh[1]);
  var sh=q("#ex_sh"), mx=(r.ankA[0]+r.ankB[0])/2;
  sh.setAttribute("cx",mx);
}

function lerp(a,b,t){return a+(b-a)*t}
function ease(t){return t<0.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
function mixPose(a,b,t){
  var o={};for(var k in a){o[k]=a[k]}
  ["hx","hy","t","au","al","au2","al2"].forEach(function(k){if(a[k]!==undefined&&b[k]!==undefined)o[k]=lerp(a[k],b[k],t)});
  ["ankA","ankB"].forEach(function(k){if(a[k]&&b[k])o[k]=[lerp(a[k][0],b[k][0],t),lerp(a[k][1],b[k][1],t)]});
  return o;
}
var HOLD=950, MOVE=900, AR=["0","1","2","3","4","5","6","7","8","9"];
function arNum(n){return String(n).split("").map(function(d){return AR[+d]}).join("")}

function mount(host,ex){
  host.innerHTML='<div class="exanim">'+svgShell()+
    '<div class="exphase"><span class="exnum" id="exnum">1</span><span id="excap"></span></div></div>'+
    '<div class="row exctl"><button id="explay" class="alt sm">إيقاف مؤقت</button><button id="exslow" class="alt sm">سرعة 0٫5×</button><span class="sp"></span><small id="exhint">الرسم يتحرك بين الخطوات المرقّمة</small></div>';
  var svg=host.querySelector("svg"),numEl=host.querySelector("#exnum"),capEl=host.querySelector("#excap");
  var poses=ex.poses,steps=ex.steps,n=poses.length,playing=true,slow=false,acc=0,last=performance.now();
  function segD(){return (HOLD+MOVE)*(slow?2:1)}
  var lastRaf=0;
  function step(now){
    var dt=now-last;last=now;if(playing)acc+=dt;
    var total=segD()*n, t=acc%total, seg=Math.floor(t/segD()), local=t-seg*segD();
    var cur=seg, nxt=(seg+1)%n, hold=HOLD*(slow?2:1), move=MOVE*(slow?2:1), p, idx;
    if(local<=hold){p=poses[cur];idx=cur}
    else{var u=(local-hold)/move;p=mixPose(poses[cur],poses[nxt],ease(u));idx=u<0.55?cur:nxt}
    draw(svg,p);
    if(numEl.textContent!==arNum(idx+1)){
      numEl.textContent=arNum(idx+1);capEl.textContent=steps[idx].h;
      var els=host.querySelectorAll(".exstep");for(var i=0;i<els.length;i++){els[i].classList.toggle("on",i===idx)}
    }
  }
  function frame(now){lastRaf=now;step(now);if(host.isConnected)requestAnimationFrame(frame)}
  setInterval(function(){if(performance.now()-lastRaf>400)step(performance.now())},150);
  numEl.textContent="1";capEl.textContent=steps[0].h;draw(svg,poses[0]);
  host.querySelector("#explay").onclick=function(){playing=!playing;this.textContent=playing?"إيقاف مؤقت":"تشغيل"};
  host.querySelector("#exslow").onclick=function(){slow=!slow;this.textContent=slow?"سرعة 1×":"سرعة 0٫5×"};
  var els=host.querySelectorAll(".exstep");for(var i=0;i<els.length;i++){els[i].classList.toggle("on",i===0)}
  requestAnimationFrame(frame);
}

window.SSU_ANIM={mount:mount,draw:draw,svgShell:svgShell,rig:rig};
})();
