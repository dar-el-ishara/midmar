/* مِضمار — محمّل كروت فيديو يوتيوب.
   صغير: بيحمّل ملف القسم لما درس يتفتح (مش مع تحميل التطبيق). */
(function(){
'use strict';
window.YT_BANK=window.YT_BANK||{};window.YT_POINTS=window.YT_POINTS||{};
window.YT_FILES={"anatomy":"data/point-yt-anatomy.js","physio":"data/point-yt-physio.js","nutrition":"data/point-yt-nutrition.js","biomech":"data/point-yt-biomech.js","motor":"data/point-yt-motor.js","training":"data/point-yt-training.js","laws":"data/point-yt-laws.js"};
window.YT_IDX={"01-001":"anatomy","01-002":"anatomy","01-003":"anatomy","01-004":"anatomy","01-005":"anatomy","seed-an1":"anatomy","seed-an2":"anatomy","01-006":"anatomy","01-007":"anatomy","01-008":"anatomy","01-009":"anatomy","01-010":"anatomy","01-011":"anatomy","01-012":"anatomy","01-013":"anatomy","01-014":"anatomy","01-015":"anatomy","01-016":"anatomy","01-017":"anatomy","01-018":"anatomy","01-019":"anatomy","01-020":"anatomy","01-021":"anatomy","01-022":"anatomy","01-023":"anatomy","01-024":"anatomy","01-025":"anatomy","01-026":"anatomy","01-027":"anatomy","01-028":"anatomy","01-029":"anatomy","09-077":"anatomy","09-078":"anatomy","09-079":"anatomy","09-080":"anatomy","09-081":"anatomy","09-082":"anatomy","09-083":"anatomy","09-084":"anatomy","09-085":"anatomy","09-086":"anatomy","09-088":"physio","09-089":"physio","09-090":"physio","09-091":"physio","09-092":"physio","09-093":"physio","09-094":"physio","09-095":"physio","09-096":"physio","09-097":"physio","09-098":"physio","09-099":"physio","09-100":"physio","09-101":"physio","09-102":"physio","09-103":"physio","09-104":"physio","09-105":"physio","09-106":"physio","09-107":"physio","09-108":"anatomy","09-109":"anatomy","09-111":"anatomy","09-113":"anatomy","09-110":"anatomy","09-112":"anatomy","09-114":"anatomy","09-115":"anatomy","09-116":"anatomy","09-117":"anatomy","09-120":"anatomy","10-001":"anatomy","09-118":"anatomy","09-119":"anatomy","05-001":"physio","05-002":"physio","05-003":"physio","10-003":"physio","05-004":"physio","05-005":"physio","05-007":"physio","05-023":"physio","05-034":"physio","05-035":"physio","09-050":"physio","09-051":"physio","10-008":"physio","10-014":"physio","05-008":"physio","05-009":"physio","05-010":"physio","05-011":"physio","seed-ph1":"physio","05-024":"physio","05-036":"physio","09-055":"physio","09-063":"physio","10-002":"physio","10-004":"physio","10-005":"physio","10-011":"physio","10-012":"physio","10-013":"physio","seed-ph2":"physio","05-012":"physio","05-013":"physio","05-014":"physio","05-016":"physio","05-032":"physio","10-009":"physio","10-010":"physio","05-006":"physio","05-015":"physio","05-017":"physio","05-018":"physio","09-052":"physio","10-006":"physio","10-007":"physio","05-019":"physio","05-020":"physio","05-021":"physio","05-022":"physio","05-029":"physio","09-053":"physio","09-062":"physio","05-025":"physio","05-026":"physio","05-028":"physio","05-037":"physio","09-059":"physio","09-065":"physio","05-027":"physio","05-038":"physio","05-030":"physio","05-031":"physio","05-033":"physio","09-056":"physio","09-057":"physio","09-058":"physio","09-060":"physio","09-064":"physio","09-054":"physio","09-061":"physio","04-001":"nutrition","04-011":"nutrition","04-021":"nutrition","10-066":"nutrition","13-048":"nutrition","seed-nu1":"nutrition","04-002":"nutrition","04-012":"nutrition","10-068":"nutrition","10-072":"nutrition","13-026":"nutrition","13-032":"nutrition","13-049":"nutrition","10-067":"nutrition","13-027":"nutrition","seed-nu2":"nutrition","04-003":"nutrition","04-004":"nutrition","10-069":"nutrition","13-028":"nutrition","13-041":"nutrition","04-005":"nutrition","13-029":"nutrition","04-006":"nutrition","04-007":"nutrition","02-001":"biomech","02-002":"biomech","02-003":"biomech","02-008":"biomech","02-015":"biomech","09-025":"biomech","09-026":"biomech","09-027":"biomech","09-033":"biomech","09-034":"biomech","10-058":"biomech","10-065":"biomech","22-005":"biomech","02-009":"biomech","09-029":"biomech","10-060":"biomech","seed-bi1":"biomech","02-006":"biomech","02-012":"biomech","02-016":"biomech","09-028":"biomech","09-030":"biomech","09-031":"biomech","10-059":"biomech","10-064":"biomech","22-001":"biomech","22-002":"biomech","02-010":"biomech","02-011":"biomech","02-021":"biomech","09-035":"biomech","09-036":"biomech","09-037":"biomech","09-038":"biomech","seed-bi2":"biomech","02-007":"biomech","02-020":"biomech","10-061":"biomech","22-003":"biomech","02-013":"biomech","02-014":"biomech","02-017":"biomech","02-018":"biomech","09-039":"biomech","09-040":"biomech","09-041":"biomech","09-046":"biomech","09-047":"biomech","10-062":"biomech","22-006":"biomech","22-007":"biomech","02-004":"biomech","02-005":"biomech","02-019":"biomech","09-032":"biomech","22-004":"biomech","09-042":"biomech","09-043":"biomech","09-044":"biomech","09-045":"biomech","seed-mo1":"motor","09-066":"motor","09-067":"motor","11-001":"motor","11-005":"motor","seed-mo2":"motor","09-068":"motor","09-069":"motor","09-070":"motor","09-076":"motor","18-005":"motor","09-072":"motor","09-073":"motor","09-074":"motor","11-007":"motor","18-001":"motor","18-002":"motor","18-003":"motor","18-004":"motor","09-075":"motor","18-006":"motor","09-071":"motor","11-002":"motor","11-003":"motor","11-004":"motor","10-120":"motor","11-006":"motor","18-007":"motor","18-008":"motor","18-009":"motor","18-011":"motor","11-008":"motor","18-010":"motor","18-012":"motor","09-087":"anatomy","seed-tr1":"training","10-015":"training","10-016":"training","13-015":"training","16-055":"training","10-018":"training","10-019":"training","13-013":"training","13-014":"training","16-049":"training","seed-tr2":"training","10-017":"training","10-020":"training","10-021":"training","10-022":"training","13-021":"training","13-022":"training","13-023":"training","laws-001":"laws","laws-002":"laws","laws-003":"laws","laws-004":"laws","laws-005":"laws","laws-006":"laws","laws-007":"laws","laws-008":"laws","laws-009":"laws","laws-010":"laws","laws-011":"laws","laws-012":"laws","laws-013":"laws","laws-014":"laws","laws-015":"laws","laws-016":"laws","laws-017":"laws","16-050":"training"};
window.YT_DONE={};window.YT_LOADING={};
window.YTWhich=function(lid){return (window.YT_IDX&&window.YT_IDX[lid])||'others';};
window.YTEnsure=function(lid){
  var k=window.YTWhich(lid);
  if(window.YT_DONE[k]||window.YT_LOADING[k]||!window.YT_FILES[k])return;
  window.YT_LOADING[k]=1;
  var s=document.createElement('script');s.src=window.YT_FILES[k];s.async=true;
  s.onload=function(){window.YT_DONE[k]=1;window.YT_LOADING[k]=0;
    try{ if(typeof render==='function'&&/^#\/lesson\//.test(location.hash||'')){var y=window.scrollY||0;render();window.scrollTo(0,y);} }catch(e){}};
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
+'.pyt-n{padding:6px 13px;font-size:11px;color:var(--dim);background:var(--card2);border-bottom:1px solid var(--line)}'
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
  var _kind=(row.k==='p')?'p':'t';
  row={p:row.n,v:_ids.map(function(k){var b=BANK[k];return b?{id:b.v,t:b.t,ch:b.ch,s:b.s}:null;}).filter(Boolean)};
  if(!row.v||!row.v.length)return '<div class="pyt-none">مفيش فيديو متحقَّق للنقطة دي — مش هنحط فيديو أي كلام.</div>';
  var h='<div class="pyt"><div class="pyt-h">'+(_kind==='p'?'▶ فيديو يشرح النقطة دي':'▶ فيديو عن الموضوع')+'</div>';
  if(_kind!=='p')h+='<div class="pyt-n">الفيديو بيغطي الموضوع العام، مش الجملة دي بالظبط.</div>';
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
