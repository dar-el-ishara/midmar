/* ملف الأكاديمية: كل اسم وشعار وبيانات اتصال بتتقرأ من هنا. مفيش اسم أكاديمية في الكود. */
const ACCENTS = { red: [200, 16, 46], ink: [31, 35, 40], gray: [100, 96, 88] };
const ACCENT_LABELS = [['red', 'أحمر'], ['ink', 'فحمي'], ['gray', 'رمادي']];
/* القيم الافتراضية لملف الأكاديمية. أي أكاديمية تقدر تغيّرها من «ملف الأكاديمية»، والشعار الافتراضي ملف مرفق في التطبيق. */
const DEFAULT_PROFILE = {
  name: '',
  address: '',
  signer: 'محمد علي', signerTitle: 'مدير الأكاديمية', phone: '01094099234'
};
const DEFAULT_LOGO = '';
function getProfile() {
  const p = DB.setting('profile', null) || {};
  return { name: p.name || DB.setting('academy', '') || DEFAULT_PROFILE.name, address: p.address || DEFAULT_PROFILE.address, phone: p.phone !== undefined && p.phone !== null && p.phone !== '' ? p.phone : DEFAULT_PROFILE.phone, signer: p.signer || DEFAULT_PROFILE.signer, signerTitle: p.signerTitle || DEFAULT_PROFILE.signerTitle, logoId: p.logoId || '', accent: p.accent || 'red' };
}
function logoSrc() { const pf = getProfile(); return (pf.logoId && DB.blobs[pf.logoId]) ? DB.blobs[pf.logoId] : DEFAULT_LOGO; }
async function saveProfile(p, act) {
  await DB.setSetting('profile', p, act); await DB.setSetting('academy', p.name);
}
function applyBranding() {
  const pf = getProfile(); const t = $('#brand');
  if (t) t.innerHTML = '<img src="' + (logoSrc() ? ('<img class="lg" src="' + logoSrc() + '" alt="">') : '') + '<span>' + esc(pf.name || 'أكاديميتي') + '</span>';
  document.title = pf.name || 'إدارة الأكاديمية';
}
function pickLogo() {
  return new Promise(res => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/png,image/jpeg,image/*';
    i.onchange = () => {
      const f = i.files[0]; if (!f) return res(null); const url = URL.createObjectURL(f); const im = new Image();
      im.onload = () => { const s = Math.min(1, 480 / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.round(im.width * s); c.height = Math.round(im.height * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); res(c.toDataURL('image/png')); };
      im.onerror = () => { toast('الصورة مش مقروءة'); res(null); }; im.src = url;
    }; i.click();
  });
}
SCREENS.profile = async function () {
  const pf = Object.assign({}, getProfile()); let logo = pf.logoId ? DB.blobs[pf.logoId] : null; let newLogo = null, removed = false;
  return {
    title: 'ملف الأكاديمية', tab: 'more',
    html: '<h2>ملف الأكاديمية</h2><p>الاسم والشعار وبيانات الاتصال دي بتظهر في كل ورقة بتطلع من التطبيق. تغيّرها هنا من غير ما تلمس أي كود.</p><div class="card plain">' +
      '<div class="ph"><div id="logoBox" class="logobox"></div><div class="row"><button class="btn" id="lg">إضافة شعار</button><button class="btn" id="lgx">إزالة</button></div></div>' +
      field('اسم الأكاديمية', inp('name', pf.name)) + field('العنوان', inp('address', pf.address)) + field('التليفون', inp('phone', pf.phone, { num: 1, mode: 'tel' })) +
      field('اسم المسؤول (للتوقيع)', inp('signer', pf.signer)) + field('صفته', inp('signerTitle', pf.signerTitle, { ph: 'مثال: مدير الأكاديمية' })) +
      field('لون شريط الورقة', selectHtml('accent', ACCENT_LABELS, pf.accent)) +
      '<button class="btn red full" id="ok" style="margin-top:14px">حفظ</button></div>' +
      '<div class="card plain"><h3 style="margin-top:0">نقل الملف لأكاديمية تانية</h3><p>التصدير بيطلع ملف واحد فيه الاسم والشعار والبيانات. الاستيراد بيستبدل ملف الأكاديمية الحالي (اللاعبين مش بيتأثروا).</p><div class="row"><button class="btn grow" id="pex">تصدير الملف</button><button class="btn grow" id="pim">استيراد ملف</button></div></div>',
    mount: m => {
      const show = () => { m.querySelector('#logoBox').innerHTML = logo ? '<img src="' + logo + '" alt="">' : '<span>بدون شعار</span>'; };
      show();
      m.querySelector('#lg').onclick = async () => { const d = await pickLogo(); if (d) { logo = d; newLogo = d; removed = false; show(); } };
      m.querySelector('#lgx').onclick = () => { logo = null; newLogo = null; removed = true; show(); };
      m.querySelector('#ok').onclick = async () => {
        const name = val(m, 'name'); if (!name) return toast('اسم الأكاديمية مطلوب');
        const p = { name, address: val(m, 'address'), phone: val(m, 'phone') ? toLat(val(m, 'phone')) : '', signer: val(m, 'signer'), signerTitle: val(m, 'signerTitle'), accent: val(m, 'accent') || 'red', logoId: pf.logoId };
        if (newLogo) { p.logoId = 'logo_' + Date.now(); await DB.blobPut(p.logoId, newLogo); } else if (removed) p.logoId = '';
        await saveProfile(p, 'تعديل ملف الأكاديمية'); applyBranding(); toast('اتحفظ ملف الأكاديمية'); render();
      };
      m.querySelector('#pex').onclick = async () => {
        const p = getProfile(); const j = { app: 'academy-profile', version: 1, profile: Object.assign({}, p, { logoId: '' }), logo: p.logoId ? DB.blobs[p.logoId] : null };
        try { const name = 'ملف-الأكاديمية-' + safeName(p.name) + '.json'; const r = await saveFile(name, new TextEncoder().encode(JSON.stringify(j)), 'application/json'); savedBox(name, r, 'application/json'); } catch (e) { toast('فشل: ' + (e.message || e)); }
      };
      m.querySelector('#pim').onclick = () => {
        const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
        i.onchange = async () => {
          const f = i.files[0]; if (!f) return;
          try {
            const j = JSON.parse(await f.text()); if (!j || j.app !== 'academy-profile' || !j.profile || !j.profile.name) throw new Error('الملف مش ملف أكاديمية من التطبيق ده');
            if (!(await confirmBox('هيتبدل ملف الأكاديمية الحالي بملف «' + j.profile.name + '». متأكد؟', 'استيراد'))) return;
            const p = Object.assign({ address: '', phone: '', signer: '', signerTitle: '', accent: 'red' }, j.profile, { logoId: '' });
            if (!ACCENTS[p.accent]) p.accent = 'red';
            if (j.logo && /^data:image\/(png|jpeg);base64,/.test(j.logo)) { p.logoId = 'logo_' + Date.now(); await DB.blobPut(p.logoId, j.logo); }
            await saveProfile(p, 'استيراد ملف الأكاديمية: ' + p.name); applyBranding(); toast('تم الاستيراد'); render();
          } catch (e) { toast('فشل: ' + (e.message || e)); }
        };
        i.click();
      };
    }
  };
};

/* ---------- أكاديميات منفصلة: كل أكاديمية قاعدة بيانات لوحدها، فمفيش تقرير ولا استعلام بيجمع اتنين ---------- */
const REG_KEY = 'academy_registry_v1';
function regLoad() {
  let r = null; try { r = JSON.parse(localStorage.getItem(REG_KEY)); } catch (e) { }
  if (!r || !Array.isArray(r.list) || !r.list.length) r = { cur: 'a1', list: [{ id: 'a1', db: 'academy_manager_v1', name: '' }] };
  if (!r.list.find(x => x.id === r.cur)) r.cur = r.list[0].id;
  return r;
}
function regSave(r) { localStorage.setItem(REG_KEY, JSON.stringify(r)); }
(function () { const r = regLoad(); DB.name = r.list.find(x => x.id === r.cur).db; regSave(r); })();
function regSyncName() { const r = regLoad(), c = r.list.find(x => x.id === r.cur), n = getProfile().name; if (c && n && c.name !== n) { c.name = n; regSave(r); } }
function switchAcademy(id) { const r = regLoad(); if (!r.list.find(x => x.id === id)) return; r.cur = id; regSave(r); location.hash = '#/home'; location.reload(); }
function addAcademy() { const r = regLoad(); const id = 'a' + Date.now(); r.list.push({ id, db: 'academy_manager_' + id, name: '' }); r.cur = id; regSave(r); location.hash = '#/home'; location.reload(); }
const _ab = applyBranding; applyBranding = function () { _ab(); regSyncName(); };
SCREENS.academies = async function () {
  regSyncName(); const r = regLoad();
  return {
    title: 'الأكاديميات', tab: 'more',
    html: '<h2>الأكاديميات على الجهاز</h2><p>كل أكاديمية ليها بياناتها لوحدها بالكامل (لاعبين، كروت، حضور، سجل، نسخ). التقارير والبحث بيشتغلوا على الأكاديمية الحالية بس، ومفيش حاجة بتتجمع بين أكاديميتين.</p><div class="list">' +
      r.list.map(a => '<div class="item"><div class="tx"><b>' + esc(a.name || 'أكاديمية جديدة (لسه ما اتسمّتش)') + '</b><small>' + (a.id === r.cur ? 'الحالية' : '') + '</small></div>' + (a.id === r.cur ? '' : '<button class="btn" data-sw="' + a.id + '">فتح</button>') + '</div>').join('') + '</div>' +
      '<button class="btn red full" id="add" style="margin-top:14px">+ أكاديمية جديدة</button>',
    mount: m => {
      m.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => switchAcademy(b.getAttribute('data-sw')));
      m.querySelector('#add').onclick = async () => { if (await confirmBox('هتتفتح أكاديمية جديدة فاضية. بيانات الأكاديمية الحالية بتفضل محفوظة وتقدر ترجعلها من «الأكاديميات».', 'إنشاء', false)) addAcademy(); };
    }
  };
};
