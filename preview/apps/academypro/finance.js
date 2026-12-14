/* مصروفات فريق كرة القدم وأنصبة اللاعبين. تسجيل فقط، مفيش أي دفع إلكتروني.
   رسوم الدار الشهرية على اللاعبين مش شغل التطبيق ده — دي شغل مكتب الاشتراكات. */
const PAY_METHODS = ['نقدي', 'فودافون كاش', 'تحويل بنكي', 'أخرى'];
const EXP_CATS = ['أطقم وملابس', 'رسوم الدوري والبطولات', 'سفر ومواصلات', 'أكل ومشروبات في الرحلات', 'معدات وكرات', 'حكام', 'ملعب', 'إسعافات وإصابات', 'أخرى'];
const r2 = n => Math.round((+n || 0) * 100) / 100;
const money = n => dec(r2(n), 2) + ' ج.م';
const allP = () => DB.all('players').filter(p => p.regStatus !== 'منسحب').sort((a, b) => sortAr(a.name, b.name));

// ---------- بند مصروف وأنصبة اللاعبين ----------
const expShares = e => (e && e.shares ? e.shares : []).filter(s => s && s.playerId);
const sharePaid = s => r2((s.pays || []).reduce((a, p) => a + (+p.amount || 0), 0));
const shareRemain = s => r2(r2(s.amount) - sharePaid(s));
const shareState = s => { const p = sharePaid(s), a = r2(s.amount); return p >= a - 0.005 ? 'مسدد' : (p > 0 ? 'جزئي' : 'لم يُسدد'); };
const expSplit = e => r2(expShares(e).reduce((a, s) => a + r2(s.amount), 0));
const expCollected = e => r2(expShares(e).reduce((a, s) => a + sharePaid(s), 0));
const expRemaining = e => r2(expShares(e).reduce((a, s) => a + shareRemain(s), 0));
const expOwn = e => r2(r2(e.amount) - expSplit(e));
const expPaidPlayers = e => expShares(e).filter(s => sharePaid(s) >= r2(s.amount) - 0.005).length;
const shareOf = (e, pid) => expShares(e).find(s => s.playerId === pid) || null;

// كل السدادات المسجلة على الأنصبة
function allPays() {
  const out = [];
  DB.all('expenses').forEach(e => expShares(e).forEach(s => (s.pays || []).forEach(p => out.push({ e, s, p }))));
  return out;
}
function findPay(payId) { return allPays().find(x => x.p.id === payId) || null; }
const nextReceiptNo = () => allPays().reduce((a, x) => Math.max(a, parseInt(toLat(x.p.no)) || 0), 0) + 1;

function shareRows(pid) {
  const rows = [];
  DB.all('expenses').forEach(e => { const s = shareOf(e, pid); if (s) rows.push({ e, s }); });
  return rows.sort((a, b) => String(b.e.date || '').localeCompare(String(a.e.date || '')));
}
function playerShareTotals(pid) {
  let due = 0, paid = 0, items = 0;
  shareRows(pid).forEach(r => { items++; due = r2(due + r2(r.s.amount)); paid = r2(paid + sharePaid(r.s)); });
  return { due, paid, rem: r2(due - paid), items };
}
const mkNow = () => monthKey(today());
const monthIn = mk => r2(allPays().filter(x => String(x.p.date || '').slice(0, 7) === mk).reduce((a, x) => a + (+x.p.amount || 0), 0));
const monthOut = mk => r2(DB.all('expenses').filter(e => String(e.date || '').slice(0, 7) === mk).reduce((a, e) => a + (+e.amount || 0), 0));
function finTotals() {
  const exps = DB.all('expenses'), mk = mkNow();
  const cost = r2(exps.reduce((a, e) => a + (+e.amount || 0), 0));
  const split = r2(exps.reduce((a, e) => a + expSplit(e), 0));
  const collected = r2(exps.reduce((a, e) => a + expCollected(e), 0));
  const remaining = r2(exps.reduce((a, e) => a + expRemaining(e), 0));
  const open = exps.filter(e => expRemaining(e) > 0.005).length;
  const pls = new Set(); exps.forEach(e => expShares(e).forEach(s => { if (shareRemain(s) > 0.005) pls.add(s.playerId); }));
  return { cost, split, collected, remaining, own: r2(cost - split), open, openPlayers: pls.size, exps: exps.length, monthCost: monthOut(mk), monthIn: monthIn(mk) };
}

// ---------- الشاشة الرئيسية للمالية ----------
SCREENS.finance = async function () {
  const T = finTotals();
  const openExps = DB.all('expenses').filter(e => expRemaining(e) > 0.005).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const last = DB.all('expenses').slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 5);
  const owed = allP().map(p => ({ p, t: playerShareTotals(p.id) })).filter(x => x.t.items && x.t.rem > 0.005).sort((a, b) => b.t.rem - a.t.rem);
  const st = (v, l, alert) => '<div class="stat' + (alert ? ' alert' : '') + '"><b>' + v + '</b><span>' + l + '</span></div>';
  const html = '<h2>مصروفات الفريق</h2><p style="color:var(--mute)">مصروفات فريق كرة القدم بس: أطقم، رسوم الدوري والبطولات، سفر وأكل في الرحلات، معدات، حكام. رسوم الدار الشهرية على اللاعبين مش هنا. التطبيق بيسجّل، ومبيعملش أي دفع إلكتروني.</p>' +
    '<div class="grid">' +
    st(money(T.cost), 'إجمالي مصروفات الفريق') +
    st(money(T.split), 'موزّع على اللاعبين') +
    st(money(T.collected), 'محصّل من الأنصبة') +
    st(money(T.remaining), 'الباقي على اللاعبين', T.remaining > 0.005) +
    st(money(T.own), 'على الأكاديمية') +
    st(money(T.monthCost), 'مصروفات الشهر') +
    st(money(T.monthIn), 'محصّل الشهر') +
    st(nA(T.open), 'بنود عليها باقي') + st(nA(T.openPlayers), 'لاعبين عليهم باقي') + '</div>' +
    '<div class="row" style="flex-wrap:wrap;margin-top:14px"><button class="btn red" id="addEx">+ مصروف فريق</button><a class="btn" data-go="/expenses">كل المصروفات</a><a class="btn" data-go="/shares">أنصبة اللاعبين</a><a class="btn" data-go="/payments">سجل التحصيل</a><a class="btn" data-go="/money">كشف الشهر</a></div>' +
    '<h3>بنود لسه عليها باقي</h3><div class="list">' + (openExps.length ? openExps.map(e => '<div class="item" data-ex="' + e.id + '"><div class="tx"><b>' + esc(e.category) + '</b><small>' + fmtDate(e.date) + (e.note ? ' · ' + esc(e.note) : '') + ' · ' + nA(expPaidPlayers(e)) + ' من ' + nA(expShares(e).length) + ' دفعوا</small></div><span class="chip red">باقي ' + money(expRemaining(e)) + '</span></div>').join('') : '') + '</div>' +
    '<h3>لاعبين عليهم باقي</h3><div class="list">' + (owed.length ? owed.slice(0, 6).map(x => '<div class="item" data-pl="' + x.p.id + '"><div class="tx"><b>' + esc(x.p.name) + '</b><small>نصيبه ' + money(x.t.due) + ' · دفع ' + money(x.t.paid) + '</small></div><span class="chip red">' + money(x.t.rem) + '</span></div>').join('') : '<div class="empty">كل الأنصبة المسجلة مسددة</div>') + '</div>' +
    '<h3>آخر المصروفات</h3><div class="list">' + (last.length ? last.map(e => '<div class="item" data-ex="' + e.id + '"><div class="tx"><b>' + esc(e.category) + '</b><small>' + fmtDate(e.date) + (e.note ? ' · ' + esc(e.note) : '') + '</small></div><span class="chip out">' + money(e.amount) + '</span></div>').join('') : '') + '</div>';
  return {
    html, title: 'مصروفات الفريق', tab: 'more', mount: m => {
      m.querySelector('#addEx').onclick = () => expenseForm();
      m.querySelectorAll('[data-ex]').forEach(x => x.onclick = () => go('/expense/' + x.getAttribute('data-ex')));
      m.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => go('/player/' + x.getAttribute('data-pl')));
    }
  };
};

// ---------- كل المصروفات ----------
SCREENS.expenses = async function () {
  const all = DB.all('expenses').slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const tot = r2(all.reduce((a, e) => a + (+e.amount || 0), 0));
  const coll = r2(all.reduce((a, e) => a + expCollected(e), 0));
  return {
    html: '<h2>كل المصروفات</h2><div class="row"><button class="btn red" id="addEx">+ مصروف فريق</button><a class="btn" data-go="/finance">مصروفات الفريق</a></div>' +
      '<div class="grid" style="margin-top:12px"><div class="stat"><b>' + money(tot) + '</b><span>الإجمالي</span></div><div class="stat"><b>' + money(coll) + '</b><span>محصّل من الأنصبة</span></div><div class="stat"><b>' + money(r2(tot - coll)) + '</b><span>لسه ما اتحصّلش</span></div><div class="stat"><b>' + nA(all.length) + '</b><span>بند</span></div></div>' +
      '<div class="list" style="margin-top:12px">' + (all.length ? all.map(e => { const sh = expShares(e).length, pd = expPaidPlayers(e); return '<div class="item" data-ex="' + e.id + '"><div class="tx"><b>' + esc(e.category) + '</b><small>' + fmtDate(e.date) + (e.note ? ' · ' + esc(e.note) : '') + (sh ? ' · أنصبة: ' + nA(pd) + ' من ' + nA(sh) + ' دفعوا' : ' · بدون توزيع') + '</small></div><span class="chip out">' + money(e.amount) + '</span>' + (expRemaining(e) > 0.005 ? '<span class="chip red">باقي ' + money(expRemaining(e)) + '</span>' : '') + '</div>'; }).join('') : '') + '</div>',
    title: 'كل المصروفات', tab: 'more', mount: m => {
      m.querySelector('#addEx').onclick = () => expenseForm();
      m.querySelectorAll('[data-ex]').forEach(x => x.onclick = () => go('/expense/' + x.getAttribute('data-ex')));
    }
  };
};

// ---------- تفاصيل بند مصروف ----------
SCREENS.expense = async function (id) {
  const e = DB.get('expenses', id);
  if (!e) return { html: '<div class="empty">البند مش موجود</div>', title: 'بند مصروف' };
  const sh = expShares(e).slice().sort((a, b) => { const pa = DB.get('players', a.playerId), pb = DB.get('players', b.playerId); return sortAr(pa ? pa.name : '', pb ? pb.name : ''); });
  const mt = e.matchId ? DB.get('matches', e.matchId) : null;
  const rows = sh.map(s => { const p = DB.get('players', s.playerId), stt = shareState(s); return '<div class="item" data-sh="' + s.playerId + '"><div class="tx"><b>' + esc(p ? p.name : '—') + '</b><small>نصيب ' + money(s.amount) + ' · دفع ' + money(sharePaid(s)) + '</small></div><span class="chip ' + (stt === 'مسدد' ? 'ink' : (stt === 'جزئي' ? 'out' : 'red')) + '">' + esc(stt) + '</span></div>'; }).join('');
  const html = '<h2>' + esc(e.category) + '</h2><div class="card plain"><dl class="kv"><dt>التاريخ</dt><dd>' + fmtDate(e.date) + '</dd>' + (e.note ? '<dt>البيان</dt><dd>' + esc(e.note) + '</dd>' : '') + (mt ? '<dt>مباراة مرتبطة</dt><dd>' + esc((mt.opponent || '') + ' · ' + fmtDate(mt.date)) + '</dd>' : '') +
    '<dt>إجمالي المصروف</dt><dd>' + money(e.amount) + '</dd><dt>موزّع على اللاعبين</dt><dd>' + money(expSplit(e)) + '</dd><dt>على الأكاديمية</dt><dd>' + money(expOwn(e)) + '</dd><dt>محصّل</dt><dd>' + money(expCollected(e)) + '</dd><dt>الباقي على اللاعبين</dt><dd>' + money(expRemaining(e)) + '</dd></dl></div>' +
    '<div class="row" style="flex-wrap:wrap"><button class="btn red" id="addSh">+ نصيب لاعب</button><button class="btn" id="eq">توزيع بالتساوي</button><button class="btn" id="pr">طباعة كشف البند</button><button class="btn" id="ed">تعديل البند</button></div>' +
    '<h3>أنصبة اللاعبين (' + nA(sh.length) + ')</h3><div class="list">' + (sh.length ? rows : '') + '</div>' +
    '<p style="color:var(--mute)">اضغط على اسم اللاعب عشان تسجّل سداد نصيبه أو تعدّل النصيب.</p>';
  return {
    html, title: 'بند مصروف', tab: 'more', mount: mo => {
      mo.querySelector('#addSh').onclick = () => shareForm(e.id);
      mo.querySelector('#eq').onclick = () => splitEqualForm(e.id);
      mo.querySelector('#pr').onclick = () => printExpense(e.id);
      mo.querySelector('#ed').onclick = () => expenseForm(e.id);
      mo.querySelectorAll('[data-sh]').forEach(x => x.onclick = () => shareSheet(e.id, x.getAttribute('data-sh')));
    }
  };
};

// ---------- سجل التحصيل ----------
SCREENS.payments = async function () {
  const all = allPays().sort((a, b) => String(b.p.date || '').localeCompare(String(a.p.date || '')) || (b.p.createdAt || 0) - (a.p.createdAt || 0));
  const tot = r2(all.reduce((a, x) => a + (+x.p.amount || 0), 0));
  return {
    html: '<h2>سجل التحصيل</h2><p style="color:var(--mute)">كل سداد مسجّل لنصيب لاعب في مصروف فريق. الإجمالي: <b>' + money(tot) + '</b> في ' + nA(all.length) + ' سداد.</p>' +
      '<div class="list">' + (all.length ? all.map(x => { const pl = DB.get('players', x.s.playerId); return '<div class="item" data-py="' + x.p.id + '"><div class="tx"><b>' + esc(pl ? pl.name : '—') + '</b><small>إيصال ' + nA(x.p.no || '') + ' · ' + fmtDate(x.p.date) + ' · ' + esc(x.p.method || '') + ' · ' + esc(x.e.category || '') + '</small></div><span class="chip out">' + money(x.p.amount) + '</span></div>'; }).join('') : '') + '</div>' +
      '<div class="row" style="margin-top:12px"><a class="btn" data-go="/finance">مصروفات الفريق</a></div>',
    title: 'سجل التحصيل', tab: 'more', mount: m => { m.querySelectorAll('[data-py]').forEach(x => x.onclick = () => paySheet(x.getAttribute('data-py'))); }
  };
};

// ---------- أنصبة اللاعبين ----------
SCREENS.shares = async function () {
  const rows = allP().map(p => ({ p, t: playerShareTotals(p.id) })).filter(x => x.t.items).sort((a, b) => b.t.rem - a.t.rem || sortAr(a.p.name, b.p.name));
  const due = r2(rows.reduce((a, x) => a + x.t.due, 0)), paid = r2(rows.reduce((a, x) => a + x.t.paid, 0));
  return {
    html: '<h2>أنصبة اللاعبين</h2><div class="grid"><div class="stat"><b>' + money(due) + '</b><span>إجمالي الأنصبة</span></div><div class="stat"><b>' + money(paid) + '</b><span>المدفوع</span></div><div class="stat' + (due - paid > 0.005 ? ' alert' : '') + '"><b>' + money(r2(due - paid)) + '</b><span>الباقي</span></div><div class="stat"><b>' + nA(rows.length) + '</b><span>لاعب عليه نصيب</span></div></div>' +
      '<div class="row" style="margin-top:12px"><button class="btn red" id="pr">طباعة كشف الأنصبة</button><a class="btn" data-go="/finance">مصروفات الفريق</a></div>' +
      '<div class="list" style="margin-top:12px">' + (rows.length ? rows.map(x => '<div class="item" data-pl="' + x.p.id + '"><div class="tx"><b>' + esc(x.p.name) + '</b><small>نصيب ' + money(x.t.due) + ' · دفع ' + money(x.t.paid) + ' · ' + nA(x.t.items) + ' بند</small></div><span class="chip ' + (x.t.rem > 0.005 ? 'red' : 'ink') + '">' + (x.t.rem > 0.005 ? money(x.t.rem) : 'مسدد') + '</span></div>').join('') : '') + '</div>',
    title: 'أنصبة اللاعبين', tab: 'more', mount: m => {
      m.querySelector('#pr').onclick = () => printShares();
      m.querySelectorAll('[data-pl]').forEach(x => x.onclick = () => go('/player/' + x.getAttribute('data-pl')));
    }
  };
};

// ---------- كشف الشهر ----------
SCREENS.money = async function (mk) {
  const months = Array.from(new Set(DB.all('expenses').map(e => String(e.date || '').slice(0, 7)).concat(allPays().map(x => String(x.p.date || '').slice(0, 7)), [mkNow()]))).filter(Boolean).sort().reverse();
  const sel = mk || months[0] || mkNow();
  const out = DB.all('expenses').filter(e => String(e.date || '').slice(0, 7) === sel);
  const inc = allPays().filter(x => String(x.p.date || '').slice(0, 7) === sel);
  const oT = r2(out.reduce((a, e) => a + (+e.amount || 0), 0)), iT = r2(inc.reduce((a, x) => a + (+x.p.amount || 0), 0));
  const lbl = m => MONTHS[+m.slice(5, 7) - 1] + ' ' + nA(m.slice(0, 4));
  return {
    html: '<h2>كشف الشهر</h2>' + field('الشهر', selectHtml('mk', months.map(m => [m, lbl(m)]), sel)) +
      '<div class="grid"><div class="stat"><b>' + money(oT) + '</b><span>مصروفات الفريق</span></div><div class="stat"><b>' + money(iT) + '</b><span>محصّل من الأنصبة</span></div><div class="stat"><b>' + money(r2(oT - iT)) + '</b><span>على الأكاديمية</span></div><div class="stat"><b>' + nA(inc.length) + '</b><span>سداد</span></div></div>' +
      '<div class="row" style="margin-top:14px"><button class="btn red" id="pr">طباعة الكشف PDF</button><a class="btn" data-go="/finance">مصروفات الفريق</a></div>' +
      '<h3>المصروفات</h3><div class="list">' + (out.length ? out.map(e => '<div class="item" data-ex="' + e.id + '"><div class="tx"><b>' + esc(e.category) + '</b><small>' + fmtDate(e.date) + (e.note ? ' · ' + esc(e.note) : '') + '</small></div><span class="chip out">' + money(e.amount) + '</span></div>').join('') : '') + '</div>' +
      '<h3>التحصيل</h3><div class="list">' + (inc.length ? inc.map(x => { const pl = DB.get('players', x.s.playerId); return '<div class="item" data-py="' + x.p.id + '"><div class="tx"><b>' + esc(pl ? pl.name : '—') + '</b><small>' + fmtDate(x.p.date) + ' · ' + esc(x.p.method || '') + ' · ' + esc(x.e.category || '') + '</small></div><span class="chip out">' + money(x.p.amount) + '</span></div>'; }).join('') : '') + '</div>',
    title: 'كشف الشهر', tab: 'more', mount: m => {
      m.querySelector('[name=mk]').onchange = ev => go('/money/' + ev.target.value);
      m.querySelector('#pr').onclick = () => printMoneyMonth(sel);
      m.querySelectorAll('[data-ex]').forEach(x => x.onclick = () => go('/expense/' + x.getAttribute('data-ex')));
      m.querySelectorAll('[data-py]').forEach(x => x.onclick = () => paySheet(x.getAttribute('data-py')));
    }
  };
};

// ---------- نماذج ----------
function splitEven(total, n) {
  const base = Math.floor(r2(total) / n * 100) / 100, out = [];
  for (let i = 0; i < n; i++) out.push(i === n - 1 ? r2(total - base * (n - 1)) : base);
  return out;
}
function expenseForm(id) {
  const x = id ? DB.get('expenses', id) : { date: today(), category: 'أطقم وملابس' };
  const gs = DB.all('groups');
  modal('<h3>' + (id ? 'تعديل مصروف' : 'مصروف فريق جديد') + '</h3>' +
    field('التاريخ', dateField('date', x.date)) + field('البند', selectHtml('category', EXP_CATS, x.category)) +
    field('المبلغ الإجمالي (ج.م)', inp('amount', x.amount, { num: true, mode: 'decimal' })) +
    field('البيان', inp('note', x.note, { ph: 'مثال: 14 طقم تدريب' })) +
    field('مباراة مرتبطة (اختياري)', selectHtml('matchId', DB.all('matches').map(m => [m.id, (m.opponent || '') + ' · ' + fmtDate(m.date)]), x.matchId || '', 'بلا')) +
    (id ? '' : field('توزيع على اللاعبين', selectHtml('mode', [['none', 'بدون توزيع (على الأكاديمية)'], ['all', 'بالتساوي على كل اللاعبين المسجلين'], ['group', 'بالتساوي على مجموعة']], 'none')) +
      '<div id="grpw" hidden>' + field('المجموعة', selectHtml('grp', gs.map(g => [g.id, g.name]), '')) + '</div>') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  const md = m.querySelector('[name=mode]');
  if (md) md.onchange = () => { m.querySelector('#grpw').hidden = md.value !== 'group'; };
  $('#ok').onclick = async () => {
    const d = readDate(m, 'date'); if (!d) return toast('حدد التاريخ');
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    const o = Object.assign({}, x, { date: d, category: val(m, 'category'), amount: amt, note: val(m, 'note'), matchId: val(m, 'matchId') });
    if (id && expSplit(o) > amt + 0.005) return toast('الأنصبة الموزّعة (' + money(expSplit(o)) + ') أكبر من مبلغ المصروف');
    if (!id && md && md.value !== 'none') {
      const list = md.value === 'all' ? allP() : allP().filter(p => p.groupId === val(m, 'grp'));
      if (!list.length) return toast(md.value === 'all' ? 'مفيش لاعبين مسجلين' : 'المجموعة دي مفيهاش لاعبين');
      const parts = splitEven(amt, list.length);
      o.shares = list.map((p, i) => ({ playerId: p.id, amount: parts[i], pays: [] }));
    }
    try { const saved = await DB.put('expenses', o, 'مصروف فريق: ' + o.category + ' ' + amt); closeModal(); toast(o.shares ? 'اتحفظ، واتوزّع على ' + nA(o.shares.length) + ' لاعب' : 'اتحفظ المصروف'); if (id) render(); else go('/expense/' + saved.id); } catch (e) { toast(e.message); }
  };
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح البند ده بكل أنصبة اللاعبين عليه؟', 'مسح')) { try { await DB.del('expenses', id, 'حذف مصروف فريق: ' + (x.category || '')); closeModal(); go('/expenses'); } catch (e) { toast(e.message); } } };
}

// إضافة نصيب لاعب في بند
function shareForm(expId) {
  const e = DB.get('expenses', expId); if (!e) return;
  const free = allP().filter(p => !shareOf(e, p.id));
  if (!free.length) return toast('كل اللاعبين المسجلين عندهم نصيب في البند ده');
  const rest = expOwn(e);
  modal('<h3>نصيب لاعب في: ' + esc(e.category) + '</h3>' + field('اللاعب', selectHtml('playerId', free.map(p => [p.id, p.name]), '')) +
    field('قيمة النصيب (ج.م)', inp('amount', rest > 0.005 ? rest : '', { num: true, mode: 'decimal' }), 'الباقي غير الموزّع على الأكاديمية: ' + money(rest)) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const pid = val(m, 'playerId'); if (!pid) return toast('اختار اللاعب');
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    const ne = Object.assign({}, e, { shares: expShares(e).concat([{ playerId: pid, amount: amt, pays: [] }]) });
    try { await DB.put('expenses', ne, 'نصيب لاعب في مصروف: ' + e.category); closeModal(); render(); } catch (er) { toast(er.message); }
  };
}

// توزيع بالتساوي على مجموعة أو على الكل (بيستبدل الأنصبة الحالية)
function splitEqualForm(expId) {
  const e = DB.get('expenses', expId); if (!e) return;
  const gs = DB.all('groups');
  modal('<h3>توزيع بالتساوي</h3><p style="color:var(--mute)">هيتوزّع ' + money(e.amount) + ' بالتساوي، والأنصبة الحالية هتتستبدل.</p>' +
    field('على مين', selectHtml('scope', [['all', 'كل اللاعبين المسجلين']].concat(gs.map(g => ['g:' + g.id, 'مجموعة: ' + g.name])), 'all')) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">وزّع</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const sc = val(m, 'scope');
    const list = sc === 'all' ? allP() : allP().filter(p => p.groupId === sc.slice(2));
    if (!list.length) return toast('مفيش لاعبين في الاختيار ده');
    const parts = splitEven(e.amount, list.length);
    const ne = Object.assign({}, e, { shares: list.map((p, i) => ({ playerId: p.id, amount: parts[i], pays: [] })) });
    try { await DB.put('expenses', ne, 'توزيع مصروف بالتساوي: ' + e.category); closeModal(); render(); toast('اتوزّع على ' + nA(list.length) + ' لاعب'); } catch (er) { toast(er.message); }
  };
}

// ورقة اللاعب داخل البند: تسجيل سداد أو تعديل/حذف النصيب
function shareSheet(expId, pid) {
  const e = DB.get('expenses', expId); if (!e) return;
  const s = shareOf(e, pid); if (!s) return;
  const p = DB.get('players', pid);
  modal('<h3>' + esc(p ? p.name : 'لاعب') + ' · ' + esc(e.category) + '</h3>' +
    '<div class="card"><dl class="kv"><dt>نصيبه</dt><dd>' + money(s.amount) + '</dd><dt>دفع</dt><dd>' + money(sharePaid(s)) + '</dd><dt>الباقي</dt><dd>' + money(shareRemain(s)) + '</dd></dl></div>' +
    '<div class="row" style="flex-wrap:wrap"><button class="btn red grow" id="pay">تسجيل سداد</button><button class="btn" id="amt">تعديل النصيب</button><button class="btn dng" id="rm">حذف النصيب</button><button class="btn" id="no">إغلاق</button></div>' +
    ((s.pays || []).length ? '<h3>السداد المسجّل</h3><div class="list">' + s.pays.map(x => '<div class="item" data-py="' + x.id + '"><div class="tx"><b>إيصال ' + nA(x.no || '') + '</b><small>' + fmtDate(x.date) + ' · ' + esc(x.method || '') + '</small></div><span class="chip out">' + money(x.amount) + '</span></div>').join('') + '</div>' : ''));
  $('#no').onclick = closeModal;
  $('#pay').onclick = () => payForm(expId, pid);
  $('#amt').onclick = () => shareAmountForm(expId, pid);
  $('#rm').onclick = async () => {
    if (sharePaid(s) > 0.005) return toast('فيه سداد مسجّل على النصيب. امسح السداد الأول');
    if (!await confirmBox('تمسح نصيب اللاعب في البند ده؟', 'مسح')) return;
    try { const ne = Object.assign({}, e, { shares: expShares(e).filter(x => x.playerId !== pid) }); await DB.put('expenses', ne, 'حذف نصيب لاعب من مصروف: ' + e.category); closeModal(); render(); } catch (er) { toast(er.message); }
  };
  $('#modal').querySelectorAll('[data-py]').forEach(x => x.onclick = () => paySheet(x.getAttribute('data-py')));
}
function shareAmountForm(expId, pid) {
  const e = DB.get('expenses', expId), s = shareOf(e, pid); if (!s) return;
  modal('<h3>تعديل النصيب</h3>' + field('قيمة النصيب (ج.م)', inp('amount', s.amount, { num: true, mode: 'decimal' })) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    if (amt < sharePaid(s) - 0.005) return toast('المدفوع ' + money(sharePaid(s)) + ' أكبر من القيمة الجديدة');
    const ne = Object.assign({}, e, { shares: expShares(e).map(x => x.playerId === pid ? Object.assign({}, x, { amount: amt }) : x) });
    try { await DB.put('expenses', ne, 'تعديل نصيب لاعب في مصروف: ' + e.category); closeModal(); render(); } catch (er) { toast(er.message); }
  };
}

// تسجيل سداد نصيب
function payForm(expId, pid) {
  const e = DB.get('expenses', expId), s = shareOf(e, pid); if (!s) return;
  const p = DB.get('players', pid);
  const rest = shareRemain(s);
  if (rest <= 0.005) return toast('النصيب مسدد بالكامل');
  modal('<h3>سداد نصيب · ' + esc(p ? p.name : '') + '</h3><p style="color:var(--mute)">' + esc(e.category) + ' · باقي من النصيب: <b>' + money(rest) + '</b></p>' +
    field('المبلغ (ج.م)', inp('amount', rest, { num: true, mode: 'decimal' })) + field('التاريخ', dateField('date', today())) +
    field('طريقة الدفع', selectHtml('method', PAY_METHODS, 'نقدي')) + field('ملاحظات', inp('note', '')) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ وطباعة إيصال</button><button class="btn" id="ok2">حفظ بس</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  const save = async print => {
    const d = readDate(m, 'date'); if (!d) return toast('حدد التاريخ');
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    if (amt > rest + 0.005) return toast('المبلغ أكبر من الباقي (' + money(rest) + ')');
    const pay = { id: uid('p'), date: d, amount: amt, method: val(m, 'method'), note: val(m, 'note'), no: nextReceiptNo() };
    const ne = Object.assign({}, e, { shares: expShares(e).map(x => x.playerId === pid ? Object.assign({}, x, { pays: (x.pays || []).concat([pay]) }) : x) });
    try { await DB.put('expenses', ne, 'سداد نصيب: ' + (p ? p.name : '') + ' في ' + e.category); closeModal(); render(); if (print) printReceipt(pay.id); else toast('اتسجل السداد'); } catch (er) { toast(er.message); }
  };
  $('#ok').onclick = () => save(true); $('#ok2').onclick = () => save(false);
}

// ورقة سداد مسجّل (من سجل التحصيل)
function paySheet(payId) {
  const x = findPay(payId); if (!x) return;
  const p = DB.get('players', x.s.playerId);
  modal('<h3>إيصال ' + nA(x.p.no || '') + '</h3><div class="card">' + (p ? '<b>' + esc(p.name) + '</b><br>' : '') + money(x.p.amount) + ' · ' + fmtDate(x.p.date) + ' · ' + esc(x.p.method || '') + '<br><small>' + esc(x.e.category) + (x.e.note ? ' · ' + esc(x.e.note) : '') + '<br>الباقي من نصيبه: ' + money(shareRemain(x.s)) + '</small></div>' +
    '<div class="row" style="flex-wrap:wrap"><button class="btn red grow" id="pr">طباعة الإيصال</button><button class="btn" id="ed">تعديل</button><button class="btn dng" id="del">حذف</button><button class="btn" id="no">إغلاق</button></div>');
  $('#no').onclick = closeModal;
  $('#pr').onclick = () => printReceipt(payId);
  $('#ed').onclick = () => payEditForm(payId);
  $('#del').onclick = async () => {
    if (!await confirmBox('تمسح السداد ده؟', 'مسح')) return;
    try {
      const e = x.e, ne = Object.assign({}, e, { shares: expShares(e).map(s => s.playerId === x.s.playerId ? Object.assign({}, s, { pays: (s.pays || []).filter(y => y.id !== payId) }) : s) });
      await DB.put('expenses', ne, 'حذف سداد نصيب: ' + (p ? p.name : '')); closeModal(); render();
    } catch (er) { toast(er.message); }
  };
}
function payEditForm(payId) {
  const x = findPay(payId); if (!x) return;
  const otherPaid = r2(sharePaid(x.s) - (+x.p.amount || 0)), max = r2(r2(x.s.amount) - otherPaid);
  modal('<h3>تعديل إيصال ' + nA(x.p.no || '') + '</h3>' + field('المبلغ (ج.م)', inp('amount', x.p.amount, { num: true, mode: 'decimal' }), 'أقصى مبلغ: ' + money(max)) +
    field('التاريخ', dateField('date', x.p.date)) + field('طريقة الدفع', selectHtml('method', PAY_METHODS, x.p.method || 'نقدي')) + field('ملاحظات', inp('note', x.p.note)) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const d = readDate(m, 'date'); if (!d) return toast('حدد التاريخ');
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    if (amt > max + 0.005) return toast('أقصى مبلغ ' + money(max));
    const np = Object.assign({}, x.p, { amount: amt, date: d, method: val(m, 'method'), note: val(m, 'note') });
    const e = x.e, ne = Object.assign({}, e, { shares: expShares(e).map(s => s.playerId === x.s.playerId ? Object.assign({}, s, { pays: (s.pays || []).map(y => y.id === payId ? np : y) }) : s) });
    try { await DB.put('expenses', ne, 'تعديل سداد نصيب: إيصال ' + (x.p.no || '')); closeModal(); render(); } catch (er) { toast(er.message); }
  };
}

// ---------- الطباعة ----------
async function printReceipt(payId) {
  if (!findPay(payId)) return toast('السداد مش موجود');
  try { const res = await reportReceipt({ size: 'A5', margin: 14, landscape: false }, { id: payId }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}
async function printExpense(expId) {
  try { const res = await reportExpense({ size: 'A4', margin: 15, landscape: false }, { id: expId }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}
async function printMoneyMonth(mk) {
  try { const res = await reportMoneyMonth({ size: 'A4', margin: 15, landscape: false }, { mk }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}
async function printShares() {
  try { const res = await reportShares({ size: 'A4', margin: 15, landscape: false }, {}); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}

/* المالية جوه صفحة اللاعب: أنصبة اللاعب في مصروفات الفريق */
const _playerFin = SCREENS.player;
SCREENS.player = async function (id) {
  const r = await _playerFin(id); const p = DB.get('players', id); if (!p) return r;
  const t = playerShareTotals(id), rows = shareRows(id);
  r.html += '<h3>أنصبة في مصروفات الفريق</h3><div class="card"><p>إجمالي نصيبه: <b>' + money(t.due) + '</b> · دفع: <b>' + money(t.paid) + '</b> · الباقي: <b>' + money(t.rem) + '</b></p>' +
    '<div class="row"><button class="btn red" id="finPay">+ سداد نصيب</button><button class="btn" id="finSh">+ نصيب في بند</button></div></div>' +
    '<div class="list">' + (rows.length ? rows.map(x => '<div class="item" data-shrow="' + x.e.id + '"><div class="tx"><b>' + esc(x.e.category) + '</b><small>' + fmtDate(x.e.date) + (x.e.note ? ' · ' + esc(x.e.note) : '') + ' · دفع ' + money(sharePaid(x.s)) + '</small></div><span class="chip ' + (shareState(x.s) === 'مسدد' ? 'ink' : 'red') + '">' + (shareRemain(x.s) > 0.005 ? money(shareRemain(x.s)) : 'مسدد') + '</span></div>').join('') : '') + '</div>';
  const om = r.mount;
  r.mount = m => {
    om && om(m);
    m.querySelector('#finPay').onclick = () => {
      const open = shareRows(id).filter(x => shareRemain(x.s) > 0.005);
      if (!open.length) return toast('مفيش أنصبة عليها باقي');
      if (open.length === 1) return payForm(open[0].e.id, id);
      modal('<h3>سداد نصيب</h3><p style="color:var(--mute)">اختار البند اللي هيتسجّل عليه السداد.</p><div class="list">' + open.map(x => '<div class="item" data-pk="' + x.e.id + '"><div class="tx"><b>' + esc(x.e.category) + '</b><small>' + fmtDate(x.e.date) + ' · باقي ' + money(shareRemain(x.s)) + '</small></div><span>‹</span></div>').join('') + '</div><button class="btn full" id="no">إلغاء</button>');
      $('#no').onclick = closeModal;
      $('#modal').querySelectorAll('[data-pk]').forEach(el => el.onclick = () => payForm(el.getAttribute('data-pk'), id));
    };
    m.querySelector('#finSh').onclick = () => {
      const cands = DB.all('expenses').filter(e => !shareOf(e, id));
      if (!cands.length) return toast('كل بنود المصروفات عند اللاعب نصيب فيها');
      modal('<h3>نصيب في بند مصروف</h3><div class="list">' + cands.map(e => '<div class="item" data-pk="' + e.id + '"><div class="tx"><b>' + esc(e.category) + '</b><small>' + fmtDate(e.date) + ' · ' + money(e.amount) + '</small></div><span>‹</span></div>').join('') + '</div><button class="btn full" id="no">إلغاء</button>');
      $('#no').onclick = closeModal;
      $('#modal').querySelectorAll('[data-pk]').forEach(el => el.onclick = () => shareFormFor(el.getAttribute('data-pk'), id));
    };
    m.querySelectorAll('[data-shrow]').forEach(el => el.onclick = () => shareSheet(el.getAttribute('data-shrow'), id));
  };
  return r;
};
// إضافة نصيب للاعب معيّن في بند (من صفحة اللاعب)
function shareFormFor(expId, pid) {
  const e = DB.get('expenses', expId); if (!e) return;
  const p = DB.get('players', pid);
  const rest = expOwn(e);
  modal('<h3>نصيب · ' + esc(p ? p.name : '') + '</h3><p style="color:var(--mute)">' + esc(e.category) + ' · إجمالي ' + money(e.amount) + ' · غير موزّع ' + money(rest) + '</p>' +
    field('قيمة النصيب (ج.م)', inp('amount', rest > 0.005 ? rest : '', { num: true, mode: 'decimal' })) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const amt = r2(toLat(val(m, 'amount'))); if (!amt || amt <= 0) return toast('اكتب مبلغ صحيح');
    const ne = Object.assign({}, e, { shares: expShares(e).concat([{ playerId: pid, amount: amt, pays: [] }]) });
    try { await DB.put('expenses', ne, 'نصيب لاعب في مصروف: ' + e.category); closeModal(); render(); } catch (er) { toast(er.message); }
  };
}
