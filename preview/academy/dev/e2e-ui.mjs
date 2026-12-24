import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8086' } });
await new Promise(r => setTimeout(r, 700));
const base = 'http://127.0.0.1:8086/academy/index.html';
const b = await launch({ url: base, width: 390, height: 844, dpr: 2 });
const step = async (name, expr) => { const v = await b.eval(expr); console.log(name, '=>', JSON.stringify(v)); return v; };
try {
  await b.goto(base + '#/setup'); await b.waitLoad(1200);
  await step('fill+submit setup', `(async()=>{
    const set=(n,v)=>{const el=document.querySelector('[name="'+n+'"]'); el.value=v; el.dispatchEvent(new Event('input',{bubbles:true}));};
    set('academyName','أكاديمية مضمار'); set('city','القاهرة'); set('season','2026');
    set('adminName','محمد علي'); set('username','admin'); set('password','midmar2026'); set('password2','midmar2026');
    document.querySelector('form button[type=submit]').click();
    await new Promise(r=>setTimeout(r,1200));
    return {hash: location.hash, h1: document.querySelector('.appbar h1')?.textContent, cards: document.querySelectorAll('.kpi').length};
  })()`);
  await b.screenshot('/downloads/shots/00-after-setup.png');
  await b.goto(base + '#/players/new'); await b.waitLoad(900);
  await step('add player via UI', `(async()=>{
    const set=(n,v)=>{const el=document.querySelector('[name="'+n+'"]'); el.value=v; el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));};
    if(!document.querySelector('[name="name"]')) return {hash:location.hash, body: document.body.innerText.slice(0,400), inputs:[...document.querySelectorAll('input,select,textarea')].map(e=>e.name)};
    set('name','يوسف أحمد'); set('birthYear','2015'); set('position','وسط');
    document.querySelector('form button[type=submit]').click();
    await new Promise(r=>setTimeout(r,1200));
    return {hash: location.hash, h1: document.querySelector('.appbar h1')?.textContent, body: document.body.innerText.slice(0,120)};
  })()`);
  await b.goto(base + '#/players'); await b.waitLoad(900);
  await step('players list', `({rows: document.querySelectorAll('table tbody tr').length, text: document.body.innerText.match(/يوسف أحمد/)?'found':'missing'})`);
  await b.goto(base + '#/library/drills'); await b.waitLoad(1800);
  await step('drills list', `({cards: document.querySelectorAll('.drill-card').length, count: document.querySelector('.count-line')?.textContent})`);
  await b.goto(base + '#/plans/2015'); await b.waitLoad(1200);
  await step('plan 2015', `({badges: [...document.querySelectorAll('.badge')].slice(0,4).map(x=>x.textContent), h2: document.querySelector('h2')?.textContent})`);
  await b.goto(base + '#/audit'); await b.waitLoad(900);
  await step('audit rows', `document.querySelectorAll('table tbody tr').length`);
  console.log('errors:', JSON.stringify(b.logs.filter(l => l.type === 'exception' || l.type === 'error').slice(0, 4)));
  await b.screenshot('/downloads/shots/13-players-ui.png');
} finally { await b.close(); srv.kill(); }
