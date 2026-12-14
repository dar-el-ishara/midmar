/* قاعدة البيانات: IndexedDB + نسخة في الذاكرة. كل كتابة بتنتظر انتهاء المعاملة (durable) قبل ما ترجع. */
const STORES = ['evals', 'coachLogs', 'users', 'complaints', 'contacts', 'replies', 'players', 'parents', 'groups', 'coaches', 'cards', 'cardTypes', 'attendance', 'tasks', 'matches', 'tours', 'charges', 'payments', 'expenses', 'inst', 'sessions', 'notes', 'forms', 'sim', 'audit', 'meta', 'blobs'];
const DB = {
  name: 'academy_manager_v1', ver: 6, db: null, d: {}, blobs: {}, user: 'المدير', snap: {},
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(this.name, this.ver);
      r.onupgradeneeded = () => { const db = r.result; STORES.forEach(s => { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s, { keyPath: 'id' }); }); };
      r.onsuccess = () => { this.db = r.result; res(); };
      r.onerror = () => rej(r.error);
    });
  },
  async load() {
    await this.open();
    for (const s of STORES) {
      if (s === 'blobs') continue;
      this.d[s] = new Map();
      const all = await this._all(s);
      all.forEach(o => { this.d[s].set(o.id, o); this.snap[s + ':' + o.id] = JSON.stringify(o); });
    }
    (await this._all('blobs')).forEach(b => { this.blobs[b.id] = b.data; });
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
  },
  _all(s) { return new Promise((res, rej) => { const q = this.db.transaction(s).objectStore(s).getAll(); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); },
  _tx(stores, fn) {
    return new Promise((res, rej) => {
      const tx = this.db.transaction(stores, 'readwrite');
      fn(tx); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error || new Error('abort'));
    });
  },
  all(s) { return Array.from(this.d[s].values()); },
  get(s, id) { return this.d[s].get(id); },
  // act: نص العملية في السجل. بنكتب الكائن والسجل في معاملة واحدة.
  async put(s, o, act) {
    if (!o.id) o.id = uid(s[0]);
    const now = Date.now(); if (!o.createdAt) o.createdAt = now; o.updatedAt = now;
    const isNew = !this.d[s].has(o.id);
    const entry = (act && s !== 'audit') ? { id: uid('a'), ts: now, user: this.user, act, store: s, ref: o.id } : null;
    if (entry) { const ch = this._diff(this.snap[s + ':' + o.id], o); if (ch.length) entry.changes = ch; }
    await this._tx(entry ? [s, 'audit'] : [s], tx => { tx.objectStore(s).put(o); if (entry) tx.objectStore('audit').put(entry); });
    this.d[s].set(o.id, o); this.snap[s + ':' + o.id] = JSON.stringify(o); if (entry) this.d.audit.set(entry.id, entry);
    return o;
  },
  async del(s, id, act) {
    const entry = act ? { id: uid('a'), ts: Date.now(), user: this.user, act, store: s, ref: id } : null;
    await this._tx(entry ? [s, 'audit'] : [s], tx => { tx.objectStore(s).delete(id); if (entry) tx.objectStore('audit').put(entry); });
    this.d[s].delete(id); if (entry) this.d.audit.set(entry.id, entry);
  },
  // الفرق بين القيمة القديمة والجديدة (للسجل). الحقول الكبيرة بتتقصّر.
  _diff(oldJson, o) {
    if (!oldJson) return [];
    const old = JSON.parse(oldJson), out = []; const cut = v => { const t = typeof v === 'string' ? v : JSON.stringify(v); return t === undefined ? '' : (t.length > 120 ? t.slice(0, 120) + '…' : t); };
    new Set(Object.keys(old).concat(Object.keys(o))).forEach(k => {
      if (k === 'updatedAt' || k === 'createdAt' || k === 'id') return;
      const a = JSON.stringify(old[k]), b = JSON.stringify(o[k]); if (a !== b) out.push({ k, old: cut(old[k]), new: cut(o[k]) });
    });
    return out.slice(0, 12);
  },
  async autoBackup() {
    const day = today(), id = 'auto_' + day;
    if (this.d.meta.has(id)) return false;
    const rec = { id, date: day, ts: Date.now(), json: JSON.stringify(await this.exportAll()) };
    await this._tx(['meta'], tx => tx.objectStore('meta').put(rec)); this.d.meta.set(id, rec);
    const autos = this.autoList(); for (const a of autos.slice(3)) { await this._tx(['meta'], tx => tx.objectStore('meta').delete(a.id)); this.d.meta.delete(a.id); }
    return true;
  },
  autoList() { return Array.from(this.d.meta.values()).filter(m => String(m.id).startsWith('auto_')).sort((a, b) => b.ts - a.ts); },
  async blobPut(id, data) { await this._tx(['blobs'], tx => tx.objectStore('blobs').put({ id, data })); this.blobs[id] = data; },
  async blobDel(id) { if (!id) return; await this._tx(['blobs'], tx => tx.objectStore('blobs').delete(id)); delete this.blobs[id]; },
  setting(k, def) { const m = this.d.meta.get('settings'); return m && m[k] !== undefined ? m[k] : def; },
  async setSetting(k, v, act) { const m = this.d.meta.get('settings') || { id: 'settings' }; m[k] = v; return this.put('meta', m, act); },
  async exportAll() {
    const out = { app: 'academy-manager', version: 1, exportedAt: Date.now(), stores: {}, blobs: this.blobs };
    for (const s of STORES) if (s !== 'blobs') out.stores[s] = this.all(s).filter(o => !(s === 'meta' && String(o.id).startsWith('auto_')));
    return out;
  },
  async importAll(j) {
    if (!j || j.app !== 'academy-manager' || !j.stores) throw new Error('الملف مش نسخة احتياطية من التطبيق ده');
    const names = STORES.filter(s => s !== 'blobs');
    await this._tx(STORES, tx => {
      STORES.forEach(s => tx.objectStore(s).clear());
      names.forEach(s => (j.stores[s] || []).forEach(o => tx.objectStore(s).put(o)));
      Object.keys(j.blobs || {}).forEach(id => tx.objectStore('blobs').put({ id, data: j.blobs[id] }));
    });
    names.forEach(s => { this.d[s] = new Map((j.stores[s] || []).map(o => [o.id, o])); });
    this.blobs = Object.assign({}, j.blobs || {});
    this.snap = {}; names.forEach(s => this.d[s].forEach((o, id) => { this.snap[s + ':' + id] = JSON.stringify(o); }));
  }
};
