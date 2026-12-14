/* البطولات والفعاليات: جدول مباريات، ترتيب، هدافين، جوائز، مهام وميزانية */
const T_KINDS = ['داخلية', 'خارجية', 'مهرجان رياضي', 'اختبار وتقييم', 'تجمع', 'حفل تكريم', 'فعالية خاصة'];
const T_FORMATS = ['دوري من دور واحد', 'دوري من دورين', 'خروج مغلوب', 'مجموعات'];
const T_STAGES = ['دوري', 'مجموعات', 'نصف نهائي', 'نهائي'];
const tTeams = t => t.teams || [], tFix = t => t.fixtures || [], tScorers = t => t.scorers || [], tAwards = t => t.awards || [], tTasks = t => t.tasks || [], tBudget = t => t.budgetLines || [];
function standings(t) {
  const rows = {};
  tTeams(t).forEach(n => rows[n] = { team: n, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0 });
  tFix(t).forEach(f => {
    if (f.sa == null || f.sb == null || !rows[f.a] || !rows[f.b]) return;
    const A = rows[f.a], B = rows[f.b], sa = +f.sa, sb = +f.sb;
    A.p++; B.p++; A.gf += sa; A.ga += sb; B.gf += sb; B.ga += sa;
    if (sa > sb) { A.w++; B.l++; A.pts += 3; } else if (sa < sb) { B.w++; A.l++; B.pts += 3; } else { A.d++; B.d++; A.pts++; B.pts++; }
  });
  return Object.values(rows).sort((x, y) => y.pts - x.pts || (y.gf - y.ga) - (x.gf - x.ga) || y.gf - x.gf || sortAr(x.team, y.team));
}
function tourItem(t) {
  const n = tFix(t).filter(f => f.sa != null && f.sb != null).length;
  return '<div class="item" data-tour="' + t.id + '"><div class="tx"><b>' + esc(t.name || '—') + '</b><small>' + esc(t.kind || '') + (t.dateFrom ? ' · ' + fmtDate(t.dateFrom) : '') + ' · فرق ' + nA(tTeams(t).length) + ' · مباريات ' + nA(n) + '</small></div><span class="chip out">' + esc(t.status || '') + '</span></div>';
}
SCREENS.tours = async function () {
  const all = DB.all('tours').slice().sort((a, b) => String(b.dateFrom || '').localeCompare(String(a.dateFrom || '')));
  return {
    html: '<h2>البطولات والفعاليات</h2><div class="row"><button class="btn red" id="addT">+ بطولة أو فعالية</button><a class="btn" data-go="/matches">المباريات</a></div><div class="list" style="margin-top:12px">' + (all.length ? all.map(tourItem).join('') : '') + '</div>',
    title: 'البطولات', tab: 'more', mount: m => { m.querySelector('#addT').onclick = () => tourForm(); m.querySelectorAll('[data-tour]').forEach(e => e.onclick = () => go('/tour/' + e.getAttribute('data-tour'))); }
  };
};
function tourForm(id) {
  const x = id ? DB.get('tours', id) : { kind: 'داخلية', format: 'دوري من دور واحد', status: 'قادمة', dateFrom: today(), dateTo: today() };
  if (!x) return;
  modal('<h3>' + (id ? 'تعديل بطولة' : 'بطولة أو فعالية جديدة') + '</h3>' + field('الاسم', inp('name', x.name)) + field('النوع', selectHtml('kind', T_KINDS, x.kind)) +
    field('من تاريخ', dateField('dateFrom', x.dateFrom)) + field('إلى تاريخ', dateField('dateTo', x.dateTo)) + field('المكان', inp('place', x.place)) +
    field('النظام', selectHtml('format', T_FORMATS, x.format)) + field('الميزانية (ج.م)', inp('budget', x.budget, { num: true, mode: 'decimal' })) +
    field('الحالة', selectHtml('status', ['قادمة', 'جارية', 'انتهت', 'ملغاة'], x.status)) + field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const f = readDate(m, 'dateFrom'), tt = readDate(m, 'dateTo'); if (!f) return toast('حدد تاريخ البداية');
    const o = Object.assign({}, x, { name: val(m, 'name'), kind: val(m, 'kind'), dateFrom: f, dateTo: tt || f, place: val(m, 'place'), format: val(m, 'format'), budget: r2(toLat(val(m, 'budget'))), status: val(m, 'status'), notes: val(m, 'notes') });
    if (!o.name) return toast('اكتب اسم البطولة');
    try { await DB.put('tours', o, 'بطولة: ' + o.name); closeModal(); render(); } catch (e) { toast(e.message); }
  };
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح البطولة؟', 'مسح')) { try { await DB.del('tours', id, 'حذف بطولة'); closeModal(); go('/tours'); } catch (e) { toast(e.message); } } };
}

SCREENS.tour = async function (id) {
  const t = DB.get('tours', id); if (!t) return { html: '<div class="empty">البطولة مش موجودة</div>', title: 'بطولة' };
  const st = standings(t), fx = tFix(t);
  const budgetTot = r2(tBudget(t).reduce((a, b) => a + (+b.amount || 0), 0));
  const html = '<h2>' + esc(t.name || '') + '</h2><div class="row"><span class="chip out">' + esc(t.kind || '') + '</span><span class="chip ' + (t.status === 'انتهت' ? 'ink' : 'out') + '">' + esc(t.status || '') + '</span><span class="chip out">' + esc(t.format || '') + '</span></div>' +
    '<div class="card"><div class="kv"><div><small style="display:block;color:var(--mute)">من</small><b>' + fmtDate(t.dateFrom) + '</b></div><div><small style="display:block;color:var(--mute)">إلى</small><b>' + fmtDate(t.dateTo) + '</b></div><div><small style="display:block;color:var(--mute)">المكان</small><b>' + esc(t.place || '—') + '</b></div><div><small style="display:block;color:var(--mute)">الميزانية</small><b>' + money(t.budget || 0) + '</b></div></div>' + (t.notes ? '<p>' + esc(t.notes) + '</p>' : '') + '</div>' +
    '<div class="row"><button class="btn" id="edT">تعديل</button><button class="btn red" id="prT">طباعة البطولة PDF</button></div>' +
    '<h3>الفرق (' + nA(tTeams(t).length) + ')</h3><div class="card"><div class="row" style="flex-wrap:wrap">' + tTeams(t).map((n, i) => '<span class="chip out">' + esc(n) + ' <button class="btn sm" data-tdel="' + i + '">×</button></span>').join('') + '</div><button class="btn red full" id="addTeam" style="margin-top:10px">+ فريق</button></div>' +
    '<h3>الترتيب</h3>' + (st.length ? '<div class="list">' + st.map((r, i) => '<div class="item"><span class="chip ' + (i === 0 ? 'red' : 'out') + '">' + nA(i + 1) + '</span><div class="tx"><b>' + esc(r.team) + '</b><small>لعب ' + nA(r.p) + ' · فاز ' + nA(r.w) + ' · تعادل ' + nA(r.d) + ' · خسر ' + nA(r.l) + ' · له ' + nA(r.gf) + ' · عليه ' + nA(r.ga) + '</small></div><span class="chip ink">' + nA(r.pts) + ' نقطة</span></div>').join('') + '</div>' : '<div class="empty">أضف فرق ونتائج عشان يظهر الترتيب</div>') +
    '<h3>جدول المباريات</h3><div class="list">' + (fx.length ? fx.map((f, i) => '<div class="item" data-fix="' + i + '"><div class="tx"><b>' + esc(f.a) + ' × ' + esc(f.b) + '</b><small>' + fmtDate(f.date) + ' · ' + esc(f.stage || '') + (f.sa != null ? ' · النتيجة ' + nA(f.sa) + ' - ' + nA(f.sb) : ' · مش متلعبتش') + '</small></div></div>').join('') : '') + '</div><button class="btn red full" id="addFix">+ مباراة في الجدول</button>' +
    '<h3>الهدافون</h3><div class="list">' + (tScorers(t).length ? tScorers(t).slice().sort((a, b) => (+b.goals || 0) - (+a.goals || 0)).map((s, i) => '<div class="item"><div class="tx"><b>' + esc(s.name) + '</b><small>' + esc(s.team || '') + '</small></div><span class="chip red">' + nA(s.goals || 0) + '</span><button class="btn sm" data-sdel="' + tScorers(t).indexOf(s) + '">×</button></div>').join('') : '') + '</div><button class="btn red full" id="addSc">+ هداف</button>' +
    '<h3>الجوائز</h3><div class="list">' + (tAwards(t).length ? tAwards(t).map((a, i) => '<div class="item"><div class="tx"><b>' + esc(a.title) + '</b><small>' + esc(a.winner || '') + '</small></div><button class="btn sm" data-adel="' + i + '">×</button></div>').join('') : '') + '</div><button class="btn red full" id="addAw">+ جائزة</button>' +
    '<h3>مهام التنظيم</h3><div class="list">' + (tTasks(t).length ? tTasks(t).map((x, i) => '<div class="item" data-task2="' + i + '"><div class="tx"><b>' + esc(x.title) + '</b><small>' + esc(x.owner || 'بلا مسؤول') + (x.due ? ' · ' + fmtDate(x.due) : '') + '</small></div><span class="chip ' + (x.done ? 'ink' : 'out') + '">' + (x.done ? 'تمت' : 'مفتوحة') + '</span></div>').join('') : '') + '</div><button class="btn red full" id="addTT">+ مهمة تنظيم</button>' +
    '<h3>بنود الميزانية</h3><div class="list">' + (tBudget(t).length ? tBudget(t).map((b, i) => '<div class="item"><div class="tx"><b>' + esc(b.item) + '</b></div><span class="chip out">' + money(b.amount) + '</span><button class="btn sm" data-bdel="' + i + '">×</button></div>').join('') : '') + '</div><p>إجمالي البنود: <b>' + money(budgetTot) + '</b> من ميزانية ' + money(t.budget || 0) + '</p><button class="btn red full" id="addB">+ بند ميزانية</button>';
  return {
    html, title: 'بطولة', tab: 'more', mount: m => {
      m.querySelector('#edT').onclick = () => tourForm(id);
      m.querySelector('#prT').onclick = async () => { try { const res = await reportTour({ size: 'A4', margin: 15, landscape: false }, { id }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); } };
      const save = async act => { try { await DB.put('tours', t, act); render(); } catch (e) { toast(e.message); } };
      m.querySelector('#addTeam').onclick = () => { modal('<h3>فريق جديد</h3>' + field('اسم الفريق', inp('tn', '')) + field('أو من مجموعة', selectHtml('tg', DB.all('groups').map(g => [g.name, g.name]), '', 'بلا')) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>'); const q = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const n = val(q, 'tn') || val(q, 'tg'); if (!n) return toast('اكتب اسم الفريق'); if (tTeams(t).includes(n)) return toast('الفريق موجود'); t.teams = tTeams(t).concat([n]); closeModal(); await save('فريق في بطولة: ' + n); }; };
      m.querySelectorAll('[data-tdel]').forEach(b => b.onclick = async () => { t.teams = tTeams(t).filter((x, i) => i !== +b.getAttribute('data-tdel')); await save('حذف فريق'); });
      m.querySelector('#addFix').onclick = () => {
        if (tTeams(t).length < 2) return toast('أضف فريقين على الأقل');
        const opts = tTeams(t).map(n => [n, n]);
        modal('<h3>مباراة في الجدول</h3>' + field('الفريق الأول', selectHtml('fa', opts, '')) + field('الفريق التاني', selectHtml('fb', opts, '')) + field('التاريخ', dateField('fdate', today())) + field('الدور', selectHtml('fs', T_STAGES, 'دوري')) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
        const q = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const a = val(q, 'fa'), b = val(q, 'fb'); if (!a || !b || a === b) return toast('اختار فريقين مختلفين'); const d = readDate(q, 'fdate'); if (!d) return toast('حدد التاريخ'); t.fixtures = tFix(t).concat([{ a, b, date: d, stage: val(q, 'fs'), sa: null, sb: null }]); closeModal(); await save('مباراة بطولة: ' + a + ' × ' + b); };
      };
      m.querySelectorAll('[data-fix]').forEach(e => e.onclick = () => {
        const i = +e.getAttribute('data-fix'), f = tFix(t)[i];
        modal('<h3>' + esc(f.a) + ' × ' + esc(f.b) + '</h3>' + field('أهداف ' + f.a, inp('sa', f.sa, { num: true })) + field('أهداف ' + f.b, inp('sb', f.sb, { num: true })) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ النتيجة</button><button class="btn dng" id="del">حذف المباراة</button><button class="btn" id="no">إلغاء</button></div>');
        const q = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const a = toLat(val(q, 'sa')), b = toLat(val(q, 'sb')); if (a === '' || b === '') return toast('اكتب النتيجة'); const arr = tFix(t).slice(); arr[i] = Object.assign({}, f, { sa: +a, sb: +b }); t.fixtures = arr; closeModal(); await save('نتيجة بطولة: ' + f.a + ' × ' + f.b); };
        $('#del').onclick = async () => { t.fixtures = tFix(t).filter((x, j) => j !== i); closeModal(); await save('حذف مباراة بطولة'); };
      });
      m.querySelector('#addSc').onclick = () => { modal('<h3>هداف</h3>' + field('الاسم', inp('sn', '')) + field('الفريق', selectHtml('st', tTeams(t).map(n => [n, n]), '', 'بلا')) + field('عدد الأهداف', inp('sg', '', { num: true })) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>'); const q = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const n = val(q, 'sn'); if (!n) return toast('اكتب الاسم'); t.scorers = tScorers(t).concat([{ name: n, team: val(q, 'st'), goals: +toLat(val(q, 'sg')) || 0 }]); closeModal(); await save('هداف: ' + n); }; };
      m.querySelectorAll('[data-sdel]').forEach(b => b.onclick = async () => { t.scorers = tScorers(t).filter((x, i) => i !== +b.getAttribute('data-sdel')); await save('حذف هداف'); });
      m.querySelector('#addAw').onclick = () => { modal('<h3>جائزة</h3>' + field('الجائزة', inp('at', '')) + field('الفائز', inp('aw', '')) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>'); const q = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const a = val(q, 'at'); if (!a) return toast('اكتب اسم الجائزة'); t.awards = tAwards(t).concat([{ title: a, winner: val(q, 'aw') }]); closeModal(); await save('جائزة: ' + a); }; };
      m.querySelectorAll('[data-adel]').forEach(b => b.onclick = async () => { t.awards = tAwards(t).filter((x, i) => i !== +b.getAttribute('data-adel')); await save('حذف جائزة'); });
      m.querySelector('#addTT').onclick = () => { modal('<h3>مهمة تنظيم</h3>' + field('المهمة', inp('tt', '')) + field('المسؤول', inp('to', '')) + field('الموعد', dateField('td', today())) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>'); const q = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const a = val(q, 'tt'); if (!a) return toast('اكتب المهمة'); t.tasks = tTasks(t).concat([{ title: a, owner: val(q, 'to'), due: readDate(q, 'td'), done: false }]); closeModal(); await save('مهمة تنظيم: ' + a); }; };
      m.querySelectorAll('[data-task2]').forEach(e => e.onclick = async () => { const i = +e.getAttribute('data-task2'); const arr = tTasks(t).slice(); arr[i] = Object.assign({}, arr[i], { done: !arr[i].done }); t.tasks = arr; await save('حالة مهمة تنظيم'); });
      m.querySelector('#addB').onclick = () => { modal('<h3>بند ميزانية</h3>' + field('البند', inp('bi', '')) + field('المبلغ (ج.م)', inp('ba', '', { num: true, mode: 'decimal' })) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>'); const q = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const a = val(q, 'bi'); if (!a) return toast('اكتب البند'); t.budgetLines = tBudget(t).concat([{ item: a, amount: r2(toLat(val(q, 'ba'))) }]); closeModal(); await save('بند ميزانية: ' + a); }; };
      m.querySelectorAll('[data-bdel]').forEach(b => b.onclick = async () => { t.budgetLines = tBudget(t).filter((x, i) => i !== +b.getAttribute('data-bdel')); await save('حذف بند ميزانية'); });
    }
  };
};
