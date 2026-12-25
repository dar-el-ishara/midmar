/* أدلة الإصلاحات: مسار المدرب · المكتبة · منع الحلقة · الأكواد · الأرقام · null */
import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8097' } });
await new Promise(r => setTimeout(r, 800));
const base = 'http://127.0.0.1:8097/academy/index.html';
const b = await launch({ url: base, width: 390, height: 844, dpr: 2 });
const out = [];
const check = (n, ok, d) => { out.push({ n, ok, d }); console.log((ok ? 'PASS' : 'FAIL') + ' · ' + n + ' · ' + d); };
try {
  await b.goto(base); await b.waitLoad(1000);
  // تهيئة + بيانات
  await b.eval(`(async()=>{
    const R=await import('./js/data.js'), A=await import('./js/auth.js');
    await R.boot(); try{indexedDB.deleteDatabase('midmar_academy');}catch(e){}
    await new Promise(r=>setTimeout(r,80)); await R.boot();
    await R.createAcademy({name:'أكاديمية مِضمار',city:'القاهرة',season:'2026',ageGroups:['٢٠١٥','٢٠١٦']});
    const ad=await R.bootstrapAdmin({name:'محمد علي',username:'admin',password:'midmar2026'});
    const c=await R.createCoach({name:'أحمد سيد',username:'ahmed',password:'midmar2026',specialties:['تأسيس']});
    const g=await R.createGroup({name:'مواليد 2015 — أ',ageGroup:'2015',coachId:c.id,days:['السبت']});
    const ps=[]; for(const n of ['يوسف أحمد','عمر خالد','زياد سمير']) ps.push(await R.createPlayer({name:n,birthYear:2015,groupId:g.id}));
    const s=await R.createSession({groupId:g.id, date:new Date().toISOString().slice(0,10), planSession:{id:'W04-أ',week:4,session:'أ',title:'حصة 4أ'}});
    await R.recordAttendance({sessionId:s.id, groupId:g.id, date:s.date, entries: ps.map(p=>({playerId:p.id,status:'present'}))});
    await R.createAssessment({playerId:ps[0].id, protocol:'P-134', items:[{label:'زمن 20 م', value:3.4, unit:'ث'}]});
    A.session.clear(); R.logout(); return true;})()`);
  // دخول المدرب من الفورم
  await b.goto(base + '#/login'); await b.waitLoad(1200);
  const afterLogin = await b.eval(`(async()=>{
    const set=(n,v)=>{const el=document.querySelector('[name="'+n+'"]'); el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));};
    set('username','ahmed'); set('password','midmar2026');
    document.querySelector('form button[type=submit]').click();
    await new Promise(r=>setTimeout(r,1500));
    return {hash: location.hash, h1: document.querySelector('.appbar h1')?.textContent, denied: document.body.innerText.includes('ممنوع الوصول'), body: document.body.innerText.slice(0,120).replace(/\\n/g,' | ')};
  })()`);
  check('دخول المدرب → صفحته الرئيسية مش شاشة ممنوعة', afterLogin.hash === '#/dashboard/coach' && afterLogin.h1 === 'لوحة المدرب' && !afterLogin.denied, JSON.stringify(afterLogin));
  await b.screenshot('/downloads/shots/40-coach-home.png');

  // المكتبة من قائمة المدرب
  const lib = await b.eval(`(async()=>{
    const link=[...document.querySelectorAll('.nav-item')].find(a=>a.textContent.includes('المكتبة'));
    link.click(); await new Promise(r=>setTimeout(r,1800));
    return {hash: location.hash, h1: document.querySelector('.appbar h1')?.textContent, marker: document.body.innerText.includes('أقسام المكتبة'), dash: document.body.innerText.includes('آخر 30 يوم')};
  })()`);
  check('المكتبة بتعرض المكتبة فعلًا', lib.h1 === 'المكتبة' && lib.marker && !lib.dash, JSON.stringify(lib));
  await b.screenshot('/downloads/shots/41-library.png');

  const drills = await b.eval(`(async()=>{ location.hash='#/library/drills'; await new Promise(r=>setTimeout(r,2200));
    return {h1: document.querySelector('.appbar h1')?.textContent, cards: document.querySelectorAll('.drill-card').length, dash: document.body.innerText.includes('آخر 30 يوم')}; })()`);
  check('التمارين بتعرض التمارين فعلًا', drills.h1 === 'التمارين' && drills.cards > 0 && !drills.dash, JSON.stringify(drills));
  await b.screenshot('/downloads/shots/42-drills.png');

  // شاشة محجوبة للمدرب + زر الرجوع ما بيعملش حلقة
  const denied = await b.eval(`(async()=>{ location.hash='#/audit'; await new Promise(r=>setTimeout(r,1200));
    const t=document.body.innerText;
    const btn=[...document.querySelectorAll('button')].find(b=>b.textContent.includes('رجوع لصفحتك'));
    const before={h1:document.querySelector('.appbar h1')?.textContent, hasTitle:t.includes('سجل التدقيق'), hasDenied:t.includes('ممنوع')};
    if(btn) btn.click(); await new Promise(r=>setTimeout(r,1200));
    return {before, afterHash: location.hash, afterH1: document.querySelector('.appbar h1')?.textContent};
  })()`);
  check('شاشة محجوبة: عنوانها اسم الشاشة والرجوع بيرجّع لصفحة المدرب', denied.before.hasTitle && denied.before.hasDenied && denied.afterHash === '#/dashboard/coach', JSON.stringify(denied));

  // لا null في أي شاشة أساسية
  const junk = await b.eval(`(async()=>{
    const paths=['#/players','#/groups','#/sessions','#/attendance','#/assessments','#/reports','#/players/'+((window.__x='')||'')];
    const bad=[];
    for (const p of ['#/players','#/groups','#/sessions','#/attendance','#/assessments','#/reports','#/coaches','#/assignments']) {
      location.hash=p; await new Promise(r=>setTimeout(r,900));
      const t=document.body.innerText;
      if (/(^|\\s)(null|undefined|NaN)(\\s|$)/.test(t)) bad.push(p);
    }
    return bad;
  })()`);
  check('صفر null/undefined في الشاشات', junk.length === 0, JSON.stringify(junk));

  // الأكواد باتجاه صحيح + أرقام لاتينية
  const bidi = await b.eval(`(async()=>{ location.hash='#/plans/2015/session/W04-%D8%A3'; await new Promise(r=>setTimeout(r,2000));
    const codes=[...document.querySelectorAll('.mono')].map(e=>({t:e.textContent, dir:getComputedStyle(e).direction, iso:getComputedStyle(e).unicodeBidi}));
    const phase=document.querySelector('.card .small.muted')?.textContent||'';
    return {codes: codes.slice(0,4), phase};
  })()`);
  check('الأكواد معزولة LTR والأرقام لاتينية', bidi.codes.every(c => c.dir === 'ltr') && /[0-9]/.test(bidi.phase) && !/[٠-٩]/.test(bidi.phase), JSON.stringify(bidi));
  await b.screenshot('/downloads/shots/43-plan-session.png');

  // حقل البند في التقييم له label
  const lbl = await b.eval(`(async()=>{ location.hash='#/assessments/new'; await new Promise(r=>setTimeout(r,1500));
    const el=document.querySelector('[name="label0"]');
    const aria=el && el.getAttribute('aria-label');
    const labelFor=el && document.querySelector('label[for="'+el.id+'"]');
    return {aria, label: !!(labelFor && labelFor.textContent.trim())};
  })()`);
  check('حقل بند القياس له اسم وصول', !!(lbl.aria || lbl.label), JSON.stringify(lbl));
  await b.screenshot('/downloads/shots/44-assess-new.png');
} catch (e) { check('تشغيل الأدلة', false, e.message.slice(0, 300)); }
finally {
  await b.close(); srv.kill();
  const pass = out.filter(x => x.ok).length;
  fs.writeFileSync('/downloads/evidence.json', JSON.stringify({ pass, total: out.length, out }, null, 1));
  console.log(`== ${pass}/${out.length} ==`);
}
