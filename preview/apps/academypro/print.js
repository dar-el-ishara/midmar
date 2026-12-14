/* الطباعة: PDF عربي حقيقي */
let FONTS = null;
async function loadFonts() {
  if (FONTS) return FONTS;
  const [a, b] = await Promise.all(['fonts/Cairo-Regular.ttf', 'fonts/Cairo-Bold.ttf'].map(u => fetch(u).then(r => { if (!r.ok) throw new Error('الخط مش موجود'); return r.arrayBuffer(); })));
  FONTS = [new Uint8Array(a), new Uint8Array(b)]; return FONTS;
}
async function newDoc(o) {
  const [r, b] = await loadFonts(); const e = new PDFE.Engine(); await e.init(r, b);
  const pf = getProfile(); let logo = null;
  try {
    if (pf.logoId && DB.blobs[pf.logoId]) {
      const du = DB.blobs[pf.logoId]; const bytes = Uint8Array.from(atob(du.split(',')[1]), x => x.charCodeAt(0));
      logo = du.startsWith('data:image/png') ? await e.doc.embedPng(bytes) : await e.doc.embedJpg(bytes);
    } else {
      const r = await fetch(DEFAULT_LOGO); if (r.ok) logo = await e.doc.embedPng(new Uint8Array(await r.arrayBuffer()));
    }
  } catch (er) { console.error(er); }
  const contact = [pf.address, pf.phone ? 'ت: ' + nA(pf.phone) : ''].filter(Boolean).join(' · ');
  return new PDFE.Doc(e, Object.assign({ nA, orgName: pf.name, logo, accent: ACCENTS[pf.accent] || null, contact, signer: pf.signer, signerTitle: pf.signerTitle, sign: true, footerNote: 'إدارة الأكاديمية ' + VERSION, stamp: fmtDate(today()) }, o));
}
function printOptions(kind, ctx) {
  const lands = kind === 'cards' || kind === 'attendance';
  modal('<h3>إعدادات الطباعة</h3>' + field('مقاس الورق', selectHtml('size', ['A4', 'A5', 'A3'], 'A4')) + field('اتجاه الصفحة', selectHtml('ori', [['p', 'طولي'], ['l', 'عرضي']], lands ? 'l' : 'p')) +
    field('الهوامش (مم)', selectHtml('mar', [['8', '8'], ['12', '12'], ['15', '15'], ['20', '20'], ['25', '25']], '15')) +
    (kind === 'players' ? field('المجموعة', selectHtml('g', DB.all('groups').map(g => [g.id, g.name]), (ctx && ctx.groupId) || '', 'كل المجموعات')) : '') +
    (kind === 'attendance' && !(ctx && ctx.groupId) ? field('المجموعة', selectHtml('g', DB.all('groups').map(g => [g.id, g.name]), '')) : '') +
    '<div class="row" style="margin-top:14px"><button class="btn red grow" id="ok">إنشاء PDF</button><button class="btn" id="no">إلغاء</button></div>');
  const m = $('#modal'); $('#no').onclick = closeModal;
  $('#ok').onclick = async () => {
    const o = { size: val(m, 'size'), landscape: val(m, 'ori') === 'l', margin: +val(m, 'mar') }; const g = (kind === 'players' || (kind === 'attendance' && !(ctx && ctx.groupId))) ? val(m, 'g') : (ctx && ctx.groupId) || '';
    $('#ok').textContent = 'جاري الإنشاء...'; $('#ok').disabled = true;
    try {
      let res; if (kind === 'players') res = await reportPlayers(o, g); else if (kind === 'cards') res = await reportCards(o, ctx || {}); else res = await reportAttendance(o, Object.assign({ date: today() }, ctx, { groupId: g }));
      const r = await saveFile(res.name, res.bytes, 'application/pdf'); savedBox(res.name, r, 'application/pdf');
    } catch (e) { closeModal(); toast('فشل إنشاء الملف: ' + (e.message || e)); console.error(e); }
  };
}
const safeName = s => String(s).replace(/[\\/:*?"<>|]/g, '_');
async function reportPlayers(o, groupId) {
  const g = groupId ? DB.get('groups', groupId) : null;
  const ps = DB.all('players').filter(p => !groupId || p.groupId === groupId).sort((a, b) => sortAr(a.name, b.name));
  if (!ps.length) throw new Error('مفيش لاعبين للطباعة');
  const d = await newDoc(Object.assign(o, { title: 'كشف اللاعبين' + (g ? ' - ' + g.name : ''), subtitle: 'العدد: ' + nA(ps.length) + ' · ' + fmtDate(today()), repeatHeader: true }));
  d.table([{ h: 'م', w: .5, align: 'c' }, { h: 'رقم', w: .8, align: 'c' }, { h: 'اسم اللاعب', w: 3 }, { h: 'الفئة', w: 1.3 }, { h: 'المجموعة', w: 1.6 }, { h: 'ولي الأمر', w: 2 }, { h: 'الهاتف', w: 1.7 }, { h: 'الحالة', w: 1 }],
    ps.map((p, i) => { const gg = groupOf(p), par = p.parentId ? DB.get('parents', p.parentId) : null; return [nA(i + 1), nA(p.regNo || ''), p.name, categoryOf(p), gg ? gg.name : '', par ? par.name : '', nA(par && par.phone || p.phone || ''), p.regStatus || '']; }));
  return { name: 'كشف-اللاعبين-' + today() + '.pdf', bytes: await d.save() };
}
async function reportCards(o, ctx) {
  let rows = cardRows().filter(r => (!ctx.groupId || r.p.groupId === ctx.groupId) && (!ctx.typeId || (r.t && r.t.id === ctx.typeId))).sort((a, b) => sortAr(a.p.name, b.p.name));
  if (!rows.length) throw new Error('مفيش سجلات كروت للطباعة');
  const d = await newDoc(Object.assign(o, { title: 'جدول متابعة الكروت', subtitle: 'العدد: ' + nA(rows.length) + ' · ' + fmtDate(today()), repeatHeader: true }));
  d.table([{ h: 'م', w: .5, align: 'c' }, { h: 'اسم اللاعب', w: 3 }, { h: 'الفئة', w: 1.3 }, { h: 'الكارت', w: 1.8 }, { h: 'الحالة', w: 1.3 }, { h: 'تاريخ الاستلام', w: 1.6 }, { h: 'تاريخ التسليم', w: 1.6 }, { h: 'ملاحظات', w: 2.2 }, { h: 'التوقيع', w: 1.6 }],
    rows.map((r, i) => [nA(i + 1), r.p.name, categoryOf(r.p), r.t ? r.t.name : '', r.c ? r.c.status + (r.state.length ? ' (' + r.state.join('، ') + ')' : '') : 'لم يُطلب بعد', r.c && r.c.receivedDate ? fmtDate(r.c.receivedDate) : '', r.c && r.c.deliveredDate ? fmtDate(r.c.deliveredDate) : '', r.c ? r.c.notes || '' : '', '']), { rowLines: 1.6 });
  return { name: 'متابعة-الكروت-' + today() + '.pdf', bytes: await d.save() };
}
async function reportAttendance(o, ctx) {
  const g = DB.get('groups', ctx.groupId); const ps = DB.all('players').filter(p => p.groupId === ctx.groupId && p.regStatus !== 'منسحب').sort((a, b) => sortAr(a.name, b.name));
  if (!g || !ps.length) throw new Error('مفيش لاعبين في المجموعة');
  const d = await newDoc(Object.assign(o, { title: 'كشف حضور - ' + g.name, subtitle: 'الشهر: ' + MONTHS[parseISO(ctx.date).getMonth()] + ' ' + nA(parseISO(ctx.date).getFullYear()), repeatHeader: true }));
  const cols = [{ h: 'م', w: .6, align: 'c' }, { h: 'اسم اللاعب', w: 3.4 }]; for (let i = 0; i < 12; i++) cols.push({ h: '', w: .55, align: 'c' });
  cols.push({ h: 'ملاحظات', w: 1.6 });
  d.table(cols.map((c, i) => i >= 2 && i < 14 ? Object.assign(c, { h: nA(i - 1) }) : c), ps.map((p, i) => [nA(i + 1), p.name].concat(Array(12).fill('')).concat([''])), { rowLines: 1.5 });
  d.text('اكتب التاريخ فوق كل عمود بالقلم. (ح) حاضر · (غ) غائب · (ع) بعذر', { size: 9.5 });
  return { name: safeName('كشف-حضور-' + g.name) + '-' + ctx.date + '.pdf', bytes: await d.save() };
}
async function printPlayerFile(id) {
  const p = DB.get('players', id); const g = groupOf(p), c = coachOf(p), par = p.parentId ? DB.get('parents', p.parentId) : null;
  const d = await newDoc({ size: 'A4', margin: 15, title: 'الملف الإداري للاعب', subtitle: p.name + ' · رقم ' + nA(p.regNo || '—') });
  if (p.photoId && DB.blobs[p.photoId]) { try { const dataUrl = DB.blobs[p.photoId]; const img = await d.e.doc.embedJpg(Uint8Array.from(atob(dataUrl.split(',')[1]), x => x.charCodeAt(0))); const s = 80; let w = 80, h = img.height * w / img.width; if (h > 100) { h = 100; w = img.width * h / img.height; } d.need(h + 10); d.page.drawImage(img, { x: d.W - d.m - w, y: d.y - h, width: w, height: h }); d.y -= h + 8; } catch (e) { } }
  d.h2('البيانات الأساسية');
  const age = ageOf(p.birth);
  d.fields([['الاسم الكامل', p.name], ['رقم التسجيل', nA(p.regNo || '')], ['تاريخ الميلاد', fmtDate(p.birth)], ['السن', age != null ? nA(age) + ' سنة' : ''], ['الفئة', categoryOf(p)], ['الهاتف', nA(p.phone || '')], ['تاريخ الانضمام', fmtDate(p.joinDate)], ['المجموعة', g ? g.name : ''], ['المدرب', c ? c.name : ''], ['حالة التسجيل', p.regStatus || ''], ['حالة الملف', missingOf(p).length ? 'ناقص: ' + missingOf(p).join('، ') : 'مكتمل']], 2);
  d.h2('ولي الأمر');
  d.fields([['الاسم', par ? par.name : ''], ['الصلة', par ? par.relation : ''], ['الهاتف', par ? nA(par.phone || '') : ''], ['واتساب', par ? nA(par.whatsapp || '') : '']], 2);
  d.h2('الكروت والمستندات');
  const cs = playerCards(p);
  if (cs.length) d.table([{ h: 'الكارت', w: 2 }, { h: 'الحالة', w: 1.2 }, { h: 'الاستلام', w: 1.6 }, { h: 'التسليم', w: 1.6 }, { h: 'ملاحظات', w: 2 }], cs.map(x => { const t = DB.get('cardTypes', x.typeId); return [t ? t.name : '', x.status, x.receivedDate ? fmtDate(x.receivedDate) : '', x.deliveredDate ? fmtDate(x.deliveredDate) : '', x.notes || '']; })); else d.text('مفيش كروت مسجلة.');
  { const es = DB.all('evals').filter(e => e.playerId === p.id).sort((a, b) => b.date.localeCompare(a.date)); d.h2('التقييم الفني');
    if (es.length) d.table([{ h: 'التاريخ', w: 1.6 }, { h: 'المتوسط', w: 1 }].concat(EVAL_CRITERIA.map(c => ({ h: { tech: 'المهارة', phys: 'اللياقة', tact: 'التكتيك', disc: 'الانضباط', team: 'الروح' }[c[0]], w: 1.2 }))).concat([{ h: 'المقيّم', w: 1.4 }]), es.slice(0, 8).map(e => [fmtDate(e.date), fmtAvg(evalAvg(e))].concat(EVAL_CRITERIA.map(c => +e[c[0]] > 0 ? nA(e[c[0]]) : '—')).concat([e.evaluator || '']))); else d.text('مفيش تقييمات.'); }
  d.h2('الحضور');
  const att = DB.all('attendance').filter(a => a.marks && a.marks[p.id]); const ap = att.filter(a => a.marks[p.id] === 'ح').length;
  d.text(att.length ? 'حضر ' + nA(ap) + ' من ' + nA(att.length) + ' تحضير (' + nA(Math.round(ap / att.length * 100)) + '٪)' : 'مفيش تحضير مسجّل.');
  if ((p.achievements || []).length) { d.h2('الإنجازات والجوائز'); p.achievements.forEach(a => d.text('• ' + a.title + (a.date ? ' (' + fmtDate(a.date) + ')' : ''))); }
  if ((p.history || []).length) { d.h2('سجل الانتقال بين المجموعات'); p.history.forEach(h => d.text(fmtDate(h.date) + ': ' + (h.from || 'بلا مجموعة') + ' إلى ' + (h.to || 'بلا مجموعة'))); }
  if (p.notes) { d.h2('ملاحظات إدارية'); d.text(p.notes); }
  try { const bytes = await d.save(); const name = safeName('ملف-' + p.name) + '.pdf'; const r = await saveFile(name, bytes, 'application/pdf'); savedBox(name, r, 'application/pdf'); } catch (e) { toast('فشل: ' + (e.message || e)); }
}

/* ---------- المباريات ---------- */
async function reportMatchSheet(o, ctx) {
  const m = DB.get('matches', ctx.id); if (!m) throw new Error('المباراة مش موجودة');
  const d = await newDoc(Object.assign(o, { title: 'كشف مباراة', subtitle: 'ضد ' + (m.opponent || '') + ' · ' + fmtDate(m.date, true) }));
  d.h2('بيانات المباراة');
  d.fields([['الفريق المنافس', m.opponent], ['التاريخ', fmtDate(m.date)], ['وقت التجمع', m.meetTime], ['بداية المباراة', m.startTime], ['المكان', m.place], ['الملعب ورقمه', m.pitch], ['الفئة العمرية', m.category], ['نوع المباراة', m.type], ['عدد اللاعبين', m.playersCount ? nA(m.playersCount) : ''], ['المجموعة', (DB.get('groups', m.groupId) || {}).name || ''], ['المدربون والمسؤولون', m.coaches], ['وسيلة الانتقال', m.transport], ['تكلفة المباراة', m.cost ? dec(m.cost, 2) + ' ج.م' : ''], ['حالة المباراة', m.status]], 2);
  if (m.gatherNotes) { d.h2('تعليمات التجمع'); d.text(m.gatherNotes); }
  const ps = mSquadPlayers(m), sq = mSquad(m);
  d.h2('كشف اللاعبين');
  if (ps.length) d.table([{ h: 'م', w: .6, align: 'c' }, { h: 'اسم اللاعب', w: 3.4 }, { h: 'الفئة', w: 1.3 }, { h: 'الدور', w: 1.3, align: 'c' }, { h: 'التوقيع', w: 2 }], ps.map((p, i) => [nA(i + 1), p.name, categoryOf(p), sq[p.id] || 'لم يُحدد', '']), { rowLines: 1.8 });
  else d.text('مفيش لاعبون في المجموعة.');
  d.h2('Checklist قبل وأثناء وبعد المباراة');
  Object.keys(CHECK).forEach(ph => {
    d.text(ph, { bold: true });
    d.table([{ h: 'البند', w: 5 }, { h: 'تم', w: 1, align: 'c' }], CHECK[ph].map((it, i) => [it, (m.check || {})[ph + '|' + i] ? 'تم' : '—']), { rowLines: 1.4 });
  });
  return { name: safeName('كشف-مباراة-' + (m.opponent || '') + '-' + (m.date || '')) + '.pdf', bytes: await d.save() };
}
async function reportMatchPost(o, ctx) {
  const m = DB.get('matches', ctx.id); if (!m) throw new Error('المباراة مش موجودة');
  const r = m.result || {}, gs = mGoals(m), ss = mSubs(m);
  const d = await newDoc(Object.assign(o, { title: 'تقرير ما بعد المباراة', subtitle: 'ضد ' + (m.opponent || '') + ' · ' + fmtDate(m.date, true) }));
  d.h2('النتيجة');
  d.text(r.our != null && r.their != null ? 'النتيجة: ' + nA(r.our) + ' - ' + nA(r.their) + ' (' + ((+r.our > +r.their) ? 'فوز' : (+r.our === +r.their ? 'تعادل' : 'خسارة')) + ')' : 'النتيجة مش مسجلة.', { size: 12, bold: true });
  d.h2('الأهداف');
  if (gs.length) d.table([{ h: 'م', w: .6, align: 'c' }, { h: 'اللاعب', w: 3 }, { h: 'صانع الهدف', w: 3 }, { h: 'الدقيقة', w: 1, align: 'c' }], gs.map((g, i) => [nA(i + 1), pName(g.playerId), g.assistId ? pName(g.assistId) : '—', g.minute ? nA(g.minute) : '—']));
  else d.text('مفيش أهداف مسجلة.');
  d.h2('التبديلات');
  if (ss.length) d.table([{ h: 'م', w: .6, align: 'c' }, { h: 'خرج', w: 3 }, { h: 'دخل', w: 3 }, { h: 'الدقيقة', w: 1, align: 'c' }], ss.map((s, i) => [nA(i + 1), pName(s.outId), pName(s.inId), s.minute ? nA(s.minute) : '—']));
  else d.text('مفيش تبديلات مسجلة.');
  d.h2('كشف اللاعبين');
  const ps = mSquadPlayers(m), sq = mSquad(m);
  d.text('أساسي: ' + nA(mCount(m, 'أساسي')) + ' · بديل: ' + nA(mCount(m, 'بديل')) + ' · غائب: ' + nA(mCount(m, 'غائب')), { size: 11 });
  const absent = ps.filter(p => sq[p.id] === 'غائب');
  if (absent.length) d.text('الغائبون: ' + absent.map(p => p.name).join('، '), { size: 11 });
  d.h2('ملاحظات المباراة'); d.text(m.notes || 'مفيش ملاحظات.');
  d.h2('التقرير'); d.text(m.report || 'لم يُكتب تقرير بعد.');
  d.h2('حالة الـChecklist');
  Object.keys(CHECK).forEach(ph => { const done = CHECK[ph].filter((it, i) => (m.check || {})[ph + '|' + i]).length; d.text(ph + ': ' + nA(done) + ' من ' + nA(CHECK[ph].length), { size: 11 }); });
  return { name: safeName('تقرير-مباراة-' + (m.opponent || '') + '-' + (m.date || '')) + '.pdf', bytes: await d.save() };
}

/* ---------- المالية: مصروفات الفريق وأنصبة اللاعبين ---------- */
async function reportReceipt(o, ctx) {
  const x = findPay(ctx.id); if (!x) throw new Error('السداد مش موجود');
  const pl = DB.get('players', x.s.playerId), e = x.e, p = x.p;
  const d = await newDoc(Object.assign(o, { title: 'إيصال استلام نصيب', subtitle: 'رقم ' + nA(p.no || '') + ' · ' + fmtDate(p.date) }));
  d.fields([['رقم الإيصال', nA(p.no || '')], ['التاريخ', fmtDate(p.date)], ['اللاعب', pl ? pl.name : '—'], ['الفئة', pl ? categoryOf(pl) : '—'], ['البند', e.category || ''], ['البيان', e.note || ''], ['إجمالي المصروف', money(e.amount)], ['نصيب اللاعب', money(x.s.amount)], ['المبلغ المدفوع', money(p.amount)], ['طريقة الدفع', p.method || ''], ['الباقي من النصيب', money(shareRemain(x.s))], ['حالة النصيب', shareState(x.s)]], 2);
  d.text('المبلغ المدفوع: ' + money(p.amount) + ' فقط.', { size: 12, bold: true });
  if (p.note) d.text('ملاحظات: ' + p.note);
  d.text('ده إيصال استلام داخلي من الأكاديمية عن نصيب اللاعب في مصروف فريق، ومش إقرار ضريبي ولا مستند رسمي معتمد.', { size: 9.5 });
  return { name: safeName('إيصال-' + (p.no || '') + '-' + (pl ? pl.name : '') + '-' + p.date) + '.pdf', bytes: await d.save() };
}
async function reportExpense(o, ctx) {
  const e = DB.get('expenses', ctx.id); if (!e) throw new Error('البند مش موجود');
  const d = await newDoc(Object.assign(o, { title: 'كشف بند مصروف - ' + (e.category || ''), subtitle: fmtDate(e.date) + (e.note ? ' · ' + e.note : ''), repeatHeader: true }));
  d.h2('ملخص البند');
  d.fields([['البند', e.category || ''], ['البيان', e.note || ''], ['إجمالي المصروف', money(e.amount)], ['موزّع على اللاعبين', money(expSplit(e))], ['على الأكاديمية', money(expOwn(e))], ['محصّل من الأنصبة', money(expCollected(e))], ['الباقي على اللاعبين', money(expRemaining(e))], ['عدد الأنصبة', nA(expShares(e).length)]], 2);
  const sh = expShares(e).slice().sort((a, b) => { const pa = DB.get('players', a.playerId), pb = DB.get('players', b.playerId); return sortAr(pa ? pa.name : '', pb ? pb.name : ''); });
  d.h2('أنصبة اللاعبين');
  if (sh.length) d.table([{ h: 'م', w: .5, align: 'c' }, { h: 'اللاعب', w: 3 }, { h: 'الفئة', w: 1.3 }, { h: 'النصيب', w: 1.4, align: 'c' }, { h: 'المدفوع', w: 1.4, align: 'c' }, { h: 'الباقي', w: 1.4, align: 'c' }, { h: 'الحالة', w: 1.3, align: 'c' }],
    sh.map((s, i) => { const p = DB.get('players', s.playerId); return [nA(i + 1), p ? p.name : '—', p ? categoryOf(p) : '', money(s.amount), money(sharePaid(s)), money(shareRemain(s)), shareState(s)]; }));
  else d.text('مفيش أنصبة موزّعة على اللاعبين في البند ده.');
  return { name: safeName('مصروف-' + (e.category || '') + '-' + e.date) + '.pdf', bytes: await d.save() };
}
async function reportMoneyMonth(o, ctx) {
  const mk = ctx.mk || monthKey(today());
  const lbl = MONTHS[+mk.slice(5, 7) - 1] + ' ' + nA(mk.slice(0, 4));
  const inc = allPays().filter(x => String(x.p.date || '').slice(0, 7) === mk).sort((a, b) => String(a.p.date).localeCompare(String(b.p.date)));
  const out = DB.all('expenses').filter(e => String(e.date || '').slice(0, 7) === mk).sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const iT = r2(inc.reduce((a, x) => a + (+x.p.amount || 0), 0)), oT = r2(out.reduce((a, e) => a + (+e.amount || 0), 0));
  const d = await newDoc(Object.assign(o, { title: 'كشف حساب شهري', subtitle: lbl + ' · مصروفات فريق كرة القدم' }));
  d.h2('الملخص');
  d.fields([['مصروفات الفريق', money(oT)], ['محصّل من الأنصبة', money(iT)], ['على الأكاديمية', money(r2(oT - iT))], ['عدد السداد', nA(inc.length)]], 2);
  d.h2('المصروفات');
  if (out.length) d.table([{ h: 'التاريخ', w: 1.5 }, { h: 'البند', w: 2.4 }, { h: 'البيان', w: 3 }, { h: 'موزّع', w: 1.4, align: 'c' }, { h: 'محصّل', w: 1.4, align: 'c' }, { h: 'المبلغ', w: 1.4, align: 'c' }], out.map(e => [fmtDate(e.date), e.category || '', e.note || '', money(expSplit(e)), money(expCollected(e)), money(e.amount)]));
  else d.text('مفيش مصروفات في الشهر ده.');
  d.h2('التحصيل');
  if (inc.length) d.table([{ h: 'التاريخ', w: 1.5 }, { h: 'اللاعب', w: 2.6 }, { h: 'البند', w: 2.6 }, { h: 'الطريقة', w: 1.6 }, { h: 'إيصال', w: 1, align: 'c' }, { h: 'المبلغ', w: 1.4, align: 'c' }], inc.map(x => { const pl = DB.get('players', x.s.playerId); return [fmtDate(x.p.date), pl ? pl.name : '—', x.e.category || '', x.p.method || '', nA(x.p.no || ''), money(x.p.amount)]; }));
  else d.text('مفيش تحصيل في الشهر ده.');
  return { name: safeName('كشف-حساب-' + mk) + '.pdf', bytes: await d.save() };
}
async function reportShares(o, ctx) {
  const rows = allP().map(p => ({ p, t: playerShareTotals(p.id) })).filter(r => r.t.items).sort((a, b) => b.t.rem - a.t.rem || sortAr(a.p.name, b.p.name));
  if (!rows.length) throw new Error('مفيش أنصبة مسجلة على اللاعبين');
  const tD = r2(rows.reduce((a, r) => a + r.t.due, 0)), tP = r2(rows.reduce((a, r) => a + r.t.paid, 0));
  const d = await newDoc(Object.assign(o, { title: 'كشف أنصبة اللاعبين في مصروفات الفريق', subtitle: 'العدد: ' + nA(rows.length) + ' · ' + fmtDate(today()), repeatHeader: true }));
  d.table([{ h: 'م', w: .5, align: 'c' }, { h: 'اللاعب', w: 3 }, { h: 'الفئة', w: 1.3 }, { h: 'عدد البنود', w: 1.3, align: 'c' }, { h: 'النصيب', w: 1.5, align: 'c' }, { h: 'المدفوع', w: 1.5, align: 'c' }, { h: 'الباقي', w: 1.5, align: 'c' }],
    rows.map((r, i) => [nA(i + 1), r.p.name, categoryOf(r.p), nA(r.t.items), money(r.t.due), money(r.t.paid), r.t.rem > 0.005 ? money(r.t.rem) : '—']));
  d.text('الإجمالي: نصيب ' + money(tD) + ' · مدفوع ' + money(tP) + ' · باقي ' + money(r2(tD - tP)), { size: 11, bold: true });
  return { name: safeName('كشف-الأنصبة-' + today()) + '.pdf', bytes: await d.save() };
}

/* ---------- البطولات ---------- */
async function reportTour(o, ctx) {
  const t = DB.get('tours', ctx.id); if (!t) throw new Error('البطولة مش موجودة');
  const d = await newDoc(Object.assign(o, { title: t.name || 'بطولة', subtitle: (t.kind || '') + ' · ' + fmtDate(t.dateFrom) + (t.dateTo && t.dateTo !== t.dateFrom ? ' إلى ' + fmtDate(t.dateTo) : '') }));
  d.h2('بيانات البطولة');
  d.fields([['النوع', t.kind], ['النظام', t.format], ['المكان', t.place], ['الحالة', t.status], ['الميزانية', money(t.budget || 0)], ['عدد الفرق', nA(tTeams(t).length)]], 2);
  const st = standings(t);
  if (st.length) { d.h2('الترتيب'); d.table([{ h: 'م', w: .5, align: 'c' }, { h: 'الفريق', w: 2.6 }, { h: 'لعب', w: .8, align: 'c' }, { h: 'فاز', w: .8, align: 'c' }, { h: 'تعادل', w: .9, align: 'c' }, { h: 'خسر', w: .8, align: 'c' }, { h: 'له', w: .7, align: 'c' }, { h: 'عليه', w: .8, align: 'c' }, { h: 'النقاط', w: .9, align: 'c' }], st.map((r, i) => [nA(i + 1), r.team, nA(r.p), nA(r.w), nA(r.d), nA(r.l), nA(r.gf), nA(r.ga), nA(r.pts)])); }
  d.h2('جدول المباريات');
  if (tFix(t).length) d.table([{ h: 'التاريخ', w: 1.6 }, { h: 'الفريق الأول', w: 2.4 }, { h: 'الفريق التاني', w: 2.4 }, { h: 'الدور', w: 1.4 }, { h: 'النتيجة', w: 1.2, align: 'c' }], tFix(t).map(f => [fmtDate(f.date), f.a, f.b, f.stage || '', f.sa != null ? nA(f.sa) + ' - ' + nA(f.sb) : '—']));
  else d.text('مفيش مباريات في الجدول.');
  if (tScorers(t).length) { d.h2('الهدافون'); d.table([{ h: 'اللاعب', w: 3 }, { h: 'الفريق', w: 3 }, { h: 'الأهداف', w: 1, align: 'c' }], tScorers(t).slice().sort((a, b) => (+b.goals || 0) - (+a.goals || 0)).map(s => [s.name, s.team || '', nA(s.goals || 0)])); }
  if (tAwards(t).length) { d.h2('الجوائز'); d.table([{ h: 'الجائزة', w: 3 }, { h: 'الفائز', w: 3 }], tAwards(t).map(a => [a.title, a.winner || ''])); }
  if (tTasks(t).length) { d.h2('مهام التنظيم'); d.table([{ h: 'المهمة', w: 3.4 }, { h: 'المسؤول', w: 2 }, { h: 'الموعد', w: 1.6 }, { h: 'الحالة', w: 1.2, align: 'c' }], tTasks(t).map(x => [x.title, x.owner || '', x.due ? fmtDate(x.due) : '—', x.done ? 'تمت' : 'مفتوحة'])); }
  if (tBudget(t).length) { d.h2('بنود الميزانية'); d.table([{ h: 'البند', w: 4 }, { h: 'المبلغ', w: 1.6, align: 'c' }], tBudget(t).map(b => [b.item, money(b.amount)])); d.text('إجمالي البنود: ' + money(tBudget(t).reduce((a, b) => a + (+b.amount || 0), 0)), { size: 11, bold: true }); }
  return { name: safeName('بطولة-' + (t.name || '') + '-' + today()) + '.pdf', bytes: await d.save() };
}

/* ---------- المؤسسة ---------- */
async function reportLetter(o, ctx) {
  const x = DB.get('inst', ctx.id); if (!x) throw new Error('الخطاب مش موجود');
  const pf = getProfile();
  const d = await newDoc(Object.assign(o, { title: '', subtitle: '' }));
  d.text('خطاب رقم: ' + nA(x.letterNo || '—'), { size: 11 });
  d.text('التاريخ: ' + fmtDate(x.date), { size: 11 });
  d.gap(6);
  d.text('إلى: ' + (x.addressee || 'إدارة المؤسسة'), { size: 12, bold: true });
  d.gap(4);
  d.text('الموضوع: ' + (x.title || ''), { size: 12, bold: true });
  d.gap(8);
  d.text('تحية طيبة وبعد،', { size: 11 });
  d.text(x.body || '—', { size: 11 });
  if (x.attachments) { d.gap(6); d.text('المرفقات: ' + x.attachments, { size: 11 }); }
  d.gap(10);
  d.text('وتفضلوا بقبول فائق الاحترام.', { size: 11 });
  d.text((pf.signer || '') + (pf.signerTitle ? ' - ' + pf.signerTitle : ''), { size: 11, bold: true });
  return { name: safeName('خطاب-' + (x.letterNo || '') + '-' + (x.title || '')) + '.pdf', bytes: await d.save() };
}
async function reportInstMonth(o, ctx) {
  const mk = ctx.mk || monthKey(today());
  const lbl = MONTHS[+mk.slice(5, 7) - 1] + ' ' + nA(mk.slice(0, 4));
  const inM = DB.all('inst').filter(x => String(x.date || '').slice(0, 7) === mk);
  const open = DB.all('inst').filter(x => x.status === 'مفتوح' || x.status === 'قيد المتابعة');
  const d = await newDoc(Object.assign(o, { title: 'تقرير أداء الأكاديمية', subtitle: lbl + ' · ' + (getProfile().name || '') }));
  const ps = allP(), regd = ps.filter(p => p.regStatus === 'مسجل').length;
  const att = attendanceRate(mk + '-01', mk + '-31');
  const ms = DB.all('matches').filter(m => String(m.date || '').slice(0, 7) === mk);
  const won = ms.filter(m => m.result && m.result.our > m.result.their).length, dr = ms.filter(m => m.result && m.result.our === m.result.their).length, lo = ms.filter(m => m.result && m.result.our < m.result.their).length;
  const T = finTotals(), inc = monthIn(mk), out = monthOut(mk);
  d.h2('اللاعبون والحضور');
  d.fields([['اللاعبون النشطون', nA(ps.length)], ['المسجلون', nA(regd)], ['نسبة الحضور', att.rate == null ? 'مفيش تحضير' : nA(att.rate) + '٪'], ['عدد المجموعات', nA(DB.all('groups').length)]], 2);
  d.h2('المباريات');
  d.fields([['مباريات الشهر', nA(ms.length)], ['فوز', nA(won)], ['تعادل', nA(dr)], ['خسارة', nA(lo)]], 4);
  d.h2('مالية الفريق');
  d.fields([['مصروفات الفريق في الشهر', money(out)], ['محصّل من الأنصبة في الشهر', money(inc)], ['إجمالي مصروفات الفريق', money(T.cost)], ['باقي أنصبة اللاعبين', money(T.remaining)]], 2);
  d.h2('التعامل مع المؤسسة');
  d.fields([['بنود هذا الشهر', nA(inM.length)], ['مفتوح أو قيد المتابعة', nA(open.length)], ['خطابات رسمية', nA(DB.all('inst').filter(x => x.kind === 'خطاب رسمي').length)], ['قرارات إدارية', nA(DB.all('inst').filter(x => x.kind === 'قرار إداري').length)]], 2);
  if (open.length) { d.h2('طلبات ومتابعات مفتوحة'); d.table([{ h: 'النوع', w: 1.8 }, { h: 'الموضوع', w: 3.4 }, { h: 'التاريخ', w: 1.5 }, { h: 'الحالة', w: 1.3, align: 'c' }], open.slice(0, 20).map(x => [x.kind, x.title, fmtDate(x.date), x.status])); }
  return { name: safeName('تقرير-أداء-' + mk) + '.pdf', bytes: await d.save() };
}
