/* مِضمار — خطة الموسم الكبيرة (٣٥ أسبوع) · v1
   الأسابيع والوحدات بتتقرا من المنهج الموجود نفسه (MIDMAR_CURRICULA)،
   والفترات وعدد أسابيع المنافسة من ملف خطة الموسم الموثّق (MDM_SEASON).
   مفيش أسبوع أو وحدة مكتوبة هنا بالكود. */
(function () {
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n == null ? '' : n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* الأرقام المركّبة (٦ – ١٦ · ١ : ٢) بتتعزل في bdi LTR، زي ما ملف حاسبة الحمل بيعمل */
  function isoNum(v) {
    var t = String(v == null ? '' : v), out = '', i = 0, m;
    var re = /[\u0660-\u0669\d]+(?:\s*[:\u2013\u2014-]\s*[\u0660-\u0669\d]+)+/g;
    while ((m = re.exec(t))) {
      out += esc(t.slice(i, m.index)) + '<bdi dir="ltr">' + esc(m[0].replace(/\s*:\s*/g, ':').replace(/\s*[\u2013\u2014]\s*/g, '–')) + '</bdi>';
      i = m.index + m[0].length;
    }
    return out + esc(t.slice(i));
  }

  var STAGES = ['cur-pre', 'cur-fnd', 'cur-yth'];

  function season() { return window.MDM_SEASON || null; }
  function phaseWeeks(id, which) {
    var S = season();
    if (!S || !S.phases) return null;
    for (var i = 0; i < S.phases.length; i++) if (S.phases[i].id === id) return S.phases[i][which];
    return null;
  }
  function loadPct(id) {
    var S = season();
    if (!S || !S.phases) return null;
    for (var i = 0; i < S.phases.length; i++) if (S.phases[i].id === id) return S.phases[i].loadPct;
    return null;
  }
  function digits(t) { return String(t == null ? '' : t).replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); }); }
  function ageNums(ageGroup) {
    var m = digits(ageGroup).match(/U\s*(\d+)\D+(\d+)/i);
    if (m) return [+m[1], +m[2]];
    var m2 = digits(ageGroup).match(/(\d+)\D+(\d+)/);
    return m2 ? [+m2[1], +m2[2]] : null;
  }
  function ageRule(ageGroup) {
    var S = season();
    if (!S || !S.ageRules) return null;
    var a = ageNums(ageGroup);
    if (!a) return null;
    for (var i = 0; i < S.ageRules.length; i++) {
      var b = ageNums(S.ageRules[i].ages);
      if (!b) continue;
      if (a[0] === b[0] && a[1] === b[1]) return S.ageRules[i];
    }
    return null;
  }
  function sessionsOf(unitId) {
    return (window.MIDMAR_SESSIONS || []).filter(function (s) { return s.unit_id === unitId; });
  }

  /* ===== بناء الخطة ===== */
  function build() {
    var C = window.MIDMAR_CURRICULA || [];
    var picked = STAGES.map(function (id) { return C.filter(function (c) { return c.id === id; })[0]; }).filter(Boolean);
    if (!picked.length) picked = C.filter(function (c) { return c.id !== 'cur-full'; });
    var compWeeks = (phaseWeeks('competition', 'weeks') || {}).min || 4;
    var specWeeks = (phaseWeeks('prep_specific', 'weeks') || {}).min || 2;
    var weeks = [], g = 0;
    picked.forEach(function (c) {
      var us = c.units || [], n = us.length;
      var comp = Math.min(compWeeks, Math.max(1, n - 2));
      var prep = n - comp;
      var spec = Math.min(specWeeks, Math.max(1, prep - 1));
      var gen = prep - spec;
      us.forEach(function (u, i) {
        g++;
        var pos = i + 1, phase, deload = false, matches = 0;
        if (pos > prep) { phase = 'competition'; matches = 1; }
        else if (pos > gen) phase = 'prep_specific';
        else phase = 'prep_general';
        if (phase === 'prep_general' && pos % 4 === 0) deload = true;
        weeks.push({
          n: g, stage: c.phase, age: c.age_group, curId: c.id, localWeek: pos,
          unit: u, sessions: sessionsOf(u.unit_id), phase: phase, deload: deload, matches: matches
        });
      });
    });
    return weeks;
  }

  function phaseAr(p) {
    return p === 'competition' ? 'منافسة' : (p === 'prep_specific' ? 'إعداد خاص' : 'إعداد عام');
  }
  function totals(W) {
    var t = { weeks: W.length, sessions: 0, minutes: 0, matches: 0, units: 0, empty: 0, vals: [] };
    var seen = {};
    W.forEach(function (w) {
      var ss = w.sessions || [];
      t.sessions += ss.length;
      if (!ss.length) t.empty++;
      ss.forEach(function (s) {
        var m = +s.total_minutes || 0;
        t.minutes += m;
        if (!seen[m]) { seen[m] = 1; t.vals.push(m); }
      });
      t.matches += w.matches; t.units++;
    });
    t.vals.sort(function (a, b) { return a - b; });
    t.avg = t.sessions ? Math.round(t.minutes / t.sessions) : 0;
    return t;
  }

  /* ===== الواجهة ===== */
  var M = {};
  M.weeks = build;

  M.view = function () {
    var W = build();
    if (!W.length) return '<div class="card"><div class="muted">المنهج مش محمّل في الصفحة (MIDMAR_CURRICULA)، فالخطة مش قادرة تبني نفسها من الداتا.</div></div>';
    var T = totals(W);
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>خطة الموسم</h1>';
    h += '<div class="card"><div style="line-height:1.95">الخطة مبنية من أسابيع المنهج الموجودة نفسها: كل أسبوع هنا هو وحدة تدريبية حقيقية بمدتها وحصصها. الفترات (إعداد عام · إعداد خاص · منافسة) وعدد أسابيع المنافسة من ملف خطة الموسم الموثّق. المباريات أسبوع واحد في أسابيع المنافسة.</div></div>';

    h += '<div class="card" style="margin-top:10px"><div style="display:flex;gap:14px;flex-wrap:wrap">' +
      '<div style="flex:1;min-width:90px"><div class="muted">أسابيع</div><div style="font-size:26px;font-weight:700;font-family:var(--fh)">' + ar(T.weeks) + '</div></div>' +
      '<div style="flex:1;min-width:90px"><div class="muted">وحدات</div><div style="font-size:26px;font-weight:700;font-family:var(--fh)">' + ar(T.units) + '</div></div>' +
      '<div style="flex:1;min-width:90px"><div class="muted">حصص</div><div style="font-size:26px;font-weight:700;font-family:var(--fh)">' + ar(T.sessions) + '</div></div>' +
      '<div style="flex:1;min-width:90px"><div class="muted">مباريات</div><div style="font-size:26px;font-weight:700;font-family:var(--fh)">' + ar(T.matches) + '</div></div>' +
      '</div><div class="muted" style="margin-top:8px">مجموع دقايق التدريب في الموسم: <bdi dir="ltr">' + ar(T.minutes) + '</bdi> دقيقة</div>' +
      '<div class="muted" style="margin-top:4px;font-size:13px;line-height:1.8">ده مجموع مدد الـ' + ar(T.sessions) + ' حصة نفسها، متوسط ' + ar(T.avg) + ' دقيقة للحصة' +
      (T.empty ? '، و' + (T.empty === 1 ? 'أسبوع واحد' : ar(T.empty) + ' أسابيع') + ' لسه من غير حصص مسجّلة' : '') + '.</div></div>';

    /* مراحل */
    var stages = [];
    W.forEach(function (w) { if (!stages.length || stages[stages.length - 1].name !== w.stage) stages.push({ name: w.stage, age: w.age, weeks: [] }); stages[stages.length - 1].weeks.push(w); });
    stages.forEach(function (s) {
      var rule = ageRule(s.age);
      h += '<div class="section-title"><h2>' + esc(s.name) + '</h2><span class="muted">' + esc(s.age) + ' · ' + ar(s.weeks.length) + ' أسبوع</span></div>';
      if (rule) {
        var inside = true;
        if (rule.seasonWeeks) {
          var m = String(rule.seasonWeeks).replace(/[٠-٩]/g, function (d) { return String(AR.indexOf(d)); }).match(/(\d+)\D+(\d+)/);
          if (m) inside = s.weeks.length >= +m[1] && s.weeks.length <= +m[2];
        }
        h += '<div class="card" style="margin-bottom:8px"><div class="muted" style="line-height:1.9">طول الموسم المنشور للفئة دي: ' + isoNum(rule.seasonWeeks || '—') + ' أسبوع · مباراة ' + ar(rule.matchDaysPerWeek || 0) + ' في الأسبوع · نسبة التدريب للمباراة ' + isoNum(rule.practiceToMatchRatio || '—') + '. ' +
          (inside ? 'طول المرحلة هنا جوه النطاق المنشور.' : 'طول المرحلة هنا بره النطاق المنشور — راجع تقسيم الموسم للفئة دي.') + '</div></div>';
      }
      h += '<div class="card">';
      s.weeks.forEach(function (w) {
        var pct = w.deload ? 45 : (loadPct(w.phase) || 70);
        var label = w.deload ? 'تخفيف' : phaseAr(w.phase);
        var col = w.deload ? 'var(--accent2,#D9691B)' : (w.phase === 'competition' ? 'var(--accent,#F07827)' : 'var(--muted,#5C5750)');
        var sid = (w.sessions[0] || {}).id;
        h += '<div style="padding:10px 0;border-bottom:1px solid var(--line,#DED6C4)">' +
          '<div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">' +
          '<div style="font-family:var(--fh);font-size:15.5px">أسبوع ' + ar(w.n) + ' · ' + esc(w.unit.title) + '</div>' +
          '<div style="font-family:var(--fh);font-size:13.5px;color:' + col + ';white-space:nowrap">' + label + '</div></div>' +
          '<div class="muted" style="margin-top:4px;font-size:13.5px">' + esc(w.unit.goal || '') + '</div>' +
          '<div class="muted" style="margin-top:4px;font-size:13.5px">' +
          ((w.sessions || []).length ? ('<bdi dir="ltr">' + ar((w.sessions || []).reduce(function (a, s) { return a + (+s.total_minutes || 0); }, 0)) + '</bdi> دقيقة · ' + ar(w.sessions.length) + ' حصة') : 'مفيش حصص مسجّلة للأسبوع ده') +
          (w.matches ? (' · مباراة') : '') + '</div>' +
          '<div style="height:7px;border-radius:6px;background:var(--surface2,#E7E0CF);margin-top:6px"><div style="height:7px;border-radius:6px;width:' + pct + '%;background:' + (w.deload ? 'var(--accent2,#D9691B)' : 'var(--accent,#F07827)') + '"></div></div>' +
          (sid ? '<button class="chip" style="margin-top:8px" onclick="location.hash=\'#/session/' + esc(sid) + '\'">افتح الحصة</button>' : '') +
          '</div>';
      });
      h += '</div>';
    });

    h += '<div class="section-title"><h2>إزاي تستخدمها</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
      '<li>كل أسبوع هو وحدة جاهزة: اضغط «افتح الحصة» وتلاقي الحصة كاملة بأجزائها.</li>' +
      '<li>أسابيع التخفيف بتيجي بعد ٣ أسابيع تحميل — دي دورات الاستعادة اللي ملف فيفا بيقسم بيها الفترات.</li>' +
      '<li>بعد ما تسجّل حمل الحصص، افتح حاسبة الحمل الأسبوعي وشوف النسبة بين آخر أسبوع والشهر.</li></ul>' +
      '<button class="btn" style="margin-top:12px" onclick="location.hash=\'#/acwr\'">افتح حاسبة الحمل الأسبوعي</button></div>';

    var S = season();
    h += '<div class="section-title"><h2>حدود الخطة</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
      '<li>أرقام الحمل في الشرائط مؤشر ترتيب للعرض بين الفترات، مش نسبة حمل منشورة — الملف الموثّق نفسه بيقول كده على فترتي الإعداد.</li>' +
      '<li>عدد أسابيع المنافسة (٤) ماخوذ من أقل مدى في ملف فيفا؛ لو موسمك أطول، المنافسة بتطول وباقي الفترات زي ما هي.</li>' +
      '<li>الخطة مش بتحدد تواريخ ولا أيام — التوزيع على أيام الأسبوع بيفضل قرار المدرب.</li>' +
      '<li>مفيش مباراة في أسابيع الإعداد؛ المباريات الودية قرار المدرب ومش محسوبة هنا.</li></ul></div>';

    var src = (S && S.sources) || [];
    if (src.length) {
      h += '<details class="srcd" style="margin-top:14px"><summary>' + (window.mi ? mi('book', 18) : '') +
        '<span>المراجع</span><span class="srcc">' + ar(src.length) + '</span></summary><div class="srcb">' +
        src.map(function (s) {
          return '<div class="srcrow"><div class="srct" style="line-height:1.8">' + esc(s.ar) + '</div>' +
            '<div class="srcl" style="font-size:13.5px;opacity:.8;margin-top:2px">' + esc(s.en) + '</div>' +
            '<div style="font-size:12.5px;opacity:.7;word-break:break-all;margin-top:2px" dir="ltr">' + esc(s.url) + '</div></div>';
        }).join('') + '</div></details>';
    }
    return h;
  };
  window.MDM_SEASONLONG = M;
})();
