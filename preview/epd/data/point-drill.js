/* مِضمار — كروت فيديو التمارين. بيتحمّل ملف واحد بس أول ما تمرين يتفتح. */
(function(){
'use strict';
window.DR_POINTS=window.DR_POINTS||{};
window.DR_DONE=0;window.DR_LOADING=0;
window.DREnsure=function(){
  if(window.DR_DONE||window.DR_LOADING||(window.DR_POINTS&&Object.keys(window.DR_POINTS).length))return;
  window.DR_LOADING=1;
  var s=document.createElement('script');s.src='data/drill-yt.js';s.async=true;
  s.onload=function(){window.DR_DONE=1;window.DR_LOADING=0;
    try{var b=document.getElementById('l12rows');if(b)b.innerHTML='';}catch(e){}
    try{ if(typeof lib12Init==='function'&&document.getElementById('l12rows')){lib12Init();} }catch(e){}
    try{ if(typeof render==='function'){var y=window.scrollY||0;render();window.scrollTo(0,y);} }catch(e){}};
  s.onerror=function(){window.DR_LOADING=0;};
  (document.head||document.documentElement).appendChild(s);
};
var CSS=''
+'.pyt{margin:10px 0 16px;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}'
+'.pyt-h{display:flex;align-items:center;gap:7px;padding:9px 13px;font-size:12.5px;font-weight:700;color:var(--org);border-bottom:1px solid var(--line);background:var(--card2)}'
+'.pyt-v{display:flex;gap:11px;padding:10px 12px;text-decoration:none;color:inherit;align-items:center;border-bottom:1px solid var(--line)}'
+'.pyt-v:last-child{border-bottom:0}.pyt-v:active{background:var(--card2)}'
+'.pyt-th{position:relative;flex:0 0 96px;width:96px;height:56px;border-radius:9px;overflow:hidden;background:var(--card2)}'
+'.pyt-th img{width:100%;height:100%;object-fit:cover;display:block}'
+'.pyt-pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}'
+'.pyt-pl i{width:0;height:0;border-style:solid;border-width:7px 0 7px 11px;border-color:transparent transparent transparent #fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}'
+'.pyt-b{flex:1;min-width:0}'
+'.pyt-t{display:block;font-size:13.5px;font-weight:700;line-height:1.5;margin-bottom:3px}'
+'.pyt-s{display:block;font-size:11.5px;color:var(--dim);line-height:1.6}'
+'.pyt-c{display:block;font-size:10.5px;color:var(--org);margin-top:3px;font-weight:600}'
+'.pyt-n{padding:6px 13px;font-size:11px;color:var(--dim);background:var(--card2);border-bottom:1px solid var(--line)}';
CSS+='.drvchip{display:inline-flex;align-items:center;align-self:center;gap:3px;margin-inline-start:auto;margin-inline-end:8px;padding:3px 9px;border-radius:999px;border:1px solid var(--line);background:var(--card2);color:var(--org);font-size:11px;font-weight:700;white-space:nowrap;flex:0 0 auto;line-height:1.6}'
+'.drvchip:active{opacity:.65}'
+'.row{position:relative}';
if(!document.getElementById('drCSS')){var st=document.createElement('style');st.id='drCSS';st.textContent=CSS;document.head.appendChild(st);}
function intent(id){
  return 'intent://www.youtube.com/watch?v='+id+'#Intent;scheme=https;package=io.yash.meetube;S.browser_fallback_url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+';end';
}
function esc(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
window.drillChip=function(d){
  try{
    var all=window.DR_POINTS||{};
    if(!Object.keys(all).length){ if(window.DREnsure)DREnsure(); return ''; }
    var p=all[d&&d.id];
    if(!p||!p.v||!p.v.length)return '';
    return '<span class="drvchip" data-vid="'+p.v[0][0]+'" role="link" tabindex="0" aria-label="فيديو">▶ فيديو</span>';
  }catch(e){return '';}
};
document.addEventListener('click',function(ev){
  var t=ev.target,el=(t&&t.closest)?t.closest('.drvchip'):null;
  if(!el)return;
  ev.preventDefault();ev.stopPropagation();
  var id=el.getAttribute('data-vid');
  if(id){try{location.href=intent(id);}catch(e){}}
},true);
document.addEventListener('keydown',function(ev){
  if(ev.key!=='Enter'&&ev.key!==' ')return;
  var t=ev.target,el=(t&&t.closest)?t.closest('.drvchip'):null;
  if(!el)return;
  ev.preventDefault();ev.stopPropagation();
  var id=el.getAttribute('data-vid');
  if(id){try{location.href=intent(id);}catch(e){}}
},true);
window.drillYtHTML=function(did){
  window.DREnsure();
  var p=(window.DR_POINTS||{})[did];
  if(!p)return '';
  if(p.v&&p.v.length){
    var h='<div class="pyt"><div class="pyt-h">'+(p.k==='p'?'فيديو يشرح التمرين ده':'فيديو عن الموضوع')+'</div>';
    for(var i=0;i<p.v.length;i++){var v=p.v[i];
      h+='<a class="pyt-v" href="'+intent(v[0])+'">'
        +'<span class="pyt-th"><img loading="lazy" src="https://i.ytimg.com/vi/'+v[0]+'/mqdefault.jpg" alt=""><span class="pyt-pl"><i></i></span></span>'
        +'<span class="pyt-b"><span class="pyt-t">'+esc(v[1])+'</span>'
        +'<span class="pyt-s">'+esc(v[2]||'')+'</span>'
        +(v[3]?'<span class="pyt-c">'+esc(v[3])+'</span>':'')+'</span></a>';
    }
    if(p.k!=='p')h+='<div class="pyt-n">الفيديو بيغطي الموضوع العام، مش التمرين ده بالظبط</div>';
    return h+'</div>';
  }
  return '';
};
})();
