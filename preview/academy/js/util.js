/* مِضمار · إدارة الأكاديمية — أدوات مشتركة */

export function normDigits(text) {
  if (typeof text !== 'string' || !text) return text;
  return text.replace(/[\u0660-\u0669]/g, ch => String(ch.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, ch => String(ch.charCodeAt(0) - 0x06F0));
}

/** إصلاح اتجاه الأرقام والمقاييس داخل النص العربي (٦٥×٥٠ · ٤-٣-٣ · ٢٠-٣٠) */
export function fixBidi(text) {
  if (typeof text !== 'string' || !text) return text;
  return text.replace(/([\d\u0660-\u0669]+(?:\s?[-\u2013\u2014×xX:\u00d7][\s]?[\d\u0660-\u0669]+)+)/g, '\u200E$1\u200E');
}

/** إنشاء عنصر DOM. props: {class, text, html, attrs, on:{click:fn}, dataset} */
export function h(tag, props = {}, children = []) {
  const e = document.createElement(tag);
  if (props.class) e.className = props.class;
  if (props.text != null) e.textContent = fixBidi(normDigits(String(props.text)));
  if (props.html != null) e.innerHTML = props.html;
  if (props.style && typeof props.style === 'object') Object.assign(e.style, props.style);
  if (props.attrs) for (const [k, v] of Object.entries(props.attrs)) { if (v != null && v !== false) e.setAttribute(k, v === true ? '' : String(v)); }
  if (props.dataset) for (const [k, v] of Object.entries(props.dataset)) { if (v != null) e.dataset[k] = String(v); }
  if (props.on) for (const [k, v] of Object.entries(props.on)) e.addEventListener(k, v);
  const kids = Array.isArray(children) ? children : [children];
  for (const c of kids) {
    if (c == null || c === false) continue;
    e.append(c instanceof Node ? c : document.createTextNode(fixBidi(normDigits(String(c)))));
  }
  return e;
}
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/** أرقام عربية-هندية للعرض فقط (المعرفات والأكواد تفضل لاتينية) */
const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export function toLatinDigits(s) { return String(s == null ? '' : s).replace(/[\u0660-\u0669]/g, ch => String(ch.charCodeAt(0) - 0x0660)); }
export function arDigits(s) { return String(s).replace(/[0-9]/g, d => AR_DIGITS[+d]); }
export const fmt = {
  /* الأرقام المحسوبة بتتعرض لاتينية: الصفر العربي (٠) والخمسة (٥) بيتلخبطوا في القراءة على الشاشة */
  n(v) { if (v == null || v === '' || Number.isNaN(v)) return '—'; const n = Number(v); return Math.abs(n) < 10000 ? String(n) : n.toLocaleString('en-US'); },
  raw(v) { return v == null || v === '' ? '—' : String(v); },
  pct(v, digits = 0) { if (v == null || Number.isNaN(v)) return '—'; return (v * 100).toFixed(digits) + '٪'; },
  min(v) { return v == null || v === '' ? '—' : v + ' د'; },
  date(iso) {
    if (!iso) return '—';
    const d = iso instanceof Date ? iso : new Date(iso);
    if (Number.isNaN(+d)) return '—';
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  },
  shortDate(iso) {
    if (!iso) return '—';
    const d = iso instanceof Date ? iso : new Date(iso);
    if (Number.isNaN(+d)) return '—';
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
  },
  time(iso) {
    if (!iso) return '—';
    const d = iso instanceof Date ? iso : new Date(iso);
    return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' }).format(d);
  },
  dateTime(iso) { return iso ? `${fmt.date(iso)} · ${fmt.time(iso)}` : '—'; },
  rel(iso) {
    if (!iso) return '—';
    const diff = Date.now() - new Date(iso).getTime();
    const m = Math.round(diff / 60000);
    if (m < 1) return 'الآن';
    if (m < 60) return `قبل ${m} دقيقة`;
    const hrs = Math.round(m / 60);
    if (hrs < 24) return `قبل ${hrs} ساعة`;
    const days = Math.round(hrs / 24);
    if (days < 30) return `قبل ${days} يوم`;
    return fmt.date(iso);
  },
  dayName(iso) {
    const d = new Date(iso);
    return new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(d);
  },
};

export function todayISO() { return new Date().toISOString().slice(0, 10); }
export function isoOf(d) { return new Date(d).toISOString().slice(0, 10); }
export function addDays(iso, n) { const d = new Date(iso + 'T00:00:00'); d.setDate(d.getDate() + n); return isoOf(d); }
export function daysBetween(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }

export function uid(prefix = 'id') {
  const rnd = crypto.getRandomValues(new Uint8Array(8));
  return prefix + '-' + Array.from(rnd, b => b.toString(16).padStart(2, '0')).join('') + '-' + Date.now().toString(36);
}
export function debounce(fn, ms = 220) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
export function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
export function normalizeAr(s) {
  return String(s == null ? '' : s).trim().toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)))
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}
export function includes(hay, needle) { return normalizeAr(hay).includes(normalizeAr(needle)); }
export function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
export function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
export function groupBy(arr, fn) { const m = new Map(); for (const x of arr) { const k = fn(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return m; }
export function sortBy(arr, fn, dir = 1) { return arr.slice().sort((a, b) => { const x = fn(a), y = fn(b); return (x > y ? 1 : x < y ? -1 : 0) * dir; }); }
export function sum(arr, fn = x => x) { return arr.reduce((s, x) => s + (Number(fn(x)) || 0), 0); }
export function avg(arr, fn = x => x) { return arr.length ? sum(arr, fn) / arr.length : null; }
export function initials(name) { const p = String(name || '').trim().split(/\s+/); return (p[0] || '؟').slice(0, 1) + (p[1] ? p[1].slice(0, 1) : ''); }
export function readFileText(file) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsText(file, 'utf-8'); });
}
export function downloadText(filename, text, mime = 'application/json') {
  const blob = new Blob([text], { type: mime + ';charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = h('a', { attrs: { href: url, download: filename } });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
