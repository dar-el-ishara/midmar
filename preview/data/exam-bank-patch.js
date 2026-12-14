/* باتش بنك الأسئلة: ١١ يوم في خطة الـ٧٠ كان بنكهم صفر سؤال، رغم إن أسئلتهم موجودة
   في مخزن البنك (يوم 0) ومربوطة بمعرّف درس اليوم نفسه. الباتش بينقل أسئلة اليوم من
   المخزن لليوم — مفيش سؤال جديد مكتوب هنا، ومفيش تعديل على نص أي سؤال. */
(function () {
  var DAYS = [26, 27, 36, 37, 38, 39, 40, 41, 53, 54, 63];
  var CAP = 8;
  var B = window.MIDMAR_EXAM_BANK, P = window.MIDMAR_DAILY50;
  if (!B || !B.days || !P || !P.days) return;
  var store = null, byDay = {};
  for (var i = 0; i < B.days.length; i++) {
    var e = B.days[i], n = +((e || {}).day) || 0;
    if (n === 0) store = e; else byDay[n] = e;
  }
  if (!store || !Array.isArray(store.questions)) return;
  var planByDay = {};
  (P.days || []).forEach(function (d) { if (d) planByDay[+d.day] = d; });
  var moved = {};
  DAYS.forEach(function (day) {
    var entry = byDay[day], plan = planByDay[day];
    if (!entry || !plan || (entry.questions || []).length) return;
    var lids = {};
    (plan.blocks || []).forEach(function (b) {
      if (!b) return;
      if (b.lesson_id) lids[b.lesson_id] = 1;
      (b.links || []).forEach(function (l) { if (l && l.id) lids[l.id] = 1; });
    });
    var picked = [], rest = [], seen = {};
    store.questions.forEach(function (q) {
      var own = q && q.ref_id && lids[q.ref_id];
      if (own && picked.length < CAP && !seen[q.q]) { seen[q.q] = 1; picked.push(q); }
      else rest.push(q);
    });
    if (!picked.length) return;
    entry.questions = picked;
    store.questions = rest;
    moved[day] = picked.length;
  });
  var total = 0;
  for (var k in moved) total += moved[k];
  B.patch = { days: Object.keys(moved).length, questions: total, moved: moved };
})();
