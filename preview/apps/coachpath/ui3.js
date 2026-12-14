/* v88 screens: drills pool, flashcards, load monitoring, portfolio, offline, player eval, learning path */
(function(){
const ring3=p=>{const s=62,r=26,c=2*Math.PI*r,off=c*(1-Math.min(100,Math.max(0,p))/100);
 return `<svg class="ring2" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="#DED6C4" stroke-width="5"/><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${s/2} ${s/2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" style="font-size:20px">${PC(Math.round(p))}</text></svg>`};
const ringC=(p,col)=>{const s=62,r=26,c=2*Math.PI*r,off=c*(1-Math.min(100,Math.max(0,p))/100);
 return `<svg class="ring2" width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="#DED6C4" stroke-width="5"/><circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 ${s/2} ${s/2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" style="font-size:20px">${PC(Math.round(p))}</text></svg>`};
const sh2=(ic,t,sub,href)=>{const L=href?`<button class="more" onclick="location.hash='${href}'">عرض الكل ‹</button>`:'';return `<div class="sh"><span class="si">${illo(ic)}</span><span><b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span>${L}</div>`};
/* ---------------- drills pool ---------------- */
let DF={y:'all',p:'all',small:false,fav:false};
function drillsPool(){
 const yrs=Object.keys(DATA||{}).sort().reverse();
 const rows=[];
 yrs.forEach(y=>(DATA[y].weeks||[]).forEach(w=>{const d=w.drill;if(!d)return;rows.push({y,n:w.n,d})}));
 const PH=[['main','رئيسي','#f3ead9','#1f2328'],['warm','إحماء','#FDF3E2','#b45309'],['game','لعب','#f3ead9','#1f2328']];
 const ptag=d=>{const sp=(d.session_part||'').toLowerCase();
 const ar=(d.session_part||'').match(/\(([^)]*)\)/);const nm=ar?ar[1]:d.session_part||'تمرين';
 if(sp.includes('warm')||sp.includes('إحماء'))return PH[1];
 if(sp.includes('game')||sp.includes('لعب'))return PH[2];return PH[0]};
 const favs=LS.get('drillfav',{});
 const draw=()=>{
 const list=rows.filter(r=>(DF.y==='all'||r.y===DF.y)&&(!DF.small||+r.y>=2020)&&(!DF.fav||favs[r.y+'-'+r.n]));
 document.getElementById('dcnt').textContent=AR(list.length)+' تمرين';
 document.getElementById('dlist').innerHTML=list.map(r=>{
 const key=r.y+'-'+r.n,t=ptag(r.d);
 const steps=(window.GEN&&GEN.steps&&GEN.steps[key])||[];
 const thumb=steps.length?`<img class="dthumb" src="${steps[0]}" alt="" onerror="this.style.display='none'">`:`<span class="dthumb-ph">${illo('training')}</span>`;
 return `<button class="drow" onclick="location.hash='#/train/${r.y}/${r.n}'">${thumb}<span class="dtx"><span class="dtag" style="background:${t[2]};color:${t[3]}">${t[1]}</span><b>${esc(r.d.theme_ar)}</b><small>مواليد ${AR(r.y)} · أسبوع ${AR(r.n)} · ${esc(r.d.age_label||'')}</small></span><span class="dfav ${favs[key]?'on':''}" data-k="${key}" onclick="event.stopPropagation();ui3.fav('${key}')">${ico('heart',22)}</span><span class="dchev">‹</span></button>`;
 }).join('')||'<div class="card" style="text-align:center;color:var(--mute)">مفيش تمارين مطابقة.</div>';
 };
 A.innerHTML=sh2('training','مسبح التمارين','كل التمارين بالفئة والنوع')+
 `<div class="fl" id="dy">${[['all','الكل']].concat(yrs.map(y=>[y,AR(y)])).map(([k,t])=>`<button data-y="${k}" class="${k===DF.y?'on':''}">${t}</button>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;margin:10px 2px"><span class="dcnt" id="dcnt"></span></div>
 <label class="dchk"><input type="checkbox" id="dsmall" ${DF.small?'checked':''}> ألعاب البراعم بس (2020 وأصغر)</label>
 <label class="dchk"><input type="checkbox" id="dfv" ${DF.fav?'checked':''}> المحفوظة بس</label>
 <div id="dlist"></div>`;
 draw();
 document.getElementById('dy').onclick=e=>{const b=e.target.closest('button');if(!b)return;DF.y=b.dataset.y;[...document.getElementById('dy').children].forEach(x=>x.classList.toggle('on',x===b));draw()};
 document.getElementById('dsmall').onchange=e=>{DF.small=e.target.checked;draw()};
 document.getElementById('dfv').onchange=e=>{DF.fav=e.target.checked;draw()};
 scrollTo(0,0);
}
function fav(k){const f=LS.get('drillfav',{});f[k]=!f[k];if(!f[k])delete f[k];LS.set('drillfav',f);document.querySelectorAll(`.dfav[data-k="${k}"]`).forEach(x=>x.classList.toggle('on',!!f[k]))}
/* ---------------- flashcards ---------------- */
let FM={mode:'cards',i:0,flip:false,qs:null,qi:0,score:0,pick:-1};
function allTerms(){
 const out=[];
 if(window.GL&&GL.ch)GL.ch.forEach(c=>(c.items||[]).forEach(it=>out.push({en:it[0],pr:it[1]||'',ar:it[2]||'',ex:it[3]||'',ch:c.ar})));
 if(!out.length&&window.TERMS)(TERMS.groups||[]).forEach(g=>(g.t||[]).forEach(t=>out.push({en:t[1],pr:'',ar:t[0],ex:t[2]||'',ch:g.g})));
 return out;
}
function flashPage(){
 const T=allTerms(),known=LS.get('flash',{});
 const modeBtns=`<div class="fmodes"><button class="${FM.mode==='cards'?'on':''}" onclick="ui3.fmode('cards')">بطاقات</button><button class="${FM.mode==='quiz'?'on':''}" onclick="ui3.fmode('quiz')">اختبار اختيار</button></div>`;
 let inner='';
 if(!T.length)inner='<div class="card">تُحمَّل المصطلحات من الخادم. أعد المحاولة بعد لحظة.</div>';
 else if(FM.mode==='cards'){
 const t=T[FM.i%T.length],n=Object.keys(known).length;
 inner=`<div class="fstat">${ring3(Math.round(n*100/T.length))}<span>عارف ${NZ(n)} من ${AR(T.length)}</span><span style="margin-inline-start:auto">${AR(FM.i%T.length+1)} / ${AR(T.length)}</span></div>
 <div class="fcard ${FM.flip?'flip':''}" onclick="ui3.flip()"><div class="fin">
 <div class="fface"><div><div class="w">${esc(t.en)}</div><div style="color:#5b636b;font-size:13px;margin-top:6px">${esc(t.pr)}</div></div><small>دوس عشان تقلب · ${esc(t.ch)}</small></div>
 <div class="fface back"><div><div class="a">${esc(t.ar)}</div>${t.ex?`<div class="ex">${esc(t.ex)}</div>`:''}</div><small>${esc(t.en)}</small></div>
 </div></div>
 <div class="frow"><button class="fbtn no" onclick="ui3.know(0)">؟<br>مش عارفه</button><button class="fbtn yes" onclick="ui3.know(1)"><span data-mdm-ic="check"></span><br>عارفه</button></div>`;
 }else{
 if(!FM.qs)FM.qs=mkQuiz(T);
 const q=FM.qs[FM.qi];
 inner=`<div class="fstat">${ring3(Math.round(FM.qi*100/FM.qs.length))}<span>سؤال ${AR(FM.qi+1)} من ${AR(FM.qs.length)}</span><span style="margin-inline-start:auto">صح: ${NZ(FM.score)}</span></div>
 <div class="card" style="text-align:center;padding:22px"><div class="w" style="font:800 24px Cairo;direction:ltr;color:var(--ink)">${esc(q.t.en)}</div><div style="color:#5b636b;font-size:13px;margin-top:4px">${esc(q.t.pr)}</div></div>
 ${FM.pick>=0?`<div class="fgood">${FM.pick===q.a?'أحسنت! ':'غلط. الصح: '+esc(q.o[q.a])}</div>`:''}
 <div class="fq">${q.o.map((o,j)=>`<button class="qo ${FM.pick===j?(j===q.a?'on-ok':'on-no'):''}" onclick="ui3.pick(${j})" ${FM.pick>=0?'disabled':''}>${AR(j+1)}. ${esc(o)}</button>`).join('')}</div>
 ${FM.pick>=0?`<button class="btn" style="width:100%;margin-top:10px" onclick="ui3.nextq()">${FM.qi+1<FM.qs.length?'السؤال اللي بعده':'النتيجة'}</button>`:''}`;
 if(FM.qi>=FM.qs.length){inner=`<div class="card" style="text-align:center;padding:26px"><div style="margin-bottom:10px">${ring3(Math.round(FM.score*100/FM.qs.length))}</div><h3 style="font:800 18px Cairo;color:var(--ink)">${AR(FM.score)} من ${AR(FM.qs.length)}</h3><p style="color:var(--mute)">${FM.score>=7?'كويس جدًا. كمّل!':'راجع البطاقات ثم أعد المحاولة.'}</p><button class="btn" onclick="ui3.fmode('quiz')">اختبار جديد</button></div>`}
 }
 A.innerHTML=sh2('flash','مذاكرة المصطلحات',(T.length?AR(T.length)+' مصطلح · ':'')+'بطاقات واختبار')+modeBtns+inner;
 scrollTo(0,0);
}
function mkQuiz(T){
 const pool=[...T];const qs=[];
 for(let i=0;i<10&&pool.length;i++){
 const t=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
 const wr=[...T].filter(x=>x.ar!==t.ar).sort(()=>Math.random()-.5).slice(0,3).map(x=>x.ar);
 const o=[t.ar,...wr].sort(()=>Math.random()-.5);
 qs.push({t,o,a:o.indexOf(t.ar)});
 }
 return qs;
}
function fmode(m){FM={mode:m,i:0,flip:false,qs:null,qi:0,score:0,pick:-1};flashPage()}
function flip(){FM.flip=!FM.flip;flashPage()}
function know(v){const T=allTerms(),known=LS.get('flash',{});const t=T[FM.i%T.length];if(v)known[t.en]=1;else delete known[t.en];LS.set('flash',known);FM.flip=false;FM.i++;flashPage()}
function pick(j){const q=FM.qs[FM.qi];if(FM.pick>=0)return;FM.pick=j;if(j===q.a)FM.score++;flashPage()}
function nextq(){FM.qi++;FM.pick=-1;flashPage()}
/* ---------------- load monitoring ---------------- */
function loadPage(){
 const days=['السبت','الأحد','الاتنين','التلات','الأربع','الخميس','الجمعه'];
 const mic=LS.get('micro',[0,0,0,0,0,0,0]);
 const tot=mic.reduce((a,b)=>a+b,0),mx=Math.max(1,...mic);
 const bars=mic.map((v,i)=>`<div style="display:grid;justify-items:center;gap:4px;flex:1"><div style="width:100%;max-width:30px;height:${Math.max(4,v/mx*110)}px;background:${v>=mx*0.9?'#d97706':'#DCE4F0'};border-radius:8px 8px 3px 3px"></div><small style="font-size:10px;color:#5b636b">${days[i]}</small><b style="font:800 11px Cairo;color:var(--ink)">${AR(v)}</b></div>`).join('');
 A.innerHTML=sh2('load','متابعة الأحمال','دقايق الحصص في الأسبوع')+
 `<div class="card"><h2 class="sec">أسبوعك الحالي</h2><div style="display:flex;align-items:flex-end;gap:6px;min-height:130px;margin:8px 0 4px">${bars}</div><div class="dchk" style="border:0;padding:6px 2px">إجمالي الأسبوع: <b>${AR(tot)} دقيقة</b> · متوسط ${AR(Math.round(tot/7))} د/يوم</div></div>
 <div class="card"><h2 class="sec">سجّل دقايق كل حصة</h2><p style="color:var(--mute);margin-top:0;font-size:13px">اكتب دقايق الحصة في اليوم ده (من 0 لـ240). بعد أسبوعين هتشوف الاتجاه.</p>
 ${days.map((d,i)=>`<div class="lrow"><b>${d}</b><span class="lm">${AR(mic[i])} د</span><button class="btn alt" style="padding:6px 12px" onclick="ui3.setDay(${i})">عدّل</button></div>`).join('')}
 </div><div class="note">قاعدة بسيطة: لو الأسبوع ده أعلى من اللي فات بكتير، ريّح وشوف اللاعبين. دي ملاحظة عامة مش قياس علمي.</div>`;
 scrollTo(0,0);
}
function setDay(i){const m=LS.get('micro',[0,0,0,0,0,0,0]);const v=prompt('دقايق الحصة (8 أيام: '+['سبت','حد','اتنين','تلات','أربع','خميس','جمعه'][i]+')',m[i]);if(v===null)return;const n=parseInt(String(v).replace(/[0-9]/g,c=>'0123456789'.indexOf(c)),10);m[i]=isNaN(n)?0:Math.max(0,Math.min(240,n));LS.set('micro',m);loadPage()}
/* ---------------- portfolio ---------------- */
function portfolioPage(){
 const st=AS.get(),subs=Object.values(window.ACAD||{});
 const all=[];subs.forEach(S=>allLessons(S).forEach(l=>all.push([S,l])));
 const done=all.filter(([S,l])=>st.done[l.id]).length,tot=all.length;
 const ex=Object.entries(st.exam||{});
 const subj=subs.map(S=>{const L=allLessons(S),dn=L.filter(l=>st.done[l.id]).length,p=L.length?Math.round(dn*100/L.length):0;
 return `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font:700 13px Cairo;color:var(--ink)"><b>${esc(S.ar)}</b><span>${AR(dn)}/${AR(L.length)}</span></div><div class="pb"><i style="width:${p}%"></i></div></div>`}).join('');
 A.innerHTML=sh2('trophy','ملف المدرب','إنجازاتك وشهاداتك')+
 `<div class="card" style="display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#FFFBEC,#FFFFFF)"><span class="av" style="width:60px;height:60px;border-radius:18px;display:grid;place-items:center;overflow:hidden">${(window.GEN&&GEN.profile)?`<img src="${GEN.profile}" style="width:100%;height:100%;object-fit:cover" alt="">`:ico('user',28)}</span><span><b style="font:800 17px Cairo;display:block">${esc((window.GEN&&GEN.name)||'محمد علي')}</b><small style="color:var(--mute);font-size:20px">${NZ(done)} من ${AR(tot)} درس · ${NZ(ex.length)} امتحان</small></span><span style="margin-inline-start:auto">${ring3(tot?Math.round(done*100/tot):0)}</span></div>
 <div class="card"><h2 class="sec">تقدّم المواد</h2>${subj}</div>
 <div class="card"><h2 class="sec">الشهادات والامتحانات</h2>${ex.length?ex.map(([k,v])=>`<div class="lrow"><b>${esc(k)}</b><span class="lm" style="background:#FBF5E4;color:#b45309">${AR(v.s)} من ${AR(v.t)}</span></div>`).join(''):'<p style="color:var(--mute)">مفيش اختبارات بعد. أتمم دروس أي مادة ثم أدِّ اختبار المستوى لتظهر لك شهادة.</p>'}<p style="color:var(--mute);font-size:12.5px;margin:8px 0 0">الشهادات داخلية من التطبيق ومش اعتماد رسمي.</p></div>
 <div class="card"><h2 class="sec">الأدوات</h2><div class="dchk" style="border:0;padding:6px 2px">لاعبين: <b>${AR(LS.get('players',[]).length)}</b> · خطط حصص محفوظة: <b>${AR(LS.get('plans',[]).length)}</b> · مراجعات: <b>${AR(LS.get('rev',[]).length)}</b></div></div>`;
 scrollTo(0,0);
}
/* ---------------- offline library ---------------- */
function offlinePage(){
 const s=window.OFF?OFF.stat():{done:0,total:0};
 const p=s.total?Math.round(s.done*100/s.total):0;
 A.innerHTML=sh2('offline','المكتبة الأوفلاين','المذاكرة من غير نت')+
 `<div class="card" style="text-align:center;padding:20px"><div style="margin:6px auto 10px">${ring3(p)}</div><h3 style="font:800 16px Cairo;color:var(--ink);margin:0 0 4px">صور الدروس على الموبايل</h3><p style="color:var(--mute);font-size:13px;margin:0 0 12px">${s.done?('محفوظ '+AR(s.done)+' من '+AR(s.total||0)+' صورة'+((parseFloat(OFF.mb())>0)?(' (حوالي '+AR(OFF.mb())+' ميجا)'):'')+'.'):'مفيش صور محفوظة بعد. نزّلها مرة واحدة، وبعدها تُفتح الدروس دون إنترنت.'}</p>
 <button class="btn" id="odl" style="width:100%">${(s.done&&s.total&&s.done>=s.total)?'تحديث الصور':'نزّل الصور الآن'}</button>
 <button class="btn alt" id="oclear" style="width:100%;margin-top:8px">امسح الصور المحفوظة</button></div>
 <div class="note">الأوفلاين محفوظ على موبايلك بس. التطبيق بيفتح على طول من غير كود ولا رقم سري.</div>`;
 document.getElementById('odl').onclick=()=>{try{OFF.start()}catch(e){}location.hash='#/offline'};
 document.getElementById('oclear').onclick=()=>{if(confirm('تمسح الصور المحفوظة؟')){OFF.clear();offlinePage()}};
 scrollTo(0,0);
}
/* ---------------- player evaluation ---------------- */
function playerPage2(i){
 const P=LS.get('players',[]),p=P[i];if(!p)return sheetPage();
 const ev=p.ev||[],att=LS.get('att',{});
 const attN=Object.values(att).filter(a=>a.includes(i)).length;
 const last=ev[ev.length-1];
 const avg=ev.length?Math.round(ev.reduce((a,e)=>a+e.s.reduce((x,y)=>x+y,0)/e.s.length,0)/ev.length*20):0;
 const lc=p=>p>=80?'#d97706':p>=60?'#5B7FA6':'#c8102e';
 const icons=[
 [ico('sheet',20),AR(attN),'حضور'],
 [ico('star',20),AR(ev.length),'تقييمات'],
 [ico('plan',20),last?esc(last.d):'-','آخر تقييم'],
 [ico('tired',20),ev.length?AR(avg)+'٪':'-','متوسط']
 ].map(([ic,v,l])=>`<div class="stic">${ic}<b>${v}</b><small>${l}</small></div>`).join('');
 const skills=CRIT.map((c,k)=>{
 const v=ev.length?Math.round(ev.reduce((a,e)=>a+(e.s[k]||0),0)/ev.length*20):0;
 return `<div class="skr">${ringC(v,lc(v))}<small>${c}</small></div>`}).join('');
 const trend=ev.slice(-8).map((e,j)=>{
 const v=Math.round(e.s.reduce((a,x)=>a+x,0)/e.s.length*20);
 return `<div style="display:grid;justify-items:center;gap:4px;flex:1"><div style="width:100%;max-width:26px;height:${Math.max(4,v*1.1)}px;background:${lc(v)};border-radius:8px 8px 3px 3px"></div><small style="font-size:9.5px;color:#5b636b">${esc(e.d.slice(5)||e.d)}</small></div>`}).join('');
 A.innerHTML=`<button class="back" onclick="location.hash='#/sheet'">← الحضور</button>`+hdr(esc(p.n),'تقييم اللاعب')+
 `<div class="card"><h2 class="sec">الأرقام</h2><div class="sticons">${icons}</div></div>
 <div class="card"><h2 class="sec">المهارات <small style="color:var(--mute);font-size:11px">(متوسط التقييمات)</small></h2><div class="skls">${skills}</div></div>
 ${ev.length?`<div class="card"><h2 class="sec">الاتجاه</h2><div style="display:flex;align-items:flex-end;gap:6px;min-height:120px">${trend}</div></div>`:''}
 <div class="card"><h2 class="sec">تقييم جديد</h2><p style="color:var(--mute);margin-top:0">من 1 (يحتاج عملًا) إلى 5 (ممتاز). قارن اللاعب بنفسه لا بغيره.</p>${CRIT.map((c,k)=>`<div class="rate"><b>${c}</b><div class="stars" data-k="${k}">${[1,2,3,4,5].map(n=>`<button data-n="${n}">${AR(n)}</button>`).join('')}</div></div>`).join('')}<textarea id="nt" class="srch" rows="3" placeholder="ملاحظة (اختياري)"></textarea><button class="btn" id="sv" style="width:100%">حفظ التقييم</button></div>
 <div class="card"><h2 class="sec">التقييمات السابقة</h2>${ev.length?[...ev].reverse().map(e=>`<div class="mini m2"><b>${esc(e.d)}</b>${CRIT.map((c,k)=>`${c}: ${AR(e.s[k]||0)}`).join(' · ')}${e.t?`<br>${esc(e.t)}`:''}</div>`).join(''):'<p class="soon">لا توجد تقييمات.</p>'}<button class="back" id="del" style="margin-top:10px;color:#c8102e">حذف اللاعب</button></div>`;
 const sc=[0,0,0,0,0];
 document.querySelectorAll('.stars').forEach(g=>g.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=+g.dataset.k;sc[k]=+b.dataset.n;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',+x.dataset.n===sc[k]))}));
 document.getElementById('sv').onclick=()=>{if(sc.some(x=>!x)){alert('اختار تقييم لكل بند');return}p.ev=p.ev||[];p.ev.push({d:today(),s:[...sc],t:document.getElementById('nt').value.trim()});LS.set('players',P);playerPage2(i)};
 document.getElementById('del').onclick=()=>{if(confirm('تحذف اللاعب؟')){P.splice(i,1);LS.set('players',P);const att2=LS.get('att',{});Object.keys(att2).forEach(k=>att2[k]=att2[k].filter(x=>x!==i).map(x=>x>i?x-1:x));LS.set('att',att2);location.hash='#/sheet'}};
 scrollTo(0,0);
}
/* ---------------- learning path ---------------- */
const LEVELS=[
 {n:1,t:'الأساسيات العلمية',sub:'التشريح · الفسيولوجيا · علم الحركة · النمو والتطور',links:['anatomy','physio','kines','growth'],
 proj:'بعد حصة، اكتب على ورقة: إيه العضلات والمفاصل اللي اتشتغلت في كل جزء (الإحماء، الرئيسي، اللعب)، وإيه اللاعب اللي اتعب بسرعة وليه. قارن الإجابة باللي اتعلمته في الدروس.'},
 {n:2,t:'علوم التدريب',sub:'مبادئ التدريب · اللياقة · الأحمال · التعلم الحركي',links:['training','fitness','load','motor'],
 proj:'صمم حصة واحدة كاملة بالتدرج (إحماء ← رئيسي ← لعب) واكتب لكل جزء الشدة والراحة، وطبّقها في الأسبوع الجاي، وسجّل دقايقها في متابعة الأحمال.'},
 {n:3,t:'تخصص كرة القدم',sub:'المهارات · التكتيك · الخطط · تحليل الأداء',links:['tactics','tactics','tactics','analysis'],
 proj:'اختر موضوع تكتيكي واحد (مثال: الخروج من الضغط)، صمم تمرينين ولعب مصغّر يطبّقه، وقيّم أداء الفريق فيه من 1 لـ5 بعد الحصة.'},
 {n:4,t:'تدريب الأطفال والناشئين',sub:'مراحل النمو · تصميم الحصص · تعليم المهارات · التعامل النفسي',links:['growth','training','tactics','psych'],
 proj:'صمم حصة كاملة لفئة واحدة (مثال: 2015) تراعي التركيز واللعب، واكتب ملاحظات بعدها: مين اتشتت؟ مين استمتع؟ وإيه اللي هتغيّره المرة الجاية؟'},
 {n:5,t:'الاحتراف',sub:'التخطيط الموسمي · إدارة الفريق · التقييم · القيادة · تحليل المباريات',links:['load','admin','testing','lead','analysis'],
 proj:'ضع خطة شهر كامل: عدد الحصص، موضوع كل حصة، طريقة تقييم اللاعبين، واجتماع قصير مع الأهالي، وسجّلها في ملفك.'}
];
function pathSection(){
 const st=AS.get(),subs=Object.values(window.ACAD||{});
 const lessonOf=l=>{for(const S of subs)for(const lv of S.levels)for(const c of lv.chapters)for(const ll of c.lessons)if(ll.id===l)return ll;return null};
 const items=LEVELS.map(L=>{
 const specs=(window.SPECDATA||[]).filter(x=>L.links.includes(x.k));
 const tot=specs.filter(x=>x.href&&x.href.startsWith('#/acad/')).reduce((a,x)=>a+allLessons(window.ACAD[x.href.split('/').pop()]).length,0);
 const dn=specs.filter(x=>x.href&&x.href.startsWith('#/acad/')).reduce((a,x)=>a+allLessons(window.ACAD[x.href.split('/').pop()]).filter(l=>st.done[l.id]).length,0);
 const pct=tot?Math.round(dn*100/tot):0;
 const built=specs.filter(x=>x.href).length;
 return `<div class="lv"><h3><i>${AR(L.n)}</i> ${esc(L.t)}</h3><div class="subs">${esc(L.sub)}</div>
 <div class="tags">${L.links.filter((x,i)=>L.links.indexOf(x)===i).map(k=>{const s=(window.SPECDATA||[]).find(z=>z.k===k);const has=s&&s.href;return `<span class="tg2 ${has?'ok2':'pend'}">${esc(s?s.t:k)}${has?'':' · بيتبني'}</span>`}).join('')}</div>
 <div style="display:flex;align-items:center;gap:10px;margin:6px 0"><div class="pb" style="flex:1"><i style="width:${pct}%"></i></div><small style="font:800 12px Cairo;color:#1f2328">${AR(dn)}/${AR(tot)}</small></div>
 <div class="proj"><b>مشروع عملي على الملعب:</b> ${esc(L.proj)}</div></div>`;
 }).join('');
 return `<div class="sh" style="margin-top:24px"><span class="si">${illo('trophy')}</span><span><b>مسار التعلم · 5 مستويات</b><small>دروس + تطبيقات + مشروع عملي لكل مستوى</small></span></div>`+items;
}
window.ui3={drillsPool,flashPage,loadPage,portfolioPage,offlinePage,playerPage2,pathSection,fav,fmode,flip,know,pick,nextq,setDay};
try{window.playerPage=playerPage2}catch(e){}
})();
