(function(){
  var CREAM='#F2E7D3', DARKTXT='#231F1C', BG='#F2E7D3', RED='#B4181F', TEXT='#231F1C';
  function rgb(s){var m=/rgba?\(([^)]+)\)/.exec(s||'');if(!m)return null;var p=m[1].split(',').map(function(x){return parseFloat(x)});return {r:p[0],g:p[1],b:p[2],a:p.length>3?p[3]:1};}
  function isNearWhite(c){return !!c&&c.a>0.05&&c.r>=232&&c.g>=232&&c.b>=232;}
  function isGreen(c){return !!c&&c.a>0.05&&c.g>c.r+22&&c.g>c.b+22;}
  function isDarkText(c){return !!c&&c.r<95&&c.g<95&&c.b<95;}
  function fix(el){
    if(el.dataset&&el.dataset.mdmSolid)return;
    if(el.querySelector&&el.querySelector('#mmBack,#mdmAboutBtn'))return;
    var cs=getComputedStyle(el), b=rgb(cs.backgroundColor), col=rgb(cs.color);
    if(isGreen(b)) el.style.setProperty('background','transparent','important');
    if(isNearWhite(b)){
      var r=el.getBoundingClientRect(), big=(r.width>=window.innerWidth*0.9 && r.height>=window.innerHeight*0.7);
      if(big){ el.style.setProperty('background',BG,'important'); el.style.setProperty('color',TEXT,'important'); }
      else { el.style.setProperty('background',CREAM,'important'); if(!isDarkText(col)) el.style.setProperty('color',DARKTXT,'important'); }
    }
    if(isGreen(col)) el.style.setProperty('color',RED,'important');
  }
  function digits(){
    var D='0123456789';
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false), n;
    while((n=w.nextNode())){
      var p=n.parentNode; if(!p) continue;
      if(/^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT|OPTION)$/.test(p.nodeName)) continue;
      var q=p, skip=false;
      while(q&&q!==document.documentElement){ if(q.matches&&q.matches('[dir="ltr"],.doi,.srclab,.en,.srcs,[data-latin],code,pre')){skip=true;break;} q=q.parentElement; }
      if(skip) continue;
      var v=n.nodeValue;
      if(/[0-9]/.test(v)) n.nodeValue=v.replace(/[0-9]/g,function(d){return D[+d]});
    }
  }
  function run(){
    if(!document.body) return;
    document.documentElement.style.setProperty('background',BG,'important');
    document.body.style.setProperty('background',BG,'important');
    var all=document.querySelectorAll('body *');
    for(var i=0;i<all.length;i++) fix(all[i]);
    digits();
  }
  function boot(){
    run(); setTimeout(run,500); setTimeout(run,1600);
    var t=null;
    new MutationObserver(function(){ clearTimeout(t); t=setTimeout(run,300); }).observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
