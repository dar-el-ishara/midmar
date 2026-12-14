/* بيانات تجريبية وهمية للتجربة فقط: بتتضاف وبتتشال بضغطة، ومعلّم عليها demo */
const DEMO_STORES = ['coaches', 'groups', 'parents', 'players', 'cards', 'attendance', 'matches', 'tours', 'charges', 'payments', 'expenses', 'inst', 'sessions', 'tasks', 'complaints', 'evals', 'notes', 'forms', 'coachLogs'];
const demoCount = () => DEMO_STORES.reduce((a, s) => a + DB.all(s).filter(o => o.demo).length, 0);

async function addDemo() {
  const D = (s, o) => DB.put(s, Object.assign({ demo: true }, o), 'بيانات تجريبية: ' + (typeof STORE_AR !== 'undefined' && STORE_AR[s] ? STORE_AR[s] : s));
  const c1 = (await D('coaches', { name: 'كابتن أحمد (تجريبي)', specialty: 'ناشئين', phone: '01000000001' })).id;
  const c2 = (await D('coaches', { name: 'كابتن سامي (تجريبي)', specialty: 'حراس مرمى', phone: '01000000002' })).id;
  const g1 = (await D('groups', { name: 'مواليد 2015 (تجريبي)', coachId: c1, days: 'السبت والثلاثاء' })).id;
  const g2 = (await D('groups', { name: 'مواليد 2013 (تجريبي)', coachId: c2, days: 'الأحد والأربعاء' })).id;
  await D('sessions', { groupId: g1, day: 6, start: 17 * 60, dur: 90, place: 'ملعب 1', coachId: c1 });
  await D('sessions', { groupId: g2, day: 0, start: 18 * 60, dur: 90, place: 'ملعب 1', coachId: c2 });
  await D('sessions', { groupId: g1, day: 2, start: 17 * 60, dur: 90, place: 'ملعب 2', coachId: c1 });
  const names = ['عمر محمود (تجريبي)', 'يوسف إبراهيم (تجريبي)', 'آدم خالد (تجريبي)', 'زياد سامي (تجريبي)', 'مالك حسن (تجريبي)', 'كريم فتحي (تجريبي)'];
  const ps = [];
  for (let i = 0; i < names.length; i++) {
    const par = await D('parents', { name: 'والد ' + names[i].split(' ')[0], relation: 'الأب', phone: '0100000' + (1000 + i), whatsapp: '0100000' + (1000 + i) });
    const p = await D('players', { name: names[i], regNo: String(i + 1), regStatus: 'مسجل', birth: '2015-0' + (3 + (i % 4)) + '-1' + (i % 9), groupId: i < 4 ? g1 : g2, parentId: par.id, joinDate: addDays(today(), -40 + i) });
    ps.push(p);
  }
  const types = DB.all('cardTypes');
  if (types[0]) { await D('cards', { playerId: ps[0].id, typeId: types[0].id, status: 'مسلّم', receivedDate: addDays(today(), -20), deliveredDate: addDays(today(), -18) }); }
  if (types[1]) { await D('cards', { playerId: ps[1].id, typeId: types[1].id, status: 'مطلوب', requestedDate: addDays(today(), -20) }); }
  if (types[0]) { await D('cards', { playerId: ps[2].id, typeId: types[0].id, status: 'مستلم', receivedDate: addDays(today(), -5) }); }
  for (const off of [1, 3, 6]) {
    const marks = {}; ps.slice(0, 4).forEach((p, i) => { marks[p.id] = i === 2 ? 'غ' : (i === 3 ? 'ع' : 'ح'); });
    await D('attendance', { date: addDays(today(), -off), groupId: g1, marks });
  }
  const m1 = await D('matches', { opponent: 'أكاديمية النصر (تجريبي)', date: addDays(today(), -5), meetTime: '4:00 م', startTime: '5:00 م', place: 'ملعب النصر', type: 'دوري', playersCount: 11, groupId: g1, status: 'انتهت', result: { our: 3, their: 1 }, coaches: 'كابتن أحمد' });
  await D('matches', { opponent: 'فريق النجوم (تجريبي)', date: addDays(today(), 4), meetTime: '5:30 م', startTime: '6:00 م', place: 'ملعب المعادي', type: 'ودية', playersCount: 11, groupId: g1, status: 'مجدولة', transport: 'ميني باص', cost: 450, coaches: 'كابتن أحمد' });
  await D('evals', { playerId: ps[0].id, date: addDays(today(), -6), tech: 4, phys: 4, tact: 3, disc: 5, team: 4, evaluator: 'كابتن أحمد' });
  await D('evals', { coachId: c1, kind: 'coach', date: addDays(today(), -6), punct: 5, plan: 4, comm: 4, par: 3, disc: 5, evaluator: 'الإدارة' });
  await D('tours', { name: 'بطولة رمضان (تجريبي)', kind: 'داخلية', format: 'دوري من دور واحد', status: 'جارية', dateFrom: addDays(today(), -2), dateTo: addDays(today(), 10), place: 'ملعب الأكاديمية', budget: 3000, teams: ['فريق أ', 'فريق ب', 'فريق ج'], fixtures: [{ a: 'فريق أ', b: 'فريق ب', date: addDays(today(), -2), stage: 'دوري', sa: 2, sb: 1 }, { a: 'فريق أ', b: 'فريق ج', date: addDays(today(), -1), stage: 'دوري', sa: 3, sb: 3 }], scorers: [{ name: ps[0].name, team: 'فريق أ', goals: 3 }], awards: [{ title: 'أفضل لاعب', winner: ps[0].name }], tasks: [{ title: 'حجز الملعب', owner: 'الإدارة', done: true }], budgetLines: [{ item: 'كؤوس', amount: 800 }] });
  await D('charges', { playerId: ps[0].id, kind: 'اشتراك', amount: 1200, period: monthKey(addDays(today(), -35)), date: addDays(today(), -35), dueDate: addDays(today(), -35) });
  await D('charges', { playerId: ps[1].id, kind: 'اشتراك', amount: 1200, period: monthKey(today()), date: today(), dueDate: addDays(today(), 5) });
  await D('payments', { playerId: ps[0].id, amount: 700, date: addDays(today(), -10), method: 'نقدي', receiptNo: '101' });
  await D('expenses', { date: addDays(today(), -3), category: 'ملعب', amount: 200, note: 'إيجار ملعب (تجريبي)' });
  await D('expenses', { date: addDays(today(), -2), category: 'مواصلات', amount: 150, note: 'ميني باص (تجريبي)' });
  await D('inst', { kind: 'خطاب رسمي', title: 'طلب اعتماد ميزانية البطولة (تجريبي)', date: addDays(today(), -4), status: 'مفتوح', dueDate: addDays(today(), 3), letterNo: '7', addressee: 'إدارة المؤسسة الأم', body: 'نرجو اعتماد ميزانية بطولة رمضان بقيمة 3000 جنيه.' });
  await D('inst', { kind: 'قرار إداري', title: 'تثبيت موعد تدريب السبت (تجريبي)', date: addDays(today(), -20), status: 'مغلق', body: 'الموعد 5 م كل سبت.' });
  await D('tasks', { title: 'مراجعة كروت اللاعبين (تجريبي)', owner: 'الإدارة', due: today(), status: 'مفتوحة', priority: 'عالية' });
  await D('tasks', { title: 'تجديد اشتراك الملعب (تجريبي)', owner: 'الإدارة', due: addDays(today(), 2), status: 'مفتوحة', priority: 'عادية' });
  await D('complaints', { date: addDays(today(), -2), from: 'والد عمر (تجريبي)', subject: 'موعد التدريب', details: 'طلب تغيير الموعد', status: 'مفتوحة', action: 'قيد المتابعة' });
  await D('notes', { id: 'demo-' + today(), date: today(), text: 'ملاحظة تجريبية: اتصل بولي أمر اللاعب الغائب.' });
}

async function removeDemo() {
  let n = 0;
  for (const s of DEMO_STORES) {
    for (const o of DB.all(s).filter(x => x.demo)) { await DB.del(s, o.id, 'حذف بيانات تجريبية'); n++; }
  }
  return n;
}

SCREENS.demo = async function () {
  const n = demoCount();
  return {
    html: '<h2>بيانات تجريبية</h2><div class="card" style="background:var(--card)"><b>بيانات وهمية للتجربة فقط</b><p style="margin:6px 0 0">مش بيانات حقيقية. بتتضاف عشان تشوف التطبيق شغال، وبتتشال كلها بضغطة واحدة من غير ما تلمس بياناتك الحقيقية.</p></div>' +
      '<p>الموجود دلوقتي: <b>' + nA(n) + '</b> سجل تجريبي.</p>' +
      '<div class="row"><button class="btn red grow" id="addD">إضافة بيانات تجريبية</button>' + (n ? '<button class="btn grow dng" id="rmD">حذف كل البيانات التجريبية</button>' : '') + '</div>',
    title: 'بيانات تجريبية', tab: 'more', mount: m => {
      m.querySelector('#addD').onclick = async () => {
        m.querySelector('#addD').disabled = true;
        try { await addDemo(); toast('اتضافت البيانات التجريبية'); render(); } catch (e) { toast(e.message); m.querySelector('#addD').disabled = false; }
      };
      const r = m.querySelector('#rmD');
      if (r) r.onclick = async () => {
        if (!await confirmBox('هتتشال ' + nA(demoCount()) + ' سجل تجريبي. بياناتك الحقيقية مش هتتأثر. متأكد؟', 'حذف التجريبي')) return;
        try { const k = await removeDemo(); toast('اتشال ' + nA(k) + ' سجل تجريبي'); render(); } catch (e) { toast(e.message); }
      };
    }
  };
};
