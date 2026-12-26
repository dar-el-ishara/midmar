/* مِضمار v4 — كارت فيديو القسم: البلاير فوق، وتحته السطور، وبعدين لينك يوتيوب. الإمبيد جوه الصفحة. */
(function(){
  function pick(tp,gl,secId,lid){
    if(lid&&window.MDM_LESSON_YT&&window.MDM_LESSON_YT[lid])return {key:'lesson:'+lid,v:window.MDM_LESSON_YT[lid]};
    if(lid&&window.MDM_LESSON_GAP&&window.MDM_LESSON_GAP[lid])return {key:'gap:'+lid,gap:window.MDM_LESSON_GAP[lid]};
    // Keep the general injury video at the branch and general group only.
    if(secId==='injury'&&['الطرف السفلي','الطرف العلوي والجذع','الفحص والتقييم'].indexOf(gl)!==-1)return null;
    var A=window.MDM_SUBJ2TOPIC||{}, T=window.MDM_TOPICVID||{};
    var k=A[gl]||A[tp]||A[secId];
    if(!k||k==='centers')return null;
    return {key:k,v:T[k]||null};
  }
  function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
  /* السطر الصريح: مكان كان فيه فيديو اتشال ومفيش بديل معتمد لسه */
  function notice(){
    return '<div class="section-title"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو القسم</h2><span class="muted">مفيش بديل معتمد</span></div>'
      +'<div class="card secvid-none" style="padding:14px"><b>مفيش فيديو من جهة معترف بها لسه</b>'
      +'<p class="hint" style="margin:6px 0 0">الفيديو اللي كان هنا اتشال — مش بنحط قناة شخصية ولا فيديو من غير اسم ومؤهل واضح. أول ما نلاقي بديل من جهة معترف بها هنحطه مكانه.</p></div>';
  }
  function offlineNotice(id){return '<div class="card secvid-off" style="padding:14px"><b>الفيديو محتاج إنترنت — افتحه وانت متصل</b><p class="hint" style="margin:6px 0 0">الفيديو ده مش محفوظ على الجهاز، فمش بيشتغل من غير نت.</p><p class="hint" style="margin:6px 0 0">الفيديو ده مش محفوظ على الجهاز، فلازم نت مرة واحدة عشان يتشغّل جوه التطبيق.</p></div>'}
  function player(v){
    var id=v.id;
    if(navigator.onLine===false)return offlineNotice(id);
    /* st = ثانية البداية اللي المحرر حددها؛ بتتحط في مسار الفتح نفسه عشان المشغّل يبدأ منها */
    var st=(v.st&&v.st>0)?('&t='+v.st+'s'):'';
    var href='intent://www.youtube.com/watch?v='+esc(id)+st+'#Intent;scheme=https;package=io.yash.meetube;S.browser_fallback_url='+encodeURIComponent('https://www.youtube.com/watch?v='+id+st)+';end';
    return '<a class="secvid-box" href="'+href+'" style="position:relative;display:block;width:100%;aspect-ratio:16/9;background:linear-gradient(135deg,#1B2430,#0E1218);text-decoration:none;border-radius:0">'
      +'<span style="position:absolute;top:0;right:0;bottom:0;left:0;display:grid;place-items:center">'
      +'<span style="width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.15);display:grid;place-items:center">'
      +'<svg viewBox="0 0 24 24" style="width:30px;height:30px;fill:#fff;opacity:.95"><path d="M8 5v14l11-7z"/></svg></span></span>'
      +'<span style="position:absolute;bottom:9px;right:11px;color:#fff;font-size:11.5px;font-weight:700;background:rgba(0,0,0,.45);padding:3px 9px;border-radius:999px">افتحه على مي تيوب ↗</span>'
      +'</a>';
  }
  /* تصريح مستوى التحقق: بيتعرض بس لما الدفعة تسجّل إن المحتوى مش متأكد بالكامل */
  var VERNOTE={title_only:'تحقق المستوى: الصفحة والعنوان بس — محتوى الفيديو مكانش متأكد بالفريم'};
  function lines(v){
    var h='';
    var WL=v.w||[];
    for(var i=0;i<WL.length;i++){
      h+='<p class="secvid-line" style="position:static;font-size:13.5px;margin:'+(i?'7px':'10px')+' 0 0;line-height:1.8">'+esc(WL[i])+'</p>';
    }
    return h;
  }
  function block(v){
    var h='<div class="card secvid-card" style="padding:0;overflow:hidden">';
    h+=player(v);
    h+='<div class="secvid-body" style="position:relative;z-index:1;clear:both;padding:12px 14px 14px;background:var(--card)">';
    if(v.en){
      h+='<div style="display:inline-block;background:#FDF1E4;border:1px solid #EBC9A6;color:#8A4A17;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:700;margin-bottom:9px">الفيديو إنجليزي — الخلاصة تحت بالمصري</div>';
    }
    h+='<div style="display:flex;align-items:flex-start;gap:8px;flex-wrap:wrap"><span class="badge org" style="flex:none">يوتيوب</span><b class="dg" style="font-size:13.5px;line-height:1.55;direction:ltr;text-align:right">'+esc(v.t)+'</b></div>';
    h+='<p class="hint" style="margin:5px 0 0">'+esc(v.ch)+' · الفيديو محتاج إنترنت — افتحه وانت متصل</p>';
    if(v.st&&v.st>0)h+='<p class="hint" style="margin:3px 0 0">بيبدأ من '+esc(Math.floor(v.st/60)+':'+('0'+(v.st%60)).slice(-2))+' — الجزء اللي يخص الدرس</p>';
    if(v.by)h+='<p class="hint" style="margin:3px 0 0"><b>'+esc(v.by)+'</b></p>';
    if(v.ver&&VERNOTE[v.ver])h+='<p class="hint" style="margin:5px 0 0;color:#8A4A17">'+esc(VERNOTE[v.ver])+'</p>';
    h+=lines(v);
    h+='</div></div>';
    return h;
  }
  window.secVideoHTML=function(tp,gl,secId,mode,lid){
    var p=pick(tp,gl,secId,lid); if(!p)return '';
    if(p.gap){return '<div class="section-title"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو الدرس</h2><span class="muted">مفيش فيديو معتمد</span></div><div class="card secvid-gap" style="padding:14px"><b>مفيش فيديو معتمد للدرس ده</b><p class="hint" style="margin:6px 0 0;line-height:1.8">'+esc(p.gap)+'</p></div>';}
    if(!p.v)return mode==='lesson'?'':notice();
    var v=p.v;
    var h='<div class="section-title"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو القسم</h2><span class="muted">يوتيوب — محتاج إنترنت</span></div>';
    h+=block(v);
    /* كارت تاني لنفس الدرس: لما الدرس محتاج أكتر من فيديو (زي تغطية جزئية + تكملة) */
    if(v.alts&&v.alts.length){for(var j=0;j<v.alts.length;j++)h+='<div style="margin-top:10px">'+block(v.alts[j])+'</div>';}
    if(v.extra&&v.extra.length){
      for(var i=0;i<v.extra.length;i++){
        var e=v.extra[i];
        h+='<div style="margin-top:10px">'+block({id:e.id,t:e.t,ch:e.ch,en:v.en,w:['فيديو تاني لنفس القسم.']})+'</div>';
      }
    }
    return h;
  };
  /* فيديو الدرس القديم: كان بيفتح يوتيوب برّه — بقى إمبيد جوه الصفحة */
  window.videoHTML=function(v4id){
    try{
      var a=(window.MDM_V4_VIDEOS||{})[v4id];
      if(!a||!a.length)return '';
      var h='<div class="section-title"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو الدرس</h2><span class="muted">'+a.length+' فيديو</span></div>';
      for(var i=0;i<a.length;i++){
        var id=a[i];
        h+='<div class="card" style="padding:0;overflow:hidden;'+(i?'margin-top:12px':'')+'">';
        h+=player(id,'فيديو الدرس');
        h+='<div style="position:relative;z-index:1;clear:both;padding:10px 14px 12px;background:var(--card)"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="badge org">يوتيوب</span><a class="hint" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener" style="direction:ltr">youtu.be/'+id+'</a></div></div>';
        h+='</div>';
      }
      return h;
    }catch(e){return '';}
  };
  function again(){try{if(typeof render==='function')render()}catch(e){}}
  setTimeout(again,0);
})();
