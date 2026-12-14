/* أدوات عامة: أرقام عربية، تواريخ، هروب HTML */
const ARD = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function nA(v) { return String(v == null ? '' : v).replace(/[0-9]/g, d => ARD[+d]); }
function toLat(s) { return String(s == null ? '' : s).replace(/[0-9]/g, d => String(d.charCodeAt(0) - 0x660)).replace(/[0-9]/g, d => String(d.charCodeAt(0) - 0x6F0)).replace(/./g, '.').replace(/٬/g, ''); }
function dec(n, d = 1) { return nA((Math.round(n * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d).replace(/\.0+$/, '')).replace('.', '.'); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function pad2(n) { return String(n).padStart(2, '0'); }
function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function today() { return isoDate(new Date()); }
function parseISO(s) { if (!s) return null; const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
function fmtDate(s, withDay) {
  const d = parseISO(s); if (!d) return '—';
  return (withDay ? DAYS[d.getDay()] + ' ' : '') + nA(d.getDate()) + ' ' + MONTHS[d.getMonth()] + ' ' + nA(d.getFullYear());
}
function fmtTs(ts) {
  const d = new Date(ts); return fmtDate(isoDate(d)) + ' · ' + nA(pad2(d.getHours()) + ':' + pad2(d.getMinutes()));
}
function ageOf(birth, ref) {
  const b = parseISO(birth); if (!b) return null; const t = ref ? parseISO(ref) : new Date();
  let a = t.getFullYear() - b.getFullYear();
  if (t.getMonth() < b.getMonth() || (t.getMonth() === b.getMonth() && t.getDate() < b.getDate())) a--;
  return a;
}
function daysBetween(a, b) { return Math.round((parseISO(b) - parseISO(a)) / 86400000); }
function addDays(iso, n) { const d = parseISO(iso); d.setDate(d.getDate() + n); return isoDate(d); }
function uid(p) { return (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function sortAr(a, b) { return String(a).localeCompare(String(b), 'ar'); }
function weekStart(iso) { const d = parseISO(iso); d.setDate(d.getDate() - ((d.getDay() + 1) % 7)); return isoDate(d); } // السبت أول الأسبوع
function monthKey(iso) { return iso.slice(0, 7); }
// تحويل كل الأرقام اللاتينية في نصوص الصفحة لعربية-هندية (ماعدا حقول الإدخال)
function arabize(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const list = []; let n;
  while ((n = w.nextNode())) { if (/[0-9]/.test(n.nodeValue) && !(n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))) list.push(n); }
  list.forEach(t => { t.nodeValue = nA(t.nodeValue); });
}
