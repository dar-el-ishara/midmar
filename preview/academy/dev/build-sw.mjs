/* يبني sw.js + data/build.js ببصمة بناء جديدة (بتتغيّر مع كل تشغيل) */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tpl = fs.readFileSync(path.join(root, 'dev/sw-template.js'), 'utf8');

// بصمة البناء: وقت + هاش محتوى الملفات (تتغيّر مع أي تعديل حقيقي)
const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!['dev', 'docs', 'data/source'].includes(path.relative(root, p))) walk(p); continue; }
    if (e.name === 'sw.js' || e.name === 'build.js') continue;
    files.push(p);
  }
})(root);
files.sort();
const h = crypto.createHash('sha256');
for (const f of files) { h.update(path.relative(root, f)); h.update(fs.readFileSync(f)); }
const stamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14);
const BUILD = process.env.BUILD || (stamp + '-' + h.digest('hex').slice(0, 6));

fs.writeFileSync(path.join(root, 'sw.js'), tpl.replaceAll('__BUILD__', BUILD), 'utf8');
fs.writeFileSync(path.join(root, 'data/build.js'), `/* مولّد آليًا من dev/build-sw.mjs — ما تتعدّلش بإيدك. */\nwindow.MDM_BUILD=${JSON.stringify({ build: BUILD, at: new Date().toISOString(), files: files.length })};\n`, 'utf8');
console.log(JSON.stringify({ BUILD, files: files.length, swBytes: fs.statSync(path.join(root, 'sw.js')).size }));
