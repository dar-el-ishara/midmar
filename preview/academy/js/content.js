/* مِضمار · إدارة الأكاديمية — طبقة المحتوى
   المحتوى بيتحمّل من ملفاته الأصلية في المشروع (نفس الأصل، نفس المعرّفات) — مفيش نسخ ولا إعادة إنشاء. */
import { normalizeAr } from './util.js';

const SRC = {
  plan: { url: 'data/plan2015.js', label: 'خطة ٢٠١٥ (٨٢ حصة)', global: 'MDM_PLAN2015', required: true },
  planDrills: { url: 'data/plan-drills.js', label: 'مواصفات تمارين الخطة', global: 'MDM_PLAN_DRILLS', required: true },
  boardsIndex: { url: 'data/boards-index.js', label: 'فهرس الرسومات', global: 'MDM_BOARDS_INDEX', required: false },
  lessonMap: { url: 'data/lessons-map.js', label: 'خريطة الدروس', global: 'MDM_LESSON_MAP', required: false },
  drillIndex: { url: '../app/data/drill-index.js', label: 'فهرس مكتبة التمارين', global: 'MDM_DRILL_INDEX', required: false },
  library: { url: '../app/data/lesson-drills.js', label: 'مكتبة التمارين الكاملة', global: 'MDM_LESSON_DRILLS', required: false },
  units: { url: '../app/data/lib-units.js', label: 'الوحدات العمرية (٧٠)', global: 'MIDMAR_UNITS_SLICE', required: false },
  courses: { url: '../app/data/courses.js', label: 'كورسات الفيديو (٣١)', global: 'MDM_COURSES', required: false },
  boards: { url: '../app/drill-boards-data.js', label: 'رسومات التمارين', global: 'MIDMAR_DRILL_BOARDS', required: false },
  glossary: { url: '../app/data/glossary.js', label: 'المعجم', global: 'MIDMAR_GLOSSARY', required: false }
};

const loaded = new Map();
const status = new Map();

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url; s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => reject(new Error('مش قادر أحمّل ' + url));
    document.head.append(s);
  });
}

async function ensure(key) {
  const def = SRC[key];
  if (!def) throw new Error('مصدر غير معروف: ' + key);
  const cached = loaded.get(key);
  if (cached && typeof cached.then !== 'function') return cached;
  if (cached) return cached;
  const p = (async () => {
    try {
      await loadScript(def.url);
      const val = window[def.global];
      if (val == null) throw new Error('الملف اتحمّل بس مفيش بيانات (' + def.global + ')');
      status.set(key, { key, label: def.label, url: def.url, ok: true, at: new Date().toISOString() });
      return val;
    } catch (e) {
      status.set(key, { key, label: def.label, url: def.url, ok: false, error: e.message, at: new Date().toISOString() });
      if (def.required) throw e;
      return null;
    }
  })();
  loaded.set(key, p);
  const out = await p;
  loaded.set(key, out);
  return out;
}

export const content = {
  sources: () => Array.from(status.values()),
  async plan() {
    const p = await ensure('plan');
    return { plan: p, f2: window.MDM_F2_PROPOSAL || null };
  },
  async planDrills() {
    const d = await ensure('planDrills');
    const map = new Map();
    for (const x of (d && d.drills ? d.drills : [])) map.set(x.id, x);
    return map;
  },
  async boardsIndex() { const b = await ensure('boardsIndex'); return new Set(b && b.ids ? b.ids : []); },
  async boardSvg(id) { const b = await ensure('boards'); return b && b[id] ? b[id] : null; },
  async library() { const lib = await ensure('library'); return lib || { drills: [], facets: {}, links: {} }; },
  async lessonMap() { return (await ensure('lessonMap')) || {}; },
  async units() { const u = await ensure('units'); return u && u.units ? u.units : []; },
  async courses() { const c = await ensure('courses'); return c && c.groups ? c.groups : []; },
  async glossary() { const g = await ensure('glossary'); return g || null; },

  async lessons(topic) {
    const map = await this.lessonMap();
    const files = map[topic] || [];
    for (const f of files) { try { await loadScript('../app/data/lessons/' + f); } catch (_) { } }
    const chunks = window.MIDMAR_LESSON_CHUNK || {};
    const bucket = chunks[topic] || {};
    return Object.entries(bucket).map(([id, v]) => ({
      id, topic, blocks: v.b || [], objectives: v.obj || [], terms: v.g || [], questions: v.q || [],
      source: v.src || '', difficulty: v.difficulty || null,
      title: (v.b || []).find(b => b.t === 'h') ? (v.b || []).find(b => b.t === 'h').x : id,
      words: (v.b || []).map(b => b.x || '').join(' ').split(/\s+/).filter(Boolean).length
    }));
  },
  async lessonTopics() { const map = await this.lessonMap(); return Object.keys(map).sort(); },

  async searchDrills({ q = '', skill = '', goal = '', block = '', sourceKind = '', limit = 60, offset = 0 } = {}) {
    const [specs, lib, boards] = await Promise.all([this.planDrills(), this.library(), this.boardsIndex()]);
    const seen = new Map();
    for (const s of specs.values()) {
      seen.set(s.id, {
        id: s.id, name: s.name, topic: s.topic, minutes: s.minutes, block: '', goal: '', ageFrom: null, ageTo: null, level: null,
        sourceKind: 'plan-spec', sourceLabel: 'مواصفات الخطة', hasSpec: true, hasBoard: boards.has(s.id), hasLibrary: false
      });
    }
    for (const d of (lib.drills || [])) {
      const f = (lib.facets || {})[d.id] || {};
      const prev = seen.get(d.id);
      const rec = {
        id: d.id, name: d.n, topic: d.topic || f.t || '', minutes: d.minutes != null ? d.minutes : d.duration,
        block: d.block || f.b || '', goal: f.g || '', ageFrom: f.a0 != null ? f.a0 : null, ageTo: f.a1 != null ? f.a1 : null, level: f.lv != null ? f.lv : null,
        sourceKind: prev ? 'both' : 'library', sourceLabel: prev ? 'مكتبة + مواصفات' : 'مكتبة الدروس',
        hasSpec: !!prev, hasBoard: boards.has(d.id), hasLibrary: true, lessonIds: d.lesson_ids || []
      };
      seen.set(d.id, prev ? { ...rec, name: prev.name, topic: prev.topic || rec.topic, minutes: prev.minutes != null ? prev.minutes : rec.minutes } : rec);
    }
    let rows = Array.from(seen.values());
    if (sourceKind === 'library') rows = rows.filter(r => r.hasLibrary);
    else if (sourceKind === 'plan-spec') rows = rows.filter(r => r.hasSpec);
    if (skill) rows = rows.filter(r => r.topic === skill);
    if (goal) rows = rows.filter(r => r.goal === goal);
    if (block) rows = rows.filter(r => r.block === block);
    if (q) {
      const nq = normalizeAr(q);
      rows = rows.filter(r => normalizeAr(r.name).includes(nq) || normalizeAr(r.topic).includes(nq) || normalizeAr(r.id).includes(nq));
    }
    rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    return { total: rows.length, rows: rows.slice(offset, offset + limit), all: rows };
  },

  async drillDetail(id) {
    const [specs, lib, boards] = await Promise.all([this.planDrills(), this.library(), this.boardsIndex()]);
    const spec = specs.get(id) || null;
    const libDrill = (lib.drills || []).find(d => d.id === id) || null;
    const facet = (lib.facets || {})[id] || null;
    const lessonIds = (libDrill && libDrill.lesson_ids) ? libDrill.lesson_ids : Object.entries(lib.links || {}).filter(([, v]) => v === id).map(([k]) => k);
    return { id, spec, libDrill, facet, hasBoard: boards.has(id), lessonIds, board: null };
  },

  async planItem(id) {
    const { plan } = await this.plan();
    return (plan && plan.items ? plan.items : []).find(x => x.drillId === id) || null;
  }
};
