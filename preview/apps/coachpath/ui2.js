/* v88: Premium Light UI shell — 5 tabs, one-tap specializations, breadcrumbs, library, tools */
(function(){
const NAV2=[['','home','الرئيسية'],['spec','grid','الأكاديمية'],['tools','tools2','استوديو'],['lib','lib','المكتبة'],['me','user','حسابي']];
const SPEC=[
 {k:'anatomy',t:'علم التشريح',s:'العظام والمفاصل والعضلات',il:'anatomy',href:'#/acad/s9'},
 {k:'kines',t:'علم الحركة',s:'ميكانيكا الحركة والعضلة',il:'kinesiology',href:'#/acad/s2'},
 {k:'physio',t:'الفسيولوجيا الرياضية',s:'الطاقة والمجهود والتعب',il:'physio',href:'#/acad/s4'},
 {k:'psych',t:'علم النفس الرياضي',s:'الطفل، الدافعية، الأهالي',il:'psych',href:'#/acad/s5'},
 {k:'motor',t:'التعلم الحركي',s:'إزاي المهارة بتتعلّم',il:'motor',href:'#/acad/s8'},
 {k:'training',t:'التدريب الرياضي',s:'حصص كل فئة عمرية بالأسبوع',il:'training',href:'#/train'},
 {k:'growth',t:'النمو والتطور',s:'مراحل النمو وتعديل التمرين',il:'growth',href:'#/acad/s1'},
 {k:'fitness',t:'اللياقة البدنية',s:'تحمل، قوة، سرعة، رشاقة',il:'fitness',href:'#/acad/s10'},
 {k:'tactics',t:'التدريب الفني والتكتيكي',s:'خطط ولعب وضغط وحارس',il:'tactics',href:'#/acad/s3'},
 {k:'load',t:'تخطيط الأحمال',s:'التعب والراحة بين الحصص',il:'load',href:'#/tired'},
 {k:'injury',t:'إصابات الملاعب',s:'أنواع الإصابات والوقاية',il:'injuries',href:'#/acad/s6'},
 {k:'rehab',t:'التأهيل الرياضي',s:'الرجوع للملعب بأمان',il:'rehab',href:'#/acad/s11'},
 {k:'firstaid',t:'الإسعافات الأولية',s:'اللي تعمله لحد ما الإسعاف يوصل',il:'aid',href:'#/acad/s7'},
 {k:'nutrition',t:'التغذية الرياضية',s:'الماء والغذاء والحرارة والنوم',il:'nutrition',href:'#/water'},
 {k:'analysis',t:'تحليل الأداء',s:'قراءة المباراة واللاعب',il:'analysis',href:'#/acad/s13'},
 {k:'testing',t:'الاختبارات والقياسات',s:'اختبارات اللياقة والمتابعة',il:'tests',href:'#/acad/s12'},
 {k:'admin',t:'إدارة الأكاديميات',s:'حضور، تقييم، تنظيم',il:'management',href:'#/acad/s14'},
 {k:'lead',t:'فلسفة المدرب والقيادة',s:'وقفتك وصوتك وإدارة الفريق',il:'leadership',href:'#/field'}
];
const specOf=k=>SPEC.find(x=>x.k===k);
const subjOf=sid=>SPEC.find(x=>x.href==='#/acad/'+sid);
const ring2=(p,size)=>{const s=size||46,r=s/2-4.5,c=2*Math.PI*r,off=c*(1-Math.min(100,Math.max(0,p))/100);
 return `<svg class="ring2" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="#DED6C4" stroke-width="5"/><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${s/2} ${s/2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${PC(Math.round(p))}</text></svg>`};
const secHead=(ic,t,sub,href)=>{const L=href?`<button class="more" onclick="location.hash='${href}'">عرض الكل ‹</button>`:'';
 return `<div class="sh"><span class="si">${illo(ic)}</span><span><b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${L}</div>`};
function stats2(){const st=AS.get(),subs=Object.values(window.ACAD||{});let tot=0,done=0;subs.forEach(S=>{const L=allLessons(S);tot+=L.length;done+=L.filter(l=>st.done[l.id]).length});return{st,subs,tot,done,p:tot?Math.round(done*100/tot):0,saved:Object.keys(st.save||{}).filter(k=>st.save[k]).length}}
function lastLesson(st){const subs=Object.values(window.ACAD||{});for(const S of subs){for(const lv of S.levels)for(const c of lv.chapters)for(const l of c.lessons)if(l.id===st.last)return[S,l,lv,c]}return null}
function subjPct(S,st){const L=allLessons(S);return L.length?Math.round(L.filter(l=>st.done[l.id]).length*100/L.length):0}
function nav2(active){T.innerHTML=NAV2.map(n=>`<button class="${n[0]===active?'on':''}" onclick="location.hash='#/${n[0]}'" aria-label="${n[2]}">${ico(n[1],23)}<span>${n[2]}</span></button>`).join('')}
const activeFor=h=>{const k=(h||'#/').replace(/^#\/?/,'').split('/')[0];
 if(k===''||k==='home')return '';if(k==='lib')return 'lib';if(k==='tools'||['plan','sheet','review','board','match','noeq','aid','water','study','field','train','drills','flash','load','portfolio','offline'].includes(k))return 'tools';
 if(k==='me')return 'me';return 'spec'};
function home2(){
 const g=stats2(),st=g.st,ll=lastLesson(st);
 const name=(window.GEN&&GEN.name)||'محمد علي';
 const avatar=(window.GEN&&GEN.profile)?`<img src="${GEN.profile}" alt="">`:`<span>م</span>`;
 const withContent=SPEC.filter(x=>x.href);
 const big=g.subs.map(S=>{const p=subjPct(S,st),n=allLessons(S).length,cov=(window.GEN&&GEN.cov&&GEN.cov[S.id])?`<img src="${GEN.cov[S.id]}" alt="" style="width:66px;height:66px;object-fit:cover;border-radius:18px">`:illo(S.id==='s1'?'growth':S.id==='s2'?'kinesiology':'tactics');
 return `<button class="bcard" onclick="location.hash='#/acad/${S.id}'"><span class="tagline"></span><span class="art">${cov}</span><span class="tx"><b>${esc(S.ar)}</b><small>${(n===0?'0':AR(n))} درس · ${AR(S.levels.reduce((a,x)=>a+x.chapters.length,0))} باب</small></span><span class="prog">${ring2(p,58)}</span></button>`}).join('');
 const toolsRow=[['calendar','تصميم الوحدة','#/plan'],['pencil','رسم التمرينات','#/board'],['players','تقييم اللاعبين','#/sheet'],['tactics','الخطط والتشكيلات','#/match'],['training','مسبح التمارين','#/drills'],['load','متابعة الأحمال','#/load'],['trophy','ملف المدرب','#/portfolio'],['offline','الأوفلاين','#/offline']]
 .map(([ic,t,h])=>`<button class="itile" onclick="location.hash='${h}'">${illo(ic)}<span>${t}</span></button>`).join('');
 const libRow=[['book','المكتبة','#/lib'],['video','الفيديوهات','#/acad/vids'],['search','المصطلحات','#/acad/terms'],['doc','المراجع','#/acad/refs']]
 .map(([ic,t,h])=>`<button class="itile" onclick="location.hash='${h}'">${illo(ic)}<span>${t}</span></button>`).join('');
 A.innerHTML=`
 <div class="hdr2"><div class="r1"><span class="av">${avatar}</span><span class="hi"><small>أهلاً بيك يا كابتن</small><b>${esc(name)}</b></span><button class="bell" onclick="ui2.notif()" aria-label="الإشعارات">${ico('bell',22)}<i></i></button></div></div>
 <div class="hsearch"><div class="hrow"><div style="flex:1;min-width:0"><p class="lab">ابدأ التعلّم</p><p class="sub">دوّر على درس أو مصطلح أو تمرين</p><div class="inp">${ico('search',18)}<input id="hq" placeholder="اكتب كلمة..."><button class="go" id="hg">بحث</button></div></div><span class="art">${illo('search')}</span></div></div>
 ${ll?`<div class="card" style="margin-top:14px"><div class="sh" style="margin:0 0 8px"><span class="si">${illo('play')}</span><span><b>كمّل من حيث وقفت</b><small>${esc(ll[0].ar)}</small></span><span style="margin-inline-start:auto">${ring2(g.p,56)}</span></div><button class="wk" onclick="location.hash='#/acad/${ll[0].id}/l/${ll[1].id}'"><i>▶</i><div><b>${esc(ll[1].ar)}</b><br><small style="color:var(--mute)">${esc(ll[3].h)}</small></div></button><div style="display:flex;gap:8px"><button class="btn" style="flex:1" onclick="location.hash='#/acad/${ll[0].id}/l/${ll[1].id}'">افتح الدرس</button><button class="btn alt" onclick="location.hash='#/acad/${ll[0].id}'">كل ${esc(ll[0].ar)}</button></div></div>`:''}
 ${secHead('grid','الأكاديمية','18 تخصص · دوس على أي تخصص','#/spec')}
 <div class="icons">${withContent.slice(0,6).map(x=>`<button class="itile" onclick="location.hash='${x.href}'">${illo(x.il)}<span>${esc(x.t)}</span></button>`).join('')}</div>
 ${secHead('book','مواد الأكاديمية','مواد كاملة بأبواب ودروس واختبارات','#/spec')}
 <div class="cards2">${big}</div>
 ${secHead('tools','استوديو المدرب','ورق وأدوات تستخدمها في الحصة','#/tools')}
 <div class="icons four">${toolsRow}</div>
 ${secHead('refs','المكتبة العلمية','مصادر ودروس ومصطلحات','#/lib')}
 <div class="icons four">${libRow}</div>
 <div class="note" style="margin-top:16px">التقدّم والملاحظات محفوظين على موبايلك بس. المصادر مكتوبة تحت كل جزء في الدروس.</div>`;
 const q=document.getElementById('hq');
 const go=()=>{const v=(q.value||'').trim();if(!v)return;window.__Q=v;location.hash='#/lib'};
 document.getElementById('hg').onclick=go;
 q.onkeydown=e=>{if(e.key==='Enter')go()};
 try{window.__homeBody&&window.__homeBody(g,st,ll)}catch(e){console.error(e)}
 scrollTo(0,0);
}
function notif(){
 const g=stats2(),st=g.st,ex=Object.entries(st.exam||{});
 const rows=[
 ['trophy','تقدّمك','أتممت '+AR(g.done)+' من '+AR(g.tot)+' درس ('+AR(g.p)+'٪)'],
 ['book','المحفوظات',AR(g.saved)+' درس محفوظ'],
 ['tests','الامتحانات',ex.length?AR(ex.length)+' نتيجة محفوظة':'لم يُؤدَّ أي اختبار بعد'],
 ['grid','التخصصات',AR(SPEC.filter(x=>x.href).length)+' تخصص فيهم محتوى، والباقي بيتكتب من كتبك']
 ].map(([ic,t,s])=>`<div class="n"><i>${illo(ic)}</i><div><b>${t}</b><small>${s}</small></div></div>`).join('');
 document.body.appendChild(d);
 d.onclick=e=>{if(e.target===d||e.target.id==='nx')d.remove()};
}
function specPage(){
 const g=stats2(),st=g.st;
 const cards=SPEC.map(x=>{
 if(!x.href){return `<div class="bcard dim"><span class="art">${illo(x.il)}</span><span class="tx"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><span class="lock">بيتبني</span></div>`}
 const S=x.href.startsWith('#/acad/')?window.ACAD[x.href.split('/').pop()]:null;
 const p=S?subjPct(S,st):0;
 return `<button class="bcard" onclick="location.hash='${x.href}'"><span class="tagline"></span><span class="art">${illo(x.il)}</span><span class="tx"><b>${esc(x.t)}</b><small>${esc(x.s)}${S?' · '+AR(allLessons(S).length)+' درس':''}</small></span>${S?`<span class="prog">${ring2(p,56)}</span>`:'<span class="lock">مفتوح</span>'}</button>`}).join('');
 const nOn=SPEC.filter(x=>x.href).length;
 A.innerHTML=`<div class="sh" style="margin-top:14px"><span class="si">${illo('grid')}</span><span><b>الأكاديمية · التخصصات</b><small>${AR(nOn)} فيهم محتوى · ${AR(18-nOn)} بيتبنوا من كتبك ومصادر موثوقة</small></span></div><div class="cards2">${cards}</div><div class="note" style="margin-top:14px">التخصصات اللي عليها «بيتبني» لسه بتتكتب من كتبك ومصادر علمية موثوقة، وهتتفتح أول ما محتواها يخلص ويتراجع.</div>${window.ui3?ui3.pathSection():''}`;
 scrollTo(0,0);
}
let LIBT='all';
function lib2(){
 const st=AS.get();const rows=[];
 Object.values(window.ACAD||{}).forEach(S=>S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>rows.push({k:'l',S,lv,c,l,txt:(l.ar+' '+l.en+' '+l.intro).toLowerCase()})))));
 const refs=[];Object.values(window.ACAD||{}).forEach(S=>S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>(l.refs||[]).forEach(r=>refs.push({k:'r',S,l,r,txt:(r[0]+' '+(r[2]||'')).toLowerCase()}))))));
 const vids=[];Object.values(window.ACAD||{}).forEach(S=>S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>(l.vids||[]).forEach(v=>vids.push({k:'v',S,l,v,txt:(v[0]+' '+(v[2]||'')).toLowerCase()}))))));
 const terms=[];Object.values(window.ACAD||{}).forEach(S=>S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>(l.terms||[]).forEach(t=>terms.push({k:'t',S,l,t,txt:(t[0]+' '+t[1]+' '+t[2]).toLowerCase()}))))));
 let q=(window.__Q||'').toLowerCase();window.__Q='';
 const TYPES=[['all','الكل',rows.length+refs.length+vids.length+terms.length],['l','الدروس',rows.length],['r','إحالات',refs.length],['v','الفيديوهات',vids.length],['t','المصطلحات',terms.length]];
 const draw=()=>{
 const all=[].concat(rows,refs,vids,terms).filter(x=>(LIBT==='all'||x.k===LIBT)&&(!q||x.txt.includes(q)));
 const out=all.slice(0,80).map(x=>{
 if(x.k==='l')return `<button class="wk" onclick="location.hash='#/acad/${x.S.id}/l/${x.l.id}'"><i>${st.done[x.l.id]?' ':AR(x.l.id.replace(/\D/g,'')||'·')}</i><div><b>${esc(x.l.ar)}</b><br><small style="color:var(--mute)">${esc(x.S.ar)} · ${LVL[x.lv.k][2]}${st.save[x.l.id]?' · محفوظ':''}</small></div></button>`;
 if(x.k==='r')return `<button class="wk" onclick="location.hash='#/acad/${x.S.id}/l/${x.l.id}'"><i>${illo('book')}</i><div><b>${esc(x.r[0])}</b><br><small style="color:var(--mute)">${esc(x.r[2]||'')}</small></div></button>`;
 if(x.k==='v')return `<a class="wk" href="${x.v[1]}" target="_blank" rel="noopener"><i>▶</i><div><b>${esc(x.v[0])}</b><br><small style="color:var(--mute)">${esc(x.v[2]||'')}</small></div></a>`;
 return `<button class="wk" onclick="location.hash='#/acad/${x.S.id}/l/${x.l.id}'"><i>Aa</i><div><b>${esc(x.t[0])} <span style="direction:ltr;unicode-bidi:isolate;color:var(--mute)">${esc(x.t[1])}</span></b><br><small style="color:var(--mute)">${esc(x.t[2])}</small></div></button>`;
 }).join('');
 document.getElementById('lr').innerHTML=out||'<div class="card" style="text-align:center;color:var(--mute)">مفيش نتايج مطابقة.</div>';
 document.getElementById('ln').textContent=AR(all.length)+' نتيجة';
 };
 A.innerHTML=`<div class="sh" style="margin-top:14px"><span class="si">${illo('book')}</span><span><b>المكتبة</b><small>دروس، مراجع، فيديوهات، مصطلحات</small></span></div>
 <div class="hsearch" style="margin:0 0 12px"><div class="inp">${ico('search',18)}<input id="lq" value="${esc(q)}" placeholder="دوّر في كل حاجة"></div></div>
 <div class="fl" id="lt">${TYPES.map(([k,t,n])=>`<button data-t="${k}" class="${k===LIBT?'on':''}">${t} ${AR(n)}</button>`).join('')}</div>
 <div class="sh" style="margin:6px 2px 8px"><span class="si">${illo('refs')}</span><span><b>النتايج</b><small id="ln"></small></span></div>
 <div id="lr"></div>
`;
 draw();
 document.getElementById('lq').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
 document.getElementById('lt').onclick=e=>{const b=e.target.closest('button');if(!b)return;LIBT=b.dataset.t;[...document.getElementById('lt').children].forEach(x=>x.classList.toggle('on',x===b));draw()};
 scrollTo(0,0);
}
function tools2(){
 const T2=[
 ['pencil','اللوحة التكتيكية','لوحة ترسم عليها التمرين','#/board'],
 ['calendar','مصمم الحصص','اختار الفئة والأسبوع وطلّع الحصة','#/plan'],
 ['load','متابعة الأحمال','دقايق حصص الأسبوع بالرسم','#/load'],
 ['players','تطوير اللاعبين','الحضور والتقييم ومتابعة كل لاعب','#/sheet'],
 ['trophy','ملف المدرب','إنجازاتك وشهاداتك وتقدّمك','#/portfolio'],
 ['offline','المكتبة الأوفلاين','المذاكرة من غير نت','#/offline']
 ];
 const cards=T2.map(([ic,t,s,h])=>h?`<button class="bcard" onclick="location.hash='${h}'"><span class="art">${illo(ic)}</span><span class="tx"><b>${t}</b><small>${s}</small></span><span class="lock">افتح</span></button>`:`<div class="bcard dim"><span class="art">${illo(ic)}</span><span class="tx"><b>${t}</b><small>${s}</small></span><span class="lock">بيتبني</span></div>`).join('');
 const MORE=[
 ['training','مسبح التمارين','كل التمارين بالفئة والنوع','#/drills'],
 ['flash','مذاكرة المصطلحات','بطاقات واختبار اختيار','#/flash'],
 ['season','تخطيط الموسم','12 فئة · 92 أسبوع','#/train'],
 ['tactics','الخطط والتشكيلات','ملعب تتوزّع عليه اللاعيبة','#/match'],
 ['report','مراجعة المدرب','5 أسئلة بعد كل حصة','#/review'],
 ['aid','الإسعافات الأولية','اللي تعمله في الملعب','#/aid'],
 ['nutrition','الماية والحر','قبل وأثناء وبعد الحصة','#/water'],
 ['motor','لو الأدوات ناقصة','بدائل الكونات والكور','#/noeq']
 ];
 const more=MORE.map(([ic,t,s,h])=>`<button class="bcard" onclick="location.hash='${h}'"><span class="art">${illo(ic)}</span><span class="tx"><b>${t}</b><small>${s}</small></span><span class="lock">افتح</span></button>`).join('');
 A.innerHTML=`<div class="sh" style="margin-top:14px"><span class="si">${illo('tools')}</span><span><b>استوديو المدرب</b><small>9 أدوات أساسية</small></span></div><div class="cards2">${cards}</div>${secHead('grid','أدوات إضافية','شغالة كلها من غير نت')}<div class="cards2">${more}</div>`;
 scrollTo(0,0);
}
function assistInfo(){
 document.body.appendChild(d);
 d.onclick=e=>{if(e.target===d||e.target.id==='nx')d.remove()};
}
async function me2(){await mePage();const g=stats2();
 A.insertAdjacentHTML('afterbegin',`<div class="card" style="display:flex;align-items:center;gap:12px"><span class="av" style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;overflow:hidden">${(window.GEN&&GEN.profile)?`<img src="${GEN.profile}" style="width:100%;height:100%;object-fit:cover" alt="">`:ico('user',26)}</span><span><b style="font:800 17px Cairo;display:block">${esc((window.GEN&&GEN.name)||'محمد علي')}</b><small style="color:var(--mute);font-size:20px">${NZ(g.done)} من ${AR(g.tot)} درس · ${AR(g.p)}٪</small></span></div>`)}
function crumbFor(h){
 const p=(h||'#/').replace(/^#\/?/,'').split('/').filter(Boolean);
 const home=`<a href="#/">الرئيسية</a>`;
 if(!p.length)return '';
 const k=p[0];
 if(k==='spec')return `<div class="crumb">${home}<u>‹</u><b>الأكاديمية</b></div>`;
 if(k==='lib')return `<div class="crumb">${home}<u>‹</u><b>المكتبة</b></div>`;
 if(k==='tools')return `<div class="crumb">${home}<u>‹</u><b>استوديو المدرب</b></div>`;
 if(k==='me')return `<div class="crumb">${home}<u>‹</u><b>حسابي</b></div>`;
 if(k==='acad'){
 if(!p[1])return `<div class="crumb">${home}<u>‹</u><a href="#/spec">الأكاديمية</a><u>‹</u><b>الأكاديمية</b></div>`;
 const S=window.ACAD&&window.ACAD[p[1]];
 const nm=S?S.ar:'الأكاديمية';
 if(p[2]==='l'&&p[3]){
 const hit=S?findLesson(S,p[3]):null;
 return `<div class="crumb">${home}<u>‹</u><a href="#/spec">الأكاديمية</a><u>‹</u><a href="#/acad/${p[1]}">${esc(nm)}</a><u>‹</u>${hit?`<a href="#/acad/${p[1]}/${hit[1].k}">${esc(hit[2].h.replace(/^الباب [^:]*: /,''))}</a><u>‹</u><b>${esc(hit[0].ar)}</b>`:`<b>درس</b>`}</div>`;
 }
 const extra={terms:'القاموس',refs:'المراجع',vids:'الفيديوهات',saved:'المحفوظات',mist:'مراجعة الأخطاء'}[p[1]];
 if(extra)return `<div class="crumb">${home}<u>‹</u><b>${extra}</b></div>`;
 return `<div class="crumb">${home}<u>‹</u><a href="#/spec">الأكاديمية</a><u>‹</u><b>${esc(nm)}</b></div>`;
 }
 const NM2={train:'التدريب الرياضي',psy:'علم النفس الرياضي',aid:'الإسعافات الأولية',water:'التغذية الرياضية',field:'فلسفة المدرب والقيادة',tired:'تخطيط الأحمال',grow:'النمو والتطور',match:'الخطط والتشكيلات',noeq:'لو الأدوات ناقصة',plan:'تصميم الوحدة',sheet:'تقييم اللاعبين',review:'مراجعة المدرب',board:'رسم التمرينات',study:'خطة النهارده',en:'إنجليزي في الملعب',terms:'المصطلحات',drills:'مسبح التمارين',flash:'مذاكرة المصطلحات',load:'متابعة الأحمال',portfolio:'ملف المدرب',offline:'المكتبة الأوفلاين',ask:'مساعد المفاهيم'};
 const nm2=NM2[k]||'';
 const isTool=['plan','sheet','review','board','study','match','noeq','aid','water','field','train','en','terms','drills','flash','load','portfolio','offline'].includes(k);
 const parent=isTool?'#/tools':'#/spec', plabel=isTool?'استوديو المدرب':'الأكاديمية';
 return `<div class="crumb">${home}<u>‹</u><a href="${parent}">${plabel}</a><u>‹</u><b>${esc(nm2)}</b></div>`;
}
function paintCrumb2(){
 const old=document.getElementById('crumb2');if(old)old.remove();
 const h=location.hash||'#/';const c=crumbFor(h);if(!c)return;
 const wrap=document.createElement('div');wrap.id='crumb2';wrap.innerHTML=c;
 if(A.firstChild)A.insertBefore(wrap,A.firstChild);else A.appendChild(wrap);
}
function render(){
 const h=location.hash||'#/';const k=h.replace(/^#\/?/,'').split('/')[0];
 nav2(activeFor(h));
 if(k===''){home2()}
 else if(k==='spec'){specPage()}
 else if(k==='lib'){lib2()}
 else if(k==='tools'){tools2()}
 else if(k==='me'){me2()}
 else if(k==='drills'&&window.ui3){ui3.drillsPool()}
 else if(k==='flash'&&window.ui3){ui3.flashPage()}
 else if(k==='load'&&window.ui3){ui3.loadPage()}
 else if(k==='portfolio'&&window.ui3){ui3.portfolioPage()}
 else if(k==='offline'&&window.ui3){ui3.offlinePage()}

 else return false;
 paintCrumb2();return true;
}
const _route=window.route;
window.route=function(){
 try{
 if(window.SRV&&!SRV.ready()){T.innerHTML='';return SRV.enter()}
 if(!ok()){T.innerHTML='';return route0()}
 const done=render();
 if(!done){_route()}
 paintCrumb2();nav2(activeFor(location.hash));
 }catch(e){console.error(e);_route()}
};
window.ui2={notif,home:home2,spec:specPage,lib:lib2,tools:tools2,assistInfo};
window.SPECDATA=SPEC;
try{removeEventListener('hashchange',_route)}catch(e){}
addEventListener('hashchange',window.route);
window.startCard=()=>'';window.panel=()=>'';
window.paintCrumb=()=>{};
/* الثيم يُحدَّد في ui4 من الذي المستخدم اختاره */
setTimeout(()=>{try{window.route()}catch(e){}},0);
})();
