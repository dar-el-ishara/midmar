/* يبني ملفات بيانات التطبيق من المصادر الأصلية:
   - data/plan2015.js من plan_82_final_v5.csv (نسخة المصدر محفوظة في data/source/)
   - data/lessons-map.js من ملفات الدروس الأصلية في ../app/data/lessons/
   التشغيل: node dev/build-data.mjs   (من داخل preview/academy) */
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const root = path.resolve(here, '..');
const csvPath = path.join(root, 'data/source/plan_82_final_v5.csv');
const lessonsDir = path.resolve(root, '../app/data/lessons');

/* ---------- CSV parser (بدون مكتبات) ---------- */
function parseCsv(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else if (c === '\r') { }
    else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => x !== ''));
}

const raw = parseCsv(fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, ''));
const head = raw[0].map(h => h.trim());
const rows = raw.slice(1).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));

/* ---------- حالات الاعتماد: تُنقل كما هي، بدون ترقية ---------- */
const APPROVAL = {
  'معتمد (مكتبة)': { code: 'approved-library', label: 'معتمد (مكتبة)', level: 2 },
  'معتمد (طبقة الدروس)': { code: 'approved-lessons', label: 'معتمد (طبقة الدروس)', level: 2 },
  'معتمد': { code: 'approved', label: 'معتمد', level: 2 },
  'معتمد تصميميًا': { code: 'design', label: 'معتمد تصميميًا', level: 1 },
  'مقبول تصميميًا مبدئيًا · معلّق مكانيًا': { code: 'pending-spatial', label: 'مقبول تصميميًا مبدئيًا · معلّق مكانيًا', level: 0 },
  'يحتاج تجربة ميدانية': { code: 'needs-field', label: 'يحتاج تجربة ميدانية', level: 0 },
  'مشروط': { code: 'conditional', label: 'مشروط', level: 0 }
};
const approvalOf = a => APPROVAL[a] || { code: 'unknown', label: a || 'غير محدد', level: 0 };

const phaseOfWeek = w => (w <= 0 ? 0 : w <= 10 ? 1 : w <= 20 ? 2 : w <= 30 ? 3 : 4);
const PHASE_LABEL = { 0: 'أسبوع القياس (خط الأساس)', 1: 'المرحلة ١ (١–١٠)', 2: 'المرحلة ٢ (١١–٢٠)', 3: 'المرحلة ٣ (٢١–٣٠)', 4: 'المرحلة ٤ (٣١–٤٠)' };
const BLOCK_LABEL = { warm: 'إحماء', unit: 'وحدة', game: 'موقف لعب', 'قياس': 'قياس' };

const items = rows.map((r, i) => {
  const ap = approvalOf(r.approval);
  return {
    i, week: Number(r.week), session: r.session, block: r.block, blockLabel: BLOCK_LABEL[r.block] || r.block,
    drillId: r.drill_id, name: r.drill_name, skill: r.skill, goal: r.goal_code,
    source: r.source_layer, approval: ap.code, approvalLabel: ap.label, approvalLevel: ap.level,
    uses: r.uses, note: r.note, phase: phaseOfWeek(Number(r.week)),
    isMeasure: r.block === 'قياس',
    open: ap.level === 0
  };
});

/* الحصص: ٨٢ حصة (week + session) */
const sessionMap = new Map();
for (const it of items) {
  const key = `${it.week}-${it.session}`;
  if (!sessionMap.has(key)) sessionMap.set(key, { id: `W${String(it.week).padStart(2, '0')}-${it.session}`, week: it.week, session: it.session, phase: it.phase, phaseLabel: PHASE_LABEL[it.phase], blocks: { warm: [], unit: [], game: [], 'قياس': [] }, measure: [] });
  const s = sessionMap.get(key);
  s.blocks[it.block] = s.blocks[it.block] || [];
  s.blocks[it.block].push(it.i);
  if (it.isMeasure) s.measure.push(it.i);
}
const sessions = Array.from(sessionMap.values()).map(s => {
  const all = Object.values(s.blocks).flat();
  const drills = all.map(i => items[i]).filter(x => !x.isMeasure);
  const minutes = drills.reduce((n, x) => n + 0, 0);
  return {
    ...s, drillSlots: drills.length, measureSlots: s.measure.length,
    openCount: all.map(i => items[i]).filter(x => x.open).length,
    drills: drills.map(x => x.drillId)
  };
}).sort((a, b) => a.week - b.week || (a.session < b.session ? -1 : 1));

const drillIds = items.filter(x => x.drillId && x.drillId !== '—' && !x.isMeasure).map(x => x.drillId);
const uniq = new Set(drillIds);
const counts = {};
for (const d of drillIds) counts[d] = (counts[d] || 0) + 1;
const maxUse = Math.max(...Object.values(counts));

const plan = {
  meta: {
    id: 'plan-2015-82', name: 'خطة مواليد ٢٠١٥ — ٨٢ حصة', source: 'plan_82_final_v5.csv (النسخة النهائية المعتمدة)',
    built: new Date().toISOString().slice(0, 10), rows: items.length, sessions: sessions.length,
    drillSlots: drillIds.length, uniqueDrills: uniq.size, maxUse, weeks: 41,
    phases: [1, 2, 3, 4].map(p => ({ p, label: PHASE_LABEL[p], weeks: p === 1 ? '١–١٠' : p === 2 ? '١١–٢٠' : p === 3 ? '٢١–٣٠' : '٣١–٤٠' }))
  },
  statusLegend: [
    { code: 'approved-library', label: 'معتمد (مكتبة)', note: 'تمرين من مكتبة مِضمار المعتمدة' },
    { code: 'approved-lessons', label: 'معتمد (طبقة الدروس)', note: 'معتمد من طبقة الدروس' },
    { code: 'approved', label: 'معتمد', note: 'بند مكتوب معتمد' },
    { code: 'design', label: 'معتمد تصميميًا', note: 'معتمد على مستوى التصميم، مش ميدانيًا' },
    { code: 'pending-spatial', label: 'معلّق مكانيًا', note: 'مقبول تصميميًا مبدئيًا ومحتاج قياس مكاني' }
  ],
  items, sessions
};

/* ---------- مقترح F2: معروض، غير منفّذ، لا يمسّ الخطة ---------- */
const f2Proposal = {
  id: 'f2-dose-proposal', status: 'proposal', statusLabel: 'مقترح · غير منفّذ',
  source: 'midmar-2015-f2-dose-proposal.md · ٢٥ ديسمبر ٢٠٢٦',
  reason: 'التوزيع الحالي مرفوض كجرعة تحمل متدرجة: ٤ خانات في مرحلتين من ٤ · فاصل ٢٠ أسبوع · ٨٠٪ من الجرعة في أسبوع واحد · غياب F2 عن المرحلتين ١ و٣',
  current: { slots: 4, phases: [2, 4], maxGapWeeks: 20, totalMinutes: 75 },
  proposed: { slots: 7, totalMinutes: 131, weeks: [4, 9, 15, 21, 28, 34, 40], gaps: [null, 5, 6, 6, 7, 6, 6] },
  rows: [
    { week: 4, session: 'أ', block: 'game', from: '26-d031', fromGoal: 'A3', to: '27-d070', toGoal: 'F2', minutes: 20, kind: 'تحويل A3→F2' },
    { week: 9, session: 'أ', block: 'unit', from: '24-d085', fromGoal: 'A3', to: '27-d056', toGoal: 'F2', minutes: 18, kind: 'تحويل A3→F2' },
    { week: 15, session: 'أ', block: 'game', from: '25-d119', fromGoal: 'T1', to: '27-d059', toGoal: 'F2', minutes: 21, kind: 'تبديل موقع مع ٣٧أ' },
    { week: 21, session: 'ب', block: 'game', from: '26-d019', fromGoal: 'D3', to: '27-d053', toGoal: 'F2', minutes: 22, kind: 'تبديل موقع مع ٣٧ب' },
    { week: 28, session: 'أ', block: 'game', from: '24-d133', fromGoal: 'A3', to: '27-d072', toGoal: 'F2', minutes: 18, kind: 'تحويل A3→F2' },
    { week: 34, session: 'أ', block: 'game', from: '27-d092', fromGoal: 'F3', to: '25-d079', toGoal: 'F2', minutes: 15, kind: 'تبديل موقع مع ١٧ب' },
    { week: 40, session: 'أ', block: 'unit', from: '25-d007', fromGoal: 'A3', to: '27-d071', toGoal: 'F2', minutes: 17, kind: 'تبديل موقع مع ٣٧ب' }
  ],
  note: 'المقترح بيغيّر مواقع ٤ تمارين تانية كمان (25-d119 · 26-d019 · 27-d092 · 25-d007). أي تنفيذ بيحتاج قرار جديد من محمد.'
};

/* ---------- فهرس ملفات الدروس ---------- */
const map = {};
if (fs.existsSync(lessonsDir)) {
  for (const f of fs.readdirSync(lessonsDir).filter(f => f.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(lessonsDir, f), 'utf8');
    const re = /MIDMAR_LESSON_CHUNK\["([^"]+)"\]/g; let m;
    while ((m = re.exec(txt))) { (map[m[1]] = map[m[1]] || []).push(f); }
  }
}

const outPlan = `/* مولّد آليًا من dev/build-data.mjs — المصدر: plan_82_final_v5.csv. ما تتعدّلش بإيدك. */\nwindow.MDM_PLAN2015=${JSON.stringify(plan)};\nwindow.MDM_F2_PROPOSAL=${JSON.stringify(f2Proposal)};\n`;
fs.writeFileSync(path.join(root, 'data/plan2015.js'), outPlan, 'utf8');
const outMap = `/* مولّد آليًا من dev/build-data.mjs — خريطة موضوعات الدروس لملفاتها الأصلية. */\nwindow.MDM_LESSON_MAP=${JSON.stringify(map)};\n`;
fs.writeFileSync(path.join(root, 'data/lessons-map.js'), outMap, 'utf8');

console.log(JSON.stringify({
  rows: items.length, sessions: sessions.length, drillSlots: drillIds.length, unique: uniq.size, maxUse,
  openItems: items.filter(i => i.open).length, topics: Object.keys(map).length,
  bytes: fs.statSync(path.join(root, 'data/plan2015.js')).size
}, null, 2));
