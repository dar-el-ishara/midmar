/* shell: dashboard, bottom nav, library, tools, account, lesson enhancements */
Object.assign(IC,{
home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
subj:'<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4z"/><path d="M20 5h-7"/><path d="M20 5v13h-7"/>',
lib:'<path d="M6 3h12v18l-6-4-6 4z"/>',
tools2:'<path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2-2z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
play:'<path d="M8 5l11 7-11 7z"/>',
check:'<path d="M5 12l5 5 9-10"/>',
heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'});
const profBanner=()=>((window.GEN&&GEN.profile)?`<div class="pbanner"><img src="${GEN.profile}" alt=""><div class="pcap">صورة تعريفية مولّدة</div></div>`:'');
const NAV=[['','home','الرئيسية'],['acad','subj','المواد'],['terms','terms','المصطلحات'],['lib','lib','مكتبتي'],['tools','tools2','الأدوات'],['me','user','حسابي']];
function navRender(k){const cur=(['acad','lib','tools','me','terms',''].includes(k))?k:(['sheet','plan','review','field','match','noeq','aid','water'].includes(k)?'tools':'');
 const act=cur;
 T.innerHTML=NAV.map(n=>`<button class="${n[0]===cur?'on':''}" onclick="location.hash='#/${n[0]}'" aria-label="${n[2]}">${ico(n[1],24)}<span>${n[2]}</span></button>`).join('')}
function ring(p,sz){const r=sz/2-6,c=2*Math.PI*r;return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" class="ring"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="#ffffff30" stroke-width="7"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="#d97706" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c*p/100} ${c}" transform="rotate(-90 ${sz/2} ${sz/2})"/><text style="direction:ltr;unicode-bidi:isolate" x="50%" y="53%" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-family="Cairo" font-weight="800" font-size="${sz/4.2}">${PC(p)}</text></svg>`}
function stats(){const st=AS.get(),subs=Object.values(window.ACAD||{});let tot=0,done=0;subs.forEach(S=>{const L=allLessons(S);tot+=L.length;done+=L.filter(l=>st.done[l.id]).length});return{st,subs,tot,done,p:tot?Math.round(done*100/tot):0,saved:Object.keys(st.save).filter(k=>st.save[k]).length}}
async function dash(){A.innerHTML='<div class="card">بيحمّل...</div>';await loadSubj();const g=stats(),st=g.st;
 let last=null;if(st.last)for(const S of g.subs){const[l]=findLesson(S,st.last);if(l){last=[S,l];break}}
 if(!last&&g.subs[0]){const S=g.subs[0],l=allLessons(S).find(x=>!st.done[x.id])||allLessons(S)[0];last=[S,l]}
 const grp=k=>TABS.filter(t=>t[4]===k).map(t=>`<button class="tile" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],26)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
 A.innerHTML=`<div class="hero"><div class="hero-t"><div><small>أهلاً بيك يا كابتن</small><h1>محمد علي حمزة</h1><div class="hs"><span>${NZ(g.done)} من ${AR(g.tot)} درس</span><span>${NZ(g.saved)} محفوظ</span></div></div>${ring(g.p,92)}</div>${last?`<button class="cta" onclick="location.hash='#/acad/${last[0].id}/l/${last[1].id}'"><span class="pl">${ico('play',22)}</span><span><small>${st.last?'كمّل من حيث وقفت':'ابدأ من هنا'}</small><b>${esc(last[1].ar)}</b></span></button>`:''}</div>`+
 `<div class="gl">موادي</div>`+g.subs.map(S=>{const p=pct(S,st),n=allLessons(S).length;return `<button class="subj" onclick="location.hash='#/acad/${S.id}'"><span class="no">${AR(S.no)}</span><span class="st"><b>${esc(S.ar)}</b><small>${AR(n)} درس · ${S.levels.length===3?'3 مستويات':AR(S.levels.length)+' مستوى'}</small>${bar(p)}</span><span class="pc">${PC(p)}</span></button>`}).join('')+`<div class="note">17 مادة مبنية بالكامل: كل مادة فيها فصول ودروس واختبارات ومراجع. وما لم يكتمل يُبنى قبل أن يظهر هنا.</div>`+
 `<div class="gl">التدريب والأقسام</div><div class="tiles">${grp('main').replace('class="tile"','class="tile"')}${grp('know')}${grp('pitch')}${grp('tools')}</div>`;scrollTo(0,0)}
async function libPage(){A.innerHTML='<div class="card">بيحمّل...</div>';await loadSubj();const st=AS.get(),rows=[];
 Object.values(window.ACAD).forEach(S=>S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>rows.push({S,lv,c,l,txt:(l.ar+' '+l.en+' '+l.intro+' '+(l.terms||[]).map(t=>t.join(' ')).join(' ')).toLowerCase()})))));
 let q='',f='all';
 A.innerHTML=hdr('مكتبتي','كل دروسك في مكان واحد: دوّر، صفّي، كمّل')+`<div class="sbox">${ico('search',22)}<input id="lq" placeholder="دوّر في الدروس والمصطلحات"></div><div class="fl" id="lf">${[['all','الكل'],['save','محفوظ'],['done','مكتمل'],['todo','لسه'],['b','مبتدئ'],['i','متوسط'],['a','متقدم']].map(x=>`<button data-f="${x[0]}" class="${x[0]==='all'?'on':''}">${x[1]}</button>`).join('')}</div><div id="ll"></div><div class="gl">أدوات المكتبة</div><div class="tiles"><button class="tile" onclick="location.hash='#/acad/terms'"><span class="ic">${ico('terms',26)}</span><span class="tx"><b>القاموس</b><small>مصطلحات الدروس</small></span></button><button class="tile" onclick="location.hash='#/acad/refs'"><span class="ic">${ico('subj',26)}</span><span class="tx"><b>المراجع</b><small>كل مصادر الدروس</small></span></button><button class="tile" onclick="location.hash='#/acad/vids'"><span class="ic">${ico('play',26)}</span><span class="tx"><b>الفيديوهات</b><small>اللينكات المتأكدة</small></span></button><button class="tile" onclick="location.hash='#/acad/saved'"><span class="ic">${ico('heart',26)}</span><span class="tx"><b>المحفوظات والملاحظات</b><small>دروسك وملاحظاتك</small></span></button><button class="tile" onclick="location.hash='#/acad/mist'"><span class="ic">${ico('check',26)}</span><span class="tx"><b>مراجعة الأخطاء</b><small>الأسئلة اللي غلطت فيها</small></span></button></div>`;
 const draw=()=>{const r=rows.filter(x=>(!q||x.txt.includes(q))&&(f==='all'||(f==='save'&&st.save[x.l.id])||(f==='done'&&st.done[x.l.id])||(f==='todo'&&!st.done[x.l.id])||x.lv.k===f));
 $('#ll').innerHTML=r.length?r.map(x=>`<button class="wk" onclick="location.hash='#/acad/${x.S.id}/l/${x.l.id}'"><i>${st.done[x.l.id]?ico('check',22):AR(x.l.id.replace(/\D/g,'')||'·')}</i><div><b>${esc(x.l.ar)}</b><br><small style="color:var(--mute)">${esc(x.S.ar)} · ${LVL[x.lv.k][2]}${st.save[x.l.id]?' · محفوظ':''}</small></div></button>`).join(''):'<div class="card">مفيش دروس مطابقة.</div>'};
 draw();$('#lq').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};$('#lf').onclick=e=>{const b=e.target.closest('button');if(!b)return;f=b.dataset.f;[...$('#lf').children].forEach(x=>x.classList.toggle('on',x===b));draw()};scrollTo(0,0)}
function toolsPage(){const g=k=>TABS.filter(t=>t[4]===k).map(t=>`<button class="tile" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],26)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
 A.innerHTML=hdr('الأدوات','أوراق وأدوات تستخدمها في الحصة')+`<div class="gl">أدواتي</div><div class="tiles">${g('tools')}</div><div class="gl">في الملعب</div><div class="tiles">${g('pitch')}</div>`;scrollTo(0,0)}
function offCard(){return;/* الصور بقت جوّه التطبيق، مفيش تنزيل */const s=OFF.stat();const tot=s.total||OFF.keys().length;const p=tot?Math.round(s.done*100/tot):0;const d=document.createElement('div');d.className='card';d.innerHTML='<h2 class="sec">صور الدروس أوفلاين</h2><p style="margin:0 0 8px;color:var(--mute)">'+(s.done?('محفوظ على الموبايل: '+AR(s.done)+' من '+AR(tot)+' صورة (حوالي '+AR(OFF.mb())+' ميجا).'):'مفيش صور محفوظة بعد. التنزيل يتم مرة واحدة، وبعدها تُفتح الدروس دون إنترنت.')+'</p><div class="pb"><i style="width:'+p+'%"></i></div><button class="btn" id="offdl" style="margin-top:10px">'+((s.done&&tot&&s.done>=tot)?'تحديث الصور':'نزّل الصور الآن')+'</button><button class="btn alt" id="offcl" style="margin-top:8px;width:100%">امسح الصور المحفوظة</button>';A.appendChild(d);
 const dl=document.getElementById('offdl'),cl=document.getElementById('offcl');
 if(dl)dl.onclick=function(){OFF.start();dl.textContent='بيشتغل...'};
 if(cl)cl.onclick=function(){if(confirm('ستُحذف الصور المحفوظة من الهاتف. لن يُحذف أي تقدم أو رمز. متأكد؟')){OFF.clear().then(function(){mePage()})}}}
async function mePage(){await loadSubj();const g=stats(),ex=Object.entries(g.st.exam||{});
 A.innerHTML=hdr('حسابي','بياناتك وتقدمك على الموبايل ده')+`<div class="card prof"><div class="av">${(window.GEN&&GEN.profile)?`<img src="${GEN.profile}" alt="">`:ico('user',34)}</div><div><b>محمد علي حمزة</b><br><span class="ph2">01094099234</span></div></div><div class="grid"><div class="stat"><b>${NZ(g.done)}/${AR(g.tot)}</b><span>دروس مكتملة</span></div><div class="stat"><b>${NZ(g.saved)}</b><span>دروس محفوظة</span></div><div class="stat"><b>${NZ(Object.keys(g.st.notes).filter(k=>g.st.notes[k]).length)}</b><span>ملاحظات</span></div><div class="stat"><b>${NZ(ex.length)}</b><span>امتحانات</span></div></div>`+(ex.length?`<div class="card"><h2 class="sec">نتائج الامتحانات</h2>${ex.map(([k,v])=>`<div class="chk"><span>${esc(k)}</span><small>${AR(v.s)} من ${AR(v.t)}</small></div>`).join('')}</div>`:'')+`<div class="card"><p style="margin:0 0 10px;color:var(--mute)">التقدم والملاحظات محفوظين على موبايلك بس.</p><button class="btn alt" id="what" onclick="window.showIntro&&window.showIntro()">ما هذا التطبيق؟</button> <button class="btn alt" id="lk">قفل التطبيق</button> <button class="btn dng" id="rs">مسح التقدم</button></div>`;
 $('#rs').onclick=()=>{if(confirm('هتمسح كل التقدم والملاحظات والمحفوظات من الموبايل ده. متأكد؟')){LS.set('acad',{done:{},quiz:{},notes:{},save:{},exam:{}});mePage()}};scrollTo(0,0)}
function route(){if(window.SRV&&!SRV.ready()){T.innerHTML='';return SRV.enter()}if(!ok()){T.innerHTML='';return route0()}const p=location.hash.replace(/^#\/?/,'').split('/'),k=p[0];
 if(k===''||k==='lib'||k==='tools'||k==='me'){paint('');A.classList.remove('in');void A.offsetWidth;A.classList.add('in');k===''?dash():k==='lib'?libPage():k==='tools'?toolsPage():mePage()}else route0();
 navRender(k);window.__rp&&(window.__rp.style.width='0')}
const _al=acadLesson;acadLesson=function(S,id,st){_al(S,id,st);const s=AS.get();s.last=id;AS.set(s);enhance()};
function enhance(){const hs=[...A.querySelectorAll('h2.sec')].slice(0,18);if(!hs.length)return;hs.forEach((h,i)=>h.id='s'+i);
 try{const G=window.GEN||{},F=G.fig||{},mm=location.hash.match(/#\/acad\/([^\/]+)\/l\/([^\/]+)/);if(mm){const key=mm[1]+'/'+mm[2];hs.forEach((h,i)=>{const u=F[key+'#'+i];if(u&&!(h.nextElementSibling&&h.nextElementSibling.className==='lfig')){const f=document.createElement('figure');f.className='lfig';f.innerHTML='<img src="'+u+'" alt="" loading="lazy">';h.after(f)}})}}catch(e){}
 const box=document.createElement('div');box.className='toc';box.innerHTML=hs.slice(0,4).map((h,i)=>`<button data-i="${i}">${esc(h.textContent.replace(/^[0-90-9]+\.\s*/,''))}</button>`).join('');box.onclick=e=>{const b=e.target.closest('button');if(b)document.getElementById('s'+b.dataset.i).scrollIntoView({behavior:'smooth',block:'start'})};
 const wrap=document.createElement('div');wrap.className='tocwrap';wrap.appendChild(box);const first=A.querySelector('.card');if(first)first.after(wrap);
 if(!window.__rp){const d=document.createElement('div');d.id='rp';d.innerHTML='<i></i>';document.body.appendChild(d);window.__rp=d.firstChild;addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;window.__rp.style.width=(m>0&&/\/l\//.test(location.hash)?Math.min(100,scrollY*100/m):0)+'%'},{passive:true})}}

/* ===== v21b: theme, charts, covers, board ===== */
const THEME=()=>LS.get('theme','dark');
const applyTheme=()=>{document.documentElement.setAttribute('data-theme',THEME());const m=document.querySelector('meta[name=theme-color]');if(m)m.content=THEME()==='dark'?'#14171a':'#F3F6FA'};
applyTheme();
IC.sun='<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>';
IC.moon='<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>';
IC.board='<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18"/><circle cx="12" cy="12" r="2.5"/>';
const themeBtn=()=>`<button class="thm" id="thm" aria-label="تبديل المظهر">${ico(THEME()==='dark'?'sun':'moon',20)}</button>`;
const bindTheme=()=>{const b=document.getElementById('thm');if(b)b.onclick=()=>{LS.set('theme',THEME()==='dark'?'light':'dark');applyTheme();b.innerHTML=ico(THEME()==='dark'?'sun':'moon',20)}};
const FSZ=()=>{const v=Number(LS.get('fsz',100));return v>=90&&v<=150?v:100};
const applyFS=()=>{const z=FSZ()/100;document.body.style.zoom=z;document.documentElement.style.setProperty('--fsz',z)};
const fsBtn=()=>`<button class="thm" id="fsb" aria-label="حجم الخط" style="font-weight:800;font-size:12px;letter-spacing:0">${PC(FSZ())}</button>`;
const bindFS=()=>{const b=document.getElementById('fsb');if(b)b.onclick=()=>{const n=FSZ()>=130?100:FSZ()+15;LS.set('fsz',n);applyFS();b.textContent=AR(n)+'٪'}};
applyFS();
function cover(S){const W=360,H=120,fig=[0,1,2,3,4].map(i=>{const x=50+i*65,s=.6+i*.1,y=70;return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#c8102e" stroke-width="3" stroke-linecap="round" fill="none" opacity="${.35+i*.16}"><circle cx="0" cy="-34" r="7" fill="#c8102e"/><path d="M0-26v26M0-18l-${10+i*2} 8M0-18l${10+i*2} 6M0 0l-${8+i*3} 24M0 0l${10+i*2} 22"/></g>`}).join('');
 return `<svg class="cov" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="رسم توضيحي لتسلسل حركة"><defs><linearGradient id="cg${S.id}" x1="0" x2="1"><stop offset="0" stop-color="#f7e6e2"/><stop offset="1" stop-color="#fbeed3"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#cg${S.id})"/><g stroke="#e2d9c6" stroke-width="1.5" fill="none"><rect x="8" y="8" width="${W-16}" height="${H-16}" rx="6"/><path d="M${W/2} 8v${H-16}"/><circle cx="${W/2}" cy="${H/2}" r="22"/></g>${fig}<path d="M30 104h300" stroke="#d97706" stroke-width="2" stroke-dasharray="4 5"/><path d="M322 99l9 5-9 5" stroke="#d97706" stroke-width="2" fill="none"/></svg>`}
function bars(items,h){h=h||110;const n=items.length,W=320,bw=Math.min(34,(W-20)/n-8);return `<svg viewBox="0 0 ${W} ${h+34}" xmlns="http://www.w3.org/2000/svg" role="img">`+[0,50,100].map(v=>{const y=8+h-(v*h/100);return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width="1"/><text x="${W}" y="${y-2}" font-size="9" text-anchor="end" fill="var(--mute)" font-family="Cairo">${PC(v)}</text>`}).join('')+items.map((it,i)=>{const x=10+i*((W-20)/n)+((W-20)/n-bw)/2,bh=Math.max(2,it.v*h/100);return `<rect x="${x}" y="${8+h-bh}" width="${bw}" height="${bh}" rx="5" fill="${it.v>=70?'var(--em)':'var(--gold)'}"/><text x="${x+bw/2}" y="${h+26}" font-size="10" text-anchor="middle" fill="var(--mute)" font-family="Cairo">${esc(it.l)}</text>`}).join('')+'</svg>'}
function line(vals,labels){const W=320,H=100,mx=Math.max(3,...vals),px=i=>14+i*(W-28)/(vals.length-1),py=v=>8+H-(v*H/mx),pts=vals.map((v,i)=>px(i)+','+py(v)).join(' ');
 return `<svg viewBox="0 0 ${W} ${H+30}" xmlns="http://www.w3.org/2000/svg" role="img"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8102e" stop-opacity=".35"/><stop offset="1" stop-color="#c8102e" stop-opacity="0"/></linearGradient></defs>`+[0,.5,1].map(f=>`<line x1="0" x2="${W}" y1="${8+H-f*H}" y2="${8+H-f*H}" stroke="var(--line)"/>`).join('')+`<polygon points="${px(0)},${8+H} ${pts} ${px(vals.length-1)},${8+H}" fill="url(#lg)"/><polyline points="${pts}" fill="none" stroke="var(--em)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`+vals.map((v,i)=>`<circle cx="${px(i)}" cy="${py(v)}" r="3.5" fill="var(--card)" stroke="var(--em)" stroke-width="2"/><text x="${px(i)}" y="${H+26}" font-size="10" text-anchor="middle" fill="var(--mute)" font-family="Cairo">${labels[i]}</text>`).join('')+'</svg>'}
const dayKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DN=['ح','ن','ث','ر','خ','ج','س'];
function last7(st){const out=[],lb=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);out.push((st.log||{})[dayKey(d)]||0);lb.push(DN[d.getDay()])}return[out,lb]}
function charts(g){const st=g.st,q=Object.entries(st.quiz||{}).map(([id,v])=>{let t='';for(const S of g.subs){const[l]=findLesson(S,id);if(l){t=l.id;break}}return{l:t,v:Math.round(v.s*100/v.t)}}).slice(-8);const[a,lb]=last7(st);
 return `<div class="ch"><h3>نتائج اختباراتك (حسب درس)</h3>${q.length?bars(q):'<p class="em">لم تُؤدِّ أي اختبار درس بعد. بمجرد أن تؤدي اختبارًا يظهر عمود لكل درس بنتيجته الفعلية.</p>'}</div><div class="ch"><h3>نشاطك آخر 7 أيام (اختبارات اتحلّت)</h3>${line(a,lb)}<p class="em">${a.some(x=>x)?'':'الأيام فاضية لأنك لسه ماحلّتش اختبارات. بيتسجّل من دلوقتي.'}</p></div>`}
async function dash(){A.innerHTML='<div class="card">بيحمّل...</div>';await loadSubj();const g=stats(),st=g.st;
 let last=null;if(st.last)for(const S of g.subs){const[l]=findLesson(S,st.last);if(l){last=[S,l];break}}
 if(!last&&g.subs[0]){const S=g.subs[0],l=allLessons(S).find(x=>!st.done[x.id])||allLessons(S)[0];last=[S,l]}
 const qs=Object.values(st.quiz||{}),avg=qs.length?Math.round(qs.reduce((a,v)=>a+v.s*100/v.t,0)/qs.length):null,ex=Object.keys(st.exam||{}).length;
 const grp=k=>TABS.filter(t=>t[4]===k).map(t=>`<button class="tile" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],26)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
 A.innerHTML=`<div class="hero"><div class="hero-t"><div><small>أهلاً بيك يا كابتن</small><h1>محمد علي حمزة</h1><div class="hs"><span>${NZ(g.done)} من ${AR(g.tot)} درس</span></div></div><div style="display:flex;flex-direction:column;align-items:center;gap:8px">${themeBtn()}${fsBtn()}${ring(g.p,84)}</div></div>${last?`<button class="cta" onclick="location.hash='#/acad/${last[0].id}/l/${last[1].id}'"><span class="pl">${ico('play',22)}</span><span><small>${st.last?'كمّل من حيث وقفت':'ابدأ من هنا'}</small><b>${esc(last[1].ar)}</b></span></button>`:''}</div>`+`<button class="bigb" onclick="location.hash='#/acad'"><i>${ico('subj',30)}</i><span><b>الأكاديمية</b><small>دروس مرئية ورسومات واختبارات</small></span><em>←</em></button>`+
 `<div class="sg"><div class="sc"><small>دروس مكتملة</small><b>${NZ(g.done)}/${AR(g.tot)}</b><span>من المواد المبنية</span></div><div class="sc"><small>متوسط الاختبارات</small><b>${avg===null?'—':AR(avg)+'٪'}</b><span>${AR(qs.length)} اختبار</span></div><div class="sc"><small>دروس محفوظة</small><b>${NZ(g.saved)}</b><span>في مكتبتك</span></div><div class="sc"><small>امتحانات المستوى</small><b>${NZ(ex)}</b><span>اتحلّت</span></div></div>`+
 `<div class="gl">موادي</div>`+g.subs.map(S=>{const p=pct(S,st),n=allLessons(S).length;return `<button class="subj cv2" onclick="location.hash='#/acad/${S.id}'">${cover(S)}<span class="row2"><span class="no">${AR(S.no)}</span><span class="st"><b>${esc(S.ar)}</b><small>${AR(n)} درس · ${S.levels.length===3?'3 مستويات':AR(S.levels.length)+' مستوى'}</small>${bar(p)}</span><span class="pc">${PC(p)}</span></span></button>`}).join('')+`<div class="note">17 مادة مبنية بالكامل. وما لم يكتمل يُبنى قبل أن يظهر هنا.</div>`+
 `<div class="gl">تقدّمك</div>`+charts(g)+`<div class="gl">التدريب والأقسام</div><div class="tiles">${grp('main')}${grp('know')}${grp('pitch')}${grp('tools')}</div>`;bindTheme();bindFS();scrollTo(0,0)}
function toolsPage(){const g=k=>TABS.filter(t=>t[4]===k).map(t=>`<button class="tile" style="--ac:${SEC[t[0]][0]};--ab:${SEC[t[0]][1]}" onclick="location.hash='#/${t[0]}'"><span class="ic">${ico(t[1],26)}</span><span class="tx"><b>${t[2]}</b><small>${t[3]}</small></span></button>`).join('');
 A.innerHTML=hdr('الأدوات','أوراق وأدوات تستخدمها في الحصة')+`<div class="gl">لوحة التشكيل</div><div class="tiles"><button class="tile" style="--ac:#c8102e;--ab:#fbe7dc" onclick="location.hash='#/board'"><span class="ic">${ico('board',26)}</span><span class="tx"><b>لوحة التشكيل</b><small>رتّب اللاعبين على الملعب واكتب أسماءهم</small></span></button></div><div class="gl">أدواتي</div><div class="tiles">${g('tools')}</div><div class="gl">في الملعب</div><div class="tiles">${g('pitch')}</div>`;scrollTo(0,0)}
const FORM={'4-3-3':[[50,126],[15,100],[38,100],[62,100],[85,100],[28,70],[50,74],[72,70],[20,34],[50,28],[80,34]],'4-4-2':[[50,126],[15,100],[38,100],[62,100],[85,100],[15,68],[38,72],[62,72],[85,68],[36,32],[64,32]],'3-5-2':[[50,126],[25,100],[50,104],[75,100],[10,66],[30,76],[50,70],[70,76],[90,66],[36,32],[64,32]],'4-2-3-1':[[50,126],[15,100],[38,100],[62,100],[85,100],[36,80],[64,80],[20,54],[50,58],[80,54],[50,28]],'7 لاعبين 2-3-1':[[50,126],[30,98],[70,98],[18,68],[50,72],[82,68],[50,34]],'9 لاعبين 3-3-2':[[50,126],[20,100],[50,104],[80,100],[20,70],[50,74],[80,70],[36,34],[64,34]]};
function boardPage(){const bd=LS.get('board',{f:'4-3-3',n:{}}),keys=Object.keys(FORM);if(!FORM[bd.f])bd.f=keys[0];
 const draw=()=>{const P=FORM[bd.f];let s=`<svg class="pitch" viewBox="0 0 100 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ملعب بتشكيل ${bd.f}"><defs><pattern id="gs" width="100" height="14" patternUnits="userSpaceOnUse"><rect width="100" height="7" fill="#262B33"/><rect y="7" width="100" height="7" fill="#20252C"/></pattern></defs><rect width="100" height="140" fill="url(#gs)"/><g fill="none" stroke="#F2E8D5cc" stroke-width=".6"><rect x="3" y="3" width="94" height="134"/><path d="M3 70h94"/><circle cx="50" cy="70" r="10"/><rect x="25" y="3" width="50" height="18"/><rect x="25" y="119" width="50" height="18"/><rect x="38" y="3" width="24" height="7"/><rect x="38" y="130" width="24" height="7"/></g>`;
 P.forEach((p,i)=>{const nm=(bd.n[bd.f+i]||'').trim();s+=`<circle cx="${p[0]}" cy="${p[1]}" r="5.2" fill="${i?'#1f2328':'#d97706'}" stroke="#d97706" stroke-width="1"/><text x="${p[0]}" y="${p[1]+1.6}" font-size="5" fill="${i?'#fff':'#1f2328'}" text-anchor="middle" font-family="Cairo" font-weight="800">${AR(i+1)}</text>${nm?`<text x="${p[0]}" y="${p[1]+10}" font-size="3.8" fill="#fff" text-anchor="middle" font-family="Cairo" font-weight="700" paint-order="stroke" stroke="#1f2328" stroke-width=".9">${esc(nm.slice(0,12))}</text>`:''}`});
 $('#pt').innerHTML=s+'</svg>';$('#pn').innerHTML=P.map((p,i)=>`<label>${AR(i+1)}<input data-i="${i}" value="${esc(bd.n[bd.f+i]||'')}" placeholder="${i?'لاعب':'حارس'}" maxlength="14"></label>`).join('')};
 A.innerHTML=hdr('لوحة التشكيل','اختار التشكيل واكتب أسماء لاعبيك')+`<div class="fm" id="fm">${keys.map(k=>`<button data-k="${k}" class="${k===bd.f?'on':''}">${k}</button>`).join('')}</div><div id="pt"></div><div class="pl-list" id="pn"></div><p style="color:var(--mute);font-size:13px">الأسماء بتتحفظ على موبايلك لكل تشكيل. اللاعب 1 هو الحارس.</p><button class="btn dng" id="cl">امسح أسماء التشكيل ده</button>`;
 draw();$('#fm').onclick=e=>{const b=e.target.closest('button');if(!b)return;bd.f=b.dataset.k;LS.set('board',bd);[...$('#fm').children].forEach(x=>x.classList.toggle('on',x===b));draw()};
 $('#pn').oninput=e=>{const i=e.target.dataset.i;if(i===undefined)return;bd.n[bd.f+i]=e.target.value;LS.set('board',bd);const sc=window.scrollY;const P=FORM[bd.f];draw2(i)};
 function draw2(i){const act=document.activeElement&&document.activeElement.dataset.i;const pn=$('#pn').innerHTML;draw();$('#pn').querySelectorAll('input').forEach(x=>{x.value=esc2(bd.n[bd.f+x.dataset.i]||'')});const el=$('#pn').querySelector(`input[data-i="${act}"]`);if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}}
 function esc2(v){return v}
 $('#cl').onclick=()=>{keys.length&&Object.keys(bd.n).filter(k=>k.startsWith(bd.f)).forEach(k=>delete bd.n[k]);LS.set('board',bd);draw()};scrollTo(0,0)}
async function mePage(){await loadSubj();const g=stats(),ex=Object.entries(g.st.exam||{});
 A.innerHTML=hdr('حسابي','بياناتك وتقدمك على الموبايل ده')+`<div class="card prof"><div class="av">${(window.GEN&&GEN.profile)?`<img src="${GEN.profile}" alt="">`:ico('user',34)}</div><div><b>محمد علي حمزة</b><br><span class="ph2">01094099234</span></div></div><div class="gl">المظهر</div><div class="tg-th"><button data-t="dark" class="${THEME()==='dark'?'on':''}">داكن</button><button data-t="light" class="${THEME()==='light'?'on':''}">فاتح</button></div><div class="sg"><div class="sc"><small>دروس مكتملة</small><b>${NZ(g.done)}/${AR(g.tot)}</b></div><div class="sc"><small>دروس محفوظة</small><b>${NZ(g.saved)}</b></div><div class="sc"><small>ملاحظات</small><b>${NZ(Object.keys(g.st.notes).filter(k=>g.st.notes[k]).length)}</b></div><div class="sc"><small>امتحانات</small><b>${NZ(ex.length)}</b></div></div>`+(ex.length?`<div class="card"><h2 class="sec">نتائج الامتحانات</h2>${ex.map(([k,v])=>`<div class="chk"><span>${esc(k)}</span><small>${AR(v.s)} من ${AR(v.t)}</small></div>`).join('')}</div>`:'')+`<div class="card"><p style="margin:0 0 10px;color:var(--mute)">التقدم والملاحظات محفوظين على موبايلك بس.</p><button class="btn alt" id="what" onclick="window.showIntro&&window.showIntro()">ما هذا التطبيق؟</button> <button class="btn alt" id="lk">قفل التطبيق</button> <button class="btn dng" id="rs">مسح التقدم</button></div>`;
 document.querySelector('.tg-th').onclick=e=>{const b=e.target.closest('button');if(!b)return;LS.set('theme',b.dataset.t);applyTheme();[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))};
 $('#rs').onclick=()=>{if(confirm('هتمسح كل التقدم والملاحظات والمحفوظات من الموبايل ده. متأكد؟')){LS.set('acad',{done:{},quiz:{},notes:{},save:{},exam:{}});mePage()}};offCard();scrollTo(0,0)}
function route(){if(window.SRV&&!SRV.ready()){T.innerHTML='';return SRV.enter()}if(!ok()){T.innerHTML='';return route0()}const p=location.hash.replace(/^#\/?/,'').split('/'),k=p[0];
 if(k===''||k==='lib'||k==='tools'||k==='me'||k==='board'){paint('');A.classList.remove('in');void A.offsetWidth;A.classList.add('in');k===''?dash():k==='lib'?libPage():k==='tools'||k==='board'&&0?toolsPage():k==='board'?boardPage():mePage()}else route0();
 navRender(k==='board'?'tools':k);window.__rp&&(window.__rp.style.width='0')}
const _en=enhance;enhance=function(){_en();const b=document.getElementById('qs');if(b){const o=b.onclick;b.onclick=function(){o.call(this);if(document.querySelector('#qr .ok,#qr .warn')){const s=AS.get();s.log=s.log||{};const k=dayKey(new Date());s.log[k]=(s.log[k]||0)+1;AS.set(s)}}}};

addEventListener('hashchange',route);route();
if('serviceWorker' in navigator){let _r=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(_r&&!window.__rl){window.__rl=1;location.reload()}_r=true})}

/* ===== v27: قائمة جانبية، مسار الصفحة، ابدأ من هنا، لوحة المدرب ===== */
(function(){
const MENU=[
 [' ','الرئيسية','#/',null],
 [' ','المواد (الأكاديمية)',null,[['النمو والتطور الحركي','#/acad/s1'],['كل المواد','#/acad'],['مراجعة الأخطاء','#/acad/mist'],['فيديوهات','#/acad/vids'],['قاموس المصطلحات','#/terms']]],
 [' ','التدريب حسب سنة الميلاد',null,[['مواليد 2022 (ألعاب بس)','#/train/2022'],['مواليد 2020 (ألعاب بس)','#/train/2020'],['مواليد 2017','#/train/2017'],['مواليد 2015','#/train/2015'],['مواليد 2013','#/train/2013']]],
 ['','إنجليزي في الملعب','#/en',null],
 [' ','الأدوات',null,[['ورقة الحضور والتقييم','#/sheet'],['تحضير الحصة','#/plan'],['مراجعة المدرب','#/review'],['لوحة التكتيك','#/board'],['في الملعب: المدرب','#/field'],['المباريات والخطط','#/match'],['إسعافات الملعب','#/aid'],['الماية والحر','#/water'],['لو الأدوات ناقصة','#/noeq']]],
 [' ','اعرف أكتر',null,[['النمو والحركة','#/grow'],['علم النفس','#/psy'],['التعب والراحة','#/tired']]],
 ['','مكتبتي','#/lib',null],
 [' ','حسابي','#/me',null]];
function menuHtml(){const h=location.hash||'#/';return MENU.map(m=>m[3]?`<details class="mg" ${m[3].some(x=>h.startsWith(x[1]))?'open':''}><summary><i>${m[0]}</i>${m[1]}</summary>${m[3].map(x=>`<a href="${x[1]}" class="${h===x[1]?'on':''}">${x[0]}</a>`).join('')}</details>`:`<a class="mt ${h===m[2]||(m[2]==='#/'&&h==='#')?'on':''}" href="${m[2]}"><i>${m[0]}</i>${m[1]}</a>`).join('')}
function ensure(){if(document.getElementById('side'))return;
 const b=document.createElement('button');b.id='mbtn';b.setAttribute('aria-label','القائمة');b.innerHTML=' <span>القائمة</span>';document.body.appendChild(b);
 const o=document.createElement('div');o.id='ov';document.body.appendChild(o);
 const s=document.createElement('aside');s.id='side';document.body.appendChild(s);
 const open=v=>{document.body.classList.toggle('mopen',v);if(v)s.innerHTML=`<div class="sh"><b>${BRAND}</b><button id="mx" aria-label="إغلاق"><span data-mdm-ic="x"></span></button></div>`+menuHtml()};
 b.onclick=()=>open(true);o.onclick=()=>open(false);s.addEventListener('click',e=>{if(e.target.id==='mx'||e.target.closest('a'))open(false)});
 window._menuRefresh=()=>{if(window.matchMedia('(min-width:900px)').matches)s.innerHTML=`<div class="sh"><b>${BRAND}</b></div>`+menuHtml()};
 addEventListener('resize',window._menuRefresh)}
const NM={en:'إنجليزي في الملعب',acad:'المواد',train:'التدريب',lib:'مكتبتي',me:'حسابي',tools:'الأدوات',sheet:'الحضور والتقييم',plan:'تحضير الحصة',review:'مراجعة المدرب',board:'لوحة التكتيك',terms:'المصطلحات',grow:'النمو والحركة',psy:'علم النفس',tired:'التعب والراحة',field:'المدرب في الملعب',match:'المباريات والخطط',noeq:'لو الأدوات ناقصة',aid:'إسعافات الملعب',water:'الماية والحر'};
function crumbs(){const p=location.hash.replace(/^#\/?/,'').split('/').filter(x=>x!=='');if(!p.length)return null;
 const c=[['الرئيسية','#/']];let k=p[0];c.push([NM[k]||k,'#/'+k]);
 if(k==='train'&&p[1]){c.push(['مواليد '+AR(p[1]),'#/train/'+p[1]]);if(p[2])c.push(['الأسبوع '+AR(p[2]),null])}
 if(k==='acad'&&p[1]){const S=(window.ACAD||{})[p[1]];if(S){c.push([S.ar,'#/acad/'+S.id]);if(p[2]==='l'&&p[3]){const f=findLesson(S,p[3]);if(f[0])c.push([f[0].ar,null])}else if(p[2]==='chq')c.push(['اختبار الباب',null]);else if(p[2]==='exam')c.push(['امتحان المستوى',null])}else if(p[1]==='mist')c.push(['مراجعة الأخطاء',null]);else if(p[1]==='vids')c.push(['فيديوهات',null])}
 c[c.length-1][1]=null;return c}
function paintCrumb(){const c=crumbs();const old=document.getElementById('crumb');if(old)old.remove();if(!c)return;const A_=document.getElementById('app');
 A_.insertAdjacentHTML('afterbegin',`<nav id="crumb" class="crumb">${c.map((x,i)=>x[1]?`<a href="${x[1]}">${esc(x[0])}</a>`:`<b>${esc(x[0])}</b>`).join('<span>‹</span>')}</nav>`)}
function startCard(){const st=AS.get();const S=(window.ACAD||{}).s1;if(!S)return '';const ls=allLessons(S);const nxt=ls.find(l=>!st.done[l.id])||ls[0];const dn=ls.filter(l=>st.done[l.id]).length;
 return `<div class="card sh2"><div class="gtag">ابدأ من هنا</div><h2 class="sec">خطتك بخطوات بسيطة</h2><div class="stp"><div><i>1</i><span>افتح درس: <b>${esc(nxt.ar)}</b><br><button class="btn" onclick="location.hash='#/acad/${S.id}/l/${nxt.id}'">${dn?'كمّل الدرس':'ابدأ الدرس'}</button></span></div><div><i>2</i><span>خلّص الاختبار القصير في آخر الدرس.</span></div><div><i>3</i><span>طبّق لعبة الأسبوع في التدريب.<br><button class="btn alt" onclick="location.hash='#/train/2022'">لعب الصغار</button> <button class="btn alt" onclick="location.hash='#/train/2017'">باقي الفئات</button></span></div></div></div>`}

function attInfo(){const P=LS.get('players',[]),att=LS.get('att',{}),ds=Object.keys(att).sort(),d=ds[ds.length-1],pr=d?att[d].length:0;return{P,d,pr,n:P.length,att}}
function donut(a,b,sz,c1){const t=Math.max(1,b),cc=2*Math.PI*40,l=cc*Math.min(a,t)/t;return `<svg viewBox="0 0 100 100" width="${sz}" height="${sz}"><circle cx="50" cy="50" r="40" fill="none" stroke="#181513" stroke-width="12"/><circle cx="50" cy="50" r="40" fill="none" stroke="${c1}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${l} ${cc-l}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor" font-family="Cairo" style="direction:ltr">${NZ(a)}/${AR(b)}</text></svg>`}
function idCards(){const tm=LS.get('team',{n:'اسم الأكاديمية'}),I=attInfo(),mic=LS.get('micro',[0,0,0,0,0,0,0]),wk=mic.reduce((a,b)=>a+b,0);
 return `<div class="idc"><button class="ic2" id="tmn"><small>هوية الفريق</small><b>${esc(tm.n)}</b><span>دوس لتغيير الاسم</span></button><div class="ic2"><small>آخر حضور ${I.d?AR(I.d):''}</small><b>${I.n?AR(I.pr)+' من '+AR(I.n):'مفيش لاعبين'}</b><span>${I.n?'من ورقة الحضور':'ضيف لاعبين في ورقة الحضور'}</span></div><div class="ic2"><small>حصص الأسبوع</small><b>${AR(wk)} دقيقة</b><span>من لوحة الأسبوع</span></div></div>`}
function squadCard(){const I=attInfo();return `<div class="card"><h2 class="sec">الحضور وآخر قائمة</h2>${I.n?`<div class="dn">${donut(I.pr,I.n,120,'#c8102e')}<div class="lg"><div><u style="background:#c8102e"></u>حاضر ${AR(I.pr)}</div><div><u style="background:#181513"></u>غايب ${AR(I.n-I.pr)}</div></div></div><div class="sq">${I.P.slice(0,12).map((p,i)=>`<button onclick="location.hash='#/sheet/p${i}'"><u class="${I.d&&I.att[I.d].includes(i)?'y':''}"></u>${esc(p.n)}</button>`).join('')}</div>`:'<p style="color:var(--mute)">لم تُضف لاعبين بعد. أضفهم من ورقة الحضور، وبعدها يظهر المخطط والقائمة هنا.</p>'}<button class="btn alt" onclick="location.hash='#/sheet'">افتح ورقة الحضور</button></div>`}
const MK='coach-micro',LK='coach-lineup';

const FMT={'5':{n:5,L:37,W:27,src:'FA',fm:{'1-2-1':[1,2,1],'2-2':[2,2],'1-1-2':[1,1,2]}},
'6':{n:6,L:46,W:32,src:'est',fm:{'2-2-1':[2,2,1],'1-2-2':[1,2,2],'2-1-2':[2,1,2]}},
'7':{n:7,L:55,W:37,src:'FA',fm:{'3-2-1':[3,2,1],'2-3-1':[2,3,1],'2-1-2-1':[2,1,2,1],'3-1-2':[3,1,2]}},
'11':{n:11,L:91,W:55,src:'FA',fm:{'4-3-3':[4,3,3],'4-4-2':[4,4,2],'4-2-3-1':[4,2,3,1],'3-5-2':[3,5,2],'4-5-1':[4,5,1]}}};
function layout(f,fm){const rows=FMT[f].fm[fm],W=100,r=FMT[f],H=Math.round(100*r.L/r.W),pts=[[50,H-7,'حارس']],top=H*.74,bot=H*.14;
 rows.forEach((n,ri)=>{const y=rows.length==1?(top+bot)/2:top-(top-bot)*ri/(rows.length-1),lab=ri==0?'د':ri==rows.length-1?'ه':'و';for(let j=0;j<n;j++)pts.push([(j+1)*100/(n+1),y,lab])});return {pts,H}}
function board(){const st=LS.get('lfmt',{f:'11',fm:'4-3-3'});if(!FMT[st.f]||!FMT[st.f].fm[st.fm]){st.f='11';st.fm='4-3-3'}
 const r=FMT[st.f],{pts,H}=layout(st.f,st.fm),key=st.f+'_'+st.fm,all=LS.get('lineup2',{}),lu=all[key]||(key=='11_4-3-3'?LS.get('lineup',{}):{}),k=Math.min(1,Math.max(.7,H/130)),pr=r.n>8?5.2:6.2,fs=r.n>8?3.8:4.4,bw=40,bh=Math.round(H*.15),cr=Math.round(H*.11);
 const fb=Object.keys(FMT).map(f=>`<button class="chipb ${f==st.f?'on':''}" data-f="${f}" style="white-space:nowrap;padding:8px 10px">${AR(f)} ضد ${AR(f)}</button>`).join(''),mb=Object.keys(r.fm).map(m=>`<button class="chipb ${m==st.fm?'on':''}" data-m="${m}" style="white-space:nowrap;padding:8px 10px"><bdi dir="ltr">${m.split('-').map(AR).join('-')}</bdi></button>`).join('');
 return `<div class="card"><h2 class="sec">لوحة التشكيل (${AR(st.f)} ضد ${AR(st.f)})</h2><div class="chips">${fb}</div><div class="chips">${mb}</div><small style="color:var(--mute)">اللاعبين: حارس + ${AR(r.n-1)}. الملعب ${AR(r.L)}×${AR(r.W)} متر ${r.src=='FA'?'(الحجم الموصى به من جدول الاتحاد الإنجليزي FA، ويفضل ضبطه حسب ملعبك)':'(تقدير مني، مفيش رقم رسمي مذكور لـ6 ضد 6 في جدول FA)'}. أسماء التشكيلات عامة. دوس على لاعب واكتب اسمه.</small><svg viewBox="0 0 100 ${H}" class="lpitch" style="max-height:480px;width:100%"><rect x="2" y="2" width="96" height="${H-4}" rx="3" fill="#5a2a18" stroke="#ffffff88"/><line x1="2" y1="${H/2}" x2="98" y2="${H/2}" stroke="#ffffff55"/><circle cx="50" cy="${H/2}" r="${cr}" fill="none" stroke="#ffffff55"/><rect x="${50-bw/2}" y="2" width="${bw}" height="${bh}" fill="none" stroke="#ffffff55"/><rect x="${50-bw/2}" y="${H-2-bh}" width="${bw}" height="${bh}" fill="none" stroke="#ffffff55"/>${pts.map((p,i)=>`<g class="lp" data-i="${i}"><circle cx="${p[0]}" cy="${p[1]}" r="${pr}" fill="#1f2328" stroke="#d97706" stroke-width="1"/><text x="${p[0]}" y="${p[1]+1.5}" text-anchor="middle" font-size="${fs}" fill="#fff" font-family="Cairo">${esc((lu[i]||p[2]).slice(0,6))}</text></g>`).join('')}</svg></div>`}
function panel(){const g=stats(),mic=LS.get('micro',[0,0,0,0,0,0,0]),days=['س','ح','ن','ث','ر','خ','ج'],mx=Math.max(60,...mic);
 const done=g.done,saved=g.saved,rest=Math.max(0,g.tot-done);const tot=Math.max(1,g.tot),cc=2*Math.PI*40;let off=0;const seg=(v,col)=>{const l=cc*v/tot,s=`<circle cx="50" cy="50" r="40" fill="none" stroke="${col}" stroke-width="12" stroke-dasharray="${l} ${cc-l}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=l;return s};
 const bd=board();
 return `<div class="gl">لوحة المدرب</div>${idCards()}<div class="pn2">${squadCard()}${bd}
 <div class="card"><h2 class="sec">أسبوع الحصص (دقايق)</h2><small style="color:var(--mute)">دوس على يوم واكتب دقايق الحصة</small><div class="mbars">${mic.map((v,i)=>`<button class="mb2" data-d="${i}"><div class="bt2"><i style="height:${Math.round(v/mx*100)}%"></i></div><b>${AR(v)}</b><span>${days[i]}</span></button>`).join('')}</div><div class="mini m1"><b>إجمالي الأسبوع: ${AR(mic.reduce((a,b)=>a+b,0))} دقيقة</b></div></div>
 <div class="card"><h2 class="sec">تقدمك في الدروس</h2><div class="dn"><svg viewBox="0 0 100 100" width="120" height="120"><circle cx="50" cy="50" r="40" fill="none" stroke="#181513" stroke-width="12"/>${seg(done,'#c8102e')}${seg(Math.max(0,Math.min(saved,rest)),'#d97706')}<text x="50" y="56" text-anchor="middle" font-size="18" font-weight="800" fill="currentColor" font-family="Cairo">${PC(g.p)}</text></svg><div class="lg"><div><u style="background:#c8102e"></u>أتممت ${NZ(done)}</div><div><u style="background:#d97706"></u>محفوظة ${AR(saved)}</div><div><u style="background:#181513"></u>باقي ${AR(rest)}</div></div></div></div></div>`}
function wirePanel(){const tn=document.getElementById('tmn');if(tn)tn.onclick=()=>{const t=LS.get('team',{n:''}),v=prompt('اسم الأكاديمية أو الفريق',t.n);if(v!==null&&v.trim()){LS.set('team',{n:v.trim()});route()}};document.querySelectorAll('[data-f]').forEach(e=>e.onclick=()=>{const f=e.dataset.f;LS.set('lfmt',{f:f,fm:Object.keys(FMT[f].fm)[0]});route()});document.querySelectorAll('[data-m]').forEach(e=>e.onclick=()=>{const t=LS.get('lfmt',{f:'11',fm:'4-3-3'});t.fm=e.dataset.m;LS.set('lfmt',t);route()});document.querySelectorAll('.lp').forEach(e=>e.onclick=()=>{const st=LS.get('lfmt',{f:'11',fm:'4-3-3'}),key=st.f+'_'+st.fm,all=LS.get('lineup2',{}),i=+e.dataset.i,lu=all[key]||(key=='11_4-3-3'?LS.get('lineup',{}):{}),v=prompt('اسم اللاعب',lu[i]||'');if(v!==null){lu[i]=v.trim();all[key]=lu;LS.set('lineup2',all);route()}});
 document.querySelectorAll('.mb2').forEach(e=>e.onclick=()=>{const i=+e.dataset.d,m=LS.get('micro',[0,0,0,0,0,0,0]),v=prompt('دقايق الحصة في اليوم ده',m[i]);if(v!==null){const n=parseInt(String(v).replace(/[0-9]/g,c=>'0123456789'.indexOf(c)),10);m[i]=isNaN(n)?0:Math.max(0,Math.min(240,n));LS.set('micro',m);route()}})}
function post(){try{ensure();window._menuRefresh();const h=location.hash.replace(/^#\/?/,'');if(h===''){const bb=document.querySelector('#app .bigb');if(bb&&!document.querySelector('#app .sh2')){bb.insertAdjacentHTML('afterend',startCard());const mo=[...document.querySelectorAll('#app .gl')].find(x=>x.textContent.trim()==='موادي');if(mo)mo.insertAdjacentHTML('beforebegin',panel());else document.getElementById('app').insertAdjacentHTML('beforeend',panel());wirePanel()}}
 if(location.hash==='#/tools'&&!document.querySelector('#app .tsum')){const h=document.querySelector('#app .hd,#app h1');const I=attInfo();const rv=LS.get('rev',[]),pl=LS.get('plans',[]);const bx=`<div class="card tsum"><div class="idc"><div class="ic2"><small>لاعبين</small><b>${AR(I.n)}</b><span>في ورقة الحضور</span></div><div class="ic2"><small>خطط حصص</small><b>${AR(pl.length)}</b><span>محفوظة</span></div><div class="ic2"><small>مراجعات</small><b>${AR(rv.length)}</b><span>بعد الحصص</span></div></div>${I.n?`<div class="dn">${donut(I.pr,I.n,100,'#c8102e')}<div class="lg"><div>حضور آخر حصة</div></div></div>`:''}</div>`;const a=document.querySelector('#app .gl');if(a)a.insertAdjacentHTML('beforebegin',bx);else document.getElementById('app').insertAdjacentHTML('beforeend',bx)}
 if(!document.getElementById('crumb')||document.getElementById('crumb').dataset.h!==location.hash){paintCrumb();const c=document.getElementById('crumb');if(c)c.dataset.h=location.hash}}catch(e){console.error(e)}}
const _r=route;route=function(){_r();[0,150,500,1200].forEach(t=>setTimeout(post,t))};
removeEventListener('hashchange',_r);addEventListener('hashchange',route);
route();
})();
/* قسم المصطلحات: قاموس واحد كامل — مصطلحات الكرة العامة + مصطلحات دروس الأكاديمية، بحث فوري ومجموعات. */
termsPage=async function(){
 tabs('terms');
 A.innerHTML='<div class="card">بيحمّل...</div>';
 await loadSubj();
 const base=(window.TERMS||[]).map(g=>({name:g.g,items:(g.t||[]).map(t=>({ar:t[0],en:t[1],d:t[2],src:''}))}));
 const seen={};
 base.forEach(g=>g.items.forEach(i=>{seen[(i.en||'').toLowerCase()]=1}));
 const extra=Object.values(window.ACAD||{}).map(S=>{
 const items=[];
 S.levels.forEach(lv=>lv.chapters.forEach(c=>c.lessons.forEach(l=>(l.terms||[]).forEach(t=>{
 const k=(t[1]||'').toLowerCase();
 if(seen[k])return; seen[k]=1;
 items.push({ar:t[0],en:t[1],d:t[2],src:S.ar});
 }))));
 return {name:'مصطلحات '+S.ar,items};
 }).filter(g=>g.items.length);
 const G=base.concat(extra);
 const total=G.reduce((a,g)=>a+g.items.length,0);
 let cur=-1,q='';
 A.innerHTML='<button class="back" onclick="location.hash=\'#/\'">← الرئيسية</button>'+
 hdr('قاموس المصطلحات','كل مصطلحات الكورة والتدريب: عربي وإنجليزي وشرح')+
 '<div class="card" style="padding:14px"><b style="display:block;margin-bottom:6px">'+AR(total)+' مصطلح في '+AR(G.length)+' مجموعة</b><small style="color:var(--mute)">مصطلحات الكورة العامة + كل مصطلحات دروس الأكاديمية. الشرح من إعداد المساعد («عام») مش من كتاب بعينه.</small></div>'+
 '<input id="q" class="srch" placeholder=" دوّر بالعربي أو الإنجليزي..." autocomplete="off">'+
 '<div class="gtabs" id="gt"></div><div id="tl"></div><div id="tc" style="color:var(--mute);font-size:15px;margin:10px 4px"></div>';
 const draw=()=>{
 const qq=q.trim().toLowerCase();
 const hit=i=>!qq||(i.ar+' '+i.en+' '+(i.d||'')).toLowerCase().indexOf(qq)>=0;
 $('#gt').innerHTML='<button class="gt '+(cur<0?'on':'')+'" data-i="-1">الكل ('+AR(total)+')</button>'+
 G.map((g,i)=>'<button class="gt '+(cur===i?'on':'')+'" data-i="'+i+'">'+esc(g.name)+' ('+AR(g.items.length)+')</button>').join('');
 const groups=cur<0?G:[G[cur]];
 let n=0;
 $('#tl').innerHTML=groups.map(g=>{
 const items=g.items.filter(hit);
 if(!items.length)return '';
 n+=items.length;
 return '<div class="card"><h2 class="sec">'+esc(g.name)+'</h2>'+items.map(i=>
 '<div class="mini m2" style="margin-bottom:8px"><b>'+esc(i.ar)+'</b> <em style="color:var(--mute)">'+esc(i.en||'')+'</em>'+
 (i.src?' <small style="color:var(--mute)">· '+esc(i.src)+'</small>':'')+
 '<div>'+(i.d?esc(i.d):'')+'</div></div>').join('')+'</div>';
 }).join('');
 $('#tc').textContent=n?('ظهر '+AR(n)+' مصطلح'):'مفيش نتائج لهذا البحث. جرّب كلمة أخرى.';
 $('#gt').querySelectorAll('.gt').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;draw()});
 };
 draw();
 $('#q').oninput=e=>{q=e.target.value;draw()};
 scrollTo(0,0);
};
