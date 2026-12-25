/* يوثّق سياسة البيانات الأولية: نسخة جديدة تمامًا تبدأ فاضية */
import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8091' } });
await new Promise(r => setTimeout(r, 800));
const base = 'http://127.0.0.1:8091/academy/index.html';
const b = await launch({ url: base, width: 390, height: 844, dpr: 2 });
try {
  await b.goto(base); await b.waitLoad(1200);
  const before = await b.eval(`({hash: location.hash, h1: document.querySelector('.appbar h1')?.textContent})`);
  console.log('fresh start:', JSON.stringify(before));
  await b.screenshot('/downloads/shots/30-fresh-setup.png');
  const after = await b.eval(`(async()=>{
    const set=(n,v)=>{const el=document.querySelector('[name="'+n+'"]'); el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));};
    set('academyName','أكاديمية مِضمار'); set('city','القاهرة'); set('season','2026');
    set('adminName','محمد علي'); set('username','admin'); set('password','midmar2026'); set('password2','midmar2026');
    document.querySelector('form button[type=submit]').click();
    await new Promise(r=>setTimeout(r,1400));
    return {hash: location.hash, kpis:[...document.querySelectorAll('.kpi')].map(k=>k.innerText.replace(/\\n/g,' | '))};
  })()`);
  console.log('after setup:', JSON.stringify(after));
  await b.screenshot('/downloads/shots/31-fresh-dashboard.png');
  await b.goto(base + '#/players'); await b.waitLoad(1000);
  const empty = await b.eval(`({empty: document.querySelector('.empty')?.innerText.replace(/\\n/g,' | ') || null, rows: document.querySelectorAll('table tbody tr').length})`);
  console.log('players empty:', JSON.stringify(empty));
  await b.screenshot('/downloads/shots/32-fresh-players.png');
} finally { await b.close(); srv.kill(); }
