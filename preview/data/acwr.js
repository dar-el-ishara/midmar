/* مِضمار — حاسبة الحمل الأسبوعي (ACWR) · v1
   المدة بتتقري من داتا التمارين نفسها (MIDMAR_SESSIONS · MIDMAR_CURRICULA)،
   والشدة بتيجي من مقياس الجهد بعد الحصة (session-RPE) لأن حقل الشدة مش مسجّل
   في داتا معظم التمارين. كل رقم جنبه مرجعه، وحدود الأداة مكتوبة في آخر الصفحة. */
window.MDM_ACWR_DATA = {
  id: 'acwr',
  name: 'حاسبة الحمل الأسبوعي',
  version: 1,
  intro: 'الأداة بتجمع حمل كل حصة في آخر ٢٨ يوم، وتقارن حمل آخر ٧ أيام بمتوسط الأسبوع في الشهر. الأرقام اللي بتتحسب: الحمل الحاد (٧ أيام) · الحمل المزمن (متوسط الأسبوع على ٢٨ يوم) · النسبة بينهم. المؤشر وصفي للنقاش، مش إنذار إصابة.',
  sources: [
    { id: 'g16', ar: 'مفارقة الوقاية من الإصابة في التدريب: هل يتدرب الرياضيون أذكى وأشد؟ — جابيت، المجلة البريطانية للطب الرياضي ٢٠١٦', en: 'The training-injury prevention paradox: should athletes be training smarter and harder? (Gabbett, BJSM 2016)', url: 'https://bjsm.bmj.com/content/50/5/273' },
    { id: 'im20', ar: 'نسبة الحمل الحاد للمزمن: مشاكل مفاهيمية ومزالق أساسية — إمبيليزيري وزملاؤه، المجلة الدولية لفسيولوجيا الأداء الرياضي ٢٠٢٠', en: 'Acute:Chronic Workload Ratio: Conceptual Issues and Fundamental Pitfalls (Impellizzeri et al., IJSPP 2020)', url: 'https://journals.humankinetics.com/view/journals/ijspp/15/6/article-p907.xml' },
    { id: 'bw17', ar: 'الأحمال المتراكمة ونسبة الحمل الحاد للمزمن وعلاقتها بخطر الإصابة عند لاعبي كرة القدم الشباب النخبة — ٢٠١٧', en: 'Accumulated workloads and the acute:chronic workload ratio relate to injury risk in elite youth football players (BJSM 2017)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5460663/' },
    { id: 'sr21', ar: 'العلاقة بين حمل التدريب وخطر الإصابة عند لاعبي كرة القدم الشباب — مراجعة منهجية ٢٠٢١', en: 'The Association Between Training Load and Injury Risk in Elite Youth Soccer Players: a Systematic Review and Best Evidence Synthesis (Sports Medicine 2021)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7801562/' },
    { id: 'fr17', ar: 'طريقة التقييم الذاتي للجهد بعد الجلسة لمراقبة حمل التدريب — مراجعة ٢٠١٧', en: 'Session-RPE Method for Training Load Monitoring (Frontiers in Neuroscience 2017)', url: 'https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2017.00612/full' }
  ],
  method: {
    ar: 'حمل الحصة = دقايق الحصة × جهد الحصة من صفر لـ١٠',
    formula: 'حمل الحصة = المدة (دقيقة) × الشدة (RPE)',
    acuteDays: 7,
    chronicDays: 28,
    acuteAr: 'الحمل الحاد — مجموع حمل آخر ٧ أيام',
    chronicAr: 'الحمل المزمن — متوسط حمل الأسبوع على آخر ٢٨ يوم',
    ratioAr: 'النسبة = الحاد ÷ المزمن',
    rpeWhen: 'بعد الحصة بنص ساعة: «التمرين كان عامل إيه؟» من صفر لـ١٠',
    rpeSource: 'fr17',
    acuteSource: 'g16',
    chronicSource: 'g16',
    notes: [
      'المدة اللي بتتقرا هي مدة الحصة المسجّلة في التمارين نفسها، مش رقم مكتوب هنا.',
      'الجهد اللي بتختاره هو متوسط إحساس اللاعب بالحصة كلها، مش أشد لحظة فيها.',
      'الحمل بوحدة اعتبارية (AU) — بتقارن بيها الأسابيع ببعض، مش بتقارنها بحد منشور للاعب تاني.'
    ]
  },
  bands: [
    { id: 'low', max: 0.8, ar: 'حمل الأسبوع أقل من المعتاد', note: 'تفريغ أو أسبوع خفيف. في موديل جابيت الحمل المنخفض المتكرر نفسه بيرتبط بزيادة الخطر، فالنزول مش أمان في حد ذاته.' },
    { id: 'ok', min: 0.8, max: 1.3, ar: 'داخل النطاق اللي الموديل سماه الأقل خطورة', note: '٠٫٨ لـ١٫٣ هو النطاق اللي جابيت اقترحه. الأرقام دي من الموديل، ومنقودة منهجياً.' },
    { id: 'high', min: 1.3, max: 1.5, ar: 'أعلى من المعتاد', note: 'الحمل زاد بسرعة أكتر من الشهر اللي فات. يستاهل تبص على الأسبوع القادم.' },
    { id: 'spike', min: 1.5, ar: 'قفزة حمل', note: 'حمل آخر أسبوع أعلى بكتير من متوسط الشهر. القفزة نفسها هي اللي الموديل بيربطها بالخطر، مش الحمل العالي.' }
  ],
  bandsNote: 'النطاقات (٠٫٨ – ١٫٣) ماخوذة من موديل جابيت ٢٠١٦. هي مش حدود إصابة معتمدة، والمراجعة المنهجية ٢٠٢١ عند الشباب لقت الدليل غير متسق.',
  debate: [
    'المؤشر مبني على نسبة بين رقمين بينهم تداخل — الحمل الحاد جزء من الحمل المزمن، فالنسبة مش مستقلة إحصائياً.',
    'الحدود ٠٫٨ و١٫٣ و١٫٥ مقترحة في الموديل، مش مشتقة من داتا إصابة.',
    'مراجعة إمبيليزيري ٢٠٢٠ قالت إن النسبة مش صالحة كأداة قرار، والمراجعة المنهجية عند الشباب ٢٠٢١ لقت النتائج غير متسقة.',
    'اللي بيفضل مفيد: إنك تشوف الحمل بترتيب، وتعرف إن القفزة الكبيرة جايه من حصة معينة، وتعدّل قبلها.'
  ],
  limits: [
    'الأداة مش بتشخّص إصابة ولا بتقول إن اللاعب في خطر. أي ألم أو علامة إجهاد مستمرة تروح لطبيب.',
    'الشدة مش مسجّلة في داتا معظم التمارين، فالأداة بتاخدها من إحساس اللاعب بالحصة (session-RPE). لو اللاعب مش متعوّد على السلّم، أول أسبوعين أرقامه تقريبية.',
    'النسبة بتتأثر بطريقة الحساب: أسبوع ثابت مقابل نافذة متحركة بيطلّعوا أرقام مختلفة لنفس الداتا. الأداة بتستخدم أسبوع ثابت (٧ أيام) على متوسط ٢٨ يوم.',
    'اللاعب اللي لسه بدأ التدريب أو راجع من إصابة: مفيش حمل مزمن يتقارن بيه، والأداة بتقول كده بدل ما تطلع نسبة.'
  ]
};

(function () {
  var D = window.MDM_ACWR_DATA || {};
  var SRC = {};
  (D.sources || []).forEach(function (s, i) { SRC[s.id] = { n: i + 1, s: s }; });
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n == null ? '' : n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ref(id) { var r = SRC[id]; if (!r) return ''; return '<div class="muted" style="margin-top:6px;font-size:13.5px">المرجع ' + ar(r.n) + ' — ' + esc(r.s.ar) + '</div>'; }

  /* ===== داتا التمارين ===== */
  function curricula() { return window.MIDMAR_CURRICULA || []; }
  function sessions() { return window.MIDMAR_SESSIONS || []; }
  function sessionsOf(unitId) {
    return sessions().filter(function (s) { return s.unit_id === unitId; });
  }
  function unitById(id) {
    var C = curricula();
    for (var i = 0; i < C.length; i++) for (var j = 0; j < (C[i].units || []).length; j++) if (C[i].units[j].unit_id === id) return { u: C[i].units[j], c: C[i] };
    return null;
  }
  function sessionById(id) {
    var S = sessions();
    for (var i = 0; i < S.length; i++) if (S[i].id === id) return S[i];
    return null;
  }

  /* ===== الحالة ===== */
  var st = { cur: '', unit: '', sess: '', rpe: null, ago: 0, items: [] };
  try {
    var sv = JSON.parse(localStorage.getItem('mdm_acwr') || '{}');
    if (sv && sv.items && sv.items.length !== undefined) {
      st.items = sv.items.filter(function (x) { return x && x.min > 0 && x.rpe != null; });
      if (sv.cur) st.cur = sv.cur; if (sv.unit) st.unit = sv.unit; if (sv.sess) st.sess = sv.sess;
      if (sv.rpe != null) st.rpe = sv.rpe; if (sv.ago != null) st.ago = sv.ago;
    }
  } catch (e) {}
  function save() { try { localStorage.setItem('mdm_acwr', JSON.stringify(st)); } catch (e) {} }
  function rerender() { if (window.MDM && MDM.render) MDM.render(); }

  /* ===== الحساب ===== */
  function load(it) { return Math.round((+it.min || 0) * (+it.rpe || 0)); }
  function compute() {
    var acute = 0, chronic28 = 0, w = [0, 0, 0, 0], n7 = 0, nPrev = 0;
    st.items.forEach(function (it) {
      var d = +it.ago || 0, L = load(it);
      if (d < 7) { acute += L; n7++; }
      if (d < 28) { chronic28 += L; w[Math.min(3, Math.floor(d / 7))] += L; if (d >= 7) nPrev++; }
    });
    var chronic = chronic28 / 4;
    var ratio = chronic > 0 ? (acute / chronic) : null;
    return { acute: acute, chronic: chronic, chronic28: chronic28, ratio: ratio, weeks: w, n7: n7, nPrev: nPrev };
  }
  function bandOf(r) {
    if (r == null) return null;
    var B = D.bands || [];
    for (var i = 0; i < B.length; i++) {
      var b = B[i];
      if (b.max != null && r < b.max) return b;
      if (b.min != null && b.max != null && r >= b.min && r < b.max) return b;
      if (b.min != null && b.max == null && r >= b.min) return b;
    }
    return null;
  }
  function pct(r) { return Math.round(Math.abs(r - 1) * 100); }

  /* الشرح بالكلام: من فين جت النسبة */
  function explain(c) {
    if (c.ratio == null) {
      if (c.chronic28 === 0) return 'لسه مفيش حصص مسجّلة. ضيف حصص آخر ٤ أسابيع، والنسبة هتظهر.';
      return 'الحمل المزمن صفر — محتاج حصص في آخر ٧ أيام عشان تتحسب نسبة.';
    }
    var b = bandOf(c.ratio);
    var top = null;
    st.items.forEach(function (it) { if (+it.ago < 7 && (!top || load(it) > load(top))) top = it; });
    var s = 'حمل آخر ٧ أيام ' + ar(c.acute) + ' وحدة، ومتوسط الأسبوع على ٢٨ يوم ' + ar(Math.round(c.chronic)) + ' وحدة. ';
    s += 'يعني آخر أسبوع ' + (c.ratio >= 1 ? ('أعلى بـ' + pctNum(pct(c.ratio))) : ('أقل بـ' + pctNum(pct(c.ratio)))) + ' من المعتاد. ';
    if (top) s += 'أكبر حصة في الأسبوع: ' + esc(top.t) + ' — ' + ar(top.min) + ' دقيقة × جهد ' + ar(top.rpe) + ' = ' + ar(load(top)) + ' وحدة. ';
    s += 'عدد الحصص في آخر ٧ أيام ' + ar(c.n7) + '، وفي الـ٢١ يوم اللي قبلهم ' + ar(c.nPrev) + ' حصص. ';
    if (b) s += b.note || '';
    return s;
  }

  /* ===== واجهة ===== */
  var RPE = [
    { v: 0, t: 'راحة' }, { v: 1, t: 'سهل جداً' }, { v: 2, t: 'سهل' }, { v: 3, t: 'متوسط' },
    { v: 4, t: 'صعب شوية' }, { v: 5, t: 'صعب' }, { v: 6, t: 'أصعب من المتوسط' }, { v: 7, t: 'صعب جداً' },
    { v: 8, t: 'قريب من الأقصى' }, { v: 9, t: 'أقصى إلا حاجة' }, { v: 10, t: 'أقصى جهد' }
  ];
  function chip(on, label, fn) { return '<button class="chip' + (on ? ' on' : '') + '" onclick="' + fn + '">' + label + '</button>'; }
  function selBox(id, opts, val, fn) {
    return '<select id="' + id + '" onchange="' + fn + '" style="width:100%;padding:12px;border-radius:12px;border:1px solid var(--line,#DED6C4);background:var(--surface,#EDE7D8);color:inherit;font-family:var(--fb);font-size:15px;margin-top:6px">' +
      opts.map(function (o) { return '<option value="' + esc(o.v) + '"' + (o.v === val ? ' selected' : '') + '>' + esc(o.t) + '</option>'; }).join('') + '</select>';
  }

  function addCard() {
    var C = curricula();
    if (!C.length) return '<div class="card"><div class="muted">داتا التمارين مش محمّلة في الصفحة، فالأداة مش لاقية الوحدات. اتأكد إن ملفات curricula.js وsessions.js محمّلة قبل الأداة.</div></div>';
    var h = '<div class="section-title"><h2>ضيف حصة</h2><span class="muted">المدة من الداتا</span></div><div class="card">';
    h += '<div class="muted" style="line-height:1.9">اختار المسار والوحدة والحصة — المدة هتتقرا لوحدها من بيانات الحصة. بعد كده حدد جهد الحصة من صفر لـ١٠.</div>';
    var cur = st.cur || C[0].id;
    h += '<div style="margin-top:10px;font-family:var(--fh)">المسار</div>';
    h += selBox('acwr-cur', C.map(function (c) { return { v: c.id, t: c.name + ' · ' + c.age_group }; }), cur, 'MDM_ACWR.setCur(this.value)');
    var c0 = C.filter(function (c) { return c.id === cur; })[0] || C[0];
    var units = c0.units || [];
    var uid = st.unit || (units[0] && units[0].unit_id) || '';
    h += '<div style="margin-top:10px;font-family:var(--fh)">الوحدة</div>';
    h += selBox('acwr-unit', units.map(function (u) { return { v: u.unit_id, t: 'أسبوع ' + ar(u.week) + ' · ' + u.title }; }), uid, 'MDM_ACWR.setUnit(this.value)');
    var ss = sessionsOf(uid);
    if (!ss.length) {
      h += '<div class="muted" style="margin-top:10px;line-height:1.9">الوحدة دي مش ليها حصص مسجّلة في الداتا، فمفيش مدة تتقرا. اختار وحدة تانية.</div></div>';
      return h;
    }
    var sid = st.sess || (ss[0] && ss[0].id) || '';
    if (ss.length) {
      h += '<div style="margin-top:10px;font-family:var(--fh)">الحصة</div>';
      h += selBox('acwr-sess', ss.map(function (s) { return { v: s.id, t: s.title }; }), sid, 'MDM_ACWR.setSess(this.value)');
      var s0 = sessionById(sid) || ss[0];
      if (s0) {
        h += '<div style="margin-top:10px;padding:10px;border-radius:12px;background:var(--surface2,#E7E0CF)">' +
          '<div style="font-family:var(--fh)">' + esc(s0.title) + '</div>' +
          '<div class="muted" style="margin-top:4px">المدة من الداتا: <bdi dir="ltr">' + ar(s0.total_minutes) + '</bdi> دقيقة · ' + esc(s0.age_group || '') + ' · ' + (s0.parts || []).length + ' أجزاء</div>' +
          '<div class="muted" style="margin-top:4px;line-height:1.8">الأجزاء: ' + (s0.parts || []).map(function (p) { return esc(p.name) + ' (' + ar(p.minutes) + ' د)'; }).join(' · ') + '</div></div>';
      }
    }
    h += '<div style="margin-top:12px;font-family:var(--fh)">جهد الحصة — ' + (st.rpe == null ? 'لسه مختارش' : (ar(st.rpe) + ' · ' + esc((RPE.filter(function (x) { return x.v === st.rpe; })[0] || {}).t || ''))) + '</div>';
    h += '<div class="chips" style="margin-top:6px">' + RPE.map(function (x) { return chip(st.rpe === x.v, ar(x.v), 'MDM_ACWR.setRpe(' + x.v + ')'); }).join('') + '</div>';
    h += '<div class="muted" style="margin-top:6px;line-height:1.8">سلّم الجهد من المرجع ' + ar(SRC['fr17'] ? SRC['fr17'].n : '') + ': صفر راحة، ١٠ أقصى جهد ممكن.</div>';
    h += '<div style="margin-top:12px;font-family:var(--fh)">الحصة دي كانت منذ كام يوم؟</div>';
    h += '<div class="chips" style="margin-top:6px">' + [0, 1, 2, 3, 4, 5, 6, 7, 10, 14, 18, 21, 25].map(function (d) {
      return chip(st.ago === d, d === 0 ? 'النهاردة' : (d === 1 ? 'امبارح' : ('من ' + ar(d) + ' يوم')), 'MDM_ACWR.setAgo(' + d + ')');
    }).join('') + '</div>';
    h += '<button class="btn" style="margin-top:14px;width:100%" onclick="MDM_ACWR.add()">ضيف الحصة</button>';
    h += '</div>';
    return h;
  }

  function resultsCard() {
    var c = compute();
    var b = bandOf(c.ratio);
    var col = c.ratio == null ? 'var(--muted,#5C5750)' : (b && b.id === 'ok' ? 'var(--accent,#F07827)' : '#B23A2A');
    var h = '<div class="section-title"><h2>النتيجة</h2><span class="muted">آخر ٢٨ يوم</span></div>';
    h += '<div class="card">';
    h += '<div style="display:flex;gap:14px;flex-wrap:wrap">' +
      '<div style="flex:1;min-width:120px"><div class="muted">الحمل الحاد (٧ أيام)</div><div id="acwr-acute" data-acute="' + c.acute + '" style="font-size:30px;font-weight:700;font-family:var(--fh)">' + ar(c.acute) + '</div></div>' +
      '<div style="flex:1;min-width:120px"><div class="muted">المزمن (متوسط الأسبوع)</div><div id="acwr-chronic" data-chronic="' + Math.round(c.chronic) + '" style="font-size:30px;font-weight:700;font-family:var(--fh)">' + ar(Math.round(c.chronic)) + '</div></div>' +
      '</div>';
    h += '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line,#DED6C4)">' +
      '<div class="muted">النسبة (حاد ÷ مزمن)</div>' +
      '<div id="acwr-ratio" data-ratio="' + (c.ratio == null ? '' : Math.round(c.ratio * 100) / 100) + '" data-band="' + (b ? b.id : 'none') + '" style="font-size:40px;font-weight:700;line-height:1.2;color:' + col + '">' + (c.ratio == null ? '—' : ar(Math.round(c.ratio * 100) / 100)) + '</div>' +
      (b ? '<div id="acwr-verdict" style="font-family:var(--fh);font-size:17px;color:' + col + '">' + esc(b.ar) + '</div>' : '') +
      '</div>';
    h += '<div class="muted" style="margin-top:10px;line-height:1.95">' + esc(explain(c)) + '</div>';
    h += ref('g16') + ref('im20');
    h += '</div>';

    /* أسابيع الأربعة */
    var max = Math.max.apply(null, c.weeks.concat([1]));
    h += '<div class="section-title"><h2>الأسبوع بأسبوع</h2><span class="muted">٢٨ يوم</span></div><div class="card">';
    var names = ['الأسبوع اللي فات', 'قبله', 'قبله', 'أقدم أسبوع'];
    c.weeks.forEach(function (v, i) {
      var w = Math.round(v / max * 100);
      h += '<div style="padding:6px 0">' +
        '<div style="display:flex;justify-content:space-between;font-family:var(--fh);font-size:14px"><span>' + names[i] + '</span><bdi dir="ltr">' + ar(v) + '</bdi></div>' +
        '<div style="height:8px;border-radius:6px;background:var(--surface2,#E7E0CF);margin-top:4px"><div style="height:8px;border-radius:6px;width:' + w + '%;background:var(--accent,#F07827)"></div></div></div>';
    });
    h += '<div class="muted" style="margin-top:8px;line-height:1.9">الأرقام دي مجموع حمل كل أسبوع بالوحدة الاعتبارية. مفيش حد أسبوعي منشور تقارن بيه — المقارنة هنا بين أسابيع اللاعب نفسه.</div>';
    h += '</div>';
    return h;
  }

  function listCard() {
    if (!st.items.length) return '';
    var h = '<div class="section-title"><h2>الحصص المسجّلة</h2><span class="muted">' + ar(st.items.length) + '</span></div><div class="card">';
    var sorted = st.items.slice().sort(function (a, b) { return (+a.ago || 0) - (+b.ago || 0); });
    h += sorted.map(function (it) {
      var idx = st.items.indexOf(it);
      return '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line,#DED6C4)">' +
        '<div><div style="font-family:var(--fh);font-size:15px">' + esc(it.t) + '</div>' +
        '<div class="muted" style="font-size:13.5px">' + ((+it.ago || 0) === 0 ? 'النهاردة' : ('من ' + ar(it.ago) + ' يوم')) + ' · <bdi dir="ltr">' + ar(it.min) + '</bdi> دقيقة × جهد ' + ar(it.rpe) + ' = ' + ar(load(it)) + '</div></div>' +
        '<button class="chip" onclick="MDM_ACWR.del(' + idx + ')">حذف</button></div>';
    }).join('');
    h += '</div>';
    return h;
  }

  function refsCard() {
    var S = D.sources || [];
    var h = '<details class="srcd" style="margin-top:14px"><summary>' + (window.mi ? mi('book', 18) : '') +
      '<span>المراجع</span><span class="srcc">' + ar(S.length) + '</span></summary><div class="srcb">' +
      S.map(function (s, i) {
        return '<div class="srcrow"><div class="srct" style="line-height:1.8">' + ar(i + 1) + '. ' + esc(s.ar) + '</div>' +
          '<div class="srcl" style="font-size:13.5px;opacity:.8;word-break:break-word;margin-top:2px">' + esc(s.en) + '</div>' +
          '<div style="font-size:12.5px;opacity:.7;word-break:break-all;margin-top:2px" dir="ltr">' + esc(s.url) + '</div></div>';
      }).join('') + '</div></details>';
    return h;
  }

  function notesCard() {
    var h = '<div class="section-title"><h2>الخلاف العلمي</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
      (D.debate || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="muted" style="margin-top:8px;line-height:1.9">' + esc(D.bandsNote || '') + '</div></div>';
    h += '<div class="section-title"><h2>حدود الأداة</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
      (D.limits || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    return h;
  }

  var A = {};
  A.setCur = function (v) { st.cur = v; st.unit = ''; st.sess = ''; save(); rerender(); };
  A.setUnit = function (v) { st.unit = v; st.sess = ''; save(); rerender(); };
  A.setSess = function (v) { st.sess = v; save(); rerender(); };
  A.setRpe = function (v) { st.rpe = v; save(); rerender(); };
  A.setAgo = function (d) { st.ago = d; save(); rerender(); };
  A.add = function () {
    var sid = st.sess || (sessionsOf(st.unit)[0] || {}).id;
    var s = sessionById(sid);
    if (!s) { return; }
    if (st.rpe == null) { if (window.MDM && MDM.toast) MDM.toast('اختار جهد الحصة الأول'); return; }
    st.items.push({ t: s.title, s: s.id, u: s.unit_id, min: +s.total_minutes || 0, rpe: st.rpe, ago: +st.ago || 0 });
    st.rpe = null; save(); rerender();
  };
  A.del = function (i) { st.items.splice(i, 1); save(); rerender(); };
  A.compute = compute;
  A.view = function () {
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>' + esc(D.name) + '</h1>';
    h += '<div class="card"><div style="line-height:1.95">' + esc(D.intro) + '</div></div>';
    h += addCard();
    h += resultsCard();
    h += listCard();
    h += notesCard();
    h += refsCard();
    return h;
  };
  window.MDM_ACWR = A;
})();
