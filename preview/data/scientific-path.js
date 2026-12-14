/* مِضمار — مسارك العلمي: الموديولات والدروس من ملف المنهج المعتمد،
   ومحتوى الموديولات الناقصة من ملف محتوى الفجوات.
   كل رقم في الشاشة بيتحسب من الداتا وقت الرسم. مفيش رقم محروق. */
(function () {
  var CUR = window.MDM_CURRICULUM || null;
  var GAP = window.MDM_GAP_CONTENT || {};
  var KEY = 'mdm_sp_done';          /* مفتاح قديم: للترحيل بس */
  var KEY_MAIN = 'mdm_doneL';       /* مصدر واحد للحقيقة: نفس المفتاح اللي finishLesson بيكتب فيه */

  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }

  /* ===== فهرس دروس المكتبة ===== */
  var _idx = null;
  function libIndex() {
    if (_idx) return _idx;
    _idx = {};
    var C = (window.MIDMAR_LIBRARY_PACK || {}).centers || {};
    for (var k in C) {
      var L = C[k] && C[k].lessons;
      if (L && L.length) for (var i = 0; i < L.length; i++) { if (L[i] && L[i].id) _idx[L[i].id] = L[i]; }
    }
    return _idx;
  }
  function libLesson(id) { return libIndex()[id] || null; }
  function lessonTitle(id) {
    var l = libLesson(id);
    if (l) return l.ar || l.title || id;
    var g = gapLesson(id);
    if (g) return g.title_ar || id;
    return id;
  }

  /* ===== محتوى الفجوات ===== */
  function gapList(key) { return (key && GAP[key]) || []; }
  function gapLesson(id) {
    for (var k in GAP) {
      var a = GAP[k] || [];
      for (var i = 0; i < a.length; i++) { if (a[i] && a[i].id === id) return a[i]; }
    }
    return null;
  }

  /* ===== المنهج ===== */
  function allMods() { return (CUR && CUR.modules) || []; }
  function tracks() { return (CUR && CUR.tracks) || []; }
  /* ===== التخصص: بيحدد موديولات المسار، والتقدم محفوظ بالدرس فمش بيضيع لو غيّرته ===== */
  function specialization() {
    var v = null;
    try { v = localStorage.getItem('mdm_spec'); } catch (e) {}
    var a = tracks();
    for (var i = 0; i < a.length; i++) { if (a[i].id === v) return v; }
    return a.length ? a[0].id : 'coach';
  }
  function trackOf(id) {
    var a = tracks(), k = id || specialization();
    for (var i = 0; i < a.length; i++) { if (a[i].id === k) return a[i]; }
    return a[0] || null;
  }
  function trackModuleIds(id) {
    var t = trackOf(id), out = {};
    if (!t) return null;
    (t.shared_modules || []).forEach(function (m) { out[m] = 1; });
    (t.specialization_modules || []).forEach(function (m) { out[m] = 1; });
    return out;
  }
  function mods() {
    var set = trackModuleIds();
    var a = allMods();
    if (!set) return a;
    return a.filter(function (m) { return set[m.id]; });
  }
  function mod(id) { var a = allMods(); for (var i = 0; i < a.length; i++) { if (a[i].id === id) return a[i]; } return null; }
  function levels() { return (CUR && CUR.levels) || []; }
  function threads() { return (CUR && CUR.threads) || []; }
  function weeks() { return (CUR && CUR.track_plan) || []; }

  function modLessonIds(m) {
    var ids = (m && m.lesson_ids ? m.lesson_ids.slice() : []);
    if (m && m.gap) {
      gapList(m.gap_content_key).forEach(function (g) { if (g && g.id) ids.push(g.id); });
    }
    return ids;
  }
  function uniqueLessonIds() {
    var seen = {}, out = [];
    mods().forEach(function (m) {
      modLessonIds(m).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  }
  /* دروس المكتبة المربوطة بالمسار، من غير دروس الفجوات المتألفة */
  function libLinkedIds() {
    var seen = {}, out = [];
    mods().forEach(function (m) {
      (m.lesson_ids || []).forEach(function (id) { if (!seen[id]) { seen[id] = 1; out.push(id); } });
    });
    return out;
  }
  function gapIds() {
    var seen = {}, out = [];
    mods().forEach(function (m) {
      if (!m.gap) return;
      gapList(m.gap_content_key).forEach(function (g) { if (g && g.id && !seen[g.id]) { seen[g.id] = 1; out.push(g.id); } });
    });
    return out;
  }

  /* ===== التقدم ===== */
  /* الترحيل: أي حد عنده تقدّم في المفتاح القديم بيتنقل للمفتاح الرئيسي مرة واحدة، مش بيضيع */
  var _migrated = false;
  function migrate() {
    if (_migrated) return;
    _migrated = true;
    try {
      var old = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!old) return;
      var cur = JSON.parse(localStorage.getItem(KEY_MAIN) || '{}') || {};
      var changed = false;
      for (var k in old) { if (old[k] && !cur[k]) { cur[k] = (old[k] === true ? Date.now() : old[k]); changed = true; } }
      if (changed) {
        localStorage.setItem(KEY_MAIN, JSON.stringify(cur));
        try { if (window.state && window.state.doneL) { for (var k2 in cur) window.state.doneL[k2] = cur[k2]; } } catch (e2) {}
      }
    } catch (e) {}
  }
  function doneMap() { migrate(); try { return JSON.parse(localStorage.getItem(KEY_MAIN) || '{}') || {}; } catch (e) { return {}; } }
  function setDone(id, v) {
    var d = doneMap();
    if (v) d[id] = Date.now(); else delete d[id];
    try { localStorage.setItem(KEY_MAIN, JSON.stringify(d)); } catch (e) {}
    /* الذاكرة الحيّة كمان، عشان العدادات على الشاشة تتغير على طول */
    try {
      if (window.state) { window.state.doneL = window.state.doneL || {}; if (v) window.state.doneL[id] = d[id]; else delete window.state.doneL[id]; }
    } catch (e3) {}
  }
  function isDone(id) { return !!doneMap()[id]; }
  function doneCount(ids) {
    var d = doneMap(), c = 0;
    (ids || uniqueLessonIds()).forEach(function (id) { if (d[id]) c++; });
    return c;
  }

  /* ===== أجزاء مشتركة ===== */
  function bar(d, t) {
    var p = t ? Math.min(1, d / t) : 0;
    return '<div style="height:8px;border-radius:8px;background:var(--line);overflow:hidden;margin:10px 0 6px">' +
      '<div style="height:8px;width:' + (p * 100).toFixed(1) + '%;background:var(--accent)"></div></div>';
  }
  function stat(v, t) {
    return '<div style="flex:1;min-width:96px;background:var(--card2,rgba(255,255,255,.04));border:1px solid var(--line);border-radius:14px;padding:10px 12px">' +
      '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.05)">' + esc(n(v)) + '</div>' +
      '<div class="muted" style="font-size:calc(var(--base)*.82)">' + esc(t) + '</div></div>';
  }
  function back(to, label) {
    return '<button class="back" onclick="' + to + '">' + label + '</button>';
  }
  /* ===== المتطلبات السابقة: منع فعلي لحد ما تتحقق =====
     الموديول بيتفتح لما كل متطلباته تبقى نصف دروسها مقروءة على الأقل. */
  function prereqMet(m) {
    var p = (m && m.prerequisites) || [];
    if (!p.length) return { ok: true, missing: [] };
    var missing = [];
    p.forEach(function (id) {
      var pm = mod(id);
      if (!pm) return;
      var ids = modLessonIds(pm), d = doneCount(ids);
      if (!ids.length || d / ids.length < 0.5) missing.push(pm.title_ar || id);
    });
    return { ok: !missing.length, missing: missing };
  }
  function prereqLine(m) {
    var p = (m && m.prerequisites) || [];
    if (!p.length) return 'مفيش متطلبات سابقة';
    var t = p.map(function (id) { var x = mod(id); return x ? x.title_ar : id; });
    return 'قبل كده: ' + t.join('، ');
  }
  function modProgress(m) {
    var ids = modLessonIds(m);
    return { d: doneCount(ids), t: ids.length };
  }

  /* ===== الشاشة الرئيسية ===== */
  function screen() {
    if (!CUR) return back("MDM.tab('sciencetab')", '→ تعلمي') + '<h1>مسارك العلمي</h1>' +
      '<div class="card"><div class="muted">ملف المنهج مش محمّل في النسخة دي.</div></div>';
    var all = uniqueLessonIds(), wk = weeks();
    var h = back("MDM.tab('sciencetab')", '→ تعلمي');
    h += '<h1>مسارك العلمي</h1>';
    var _tk = trackOf();
    if (_tk) h += '<div class="muted" style="margin:-6px 0 10px">تخصصك: ' + esc(_tk.title_ar) + ' · ' + esc(n(mods().length)) + ' موديول من ' + esc(n(allMods().length)) + '</div>';
    h += '<div class="card">' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      stat(mods().length, 'موديول') + stat(libLinkedIds().length, 'درس') + stat(wk.length, 'أسبوع') +
      '</div>' + bar(doneCount(all), all.length) +
      '<div class="muted">المسار فيه ' + esc(n(all.length)) + ' درس. منهم ' + esc(n(libLinkedIds().length)) + ' من المكتبة و' + esc(n(gapIds().length)) + ' جديد متألف.</div>' +
      '<button class="btn wide" style="margin-top:12px" onclick="MDM.spWeeks()">خطة المسار أسبوع بأسبوع</button>' +
      '</div>';

    var th = threads();
    if (th.length) {
      h += '<div class="section-title"><h2>خيوط الربط</h2></div>';
      th.forEach(function (t) {
        h += '<div class="row" onclick="MDM.spThread(\'' + t.id + '\')"><div>' +
          '<div class="ttl">' + esc(t.title_ar) + '</div>' +
          '<div class="sub">' + esc(n((t.lesson_ids || []).length)) + ' درس في ' + esc(n((t.modules || []).length)) + ' موديول</div>' +
          '</div></div>';
      });
    }

    levels().forEach(function (lv) {
      var list = mods().filter(function (m) { return m.level === lv.level; }).sort(function (a, b) { return a.order - b.order; });
      if (!list.length) return;
      h += '<div class="section-title"><h2>المستوى ' + esc(n(lv.level)) + '، ' + esc(lv.title_ar) + '</h2><span class="muted">' + esc(n(list.length)) + ' موديول</span></div>';
      list.forEach(function (m) {
        var p = modProgress(m);
        h += '<div class="row" onclick="MDM.spModule(\'' + m.id + '\')"><div>' +
          '<div class="ttl">' + esc(m.title_ar) + '</div>' +
          '<div class="sub">' + esc(n(p.t)) + ' درس، ' + esc(n(m.estimated_weeks)) + ' أسبوع' +
          (p.d ? ('، خلصت ' + esc(n(p.d))) : '') +
          (m.gap ? '، فيه دروس جديدة' : '') + (prereqMet(m).ok ? '' : '، مقفول لحد ما تخلص متطلباته') + '</div>' +
          '</div></div>';
      });
    });
    return h;
  }

  /* ===== شاشة موديول ===== */
  function moduleScreen(id) {
    var m = mod(id);
    var h = back("MDM.spath()", '→ مسارك العلمي');
    if (!m) return h + '<h1>الموديول مش موجود</h1><div class="card"><div class="muted">اللينك ده مش شغال.</div></div>';
    var ids = modLessonIds(m), p = modProgress(m);
    h += '<h1>' + esc(m.title_ar) + '</h1>';
    h += '<div class="card">' +
      '<div class="muted">المستوى ' + esc(n(m.level)) + '، ' + esc(n(ids.length)) + ' درس، ' + esc(n(m.estimated_weeks)) + ' أسبوع</div>' +
      '<div class="muted" style="margin-top:6px">' + esc(prereqLine(m)) + '</div>' +
      bar(p.d, p.t) +
      '<div class="muted">خلصت ' + esc(n(p.d)) + ' من ' + esc(n(p.t)) + '</div>' +
      '</div>';
    if (m.gap) {
      var gl = gapList(m.gap_content_key);
      h += '<div class="card" style="border-color:var(--accent)"><div style="font-family:var(--fh);margin-bottom:4px">دروس جديدة للموديول ده</div>' +
        '<div class="muted">' + esc(n(gl.length)) + ' درس متألف مخصوص عشان الموديول ده يبقى كامل، ومكتوب بمصادره.</div></div>';
    }
    var _pm = prereqMet(m);
    if (!_pm.ok) {
      h += '<div class="card" style="border-color:var(--accent)"><div style="font-family:var(--fh);margin-bottom:6px">الموديول ده مقفول</div>' +
        '<div class="muted" style="line-height:1.9">محتاج تخلص نص دروس: ' + esc(_pm.missing.join(' · ')) + ' الأول. الأساس قبل المتقدم.</div>' +
        (m.prerequisites && m.prerequisites.length ? '<button class="btn wide ghost" style="margin-top:10px" onclick="MDM.spModule(\'' + m.prerequisites[0] + '\')">افتح المتطلب الأول</button>' : '') +
        '</div>';
    }
    h += '<div class="section-title"><h2>الدروس</h2><span class="muted">' + esc(n(ids.length)) + '</span></div>';
    ids.forEach(function (lid) {
      var g = gapLesson(lid);
      var t = g ? g.title_ar : lessonTitle(lid);
      var isG = !!g;
      h += '<div class="row">' +
        '<div style="flex:1;min-width:0" onclick="' + (_pm.ok ? ("MDM.spLesson('" + lid + "')") : '') + '">' +
        '<div class="ttl">' + esc(t) + '</div>' +
        '<div class="sub">' + (isG ? 'درس جديد بمصادره' : 'درس من المكتبة') + (isDone(lid) ? '، مقروء' : '') + '</div></div>' +
        '<button class="chip' + (isDone(lid) ? ' on' : '') + '" onclick="MDM.spMark(\'' + lid + '\')">' + (isDone(lid) ? 'مقروء' : 'علّمه') + '</button>' +
        '</div>';
    });
    return h;
  }

  /* ===== شاشة درس من محتوى الفجوات ===== */
  function lessonScreen(id) {
    var g = gapLesson(id);
    if (!g) return null;
    var h = back("MDM.spBackMod('" + id + "')", '→ رجوع');
    h += '<h1>' + esc(g.title_ar) + '</h1>';
    var body = g.body || [];
    body.forEach(function (p) {
      h += '<div class="card"><div style="line-height:1.95">' + esc(p) + '</div></div>';
    });
    if (g.example) {
      h += '<div class="section-title"><h2>مثال</h2></div><div class="card"><div style="line-height:1.95">' + esc(g.example) + '</div></div>';
    }
    var t = g.term || {};
    if (t.en || t.ar) {
      h += '<div class="section-title"><h2>المصطلح</h2></div><div class="card">' +
        '<div class="kv"><span>بالإنجليزي</span><b dir="ltr" style="unicode-bidi:isolate;display:inline-block">' + esc(t.en || '') + '</b></div>' +
        '<div class="kv"><span>بالعربي</span><b>' + esc(t.ar || '') + '</b></div>' +
        (t.pron ? '<div class="kv"><span>بننطقه</span><b>' + esc(t.pron) + '</b></div>' : '') +
        '</div>';
    }
    var s = g.source || {};
    h += '<div class="section-title"><h2>المصادر</h2></div><div class="card">';
    if (s.name) {
      h += '<div style="line-height:1.9">' + esc(s.name) + '</div>';
      if (s.url) h += '<div class="muted" dir="ltr" style="unicode-bidi:isolate;word-break:break-all;margin-top:6px">' + esc(s.url) + '</div>';
    } else {
      h += '<div class="muted">مفيش مصدر مكتوب للدرس ده</div>';
    }
    h += '</div>';
    var q = g.quiz || [];
    if (q.length) {
      h += '<div class="section-title"><h2>أسئلة</h2><span class="muted">' + esc(n(q.length)) + '</span></div>';
      q.forEach(function (x, i) {
        h += '<div class="card"><div style="font-family:var(--fh);margin-bottom:8px">' + esc(n(i + 1)) + '. ' + esc(x.q || '') + '</div>';
        (x.options || []).forEach(function (o) {
          var right = String(o) === String(x.answer);
          h += '<div class="kv" style="margin:4px 0"><span' + (right ? ' style="color:var(--accent)"' : '') + '>' + esc(o) + '</span>' +
            (right ? '<b>صح</b>' : '<b></b>') + '</div>';
        });
        h += '</div>';
      });
    }
    h += '<button class="btn wide" style="margin-top:12px" onclick="MDM.spMark(\'' + id + '\')">' +
      (isDone(id) ? 'شيل علامة مقروء' : 'علّمه كمقروء') + '</button>';
    return h;
  }

  /* ===== شاشة الأسابيع ===== */
  function weeksScreen() {
    var wk = weeks();
    var h = back("MDM.spath()", '→ مسارك العلمي') + '<h1>خطة المسار</h1>';
    h += '<div class="card"><div class="muted">' + esc(n(wk.length)) + ' أسبوع، والموديول بيتغير لما دروسه تخلص.</div></div>';
    var last = null;
    wk.forEach(function (w) {
      var m = mod(w.module_id);
      h += '<div class="row"><div>' +
        '<div class="ttl">الأسبوع ' + esc(n(w.week)) + '</div>' +
        '<div class="sub">' + esc(w.title_ar || (m ? m.title_ar : '')) + '</div>' +
        '</div></div>';
      last = w.module_id;
    });
    return h;
  }

  /* ===== شاشة خيط ربط ===== */
  function threadScreen(id) {
    var t = null, a = threads();
    for (var i = 0; i < a.length; i++) { if (a[i].id === id) t = a[i]; }
    var h = back("MDM.spath()", '→ مسارك العلمي');
    if (!t) return h + '<h1>الخيط مش موجود</h1>';
    h += '<h1>' + esc(t.title_ar) + '</h1>';
    h += '<div class="card"><div class="muted">' + esc(n((t.lesson_ids || []).length)) + ' درس بيربطوا الفكرة دي على طول المسار.</div></div>';
    (t.lesson_ids || []).forEach(function (lid) {
      h += '<div class="row" onclick="MDM.spLesson(\'' + lid + '\')"><div>' +
        '<div class="ttl">' + esc(lessonTitle(lid)) + '</div>' +
        '<div class="sub">' + (gapLesson(lid) ? 'درس جديد بمصادره' : 'درس من المكتبة') + (isDone(lid) ? '، مقروء' : '') + '</div>' +
        '</div></div>';
    });
    return h;
  }

  /* ===== درس اليوم من المسار: أول درس لسه مقروء ===== */
  function nextLessons(k) {
    var want = k || 1, out = [], dm = doneMap();
    var lvls = levels().slice().sort(function (a, b) { return a.level - b.level; });
    lvls.forEach(function (lv) {
      mods().filter(function (m) { return m.level === lv.level; }).sort(function (a, b) { return a.order - b.order; })
        .forEach(function (m) {
          modLessonIds(m).forEach(function (id) {
            if (out.length >= want || dm[id]) return;
            var l = libLesson(id);
            if (l) out.push(id);
          });
        });
    });
    return out;
  }

  /* ===== صف الدخول في تعلمي ===== */
  function row() {
    if (!CUR) return '';
    var all = uniqueLessonIds();
    return '<div class="row" onclick="MDM.spath()" style="border-color:var(--accent)">' +
      '<span class="rowico" style="display:flex;align-items:center;justify-content:center;color:var(--accent2)">' + (window.ico ? ico('book', 26) : '') + '</span>' +
      '<div style="flex:1;min-width:0">' +
      '<div class="ttl">مسارك العلمي</div>' +
      '<div class="sub">' + esc(n(mods().length)) + ' موديول في تخصصك (من أصل ' + esc(n(allMods().length)) + ' موديول) · ' + esc(n(libLinkedIds().length)) + ' درس · ' + esc(n(weeks().length)) + ' أسبوع' +
      (doneCount(all) ? ('، خلصت ' + esc(n(doneCount(all)))) : '') + '</div></div></div>';
  }

  window.MDM_SP = {
    screen: screen, moduleScreen: moduleScreen, lessonScreen: lessonScreen,
    weeksScreen: weeksScreen, threadScreen: threadScreen, row: row,
    mark: function (id) { setDone(id, !isDone(id)); return isDone(id); },
    isDone: isDone, doneCount: doneCount, nextLessons: nextLessons, modLessonIds: modLessonIds,
    gapLesson: gapLesson, libLesson: libLesson, lessonTitle: lessonTitle,
    mod: mod, allMods: allMods, tracks: tracks, specialization: specialization, trackOf: trackOf, prereqMet: prereqMet, moduleOf: function (lid) {
      var a = mods();
      for (var i = 0; i < a.length; i++) { if (modLessonIds(a[i]).indexOf(lid) >= 0) return a[i]; }
      return null;
    },
    counts: function () {
      var all = uniqueLessonIds();
      return { modules: mods().length, lessons: libLinkedIds().length, all: all.length, gap: gapIds().length, weeks: weeks().length, done: doneCount(all) };
    }
  };
})();
