/* عميل CDP صغير: يشغّل كروم هيدلس، يفتح صفحة، يجمع أخطاء الكونسول، ينفّذ JS، ويصوّر */
import { spawn } from 'node:child_process';
import fs from 'node:fs';

export async function launch({ url, width = 390, height = 844, dpr = 2 } = {}) {
  const port = 9300 + Math.floor(Math.random() * 500);
  const profile = '/tmp/chrome-prof-' + port;
  const proc = spawn('google-chrome', [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=' + port, '--user-data-dir=' + profile,
    '--window-size=' + width + ',' + height, '--hide-scrollbars', '--force-device-scale-factor=' + dpr,
    '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  let ver = null;
  for (let i = 0; i < 80; i++) {
    try { ver = await (await fetch('http://127.0.0.1:' + port + '/json/version')).json(); break; } catch (_) { await new Promise(r => setTimeout(r, 120)); }
  }
  if (!ver) throw new Error('كروم مش اشتغل');
  const target = await (await fetch('http://127.0.0.1:' + port + '/json/new?' + encodeURIComponent(url || 'about:blank'), { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const events = [];
  const logs = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result); }
    else if (msg.method) {
      events.push(msg);
      if (msg.method === 'Runtime.consoleAPICalled') logs.push({ type: msg.params.type, text: (msg.params.args || []).map(a => a.value ?? a.description ?? a.type).join(' ') });
      if (msg.method === 'Runtime.exceptionThrown') logs.push({ type: 'exception', text: msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text });
      if (msg.method === 'Log.entryAdded') logs.push({ type: msg.params.entry.level, text: msg.params.entry.text + ' ' + (msg.params.entry.url || '') });
    }
  };
  const send = (method, params = {}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })); });
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable'); await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile: true });
  const api = {
    send, logs, events, port,
    async goto(u) { await send('Page.navigate', { url: u }); await api.waitLoad(); },
    async waitLoad(ms = 1200) { await new Promise(r => setTimeout(r, ms)); },
    async eval(expr, { awaitPromise = true } = {}) {
      const r = await send('Runtime.evaluate', { expression: expr, awaitPromise, returnByValue: true, userGesture: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async screenshot(file) {
      const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
      return file;
    },
    async close() { try { ws.close(); } catch (_) { } try { proc.kill('SIGKILL'); } catch (_) { } try { fs.rmSync(profile, { recursive: true, force: true }); } catch (_) { } }
  };
  return api;
}
