/* المؤسسة الأم: قرارات، تعليمات، طلبات، موافقات، اجتماعات، مشكلات، احتياجات، خطابات */
const I_KINDS = ['قرار إداري', 'تعليمة من الإدارة', 'طلب للإدارة', 'موافقة', 'اجتماع', 'مشكلة تحتاج تدخل', 'احتياج أو مستلزم', 'خطاب رسمي'];
const I_STAT = ['مفتوح', 'قيد المتابعة', 'تمت الموافقة', 'مرفوض', 'مغلق'];
function instItem(x) {
  const late = x.dueDate && x.dueDate < today() && x.status !== 'مغلق' && x.status !== 'تمت الموافقة' && x.status !== 'مرفوض';
  return '<div class="item" data-inst="' + x.id + '"><div class="tx"><b>' + esc(x.title || '—') + '</b><small>' + esc(x.kind) + ' · ' + fmtDate(x.date) + (x.letterNo ? ' · خطاب ' + nA(x.letterNo) : '') + (x.dueDate ? ' · متابعة ' + fmtDate(x.dueDate) : '') + '</small></div>' +
    '<span class="chip ' + (x.status === 'مغلق' || x.status === 'تمت الموافقة' ? 'ink' : x.status === 'مرفوض' ? 'red' : 'out') + '">' + esc(x.status) + '</span>' + (late ? '<span class="chip red">متأخر</span>' : '') + '</div>';
}
SCREENS.inst = async function (kind) {
  const k = kind || 'الكل';
  const all = DB.all('inst').slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  const list = k === 'الكل' ? all : all.filter(x => x.kind === k);
  const open = all.filter(x => x.status === 'مفتوح' || x.status === 'قيد المتابعة').length;
  const late = all.filter(x => x.dueDate && x.dueDate < today() && ['مفتوح', 'قيد المتابعة'].includes(x.status)).length;
  const letters = all.filter(x => x.kind === 'خطاب رسمي').length;
  const html = '<h2>المؤسسة الأم</h2><div class="grid"><div class="stat"><b>' + nA(open) + '</b><span>مفتوح أو قيد المتابعة</span></div><div class="stat' + (late ? ' alert' : '') + '"><b>' + nA(late) + '</b><span>متابعة متأخرة</span></div><div class="stat"><b>' + nA(all.length) + '</b><span>إجمالي البنود</span></div><div class="stat"><b>' + nA(letters) + '</b><span>خطابات رسمية</span></div></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn red" id="addI">+ بند جديد</button><button class="btn" id="prM">تقرير أداء الشهر</button></div>' +
    '<div class="row" style="flex-wrap:wrap;margin:12px 0">' + ['الكل'].concat(I_KINDS).map(x => '<a class="btn sm' + (x === k ? ' red' : '') + '" data-go="/inst/' + encodeURIComponent(x) + '">' + x + '</a>').join('') + '</div>' +
    '<div class="list">' + (list.length ? list.map(instItem).join('') : '') + '</div>';
  return {
    html, title: 'المؤسسة الأم', tab: 'more', mount: m => {
      m.querySelector('#addI').onclick = () => instForm();
      m.querySelector('#prM').onclick = () => printInstMonth();
      m.querySelectorAll('[data-inst]').forEach(e => e.onclick = () => instForm(e.getAttribute('data-inst')));
    }
  };
};
function instForm(id) {
  const x = id ? DB.get('inst', id) : { kind: 'قرار إداري', status: 'مفتوح', date: today() };
  if (!x) return;
  const isLetter = x.kind === 'خطاب رسمي';
  modal('<h3>' + (id ? 'تعديل بند' : 'بند جديد') + '</h3>' + field('النوع', selectHtml('kind', I_KINDS, x.kind)) + field('الموضوع', inp('title', x.title)) +
    field('التاريخ', dateField('date', x.date)) + field('الحالة', selectHtml('status', I_STAT, x.status)) +
    field('تاريخ المتابعة', dateField('dueDate', x.dueDate)) +
    field('رقم الخطاب', inp('letterNo', x.letterNo, { num: true })) + field('الجهة المرسل إليها', inp('addressee', x.addressee)) +
    field('المرفقات', inp('attachments', x.attachments, { ph: 'مثال: كشف لاعبين، فاتورة' })) +
    field('التفاصيل', '<textarea name="body">' + esc(x.body || '') + '</textarea>') +
    field('الرد أو النتيجة', '<textarea name="reply">' + esc(x.reply || '') + '</textarea>') +
    '<div class="row"><button class="btn" id="prL">طباعة الخطاب PDF</button></div>' +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  const save = async () => {
    const d = readDate(m, 'date'); if (!d) { toast('حدد التاريخ'); return null; }
    const o = Object.assign({}, x, { kind: val(m, 'kind'), title: val(m, 'title'), date: d, status: val(m, 'status'), dueDate: readDate(m, 'dueDate') || '', letterNo: toLat(val(m, 'letterNo')), addressee: val(m, 'addressee'), attachments: val(m, 'attachments'), body: val(m, 'body'), reply: val(m, 'reply') });
    if (!o.title) { toast('اكتب الموضوع'); return null; }
    try { return await DB.put('inst', o, 'مؤسسة: ' + o.kind + ' - ' + o.title); } catch (e) { toast(e.message); return null; }
  };
  $('#ok').onclick = async () => { const s2 = await save(); if (s2) { closeModal(); render(); } };
  const pl = m.querySelector('#prL'); if (pl) pl.onclick = async () => { const s2 = await save(); if (s2) { closeModal(); render(); printLetter(s2.id); } };
  const kd = m.querySelector('[name=kind]'); const syncLetter = () => { if (pl) pl.style.display = kd.value === 'خطاب رسمي' ? '' : 'none'; }; kd.onchange = syncLetter; syncLetter();
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح البند؟', 'مسح')) { try { await DB.del('inst', id, 'حذف بند مؤسسة'); closeModal(); render(); } catch (e) { toast(e.message); } } };
}
async function printLetter(id) {
  const x = DB.get('inst', id); if (!x) return;
  try { const res = await reportLetter({ size: 'A4', margin: 18, landscape: false }, { id }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}
async function printInstMonth() {
  try { const res = await reportInstMonth({ size: 'A4', margin: 15, landscape: false }, { mk: mkNow() }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}
