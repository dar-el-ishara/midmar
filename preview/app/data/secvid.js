/* مِضمار v4 — كارت فيديو القسم: البلاير فوق، وتحته السطور، وبعدين لينك يوتيوب. الإمبيد جوه الصفحة. */
(function(){
  function pick(tp,gl,secId){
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
  function offlineNotice(id){return '<div class="card secvid-off" style="padding:14px"><b>الفيديو محتاج إنترنت — افتحه وانت متصل</b><p class="hint" style="margin:6px 0 0">الفيديو ده مش محفوظ على الجهاز، فمش بيشتغل من غير نت.</p><a class="btn ghost sm" style="margin-top:8px;display:inline-block" href="https://www.youtube.com/watch?v='+esc(id)+'" target="_blank" rel="noopener">افتحه على يوتيوب</a></div>'}
  function player(id,title){
    if(navigator.onLine===false)return offlineNotice(id);
    var src='https://www.youtube.com/embed/'+id+'?rel=0&modestbranding=1&playsinline=1&hl=ar';
    return '<div class="secvid-box" style="position:relative;z-index:0;width:100%;aspect-ratio:16/9;background:#000;overflow:hidden">'
      +'<iframe src="'+src+'" title="'+esc(title)+'" allowfullscreen '
      +'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" '
      +'style="display:block;width:100%;height:100%;border:0;position:relative;z-index:0"></iframe>'
      +'</div>';
  }
  function lines(v){
    var h='';
    for(var i=0;i<v.w.length;i++){
      h+='<p class="secvid-line" style="position:static;font-size:13.5px;margin:'+(i?'7px':'10px')+' 0 0;line-height:1.8">'+esc(v.w[i])+'</p>';
    }
    return h;
  }
  function block(v){
    var h='<div class="card secvid-card" style="padding:0;overflow:hidden">';
    h+=player(v.id,v.t);
    h+='<div class="secvid-body" style="position:relative;z-index:1;clear:both;padding:12px 14px 14px;background:var(--card)">';
    if(v.en){
      h+='<div style="display:inline-block;background:#FDF1E4;border:1px solid #EBC9A6;color:#8A4A17;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:700;margin-bottom:9px">الفيديو إنجليزي — الخلاصة تحت بالمصري</div>';
    }
    h+='<div style="display:flex;align-items:flex-start;gap:8px;flex-wrap:wrap"><span class="badge org" style="flex:none">يوتيوب</span><b class="dg" style="font-size:13.5px;line-height:1.55;direction:ltr;text-align:right">'+esc(v.t)+'</b></div>';
    h+='<p class="hint" style="margin:5px 0 0">'+esc(v.ch)+' · الفيديو محتاج إنترنت — افتحه وانت متصل</p>';
    if(v.by)h+='<p class="hint" style="margin:3px 0 0"><b>'+esc(v.by)+'</b></p>';
    h+=lines(v);
    h+='<a class="hint" style="display:inline-block;margin-top:11px" href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener">لو الإمبيد اتمنع، افتحه على يوتيوب</a>';
    h+='</div></div>';
    return h;
  }
  window.secVideoHTML=function(tp,gl,secId,mode){
    var p=pick(tp,gl,secId); if(!p)return '';
    if(!p.v)return mode==='lesson'?'':notice();
    var v=p.v;
    var h='<div class="section-title"><h2><svg class="ico"><use href="#i-play"/></svg>فيديو القسم</h2><span class="muted">يوتيوب — محتاج إنترنت</span></div>';
    h+=block(v);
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
