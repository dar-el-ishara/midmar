/* اختبار النشر على مسار فرعي: يخدم جذر المشروع نفسه، فالتطبيق يفتح على /preview/academy/ */
import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..'); // = src/
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.csv': 'text/csv; charset=utf-8' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  let f = path.join(root, p.endsWith('/') ? p + 'index.html' : p);
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) { res.writeHead(404).end('404'); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(f).pipe(res);
  });
});
await new Promise(r => server.listen(8089, r));
const base = 'http://127.0.0.1:8089/preview/academy/index.html';
const b = await launch({ url: base });
try {
  await b.goto(base); await b.waitLoad(1500);
  const info = await b.eval(`(async()=>{
    const mf = await (await fetch('manifest.json')).json();
    const startAbs = new URL(mf.start_url, location.href).href;
    const reg = await navigator.serviceWorker.getRegistration().catch(()=>null);
    const scripts = [...document.querySelectorAll('script[src],link[href]')].map(e=>e.src||e.href);
    const T = await import('./js/tests.js');
    const r = await T.runAll({ includeA11y: false });
    const P = await import('./js/content.js');
    const plan = await P.content.plan();
    const drills = await P.content.planDrills();
    return JSON.stringify({
      href: location.href, startAbs, swScope: reg ? reg.scope : null, swActive: !!(reg && reg.active),
      absScripts: scripts.filter(s=>s.startsWith('http')).map(s=>s.replace(location.origin,'')),
      tests: {total:r.total, pass:r.pass, fail:r.fail},
      planSessions: plan.plan.meta.sessions, drills: drills.size
    });
  })()`, { awaitPromise: true });
  console.log(info);
  const fails = await b.eval(`(async()=>{const T=await import('./js/tests.js'); const r=await T.runAll({includeA11y:false}); return JSON.stringify(r.results.filter(x=>x.status!=='pass').map(x=>x.id+': '+x.detail));})()`, { awaitPromise: true });
  console.log('failures:', fails);
} finally { await b.close(); server.close(); }
