/* مِضمار · إدارة الأكاديمية — قاعدة البيانات المحلية (IndexedDB) مع ترحيلات وإصدارات
   لا يوجد سيرفر: كل البيانات على الجهاز داخل المتصفح/غلاف APK. */

export const DB_BASE = 'midmar_academy';
export const SCHEMA_VERSION = 3;

/* كل ترحيل بيتنفّذ مرة واحدة، بالترتيب، جوّه نفس معاملة الـ versionchange */
export const MIGRATIONS = [
  {
    v: 1,
    label: 'الإصدار الأول: الحسابات والأكاديمية والمدربين واللاعبين والمجموعات والحضور والتقييمات والحصص',
    up(db) {
      db.createObjectStore('meta', { keyPath: 'key' });
      const u = db.createObjectStore('users', { keyPath: 'id' });
      u.createIndex('username', 'username', { unique: true });
      u.createIndex('role', 'role');
      u.createIndex('coachId', 'coachId');
      db.createObjectStore('academies', { keyPath: 'id' });
      const c = db.createObjectStore('coaches', { keyPath: 'id' });
      c.createIndex('userId', 'userId');
      c.createIndex('status', 'status');
      const g = db.createObjectStore('groups', { keyPath: 'id' });
      g.createIndex('coachId', 'coachId');
      g.createIndex('status', 'status');
      const p = db.createObjectStore('players', { keyPath: 'id' });
      p.createIndex('groupId', 'groupId');
      p.createIndex('coachId', 'coachId');
      p.createIndex('status', 'status');
      p.createIndex('nameKey', 'nameKey');
      const a = db.createObjectStore('attendance', { keyPath: 'id' });
      a.createIndex('playerId', 'playerId');
      a.createIndex('sessionId', 'sessionId');
      a.createIndex('groupId', 'groupId');
      a.createIndex('date', 'date');
      a.createIndex('playerDate', ['playerId', 'date']);
      const s = db.createObjectStore('assessments', { keyPath: 'id' });
      s.createIndex('playerId', 'playerId');
      s.createIndex('date', 'date');
      s.createIndex('protocol', 'protocol');
      const t = db.createObjectStore('trainingSessions', { keyPath: 'id' });
      t.createIndex('groupId', 'groupId');
      t.createIndex('date', 'date');
      t.createIndex('coachId', 'coachId');
    }
  },
  {
    v: 2,
    label: 'الإصدار الثاني: ملاحظات اللاعبين والتقارير والإعدادات وسجل التدقيق وتخصيصات الخطة',
    up(db) {
      const n = db.createObjectStore('notes', { keyPath: 'id' });
      n.createIndex('playerId', 'playerId');
      n.createIndex('date', 'date');
      const r = db.createObjectStore('reports', { keyPath: 'id' });
      r.createIndex('kind', 'kind');
      r.createIndex('createdAt', 'createdAt');
      db.createObjectStore('settings', { keyPath: 'key' });
      const au = db.createObjectStore('audit', { keyPath: 'id', autoIncrement: true });
      au.createIndex('ts', 'ts');
      au.createIndex('entity', 'entity');
      au.createIndex('entityId', 'entityId');
      const po = db.createObjectStore('planOverrides', { keyPath: 'id' });
      po.createIndex('planId', 'planId');
      db.createObjectStore('meta2', { keyPath: 'key' }); // محجوز: مفاتيح الإحصاءات السريعة
    }
  },
  {
    v: 3,
    label: 'الإصدار الثالث: توحيد أرقام الفئات العمرية إلى لاتينية (٢٠١٥ ← 2015)',
    up(db, tx) {
      const AR = '٠١٢٣٤٥٦٧٨٩';
      const toLatin = s => String(s == null ? '' : s).replace(/[٠-٩]/g, ch => String(AR.indexOf(ch)));
      const fix = (store, field) => {
        try {
          const os = tx.objectStore(store);
          const req = os.openCursor();
          req.onsuccess = e => {
            const cur = e.target.result;
            if (!cur) return;
            const rec = cur.value;
            if (Array.isArray(rec[field])) {
              const next = rec[field].map(toLatin);
              if (next.join('|') !== rec[field].join('|')) { rec[field] = next; cur.update(rec); }
            } else if (rec[field] != null) {
              const next = toLatin(rec[field]);
              if (next !== rec[field]) { rec[field] = next; cur.update(rec); }
            }
            cur.continue();
          };
        } catch (_) { }
      };
      fix('academies', 'ageGroups');
      fix('groups', 'ageGroup');
    }
  }
];

export function openDb(name = DB_BASE, upTo = SCHEMA_VERSION) {
  return new Promise((resolve, reject) => {
    let req;
    try { req = indexedDB.open(name, upTo); } catch (e) { reject(e); return; }
    req.onupgradeneeded = ev => {
      const db = req.result;
      const from = ev.oldVersion || 0;
      for (const m of MIGRATIONS) {
        if (m.v > from && m.v <= upTo) {
          m.up(db, req.transaction);
          try { req.transaction.objectStore('meta').put({ key: 'migration:' + m.v, at: new Date().toISOString(), label: m.label }); } catch (_) { }
        }
      }
      try { req.transaction.objectStore('meta').put({ key: 'schemaVersion', value: upTo }); } catch (_) { }
    };
    req.onsuccess = () => { const db = req.result; db.onversionchange = () => db.close(); resolve(db); };
    req.onerror = () => reject(req.error || new Error('فشل فتح قاعدة البيانات'));
    req.onblocked = () => reject(new Error('قاعدة البيانات مفتوحة في تبويب آخر — اقفل التبويبات التانية وحاول تاني'));
  });
}

export class Db {
  constructor(db, name) { this.db = db; this.name = name; this.version = db.version; }
  static async open(name = DB_BASE, upTo = SCHEMA_VERSION) {
    const db = await openDb(name, upTo);
    return new Db(db, name);
  }
  close() { try { this.db.close(); } catch (_) { } }
  get storeNames() { return Array.from(this.db.objectStoreNames); }

  _tx(stores, mode) { return this.db.transaction(stores, mode); }
  _p(req) {
    return new Promise((res, rej) => { req.onsuccess = () => res(req.result); req.onerror = () => rej(req.error); });
  }
  _done(tx) { return new Promise((res, rej) => { tx.oncomplete = () => res(true); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('أُلغيت المعاملة')); }); }

  async get(store, key) { return this._p(this._tx(store, 'readonly').objectStore(store).get(key)); }
  async getAll(store) { return this._p(this._tx(store, 'readonly').objectStore(store).getAll()); }
  async getAllBy(store, index, value) { return this._p(this._tx(store, 'readonly').objectStore(store).index(index).getAll(value)); }
  async count(store, index, value) {
    const s = this._tx(store, 'readonly').objectStore(store);
    return this._p(index ? s.index(index).count(value) : s.count());
  }
  async put(store, value) { const tx = this._tx(store, 'readwrite'); const r = tx.objectStore(store).put(value); await this._done(tx); return r; }
  async add(store, value) { const tx = this._tx(store, 'readwrite'); tx.objectStore(store).add(value); await this._done(tx); return value; }
  async del(store, key) { const tx = this._tx(store, 'readwrite'); tx.objectStore(store).delete(key); await this._done(tx); return true; }
  async clear(store) { const tx = this._tx(store, 'readwrite'); tx.objectStore(store).clear(); await this._done(tx); return true; }

  /** معاملة كتابة واحدة على عدة مخازن — إما تنجح كلها أو تُلغى كلها */
  async atomic(stores, fn) {
    const list = Array.isArray(stores) ? stores : [stores];
    const tx = this._tx(list, 'readwrite');
    const api = {
      get: (s, k) => this._p(tx.objectStore(s).get(k)),
      getAll: (s) => this._p(tx.objectStore(s).getAll()),
      getAllBy: (s, i, v) => this._p(tx.objectStore(s).index(i).getAll(v)),
      put: (s, v) => { tx.objectStore(s).put(v); return v; },
      add: (s, v) => { tx.objectStore(s).add(v); return v; },
      del: (s, k) => { tx.objectStore(s).delete(k); return true; }
    };
    let out;
    try {
      out = await fn(api);
      await this._done(tx);
      return out;
    } catch (e) { try { tx.abort(); } catch (_) { } throw e; }
  }

  async getMeta(key, dflt = null) {
    const row = await this.get('meta', key);
    return row ? (row.value !== undefined ? row.value : row) : dflt;
  }
  async setMeta(key, value) { return this.put('meta', { key, value, at: new Date().toISOString() }); }

  async stats() {
    const out = {};
    for (const s of this.storeNames) out[s] = await this.count(s);
    out._schemaVersion = this.version;
    return out;
  }
  async wipe() {
    for (const s of this.storeNames) { try { await this.clear(s); } catch (_) { } }
  }
}
