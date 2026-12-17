/* Educational checklist: manual records only. Neither route clears a player for sport. */
const MR_BERN='https://bjsm.bmj.com/content/50/14/853';
const MR_RTS=[
 {id:'medical',label:'طبي',title:'الحالة الطبية',checks:[['symptoms','الأعراض اتراجعت مع الفريق الطبي'],['clearance','رأي الفريق الطبي في درجة المشاركة اتسجّل']]},
 {id:'functional',label:'وظيفي',title:'القدرة الوظيفية',checks:[['rom','مدى الحركة اتقيّم حسب الخطة'],['strength','القوة اتقيّمت حسب الخطة'],['balance','الاتزان اتقيّم حسب الخطة'],['performance','الأداء الوظيفي في الاختبارات اللي اختارها المختص اتسجّل']]},
 {id:'psych',label:'نفسي',title:'الاستعداد النفسي',checks:[['confidence','اتكلمنا مع اللاعب عن ثقته في الحركة'],['readiness','الاستعداد النفسي ومخاوف الرجوع اتناقشوا مع الفريق المختص']]},
 {id:'load',label:'حمل',title:'تحمّل الحمل ومطالب الرياضة',checks:[['endurance','التحمل مع الحمل المتدرّج اتقيّم'],['needs','استجابة اللاعب لمطالب رياضته اتسجّلت حسب الخطة']]}
];
function mrState(){
 if(!S.rehabTools||typeof S.rehabTools!=='object')S.rehabTools={};
 for(const k of ['phases','rts'])if(!S.rehabTools[k]||typeof S.rehabTools[k]!=='object')S.rehabTools[k]={};
 return S.rehabTools;
}
function mrChecked(k,id){return mrState()[k][id]===true}
function mrTick(k,id,on){
 const allowed=k==='phases'?MR_PHASES.some(p=>p.criteria.some((_,i)=>'p'+p.n+'-'+i===id)):k==='rts'&&MR_RTS.some(g=>g.checks.some(x=>x[0]===id));
 if(!allowed)return;
 if(on)mrState()[k][id]=true;else delete mrState()[k][id];
 save();mrUpdate();
}
function mrLink(href,t){return '<a class="btn ghost sm" href="'+href+'">'+t+'</a>'}
function mrBack(){return '<button class="backbtn" onclick="go(\'#/section/injury\')"><svg class="ico sm"><use href="#i-chev"/></svg>قسم الإصابات والتأهيل</button>'}
function mrCheck(type,id,t){
 return '<label class="mr-check"><input type="checkbox" id="mr-'+id+'"'+(mrChecked(type,id)?' checked':'')+' onchange="mrTick(\''+type+'\',\''+id+'\',this.checked)"><span>'+esc(t)+'</span></label>';
}
function mrSource(){return '<p class="hint">مرجع عام للمتابعة والقرار المشترك: <a href="'+MR_BERN+'" target="_blank" rel="noopener" style="display:inline-block;padding:10px 2px;min-height:44px;box-sizing:border-box">Bern Consensus (2016)</a>. التقسيم هنا للتنظيم داخل مِضمار، مش بروتوكول رسمي.</p>'}
function mrPhaseCount(p){return p.criteria.reduce((n,_,i)=>n+(mrChecked('phases','p'+p.n+'-'+i)?1:0),0)}
function mrRTSCount(g){return g.checks.reduce((n,[id])=>n+(mrChecked('rts',id)?1:0),0)}
function mrCount(a,b){return arN(a)+' من '+arN(b)}
function mrRehab(){
 let h=mrBack()+'<h1>متابعة مراحل التأهيل</h1><p class="mut">الثماني مراحل لمراجعة المعايير مع المختص. مفيش مدة ثابتة ولا انتقال تلقائي.</p>';
 h+='<div class="card"><b>سجل متابعة تعليمي</b><p>علّم فقط اللي اتراجع مع المختص. أحيانًا المعايير بتختلف حسب الإصابة واللاعب. العلامة مجرد تسجيل منك، مش إثبات إن المعيار اتحقق طبيًا.</p>'+mrLink('#/rts','متابعة العودة للرياضة')+'</div>';
 h+=MR_PHASES.map((p,i)=>'<details class="card mr-phase"'+(i===0?' open':'')+'><summary><b>'+arN(p.n)+'. '+esc(p.title)+'</b><span id="mr-phase-'+p.n+'" class="hint">'+mrCount(mrPhaseCount(p),p.criteria.length)+' معلّم</span></summary><p class="mut">'+esc(p.goal)+'</p>'+p.criteria.map((c,j)=>mrCheck('phases','p'+p.n+'-'+j,c)+'<p class="hint mr-audit">'+esc(MR_PHASE_AUDIT[i][j][1])+'</p>').join('')+'</details>').join('');
 h+='<section class="card" aria-label="تقرير المعايير"><h2>تقرير المعايير</h2><p class="mut">نص واحد فيه المراحل الثماني، والمعايير اللي علّمت عليها في كل مرحلة.</p><button class="btn" type="button" onclick="mrShowReport()">اعرض تقرير المعايير</button><div id="mr-report" hidden><label for="mr-report-text" class="hint">نص التقرير</label><textarea id="mr-report-text" rows="9" readonly></textarea><div class="mr-actions"><button class="btn ghost sm" type="button" onclick="mrCopyReport()">انسخ النص</button><button class="btn ghost sm" type="button" onclick="mrDownloadReport()">نزّل النص</button></div></div></section>';
 return h+mrClinicalLinks()+mrSource();
}
function mrReportText(){
 const lines=['مِضمار | تقرير متابعة معايير التأهيل','ده تسجيل تعليمي للمعايير المعلّمة يدويًا. مش تقييم طبي ولا تصريح عودة.'];
 for(const p of MR_PHASES){
  const selected=p.criteria.filter((_,i)=>mrChecked('phases','p'+p.n+'-'+i));
  lines.push('',arN(p.n)+'. '+p.title+' ('+mrCount(selected.length,p.criteria.length)+')',...(selected.length?selected.map(c=>'• '+c):['لم يُعلّم أي معيار.']));
 }
 return lines.join('\n');
}
function mrShowReport(){const box=$('mr-report');if(!box)return;box.hidden=false;const t=$('mr-report-text');t.value=mrReportText();t.focus({preventScroll:true});t.scrollIntoView({block:'center'});}
async function mrCopyReport(){
 const text=mrReportText(), t=$('mr-report-text');
 try{await navigator.clipboard.writeText(text);showMsg('اتنسخ تقرير المعايير');return}catch(e){}
 /* خطة تانية: تحديد + execCommand — شغال على WebView أندرويد قديم */
 if(t){
  try{
   t.focus();t.select();t.setSelectionRange(0,text.length);
   const ok=(document.execCommand&&document.execCommand('copy'));
   if(ok){showMsg('اتنسخ ✓');return}
  }catch(e){}
  try{t.focus();t.select();}catch(e){}
 }
 showMsg('النص متحدد. انسخه من قائمة النسخ.');
}
function mrDownloadReport(){
 const b=new Blob([mrReportText()],{type:'text/plain;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');
 a.href=u;a.download='midmar-rehab-criteria.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);
}
function mrGoGate(id){const t=$('mr-gate-'+id);if(t)t.scrollIntoView({block:'start'});}
function mrRTS(){
 let h=mrBack()+'<h1>متابعة العودة للرياضة</h1><p class="mut">اختار البند اللي اتراجع بالفعل. الشريط يعدّ البنود المعلّمة من الكروت نفسها. حتى لو اتعلّمت كلها، ده مش تصريح عودة.</p>';
 h+='<div class="mr-strip" role="group" aria-label="متابعة محاور العودة للرياضة">';
 h+=MR_RTS.map(g=>'<button type="button" class="mr-pill" onclick="mrGoGate(\''+g.id+'\')"><b>'+g.label+'</b><span id="mr-count-'+g.id+'" aria-live="polite">'+mrCount(mrRTSCount(g),g.checks.length)+'</span></button>').join('')+'</div>';
 h+='<p class="hint">الأرقام بتعرض عدد البنود المعلّمة فقط. قرار الرجوع ودرجة المشاركة من الفريق المختص بالتعاون مع اللاعب والمدرب.</p>';
 h+=MR_RTS.map(g=>'<section class="card mr-gate" id="mr-gate-'+g.id+'"><h2>'+g.title+'</h2>'+g.checks.map(([id,t])=>mrCheck('rts',id,t)).join('')+'</section>').join('');
 return h+'<div class="mr-actions">'+mrLink('#/rehab','تابع مراحل التأهيل')+mrLink('#/lesson/10-116','اقرأ درس معايير العودة')+'</div>'+mrSource();
}
function mrUpdate(){
 for(const p of MR_PHASES){const e=$('mr-phase-'+p.n);if(e)e.textContent=mrCount(mrPhaseCount(p),p.criteria.length)+' معلّم';}
 for(const g of MR_RTS){const e=$('mr-count-'+g.id);if(e)e.textContent=mrCount(mrRTSCount(g),g.checks.length);}
 const p=$('mr-report'),t=$('mr-report-text');if(p&&!p.hidden&&t)t.value=mrReportText();
}
function mrSectionLinks(){return '<div class="card mr-actions">'+mrLink('#/rehab','متابعة مراحل التأهيل')+mrLink('#/rts','متابعة العودة للرياضة')+'</div>';}
