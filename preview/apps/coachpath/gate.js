/* gate: post-render enforcement of palette rules */
(function(){
var RED='rgb(240, 120, 39)',INK='rgb(27, 31, 36)',CARD='rgb(237, 231, 216)',PAGE='rgb(244, 241, 234)',WHITE='rgb(26, 16, 0)',MUTD='rgb(62, 58, 52)';
function isAmber(c){var m=/rgb\((\d+), (\d+), (\d+)\)/.exec(c||'');if(!m)return false;var r=+m[1],g=+m[2],b=+m[3];return r>170&&g>60&&g<190&&b<90;}

/* تمريرة تباين: أي نص نسبة تباينه أقل من ٤٫٥ على خلفيته الحقيقية بيتصلّح.
   الخلفية بتتحسب من سلسلة الآباء (مش من نقطة على الشاشة)، عشان النص اللي تحت الشاشة
   كان بيتقاس على خلفية عنصر تاني. */
function contrastPass(){
  try{
    var app=document.getElementById('app');if(!app)return;
    function opaqueBg(el){var n=el;while(n&&n!==document.documentElement){var c=getComputedStyle(n).backgroundColor;
      if(c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;n=n.parentElement;}return PAGE;}
    var els=app.querySelectorAll('b,strong,h1,h2,h3,h4,p,span,small,li,td,th,div');
    for(var i=0;i<els.length;i++){
      var el=els[i];
      if(el.children.length>0)continue;
      var txt=(el.textContent||'').trim();if(!txt)continue;
      var bg=opaqueBg(el),s=getComputedStyle(el);
      if(ratio(s.color,bg)>=4.5)continue;
      /* خلفية فاتحة (كريمي) → حبر غامق؛ خلفية غامقة → كريمي. كانت مقلوبة للثيم الغامق القديم. */
      var alt=(lum(bg)>0.5)?INK:CARD;
      if(ratio(alt,bg)>=4.5)el.style.setProperty('color',alt,'important');
    }
  }catch(e){}
}
function fix(){titleFix();svgNum();palette();setTimeout(contrastPass,80);setTimeout(contrastPass,400);setTimeout(contrastPass,1200);
  var app=document.getElementById('app');if(!app)return;
  document.body.style.background=PAGE;app.style.background=PAGE;
  var els=app.querySelectorAll('*');
  for(var i=0;i<els.length;i++){
    var el=els[i],s=getComputedStyle(el),tag=el.tagName;
    if(tag==='svg'||tag==='path'||tag==='circle'||tag==='text'||tag==='line'||tag==='rect')continue;
    if((/^H[1-4]$/.test(tag)||el.classList.contains('sec')||el.classList.contains('sec-title'))&&!el.classList.contains('lh')){el.style.setProperty('color',INK,'important');continue;}
    if(el.classList.contains('hchip')){el.style.setProperty('color',INK,'important');el.style.setProperty('background','#EFE4CE','important');continue;}
    if(isAmber(s.color)){
      var fs=parseFloat(s.fontSize)||0,t=(el.textContent||'').trim();
      el.style.setProperty('color',INK,'important');
    }
    var ownDigits=false;for(var ci=0;ci<el.childNodes.length;ci++){var cn=el.childNodes[ci];if(cn.nodeType===3&&/[\u0660-\u0669]/.test(cn.nodeValue||'')){ownDigits=true;break;}}
    if(ownDigits&&fs<18){el.style.setProperty('font-size','18px','important');el.style.setProperty('line-height','1.6','important');}
    if(s.boxShadow&&s.boxShadow!=='none')el.style.setProperty('box-shadow','none','important');
    if(s.backgroundImage&&s.backgroundImage.indexOf('gradient')>=0)el.style.setProperty('background-image','none','important');
    if(/^(I|SPAN)$/.test(el.tagName)&&el.parentElement&&/\.wk|\.tile|\.hc/.test(' '+el.parentElement.className+' ')&&!el.textContent.trim()&&el.children.length===0){el.style.setProperty('display','none','important');}
    if(el.classList.contains('pb')){var fi=el.querySelector('i');if(fi&&fi.getBoundingClientRect().width<6)fi.style.setProperty('display','none','important');}
  }
}
var t=null;function soon(){clearTimeout(t);t=setTimeout(fix,90);}
window.addEventListener('hashchange',soon);
document.addEventListener('DOMContentLoaded',soon);
setTimeout(fix,600);setTimeout(fix,1600);setTimeout(fix,3000);

function svgNum(){
  var t=document.querySelectorAll('#app svg text');
  for(var i=0;i<t.length;i++){var el=t[i];
    if(!/[\u0660-\u0669]/.test(el.textContent||''))continue;
    for(var k=0;k<3;k++){var r=el.getBoundingClientRect();var h=r.height||0;
      if(h>=17.5||h<=0)break;
      var cur=parseFloat(getComputedStyle(el).fontSize)||8;
      el.style.setProperty('font-size',(cur*(18/h)).toFixed(1)+'px','important');}
  }
}

var PAL=[PAGE,CARD,RED,INK,WHITE,MUTD,'rgb(231, 221, 201)','rgb(239, 228, 206)','rgb(91, 99, 107)'];
function lum(c){var m=/rgb\((\d+), (\d+), (\d+)\)/.exec(c||'');if(!m)return -1;var v=[+m[1],+m[2],+m[3]].map(function(x){x/=255;return x<=0.03928?x/12.92:Math.pow((x+0.055)/1.055,2.4);});return 0.2126*v[0]+0.7152*v[1]+0.0722*v[2];}
function ratio(a,b){var la=lum(a),lb=lum(b);if(la<0||lb<0)return 99;var hi=Math.max(la,lb),lo=Math.min(la,lb);return (hi+0.05)/(lo+0.05);}
function effBg(el){var r=el.getBoundingClientRect();var vw=document.documentElement.clientWidth||360,vh=document.documentElement.clientHeight||780;var cx=r.left+r.width/2,cy=r.top+r.height/2;var st=[];/* العنصر اللي بره الشاشة مينفعش نسأل عن نقطة جواه: بنقيس على مكانه الحقيقي، وإلا هنقرا خلفية عنصر تاني */if(cx>=0&&cy>=0&&cx<vw&&cy<vh&&document.elementsFromPoint){st=document.elementsFromPoint(cx,cy);}for(var i=0;i<st.length;i++){var c=getComputedStyle(st[i]).backgroundColor;if(c&&c!=='rgba(0, 0, 0, 0)'&&c!=='transparent')return c;}var n=el;while(n&&n!==document.documentElement){var c2=getComputedStyle(n).backgroundColor;if(c2&&c2!=='rgba(0, 0, 0, 0)'&&c2!=='transparent')return c2;n=n.parentElement;}return PAGE;}
function palette(){
  var app=document.getElementById('app');if(!app)return;
  var els=app.querySelectorAll('*');
  for(var i=0;i<els.length;i++){
    var el=els[i],s=getComputedStyle(el),tag=el.tagName;
    if(/^(svg|path|circle|text|line|rect|g|defs|img)$/.test(tag))continue;
    var bg=s.backgroundColor;
    if(bg&&bg!=='rgba(0, 0, 0, 0)'&&PAL.indexOf(bg)<0){var nb=CARD;el.style.setProperty('background',nb,'important');bg=nb;}
    var bprops=['borderTopColor','borderBottomColor','borderLeftColor','borderRightColor'];
    for(var bi=0;bi<bprops.length;bi++){var bv=s[bprops[bi]];
      if(bv&&bv!=='rgba(0, 0, 0, 0)'&&PAL.indexOf(bv)<0){
        var bp=bprops[bi].replace('Color','');
        el.style.setProperty(bp.replace(/[A-Z]/g,function(m){return '-'+m.toLowerCase();}),'1px solid rgb(231, 221, 201)','important');}}
    var col=s.color;
    if(PAL.indexOf(col)<0){col=INK;}
    if(el.classList.contains('lh')){col=RED;}
    else if(bg===RED){col=CARD;}
    if((el.textContent||'').trim()&&ratio(col,effBg(el))<4.5){
      var eb=effBg(el);
      col=(lum(eb)>0.5)?INK:CARD;
      if(ratio(col,eb)<4.5&&eb===RED)col=CARD;
    }
    if(col!==s.color)el.style.setProperty('color',col,'important');
  }
}
function titleFix(){var a=document.querySelectorAll('#app h2.lh');for(var i=0;i<a.length;i++){a[i].style.setProperty('color',RED,'important');a[i].style.setProperty('font-size','22px','important');a[i].style.setProperty('font-weight','800','important');a[i].style.setProperty('line-height','1.35','important');}}
try{var mo=new MutationObserver(function(){clearTimeout(t);t=setTimeout(fix,60);});mo.observe(document.getElementById('app'),{childList:true,subtree:true});}catch(e){}
window.__gateFix=fix;
})();
