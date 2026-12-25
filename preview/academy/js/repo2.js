/* مِضمار · إدارة الأكاديمية — الكيانات التشغيلية: مدربون · مجموعات · لاعبون · حضور · تقييمات · حصص · ملاحظات · تقارير · نسخ احتياطي */
import {
  db, audit, requireLogin, assertAdmin, assertStaff, assertPlayerAccess, assertGroupAccess,
  assertCoachAccess, canAccessGroup, canAccessPlayer, isAdmin, isCoach, ROLES,
  PermissionError, NotFoundError, ConflictError
} from './repo.js';
import { uid, todayISO, normalizeAr, toLatinDigits } from './util.js';
import { v, check, ValidationError, nameKey } from './validate.js';

/* ============ المدربون ============ */
export async function listCoaches({ includeArchived = false } = {}) {
  const u = requireLogin();
  let rows = await db().getAll('coaches');
  if (!includeArchived) rows = rows.filter(c => c.status !== 'archived');
  if (u.role === ROLES.COACH) rows = rows.filter(c => c.id === u.coachId);
  if (u.role === ROLES.PLAYER) rows = [];
  return rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
export async function getCoach(id) {
  await assertCoachAccess(id);
  const c = await db().get('coaches', id);
  if (!c) throw new NotFoundError('المدرب مش موجود');
  return c;
}
export async function createCoach({ name, phone = '', email = '', specialties = [], username, password, note = '' }) {
  const admin = assertAdmin();
  check({ name, username, password }, { name: val => v.name(val, 'اسم المدرب'), username: v.username, password: v.password });
  const uname = String(username).trim().toLowerCase();
  if ((await db().getAllBy('users', 'username', uname)).length) throw new ConflictError('اسم المستخدم مستخدم بالفعل');
  if (phone) { const e = v.phone(phone); if (e) throw new ValidationError({ phone: e }); }
  const { hashPassword } = await import('./auth.js');
  const pwd = await hashPassword(password);
  const coachId = uid('co');
  const userId = uid('usr');
  const now = new Date().toISOString();
  const coach = {
    id: coachId, name: String(name).trim(), nameKey: nameKey(name), phone: String(phone || '').trim(),
    email: String(email || '').trim(), specialties: specialties.filter(Boolean), status: 'active',
    note: String(note || ''), createdAt: now, createdBy: admin.id, userId
  };
  const user = {
    id: userId, username: uname, role: ROLES.COACH, name: coach.name, coachId, playerId: null,
    active: true, mustChange: true, salt: pwd.salt, hash: pwd.hash, iter: pwd.iter, algo: pwd.algo,
    createdAt: now, createdBy: admin.id, lastLoginAt: null
  };
  await db().atomic(['coaches', 'users'], tx => { tx.put('coaches', coach); tx.put('users', user); });
  await audit('create', 'coach', coachId, coach.name);
  await audit('create', 'user', userId, `${uname} · مدرب`);
  return coach;
}
export async function updateCoach(id, patch) {
  const u = requireLogin();
  const c = await getCoach(id);
  const self = u.role === ROLES.COACH && u.coachId === id;
  if (!isAdmin() && !self) throw new PermissionError('تعديل مدرب تاني مش مسموح');
  const allowed = self && !isAdmin() ? ['phone', 'email', 'specialties', 'note'] : ['name', 'phone', 'email', 'specialties', 'note', 'status'];
  const next = { ...c };
  for (const k of allowed) if (k in patch) next[k] = patch[k];
  if ('name' in patch && isAdmin()) { check(next, { name: val => v.name(val, 'اسم المدرب') }); next.nameKey = nameKey(next.name); }
  if (next.phone) { const e = v.phone(next.phone); if (e) throw new ValidationError({ phone: e }); }
  next.updatedAt = new Date().toISOString();
  await db().put('coaches', next);
  await audit('update', 'coach', id, Object.keys(patch).join(', '));
  return next;
}
export async function archiveCoach(id) {
  assertAdmin();
  const c = await getCoach(id);
  const groups = (await db().getAllBy('groups', 'coachId', id)).filter(g => g.status !== 'archived');
  const players = (await db().getAllBy('players', 'coachId', id)).filter(p => p.status !== 'archived');
  if (groups.length || players.length) throw new ConflictError(`انقل ${groups.length} مجموعة و${players.length} لاعب لمدرب تاني قبل الأرشفة`);
  await db().atomic(['coaches', 'users'], tx => {
    tx.put('coaches', { ...c, status: 'archived', archivedAt: new Date().toISOString() });
    const uidRow = c.userId;
    if (uidRow) tx.put('users', { ...c._user, id: uidRow, active: false });
  }).catch(() => { });
  await db().put('coaches', { ...c, status: 'archived', archivedAt: new Date().toISOString() });
  if (c.userId) { const usr = await db().get('users', c.userId); if (usr) await db().put('users', { ...usr, active: false }); }
  await audit('archive', 'coach', id, c.name);
  return true;
}

/* ============ المجموعات ============ */
export async function listGroups({ includeArchived = false } = {}) {
  const u = requireLogin();
  let rows = await db().getAll('groups');
  if (!includeArchived) rows = rows.filter(g => g.status !== 'archived');
  if (u.role === ROLES.COACH) rows = rows.filter(g => g.coachId === u.coachId);
  if (u.role === ROLES.PLAYER) rows = rows.filter(g => g.id === u.groupId);
  return rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
export async function getGroup(id) {
  const g = await assertGroupAccess(id);
  return g;
}
export async function createGroup({ name, ageGroup = '', level = '', coachId = '', days = [], time = '', place = '' }) {
  assertAdmin();
  check({ name }, { name: val => v.name(val, 'اسم المجموعة') });
  if (coachId) await assertCoachAccess(coachId).catch(() => { throw new ValidationError({ coachId: 'المدرب مش موجود' }); });
  const g = {
    id: uid('gr'), name: String(name).trim(), ageGroup: toLatinDigits(ageGroup), level, coachId: coachId || '',
    days, time, place, status: 'active', createdAt: new Date().toISOString()
  };
  await db().put('groups', g);
  await audit('create', 'group', g.id, g.name);
  return g;
}
export async function updateGroup(id, patch) {
  assertAdmin();
  const g = await getGroup(id);
  const next = { ...g, ...patch, id: g.id, updatedAt: new Date().toISOString() };
  if (next.ageGroup != null) next.ageGroup = toLatinDigits(next.ageGroup);
  if ('name' in patch) check(next, { name: val => v.name(val, 'اسم المجموعة') });
  await db().put('groups', next);
  await audit('update', 'group', id, Object.keys(patch).join(', '));
  return next;
}
export async function assignGroupCoach(groupId, coachId) {
  const admin = assertAdmin();
  const g = await getGroup(groupId);
  if (coachId) await assertCoachAccess(coachId).catch(() => { throw new ValidationError({ coachId: 'المدرب مش موجود' }); });
  const prev = g.coachId;
  const next = { ...g, coachId: coachId || '', updatedAt: new Date().toISOString() };
  const players = await db().getAllBy('players', 'groupId', groupId);
  await db().atomic(['groups', 'players', 'audit'], tx => {
    tx.put('groups', next);
    for (const p of players) if (p.status !== 'archived') tx.put('players', { ...p, coachId: next.coachId, updatedAt: new Date().toISOString() });
    tx.add('audit', { ts: new Date().toISOString(), actorId: admin.id, actorName: admin.name, actorRole: admin.role, action: 'assign', entity: 'group', entityId: groupId, detail: `المدرب: ${prev || '—'} ← ${coachId || '—'} · ${players.length} لاعب` });
  });
  return next;
}
export async function archiveGroup(id) {
  assertAdmin();
  const g = await getGroup(id);
  const players = (await db().getAllBy('players', 'groupId', id)).filter(p => p.status !== 'archived');
  if (players.length) throw new ConflictError(`المجموعة فيها ${players.length} لاعب — انقلهم الأول`);
  await db().put('groups', { ...g, status: 'archived', archivedAt: new Date().toISOString() });
  await audit('archive', 'group', id, g.name);
  return true;
}

/* ============ اللاعبون ============ */
function decoratePlayer(p, groups, coaches) {
  const g = groups.find(x => x.id === p.groupId);
  const c = coaches.find(x => x.id === (p.coachId || (g && g.coachId)));
  return { ...p, _group: g || null, _coach: c || null, _groupCoachId: g ? g.coachId : null };
}
export async function listPlayers(opts = {}) {
  const u = requireLogin();
  const [players, groups, coaches] = await Promise.all([db().getAll('players'), db().getAll('groups'), db().getAll('coaches')]);
  let rows = players.map(p => decoratePlayer(p, groups, coaches));
  if (!opts.includeArchived) rows = rows.filter(p => p.status !== 'archived');
  if (u.role === ROLES.COACH) rows = rows.filter(p => p.coachId === u.coachId || (p._group && p._group.coachId === u.coachId));
  if (u.role === ROLES.PLAYER) rows = rows.filter(p => p.id === u.playerId);
  if (opts.groupId) rows = rows.filter(p => p.groupId === opts.groupId);
  if (opts.coachId) rows = rows.filter(p => (p.coachId || (p._group && p._group.coachId)) === opts.coachId);
  if (opts.status) rows = rows.filter(p => p.status === opts.status);
  if (opts.q) {
    const q = normalizeAr(opts.q);
    rows = rows.filter(p => normalizeAr(p.name).includes(q) || String(p.phone || '').includes(opts.q) || normalizeAr(p.position || '').includes(q));
  }
  return rows.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
}
export async function getPlayer(id) {
  const p = await assertPlayerAccess(id);
  const [groups, coaches] = await Promise.all([db().getAll('groups'), db().getAll('coaches')]);
  return decoratePlayer(p, groups, coaches);
}
export async function createPlayer(data) {
  const u = assertStaff();
  const { name, birthYear, groupId = '', position = '', phone = '', guardian = '', note = '', joinedAt = todayISO() } = data;
  check({ name, birthYear }, { name: val => v.name(val, 'اسم اللاعب'), birthYear: val => v.birthYear(val, 1995, new Date().getFullYear()) });
  if (phone) { const e = v.phone(phone); if (e) throw new ValidationError({ phone: e }); }
  let coachId = '';
  if (groupId) {
    const g = await assertGroupAccess(groupId);
    coachId = g.coachId || '';
    if (u.role === ROLES.COACH && g.coachId !== u.coachId) throw new PermissionError('المجموعة دي مش مسندة ليك');
  } else if (u.role === ROLES.COACH) {
    coachId = u.coachId;
  }
  const dup = (await db().getAll('players')).find(p => p.status !== 'archived' && p.nameKey === nameKey(name) && String(p.birthYear) === String(birthYear));
  if (dup) throw new ConflictError(`اللاعب «${name}» مسجل بالفعل بنفس سنة الميلاد`);
  const p = {
    id: uid('pl'), name: String(name).trim(), nameKey: nameKey(name), birthYear: Number(birthYear),
    groupId, coachId, position, phone: String(phone || '').trim(), guardian: String(guardian || '').trim(),
    note: String(note || ''), joinedAt, status: 'active', createdAt: new Date().toISOString(), createdBy: u.id
  };
  await db().put('players', p);
  await audit('create', 'player', p.id, `${p.name} · ${p.birthYear}`);
  return p;
}
export async function updatePlayer(id, patch) {
  const u = assertStaff();
  const p = await assertPlayerAccess(id);
  if (u.role === ROLES.PLAYER) throw new PermissionError('اللاعب ما يعدّلش ملفه');
  const next = { ...p };
  const allowed = ['name', 'birthYear', 'groupId', 'position', 'phone', 'guardian', 'note', 'status', 'joinedAt'];
  for (const k of allowed) if (k in patch) next[k] = patch[k];
  check(next, { name: val => v.name(val, 'اسم اللاعب'), birthYear: val => v.birthYear(val, 1995, new Date().getFullYear()) });
  if (next.phone) { const e = v.phone(next.phone); if (e) throw new ValidationError({ phone: e }); }
  next.nameKey = nameKey(next.name);
  if ('groupId' in patch && next.groupId) {
    const g = await assertGroupAccess(next.groupId);
    if (u.role === ROLES.COACH && g.coachId !== u.coachId) throw new PermissionError('المجموعة دي مش مسندة ليك');
    next.coachId = g.coachId || next.coachId;
  }
  if ('groupId' in patch && !next.groupId && u.role === ROLES.COACH) next.coachId = u.coachId;
  next.updatedAt = new Date().toISOString();
  await db().put('players', next);
  await audit('update', 'player', id, Object.keys(patch).join(', '));
  return next;
}
export async function archivePlayer(id, reason = '') {
  assertAdmin();
  const p = await getPlayer(id);
  await db().put('players', { ...p, status: 'archived', archivedAt: new Date().toISOString(), archiveReason: reason });
  await audit('archive', 'player', id, `${p.name} · ${reason}`);
  return true;
}
/** استيراد لاعبين — يمنع التكرار بالاسم+سنة الميلاد أو رقم الهاتف */
export async function importPlayers(rows) {
  const u = assertStaff();
  const existing = await db().getAll('players');
  const byKey = new Map(existing.filter(p => p.status !== 'archived').map(p => [p.nameKey + '|' + p.birthYear, p]));
  const byPhone = new Map(existing.filter(p => p.phone).map(p => [p.phone, p]));
  const added = [], skipped = [];
  for (const r of rows) {
    const name = String(r.name || '').trim();
    const birthYear = Number(r.birthYear);
    if (!name || !birthYear) { skipped.push({ row: r, why: 'اسم أو سنة ميلاد ناقصة' }); continue; }
    const key = nameKey(name) + '|' + birthYear;
    if (byKey.has(key)) { skipped.push({ row: r, why: 'موجود بالفعل (اسم + سنة ميلاد)' }); continue; }
    if (r.phone && byPhone.has(String(r.phone).trim())) { skipped.push({ row: r, why: 'رقم الهاتف مستخدم' }); continue; }
    const p = {
      id: uid('pl'), name, nameKey: nameKey(name), birthYear, groupId: r.groupId || '',
      coachId: r.coachId || (u.role === ROLES.COACH ? u.coachId : ''), position: r.position || '',
      phone: String(r.phone || '').trim(), guardian: r.guardian || '', note: r.note || '',
      joinedAt: r.joinedAt || todayISO(), status: 'active', createdAt: new Date().toISOString(), createdBy: u.id, imported: true
    };
    await db().put('players', p);
    byKey.set(key, p);
    if (p.phone) byPhone.set(p.phone, p);
    added.push(p);
  }
  await audit('import', 'player', '', `أضيف ${added.length} · اتخطى ${skipped.length}`);
  return { added, skipped };
}

/* ============ الحصص التدريبية ============ */
export async function createSession({ groupId, date = todayISO(), planSession = null, focus = '', notes = '' }) {
  const u = assertStaff();
  const g = await assertGroupAccess(groupId);
  check({ date }, { date: val => v.date(val) });
  const dup = (await db().getAllBy('trainingSessions', 'groupId', groupId)).find(s => s.date === date && s.planSession?.id === (planSession?.id || null));
  if (dup) throw new ConflictError('فيه حصة مسجلة بنفس اليوم لنفس المجموعة');
  const s = {
    id: uid('ts'), groupId, coachId: g.coachId || u.coachId || '', date,
    planSession: planSession || null, focus, notes, status: 'planned',
    createdAt: new Date().toISOString(), createdBy: u.id
  };
  await db().put('trainingSessions', s);
  await audit('create', 'session', s.id, `${g.name} · ${date}`);
  return s;
}
export async function listSessions({ groupId, from, to, coachId } = {}) {
  const u = requireLogin();
  let rows = await db().getAll('trainingSessions');
  const groups = await db().getAll('groups');
  rows = rows.map(s => ({ ...s, _group: groups.find(g => g.id === s.groupId) || null }));
  if (u.role === ROLES.COACH) rows = rows.filter(s => (s._group && s._group.coachId === u.coachId) || s.coachId === u.coachId);
  if (u.role === ROLES.PLAYER) rows = rows.filter(s => s.groupId === u.groupId);
  if (groupId) rows = rows.filter(s => s.groupId === groupId);
  if (coachId) rows = rows.filter(s => s.coachId === coachId);
  if (from) rows = rows.filter(s => s.date >= from);
  if (to) rows = rows.filter(s => s.date <= to);
  return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
}
export async function getSession(id) {
  const s = await db().get('trainingSessions', id);
  if (!s) throw new NotFoundError('الحصة مش موجودة');
  const g = await assertGroupAccess(s.groupId);
  return { ...s, _group: g };
}
export async function updateSession(id, patch) {
  assertStaff();
  const s = await getSession(id);
  const next = { ...s, ...patch, id: s.id, updatedAt: new Date().toISOString() };
  delete next._group;
  await db().put('trainingSessions', next);
  await audit('update', 'session', id, Object.keys(patch).join(', '));
  return next;
}

/* ============ الحضور ============ */
export const ATT_STATUS = { present: 'حاضر', absent: 'غائب', late: 'متأخر', excused: 'بعذر' };
export async function recordAttendance({ sessionId = '', groupId, date = todayISO(), entries = [] }) {
  const u = assertStaff();
  const g = await assertGroupAccess(groupId);
  check({ date }, { date: val => v.date(val) });
  if (!entries.length) throw new ValidationError({ entries: 'مفيش لاعبين لتسجيل الحضور' });
  const now = new Date().toISOString();
  const existing = await db().getAllBy('attendance', 'groupId', groupId);
  const rows = [];
  for (const e of entries) {
    const p = await assertPlayerAccess(e.playerId);
    const status = e.status || 'present';
    if (!ATT_STATUS[status]) throw new ValidationError({ status: 'حالة حضور غير معروفة' });
    const prior = existing.find(a => a.playerId === e.playerId && a.date === date && (a.sessionId || '') === (sessionId || ''));
    const row = {
      id: prior ? prior.id : uid('at'), playerId: p.id, groupId, sessionId: sessionId || '', date, status,
      minutes: e.minutes != null && e.minutes !== '' ? Number(e.minutes) : null,
      note: e.note || '', coachId: u.coachId || g.coachId || '', createdAt: prior ? prior.createdAt : now, updatedAt: now, updatedBy: u.id
    };
    rows.push(row);
  }
  await db().atomic(['attendance', 'audit'], tx => {
    for (const r of rows) tx.put('attendance', r);
    tx.add('audit', { ts: now, actorId: u.id, actorName: u.name, actorRole: u.role, action: 'record', entity: 'attendance', entityId: sessionId || `${groupId}:${date}`, detail: `${rows.length} لاعب · ${date}` });
  });
  return rows;
}
export async function listAttendance({ playerId, groupId, sessionId, from, to } = {}) {
  const u = requireLogin();
  let rows = await db().getAll('attendance');
  if (u.role === ROLES.PLAYER) rows = rows.filter(a => a.playerId === u.playerId);
  if (u.role === ROLES.COACH) {
    const mine = new Set((await db().getAllBy('players', 'coachId', u.coachId)).map(p => p.id));
    const groups = await db().getAll('groups');
    const myGroups = new Set(groups.filter(g => g.coachId === u.coachId).map(g => g.id));
    rows = rows.filter(a => mine.has(a.playerId) || myGroups.has(a.groupId));
  }
  if (playerId) { await assertPlayerAccess(playerId); rows = rows.filter(a => a.playerId === playerId); }
  if (groupId) { await assertGroupAccess(groupId); rows = rows.filter(a => a.groupId === groupId); }
  if (sessionId) rows = rows.filter(a => a.sessionId === sessionId);
  if (from) rows = rows.filter(a => a.date >= from);
  if (to) rows = rows.filter(a => a.date <= to);
  return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/* ============ التقييمات (سجل تراكمي — ما يُحذفش ولا يُستبدل) ============ */
export const PROTOCOLS = {
  'P-134': { id: 'P-134', name: 'بروتوكول اختبارات ١·٣·٤', source: 'خطة ٢٠١٥ — أسبوع ٠ · الحصة أ · ٢٤ دقيقة قياس', items: [] },
  'P-256': { id: 'P-256', name: 'بروتوكول اختبارات ٢·٥·٦', source: 'خطة ٢٠١٥ — أسبوع ٠ · الحصة ب · ٢٩ دقيقة قياس', items: [] }
};
export async function createAssessment({ playerId, date = todayISO(), protocol = 'P-134', items = [], notes = '', kind = 'test' }) {
  const u = assertStaff();
  const p = await assertPlayerAccess(playerId);
  check({ date }, { date: val => v.date(val) });
  if (!items.length) throw new ValidationError({ items: 'سجّل بند قياس واحد على الأقل' });
  for (const it of items) {
    if (!String(it.label || '').trim()) throw new ValidationError({ items: 'كل بند لازم يكون له اسم' });
    if (it.value === '' || it.value == null || Number.isNaN(Number(it.value))) throw new ValidationError({ items: `قيمة «${it.label}» لازم تكون رقم` });
  }
  const rec = {
    id: uid('as'), playerId: p.id, groupId: p.groupId || '', date, protocol: protocol || '', kind,
    items: items.map(it => ({ label: String(it.label).trim(), value: Number(it.value), unit: it.unit || '', note: it.note || '' })),
    notes: String(notes || ''), coachId: u.coachId || '', createdAt: new Date().toISOString(), createdBy: u.id
  };
  await db().put('assessments', rec);
  await audit('create', 'assessment', rec.id, `${p.name} · ${date} · ${items.length} بند`);
  return rec;
}
export async function listAssessments({ playerId, from, to, protocol } = {}) {
  const u = requireLogin();
  let rows = await db().getAll('assessments');
  if (u.role === ROLES.PLAYER) rows = rows.filter(a => a.playerId === u.playerId);
  if (u.role === ROLES.COACH) {
    const mine = new Set((await listPlayers()).map(p => p.id));
    rows = rows.filter(a => mine.has(a.playerId));
  }
  if (playerId) { await assertPlayerAccess(playerId); rows = rows.filter(a => a.playerId === playerId); }
  if (from) rows = rows.filter(a => a.date >= from);
  if (to) rows = rows.filter(a => a.date <= to);
  if (protocol) rows = rows.filter(a => a.protocol === protocol);
  return rows.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/* ============ ملاحظات اللاعب ============ */
export async function addNote({ playerId, text, kind = 'general' }) {
  const u = assertStaff();
  const p = await assertPlayerAccess(playerId);
  if (!String(text || '').trim()) throw new ValidationError({ text: 'الملاحظة فاضية' });
  const n = { id: uid('nt'), playerId: p.id, text: String(text).trim(), kind, date: todayISO(), createdAt: new Date().toISOString(), byId: u.id, byName: u.name };
  await db().put('notes', n);
  await audit('create', 'note', n.id, `${p.name}`);
  return n;
}
export async function listNotes(playerId) {
  await assertPlayerAccess(playerId);
  const rows = await db().getAllBy('notes', 'playerId', playerId);
  return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

/* ============ التقارير ============ */
export async function createReport({ kind, params = {}, payload = {}, title = '' }) {
  const u = requireLogin();
  const rec = {
    id: uid('rp'), kind, params, payload, title: title || kind,
    createdAt: new Date().toISOString(), createdBy: u.id, createdByName: u.name
  };
  await db().put('reports', rec);
  await audit('create', 'report', rec.id, kind);
  return rec;
}
export async function listReports() {
  const u = requireLogin();
  let rows = await db().getAll('reports');
  if (u.role === ROLES.COACH) rows = rows.filter(r => r.createdBy === u.id);
  if (u.role === ROLES.PLAYER) rows = [];
  return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
export async function getReport(id) {
  requireLogin();
  const r = await db().get('reports', id);
  if (!r) throw new NotFoundError('التقرير مش موجود');
  return r;
}

/* ============ النسخ الاحتياطي ============ */
export const BACKUP_VERSION = 1;
export async function exportAll() {
  assertAdmin();
  const data = {};
  for (const s of db().storeNames) data[s] = await db().getAll(s);
  return {
    app: 'midmar-academy', backupVersion: BACKUP_VERSION, schemaVersion: db().version,
    exportedAt: new Date().toISOString(), exportedBy: requireLogin().username, data
  };
}
export async function importAll(obj, { mode = 'merge' } = {}) {
  const admin = assertAdmin();
  if (!obj || obj.app !== 'midmar-academy' || !obj.data) throw new ValidationError({ file: 'الملف مش نسخة احتياطية صحيحة' });
  if (Number(obj.schemaVersion) > db().version) throw new ValidationError({ file: 'النسخة الاحتياطية أحدث من إصدار التطبيق' });
  const counts = {};
  const stores = Object.keys(obj.data).filter(s => db().storeNames.includes(s));
  if (mode === 'replace') {
    for (const s of db().storeNames) if (s !== 'meta' && s !== 'meta2') await db().clear(s);
  }
  for (const s of stores) {
    const rows = Array.isArray(obj.data[s]) ? obj.data[s] : [];
    for (const r of rows) { try { await db().put(s, r); counts[s] = (counts[s] || 0) + 1; } catch (_) { } }
  }
  await audit('import', 'backup', '', `mode=${mode} · ${Object.entries(counts).map(([k, n]) => k + ':' + n).join(' ')}`);
  return counts;
}
