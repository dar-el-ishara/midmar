/* المستخدمين والصلاحيات: محلية على الجهاز. تنظيمية مش حماية بنكية (البيانات نفسها مش مشفرة). */
const ROLES = ['مدير', 'سكرتارية', 'مدرب'];
const ROLE_DENY = { 'مدير': [], 'سكرتارية': ['backup', 'settings', 'users', 'profile', 'academies', 'log'], 'مدرب': null };
const COACH_OK = ['home', 'players', 'player', 'attendance', 'evals', 'tasks', 'more', 'about', 'coach', 'groups', 'parentguide', 'matches', 'match', 'schedule', 'agenda'];
let SESSION = null; // {name, role} في الذاكرة بس
function canGo(name) {
  if (!SESSION) return true; // مفيش مستخدمين = مفتوح
  if (SESSION.role === 'مدير') return true;
  if (SESSION.role === 'سكرتارية') return !ROLE_DENY['سكرتارية'].includes(name);
  return COACH_OK.includes(name);
}
async function pinHash(pin, salt) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(toLat(pin)), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, k, 256);
  return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join('');
}
const newSalt = () => Array.from(crypto.getRandomValues(new Uint8Array(12))).map(x => x.toString(16).padStart(2, '0')).join('');
function lockedMode() { return DB.all('users').some(u => u.role === 'مدير' && u.pinHash); }
async function requireLogin() {
  if (!lockedMode()) { SESSION = null; return; }
  const us = DB.all('users').sort((a, b) => sortAr(a.name, b.name));
  $('#tabs').innerHTML = ''; $('#back').hidden = true; $('#ttl').textContent = getProfile().name || 'إدارة الأكاديمية';
  $('#main').innerHTML = '<h2>دخول</h2><div class="card plain">' + field('المستخدم', selectHtml('u', us.map(u => [u.id, u.name + ' (' + u.role + ')']), us[0].id)) + field('كلمة السر', '<input name="pin" type="password" inputmode="numeric" autocomplete="off">') + '<button class="btn red full" id="in" style="margin-top:14px">دخول</button></div>';
  arabize($('#app'));
  return new Promise(res => {
    const go1 = async () => {
      const m = $('#main'), u = DB.get('users', val(m, 'u')); const pin = val(m, 'pin'); if (!pin) return toast('اكتب كلمة السر');
      const h = await pinHash(pin, u.salt);
      if (h !== u.pinHash) { toast('كلمة السر غلط'); m.querySelector('[name=pin]').value = ''; return; }
      SESSION = { name: u.name, role: u.role }; DB.user = u.name; res();
    };
    $('#in').onclick = go1; $('#main').querySelector('[name=pin]').onkeydown = e => { if (e.key === 'Enter') go1(); };
  });
}
function applyRoleUI() {
  if (!SESSION) return;
  for (let i = TABS.length - 1; i >= 0; i--) if (!canGo(TABS[i][0])) TABS.splice(i, 1);
}
SCREENS.lock = async function () { SESSION = null; location.hash = '#/home'; location.reload(); return { html: '', title: '' }; };
SCREENS.users = async function () {
  const us = DB.all('users').sort((a, b) => sortAr(a.name, b.name));
  return {
    title: 'المستخدمين والصلاحيات', tab: 'more',
    html: '<h2>المستخدمين والصلاحيات</h2><div class="card plain"><p><b>اقرأ ده:</b> الصلاحيات هنا تنظيمية على نفس الجهاز: بتمنع حد يدوس على زرار مش بتاعه. ماهياش حماية قوية، لأن بيانات التطبيق نفسها مش مشفرة على الجهاز. لو نسيت كلمة سر المدير مفيش طريقة ترجعها غير مسح بيانات التطبيق واستعادة نسخة احتياطية، فاحتفظ بنسخة.</p>' +
      '<p><b>مدير:</b> كل حاجة · <b>سكرتارية:</b> كل حاجة ما عدا النسخ والإعدادات والمستخدمين وملف الأكاديمية والسجل · <b>مدرب:</b> الرئيسية واللاعبين والحضور والتقييم والمهام.</p></div>' +
      '<button class="btn red full" id="add">+ مستخدم جديد</button><div class="list">' + (us.length ? us.map(u => '<div class="item" data-u="' + u.id + '"><div class="tx"><b>' + esc(u.name) + '</b><small>' + esc(u.role) + '</small></div><span>‹</span></div>').join('') : '') + '</div>',
    mount: m => {
      const form = uid => {
        const x = uid ? DB.get('users', uid) : { name: '', role: us.length ? 'سكرتارية' : 'مدير' };
        modal('<h3>' + (uid ? 'تعديل مستخدم' : 'مستخدم جديد') + '</h3>' + field('الاسم', inp('name', x.name)) + field('الدور', selectHtml('role', us.length || uid ? ROLES : ['مدير'], x.role)) + field(uid ? 'كلمة سر جديدة (سيبها فاضية لو مش هتغيّرها)' : 'كلمة السر (4 أرقام أو أكتر)', '<input name="pin" type="password" inputmode="numeric" autocomplete="off">') + (uid ? '' : field('أعد كتابة كلمة السر', '<input name="pin2" type="password" inputmode="numeric" autocomplete="off">')) +
          '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (uid ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => {
          const n = val(mm, 'name'); if (!n) return toast('اكتب الاسم'); const pin = toLat(val(mm, 'pin'));
          if (!uid || pin) { if (!/^[0-9]{4,}$/.test(pin)) return toast('كلمة السر أرقام فقط، 4 على الأقل'); if (!uid && pin !== toLat(val(mm, 'pin2'))) return toast('كلمتين السر مش متطابقين'); }
          const o = Object.assign(x, { name: n, role: val(mm, 'role') });
          if (uid && x.role !== 'مدير' && DB.all('users').filter(u => u.role === 'مدير' && u.id !== uid).length === 0) return toast('لازم يفضل مدير واحد على الأقل');
          if (pin) { o.salt = newSalt(); o.pinHash = await pinHash(pin, o.salt); }
          await DB.put('users', o, (uid ? 'تعديل مستخدم: ' : 'إضافة مستخدم: ') + n + ' (' + o.role + ')'); closeModal();
          if (!uid && o.role === 'مدير' && !SESSION) { SESSION = { name: o.name, role: o.role }; DB.user = o.name; toast('التطبيق هيطلب كلمة سر من المرة الجاية'); }
          render();
        };
        if (uid) $('#del').onclick = async () => { if (x.role === 'مدير' && DB.all('users').filter(u => u.role === 'مدير' && u.id !== uid).length === 0) return toast('مينفعش تمسح آخر مدير'); if (await confirmBox('تمسح المستخدم «' + x.name + '»؟', 'مسح')) { await DB.del('users', uid, 'حذف مستخدم: ' + x.name); closeModal(); render(); } };
      };
      m.querySelector('#add').onclick = () => form(); m.querySelectorAll('[data-u]').forEach(e => e.onclick = () => form(e.getAttribute('data-u')));
    }
  };
};

function wrapScreens() {
Object.keys(SCREENS).forEach(k => {
  const f = SCREENS[k];
  SCREENS[k] = async function (...a) {
    if (!canGo(k)) return { html: '<div class="card"><h2>مش مسموح</h2><p>صلاحيتك (' + esc(SESSION.role) + ') مالهاش وصول للصفحة دي.</p></div>', title: 'مش مسموح', tab: 'home' };
    const r = await f(...a);
    if (k === 'more' && SESSION) {
      r.html = r.html.replace(/<a class="item" data-go="\/([a-z]+)">[\s\S]*?<\/a>/g, (m0, n) => canGo(n) ? m0 : '');
    }
    if (k === 'more' && lockedMode()) r.html = r.html.replace('</div></div>', '<a class="item" data-go="/lock"><div class="tx"><b>قفل التطبيق وتسجيل الخروج</b></div><span>‹</span></a></div></div>');
    return r;
  };
});
}
wrapScreens();

/* ---------- الصلاحيات على مستوى الإجراء (مش بس الصفحة) ---------- */
const COACH_WRITE = ['attendance', 'evals', 'tasks', 'audit', 'matches'];
(function () {
  const put = DB.put.bind(DB), del = DB.del.bind(DB);
  DB.put = function (s, o, act) {
    if (SESSION && SESSION.role !== 'مدير') {
      if (s === 'users') throw new Error('مش مسموح: المدير بس يعدّل المستخدمين');
      if (SESSION.role === 'مدرب' && !COACH_WRITE.includes(s)) throw new Error('مش مسموح: صلاحية المدرب للقراءة، ما عدا الحضور والتقييم والمهام');
      if (SESSION.role === 'مدرب' && s === 'evals' && o.kind === 'coach') throw new Error('مش مسموح: تقييم المدرب للمدير والسكرتارية');
    }
    return put(s, o, act);
  };
  DB.del = function (s, id, act) { if (SESSION && SESSION.role !== 'مدير') throw new Error('مش مسموح: المسح للمدير بس'); return del(s, id, act); };
  window.addEventListener('unhandledrejection', e => { const m = e.reason && e.reason.message; if (m && m.startsWith('مش مسموح')) { toast(m); e.preventDefault(); } });
  // إخفاء الأزرار اللي مش من حق الدور (الحماية الفعلية في DB.put / DB.del فوق)
  const hide = root => {
    if (!SESSION || SESSION.role === 'مدير') return;
    root.querySelectorAll('#del,#delP,.btn.dng,#addCE').forEach(e => { if (SESSION.role === 'مدرب' || e.id === 'del' || e.id === 'delP' || e.classList.contains('dng')) e.remove(); });
    if (SESSION.role === 'مدرب') root.querySelectorAll('[data-ce]').forEach(e => { e.onclick = null; e.style.cursor = 'default'; });
    if (SESSION.role === 'مدرب') root.querySelectorAll('#addC,#addG,#addP,#ed,#addL,[data-l],[data-go^="/pedit"],[data-g],[data-c],#addCp,#addR,#addCt,[data-ct],[data-cp],#edM,#addM').forEach(e => e.remove());
  };
  const _ab2 = applyBranding; applyBranding = function () { _ab2(); hide($('#main')); };
  const _modal = modal; modal = function (html, f) { const r = _modal(html, f); hide($('#modal')); return r; };
})();
