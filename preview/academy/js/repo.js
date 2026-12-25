/* مِضمار · إدارة الأكاديمية — طبقة البيانات والصلاحيات
   الصلاحيات متنفّذة هنا في البيانات والعمليات، مش في إخفاء الأزرار:
   أي استدعاء مباشر من الكونسول بيعدّي على نفس الفحص. */
import { Db, DB_BASE } from './db.js';
import { hashPassword, verifyPassword, randomHex } from './auth.js';
import { uid, todayISO, normalizeAr, toLatinDigits } from './util.js';
import { v, check, ValidationError, nameKey } from './validate.js';

export class PermissionError extends Error {
  constructor(msg = 'مالكش صلاحية للعملية دي') { super(msg); this.name = 'PermissionError'; this.code = 'PERMISSION'; }
}
export class NotFoundError extends Error {
  constructor(msg = 'العنصر مش موجود') { super(msg); this.name = 'NotFoundError'; this.code = 'NOT_FOUND'; }
}
export class ConflictError extends Error {
  constructor(msg = 'العنصر موجود بالفعل') { super(msg); this.name = 'ConflictError'; this.code = 'CONFLICT'; }
}

export const ROLES = { ADMIN: 'admin', COACH: 'coach', PLAYER: 'player' };
export const ROLE_LABEL = { admin: 'مدير الأكاديمية', coach: 'مدرب', player: 'لاعب' };

/* ---------- الحالة العامة ---------- */
const state = { db: null, dbName: DB_BASE, user: null, academy: null };

export async function boot(name = DB_BASE) {
  state.dbName = name;
  state.db = await Db.open(name);
  await state.db.setMeta('lastOpen', new Date().toISOString());
  return state.db;
}
export function db() { if (!state.db) throw new Error('قاعدة البيانات مش مفتوحة'); return state.db; }
export function dbName() { return state.dbName; }
export function currentUser() { return state.user; }
export function currentAcademy() { return state.academy; }
export function setCurrentUser(u) { state.user = u; }
export async function reloadUser(userId) {
  const u = await db().get('users', userId);
  state.user = u || null;
  return u;
}

/* ---------- سجل التدقيق ---------- */
export async function audit(action, entity, entityId, detail = '') {
  const u = state.user;
  const row = {
    ts: new Date().toISOString(),
    actorId: u ? u.id : 'system',
    actorName: u ? u.name : 'النظام',
    actorRole: u ? u.role : 'system',
    action, entity, entityId: entityId || '', detail: String(detail || '')
  };
  try { await db().add('audit', row); } catch (_) { /* السجل ما يوقفش العملية */ }
  return row;
}
export async function auditList({ limit = 200, entity } = {}) {
  assertAdmin();
  let rows = await db().getAll('audit');
  if (entity) rows = rows.filter(r => r.entity === entity);
  return rows.sort((a, b) => (a.ts < b.ts ? 1 : -1)).slice(0, limit);
}

/* ---------- فحص الصلاحيات ---------- */
export function requireLogin() {
  if (!state.user) throw new PermissionError('لازم تسجّل الدخول الأول');
  return state.user;
}
export function isAdmin() { return state.user && state.user.role === ROLES.ADMIN; }
export function isCoach() { return state.user && state.user.role === ROLES.COACH; }
export function isPlayer() { return state.user && state.user.role === ROLES.PLAYER; }
export function assertAdmin() {
  const u = requireLogin();
  if (u.role !== ROLES.ADMIN) throw new PermissionError('العملية دي للمدير بس');
  return u;
}
export function assertStaff() {
  const u = requireLogin();
  if (u.role !== ROLES.ADMIN && u.role !== ROLES.COACH) throw new PermissionError('العملية دي للمدير أو المدرب بس');
  return u;
}

/** هل اللاعب ده مسند للمستخدم الحالي؟ (المدير بيشوف الكل) */
export function canAccessPlayer(player) {
  const u = requireLogin();
  if (!player) return false;
  if (u.role === ROLES.ADMIN) return true;
  if (u.role === ROLES.COACH) return player.coachId === u.coachId || (player.groupId && player._groupCoachId === u.coachId);
  if (u.role === ROLES.PLAYER) return player.id === u.playerId;
  return false;
}
export async function assertPlayerAccess(playerId) {
  const p = await db().get('players', playerId);
  if (!p) throw new NotFoundError('اللاعب مش موجود');
  const u = requireLogin();
  if (u.role === ROLES.ADMIN) return p;
  if (u.role === ROLES.PLAYER) { if (p.id !== u.playerId) throw new PermissionError('ده مش ملفك'); return p; }
  if (u.role === ROLES.COACH) {
    if (p.coachId === u.coachId) return p;
    if (p.groupId) {
      const g = await db().get('groups', p.groupId);
      if (g && g.coachId === u.coachId) return p;
    }
    throw new PermissionError('اللاعب ده مش مسند ليك');
  }
  throw new PermissionError();
}
export function canAccessGroup(group) {
  const u = requireLogin();
  if (!group) return false;
  if (u.role === ROLES.ADMIN) return true;
  if (u.role === ROLES.COACH) return group.coachId === u.coachId;
  if (u.role === ROLES.PLAYER) return group.id === u.groupId;
  return false;
}
export async function assertGroupAccess(groupId) {
  const g = await db().get('groups', groupId);
  if (!g) throw new NotFoundError('المجموعة مش موجودة');
  if (!canAccessGroup(g)) throw new PermissionError('المجموعة دي مش مسندة ليك');
  return g;
}
export async function assertCoachAccess(coachId) {
  const u = requireLogin();
  if (u.role === ROLES.ADMIN) return true;
  if (u.role === ROLES.COACH && u.coachId === coachId) return true;
  throw new PermissionError('بيانات مدرب تاني مش متاحة ليك');
}

/* ---------- الأكاديمية ---------- */
export async function getAcademy() {
  const rows = await db().getAll('academies');
  state.academy = rows[0] || null;
  return state.academy;
}
export async function isSetup() { return !!(await getAcademy()); }

export async function createAcademy({ name, city = '', season = '', ageGroups = [] }) {
  if (await isSetup()) throw new ConflictError('الأكاديمية متسجلة بالفعل');
  check({ name }, { name: val => v.name(val, 'اسم الأكاديمية') });
  const ac = {
    id: uid('ac'), name: String(name).trim(), city: String(city || '').trim(),
    season: String(season || '').trim() || String(new Date().getFullYear()),
    ageGroups: (ageGroups.length ? ageGroups : ['2015', '2016', '2017']).map(g => toLatinDigits(String(g).trim())).filter(Boolean),
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };
  await db().put('academies', ac);
  state.academy = ac;
  await audit('create', 'academy', ac.id, ac.name);
  return ac;
}
export async function updateAcademy(patch) {
  assertAdmin();
  const ac = await getAcademy();
  if (!ac) throw new NotFoundError('مفيش أكاديمية');
  const next = { ...ac, ...patch, id: ac.id, updatedAt: new Date().toISOString() };
  if (Array.isArray(next.ageGroups)) next.ageGroups = next.ageGroups.map(g => toLatinDigits(String(g).trim())).filter(Boolean);
  check(next, { name: val => v.name(val, 'اسم الأكاديمية') });
  await db().put('academies', next);
  state.academy = next;
  await audit('update', 'academy', next.id, Object.keys(patch).join(', '));
  return next;
}

/* ---------- المستخدمون ---------- */
export async function listUsers() {
  assertAdmin();
  const rows = await db().getAll('users');
  return rows.map(publicUser).sort((a, b) => (a.createdAt || '') < (b.createdAt || '') ? 1 : -1);
}
export async function getUser(id) { requireLogin(); return db().get('users', id); }

export async function createUser({ username, password, role, name, coachId = null, playerId = null }) {
  const u = requireLogin();
  if (u.role !== ROLES.ADMIN) throw new PermissionError('إنشاء الحسابات للمدير بس');
  check({ username, password, name, role }, {
    username: v.username, password: v.password, name: val => v.name(val), role: val => v.oneOf(val, Object.values(ROLES), 'الدور')
  });
  const uname = String(username).trim().toLowerCase();
  const existing = await db().getAllBy('users', 'username', uname);
  if (existing.length) throw new ConflictError('اسم المستخدم مستخدم بالفعل');
  const pwd = await hashPassword(password);
  const rec = {
    id: uid('usr'), username: uname, role, name: String(name).trim(),
    coachId, playerId, active: true, mustChange: false,
    salt: pwd.salt, hash: pwd.hash, iter: pwd.iter, algo: pwd.algo,
    createdAt: new Date().toISOString(), createdBy: u.id, lastLoginAt: null
  };
  await db().put('users', rec);
  await audit('create', 'user', rec.id, `${rec.username} · ${ROLE_LABEL[role]}`);
  return publicUser(rec);
}
export function publicUser(u) {
  if (!u) return null;
  const { salt, hash, iter, algo, ...rest } = u;
  return rest;
}
export async function setUserActive(userId, active) {
  const admin = assertAdmin();
  const u = await db().get('users', userId);
  if (!u) throw new NotFoundError();
  if (u.id === admin.id && !active) throw new ConflictError('ما ينفعش تقفل حسابك أنت');
  u.active = !!active;
  await db().put('users', u);
  await audit(active ? 'activate' : 'deactivate', 'user', userId, u.username);
  return publicUser(u);
}
export async function resetPassword(userId, newPassword) {
  const admin = assertAdmin();
  check({ newPassword }, { newPassword: v.password });
  const u = await db().get('users', userId);
  if (!u) throw new NotFoundError();
  const pwd = await hashPassword(newPassword);
  Object.assign(u, { salt: pwd.salt, hash: pwd.hash, iter: pwd.iter, algo: pwd.algo, mustChange: true, passwordChangedAt: new Date().toISOString() });
  await db().put('users', u);
  await audit('reset-password', 'user', userId, u.username);
  return true;
}
export async function changeOwnPassword(oldPassword, newPassword) {
  const me = requireLogin();
  check({ newPassword }, { newPassword: v.password });
  const rec = await db().get('users', me.id);
  if (!(await verifyPassword(oldPassword, rec))) throw new ValidationError({ oldPassword: 'كلمة المرور الحالية غير صحيحة' });
  const pwd = await hashPassword(newPassword);
  Object.assign(rec, { salt: pwd.salt, hash: pwd.hash, iter: pwd.iter, algo: pwd.algo, mustChange: false });
  await db().put('users', rec);
  await audit('change-password', 'user', me.id, '');
  return true;
}

export async function login(username, password) {
  const uname = String(username || '').trim().toLowerCase();
  if (!uname || !password) throw new ValidationError({ username: !uname ? 'اكتب اسم المستخدم' : null, password: !password ? 'اكتب كلمة المرور' : null });
  const rows = await db().getAllBy('users', 'username', uname);
  const rec = rows[0];
  if (!rec) throw new ValidationError({ username: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
  if (!rec.active) throw new PermissionError('الحساب موقوف — كلّم مدير الأكاديمية');
  const ok = await verifyPassword(password, rec);
  if (!ok) {
    await db().put('users', { ...rec, failedLogins: (rec.failedLogins || 0) + 1, lastFailedAt: new Date().toISOString() });
    throw new ValidationError({ password: 'اسم المستخدم أو كلمة المرور غير صحيحة' });
  }
  const next = { ...rec, lastLoginAt: new Date().toISOString(), failedLogins: 0 };
  await db().put('users', next);
  state.user = next;
  await getAcademy();
  return publicUser(next);
}
export function logout() { state.user = null; }

/* ---------- الإعدادات ---------- */
export async function getSettings() {
  requireLogin();
  const rows = await db().getAll('settings');
  const out = {};
  for (const r of rows) out[r.key] = r.value;
  return out;
}
export async function setSetting(key, value) {
  assertAdmin();
  await db().put('settings', { key, value, updatedAt: new Date().toISOString() });
  await audit('update', 'settings', key, JSON.stringify(value).slice(0, 120));
  return true;
}
export async function getSetting(key, dflt = null) {
  const row = await db().get('settings', key);
  return row ? row.value : dflt;
}

/* ---------- أول مدير (مرة واحدة عند التهيئة) ---------- */
export async function bootstrapAdmin({ name, username, password }) {
  const users = await db().getAll('users');
  if (users.length) throw new ConflictError('فيه حسابات بالفعل — سجّل الدخول بحساب المدير');
  check({ name, username, password }, { name: val => v.name(val, 'اسم المدير'), username: v.username, password: v.password });
  const uname = String(username).trim().toLowerCase();
  const pwd = await hashPassword(password);
  const rec = {
    id: uid('usr'), username: uname, role: ROLES.ADMIN, name: String(name).trim(), coachId: null, playerId: null,
    active: true, mustChange: false, salt: pwd.salt, hash: pwd.hash, iter: pwd.iter, algo: pwd.algo,
    createdAt: new Date().toISOString(), createdBy: 'bootstrap', lastLoginAt: new Date().toISOString()
  };
  await db().put('users', rec);
  state.user = rec;
  await audit('create', 'user', rec.id, `${uname} · مدير الأكاديمية (تهيئة)`);
  return publicUser(rec);
}

/* ---------- أدوات الاختبار: قاعدة بيانات منفصلة ---------- */
export async function useTestDb(name) {
  if (state.db) { try { state.db.close(); } catch (_) { } }
  state.db = null; state.user = null; state.academy = null;
  try { indexedDB.deleteDatabase(name); } catch (_) { }
  await new Promise(r => setTimeout(r, 60));
  return boot(name);
}
export async function restoreMainDb() {
  if (state.db) { try { state.db.close(); } catch (_) { } }
  state.db = null; state.user = null; state.academy = null;
  return boot(DB_BASE);
}
export function currentDbName() { return state.dbName; }
