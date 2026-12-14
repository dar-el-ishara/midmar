/* views: محور تحليل الماتش — المؤشرات ونقط التركيز والأسئلة من بيانات جاهزة (ماتشات تجريبية). */
'use strict';
(function(){
  const MA = (window.MIDMAR_MATCH_ANALYSIS || {});
  const MTS = (MA.state && MA.state.matches) || MA.matches || [];
  const FP = (window.MIDMAR_FOCUS_POINTS && (window.MIDMAR_FOCUS_POINTS.focus_points || window.MIDMAR_FOCUS_POINTS.points)) || [];
  function fpName(id){ for(var i=0;i<FP.length;i++){ if(FP[i].id===id) return FP[i].title||FP[i].name_ar||''; } return ''; }
  function scoreTxt(m){ const s=m.score||{}; return (s.us!=null?s.us:'—')+' – '+(s.them!=null?s.them:'—'); }
  route('axis',()=>{
    let h='<h1>تحليل الماتش</h1>';
    h+='<div class="muted small">المؤشرات محسوبة من أحداث الماتش نفسه، ونقط التركيز بمعرّفات موجودة في مكتبة نقاط التحليل. الماتشات هنا تجريبية للعرض ومش بتتخلط ببياناتك.</div>';
    if(!MTS.length){ h+='<div class="card">مفيش بيانات محمّلة.</div>'; $('#app').innerHTML=h; return; }
    h+='<div class="grid c2 modGrid" style="margin-top:12px">';
    MTS.forEach(m=>{
      const a=m.analysis||{};
      const f=(a.focus||[]).length, q=(a.questions||[]).length;
      h+='<a href="#/axisMatch/'+m.id+'"><div class="t">'+esc(m.title||m.id)+'</div>'+
        '<div class="d">'+esc(m.opponent||'')+' · '+esc(m.date||'')+' · النتيجة '+scoreTxt(m)+' · '+(f?f+' نقطة تركيز':'مفيش نقطة واضحة')+' · '+q+' سؤال</div></a>';
    });
    h+='</div>';
    $('#app').innerHTML=h;
  });

  /* تقرير الماتش — قابل للطباعة/المشاركة */
  route('axisReport',id=>{
    const m=MTS.find(x=>x.id===id);
    if(!m){ $('#app').innerHTML='<h1>الماتش مش موجود</h1>'; return; }
    const a=m.analysis||{};
    let h='<div class="row" style="justify-content:space-between;align-items:center"><a class="btn sm ghost" href="#/axisMatch/'+m.id+'">→ رجوع</a><button class="btn sm" onclick="window.print()">اطبع / احفظ PDF</button></div>';
    h+='<h1>تقرير مباراة: '+esc(m.title||m.id)+'</h1>';
    h+='<div class="muted small">'+esc(m.opponent||'')+' · '+esc(m.date||'')+' · النتيجة '+scoreTxt(m)+' · '+esc(m.competition||'')+'</div>';
    h+='<div class="card" style="margin-top:12px"><b>الخلاصة:</b> '+esc(a.summary||'—')+'</div>';
    h+='<h2>المؤشرات</h2><div class="card">'+((a.metrics||[]).map(x=>'<div style="margin-top:6px"><b>'+esc(x.name||'')+':</b> '+esc(x.displayValue||String(x.value))+' '+esc(x.unit||'')+'</div>')).join('')+'</div>';
    const f=a.focus||[];
    h+='<h2>نقط التركيز</h2><div class="card">'+(f.length?f.map(x=>'<div style="margin-top:6px"><b>'+esc(x.spec||'')+' · '+esc(x.short_title||'')+'</b>'+(x.trigger&&x.trigger.text?' — '+esc(x.trigger.text):'')+'</div>').join(''):'مفيش نقطة واضحة — راجع الفيديو.')+'</div>';
    h+='<h2>أسئلة للاعبين</h2><div class="card">'+((a.questions||[]).map((x,i)=>'<div style="margin-top:6px">'+esc((i+1)+'. '+x.text)+'</div>').join('')||'—')+'</div>';
    if(a.printFooter) h+='<div class="muted small" style="margin-top:14px">'+esc(a.printFooter)+'</div>';
    $('#app').innerHTML=h;
  });
  route('axisMatch',id=>{
    const m=MTS.find(x=>x.id===id);
    if(!m){ $('#app').innerHTML='<h1>الماتش مش موجود</h1>'; return; }
    const a=m.analysis||{};
    let h='<h1>'+esc(m.title||m.id)+'</h1>';
    h+='<div class="muted small">'+esc(m.opponent||'')+' · '+esc(m.date||'')+' · النتيجة '+scoreTxt(m)+' · ماتش تجريبي للعرض</div>';
    if(a.summary) h+='<div class="card" style="margin-top:12px"><h3 style="margin-top:0">الخلاصة</h3><div>'+esc(a.summary)+'</div></div>';
    const mt=a.metrics||[];
    if(mt.length){
      h+='<h2>المؤشرات ('+mt.length+')</h2>';
      mt.forEach(x=>{
        h+='<div class="card" style="margin-top:10px"><div><b>'+esc(x.code||'')+' · '+esc(x.name||'')+'</b> — <b>'+esc(x.displayValue||String(x.value))+'</b> '+esc(x.unit||'')+'</div>';
        if(x.formulaAr) h+='<div class="muted small" style="margin-top:4px">'+esc(x.formulaAr)+'</div>';
        if(x.raw) h+='<div class="muted small" style="margin-top:4px">العدّاد الخام: '+esc(Object.keys(x.raw).map(k=>k+' '+x.raw[k]).join(' · '))+'</div>';
        h+='</div>';
      });
    }
    const f=a.focus||[];
    h+='<h2>نقط التركيز ('+f.length+')</h2>';
    if(!f.length) h+='<div class="card">'+(a.emptyState||'مفيش نقطة واضحة في الماتش ده — راجع الفيديو قبل ما تقرر.')+'</div>';
    f.forEach(x=>{
      const nm=fpName(x.focus_point_id);
      h+='<div class="card" style="margin-top:10px"><div><b>'+esc(x.spec||x.rule||'')+' · '+esc(x.short_title||'')+'</b>'+(nm?' — '+esc(nm):'')+'</div>';
      if(x.trigger&&x.trigger.text) h+='<div style="margin-top:6px">'+esc(x.trigger.text)+'</div>';
      if(x.drill&&x.drill.library_text) h+='<div class="muted small" style="margin-top:4px">تمرين مقترح: '+esc(x.drill.library_text)+(x.drill.id?' ('+esc(x.drill.id)+')':' — معرّف المكتبة لسه')+'</div>';
      if(x.threshold_note) h+='<div class="muted small" style="margin-top:4px">'+esc(x.threshold_note)+'</div>';
      if(x.focus_point_id) h+='<div class="muted small" style="margin-top:4px">معرّف النقطة: '+esc(x.focus_point_id)+'</div>';
      h+='</div>';
    });
    if(a.skippedNote) h+='<div class="muted small" style="margin-top:10px">'+esc(a.skippedNote)+'</div>';
    const q=a.questions||[];
    h+='<h2>أسئلة من أرقام الماتش ('+q.length+')</h2>';
    if(!q.length) h+='<div class="card">مفيش أسئلة.</div>';
    else h+='<div class="card">'+q.map((x,i)=>'<div style="margin-top:'+(i?'8':'0')+'px">'+esc((i+1)+'. '+(x.text||''))+'</div>').join('')+'</div>';
    h+='<div class="row" style="margin-top:14px"><a class="btn sm" href="#/axisReport/'+m.id+'">تقرير الماتش (طباعة)</a><a class="btn sm ghost" href="#/axis">→ رجوع</a></div>';
    $('#app').innerHTML=h;
  });
})();
