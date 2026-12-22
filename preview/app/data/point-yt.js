/* مِضمار — محمّل كروت فيديو يوتيوب.
   الملف ده صغير: بيحمّل ملف القسم لما درس يتفتح (مش مع تحميل التطبيق). */
(function(){
'use strict';
window.YT_BANK=window.YT_BANK||{};window.YT_POINTS=window.YT_POINTS||{};
window.YT_FILES={anatomy:'data/point-yt-anatomy.js',others:'data/point-yt-others.js'};
window.YT_DONE={};window.YT_LOADING={};
window.YTWhich=function(lid){var s=String(lid||'');return (/^01-/.test(s)||/^seed-an/.test(s))?'anatomy':'others';};
window.YTEnsure=function(lid){
  var k=window.YTWhich(lid);
  if(window.YT_DONE[k]||window.YT_LOADING[k]||!window.YT_FILES[k])return;
  window.YT_LOADING[k]=1;
  var s=document.createElement('script');s.src=window.YT_FILES[k];s.async=true;
  s.onload=function(){
    window.YT_DONE[k]=1;window.YT_LOADING[k]=0;
    try{ if(typeof render==='function'&&/^#\/lesson\//.test(location.hash||'')){var y=window.scrollY||0;render();window.scrollTo(0,y);} }catch(e){}
  };
  s.onerror=function(){window.YT_LOADING[k]=0;};
  (document.head||document.documentElement).appendChild(s);
};
(function(){
'use strict';
var CSS=''
+'.pyt{margin:10px 0 16px;border:1px solid var(--line);border-radius:16px;background:var(--card);overflow:hidden}'
+'.pyt-h{display:flex;align-items:center;gap:7px;padding:9px 13px;font-size:12.5px;font-weight:700;color:var(--org);border-bottom:1px solid var(--line);background:var(--card2)}'
+'.pyt-v{display:flex;gap:11px;padding:10px 12px;text-decoration:none;color:inherit;align-items:center;border-bottom:1px solid var(--line)}'
+'.pyt-v:last-child{border-bottom:0}'
+'.pyt-v:active{background:var(--card2)}'
+'.pyt-th{position:relative;flex:0 0 96px;width:96px;height:56px;border-radius:9px;overflow:hidden;background:var(--card2)}'
+'.pyt-th img{width:100%;height:100%;object-fit:cover;display:block}'
+'.pyt-pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}'
+'.pyt-pl i{width:0;height:0;border-style:solid;border-width:7px 0 7px 11px;border-color:transparent transparent transparent #fff;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))}'
+'.pyt-b{flex:1;min-width:0}'
+'.pyt-t{display:block;font-size:13.5px;font-weight:700;line-height:1.5;margin-bottom:3px}'
+'.pyt-s{display:block;font-size:11.5px;color:var(--dim);line-height:1.6}'
+'.pyt-c{display:block;font-size:10.5px;color:var(--org);margin-top:3px;font-weight:600}'
+'.pyt-none{margin:10px 0 16px;padding:10px 13px;border:1px dashed var(--line);border-radius:14px;font-size:12px;color:var(--dim);background:var(--card)}';
if(!document.getElementById('pytCSS')){var st=document.createElement('style');st.id='pytCSS';st.textContent=CSS;document.head.appendChild(st);}
function intent(id){
  return 'intent://www.youtube.com/watch?v='+id+'#Intent;scheme=https;package=io.yash.meetube;S.browser_fallback_url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)+';end';
}
function esc2(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function blockText(b){return b?((b.items&&b.items.length)?b.items.join(' '):String(b.x==null?'':b.x)):'';}
function h36(s){var x=2166136261;for(var i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return (x>>>0).toString(16).slice(0,8);}
function sysCheck(lid,D,blocks){
  try{
    if(D._sys!==undefined)return D._sys;
    var set={},i,m=0;
    for(i=0;i<blocks.length;i++){if(blocks[i].t==='h')continue;set[h36(blockText(blocks[i]).replace(/\s+/g,' ').trim())]=1;}
    for(i=0;i<D.length;i++){if(!set[D[i].h])m++;}
    D._sys=(m>D.length*0.3);
    return D._sys;
  }catch(e){return false;}
}
window.pointYtHTML=function(lid,idx,blocks){
  var D=(window.YT_POINTS||{})[lid];
  var BANK=window.YT_BANK||{};
  if(!D){ if(window.YTEnsure)window.YTEnsure(lid); return ''; }
  if(blocks)sysCheck(lid,D,blocks);
  var row=null,i;
  /* المفتاح الثابت هو بصمة نص النقطة، مش رقمها: الكارت يتبع النص */
  var hcur=null;
  if(blocks){
    var cur=blocks.filter(function(b){return b.t!=='h';})[idx-1];
    if(cur)hcur=h36(blockText(cur).replace(/\s+/g,' ').trim());
  }
  if(hcur){
    for(i=0;i<D.length;i++)if(D[i].h===hcur){row=D[i];break;}
  }
  if(!row){
    /* من غير نصوص البلوكات (نداء بالمعرّف والرقم فقط): نرجع للرقم */
    if(!blocks){ for(i=0;i<D.length;i++)if(D[i].n===idx){row=D[i];break;} }
    /* لو النصوص موجودة والاختلاف شامل للدرس (نسخة نص مختلفة) نرجع للرقم كمان */
    else if(D._sys){ for(i=0;i<D.length;i++)if(D[i].n===idx){row=D[i];break;} }
  }
  if(!row)return '';
  var _ids=(row.refs||[]);
  row={p:row.n,v:_ids.map(function(k){var b=BANK[k];return b?{id:b.v,t:b.t,ch:b.ch,s:b.s}:null;}).filter(Boolean)};
  if(!row.v||!row.v.length)return '<div class="pyt-none">مفيش فيديو متحقَّق للنقطة دي — مش هنحط فيديو أي كلام.</div>';
  var h='<div class="pyt"><div class="pyt-h">▶ فيديو يشرح النقطة دي</div>';
  row.v.forEach(function(v){
    h+='<a class="pyt-v" href="'+intent(v.id)+'" target="_blank" rel="noopener noreferrer">'
      +'<span class="pyt-th"><img loading="lazy" src="https://i.ytimg.com/vi/'+v.id+'/mqdefault.jpg" alt=""><span class="pyt-pl"><i></i></span></span>'
      +'<span class="pyt-b"><span class="pyt-t">'+esc2(v.t)+'</span><span class="pyt-s">'+esc2(v.s)+'</span><span class="pyt-c">'+esc2(v.ch)+' · مي تيوب</span></span>'
      +'</a>';
  });
  h+='</div>';
  return h;
};
})();
})();
