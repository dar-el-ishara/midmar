/* اختبار تحديث حقيقي (v1 → v2) + أوفلاين، من غير مسح كاش */
import { launch } from './cdp.mjs';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const APP = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = '/tmp/upd/site', DEST = path.join(SITE, 'academy');
fs.rmSync('/tmp/upd', { recursive: true, force: true });
fs.mkdirSync(DEST, { recursive: true });

const copyApp = () => {
  fs.rmSync(DEST, { recursive: true, force: true });
  fs.cpSync(APP, DEST, { recursive: true, filter: s => !s.includes('/docs/') && !s.includes('/data/source/') });
};
const mark = version => {
  const dash = path.join(DEST, 'js/screens/dash.js');
  let s = fs.readFileSync(dash, 'utf8');
  s = s.replace("h('h2', { text: `أهلًا ${user.name}` })", `h('h2', { text: \`أهلًا \${user.name} — نسخة ${version}\` })`);
  fs.writeFileSync(dash, s);
  execSync('node dev/build-sw.mjs', { cwd: DEST, env: { ...process.env, BUILD: 'updtest-' + version } });
};

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webp': 'image/webp' };
let server;
const serve = port => new Promise(r => {
  server = http.createServer((req, res) => {
    const p = decodeURIComponent(req.url.split('?')[0]);
    const f = path.join(SITE, p.endsWith('/') ? p + 'index.html' : p);
    fs.stat(f, (e, st) => {
      if (e || !st.isFile()) { res.writeHead(404).end('404'); return; }
      res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
      fs.createReadStream(f).pipe(res);
    });
  });
  server.listen(port, r);
});

const out = [];
const check = (name, ok, detail) => { out.push({ name, ok, detail }); console.log((ok ? 'PASS' : 'FAIL') + ' · ' + name + ' · ' + detail); };

copyApp(); mark('v1');
await serve(8093);
const url = 'http://127.0.0.1:8093/academy/index.html';
const b = await launch({ url });
try {
  await b.goto(url); await b.waitLoad(1200);
  await b.eval(`(async()=>{const R=await import('./js/data.js'), A=await import('./js/auth.js');
    await R.boot(); try{indexedDB.deleteDatabase('midmar_academy');}catch(e){} await new Promise(r=>setTimeout(r,60)); await R.boot();
    await R.createAcademy({name:'أكاديمية الاختبار',season:'2026'});
    const ad=await R.bootstrapAdmin({name:'مدير',username:'admin',password:'midmar2026'}); A.session.set(ad.id); return true;})()`);
  await b.goto(url + '#/dashboard'); await b.waitLoad(1500);
  const v1 = await b.eval(`({build: window.MDM_BUILD.build, sw: !!navigator.serviceWorker.controller, marker: document.body.innerText.includes('نسخة v1')})`);
  check('v1 محمّلة + SW مسجّل', v1.build === 'updtest-v1' && v1.marker, JSON.stringify(v1));

  copyApp(); mark('v2');
  const v2build = JSON.parse(fs.readFileSync(path.join(DEST, 'data/build.js'), 'utf8').match(/MDM_BUILD=(\{.*\});/)[1]).build;

  await b.send('Page.reload', { ignoreCache: false });
  await b.waitLoad(3500);
  await b.goto(url + '#/dashboard'); await b.waitLoad(1500);
  const banner = await b.eval(`(() => {
    const el = document.getElementById('sw-update-bar');
    if (!el) return { shown: false, text: '' };
    const btn = [...el.querySelectorAll('button')].find(x => x.textContent.indexOf('تحديث') >= 0);
    const text = el.innerText.split(String.fromCharCode(10)).join(' | ');
    if (btn) btn.click();
    return { shown: true, text };
  })()`);
  await b.waitLoad(4000);
  await b.goto(url + '#/dashboard'); await b.waitLoad(1800);
  const after = await b.eval(`({ build: window.MDM_BUILD && window.MDM_BUILD.build, marker: document.body.innerText.indexOf('نسخة v2') >= 0 })`);
  check('إشعار «فيه نسخة جديدة» ظهر عند اكتشاف التحديث', banner.shown, JSON.stringify({ text: banner.text }));
  check('بعد الضغط على «تحديث» النسخة الجديدة اشتغلت', after.build === v2build && after.marker, JSON.stringify({ build: after.build, expected: v2build, marker: after.marker }));

  const keys = await b.eval(`caches.keys()`);
  check('كاش واحد بالبصمة الجديدة (القديم اتمسح)', keys.length === 1 && keys[0].includes(v2build), JSON.stringify(keys));

  await new Promise(r => server.close(r));
  await b.send('Page.reload', { ignoreCache: false });
  await b.waitLoad(3000);
  const off = await b.eval(`({shell: !!document.querySelector('#app') && document.body.innerText.length > 20, build: window.MDM_BUILD && window.MDM_BUILD.build})`);
  check('يفتح أوفلاين من الكاش بعد إيقاف السيرفر', off.shell, JSON.stringify(off));
} catch (e) {
  check('تشغيل الاختبار', false, e.message.slice(0, 300));
} finally {
  await b.close(); try { server && server.close(); } catch (_) { }
  const pass = out.filter(r => r.ok).length;
  fs.writeFileSync('/downloads/update-test.json', JSON.stringify({ pass, total: out.length, results: out }, null, 1));
  console.log(`== ${pass}/${out.length} ==`);
}
