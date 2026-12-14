'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Math.random().toString(36).slice(2,9);
const today=(off=0)=>new Date(Date.now()+off*864e5).toISOString().slice(0,10);

/* ===== الأرقام العربية-الهندية =====
 كل رقم يظهر للمستخدم في الواجهة يتحول 0123456789.
 حقول الإدخال تبقى ASCII داخليا، وأي شكل يكتبه المستخدم (عربي-هندي أو لاتيني) يتحول ASCII عند القراءة. */
const INTRO={
 lead:'قاموس كرة قدم: معنى كل حاجة في الكرة والملعب.',
 points:['معنى الخطة وقراءة اللعبة من نظرة، كأنك المدرب',
 'مكتبة تمارين جاهزة تبحث فيها حسب الفئة العمرية والهدف',
 'تصميم الحصة، ومتابعة اللاعبين والحمل التدريبي'],
 cta:'ابدأ'};
const APPVER='0.85';
const ARD='0123456789';
const toAr=s=>String(s==null?'':s).replace(/(\d)\.(\d)/g,'$1\u066B$2').replace(/[0-9]/g,d=>ARD[+d]);
const toEn=s=>String(s==null?'':s).replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x0660)).replace(/[\u06F0-\u06F9]/g,d=>String(d.charCodeAt(0)-0x06F0));
const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT']);
/* تاريخ عربي-هندي تحت كل حقل تاريخ (منتقي التاريخ الأصلي بيعرض أرقام النظام) */
const MONTHS_AR=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const cnt=n=>toAr(n||0);
const CODEPREFIX=/^([0-9\u0660-\u0669]+(?:-[0-9\u0660-\u0669]+)+)\s*([\s\S]*)$/;
function termHTML(s){const m=CODEPREFIX.exec(String(s==null?'':s));if(!m)return esc(s);
 return '<span class="code" dir="ltr" style="direction:ltr;unicode-bidi:isolate-override">'+m[1]+'</span>'+(m[2]?' '+esc(m[2]):'')}
function arDate(iso){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso||''));if(!m)return toAr(iso||'');return toAr(String(+m[3]))+' '+MONTHS_AR[+m[2]-1]+' '+toAr(m[1])}
function decorateDates(root){
 (root||document).querySelectorAll('input[type=date]').forEach(i=>{
 if(i.dataset.dated)return;i.dataset.dated='1';
 const sp=document.createElement('div');sp.className='mut ar-date';sp.style.cssText='font-size:14px;margin:2px 0 10px;white-space:nowrap';
 const up=()=>{sp.textContent=i.value?'التاريخ: '+arDate(i.value):''};
 up();i.addEventListener('input',up);i.addEventListener('change',up);
 const row=i.closest('.row');
 (row||i).insertAdjacentElement('afterend',sp);
 });
}

const NUMPAT=/[\u0660-\u0669]+(?:\s?[-\u2013\u2014\u00d7xX:\u2215\/\u066b\u066c.]\s?[\u0660-\u0669]+)+/;
function bidiSplit(n){
 const t=n.nodeValue; if(!t||!NUMPAT.test(t))return;
 const p=n.parentElement; if(!p||p.tagName==='OPTION')return;
 if(p.getAttribute&&p.getAttribute('dir')==='ltr')return;
 const re=new RegExp(NUMPAT.source,'g');let frag=null,last=0,m;
 while((m=re.exec(t))){
 if(!frag)frag=document.createDocumentFragment();
 if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
 const sp=document.createElement('span');sp.setAttribute('dir','ltr');sp.style.cssText='direction:ltr;unicode-bidi:isolate-override';sp.textContent=m[0];
 frag.appendChild(sp);last=m.index+m[0].length;
 }
 if(!frag)return;
 if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
 n.parentNode.replaceChild(frag,n);
}
function arabizeText(n){
 let t=n.nodeValue; if(!t||!/[0-9\u0660-\u0669]/.test(t))return;
 const p=n.parentElement; if(!p||SKIP.has(p.tagName))return;
 if(p.closest&&p.closest('[data-ascii]'))return;
 let nt=t;
 if(/(^|\D)\d{4}-\d{2}-\d{2}(\D|$)/.test(nt)) nt=nt.replace(/\b(\d{4})-(\d{2})-(\d{2})\b/g,(m,y,mo,d)=>arDate(m));
 if(/[0-9]/.test(nt)) nt=toAr(nt);
 /* مفيش تحويل فعلي → مفيش كتابة في الـDOM (الكتابة نفسها كانت بتشغّل المراقب تاني) */
 if(nt!==n.nodeValue) n.nodeValue=nt;
 const fs=parseFloat(getComputedStyle(p).fontSize);
 if(fs&&fs<18) p.style.fontSize='18px';
 bidiSplit(n);
}
function arabizeAll(root){
 const w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT),buf=[];
 while(w.nextNode())buf.push(w.currentNode);
 buf.forEach(arabizeText);
}
/* مفيش مراقب عام على الـDOM: كان بيكتب في نفس الشجرة اللي بيراقبها فبيعيد تشغيل نفسه.
   بدله: arabizeAll بعد كل رسم (postRender). */
function postRender(){try{arabizeAll(document.body);decorateDates(document.body);}catch(e){}}
(function(){
 document.addEventListener('DOMContentLoaded',()=>postRender());
 /* أي رقم يكتبه المستخدم بأي شكل: يتحول ASCII داخل الحقل حتى يعمل الحساب */
 document.addEventListener('input',e=>{
 const el=e.target;
 if(!el||(el.tagName!=='INPUT'&&el.tagName!=='TEXTAREA'))return;
 const v=el.value;
 if(!/[\u0660-\u0669\u06F0-\u06F9]/.test(v))return;
 const st=el.selectionStart,en=el.selectionEnd;
 el.value=toEn(v);
 try{el.setSelectionRange(st,en)}catch(_){}
 },true);
})();
/* قاعدة البيانات المحلية (localStorage) - جداول مترابطة بالمعرفات */
const TABLES=['teams','players','sessions','drills','attendance','loads','testResults','assessments','matches','matchEvents','boards','plans','videos','progress','notifications','settings'];
let DB=JSON.parse(localStorage.getItem('fcp_db')||'null');
if(!DB){DB={};TABLES.forEach(t=>DB[t]=[]);DB.drills=DRILLS.map(d=>({...d,review:(d.steps||[]).length<10,custom:false}));DB.settings=[{id:'s',role:'head',pin:''}];save()}
TABLES.forEach(t=>{if(!DB[t])DB[t]=[]});
LESSONS.push(...LESSONS_MORE);
if(window.DEEP_LESSONS)LESSONS.forEach(x=>{const d=DEEP_LESSONS[x.t];if(d)Object.assign(x,d)});
/* إزالة اللاتينية من عناوين الواجهة والشروح (الاختصارات مثل UEFA تبقى) */
(function(){const REN=[['محفزات الضغط (Pressing Triggers)','محفزات الضغط'],['صائدو الأشباح','صائدو الأشباح']];
const fix=v=>{let s=String(v||'');for(const [x,y] of REN)s=s.split(x).join(y);return s.replace(/\s*\([A-Za-z][A-Za-z\s.&'-]*[A-Za-z]\)\s*/g,' ').replace(/\s{2,}/g,' ').trim()};
LESSONS.forEach(x=>{x.t=fix(x.t);(x.secs||[]).forEach(sc=>{sc[0]=fix(sc[0])});if(x.terms)x.terms=x.terms.map(t=>[fix(t[0]),fix(t[1])])});
[...DRILLS,...(window.DRILLS_MORE||[])].forEach(d=>{d.ar=fix(d.ar)});})();
(function(){let ch=0;[...DRILLS,...DRILLS_MORE].forEach(d=>{if(!DB.drills.some(x=>x.id===d.id)){DB.drills.push({...d,review:(d.steps||[]).length<10,custom:false});ch=1}});DB.drills.forEach(x=>{if(x.custom)return;const sd=[...DRILLS,...DRILLS_MORE].find(d=>d.id===x.id);if(!sd)return;const rv=(sd.steps||[]).length<10;if(x.review!==rv){x.review=rv;ch=1}const k=d=>JSON.stringify([d.ar,d.en,d.goal,d.setup,d.gear,d.players,d.space,d.steps,d.src,d.vid?d.vid.u:'']);if(k(x)!==k(sd)){Object.assign(x,sd);ch=1}});if(ch)save()})();
function save(){localStorage.setItem('fcp_db',JSON.stringify(DB))}
const by=(t,id)=>DB[t].find(x=>x.id===id);
const del=(t,id)=>{DB[t]=DB[t].filter(x=>x.id!==id);save()};
const age=b=>b?Math.floor((Date.now()-new Date(b))/31557600000):'';
const ag=id=>AGE_GROUPS.find(a=>a.id===id)||{name:'-'};
function toast(m){const d=document.createElement('div');d.textContent=m;d.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#000c;color:#fff;padding:10px 16px;border-radius:20px;z-index:50';document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
function modal(html){const m=document.createElement('div');m.className='modal';m.innerHTML='<div>'+html+'</div>';m.onclick=e=>{if(e.target===m)m.remove()};document.body.appendChild(m);postRender();return m}
function download(name,text,type='text/plain'){if(window.AndroidBridge){AndroidBridge.save(name,'\ufeff'+text,type+';charset=utf-8');return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:type+';charset=utf-8'}));a.download=name;a.click()}
window.prn=()=>{if(window.AndroidBridge)AndroidBridge.print();else window.print()};
const csv=rows=>rows.map(r=>r.map(c=>'"'+String(c==null?'':c).replace(/"/g,'""')+'"').join(',')).join('\n');
const opts=(arr,sel)=>arr.map(([v,l])=>`<option value="${esc(v)}"${v===sel?' selected':''}>${esc(l)}</option>`).join('');
const daysAgo=n=>new Date(Date.now()-n*864e5).toISOString().slice(0,10);
const daysAhead=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10);
/* الراوتر */
const ic=p=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const NAV=[['home',ic('<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>'),'الرئيسية'],['sessions',ic('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4a3 3 0 0 1 6 0"/><path d="M8 10h8M8 14h8M8 18h5"/>'),'الحصص'],['drills',ic('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>'),'التمارين'],['players',ic('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 14.5c3 .3 5 2.4 5 5.5"/>'),'اللاعبون'],['more',ic('<path d="M4 7h16M4 12h16M4 17h16"/>'),'المزيد']];
const V={};
function route(){
 const h=(location.hash||'#/home').slice(2).split('/');const r=h[0]||'home';
 if(r==='lesson'&&h[1]!=null){let n=parseInt(h[1],10);if(/^o\d+$/.test(h[1])){n=parseInt(h[1].slice(1),10);if(LALIAS[n]!==undefined){location.replace('#/lesson/'+LALIAS[n]);return}}else if(n>=LESSONS.length&&LALIAS[n]!==undefined){location.replace('#/lesson/'+LALIAS[n]);return}}
 if(!window.__fcpIntroDone && !fcpIntroSeen()){V.intro();return}
 $('#nav').innerHTML=NAV.map(n=>`<a href="#/${n[0]}" class="${n[0]===r?'on':''}"><span>${n[1]}</span>${n[2]}</a>`).join('');
 const f=V[r]||V.home;app.innerHTML='';f(h[1],h[2]);postRender();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
/* لوحة القيادة */
V.home=()=>{
 const P=DB.players.filter(p=>p.active!==false),S=DB.sessions.filter(s=>s.done),A=DB.attendance;
 const pres=A.filter(a=>a.status==='p').length,att=A.length?Math.round(pres/A.length*100)+'%':'لا سجلات';
 const next=DB.sessions.filter(s=>!s.done&&s.date>=today()).sort((a,b)=>a.date.localeCompare(b.date))[0];
 const wk=weekLoad();
 const done=DB.matches.filter(m=>m.gf!==''&&m.gf!=null);
 const alerts=[];
 DB.loads.filter(l=>l.pain&&l.pain>=6&&l.date>=daysAgo(7)).forEach(l=>alerts.push(`ألم مُبلَّغ ${l.pain}/10: ${esc((by('players',l.pid)||{}).name||'')} (${l.date}). تابع ولا تفسّر طبيا`));
 const ps=new Set(DB.loads.filter(l=>l.date>=daysAgo(3)&&l.fatigue>=8).map(l=>l.pid));ps.forEach(id=>alerts.push(`تعب مرتفع: ${esc((by('players',id)||{}).name||'')}`));
 if(A.length)P.filter(p=>!A.some(a=>a.pid===p.id&&a.date>=daysAgo(14))).forEach(p=>alerts.push('لا حضور مسجل منذ 14 يوما: '+esc(p.name)));
 const mx=Math.max(1,...wk.map(w=>w.v));
 const hasData=P.length>0||DB.sessions.length>0||DB.matches.length>0||A.length>0;
 app.innerHTML=`
 ${hasData?`<div class="card"><h3>مركز القيادة</h3><div class="grid">
 <div class="stat"><b>${cnt(S.length)}</b><i>حصص منفذة</i></div><div class="stat"><b>${cnt(P.length)}</b><i>لاعبون نشطون</i></div>
 <div class="stat"><b>${att}</b><i>نسبة الحضور</i></div><div class="stat"><b>${DB.drills.length}</b><i>تمارين مسجلة</i></div>
 <div class="stat"><b>${cnt(DB.plans.filter(p=>p.done).length)}</b><i>أهداف محققة</i></div><div class="stat"><b>${cnt(done.length)}</b><i>مباريات مسجلة</i></div></div></div>`
 :`<div class="card lv"><h3>ابدأ هنا</h3>
 <p>إدارة فريقك من أول حصة: تحضّر الحصص، تسجّل الحضور والحمل التدريبي، وتحلّل المباريات. الأرقام كلها بتظهر هنا بعد ما تضيف فريقك.</p>
 <label>اسم الفريق</label><input id="tn0" placeholder="مثال: فريق ٢٠٠٨">
 <label>الفئة العمرية</label><select id="ta0">${opts(AGE_GROUPS.map(a=>[a.id,a.name]))}</select>
 <div class="mut">لاعبون مسجلون حتى الآن: ${cnt(DB.players.length)} · حصص منفذة: ${cnt(DB.sessions.length)}</div>
 <button onclick="saveTeam0(this)">حفظ الفريق</button>
 <div class="mut" style="margin-top:8px">بعد حفظ الفريق تقدر تضيف لاعبين من «اللاعبين»، وبعدها تسجّل الحضور والحمل.</div></div>`}
 <div class="card"><h3>الحصة القادمة</h3>${next?`<div class="item"><div><b>${esc(next.title)}</b><div class="mut">${next.date} · ${next.dur} د · ${esc(ag(next.age).name)}</div></div><a class="btn sm" href="#/session/${next.id}">فتح</a></div>`:''}
 <div class="row"><a class="btn" href="#/builder">+ تصميم حصة</a><a class="btn sec" href="#/players">+ إضافة لاعب</a></div><a class="btn sec" style="display:block;text-align:center;margin-top:8px" href="#/matches">تحليل مباراة</a></div>
 <div class="card"><h3>الحمل التدريبي آخر 7 أيام</h3>${DB.loads.length?`<div class="bars" style="margin-bottom:20px">${wk.map(w=>`<div style="height:${w.v/mx*100}%"><span>${w.d}</span></div>`).join('')}</div><div class="mut">مجموع الأسبوع: ${wk.reduce((a,b)=>a+b.v,0)} وحدة (AU).</div>`:`<a class="btn sec" style="display:block;text-align:center" href="#/loads">طريقة الحساب</a>`}</div>
 <div class="card"><h3>تنبيهات مهمة</h3>${alerts.length?alerts.map(a=>`<div class="item">${a}</div>`).join(''):'<p class="mut">لا تنبيهات.</p>'}</div>
 <div class="card"><h3>آخر التمارين المستخدمة</h3>${recentDrills().map(d=>`<a class="item" style="color:inherit;text-decoration:none" href="#/drill/${d.id}"><span>${esc(d.ar)}</span><span class="tag">${CATS[d.cat]}</span></a>`).join('')||'<p class="mut">لم تستخدم تمارين في حصص بعد.</p>'}</div>
 <div class="card"><h3>جدول الأسبوع</h3>${DB.sessions.filter(s=>s.date>=today()&&s.date<=daysAhead(7)).sort((a,b)=>a.date.localeCompare(b.date)).map(s=>`<div class="item"><span>${s.date}</span><span>${esc(s.title)}</span></div>`).join('')||'<p class="mut">لا شيء مجدول.</p>'}</div>`};
function weekLoad(){const o=[];for(let i=6;i>=0;i--){const d=daysAgo(i);o.push({d:d.slice(5),v:DB.loads.filter(l=>l.date===d).reduce((a,l)=>a+(l.rpe*l.min||0),0)})}return o}
function recentDrills(){const ids=[];DB.sessions.slice().reverse().forEach(s=>(s.items||[]).forEach(i=>{if(!ids.includes(i.did))ids.push(i.did)}));return ids.slice(0,5).map(i=>by('drills',i)).filter(Boolean)}
/* اللاعبون والفرق */
V.players=()=>{
 const q=(sessionStorage.pq||'').toLowerCase(),tf=sessionStorage.pt||'';
 const L=DB.players.filter(p=>p.name.toLowerCase().includes(q)&&(!tf||p.team===tf));
 app.innerHTML=`<div class="card"><div class="row"><input id="pq" placeholder="بحث باسم اللاعب" value="${esc(q)}"><select id="pt" class="fit"><option value="">كل الفرق</option>${opts(DB.teams.map(t=>[t.id,t.name]),tf)}</select></div>
 <div class="row"><button onclick="playerForm()">+ لاعب</button><button class="sec" onclick="teamForm()">+ فريق</button><button class="sec" onclick="location.hash='#/attendance'">الحضور</button><button class="sec fit" onclick="exportPlayers()">تصدير ملف البيانات</button></div></div>
 <div class="card">${L.map(p=>`<a class="item" style="color:inherit;text-decoration:none" href="#/player/${p.id}"><div><b>${esc(p.name)}</b><div class="mut">${age(p.dob)||'?'} سنة · ${esc(p.pos||'')} · ${esc((by('teams',p.team)||{}).name||'بلا فريق')}</div></div><span class="mut">›</span></a>`).join('')||'<p class="mut">لا لاعبين. أضف أول لاعب.</p>'}</div>
 ${DB.players.length?'':`<div class="card"><h3>${FILL.positions.title}</h3>${FILL.positions.intro.map(x=>`<p class="mut">${x}</p>`).join('')}${FILL.positions.roles.map(r=>`<div class="item"><div><b>${r[0]}</b><div class="mut">${r[1]}</div></div></div>`).join('')}</div>`}
 <div class="card"><h3>الفرق</h3>${DB.teams.map(t=>`<div class="item"><span>${esc(t.name)} <span class="tag">${ag(t.age).name}</span></span><button class="sm red" onclick="if(confirm('حذف الفريق؟')){del('teams','${t.id}');route()}">حذف</button></div>`).join('')||'<p class="mut">لا فرق.</p>'}</div>
 <p class="mut">بيانات الأطفال محفوظة محليا على هذا الجهاز فقط ولا تُرفع لأي خادم.</p>`;
 $('#pq').oninput=e=>{sessionStorage.pq=e.target.value;V.players();const i=$('#pq');i.focus();i.setSelectionRange(99,99)};$('#pt').onchange=e=>{sessionStorage.pt=e.target.value;V.players()}};
window.saveTeam0=(b)=>{const n=(document.querySelector('#tn0').value||'').trim();const a=document.querySelector('#ta0').value;if(!n)return toast('اكتب اسم الفريق');DB.teams.push({id:uid('t'),name:n,age:a});save();route()};
window.teamForm=()=>{modal(`<h3>فريق جديد</h3><label>الاسم</label><input id="tn"><label>الفئة العمرية</label><select id="ta">${opts(AGE_GROUPS.map(a=>[a.id,a.name]))}</select><button onclick="if(!tn.value.trim())return toast('اكتب اسم الفريق');DB.teams.push({id:uid('t'),name:tn.value.trim(),age:ta.value});save();this.closest('.modal').remove();route()">حفظ</button>`)};
window.playerForm=(id)=>{const p=by('players',id)||{};modal(`<h3>${id?'تعديل':'إضافة'} لاعب</h3>
 <label>الاسم</label><input id="pn" value="${esc(p.name)}"><label>تاريخ الميلاد</label><input id="pd" type="date" value="${p.dob||''}">
 <label>الفريق</label><select id="ptm"><option value="">—</option>${opts(DB.teams.map(t=>[t.id,t.name]),p.team)}</select>
 <label>المركز</label><select id="pp"><option value="">—</option>${opts(POSITIONS.map(x=>[x,x]),p.pos)}</select>
 <label>القدم المفضلة</label><select id="pf">${opts([['يمين','يمين'],['يسار','يسار'],['الاثنتان','الاثنتان']],p.foot)}</select>
 <div class="row"><div><label>الطول سم</label><input id="ph" type="number" value="${p.h||''}"></div><div><label>الوزن كجم</label><input id="pw" type="number" value="${p.w||''}"></div></div>
 <label>تاريخ الانضمام</label><input id="pj" type="date" value="${p.join||today()}"><label>أهداف التحسين</label><textarea id="pg">${esc(p.goals)}</textarea>
 <button onclick="savePlayer('${id||''}',this)">حفظ</button>`)};
window.savePlayer=(id,b)=>{if(!pn.value.trim())return toast('الاسم مطلوب');const o={name:pn.value.trim(),dob:pd.value,team:ptm.value,pos:pp.value,foot:pf.value,h:ph.value,w:pw.value,join:pj.value,goals:pg.value,active:true};
 if(id)Object.assign(by('players',id),o);else DB.players.push({id:uid('p'),...o});save();b.closest('.modal').remove();route()};
window.exportPlayers=()=>download('players.csv',csv([['الاسم','العمر','الفريق','المركز','القدم','الطول','الوزن']].concat(DB.players.map(p=>[p.name,age(p.dob),(by('teams',p.team)||{}).name,p.pos,p.foot,p.h,p.w]))),'text/csv');
V.player=(id)=>{const p=by('players',id);if(!p){location.hash='#/players';return}
 const as=DB.assessments.filter(a=>a.pid===id).sort((a,b)=>a.date.localeCompare(b.date)),tr=DB.testResults.filter(t=>t.pid===id),at=DB.attendance.filter(a=>a.pid===id);
 const pr=at.length?Math.round(at.filter(a=>a.status==='p').length/at.length*100)+'%':'لا سجلات';
 const ats=at.slice().sort((a,b)=>a.date.localeCompare(b.date)),ac={p:0,a:0,e:0};ats.forEach(x=>ac[x.status]=(ac[x.status]||0)+1);let stk=0;for(let i=ats.length-1;i>=0&&ats[i].status==='p';i--)stk++;
 const attCard=ats.length?`<div class="card"><h3>إحصاءات الحضور</h3><div style="display:flex;gap:8px">${[['نسبة الحضور',pr],['حاضر',ac.p],['غائب',ac.a],['بعذر',ac.e]].map(x=>`<div class="stat" style="flex:1"><b>${typeof x[1]==='number'?cnt(x[1]):x[1]}</b><i>${x[0]}</i></div>`).join('')}</div><div style="display:flex;align-items:center;gap:5px;margin-top:10px"><span class="mut" style="font-size:14px">آخر ${Math.min(8,ats.length)} تسجيلات:</span>${ats.slice(-8).map(x=>`<span title="${x.date}" style="width:12px;height:12px;border-radius:50%;display:inline-block;background:${x.status==='p'?'var(--gr)':x.status==='a'?'var(--rd)':'var(--mut)'}"></span>`).join('')}${stk>1?`<span class="mut" style="font-size:14px;margin-inline-start:6px">سلسلة حضور متتالية: ${stk}</span>`:''}</div><p class="mut" style="font-size:11px">النسبة محسوبة على أيام التسجيل فقط (تسجيل يدوي من شاشة الحضور).</p></div>`:'';
 const last=as[as.length-1],first=as[0];
 const avg=(a,k)=>{const v=Object.entries(a.s).filter(([c])=>ASSESS[k].c.some(x=>x[0]===c)).map(e=>+e[1]);return v.length?toAr((v.reduce((x,y)=>x+y)/v.length).toFixed(1)):'لا تقييم'};
 const charts=as.length>1?`<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">`+Object.keys(ASSESS).map(k=>{const pts=as.map((a,i)=>{const v=+avg(a,k);return isNaN(v)?null:[as.length>1?100-i/(as.length-1)*100:50,24-(v-1)/4*20]}).filter(Boolean);if(pts.length<2)return '';const d=pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');const lst=pts[pts.length-1];return `<div style="background:var(--bg2);border-radius:8px;padding:6px"><div style="font-size:11px;color:var(--mut)">${ASSESS[k].n}</div><svg viewBox="0 0 100 26" style="width:100%;height:34px" preserveAspectRatio="none">${[1,2,3,4,5].map(v=>`<line x1="0" y1="${24-(v-1)/4*20}" x2="100" y2="${24-(v-1)/4*20}" stroke="#5b636b" stroke-width="0.4"/>`).join('')}<polyline points="${d}" fill="none" stroke="var(--or)" stroke-width="1.6"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="var(--gold)"/>`).join('')}</svg><div style="font-size:14px;color:var(--mut)">1 — 5 · آخر: ${((24-lst[1])/5+1).toFixed(1)}</div></div>`}).join('')+`</div>`:'';
 app.innerHTML=`<div class="card"><h2 style="margin:0">${esc(p.name)}</h2><div class="mut">${age(p.dob)||'?'} سنة · ${esc(p.pos||'')} · قدم ${esc(p.foot||'')} · ${p.h?p.h+'سم':''} ${p.w?p.w+'كجم':''}</div><div class="mut">الحضور: ${pr} · انضم ${p.join||''}</div>
 <div class="row"><button onclick="playerForm('${id}')">تعديل</button><button class="sec" onclick="assessForm('${id}')">تقييم جديد</button><button class="sec" onclick="loadForm('${id}')">حمل/حالة</button><button class="red fit" onclick="if(confirm('حذف اللاعب وبياناته؟')){['attendance','assessments','testResults','loads'].forEach(t=>DB[t]=DB[t].filter(a=>a.pid!=='${id}'));del('players','${id}');location.hash='#/players'}">حذف</button></div></div>${attCard}
 <div class="card"><h3>أهداف التحسين</h3><p>${esc(p.goals)||'<span class="mut">لم تحدد</span>'}</p></div>
 <div class="card"><h3>تطور التقييمات (${as.length})</h3>${as.length?`<table style="width:100%;font-size:14px"><tr><th></th>${as.map(a=>`<th>${a.date.slice(5)}</th>`).join('')}</tr>${Object.keys(ASSESS).map(k=>`<tr><td>${ASSESS[k].n}</td>${as.map(a=>`<td style="text-align:center">${avg(a,k)}</td>`).join('')}</tr>`).join('')}</table>${charts}${as.length>1?'<p class="mut">التغير بين أول وآخر تقييم: '+Object.keys(ASSESS).map(k=>{const d=(avg(last,k)-avg(first,k));return ASSESS[k].n+' '+(isNaN(d)?'—':(d>0?'+':'')+d.toFixed(1))}).join(' · ')+'</p>':''}<p class="mut">آخر ملاحظة: ${esc(last.note||'—')}</p>`:'<p class="mut">لا تقييمات.</p>'}</div>
 <div class="card"><h3>نتائج الاختبارات</h3>${tr.sort((a,b)=>b.date.localeCompare(a.date)).map(t=>`<div class="item"><span>${esc((TESTS.find(x=>x.id===t.tid)||{}).ar)} · ${t.date}</span><b>${t.val} ${(TESTS.find(x=>x.id===t.tid)||{}).unit||''}</b></div>`).join('')||'<p class="mut">لا نتائج.</p>'}</div>
 <div class="card"><h3>سجل الحمل والحالة</h3>${DB.loads.filter(l=>l.pid===id).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,10).map(l=>`<div class="item"><span>${l.date} · ${l.min}د · RPE ${l.rpe}</span><span>sRPE ${l.rpe*l.min} · نوم ${l.sleep||'-'}س · تعب ${l.fatigue||'-'} · ألم ${l.pain||0}</span></div>`).join('')||'<p class="mut">لا سجلات.</p>'}</div>`};
window.assessForm=id=>{const p=by('players',id);let h=`<h3>تقييم ${esc(p.name)}</h3><div class="warn">كل مستوى له وصف. اختر المستوى الذي يطابق ما رأيته فعلا في أداء اللاعب.</div><label>التاريخ</label><input id="ad" type="date" value="${today()}">`;
 for(const k in ASSESS){h+=`<h3 style="margin-top:10px">${ASSESS[k].n}</h3>`;ASSESS[k].c.forEach(c=>{h+=`<label>${c[1]} <span class="mut">${c[2]}</span></label><select id="as_${c[0]}"><option value="">لم يُقيَّم</option>${[1,2,3,4,5].map(n=>`<option value="${n}">${n} — ${RUBRIC[n]}</option>`).join('')}</select>`})}
 h+=`<label>ملاحظات</label><textarea id="an"></textarea><button onclick="saveAssess('${id}',this)">حفظ</button>`;modal(h)};
window.saveAssess=(id,b)=>{const s={};for(const k in ASSESS)ASSESS[k].c.forEach(c=>{const v=document.getElementById('as_'+c[0]).value;if(v)s[c[0]]=v});if(!Object.keys(s).length)return toast('قيّم معيارا واحدا على الأقل');DB.assessments.push({id:uid('a'),pid:id,date:ad.value,s,note:an.value});save();b.closest('.modal').remove();route()};
window.loadForm=(id)=>{modal(`<h3>حمل وحالة اللاعب</h3><div class="warn">حمل الحصة (sRPE) = مقياس الجهد (RPE من 0 إلى 10) × مدة الحصة بالدقائق. يعبّر عن الحمل الداخلي المُدرَك فقط ولا يشخّص طبيا.</div><label>التاريخ</label><input id="ld" type="date" value="${today()}"><div class="row"><div><label>المدة (د)</label><input id="lm" type="number" value="60"></div><div><label>RPE (0-10)</label><input id="lr" type="number" min="0" max="10"></div></div>
 <div class="row"><div><label>النوم (ساعات)</label><input id="ls" type="number" step=".5"></div><div><label>التعب (1-10)</label><input id="lf" type="number" min="1" max="10"></div><div><label>ألم (0-10)</label><input id="lp" type="number" min="0" max="10"></div></div><label>موضع الألم / ملاحظة</label><input id="ln"><button onclick="if(lr.value===''||!lm.value)return toast('المدة وRPE مطلوبان');DB.loads.push({id:uid('l'),pid:'${id}',date:ld.value,min:+lm.value,rpe:+lr.value,sleep:ls.value,fatigue:+lf.value,pain:+lp.value,note:ln.value});save();this.closest('.modal').remove();route()">حفظ</button>`)};
V.attendance=()=>{const d=sessionStorage.ad||today(),tf=sessionStorage.at||'';const P=DB.players.filter(p=>!tf||p.team===tf);
const ids={};P.forEach(p=>ids[p.id]=1);const cut=today(-30);const R=DB.attendance.filter(a=>ids[a.pid]&&a.date>=cut),rp=R.filter(a=>a.status==='p').length,pct=R.length?Math.round(rp/R.length*100)+'%':'لا سجلات';const T=DB.attendance.filter(a=>ids[a.pid]&&a.date===d),tc={p:0,a:0,e:0};T.forEach(x=>tc[x.status]=(tc[x.status]||0)+1);
const stat=`<div style="display:flex;gap:8px;margin:8px 0">${(!tc.p&&!tc.a&&!tc.e&&!R.length)?'<p class="mut" style="margin:8px 0">لم تسجّل حضور اليوم بعد. اضغط حاضر أو غائب جنب كل لاعب.</p>':[[pct,'الشهر'],[cnt(tc.p),'حاضر'],[cnt(tc.a),'غائب'],[cnt(tc.e),'بعذر']].map(x=>`<div class="stat" style="flex:1"><b>${x[0]}</b><i>${x[1]}</i></div>`).join('')}</div>`;
 if(!DB.players.length){app.innerHTML=`<div class="empty"><div class="card lv"><h3>ابدأ هنا</h3><p>لم تُضف لاعبين بعد. أضف اللاعبين أولا، ثم سجّل الحضور بضغطة.</p><button onclick="teamForm()">أضف لاعبين</button></div></div>`;return}
 app.innerHTML=`<div class="card"><h3>تسجيل الحضور</h3><div class="row"><input type="date" id="adt" value="${d}"><select id="atm"><option value="">كل الفرق</option>${opts(DB.teams.map(t=>[t.id,t.name]),tf)}</select></div>${stat}${P.map(p=>{const a=DB.attendance.find(x=>x.pid===p.id&&x.date===d);return`<div class="item"><span>${esc(p.name)}</span><span><button class="sm ${a&&a.status==='p'?'':'sec'}" onclick="mark('${p.id}','${d}','p')">حاضر</button> <button class="sm ${a&&a.status==='a'?'red':'sec'}" onclick="mark('${p.id}','${d}','a')">غائب</button> <button class="sm ${a&&a.status==='e'?'':'sec'}" onclick="mark('${p.id}','${d}','e')">عذر</button></span></div>`}).join('')||'<p class="mut">لا لاعبين.</p>'}</div>`;
 $('#adt').onchange=e=>{sessionStorage.ad=e.target.value;V.attendance()};$('#atm').onchange=e=>{sessionStorage.at=e.target.value;V.attendance()}};
window.mark=(pid,d,st)=>{DB.attendance=DB.attendance.filter(a=>!(a.pid===pid&&a.date===d));DB.attendance.push({id:uid('at'),pid,date:d,status:st});save();V.attendance()};
/* مكتبة التمارين */
V.drills=()=>{const f=JSON.parse(sessionStorage.df||'{}');
 const L=DB.drills.filter(d=>(!f.q||(d.ar+d.en+d.goal).toLowerCase().includes(f.q.toLowerCase()))&&(!f.c||d.cat===f.c)&&(!f.a||d.ages.includes(f.a)));
 app.innerHTML=`<div class="card"><input id="dq" placeholder="بحث" value="${esc(f.q||'')}"><div class="row"><select id="dc"><option value="">كل التصنيفات</option>${opts(Object.entries(CATS),f.c)}</select><select id="da"><option value="">كل الأعمار</option>${opts(AGE_GROUPS.map(a=>[a.id,a.name]),f.a)}</select></div><div class="row"><button onclick="drillForm()">+ تمرين</button><span class="mut fit">${L.length} تمرين</span></div></div>
 <div class="card">${L.map(d=>`<a class="item" style="color:inherit;text-decoration:none" href="#/drill/${d.id}"><div><b>${esc(d.ar)}</b><div class="mut">${d.min} د · ${esc(d.players)} لاعب</div></div><span><span class="tag">${CATS[d.cat]}</span></span></a>`).join('')||'<p class="mut">لا نتائج.</p>'}</div>`;
 const up=()=>{sessionStorage.df=JSON.stringify({q:$('#dq').value,c:$('#dc').value,a:$('#da').value})};$('#dq').oninput=()=>{up();V.drills();const i=$('#dq');i.focus();i.setSelectionRange(99,99)};$('#dc').onchange=()=>{up();V.drills()};$('#da').onchange=()=>{up();V.drills()}};
V.drill=id=>{const d=by('drills',id);if(!d){location.hash='#/drills';return}setTimeout(()=>{window.mountAnim&&mountAnim(d,'anim_box')},0);const li=a=>'<ul>'+(a||[]).map(x=>`<li>${esc(x)}</li>`).join('')+'</ul>';
 app.innerHTML=`<div class="card"><h2 style="margin:0">${esc(d.ar)}</h2><p><span class="tag">${CATS[d.cat]}</span><span class="tag">${esc(d.level)}</span>${d.ages.map(a=>`<span class="tag">${ag(a).name}</span>`).join('')}</p>
 <div class="row"><button onclick="drillForm('${id}')">تعديل</button><button class="sec" onclick="drillForm('${id}',1)">نسخ</button><button class="red fit" onclick="if(confirm('حذف؟')){del('drills','${id}');location.hash='#/drills'}">حذف</button></div></div>
 <div class="card"><h3>الهدف</h3>${esc(d.goal)}<div class="mut">أهداف فرعية: ${esc((d.sub||[]).join('، '))}</div></div>
 <div class="card grid"><div class="stat"><i>العدد</i><b style="font-size:20px">${esc(d.players)}</b></div><div class="stat"><i>المساحة (م)</i><b style="font-size:20px">${esc(d.space)}</b></div><div class="stat"><i>الزمن</i><b style="font-size:20px">${d.min} د</b></div><div class="stat"><i>المجموعات/الراحة</i><b style="font-size:${((String(d.sets||'')+' / '+String(d.rest||'')).length>14)?'14px':'20px'};line-height:1.6">${esc(d.sets)} / ${esc(d.rest)}</b></div></div>
 <div class="card"><h3>الأدوات والتنظيم</h3>${esc(d.gear)}<br>${esc(d.setup)}</div>
 <div class="card"><h3>عرض متحرك للتمرين</h3><div id="anim_box"></div><h3>خطوات التنفيذ</h3><p class="mut" style="font-size:11px">الرسمة أعلى الصفحة تخطيطية، يرسمها التطبيق من بيانات التمرين نفسها: المساحة وعدد اللاعبين وعدد الأقماع (برتقالي = مهاجم، أحمر = مدافع، ذهبي = حارس). ليست تصويرا حقيقيا.</p><ol style="padding-inline-start:18px">${(d.steps||[]).map((x,k)=>`<li style="margin-bottom:14px">${window.stepArt?stepArt(d,k):''}<div style="margin-top:6px">${esc(x)}</div></li>`).join('')}</ol>${d.vid?`<div class="card" style="margin-top:12px"><h3>فيديو التمرين</h3><a href="${esc(d.vid.u)}" target="_blank" rel="noopener" style="color:var(--or);word-break:break-all">${esc(d.vid.t)}</a><div class="mut" style="margin-top:4px">${esc(d.vid.c)}</div><div class="mut" style="margin-top:6px">الفيديو خارجي، يفتح بإنترنت</div></div>`:''}<h3>دور المدرب</h3>${esc(d.coach)}<h3>النقاط التعليمية</h3>${li(d.points)}<h3>الأخطاء الشائعة</h3>${li(d.errors)}<h3>طرق التصحيح</h3>${li(d.fix)}</div>
 <div class="card"><h3>التدرج</h3><b>أسهل:</b>${li(d.easy)}<b>أصعب:</b>${li(d.hard)}<h3>قياس النجاح</h3>${esc(d.success)}<h3>الحمل المتوقع</h3>${esc(d.load)}<h3>احتياطات السلامة</h3>${li(d.safety)}</div>${d.src?`<div class="card"><h3>المصدر</h3><div class="mut">${esc(d.src)}</div></div>`:(d.source?'':`<div class="card"><h3>المصدر</h3><div class="mut">بلا مصدر</div></div>`)}`};
let DFROM='';
window.drillForm=(id,copy)=>{const d=by('drills',id)||{};DFROM=copy?id:'';const L=a=>(a||[]).join('\n');
 modal(`<h3>${id&&!copy?'تعديل':'تمرين جديد'}</h3><label>الاسم العربي</label><input id="f_ar" value="${esc(d.ar)}"><label style="display:none">الاسم الإنجليزي</label><input id="f_en" style="display:none" value="${esc(d.en)}"><label>التصنيف</label><select id="f_cat">${opts(Object.entries(CATS),d.cat)}</select><label>القسم داخل الحصة</label><select id="f_sec">${opts(Object.entries(SECTIONS),d.sec)}</select>
 <label>الأعمار (اختيار متعدد)</label><select id="f_ages" multiple size="5">${AGE_GROUPS.map(a=>`<option value="${a.id}"${(d.ages||[]).includes(a.id)?' selected':''}>${a.name}</option>`).join('')}</select>
 <label>الهدف</label><input id="f_goal" value="${esc(d.goal)}"><div class="row"><div><label>العدد</label><input id="f_pl" value="${esc(d.players)}"></div><div><label>المساحة (م)</label><input id="f_sp" value="${esc(d.space)}"></div><div><label>الزمن (د)</label><input id="f_min" type="number" value="${d.min||10}"></div></div>
 <label>الأدوات</label><input id="f_gear" value="${esc(d.gear)}"><label>التنظيم</label><textarea id="f_setup">${esc(d.setup)}</textarea><label>الخطوات (سطر لكل خطوة)</label><textarea id="f_steps">${esc(L(d.steps))}</textarea><label>النقاط التعليمية</label><textarea id="f_pts">${esc(L(d.points))}</textarea><label>الأخطاء</label><textarea id="f_err">${esc(L(d.errors))}</textarea><label>التسهيل</label><textarea id="f_easy">${esc(L(d.easy))}</textarea><label>التصعيب</label><textarea id="f_hard">${esc(L(d.hard))}</textarea><label>قياس النجاح</label><input id="f_suc" value="${esc(d.success)}"><label>السلامة</label><textarea id="f_saf">${esc(L(d.safety))}</textarea>
 <button onclick="saveDrill('${copy?'':id||''}',this)">حفظ</button>`)};
window.saveDrill=(id,b)=>{const s=x=>x.value.split('\n').map(y=>y.trim()).filter(Boolean);if(!f_ar.value.trim())return toast('الاسم مطلوب');const ages=[...f_ages.selectedOptions].map(o=>o.value);if(!ages.length)return toast('اختر فئة عمرية');
 const o={ar:f_ar.value,en:f_en.value,cat:f_cat.value,sec:f_sec.value,ages,goal:f_goal.value,players:f_pl.value,space:f_sp.value,min:+f_min.value||10,gear:f_gear.value,setup:f_setup.value,steps:s(f_steps),points:s(f_pts),errors:s(f_err),easy:s(f_easy),hard:s(f_hard),success:f_suc.value,safety:s(f_saf),custom:true};
 if(id){const cur=by('drills',id)||{};Object.assign(cur,o);if(!cur.src&&!cur.source)cur.source='user'}else{const base=by('drills',DFROM)||{};DB.drills.push({sub:[],level:'متوسط',sets:'',rest:'',coach:'',fix:[],load:'',...base,...o,id:uid('d'),review:false,source:'user'})}save();b.closest('.modal').remove();route()};
/* مصمم الحصص */
let CUR=null;
V.builder=()=>{
 app.innerHTML=`<div class="card"><h3>مصمم الحصص</h3><div class="row"><div><label>الفئة العمرية</label><select id="b_a">${opts(AGE_GROUPS.map(a=>[a.id,a.name]),'a10')}</select></div><div><label>عدد اللاعبين</label><input id="b_n" type="number" value="12"></div></div>
 <div class="row"><div><label>الهدف الأساسي</label><select id="b_g">${opts([['tech','فني'],['tac','تكتيكي'],['phys','بدني'],['num','مواقف عددية'],['fun','ألعاب تعليمية']])}</select></div><div><label>مدة الحصة (د)</label><input id="b_d" type="number" value="60"></div></div>
 <div class="row"><div><label>مساحة الملعب</label><input id="b_s" placeholder="مثال 30×40"></div><div><label>مرحلة الموسم</label><select id="b_p">${opts([['prep','إعداد'],['comp','منافسات'],['trans','انتقال']])}</select></div></div>
 <label>أهداف فرعية / حالة اللاعبين</label><input id="b_x"><button onclick="genSession()">توليد حصة</button> <span class="mut">يُختار من مكتبتك فقط ولا تُفرض مباراة.</span></div><div id="bout"></div>`};
window.genSession=()=>{const a=$('#b_a').value,g=$('#b_g').value,D=+$('#b_d').value||60;if(D<20)return toast('أقل مدة 20 دقيقة');
 const pool=f=>DB.drills.filter(d=>d.ages.includes(a)&&f(d));const used=new Set();
 const take=f=>{const p=pool(f).filter(d=>!used.has(d.id));const x=p.length?p[Math.floor(Math.random()*p.length)]:null;if(x)used.add(x.id);return x};
 const items=[];const wd=take(d=>d.sec==='warm');if(wd)items.push({sec:'warm',did:wd.id});
 const m1=take(d=>(d.cat===g||d.sec===g)&&d.sec!=='warm'&&d.sec!=='close');if(m1)items.push({sec:m1.sec,did:m1.id});
 const m2=take(d=>(d.cat===g||d.sec===g||d.sec==='tech')&&d.sec!=='warm'&&d.sec!=='close');if(m2)items.push({sec:m2.sec,did:m2.id});
 if(a!=='a3'&&g!=='phys'){const cl=take(d=>d.sec==='close');if(cl)items.push({sec:'close',did:cl.id})}
 if(!items.length)return toast('لا تمارين مناسبة لهذه الفئة في المكتبة. أضف تمارين.');
 const w={warm:.15,tech:.3,tac:.3,phys:.25,close:.25};const tot=items.reduce((s,i)=>s+w[i.sec],0);let left=D;items.forEach((i,k)=>{i.min=k===items.length-1?left:Math.round(D*w[i.sec]/tot);left-=i.min});
 CUR={id:uid('s'),title:`حصة ${CATS[g]||g} — ${ag(a).name}`,age:a,n:$('#b_n').value,goal:g,dur:D,space:$('#b_s').value,phase:$('#b_p').value,note:$('#b_x').value,date:today(),items,done:false};renderSess()};
function renderSess(){const S=CUR,tot=S.items.reduce((a,i)=>a+(+i.min||0),0),ok=tot===S.dur;
 const h=`<div class="card"><input value="${esc(S.title)}" onchange="CUR.title=this.value"><div class="row"><div><label>التاريخ</label><input type="date" value="${S.date}" onchange="CUR.date=this.value"></div><div><label>المدة الكلية (د)</label><input type="number" value="${S.dur}" onchange="CUR.dur=+this.value;renderSess()"></div></div>
 <div class="${ok?'mut':'warn'}">مجموع الأزمنة: ${tot} د من ${S.dur} د ${ok?' ':'— لا يساوي مدة الحصة. عدّل الأزمنة قبل الحفظ.'}</div>
 ${S.items.map((i,k)=>{const d=by('drills',i.did)||{ar:'(محذوف)',steps:[]};return`<div class="card" style="background:var(--bg2)"><b>${SECTIONS[i.sec]||i.sec}: ${esc(d.ar)}</b><div class="mut">${esc(d.goal||'')} · راحة: ${esc(d.rest||'-')} · ${esc(d.sets||'')}</div><div class="row"><input type="number" style="max-width:80px" value="${i.min}" onchange="CUR.items[${k}].min=+this.value;renderSess()"><span class="fit mut">دقيقة</span><button class="sm sec fit" onclick="mv(${k},-1)">▲</button><button class="sm sec fit" onclick="mv(${k},1)">▼</button><button class="sm sec fit" onclick="swap(${k})">استبدال</button><button class="sm red fit" onclick="CUR.items.splice(${k},1);renderSess()"><span data-mdm-ic="x"></span></button></div><div class="mut">تعليمات: ${esc(d.coach||'')}</div></div>`}).join('')}
 <button class="sec noprint" onclick="addItem()">+ تمرين</button></div>
 <div class="row noprint"><button onclick="saveSess()">حفظ الحصة</button><button class="sec" onclick="prn()">PDF / طباعة</button></div>`;
 const t=$('#bout');(t||app).innerHTML=h}
window.mv=(k,d)=>{const a=CUR.items;if(k+d<0||k+d>=a.length)return;[a[k],a[k+d]]=[a[k+d],a[k]];renderSess()};
window.swap=k=>{const i=CUR.items[k];const L=DB.drills.filter(d=>d.ages.includes(CUR.age)&&d.id!==i.did);const m=modal(`<h3>استبدال</h3>${L.map(d=>`<div class="item"><span>${esc(d.ar)} <span class="tag">${CATS[d.cat]}</span></span><button class="sm" data-d="${d.id}">اختيار</button></div>`).join('')||'<p>لا بدائل.</p>'}`);m.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{i.did=b.dataset.d;m.remove();renderSess()})};
window.addItem=()=>{const L=DB.drills.filter(d=>d.ages.includes(CUR.age));const m=modal(`<h3>إضافة تمرين</h3>${L.map(d=>`<div class="item"><span>${esc(d.ar)}</span><button class="sm" data-d="${d.id}">إضافة</button></div>`).join('')}`);m.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=by('drills',b.dataset.d);CUR.items.push({sec:d.sec,did:d.id,min:d.min});m.remove();renderSess()})};
window.saveSess=()=>{const tot=CUR.items.reduce((a,i)=>a+(+i.min||0),0);if(tot!==CUR.dur)return toast('مجموع الأزمنة يجب أن يساوي '+CUR.dur);const i=DB.sessions.findIndex(s=>s.id===CUR.id);if(i>=0)DB.sessions[i]=CUR;else DB.sessions.push(CUR);save();toast('تم الحفظ');location.hash='#/session/'+CUR.id};
V.sessions=()=>{app.innerHTML=`<div class="card"><a class="btn" href="#/builder">+ حصة جديدة</a></div><div class="card"><h3>${FILL.sessions.title}</h3>${FILL.sessions.intro.map(x=>`<p>${x}</p>`).join('')}${FILL.sessions.plans.map(pl=>`<div class="item" style="display:block"><b>${pl.t}</b>${pl.rows.map(r=>`<div class="mut">${r[0]}: ${r[1]}</div>`).join('')}</div>`).join('')}<a class="btn" href="#/builder">ابنِ حصتك الآن</a></div><div class="card"><h3>الحصص المحفوظة</h3>${DB.sessions.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(s=>`<a class="item" style="color:inherit;text-decoration:none" href="#/session/${s.id}"><div><b>${esc(s.title)}</b><div class="mut">${s.date} · ${s.dur} د</div></div><span class="tag">${s.done?'منفذة':'مجدولة'}</span></a>`).join('')||'<p class="mut">لا حصص محفوظة.</p>'}</div>`};
V.session=id=>{const s=by('sessions',id);if(!s){location.hash='#/sessions';return}CUR=JSON.parse(JSON.stringify(s));
 app.innerHTML=`<div id="bout"></div><div class="card noprint"><div class="row"><button onclick="runSess('${id}')">▶ عرض أثناء التدريب</button><button class="sec" onclick="dupSess('${id}')">نسخ</button><button class="sec" onclick="similar('${id}')">حصة مشابهة</button></div><div class="row"><button class="sec" onclick="doneSess('${id}')">تم التنفيذ + تسجيل الحمل</button><button class="red fit" onclick="if(confirm('حذف؟')){del('sessions','${id}');location.hash='#/sessions'}">حذف</button></div></div>`;renderSess()};
window.dupSess=id=>{const s=JSON.parse(JSON.stringify(by('sessions',id)));s.id=uid('s');s.title+=' (نسخة)';s.done=false;DB.sessions.push(s);save();location.hash='#/session/'+s.id};
window.genFrom=s=>{location.hash='#/builder';setTimeout(()=>{$('#b_a').value=s.age;$('#b_n').value=s.n;$('#b_g').value=s.goal;$('#b_d').value=s.dur;genSession()},60)};
window.similar=id=>genFrom(by('sessions',id));
window.doneSess=id=>{const s=by('sessions',id);const m=modal(`<h3>تنفيذ الحصة</h3><label>مقياس الجهد الجماعي (RPE من 0 إلى 10)</label><input id="r_r" type="number" min="0" max="10"><p class="mut">يُسجَّل الحمل sRPE = RPE × ${s.dur} د لكل لاعب حاضر في تاريخ الحصة (من سجل الحضور). عدّل الأفراد من ملف اللاعب.</p><button id="ok">حفظ</button>`);m.querySelector('#ok').onclick=()=>{const r=m.querySelector('#r_r').value;if(r==='')return toast('أدخل RPE');DB.attendance.filter(a=>a.date===s.date&&a.status==='p').forEach(a=>DB.loads.push({id:uid('l'),pid:a.pid,date:s.date,min:s.dur,rpe:+r,sid:id}));s.done=true;save();m.remove();toast('تم');route()}};
window.runSess=id=>{const s=by('sessions',id);let k=0,t=0,tm;const m=document.createElement('div');m.className='modal';m.style.alignItems='stretch';document.body.appendChild(m);
 const fmt=()=>{const rem=Math.max(s.items[k].min*60-t,0);return String(Math.floor(rem/60)).padStart(2,'0')+':'+String(rem%60).padStart(2,'0')};
 const draw=()=>{const i=s.items[k],d=by('drills',i.did)||{};m.innerHTML=`<div style="border-radius:0;max-height:none"><div class="mut">${k+1}/${s.items.length} · ${SECTIONS[i.sec]}</div><h2>${esc(d.ar)}</h2><div class="big">${fmt()}</div><div class="card"><b>التنظيم</b><br>${esc(d.setup||'')}<ol style="padding-inline-start:18px">${(d.steps||[]).map((x,q)=>`<li style="margin-bottom:12px">${window.stepArt?stepArt(d,q):''}<div style="margin-top:5px">${esc(x)}</div></li>`).join('')}</ol><b>انتبه:</b> ${esc((d.points||[]).join('، '))}</div><div class="row"><button class="sec" id="pv">السابق</button><button id="nx">التالي</button><button class="red" id="xx">إغلاق</button></div></div>`;
 m.querySelector('#pv').onclick=()=>{if(k>0){k--;t=0;draw()}};m.querySelector('#nx').onclick=()=>{if(k<s.items.length-1){k++;t=0;draw()}else{clearInterval(tm);m.remove()}};m.querySelector('#xx').onclick=()=>{clearInterval(tm);m.remove()}};
 draw();tm=setInterval(()=>{t++;const b=m.querySelector('.big');if(b)b.textContent=fmt()},1000)};
/* اللوحة التكتيكية */
const PITCH={f:[105,68,'ملعب كامل'],h:[52.5,68,'نصف ملعب'],t:[35,68,'ثلث ملعب'],p5:[40,25,'5 ضد 5'],p7:[60,40,'7 ضد 7'],p9:[80,50,'9 ضد 9'],p11:[105,68,'11 ضد 11']};
let BD=null,TOOL='move',DR=null;
V.board=()=>{if(!BD)BD={id:uid('b'),name:'لوحة جديدة',pitch:'f',frames:[{objs:[],lines:[]}],fi:0};
 app.innerHTML=`<div class="card"><div class="row"><select id="bp" class="fit">${opts(Object.entries(PITCH).map(([k,v])=>[k,v[2]]),BD.pitch)}</select><input id="bn" value="${esc(BD.name)}"></div>
 <div class="tabs" id="tools">${[['move','تحريك'],['pa','+ فريق أ'],['pb','+ فريق ب'],['ball','+ كرة'],['run','مسار جري'],['pass','تمريرة'],['shot','تسديدة'],['zone','منطقة ضغط'],['text','نص'],['erase','حذف']].map(t=>`<button class="sm ${TOOL===t[0]?'':'sec'}" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
 <canvas id="cv"></canvas>
 <div class="row" style="margin-top:8px"><button class="sm sec" id="pf">◀</button><b class="fit" id="fl"></b><button class="sm sec" id="nf">▶</button><button class="sm sec" id="af">+ مرحلة</button><button class="sm" id="pl">▶ تشغيل</button></div>
 <div class="row"><button id="sv">حفظ</button><button class="sec" id="ex">تصدير PNG</button><button class="sec" id="nw">جديدة</button></div></div>
 <div class="card"><label>ربط اللوحة بتمرين</label><select id="blk"><option value="">—</option>${opts(DB.drills.map(d=>[d.ar,d.ar]),BD.link)}</select></div>
 <div class="card"><h3>اللوحات المحفوظة</h3>${DB.boards.map(b=>`<div class="item"><span>${esc(b.name)} <span class="tag">${PITCH[b.pitch][2]}</span> ${b.link?'<span class="tag">'+esc(b.link)+'</span>':''}</span><span><button class="sm" onclick="BD=JSON.parse(JSON.stringify(by('boards','${b.id}')));route()">فتح</button> <button class="sm red" onclick="del('boards','${b.id}');route()">حذف</button></span></div>`).join('')||'<p class="mut">لا لوحات.</p>'}</div>`;
 const cv=$('#cv');const [W,H]=PITCH[BD.pitch];const S=6;cv.width=W*S+40;cv.height=H*S+40;
 const F=()=>BD.frames[BD.fi];const px=x=>20+x*S,py=y=>20+y*S;
 function draw(fr){const c=cv.getContext('2d');c.setLineDash([]);c.globalAlpha=1;c.textAlign='start';c.clearRect(0,0,cv.width,cv.height);c.fillStyle='#1f2328';c.fillRect(0,0,cv.width,cv.height);
 for(let i=0;i<10;i++){c.fillStyle=i%2?'#262b31':'#1f2328';c.fillRect(20+i*W*S/10,20,W*S/10,H*S)}
 c.strokeStyle='#ffffffcc';c.lineWidth=2;c.strokeRect(20,20,W*S,H*S);
 if(BD.pitch==='f'||BD.pitch==='p11'){c.beginPath();c.moveTo(20+W*S/2,20);c.lineTo(20+W*S/2,20+H*S);c.stroke();c.beginPath();c.arc(20+W*S/2,20+H*S/2,9.15*S,0,7);c.stroke();[0,1].forEach(s=>{const x=s?20+W*S-16.5*S:20;c.strokeRect(x,20+H*S/2-20.15*S,16.5*S,40.3*S);const x2=s?20+W*S-5.5*S:20;c.strokeRect(x2,20+H*S/2-9.16*S,5.5*S,18.32*S)})}
 else if(BD.pitch==='h'||BD.pitch==='t'){c.strokeRect(20+W*S-16.5*S,20+H*S/2-20.15*S,16.5*S,40.3*S);c.strokeRect(20+W*S-5.5*S,20+H*S/2-9.16*S,5.5*S,18.32*S)}
 else{const gh=5.5*S;c.strokeRect(20,20+H*S/2-gh/2,3*S,gh);c.strokeRect(20+W*S-3*S,20+H*S/2-gh/2,3*S,gh)}
 const ln=fr.lines.concat(DR?[{k:TOOL,a:DR.a,b:DR.b,tmp:1}]:[]);
 ln.forEach(l=>{c.strokeStyle=l.k==='zone'?'#d97706':l.k==='shot'?'#F07827':'#fff';c.fillStyle=c.strokeStyle;c.lineWidth=3;c.setLineDash(l.k==='run'?[8,6]:[]);
 if(l.k==='zone'){const x=px(Math.min(l.a[0],l.b[0])),y=py(Math.min(l.a[1],l.b[1])),w=Math.abs(l.b[0]-l.a[0])*S,h=Math.abs(l.b[1]-l.a[1])*S;c.globalAlpha=.25;c.fillRect(x,y,w,h);c.globalAlpha=1;c.setLineDash([4,4]);c.strokeRect(x,y,w,h)}
 else{c.beginPath();c.moveTo(px(l.a[0]),py(l.a[1]));c.lineTo(px(l.b[0]),py(l.b[1]));c.stroke();c.setLineDash([]);const an=Math.atan2(l.b[1]-l.a[1],l.b[0]-l.a[0]);c.beginPath();c.moveTo(px(l.b[0]),py(l.b[1]));c.lineTo(px(l.b[0])-12*Math.cos(an-.4),py(l.b[1])-12*Math.sin(an-.4));c.lineTo(px(l.b[0])-12*Math.cos(an+.4),py(l.b[1])-12*Math.sin(an+.4));c.fill()}c.setLineDash([])});
 fr.objs.forEach(o=>{if(o.k==='text'){c.fillStyle='#fff';c.font='bold 16px sans-serif';c.fillText(o.t,px(o.x),py(o.y));return}c.beginPath();c.arc(px(o.x),py(o.y),o.k==='ball'?6:12,0,7);c.fillStyle=o.k==='ball'?'#fff':o.k==='pa'?'#d97706':'#F07827';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();if(o.n){c.fillStyle='#fff';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText(o.n,px(o.x),py(o.y)+4);c.textAlign='start'}})}
 const R=()=>{draw(F());$('#fl').textContent=`مرحلة ${BD.fi+1}/${BD.frames.length}`};R();
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height].map(v=>(v-20)/S)};
 const hit=p=>F().objs.find(o=>Math.hypot(o.x-p[0],o.y-p[1])<(o.k==='ball'?2:3));let drag=null;
 cv.onpointerdown=e=>{const p=pos(e);cv.setPointerCapture(e.pointerId);
 if(TOOL==='move'){drag=hit(p)}else if(['pa','pb','ball'].includes(TOOL)){const n=F().objs.filter(o=>o.k===TOOL).length+1;F().objs.push({k:TOOL,x:p[0],y:p[1],n:TOOL==='ball'?'':n});R()}
 else if(TOOL==='text'){const t=prompt('النص');if(t){F().objs.push({k:'text',x:p[0],y:p[1],t});R()}}
 else if(TOOL==='erase'){const o=hit(p);if(o){F().objs.splice(F().objs.indexOf(o),1)}else{const L=F().lines;let bi=-1,bd=5;L.forEach((l,i)=>{const d=Math.hypot((l.a[0]+l.b[0])/2-p[0],(l.a[1]+l.b[1])/2-p[1]);if(d<bd){bd=d;bi=i}});if(bi>=0)L.splice(bi,1)}R()}
 else{DR={a:p,b:p}}};
 cv.onpointermove=e=>{const p=pos(e);if(drag){drag.x=p[0];drag.y=p[1];R()}else if(DR){DR.b=p;R()}};
 cv.onpointerup=()=>{drag=null;if(DR){if(Math.hypot(DR.b[0]-DR.a[0],DR.b[1]-DR.a[1])>1)F().lines.push({k:TOOL,a:DR.a,b:DR.b});DR=null;R()}};
 $('#tools').onclick=e=>{if(e.target.dataset.t){TOOL=e.target.dataset.t;[...$('#tools').children].forEach(b=>b.className='sm '+(b.dataset.t===TOOL?'':'sec'))}};
 $('#bp').onchange=()=>{BD.pitch=$('#bp').value;V.board()};$('#bn').onchange=()=>BD.name=$('#bn').value;$('#blk').onchange=()=>BD.link=$('#blk').value;
 $('#pf').onclick=()=>{if(BD.fi>0){BD.fi--;R()}};$('#nf').onclick=()=>{if(BD.fi<BD.frames.length-1){BD.fi++;R()}};
 $('#af').onclick=()=>{const c=JSON.parse(JSON.stringify(F()));c.lines=[];BD.frames.splice(BD.fi+1,0,c);BD.fi++;R()};
 $('#pl').onclick=()=>{let i=0;const a=BD.fi;const t=setInterval(()=>{if(i>=BD.frames.length){clearInterval(t);BD.fi=a;R();return}draw(BD.frames[i]);$('#fl').textContent=`مرحلة ${i+1}/${BD.frames.length}`;i++},1200)};
 $('#sv').onclick=()=>{BD.name=$('#bn').value;const k=DB.boards.findIndex(b=>b.id===BD.id);const c=JSON.parse(JSON.stringify(BD));if(k>=0)DB.boards[k]=c;else DB.boards.push(c);save();toast('تم الحفظ');V.board()};
 $('#ex').onclick=()=>{if(window.AndroidBridge){AndroidBridge.saveImage((BD.name||'board')+'.png',cv.toDataURL('image/png'));return}const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=(BD.name||'board')+'.png';a.click()};
 $('#nw').onclick=()=>{BD=null;V.board()}};
/* المزيد */

/* قراءة علم الشاشة الأولى بأمان: لو التخزين مقفول في الويب فيو، الشاشة تظهر مرة واحدة في الجلسة وبس. */
function fcpIntroSeen(){try{return !!localStorage.getItem('fcp_intro')}catch(e){return !!window.__fcpIntroDone}}
V.intro=()=>{$('#nav').innerHTML='';
 app.innerHTML='<div class="card lv"><p class="lead" style="margin-top:0">'+INTRO.lead+'</p>'+INTRO.points.map(function(p){return '<div class="item" style="align-items:flex-start;gap:10px"><span style="flex:0 0 auto;width:10px;height:10px;border-radius:50%;background:var(--pri);margin-top:10px"></span><div style="flex:1">'+p+'</div></div>'}).join('')+'<button style="display:block;width:100%;margin-top:16px" onclick="closeIntro()">'+INTRO.cta+'</button></div>';setTimeout(function(){var h=function(ev){var c=ev.target&&ev.target.closest?ev.target.closest('.card.lv'):null;if(!c){document.removeEventListener('click',h,true);fcpIntroEscape();}};document.addEventListener('click',h,true);},400)};
window.closeIntro=()=>{window.__fcpIntroDone=1;try{localStorage.setItem('fcp_intro','1')}catch(e){}try{if(location.hash&&location.hash!=='#/home')location.hash='#/home'}catch(e){}route()};
window.showIntro=()=>{V.intro()};
V.glossary=()=>{const q=(sessionStorage.gq||'').trim();const G=(window.GLOSSARY||[]);
 const hit=it=>!q||it.t.indexOf(q)>=0||it.d.indexOf(q)>=0;
 const total=G.reduce((a,g)=>a+g.items.filter(hit).length,0);
 const body=G.map(g=>{const items=g.items.filter(hit);if(!items.length)return '';
 return '<div class="card"><h3>'+g.g+' ('+items.length+')</h3>'+items.map(it=>'<div class="item" style="align-items:flex-start"><div><b>'+termHTML(it.t)+'</b><div class="mut">'+esc(it.d)+'</div><div class="mut" style="font-size:14px;margin-top:2px">من درس: '+esc(it.src)+'</div></div></div>').join('')+'</div>'}).join('');
 app.innerHTML='<div class="card"><h3>قاموس المصطلحات</h3><input id="gq" placeholder="ابحث عن مصطلح أو كلمة في الشرح" value="'+esc(q)+'"><p class="mut">'+cnt(total)+' مصطلحا في أربع مجموعات: فنية، والتمرين، والتحكيم، وبدنية. كل شرح مأخوذ من دروس التطبيق ومصدره مكتوب تحته.</p></div>'+(body||'<div class="card"><p class="mut">لا نتائج مطابقة.</p></div>');
 $('#gq').oninput=e=>{sessionStorage.gq=e.target.value;V.glossary();const i=$('#gq');i.focus();i.setSelectionRange(99,99)};};
V.more=()=>{const ic2=p=>`<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 const items=[['academy','<path d="M3 9l9-5 9 5-9 5-9-5z"/><path d="M7 11v5c0 1.5 2.5 3 5 3s5-1.5 5-3v-5"/>','أكاديمية المدربين'],['youth','<path d="M12 21c4-3 7-6 7-10a4 4 0 0 0-7-2 4 4 0 0 0-7 2c0 4 3 7 7 10z"/>','مسارات الناشئين'],['calendar','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>','التقويم'],['loads','<path d="M4 19V5M4 19h16"/><path d="M7 15l4-5 3 3 4-6"/>','الأحمال'],['tests','<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 3h6"/>','مركز الاختبارات'],['matches','<circle cx="12" cy="12" r="9"/><path d="M12 7l3 2-1 3.5h-4L9 9z"/>','تحليل المباريات'],['board','<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14"/><circle cx="12" cy="12" r="3"/>','لوحة الرسم'],['videos','<rect x="3" y="6" width="14" height="12" rx="2"/><path d="M17 10l4-2v8l-4-2"/>','الفيديوهات'],['refs','<path d="M4 5h7v15H4zM13 5h7v15h-7z"/>','المراجع'],['ai','<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M9 12h.01M15 12h.01M9 16h6M12 4v3"/>','مساعد المدرب'],['glossary','<path d="M4 6h16M4 12h16M4 18h10"/>','قاموس المصطلحات'],['settings','<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>','البيانات والإعدادات']];
 app.innerHTML=`<div class="grid">${items.map(i=>`<a class="card" style="text-align:center;text-decoration:none;color:inherit" href="#/${i[0]}"><div style="color:var(--pri)">${ic2(i[1])}</div><div style="font-size:.88rem;font-weight:700;white-space:nowrap">${i[2]}</div></a>`).join('')}</div><button class="sec" style="display:block;width:100%;margin-top:14px" onclick="showIntro()">ما هذا التطبيق؟</button>`};

V.calendar=()=>{const ym=sessionStorage.cm||today().slice(0,7);const [Y,M]=ym.split('-').map(Number);const first=new Date(Y,M-1,1),days=new Date(Y,M,0).getDate();const off=(first.getDay()+1)%7;
 const mk=d=>`${Y}-${String(M).padStart(2,'0')}-${String(d).padStart(2,'0')}`;let cells='';for(let i=0;i<off;i++)cells+='<div></div>';
 for(let d=1;d<=days;d++){const k=mk(d);const ss=DB.sessions.filter(x=>x.date===k),mm=DB.matches.filter(x=>x.date===k);cells+=`<div class="card" style="margin:0;padding:4px;min-height:64px;font-size:14px;${k===today()?'border-color:var(--or)':''}"><b>${d}</b>${ss.map(x=>`<a href="#/session/${x.id}" style="display:block;color:var(--or)"><svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.4" style="vertical-align:-1px"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4M16 2v4M4 9h16"/></svg> ${esc(x.title.slice(0,10))}</a>`).join('')}${mm.map(x=>`<a href="#/match/${x.id}" style="display:block;color:var(--gold)"><svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" stroke-width="2.4" style="vertical-align:-1px"><circle cx="12" cy="12" r="9"/><path d="M12 7l3.5 2.5-1.3 4h-4.4L8.5 9.5z"/></svg> ${esc(x.opp.slice(0,8))}</a>`).join('')}</div>`}
 const pm=new Date(Y,M-2,1),nm=new Date(Y,M,1),f=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
 if(!DB.sessions.length&&!DB.matches.length){app.innerHTML=`<div class="empty"><div class="card lv"><h3>ابدأ هنا</h3><p>لا توجد حصص ولا مباريات بعد. صمّم حصة أو سجّل مباراة، وتظهر هنا على التقويم تلقائيا.</p><button onclick="location.hash='#/builder'">تصميم حصة</button></div></div>`;return}
 app.innerHTML=`<div class="card"><div class="row"><button class="sm sec" onclick="sessionStorage.cm='${f(pm)}';V.calendar()">◀</button><b class="fit">${ym}</b><button class="sm sec" onclick="sessionStorage.cm='${f(nm)}';V.calendar()">▶</button></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin-top:8px;text-align:center;font-size:11px;color:var(--mut)">${['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة'].map(x=>`<div>${x}</div>`).join('')}${cells}</div></div>
 <div class="card"><h3>إضافة موعد</h3><p class="mut">أنشئ حصة من مصمم الحصص وغيّر تاريخها، أو سجّل مباراة. تظهر هنا تلقائيا.</p><div class="row"><a class="btn" href="#/builder">حصة</a><a class="btn sec" href="#/matches">مباراة</a></div></div>
 <div class="card"><h3>الأسبوع (ميكروسيكل)</h3>${weekLoad().map(w=>`<div class="item"><span>${w.d}</span><span>${w.v} AU</span></div>`).join('')}<p class="mut">المقارنة الأسبوعية متاحة في صفحة الأحمال.</p></div>`};
V.academy=()=>{const names={1:'أساسيات التدريب',2:'المهارات الأساسية',3:'المبادئ التكتيكية',4:'الخطط وطرق اللعب',5:'فلسفة اللعب',6:'التحليل الفني'};
 const dp=LESSONS.filter(x=>x.secs).length;
 app.innerHTML=''+[1,2,3,4,5,6].map(l=>`<div class="card"><h3>المستوى ${l}: ${names[l]}</h3>${LESSONS.map((x,i)=>[x,i]).filter(([x])=>x.lv===l).map(([x,i])=>{const dn=DB.progress.some(p=>p.id==='L'+i);return`<a class="item" style="color:inherit;text-decoration:none" href="#/lesson/${i}"><span>${esc(x.t)}</span><span>${dn?' ':'›'}</span></a>`}).join('')}</div>`).join('')};
V.lesson=i=>{const x=LESSONS[i];if(!x){location.hash='#/academy';return}const wc=(()=>{const t=[...(x.b||[]),...(x.secs||[]).map(q=>q[1]),(x.ex||'')].join(' ').replace(/[\u064B-\u0652\u0670\u0640]/g,'');const w=t.split(/[^\u0621-\u064Aa-zA-Z]+/).filter(q=>q.length>1);return new Set(w).size})();
 app.innerHTML=`<div class="card"><h1>${esc(x.t)}</h1>${x.secs?`<span class="tag">درس كامل · ${wc} كلمة فريدة</span>`:''}${x.b.map(b=>`<p>${esc(b)}</p>`).join('')}${(x.secs||[]).map(sc=>`<h3 style="margin-top:12px">${esc(sc[0])}</h3><p>${esc(sc[1])}</p>`).join('')}${x.ex?`<div style="background:var(--bg2);border-radius:10px;padding:10px;margin-top:10px"><b style="color:var(--gold)">مثال تطبيقي</b><p style="margin:6px 0 0">${esc(x.ex)}</p></div>`:''}${x.src?`<p class="mut" style="font-size:14px;margin-top:10px">المصادر المقروءة فعلا لهذا الدرس: ${esc(x.src)}</p>`:''}</div>${x.terms?`<div class="card"><h3>مصطلحات الدرس</h3>${x.terms.map(t=>`<div class="item"><span><b>${termHTML(t[0])}</b></span><span class="mut" style="max-width:65%">${esc(t[1])}</span></div>`).join('')}</div>`:''}<div class="card"><h3>اختبار قصير</h3>${x.q.map(q=>`<p>${esc(q[0])}</p>${q[1].map((o,oi)=>`<button class="sec" style="display:block;width:100%;margin:4px 0" onclick="ans(this,${oi===q[2]},${i})">${esc(o)}</button>`).join('')}`).join('')}</div>`};
window.ans=(b,ok,i)=>{b.style.background=ok?'#1f2328':'#F07827';b.style.color='#fffaf0';if(ok&&!DB.progress.some(p=>p.id==='L'+i)){DB.progress.push({id:'L'+i,date:today()});save()}toast(ok?'صحيح':'مش صحيح')};
V.youth=()=>{app.innerHTML=''+AGE_GROUPS.map(g=>{const p=AGEPATHS[g.id];return`<div class="card"><h3>${g.name}</h3><div class="mut">${esc(p.dev)}</div><b>أهداف:</b> ${p.goals.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}<br><b>مهارات:</b> ${p.skills.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}<br><b>بدنيا:</b> ${p.phys.map(esc).join('، ')}<br><b>ألعاب:</b> ${p.games.map(x=>`<span class="tag">${esc(x)}</span>`).join('')}<br><b>تقييمات:</b> ${p.tests.map(esc).join('، ')}<br><b>معايير الانتقال:</b> ${p.next.map(esc).join('، ')}</div>`}).join('')};
V.loads=()=>{if(!DB.loads.length){app.innerHTML=`<div class="empty"><div class="card lv"><h3>ابدأ هنا</h3><p>لا يوجد حمل مسجّل بعد. سجّل شدة الحصة بعد أول حصة منفذة، ويظهر هنا حمل الأسبوع والرتابة والإجهاد. (sRPE = RPE × الدقائق)</p><button onclick="location.hash='#/players'">أضف لاعب وسجّل حمله</button></div></div>`;return}
const days=[];for(let i=6;i>=0;i--)days.push(daysAgo(i));const w=days.map(d=>DB.loads.filter(l=>l.date===d).reduce((a,l)=>a+l.rpe*l.min,0));const m=w.reduce((a,b)=>a+b,0)/7,sd=Math.sqrt(w.reduce((a,b)=>a+(b-m)**2,0)/7);const mono=sd?m/sd:0;const sum=w.reduce((a,b)=>a+b,0);
 app.innerHTML=`<div class="card"><h3>طريقة الحساب</h3><p class="mut"><b>مقياس الجهد المدرك (RPE):</b> رقم من 1 إلى 10 يُعطيه المدرب للاعب بعد الحصة، ويعبّر عن شدة الحصة من وجهة نظر اللاعب.</p><p class="mut"><b>حمل الحصة (sRPE):</b> شدة الحصة × دقايقها. مثال: حصة 75 دقيقة بشدة 6 = 450 وحدة حمل.</p><p class="mut"><b>حمل الأسبوع:</b> مجموع أحمال اللاعبين في السبعة أيام.</p><p class="mut"><b>الرتابة:</b> متوسط الحمل اليومي ÷ الانحراف المعياري لأيام الأسبوع. طريقة فوستر (Foster) تقارن ثبات الحمل على الأسبوع: كل ما الأيام متشابهة، الرتابة أعلى.</p><p class="mut"><b>الإجهاد:</b> حمل الأسبوع × الرتابة. مؤشرات وصفية للمقارنة بين الأسابيع، ولا تُستخدم وحدها لحكم طبي.</p></div>
 <div class="card"><h3>آخر 7 أيام (كل اللاعبين مجتمعين)</h3>${DB.loads.length?`<div class="grid3"><div class="stat"><b>${cnt(sum)}</b><i>حمل الأسبوع</i></div><div class="stat"><b>${sum?toAr(mono.toFixed(2)):'0'}</b><i>رتابة</i></div><div class="stat"><b>${cnt(Math.round(sum*mono))}</b><i>إجهاد</i></div></div>`:`''<a class="btn" style="display:block;text-align:center" href="#/players">أضف لاعب وسجّل حمله</a>`}</div>
 ${(()=>{const wk=o=>{let s=0;for(let i=o*7;i<o*7+7;i++){const d=daysAgo(i);s+=DB.loads.filter(l=>l.date===d).reduce((a,l)=>a+l.rpe*l.min,0)}return s};const acute=wk(0);let chr=0,n=0;for(let o=1;o<=4;o++){const v=wk(o);if(v>0){chr+=v;n++}}const cav=n?chr/n:0;const ratio=cav?acute/cav:0;const anyData=DB.loads.length>0;
 const per=DB.players.map(p=>{const L=DB.loads.filter(l=>l.pid===p.id&&l.date>=days[0]);const au=L.reduce((a,l)=>a+l.rpe*l.min,0);const last=L.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];return {p,au,last}}).filter(x=>x.au>0).sort((a,b)=>b.au-a.au).slice(0,8);
 return `<div class="card"><h3>حاد مقابل مزمن (ACWR)</h3>${anyData?`${cav?`<div class="grid3"><div class="stat"><b>${cnt(acute)}</b><i>حاد (7 أيام)</i></div><div class="stat"><b>${Math.round(cav)}</b><i>مزمن (متوسط أسبوعي)</i></div><div class="stat"><b>${toAr(ratio.toFixed(2))}</b><i>النسبة</i></div></div>`:`<div class="stat" style="margin:4px 0"><b>${cnt(acute)}</b><i>حمل حاد (أسبوع)</i></div>`}<p class="mut">${n<2?'بيانات أقل من أسبوعين، فالنسبة غير مستقرة بعد. سجّل أحمال أطول.':'النسبة مؤشر وصفي فقط لمقارنة هذا الأسبوع بالأسابيع السابقة؛ مفيش منطقة آمنة ثابتة معتمدة هنا، والقرار لك مع متخصص.'}</p>`:'<p class="mut">سجّل أحمال اللاعبين بعد الحصص لتظهر المؤشرات.</p>'}</div>
 <div class="card"><h3>أعلى اللاعبين حملا هذا الأسبوع</h3>${per.length?per.map(x=>`<div class="item"><span><b>${esc(x.p.name)}</b><div class="mut">${x.au} AU${x.last?` · نوم ${x.last.sleep||'?'}/10 · تعب ${x.last.fatigue||'?'}/5 · ألم ${x.last.pain||'?'}/5`:''}</div></span><a class="btn sm sec" href="#/player/${x.p.id}">فتح</a></div>`).join(''):'<p class="mut">لا أحمال مسجلة هذا الأسبوع.</p>'}</div>`})()}
 <div class="card"><h3>التخطيط</h3><div class="row"><select id="pt1">${opts([['prep','إعداد عام'],['prep2','إعداد خاص'],['comp','منافسات'],['trans','انتقال/تعافي']])}</select><input id="pt2" placeholder="هدف الدورة (Mesocycle)"><button class="fit" onclick="if(!pt2.value)return;DB.plans.push({id:uid('pl'),phase:pt1.value,goal:pt2.value,date:today(),done:false,from:pt3.value,to:pt4.value});save();V.loads()">إضافة</button></div><div class="row"><input id="pt3" type="date" title="من"><input id="pt4" type="date" title="إلى"></div>
 ${DB.plans.map(p=>`<div class="item"><span>${{prep:'إعداد عام',prep2:'إعداد خاص',comp:'منافسات',trans:'انتقال/تعافي'}[p.phase]||p.phase}: ${esc(p.goal)} <span class="mut">${p.from||p.date}${p.to?' ← '+p.to:''}</span></span><span><button class="sm sec" onclick="by('plans','${p.id}').done=!by('plans','${p.id}').done;save();V.loads()">${p.done?' ':' '}</button> <button class="sm red" onclick="del('plans','${p.id}');V.loads()"><span data-mdm-ic="x"></span></button></span></div>`).join('')}
 ${(()=>{const P=DB.plans.filter(p=>p.from&&p.to);if(!P.length)return '<p class="mut">أضف تواريخ من/إلى لأي دورة ليظهر خط الموسم الزمني هنا.</p>';const a=P.map(p=>p.from).sort()[0],b=P.map(p=>p.to).sort().slice(-1)[0];const span=(new Date(b)-new Date(a))/86400000||1;const PC={prep:'#d97706',prep2:'#b45309',comp:'#F07827',trans:'#5b636b'};
 return `<h3 style="margin:12px 0 4px">خط الموسم</h3><div class="mut" style="font-size:14px">${a} ← ${b}</div>`+P.map(p=>{const l=(new Date(p.from)-new Date(a))/86400000/span*100,w=Math.max((new Date(p.to)-new Date(p.from))/86400000/span*100,2);const now=today();const isNow=now>=p.from&&now<=p.to;return `<div style="position:relative;height:22px;background:var(--bg2);border-radius:6px;margin:4px 0"><div style="position:absolute;top:0;bottom:0;right:${l}%;width:${w}%;background:${PC[p.phase]||'#5b636b'};border-radius:6px;opacity:.85;${isNow?'outline:2px solid #fff':''}"></div><span style="position:absolute;right:4px;top:2px;font-size:14px;color:var(--tx)">${esc(p.goal)}${isNow?' (الآن)':''}</span></div>`}).join('')})()}
 <p class="mut">محرك دورات كامل (Macro/Meso/Micro بتوليد تلقائي) غير مبني بعد - هذا خط زمني وصفي تملؤه بنفسك.</p></div>
 <div class="card"><h3>قالب أسبوعي: توليد حصص مسودة</h3><p class="mut">يولّد حصصا مسودة من مكتبتك لأيام التدريب في الأيام السبعة القادمة، مع تخفيف مقترح قرب يوم المباراة. راجع كل حصة وعدّلها قبل الاعتماد.</p><div class="row"><select id="wa">${opts(AGE_GROUPS.map(g=>[g.id,g.name]))}</select><input id="wd" type="number" value="75" style="max-width:90px" title="المدة بالدقائق"><select id="wmd"><option value="">بلا مباراة هذا الأسبوع</option>${opts([6,0,1,2,3,4,5].map(d=>[d,WD[d]]))}</select></div><div class="row" style="flex-wrap:wrap">${[6,0,1,2,3,4,5].map(d=>`<label style="display:flex;gap:4px;align-items:center"><input type="checkbox" class="wdy" value="${d}">${WD[d]}</label>`).join('')}</div><div id="wprev"></div><div class="row"><button class="sec" onclick="weekPreview()">معاينة</button><button onclick="weekGen()">إنشاء الحصص المسودة</button></div></div>`};
const WD=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function weekPlan(){const md=$('#wmd').value===''?null:+$('#wmd').value;const days=[...document.querySelectorAll('.wdy:checked')].map(c=>+c.value);const out=[];
 for(let i=0;i<7;i++){const dt=new Date();dt.setDate(dt.getDate()+i);const wd=dt.getDay();if(!days.includes(wd))continue;const ds=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
 let goal='tech',note='حمل متوسط',skip=0;
 if(md!==null){let mi=-1;for(let j=0;j<7;j++){const m2=new Date();m2.setDate(m2.getDate()+j);if(m2.getDay()===md){mi=j;break}}
 const d1=mi-i,d2=mi+7-i;const diff=Math.abs(d1)<=Math.abs(d2)?d1:d2;
 if(diff===0){skip=1;note='يوم المباراة - لا حصة'}
 else if(diff===-1){skip=1;note='بعد المباراة مباشرة: تعافي - لا حصة'}
 else if(diff===1){goal='tac';note='المباراة -1: تكتيك خفيف، حمل منخفض'}
 else if(diff===2){goal='tech';note='المباراة -2: مهاري متوسط'}
 else{goal=i%2?'phys':'tac';note='بعيد عن المباراة: حمل أعلى'}}
 out.push({date:ds,wd,goal,note,skip})}
 return out}
window.weekPreview=()=>{const P=weekPlan();$('#wprev').innerHTML=P.length?P.map(p=>`<div class="item"><span>${p.date} · ${WD[p.wd]}</span><span class="mut">${p.skip?'⏭ '+p.note:CATS[p.goal]+' · '+p.note}</span></div>`).join(''):'<p class="mut">اختر أيام التدريب أولا.</p>'};
function buildItems(a,g,D){const pool=f=>DB.drills.filter(d=>d.ages.includes(a)&&f(d));const used=new Set();
 const take=f=>{const p=pool(f).filter(d=>!used.has(d.id));const x=p.length?p[Math.floor(Math.random()*p.length)]:null;if(x)used.add(x.id);return x};
 const items=[];const wd=take(d=>d.sec==='warm');if(wd)items.push({sec:'warm',did:wd.id});
 const m1=take(d=>(d.cat===g||d.sec===g)&&d.sec!=='warm'&&d.sec!=='close');if(m1)items.push({sec:m1.sec,did:m1.id});
 const m2=take(d=>(d.cat===g||d.sec===g||d.sec==='tech')&&d.sec!=='warm'&&d.sec!=='close');if(m2)items.push({sec:m2.sec,did:m2.id});
 if(a!=='a3'&&g!=='phys'){const cl=take(d=>d.sec==='close');if(cl)items.push({sec:'close',did:cl.id})}
 const w={warm:.15,tech:.3,tac:.3,phys:.25,close:.25};const tot=items.reduce((s,i)=>s+w[i.sec],0);let left=D;items.forEach((i,k)=>{i.min=k===items.length-1?left:Math.round(D*w[i.sec]/tot);left-=i.min});return items}
window.weekGen=()=>{const P=weekPlan().filter(p=>!p.skip);if(!P.length)return toast('لا أيام تدريب صالحة - راجع المعاينة');const a=$('#wa').value,D=+$('#wd').value||75;let n=0;
 P.forEach(p=>{const items=buildItems(a,p.goal,D);if(!items.length)return;DB.sessions.push({id:uid('s'),title:`${CATS[p.goal]} — ${ag(a).name} (${WD[p.wd]})`,age:a,n:'',goal:p.goal,dur:D,space:'',phase:'',note:p.note+' — مسودة من القالب الأسبوعي، راجعها',date:p.date,items,done:false});n++});
 save();toast('أنشئت '+n+' حصة مسودة');location.hash='#/sessions'};
V.tests=()=>{app.innerHTML=`<div class="warn">لا توجد معايير تصنيف ثابتة داخل التطبيق: القيم تُسجَّل وتُقارن بتاريخ اللاعب نفسه.</div><div class="card"><h3>${FILL.testsRef.title}</h3>${FILL.testsRef.lines.map(x=>`<p>${x}</p>`).join('')}</div>`+TESTS.map(t=>`<div class="card"><h3>${t.ar} <span class="mut" style="direction:ltr">${t.en}</span></h3><p><b>الهدف:</b> ${t.goal}<br><b>الأدوات:</b> ${t.gear}<br><b>المساحة:</b> ${t.space}<br><b>البروتوكول:</b> ${t.protocol}<br><b>أخطاء تؤثر:</b> ${t.errors.join('، ')}<br><b>إعادة الاختبار:</b> ${t.retest}<br><b>حدود التفسير:</b> ${t.limits}</p><button onclick="testForm('${t.id}')">تسجيل نتيجة (${t.unit})</button></div>`).join('')};
window.testForm=tid=>{modal(`<h3>تسجيل نتيجة</h3><label>اللاعب</label><select id="tp">${opts(DB.players.map(p=>[p.id,p.name]))}</select><label>التاريخ</label><input id="td" type="date" value="${today()}"><label>النتيجة</label><input id="tv" type="number" step=".01"><button onclick="if(!tp.value||tv.value==='')return toast('اللاعب والنتيجة مطلوبان');DB.testResults.push({id:uid('tr'),pid:tp.value,tid:'${tid}',date:td.value,val:+tv.value});save();this.closest('.modal').remove();toast('تم')">حفظ</button>`)};
const EVT=[['pass_ok','تمريرة ناجحة'],['pass_bad','تمريرة فاشلة'],['shot','تسديدة'],['shot_on','على المرمى'],['goal','هدف'],['lost','فقدان كرة'],['won','استعادة كرة'],['press','ضغط ناجح'],['tacerr','خطأ تكتيكي'],['chance','فرصة خلقناها']];
V.matches=()=>{app.innerHTML=`<div class="card"><button onclick="matchForm()">+ مباراة</button></div><div class="card"><h3>${FILL.matchRead.title}</h3>${FILL.matchRead.intro.map(x=>`<p>${x}</p>`).join('')}${FILL.matchRead.items.map(i=>`<div class="item"><div><b>${i[0]}</b><div class="mut">${i[1]}</div></div></div>`).join('')}</div><div class="card">${DB.matches.map(m=>`<a class="item" style="color:inherit;text-decoration:none" href="#/match/${m.id}"><span>${m.date} · ${esc(m.opp)}</span><b>${m.gf===''||m.gf==null?'—':m.gf+' - '+m.ga}</b></a>`).join('')||'<p class="mut">لا مباريات.</p>'}</div>`};
window.matchForm=()=>modal(`<h3>مباراة</h3><label>المنافس</label><input id="mo"><label>التاريخ</label><input id="md" type="date" value="${today()}"><label>الفريق</label><select id="mt"><option value="">—</option>${opts(DB.teams.map(t=>[t.id,t.name]))}</select><button onclick="if(!mo.value)return toast('المنافس مطلوب');const id=uid('m');DB.matches.push({id,opp:mo.value,date:md.value,team:mt.value,gf:'',ga:'',notes:''});save();this.closest('.modal').remove();location.hash='#/match/'+id">حفظ</button>`);
V.match=id=>{const m=by('matches',id);if(!m){location.hash='#/matches';return}const E=DB.matchEvents.filter(e=>e.mid===id);const c=k=>E.filter(e=>e.k===k).length;const pa=c('pass_ok')+c('pass_bad');
 app.innerHTML=`<div class="card"><h2>ضد ${esc(m.opp)}</h2><div class="mut">${m.date}</div><div class="row"><input id="gf" type="number" placeholder="لنا" value="${m.gf}"><input id="ga" type="number" placeholder="علينا" value="${m.ga}"><button class="fit" onclick="m_save('${id}')">حفظ النتيجة</button></div></div>
 <div class="warn">التسجيل يدوي. التطبيق لا يحلل فيديو ولا يتتبع اللاعبين آليا، والاستحواذ غير محسوب.</div>
 <div class="card"><h3>تسجيل حدث</h3><select id="ep"><option value="">الفريق ككل</option>${opts(DB.players.filter(p=>!m.team||p.team===m.team).map(p=>[p.id,p.name]))}</select><div class="grid">${EVT.map(e=>`<button class="sec" onclick="ev('${id}','${e[0]}')">${e[1]} <b>${cnt(c(e[0]))}</b></button>`).join('')}</div><button class="sm red" onclick="DB.matchEvents.pop();save();V.match('${id}')" style="margin-top:8px">تراجع عن آخر حدث</button></div>
 <div class="card"><h3>تقرير الفريق</h3><div class="grid"><div class="stat"><b>${pa?Math.round(c('pass_ok')/pa*100)+'%':'0%'}</b><i>دقة التمرير</i></div><div class="stat"><b>${cnt(c('shot'))}</b><i>تسديدات على المرمى</i></div><div class="stat"><b>${c('shot')?Math.round(c('goal')/c('shot')*100)+'%':'صفر'}</b><i>تحويل التسديد لهدف</i></div><div class="stat"><b>${cnt(c('lost'))}/${cnt(c('won'))}</b><i>فقدان / استعادة</i></div><div class="stat"><b>${cnt(c('tacerr'))}</b><i>أخطاء تكتيكية</i></div><div class="stat"><b>${cnt(c('chance'))}</b><i>فرص مُخلقة</i></div></div>
 ${(()=>{if(E.length<6)return '';const ts=E.map(e=>e.t).sort((a,b)=>a-b);const t0=ts[0],t1=ts[ts.length-1];if(t1-t0<60000)return '<p class="mut">سجّل أحداثا على مدى أطول ليظهر اتجاه الأداء خلال المباراة.</p>';const th=['الثلث الأول','الثلث الثاني','الثلث الثالث'].map((n,i)=>{const seg=E.filter(e=>e.t>=t0+(t1-t0)*i/3&&e.t<t0+(t1-t0)*(i+1)/3);const p2=seg.filter(e=>e.k==='pass_ok').length,pb=seg.filter(e=>e.k==='pass_bad').length;return n+': '+(p2+pb?Math.round(p2/(p2+pb)*100)+'% تمرير ('+ (p2+pb)+')':'لا تمريرات مسجلة')}).join(' · ');return `<p class="mut">اتجاه الأداء (بتوقيت التسجيل، ليس دقائق المباراة الرسمية): ${th}</p>`})()}
 <button class="sm sec" onclick="mReport('${id}')">نسخ تقرير مختصر (واتساب)</button>
 <p class="mut">${c('tacerr')?'التوصية: اربط الأخطاء التكتيكية بحصة معالجة (هدف تكتيكي).':'لا أخطاء مسجلة.'}</p><label>نقاط القوة / الضعف / المنافس</label><textarea id="mn">${esc(m.notes)}</textarea><button onclick="by('matches','${id}').notes=mn.value;save();toast('تم')">حفظ الملاحظات</button> <button class="sec" onclick="genFrom({age:'a10',n:12,goal:'tac',dur:60})">حصة لمعالجة الأخطاء</button></div>
 <div class="card"><h3>تقرير اللاعبين</h3>${DB.players.map(p=>({p,e:E.filter(x=>x.pid===p.id)})).filter(x=>x.e.length).map(x=>`<div class="item"><span>${esc(x.p.name)}</span><span class="mut">${EVT.map(v=>[v[1],x.e.filter(y=>y.k===v[0]).length]).filter(v=>v[1]).map(v=>v.join(' ')).join(' · ')}</span></div>`).join('')||'<p class="mut">لا أحداث للاعبين.</p>'}</div>
 <button class="red" onclick="if(confirm('حذف المباراة؟')){DB.matchEvents=DB.matchEvents.filter(e=>e.mid!=='${id}');del('matches','${id}');location.hash='#/matches'}">حذف المباراة</button>`};
window.m_save=id=>{const m=by('matches',id);m.gf=$('#gf').value;m.ga=$('#ga').value;save();toast('تم')};
window.mReport=id=>{const m=by('matches',id);const E=DB.matchEvents.filter(e=>e.mid===id);const c=k=>E.filter(e=>e.k===k).length;const pa=c('pass_ok')+c('pass_bad');
 const t=`تقرير مباراة: ضد ${m.opp} (${m.date})\nالنتيجة: ${m.gf===''||m.gf==null?'لم تُسجل':m.gf+' - '+m.ga}\nتمريرات: ${pa} بدقة ${pa?Math.round(c('pass_ok')/pa*100)+'%':'0%'}\nتسديدات: ${c('shot')} (${c('shot_on')} على المرمى) · أهداف: ${c('goal')}\nفقدان/استعادة: ${c('lost')}/${c('won')} · فرص: ${c('chance')} · أخطاء تكتيكية: ${c('tacerr')}\nملاحظات: ${m.notes||'—'}\n(تسجيل يدوي عبر Football Coach Pro)`;
 modal(`<h3>تقرير مختصر</h3><textarea id="mrep" style="height:180px">${esc(t)}</textarea><div class="row"><button onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('mrep').value).then(()=>toast('نُسخ')).catch(()=>{document.getElementById('mrep').select();toast('حدّد وانسخ يدويا')})">نسخ</button><button class="sec" onclick="this.closest('.modal').remove()">إغلاق</button></div>`)};
window.ev=(mid,k)=>{const p=$('#ep').value;DB.matchEvents.push({id:uid('e'),mid,k,pid:p,t:Date.now()});save();V.match(mid);$('#ep').value=p};
V.videos=()=>{app.innerHTML=`<div class="card"><h3>${FILL.videos.title}</h3><p class="mut">${FILL.videos.note}</p>${FILL.videos.list.map(v=>`<div class="item"><div><b>${v[2]} — ${v[3]}</b><span class="en">${v[0]}</span></div><a href="${v[1]}" target="_blank" rel="noopener" class="tag">فتح</a></div>`).join('')}</div><div class="warn">أضف روابطك أنت بعد مراجعتها. التطبيق لا يخترع روابط ولا قنوات.</div><div class="card"><label>العنوان</label><input id="vt"><label>الرابط (https)</label><input id="vu" dir="ltr"><label>القناة/المصدر</label><input id="vc"><label>التصنيف</label><select id="vk">${opts(['مهارات','تكتيك','براعم','ناشئين','سرعة','تصميم حصص','تحليل','مراكز'].map(x=>[x,x]))}</select><label>مرتبط بتمرين (اختياري)</label><select id="vd"><option value="">—</option>${opts(DB.drills.map(d=>[d.id,d.ar]))}</select><button onclick="if(!/^https:\\/\\//.test(vu.value)||!vt.value||!vc.value)return toast('العنوان والقناة ورابط https مطلوبة');DB.videos.push({id:uid('v'),t:vt.value,u:vu.value,c:vc.value,k:vk.value,d:vd.value});save();V.videos()">إضافة</button></div><div class="card">${DB.videos.map(v=>`<div class="item"><span><a href="${esc(v.u)}" target="_blank" rel="noopener" style="color:var(--or)">${esc(v.t)}</a><div class="mut">${esc(v.c)} · ${esc(v.k)}${v.d?' · '+esc((by('drills',v.d)||{}).ar):''}</div></span><button class="sm red" onclick="del('videos','${v.id}');V.videos()"><span data-mdm-ic="x"></span></button></div>`).join('')||'<p class="mut">لا فيديوهات.</p>'}</div>`};
V.refs=()=>{app.innerHTML=`<div class="card"><h3>حدود التطبيق والمراجع</h3><p class="mut">التطبيق أداة عمل للمدرب: يخطط الحصص ويحسب الأحمال ويجمع التمارين، ولا يغني عن مدرب مؤهل ولا عن مراجعة متخصص قبل الاعتماد على أي محتوى.</p><p class="mut">ما ورد فيه من علم مقروء من كتب ومن مصادر مؤسسية مذكورة في الدرس نفسه، وما لم يُذكر له مصدر فهو صياغة تعليمية تحتاج مراجعة المدرب قبل التطبيق الميداني.</p><p class="mut">الروابط أدناه روابط مؤسسات عامة وليست مراجع لدرس بعينه، ولا تُنسب محتويات التطبيق إليها.</p><p class="mut" style="font-size:18px">في حال إصابة أو ألم أو حالة طبية، توقف واستشر طبيبا أو اتصل بالطوارئ.</p></div><div class="card">${REFS.map(r=>`<div class="item"><span><a href="${r.u}" target="_blank" rel="noopener" style="color:var(--or)">${r.n}</a><div class="mut">${r.t}</div></span></div>`).join('')}</div>`};
/* مساعد المدرب المحلي: قواعد بسيطة تبحث في محتوى التطبيق فقط. ليس ذكاء اصطناعيا. */
let AIH=[];
const AI_CHIPS=['تمرينات إحماء لتحت 10','أفكار استحواذ لتحت 13','تمارين حراس المرمى','كيف أقسم حصة 90 دقيقة؟','حمل الفريق هذا الأسبوع','تمارين سرعة','أفكار دفاع لتحت 16'];
const AI_AGE=[['a3',/(تحت\s*6|6\s*سن|براعم|ا3)/],['a6',/(تحت\s*8|8\s*سن|تحت\s*9|9\s*سن|a6)/],['a10',/(تحت\s*1[01]|1[01]\s*سن|تحت\s*12|12\s*سن|a10)/],['a13',/(تحت\s*1[34]|1[34]\s*سن|تحت\s*15|15\s*سن|a13)/],['a16',/(تحت\s*1[678]|1[678]\s*سن|شباب|a16)/]];
const AI_KW=[[/إحماء|warm/i,['sec','warm']],[/تمرير|باس/i,['kw',['تمرير','pass']]],[/مراوغ|dribbl/i,['kw',['مراوغ','dribbl']]],[/تسديد|تصويب|إنهاء|finish|shoot/i,['kw',['تسديد','تصويب','shoot','finish']]],[/استحواذ|روندو|possess|rondo/i,['kw',['استحواذ','rondo','possess']]],[/دفاع|ضغط|defen|press/i,['kw',['دفاع','ضغط','defen','press']]],[/حارس|gk|goalkeep/i,['cat','gk']],[/سرعة|رشاقة|بدني|sprint|speed/i,['cat','phys']],[/ركني|ثابتة|كرنر|corner/i,['kw',['ركني','ثابتة','corner']]],[/مرتد|هجوم.*مرتد|counter/i,['kw',['مرتد','counter']]],[/مهارة|فني/i,['cat','tech']],[/لعب|مباراة.*مصغرة|ssg|game/i,['cat','team']],[/مرح|ألعاب|fun/i,['cat','fun']]];
function aiSearch(q){const ag=(AI_AGE.find(([a,re])=>re.test(q))||[])[0];const hits=AI_KW.filter(([re])=>re.test(q)).map(x=>x[1]);let L=DB.drills.slice();
 if(!hits.length&&!ag)return {ag,L:[],total:0};
 if(hits.length){L=L.filter(d=>hits.some(h=>h[0]==='cat'?d.cat===h[1]:h[0]==='sec'?d.sec===h[1]:[d.ar,d.en,d.goal,(d.sub||[]).join(' ')].join(' ').toLowerCase().match(h[1].map(k=>k.toLowerCase()).join('|'))))}
 if(ag)L=L.filter(d=>(d.ages||[]).includes(ag));
 return {ag,L:L.slice(0,6),total:L.length}}
function aiAnswer(q){const out=[];
 if(/حصة|جلسة|تقسيم|أقسم|دقيقة/.test(q)&&/\d{2,3}/.test(q)){const dur=+(q.match(/(\d{2,3})/)[1]);const w=Math.round(dur*0.15),t1=Math.round(dur*0.30),t2=Math.round(dur*0.40),g=dur-w-t1-t2;
 out.push(`<b>تقسيم مقترح لحصة ${dur} دقيقة</b> (مبدأ عام، عدّله حسب العمر والهدف):<ul><li>إحماء: ${w} د</li><li>جزء فني: ${t1} د</li><li>جزء رئيسي (تكتيكي/مهاري): ${t2} د</li><li>لعب/ختام: ${g} د</li></ul><p class="mut">استخدم <a href="#/builder" style="color:var(--or)">مصمم الحصص</a> لاختيار التمارين - التطبيق يتحقق أن المجموع يساوي ${dur} د.</p>`);return out}
 if(/حمل|sRPE|إجهاد|تعب/i.test(q)){const days=[];for(let i=6;i>=0;i--)days.push(daysAgo(i));const w=days.map(d=>DB.loads.filter(l=>l.date===d).reduce((a,l)=>a+l.rpe*l.min,0));const sum=w.reduce((a,b)=>a+b,0);const act=DB.loads.filter(l=>l.date>=days[6]&&l.rpe*l.min>=900).length;
 out.push(`<b>حمل آخر 7 أيام (من سجلاتك):</b> مجموع ${sum} وحدة AU.${act?`<br><span class="tag rev">تنبيه</span> ${act} جلسة فردية عالية (≥900 AU) - راجعها مع الحصص القادمة.`:''}<p class="mut">التفاصيل والرسوم في <a href="#/loads" style="color:var(--or)">الأحمال والتخطيط</a>. التفسير النهائي قرارك كمدرب؛ لا توجد معايير ثابتة معتمدة هنا.</p>`);return out}
 if(/مستوى|درس|أتعلم|أكاديمية|كيف أكون مدرب/i.test(q)){const m=LESSONS.map((x,i)=>[x,i]).filter(([x])=>x.t.split(' ').some(w=>q.includes(w.slice(0,4)))).slice(0,4);
 out.push(`<b>من أكاديمية المدربين:</b>${m.length?'<ul>'+m.map(([x,i])=>`<li><a href="#/lesson/${i}" style="color:var(--or)">${esc(x.t)}</a> (مستوى ${x.lv})</li>`).join('')+'</ul>':'<p>تصفح <a href="#/academy" style="color:var(--or)">المستويات الستة</a>.</p>'}`);return out}
 const r=aiSearch(q),L=r.L,total=r.total,agId=r.ag;
 if(L.length){out.push(`<b>وجدت ${total} تمرينا${agId?' مناسبا للفئة '+ag(agId).name:''}</b> - أبرزها:<ul>${L.map(d=>`<li><a href="#/drill/${d.id}" style="color:var(--or)">${esc(d.ar)}</a> <span class="mut">${d.min} د · ${CATS[d.cat]}</span></li>`).join('')}</ul><p class="mut">افتح التمرين لترى الأخطاء الشائعة والتصحيح والتدرج.</p>`)}else{out.push(`<p>لم أجد في مكتبة التطبيق ما يطابق سؤالك بدقة. جرّب كلمة أبسط (مثل: تمرير، إحماء، دفاع، حارس، سرعة) أو اختر سؤالا جاهزا بالأسفل.</p><p class="mut">تذكر: أنا مساعد محلي يبحث في محتوى التطبيق فقط - لست ذكاء اصطناعيا ولا مصدرا علميا.</p>`)}
 return out}
window.aiAsk=q=>{q=(q||'').trim();if(!q)return;AIH.push(['user',q]);const ans=aiAnswer(q);ans.forEach(a=>AIH.push(['ai',a]));V.ai()};
V.ai=()=>{app.innerHTML=`<div class="card"><h3>مساعد المدرب</h3><div class="warn">مساعد محلي مجاني: يبحث في مكتبة التطبيق وسجلاتك فقط، وليس ذكاء اصطناعيا ولا يبحث في الإنترنت.</div><div class="row" style="flex-wrap:wrap">${AI_CHIPS.map(c=>`<button class="sm sec" onclick="aiAsk('${c.replace(/'/g,"\\'")}')">${c}</button>`).join('')}</div><div style="margin:10px 0">${AIH.map(([r,t])=>r==='user'?`<div class="item" style="border-color:var(--or)"><b>أنت:</b> ${esc(t)}</div>`:`<div class="item" style="display:block">${t}</div>`).join('')}</div><div class="row"><input id="aiq" placeholder="اسأل عن تمرين أو فكرة..." style="flex:1" onkeydown="if(event.key==='Enter')aiAsk(this.value)"><button class="fit" onclick="aiAsk(aiq.value)">إرسال</button></div></div>`;const i=document.getElementById('aiq');if(i)i.focus()};
V.settings=()=>{app.innerHTML=`<div class="card"><h3>الإصدار</h3><p class="mut" id="appver">الإصدار ${toAr(APPVER)}</p><p class="mut">تطبيق محلي بالكامل، يعمل بدون إنترنت.</p></div><div class="card"><h3>نسخة احتياطية</h3><div class="row"><button onclick="download('fcp-backup.json',JSON.stringify(DB),'application/json')">تصدير كل البيانات</button><button class="sec" onclick="document.getElementById('rf').click()">استعادة</button></div><input type="file" id="rf" hidden accept=".json"><p class="mut">كل البيانات محلية على الجهاز. اعمل نسخة احتياطية بشكل دوري.</p></div>
 <div class="card"><h3>تصدير</h3><button class="sec" onclick="exportPlayers()">اللاعبون CSV</button> <button class="sec" onclick="download('loads.csv',csv([['اللاعب','التاريخ','دقائق','RPE','sRPE','نوم','تعب','ألم']].concat(DB.loads.map(l=>[(by('players',l.pid)||{}).name,l.date,l.min,l.rpe,l.rpe*l.min,l.sleep,l.fatigue,l.pain]))),'text/csv')">الأحمال CSV</button></div>
 <div class="card"><h3>قفل PIN</h3><p class="mut">قفل محلي بسيط على هذا الجهاز لإخفاء بيانات الأطفال. ليس نظام صلاحيات متعدد المستخدمين (غير مبني).</p><input id="pin" type="password" inputmode="numeric" placeholder="PIN جديد (فارغ = إلغاء)"><button onclick="DB.settings[0].pin=pin.value?btoa(pin.value):'';save();toast('تم')">حفظ</button></div>
 <div class="card"><button class="red" onclick="if(confirm('مسح كل البيانات؟')&&confirm('متأكد؟')){localStorage.removeItem('fcp_db');location.reload()}">مسح كل البيانات</button></div>`;
 $('#rf').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const o=JSON.parse(t.replace(/^\ufeff/,''));if(!o.players)throw 0;DB=o;save();location.reload()}catch(x){toast('ملف غير صالح')}})}};
/* ===== دمج الدروس: 52 -> 34 (خطة معتمدة) ===== */
const MERGE=[
["المدرب: الدور والفلسفة",[0,7],1],
["بناء الحصة: المراحل والوقت والتنظيم",[1,10,11],1],
["التغذية الراجعة والتواصل",[2],1],
["التمرير: المراحل الفنية",[3],2],
["الاستلام والتحكم",[4],2],
["المراوغة",[12],2],
["حماية الكرة والالتحامات القانونية",[15],2],
["التصويب",[13],2],
["الكرات الهوائية والرأسية",[30],2],
["اللعب بدون كرة",[14],2],
["حراس المرمى الصغار",[40],2],
["العرض والعمق والمساحات بين الخطوط",[5,45],3],
["خلق المساحات واستغلالها",[17],3],
["الدعم والمساندة",[16],3],
["التغطية والتوازن الدفاعي",[20],3],
["الضغط: أنواعه ومحفزاته وإشاراته",[19,34,46],3],
["اللحظة الانتقالية بعد فقدان الكرة",[18,27,47],3],
["بناء الهجمة من الخلف",[32],3],
["الأنظمة الرباعية: 4-3-3 و4-4-2",[6,21,49],4],
["4-2-3-1: الأدوار والسلوك",[22],4],
["الأنظمة الثلاثية: 3-5-2 و5-3-2",[23,33],4],
["4-1-4-1 و3-4-3",[24],4],
["الانتقال بين الأشكال",[25],4],
["أساليب اللعب: استحواذ أم مباشر",[26],5],
["تحليل الفريق والخصم والأخطاء",[28,29],6],
["قراءة المباراة وورقة الملاحظة",[31,50],6],
["قراءة الخصم في أول عشر دقائق",[44],6],
["التقرير الفني بعد المباراة",[8,39],6],
["تقارير الكشافة",[43],6],
["التعديل داخل المباراة",[41,48,51],6],
["إدارة المجموعة والتدوير",[35],4],
["التواصل مع أولياء الأمور",[38],6],
["التخطيط الأسبوعي وتطوير المدى الطويل",[36,37],5],
["مبادئ التدريب والحمل",[9,42],1]
];
const LALIAS={};
(function(){
 const old=LESSONS.slice();const out=[];
 MERGE.forEach(function(m,k){
 const ids=m[1];const parts=[],secs=[],terms=[],srcs=[],qs=[];let ex='';let lv=m[2];
 ids.forEach(function(i){const x=old[i];if(!x)return;LALIAS[i]=k;
 (x.b||[]).forEach(function(b){parts.push(b)});
 (x.secs||[]).forEach(function(sc){secs.push(sc)});
 (x.terms||[]).forEach(function(tm){terms.push(tm)});
 if(x.src)srcs.push(x.src);
 (x.q||[]).forEach(function(q){qs.push(q)});
 if(x.ex&&!ex)ex=x.ex;});
 const seen=new Set();
 const body=parts.filter(function(q){const k2=q.replace(/\s+/g,' ').trim();if(!k2||seen.has(k2))return false;seen.add(k2);return true});
 const seenS=new Set();
 const secs2=secs.filter(function(sc){const k2=String(sc[0]).trim()+'|'+String(sc[1]).replace(/\s+/g,' ').trim().slice(0,90);if(seenS.has(k2))return false;seenS.add(k2);return true});
 const seenT=new Set();
 const terms2=terms.filter(function(tm){if(seenT.has(tm[0]))return false;seenT.add(tm[0]);return true});
 out.push({t:m[0],lv:lv,b:body,secs:secs2,ex:ex||undefined,terms:terms2.length?terms2:undefined,src:srcs.length?Array.from(new Set(srcs)).join(' ؛ '):undefined,q:qs.slice(0,3)});
 });
 LESSONS.length=0;out.forEach(function(x){LESSONS.push(x)});
})();
(function(){const D=window.LESSON_DEEPEN||{};Object.keys(D).forEach(function(k){const i=parseInt(k,10);if(LESSONS[i]&&D[k])LESSONS[i]=Object.assign({},LESSONS[i],D[k])})})();
function migrateLessons(){
 if(localStorage.fcp_merged==='1')return;
 DB.progress=(DB.progress||[]).map(function(p){const n=parseInt(String(p.id).slice(1),10);const t=LALIAS[n];return t===undefined?p:{id:'L'+t,date:p.date}});
 const seen=new Set();DB.progress=DB.progress.filter(function(p){if(seen.has(p.id))return false;seen.add(p.id);return true});
 save();localStorage.setItem('fcp_merged','1');
}

function boot(){migrateLessons();const p=DB.settings[0]&&DB.settings[0].pin;if(p&&!sessionStorage.unl){app.innerHTML='<div class="card"><h3>أدخل PIN</h3><input id="pi" type="password" inputmode="numeric"><button onclick="if(btoa(pi.value)===DB.settings[0].pin){sessionStorage.unl=1;route()}else toast(\'خطأ\')">دخول</button></div>';$('#nav').innerHTML='';return}route()}
boot();
