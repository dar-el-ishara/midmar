/* مشاهد متحركة داخل الدروس: رسوم تخطيطية على canvas، بلا شبكة وبلا ملفات فيديو */
var INK="#1f2328", RED="#F07827", ORG="#d97706", MUT="#6b6257", LINE="#e2d9c6";

function dsc(c,x1,y1,x2,y2,col,wd,dash){
  c.save();c.strokeStyle=col;c.lineWidth=wd||3;c.lineCap="round";
  if(dash)c.setLineDash(dash);
  c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore();
}
function darrow(c,x1,y1,x2,y2,col,wd){
  var a=Math.atan2(y2-y1,x2-x1),L=9;
  dsc(c,x1,y1,x2,y2,col,wd||3);
  c.save();c.fillStyle=col;c.beginPath();
  c.moveTo(x2,y2);
  c.lineTo(x2-L*Math.cos(a-0.4),y2-L*Math.sin(a-0.4));
  c.lineTo(x2-L*Math.cos(a+0.4),y2-L*Math.sin(a+0.4));
  c.closePath();c.fill();c.restore();
}
function ddot(c,x,y,r,col){c.save();c.fillStyle=col;c.beginPath();c.arc(x,y,r||5,0,7);c.fill();c.restore()}
function dtxt(c,t,x,y,col,size,align){
  c.save();c.fillStyle=col||INK;c.font=(size||17)+"px Cairo,Tahoma,sans-serif";
  c.textAlign=align||"center";c.textBaseline="middle";c.direction="rtl";c.fillText(t,x,y);c.restore();
}
/* شكل تخطيطي: hip ثم فخذ وساق بزوايا من الرأسي لأسفل */
function dleg(c,hx,hy,a1,a2,col,scale){
  var L1=44*scale,L2=44*scale;
  var kx=hx+L1*Math.sin(a1),ky=hy+L1*Math.cos(a1);
  var fx=kx+L2*Math.sin(a2),fy=ky+L2*Math.cos(a2);
  dsc(c,hx,hy,kx,ky,col,6*scale);
  dsc(c,kx,ky,fx,fy,col,5*scale);
  return {kx:kx,ky:ky,fx:fx,fy:fy};
}
function dbody(c,hx,hy,scale,col,lean){
  lean=lean||0;
  var sx=hx+34*scale*Math.sin(lean),sy=hy-40*scale*Math.cos(lean);
  dsc(c,hx,hy,sx,sy,col,7*scale);
  ddot(c,sx+2*scale,sy-11*scale,8*scale,col);
  dsc(c,sx,sy-2*scale,hx+26*scale*Math.sin(lean+0.9),hy+8*scale,col,5*scale);
  return {sx:sx,sy:sy};
}
function dground(c,w,y){dsc(c,10,y,w-10,y,LINE,3);}

var DEMO={
l7:{t:"مساحة الارتكاز ومركز التقل",c:"حرّك المؤشر: طول ما مركز التقل جوه المساحة بين رجليك الجسم ثابت، وأول ما يخرج برّاها بيقع.",
 d:function(c,w,h,p){
  var y=h-34;dground(c,w,y);
  var f1=w*0.34,f2=w*0.66;
  c.save();c.fillStyle="rgba(31,35,40,.07)";c.fillRect(f1,y-6,f2-f1,12);c.restore();
  var cx=w*0.14+p*w*0.72;
  var hipx=(cx+f1+f2)/3, hipy=y-88;
  var out=(cx<f1-2||cx>f2+2);
  var lean=out?(cx<f1?-0.22:0.22):0;
  dleg(c,hipx,hipy,-0.35+lean,0.12+lean,INK,1);
  dleg(c,hipx,hipy,0.30+lean,-0.10+lean,MUT,1);
  dbody(c,hipx,hipy,1,INK,lean);
  ddot(c,f1,y-2,4,INK);ddot(c,f2,y-2,4,INK);
  ddot(c,cx,hipy-6,9,out?RED:RED);
  dsc(c,cx,hipy-6,cx,y-8,out?RED:MUT,2,[5,5]);
  dtxt(c,out?"مركز التقل برّه المساحة":"مركز التقل جوه المساحة",w/2,24,out?RED:INK,17);
  dtxt(c,out?"الجسم بيفقد الاتزان":"الجسم ثابت",w/2,52,out?RED:MUT,16);
 }},
l12:{t:"دورة الخطوة",c:"أربع مراحل بتتكرر: لمس الأرض، ارتكاز، تأرجح، ولحظة طيران مفيش فيها لمس.",
 d:function(c,w,h,p){
  var y=h-40;dground(c,w,y);
  var ph=["لمس الأرض","ارتكاز","تأرجح","لحظة طيران"][Math.min(3,Math.floor(p*4))];
  var t=(p*4)%1, x=w*0.30+t*w*0.40;
  var hipy=y-92;
  var a1=-0.55+t*1.1, a2=a1+0.5+0.5*Math.sin(t*3.14);
  var b1=0.55-t*1.1, b2=b1-0.35;
  dleg(c,x,hipy,a1,a2,INK,1);
  dleg(c,x,hipy,b1,b2,MUT,1);
  dbody(c,x,hipy,1,INK,0.12);
  darrow(c,w*0.26,62,w*0.26-44,62,MUT,3);
  dtxt(c,"اتجاه الحركة",w*0.14,88,MUT,15);
  dtxt(c,ph,w/2,24,INK,17);
 }},
l14:{t:"الهبوط: تنزيل ثم امتصاص",c:"أهم لحظة مش أعلى القفزة، دي لحظة اللمس: القوة بتعدّي على المفاصل في جزء من الثانية.",
 d:function(c,w,h,p){
  var y=h-36;dground(c,w,y);
  var x=w/2;
  var drop=p<0.42?p/0.42:1;
  var flex=p<0.42?0:(p-0.42)/0.58;
  var hipy=y-92-90*(1-drop);
  var knee=0.35+0.9*flex;
  var f=dleg(c,x,hipy,0.15+knee*0.5,0.15+knee,INK,1);
  dleg(c,x,hipy,-0.15+knee*0.4,-0.15+knee*0.8,MUT,1);
  dbody(c,x,hipy,1,INK,0.18);
  var force=(p<0.42)?0:Math.sin(Math.min(1,flex)*3.14);
  if(force>0.02){
    darrow(c,f.fx,f.fy,f.fx,f.fy-70*force,ORG,4);
    dtxt(c,"قوة الارتطام",f.fx+52,f.fy-40*force,ORG,16);
  }
  dtxt(c,p<0.42?"في الهوا":"لحظة اللمس والامتصاص",w/2,22,p<0.42?INK:RED,18);
 }},
l15:{t:"تغيير الاتجاه",c:"مش كفاية تجري ناحية تانية: لازم تكبح الأول، والكبح ده أكبر حمل على الرجل.",
 d:function(c,w,h,p){
  var y=h-40;dground(c,w,y);
  var x=w*0.22+p*w*0.52, hipy=y-88;
  var brake=p>0.35&&p<0.72, turn=p>=0.72;
  var lean=turn?0.5:(brake?-0.18:0.18);
  dleg(c,x,hipy,turn?0.9:-0.4,0.2,INK,1);
  dleg(c,x,hipy,turn?0.4:0.4,-0.2,MUT,1);
  dbody(c,x,hipy,1,INK,lean);
  if(brake){darrow(c,x+8,hipy-30,x+70,hipy-30,ORG,4);dtxt(c,"كبح",x+52,hipy-52,ORG,16);}
  else if(turn){darrow(c,x,hipy-30,x+62,hipy-62,RED,4);dtxt(c,"اتجاه جديد",x+50,hipy-76,RED,16);}
  else{darrow(c,x-8,hipy-30,x-70,hipy-30,MUT,4);}
  dtxt(c,brake?"مرحلة الكبح":(turn?"الانطلاق في الاتجاه الجديد":"جري في خط مستقيم"),w/2,22,INK,18);
 }},
l16:{t:"سلسلة الركل",c:"الحركة بتتنقل من الجذع للفخذ للساق للقدم، وكل جزء بيضيف سرعة للجزء اللي بعده.",
 d:function(c,w,h,p){
  var y=h-44;dground(c,w,y);
  var x=w*0.36, hipy=y-96;
  var sw=p*1.5;
  var a1=-0.4+sw*0.9, a2=a1+0.9-sw*1.3;
  var r=dleg(c,x,hipy,a1,a2,RED,1);
  dleg(c,x,hipy,0.2,0.1,MUT,1);
  dbody(c,x,hipy,1,INK,-0.15);
  darrow(c,r.kx,r.ky,r.kx+26+30*Math.min(1,sw),r.ky-8,ORG,3);
  darrow(c,r.fx,r.fy,r.fx+30+40*Math.min(1,sw),r.fy-6,ORG,3);
  var bx=w*0.72+p*w*0.22, by=y-24-(p>0.6?(p-0.6)*90:0);
  ddot(c,bx,by,9,INK);
  dtxt(c,p<0.55?"تسارع الأجزاء من الجذع للقدم":"الكورة بتسيب القدم",w/2,22,INK,18);
 }},
l17:{t:"الاستطالة ثم الانقباض",c:"العضلة والوتر بيتشدوا بسرعة تحت الحمل فيخزّنوا طاقة، وبيرجّعوها في الانقباض اللي بعدهم زي السوستة.",
 d:function(c,w,h,p){
  var cx=w*0.30, top=54, bot=h-70;
  var comp=p<0.5?(p/0.5):(1-(p-0.5)/0.5);
  var len=(bot-top)*(1-0.35*comp);
  var y0=top+(bot-top-len)/2;
  c.save();c.strokeStyle=comp>0.5?RED:INK;c.lineWidth=4;c.lineCap="round";c.beginPath();
  c.moveTo(cx,y0);var n=9,seg=len/n;
  for(var i=0;i<n;i++){c.lineTo(cx+(i%2?18:-18),y0+seg*(i+0.5))}
  c.lineTo(cx,y0+len);c.stroke();c.restore();
  dsc(c,cx-30,y0,cx+30,y0,MUT,4);dsc(c,cx-30,y0+len,cx+30,y0+len,MUT,4);
  darrow(c,cx+40,y0+len,cx+40,y0,ORG,3);
  dtxt(c,"طاقة مخزّنة",cx+95,y0+len/2,ORG,16);
  var bw=26,bx=w*0.66;
  var val=p<0.5?comp*0.55:comp;
  var bh=(h-130)*val;
  c.save();c.fillStyle=RED;c.fillRect(bx,h-70-bh,bw,bh);c.restore();
  dsc(c,bx-8,h-70,bx+bw+8,h-70,LINE,3);
  dtxt(c,"القوة الناتجة",bx+bw/2,h-52,MUT,16);
  dtxt(c,p<0.5?"مرحلة الاستطالة":"مرحلة الانقباض",w/2,22,INK,18);
 }},
l20:{t:"حركتين في وقت واحد",c:"أفقي بسرعة شبه ثابتة، ورأسي بيبطأ وهو طالع وبيسرّع وهو نازل؛ مجموعهم بيطلع القوس.",
 d:function(c,w,h,p){
  var y0=h-46, x0=w*0.14, x1=w*0.88, apex=64;
  dground(c,w,y0);
  var T=p, x=x0+(x1-x0)*T, y=y0-4*(apex>0?0:0)-((y0-apex)*4*T*(1-T));
  c.save();c.strokeStyle=LINE;c.lineWidth=3;c.setLineDash([6,6]);c.beginPath();
  for(var i=0;i<=40;i++){var t=i/40;c.lineTo(x0+(x1-x0)*t,y0-(y0-apex)*4*t*(1-t))}
  c.stroke();c.restore();
  ddot(c,x,y,9,RED);
  darrow(c,x,y,x+42,y,ORG,3);
  var vy=(1-2*T);
  darrow(c,x,y,x,y-(vy>0?34:-34)*Math.abs(vy),MUT,3);
  dsc(c,x0,apex,x1,apex,LINE,2,[4,4]);
  dtxt(c,"أعلى نقطة",x1-34,apex+24,MUT,15);
  dtxt(c,"أفقي ثابت",x+72,y-14,ORG,15);
  dtxt(c,vy>0?"رأسي بيقل وهو طالع":"رأسي بيزيد وهو نازل",w/2,22,INK,17);
 }}
};

function demoCard(id){
  var d=DEMO[id];if(!d)return "";
  return '<div class="card demo"><h3>مشهد متحرك: '+d.t+'</h3><p class="mut">'+d.c+'</p>'+
   '<canvas id="dcv" height="230" aria-label="رسم تخطيطي متحرك"></canvas>'+
   '<div class="drow"><button class="s" id="dplay">شغّل</button><input type="range" id="dr" min="0" max="100" value="0" aria-label="التحكم في المشهد"><span class="dpc" id="dpc">0٪</span></div></div>';
}
function demoWire(id){
  var d=DEMO[id];if(!d)return;
  var cv=document.getElementById("dcv"),sl=document.getElementById("dr"),bt=document.getElementById("dplay"),pc=document.getElementById("dpc");
  if(!cv||!sl||!bt)return;
  var p=0,run=false,last=0,raf=0;
  function paint(){
    var r=cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);
    var W=Math.max(240,Math.round(r.width)),H=230;
    if(cv.width!==Math.round(W*dpr)||cv.height!==Math.round(H*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    var c=cv.getContext("2d");c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
    try{d.d(c,W,H,p)}catch(e){}
    if(pc)pc.textContent=arNum(Math.round(p*100))+"٪";
    sl.value=Math.round(p*100);
  }
  function loop(t){
    if(!run)return;
    if(!last)last=t;
    p+=(t-last)/1000*0.32;last=t;
    if(p>1)p=0;
    paint();raf=requestAnimationFrame(loop);
  }
  sl.oninput=function(){p=parseFloat(sl.value)/100;paint()};
  bt.onclick=function(){
    run=!run;bt.textContent=run?"إيقاف":"شغّل";last=0;
    if(run){raf=requestAnimationFrame(loop)}else{cancelAnimationFrame(raf);paint()}
  };
  paint();
  window.addEventListener("resize",paint);
}
