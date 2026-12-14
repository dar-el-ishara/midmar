/* ملف المدرب الكامل، سجل الانضباط، التقييم الفني للاعب */
const COACH_LOG = ['تأخر', 'غياب', 'غياب بعذر', 'ملاحظة إيجابية', 'ملاحظة سلبية'];
const EVAL_CRITERIA = [['tech', 'المهارة الفنية'], ['phys', 'اللياقة البدنية'], ['tact', 'الفهم التكتيكي'], ['disc', 'الانضباط'], ['team', 'روح الفريق']];
const evalAvg = e => { const v = EVAL_CRITERIA.map(c => +e[c[0]]).filter(x => x > 0); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
const fmtAvg = n => nA((Math.round(n * 10) / 10).toFixed(1)).replace('.', '٫');
function scoreSel(name, v) { return selectHtml(name, [[5, '5 ممتاز'], [4, '4 جيد جدًا'], [3, '3 جيد'], [2, '2 مقبول'], [1, '1 ضعيف']], v || '', 'مش متقيّم'); }
function coachForm(id) {
  const x = id ? DB.get('coaches', id) : { name: '' };
  modal('<h3>' + (id ? 'تعديل مدرب' : 'مدرب جديد') + '</h3>' + field('الاسم', inp('name', x.name)) + field('التخصص', inp('specialty', x.specialty || '')) + field('الهاتف', inp('phone', x.phone || '', { num: 1, mode: 'tel' })) + field('المؤهلات والرخص', inp('quals', x.quals || '', { ph: 'مثال: رخصة C، دورة إسعافات' })) + field('تاريخ الالتحاق', dateField('join', x.joinDate || '')) + field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => { const n = val(m, 'name'); if (!n) return toast('اكتب الاسم'); const j = readDate(m, 'join'); if (j === null) return toast('تاريخ مش صحيح'); Object.assign(x, { name: n, specialty: val(m, 'specialty'), phone: toLat(val(m, 'phone')), quals: val(m, 'quals'), joinDate: j, notes: val(m, 'notes') }); await DB.put('coaches', x, (id ? 'تعديل مدرب: ' : 'إضافة مدرب: ') + n); closeModal(); render(); };
}
SCREENS.coach = async function (id) {
  const c = DB.get('coaches', id); if (!c) return { html: '<div class="empty">المدرب مش موجود</div>', title: 'مدرب', tab: 'more' };
  const gs = DB.all('groups').filter(g => g.coachId === id), nPl = gs.reduce((a, g) => a + DB.all('players').filter(p => p.groupId === g.id && p.regStatus !== 'منسحب').length, 0);
  const logs = DB.all('coachLogs').filter(l => l.coachId === id).sort((a, b) => b.date.localeCompare(a.date)); const cnt = k => logs.filter(l => l.kind === k).length;
  const html = '<h2>' + esc(c.name) + '</h2><div class="card plain"><p><b>التخصص:</b> ' + esc(c.specialty || '—') + '<br><b>الهاتف:</b> ' + esc(nA(c.phone || '—')) + '<br><b>المؤهلات:</b> ' + esc(c.quals || '—') + '<br><b>الالتحاق:</b> ' + (c.joinDate ? fmtDate(c.joinDate) : '—') + (c.notes ? '<br><b>ملاحظات:</b> ' + esc(c.notes) : '') + '</p><div class="row"><button class="btn grow" id="ed">تعديل</button><button class="btn dng" id="del">حذف</button></div></div>' +
    '<h3>المجموعات</h3><div class="list">' + (gs.length ? gs.map(g => '<div class="item"><div class="tx"><b>' + esc(g.name) + '</b><small>' + nA(DB.all('players').filter(p => p.groupId === g.id && p.regStatus !== 'منسحب').length) + ' لاعب</small></div></div>').join('') : '') + '</div><p>إجمالي اللاعبين معاه: <b>' + nA(nPl) + '</b></p>' +
    '<div class="row"><h3 class="grow" style="margin:12px 0 0">سجل الانضباط</h3><button class="btn red" id="addL">+ تسجيل</button></div><p>تأخر: ' + nA(cnt('تأخر')) + ' · غياب: ' + nA(cnt('غياب')) + ' · غياب بعذر: ' + nA(cnt('غياب بعذر')) + '</p><div class="list">' + (logs.length ? logs.map(l => '<div class="item" data-l="' + l.id + '"><div class="tx"><b>' + esc(l.kind) + ' · ' + fmtDate(l.date) + '</b><small>' + esc(l.note || '') + '</small></div></div>').join('') : '') + '</div>';
  return {
    html, title: 'مدرب', tab: 'more', mount: m => {
      m.querySelector('#ed').onclick = () => coachForm(id);
      m.querySelector('#del').onclick = async () => { if (await confirmBox('تمسح المدرب «' + c.name + '»؟ مجموعاته هتبقى بلا مدرب وسجل انضباطه هيتمسح.', 'مسح')) { for (const g of gs) { g.coachId = ''; await DB.put('groups', g, 'فك مدرب من مجموعة: ' + g.name); } for (const l of logs) await DB.del('coachLogs', l.id); await DB.del('coaches', id, 'حذف مدرب: ' + c.name); go('/groups'); } };
      const lf = lid => { const x = lid ? DB.get('coachLogs', lid) : { kind: 'تأخر', date: today(), note: '' }; modal('<h3>' + (lid ? 'تعديل سجل' : 'سجل جديد') + '</h3>' + field('النوع', selectHtml('kind', COACH_LOG, x.kind)) + field('التاريخ', dateField('date', x.date)) + field('ملاحظة', '<textarea name="note">' + esc(x.note || '') + '</textarea>') + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (lid ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const d = readDate(mm, 'date'); if (!d) return toast('حدد التاريخ'); Object.assign(x, { coachId: id, kind: val(mm, 'kind'), date: d, note: val(mm, 'note') }); await DB.put('coachLogs', x, x.kind + ' للمدرب: ' + c.name); closeModal(); render(); }; if (lid) $('#del').onclick = async () => { if (await confirmBox('تمسح السجل؟', 'مسح')) { await DB.del('coachLogs', lid, 'حذف سجل مدرب: ' + c.name); closeModal(); render(); } }; };
      m.querySelector('#addL').onclick = () => lf(); m.querySelectorAll('[data-l]').forEach(e => e.onclick = () => lf(e.getAttribute('data-l')));
    }
  };
};
SCREENS.evals = async function (pid) {
  const p = DB.get('players', pid); if (!p) return { html: '<div class="empty">اللاعب مش موجود</div>', title: 'تقييم', tab: 'players' };
  const es = DB.all('evals').filter(e => e.playerId === pid).sort((a, b) => b.date.localeCompare(a.date));
  const html = '<h2>التقييم الفني: ' + esc(p.name) + '</h2><button class="btn red full" id="add">+ تقييم جديد</button>' +
    (es.length ? '<p>عدد التقييمات: ' + nA(es.length) + ' · آخر متوسط: <b>' + fmtAvg(evalAvg(es[0])) + ' من 5</b>' + (es.length > 1 ? ' · قبلها: ' + fmtAvg(evalAvg(es[1])) : '') + '</p>' : '') +
    '<div class="list">' + (es.length ? es.map(e => '<div class="item" data-e="' + e.id + '"><div class="tx"><b>' + fmtDate(e.date) + ' · المتوسط ' + fmtAvg(evalAvg(e)) + '</b><small>' + EVAL_CRITERIA.filter(c => +e[c[0]] > 0).map(c => c[1] + ' ' + nA(e[c[0]])).join(' · ') + '</small>' + (e.evaluator ? '<small>المقيّم: ' + esc(e.evaluator) + '</small>' : '') + (e.notes ? '<small>' + esc(e.notes) + '</small>' : '') + '</div></div>').join('') : '') + '</div>';
  return {
    html, title: 'التقييم الفني', tab: 'players', mount: m => {
      const ef = eid => { const x = eid ? DB.get('evals', eid) : { date: today() }; const co = DB.all('coaches').map(c => [c.name, c.name]); if (x.evaluator && !co.find(c => c[0] === x.evaluator)) co.push([x.evaluator, x.evaluator]);
        modal('<h3>' + (eid ? 'تعديل تقييم' : 'تقييم جديد') + '</h3>' + field('التاريخ', dateField('date', x.date)) + EVAL_CRITERIA.map(c => field(c[1], scoreSel(c[0], x[c[0]]))).join('') + field('المقيّم', selectHtml('evaluator', co, x.evaluator || '', 'غير محدد')) + field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (eid ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const d = readDate(mm, 'date'); if (!d) return toast('حدد التاريخ'); const o = Object.assign(x, { playerId: pid, date: d, evaluator: val(mm, 'evaluator'), notes: val(mm, 'notes') }); EVAL_CRITERIA.forEach(c => { o[c[0]] = +val(mm, c[0]) || 0; }); if (!evalAvg(o)) return toast('قيّم معيار واحد على الأقل'); await DB.put('evals', o, 'تقييم فني للاعب: ' + p.name); closeModal(); render(); }; if (eid) $('#del').onclick = async () => { if (await confirmBox('تمسح التقييم؟', 'مسح')) { await DB.del('evals', eid, 'حذف تقييم: ' + p.name); closeModal(); render(); } }; };
      m.querySelector('#add').onclick = () => ef(); m.querySelectorAll('[data-e]').forEach(e => e.onclick = () => ef(e.getAttribute('data-e')));
    }
  };
};
const _playerScreen = SCREENS.player;
SCREENS.player = async function (id) {
  const r = await _playerScreen(id); const es = DB.all('evals').filter(e => e.playerId === id).sort((a, b) => b.date.localeCompare(a.date));
  const blk = '<h3>التقييم الفني</h3><div class="card plain">' + (es.length ? '<p>آخر تقييم: ' + fmtDate(es[0].date) + ' · المتوسط <b>' + fmtAvg(evalAvg(es[0])) + ' من 5</b></p>' : '<p>لسه ما اتعملش تقييم.</p>') + '<button class="btn full" data-go="/evals/' + id + '">' + (es.length ? 'كل التقييمات (' + nA(es.length) + ')' : 'إضافة تقييم') + '</button></div>';
  if (r.html) r.html = r.html.replace('<h3>البيانات</h3>', blk + '<h3>البيانات</h3>'); return r;
};

/* ---------- تقييم المدرب ---------- */
const COACH_CRITERIA = [['punct', 'الالتزام بالمواعيد'], ['plan', 'تحضير التدريب'], ['comm', 'التواصل مع اللاعبين'], ['par', 'التعامل مع أولياء الأمور'], ['disc', 'الانضباط والالتزام باللوائح']];
const cEvalAvg = e => { const v = COACH_CRITERIA.map(c => +e[c[0]]).filter(x => x > 0); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0; };
const _coachScreen = SCREENS.coach;
SCREENS.coach = async function (id) {
  const r = await _coachScreen(id); if (!DB.get('coaches', id)) return r;
  const es = DB.all('evals').filter(e => e.coachId === id).sort((a, b) => b.date.localeCompare(a.date));
  const blk = '<div class="row"><h3 class="grow" style="margin:12px 0 0">تقييم المدرب</h3><button class="btn red" id="addCE">+ تقييم</button></div>' + (es.length ? '<p>آخر متوسط: <b>' + fmtAvg(cEvalAvg(es[0])) + ' من 5</b> (' + fmtDate(es[0].date) + ')' + (es.length > 1 ? ' · قبله: ' + fmtAvg(cEvalAvg(es[1])) : '') + '</p>' : '') +
    '<div class="list">' + (es.length ? es.map(e => '<div class="item" data-ce="' + e.id + '"><div class="tx"><b>' + fmtDate(e.date) + ' · المتوسط ' + fmtAvg(cEvalAvg(e)) + '</b><small>' + COACH_CRITERIA.filter(c => +e[c[0]] > 0).map(c => c[1] + ' ' + nA(e[c[0]])).join(' · ') + '</small>' + (e.evaluator ? '<small>المقيّم: ' + esc(e.evaluator) + '</small>' : '') + (e.notes ? '<small>' + esc(e.notes) + '</small>' : '') + '</div></div>').join('') : '') + '</div>';
  r.html += blk; const om = r.mount; const c = DB.get('coaches', id);
  r.mount = m => {
    om && om(m);
    const ef = eid => { const x = eid ? DB.get('evals', eid) : { date: today(), evaluator: DB.user }; modal('<h3>' + (eid ? 'تعديل تقييم' : 'تقييم جديد') + ' للمدرب</h3>' + field('التاريخ', dateField('date', x.date)) + COACH_CRITERIA.map(k => field(k[1], scoreSel(k[0], x[k[0]]))).join('') + field('المقيّم', inp('evaluator', x.evaluator || '')) + field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (eid ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
      const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const d = readDate(mm, 'date'); if (!d) return toast('حدد التاريخ'); const o = Object.assign(x, { coachId: id, kind: 'coach', date: d, evaluator: val(mm, 'evaluator'), notes: val(mm, 'notes') }); COACH_CRITERIA.forEach(k => { o[k[0]] = +val(mm, k[0]) || 0; }); if (!cEvalAvg(o)) return toast('قيّم معيار واحد على الأقل'); try { await DB.put('evals', o, 'تقييم المدرب: ' + c.name); closeModal(); render(); } catch (e) { toast(e.message); } };
      if (eid) $('#del').onclick = async () => { if (await confirmBox('تمسح التقييم؟', 'مسح')) { try { await DB.del('evals', eid, 'حذف تقييم مدرب: ' + c.name); closeModal(); render(); } catch (e) { toast(e.message); } } }; };
    m.querySelector('#addCE').onclick = () => ef(); m.querySelectorAll('[data-ce]').forEach(e => e.onclick = () => ef(e.getAttribute('data-ce')));
  }; return r;
};
