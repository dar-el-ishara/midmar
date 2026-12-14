/* المباريات: إنشاء، كشف، نتيجة، تقرير، أرشيف */
const MST = ['مجدولة', 'انتهت', 'مؤجلة', 'ملغاة'];
const MTYPE = ['ودية', 'دوري', 'بطولة', 'تدريب مشترك'];
const MTRANS = ['لا يوجد', 'أتوبيس', 'ميني باص', 'سيارات خاصة'];
const MSQUAD = ['لم يُحدد', 'أساسي', 'بديل', 'غائب'];
const CHECK = {
  'قبل المباراة': ['تأكيد الموعد مع الفريق المنافس', 'تأكيد الملعب', 'تأكيد وسيلة الانتقال', 'كشف اللاعبين جاهز', 'تأكيد حضور اللاعبين مع أولياء الأمور', 'تجهيز الزي والكرات', 'تجهيز الإسعافات', 'إرسال تعليمات التجمع'],
  'أثناء المباراة': ['تسجيل الحضور في الملعب', 'متابعة الإصابات', 'تسجيل الأهداف والتبديلات', 'تصوير المباراة'],
  'بعد المباراة': ['تسجيل النتيجة النهائية', 'كتابة تقرير ما بعد المباراة', 'تسليم اللاعبين لأولياء الأمور', 'تسجيل مصروفات المباراة', 'شكر الفريق المنافس']
};
const mSquad = m => m.squad || {};
const mCount = (m, k) => Object.values(mSquad(m)).filter(v => v === k).length;
const mGoals = m => m.goals || [], mSubs = m => m.subs || [], mPhotos = m => m.photos || [];
function mSquadPlayers(m) {
  let ps = DB.all('players').filter(p => p.regStatus !== 'منسحب');
  if (m.groupId) ps = ps.filter(p => p.groupId === m.groupId);
  return ps.sort((a, b) => sortAr(a.name, b.name));
}
function matchItem(m) {
  const t = today(), st = m.status || 'مجدولة';
  const res = m.result && m.result.our != null && m.result.their != null ? '<small>النتيجة: ' + nA(m.result.our) + ' - ' + nA(m.result.their) + '</small>' : '';
  return '<div class="item" data-match="' + m.id + '"><div class="tx"><b>' + esc(m.opponent || '—') + '</b><small>' + fmtDate(m.date, true) + (m.startTime ? ' · ' + esc(m.startTime) : '') + (m.place ? ' · ' + esc(m.place) : '') + '</small>' + res + '</div>' +
    '<span class="chip ' + (st === 'ملغاة' ? 'red' : st === 'انتهت' ? 'ink' : 'out') + '">' + esc(st) + '</span></div>';
}
function bindMatches(root) { root.querySelectorAll('[data-match]').forEach(e => e.onclick = () => go('/match/' + e.getAttribute('data-match'))); }

SCREENS.matches = async function (filter) {
  const f = filter || 'الكل', t = today();
  const all = DB.all('matches').slice().sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
  let list = all;
  if (f === 'القادمة') list = all.filter(m => m.status === 'مجدولة' && (m.date || '') >= t);
  else if (f === 'السابقة') list = all.filter(m => m.status === 'انتهت');
  else if (f === 'الملغاة والمؤجلة') list = all.filter(m => m.status === 'ملغاة' || m.status === 'مؤجلة');
  const html = '<h2>المباريات</h2><div class="row"><button class="btn red" id="addM">+ مباراة جديدة</button><a class="btn" data-go="/tours">البطولات</a></div>' +
    '<div class="row" style="flex-wrap:wrap;margin:12px 0">' + ['الكل', 'القادمة', 'السابقة', 'الملغاة والمؤجلة'].map(x => '<a class="btn sm' + (x === f ? ' red' : '') + '" data-go="/matches/' + encodeURIComponent(x) + '">' + x + '</a>').join('') + '</div>' +
    '<label class="f">بحث</label><input id="q" placeholder="اسم الفريق أو المكان" autocomplete="off">' +
    '<div class="list" id="mlist" style="margin-top:12px">' + (list.length ? list.map(matchItem).join('') : '') + '</div>';
  return {
    html, title: 'المباريات', tab: 'more', mount: m => {
      m.querySelector('#addM').onclick = () => matchForm(); bindMatches(m);
      m.querySelector('#q').oninput = e => { const q = e.target.value.trim(); m.querySelectorAll('#mlist [data-match]').forEach(it => { it.style.display = (!q || it.textContent.includes(q)) ? '' : 'none'; }); };
    }
  };
};

function matchForm(id) {
  const x = id ? DB.get('matches', id) : { date: today(), status: 'مجدولة', type: 'ودية', playersCount: 11, transport: 'لا يوجد' };
  if (!x) return;
  const gs = DB.all('groups').map(g => [g.id, g.name]);
  modal('<h3>' + (id ? 'تعديل مباراة' : 'مباراة جديدة') + '</h3>' +
    field('الفريق المنافس', inp('opponent', x.opponent)) + field('التاريخ', dateField('date', x.date)) +
    field('وقت التجمع', inp('meetTime', x.meetTime, { ph: '5:30 م' })) + field('بداية المباراة', inp('startTime', x.startTime, { ph: '6:00 م' })) +
    field('المكان', inp('place', x.place)) + field('الملعب ورقمه', inp('pitch', x.pitch)) +
    field('الفئة العمرية', inp('category', x.category, { ph: 'مواليد 2015' })) + field('نوع المباراة', selectHtml('type', MTYPE, x.type)) +
    field('عدد اللاعبين', inp('playersCount', x.playersCount, { num: true })) + field('المجموعة', selectHtml('groupId', gs, x.groupId || '', 'كل المجموعات')) +
    field('المدربون والمسؤولون', inp('coaches', x.coaches)) + field('وسيلة الانتقال', selectHtml('transport', MTRANS, x.transport)) +
    field('تكلفة المباراة (ج.م)', inp('cost', x.cost, { num: true, mode: 'decimal' })) +
    field('تعليمات التجمع', '<textarea name="gatherNotes">' + esc(x.gatherNotes || '') + '</textarea>') +
    field('حالة المباراة', selectHtml('status', MST, x.status)) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const d = readDate(m, 'date'); if (!d) return toast('حدد تاريخ المباراة');
    const o = Object.assign({}, x, {
      opponent: val(m, 'opponent'), date: d, meetTime: val(m, 'meetTime'), startTime: val(m, 'startTime'), place: val(m, 'place'), pitch: val(m, 'pitch'),
      category: val(m, 'category'), type: val(m, 'type'), playersCount: +toLat(val(m, 'playersCount')) || 0, groupId: val(m, 'groupId'),
      coaches: val(m, 'coaches'), transport: val(m, 'transport'), cost: +toLat(val(m, 'cost')) || 0, gatherNotes: val(m, 'gatherNotes'), status: val(m, 'status')
    });
    if (!o.opponent) return toast('اكتب اسم الفريق المنافس');
    if (id) {
      const L = { date: 'التاريخ', startTime: 'وقت البداية', status: 'الحالة' }, ch = [];
      ['date', 'startTime', 'status'].forEach(k => { if (String(x[k] || '') !== String(o[k] || '')) ch.push({ ts: Date.now(), field: L[k], old: String(x[k] || '—'), new: String(o[k] || '—') }); });
      if (ch.length) o.log = (x.log || []).concat(ch);
    }
    try { await DB.put('matches', o, 'مباراة: ' + o.opponent); closeModal(); render(); } catch (e) { toast(e.message); }
  };
  if (id) $('#del').onclick = async () => { if (await confirmBox('تمسح المباراة؟', 'مسح')) { try { await DB.del('matches', id, 'حذف مباراة: ' + (x.opponent || '')); closeModal(); go('/matches'); } catch (e) { toast(e.message); } } };
}

SCREENS.match = async function (id) {
  const m = DB.get('matches', id); if (!m) return { html: '<div class="empty">المباراة مش موجودة</div>', title: 'مباراة' };
  const st = m.status || 'مجدولة';
  const info = [['الفريق المنافس', m.opponent], ['التاريخ', fmtDate(m.date, true)], ['التجمع', m.meetTime], ['البداية', m.startTime], ['المكان', m.place], ['الملعب', m.pitch], ['الفئة', m.category], ['النوع', m.type], ['عدد اللاعبين', m.playersCount ? nA(m.playersCount) : ''], ['المجموعة', (DB.get('groups', m.groupId) || {}).name || ''], ['المدربون', m.coaches], ['الانتقال', m.transport], ['التكلفة', m.cost ? dec(m.cost, 2) + ' ج.م' : ''], ['تعليمات التجمع', m.gatherNotes]]
    .filter(f => f[1]);
  const res = m.result || {};
  const goals = mGoals(m), subs = mSubs(m), photos = mPhotos(m);
  const plOpts = () => mSquadPlayers(m).map(p => [p.id, p.name]);
  const html = '<h2>مباراة ' + esc(m.opponent || '') + '</h2>' +
    '<div class="row"><span class="chip ' + (st === 'ملغاة' ? 'red' : st === 'انتهت' ? 'ink' : 'out') + '">' + esc(st) + '</span><span class="chip out">' + esc(m.type || '') + '</span><span class="chip out">' + fmtDate(m.date) + '</span></div>' +
    '<div class="card"><div class="kv">' + info.map(f => '<div><small style="display:block;color:var(--mute)">' + f[0] + '</small><b>' + esc(String(f[1])) + '</b></div>').join('') + '</div></div>' +
    '<div class="row"><button class="btn" id="edM">تعديل البيانات</button><button class="btn" id="prS">كشف المباراة PDF</button><button class="btn" id="prP">تقرير ما بعد المباراة</button></div>' +
    ((m.log || []).length ? '<h3>تغييرات الموعد والحالة</h3><div class="card">' + m.log.slice().reverse().map(l => '<div><small>' + fmtTs(l.ts) + '</small> · ' + esc(l.field) + ': من ' + esc(l.old) + ' إلى ' + esc(l.new) + '</div>').join('') + '</div>' : '') +
    '<h3>كشف اللاعبين</h3><div class="card"><p>أساسي: <b>' + nA(mCount(m, 'أساسي')) + '</b> · بديل: <b>' + nA(mCount(m, 'بديل')) + '</b> · غائب: <b>' + nA(mCount(m, 'غائب')) + '</b> · لم يُحدد: <b>' + nA(mCount(m, 'لم يُحدد') + mSquadPlayers(m).filter(p => !mSquad(m)[p.id]).length) + '</b></p>' +
    (mSquadPlayers(m).length ? mSquadPlayers(m).map(p => '<div class="row" style="justify-content:space-between;border-top:1px solid var(--line);padding:6px 0"><span>' + esc(p.name) + '</span>' + selectHtml('sq_' + p.id, MSQUAD, mSquad(m)[p.id] || 'لم يُحدد') + '</div>').join('') : '') +
    '</div>' +
    '<h3>النتيجة</h3><div class="card"><div class="row"><div style="flex:1">' + field('أهدافنا', inp('our', res.our, { num: true })) + '</div><div style="flex:1">' + field('أهدافهم', inp('their', res.their, { num: true })) + '</div></div><button class="btn red full" id="svRes" style="margin-top:10px">حفظ النتيجة</button></div>' +
    '<h3>الأهداف</h3><div class="list">' + (goals.length ? goals.map((g, i) => '<div class="item"><div class="tx"><b>' + esc(pName(g.playerId)) + '</b><small>' + (g.assistId ? 'صناعة: ' + esc(pName(g.assistId)) : 'بلا صانع') + (g.minute ? ' · د ' + nA(g.minute) : '') + '</small></div><button class="btn sm" data-gdel="' + i + '">حذف</button></div>').join('') : '') + '</div>' +
    '<button class="btn red full" id="addG">+ هدف</button>' +
    '<h3>التبديلات</h3><div class="list">' + (subs.length ? subs.map((s, i) => '<div class="item"><div class="tx"><b>خرج ' + esc(pName(s.outId)) + ' · دخل ' + esc(pName(s.inId)) + '</b><small>' + (s.minute ? 'د ' + nA(s.minute) : '') + '</small></div><button class="btn sm" data-sdel="' + i + '">حذف</button></div>').join('') : '') + '</div>' +
    '<button class="btn red full" id="addS">+ تبديل</button>' +
    '<h3>ملاحظات المباراة</h3><div class="card"><textarea name="notes" style="min-height:90px">' + esc(m.notes || '') + '</textarea>' +
    '<label class="f">تقرير ما بعد المباراة</label><textarea name="report" style="min-height:130px">' + esc(m.report || '') + '</textarea>' +
    '<button class="btn red full" id="svNotes" style="margin-top:10px">حفظ الملاحظات والتقرير</button></div>' +
    '<h3>صور المباراة</h3><div class="grid">' + (photos.length ? photos.map(pid => DB.blobs[pid] ? '<img class="photo" src="' + DB.blobs[pid] + '" alt="">' : '').join('') : '') + '</div>' +
    '<div class="row" style="margin-top:10px"><button class="btn red" id="addPh">+ صورة</button>' + (photos.length ? '<button class="btn dng" id="delPh">حذف آخر صورة</button>' : '') + '</div>' +
    '<h3>Matchday Checklist</h3>' + Object.keys(CHECK).map(ph => '<div class="card plain"><h3 style="margin-top:0">' + ph + '</h3>' + CHECK[ph].map((it, i) => { const k = ph + '|' + i; const on = (m.check || {})[k]; return '<label class="row" style="justify-content:flex-start;gap:10px;padding:6px 0"><input type="checkbox" data-chk="' + k + '"' + (on ? ' checked' : '') + ' style="width:26px;height:26px"><span>' + esc(it) + '</span></label>'; }).join('') + '</div>').join('');
  return {
    html, title: 'مباراة', mount: mm => {
      mm.querySelector('#edM').onclick = () => matchForm(id);
      mm.querySelector('#prS').onclick = () => printMatch(id, false);
      mm.querySelector('#prP').onclick = () => printMatch(id, true);
      const save = async (act) => { try { await DB.put('matches', m, act); } catch (e) { toast(e.message); } };
      mm.querySelectorAll('[name^="sq_"]').forEach(s => s.onchange = () => { m.squad = m.squad || {}; m.squad[s.name.slice(3)] = s.value; save('كشف مباراة: ' + (m.opponent || '')); });
      mm.querySelector('#svRes').onclick = async () => { const a = toLat(val(mm, 'our')), b = toLat(val(mm, 'their')); if (a === '' || b === '') return toast('اكتب النتيجة'); m.result = { our: +a, their: +b }; await save('نتيجة مباراة: ' + (m.opponent || '')); toast('اتحفظت النتيجة'); render(); };
      mm.querySelector('#svNotes').onclick = async () => { m.notes = val(mm, 'notes'); m.report = val(mm, 'report'); await save('ملاحظات مباراة: ' + (m.opponent || '')); toast('اتحفظ'); };
      const opts = plOpts();
      mm.querySelector('#addG').onclick = () => {
        if (!opts.length) return toast('مفيش لاعبين');
        modal('<h3>هدف جديد</h3>' + field('اللاعب', selectHtml('gp', opts, '')) + field('صانع الهدف (اختياري)', selectHtml('ga', opts, '', 'بلا')) + field('الدقيقة', inp('gm', '', { num: true })) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
        const q = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const p = val(q, 'gp'); if (!p) return toast('اختار اللاعب'); m.goals = (m.goals || []).concat([{ playerId: p, assistId: val(q, 'ga'), minute: +toLat(val(q, 'gm')) || 0 }]); await save('هدف: ' + pName(p)); closeModal(); render(); };
      };
      mm.querySelectorAll('[data-gdel]').forEach(b => b.onclick = async () => { m.goals = (m.goals || []).filter((x, i) => i !== +b.getAttribute('data-gdel')); await save('حذف هدف'); render(); });
      mm.querySelector('#addS').onclick = () => {
        if (!opts.length) return toast('مفيش لاعبين');
        modal('<h3>تبديل</h3>' + field('خرج', selectHtml('so', opts, '')) + field('دخل', selectHtml('si', opts, '')) + field('الدقيقة', inp('sm', '', { num: true })) + '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button><button class="btn" id="no">إلغاء</button></div>');
        const q = $('#modal'); $('#no').onclick = closeModal;
        $('#ok').onclick = async () => { const a = val(q, 'so'), b = val(q, 'si'); if (!a || !b || a === b) return toast('اختار لاعبين مختلفين'); m.subs = (m.subs || []).concat([{ outId: a, inId: b, minute: +toLat(val(q, 'sm')) || 0 }]); await save('تبديل'); closeModal(); render(); };
      };
      mm.querySelectorAll('[data-sdel]').forEach(b => b.onclick = async () => { m.subs = (m.subs || []).filter((x, i) => i !== +b.getAttribute('data-sdel')); await save('حذف تبديل'); render(); });
      mm.querySelector('#addPh').onclick = async () => {
        const d = await pickImage(900, .8); if (!d) return;
        const bid = uid('mp'); try { await DB.blobPut(bid, d); m.photos = (m.photos || []).concat([bid]); await save('صورة مباراة'); render(); } catch (e) { toast(e.message); }
      };
      const dp = mm.querySelector('#delPh'); if (dp) dp.onclick = async () => { const last = mPhotos(m).slice(-1)[0]; try { m.photos = mPhotos(m).slice(0, -1); await save('حذف صورة مباراة'); await DB.blobDel(last); render(); } catch (e) { toast(e.message); } };
      mm.querySelectorAll('[data-chk]').forEach(c => c.onchange = async () => { m.check = m.check || {}; m.check[c.getAttribute('data-chk')] = c.checked; await save('Checklist مباراة'); });
    }
  };
};
async function printMatch(id, post) {
  const m = DB.get('matches', id); if (!m) return;
  const o = { size: 'A4', margin: 15, landscape: false };
  try { const res = post ? await reportMatchPost(o, { id }) : await reportMatchSheet(o, { id }); const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf'); }
  catch (e) { toast('فشل: ' + (e.message || e)); }
}
