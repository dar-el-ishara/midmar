/* مِضمار — محرك الإتقان والمراجعة المتباعدة (المواصفة v1.1 · الأقسام ٩ و١٠)
   الإتقان بيتحسب من نتايج الاختبارات والاسترجاع، مش من فتح الدرس.
   المفاتيح بشكل عقد البيانات: mdm_mastery · mdm_srs */
(function () {
  /* قرار محمد: مفتاح إتقان لكل مجال (mdm_mastery:<areaId>) ومفتاح واحد للمراجعة */
  var K_M = 'mdm_mastery:', K_S = 'mdm_srs', V = 1;
  var INTERVALS = [1, 3, 7, 14, 30];

  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }

  /* تاريخ القاهرة بصيغة YYYY-MM-DD */
  function today() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    } catch (e) {}
    var d = new Date(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return d.getFullYear() + '-' + m + '-' + dd;
  }
  function addDays(iso, k) {
    var p = iso.split('-'), d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    d.setUTCDate(d.getUTCDate() + k);
    return d.toISOString().slice(0, 10);
  }
  function load(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : def; } catch (e) { return def; }
  }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function areaKey(id) { return K_M + id; }
  function getArea(id) {
    var a = load(areaKey(id), null);
    if (!a || typeof a !== 'object') return { score: 0, level: 'not_started', samples: 0, lastAt: null, label: '' };
    return a;
  }
  function setArea(id, a) {
    a.v = V; a.updatedAt = new Date().toISOString();
    save(areaKey(id), a);
  }
  function areaIds() {
    var out = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf(K_M) === 0) out.push(k.slice(K_M.length));
      }
    } catch (e) {}
    return out;
  }
  function srs() {
    var s = load(K_S, null);
    if (!s || !s.items) s = { v: V, updatedAt: new Date().toISOString(), items: {} };
    return s;
  }

  /* ===== مستويات الإتقان الخمسة ===== */
  function levelOf(score, samples) {
    if (!samples) return 'not_started';
    if (score < 50) return 'needs_revision';
    if (score < 70) return 'in_progress';
    if (score < 85) return 'developing';
    return samples >= 2 ? 'mastered' : 'developing';
  }
  var LV_AR = {
    not_started: 'لسه ما بدأش', in_progress: 'شغال', needs_revision: 'محتاج مراجعة',
    developing: 'بيتطور', mastered: 'متقن'
  };

  /* ===== تسجيل نتيجة قياس: أوزان بالمعدل التراكمي ===== */
  function record(areaId, correct, total, contentId, label) {
    if (!areaId) return null;
    var t = Number(total) || 0, c = Number(correct) || 0;
    if (!t) return null;
    var pct = Math.max(0, Math.min(100, Math.round((c / t) * 100)));
    var a = getArea(areaId);
    a.score = Math.round(((a.score || 0) * (a.samples || 0) + pct) / ((a.samples || 0) + 1));
    a.samples = (a.samples || 0) + 1;
    a.lastAt = new Date().toISOString();
    if (label) a.label = label;
    a.level = levelOf(a.score, a.samples);
    setArea(areaId, a);
    if (contentId) schedule(contentId, pct >= 70);
    return a;
  }

  /* ===== المراجعة المتباعدة ===== */
  function schedule(contentId, ok) {
    var s = srs(), it = s.items[contentId] || { due: today(), reps: 0, interval: 1, lastAt: null };
    if (ok) {
      var idx = Math.min(it.reps || 0, INTERVALS.length - 1);
      it.interval = INTERVALS[idx];
      it.reps = (it.reps || 0) + 1;
    } else {
      it.interval = 1;
      it.reps = 0;
    }
    it.due = addDays(today(), it.interval);
    it.lastAt = new Date().toISOString();
    s.items[contentId] = it;
    s.updatedAt = new Date().toISOString();
    save(K_S, s);
    return it;
  }
  function dueList() {
    var s = srs(), t = today(), out = [];
    for (var k in s.items) {
      var it = s.items[k];
      if (it && it.due && it.due <= t) out.push({ id: k, due: it.due, reps: it.reps || 0 });
    }
    out.sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    return out;
  }
  function reviewDone(contentId, ok) { return schedule(contentId, !!ok); }

  /* ===== التقرير ===== */
  function screen() {
    var areas = [];
    areaIds().forEach(function (k) { areas.push({ id: k, a: getArea(k) }); });
    areas.sort(function (x, y) { return (y.a.score || 0) - (x.a.score || 0); });
    var due = dueList();
    var weak = areas.filter(function (x) { return (x.a.score || 0) < 50; });

    var h = '<button class="back" onclick="MDM.tab(\'profile\')">→ حسابي</button><h1>التقييم والإتقان</h1>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">الإتقان بيتحسب من نتايج الاختبارات والاسترجاع، مش من فتح الدرس أو مشاهدة الفيديو.</div></div>';
    h += '<div class="section-title"><h2>المراجعات المستحقة</h2></div>';
    if (!due.length) h += '<div class="card"><div class="muted">مفيش مراجعة مستحقة النهارده.</div></div>';
    else {
      due.slice(0, 20).forEach(function (x) {
        var ttl = (window.MDM_SP && MDM_SP.lessonTitle) ? MDM_SP.lessonTitle(x.id) : x.id;
        h += '<div class="row"><div><div class="ttl">' + esc(ttl) + '</div>' +
          '<div class="sub">مستحقة من ' + esc(x.due) + ' · مرة ' + esc(n((x.reps || 0) + 1)) + '</div></div>' +
          '<button class="chip" onclick="MDM.masteryReview(\'' + x.id + '\',1)">راجعتها</button></div>';
      });
    }
    h += '<div class="section-title"><h2>المجالات</h2><span class="muted">' + esc(n(areas.length)) + '</span></div>';
    if (!areas.length) h += '<div class="card"><div class="muted">لسه مفيش قياس. أول اختبار تخلصه هيظهر هنا بمستواه.</div></div>';
    areas.forEach(function (x) {
      h += '<div class="row"><div><div class="ttl">' + esc(x.a.label || x.id) + '</div>' +
        '<div class="sub">' + esc(LV_AR[x.a.level] || x.a.level) + ' · ' + esc(pctNum(x.a.score || 0)) + ' من ' + esc(n(x.a.samples || 0)) + ' قياس</div></div></div>';
    });
    if (weak.length) {
      h += '<div class="section-title"><h2>موضوعات ضعيفة</h2></div>';
      weak.forEach(function (x) {
        h += '<div class="row"><div><div class="ttl">' + esc(x.a.label || x.id) + '</div><div class="sub">' + esc(pctNum(x.a.score || 0)) + ' · محتاج مراجعة</div></div></div>';
      });
    }
    return h;
  }

  window.MDM_MASTERY = {
    record: record, schedule: schedule, dueList: dueList, reviewDone: reviewDone,
    screen: screen, levelOf: levelOf, levelAr: function (l) { return LV_AR[l] || l; },
    today: today, srs: srs,
    counts: function () { return { areas: areaIds().length, due: dueList().length }; },
    areaIds: areaIds, getArea: getArea
  };
})();
