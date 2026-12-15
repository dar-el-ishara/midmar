/* MIDMAR v4: library view and field-backed drill cards. Existing IDs and routes stay unchanged. */
const BP_SPEC=[['football','كرة القدم'],['science','علوم الرياضة'],['anatomy','التشريح'],['physio','الفسيولوجيا'],['movement','علم الحركة والميكانيكا الحيوية'],['fitness','الإعداد البدني'],['injury','الإصابات والتأهيل'],['training','التدريب الرياضي'],['analysis','التحليل والأداء'],['coaching','تعليم المدربين'],['academy','إدارة الأكاديميات'],['other','الألعاب الرياضية الأخرى']];
const BP_SPEC_NAME=Object.fromEntries(BP_SPEC), BP_TYPE={lesson:'درس',drill:'تمرين',book:'مرجع'};
const BP_SECTIONS={anatomy:'anatomy',physio:'physio',biomech:'movement',motor:'movement',training:'training',fitness:'fitness',injury:'injury',nutrition:'science',measure:'analysis',football:'football',psych:'science',manage:'academy',socio:'science',growth:'science',centers:'football'};
const BP_GOAL={A1:'الاستحواذ والخروج من الضغط',A2:'البناء من الخلف واللعب للأمام',A3:'التمرير والاستلام',A4:'المهارة الفردية والمراوغة',A5:'الإنهاء والتسجيل',A6:'العرضيات والإنهاء من العرضية',A7:'الكرات الثابتة',A8:'اللعب بين الخطوط',A9:'الضربات الرأسية',T1:'الهجمة المرتدة والتحول للهجوم',T2:'الضغط الفوري بعد فقدان الكرة',T3:'التحول للدفاع والرجوع',T4:'الاستفادة من الزيادة العددية في التحول',D1:'الضغط العالي',D2:'الدفاع المنظم والتمركز',D3:'دفاع ١ ضد ١ وإغلاق المسافة',D4:'حراسة المرمى',F1:'السرعة',F2:'التحمل',F3:'قوة ورشاقة',F4:'التحمل العضلي'};
const BP_DRILL_LEVEL={1:'مبتدئ',2:'متوسط',3:'متقدم'};
const BP_LESSON_LEVEL={0:'مبتدئ',1:'مبتدئ',2:'متوسط',3:'متقدم',4:'متقدم'};
const BP_AGES={y1:[5,8,'٥–٨ سنين'],y2:[9,11,'٩–١١ سنة'],y3:[12,16,'١٢–١٦ سنة'],y4:[17,99,'١٧ سنة فأكبر']};
const bpDetail=id=>(window.MIDMAR_DRILL_DETAILS||{})[id]||{};
let bpItems=null,bpPage=36,bpF={spec:'',branch:'',age:'',level:'',goal:'',kind:'',q:''};
function bpNorm(s){return norm(String(s||'').replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632))).trim()}
function bpLessonAge(l){
  if(l.s!=='centers')return [null,null];
  const m=bpNorm(l.cat).match(/^(\d+)\s+الي\s+(\d+)/);return m?[Number(m[1]),Number(m[2])]:[null,null];
}
function bpGroup(s,sub){
  if(s==='football'&&sub==='علم التدريب وتعليم كرة القدم')return 'coaching';
  if(s==='socio'&&sub==='التعامل مع العامل واللاعب')return 'coaching';
  return BP_SECTIONS[s]||'';
}
function bpBuild(){
  if(bpItems)return bpItems;
  const out=[];
  function push(kind,id,t,spec,sub,extra={}){
    if(!spec||!t)return;
    const item={kind,id,t,spec,sub,...extra}; item.key=bpNorm([t,item.subtitle,item.goal,item.en,item.sub,BP_SPEC_NAME[spec]].filter(Boolean).join(' '));
    out.push(item);
  }
  ORD.order.forEach(id=>{
    const l=LBYID[id];if(!l||!isReal(l))return;
    const sub=l.tp||((GNAME[l.s]||[])[GRP[id]])||(SEC[l.s]||{}).name|| (l.s==='centers'?'دروس المراكز':'');
    const [ageMin,ageMax]=bpLessonAge(l);
    push('lesson',id,l.t,bpGroup(l.s,sub),sub,{en:l.en,ageMin,ageMax,level:BP_LESSON_LEVEL[stageOf(id)]});
  });
  DATA.drills.forEach(d=>{
    const x=bpDetail(d.id);
    const gid=d.goalFacet||x.goalId;
    const fit=/^F[1-4]$/.test(gid||'') || ['سرعة','تحمل','قوة ورشاقة','مرونة وإطالة','رشاقة','التقييمات'].includes(d.topic);
    push('drill',d.id,d.n,fit?'fitness':'football',d.topic||'',{en:d.name_en,ageMin:x.ageMin,ageMax:x.ageMax,level:BP_DRILL_LEVEL[x.difficulty],goalId:gid,goal:d.goal,subtitle:d.topic});
  });
  DATA.library.forEach(b=>push('book',b.id,b.t,b.s==='manage'?'science':BP_SECTIONS[b.s]||'',(SEC[b.s]||{}).name||'',{subtitle:b.au,en:b.en,goal:b.desc}));
  bpItems=out;return out;
}
function bpOption(value,label,pick){return '<option value="'+esc(value)+'"'+(String(pick)===String(value)?' selected':'')+'>'+esc(label)+'</option>'}
function bpSelect(key,label,placeholder,items){return '<label class="bp-filter">'+label+'<select id="bp-'+key+'" onchange="bpSet(\''+key+'\',this.value)" aria-label="'+label+'">'+bpOption('',placeholder,bpF[key])+items.map(([v,t])=>bpOption(v,t,bpF[key])).join('')+'</select></label>'}
function bpBranches(){return [...new Set(bpBuild().filter(x=>(!bpF.spec||x.spec===bpF.spec)&&x.sub).map(x=>x.sub))].sort((a,b)=>a.localeCompare(b,'ar'))}
function bpSet(k,v){
  bpF[k]=v;bpPage=36;
  const control=$('bp-'+k);if(control)control.value=v;
  if(k==='spec'){
    bpF.branch='';
    const spec=$('bp-spec');if(spec)spec.value=v;
    const select=$('bp-branch');if(select)select.innerHTML=bpOption('','كل الفروع','')+bpBranches().map(n=>bpOption(n,n,'')).join('');
    document.querySelectorAll('[data-bp-spec]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bpSpec===v)));
  }
  bpRender();
}
function bpPickSpec(v){bpSet('spec',v);const e=$('bp-q');if(e)e.scrollIntoView({block:'center',behavior:'instant'});}
function bpReset(){bpF={spec:'',branch:'',age:'',level:'',goal:'',kind:'',q:''};bpPage=36;render();}
function bpMatches(r){
  const age=BP_AGES[bpF.age], tokens=bpNorm(bpF.q).split(/\s+/).filter(Boolean);
  return (!bpF.spec||r.spec===bpF.spec)&&(!bpF.branch||r.sub===bpF.branch)&&(!bpF.kind||r.kind===bpF.kind)
    &&(!bpF.level||r.level===bpF.level)&&(!bpF.goal||r.goalId===bpF.goal)
    &&(!age||(Number.isFinite(r.ageMin)&&Number.isFinite(r.ageMax)&&r.ageMin<=age[1]&&r.ageMax>=age[0]))
    &&tokens.every(t=>r.key.includes(t));
}
function bpRow(r){
 const sub=r.subtitle||r.sub;
 return '<a class="row bp-row" href="#/'+r.kind+'/'+esc(r.id)+'"><span class="n"><span class="t" dir="auto">'+esc(r.t)+'</span><span class="s">'+esc([BP_TYPE[r.kind],sub].filter(Boolean).join(' · '))+'</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
}
function bpResults(){
 const all=bpBuild().filter(bpMatches), chosen=bpF.spec?bpBuild().some(x=>x.spec===bpF.spec):true;
 const list=all.length?all.slice(0,bpPage).map(bpRow).join(''):'<p class="card" role="status">'+(chosen?'لا توجد نتائج تطابق البحث والفلاتر.':'لا يوجد محتوى بعد')+'</p>';
 return '<p class="hint" aria-live="polite">'+arN(all.length)+' نتيجة</p>'+list+(all.length>bpPage?'<button class="btn ghost block" type="button" onclick="bpPage+=36;bpRender()">اعرض المزيد</button>':'');
}
function bpRender(){const r=$('bp-results');if(!r)return;r.innerHTML=bpResults();if(window.arabize)arabize(r)}
function bpLibrary(){
 const all=bpBuild(), count=all.reduce((a,r)=>(a[r.spec]=(a[r.spec]||0)+1,a),{});
 const cats=BP_SPEC.map(([id,n])=>'<button type="button" data-bp-spec="'+id+'" aria-pressed="'+(bpF.spec===id)+'" onclick="bpPickSpec(\''+id+'\')"><b>'+esc(n)+'</b><span>'+ (count[id]?arN(count[id])+' عنصر':'لا يوجد محتوى بعد')+'</span></button>').join('');
 let h='<h1>المكتبة الرياضية</h1><p class="mut">الدروس والتمارين والمراجع الموجودة في مِضمار، في ١٢ تخصص.</p><div class="bp-cats" id="bp-cats">'+cats+'</div>';
 h+='<h2><svg class="ico"><use href="#i-search"/></svg>ابحث في المكتبة</h2><section class="card"><input id="bp-q" type="search" placeholder="العنوان، الموضوع أو الهدف…" aria-label="ابحث في المكتبة" value="'+esc(bpF.q)+'" oninput="bpSet(\'q\',this.value)"><div class="bp-filters">';
 h+=bpSelect('spec','التخصص','كل التخصصات',BP_SPEC)+bpSelect('branch','الفرع','كل الفروع',bpBranches().map(x=>[x,x]))+bpSelect('age','العمر','كل الأعمار',Object.entries(BP_AGES).map(([k,a])=>[k,a[2]]))+bpSelect('level','المستوى','كل المستويات',Object.values(BP_DRILL_LEVEL).map(x=>[x,x]))+bpSelect('goal','الهدف','كل الأهداف',Object.entries(BP_GOAL))+bpSelect('kind','نوع المحتوى','كل الأنواع',Object.entries(BP_TYPE));
 h+='</div><p class="hint">العمر والهدف يعرضوا المحتوى اللي اتسجل له التصنيف ده فقط. المستوى في الدروس حسب المرحلة العلمية.</p><button class="btn ghost sm" type="button" onclick="bpReset()">امسح الفلاتر</button></section><div id="bp-results">'+bpResults()+'</div>';
 h+='<details class="card"><summary>مسار البداية للمراجع</summary>';
 DATA.startPath.forEach((s,i)=>{const b=BBYID[s.id];h+='<p>'+arN(i+1)+'. '+esc(s.step)+(b?' <a href="#/book/'+esc(b.id)+'">'+esc(b.t)+'</a>':'')+'</p>'});
 return h+'</details>';
}
function bpLines(x){
 if(Array.isArray(x))return x.length?'<ul>'+x.map(y=>'<li>'+esc(y)+'</li>').join('')+'</ul>':'—';
 if(x===undefined||x===null||x==='')return '—';
 return esc(x);
}
function bpDose(v,unit){return Number.isFinite(v)?arN(v)+' '+unit:''}
function bpDrill(did){
 const d=DBYID[did];if(!d)return '<h1>التمرين غير موجود</h1>';
 const x=bpDetail(did), err=x.errors||[], prog=[x.harder&&('أصعب: '+x.harder),x.easier&&('أسهل: '+x.easier)].filter(Boolean);
 const fields=[['الاسم',d.n],['التصنيف',d.topic],['الهدف',d.goal],['الفئة العمرية',x.age],['عدد اللاعبين',d.players],['المساحة',x.area],['المدة',x.durationText||bpDose(d.minutes,'دقيقة')],['الأدوات',d.equipment],['شدة الحمل',d.intensity||x.intensity],['كثافة',x.density],['التكرارات',bpDose(x.reps,'تكرار')],['المجموعات',bpDose(x.sets,'مجموعة')],['وقت الراحة',bpDose(x.rest,'ثانية')],['التحميل التدريجي',prog],['نقاط التدريب الرئيسية',d.coaching_points],['الأخطاء الشائعة',err.map(e=>e[0]).filter(Boolean)],['التصحيح',err.map(e=>e[1]).filter(Boolean)],['متى تستخدمه في الحصة',d.block||x.block],['معايير النجاح',x.success]];
 let h='<button class="backbtn" onclick="go(\'#/drills\')"><svg class="ico sm"><use href="#i-chev"/></svg>رجوع</button><h1>'+esc(d.n)+'</h1>';
 if(d.name_en)h+='<p class="mut" dir="ltr" style="text-align:right">'+esc(d.name_en)+'</p>';
 if(BP_DRILL_LEVEL[x.difficulty])h+='<span class="badge blu">'+BP_DRILL_LEVEL[x.difficulty]+'</span>';
 h+='<p class="hint">١٩ حقل من بيانات التمرين. العلامة «—» معناها إن القيمة مش مسجّلة.</p><dl class="card bp-fields">'+fields.map(([k,v],i)=>'<div class="bp-field" data-field="'+i+'"><dt>'+esc(k)+'</dt><dd>'+bpLines(v)+'</dd></div>').join('')+'</dl>';
 if(x.steps&&x.steps.length)h+='<h2>خطوات التنفيذ</h2><ol class="card bp-steps">'+x.steps.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>';
 if(x.safety&&x.safety.length)h+='<h2>عوامل الأمان</h2><div class="card">'+bpLines(x.safety)+'</div>';
 if(x.source)h+='<h2>المصدر</h2><div class="card">'+srcCitation(x.source.replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)))+(x.sourceURL?'<a href="'+esc(x.sourceURL)+'" rel="noopener noreferrer" target="_blank">رابط المصدر</a>':'')+'</div>';
 h+=bpDrillLessons(d);
 return h;
}

let BP_LESSON_DRILLS=null;
function bpDrillRelationRow(path,title,detail){return '<a class="row" href="'+path+'"><span class="n"><span class="t">'+esc(title)+'</span>'+(detail?'<span class="s">'+esc(detail)+'</span>':'')+'</span><svg class="ico chev"><use href="#i-chev"/></svg></a>'}
function bpDrillLessons(d){
 if(!Array.isArray(d.lessons))return '';
 const active=d.lessons.filter(id=>LBYID[id]&&isReal(LBYID[id]));
 if(!active.length)return d.unlinkedReason?'<section class="card"><h2>الدروس المرتبطة</h2><p>'+esc(d.unlinkedReason)+'</p></section>':'';
 return '<section><h2><svg class="ico"><use href="#i-book"/></svg>الدروس المرتبطة</h2>'+active.map(id=>bpDrillRelationRow('#/lesson/'+esc(id),LBYID[id].t,(SEC[LBYID[id].s]||{}).name||'')).join('')+'</section>';
}
function bpLessonDrills(lid){
 if(!BP_LESSON_DRILLS){
  BP_LESSON_DRILLS=Object.create(null);
  for(const d of DATA.drills)for(const id of d.lessons||[]){(BP_LESSON_DRILLS[id]||(BP_LESSON_DRILLS[id]=[])).push(d);}
 }
 const list=BP_LESSON_DRILLS[lid]||[];if(!list.length)return '';
 const row=d=>bpDrillRelationRow('#/drill/'+esc(d.id),d.n,d.topic);
 const more=list.length>5?'<details class="card"><summary>باقي التمارين ('+arN(list.length-5)+')</summary>'+list.slice(5).map(row).join('')+'</details>':'';
 return '<section class="bp-linked-drills"><h2><svg class="ico"><use href="#i-ball"/></svg>تمارين بتدرّب ده</h2>'+list.slice(0,5).map(row).join('')+more+'</section>';
}
