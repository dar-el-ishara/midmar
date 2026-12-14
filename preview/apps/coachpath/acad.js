/* Academy engine: subjects > levels > chapters > lessons, quizzes, progress, notes, certificates. All local only. */

/* محرك الرسم المحسّن: ملعب بخطوط ومناطق وتوكنات واضحة. نفس أنواع العناصر القديمة + منطقة zone. */
function drillSvg(g){
 const W=g.w||100,H=g.h||70;
 const mid=g.mid?'<line x1="'+W/2+'" y1="2" x2="'+W/2+'" y2="'+(H-2)+'" stroke="#d9770633" stroke-width=".6" stroke-dasharray="2 2"/><circle cx="'+W/2+'" cy="'+H/2+'" r="'+(H*0.14)+'" fill="none" stroke="#d9770633" stroke-width=".6"/>':'';
 let o='<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;border-radius:16px;background:linear-gradient(160deg,#F8F3E2,#F1E8CC);border:2px solid #d97706" xmlns="http://www.w3.org/2000/svg">'
 +'<defs><marker id="ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#d97706"/></marker>'
 +'<marker id="ar2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#d97706"/></marker></defs>'
 +'<rect x="2" y="2" width="'+(W-4)+'" height="'+(H-4)+'" fill="none" stroke="#d97706" stroke-width=".8" stroke-dasharray="3 2" rx="2"/>'+mid;
 (g.items||[]).forEach(i=>{
 if(i.t==='cone')o+='<path d="M'+(i.x-2)+','+(i.y+2)+' L'+i.x+','+(i.y-3)+' L'+(i.x+2)+','+(i.y+2)+' z" fill="#d97706" stroke="#b45309" stroke-width=".3"/>';
 else if(i.t==='p')o+='<circle cx="'+i.x+'" cy="'+i.y+'" r="4.2" fill="#c8102e" stroke="#ffffff" stroke-width=".5"/><text x="'+i.x+'" y="'+(i.y+1.2)+'" font-size="4.6" fill="#ffffff" text-anchor="middle" font-family="Cairo">'+esc(i.l||'')+'</text>';
 else if(i.t==='q')o+='<circle cx="'+i.x+'" cy="'+i.y+'" r="4.2" fill="#1f2328" stroke="#ffffff" stroke-width=".5"/><text x="'+i.x+'" y="'+(i.y+1.2)+'" font-size="4.6" fill="#ffffff" text-anchor="middle" font-family="Cairo">'+esc(i.l||'')+'</text>';
 else if(i.t==='g')o+='<circle cx="'+i.x+'" cy="'+i.y+'" r="4.2" fill="#b45309" stroke="#ffffff" stroke-width=".5"/><text x="'+i.x+'" y="'+(i.y+1.2)+'" font-size="4.6" fill="#ffffff" text-anchor="middle" font-family="Cairo">'+esc(i.l||'')+'</text>';
 else if(i.t==='ball')o+='<circle cx="'+i.x+'" cy="'+i.y+'" r="1.9" fill="#ffffff" stroke="#1f2328" stroke-width=".6"/>';
 else if(i.t==='goal')o+='<rect x="'+i.x+'" y="'+i.y+'" width="'+(i.w||14)+'" height="'+(i.h||3)+'" fill="#ffffff88" stroke="#1f2328" stroke-width="1"/>';
 else if(i.t==='zone')o+='<rect x="'+i.x+'" y="'+i.y+'" width="'+(i.w||20)+'" height="'+(i.h||20)+'" fill="#c8102e14" stroke="#c8102e" stroke-width=".6" stroke-dasharray="2 2" rx="1"/>';
 else if(i.t==='line')o+='<line x1="'+i.x+'" y1="'+i.y+'" x2="'+(i.x2||i.x)+'" y2="'+(i.y2||i.y)+'" stroke="#c8102e" stroke-width=".7" stroke-dasharray="2 2"/>';
 else if(i.t==='arrow')o+='<line x1="'+i.x1+'" y1="'+i.y1+'" x2="'+i.x2+'" y2="'+i.y2+'" stroke="'+(i.c==='o'?'#c2410c':'#c8102e')+'" stroke-width="1" '+(i.d?'stroke-dasharray="3 2"':'')+' marker-end="url(#'+(i.c==='o'?'ar2':'ar')+')"/>';
 else if(i.t==='txt')o+='<text x="'+i.x+'" y="'+i.y+'" font-size="'+(i.a==='m'?'4.8':'3.8')+'" fill="#4A4139" font-family="Cairo" text-anchor="'+(i.a==='m'?'middle':'start')+'">'+esc(i.l)+'</text>';
 });
 return o+'</svg>';
}
function drillCard(l,key){
 const d=l.drill||{},X=(window.DRILLX&&DRILLX[key])||{},NA='يحتاج تحديد من المدرب';
 const sm=/[4-6] ضد/.test((d.n||'')+(d.title||''))?'<div class="warn" style="margin:8px 0">للأطفال الأصغر من 7 سنين: اتحاد الكرة الإنجليزي بيحدد 3 ضد 3 كحد أقصى (ملعب مُوصى بيه 15×10 م)، والاتحاد الدولي بيستخدم 2 ضد 2 لتنمية المهارة في 4-8 سنين. قلّل الأعداد لو الفئة أصغر.</div>':'';
 const it=(d.g&&d.g.items)||[];
 const eq=[];const ng=it.filter(x=>x.t==='goal').length,nc=it.filter(x=>x.t==='cone').length;
 if(ng)eq.push('مرمى ×'+AR(ng));if(nc)eq.push('أقماع ×'+AR(nc));
 if(it.some(x=>x.t==='zone'))eq.push('مناطق معلّمة (أعلام أو خطوط)');
 const equip=X.equip||(eq.length?eq.join(' · '):NA);
 const pm=String(d.time||'').match(/\(([^)]+)\)/);
 const sets=X.sets||(pm?pm[1]:NA);
 const fx={};(X.fixes||[]).forEach(function(pr){fx[pr[0]]=pr[1]});
 const errs=(l.mistakes||[]).filter(function(x,i,a){return a.indexOf(x)===i}).map(function(e){return '<div style="margin-bottom:9px"><b>الخطأ:</b> '+esc(e)+'<br><b>التصحيح:</b> '+esc(fx[e]||NA)+'</div>'}).join('');
 const DXK='drillx',DXD=LS.get(DXK,{}),dg=function(f){return (key&&DXD[key+'/'+f])||''};
 const rowE=function(lab,f,val){const v=val||dg(f);if(!key)return '<div style="color:var(--mute);font-weight:700">'+lab+'</div><div>'+esc(v||NA)+'</div>';
 return '<div style="color:var(--mute);font-weight:700">'+lab+'</div><div id="dx-'+f+'">'+esc(v||NA)+(val?'':' <button class="btn alt" style="padding:2px 10px;font-size:14px" onclick="dxEdit(\''+key+'\',\''+f+'\')">'+(dg(f)?' تعديل':' حددها')+'</button>')+'</div>'};
 const row=function(k,v){return '<div style="color:var(--mute);font-weight:700">'+k+'</div><div>'+esc(v||NA)+'</div>'};
 const dev=(X.prog||[]).concat(d.up||[]);
 const AGEB={'3':'تحت 7 سنين (حسب نظام 3 ضد 3)','5':'8-9 سنين (حسب نظام 5 ضد 5)','7':'10-11 سنين (حسب نظام 7 ضد 7)','9':'12-13 سنين (حسب نظام 9 ضد 9)','11':'14 سنة وأكبر (حسب نظام 11 ضد 11)'};
 const ageTxt=X.age||(function(n){const m=String(n||'').match(/([0-9\d]+)\s*ضد\s*([0-9\d]+)/);if(!m)return '';const f=m[1].replace(/[0-9]/g,function(c){return String(c.charCodeAt(0)-0x0660)});return AGEB[f]||''})(d.n);
 const noteTxt=(d.note||'').split(/[؛.]/).filter(function(t){return t.trim()&&!/[A-Za-z]/.test(t)}).join('، ').trim()||'الأرقام تقديرية مني، وتتعدل حسب مستوى الأولاد.';
 return '<div class="card"><h2 class="sec">بطاقة التمرين</h2>'+
 '<div style="font-size:22px;font-weight:800;line-height:1.5">'+esc(d.title)+'</div>'+
 (function(){var a=(l.eng||[]).slice();if(!a.length)return '';
 var pick=[],len=0;
 for(var i=0;i<a.length&&pick.length<3;i++){var t=a[i];if(t.length>24)t=t.slice(0,22)+'…';var wpx=t.length*6.6+18;if(len+wpx>250&&pick.length)break;pick.push(t);len+=wpx+5}
 var rest=a.length-pick.length;
 return '<div style="display:flex;flex-wrap:nowrap;align-items:center;gap:5px;overflow:hidden;margin-bottom:10px"><b style="flex:none;font-size:12.5px;color:var(--mute)">المصطلح:</b>'+
 pick.map(function(e){return '<span dir="ltr" style="unicode-bidi:isolate;flex:none;white-space:nowrap;border:1px solid var(--line);border-radius:999px;padding:1px 8px;font-size:12.5px;color:var(--ink)">'+esc(e)+'</span>'}).join('')+
 (rest>0?'<span style="flex:none;font-size:12.5px;color:var(--mute)">+'+AR(rest)+'</span>':'')+'</div>'})()+
 (window.ANIM?ANIM.html(d.g,d.how):drillSvg(d.g))+
 '<small style="color:var(--mute)">● أحمر: لاعب · ● أزرق: مدافع أو خصم · ▲ ذهبي: قمع · الأسهم المنقطة: مسار الحركة. رسم توضيحي مش بالمقياس.</small>'+
 ((window.WATCH&&key&&WATCH.has(key))?'<button class="btn" style="margin-top:10px" onclick="location.href=\'#/watch/'+key+'\'">▶ شاهد التمرين (فيديو بتحكم كامل)</button>':'')+
 sm+
 '<div style="display:grid;grid-template-columns:112px 1fr;gap:7px 10px;font-size:16px;line-height:1.6;margin-top:12px">'+
 rowE('الفئة السنية','age',ageTxt)+rowE('المستوى','level',X.level)+row('عدد اللاعبين',d.n)+row('المساحة',d.area)+
 row('المعدات',equip)+row('الزمن',d.time)+rowE('المجموعات والتكرارات','sets',(X.sets||(pm?pm[1]:'')))+row('الراحة',d.rest)+row('الشدة',d.int)+'</div>'+
 '<small style="color:var(--mute);display:block;margin-top:6px">دوس عشان تحدد الفئة السنية أو المستوى أو المجموعات بنفسك. اللي بتكتبه بيتحفظ على موبايلك ويفضل ظاهر كل مرة.</small>'+
 '<div class="lab">الهدف</div>'+ul(l.goals)+
 '<div class="lab">نقاط التدريب</div>'+ul(l.field)+
 '<div class="lab">طريقة التنفيذ</div>'+ul(d.how)+
 '<div class="lab">الأخطاء الشائعة وتصحيحها</div>'+(errs||'<div>'+NA+'</div>')+
 '<div class="lab">التطوير والتصعيب (أصعب)</div>'+ul(dev)+
 '<div class="lab">التسهيل (أسهل)</div>'+ul(d.down)+
 '<small style="color:var(--mute);display:block;margin-top:10px">'+esc(noteTxt)+'</small></div>'}

function dxEdit(k,f){const el=document.getElementById('dx-'+f);if(!el)return;
 const cur=(LS.get('drillx',{})[k+'/'+f])||'';
 el.innerHTML='<input id="dxi-'+f+'" type="text" placeholder="اكتب هنا" style="width:100%;font-size:16px;padding:10px 12px;border:2px solid var(--line);border-radius:12px;background:#fff;color:var(--ink);box-sizing:border-box" value="'+cur.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'">'+
 '<div style="display:flex;gap:8px;margin-top:6px"><button class="btn" style="flex:1" onclick="dxSave(\''+k+'\',\''+f+'\')">حفظ</button>'+
 '<button class="btn alt" style="flex:1" onclick="route0()">إلغاء</button></div>';
 const i=document.getElementById('dxi-'+f);if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}}
function dxSave(k,f){const i=document.getElementById('dxi-'+f);if(!i)return;
 const v=(i.value||'').trim(),o=LS.get('drillx',{});
 if(v)o[k+'/'+f]=v;else delete o[k+'/'+f];
 LS.set('drillx',o);route0()}

window.ACAD=window.ACAD||{};

const SUBJ_LIST=[['s1','acad/s1.js'],['s1','acad/s1b.js'],['s2','acad/s2.js'],['s2','acad/s2b.js'],['s2','acad/s2c.js'],['s2','acad/s2d.js'],['s2','acad/s2e.js'],['s2','acad/s2f.js'],['s2','acad/s2g.js'],['s2','acad/s2h.js'],['s3','acad/s3.js'],['s3','acad/s3b.js'],['s3','acad/s3c.js'],['s3','acad/s3d.js'],['s3','acad/s3e.js'],['s3','acad/s3f.js'],['s3','acad/s3g.js'],['s3','acad/s3h.js'],['s3','acad/s3i.js'],['s4','acad/s4.js'],['s5','acad/s5.js'],['s6','acad/s6.js'],['s7','acad/s7.js'],['s8','acad/s8.js'],['s9','acad/s9.js'],['s10','acad/s10.js'],['s11','acad/s11.js'],['s12','acad/s12.js'],['s13','acad/s13.js'],['s14','acad/s14.js']];
const LVL={b:['المستوى الأول','المستوى الأول','مبتدئ'],i:['المستوى الثاني','المستوى الثاني','متوسط'],a:['المستوى الثالث','المستوى الثالث','متقدم']};
const TAGN={b:'كتاب',m:'موقع إلكتروني',v:'فيديو',g:'عام',o:'رسمي'};
const AS={get(){return LS.get('acad',{done:{},quiz:{},notes:{},save:{},exam:{}})},set(v){LS.set('acad',v)}};
const LOCKK='acadlock';
const lockOn=()=>Number(LS.get(LOCKK,0))===1;
function lockOrder(S){const a=[];S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>a.push([lv.k,l]))));return a}
function isLocked(S,id){if(!lockOn())return false;const st=AS.get(),o=lockOrder(S),i=o.findIndex(x=>x[1].id===id);if(i<=0)return false;return !st.done[o[i-1][1].id]}
function toggleLock(){LS.set(LOCKK,lockOn()?0:1);acadHome(AS.get())}
const SRCK='showsrc';
const showSrc=()=>Number(LS.get(SRCK,0))!==0;
try{if(Number(LS.get('srcv',0))<2){LS.set(SRCK,0);LS.set('srcv',2)}}catch(e){}
function toggleSrc(){LS.set(SRCK,showSrc()?0:1);acadHome(AS.get())}
const _subjP={};function loadSubj(){if(window.__SRVHYD)return Promise.resolve();return Promise.all(SUBJ_LIST.map(([id,src])=>_subjP[src]||(_subjP[src]=new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=r;s.onerror=r;document.head.appendChild(s)}))))}
const lessonsOf=(S,lv)=>{const o=[];(S.levels.find(x=>x.k===lv)||{chapters:[]}).chapters.forEach(c=>c.lessons.forEach(l=>o.push(l)));return o};
const allLessons=S=>S.levels.flatMap(l=>l.chapters.flatMap(c=>c.lessons));
const pct=(S,st)=>{const L=allLessons(S);return L.length?Math.round(L.filter(l=>st.done[l.id]).length*100/L.length):0};
const tg=t=>showSrc()?`<span class="tg2">${TAGN[t]||'عام'}</span>`:'';
const ul=a=>a&&a.length?'<ul>'+a.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':'';
const qt=q=>q.t==='tf'?'<span class="qtype">صح/غلط</span>':q.t==='ap'?'<span class="qtype ap">تطبيقي</span>':'<span class="qtype">اختيار</span>';
const bar=p=>`<div class="pb"><i style="width:${p}%"></i></div>`;
function acadBack(to,txt){return `<button class="back" onclick="location.hash='${to}'">${txt||'← رجوع'}</button>`}
async function acadRoute(p){
 A.innerHTML=acadBack('#/','← الرئيسية')+'<div class="card">بيحمّل...</div>';await loadSubj();
 const st=AS.get(),sid=p[0];
 if(!sid)return acadHome(st);
 if(sid==='refs')return acadRefs();
 if(sid==='vids'){const anyV=Object.values(window.ACAD).some(S=>allLessons(S).some(l=>(l.vids||[]).length));if(anyV)return acadVids();return acadHome(AS.get());}
 if(sid==='saved')return acadSaved(st);
 if(sid==='mist')return acadMist(st);
 if(sid==='terms')return acadTerms();
 if(sid==='credits')return acadCredits();
 if(sid==='about')return acadAbout();
 if(sid==='src')return acadSrc(p[1]);
 const S=window.ACAD[sid];if(!S)return acadHome(st);
 if(p[1]==='l'&&p[2])return acadLesson(S,p[2],st);
 if(p[1]==='map')return acadMap(S,p[2]);
 if(p[1]==='drills')return acadDrills(S,st);
 if(p[1]==='chq'&&p[2]!==undefined)return acadChq(S,p[2],p[3],st);
 if(p[1]==='exam'&&p[2])return acadExam(S,p[2],st);
 if(p[1]==='cert'&&p[2])return acadCert(S,p[2],st);
 return acadSubject(S,p[1]||'b',st)}
function acadHome(st){
 const S=Object.values(window.ACAD);
 A.innerHTML=acadBack('#/','← الرئيسية')+hdr('الأكاديمية','مواد علمية بالمستويات والدروس والاختبارات')+
 `<div class="warn" style="margin-bottom:14px">${showSrc()?'كل درس فيه تاج للمصدر: كتاب فتحته، موقع إلكتروني، فيديو، رسمي، أو «عام» (شرحي).':'النسخة النظيفة شغالة: الدروس محتوى بس من غير أسماء مصادر. حقوق الصور في صفحة مستقلة.'} تقدّمك وملاحظاتك بتتحفظ على موبايلك بس. الشهادات داخلية من التطبيق ومش اعتماد رسمي.</div>`+
 S.map(s=>{const p=pct(s,st),n=allLessons(s).length;return `<button class="wk" style="flex-direction:column;align-items:stretch" onclick="location.hash='#/acad/${s.id}'"><div class="row"><i>${AR(s.no)}</i><div><b>${esc(s.ar)}</b><br><small style="color:var(--mute)">${(n===0?'0':AR(n))} درس · ${PC(p)}</small></div></div>${bar(p)}</button>`}).join('')+
 `<div class="grid"><button class="wk" onclick="location.hash='#/acad/terms'"><div><b>قاموس الأكاديمية</b><br><small style="color:var(--mute)">مصطلحات الدروس بالعربي والإنجليزي</small></div></button><button class="wk" onclick="location.hash='#/acad/refs'"><div><b>المراجع</b><br><small style="color:var(--mute)">كل مصادر الدروس</small></div></button><button class="wk" onclick="location.hash='#/acad/saved'"><div><b>المحفوظات والملاحظات</b><br><small style="color:var(--mute)">${NZ(Object.keys(st.save).filter(k=>st.save[k]).length)} درس</small></div></button></div>`+
 `<div class="card"><h2 class="sec">قفل الدروس</h2><p style="margin:0 0 10px;color:var(--mute)">${lockOn()?'شغّال: الدرس بيفتح بعد ما تخلّص اللي قبله (على حسب إجابتك في اختبار الدرس).':'القفل متوقف: كل الدروس مفتوحة.'}</p><button class="btn ${lockOn()?'':'alt'}" onclick="toggleLock()" id="lkt">${lockOn()?'إيقاف القفل (افتح الكل)':'تشغيل القفل'}</button></div>`+`<div class="card"><h2 class="sec">إظهار المصادر</h2><p style="margin:0 0 10px;color:var(--mute)">${showSrc()?'بيظهر تاج المصدر تحت كل فقرة وقائمة المراجع في آخر الدرس.':'مخفي: الدرس محتوى بس من غير أسماء كتب أو مواقع أو تراخيص. حقوق الصور في صفحة مستقلة.'}</p><button class="btn ${showSrc()?'alt':''}" onclick="toggleSrc()">${showSrc()?'إخفاء المصادر (نسخة نظيفة)':'إظهار المصادر'}</button><button class="btn alt" style="margin-top:8px;width:100%" onclick="location.hash='#/acad/credits'">حقوق الصور</button></div>`+`<div class="card"><h2 class="sec">الخريطة</h2><p style="margin:0;color:var(--mute)">بنبني مادة مادة، وكل مادة بتتقفل كاملة (مستويات وفصول ودروس واختبارات) قبل اللي بعدها. المادة الجاية بتظهر هنا لما تتبني بالكامل.</p></div>`;scrollTo(0,0)}

function acadDrills(S,st){const L=allLessons(S).filter(l=>l.drill);
 if(!L.length)return acadSubject(S,'b',AS.get());
 A.innerHTML=acadBack('#/acad/'+S.id,'← '+esc(S.ar))+hdr('تمارين الملعب','كل تمارين '+esc(S.ar))+`<div class="card"><small style="color:var(--mute)">${AR(L.length)} تمرين. لكل تمرين: اللاعبين، المساحة، الوقت، الشدة، الراحة، التنفيذ، الأخطاء، التطوير والتبسيط. الأرقام تقديرية ما لم يُذكر غير كده.</small></div>`+L.map(l=>`<button class="wk" onclick="location.hash='#/acad/${S.id}/l/${l.id}'"><i>${st.done[l.id]?' ':'▶'}</i><div><b>${esc(l.drill.title)}</b><br><small style="color:var(--mute)">${esc(l.drill.n)} · ${esc(l.drill.area)} · ${esc(l.drill.time)}<br>من درس: ${esc(l.ar)}</small></div></button>`).join('');scrollTo(0,0)}
function groupCards(S,st){
 const G=[['اعرف أكثر','1','#d97706',[['قاموس المصطلحات','كل مصطلحات الكورة والدروس عربي وإنجليزي','#/terms','Aa']]],['الأساسيات العلمية','2','#c8102e',[]],['التعمق','3','#9a3412',[]],['التطبيق في الملعب','4','#b45309',[]],['التحليل والتقييم','5','#e11d48',[]],['الاختبارات والمراجع','6','#c8102e',[['أخطائي','راجع الأسئلة اللي غلطت فيها','#/acad/mist',' '],['المراجع','كل مصادر الدروس','#/acad/refs',' ']]]];
 const __nd=allLessons(S).filter(l=>l.drill).length;if(__nd)G[3][3].push(['تمارين الملعب','كل تمرين برسمه وأرقامه وأخطاؤه','#/acad/'+S.id+'/drills',String(__nd),AR(__nd)+' تمرين']);
 const map={b:1,i:2,a:4};
 S.levels.forEach(lv=>lv.chapters.forEach((c,ci)=>{const ls=c.lessons,d=ls.filter(l=>st.done[l.id]).length,p=ls.length?Math.round(d*100/ls.length):0;G[map[lv.k]][3].push([c.h.replace(/^الباب [^:]*: /,''),AR(ls.length)+' دروس · '+LVL[lv.k][2],'#/acad/'+S.id+'/'+lv.k,String(ci+1),p,ls.length?esc(ls[0].intro.slice(0,70))+'…':''])}));
 S.levels.forEach(lv=>lv.chapters.forEach((c,ci)=>G[5][3].push(['اختبار: '+c.h.replace(/^الباب [^:]*: /,''),AR(c.lessons.reduce((a,l)=>a+l.quiz.length,0))+' سؤال','#/acad/'+S.id+'/chq/'+lv.k+'/'+ci,'?'])));
 return G.filter(g=>g[3].length).map(g=>`<div class="gc"><h2 class="sec"><u style="background:${g[2]}"></u>${g[0]}</h2><div class="gcg">${g[3].map(x=>`<button class="gcd" style="--gc:${g[2]}" onclick="location.hash='${x[2]}'"><span class="gci">${AR(x[3])}</span><b>${esc(x[0])}</b><small>${x[1]}</small>${x[5]?`<em>${x[5]}</em>`:''}${x[4]!==undefined?bar(x[4]):''}</button>`).join('')}</div></div>`).join('')}
function acadSubject(S,lv,st){
 const L=S.levels.find(x=>x.k===lv)||S.levels[0],ls=lessonsOf(S,L.k),dn=ls.filter(l=>st.done[l.id]).length,ex=st.exam[S.id+'-'+L.k];
 const nAll=allLessons(S).length,nCh=S.levels.reduce((a,x)=>a+x.chapters.length,0),p0=pct(S,st);
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+`<div class="card cvc">${cover(S)}<div class="cvb"><h1>${esc(S.ar)}</h1></div></div>`+
 `<div class="sg"><div class="sc"><small>الدروس</small><b>${AR(nAll)}</b></div><div class="sc"><small>الفصول</small><b>${AR(nCh)}</b></div><div class="sc"><small>المستويات</small><b>${AR(S.levels.length)}</b></div><div class="sc"><small>إنجازك</small><b>${AR(p0)}٪</b></div></div>`+
 `<div class="card"><h2 class="sec">مقدمة</h2><p style="margin-top:0">${esc(S.intro)}</p>${bar(p0)}<h2 class="sec" style="margin-top:14px">ماذا ستتعلم</h2>${ul(S.levels.flatMap(x=>x.chapters.map(c=>c.h)))}</div>`+
 groupCards(S,st)+mmCard(S)+`<div class="chips">${S.levels.map(x=>`<button class="chipb ${x.k===L.k?'on':''}" onclick="location.hash='#/acad/${S.id}/${x.k}'">${LVL[x.k][0]}<small>${LVL[x.k][2]}</small></button>`).join('')}</div>`+
 `<div class="card"><small style="color:var(--mute)">${esc(LVL[L.k][1])} · ${AR(ls.length)} درس · أتممت ${AR(dn)}</small><p style="margin:6px 0 0">${esc(L.goal||'')}</p></div>`+
 L.chapters.map((c,ci)=>`<div class="card"><h2 class="sec">${esc(c.h)}</h2>${c.lessons.map((l,i)=>{const q=st.quiz[l.id];return `<button class="wk" onclick="location.hash='#/acad/${S.id}/l/${l.id}'"><i>${isLocked(S,l.id)?' ':st.done[l.id]?' ':AR(i+1)}</i><div><b>${esc(l.ar)}</b><br><small style="color:var(--mute)">${q?'اختبار '+AR(q.s)+' من '+AR(q.t):''}</small></div></button>`}).join('')}<button class="btn alt" style="margin-top:8px" onclick="location.hash='#/acad/${S.id}/map/${ci}'"> خريطة الباب</button><button class="btn alt" style="margin-top:8px" onclick="location.hash='#/acad/${S.id}/chq/${L.k}/${ci}'">اختبار الباب (${AR(c.lessons.reduce((a,l)=>a+l.quiz.length,0))} سؤال)</button></div>`).join('')+
 `<div class="card"><h2 class="sec">مصادر المادة</h2><p style="margin:0 0 10px;color:var(--mute)">ملف منفصل فيه كل مصادر دروس المادة بالأسماء واللينكات. الدروس نفسها من غير أسماء مصادر.</p><button class="btn alt" style="width:100%" onclick="location.hash='#/acad/src/${S.id}'">افتح ملف المصادر</button></div>`+`<div class="card"><h2 class="sec">امتحان ${LVL[L.k][0]}</h2><p>أسئلة من كل دروس المستوى. النجاح 70٪ أو أكتر. ${ex?'آخر نتيجة: '+AR(ex.s)+' من '+AR(ex.t):''}</p><button class="btn" onclick="location.hash='#/acad/${S.id}/exam/${L.k}'">ابدأ الامتحان</button>${ex&&ex.s*100/ex.t>=70&&dn===ls.length?` <button class="btn alt" onclick="location.hash='#/acad/${S.id}/cert/${L.k}'">شهادة الإتمام</button>`:''}${ex&&ex.s*100/ex.t>=70&&dn<ls.length?'<p><small style="color:var(--mute)">الشهادة بتظهر لما تخلص كل دروس المستوى.</small></p>':''}</div>`;scrollTo(0,0)}
function findLesson(S,id){for(const lv of S.levels)for(const c of lv.chapters)for(const l of c.lessons)if(l.id===id)return[l,lv,c];return[]}

function currHtml(S,cur,st){const all=allLessons(S),dn=all.filter(l=>st.done[l.id]).length;
 const chs=S.levels.map(lv=>lv.chapters.map(c=>{const d=c.lessons.filter(l=>st.done[l.id]).length;
 return `<div class="mmxc"><div class="mmxch"><b>${esc(c.h.replace(/^الباب [^:]*: /,''))}</b><small>${LVL[lv.k][2]}</small></div>`+
 c.lessons.map((l,li)=>{const k=l.id===cur?'cur':st.done[l.id]?'dn':'td';const lk=isLocked(S,l.id);
 return `<a class="mmxi ${k}${lk?' lk':''}" href="#/acad/${S.id}/l/${l.id}"><u>${lk?'قفل':k==='cur'?'الآن':k==='dn'?'تم':AR(li+1)}</u><span>${esc(l.ar)}</span></a>`}).join('')+`</div>`}).join('')).join('');
 return `<div class="card mmx"><div class="mmxh"><b>منهج المادة</b><small>أتممت ${AR(dn)} من ${AR(all.length)} دروس</small></div><div class="mmxl">${chs}</div></div>`}
function acadLesson(S,id,st){
 const[l,lv,ch]=findLesson(S,id);if(!l)return acadSubject(S,'b',st);
 if(isLocked(S,id)){const o=lockOrder(S),i=o.findIndex(x=>x[1].id===id),pv=o[i-1][1];
 A.innerHTML=acadBack('#/acad/'+S.id,'← '+esc(S.ar))+'<h2 class="lh">'+esc(l.ar)+'</h2>'+`<div class="card"><h2 class="sec">الدرس مقفول</h2><p style="margin:0 0 10px">قفل الدروس مُفعَّل. يُفتح هذا الدرس بعد إتمام الدرس السابق.</p><p style="color:var(--mute);margin:0 0 12px">الدرس السابق: ${esc(pv.ar)}</p><button class="btn" onclick="location.hash='#/acad/${S.id}/l/${pv.id}'">افتح الدرس السابق</button><button class="btn alt" style="margin-top:8px;width:100%" onclick="location.hash='#/acad'">إعدادات القفل</button></div>`;scrollTo(0,0);return}
 const ls=lessonsOf(S,lv.k),ix=ls.findIndex(x=>x.id===id),nx=ls[ix+1],pv=ls[ix-1],note=st.notes[id]||'';
 let h=acadBack(`#/acad/${S.id}/${lv.k}`,'← '+esc(S.ar)+' · '+LVL[lv.k][2])+'<h2 class="lh">'+esc(l.ar)+'</h2>';
 h+=`<div class="card"><small style="color:var(--mute)">${esc(ch.h)} · ${LVL[lv.k][2]}</small><div class="row" style="margin-top:8px"><button class="btn alt" id="sv">${st.save[id]?'محفوظ ':'احفظ الدرس'}</button>${st.done[id]?'<span class="ok">أتممت الدرس </span>':''}</div></div>`;
 h+=heroH(l,lv,ch,S)+(window.MIND?MIND.card(l,S.ar):'')+`<div class="card"><h2 class="sec">1. مقدمة</h2><p>${esc(l.intro)}</p></div>`;
 h+=((S.viz&&S.viz[l.id])||[]).length?`<div class="card"><h2 class="sec">2. الفكرة في رسم</h2><div class="vznote">${showSrc()?'رسومات من عندي بتلخّص كلام المصدر المذكور في الشرح.':'رسومات توضيحية.'}</div>${S.viz[l.id].map(vizH).join('')}</div>`:'';
 h+=`<div class="card"><h2 class="sec">3. الشرح</h2>${l.body.map((b,i)=>blk(b,i)).join('')}</div>`;
 if((l.terms&&l.terms.length)||(l.eng&&l.eng.length))h+=`<div class="card"><h2 class="sec">4. المصطلحات</h2>${(l.terms||[]).map(t=>`<div class="mini m0"><b>${esc(t[0])} <span style="direction:ltr;unicode-bidi:isolate;color:var(--mute)">${esc(t[1])}</span></b>${t[3]?`<div class="gpr"><span>النطق</span> ${esc(t[3])}</div>`:''}<div>${esc(t[2])}</div></div>`).join('')}${(l.eng&&l.eng.length)?`<div class="mini m0"><b>المصطلح الإنجليزي</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;justify-content:flex-end">${l.eng.map(e=>`<span dir="ltr" style="unicode-bidi:isolate;border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:14px">${esc(e)}</span>`).join('')}</div></div>`:''}</div>`;
 if(l.figs&&l.figs.length)h+=`<div class="card"><h2 class="sec">5. صور ورسومات</h2>${l.figs.map(f=>`<figure style="margin:0 0 12px">${f[0].startsWith('<svg')?f[0]:`<img data-asset="${f[0]}" style="width:100%;border-radius:14px" alt="">`}<figcaption style="color:var(--mute);font-size:15px">${esc(showSrc()?f[1]:String(f[1]).split(' المصدر:')[0])}</figcaption></figure>`).join('')}</div>`;
 if(l.vids&&l.vids.length)h+=`<div class="card"><h2 class="sec">6. فيديوهات</h2><div class="lk">${l.vids.map(v=>`<a href="${v[1]}" target="_blank" rel="noopener">▶ ${esc(v[0])}<br><small>${esc(v[2]||'')}</small></a>`).join('')}</div>${(l.terms||[]).filter(t=>t[1]).length?`<div class="vt"><b>كلمات إنجليزي هتسمعها في الفيديو</b>${l.terms.filter(t=>t[1]).slice(0,8).map(t=>`<div class="vtr"><span dir="ltr">${esc(t[1])}</span><em>${esc(t[0])}</em></div>`).join('')}</div>`:''}</div>`;
 const sec=(n,t,k)=>l[k]&&l[k].length?`<h2 class="sec" style="margin-top:14px">${n}. ${t}</h2>${k==='field'?stepsH(l[k]):k==='mistakes'?l[k].map(x=>`<div class="cm"><i data-mdm-ic="x"></i><span>${esc(x)}</span></div>`).join(''):(k==='use'||k==='sum')?`<div class="callout ${k}"><b>${k==='use'?' للمدرب':' الخلاصة'}</b>${esc(l[k])}</div>`:k==='case'?`<div class="callout cs"><b> حالة (من عندي)</b>${esc(l[k])}</div>`:typeof l[k]==='string'?`<p>${esc(l[k])}</p>`:k==='ex'?l[k].map(x=>`<div class="exc">${esc(x)}</div>`).join(''):ul(l[k])}`:'';
 h+=`<div class="card">${sec('7','أمثلة من كرة القدم','ex')}${sec('8','تطبيق في الملعب','field')}${sec('9','حالة واقعية','case')}${sec('10','تجنّب','mistakes')}${sec('11','إزاي المدرب يستخدم ده؟','use')}${sec('12','ملخص','sum')}</div>`;
 if(l.drill)h+=drillCard(l,S.id+'/'+l.id);
 h+=`<div class="card"><h2 class="sec">13. أسئلة مراجعة</h2>${l.review.map((q,i)=>`<details class="rv"><summary>${AR(i+1)}. ${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}</div>`;
 h+=`<div class="card" id="qz"><h2 class="sec">14. اختبار قصير</h2>${l.quiz.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div class="why" id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;
 h+=`<div class="card"><h2 class="sec">15. ملاحظاتي</h2><textarea id="nt" class="srch" rows="4" placeholder="اكتب ملاحظاتك على الدرس">${esc(note)}</textarea><button class="btn alt" id="ns">احفظ الملاحظة</button></div>`;
 if(showSrc())h+=`<div class="card"><h2 class="sec">16. مراجع ومصادر</h2>${l.refs.map(r=>`<div class="tp ${r[1]==='g'?'tg':'tb'}"><b>${tg(r[1])} ${esc(r[0])}</b><div>${esc(r[2]||'')}${r[3]?`<br><a href="${r[3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:800">فتح المصدر</a>`:''}</div></div>`).join('')}</div>`;
 h+=`<div class="grid">${nx?`<button class="back" onclick="location.hash='#/acad/${S.id}/l/${nx.id}'">الدرس التالي →</button>`:'<span></span>'}${pv?`<button class="back" onclick="location.hash='#/acad/${S.id}/l/${pv.id}'">← الدرس السابق</button>`:'<span></span>'}</div>`;
 A.innerHTML=`<div class="lw"><aside class="curr">${currHtml(S,id,st)}</aside><div class="lmain">${h}</div></div>`;scrollTo(0,0);{const dt=document.querySelector('.curr details');if(dt)dt.open=innerWidth>=1100}
 $('#sv').onclick=()=>{const s=AS.get();s.save[id]=!s.save[id];AS.set(s);$('#sv').textContent=s.save[id]?'محفوظ ':'احفظ الدرس'};
 $('#ns').onclick=()=>{const s=AS.get();s.notes[id]=$('#nt').value;AS.set(s);$('#ns').textContent='اتحفظت '};
 $('#qs').onclick=()=>{let sc=0,miss=false;l.quiz.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(!c){miss=true;return}const ok=+c.value===q.a;if(ok)sc++;$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});
 if(miss){alert('جاوب على كل الأسئلة');return}const t=l.quiz.length,s=AS.get(),pass=sc*100/t>=70;s.quiz[id]={s:sc,t};if(pass)s.done[id]=true;AS.set(s);
 $('#qr').innerHTML=`<div class="${pass?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(t)}. ${pass?'نجحت وأتممت الدرس ':'محتاج تراجع الدرس وتعيد. النجاح 70٪.'}</div>`}}
function acadExam(S,lk,st){
 const pool=lessonsOf(S,lk).flatMap(l=>l.quiz.map(q=>({...q,from:l.ar}))),N=Math.min(10,pool.length);
 const pick=pool.map(q=>[Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,N).map(x=>x[1]);
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+hdr('امتحان '+LVL[lk][0],esc(S.ar))+`<div class="card">${pick.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b><br><small style="color:var(--mute)">من درس: ${esc(q.from)}</small>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;scrollTo(0,0);
 $('#qs').onclick=()=>{let sc=0,miss=false;pick.forEach((q,i)=>{const c=document.querySelector(`input[name=q${i}]:checked`);if(!c){miss=true;return}const ok=+c.value===q.a;if(ok)sc++;$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});if(miss){alert('جاوب على كل الأسئلة');return}const s=AS.get();s.exam[S.id+'-'+lk]={s:sc,t:N,d:new Date().toISOString().slice(0,10)};AS.set(s);$('#qr').innerHTML=`<div class="${sc*100/N>=70?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(N)}. ${sc*100/N>=70?'نجحت ':'أعد المحاولة بعد مراجعة الدروس.'}</div>`}}
function acadCert(S,lk,st){
 const ex=st.exam[S.id+'-'+lk];if(!ex)return acadSubject(S,lk,st);
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+`<div class="card cert"><small>شهادة إتمام داخلية · مرجع المدرب</small><h1>${esc(S.ar)}</h1><p>${LVL[lk][0]} · ${LVL[lk][2]}</p><p>تشهد المنصة بإتمام المتدرب</p><h2>محمد علي حمزة</h2><p>جميع دروس المستوى واختبارها، ونتيجة الامتحان ${AR(ex.s)} من ${AR(ex.t)}</p><p>${AR(ex.d||'')}</p><small>هذه شهادة داخلية من التطبيق، وليست اعتمادًا رسميًا من أي جهة (فيفا أو اليويفا أو الاتحاد المصري).</small></div>`;scrollTo(0,0)}
function acadSaved(st){const ids=Object.keys(st.save).filter(k=>st.save[k]),nts=Object.keys(st.notes).filter(k=>st.notes[k]);const rows=[...new Set([...ids,...nts])];
 const f=id=>{for(const S of Object.values(window.ACAD)){const[l]=findLesson(S,id);if(l)return[S,l]}};
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('المحفوظات والملاحظات','دروسك وملاحظاتك')+(rows.length?rows.map(id=>{const r=f(id);if(!r)return'';return `<div class="card"><button class="wk" onclick="location.hash='#/acad/${r[0].id}/l/${id}'"><div><b>${esc(r[1].ar)}</b><br><small style="color:var(--mute)">${esc(r[0].ar)}</small></div></button>${st.notes[id]?`<div class="warn">${esc(st.notes[id])}</div>`:''}</div>`}).join(''):'<div class="card">مفيش دروس محفوظة أو ملاحظات بعد.</div>')}
function acadCredits(){
 const L=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>L.push(l)));
 const svgN=L.reduce((a,l)=>a+(l.figs||[]).filter(f=>String(f[0]).startsWith('<svg')).length,0);
 const imgN=Object.keys(((window.GEN||{}).fig)||{}).length;
 const genN=Object.keys(((window.GEN||{}).cov)||{}).length+Object.keys(((window.GEN||{}).top)||{}).length+Object.keys(((window.GEN||{}).drill)||{}).length;
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('حقوق الصور','مصدر كل صورة وكل رسم في التطبيق')+
 `<div class="card"><h2 class="sec">الصور والرسومات</h2><p style="margin:0 0 10px">كل الصور والرسومات في مرجع المدرب اتعملت مخصوص للتطبيق. مفيش صورة مأخوذة من كتاب أو من موقع، ومفيش صورة عليها حقوق طرف تاني.</p>
 <div class="sg"><div class="sc"><small>رسومات SVG جوه الدروس</small><b>${AR(svgN)}</b></div><div class="sc"><small>صور الدروس</small><b>${AR(imgN)}</b></div><div class="sc"><small>أغلفة ورسومات الأقسام</small><b>${AR(genN)}</b></div><div class="sc"><small>دروس فيها صور</small><b>${AR(L.filter(l=>((window.GEN||{}).fig||{})[l.id]).length)}</b></div></div></div>`+
 `<div class="card"><h2 class="sec">الرسوم المتحركة</h2><p style="margin:0">الرسوم اللي بتتحرك جوه الدروس والتمارين مرسومة SVG جوه التطبيق نفسه، مش صور ولا فيديو. أي فيديو في التطبيق لينك ليوتيوب، وبيتفتح أونلاين بس.</p></div>`+
 `<div class="card"><h2 class="sec">النصوص والمصادر</h2><p style="margin:0">مصادر كل درس (كتب بصفحاتها ومواقع) مخزنة مع الدرس وبتظهر في صفحة المراجع. الدروس نفسها من غير أسماء مصادر، زي ما اتفقنا.</p><button class="btn alt" style="margin-top:10px" onclick="location.hash='#/acad/refs'">افتح صفحة المراجع</button></div>`;
 scrollTo(0,0)}
function acadAbout(){
 const S=Object.values(window.ACAD);
 let L=[];S.forEach(s=>allLessons(s).forEach(l=>L.push(l)));
 const nSub=S.length,nLes=L.length;
 const nDrill=L.filter(l=>l.drill).length;
 const nTerms=L.reduce((a,l)=>a+((l.terms||[]).length),0);
 const nRefsAll=L.reduce((a,l)=>a+((l.refs||[]).length),0);
 const nRefs=L.reduce((a,l)=>a+((l.refs||[]).filter(r=>/^https?:\/\//.test(String(r[3]||''))).length),0);
 const nVidsAll=L.reduce((a,l)=>a+((l.vids||[]).length),0);
 const nVids=L.reduce((a,l)=>a+((l.vids||[]).filter(v=>/youtube\.com\/watch|youtu\.be\//.test(String(v[1]||''))).length),0);
 const nSvg=L.reduce((a,l)=>a+((l.figs||[]).filter(f=>String(f[0]).startsWith('<svg')).length),0);
 const nLvl=S.reduce((a,s)=>a+((s.levels||[]).length),0);
 const ver=(window.__BUNDLE&&window.__BUNDLE.version)||'';
 const card=(t,b)=>`<div class="card"><h2 class="sec">${t}</h2>${b}</div>`;
 const p=t=>`<p style="margin:0">${t}</p>`;
 const ul=a=>`<ul style="margin:10px 0 0;padding-inline-start:20px;font:600 17px/1.85 Cairo">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
 A.innerHTML=acadBack('#/','← الرئيسية')+hdr('عن التطبيق','مرجع المدرب: أكاديمية تدريب كرة القدم')+
 card('1. ما هو التطبيق',
 p('مرجع المدرب تطبيق لتدريب كرة القدم موجّه إلى المدربين. يحتوي منهجًا تعليميًا مرتّبًا على '+AR(nSub)+' مادة، وكل مادة مقسّمة إلى مستويات وفصول ودروس. في كل درس شرح علمي، وتطبيق ميداني على الملعب، واختبار قصير، ومصادر مذكورة في صفحة المراجع. وفيه أدوات حصة جاهزة تُستخدم قبل التمرين وأثناءه وبعده.'))+
 card('2. الفائدة',
 p('بدل أن يجمع المدرب المعلومة من عشر مصادر، ويبحث عن تمرين مناسب لكل فئة سنية، ويكتب خطة الحصة في ورقة منفصلة، يجد ذلك كله في مكان واحد. المحتوى مبني على كتب ومصادر قُرئت فعلًا، والتمرين مكتوب بالتفصيل الذي يُنفَّذ به: المساحة، والعدد، والزمن، والقواعد، والتصحيح.')+
 ul(['تحضير حصة كاملة في دقائق بدل ساعة.','تقييم اللاعبين ومتابعة الحمل بشكل منظّم.','رجوع سريع إلى أي مصطلح أو درس وقت الحاجة.']))+
 card('3. إلى أين يوصلك',
 p('بعد إتمام مسار مادة كاملة يصبح المدرب فاهمًا للأساس العلمي وراء كل تمرين، وقادرًا على بناء حصة أسبوعية متدرّجة لفئته السنية، ويعرف أن يقيس تقدم اللاعب بأرقام لا بانطباع. وفي آخر كل مادة شهادة إتمام داخلية تُحفظ في التطبيق.'))+
 card('4. لمن',
 p('التطبيق موجّه إلى المدرب أولًا: مدرب أكاديمية، أو مدرب فريق صغار، أو مدرب مبتدئ يبدأ من الصفر. ويفيد كذلك طالب علوم الرياضة، واللاعب الذي يريد فهم التدريب من جهة المدرب. المستويات مكتوبة من الأساسيات، فمن يبدأ يجد مكانه، ومن تقدّم يدخل المستوى الأعلى مباشرة.'))+
 card('5. ما بداخله',
 `<div class="sg"><div class="sc"><small>مادة</small><b>${AR(nSub)}</b></div><div class="sc"><small>درس</small><b>${AR(nLes)}</b></div><div class="sc"><small>مستوى</small><b>${AR(nLvl)}</b></div><div class="sc"><small>تمرين ميداني</small><b>${AR(nDrill)}</b></div><div class="sc"><small>مصطلح</small><b>${AR(nTerms)}</b></div><div class="sc"><small>مرجع برابط</small><b>${AR(nRefs)}</b><em style="font-style:normal;color:var(--mute);font-size:12px">من ${AR(nRefsAll)}</em></div><div class="sc"><small>فيديو متحقق</small><b>${AR(nVids)}</b><em style="font-style:normal;color:var(--mute);font-size:12px">من ${AR(nVidsAll)}</em></div><div class="sc"><small>رسم توضيحي</small><b>${AR(nSvg)}</b></div></div>`+
 `<p style="margin:10px 0 0;color:var(--mute)">هذه الأرقام تُحسب من بيانات التطبيق نفسها في كل مرة تُفتح الصفحة، وليست مكتوبة بخط اليد.</p>`)+
 card('6. كيف تستخدمه',
 `<ol style="margin:0;padding-inline-start:22px;font:600 17px/1.9 Cairo"><li>افتح «الأكاديمية» واختر المادة التي تخصّك.</li><li>ابدأ من أول مستوى، واقرأ الدرس كاملًا: الشرح، ثم التطبيق الميداني، ثم الاختبار.</li><li>جرّب التمرين في الحصة، وارجع إلى الدرس بعد التمرين لتقييم ما حدث.</li><li>استخدم «أدوات الحصة» لتحضير الوحدة، ومتابعة الحمل، وتقييم اللاعب، ولوحة التشكيل.</li><li>تابع نسبة الإنجاز في الرئيسية، وارجع إلى الدروس المحفوظة والاختبارات التي أخطأت فيها من «حسابي».</li></ol>`)+
 card('7. حدود التطبيق',
 ul(['ليس بديلًا عن مدرب معتمد ولا عن طبيب. أي إصابة أو ألم مستمر مكانه العيادة، لا التطبيق.','لا يسجّل حضورًا ولا اشتراكات ولا أموال فريق؛ هو مرجع تدريب وأدوات تحضير.','مفيش فيه تتبّع تحديد المواقع ولا قراءة من أجهزة استشعار؛ متابعة الحمل تُحسب من الأرقام التي تُدخلها بنفسك.','الفيديوهات روابط خارجية تُفتح على الإنترنت، وليس مضمونًا أن تبقى متاحة.','الرسومات توضيحية وليست بمقياس رسم هندسي.','تقدمك محفوظ على جهازك؛ ولو مُسحت بيانات التطبيق ضاع معها.']))+
 card('8. مصادر المحتوى والإصدار',
 p('المحتوى مبني على كتب ومواقع قُرئت فعلًا، وكل مصدر مذكور في صفحة المراجع مع الدرس الذي استُخدم فيه. الدروس نفسها خالية من أسماء المصادر؛ الاسم والصفحة في صفحة المراجع فقط.')+
 `<div class="sg" style="margin-top:12px"><div class="sc"><small>مرجع برابط</small><b>${AR(nRefs)}</b><em style="font-style:normal;color:var(--mute);font-size:12px">من ${AR(nRefsAll)}</em></div><div class="sc"><small>إصدار المحتوى</small><b>${AR(ver)}</b></div></div>`+
 `<button class="btn alt" style="margin-top:12px" onclick="location.hash='#/acad/refs'">افتح صفحة المراجع</button> <button class="btn alt" style="margin-top:12px" onclick="location.hash='#/acad/credits'">حقوق الصور</button>`);
 scrollTo(0,0)}
function acadTerms(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>(l.terms||[]).forEach(t=>all.push({ar:t[0]||'',en:t[1]||'',def:t[2]||'',pr:t[3]||'',les:l.ar||'',sid:S.id,lid:l.id}))));all.sort((a,b)=>a.en.localeCompare(b.en));const _s={};const uniq=all.filter(t=>{const k=t.en.trim().toLowerCase().replace(/s$/,'')+'|'+t.ar.replace(/\u0640/g,'').replace(/\s+/g,' ').trim();if(_s[k])return false;_s[k]=1;return true});
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('قاموس الأكاديمية',AR(uniq.length)+' مصطلح')+`<input id="sq" class="srch" placeholder="دوّر على مصطلح بالعربي أو الإنجليزي أو بالنطق"><div id="tl2"></div>`;
 const draw=q=>{const nq=(q||'').trim().toLowerCase();$('#tl2').innerHTML=uniq.filter(t=>!nq||(t.ar+' '+t.en+' '+t.pr+' '+t.def).toLowerCase().includes(nq)).map(t=>`<div class="mini m0"><b>${esc(t.ar)} <span style="direction:ltr;unicode-bidi:isolate;color:var(--mute)">${esc(t.en)}</span></b>${t.pr?`<div class="gpr"><span>النطق</span> ${esc(t.pr)}</div>`:''}<div>${esc(t.def)}</div><small style="color:var(--mute)">درس: <a href="#/acad/${t.sid}/l/${t.lid}">${esc(t.les)}</a></small></div>`).join('')||'<div class="card">مفيش نتائج.</div>'};draw('');$('#sq').oninput=e=>draw(e.target.value);scrollTo(0,0)}
function acadRefs(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>l.refs.forEach(r=>all.push([r,l,S]))));const seen={};
 const rows=all.filter(a=>{const k=(a[0][2]||a[0][0]);if(seen[k])return false;seen[k]=1;return true});
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('المراجع',AR(rows.length)+' مرجع')+`<div class="warn" style="margin-bottom:12px">كل مصدر هنا اتفتح وقريت منه فعلاً. الكتب من مكتبتك بتتذكر بأرقام الصفحات، ولا نُسخ من نصوصها.</div>`+rows.map(a=>`<div class="card"><b>${tg(a[0][1])} ${esc(a[0][0])}</b><div>${esc(a[0][2]||'')}${a[0][3]?`<br><a href="${a[0][3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:800">فتح المصدر</a>`:''}</div><small style="color:var(--mute)">استُخدم في: ${esc(a[1].ar)}</small></div>`).join('');scrollTo(0,0)}
function acadVids(){const all=[];Object.values(window.ACAD).forEach(S=>allLessons(S).forEach(l=>(l.vids||[]).forEach(v=>all.push([v,l]))));
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('الفيديوهات',AR(all.length)+' فيديو')+(all.length?all.map(a=>`<div class="card"><div class="lk"><a href="${a[0][1]}" target="_blank" rel="noopener">▶ ${esc(a[0][0])}<br><small>${esc(a[0][2]||'')}</small></a></div><small style="color:var(--mute)">مرتبط بدرس: ${esc(a[1].ar)}</small></div>`).join(''):'<div class="card">لم أتحقق من محتوى أي فيديو بعد. لا أضع فيديو لم أقرأ وصفه أو محتواه.</div>');scrollTo(0,0)}
function acadSrc(sid){
 const S=window.ACAD[sid];if(!S)return acadHome(AS.get());
 const rows=[];
 allLessons(S).forEach(l=>{const rf=(l.refs||[]);if(!rf.length)return;rows.push([l,rf])});
 const withSrc=rows.length,total=allLessons(S).length;
 const code=l=>S.id+'-'+l.id;
 A.innerHTML=acadBack('#/acad/'+S.id,'← '+esc(S.ar))+hdr('مصادر '+S.ar,'ملف مصادر المادة · '+AR(withSrc)+' من '+AR(total)+' درس')+
 `<div class="warn" style="margin-bottom:12px">هذا الملف منفصل عن الدروس. داخل الدرس لا أسماء مصادر ولا شارات — الاسم والرابط هنا فقط.</div>`+
 rows.map(([l,rf])=>`<div class="card"><h2 class="sec">${esc(l.ar)}</h2><small style="color:var(--mute)">كود الدرس: ${esc(code(l))} · ${esc(l.en||'')}</small>`+
 rf.map(r=>`<div class="tp ${r[1]==='g'?'tg':'tb'}"><b>${esc(r[0])}</b><div>${esc(r[2]||'')}${r[3]?`<br><a href="${r[3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:800">فتح المصدر</a>`:''}</div></div>`).join('')+`</div>`).join('')+
 (withSrc? '' : '<div class="card">مفيش مصادر مسجّلة لهذه المادة بعد.</div>');scrollTo(0,0)}

window.acadRoute=acadRoute;

function acadChq(S,lk,ci,st){const L=S.levels.find(x=>x.k===lk),c=L&&L.chapters[+ci];if(!c)return acadSubject(S,'b',st);
 const pool=c.lessons.flatMap(l=>l.quiz.map(q=>({...q,from:l.ar,lid:l.id})));
 A.innerHTML=acadBack(`#/acad/${S.id}/${lk}`,'← المادة')+hdr('اختبار: '+esc(c.h),esc(S.ar))+`<div class="card">${pool.map((q,i)=>`<div class="rate"><b>${AR(i+1)}. ${qt(q)}${esc(q.q)}</b><br><small style="color:var(--mute)">من درس: ${esc(q.from)}</small>${q.o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}"><span>${esc(o)}</span></label>`).join('')}<div id="w${i}"></div></div>`).join('')}<button class="btn" id="qs">صحّح</button><div id="qr"></div></div>`;scrollTo(0,0);
 $('#qs').onclick=()=>{let sc=0,miss=false;const bad=[];pool.forEach((q,i)=>{const c2=document.querySelector(`input[name=q${i}]:checked`);if(!c2){miss=true;return}const ok=+c2.value===q.a;if(ok)sc++;else bad.push(q);$('#w'+i).innerHTML=`<div class="${ok?'ok':'warn'}" style="margin-top:6px">${ok?'صح ':'غلط. الصح: '+esc(q.o[q.a])+' · '}${esc(q.why||'')}</div>`});if(miss){alert('جاوب على كل الأسئلة');return}
 const s=AS.get();s.mist=s.mist||{};bad.forEach(q=>{s.mist[q.lid+'|'+q.q]={q:q.q,o:q.o,a:q.a,why:q.why||'',from:q.from,sid:S.id,lid:q.lid}});pool.forEach(q=>{if(!bad.includes(q))delete s.mist[q.lid+'|'+q.q]});s.chq=s.chq||{};s.chq[S.id+'-'+lk+'-'+ci]={s:sc,t:pool.length};AS.set(s);
 $('#qr').innerHTML=`<div class="${sc*100/pool.length>=70?'ok':'warn'}" style="margin-top:10px;font-size:18px">نتيجتك ${AR(sc)} من ${AR(pool.length)}. ${bad.length?`الأسئلة الغلط اتحفظت في <a href="#/acad/mist">مراجعة الأخطاء</a>.`:'مفيش أخطاء.'}</div>`}}
function acadMist(st){const m=Object.values(st.mist||{});if(!m.length){location.hash='#/acad';return}
 A.innerHTML=acadBack('#/acad','← الأكاديمية')+hdr('مراجعة الأخطاء',AR(m.length)+' سؤال محتاج مراجعة')+(m.length?m.map(x=>`<div class="card"><b>${esc(x.q)}</b><div class="ok" style="margin-top:8px">الإجابة الصح: ${esc(x.o[x.a])}</div><p style="margin:6px 0">${esc(x.why)}</p><small style="color:var(--mute)">من درس: <a href="#/acad/${x.sid}/l/${x.lid}">${esc(x.from)}</a></small></div>`).join(''):'<div class="card">مفيش أخطاء مسجّلة بعد. تُحفظ أخطاؤك في اختبارات الأبواب هنا حتى تجيبها صحيحة.</div>')}

const ICN=['','',' ',' ',' ',' '];
function blk(b,i){let t=b[1],src='';if(!showSrc())t=String(t).replace(/\s*\((?:OpenStax|England|FIFA|The FA|FA|Soccer Science|Oxford|Motor Learning|Haywood|ACSM|NSCA|AAP)[^()]*\)\.?\s*$/,'').trim();const m=t.match(/\s*\(([^()]*(?:ص|نفس المصدر|Oxford|Haywood|AAP|Motor)[^()]*)\)\.?\s*$/);if(m){src=m[1];t=t.slice(0,m.index).trim()}
 const coach=/المعنى للمدرب|^للمدرب|إزاي تطبقه|التطبيق في الكرة/.test(b[0]);
 const sn=t.split(/(?<=[.:؟!])\s+/).filter(x=>x.trim());
 const body=sn.length>1?'<ul class="sl">'+sn.map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>':`<p class="sp">${esc(t)}</p>`;
 return `<div class="bk ${coach?'coach':''}"><div class="bh"><i>${coach?'':ICN[i%ICN.length]}</i><b>${esc(b[0])}</b>${tg(b[2])}</div>${body}${src&&showSrc()?`<div class="bsrc"> ${esc(src)}</div>`:''}</div>`}
function stepsH(a){return '<div class="stp">'+a.map((x,i)=>`<div><i>${AR(i+1)}</i><span>${esc(x)}</span></div>`).join('')+'</div>'}
function heroH(l,lv,ch,S){const ls=lessonsOf(S,lv.k),ix=ls.findIndex(x=>x.id===l.id);
 return `<div class="hero2"><svg viewBox="0 0 300 70" class="hw" aria-hidden="true"><path d="M0 50 Q40 10 80 40 T160 30 T240 38 T300 20" fill="none" stroke="#ea580c" stroke-width="2" opacity=".5"/><circle cx="80" cy="40" r="4" fill="#b45309"/><circle cx="160" cy="30" r="4" fill="#b45309"/><circle cx="240" cy="38" r="4" fill="#b45309"/></svg><div class="hrow"><span class="hchip">${LVL[lv.k][2]}</span><span class="hchip">درس ${AR(ix+1)} من ${AR(ls.length)}</span><span class="hchip">${esc(ch.h)}</span></div><div class="hgoals">${(l.goals||[]).map(g=>`<div> ${esc(g)}</div>`).join('')}</div></div>`}
function vizH(v){let o=`<div class="vz"><h3>${esc(v.h)}</h3>`;
 if(v.t==='flow')o+='<div class="vflow">'+v.steps.map((s,i)=>{const two=s.length>1,short=two&&s[0].length<=3;return `<div class="vs"><i>${short?esc(s[0]):AR(i+1)}</i><div>${two&&!short?`<b>${esc(s[0])}</b> `:''}${esc(two?s[1]:s[0])}</div></div>`}).join('<div class="va">▼</div>')+'</div>';
 else if(v.t==='cmp')o+=`<table class="vt"><tr><th></th>${v.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${v.rows.map(r=>`<tr><td>${esc(r[0])}</td>${r.slice(1).map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
 else if(v.t==='bars'){const mx=Math.max(...v.items.map(x=>x[1]));o+='<div class="vb">'+v.items.map((x,i)=>`<div class="vbr"><span>${esc(x[0])}</span><div class="bt"><div class="bf c${i%4}" style="width:${Math.max(8,x[1]/mx*100)}%"></div></div><em>${AR(x[1])}${v.unit}</em></div>`).join('')+'</div>'}
 else if(v.t==='cards')o+='<div class="vc">'+v.items.map(x=>`<div class="vcc"><i>${esc(x[0])}</i><div><b>${esc(x[1])}</b>${x[2]?`<small>${esc(x[2])}</small>`:''}</div></div>`).join('')+'</div>';
 else if(v.t==='meter')o+='<div class="vm">'+v.steps.map(x=>`<div class="vmr"><i>${esc(x[0])}</i><div class="mt"><div class="mb">${[1,2,3].map(n=>`<u class="${n<=x[3]?'on':''}"></u>`).join('')}</div><b>${esc(x[1])}</b><small>${esc(x[2])}</small></div></div>`).join('')+'</div>';
 else if(v.t==='eq')o+='<div class="veq">'+v.parts.map(p=>`<span class="${/^[−=]$/.test(p)?'op':'tm'}">${esc(p)}</span>`).join('')+'</div>';
 else if(v.t==='tri'){const P=v.items;o+=`<svg viewBox="0 0 300 230" class="vtri"><polygon points="150,26 36,196 264,196" fill="rgba(45,212,191,.08)" stroke="#ea580c" stroke-width="2"/><circle cx="150" cy="26" r="20" fill="#b45309"/><circle cx="36" cy="196" r="20" fill="#b45309"/><circle cx="264" cy="196" r="20" fill="#1d4ed8"/><circle cx="150" cy="140" r="30" fill="#262220" stroke="#b45309" stroke-width="2"/><text x="150" y="145" text-anchor="middle" fill="#b45309" font-family="Cairo" font-weight="800" font-size="14">${esc(v.mid)}</text><text x="150" y="31" text-anchor="middle" fill="#fff" font-family="Cairo" font-weight="800" font-size="11">${esc(P[0][0])}</text><text x="36" y="201" text-anchor="middle" fill="#fff" font-family="Cairo" font-weight="800" font-size="11">${esc(P[1][0])}</text><text x="264" y="201" text-anchor="middle" fill="#fff" font-family="Cairo" font-weight="800" font-size="11">${esc(P[2][0])}</text></svg><div class="vc">${P.map((x,i)=>`<div class="vcc"><i>${['●','●','●'][i]}</i><div><b>${esc(x[0])}</b><small>${esc(x[1])}</small></div></div>`).join('')}</div>`}
 return o+'</div>'}
/* الخريطة الذهنية: عقدة في النص وفروع حقيقية (أبواب، وتحتها الدروس). */
function mmChapters(S){const a=[];S.levels.forEach(lv=>lv.chapters.forEach(c=>a.push([lv,c])));return a}
function mmCard(S){
 return `<div class="card"><h2 class="sec">الخريطة الذهنية</h2><p style="margin:0 0 10px;color:var(--mute)">المادة كلها في خريطة واحدة: عقدة في النص وفروعها الأبواب، وتحت كل باب دروسه.</p><button class="btn" style="width:100%" onclick="location.hash='#/acad/${S.id}/map'"> افتح خريطة ${esc(S.ar)}</button></div>`;
}
function acadMap(S,ci){
 const chs=mmChapters(S);
 const back=acadBack('#/acad/'+S.id,'← '+esc(S.ar));
 let root='',branches=[];
 if(ci===undefined||ci===null||isNaN(ci)){
 root=S.ar;
 branches=chs.map(([lv,c])=>({t:c.h,sub:LVL[lv.k][2]+' · '+AR(c.lessons.length)+' درس',chips:c.lessons.slice(0,3).map(l=>l.ar).concat(c.lessons.length>3?['+'+AR(c.lessons.length-3)+' كمان']:[])}));
 }else{
 const pair=chs[ci];if(!pair)return acadSubject(S,'b',AS.get());
 const c=pair[1];root=c.h;
 branches=c.lessons.map(l=>({t:l.ar,sub:l.en,chips:[AR(l.quiz.length)+' سؤال',(l.drill?'تمرين ميداني':'')].filter(Boolean)}));
 branches.push({t:'اختبار الباب',sub:AR(c.lessons.reduce((a,l)=>a+l.quiz.length,0))+' سؤال',chips:[]});
 }
 const html=branches.map(b=>`<div class="mm-b"><b>${esc(b.t)}</b><small>${esc(b.sub||'')}</small>${b.chips&&b.chips.length?'<div class="mm-l">'+b.chips.map(x=>`<span>${esc(x)}</span>`).join('')+'</div>':''}</div>`).join('');
 A.innerHTML=back+`<div class="card"><h2 class="sec">${ci===undefined?'خريطة المادة':'خريطة الباب'}</h2><div class="mm"><div class="mm-r"><div class="mm-root">${esc(root)}</div></div><div class="mm-bs">${html}</div></div></div>`+`<div class="card"><small style="color:var(--mute)">اضغط على باب من صفحة المادة لتفتح خريطته.</small></div>`;
 scrollTo(0,0);
}
