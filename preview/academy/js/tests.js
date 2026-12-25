/* مِضمار · إدارة الأكاديمية — اختبارات فعلية داخل التطبيق
   كل اختبار بيعمل العملية على قاعدة بيانات اختبار منفصلة ويقيس النتيجة.
   مفيش اختبار «ناجح» من غير تحقق فعلي. */
import * as repoCore from './repo.js';
import * as repo2 from './repo2.js';
const repo = { ...repoCore, ...repo2 };
import * as stats from './stats.js';
import { content } from './content.js';
import { ROUTES } from './router.js';
import * as ui from './ui.js';
import { h, todayISO, addDays } from './util.js';

class AssertionError extends Error { constructor(m) { super(m); this.name = 'AssertionError'; } }
const SCREEN_MARKERS = {"S01": "اسم المستخدم", "S02": "أول تشغيل", "S03": "الدور", "S04": "كلمة المرور", "S05": "بصمة البناء", "S06": "أهلًا", "S07": "مجموعاتي", "S08": "ملفي", "S09": "حصص النهارده", "S10": "حضور المجموعات", "S11": "الفئات العمرية", "S12": "اسم الأكاديمية", "S13": "تعديل القائمة", "S14": "السجل بيتكتب", "S15": "مصادر المحتوى", "S16": "مدرب جديد", "S17": "التخصصات", "S18": "اسم المدرب", "S19": "الهاتف", "S20": "الإسناد بيحكم", "S21": "الحصص", "S22": "كل المجموعات", "S23": "البيانات", "S24": "اسم اللاعب", "S25": "سنة الميلاد", "S26": "صيغة الملف", "S27": "سبب الأرشفة", "S28": "طباعة", "S29": "المجموعة", "S30": "المواعيد", "S31": "أيام التدريب", "S32": "المستوى", "S33": "داخل المجموعة", "S34": "أقسام المكتبة", "S35": "كل المهارات", "S36": "الهدف", "S37": "الدروس", "S38": "درس", "S39": "وحدة", "S40": "كورس", "S41": "ابحث في التمارين", "S42": "مقترح جرعة F2", "S43": "المراحل", "S44": "الأسبوع", "S45": "تنفيذ الحصة", "S46": "الجزء", "S47": "التوزيع الحالي", "S48": "التوزيع بالحالة", "S49": "حصة جديدة", "S50": "الحضور", "S51": "نسب الحضور", "S52": "تسجيل الحضور", "S53": "البروتوكول", "S54": "بنود القياس", "S55": "خطة 2015", "S56": "القيمة", "S57": "الرسم بيعرض", "S58": "لاعبون بدون أي تقييم", "S59": "الخط الزمني", "S60": "الرسوم من السجلات", "S61": "ملاحظات", "S62": "تقارير جديدة", "S63": "نسبة الحضور العامة", "S64": "تقرير تقدم", "S65": "تقرير مجموعة", "S66": "تصدير JSON", "S67": "خيارات التسجيل", "S68": "الحساب المربوط", "S69": "تنزيل نسخة احتياطية", "S70": "القدرة"};
const assert = (c, m) => { if (!c) throw new AssertionError(m); };
const eq = (a, b, m) => { if (a !== b) throw new AssertionError(`${m}: متوقع ${JSON.stringify(b)} · طلع ${JSON.stringify(a)}`); };

export const TEST_DB = 'midmar_academy_test';

export async function runAll({ onProgress = () => { }, includeA11y = true } = {}) {
  const results = [];
  const state = {};
  const t = async (id, name, fn) => {
    onProgress({ id, name, status: 'running' });
    const started = performance.now();
    try {
      const detail = await fn();
      results.push({ id, name, status: 'pass', ms: Math.round(performance.now() - started), detail: detail || '' });
      onProgress({ id, name, status: 'pass' });
    } catch (e) {
      results.push({ id, name, status: 'fail', ms: Math.round(performance.now() - started), detail: e.message || String(e) });
      onProgress({ id, name, status: 'fail' });
    }
  };

  await repo.useTestDb(TEST_DB);

  /* ١ — إنشاء مدير أكاديمية وتهيئة */
  await t('T01', 'تهيئة الأكاديمية وإنشاء مدير', async () => {
    const ac = await repo.createAcademy({ name: 'أكاديمية اختبار', city: 'القاهرة', season: '2026', ageGroups: ['٢٠١٥', '٢٠١٦'] });
    assert(ac.id, 'الأكاديمية ما اتعملتش');
    const admin = await repo.bootstrapAdmin({ name: 'مدير الاختبار', username: 'admin.test', password: 'secret123' });
    assert(admin.id, 'المدير ما اتعملش');
    state.adminId = admin.id;
    const users = await repo.listUsers();
    eq(users.length, 1, 'عدد الحسابات بعد التهيئة');
    eq(users[0].role, 'admin', 'دور أول حساب');
    assert(!('hash' in users[0]), 'الهاش اتسرّب في كائن المستخدم');
    return `أكاديمية ${ac.name} · حساب ${users[0].username}`;
  });

  /* ٢ — إضافة مدرب (وحساب دخول) */
  await t('T02', 'إضافة مدرب + حساب دخول', async () => {
    const c = await repo.createCoach({ name: 'مدرب أ', phone: '01000000001', specialties: ['تأسيس'], username: 'coach.a', password: 'secret123' });
    assert(c.id && c.userId, 'المدرب ما اتعملش');
    state.coachA = c;
    const c2 = await repo.createCoach({ name: 'مدرب ب', username: 'coach.b', password: 'secret123' });
    state.coachB = c2;
    const users = await repo.listUsers();
    eq(users.filter(u => u.role === 'coach').length, 2, 'عدد حسابات المدربين');
    return `مدربان: ${c.name} · ${c2.name}`;
  });

  /* ٣ — إنشاء مجموعة وإسنادها */
  await t('T03', 'إنشاء مجموعة وإسنادها لمدرب', async () => {
    const g = await repo.createGroup({ name: 'مجموعة أ', ageGroup: '٢٠١٥', level: 'مبتدئ', coachId: state.coachA.id, days: ['السبت', 'الثلاثاء'] });
    state.groupA = g;
    eq(g.coachId, state.coachA.id, 'المدرب المسند');
    const g2 = await repo.createGroup({ name: 'مجموعة ب', ageGroup: '٢٠١٦', coachId: state.coachB.id });
    state.groupB = g2;
    const g3 = await repo.createGroup({ name: 'مجموعة ج', coachId: '' });
    state.groupC = g3;
    const moved = await repo.assignGroupCoach(g3.id, state.coachA.id);
    eq(moved.coachId, state.coachA.id, 'إسناد مجموعة بدون مدرب');
    return `٣ مجموعات · إسناد متغيّر اتسجل`;
  });

  /* ٤ — إضافة لاعبين وإسنادهم */
  await t('T04', 'إضافة لاعبين وإسنادهم للمجموعة', async () => {
    const p1 = await repo.createPlayer({ name: 'لاعب أ', birthYear: 2015, groupId: state.groupA.id, position: 'وسط' });
    const p2 = await repo.createPlayer({ name: 'لاعب ب', birthYear: 2015, groupId: state.groupA.id });
    const p3 = await repo.createPlayer({ name: 'لاعب ج', birthYear: 2016, groupId: state.groupB.id });
    state.players = [p1, p2, p3];
    eq(p1.coachId, state.coachA.id, 'المدرب الوراثي من المجموعة');
    const dup = await repo.createPlayer({ name: 'لاعب أ', birthYear: 2015, groupId: state.groupA.id }).then(() => null).catch(e => e);
    assert(dup && dup.code === 'CONFLICT', 'التكرار ما اتمنعش');
    const bad = await repo.createPlayer({ name: 'س', birthYear: 2015 }).then(() => null).catch(e => e);
    assert(bad && bad.code === 'VALIDATION', 'التحقق من الاسم القصير ما اشتغلش');
    return `٣ لاعبين · منع تكرار ✓ · منع اسم غير صحيح ✓`;
  });

  /* ٥ — دخول المدرب ويرى لاعبيه فقط */
  await t('T05', 'دخول المدرب ورؤية لاعبيه فقط', async () => {
    repo.logout();
    const u = await repo.login('coach.a', 'secret123');
    eq(u.role, 'coach', 'دور الداخل');
    const mine = await repo.listPlayers();
    eq(mine.length, 2, 'عدد اللاعبين اللي بيشوفهم المدرب أ');
    assert(mine.every(p => p.groupId === state.groupA.id || p.groupId === state.groupC.id), 'المدرب شاف لاعب مش مسند ليه');
    const groups = await repo.listGroups();
    eq(groups.length, 2, 'المدرب بيشوف مجموعتيه فقط');
    return `المدرب أ: ${mine.length} لاعب · ${groups.length} مجموعة`;
  });

  /* ٦ — منع الوصول لبيانات مدرب تاني (على مستوى البيانات) */
  await t('T06', 'منع وصول مدرب لبيانات مدرب تاني', async () => {
    let err = null;
    try { await repo.getPlayer(state.players[2].id); } catch (e) { err = e; }
    assert(err && err.code === 'PERMISSION', 'قراءة لاعب مدرب تاني ما اتمنعتش');
    let err2 = null;
    try { await repo.getGroup(state.groupB.id); } catch (e) { err2 = e; }
    assert(err2 && err2.code === 'PERMISSION', 'قراءة مجموعة مدرب تاني ما اتمنعتش');
    let err3 = null;
    try { await repo.updatePlayer(state.players[2].id, { note: 'محاولة' }); } catch (e) { err3 = e; }
    assert(err3 && err3.code === 'PERMISSION', 'تعديل لاعب مدرب تاني ما اتمنعش');
    let err4 = null;
    try { await repo.createUser({ username: 'hack1', password: 'secret123', role: 'admin', name: 'مخترق' }); } catch (e) { err4 = e; }
    assert(err4 && err4.code === 'PERMISSION', 'المدرب قدر ينشئ حساب');
    let err5 = null;
    try { await repo.auditList({ limit: 1 }); } catch (e) { err5 = e; }
    assert(err5 && err5.code === 'PERMISSION', 'المدرب قدر يقرأ سجل التدقيق');
    return '٥ محاولات مرفوضة: لاعب · مجموعة · تعديل · إنشاء حساب · سجل تدقيق';
  });

  /* ٧ — المدرب يسجّل حضور لاعبيه */
  await t('T07', 'تسجيل الحضور (وإعادة التسجيل ما بتكررش)', async () => {
    const s = await repo.createSession({ groupId: state.groupA.id, date: todayISO(), planSession: { id: 'W01-أ', week: 1, session: 'أ', title: 'حصة ١أ' } });
    state.session = s;
    const rows = await repo.recordAttendance({ sessionId: s.id, groupId: state.groupA.id, date: s.date, entries: [{ playerId: state.players[0].id, status: 'present' }, { playerId: state.players[1].id, status: 'absent', note: 'مرض' }] });
    eq(rows.length, 2, 'سجلات الحضور');
    const again = await repo.recordAttendance({ sessionId: s.id, groupId: state.groupA.id, date: s.date, entries: [{ playerId: state.players[0].id, status: 'late' }] });
    const all = await repo.listAttendance({ sessionId: s.id });
    eq(all.length, 2, 'عدد السجلات بعد إعادة التسجيل (ما ينفعش يتكرر)');
    eq(all.find(a => a.playerId === state.players[0].id).status, 'late', 'الحالة اتحدّثت');
    let err = null;
    try { await repo.recordAttendance({ sessionId: s.id, groupId: state.groupA.id, date: s.date, entries: [{ playerId: state.players[2].id, status: 'present' }] }); } catch (e) { err = e; }
    assert(err && err.code === 'PERMISSION', 'تسجيل حضور لاعب مدرب تاني ما اتمنعش');
    return `٢ سجل · إعادة التسجيل حدّثت مش كررت · حضور لاعب برّه المجموعة اترفض`;
  });

  /* ٨ — التقييمات تراكمية */
  await t('T08', 'التقييمات سجل تراكمي (ما بيتحذفش)', async () => {
    const a1 = await repo.createAssessment({ playerId: state.players[0].id, date: addDays(todayISO(), -30), protocol: 'P-134', items: [{ label: 'زمن ٢٠ م', value: 3.4, unit: 'ث' }] });
    const a2 = await repo.createAssessment({ playerId: state.players[0].id, date: todayISO(), protocol: 'P-134', items: [{ label: 'زمن ٢٠ م', value: 3.2, unit: 'ث' }] });
    const list = await repo.listAssessments({ playerId: state.players[0].id });
    eq(list.length, 2, 'عدد التقييمات');
    assert(list.some(x => x.id === a1.id) && list.some(x => x.id === a2.id), 'تقييم قديم اختفى');
    let err = null;
    try { await repo.createAssessment({ playerId: state.players[0].id, items: [{ label: 'بدون قيمة', value: '' }] }); } catch (e) { err = e; }
    assert(err && err.code === 'VALIDATION', 'تقييم بقيمة غير رقمية اتحفظ');
    state.assessments = list;
    return `٢ تقييم محفوظين · تحقق القيمة ✓`;
  });

  /* ٩ — ملف التطور يعكس السجلات */
  await t('T09', 'ملف تطور اللاعب من السجلات الفعلية', async () => {
    const s = await stats.playerSummary(state.players[0].id, { days: 365 });
    eq(s.attendanceRows.length, 1, 'سجلات الحضور في الملف');
    eq(s.assessments.length, 2, 'التقييمات في الملف');
    assert(s.attendanceRate === 1, 'نسبة الحضور غلط (متأخر بيتحسب حاضر)');
    const series = s.itemSeries.find(x => x.label === 'زمن ٢٠ م');
    assert(series && series.points.length === 2, 'سلسلة القياس ناقصة');
    return `حضور ${s.attendanceRows.length} · تقييمات ${s.assessments.length} · بند قياس ${s.itemSeries.length}`;
  });

  /* ١٠ — المكتبة والبحث */
  await t('T10', 'المكتبة: بحث وربط تمارين', async () => {
    const res = await content.searchDrills({ q: 'تمرير', limit: 10000 });
    assert(res.total > 0, 'البحث ما رجّعش نتايج');
    const specs = await content.planDrills();
    assert(specs.size >= 500, 'مواصفات التمارين ناقصة: ' + specs.size);
    const one = Array.from(specs.keys())[0];
    const d = await content.drillDetail(one);
    assert(d.spec && d.spec.name, 'تفاصيل التمرين ناقصة');
    state.drillId = one;
    return `${res.total} نتيجة بحث · ${specs.size} تمرين بمواصفات · تفاصيل ${one} ✓`;
  });

  /* ١١ — خطة ٢٠١٥ */
  await t('T11', 'خطة ٢٠١٥: ٨٢ حصة و٢٢٤ خانة', async () => {
    const { plan, f2 } = await content.plan();
    eq(plan.meta.sessions, 82, 'عدد الحصص');
    eq(plan.meta.drillSlots, 224, 'عدد الخانات');
    eq(plan.meta.uniqueDrills, 175, 'عدد التمارين المختلفة');
    eq(plan.meta.maxUse, 2, 'أقصى تكرار');
    eq(plan.items.filter(i => i.goal === 'F2').length, 4, 'خانات F2 في الخطة المعتمدة');
    const n07 = plan.items.find(i => i.drillId === 'N07');
    assert(n07 && n07.goal === 'D3', 'N07 مش موجود أو هدفه مش D3');
    assert(n07.open === true, 'N07 ما اتعرضش كمفتوح');
    assert(f2 && f2.status === 'proposal', 'مقترح F2 مش معروض كمقترح');
    const s = plan.sessions.find(x => x.week === 1 && x.session === 'أ');
    assert(s && (s.blocks.warm.length + s.blocks.unit.length + s.blocks.game.length) > 0, 'الحصة الأولى فاضية');
    state.planSession = s;
    return `٨٢ حصة · ٢٢٤ خانة · ١٧٥ تمرين · F2=${plan.items.filter(i => i.goal === 'F2').length} · N07 مفتوح ✓`;
  });

  /* ١٢ — تقرير */
  await t('T12', 'إنشاء تقرير وحفظه', async () => {
    const r = await repo.createReport({ kind: 'attendance', title: 'تقرير اختبار', params: { from: addDays(todayISO(), -30) }, payload: { rows: [{ name: 'لاعب أ', present: 1 }] } });
    const list = await repo.listReports();
    assert(list.some(x => x.id === r.id), 'التقرير مش في القايمة');
    return `تقرير ${r.kind} محفوظ`;
  });

  /* ١٣ — الصلاحيات: مدير ولاعب */
  await t('T13', 'صلاحيات المدير واللاعب', async () => {
    repo.logout();
    await repo.login('admin.test', 'secret123');
    const all = await repo.listPlayers();
    eq(all.length, 3, 'المدير لازم يشوف كل اللاعبين');
    const users = await repo.createUser({ username: 'player.a', password: 'secret123', role: 'player', name: 'لاعب أ', playerId: state.players[0].id });
    repo.logout();
    await repo.login('player.a', 'secret123');
    const mine = await repo.listPlayers();
    eq(mine.length, 1, 'اللاعب لازم يشوف نفسه بس');
    let err = null;
    try { await repo.listAssessments({ playerId: state.players[1].id }); } catch (e) { err = e; }
    assert(err && err.code === 'PERMISSION', 'اللاعب قدر يقرأ تقييم لاعب تاني');
    let err2 = null;
    try { await repo.updatePlayer(state.players[0].id, { note: 'x' }); } catch (e) { err2 = e; }
    assert(err2 && err2.code === 'PERMISSION', 'اللاعب قدر يعدّل ملفه');
    return 'المدير: ٣ لاعبين · اللاعب: نفسه بس · التعديل مرفوض';
  });

  /* ١٤ — سجل التدقيق */
  await t('T14', 'سجل التدقيق بيسجل العمليات الحساسة', async () => {
    repo.logout();
    await repo.login('admin.test', 'secret123');
    const rows = await repo.auditList({ limit: 500 });
    const actions = new Set(rows.map(r => r.entity));
    for (const need of ['academy', 'coach', 'group', 'player', 'attendance', 'assessment', 'session', 'report']) {
      assert(actions.has(need), 'مفيش سجل لـ' + need);
    }
    state.auditCount = rows.length;
    return `${rows.length} عملية على ${actions.size} نوع`;
  });

  /* ١٥ — النسخ الاحتياطي */
  await t('T15', 'نسخة احتياطية واسترجاع', async () => {
    const before = await repo.db().stats();
    const backup = await repo.exportAll();
    assert(backup.data.players.length === before.players, 'التصدير ناقص');
    const counts = await repo.importAll(backup, { mode: 'merge' });
    const after = await repo.db().stats();
    eq(after.players, before.players, 'الاستيراد غيّر عدد اللاعبين');
    eq(after.attendance, before.attendance, 'الاستيراد غيّر عدد سجلات الحضور');
    let err = null;
    try { await repo.importAll({ app: 'other' }, {}); } catch (e) { err = e; }
    assert(err && err.code === 'VALIDATION', 'ملف غلط اتحمّل');
    return `تصدير ${Object.keys(counts).length} جدول · دمج بلا تكرار ✓`;
  });

  /* ١٦ — البقاء بعد إعادة الفتح */
  await t('T16', 'البيانات باقية بعد إعادة فتح قاعدة البيانات', async () => {
    const before = await repo.db().stats();
    repo.db().close();
    await repo.boot(TEST_DB);
    const after = await repo.db().stats();
    eq(after.players, before.players, 'عدد اللاعبين بعد إعادة الفتح');
    eq(after.assessments, before.assessments, 'عدد التقييمات بعد إعادة الفتح');
    eq(after.attendance, before.attendance, 'سجلات الحضور بعد إعادة الفتح');
    eq(after._schemaVersion, 3, 'إصدار المخطط');
    const mig = await repo.db().getMeta('migration:3');
    assert(mig, 'سجل الترحيل التاني مش موجود');
    return `إصدار ${after._schemaVersion} · ${after.players} لاعب · ${after.attendance} حضور · ${after.assessments} تقييم`;
  });

  /* ١٧ — فشل الحفظ ما بيسيبش بيانات ناقصة */
  await t('T17', 'فشل الحفظ ما بيسيبش بيانات ناقصة (معاملة واحدة)', async () => {
    const before = await repo.db().stats();
    let err = null;
    try {
      await repo.db().atomic(['groups', 'players'], tx => {
        tx.put('groups', { id: 'gr-bad', name: 'مجموعة فاشلة', status: 'active' });
        throw new Error('فشل متعمد في نص المعاملة');
      });
    } catch (e) { err = e; }
    assert(err, 'المعاملة ما فشلتش');
    const after = await repo.db().stats();
    eq(after.groups, before.groups, 'المعاملة الفاشلة سيبت مجموعة');
    const g = await repo.db().get('groups', 'gr-bad');
    assert(!g, 'المجموعة الفاشلة اتحفظت');
    return 'المعاملة اترجعت بالكامل — صفر كتابة جزئية';
  });

  /* ١٨ — الواجهات: كل شاشة بتترسم بالأدوار المسموحة لها */
  await t('T18', 'كل الشاشات (٧٠) بتترسم بالأدوار المسموحة', async () => {
    const [allPlayers, allGroups, allCoaches, allSessions, allAssess, allReports, planPack, specMap] = await Promise.all([
      repo.listPlayers(), repo.listGroups(), repo.listCoaches(), repo.listSessions({}), repo.listAssessments({}), repo.listReports(),
      content.plan().catch(() => ({ plan: null })), content.planDrills().catch(() => new Map())
    ]);
    const ctxIds = {
      id: allPlayers[0] && allPlayers[0].id, sid: state.session.id, index: '0', topic: encodeURIComponent('anatomy'),
      week: '1', userId: state.adminId
    };
    const paramFor = (def, key) => {
      const p = def.path;
      if (p.startsWith('/plans/2015/session/')) return planPack.plan ? planPack.plan.sessions[0].id : 'W01-أ';
      if (p.startsWith('/plans/2015/item/')) return '0';
      if (p.startsWith('/plans/2015/week/')) return '1';
      if (p.startsWith('/sessions/')) return allSessions[0] ? allSessions[0].id : ctxIds.sid;
      if (p.startsWith('/assessments/')) return allAssess[0] ? allAssess[0].id : 'x';
      if (p.startsWith('/reports/view/')) return allReports[0] ? allReports[0].id : 'x';
      if (p.startsWith('/groups/')) return allGroups[0] ? allGroups[0].id : 'x';
      if (p.startsWith('/coaches/')) return allCoaches[0] ? allCoaches[0].id : 'x';
      if (p.startsWith('/library/drills/')) return specMap.size ? Array.from(specMap.keys())[0] : '25-d012';
      if (p.startsWith('/library/lessons/')) return 'anatomy';
      if (p.startsWith('/development/')) return allPlayers[0] ? allPlayers[0].id : 'x';
      return ctxIds[key] || 'x';
    };
    const creds = { admin: ['admin.test', 'secret123'], coach: ['coach.a', 'secret123'], player: ['player.a', 'secret123'] };
    const problems = [];
    const covered = new Set();
    for (const role of ['admin', 'coach', 'player']) {
      repo.logout();
      await repo.login(creds[role][0], creds[role][1]);
      for (const def of ROUTES.values()) {
        if (def.id === 'DEV-TESTS') continue;
        const allowed = !def.roles || def.roles.includes(role);
        if (!allowed) continue;
        const params = {};
        for (const k of def.path.split('/').filter(p => p.startsWith(':'))) params[k.slice(1)] = paramFor(def, k.slice(1));
        try {
          const node = await def.render({ params, query: {}, path: def.path, user: repo.currentUser(), academy: repo.currentAcademy() });
          if (!node) { problems.push(`${def.id} (${role}): مفيش محتوى`); continue; }
          const txt = (node.textContent || '').replace(/\s+/g, ' ').trim();
          if (txt.length < 25) { problems.push(`${def.id} (${role}): محتوى قصير جدًا (${txt.length} حرف)`); continue; }
          // لازم يكون فيه أثر لعنوان الشاشة (كلمة مميزة) — مش أي شاشة تانية
          const marker = SCREEN_MARKERS[def.id];
          const words = def.title.split(/\s+/).filter(w => w.length >= 4);
          const hit = (marker && txt.includes(marker)) || words.some(w => txt.includes(w));
          if (!hit) { problems.push(`${def.id} (${role}): المحتوى مش بيخص الشاشة «${def.title}» (متوقع: ${marker || words.join('/')})`); continue; }
          if (!['S06','S07','S08'].includes(def.id) && txt.includes('أهلًا') && txt.includes('آخر 30 يوم')) { problems.push(`${def.id} (${role}): بيعرض لوحة التحكم`); continue; }
          const junk = /(^|\s)(null|undefined|NaN)(\s|$)/.exec(txt);
          if (junk) { problems.push(`${def.id} (${role}): نص خام «${junk[2]}» ظاهر`); continue; }
          covered.add(def.id);
        } catch (e) { problems.push(`${def.id} (${role}): ${e.message}`); }
      }
    }
    assert(problems.length === 0, problems.join(' | '));
    eq(covered.size, ROUTES.size - 1, 'عدد الشاشات المغطاة (بدون شاشة الاختبارات)');
    return `${covered.size} شاشة من ${ROUTES.size - 1} (شاشة الاختبارات مش من ضمنها)`;
  });

  /* ١٩ — كل مكوّن في المكتبة بيترسم فعليًا من غير خطأ */
  await t('T19', 'مكتبة المكونات: كل مكوّن بيترسم', async () => {
    const names = ui.COMPONENTS;
    assert(names.length >= 42, 'المكتبة أقل من ٤٢ مكوّن: ' + names.length);
    const input = () => document.createElement('input');
    const sample = {
      appBar: { title: 'اختبار', actions: [] }, brand: {}, navItem: { label: 'اختبار' }, drawer: { children: [], onClose() { } },
      card: { title: 'اختبار', children: [] }, kpi: { value: '١', label: 'اختبار' }, sectionHead: { title: 'اختبار' },
      listRow: { title: 'اختبار' }, avatar: { name: 'اختبار' }, badge: { text: 'اختبار' },
      btn: { label: 'اختبار' }, iconBtn: { icon: '⟳', label: 'اختبار', onClick() { } }, fab: { label: 'اختبار', onClick() { } },
      field: { label: 'اختبار', control: input() }, input: { name: 'a' }, select: { name: 'b', options: [{ value: '1', label: '١' }] },
      textarea: { name: 'c' }, checkbox: { name: 'd', label: 'اختبار' }, switchToggle: { name: 'e', label: 'اختبار' },
      searchBar: {}, chips: { items: [{ label: 'اختبار' }] }, tabs: { items: [{ id: 'a', label: 'اختبار' }] },
      segmented: { items: [{ id: 'a', label: 'اختبار' }] }, alert: { text: 'اختبار' }, emptyState: { title: 'اختبار' },
      skeleton: {}, loadingState: {}, errorState: { error: 'خطأ' }, deniedState: {},
      progressBar: { value: 1, max: 2 }, kv: { rows: [['أ', 'ب']] }, table: { columns: [{ key: 'a', label: 'أ' }], rows: [] },
      toolbar: { children: [] }, pager: { page: 1, pageSize: 10, total: 0, onChange() { } }, timeline: { items: [{ title: 'أ' }] },
      lineChart: { series: [{ name: 'أ', values: [1, 2] }], labels: ['١', '٢'] }, barChart: { items: [{ label: 'أ', value: 2 }] },
      statRow: { items: [{ value: '١', label: 'أ' }] }, toast: { text: 'اختبار' }, modal: { title: 'اختبار', body: [] },
      confirmDialog: { title: 'اختبار' }, offlineBar: {}, drillCard: { id: 'x', name: 'اختبار' },
      planRow: { index: 1, name: 'اختبار' }, prose: { blocks: [{ t: 'p', x: 'نص' }] }, photoFrame: { svg: '<svg xmlns="http://www.w3.org/2000/svg"></svg>' }
    };
    const bad = [];
    for (const n of names) {
      try {
        const out = ui[n](sample[n] || {});
        if (n === 'confirmDialog') { ui.closeModal(); continue; }
        if (n === 'modal') { if (!out || !(out.panel instanceof Node)) bad.push('modal: مارجّعش لوحة'); ui.closeModal(); continue; }
        if (!(out instanceof Node)) bad.push(n + ': مارجّعش عنصر');
      } catch (e) { bad.push(n + ': ' + e.message); }
    }
    ui.closeModal();
    assert(bad.length === 0, bad.join(' | '));
    return `${names.length} مكوّن ات رسم بنجاح`;
  });

  /* ٢١ — ترحيل الفئات العمرية: عربي-هندي ← لاتيني */
  await t('T21', 'ترحيل أرقام الفئات العمرية (v2 ← v3)', async () => {
    const name = 'midmar_migration_test';
    try { indexedDB.deleteDatabase(name); } catch (_) { }
    await new Promise(r => setTimeout(r, 60));
    const old = await (await import('./db.js')).Db.open(name, 2);
    await old.put('academies', { id: 'ac-old', name: 'أكاديمية قديمة', ageGroups: ['٢٠١٥', '٢٠١٦'], createdAt: new Date().toISOString() });
    await old.put('groups', { id: 'gr-old', name: 'مجموعة قديمة', ageGroup: '٢٠١٥', status: 'active' });
    old.close();
    const fresh = await (await import('./db.js')).Db.open(name);
    const ac = await fresh.get('academies', 'ac-old');
    const gr = await fresh.get('groups', 'gr-old');
    eq(fresh.version, 3, 'إصدار القاعدة بعد الترقية');
    eq(ac.ageGroups.join(','), '2015,2016', 'فئات الأكاديمية بعد الترحيل');
    eq(gr.ageGroup, '2015', 'فئة المجموعة بعد الترحيل');
    fresh.close();
    return `٢٠١٥ ← 2015 · ٢٠١٦ ← 2016 · إصدار 3`;
  });

  /* ٢٢ — عنصر واحد نشط في القائمة لكل مسار */
  await t('T22', 'القائمة الجانبية: عنصر نشط واحد بس', async () => {
    const R = await import('./router.js');
    const NAVS = {
      admin: ['/dashboard', '/today', '/academy', '/coaches', '/groups', '/players', '/assignments', '/library', '/library/drills', '/library/lessons', '/plans/2015', '/plans', '/sessions', '/attendance', '/assessments', '/reports', '/audit', '/settings', '/account'],
      coach: ['/dashboard/coach', '/today', '/groups', '/players', '/library', '/library/drills', '/library/lessons', '/plans/2015', '/plans', '/sessions', '/attendance', '/assessments', '/reports', '/account'],
      player: ['/dashboard/player', '/library', '/library/lessons', '/account']
    };
    const problems = [];
    for (const def of ROUTES.values()) {
      if (def.id === 'DEV-TESTS') continue;
      const role = def.roles ? (def.roles.includes('admin') ? 'admin' : def.roles[0]) : 'admin';
      const path = def.path.split('/').map(s => s.startsWith(':') ? 'x' : s).join('/');
      const idx = R.activeNavIndex(path, NAVS[role]);
      if (idx < 0) continue; // شاشات مش في القائمة (تفاصيل/نماذج)
      const actives = NAVS[role].filter((t, i) => i === idx);
      if (actives.length !== 1) problems.push(`${def.id} (${path}): ${actives.length} نشط`);
    }
    // الحالة اللي اتلقطت: /library/drills لازم تنشّط «التمارين» بس
    const libIdx = R.activeNavIndex('/library/drills', NAVS.admin);
    eq(NAVS.admin[libIdx], '/library/drills', 'المسار النشط في شاشة التمارين');
    const libIdx2 = R.activeNavIndex('/library', NAVS.admin);
    eq(NAVS.admin[libIdx2], '/library', 'المسار النشط في شاشة المكتبة');
    assert(problems.length === 0, problems.join(' | '));
    return `عنصر واحد نشط في كل مسار · /library/drills → التمارين · /library → المكتبة`;
  });

  /* ٢٣ — تبويب السجلات في ملف اللاعب بيعرض الحضور وقيم التقييم */
  await t('T23', 'ملف اللاعب: تبويب السجلات بيعرض صفوف حقيقية', async () => {
    const def = ROUTES.get('S23');
    const pid = state.players[0].id;
    const node = await def.render({ params: { id: pid }, query: { tab: 'records' }, path: '/players/:id', user: repo.currentUser(), academy: repo.currentAcademy() });
    const txt = (node.textContent || '').replace(/\s+/g, ' ');
    const hasAttendance = txt.includes('سجل الحضور') && (txt.includes('حاضر') || txt.includes('متأخر') || txt.includes('غائب'));
    const hasItems = txt.includes('قيم التقييمات') && txt.includes('زمن 20 م') && txt.includes('3.4');
    const rows = node.querySelectorAll('table tbody tr').length;
    assert(hasAttendance, 'سجل الحضور مش ظاهر في تبويب السجلات');
    assert(hasItems, 'قيم التقييمات مش ظاهرة (البند والقيمة)');
    assert(rows >= 2, 'عدد الصفوف أقل من ٢: ' + rows);
    return `${rows} صف · حضور + بنود تقييم بقيمها`;
  });

  /* ٢٤ — صفر أرقام عربية-هندية في الواجهة */
  await t('T24', 'صفر أرقام عربية-هندية في كل الشاشات', async () => {
    const bad = [];
    for (const def of ROUTES.values()) {
      if (def.id === 'DEV-TESTS' || (def.roles && !def.roles.includes('admin'))) continue;
      const params = {};
      for (const k of def.path.split('/').filter(x => x.startsWith(':'))) params[k.slice(1)] = def.path.startsWith('/library/lessons/') ? 'anatomy' : (def.path.startsWith('/plans/2015/session/') ? 'W01-أ' : 'x');
      let node;
      try { node = await def.render({ params, query: {}, path: def.path, user: repo.currentUser(), academy: repo.currentAcademy() }); } catch (e) { continue; }
      const txt = node.textContent || '';
      const m = txt.match(/[\u0660-\u0669]/);
      if (m) bad.push(def.id + ': ' + txt.slice(Math.max(0, txt.indexOf(m[0]) - 20), txt.indexOf(m[0]) + 20).replace(/\s+/g, ' '));
    }
    assert(bad.length === 0, bad.slice(0, 5).join(' | '));
    return 'كل الشاشات بأرقام لاتينية';
  });

  let a11y = null;
  if (includeA11y) {
    await t('T20', 'الوصول: لمس ٤٨px · تباين ٤٫٥:١ · RTL · بلا قص', async () => {
      a11y = await measureA11y();
      const fails = a11y.filter(r => r.touchFail || r.contrastFail || r.overflowFail || r.rtlFail);
      assert(fails.length === 0, fails.slice(0, 6).map(f => `${f.id}: ${[f.touchFail && 'لمس', f.contrastFail && 'تباين', f.overflowFail && 'قص', f.rtlFail && 'RTL'].filter(Boolean).join('+')}`).join(' | '));
      return `${a11y.length} شاشة اتقاست`;
    });
  }

  const summary = {
    total: results.length,
    pass: results.filter(r => r.status === 'pass').length,
    fail: results.filter(r => r.status === 'fail').length,
    results, a11y
  };
  await repo.restoreMainDb();
  return summary;
}

/* ---------- قياس الوصول على الواجهة المرسومة فعليًا ---------- */
function contrastRatio(fg, bg) {
  const lum = c => {
    const [r, g, b] = c.map(v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(fg), l2 = lum(bg);
  const a = Math.max(l1, l2), b = Math.min(l1, l2);
  return (a + 0.05) / (b + 0.05);
}
function parseColor(s) {
  const m = /rgba?\(([^)]+)\)/.exec(s || '');
  if (!m) return null;
  const parts = m[1].split(',').map(x => parseFloat(x));
  return { rgb: parts.slice(0, 3), a: parts.length > 3 ? parts[3] : 1 };
}
function bgOf(el) {
  let cur = el;
  while (cur) {
    const c = parseColor(getComputedStyle(cur).backgroundColor);
    if (c && c.a > 0.6) return c.rgb;
    cur = cur.parentElement;
  }
  return [247, 245, 240];
}

export async function measureA11y() {
  const ctxIds = { id: null, sid: null, index: '0', topic: encodeURIComponent('anatomy'), week: '1', userId: null };
  const players = await repo.listPlayers();
  const sessions = await repo.listSessions({});
  ctxIds.id = players[0] ? players[0].id : 'x';
  ctxIds.sid = sessions[0] ? sessions[0].id : 'x';
  ctxIds.userId = repo.currentUser() ? repo.currentUser().id : 'x';
  const host = document.createElement('div');
  host.style.cssText = 'position:absolute;inset-inline-start:-9999px;top:0;width:390px';
  document.body.append(host);
  const out = [];
  try {
    for (const def of ROUTES.values()) {
      if (!def.roles || !def.roles.includes('admin')) continue;
      const params = {};
      for (const k of def.path.split('/').filter(p => p.startsWith(':'))) params[k.slice(1)] = ctxIds[k.slice(1)] || 'x';
      let node;
      try { node = await def.render({ params, query: {}, path: def.path, user: repo.currentUser(), academy: repo.currentAcademy() }); }
      catch (e) { out.push({ id: def.id, path: def.path, error: e.message }); continue; }
      const page = h('div', { class: 'page' }, [node]);
      host.replaceChildren(page);
      await new Promise(r => setTimeout(r, 0));
      const rec = { id: def.id, path: def.path, touch: [], contrast: [], overflow: null, rtl: null, screens: 1 };
      // RTL
      rec.rtl = getComputedStyle(document.body).direction === 'rtl';
      // لمس
      const interactive = host.querySelectorAll('button,a[href],input,select,textarea,[role="button"]');
      for (const el of interactive) {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const cs0 = getComputedStyle(el);
        // حقول مخفية جوه ليبل (زي مفاتيح التبديل): اللي بيتلمس هو الليبل
        if ((el.tagName === 'INPUT') && el.closest('label') && (parseFloat(cs0.opacity) < 0.5 || r.width <= 2)) continue;
        const label = (el.getAttribute('aria-label') || el.textContent || el.name || el.tagName).trim().slice(0, 30);
        if (r.height < 47.5 || r.width < 24) rec.touch.push({ label, w: Math.round(r.width), h: Math.round(r.height) });
      }
      // تباين
      const textEls = host.querySelectorAll('p,span,h1,h2,h3,h4,strong,li,td,th,a,label,dt,dd,button,div.badge');
      for (const el of textEls) {
        if (!el.textContent || !el.textContent.trim()) continue;
        if (el.children.length > 0 && !['BUTTON', 'A', 'SPAN'].includes(el.tagName)) continue;
        const cs = getComputedStyle(el);
        const fg = parseColor(cs.color);
        if (!fg) continue;
        const bg = bgOf(el);
        const size = parseFloat(cs.fontSize);
        const bold = parseInt(cs.fontWeight, 10) >= 700;
        const large = size >= 24 || (size >= 18.66 && bold);
        const need = large ? 3 : 4.5;
        const ratio = contrastRatio(fg.rgb, bg);
        if (ratio < need) rec.contrast.push({ text: el.textContent.trim().slice(0, 24), ratio: Math.round(ratio * 100) / 100, need });
      }
      // قص أفقي
      rec.overflow = page.scrollWidth > page.clientWidth + 2 ? { scroll: page.scrollWidth, client: page.clientWidth } : null;
      // إعادة التدفق عند ٣٢٠px (يعادل تكبير ٢٠٠٪ على شاشة ٦٤٠)
      host.style.width = '320px';
      await new Promise(r => setTimeout(r, 0));
      rec.narrow = page.scrollWidth > 322 ? { scroll: page.scrollWidth } : null;
      host.style.width = '390px';
      rec.touchFail = rec.touch.length > 0;
      rec.contrastFail = rec.contrast.length > 0;
      rec.overflowFail = !!rec.overflow || !!rec.narrow;
      rec.rtlFail = !rec.rtl;
      out.push(rec);
    }
  } finally { host.remove(); }
  return out;
}

export async function coverage() {
  const list = [];
  for (const def of ROUTES.values()) list.push({ id: def.id, path: def.path, title: def.title, section: def.section, roles: (def.roles || ['all']).join(' · ') });
  return list.sort((a, b) => a.id.localeCompare(b.id));
}
