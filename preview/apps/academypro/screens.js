/* الشاشات */
const STATUS_REG = ['جديد', 'مسجل', 'موقوف', 'منسحب'];
const PRI = ['عاجلة', 'عالية', 'عادية', 'منخفضة'];
const TSTAT = ['مفتوحة', 'جارية', 'تمت'];
const CARD_STAT = ['مطلوب', 'مستلم', 'مسلّم'];
const avatar = p => p.photoId && DB.blobs[p.photoId] ? '<img class="av" src="' + DB.blobs[p.photoId] + '" alt="">' : '<div class="av">' + esc((p.name || '؟').trim().charAt(0)) + '</div>';
const pl = n => DB.all('players').filter(p => !n || true);
const activePlayers = () => DB.all('players').filter(p => p.regStatus !== 'منسحب');
const pName = id => { const p = DB.get('players', id); return p ? p.name : '—'; };

// ---------- الرئيسية ----------
SCREENS.home = async function () {
  const t = today(), ps = DB.all('players'), act = activePlayers();
  const regd = ps.filter(p => p.regStatus === 'مسجل').length, newer = ps.filter(p => p.regStatus === 'جديد').length;
  const att = DB.all('attendance').filter(a => a.date === t);
  let pres = 0, abs = 0, exc = 0; att.forEach(a => Object.values(a.marks || {}).forEach(v => { if (v === 'ح') pres++; else if (v === 'غ') abs++; else if (v === 'ع') exc++; }));
  const cards = DB.all('cards'); const types = DB.all('cardTypes').filter(x => x.required);
  let missing = 0; act.forEach(p => { const cs = playerCards(p); types.forEach(ty => { const c = cs.find(x => x.typeId === ty.id); if (!c || c.status === 'مطلوب') missing++; }); });
  const delivered = cards.filter(c => c.status === 'مسلّم').length, toReceive = cards.filter(c => c.status === 'مطلوب').length;
  const lateCards = cards.filter(c => cardState(c).length).length;
  const tasks = DB.all('tasks'); const late = tasks.filter(x => x.status !== 'تمت' && x.due && x.due < t);
  const todayTasks = tasks.filter(x => x.status !== 'تمت' && x.due === t);
  const d7 = attendanceRate(addDays(t, -6), t), d30 = attendanceRate(addDays(t, -29), t), wk = weekStart(t), mk = monthKey(t);
  const newW = ps.filter(p => p.joinDate && p.joinDate >= wk).length, newM = ps.filter(p => p.joinDate && p.joinDate.slice(0, 7) === mk).length;
  const wkAtt = attendanceRate(wk, t), mAtt = attendanceRate(mk + '-01', t);
  const rt = r => r.rate == null ? '—' : r.rate + '٪';
  const alerts = [];
  if (late.length) alerts.push('مهام متأخرة: ' + late.length);
  if (missing) alerts.push('كروت ناقصة (مطلوبة ولم تُستلم): ' + missing);
  if (lateCards) alerts.push('كروت متأخرة أو تحتاج تجديد: ' + lateCards);
  const oc = DB.all('complaints').filter(cOpen).length, od = DB.all('complaints').filter(cOverdue).length; if (oc) alerts.push('شكاوى واستفسارات مفتوحة: ' + oc + (od ? ' (متأخرة المتابعة: ' + od + ')' : ''));
  const up = DB.all('matches').filter(m => m.status === 'مجدولة' && (m.date || '') >= t).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  if (up.length) alerts.push('مباريات قادمة: ' + up.length);
  const ft = finTotals(); if (ft.openPlayers) alerts.push('أنصبة لاعبين لسه ما اتدفعتش: ' + ft.openPlayers + ' لاعب بإجمالي ' + money(ft.remaining));
  const dn = (typeof demoCount === 'function') ? demoCount() : 0; if (dn) alerts.push('بيانات تجريبية وهمية موجودة: ' + dn + ' سجل — تتشال من «المزيد ← بيانات تجريبية»');
  const noGroup = act.filter(p => !p.groupId).length; if (noGroup) alerts.push('لاعبون بلا مجموعة: ' + noGroup);
  const html = '<div id="brand" class="brand"></div>' +
    '<p style="margin:-6px 0 12px;color:var(--mute)">' + fmtDate(t, true) + '</p>' +
    '<div class="grid g4">' +
    '<a class="stat" data-go="/players"><b>' + act.length + '</b><span>اللاعبين</span></a>' +
    '<a class="stat" data-go="/players"><b>' + regd + '</b><span>مسجلين</span></a>' +
    '<a class="stat" data-go="/players"><b>' + newer + '</b><span>جدد</span></a>' +
    '<a class="stat" data-go="/groups"><b>' + DB.all('coaches').length + '</b><span>المدربين</span></a>' +
    '<a class="stat" data-go="/groups"><b>' + DB.all('groups').length + '</b><span>المجموعات</span></a>' +
    '<a class="stat" data-go="/attendance"><b>' + pres + ' / ' + abs + '</b><span>حضور / غياب اليوم</span></a>' +
    '<a class="stat" data-go="/cards"><b>' + toReceive + '</b><span>كروت مطلوب استلامها</span></a>' +
    '<a class="stat" data-go="/cards"><b>' + delivered + '</b><span>كروت تم تسليمها</span></a>' +
    '<a class="stat" data-go="/matches"><b>' + up.length + '</b><span>مباريات قادمة</span></a>' +
    '<a class="stat' + (ft.remaining > 0.005 ? ' alert' : '') + '" data-go="/finance"><b>' + money(ft.remaining) + '</b><span>أنصبة لسه ما اتدفعتش</span></a></div>' +
    '<h3>التنبيهات</h3>' + (alerts.length ? '<div class="card" style="background:var(--ink);color:#fff">' + alerts.map(a => '<div>• ' + a + '</div>').join('') + '</div>' : '') +
    '<h3>المباريات القادمة</h3>' + (up.length ? '<div class="list">' + up.slice(0, 3).map(matchItem).join('') + '</div>' : '') +
    '<h3>ملخص</h3><div class="card"><table style="width:100%;border-collapse:collapse"><tr><th></th><th>اللاعبين الجدد</th><th>نسبة الحضور</th></tr>' +
    '<tr><td><b>اليوم</b></td><td>' + ps.filter(p => p.joinDate === t).length + '</td><td>' + (pres + abs + exc ? Math.round(pres / (pres + abs + exc) * 100) + '٪' : '—') + '</td></tr>' +
    '<tr><td><b>الأسبوع</b></td><td>' + newW + '</td><td>' + rt(wkAtt) + '</td></tr><tr><td><b>الشهر</b></td><td>' + newM + '</td><td>' + rt(mAtt) + '</td></tr></table>' +
    '<small style="color:var(--mute)">نسبة الحضور من التحضير المسجّل فقط (آخر 30 يومًا: ' + rt(d30) + '، آخر 7 أيام: ' + rt(d7) + ')</small></div>' +
    '<h3>المهام</h3><div class="row"><button class="btn red" id="addT">+ مهمة جديدة</button><a class="btn" data-go="/tasks">كل المهام</a></div>' +
    (late.length || todayTasks.length ? '<div class="list">' + late.concat(todayTasks).slice(0, 6).map(taskItem).join('') + '</div>' : '');
  return { html, title: 'الرئيسية', mount: m => { m.querySelector('#addT').onclick = () => taskForm(); bindTasks(m); bindMatches(m); } };
};

// ---------- المهام ----------
function taskItem(x) {
  const late = x.status !== 'تمت' && x.due && x.due < today();
  return '<div class="item" data-task="' + x.id + '"><div class="tx"><b>' + esc(x.title) + '</b><small>' + (x.due ? fmtDate(x.due) : 'بلا موعد') + ' · ' + esc(x.owner || 'بلا مسؤول') + '</small></div>' +
    '<span class="chip ' + (x.priority === 'عاجلة' ? 'red' : '') + '">' + esc(x.priority) + '</span>' + (late ? '<span class="chip red">متأخرة</span>' : '') + '<span class="chip ' + (x.status === 'تمت' ? 'ink' : 'out') + '">' + esc(x.status) + '</span></div>';
}
function bindTasks(m) { m.querySelectorAll('[data-task]').forEach(e => e.onclick = () => taskForm(e.getAttribute('data-task'))); }
function taskForm(id) {
  const x = id ? DB.get('tasks', id) : { title: '', due: today(), owner: '', priority: 'عادية', status: 'مفتوحة' };
  modal('<h3>' + (id ? 'تعديل مهمة' : 'مهمة جديدة') + '</h3>' + field('المهمة', inp('title', x.title)) + field('الموعد', dateField('due', x.due, new Date().getFullYear() - 1, new Date().getFullYear() + 3)) +
    field('المسؤول', inp('owner', x.owner, { ph: 'اسم المدرب أو الموظف' })) + field('الأولوية', selectHtml('priority', PRI, x.priority)) + field('الحالة', selectHtml('status', TSTAT, x.status)) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const title = val(m, 'title'); if (!title) return toast('اكتب اسم المهمة'); const due = readDate(m, 'due'); if (due === null) return toast('التاريخ مش صحيح');
    Object.assign(x, { title, due, owner: val(m, 'owner'), priority: val(m, 'priority'), status: val(m, 'status') });
    await DB.put('tasks', x, (id ? 'تعديل مهمة: ' : 'إضافة مهمة: ') + title); closeModal(); render();
  };
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح المهمة «' + x.title + '»؟', 'مسح')) { await DB.del('tasks', id, 'حذف مهمة: ' + x.title); render(); } };
}
SCREENS.tasks = async function () {
  const all = DB.all('tasks').sort((a, b) => (a.status === 'تمت') - (b.status === 'تمت') || (a.due || '9').localeCompare(b.due || '9'));
  return { html: '<h2>المهام</h2><div class="row"><button class="btn red" id="addT">+ مهمة جديدة</button></div><div class="list">' + (all.length ? all.map(taskItem).join('') : '') + '</div>', title: 'المهام', mount: m => { m.querySelector('#addT').onclick = () => taskForm(); bindTasks(m); } };
};

// ---------- اللاعبين ----------
SCREENS.players = async function () {
  const groups = DB.all('groups');
  const html = '<div class="row"><h2 class="grow" style="margin:0">اللاعبين</h2><button class="btn red" data-go="/pedit/new">+ لاعب جديد</button></div>' +
    '<input id="q" placeholder="ابحث بالاسم أو رقم التسجيل أو المدرب أو الفئة" style="margin-bottom:10px">' +
    '<div class="row"><div class="grow">' + selectHtml('fg', groups.map(g => [g.id, g.name]), '', 'كل المجموعات') + '</div><div class="grow">' + selectHtml('fs', STATUS_REG, '', 'كل الحالات') + '</div></div>' +
    '<div id="cnt" style="color:var(--mute);margin-bottom:8px"></div><div id="plist" class="list"></div>';
  return {
    html, title: 'اللاعبين', mount: m => {
      const draw = () => {
        const q = toLat(m.querySelector('#q').value).trim().toLowerCase(), fg = val(m, 'fg'), fs = val(m, 'fs');
        const list = DB.all('players').filter(p => {
          if (fg && p.groupId !== fg) return false; if (fs && p.regStatus !== fs) return false;
          if (!q) return true; const g = groupOf(p), c = coachOf(p);
          return [p.name, toLat(p.regNo), categoryOf(p), toLat(categoryOf(p)), g && g.name, c && c.name].join(' ').toLowerCase().includes(q) || (p.name || '').includes(m.querySelector('#q').value.trim());
        }).sort((a, b) => sortAr(a.name, b.name));
        m.querySelector('#cnt').textContent = list.length + ' لاعب';
        if (!list.length) { m.querySelector('#plist').innerHTML = '<div class="empty">' + (DB.all('players').length ? 'مفيش لاعب مطابق للبحث أو الفلتر. جرّب تمسح البحث أو تختار «كل المجموعات».' : 'مفيش لاعبين مسجلين لسه. اضغط «+ لاعب جديد» وابدأ بالاسم والفئة والمجموعة، وبعدها تقدر تسجل حضوره واشتراكه من ملفه.') + '</div>'; arabize(m.querySelector('#plist')); return; }
        m.querySelector('#plist').innerHTML = list.length ? list.map(p => {
          const mis = missingOf(p); const g = groupOf(p);
          return '<a class="item" data-go="/player/' + p.id + '">' + avatar(p) + '<div class="tx"><b>' + esc(p.name) + '</b><small>' + categoryOf(p) + (g ? ' · ' + esc(g.name) : '') + ' · رقم ' + esc(p.regNo || '—') + '</small></div>' +
            '<span class="chip ' + (mis.length ? 'red' : 'out') + '">' + (mis.length ? 'ناقص' : 'مكتمل') + '</span></a>';
        }).join('') : '';
        arabize(m.querySelector('#plist')); arabize(m.querySelector('#cnt'));
      };
      ['#q', '[name=fg]', '[name=fs]'].forEach(s => m.querySelector(s).oninput = draw); m.querySelectorAll('select').forEach(s => s.onchange = draw); draw();
    }
  };
};

SCREENS.player = async function (id) {
  const p = DB.get('players', id); if (!p) return { html: '<div class="empty">اللاعب مش موجود</div>', title: 'لاعب' };
  const g = groupOf(p), c = coachOf(p), par = p.parentId ? DB.get('parents', p.parentId) : null, mis = missingOf(p);
  const cs = playerCards(p).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  const att = DB.all('attendance').filter(a => a.marks && a.marks[p.id]).sort((a, b) => b.date.localeCompare(a.date));
  const ap = att.filter(a => a.marks[p.id] === 'ح').length;
  const age = ageOf(p.birth);
  const hist = (p.history || []).slice().reverse();
  const html = '<div class="card plain" style="text-align:center">' + (p.photoId && DB.blobs[p.photoId] ? '<img class="photo" src="' + DB.blobs[p.photoId] + '">' : '<div class="photo av" style="display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800">' + esc((p.name || '؟').charAt(0)) + '</div>') +
    '<h2 style="margin:0">' + esc(p.name) + '</h2><div>' + categoryOf(p) + (age != null ? ' · ' + age + ' سنة' : '') + '</div>' +
    '<div style="margin-top:6px"><span class="chip ' + (mis.length ? 'red' : 'ink') + '">' + (mis.length ? 'الملف ناقص' : 'الملف مكتمل') + '</span><span class="chip out">' + esc(p.regStatus || '—') + '</span><span class="chip out">اشتراك: ' + esc(p.subStatus || '—') + '</span></div></div>' +
    (mis.length ? '<div class="card" style="background:var(--ink);color:#fff"><b>الناقص:</b> ' + mis.map(esc).join('، ') + '</div>' : '') +
    '<div class="row"><button class="btn red grow" data-go="/pedit/' + p.id + '">تعديل</button><button class="btn grow" id="pf">طباعة الملف PDF</button></div>' +
    '<h3>البيانات</h3><div class="card"><dl class="kv"><dt>رقم التسجيل</dt><dd>' + esc(p.regNo || '—') + '</dd><dt>تاريخ الميلاد</dt><dd>' + fmtDate(p.birth) + '</dd><dt>الهاتف</dt><dd>' + esc(p.phone || '—') + '</dd>' +
    '<dt>تاريخ الانضمام</dt><dd>' + fmtDate(p.joinDate) + '</dd><dt>المجموعة</dt><dd>' + esc(g ? g.name : '—') + '</dd><dt>المدرب</dt><dd>' + esc(c ? c.name : '—') + '</dd></dl></div>' +
    '<h3>ولي الأمر</h3><div class="card">' + (par ? '<dl class="kv"><dt>الاسم</dt><dd>' + esc(par.name) + '</dd><dt>الصلة</dt><dd>' + esc(par.relation || '—') + '</dd><dt>الهاتف</dt><dd>' + esc(par.phone || '—') + '</dd><dt>واتساب</dt><dd>' + esc(par.whatsapp || '—') + '</dd></dl>' : '<span style="color:var(--mute)">لم يُسجَّل</span>') + '</div>' +
    '<h3>الكروت والمستندات</h3><div class="list">' + (cs.length ? cs.map(cardItem).join('') : '') + '</div><button class="btn full" id="addC">+ تسجيل كارت / مستند</button>' +
    '<h3>الحضور</h3><div class="card">' + (att.length ? 'حضر ' + ap + ' من ' + att.length + ' تحضير (' + Math.round(ap / att.length * 100) + '٪)<div class="bar" style="margin-top:6px"><i style="width:' + Math.round(ap / att.length * 100) + '%"></i></div>' : '<span style="color:var(--mute)">مفيش تحضير مسجّل</span>') + '</div>' +
    '<h3>الإنجازات والجوائز</h3><div class="card">' + ((p.achievements || []).length ? '<ul>' + p.achievements.map(a => '<li>' + esc(a.title) + (a.date ? ' · ' + fmtDate(a.date) : '') + '</li>').join('') + '</ul>' : '<span style="color:var(--mute)">مفيش</span>') + '</div><button class="btn full" id="addA">+ إضافة إنجاز</button>' +
    '<h3>سجل الانتقال بين المجموعات</h3><div class="card">' + (hist.length ? hist.map(h => '<div>' + fmtDate(h.date) + ': ' + esc(h.from || 'بلا مجموعة') + ' ← ' + esc(h.to || 'بلا مجموعة') + '</div>').join('') : '<span style="color:var(--mute)">لا انتقالات</span>') + '</div>' +
    '<h3>ملاحظات إدارية</h3><div class="card">' + (p.notes ? esc(p.notes).replace(/\n/g, '<br>') : '<span style="color:var(--mute)">—</span>') + '</div>';
  return {
    html, title: 'ملف اللاعب', tab: 'players', mount: m => {
      m.querySelector('#pf').onclick = () => printPlayerFile(p.id);
      m.querySelector('#addC').onclick = () => cardForm(null, p.id); bindCards(m);
      m.querySelector('#addA').onclick = () => {
        modal('<h3>إنجاز / جائزة</h3>' + field('العنوان', inp('t', '')) + field('التاريخ', dateField('d', today(), new Date().getFullYear() - 10, new Date().getFullYear())) + '<div class="row" style="margin-top:12px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const t = val(mm, 't'); if (!t) return toast('اكتب العنوان'); const d = readDate(mm, 'd'); p.achievements = (p.achievements || []).concat([{ title: t, date: d || '' }]); await DB.put('players', p, 'إنجاز للاعب ' + p.name); render(); };
      };
    }
  };
};

SCREENS.pedit = async function (id) {
  const isNew = id === 'new'; const p = isNew ? { name: '', regNo: nextRegNo(), regStatus: 'جديد', joinDate: today(), achievements: [], history: [] } : DB.get('players', id);
  if (!p) return { html: '<div class="empty">اللاعب مش موجود</div>', title: 'لاعب' };
  const par = p.parentId ? DB.get('parents', p.parentId) : {}; const parents = DB.all('parents').sort((a, b) => sortAr(a.name, b.name));
  const html = '<h2>' + (isNew ? 'لاعب جديد' : 'تعديل: ' + esc(p.name)) + '</h2><div class="card plain">' +
    '<div id="ph" style="text-align:center"><img class="photo" id="phimg" ' + (p.photoId && DB.blobs[p.photoId] ? 'src="' + DB.blobs[p.photoId] + '"' : 'style="visibility:hidden"') + '><button class="btn sm" id="pick">' + (p.photoId ? 'تغيير الصورة' : 'إضافة صورة') + '</button> <button class="btn sm dng" id="rmph" ' + (p.photoId ? '' : 'hidden') + '>إزالة</button></div>' +
    field('الاسم الكامل', inp('name', p.name)) + field('تاريخ الميلاد', dateField('birth', p.birth, new Date().getFullYear() - 40, new Date().getFullYear())) +
    field('رقم التسجيل', inp('regNo', p.regNo, { num: 1 })) + field('هاتف اللاعب (عند الحاجة)', inp('phone', p.phone, { num: 1, mode: 'tel' })) +
    field('تاريخ الانضمام', dateField('join', p.joinDate, new Date().getFullYear() - 15, new Date().getFullYear() + 1)) +
    field('المجموعة التدريبية', selectHtml('groupId', DB.all('groups').map(g => [g.id, g.name]), p.groupId, 'بلا مجموعة')) +
    field('حالة التسجيل', selectHtml('regStatus', STATUS_REG, p.regStatus)) + '</div>' +
    '<h3>ولي الأمر</h3><div class="card plain">' + field('اختيار ولي أمر مسجّل', selectHtml('parentId', parents.map(x => [x.id, x.name + (x.phone ? ' (' + x.phone + ')' : '')]), p.parentId, 'ولي أمر جديد / غير مسجل')) +
    '<div id="pnew">' + field('اسم ولي الأمر', inp('pname', par.name)) + field('الصلة', inp('prel', par.relation, { ph: 'أب / أم / ...' })) + field('هاتف ولي الأمر', inp('pphone', par.phone, { num: 1, mode: 'tel' })) + field('واتساب (لو مختلف)', inp('pwa', par.whatsapp, { num: 1, mode: 'tel' })) + '</div></div>' +
    '<h3>ملاحظات إدارية</h3><div class="card plain"><textarea name="notes">' + esc(p.notes || '') + '</textarea></div>' +
    '<div class="row"><button class="btn red grow" id="save">حفظ</button><button class="btn grow" id="cancel">إلغاء</button></div>' + (isNew ? '' : '<button class="btn dng full" id="del">حذف اللاعب نهائيًا</button>');
  return {
    html, title: isNew ? 'لاعب جديد' : 'تعديل لاعب', tab: 'players', mount: m => {
      let photo = null, rm = false; const sel = m.querySelector('[name=parentId]');
      const syncPar = () => { const x = sel.value ? DB.get('parents', sel.value) : null; if (x) { m.querySelector('[name=pname]').value = x.name || ''; m.querySelector('[name=prel]').value = x.relation || ''; m.querySelector('[name=pphone]').value = nA(x.phone || ''); m.querySelector('[name=pwa]').value = nA(x.whatsapp || ''); } };
      sel.onchange = syncPar;
      m.querySelector('#pick').onclick = async () => { const d = await pickImage(420, 0.82); if (d) { photo = d; rm = false; const i = m.querySelector('#phimg'); i.src = d; i.style.visibility = 'visible'; m.querySelector('#rmph').hidden = false; } };
      m.querySelector('#rmph').onclick = () => { photo = null; rm = true; const i = m.querySelector('#phimg'); i.removeAttribute('src'); i.style.visibility = 'hidden'; m.querySelector('#rmph').hidden = true; };
      m.querySelector('#cancel').onclick = () => history.back();
      m.querySelector('#save').onclick = async () => {
        const name = val(m, 'name'); if (!name) return toast('اكتب اسم اللاعب');
        const birth = readDate(m, 'birth'); if (birth === null) return toast('تاريخ الميلاد مش صحيح'); if (birth && birth > today()) return toast('تاريخ الميلاد في المستقبل');
        const join = readDate(m, 'join'); if (join === null) return toast('تاريخ الانضمام مش صحيح');
        const regNo = toLat(val(m, 'regNo')); if (regNo && DB.all('players').some(x => x.id !== p.id && toLat(x.regNo) === regNo)) return toast('رقم التسجيل مستخدم مع لاعب تاني');
        const newGroup = val(m, 'groupId'); const oldGroup = p.groupId || '';
        if (!isNew && newGroup !== oldGroup) { p.history = (p.history || []).concat([{ date: today(), from: oldGroup ? (DB.get('groups', oldGroup) || {}).name : '', to: newGroup ? DB.get('groups', newGroup).name : '' }]); }
        else if (isNew && newGroup) { p.history = [{ date: today(), from: '', to: DB.get('groups', newGroup).name }]; }
        // ولي الأمر
        const pn = val(m, 'pname'), pphone = toLat(val(m, 'pphone'));
        let parentId = val(m, 'parentId');
        if (pn || pphone) {
          const pr = parentId ? DB.get('parents', parentId) : { name: '' };
          Object.assign(pr, { name: pn, relation: val(m, 'prel'), phone: pphone, whatsapp: toLat(val(m, 'pwa')) });
          const saved = await DB.put('parents', pr, (parentId ? 'تعديل ولي أمر: ' : 'إضافة ولي أمر: ') + pn); parentId = saved.id;
        } else parentId = '';
        Object.assign(p, { name, birth, regNo, phone: toLat(val(m, 'phone')), joinDate: join, groupId: newGroup, regStatus: val(m, 'regStatus'), parentId, notes: m.querySelector('[name=notes]').value.trim() });
        if (photo) { const bid = uid('b'); await DB.blobPut(bid, photo); if (p.photoId) await DB.blobDel(p.photoId); p.photoId = bid; }
        else if (rm && p.photoId) { await DB.blobDel(p.photoId); p.photoId = ''; }
        await DB.put('players', p, (isNew ? 'إضافة لاعب: ' : 'تعديل لاعب: ') + name);
        toast('اتحفظ'); go('/player/' + p.id);
      };
      const d = m.querySelector('#del'); if (d) d.onclick = async () => {
        if (!(await confirmBox('تمسح اللاعب «' + p.name + '» وكل كروته نهائيًا؟ مينفعش ترجّعه إلا من نسخة احتياطية.', 'مسح نهائي'))) return;
        for (const c of playerCards(p)) { if (c.imageId) await DB.blobDel(c.imageId); await DB.del('cards', c.id); }
        if (p.photoId) await DB.blobDel(p.photoId); await DB.del('players', p.id, 'حذف لاعب: ' + p.name); toast('اتمسح'); go('/players');
      };
    }
  };
};

// ---------- الكروت ----------
function cardItem(c) {
  const t = DB.get('cardTypes', c.typeId), st = cardState(c);
  return '<div class="item" data-card="' + c.id + '"><div class="tx"><b>' + esc(t ? t.name : 'كارت') + '</b><small>' + (c.receivedDate ? 'استلام: ' + fmtDate(c.receivedDate) + (c.receivedBy ? ' (' + esc(c.receivedBy) + ')' : '') : 'مطلوب منذ ' + fmtDate(c.requestedDate)) + (c.deliveredDate ? ' · تسليم: ' + fmtDate(c.deliveredDate) : '') + '</small></div>' +
    st.map(s => '<span class="chip red">' + s + '</span>').join('') + '<span class="chip ' + (c.status === 'مسلّم' ? 'ink' : c.status === 'مطلوب' ? 'red' : 'out') + '">' + c.status + '</span></div>';
}
function bindCards(m) { m.querySelectorAll('[data-card]').forEach(e => e.onclick = () => cardForm(e.getAttribute('data-card'))); }
function cardForm(id, playerId) {
  const x = id ? DB.get('cards', id) : { playerId, typeId: (DB.all('cardTypes')[0] || {}).id, status: 'مطلوب', requestedDate: today() };
  const types = DB.all('cardTypes');
  const thisYear = new Date().getFullYear();
  modal('<h3>' + (id ? 'كارت: ' : 'تسجيل كارت: ') + esc(pName(x.playerId)) + '</h3>' + field('نوع الكارت / المستند', selectHtml('typeId', types.map(t => [t.id, t.name]), x.typeId)) +
    field('الحالة', selectHtml('status', CARD_STAT, x.status)) + field('تاريخ الطلب', dateField('req', x.requestedDate, thisYear - 3, thisYear + 1)) +
    field('تاريخ الاستلام', dateField('rec', x.receivedDate, thisYear - 3, thisYear + 1)) + field('اسم من استلمه', inp('by', x.receivedBy)) +
    field('تاريخ التسليم للاعب/ولي الأمر', dateField('del', x.deliveredDate, thisYear - 3, thisYear + 1)) + field('سُلّم إلى', inp('to', x.deliveredTo)) +
    field('تاريخ انتهاء الصلاحية (لو فيه)', dateField('exp', x.expiry, thisYear - 1, thisYear + 10), 'التنبيه بيظهر قبل الانتهاء بالأيام المحددة في الإعدادات') +
    field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') +
    '<div style="text-align:center;margin-top:8px">' + (x.imageId && DB.blobs[x.imageId] ? '<img id="cimg" src="' + DB.blobs[x.imageId] + '" style="max-width:100%;border-radius:12px;border:2px solid var(--line)">' : '<img id="cimg" hidden style="max-width:100%;border-radius:12px;border:2px solid var(--line)">') + '<div><button class="btn sm" id="pick">' + (x.imageId ? 'تغيير الصورة' : 'إرفاق صورة الكارت') + '</button> <button class="btn sm dng" id="rmi" ' + (x.imageId ? '' : 'hidden') + '>إزالة</button></div></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); let img = null, rmi = false; $('#no').onclick = closeModal;
  $('#pick').onclick = async () => { const d = await pickImage(1100, 0.78); if (d) { img = d; rmi = false; const i = $('#cimg'); i.src = d; i.hidden = false; $('#rmi').hidden = false; } };
  $('#rmi').onclick = () => { img = null; rmi = true; $('#cimg').hidden = true; $('#rmi').hidden = true; };
  $('#ok').onclick = async () => {
    const dates = {}; for (const [k, f] of [['requestedDate', 'req'], ['receivedDate', 'rec'], ['deliveredDate', 'del'], ['expiry', 'exp']]) { const v = readDate(m, f); if (v === null) return toast('أحد التواريخ مش صحيح'); dates[k] = v; }
    const status = val(m, 'status');
    if (status !== 'مطلوب' && !dates.receivedDate) dates.receivedDate = today();
    if (status === 'مسلّم' && !dates.deliveredDate) dates.deliveredDate = today();
    if (status === 'مطلوب') { dates.receivedDate = ''; dates.deliveredDate = ''; }
    Object.assign(x, dates, { typeId: val(m, 'typeId'), status, receivedBy: val(m, 'by'), deliveredTo: val(m, 'to'), notes: m.querySelector('[name=notes]').value.trim() });
    if (img) { const b = uid('b'); await DB.blobPut(b, img); if (x.imageId) await DB.blobDel(x.imageId); x.imageId = b; } else if (rmi && x.imageId) { await DB.blobDel(x.imageId); x.imageId = ''; }
    const t = DB.get('cardTypes', x.typeId);
    await DB.put('cards', x, (id ? 'تعديل: ' : 'تسجيل: ') + (t ? t.name : '') + ' للاعب ' + pName(x.playerId)); closeModal(); render();
  };
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح الكارت ده؟', 'مسح')) { if (x.imageId) await DB.blobDel(x.imageId); await DB.del('cards', id, 'حذف كارت للاعب ' + pName(x.playerId)); render(); } };
}
// صفوف المتابعة: كل لاعب × كل نوع كارت مطلوب + أي كارت مسجل
function cardRows() {
  const rows = []; const types = DB.all('cardTypes');
  activePlayers().forEach(p => {
    const cs = playerCards(p);
    cs.forEach(c => rows.push({ p, c, t: DB.get('cardTypes', c.typeId), state: cardState(c) }));
    types.filter(t => t.required && !cs.some(c => c.typeId === t.id)).forEach(t => rows.push({ p, c: null, t, state: ['لم يُطلب بعد'] }));
  });
  return rows;
}
SCREENS.cards = async function () {
  const types = DB.all('cardTypes');
  const html = '<div class="row"><h2 class="grow" style="margin:0">الكروت والتسجيلات</h2><button class="btn red" id="addC">+ تسجيل كارت</button></div>' +
    '<div class="row"><div class="grow">' + selectHtml('ft', types.map(t => [t.id, t.name]), '', 'كل الأنواع') + '</div><div class="grow">' + selectHtml('fz', ['ناقص / لم يُطلب', 'مطلوب', 'مستلم', 'مسلّم', 'متأخر / يحتاج تجديد'], '', 'كل الحالات') + '</div></div>' +
    '<div class="row"><div class="grow">' + selectHtml('fg', DB.all('groups').map(g => [g.id, g.name]), '', 'كل المجموعات') + '</div><button class="btn" id="prt">طباعة جدول المتابعة</button></div>' +
    '<div id="cnt" style="color:var(--mute);margin-bottom:8px"></div><div id="clist" class="list"></div>';
  return {
    html, title: 'الكروت', mount: m => {
      const draw = () => {
        const ft = val(m, 'ft'), fz = val(m, 'fz'), fg = val(m, 'fg');
        const rows = cardRows().filter(r => (!ft || (r.t && r.t.id === ft)) && (!fg || r.p.groupId === fg) && (!fz || (fz === 'ناقص / لم يُطلب' ? !r.c : fz === 'متأخر / يحتاج تجديد' ? (r.c && r.state.length) : (r.c && r.c.status === fz))))
          .sort((a, b) => sortAr(a.p.name, b.p.name));
        m.querySelector('#cnt').textContent = rows.length + ' سجل';
        m.querySelector('#clist').innerHTML = rows.length ? rows.map(r => '<div class="item" ' + (r.c ? 'data-card="' + r.c.id + '"' : 'data-miss="' + r.p.id + '|' + (r.t ? r.t.id : '') + '"') + '>' + avatar(r.p) + '<div class="tx"><b>' + esc(r.p.name) + '</b><small>' + esc(r.t ? r.t.name : '') + (r.c && r.c.receivedDate ? ' · استلام ' + fmtDate(r.c.receivedDate) : '') + '</small></div>' +
          r.state.map(s => '<span class="chip red">' + s + '</span>').join('') + (r.c ? '<span class="chip ' + (r.c.status === 'مسلّم' ? 'ink' : r.c.status === 'مطلوب' ? 'red' : 'out') + '">' + r.c.status + '</span>' : '') + '</div>').join('') : '';
        arabize(m.querySelector('#clist')); arabize(m.querySelector('#cnt')); bindCards(m);
        m.querySelectorAll('[data-miss]').forEach(e => e.onclick = () => { const [pid, tid] = e.getAttribute('data-miss').split('|'); cardForm(null, pid); $('[name=typeId]').value = tid; });
      };
      m.querySelectorAll('select').forEach(s => s.onchange = draw); draw();
      m.querySelector('#addC').onclick = () => {
        const ps = activePlayers().sort((a, b) => sortAr(a.name, b.name)); if (!ps.length) return toast('أضف لاعبين الأول');
        modal('<h3>اختر اللاعب</h3>' + selectHtml('pp', ps.map(p => [p.id, p.name]), '') + '<div class="row" style="margin-top:12px"><button class="btn red grow" id="ok">التالي</button><button class="btn" id="no">إلغاء</button></div>');
        $('#no').onclick = closeModal; $('#ok').onclick = () => { const pid = val($('#modal'), 'pp'); closeModal(); cardForm(null, pid); };
      };
      m.querySelector('#prt').onclick = () => printOptions('cards', { groupId: val(m, 'fg'), typeId: val(m, 'ft') });
    }
  };
};

// ---------- الحضور ----------
SCREENS.attendance = async function (gid, date) {
  const groups = DB.all('groups'); date = date || today(); gid = gid || (groups[0] && groups[0].id) || '';
  if (!groups.length) return { html: '<h2>الحضور</h2><div class="empty">هنا تُسجَّل مشاركة كل لاعب في التمرين: حاضر أو غائب أو بعذر، ثم يُحفظ الكشف ويُطبع.</div><div class="empty">لازم تضيف مجموعة تدريب الأول (المزيد ← المجموعات والمدربين).</div><button class="btn red full" data-go="/groups">المجموعات</button>', title: 'الحضور' };
  const g = DB.get('groups', gid) || groups[0]; gid = g.id;
  const ps = DB.all('players').filter(p => p.groupId === gid && p.regStatus !== 'منسحب').sort((a, b) => sortAr(a.name, b.name));
  const rec = DB.all('attendance').find(a => a.groupId === gid && a.date === date) || { groupId: gid, date, marks: {} };
  const html = '<h2>تحضير اليوم</h2><div class="row"><div class="grow">' + selectHtml('g', groups.map(x => [x.id, x.name]), gid) + '</div></div>' + field('التاريخ', dateField('dt', date, new Date().getFullYear() - 2, new Date().getFullYear() + 1)) +
    '<div class="row" style="margin-top:10px"><button class="btn sm" id="allp">الكل حاضر</button><span class="grow"></span><span id="sum" class="chip out"></span></div><div class="list" id="al">' + (ps.length ? ps.map(p => '<div class="item" data-p="' + p.id + '">' + avatar(p) + '<div class="tx"><b>' + esc(p.name) + '</b></div><div class="att" style="min-width:190px"><button data-v="ح">حاضر</button><button data-v="ع">بعذر</button><button data-v="غ" class="a">غائب</button></div></div>').join('') : '') + '</div>' +
    (ps.length ? '<div class="row"><button class="btn red grow" id="save">حفظ التحضير</button><button class="btn grow" id="prt">طباعة كشف الحضور</button></div>' : '');
  return {
    html, title: 'الحضور', mount: m => {
      const marks = Object.assign({}, rec.marks);
      const paint = () => { m.querySelectorAll('[data-p]').forEach(r => { const v = marks[r.getAttribute('data-p')]; r.querySelectorAll('button').forEach(b => { const on = b.getAttribute('data-v') === v; b.classList.toggle('on', on); b.classList.toggle('a', b.getAttribute('data-v') === 'غ'); }); });
        const c = { ح: 0, غ: 0, ع: 0 }; Object.values(marks).forEach(v => c[v]++); const s = m.querySelector('#sum'); if (s) { s.textContent = 'حاضر ' + c.ح + ' · غائب ' + c.غ + ' · بعذر ' + c.ع + ' · لم يُحضَّر ' + (ps.length - c.ح - c.غ - c.ع); arabize(s); } };
      m.querySelectorAll('[data-p] button').forEach(b => b.onclick = () => { const pid = b.closest('[data-p]').getAttribute('data-p'); marks[pid] = marks[pid] === b.getAttribute('data-v') ? undefined : b.getAttribute('data-v'); if (!marks[pid]) delete marks[pid]; paint(); });
      const reload = () => { const d = readDate(m, 'dt'); if (d) go('/attendance/' + val(m, 'g') + '/' + d); };
      m.querySelector('[name=g]').onchange = reload; m.querySelectorAll('[data-date] select').forEach(s => s.onchange = reload);
      const ap = m.querySelector('#allp'); if (ap) ap.onclick = () => { ps.forEach(p => marks[p.id] = 'ح'); paint(); };
      const sv = m.querySelector('#save'); if (sv) sv.onclick = async () => { rec.marks = marks; await DB.put('attendance', rec, 'تحضير ' + g.name + ' - ' + fmtDate(date)); toast('اتحفظ التحضير'); };
      const pr = m.querySelector('#prt'); if (pr) pr.onclick = () => printOptions('attendance', { groupId: gid, date });
      paint();
    }
  };
};

// ---------- المزيد ----------
SCREENS.more = async function () {
  const items = [['/profile', 'ملف الأكاديمية والشعار'], ['/academies', 'الأكاديميات'], ['/parents', 'أولياء الأمور'], ['/complaints', 'الشكاوى والاستفسارات'], ['/replies', 'مكتبة الردود'], ['/parentguide', 'دليل التعامل مع ولي الأمر'], ['/matches', 'المباريات'], ['/tours', 'البطولات والفعاليات'], ['/finance', 'المالية'], ['/inst', 'المؤسسة الأم'], ['/schedule', 'جدول التدريب'], ['/agenda', 'الأجندة'], ['/library', 'الدفاتر والنماذج'], ['/school', 'المدرسة الإدارية'], ['/sim', 'محاكي المواقف'], ['/demo', 'بيانات تجريبية'], ['/groups', 'المجموعات والمدربين'], ['/tasks', 'المهام'], ['/print', 'الطباعة والتقارير'], ['/cardtypes', 'أنواع الكروت'], ['/backup', 'النسخ الاحتياطي والاستعادة'], ['/log', 'سجل العمليات'], ['/users', 'المستخدمين والصلاحيات'], ['/settings', 'الإعدادات'], ['/about', 'عن التطبيق']];
  return { html: '<h2>المزيد</h2><div class="list">' + items.map(i => '<a class="item" data-go="' + i[0] + '"><div class="tx"><b>' + i[1] + '</b></div><span>‹</span></a>').join('') + '</div>', title: 'المزيد' };
};

SCREENS.groups = async function () {
  const gs = DB.all('groups').sort((a, b) => sortAr(a.name, b.name)), cs = DB.all('coaches').sort((a, b) => sortAr(a.name, b.name));
  const html = '<div class="row"><h2 class="grow" style="margin:0">المجموعات</h2><button class="btn red" id="addG">+ مجموعة</button></div><div class="list">' +
    (gs.length ? gs.map(g => { const n = DB.all('players').filter(p => p.groupId === g.id && p.regStatus !== 'منسحب').length; const c = g.coachId ? DB.get('coaches', g.coachId) : null; return '<div class="item" data-g="' + g.id + '"><div class="tx"><b>' + esc(g.name) + '</b><small>' + (c ? esc(c.name) : 'بلا مدرب') + (g.days ? ' · ' + esc(g.days) : '') + '</small></div><span class="chip out">' + n + ' لاعب</span></div>'; }).join('') : '') + '</div>' +
    '<div class="row"><h2 class="grow" style="margin:12px 0 0">المدربين</h2><button class="btn red" id="addC">+ مدرب</button></div><div class="list">' +
    (cs.length ? cs.map(c => '<div class="item" data-c="' + c.id + '"><div class="tx"><b>' + esc(c.name) + '</b><small>' + esc(c.specialty || '') + (c.phone ? ' · ' + esc(c.phone) : '') + '</small></div></div>').join('') : '') + '</div>';
  return {
    html, title: 'المجموعات والمدربين', mount: m => {
      const gForm = id => {
        const x = id ? DB.get('groups', id) : { name: '' };
        modal('<h3>' + (id ? 'تعديل مجموعة' : 'مجموعة جديدة') + '</h3>' + field('اسم المجموعة', inp('name', x.name, { ph: 'مثال: مواليد 2015' })) + field('المدرب', selectHtml('coachId', DB.all('coaches').map(c => [c.id, c.name]), x.coachId, 'بلا مدرب')) + field('أيام ومواعيد التدريب', inp('days', x.days, { ph: 'مثال: السبت والثلاثاء 5 م' })) +
          '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const n = val(mm, 'name'); if (!n) return toast('اكتب اسم المجموعة'); Object.assign(x, { name: n, coachId: val(mm, 'coachId'), days: val(mm, 'days') }); await DB.put('groups', x, (id ? 'تعديل مجموعة: ' : 'إضافة مجموعة: ') + n); render(); };
        if (id) $('#del').onclick = async () => { const cnt = DB.all('players').filter(p => p.groupId === id).length; if (await confirmBox('تمسح المجموعة «' + x.name + '»؟' + (cnt ? ' فيها ' + cnt + ' لاعب هيبقوا بلا مجموعة.' : ''), 'مسح')) { for (const p of DB.all('players').filter(p => p.groupId === id)) { p.groupId = ''; await DB.put('players', p); } await DB.del('groups', id, 'حذف مجموعة: ' + x.name); render(); } };
      };
      const cForm = id => {
        const x = id ? DB.get('coaches', id) : { name: '' };
        modal('<h3>' + (id ? 'تعديل مدرب' : 'مدرب جديد') + '</h3>' + field('الاسم', inp('name', x.name)) + field('التخصص', inp('specialty', x.specialty, { ph: 'مثال: مدرب ناشئين / حراس' })) + field('الهاتف', inp('phone', x.phone, { num: 1, mode: 'tel' })) +
          '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const n = val(mm, 'name'); if (!n) return toast('اكتب اسم المدرب'); Object.assign(x, { name: n, specialty: val(mm, 'specialty'), phone: toLat(val(mm, 'phone')) }); await DB.put('coaches', x, (id ? 'تعديل مدرب: ' : 'إضافة مدرب: ') + n); render(); };
        if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح المدرب «' + x.name + '»؟', 'مسح')) { for (const g of DB.all('groups').filter(g => g.coachId === id)) { g.coachId = ''; await DB.put('groups', g); } await DB.del('coaches', id, 'حذف مدرب: ' + x.name); render(); } };
      };
      m.querySelector('#addG').onclick = () => gForm(); m.querySelector('#addC').onclick = () => cForm();
      m.querySelectorAll('[data-g]').forEach(e => e.onclick = () => gForm(e.getAttribute('data-g'))); m.querySelectorAll('[data-c]').forEach(e => e.onclick = () => go('/coach/' + e.getAttribute('data-c')));
    }
  };
};

SCREENS.cardtypes = async function () {
  const ts = DB.all('cardTypes');
  return {
    html: '<div class="row"><h2 class="grow" style="margin:0">أنواع الكروت والمستندات</h2><button class="btn red" id="add">+ نوع</button></div><p>النوع «مطلوب» معناه إن ملف اللاعب يبقى ناقص لحد ما يتسجّل ويُستلم.</p><div class="list">' +
      ts.map(t => '<div class="item" data-t="' + t.id + '"><div class="tx"><b>' + esc(t.name) + '</b></div><span class="chip ' + (t.required ? 'red' : 'out') + '">' + (t.required ? 'مطلوب' : 'اختياري') + '</span></div>').join('') + '</div>', title: 'أنواع الكروت', mount: m => {
        const form = id => {
          const x = id ? DB.get('cardTypes', id) : { name: '', required: false };
          modal('<h3>' + (id ? 'تعديل نوع' : 'نوع جديد') + '</h3>' + field('الاسم', inp('name', x.name)) + field('مطلوب لاكتمال الملف؟', selectHtml('req', [['1', 'نعم، مطلوب'], ['0', 'لا، اختياري']], x.required ? '1' : '0')) +
            '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
          const mm = $('#modal'); $('#no').onclick = closeModal;
          $('#ok').onclick = async () => { const n = val(mm, 'name'); if (!n) return toast('اكتب الاسم'); Object.assign(x, { name: n, required: val(mm, 'req') === '1' }); await DB.put('cardTypes', x, 'نوع كارت: ' + n); render(); };
          if (id) $('#del').onclick = async () => { const used = DB.all('cards').filter(c => c.typeId === id).length; if (used) return toast('مستخدم في ' + nA(used) + ' كارت، مينفعش يتمسح'); if (await confirmBox('تمسح النوع؟', 'مسح')) { await DB.del('cardTypes', id, 'حذف نوع كارت: ' + x.name); render(); } };
        };
        m.querySelector('#add').onclick = () => form(); m.querySelectorAll('[data-t]').forEach(e => e.onclick = () => form(e.getAttribute('data-t')));
      }
  };
};

const STORE_AR = { players: 'لاعبين', parents: 'أولياء أمور', groups: 'مجموعات', coaches: 'مدربين', cards: 'كروت', cardTypes: 'أنواع كروت', attendance: 'حضور', tasks: 'مهام', matches: 'مباريات', tours: 'بطولات', charges: 'مستحقات', payments: 'مدفوعات', expenses: 'مصروفات', inst: 'المؤسسة الأم', sessions: 'جدول التدريب', notes: 'ملاحظات اليوم', forms: 'نماذج', evals: 'تقييمات', complaints: 'شكاوى', contacts: 'سجل التواصل', replies: 'ردود جاهزة', users: 'مستخدمين', coachLogs: 'سجل المدربين', sim: 'محاكي المواقف', audit: 'السجل', meta: 'إعدادات' };
const FIELD_AR = { name: 'الاسم', birth: 'الميلاد', phone: 'الهاتف', groupId: 'المجموعة', coachId: 'المدرب', regStatus: 'حالة التسجيل', status: 'الحالة', notes: 'ملاحظات', regNo: 'رقم التسجيل', joinDate: 'الانضمام', photoId: 'الصورة', parentId: 'ولي الأمر', receivedDate: 'الاستلام', deliveredDate: 'التسليم', specialty: 'التخصص', days: 'المواعيد', required: 'مطلوب' };
SCREENS.log = async function () {
  const a = DB.all('audit').sort((x, y) => y.ts - x.ts).slice(0, 300);
  return { html: '<h2>سجل العمليات</h2><p>آخر ' + a.length + ' عملية. السجل بيتسجل تلقائيًا وملوش مسح.</p><div class="list">' + (a.length ? a.map(e => '<div class="item"><div class="tx"><b>' + esc(e.act) + '</b><small>' + fmtTs(e.ts) + ' · ' + esc(e.user) + '</small>' + (e.changes || []).map(c => '<small>' + esc(FIELD_AR[c.k] || c.k) + ': <s>' + esc(c.old || '—') + '</s> إلى ' + esc(c.new || '—') + '</small>').join('') + '</div></div>').join('') : '') + '</div>', title: 'سجل العمليات' };
};

SCREENS.settings = async function () {
  const s = settings();
  return {
    html: '<h2>الإعدادات</h2><div class="card plain">' + field('اسم الأكاديمية', inp('acad', s.academy)) + field('اسمك (في سجل العمليات)', inp('me', DB.setting('me', ''))) +
      field('الكارت يعتبر «متأخر» بعد كام يوم من الطلب', inp('od', s.overdue, { num: 1 })) + field('التنبيه بتجديد الكارت قبل الانتهاء بكام يوم', inp('rw', s.renewWarn, { num: 1 })) + '<button class="btn red full" id="ok" style="margin-top:14px">حفظ</button></div>',
    title: 'الإعدادات', mount: m => {
      m.querySelector('#ok').onclick = async () => {
        const a = val(m, 'acad'); if (!a) return toast('اسم الأكاديمية مطلوب');
        const od = parseInt(toLat(val(m, 'od'))), rw = parseInt(toLat(val(m, 'rw'))); if (!(od > 0) || !(rw > 0)) return toast('اكتب أيام صحيحة');
        await DB.setSetting('academy', a, 'تعديل الإعدادات'); await DB.setSetting('me', val(m, 'me') || 'المدير'); await DB.setSetting('overdueDays', od); await DB.setSetting('renewWarn', rw); DB.user = DB.setting('me', 'المدير'); toast('اتحفظ'); go('/more');
      };
    }
  };
};

SCREENS.backup = async function () {
  const last = DB.setting('lastBackup', 0);
  return {
    html: '<h2>النسخ الاحتياطي</h2><div class="card plain"><p>النسخة بتشمل كل اللاعبين والكروت والصور والإعدادات وسجل العمليات في ملف واحد (JSON). آخر نسخة: <b>' + (last ? fmtTs(last) : 'لسه ما اتعملتش') + '</b></p><button class="btn red full" id="ex">إنشاء نسخة احتياطية الآن</button></div>' +
      '<div class="card plain"><h3 style="margin-top:0">النسخ التلقائية اليومية</h3><p>التطبيق بياخد نسخة كل يوم أول ما تفتحه ويحتفظ بآخر 3. دي جوه الجهاز نفسه، يعني بتحميك من غلطة مسح بيانات مش من ضياع الجهاز. صدّر نسخة وخزّنها برا الجهاز.</p>' + (DB.autoList().length ? DB.autoList().map(a => '<div class="item"><div class="tx"><b>' + fmtTs(a.ts) + '</b></div><button class="btn" data-auto="' + a.id + '">استرجاع</button></div>').join('') : '<p>لسه ما اتعملتش نسخة تلقائية.</p>') + '</div>' +
      '<div class="card plain"><h3 style="margin-top:0">استعادة من نسخة</h3><p>الاستعادة <b>بتمسح كل البيانات الحالية</b> وتحط محلها محتوى النسخة.</p><button class="btn full" id="im">اختيار ملف النسخة</button></div>' +
      '<div class="card plain"><h3 style="margin-top:0">تصدير بيانات اللاعبين (CSV)</h3><p>ملف بيفتح في Excel.</p><button class="btn full" id="csv">تصدير CSV</button></div>',
    title: 'النسخ الاحتياطي', mount: m => {
      m.querySelector('#ex').onclick = async () => {
        try { const j = await DB.exportAll(); const bytes = new TextEncoder().encode(JSON.stringify(j)); const name = 'نسخة-الأكاديمية-' + today() + '.json'; const r = await saveFile(name, bytes, 'application/json'); await DB.setSetting('lastBackup', Date.now(), 'نسخة احتياطية'); savedBox(name, r, 'application/json'); }
        catch (e) { toast('فشل: ' + (e.message || e)); }
      };
      m.querySelector('#im').onclick = () => {
        const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
        i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const j = JSON.parse(await f.text()); if (!j || j.app !== 'academy-manager') throw new Error('الملف مش نسخة احتياطية من التطبيق ده'); const n = (j.stores.players || []).length; if (!(await confirmBox('هتتمسح البيانات الحالية ويتحط محلها ' + nA(n) + ' لاعب من النسخة. متأكد؟', 'استعادة'))) return; await DB.importAll(j); toast('تمت الاستعادة'); go('/home'); } catch (e) { toast('فشل: ' + (e.message || e)); } };
        i.click();
      };
      m.querySelectorAll('[data-auto]').forEach(b => b.onclick = async () => { const a = DB.get('meta', b.getAttribute('data-auto')); if (!a) return; const j = JSON.parse(a.json); if (!(await confirmBox('هتتمسح البيانات الحالية ويتحط محلها نسخة ' + fmtTs(a.ts) + ' (' + nA((j.stores.players || []).length) + ' لاعب). متأكد؟', 'استرجاع'))) return; try { await DB.importAll(j); toast('تم الاسترجاع'); go('/home'); } catch (e) { toast('فشل: ' + (e.message || e)); } });
      m.querySelector('#csv').onclick = async () => {
        const rows = [['رقم التسجيل', 'الاسم', 'تاريخ الميلاد', 'الفئة', 'المجموعة', 'المدرب', 'ولي الأمر', 'هاتف ولي الأمر', 'حالة التسجيل', 'تاريخ الانضمام']];
        DB.all('players').sort((a, b) => sortAr(a.name, b.name)).forEach(p => { const g = groupOf(p), c = coachOf(p), pr = p.parentId ? DB.get('parents', p.parentId) : null; rows.push([p.regNo, p.name, p.birth, categoryOf(p), g ? g.name : '', c ? c.name : '', pr ? pr.name : '', pr ? pr.phone : '', p.regStatus, p.joinDate]); });
        const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\r\n');
        try { const name = 'اللاعبين-' + today() + '.csv'; const r = await saveFile(name, new TextEncoder().encode(csv), 'text/csv'); savedBox(name, r, 'text/csv'); } catch (e) { toast('فشل: ' + (e.message || e)); }
      };
    }
  };
};

SCREENS.print = async function () {
  const items = [['players', 'كشف اللاعبين'], ['cards', 'جدول متابعة الكروت (بالتوقيع)'], ['attendance', 'كشف حضور فاضي للمجموعة (للتعبئة بالقلم)']];
  const more = [['/agenda/daily/' + today(), 'الأجندة اليومية والأسبوعية والشهرية'], ['/library', '15 دفتر جاهز و22 نموذج'], ['/matches', 'كشوف المباريات وتقاريرها'], ['/finance', 'مصروفات الفريق وكشف الشهر'], ['/inst', 'الخطابات وتقرير الأداء']];
  return {
    html: '<h2>الطباعة والتقارير</h2><p>كل تقرير بيطلع PDF عربي حقيقي بمقاسات A4 وA5 وA3 واتجاه وهوامش تختارها. ملف اللاعب بيتطبع من صفحة اللاعب.</p>' +
      '<div class="list">' + items.map(i => '<div class="item" data-pr="' + i[0] + '"><div class="tx"><b>' + i[1] + '</b></div><span>‹</span></div>').join('') + '</div>' +
      '<h3>باقي المطبوعات</h3><div class="list">' + more.map(i => '<a class="item" data-go="' + i[0] + '"><div class="tx"><b>' + i[1] + '</b></div><span>‹</span></a>').join('') + '</div>',
    title: 'الطباعة', tab: 'more', mount: m => m.querySelectorAll('[data-pr]').forEach(e => e.onclick = () => printOptions(e.getAttribute('data-pr'), {}))
  };
};

// ---------- عن التطبيق ----------
SCREENS.about = async function () {
  const ps = DB.all('players').length, gs = DB.all('groups').length, cs = DB.all('coaches').length, ct = DB.all('cardTypes').length, cards = DB.all('cards').length, au = DB.all('audit').length;
  const ms = DB.all('matches').length, ts = DB.all('tours').length, chg = DB.all('charges').length, pay = DB.all('payments').length, ins = DB.all('inst').length, ses = DB.all('sessions').length, frm = DB.all('forms').length;
  const sec = (n, t, b) => '<div class="card plain sec"><h3 style="margin-top:0"><span class="chip red">' + n + '</span> ' + t + '</h3>' + b + '</div>';
  const html = '<h2>عن التطبيق</h2>' +
    sec(1, 'التطبيق ده إيه', '<p>«إدارة الأكاديمية» دفتر إدارة لأكاديمية كرة قدم: لاعبين، كروت وتسجيلات، حضور، مجموعات ومدربين، مهام، وطباعة PDF عربي. بيشتغل كله على الجهاز من غير نت. الإصدار ' + VERSION + ' هو المرحلة الأولى من مشروع أكبر.</p>') +
    sec(2, 'الفايدة', '<ul><li>تفتح الصبح تعرف الناقص: كروت لسه ما اتسلمتش، لاعبين ملفاتهم ناقصة، مهام متأخرة.</li><li>تسجّل الحضور بضغطة وتطبع الكشوف.</li><li>كل تعديل بيتسجل في سجل عمليات.</li></ul>') +
    sec(3, 'هيوصّلك لإيه', '<p>إدارة يومية منظمة للأكاديمية بدل الورق والواتساب: اللاعبين والكروت والحضور، المباريات وكشوفها، البطولات والترتيب، المستحقات والإيصالات، والتعامل مع المؤسسة الأم. الأجندة والدفاتر والمدرسة الإدارية في مرحلة لاحقة.</p>') +
    sec(4, 'لمين', '<p>مدير أو مسؤول أكاديمية صغيرة أو متوسطة بيشتغل على جهاز واحد.</p>') +
    sec(5, 'إيه اللي جواه (أرقام حقيقية من بياناتك دلوقتي)', '<div class="grid"><div class="stat"><b>' + ps + '</b><span>لاعب</span></div><div class="stat"><b>' + gs + '</b><span>مجموعة</span></div><div class="stat"><b>' + cs + '</b><span>مدرب</span></div><div class="stat"><b>' + ct + '</b><span>نوع كارت</span></div><div class="stat"><b>' + cards + '</b><span>كارت مسجّل</span></div><div class="stat"><b>' + au + '</b><span>عملية في السجل</span></div><div class="stat"><b>' + ms + '</b><span>مباراة</span></div><div class="stat"><b>' + ts + '</b><span>بطولة أو فعالية</span></div><div class="stat"><b>' + chg + '</b><span>مستحق مالي</span></div><div class="stat"><b>' + pay + '</b><span>إيصال دفع</span></div><div class="stat"><b>' + ins + '</b><span>بند مؤسسة</span></div><div class="stat"><b>' + ses + '</b><span>حصة في الجدول</span></div><div class="stat"><b>' + frm + '</b><span>نموذج متعبّى</span></div></div><p>الشاشات: الرئيسية، اللاعبين وملف اللاعب والتقييم الفني، الكروت، الحضور، أولياء الأمور، الشكاوى، مكتبة الردود، دليل التعامل مع ولي الأمر، المباريات وكشف المباراة وتقريرها، البطولات والترتيب والهدافين، المالية والمستحقات والإيصالات والمصروفات وكشف الحساب، المؤسسة الأم والخطابات، جدول التدريب وكشف التعارض، الأجندة اليومية والأسبوعية والشهرية والسنوية، 15 دفتر جاهز و22 نموذج، المدرسة الإدارية 12 وحدة، محاكي المواقف 12 موقف، البيانات التجريبية، المجموعات والمدربين، المهام، الطباعة، النسخ الاحتياطي، الأكاديميات، ملف الأكاديمية، المستخدمين، الإعدادات، السجل.</p>') +
    sec(6, 'إزاي تستخدمه خطوة خطوة', '<ol><li>من «المزيد ← المجموعات والمدربين» أضف المجموعات (مثلًا مواليد 2015) والمدربين.</li><li>من «اللاعبين» أضف كل لاعب ببياناته وولي أمره وصورته.</li><li>من «الكروت» سجّل الكروت المطلوبة وبعدها الاستلام والتسليم.</li><li>من «الحضور» اختار المجموعة واليوم وسجّل.</li><li>من «الطباعة» اطلع كشف أو جدول PDF.</li><li>اعمل نسخة احتياطية كل أسبوع من «المزيد ← النسخ الاحتياطي».</li></ol>') +
    sec(7, 'حدوده بصراحة', '<ul><li>القسم الوحيد المؤجل باتفاق هو <b>الذكاء الاصطناعي</b>: محتاج خدمة خارجية، وبيخرج بيانات الأطفال بره الجهاز، فمش موجود خالص (ولا زرار ولا صفحة). الردود الجاهزة بتتنسخ وانت اللي بتبعتها (التطبيق مبيبعتش رسائل).</li><li>المالية <b>تسجيل فقط</b>: مستحقات ومدفوعات ومصروفات وإيصالات. مفيش أي دفع إلكتروني ولا ربط بحساب بنك، والإيصال مستند داخلي مش إقرار ضريبي.</li><li>صور المباريات وصور اللاعبين بتتخزن جوه التطبيق على الجهاز، ومش بتترفع لأي مكان.</li><li>مفيش إشعارات أو تنبيهات بتوصل بره التطبيق؛ التنبيهات بتظهر جوه الشاشة الرئيسية بس.</li><li>البيانات على الجهاز ده بس. لو الجهاز اتفقد أو اتمسح التطبيق من غير نسخة احتياطية، البيانات بتروح.</li><li>الصلاحيات وكلمات السر تنظيمية على الجهاز مش حماية بنكية: بيانات التطبيق مش مشفرة، وكلمة سر المدير لو اتنسيت مفيش استرجاع ليها غير مسح بيانات التطبيق واستعادة نسخة احتياطية. متسجّلش بيانات أطفال حقيقية إلا على جهاز بتحميه.</li><li>النص المنسوخ من ملفات PDF العربية ممكن يطلع بترتيب معكوس في بعض القرّاء. الطباعة والعرض سليمين.</li><li>مفيش دفع إلكتروني ولا اعتماد رسمي لأي شهادة.</li></ul>') +
    sec(8, 'المصادر والإصدار', '<p>الإصدار ' + VERSION + ' (رقم النسخة الداخلي 1). الخط: Cairo (رخصة SIL OFL 1.1). مكتبة إنشاء PDF: pdf-lib (MIT) مع fontkit (MIT). المحتوى كله من تصميم التطبيق، ومفيش محتوى تعليمي في الإصدار ده.</p>');
  return { html, title: 'عن التطبيق', tab: 'more' };
};
