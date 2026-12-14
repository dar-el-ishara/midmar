/* النواة: الراوتر، النوافذ، الحقول، الصور، الحفظ */
const VERSION = '1٫0';
const $ = s => document.querySelector(s);
const ICONS = {
  home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.500 2 6.500 6M16 4.500a3.500 3.500 0 010 7M18 14c2.500.7 3.500 2.700 3.500 6"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.200"/><path d="M6 16c.5-2 5.500-2 6 0M14 10h5M14 14h4"/>',
  check: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  more: '<circle cx="5" cy="12" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="19" cy="12" r="1.600"/>'
};
const TABS = [['home', 'الرئيسية', 'home'], ['players', 'اللاعبين', 'users'], ['cards', 'الكروت', 'card'], ['attendance', 'الحضور', 'check'], ['more', 'المزيد', 'more']];
const ROOTS = TABS.map(t => t[0]);
let ROUTE = { name: 'home', args: [] };
const SCREENS = {};

function toast(m) { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => t.hidden = true, 2600); }
function modal(html, onMount) {
  const m = $('#modal'); m.innerHTML = '<div class="sheet">' + html + '</div>'; m.hidden = false; arabize(m); if (onMount) onMount(m.firstChild);
  m.onclick = e => { if (e.target === m) closeModal(); };
}
function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }
function confirmBox(msg, okLabel = 'تأكيد', danger = true) {
  return new Promise(res => {
    modal('<h3>' + esc(msg) + '</h3><div class="row"><button class="btn ' + (danger ? 'red' : 'red') + ' grow" id="cy">' + esc(okLabel) + '</button><button class="btn grow" id="cn">إلغاء</button></div>');
    $('#cy').onclick = () => { closeModal(); res(true); }; $('#cn').onclick = () => { closeModal(); res(false); };
  });
}
function go(path) { if (location.hash === '#' + path) render(); else location.hash = path; }
function parseHash() { const h = (location.hash || '#/home').slice(2).split('/').map(decodeURIComponent); return { name: h[0] || 'home', args: h.slice(1) }; }
window.__back = function () {
  if (!$('#modal').hidden) { closeModal(); return true; }
  if (ROOTS.includes(ROUTE.name)) { if (ROUTE.name !== 'home') { go('/home'); return true; } return false; }
  history.length > 1 ? history.back() : go('/home'); return true;
};
async function render() {
  closeModal();
  ROUTE = parseHash();
  const scr = SCREENS[ROUTE.name] || SCREENS.home;
  const main = $('#main'); const root = ROOTS.includes(ROUTE.name);
  const r = await scr(...ROUTE.args);
  main.innerHTML = r.html; $('#ttl').textContent = r.title || 'إدارة الأكاديمية';
  $('#back').hidden = root; $('#ver').textContent = root ? 'الإصدار ' + VERSION : '';
  const tabKey = r.tab || (root ? ROUTE.name : 'more');
  $('#tabs').innerHTML = TABS.map(t => '<a data-go="/' + t[0] + '" class="' + (t[0] === tabKey ? 'on' : '') + '"><svg viewBox="0 0 24 24">' + ICONS[t[2]] + '</svg>' + t[1] + '</a>').join('');
  arabize($('#app')); main.scrollTop = 0;
  if (r.mount) r.mount(main);
  applyBranding();
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.getAttribute('data-go')); }
});
// تحويل الأرقام لعربية أثناء الكتابة في حقول data-num
document.addEventListener('input', e => {
  const t = e.target; if (t.matches && t.matches('input[data-num]')) {
    const p = t.selectionStart; const v = t.value; const n = nA(toLat(v).replace(/[^0-9.+\- ]/g, '')); if (n !== v) { t.value = n; try { t.setSelectionRange(p, p); } catch (x) { } }
  }
});

// ---------- حقول النماذج ----------
function selectHtml(name, opts, val, blank) {
  return '<select name="' + name + '">' + (blank !== undefined ? '<option value="">' + esc(blank) + '</option>' : '') + opts.map(o => { const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(v) + '"' + (String(v) === String(val) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>';
}
function dateField(name, val, y0, y1) {
  const d = parseISO(val); const now = new Date().getFullYear(); y0 = y0 || now - 30; y1 = y1 || now + 3;
  const days = []; for (let i = 1; i <= 31; i++) days.push([i, nA(i)]);
  const ms = MONTHS.map((m, i) => [i + 1, m]); const ys = []; for (let y = y1; y >= y0; y--) ys.push([y, nA(y)]);
  return '<div class="dt" data-date="' + name + '">' + selectHtml(name + '_d', days, d ? d.getDate() : '', 'يوم') + selectHtml(name + '_m', ms, d ? d.getMonth() + 1 : '', 'شهر') + selectHtml(name + '_y', ys, d ? d.getFullYear() : '', 'سنة') + '</div>';
}
function readDate(root, name) {
  const g = k => root.querySelector('[name="' + name + '_' + k + '"]').value;
  const d = g('d'), m = g('m'), y = g('y'); if (!d || !m || !y) return '';
  const dt = new Date(+y, +m - 1, +d); if (dt.getMonth() !== +m - 1) return null; // تاريخ مش موجود (مثلا 31 فبراير)
  return isoDate(dt);
}
function field(label, inner, hint) { return '<label class="f">' + label + '</label>' + inner + (hint ? '<div style="color:var(--mute);font-size:17px">' + hint + '</div>' : ''); }
function inp(name, val, o = {}) { return '<input name="' + name + '" value="' + esc(val == null ? '' : (o.num ? nA(val) : val)) + '"' + (o.num ? ' data-num inputmode="' + (o.mode || 'numeric') + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + ' autocomplete="off">'; }
function val(root, name) { const e = root.querySelector('[name="' + name + '"]'); return e ? e.value.trim() : ''; }

// ---------- الصور ----------
function pickImage(maxDim, q) {
  return new Promise((res) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*';
    i.onchange = () => {
      const f = i.files[0]; if (!f) return res(null);
      const url = URL.createObjectURL(f); const im = new Image();
      im.onload = () => {
        const s = Math.min(1, maxDim / Math.max(im.width, im.height)); const c = document.createElement('canvas');
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
      };
      im.onerror = () => { toast('الصورة مش مقروءة'); res(null); }; im.src = url;
    };
    i.click();
  });
}

// ---------- الحفظ والمشاركة ----------
function b64(bytes) { let s = ''; const CH = 0x8000; for (let i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH)); return btoa(s); }
async function saveFile(name, bytes, mime) {
  if (window.Android && Android.saveBegin) {
    const id = Android.saveBegin(name, mime); if (!id) throw new Error('تعذّر الحفظ في التنزيلات');
    const CH = 3 * 64 * 1024;
    for (let i = 0; i < bytes.length; i += CH) if (!Android.saveChunk(id, b64(bytes.subarray(i, i + CH)))) throw new Error('فشل الكتابة');
    const uri = Android.saveEnd(id); if (!uri) throw new Error('فشل إنهاء الحفظ');
    return { uri, where: 'التنزيلات / إدارة الأكاديمية' };
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: mime })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  return { uri: '', where: 'التنزيلات' };
}
function savedBox(name, r, mime) {
  modal('<h3>اتحفظ الملف</h3><p class="card">' + esc(name) + '<br><small>المكان: ' + esc(r.where) + '</small></p><div class="row">' +
    (r.uri && window.Android && Android.open ? '<button class="btn red grow" id="sv_open">فتح</button>' : '') +
    (r.uri && window.Android && Android.share ? '<button class="btn grow" id="sv_share">مشاركة</button>' : '') + '<button class="btn grow" id="sv_x">تمام</button></div>');
  const o = $('#sv_open'); if (o) o.onclick = () => { if (!Android.open(r.uri, mime)) toast('مفيش تطبيق يفتح الملف ده، استخدم مشاركة'); };
  const s = $('#sv_share'); if (s) s.onclick = () => { if (!Android.share(r.uri, mime, name)) toast('تعذّرت المشاركة'); };
  $('#sv_x').onclick = closeModal;
}

// ---------- منطق مشترك ----------
const settings = () => ({ academy: DB.setting('academy', ''), overdue: DB.setting('overdueDays', 14), renewWarn: DB.setting('renewWarn', 30) });
function groupOf(p) { return p.groupId ? DB.get('groups', p.groupId) : null; }
function coachOf(p) { const g = groupOf(p); const id = p.coachId || (g && g.coachId); return id ? DB.get('coaches', id) : null; }
function categoryOf(p) { return p.birth ? 'مواليد ' + parseISO(p.birth).getFullYear() : '—'; }
function playerCards(p) { return DB.all('cards').filter(c => c.playerId === p.id); }
function cardState(c) {
  const s = settings(), t = today(); const out = [];
  if (c.status === 'مطلوب' && c.requestedDate && daysBetween(c.requestedDate, t) > s.overdue) out.push('متأخر');
  if (c.expiry) { const d = daysBetween(t, c.expiry); if (d < 0) out.push('منتهي'); else if (d <= s.renewWarn) out.push('يحتاج تجديد'); }
  return out;
}
// ما ينقص ملف اللاعب
function missingOf(p) {
  const m = [];
  if (!p.name) m.push('الاسم'); if (!p.birth) m.push('تاريخ الميلاد');
  const par = p.parentId ? DB.get('parents', p.parentId) : null;
  if (!par || !par.name) m.push('ولي الأمر'); else if (!par.phone) m.push('هاتف ولي الأمر');
  if (!p.groupId) m.push('المجموعة'); if (!p.photoId) m.push('الصورة');
  const cs = playerCards(p);
  DB.all('cardTypes').filter(t => t.required).forEach(t => { const c = cs.find(x => x.typeId === t.id); if (!c || c.status === 'مطلوب') m.push('كارت: ' + t.name); });
  return m;
}
function nextRegNo() { const mx = DB.all('players').reduce((a, p) => Math.max(a, parseInt(toLat(p.regNo)) || 0), 0); return mx + 1; }
function attendanceRate(from, to, groupId) {
  let pres = 0, tot = 0;
  DB.all('attendance').forEach(a => { if (a.date >= from && a.date <= to && (!groupId || a.groupId === groupId)) Object.values(a.marks || {}).forEach(v => { if (v === 'ح' || v === 'غ' || v === 'ع') { tot++; if (v === 'ح') pres++; } }); });
  return { pres, tot, rate: tot ? Math.round(pres / tot * 100) : null };
}

async function setupScreen() {
  const html = '<div style="text-align:center;margin:6px 0 14px"><img src="' + DEFAULT_LOGO + '" alt="" style="max-width:180px;max-height:180px"></div>' +
    '<h2>أهلًا بك في «إدارة الأكاديمية»</h2><p>قبل ما نبدأ: اسم الأكاديمية واسمك. البيانات كلها بتتحفظ على الجهاز ده بس.</p><div class="card">' +
    field('اسم الأكاديمية', inp('acad', DEFAULT_PROFILE.name)) + field('اسمك (يظهر في سجل العمليات)', inp('me', DEFAULT_PROFILE.signer)) +
    '<button class="btn red full" id="go" style="margin-top:14px">ابدأ</button></div>';
  $('#main').innerHTML = html; $('#tabs').innerHTML = ''; $('#back').hidden = true; arabize($('#app'));
  return new Promise(res => {
    $('#go').onclick = async () => {
      const a = val($('#main'), 'acad'), me = val($('#main'), 'me'); if (!a || !me) return toast('اكتب اسم الأكاديمية واسمك');
      await DB.setSetting('academy', a, 'إعداد الأكاديمية'); await DB.setSetting('me', me);
      const defs = [['كارت التسجيل', true], ['صورة شهادة الميلاد', true], ['موافقة ولي الأمر', true], ['كشف طبي', false], ['صورة شخصية للكارت', false]];
      for (const [n, r] of defs) await DB.put('cardTypes', { name: n, required: r }, 'إضافة نوع كارت: ' + n);
      res();
    };
  });
}
async function boot() {
  try {
    await DB.load();
    if (!DB.setting('academy')) await setupScreen();
    DB.user = DB.setting('me', 'المدير');
    await requireLogin(); applyRoleUI();
    window.addEventListener('hashchange', render);
    $('#back').onclick = () => window.__back();
    await render();
    DB.autoBackup().catch(e => console.error('autobackup', e));
  } catch (e) { $('#main').innerHTML = '<div class="card"><h2>حصلت مشكلة في فتح قاعدة البيانات</h2><p>' + esc(e.message || e) + '</p></div>'; }
}
