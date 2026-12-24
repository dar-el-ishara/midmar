/* مِضمار · إدارة الأكاديمية — كلمات المرور والجلسة */
import { h as _h } from './util.js';

const enc = new TextEncoder();
export const PBKDF2_ITER = 150000;
const SESSION_KEY = 'midmar_academy.session';

function hex(buf) { return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join(''); }
function unhex(s) { const a = new Uint8Array(s.length / 2); for (let i = 0; i < a.length; i++) a[i] = parseInt(s.substr(i * 2, 2), 16); return a; }
export function randomHex(bytes = 16) { return hex(crypto.getRandomValues(new Uint8Array(bytes))); }

async function derive(password, saltHex, iter = PBKDF2_ITER) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unhex(saltHex), iterations: iter, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}

/** يرجّع {salt, hash, iter, algo} — كلمة المرور نفسها ما تتخزّنش أبدًا */
export async function hashPassword(password, salt = randomHex(16), iter = PBKDF2_ITER) {
  if (String(password || '').length < 6) throw new Error('كلمة المرور لازم ٦ حروف على الأقل');
  const hash = await derive(password, salt, iter);
  return { salt, hash, iter, algo: 'PBKDF2-SHA256' };
}

export async function verifyPassword(password, rec) {
  if (!rec || !rec.salt || !rec.hash) return false;
  const hash = await derive(password, rec.salt, rec.iter || PBKDF2_ITER);
  // مقارنة ثابتة الزمن
  if (hash.length !== rec.hash.length) return false;
  let diff = 0;
  for (let i = 0; i < hash.length; i++) diff |= hash.charCodeAt(i) ^ rec.hash.charCodeAt(i);
  return diff === 0;
}

export const session = {
  get() {
    try { const raw = localStorage.getItem(SESSION_KEY); return raw ? JSON.parse(raw) : null; } catch (_) { return null; }
  },
  set(userId) {
    const rec = { userId, token: randomHex(12), at: new Date().toISOString() };
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(rec)); } catch (_) { }
    return rec;
  },
  clear() { try { localStorage.removeItem(SESSION_KEY); } catch (_) { } }
};
