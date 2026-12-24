import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8082' } });
await new Promise(r => setTimeout(r, 700));
const url = 'http://127.0.0.1:8082/academy/index.html#/dev/tests?auto=1';
const b = await launch({ url });
try {
  await b.goto(url);
  // أنشئ أكاديمية اختبار في قاعدة البيانات الرئيسية لو مش موجودة، عشان الشاشة تفتح
  await b.waitLoad(1500);
  let res = null;
  try {
    await b.eval(`(async()=>{ const m = await import('./js/tests.js'); window.__testResult = await m.runAll({}); return true; })()`, { awaitPromise: true });
  } catch (e) { console.log('RUN ERROR:', e.message.slice(0, 400)); }
  res = await b.eval('window.__testResult ? JSON.stringify({total:window.__testResult.total,pass:window.__testResult.pass,fail:window.__testResult.fail,results:window.__testResult.results.map(r=>({id:r.id,name:r.name,status:r.status,ms:r.ms,detail:r.detail}))}) : null').catch(() => null);
  if (!res) {
    const body = await b.eval('document.body.innerText.slice(0,800)');
    console.log('NO RESULT. body:', body);
    for (const l of b.logs.slice(-15)) console.log(l.type + ': ' + l.text.slice(0, 300));
  } else {
    const j = JSON.parse(res);
    console.log(`TOTAL ${j.total} · PASS ${j.pass} · FAIL ${j.fail}`);
    for (const r of j.results) console.log(`${r.status === 'pass' ? '✓' : '✗'} ${r.id} ${r.name} (${r.ms}ms) — ${String(r.detail).slice(0, 260)}`);
    const a11y = await b.eval('window.__testResult.a11y ? JSON.stringify(window.__testResult.a11y.filter(x=>x.touchFail||x.contrastFail||x.overflowFail||x.rtlFail).map(x=>({id:x.id,path:x.path,touch:x.touch.slice(0,4),contrast:x.contrast.slice(0,4),overflow:x.overflow}))) : null');
    console.log('A11Y ISSUES:', a11y);
  }
  await b.screenshot('/downloads/tests-screen.png');
} finally { await b.close(); srv.kill(); }
