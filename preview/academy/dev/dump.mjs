import { launch } from './cdp.mjs';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
const srv = spawn('node', ['dev/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: '8085' } });
await new Promise(r => setTimeout(r, 700));
const base = 'http://127.0.0.1:8085/academy/index.html';
const b = await launch({ url: base });
try {
  await b.goto(base); await b.waitLoad(1200);
  const payload = await b.eval(`(async()=>{
    const T = await import('./js/tests.js');
    const U = await import('./js/ui.js');
    const out = { coverage: await T.coverage(), components: U.COMPONENTS.slice() };
    const r = await T.runAll({});
    out.tests = { total: r.total, pass: r.pass, fail: r.fail, results: r.results };
    out.a11y = (r.a11y || []).map(x => ({ id: x.id, path: x.path, touch: (x.touch||[]).length, contrast: (x.contrast||[]).length, overflow: !!x.overflow, rtl: !x.rtlFail }));
    return JSON.stringify(out);
  })()`, { awaitPromise: true });
  const j = JSON.parse(payload);
  fs.writeFileSync('/downloads/screens.json', JSON.stringify(j.coverage));
  fs.writeFileSync('/downloads/test-results.json', JSON.stringify(j.tests, null, 1));
  fs.writeFileSync('/downloads/components.json', JSON.stringify(j.components));
  fs.writeFileSync('/downloads/a11y.json', JSON.stringify(j.a11y));
  console.log('OK tests', j.tests.total, 'pass', j.tests.pass, 'screens', j.coverage.length, 'components', j.components.length, 'a11y', j.a11y.length);
} catch (e) { console.log('ERR', e.message.slice(0, 400)); } finally { await b.close(); srv.kill(); }
