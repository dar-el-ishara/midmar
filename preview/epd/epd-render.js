/* مِضمار — راسم رسمة EPD: بياخد ملف مواصفة الرسمة ويطلع SVG مدمج ومتجاوب.
   مستقل بذاته: مالوش أي اعتماد على باقي التطبيق. */
(function(){
'use strict';
var AR=['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function ar(n){return String(n==null?'':n).replace(/[0-9]/g,function(d){return AR[+d]})}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function num(v,d){v=parseFloat(v);return isFinite(v)?v:d}
function clamp01(v){return Math.max(0,Math.min(1,v))}

/* ألوان الفرق — أزرق / أحمر / رمادي محايد / أخضر للمدرب */
var TEAM={'A':{fill:'#1D6FE0',ink:'#FFFFFF',name:'فريق A'},
          'B':{fill:'#D93A3A',ink:'#FFFFFF',name:'فريق B'},
          'N':{fill:'#78838F',ink:'#FFFFFF',name:'محايد'},
          'C':{fill:'#17A05A',ink:'#FFFFFF',name:'المدرب'}};
var INK='#2B3138', PITCH_FILL='#F3EEE1', PITCH_LINE='#3A4A3F', CONE='#E8701A', ZONE='#B9C4CE';

function teamOf(t){t=String(t||'A').toUpperCase();return TEAM[t]||TEAM.N}

/* إطار الرسم: viewBox ثابت العرض، الارتفاع من نسبة الملعب */
function frame(pitch){
  var w=num(pitch&&pitch.w_m,40), h=num(pitch&&pitch.h_m,30);
  if(w<=0)w=40; if(h<=0)h=30;
  var pad=108, W=620 /* هامش الرسمة — سطر واحد: لو محمد طلب ملعب أكبر نرجّعه 66 */, ratio=Math.max(.42,Math.min(1.55,h/w));
  var H=Math.round((W-2*pad)*ratio)+2*pad;
  return {W:W,H:H,pad:pad,w:w,h:h,
    px:function(x){return pad+clamp01(num(x,.5))*(W-2*pad)},
    py:function(y){return pad+clamp01(num(y,.5))*(H-2*pad)},
    sx:function(x){return clamp01(num(x,.5))*(W-2*pad)},
    sy:function(y){return clamp01(num(y,.5))*(H-2*pad)}};
}

/* ---- الملعب وحدوده ---- */
function pitchSVG(f,pitch){
  var s='';
  s+='<rect x="'+f.pad+'" y="'+f.pad+'" width="'+(f.W-2*f.pad)+'" height="'+(f.H-2*f.pad)+'" rx="10" fill="'+PITCH_FILL+'" stroke="'+PITCH_LINE+'" stroke-width="4"/>';
  var cx=f.W/2, cy=f.H/2;
  if(pitch&&pitch.half){
    s+='<line x1="'+f.pad+'" y1="'+cy+'" x2="'+(f.W-f.pad)+'" y2="'+cy+'" stroke="'+PITCH_LINE+'" stroke-width="3" stroke-dasharray="14 12" opacity=".55"/>';
  }else{
    s+='<line x1="'+cx+'" y1="'+f.pad+'" x2="'+cx+'" y2="'+(f.H-f.pad)+'" stroke="'+PITCH_LINE+'" stroke-width="3" stroke-dasharray="14 12" opacity=".45"/>';
    s+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(Math.min(f.W-2*f.pad,f.H-2*f.pad)*.11)+'" fill="none" stroke="'+PITCH_LINE+'" stroke-width="3" opacity=".45"/>';
  }
  /* الأبعاد النسبية فوق الملعب */
  var dim=ar(f.w)+' × '+ar(f.h)+' م'+(pitch&&pitch.relative===false?'':' (نسبي)');
  s+='<text x="'+(f.W/2)+'" y="'+(f.pad-14)+'" text-anchor="middle" font-size="24" font-weight="700" fill="'+INK+'" opacity=".8">'+esc(dim)+'</text>';
  return s;
}

/* ---- علامات الملعب: أقماع / بوابات / مرمى / مناطق / خطوط ---- */
function coneSVG(x,y,size){
  var h=size||24, w=h*.92;
  return '<path d="M'+x+' '+(y-h/2)+' L'+(x+w/2)+' '+(y+h/2)+' L'+(x-w/2)+' '+(y+h/2)+' Z" fill="'+CONE+'" stroke="#8A3D06" stroke-width="2.2" stroke-linejoin="round"/>';
}
function marksSVG(f,marks){
  var s='', seenLab={};
  (marks||[]).forEach(function(m){
    if(!m)return;
    var t=String(m.type||'cone').toLowerCase();
    var x=f.px(m.x), y=f.py(m.y);
    var w=Math.abs(num(m.w,0))*(f.W-2*f.pad), h=Math.abs(num(m.h,0))*(f.H-2*f.pad);
    var lbl=m.label?String(m.label):'';
    if(t==='cone'){ s+=coneSVG(x,y,27); }
    else if(t==='gate'){
      var gw=Math.max(34,w||52), gh=Math.max(30,h||34);
      s+='<rect x="'+(x-gw/2)+'" y="'+(y-gh/2)+'" width="'+gw+'" height="'+gh+'" rx="6" fill="none" stroke="'+CONE+'" stroke-width="3.4" stroke-dasharray="9 7"/>';
      s+=coneSVG(x-gw/2,y+gh/2-6,18)+coneSVG(x+gw/2,y+gh/2-6,18);
    }
    else if(t==='goal'){
      var ow=w>0?Math.max(16,w):64, oh=h>0?Math.max(16,h):26;
      s+='<rect x="'+(x-ow/2)+'" y="'+(y-oh/2)+'" width="'+ow+'" height="'+oh+'" rx="3" fill="#FFFFFF" stroke="'+INK+'" stroke-width="4"/>';
      s+='<rect x="'+(x-ow/2+5)+'" y="'+(y-oh/2+5)+'" width="'+Math.max(2,ow-10)+'" height="'+Math.max(2,oh-10)+'" fill="none" stroke="'+INK+'" stroke-width="1.6" opacity=".45"/>';
    }
    else if(t==='zone'){
      s+='<rect x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+Math.max(w,60)+'" height="'+Math.max(h,44)+'" rx="12" fill="'+ZONE+'" fill-opacity=".22" stroke="'+ZONE+'" stroke-width="3" stroke-dasharray="12 9"/>';
    }
    else if(t==='line'){
      var x2=f.px(m.x2!=null?m.x2:num(m.x,0)+num(m.w,0)), y2=f.py(m.y2!=null?m.y2:num(m.y,0)+num(m.h,0));
      s+='<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+INK+'" stroke-width="3" opacity=".7" stroke-linecap="round"/>';
    }
    if(lbl&&seenLab[lbl]){lbl=''}
    if(lbl){seenLab[lbl]=1;
      var ly=Math.min(f.H-10,Math.max(30,y+(t==='gate'?Math.max(30,h||34)/2+30:30)));
      var lx=x, anch='middle';
      if(t==='goal'){lx=x+ow/2+10; anch='start'; ly=y+8;}

      s+='<text x="'+lx+'" y="'+ly+'" text-anchor="'+anch+'" font-size="22" font-weight="700" fill="'+INK+'" stroke="#F3EEE1" stroke-width="5" paint-order="stroke" stroke-linejoin="round" opacity=".95">'+esc(lbl)+'</text>';
    }
  });
  return s;
}

/* ---- اللاعبون: دايرة بلون الفريق ورقمه ---- */
function playersSVG(f,players){
  var s='';
  var list=(players||[]).filter(Boolean);
  /* نصف القطر بيتصغّر لو اللاعبين قريبين من بعض — عشان الدواير ما تتغطاش */
  var minD=1e9;
  for(var a=0;a<list.length;a++)for(var b2=a+1;b2<list.length;b2++){
    var dx=f.px(list[a].x)-f.px(list[b2].x), dy=f.py(list[a].y)-f.py(list[b2].y);
    var dd=Math.sqrt(dx*dx+dy*dy); if(dd<minD)minD=dd;
  }
  var R=Math.max(18,Math.min(29,minD*0.46));
  list.forEach(function(p,i){
    var x=f.px(p.x), y=f.py(p.y), t=teamOf(p.team), r=R;
    var lab=p.label!=null?String(p.label):(p.id!=null?String(p.id):String(i+1));
    s+='<g class="epd-p"><title>'+esc((t.name)+' — '+(p.role||lab))+'</title>';
    s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+t.fill+'" stroke="#FFFFFF" stroke-width="3.4"/>';
    var fs=Math.round(r*(lab.length<=2?0.9:(lab.length===3?0.74:0.60)));
    s+='<text x="'+x+'" y="'+(y+fs*0.36)+'" text-anchor="middle" font-size="'+fs+'" font-weight="800" fill="'+t.ink+'">'+esc(lab)+'</text>';
    s+='</g>';
  });
  return s;
}


/* ---- رأس السهم: واحد لكل لون مستخدم ---- */
function markers(colors){
  var s='<defs>';
  Object.keys(colors).forEach(function(c){
    var id='ah'+c.replace('#','');
    s+='<marker id="'+id+'" viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1.6 L10.4 6 L1 10.4 z" fill="'+c+'"/></marker>';
  });
  return s+'</defs>';
}
function mref(c){return 'url(#ah'+c.replace('#','')+')'}

/* ---- أسهم حركة اللاعب: خط متصل ---- */
function playerArrowsSVG(f,arrows,players){
  var byId={},out='',colors={};
  (players||[]).forEach(function(p){if(p&&p.id!=null)byId[String(p.id)]=p});
  (arrows||[]).forEach(function(a){
    if(!a)return;
    var from=byId[String(a.from)];
    var x1,y1;
    if(from){x1=f.px(from.x);y1=f.py(from.y)}
    else if(a.from_xy){x1=f.px(a.from_xy[0]);y1=f.py(a.from_xy[1])}
    else return;
    var to=a.to||a.to_xy; if(!to||to.length<2)return;
    var x2=f.px(to[0]), y2=f.py(to[1]);
    var col=from?teamOf(from.team).fill:'#3B4552';
    colors[col]=1;
    var st=String(a.style||'run').toLowerCase();
    var wdt=st==='sprint'?6:4.2;
    var d='M'+x1+' '+y1+' L'+x2+' '+y2;
    if(st==='curve'||st==='arc'){
      var mx=(x1+x2)/2,my=(y1+y2)/2,dx=y2-y1,dy=x1-x2,len=Math.sqrt(dx*dx+dy*dy)||1,bow=len*.22;
      d='M'+x1+' '+y1+' Q'+(mx+dx/len*bow)+' '+(my+dy/len*bow)+' '+x2+' '+y2;
    }
    out+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+wdt+'" stroke-linecap="round" marker-end="'+mref(col)+'"/>';
  });
  return {svg:out,colors:colors};
}

/* ---- أسهم حركة الكرة: خط متقطع، والنمط بيفرّق بين تمريرة/دريبل/تسديد/عالي ---- */
function ballArrowsSVG(f,arrows){
  var out='',colors={'#C24A00':1};
  (arrows||[]).forEach(function(a){
    if(!a)return;
    var from=a.from||a.from_xy, to=a.to||a.to_xy;
    if(!from||!to||from.length<2||to.length<2)return;
    var x1=f.px(from[0]),y1=f.py(from[1]),x2=f.px(to[0]),y2=f.py(to[1]);
    var st=String(a.style||'pass').toLowerCase();
    var col='#C24A00', wdt=4.2, dash='12 8', d;
    if(st==='shot'){wdt=6.6;dash='15 7'}
    if(st==='loft'){
      var mx=(x1+x2)/2, my=(y1+y2)/2, dx=x2-x1, dy=y2-y1, len=Math.sqrt(dx*dx+dy*dy)||1, bow=len*.26;
      d='M'+x1+' '+y1+' Q'+(mx+dy/len*bow)+' '+(my-dx/len*bow)+' '+x2+' '+y2;
    }else if(st==='dribble'){
      /* خط متموج: نقاط على الخط مع إزاحة عمودية متبادلة */
      var dx2=x2-x1,dy2=y2-y1,L=Math.sqrt(dx2*dx2+dy2*dy2)||1,ux=-dy2/L,uy=dx2/L,amp=Math.min(11,L/9),pts=[];
      var n=Math.max(8,Math.round(L/26));
      for(var i=0;i<=n;i++){var t=i/n,off=(i%2?amp:-amp)*(i===0||i===n?0:1);
        pts.push((i?'L':'M')+(x1+dx2*t+ux*off)+' '+(y1+dy2*t+uy*off));}
      d=pts.join(' ');dash='9 7';
    }else{d='M'+x1+' '+y1+' L'+x2+' '+y2}
    out+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+wdt+'" stroke-dasharray="'+dash+'" stroke-linecap="round" marker-end="'+mref(col)+'"/>';
  });
  return {svg:out,colors:colors};
}


/* ---- ترقيم الخطوات ---- */
function stepsSVG(f,steps){
  var s='';
  (steps||[]).forEach(function(st){
    if(!st)return;
    var x=f.px(st.x),y=f.py(st.y);
    s+='<g><circle cx="'+x+'" cy="'+y+'" r="24" fill="#123B6D" stroke="#FFFFFF" stroke-width="3.5"/>'
      +'<text x="'+x+'" y="'+(y+8)+'" text-anchor="middle" font-size="26" font-weight="800" fill="#FFFFFF">'+esc(ar(st.n))+'</text></g>';
  });
  return s;
}
/* ---- بداية ونهاية ---- */
function seSVG(f,start,end){
  var s='', W=f.W, H=f.H, pad=f.pad;
  function pill(x,y,txt,fill,dy){
    var py=y+dy, px=Math.max(pad+40,Math.min(W-pad-40,x));
    return '<rect x="'+(px-34)+'" y="'+(py-17)+'" width="68" height="34" rx="17" fill="'+fill+'"/>'
      +'<text x="'+px+'" y="'+(py+8)+'" text-anchor="middle" font-size="22" font-weight="800" fill="#FFFFFF">'+txt+'</text>';
  }
  if(start&&start.x!=null){
    var x=f.px(start.x),y=f.py(start.y);
    var up=(y-f.pad)>96;
    s+='<circle cx="'+x+'" cy="'+y+'" r="14" fill="none" stroke="#128A4E" stroke-width="4.5"/>'
      +pill(x,y,'بداية','#128A4E',up?-52:52);
  }
  if(end&&end.x!=null){
    var x2=f.px(end.x),y2=f.py(end.y);
    var up2=(y2-f.pad)<96;
    s+='<circle cx="'+x2+'" cy="'+y2+'" r="14" fill="none" stroke="#8A2B2B" stroke-width="4.5"/>'
      +pill(x2,y2,'نهاية','#8A2B2B',up2?52:-52);
  }
  return s;
}

/* ---- الرسمة الكاملة ---- */
function render(d){
  if(!d||typeof d!=='object')return '';
  var players=d.players||[], marks=d.marks||[];
  var f=frame(d.pitch);
  var pa2=playerArrowsSVG(f,d.player_arrows,players), ba=ballArrowsSVG(f,d.ball_arrows);
  if(!players.length&&!marks.length&&!ba.svg&&!pa2.svg)return '';
  var colors={};[pa2.colors,ba.colors].forEach(function(c){Object.keys(c||{}).forEach(function(k){colors[k]=1})});
  var svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+f.W+' '+f.H+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="رسمة تمرين" class="epd-svg">'
    +markers(colors)
    +pitchSVG(f,d.pitch)
    +marksSVG(f,marks)
    +ba.svg+pa2.svg
    +playersSVG(f,players)
    +stepsSVG(f,d.step_numbers)
    +seSVG(f,d.start_marker,d.end_marker)
    +'</svg>';
  return svg;
}

/* ---- مفتاح الرسمة (HTML بيتحط تحت الـSVG) ---- */
function legend(d){
  if(!d||typeof d!=='object')return '';
  var teams={},hasPlayerArrow=false,hasBall=false,styles={};
  (d.players||[]).forEach(function(p){if(p)teams[String(p.team||'A').toUpperCase()]=1});
  (d.player_arrows||[]).forEach(function(a){if(a)hasPlayerArrow=true});
  (d.ball_arrows||[]).forEach(function(a){if(a){hasBall=true;styles[String(a.style||'pass').toLowerCase()]=1}});
  var out=[];
  ['A','B','N','C'].forEach(function(t){ if(teams[t]){var tm=teamOf(t);
    out.push('<span class="epd-lg"><i style="background:'+tm.fill+'"></i>'+esc(tm.name)+'</span>');}});
  if((d.marks||[]).some(function(m){return m&&String(m.type).toLowerCase()==='cone'}))out.push('<span class="epd-lg"><i class="cone"></i>قمع</span>');
  if((d.marks||[]).some(function(m){return m&&String(m.type).toLowerCase()==='gate'}))out.push('<span class="epd-lg"><i class="gate"></i>بوابة</span>');
  if((d.marks||[]).some(function(m){return m&&String(m.type).toLowerCase()==='goal'}))out.push('<span class="epd-lg"><i class="goal"></i>مرمى</span>');
  if(hasPlayerArrow)out.push('<span class="epd-lg"><i class="ar-solid"></i>حركة لاعب</span>');
  if(styles['pass'])out.push('<span class="epd-lg"><i class="ar-pass"></i>تمريرة</span>');
  if(styles['dribble'])out.push('<span class="epd-lg"><i class="ar-dribble"></i>دريبل</span>');
  if(styles['shot'])out.push('<span class="epd-lg"><i class="ar-shot"></i>تسديد</span>');
  if(styles['loft'])out.push('<span class="epd-lg"><i class="ar-loft"></i>كورة عالية</span>');
  if(d.start_marker)out.push('<span class="epd-lg"><i class="st"></i>بداية</span>');
  if(d.end_marker)out.push('<span class="epd-lg"><i class="en"></i>نهاية</span>');
  if((d.step_numbers||[]).length)out.push('<span class="epd-lg"><i class="num">١</i>ترتيب الخطوة</span>');
  return out.length?'<div class="epd-legend">'+out.join('')+'</div>':'';
}
window.EPD_RENDER={render:render,legend:legend,_frame:frame,_team:teamOf,_esc:esc,_ar:ar};
})();
