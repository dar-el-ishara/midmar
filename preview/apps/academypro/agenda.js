/* الأجندة والجدول: حصص التدريب الأسبوعية، كشف تعارض المواعيد، أجندة يومية وأسبوعية وشهرية، ملاحظات اليوم */
const SES_DURS = [[45, '45 دقيقة'], [60, 'ساعة'], [75, 'ساعة وربع'], [90, 'ساعة ونص'], [120, 'ساعتين']];

function sesClock(min) {
  const h = Math.floor(min / 60), m = min % 60, h12 = h % 12 === 0 ? 12 : h % 12;
  return nA(h12) + ':' + nA(pad2(m)) + ' ' + (h >= 12 ? 'م' : 'ص');
}
const sesEnd = s => (+s.start || 0) + (+s.dur || 60);
const sesRange = s => sesClock(+s.start || 0) + ' – ' + sesClock(sesEnd(s));
const sesGroup = s => (s.groupId ? DB.get('groups', s.groupId) : null);
function sesCoach(s) { const g = sesGroup(s); const id = s.coachId || (g && g.coachId); return id ? DB.get('coaches', id) : null; }
function sesOverlap(a, b) { return a.day === b.day && (+a.start || 0) < sesEnd(b) && (+b.start || 0) < sesEnd(a); }
function sessionConflicts() {
  const ss = DB.all('sessions').filter(s => s.day != null && s.start != null);
  const out = [];
  for (let i = 0; i < ss.length; i++) for (let j = i + 1; j < ss.length; j++) {
    const a = ss[i], b = ss[j]; if (!sesOverlap(a, b)) continue;
    const why = [];
    if (a.coachId && a.coachId === b.coachId) why.push('نفس المدرب');
    if (a.place && b.place && a.place.trim() === b.place.trim()) why.push('نفس الملعب');
    if (a.groupId && a.groupId === b.groupId) why.push('نفس المجموعة');
    if (why.length) out.push({ a, b, why });
  }
  return out;
}
function timeField(name, val) {
  const has = val != null && val !== '';
  const h24 = has ? Math.floor(val / 60) : null, mm = has ? val % 60 : null;
  const h12 = has ? (h24 % 12 === 0 ? 12 : h24 % 12) : '';
  const hrs = []; for (let i = 1; i <= 12; i++) hrs.push([i, nA(i)]);
  const mins = [0, 15, 30, 45].map(x => [x, nA(pad2(x))]);
  return '<div class="dt">' + selectHtml(name + '_h', hrs, h12, 'ساعة') + selectHtml(name + '_m', mins, mm === null ? '' : mm, 'دقيقة') + selectHtml(name + '_p', [['am', 'ص'], ['pm', 'م']], has ? (h24 >= 12 ? 'pm' : 'am') : '', 'ص/م') + '</div>';
}
function readTime(root, name) {
  const g = k => root.querySelector('[name="' + name + '_' + k + '"]').value;
  const h = +g('h'), m = +g('m'), p = g('p');
  if (!h || !p) return null;
  let h24 = h % 12; if (p === 'pm') h24 += 12;
  return h24 * 60 + (+m || 0);
}

// ---------- جدول التدريب ----------
SCREENS.schedule = async function () {
  const ss = DB.all('sessions').slice().sort((a, b) => (+a.day - +b.day) || (+a.start - +b.start));
  const conf = sessionConflicts();
  const confIds = new Set(); conf.forEach(c => { confIds.add(c.a.id); confIds.add(c.b.id); });
  const byDay = DAYS.map((n, i) => ({ n, i, list: ss.filter(s => +s.day === i) }));
  const html = '<h2>جدول التدريب</h2><div class="row"><button class="btn red" id="addS">+ حصة في الجدول</button><a class="btn" data-go="/agenda">الأجندة</a></div>' +
    (conf.length ? '<div class="card" style="background:var(--ink);color:#fff"><b>تعارض في المواعيد: ' + nA(conf.length) + '</b>' +
      conf.map(c => '<div style="margin-top:6px">• ' + esc(sesGroup(c.a) ? sesGroup(c.a).name : 'بلا مجموعة') + ' ' + sesRange(c.a) + ' × ' +
        esc(sesGroup(c.b) ? sesGroup(c.b).name : 'بلا مجموعة') + ' ' + sesRange(c.b) + ' — ' + c.why.join('، ') + '</div>').join('') + '</div>'
      : '') +
    byDay.filter(d => d.list.length).map(d => '<h3>' + d.n + '</h3><div class="list">' + d.list.map(s => {
      const g = sesGroup(s), c = sesCoach(s);
      return '<div class="item" data-ses="' + s.id + '"><div class="tx"><b>' + esc(g ? g.name : 'بلا مجموعة') + '</b><small>' + sesRange(s) +
        (c ? ' · ' + esc(c.name) : '') + (s.place ? ' · ' + esc(s.place) : '') + '</small></div>' +
        (confIds.has(s.id) ? '<span class="chip red">تعارض</span>' : '') + '</div>';
    }).join('') + '</div>').join('') +
    (ss.length ? '' : '');
  return {
    html, title: 'جدول التدريب', tab: 'more', mount: m => {
      m.querySelector('#addS').onclick = () => sessionForm();
      m.querySelectorAll('[data-ses]').forEach(e => e.onclick = () => sessionForm(e.getAttribute('data-ses')));
    }
  };
};

function sessionForm(id) {
  const x = id ? DB.get('sessions', id) : { day: new Date().getDay(), start: 17 * 60, dur: 60 };
  if (!x) return;
  const gs = DB.all('groups').map(g => [g.id, g.name]);
  if (!gs.length) return toast('أضف مجموعات الأول');
  modal('<h3>' + (id ? 'تعديل حصة' : 'حصة جديدة') + '</h3>' +
    field('المجموعة', selectHtml('groupId', gs, x.groupId || '', 'اختار المجموعة')) +
    field('اليوم', selectHtml('day', DAYS.map((n, i) => [i, n]), x.day)) +
    field('بداية الحصة', timeField('start', x.start)) +
    field('مدة الحصة', selectHtml('dur', SES_DURS, x.dur || 60)) +
    field('المدرب', selectHtml('coachId', DB.all('coaches').map(c => [c.id, c.name]), x.coachId || '', 'حسب المجموعة')) +
    field('الملعب أو المكان', inp('place', x.place, { ph: 'ملعب 1' })) +
    field('ملاحظات', inp('note', x.note)) +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">حفظ</button>' + (id ? '<button class="btn dng" id="del">حذف</button>' : '') + '<button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const st = readTime(m, 'start'); if (st == null) return toast('حدد وقت البداية');
    const gid = val(m, 'groupId'); if (!gid) return toast('اختار المجموعة');
    const o = Object.assign({}, x, { groupId: gid, day: +val(m, 'day'), start: st, dur: +val(m, 'dur'), coachId: val(m, 'coachId'), place: val(m, 'place'), note: val(m, 'note') });
    try { await DB.put('sessions', o, 'حصة: ' + (DB.get('groups', gid) || {}).name + ' ' + DAYS[o.day]); closeModal(); render(); } catch (e) { toast(e.message); }
  };
  if (id) $('#del').onclick = async () => {
    if (await confirmBox('تمسح الحصة من الجدول؟', 'مسح')) { try { await DB.del('sessions', id, 'حذف حصة'); closeModal(); render(); } catch (e) { toast(e.message); } }
  };
}

// ---------- الأجندة ----------
const AG_MODES = [['daily', 'يومية'], ['weekly', 'أسبوعية'], ['monthly', 'شهرية']];
function sessionsOn(iso) { const d = parseISO(iso); return DB.all('sessions').filter(s => +s.day === d.getDay()).sort((a, b) => +a.start - +b.start); }
function matchesOn(iso) { return DB.all('matches').filter(m => m.date === iso && m.status !== 'ملغاة').sort((a, b) => String(a.startTime || '').localeCompare(String(b.startTime || ''))); }
function tasksOn(iso) { return DB.all('tasks').filter(x => x.due === iso && x.status !== 'تمت'); }
function notesOf(iso) { const n = DB.get('notes', iso); return n ? n.text || '' : ''; }

SCREENS.agenda = async function (mode, date) {
  const md = mode || 'daily', d = date || today();
  const head = '<h2>الأجندة</h2><div class="row" style="flex-wrap:wrap">' + AG_MODES.map(x => '<a class="btn sm' + (x[0] === md ? ' red' : '') + '" data-go="/agenda/' + x[0] + '/' + d + '">' + x[1] + '</a>').join('') +
    '<button class="btn" id="prA">طباعة PDF</button></div>';
  let body = '';
  if (md === 'daily') {
    const ss = sessionsOn(d), ms = matchesOn(d), ts = tasksOn(d), nt = notesOf(d);
    const dow = parseISO(d).getDay();
    body = '<div class="card"><div class="kv"><div><small style="display:block;color:var(--mute)">اليوم</small><b>' + DAYS[dow] + ' ' + fmtDate(d) + '</b></div></div></div>' +
      '<h3>حصص التدريب</h3><div class="list">' + (ss.length ? ss.map(s => {
        const g = sesGroup(s), c = sesCoach(s);
        return '<div class="item"><div class="tx"><b>' + esc(g ? g.name : 'بلا مجموعة') + '</b><small>' + sesRange(s) + (c ? ' · ' + esc(c.name) : '') + (s.place ? ' · ' + esc(s.place) : '') + '</small></div></div>';
      }).join('') : '') + '</div>' +
      '<h3>المباريات</h3><div class="list">' + (ms.length ? ms.map(matchItem).join('') : '') + '</div>' +
      '<h3>المهام والمواعيد النهائية</h3><div class="list">' + (ts.length ? ts.map(taskItem).join('') : '') + '</div>' +
      '<h3>ملاحظات اليوم</h3><div class="card"><textarea name="dnote" style="min-height:120px">' + esc(nt) + '</textarea>' +
      '<button class="btn red full" id="svNote" style="margin-top:10px">حفظ الملاحظات</button></div>';
  } else if (md === 'weekly') {
    const w = weekStart(d); const days = []; for (let i = 0; i < 7; i++) days.push(addDays(w, i));
    body = '<p style="color:var(--mute)">أسبوع ' + fmtDate(w) + ' إلى ' + fmtDate(days[6]) + '</p>' +
      days.map(iso => {
        const ss = sessionsOn(iso), ms = matchesOn(iso), ts = tasksOn(iso);
        return '<div class="card plain"><h3 style="margin-top:0">' + DAYS[parseISO(iso).getDay()] + ' ' + fmtDate(iso) + '</h3>' +
          (ss.length || ms.length || ts.length ?
            (ss.map(s => '<div>• حصة: ' + esc((sesGroup(s) || {}).name || 'بلا مجموعة') + ' · ' + sesRange(s) + '</div>').join('') +
              ms.map(m => '<div>• مباراة: ' + esc(m.opponent || '') + ' · ' + esc(m.startTime || '') + '</div>').join('') +
              ts.map(x => '<div>• مهمة: ' + esc(x.title) + '</div>').join(''))
            : '<small style="color:var(--mute)">مفيش حاجة</small>') + '</div>';
      }).join('');
  } else {
    const mk = monthKey(d); const first = parseISO(mk + '-01');
    const y = first.getFullYear(), mo = first.getMonth();
    const lastDay = new Date(y, mo + 1, 0).getDate();
    let rows = '', cells = [];
    const pad = first.getDay();
    for (let i = 0; i < pad; i++) cells.push('');
    for (let dd = 1; dd <= lastDay; dd++) cells.push(mk + '-' + pad2(dd));
    while (cells.length % 7) cells.push('');
    for (let i = 0; i < cells.length; i += 7) {
      rows += '<tr>' + cells.slice(i, i + 7).map(c => {
        if (!c) return '<td></td>';
        const ss = sessionsOn(c).length, ms = matchesOn(c).length, ts = tasksOn(c).length;
        return '<td style="width:14.28%;text-align:center;vertical-align:top;padding:4px 2px;border:1px solid var(--line)"><a data-go="/agenda/daily/' + c + '" style="text-decoration:none;color:var(--ink);display:block"><b style="font-size:20px">' + nA(+c.slice(8)) + '</b>' +
          (ms ? '<div style="color:var(--red);font-size:13px">مباراة</div>' : '') +
          (ss ? '<div style="font-size:13px">' + nA(ss) + ' حصة</div>' : '') +
          (ts ? '<div style="font-size:13px">' + nA(ts) + ' مهمة</div>' : '') + '</a></td>';
      }).join('') + '</tr>';
    }
    body = '<p style="color:var(--mute)">' + MONTHS[mo] + ' ' + nA(y) + '</p><div class="card"><table style="width:100%;border-collapse:collapse;table-layout:fixed">' +
      '<tr>' + ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'].map(x => '<th style="width:14.28%;text-align:center;font-size:13px;font-weight:700;padding:2px">' + x + '</th>').join('') + '</tr>' + rows + '</table></div>';
  }
  return {
    html: head + body, title: 'الأجندة', tab: 'more', mount: m => {
      m.querySelector('#prA').onclick = async () => {
        try {
          const res = md === 'daily' ? await reportAgendaDaily({ size: 'A4', margin: 15 }, { date: d })
            : md === 'weekly' ? await reportAgendaWeekly({ size: 'A4', margin: 15 }, { date: d })
              : await reportAgendaMonthly({ size: 'A4', margin: 15, landscape: true }, { date: d });
          const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf');
        } catch (e) { toast('فشل: ' + (e.message || e)); }
      };
      const sn = m.querySelector('#svNote');
      if (sn) sn.onclick = async () => {
        const t2 = val(m, 'dnote');
        try { await DB.put('notes', { id: d, date: d, text: t2 }, 'ملاحظات يوم ' + d); toast('اتحفظت الملاحظات'); } catch (e) { toast(e.message); }
      };
      bindTasks(m); bindMatches(m);
    }
  };
};

// ---------- طباعة الأجندة ----------
async function reportAgendaDaily(o, ctx) {
  const d = ctx.date;
  const ss = sessionsOn(d), ms = matchesOn(d), ts = tasksOn(d), nt = notesOf(d);
  const doc = await newDoc(Object.assign(o, { title: 'أجندة يومية', subtitle: DAYS[parseISO(d).getDay()] + ' ' + fmtDate(d) }));
  doc.h2('حصص التدريب');
  if (ss.length) doc.table([{ h: 'المجموعة', w: 3 }, { h: 'الوقت', w: 2.4 }, { h: 'المدرب', w: 2.4 }, { h: 'المكان', w: 2 }],
    ss.map(s => [(sesGroup(s) || {}).name || '—', sesRange(s), (sesCoach(s) || {}).name || '', s.place || '']));
  else doc.text('مفيش حصص.');
  doc.h2('المباريات');
  if (ms.length) doc.table([{ h: 'المنافس', w: 2.6 }, { h: 'التجمع', w: 1.6 }, { h: 'البداية', w: 1.6 }, { h: 'المكان', w: 2.6 }, { h: 'الحالة', w: 1.4 }],
    ms.map(m => [m.opponent || '', m.meetTime || '', m.startTime || '', m.place || '', m.status || '']));
  else doc.text('مفيش مباريات.');
  doc.h2('المهام والمواعيد');
  if (ts.length) doc.table([{ h: 'المهمة', w: 4 }, { h: 'المسؤول', w: 2 }, { h: 'الأولوية', w: 1.4 }], ts.map(x => [x.title || '', x.owner || '', x.priority || '']));
  else doc.text('مفيش مهام مستحقة.');
  doc.h2('ملاحظات اليوم');
  doc.text(nt || '—');
  return { name: safeName('أجندة-يومية-' + d) + '.pdf', bytes: await doc.save() };
}
async function reportAgendaWeekly(o, ctx) {
  const w = weekStart(ctx.date);
  const doc = await newDoc(Object.assign(o, { title: 'أجندة أسبوعية', subtitle: fmtDate(w) + ' إلى ' + fmtDate(addDays(w, 6)) }));
  const rows = [];
  for (let i = 0; i < 7; i++) {
    const iso = addDays(w, i), ss = sessionsOn(iso), ms = matchesOn(iso), ts = tasksOn(iso);
    const parts = ss.map(s => 'حصة ' + ((sesGroup(s) || {}).name || '') + ' ' + sesRange(s))
      .concat(ms.map(m => 'مباراة ضد ' + (m.opponent || '') + (m.startTime ? ' ' + m.startTime : '')))
      .concat(ts.map(x => 'مهمة: ' + x.title));
    rows.push([DAYS[parseISO(iso).getDay()] + ' ' + nA(+iso.slice(8)), parts.length ? parts.join(' · ') : '—']);
  }
  doc.table([{ h: 'اليوم', w: 1.6 }, { h: 'البرنامج', w: 6 }], rows, { rowLines: 1.6 });
  return { name: safeName('أجندة-أسبوعية-' + w) + '.pdf', bytes: await doc.save() };
}
async function reportAgendaMonthly(o, ctx) {
  const mk = monthKey(ctx.date), y = +mk.slice(0, 4), mo = +mk.slice(5, 7) - 1;
  const doc = await newDoc(Object.assign(o, { title: 'أجندة شهرية', subtitle: MONTHS[mo] + ' ' + nA(y), repeatHeader: true }));
  const last = new Date(y, mo + 1, 0).getDate();
  const rows = [];
  for (let dd = 1; dd <= last; dd++) {
    const iso = mk + '-' + pad2(dd), ss = sessionsOn(iso), ms = matchesOn(iso), ts = tasksOn(iso);
    if (!ss.length && !ms.length && !ts.length) continue;
    const parts = ss.map(s => 'حصة ' + ((sesGroup(s) || {}).name || '') + ' ' + sesRange(s))
      .concat(ms.map(m => 'مباراة ضد ' + (m.opponent || '')))
      .concat(ts.map(x => 'مهمة: ' + x.title));
    rows.push([DAYS[parseISO(iso).getDay()] + ' ' + nA(dd), parts.join(' · ')]);
  }
  if (rows.length) doc.table([{ h: 'اليوم', w: 1.6 }, { h: 'البرنامج', w: 7 }], rows, { rowLines: 1.4 });
  else doc.text('مفيش حصص أو مباريات أو مهام مسجّلة في الشهر ده.');
  return { name: safeName('أجندة-شهرية-' + mk) + '.pdf', bytes: await doc.save() };
}
async function reportAgendaYear(o, ctx) {
  const y = ctx.year || new Date().getFullYear();
  const doc = await newDoc(Object.assign(o, { title: 'تقويم سنوي', subtitle: nA(y) }));
  for (let mo = 0; mo < 12; mo++) {
    const mk = y + '-' + pad2(mo + 1), last = new Date(y, mo + 1, 0).getDate();
    const evs = [];
    for (let dd = 1; dd <= last; dd++) {
      const iso = mk + '-' + pad2(dd), ms = matchesOn(iso), ts = tasksOn(iso);
      if (ms.length || ts.length) evs.push(nA(dd) + ': ' + ms.map(m => 'مباراة ضد ' + (m.opponent || '')).concat(ts.map(x => x.title)).join(' · '));
    }
    doc.text(MONTHS[mo] + (evs.length ? '' : ' — لا أحداث مسجّلة'), { size: 12, bold: true });
    evs.forEach(l => doc.text(l, { size: 10 }));
  }
  return { name: safeName('تقويم-' + y) + '.pdf', bytes: await doc.save() };
}
