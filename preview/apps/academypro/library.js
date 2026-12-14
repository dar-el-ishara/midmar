/* الدفاتر الجاهزة ومكتبة النماذج: دفاتر للطباعة، نماذج قابلة للتعبئة والحفظ والطباعة */
const NB_ROWS = 20;

// ---------- الدفاتر ----------
const NOTEBOOKS = [
  { id: 'staffatt', name: 'دفتر الحضور والانصراف', cols: [['التاريخ', 1.6], ['الاسم', 2.4], ['الحضور', 1.2], ['الانصراف', 1.2], ['التوقيع', 1.8]] },
  { id: 'players', name: 'دفتر اللاعبين', cols: [['م', .5], ['الاسم', 2.6], ['رقم التسجيل', 1.2], ['الميلاد', 1.3], ['الفئة', 1.3], ['المجموعة', 1.6], ['ولي الأمر', 2], ['الهاتف', 1.6]], fill: () => DB.all('players').slice().sort((a, b) => sortAr(a.name, b.name)).map((p, i) => { const par = p.parentId ? DB.get('parents', p.parentId) : null; return [nA(i + 1), p.name, nA(p.regNo || ''), fmtDate(p.birth), categoryOf(p), (groupOf(p) || {}).name || '', par ? par.name : '', nA((par && par.phone) || p.phone || '')]; }) },
  { id: 'parents', name: 'دفتر أولياء الأمور', cols: [['م', .5], ['الاسم', 2.4], ['الصلة', 1.3], ['الهاتف', 1.7], ['واتساب', 1.7], ['اللاعب', 2.4], ['ملاحظات', 2]], fill: () => DB.all('parents').slice().sort((a, b) => sortAr(a.name, b.name)).map((p, i) => { const pl = DB.all('players').find(x => x.parentId === p.id); return [nA(i + 1), p.name, p.relation || '', nA(p.phone || ''), nA(p.whatsapp || ''), pl ? pl.name : '', p.notes || '']; }) },
  { id: 'cards', name: 'دفتر الكروت والتسجيلات', cols: [['م', .5], ['اللاعب', 2.6], ['الكارت', 1.8], ['الحالة', 1.2], ['الاستلام', 1.5], ['التسليم', 1.5], ['التوقيع', 1.8]], fill: () => cardRows().sort((a, b) => sortAr(a.p.name, b.p.name)).map((r, i) => [nA(i + 1), r.p.name, r.t ? r.t.name : '', r.c ? r.c.status : 'لم يُطلب', r.c && r.c.receivedDate ? fmtDate(r.c.receivedDate) : '', r.c && r.c.deliveredDate ? fmtDate(r.c.deliveredDate) : '', '']) },
  { id: 'matches', name: 'دفتر المباريات', cols: [['التاريخ', 1.6], ['المنافس', 2.4], ['المكان', 2], ['النتيجة', 1.4], ['ملاحظات', 2.6]], fill: () => DB.all('matches').slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || ''))).map(m => [fmtDate(m.date), m.opponent || '', m.place || '', (m.result && m.result.our != null) ? nA(m.result.our) + ' - ' + nA(m.result.their) : '', m.notes || '']) },
  { id: 'results', name: 'دفتر النتائج', cols: [['التاريخ', 1.6], ['المنافس', 2.2], ['لنا', .8], ['لهم', .8], ['النتيجة', 1.2], ['الهدافون', 3.4]], fill: () => DB.all('matches').filter(m => m.result && m.result.our != null).map(m => [fmtDate(m.date), m.opponent || '', nA(m.result.our), nA(m.result.their), m.result.our > m.result.their ? 'فوز' : (m.result.our === m.result.their ? 'تعادل' : 'خسارة'), mGoals(m).map(g => pName(g.playerId)).join('، ')]) },
  { id: 'coaches', name: 'دفتر المدربين', cols: [['م', .5], ['الاسم', 2.6], ['التخصص', 2], ['الهاتف', 1.8], ['المجموعة', 2.2], ['ملاحظات', 2]], fill: () => DB.all('coaches').slice().sort((a, b) => sortAr(a.name, b.name)).map((c, i) => { const g = DB.all('groups').find(x => x.coachId === c.id); return [nA(i + 1), c.name, c.specialty || '', nA(c.phone || ''), g ? g.name : '', c.notes || '']; }) },
  { id: 'money', name: 'دفتر المصروفات والإيرادات', cols: [['التاريخ', 1.5], ['البيان', 3.4], ['إيراد', 1.4], ['مصروف', 1.4], ['الرصيد', 1.4]], fill: () => {
      const rows = DB.all('payments').map(p => ({ d: p.date, t: 'دفعة ' + ((DB.get('players', p.playerId) || {}).name || ''), in: +p.amount || 0, out: 0 }))
        .concat(DB.all('expenses').map(e => ({ d: e.date, t: e.category + (e.note ? ' · ' + e.note : ''), in: 0, out: +e.amount || 0 })))
        .sort((a, b) => String(a.d || '').localeCompare(String(b.d || '')));
      let bal = 0; return rows.map(r => { bal = r2(bal + r.in - r.out); return [fmtDate(r.d), r.t, r.in ? money(r.in) : '', r.out ? money(r.out) : '', money(bal)]; });
    } },
  { id: 'complaints', name: 'دفتر الشكاوى والمقترحات', cols: [['التاريخ', 1.5], ['مقدم الشكوى', 2.2], ['الموضوع', 2.6], ['الإجراء', 2.2], ['الحالة', 1.2], ['المتابعة', 1.3]], fill: () => DB.all('complaints').slice().sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))).map(c => [fmtDate(c.date), c.from || '', c.subject || '', c.action || '', c.status || '', c.followDate ? fmtDate(c.followDate) : '']) },
  { id: 'meetings', name: 'دفتر الاجتماعات', cols: [['التاريخ', 1.5], ['الموضوع', 2.6], ['الحاضرون', 2.4], ['القرارات', 3], ['المسؤول', 1.6]] },
  { id: 'decisions', name: 'دفتر القرارات الإدارية', cols: [['التاريخ', 1.5], ['رقم القرار', 1.2], ['الموضوع', 2.6], ['القرار', 3.4], ['المسؤول', 1.6]], fill: () => DB.all('inst').filter(x => x.kind === 'قرار إداري').map(x => [fmtDate(x.date), nA(x.letterNo || ''), x.title || '', x.body || '', x.addressee || '']) },
  { id: 'tasks', name: 'دفتر المهام اليومية', cols: [['التاريخ', 1.5], ['المهمة', 3.6], ['المسؤول', 1.8], ['الحالة', 1.2], ['ملاحظات', 2]] },
  { id: 'notes', name: 'دفتر الملاحظات العامة', lines: true },
  { id: 'equipment', name: 'دفتر متابعة المعدات والأدوات', cols: [['م', .5], ['الصنف', 2.6], ['العدد', 1], ['الحالة', 1.4], ['المسؤول', 2], ['ملاحظات', 2.2]] },
  { id: 'awards', name: 'دفتر الإنجازات والتكريمات', cols: [['التاريخ', 1.5], ['اللاعب', 2.4], ['الإنجاز', 3], ['التكريم', 2], ['ملاحظات', 1.6]] }
];

async function printNotebook(id, opts) {
  const nb = NOTEBOOKS.find(x => x.id === id); if (!nb) throw new Error('الدفتر مش موجود');
  const pages = Math.max(1, Math.min(5, opts.pages || 1)), fillData = !!opts.fill && !!nb.fill;
  const doc = await newDoc({ size: opts.size || 'A4', margin: 15, landscape: !!nb.cols && nb.cols.length > 6, title: nb.name, subtitle: (getProfile().name || '') + ' · ' + fmtDate(today()), repeatHeader: true });
  let dataRows = [];
  if (fillData) { try { dataRows = nb.fill(); } catch (e) { dataRows = []; } }
  if (dataRows.length) {
    doc.h2('المسجّل عندك (' + nA(dataRows.length) + ')');
    doc.table(nb.cols.map(c => ({ h: c[0], w: c[1], align: (c[1] <= 1.3 ? 'c' : 'l') })), dataRows, { rowLines: 1.4, size: 9 });
  }
  const cols = nb.cols ? nb.cols : [['', 1]];
  for (let pg = 0; pg < pages; pg++) {
    if (pg > 0) doc.newPage(false);
    doc.h2(nb.lines ? 'صفحة ملاحظات' : 'صفحة فارغة للتعبئة بالقلم');
    if (nb.lines) {
      const rows = []; for (let i = 0; i < NB_ROWS; i++) rows.push(['']);
      doc.table([{ h: '', w: 1 }], rows, { rowLines: 1.7, size: 9 });
    } else {
      const rows = []; for (let i = 0; i < NB_ROWS; i++) rows.push(cols.map(() => ''));
      doc.table(cols.map(c => ({ h: c[0], w: c[1], align: (c[1] <= 1.3 ? 'c' : 'l') })), rows, { rowLines: 1.7, size: 9 });
    }
  }
  return { name: safeName('دفتر-' + nb.name + '-' + today()) + '.pdf', bytes: await doc.save() };
}

// ---------- مكتبة النماذج ----------
// kind: 'form' = نموذج بيتعبّى ويتحفظ، 'report' = تقرير بيتولد من بياناتك
const FORMS = [
  { id: 'reg_player', name: 'استمارة تسجيل لاعب', kind: 'form', fields: [
    ['name', 'اسم اللاعب', 'text'], ['birth', 'تاريخ الميلاد', 'date'], ['birthPlace', 'مكان الميلاد', 'text'],
    ['school', 'المدرسة', 'text'], ['phone', 'هاتف اللاعب', 'num'], ['groupId', 'المجموعة', 'groups'],
    ['joinDate', 'تاريخ الانضمام', 'date'], ['prevClub', 'نادي أو أكاديمية سابقة', 'text'],
    ['parentName', 'اسم ولي الأمر', 'text'], ['parentPhone', 'هاتف ولي الأمر', 'num'],
    ['medical', 'معلومات طبية أو حساسية', 'long'], ['notes', 'ملاحظات', 'long']] },
  { id: 'parent_data', name: 'استمارة بيانات ولي أمر', kind: 'form', fields: [
    ['name', 'الاسم', 'text'], ['relation', 'الصلة باللاعب', 'text'], ['phone', 'الهاتف', 'num'],
    ['whatsapp', 'واتساب', 'num'], ['job', 'العمل', 'text'], ['address', 'العنوان', 'text'],
    ['playerName', 'اسم اللاعب', 'text'], ['notes', 'ملاحظات', 'long']] },
  { id: 'parent_consent', name: 'استمارة موافقة ولي الأمر', kind: 'form', fields: [
    ['playerName', 'اسم اللاعب', 'text'], ['birth', 'تاريخ الميلاد', 'date'], ['groupId', 'المجموعة', 'groups'],
    ['parentName', 'اسم ولي الأمر', 'text'], ['phone', 'الهاتف', 'num'],
    ['notes', 'أي تحفظات أو ملاحظات', 'long']],
    intro: 'أقر أنا ولي أمر اللاعب المذكور أعلاه بأنني قرأت لوائح الأكاديمية ووافقت على الآتي:\n1. مشاركة ابني في التدريبات والمباريات والأنشطة.\n2. التصوير داخل التدريبات والمباريات لأغراض الأكاديمية.\n3. الإسعافات الأولية عند الحاجة، وإبلاغي بأي إصابة.\n4. الالتزام بسداد الاشتراكات في مواعيدها.\n5. إبلاغ الأكاديمية بأي حالة صحية تؤثر على اللاعب.' },
  { id: 'absence_sheet', name: 'كشف غياب', kind: 'form', fields: [
    ['groupId', 'المجموعة', 'groups'], ['month', 'الشهر', 'date'], ['notes', 'ملاحظات', 'long']], table: 'group' },
  { id: 'coach_report', name: 'تقرير مدرب', kind: 'form', fields: [
    ['coachId', 'المدرب', 'coaches'], ['period', 'الفترة', 'text'], ['groupId', 'المجموعة', 'groups'],
    ['players', 'حالة اللاعبين', 'long'], ['positives', 'إيجابيات', 'long'], ['issues', 'مشكلات', 'long'],
    ['recommendations', 'توصيات', 'long']] },
  { id: 'meeting', name: 'محضر اجتماع', kind: 'form', fields: [
    ['date', 'تاريخ الاجتماع', 'date'], ['place', 'المكان', 'text'], ['title', 'الموضوع', 'text'],
    ['attendees', 'الحاضرون', 'long'], ['agenda', 'جدول الأعمال', 'long'], ['decisions', 'القرارات', 'long'],
    ['owner', 'المسؤول عن التنفيذ', 'text'], ['nextDate', 'موعد المتابعة', 'date']] },
  { id: 'complaint', name: 'استمارة شكوى', kind: 'form', fields: [
    ['date', 'التاريخ', 'date'], ['name', 'مقدم الشكوى', 'text'], ['phone', 'الهاتف', 'num'],
    ['playerName', 'اللاعب', 'text'], ['subject', 'الموضوع', 'text'], ['details', 'تفاصيل الشكوى', 'long'],
    ['action', 'الإجراء المتخذ', 'long']] },
  { id: 'suggestion', name: 'استمارة اقتراح', kind: 'form', fields: [
    ['date', 'التاريخ', 'date'], ['name', 'مقدم الاقتراح', 'text'], ['phone', 'الهاتف', 'num'],
    ['subject', 'الموضوع', 'text'], ['details', 'تفاصيل الاقتراح', 'long'], ['action', 'الرد أو الإجراء', 'long']] },
  { id: 'cards_handover', name: 'استمارة تسليم واستلام كروت', kind: 'form', fields: [
    ['date', 'التاريخ', 'date'], ['playerName', 'اللاعب', 'text'], ['cards', 'الكروت المسلّمة', 'long'],
    ['receivedBy', 'اسم المستلم', 'text'], ['deliveredBy', 'اسم المسلّم', 'text'], ['notes', 'ملاحظات', 'long']] },
  { id: 'equipment_custody', name: 'استمارة عهدة معدات', kind: 'form', fields: [
    ['date', 'التاريخ', 'date'], ['item', 'الصنف', 'text'], ['qty', 'العدد', 'num'],
    ['condition', 'الحالة عند التسليم', 'text'], ['owner', 'المسؤول عن العهدة', 'text'],
    ['returnDate', 'تاريخ الإرجاع', 'date'], ['notes', 'ملاحظات', 'long']] },
  { id: 'weekly_plan', name: 'خطة عمل أسبوعية', kind: 'form', fields: [
    ['week', 'بداية الأسبوع', 'date'], ['goals', 'أهداف الأسبوع', 'long'], ['sessions', 'الحصص والتدريبات', 'long'],
    ['matches', 'المباريات', 'long'], ['tasks', 'المهام', 'long'], ['notes', 'ملاحظات', 'long']] },
  { id: 'monthly_plan', name: 'خطة عمل شهرية', kind: 'form', fields: [
    ['month', 'الشهر', 'date'], ['goals', 'أهداف الشهر', 'long'], ['activities', 'الأنشطة والفعاليات', 'long'],
    ['budget', 'الميزانية التقديرية (ج.م)', 'num'], ['notes', 'ملاحظات', 'long']] },
  // تقارير بتتولد من بياناتك
  { id: 'att_sheet', name: 'كشف حضور', kind: 'report', go: '/print' },
  { id: 'match_sheet', name: 'كشف مباراة', kind: 'report', go: '/matches' },
  { id: 'match_report', name: 'تقرير مباراة', kind: 'report', go: '/matches' },
  { id: 'match_check', name: 'قائمة مراجعة يوم المباراة', kind: 'report', go: '/matches' },
  { id: 'player_eval', name: 'تقييم لاعب', kind: 'report', go: '/players' },
  { id: 'coach_eval', name: 'تقييم مدرب', kind: 'report', go: '/groups' },
  { id: 'letter', name: 'خطاب رسمي', kind: 'report', go: '/inst' },
  { id: 'month_report', name: 'تقرير شهري للإدارة', kind: 'report', go: '/inst' },
  { id: 'exp_report', name: 'تقرير مصروفات', kind: 'report', go: '/money' },
  { id: 'receipt', name: 'إيصال استلام', kind: 'report', go: '/payments' }
];
const formDef = id => FORMS.find(f => f.id === id);

SCREENS.library = async function () {
  const nb = NOTEBOOKS.map(n => '<div class="item" data-nb="' + n.id + '"><div class="tx"><b>' + esc(n.name) + '</b><small>' + (n.lines ? 'سطور للكتابة' : 'جدول ' + nA(n.cols.length) + ' أعمدة') + (n.fill ? ' · يتحط فيه بياناتك' : '') + '</small></div><span>‹</span></div>').join('');
  const fm = FORMS.map(f => '<div class="item" data-form="' + f.id + '"><div class="tx"><b>' + esc(f.name) + '</b><small>' + (f.kind === 'form' ? 'نموذج يتعبّى ويتحفظ' : 'بيتولد من بياناتك') + '</small></div><span class="chip out">' + (f.kind === 'form' ? 'نموذج' : 'تقرير') + '</span></div>').join('');
  return {
    html: '<h2>الدفاتر والنماذج</h2><p style="color:var(--mute)">الدفاتر بتتطبع فاضية للتعبئة بالقلم، أو فيها بياناتك. النماذج بتتعبّى جوه التطبيق وتتحفظ وتتطبع.</p>' +
      '<h3>الدفاتر (' + nA(NOTEBOOKS.length) + ')</h3><div class="list">' + nb + '</div>' +
      '<h3>مكتبة النماذج (' + nA(FORMS.length) + ')</h3><div class="list">' + fm + '</div>' +
      '<h3>صفحة فاضية تخصصها</h3><button class="btn red full" id="blankP">صفحة فارغة بعنوان وأعمدة من اختيارك</button>',
    title: 'الدفاتر والنماذج', tab: 'more', mount: m => {
      m.querySelectorAll('[data-nb]').forEach(e => e.onclick = () => notebookForm(e.getAttribute('data-nb')));
      m.querySelectorAll('[data-form]').forEach(e => e.onclick = () => {
        const f = formDef(e.getAttribute('data-form'));
        if (f.kind === 'report') go(f.go); else go('/forms/' + f.id);
      });
      m.querySelector('#blankP').onclick = () => blankPageForm();
    }
  };
};

function notebookForm(id) {
  const nb = NOTEBOOKS.find(x => x.id === id); if (!nb) return;
  modal('<h3>' + esc(nb.name) + '</h3>' + field('عدد الصفحات الفاضية', selectHtml('pages', [1, 2, 3, 4, 5].map(x => [x, nA(x)]), 1)) +
    field('مقاس الورق', selectHtml('size', ['A4', 'A5', 'A3'], 'A4')) +
    (nb.fill ? '<label class="row" style="justify-content:flex-start;gap:10px;padding:6px 0"><input type="checkbox" name="fill" checked style="width:26px;height:26px"><span>ابدأ بالبيانات المسجّلة عندك وبعدها صفحات فاضية</span></label>' : '') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">إنشاء PDF</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    $('#ok').textContent = 'جاري الإنشاء...'; $('#ok').disabled = true;
    try {
      const fc = m.querySelector('[name=fill]');
      const res = await printNotebook(id, { pages: +val(m, 'pages'), size: val(m, 'size'), fill: fc ? fc.checked : false });
      closeModal(); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf');
    } catch (e) { closeModal(); toast('فشل: ' + (e.message || e)); }
  };
}

function blankPageForm() {
  modal('<h3>صفحة فارغة</h3>' + field('العنوان', inp('title', '', { ph: 'مثال: سجل الزيارات' })) +
    field('الأعمدة (بينها فاصلة)', inp('cols', '', { ph: 'التاريخ، الاسم، الملاحظات' })) +
    field('عدد الصفوف', selectHtml('rows', [10, 15, 20, 25, 30].map(x => [x, nA(x)]), 20)) +
    field('مقاس الورق', selectHtml('size', ['A4', 'A5', 'A3'], 'A4')) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">إنشاء PDF</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const title = val(m, 'title') || 'صفحة فارغة';
    const cols = val(m, 'cols').split(/[,،]/).map(x => x.trim()).filter(Boolean);
    const rows = +val(m, 'rows') || 20;
    $('#ok').textContent = 'جاري الإنشاء...'; $('#ok').disabled = true;
    try {
      const doc = await newDoc({ size: val(m, 'size'), margin: 15, title, subtitle: (getProfile().name || '') + ' · ' + fmtDate(today()), repeatHeader: true });
      const cc = (cols.length ? cols : ['']).map(c => ({ h: c, w: 1 }));
      const rr = []; for (let i = 0; i < rows; i++) rr.push(cc.map(() => ''));
      doc.table(cc, rr, { rowLines: 1.7, size: 10 });
      const bytes = await doc.save(); const name = safeName('صفحة-' + title + '-' + today()) + '.pdf';
      closeModal(); const r = await saveFile(name, bytes, 'application/pdf'); savedBox(name, r, 'application/pdf');
    } catch (e) { closeModal(); toast('فشل: ' + (e.message || e)); }
  };
}

// ---------- تعبئة النماذج ----------
function formFieldsHtml(def, v) {
  return def.fields.map(([k, label, t]) => {
    const cur = v[k] || '';
    if (t === 'long') return field(label, '<textarea name="' + k + '" style="min-height:90px">' + esc(cur) + '</textarea>');
    if (t === 'date') return field(label, dateField(k, cur));
    if (t === 'num') return field(label, inp(k, cur, { num: true }));
    if (t === 'groups') return field(label, selectHtml(k, DB.all('groups').map(g => [g.id, g.name]), cur, 'بلا'));
    if (t === 'coaches') return field(label, selectHtml(k, DB.all('coaches').map(c => [c.id, c.name]), cur, 'بلا'));
    return field(label, inp(k, cur));
  }).join('');
}
function readFormFields(root, def) {
  const out = {};
  def.fields.forEach(([k, label, t]) => {
    if (t === 'date') out[k] = readDate(root, k) || '';
    else out[k] = val(root, k);
  });
  return out;
}

SCREENS.forms = async function (kind) {
  const def = formDef(kind); if (!def || def.kind !== 'form') return { html: '<div class="empty">النموذج مش موجود</div>', title: 'نموذج' };
  const saved = DB.all('forms').filter(f => f.kind === kind).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  return {
    html: '<h2>' + esc(def.name) + '</h2><div class="row"><button class="btn red" id="newF">+ ' + esc(def.name) + ' جديد</button><a class="btn" data-go="/library">المكتبة</a></div>' +
      (saved.length ? '<div class="list" style="margin-top:12px">' + saved.map(f => '<div class="item" data-fill="' + f.id + '"><div class="tx"><b>' + esc(f.title || def.name) + '</b><small>' + fmtTs(f.createdAt || Date.now()) + '</small></div><span>‹</span></div>').join('') + '</div>'
        : ''),
    title: def.name, tab: 'more', mount: m => {
      m.querySelector('#newF').onclick = () => go('/formfill/' + kind + '/new');
      m.querySelectorAll('[data-fill]').forEach(e => e.onclick = () => go('/formfill/' + kind + '/' + e.getAttribute('data-fill')));
    }
  };
};

SCREENS.formfill = async function (kind, id) {
  const def = formDef(kind); if (!def || def.kind !== 'form') return { html: '<div class="empty">النموذج مش موجود</div>', title: 'نموذج' };
  const isNew = !id || id === 'new';
  const x = isNew ? { kind, fields: {} } : DB.get('forms', id);
  if (!x) return { html: '<div class="empty">النموذج مش موجود</div>', title: 'نموذج' };
  const v = x.fields || {};
  const html = '<h2>' + esc(def.name) + '</h2>' +
    (def.intro ? '<div class="card plain"><small style="color:var(--mute)">نص النموذج</small><p style="white-space:pre-line">' + esc(def.intro) + '</p></div>' : '') +
    '<div class="card">' + field('عنوان النموذج', inp('ftitle', x.title, { ph: def.name })) + formFieldsHtml(def, v) + '</div>' +
    '<div class="row" style="margin-top:12px"><button class="btn red grow" id="svF">حفظ</button><button class="btn grow" id="svP">حفظ وطباعة</button>' +
    (isNew ? '' : '<button class="btn dng" id="delF">حذف</button>') + '</div>';
  return {
    html, title: def.name, tab: 'more', mount: m => {
      const collect = () => Object.assign({}, x, { kind, title: val(m, 'ftitle') || def.name, fields: readFormFields(m, def) });
      const save = async () => { const o = collect(); try { return await DB.put('forms', o, 'نموذج: ' + def.name); } catch (e) { toast(e.message); return null; } };
      m.querySelector('#svF').onclick = async () => { const s = await save(); if (s) { toast('اتحفظ النموذج'); go('/forms/' + kind); } };
      m.querySelector('#svP').onclick = async () => {
        const s = await save(); if (!s) return;
        try { const res = await reportForm(kind, s.id); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
      };
      const d = m.querySelector('#delF');
      if (d) d.onclick = async () => { if (await confirmBox('تمسح النموذج ده؟', 'مسح')) { try { await DB.del('forms', x.id, 'حذف نموذج'); go('/forms/' + kind); } catch (e) { toast(e.message); } } };
    }
  };
};

async function reportForm(kind, id) {
  const def = formDef(kind), x = DB.get('forms', id);
  if (!def || !x) throw new Error('النموذج مش موجود');
  const v = x.fields || {};
  const doc = await newDoc({ size: 'A4', margin: 16, title: x.title || def.name, subtitle: fmtDate(today()) });
  if (def.intro) { doc.text(def.intro, { size: 10.5 }); doc.gap(4); }
  const pairs = def.fields.map(([k, label, t]) => {
    if (t === 'groups') return [label, (DB.get('groups', v[k]) || {}).name || ''];
    if (t === 'coaches') return [label, (DB.get('coaches', v[k]) || {}).name || ''];
    if (t === 'date') return [label, v[k] ? fmtDate(v[k]) : ''];
    return [label, v[k] || ''];
  }).filter(p => p[1] !== '' && p[1] != null);
  const short = pairs.filter(p => String(p[1]).length <= 60), long = pairs.filter(p => String(p[1]).length > 60);
  if (short.length) doc.fields(short, 2);
  long.forEach(p => { doc.h2(p[0]); doc.text(String(p[1])); });
  if (def.table === 'group' && v.groupId) {
    const ps = DB.all('players').filter(p => p.groupId === v.groupId && p.regStatus !== 'منسحب').sort((a, b) => sortAr(a.name, b.name));
    if (ps.length) { doc.h2('اللاعبون'); doc.table([{ h: 'م', w: .5, align: 'c' }, { h: 'اسم اللاعب', w: 3.4 }, { h: 'الحضور', w: 1 }, { h: 'الغياب', w: 1 }, { h: 'السبب', w: 2.6 }, { h: 'التوقيع', w: 1.6 }], ps.map((p, i) => [nA(i + 1), p.name, '', '', '', '']), { rowLines: 1.6 }); }
  }
  doc.text('توقيع المسؤول: ....................', { size: 10.5 });
  return { name: safeName('نموذج-' + def.name + '-' + today()) + '.pdf', bytes: await doc.save() };
}
