import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8084' } });
await new Promise(r => setTimeout(r, 700));
const base = 'http://127.0.0.1:8084/academy/index.html';
const b = await launch({ url: base, width: 390, height: 844, dpr: 2 });
const out = '/downloads/shots';
try {
  await b.goto(base);
  await b.waitLoad(1200);
  const seeded = await b.eval(`(async()=>{
    const R = await import('./js/data.js');
    const A = await import('./js/auth.js');
    await R.boot();
    try { indexedDB.deleteDatabase('midmar_academy'); } catch(e){}
    await new Promise(r=>setTimeout(r,80));
    await R.boot();
    await R.createAcademy({name:'أكاديمية مِضمار', city:'القاهرة', season:'2026', ageGroups:['٢٠١٥','٢٠١٦']});
    const admin = await R.bootstrapAdmin({name:'محمد علي', username:'admin', password:'midmar2026'});
    const c1 = await R.createCoach({name:'أحمد سيد', phone:'01000000001', specialties:['تأسيس','تمرير'], username:'ahmed', password:'midmar2026'});
    const c2 = await R.createCoach({name:'كريم فتحي', username:'karim', password:'midmar2026'});
    const g1 = await R.createGroup({name:'مواليد ٢٠١٥ — أ', ageGroup:'٢٠١٥', level:'مبتدئ', coachId:c1.id, days:['السبت','الثلاثاء'], time:'٥ م', place:'ملعب ١'});
    const g2 = await R.createGroup({name:'مواليد ٢٠١٦ — ب', ageGroup:'٢٠١٦', coachId:c2.id, days:['الأحد'], time:'٦ م'});
    const names=['يوسف أحمد','عمر خالد','زياد سمير','مالك حسن','آدم مصطفى','حمزة إبراهيم','سيف الدين','طه محمود'];
    const players=[];
    for(let i=0;i<names.length;i++) players.push(await R.createPlayer({name:names[i], birthYear: i<5?2015:2016, groupId: i<5?g1.id:g2.id, position:['وسط','مهاجم','مدافع','حارس'][i%4]}));
    const s1 = await R.createSession({groupId:g1.id, date:new Date().toISOString().slice(0,10), planSession:{id:'W04-أ', week:4, session:'أ', title:'حصة ٤أ'}});
    await R.recordAttendance({sessionId:s1.id, groupId:g1.id, date:s1.date, entries: players.slice(0,5).map((p,i)=>({playerId:p.id, status: i===3?'absent': i===4?'late':'present', minutes: i===4?45:60}))});
    await R.createAssessment({playerId:players[0].id, date:new Date(Date.now()-30*864e5).toISOString().slice(0,10), protocol:'P-134', items:[{label:'زمن ٢٠ م', value:3.6, unit:'ث'},{label:'وثب طولي', value:1.35, unit:'م'}]});
    await R.createAssessment({playerId:players[0].id, date:new Date().toISOString().slice(0,10), protocol:'P-134', items:[{label:'زمن ٢٠ م', value:3.4, unit:'ث'},{label:'وثب طولي', value:1.42, unit:'م'}]});
    await R.addNote({playerId:players[0].id, text:'تحسّن واضح في الانطلاقة، محتاج شغل على التمرير الطويل.'});
    await R.updateSession(s1.id,{status:'done'});
    A.session.set(admin.id);
    return JSON.stringify({players:players.length, group:g1.id, player:players[0].id, session:s1.id});
  })()`);
  console.log('seeded', seeded);
  const ids = JSON.parse(seeded);
  const shots = [
    ['01-dashboard', '#/dashboard'],
    ['02-players', '#/players'],
    ['03-player', '#/players/' + ids.player],
    ['04-drill', '#/library/drills/25-d012'],
    ['05-plan-session', '#/plans/2015/session/W04-%D8%A3'],
    ['06-attendance', '#/sessions/' + ids.session + '/attendance'],
    ['07-assessment-new', '#/assessments/new?playerId=' + ids.player],
    ['08-development', '#/development/' + ids.player],
    ['09-library', '#/library'],
    ['10-audit', '#/audit'],
    ['11-reports', '#/reports/attendance'],
    ['12-tests', '#/dev/tests']
  ];
  for (const [name, hash] of shots) {
    await b.goto(base + hash);
    await b.waitLoad(1400);
    await b.screenshot(out + '/' + name + '.png');
    console.log('shot', name);
  }
  const logs = b.logs.filter(l => l.type === 'exception' || l.type === 'error');
  console.log('errors:', JSON.stringify(logs.slice(0, 5)));
} finally { await b.close(); srv.kill(); }
