import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8081' } });
await new Promise(r => setTimeout(r, 700));
const url = 'http://127.0.0.1:8081/academy/index.html';
const b = await launch({ url });
try {
  await b.goto(url + '#/setup');
  await b.waitLoad(1500);
  const info = await b.eval(`(async()=>{
    const t=document.title;
    const h1=document.querySelector('.appbar h1')?.textContent||'';
    const inputs=[...document.querySelectorAll('input,select,textarea,button')].map(e=>e.name||e.textContent.trim()).slice(0,20);
    const dbg=!!window.indexedDB;
    return {t,h1,inputsCount:document.querySelectorAll('input').length,dbg,body:document.body.innerText.slice(0,200)};
  })()`);
  console.log(JSON.stringify(info, null, 2));
  console.log('--- logs ---');
  for (const l of b.logs.slice(0, 25)) console.log(l.type + ': ' + l.text.slice(0, 300));
  await b.screenshot('/downloads/smoke-setup.png');
} finally { await b.close(); srv.kill(); }
