/* أولياء الأمور، الشكاوى والاستفسارات، سجل الاتصالات، مكتبة الردود */
const CTYPES = ['شكوى', 'استفسار', 'اقتراح', 'طلب'];
const CSTAT = ['جديدة', 'قيد المتابعة', 'تم الحل', 'مغلقة بدون حل'];
const CTACT = ['مكالمة', 'واتساب', 'مقابلة', 'رسالة'];
const REPLY_CATS = ['ترحيب', 'شرح النظام', 'استفسار', 'اعتذار', 'ولي أمر غاضب', 'اعتراض', 'اشتراكات', 'حضور', 'مواعيد', 'مباريات', 'أوراق', 'شكر'];
const SEED_REPLIES = [
  ['الترحيب بولي أمر جديد', 'ترحيب', 'أهلًا بحضرتك يا {ولي_الأمر} في {الأكاديمية}. سعداء بانضمام {اللاعب} لينا. هبعتلك مواعيد التدريب والأوراق المطلوبة، وأنا موجود لأي سؤال.'],
  ['شرح نظام الأكاديمية', 'شرح النظام', 'أهلًا يا {ولي_الأمر}. نظام {الأكاديمية}: التدريب في مواعيد ثابتة لمجموعة {اللاعب}، الحضور بيتسجل في كل حصة، والكروت والأوراق بتتسلم عن طريق الإدارة. لو في أي حاجة مش واضحة قولي.'],
  ['الرد على الاستفسارات', 'استفسار', 'شكرًا لسؤالك يا {ولي_الأمر}. هراجع الموضوع وأرد على حضرتك النهاردة بالتفاصيل إن شاء الله.'],
  ['الاعتذار عن مشكلة', 'اعتذار', 'أعتذر لحضرتك يا {ولي_الأمر} عن اللي حصل مع {اللاعب}. الموضوع واخد اهتمامنا وهنتابعه ونرجعلك بالحل في أقرب وقت.'],
  ['التعامل مع ولي أمر غاضب', 'ولي أمر غاضب', 'حضرتك عندك حق تتضايق يا {ولي_الأمر}، وأنا فاهم قلقك على {اللاعب}. مش هقاطعك. قولي اللي حصل بالتفصيل وأنا هسجله وأتابعه بنفسي، ونتفق على خطوة واضحة وموعد رد.'],
  ['الاعتراض على مشاركة اللاعب', 'اعتراض', 'يا {ولي_الأمر}، قرار المشاركة بيتحدد بالمدرب حسب الجاهزية والغياب والمركز، مش بشكل شخصي. {اللاعب} عنده فرصة، وممكن نتكلم مع المدرب ونوضحلك إيه المطلوب لزيادة وقت لعبه.'],
  ['الاعتراض على التقييم الفني', 'اعتراض', 'شكرًا لصراحتك يا {ولي_الأمر}. التقييم بيتبني على ملاحظات التدريب. ممكن نحدد ميعاد نعرضلك فيه نقاط قوة {اللاعب} وإيه اللي محتاج تحسين وخطة لده.'],
  ['الاستفسار عن الاشتراكات', 'اشتراكات', 'أهلًا يا {ولي_الأمر}. بخصوص اشتراك {اللاعب}، هراجع السجل وأبعتلك الحالة والمبلغ المستحق إن وجد.'],
  ['الغياب المتكرر', 'حضور', 'أهلًا يا {ولي_الأمر}. لاحظنا غياب {اللاعب} في الفترة الأخيرة. نطمن إن كل حاجة تمام، ولو في ظرف نقدر نساعد فيه قولنا عشان نظبط الموضوع.'],
  ['التأخر في الحضور', 'حضور', 'أهلًا يا {ولي_الأمر}. {اللاعب} بيوصل متأخر عن ميعاد التدريب. ياريت يحضر قبل البداية بعشر دقايق عشان ما يفوتوش التسخين.'],
  ['تغيير موعد التدريب', 'مواعيد', 'تنبيه يا {ولي_الأمر}: اتغير ميعاد تدريب {اللاعب}. الميعاد الجديد: ........ وبنعتذر عن أي إزعاج.'],
  ['الإعلان عن مباراة', 'مباريات', 'يا {ولي_الأمر}، في مباراة لمجموعة {اللاعب} يوم ........ الساعة ........ في ........ ياريت يوصل قبلها بساعة بالزي الكامل.'],
  ['طلب استكمال الأوراق', 'أوراق', 'أهلًا يا {ولي_الأمر}. ناقص في ملف {اللاعب}: ........ ياريت تبعتها أو تسلمها للإدارة في أقرب وقت عشان نكمل التسجيل.'],
  ['تقديم الشكر والتقدير', 'شكر', 'شكرًا يا {ولي_الأمر} على تعاون حضرتك ودعمك لـ{اللاعب}. وجودكم مهم لنا في {الأكاديمية}.']
];
async function seedReplies() {
  if (DB.setting('repliesSeeded', false)) return;
  for (const [title, cat, text] of SEED_REPLIES) await DB.put('replies', { title, cat, text, seeded: true });
  await DB.setSetting('repliesSeeded', true);
}
const parentName = id => { const p = id ? DB.get('parents', id) : null; return p ? p.name : '—'; };
const childrenOf = pid => DB.all('players').filter(p => p.parentId === pid);
function fillTemplate(t, par, pl) {
  return t.replace(/\{ولي_الأمر\}/g, par ? par.name : '........').replace(/\{اللاعب\}/g, pl ? pl.name : '........').replace(/\{الأكاديمية\}/g, getProfile().name || '........');
}
async function copyText(t) {
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(t); return true; } } catch (e) { }
  try { const a = document.createElement('textarea'); a.value = t; a.style.position = 'fixed'; a.style.opacity = '0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; }
}
const cOpen = c => c.status === 'جديدة' || c.status === 'قيد المتابعة';
const cOverdue = c => cOpen(c) && c.followUp && c.followUp < today();
function complaintItem(c) {
  const pri = c.priority === 'عاجلة' || c.priority === 'عالية';
  return '<div class="item" data-cp="' + c.id + '"><div class="tx"><b>' + esc(c.type) + ': ' + esc(c.subject || '') + '</b><small>' + esc(parentName(c.parentId)) + (c.playerId ? ' · ' + esc(pName(c.playerId)) : '') + ' · ' + fmtDate(c.date) + '</small>' +
    (c.followUp && cOpen(c) ? '<small>المتابعة: ' + fmtDate(c.followUp) + '</small>' : '') + '</div><div><span class="chip ' + (cOverdue(c) ? 'red' : cOpen(c) ? 'ink' : 'out') + '">' + (cOverdue(c) ? 'متأخرة' : esc(c.status)) + '</span>' + (pri && cOpen(c) ? '<span class="chip red">' + esc(c.priority) + '</span>' : '') + '</div></div>';
}
function complaintForm(c0, defaults, after) {
  const x = c0 || Object.assign({ type: 'شكوى', priority: 'عادية', status: 'جديدة', date: today() }, defaults || {});
  const resp = [['', 'بدون']].concat(DB.all('coaches').map(c => [c.name, c.name]));
  if (x.responsible && !resp.find(r => r[0] === x.responsible)) resp.push([x.responsible, x.responsible]);
  modal('<h3>' + (c0 ? 'تعديل' : 'تسجيل') + ' ' + esc(x.type) + '</h3>' + field('النوع', selectHtml('type', CTYPES, x.type)) + field('العنوان', inp('subject', x.subject || '', { ph: 'مثال: عدم مشاركة اللاعب في المباراة' })) +
    field('ولي الأمر', selectHtml('parentId', DB.all('parents').sort((a, b) => sortAr(a.name, b.name)).map(p => [p.id, p.name]), x.parentId, 'غير محدد')) +
    field('اللاعب', selectHtml('playerId', DB.all('players').sort((a, b) => sortAr(a.name, b.name)).map(p => [p.id, p.name]), x.playerId, 'غير محدد')) +
    field('تاريخ التقديم', dateField('date', x.date)) + field('الأولوية', selectHtml('priority', PRI, x.priority)) + field('المسؤول عن الحل', selectHtml('responsible', resp, x.responsible || '')) +
    field('التفاصيل', '<textarea name="details">' + esc(x.details || '') + '</textarea>') + field('الإجراءات اللي اتعملت', '<textarea name="actions">' + esc(x.actions || '') + '</textarea>') +
    field('موعد المتابعة', dateField('followUp', x.followUp || '')) + field('الحالة', selectHtml('status', CSTAT, x.status)) + field('نتيجة الحل', '<textarea name="outcome">' + esc(x.outcome || '') + '</textarea>') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (c0 ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const subject = val(m, 'subject'); if (!subject) return toast('اكتب عنوان');
    const date = readDate(m, 'date'), fu = readDate(m, 'followUp'); if (date === null || fu === null) return toast('تاريخ غير صحيح'); if (!date) return toast('حدد تاريخ التقديم');
    const status = val(m, 'status'); if ((status === 'تم الحل') && !val(m, 'outcome')) return toast('اكتب نتيجة الحل قبل ما تقفل بتم الحل');
    const o = Object.assign(c0 || {}, { type: val(m, 'type'), subject, parentId: val(m, 'parentId'), playerId: val(m, 'playerId'), date, priority: val(m, 'priority'), responsible: val(m, 'responsible'), details: val(m, 'details'), actions: val(m, 'actions'), followUp: fu, status, outcome: val(m, 'outcome') });
    await DB.put('complaints', o, (c0 ? 'تعديل ' : 'تسجيل ') + o.type + ': ' + subject); closeModal(); toast('اتحفظ'); if (after) after(); else render();
  };
  if (c0) $('#del').onclick = async () => { if (await confirmBox('تمسح السجل ده؟', 'مسح')) { await DB.del('complaints', c0.id, 'حذف ' + c0.type + ': ' + c0.subject); closeModal(); render(); } };
}
function bindComplaints(m) { m.querySelectorAll('[data-cp]').forEach(e => e.onclick = () => complaintForm(DB.get('complaints', e.getAttribute('data-cp')))); }

SCREENS.parents = async function () {
  const q = ''; const all = DB.all('parents').sort((a, b) => sortAr(a.name, b.name));
  return {
    title: 'أولياء الأمور', tab: 'more',
    html: '<div class="row"><h2 class="grow" style="margin:0">أولياء الأمور</h2><button class="btn red" id="addP">+ ولي أمر</button></div><input name="q" placeholder="ابحث بالاسم أو الهاتف أو اسم الابن" style="margin:10px 0"><div class="list" id="plist"></div>',
    mount: m => {
      const draw = () => {
        const s = toLat(val(m, 'q')).toLowerCase(); const arS = val(m, 'q');
        const rows = all.filter(p => !arS || p.name.includes(arS) || (p.phone || '').includes(s) || childrenOf(p.id).some(c => c.name.includes(arS)));
        m.querySelector('#plist').innerHTML = rows.length ? rows.map(p => { const ch = childrenOf(p.id); const oc = DB.all('complaints').filter(c => c.parentId === p.id && cOpen(c)).length; return '<div class="item" data-par="' + p.id + '"><div class="tx"><b>' + esc(p.name) + '</b><small>' + (ch.length ? 'أبناء: ' + esc(ch.map(c => c.name).join('، ')) : 'بدون أبناء مرتبطين') + '</small>' + (p.phone ? '<small>' + esc(nA(p.phone)) + '</small>' : '') + '</div>' + (oc ? '<span class="chip red">' + nA(oc) + ' مفتوحة</span>' : '') + '</div>'; }).join('') : '';
        arabize(m); m.querySelectorAll('[data-par]').forEach(e => e.onclick = () => go('/parent/' + e.getAttribute('data-par')));
      };
      m.querySelector('[name=q]').oninput = draw; draw(); m.querySelector('#addP').onclick = () => parentForm();
    }
  };
};
function parentForm(id) {
  const x = id ? DB.get('parents', id) : { name: '', relation: 'الأب' };
  modal('<h3>' + (id ? 'تعديل ولي أمر' : 'ولي أمر جديد') + '</h3>' + field('الاسم', inp('name', x.name)) + field('الصلة', selectHtml('relation', ['الأب', 'الأم', 'أخ', 'عم/خال', 'وصي آخر'], x.relation || 'الأب')) + field('الهاتف', inp('phone', x.phone || '', { num: 1, mode: 'tel' })) + field('واتساب', inp('whatsapp', x.whatsapp || '', { num: 1, mode: 'tel' })) + field('ملاحظات', '<textarea name="notes">' + esc(x.notes || '') + '</textarea>') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => { const n = val(m, 'name'); if (!n) return toast('اكتب الاسم'); Object.assign(x, { name: n, relation: val(m, 'relation'), phone: toLat(val(m, 'phone')), whatsapp: toLat(val(m, 'whatsapp')), notes: val(m, 'notes') }); const sv = await DB.put('parents', x, (id ? 'تعديل ولي أمر: ' : 'إضافة ولي أمر: ') + n); closeModal(); if (id) render(); else go('/parent/' + sv.id); };
}
SCREENS.parent = async function (id) {
  const p = DB.get('parents', id); if (!p) return { html: '<div class="empty">ولي الأمر مش موجود</div>', title: 'ولي الأمر', tab: 'more' };
  const ch = childrenOf(id), cps = DB.all('complaints').filter(c => c.parentId === id).sort((a, b) => b.date.localeCompare(a.date)), cts = DB.all('contacts').filter(c => c.parentId === id).sort((a, b) => b.ts - a.ts);
  const html = '<h2>' + esc(p.name) + '</h2><div class="card plain"><p><b>الصلة:</b> ' + esc(p.relation || '—') + '<br><b>الهاتف:</b> ' + esc(nA(p.phone || '—')) + '<br><b>واتساب:</b> ' + esc(nA(p.whatsapp || '—')) + (p.notes ? '<br><b>ملاحظات:</b> ' + esc(p.notes) : '') + '</p><div class="row"><button class="btn grow" id="ed">تعديل</button><button class="btn grow" id="rp">رد جاهز</button></div></div>' +
    '<h3>الأبناء</h3><div class="list">' + (ch.length ? ch.map(c => '<div class="item" data-go="/player/' + c.id + '"><div class="tx"><b>' + esc(c.name) + '</b><small>' + esc(categoryOf(c)) + '</small></div><span>‹</span></div>').join('') : '') + '</div>' +
    '<div class="row"><h3 class="grow" style="margin:12px 0 0">الشكاوى والاستفسارات</h3><button class="btn red" id="addCp">+ تسجيل</button></div><div class="list">' + (cps.length ? cps.map(complaintItem).join('') : '') + '</div>' +
    '<div class="row"><h3 class="grow" style="margin:12px 0 0">سجل الاتصالات</h3><button class="btn red" id="addCt">+ اتصال</button></div><div class="list">' + (cts.length ? cts.map(c => '<div class="item" data-ct="' + c.id + '"><div class="tx"><b>' + esc(c.kind) + ' · ' + fmtDate(c.date) + '</b><small>' + esc(c.note || '') + '</small></div></div>').join('') : '') + '</div>' +
    '<button class="btn dng full" id="delP" style="margin-top:14px">حذف ولي الأمر</button>';
  return {
    html, title: 'ولي الأمر', tab: 'more', mount: m => {
      m.querySelector('#ed').onclick = () => parentForm(id); m.querySelector('#rp').onclick = () => go('/replies/' + id);
      m.querySelector('#addCp').onclick = () => complaintForm(null, { parentId: id, playerId: ch[0] ? ch[0].id : '' }); bindComplaints(m);
      const ctForm = cid => { const x = cid ? DB.get('contacts', cid) : { kind: 'مكالمة', date: today(), note: '' }; modal('<h3>' + (cid ? 'تعديل اتصال' : 'اتصال جديد') + '</h3>' + field('النوع', selectHtml('kind', CTACT, x.kind)) + field('التاريخ', dateField('date', x.date)) + field('اللي اتقال/اتفق عليه', '<textarea name="note">' + esc(x.note || '') + '</textarea>') + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (cid ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { const d = readDate(mm, 'date'); if (!d) return toast('حدد التاريخ'); if (!val(mm, 'note')) return toast('اكتب ملخص الاتصال'); Object.assign(x, { parentId: id, kind: val(mm, 'kind'), date: d, note: val(mm, 'note') }); await DB.put('contacts', x, 'اتصال بولي أمر: ' + p.name); closeModal(); render(); };
        if (cid) $('#del').onclick = async () => { if (await confirmBox('تمسح الاتصال؟', 'مسح')) { await DB.del('contacts', cid, 'حذف اتصال: ' + p.name); closeModal(); render(); } }; };
      m.querySelector('#addCt').onclick = () => ctForm(); m.querySelectorAll('[data-ct]').forEach(e => e.onclick = () => ctForm(e.getAttribute('data-ct')));
      m.querySelector('#delP').onclick = async () => { const n = ch.length + cps.length; if (n && !(await confirmBox('ولي الأمر ده مرتبط بـ' + nA(ch.length) + ' لاعب و' + nA(cps.length) + ' شكوى. المسح هيفك الربط بس ومش هيمسح اللاعبين ولا الشكاوى. تكمل؟', 'مسح'))) return; if (!n && !(await confirmBox('تمسح ولي الأمر؟', 'مسح'))) return; for (const c of ch) { c.parentId = ''; await DB.put('players', c, 'فك ربط ولي أمر: ' + c.name); } await DB.del('parents', id, 'حذف ولي أمر: ' + p.name); go('/parents'); };
    }
  };
};
SCREENS.complaints = async function () {
  const all = DB.all('complaints').sort((a, b) => (cOpen(b) - cOpen(a)) || b.date.localeCompare(a.date));
  return {
    title: 'الشكاوى والاستفسارات', tab: 'more',
    html: '<div class="row"><h2 class="grow" style="margin:0">الشكاوى والاستفسارات</h2><button class="btn red" id="addCp">+ تسجيل</button></div><div class="row" style="margin:10px 0">' + selectHtml('fs', CSTAT, '', 'كل الحالات') + selectHtml('ft', CTYPES, '', 'كل الأنواع') + '</div><div id="n"></div><div class="list" id="cl"></div>',
    mount: m => {
      const draw = () => { const s = val(m, 'fs'), t = val(m, 'ft'); const rows = all.filter(c => (!s || c.status === s) && (!t || c.type === t)); m.querySelector('#n').innerHTML = '<p>' + nA(rows.length) + ' سجل · مفتوح: ' + nA(all.filter(cOpen).length) + ' · متأخر المتابعة: ' + nA(all.filter(cOverdue).length) + '</p>'; m.querySelector('#cl').innerHTML = rows.length ? rows.map(complaintItem).join('') : ''; arabize(m); bindComplaints(m); };
      m.querySelector('[name=fs]').onchange = draw; m.querySelector('[name=ft]').onchange = draw; draw(); m.querySelector('#addCp').onclick = () => complaintForm();
    }
  };
};
SCREENS.replies = async function (pid) {
  await seedReplies(); const par = pid ? DB.get('parents', pid) : null; let pl = par ? childrenOf(pid)[0] : null;
  const all = DB.all('replies').sort((a, b) => REPLY_CATS.indexOf(a.cat) - REPLY_CATS.indexOf(b.cat) || sortAr(a.title, b.title));
  return {
    title: 'مكتبة الردود', tab: 'more',
    html: '<div class="row"><h2 class="grow" style="margin:0">مكتبة الردود</h2><button class="btn red" id="addR">+ قالب</button></div><p>اختار ولي أمر ولاعب والقالب بيتملى لوحده. انسخه وابعته من واتساب أو أي تطبيق (التطبيق نفسه مش بيبعت رسائل).</p>' +
      field('ولي الأمر', selectHtml('par', DB.all('parents').sort((a, b) => sortAr(a.name, b.name)).map(p => [p.id, p.name]), pid || '', 'بدون')) + field('اللاعب', '<select name="pl"></select>') + '<div class="list" id="rl"></div>',
    mount: m => {
      const selP = m.querySelector('[name=par]'), selL = m.querySelector('[name=pl]');
      const fillPl = () => { const ch = selP.value ? childrenOf(selP.value) : DB.all('players').sort((a, b) => sortAr(a.name, b.name)); selL.innerHTML = '<option value="">بدون</option>' + ch.map(c => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join(''); if (selP.value && ch[0]) selL.value = ch[0].id; };
      const cur = () => ({ par: selP.value ? DB.get('parents', selP.value) : null, pl: selL.value ? DB.get('players', selL.value) : null });
      const draw = () => { m.querySelector('#rl').innerHTML = all.map(r => '<div class="item" data-r="' + r.id + '"><div class="tx"><b>' + esc(r.title) + '</b><small>' + esc(r.cat) + '</small></div><span>‹</span></div>').join(''); arabize(m); m.querySelectorAll('[data-r]').forEach(e => e.onclick = () => show(e.getAttribute('data-r'))); };
      const show = id => { const r = DB.get('replies', id), c = cur(); modal('<h3>' + esc(r.title) + '</h3><textarea name="txt" style="min-height:220px">' + esc(fillTemplate(r.text, c.par, c.pl)) + '</textarea><div class="row" style="margin-top:12px"><button class="btn red grow" id="cp">نسخ النص</button><button class="btn grow" id="ed">تعديل القالب</button><button class="btn" id="no">قفل</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#cp').onclick = async () => { toast((await copyText(val(mm, 'txt'))) ? 'اتنسخ النص' : 'تعذّر النسخ، حدد النص وانسخه بإيدك'); }; $('#ed').onclick = () => edit(id); };
      const edit = id => { const x = id ? DB.get('replies', id) : { title: '', cat: REPLY_CATS[0], text: '' }; modal('<h3>' + (id ? 'تعديل قالب' : 'قالب جديد') + '</h3>' + field('العنوان', inp('title', x.title)) + field('التصنيف', selectHtml('cat', REPLY_CATS, x.cat)) + field('النص', '<textarea name="text" style="min-height:200px">' + esc(x.text) + '</textarea>', 'تقدر تكتب {ولي_الأمر} و{اللاعب} و{الأكاديمية} وهيتبدلوا لوحدهم.') + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
        const mm = $('#modal'); $('#no').onclick = closeModal; $('#ok').onclick = async () => { if (!val(mm, 'title') || !val(mm, 'text')) return toast('العنوان والنص مطلوبين'); Object.assign(x, { title: val(mm, 'title'), cat: val(mm, 'cat'), text: val(mm, 'text') }); await DB.put('replies', x, 'قالب رد: ' + x.title); closeModal(); render(); }; if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح القالب؟', 'مسح')) { await DB.del('replies', id, 'حذف قالب: ' + x.title); closeModal(); render(); } }; };
      selP.onchange = fillPl; fillPl(); draw(); m.querySelector('#addR').onclick = () => edit();
    }
  };
};

SCREENS.parentguide = async function () {
  const sec = (t, b) => '<div class="card plain"><h3 style="margin-top:0">' + t + '</h3>' + b + '</div>';
  return {
    title: 'دليل التعامل مع ولي الأمر', tab: 'more',
    html: '<h2>دليل التعامل مع ولي الأمر</h2><p>دليل عملي قصير. مش قانون، وانت اللي بتحكم حسب الموقف.</p>' +
      sec('القاعدة الأولى: اسمع قبل ما ترد', '<ul><li>سيبه يخلّص كلامه من غير مقاطعة، حتى لو غاضب. أغلب الغضب بيهدى لما الشخص يحس إنه اتسمع.</li><li>كرر بجملتك اللي فهمته: «فاهم إن حضرتك متضايق لأن ابنك ماشاركش في المباراة. صح؟»</li><li>اسأل سؤال مفتوح: «إيه اللي حصل بالظبط؟ وإيه اللي تتوقعه مننا؟»</li><li>سجّل الشكوى في «الشكاوى والاستفسارات» وهو لسه قدامك، وقوله إنك سجلتها.</li></ul>') +
      sec('متى تسمع بس', '<ul><li>ولي الأمر بيفضفض أو متوتر ومفيش طلب محدد.</li><li>الموضوع حصل من دقايق والانفعال عالي. أجّل الحل لمكالمة بعد ساعات.</li><li>مش عارف الحقيقة كاملة. متوعدش قبل ما تسأل المدرب.</li></ul>') +
      sec('متى تتفاوض', '<ul><li>الطلب معقول وفي حل وسط: مواعيد، دفع الاشتراك على دفعتين، فرصة لعب في مباراة قادمة بشروط واضحة.</li><li>قدّم اختيارين مش واحد: «نقدر نعمل كذا أو كذا. أنهي أنسب؟»</li><li>اتفقوا على خطوة ومعاد وفي مكتوب: اكتب الإجراء وموعد المتابعة في سجل الشكوى.</li><li>متوعدش بحاجة مش بإيدك، زي مشاركة مضمونة. وعد بالتواصل وبالنظر في الموضوع.</li></ul>') +
      sec('متى تصعّد للإدارة', '<ul><li>تهديد، إهانة شخصية، أو صوت عالي ومعاملة مش محترمة بعد ما طلبت منه بهدوء يوقف.</li><li>اتهام بتقصير جسيم، إصابة، سلامة لاعب، أو أي حاجة قانونية.</li><li>طلب استثناء من اللوائح أو استرجاع اشتراك مش في صلاحيتك.</li><li>نفس الشكوى اتكررت تلات مرات من غير حل.</li><li>شكوى على مدرب أو إداري. متحكمش فيها لوحدك.</li></ul><p>التصعيد معناه: تكتب الواقعة في السجل بالتاريخ، تبلّغ المسؤول، وتقول لولي الأمر: «هرفع الموضوع للإدارة وهيرد عليك فلان خلال يومين».</p>') +
      sec('جمل مفيدة', '<ul><li>«عندك حق تقلق على ابنك.»</li><li>«مش هقدر أوعدك دلوقتي، بس هتأكد وأرجعلك النهاردة الساعة كذا.»</li><li>«خلّينا نتكلم في الموضوع ده لوحدنا بعيد عن اللاعبين.»</li><li>«أنا آسف إن ده حصل.» اعتذر عن الإحساس والموقف من غير ما تعترف بحاجة مش متأكد منها.</li></ul>') +
      sec('تجنّب', '<ul><li>الرد في الغضب أو على واتساب بجمل طويلة.</li><li>مقارنة لاعب بلاعب قدام أهله.</li><li>انتقاد المدرب قدام ولي الأمر. اتكلم معاه بعدين.</li><li>مناقشة لاعب تاني أو أسرار أسرته.</li><li>إنك تبقى دفاعي: «ده نظامنا!» بدل «خلّيني أشوف إزاي نحلها».</li></ul>') +
      '<button class="btn red full" data-go="/replies">الردود الجاهزة</button>'
  };
};
