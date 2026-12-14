/* مِضمار | حلّل ماتش — match-analysis.js  (الجزء ١: الإعداد، المخزن، الرئيسية، قبل الماتش) */
(function (root) {
  'use strict';

  var C = root.MDM_MATCH_ANALYSIS_CORE;

  function ytIdOf(u) {
    var m = /[?&]v=([A-Za-z0-9_-]{6,})/.exec(u) || /youtu\.be\/([A-Za-z0-9_-]{6,})/.exec(u) || /youtube\.com\/embed\/([A-Za-z0-9_-]{6,})/.exec(u);
    return m ? m[1] : '';
  }
  function videoPlayerHtml(u) {
    var id = ytIdOf(u);
    if (id) {
      return '<div data-ma-keep="1" style="margin-top:8px"><iframe id="maVid" src="https://www.youtube.com/embed/' + id + '?enablejsapi=1" style="width:100%;height:200px;border:0;border-radius:12px" allowfullscreen></iframe>' +
        '<div class="ma-muted" style="margin-top:6px">لو النت مقطوع، حط مسار ملف الفيديو على الجهاز في نفس الخانة والمشغّل هيشتغل أوفلاين.</div></div>';
    }
    return '<div data-ma-keep="1" style="margin-top:8px"><video id="maVid" controls playsinline preload="metadata" src="' + esc(u) + '" style="width:100%;border-radius:12px;background:#000"></video></div>';
  }
  function currentVideoTime() {
    var v = document.getElementById('maVid');
    if (!v || typeof v.currentTime !== 'number' || !isFinite(v.currentTime)) return null;
    var m = match();
    return { videoId: (m && m.videoUrl) || null, videoSec: v.currentTime };
  }
  function seekVideo(sec) {
    var v = document.getElementById('maVid');
    if (!v) return false;
    try { v.currentTime = Math.max(0, Number(sec) || 0); if (v.play) v.play(); } catch (e) {}
    try { v.scrollIntoView({ block: 'center' }); } catch (e) {}
    return true;
  }

  function missingLabel(x) {
    var v = String(x == null ? '' : x).trim();
    if (!v || /^[\u00b7\u2013\u2014\-\.]+$/.test(v)) return 'مفيش رصد';
    return v;
  }
  var CONTENT = root.MDM_MATCH_ANALYSIS_V1 || {};
  var UI = (CONTENT.ui_copy || {});
  var SCREENS = (CONTENT.screens || {});

  if (!C) { try { console.error('match-analysis: match-analysis.core.js لازم يتحمل قبله'); } catch (e) {} return; }

  var opts = {};
  var theme = 'light'; // افتراضي كريمي زي التطبيق؛ setTheme('dark') للفحمي
  var hostEl = null;
  var libIdx;

  var state = {
    screen: 'hub',
    matchId: null,
    catalogMatchId: null,
    plan: null,
    periodId: null,
    pending: {},          // "eventId|indicatorId" -> {eventId, indicatorId, result}
    pendingCov: {},       // indicatorId -> none|partial|reviewed
    openInd: {},
    openObs: {},
    toast: null, toastKind: 'ok', toastUndo: false,
    lastEventId: null,
    evidenceClips: false,
    hypothesis: 'unknown',
    decisionKind: null,
    drillId: null,
    taskText: '',
    successCheck: '',
    player: { name: '', strengthObs: '', improveObs: '', strengthText: '', improveText: '', task: '' },
    playerOpen: null,
    drillFallback: null,
    saveError: null
  };

  /* ---------- أدوات ---------- */

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function def(id) { return C.indicatorDef(CONTENT, id); }
  function indTitle(id) { var d = def(id); return d ? d.title_ar : ''; }
  function eventDef(type) {
    var list = (CONTENT.live && CONTENT.live.events) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === type) return list[i];
    return null;
  }
  function eventForIndicator(id) { var d = def(id); return d ? d.event_type : null; }
  function statesList() { return (CONTENT.observation && CONTENT.observation.states) || []; }
  function teamLabel(team) {
    if (team === 'ours') return 'عندنا';
    if (team === 'theirs') return 'عندهم';
    return 'مش محدد';
  }
  function statusLabel(s) {
    return s === 'saved' ? 'محفوظ' : s === 'review' ? 'مراجعة' : s === 'live' ? 'شغال' : 'مسودة';
  }

  /* ---------- المخزن ---------- */

  function readRaw() {
    try { return root.localStorage.getItem(C.STORE_KEY); } catch (e) { return null; }
  }
  function load() { return C.parseStore(readRaw(), CONTENT.content_version); }
  function persist(s) {
    try { root.localStorage.setItem(C.STORE_KEY, JSON.stringify(s)); return true; }
    catch (e) { state.saveError = UI.save_failure_ar || 'العلامة ما اتحفظتش. جرّب تاني.'; return false; }
  }
  function commit(fn) {
    var s = load();
    var r = fn(s);
    if (r === false) return false;
    if (!persist(s)) { flash(state.saveError || 'الحفظ فشل', 'err'); return false; }
    return true;
  }
  function match() {
    var s = load();
    for (var i = 0; i < s.matches.length; i++) if (s.matches[i].id === state.matchId) return s.matches[i];
    return null;
  }
  function updateMatch(fn) {
    return commit(function (s) {
      for (var i = 0; i < s.matches.length; i++) {
        if (s.matches[i].id === state.matchId) { fn(s.matches[i]); s.matches[i].updatedAt = C.nowMs(); }
      }
    });
  }

  /* ---------- تمارين ---------- */

  function libraryIndex() {
    if (libIdx !== undefined) return libIdx;
    var pack = root.MIDMAR_LIBRARY_PACK;
    if (!pack || !pack.centers) { libIdx = null; return null; }
    libIdx = {};
    Object.keys(pack.centers).forEach(function (k) {
      var ds = (pack.centers[k] && pack.centers[k].drills) || [];
      ds.forEach(function (d) { if (d && d.id) libIdx[d.id] = true; });
    });
    return libIdx;
  }
  function drillStatus(id) {
    if (typeof opts.drillResolver === 'function') return C.validateDrillId(id, opts.drillResolver);
    var lib = root.MDM_LIB;
    if (lib && typeof lib.drill === 'function') {
      try { if (lib.drill(id)) return 'ok'; } catch (e) {}
    }
    if (root.MDM && typeof root.MDM.exerciseExists === 'function') {
      try { return root.MDM.exerciseExists(id) ? 'ok' : 'missing'; } catch (e) {}
    }
    var idx = libraryIndex();
    if (idx && idx[id]) return 'ok';
    return 'unknown';
  }
  function openDrill(id, query) {
    var st = drillStatus(id);
    if (st !== 'missing' && root.MDM && typeof root.MDM.openExercise === 'function') {
      var el = document.querySelector('.ma');
      try {
        root.MDM.openExercise(id);
        var appScreen = document.querySelector('.xd-title');
        if ((el && !document.contains(el)) || appScreen) return;
      } catch (e) {}
    }
    state.drillFallback = { id: id, query: query || '' };
    flash(UI.invalid_drill_ar || 'افتح المكتبة', 'err');
    rerender();
  }

  /* ---------- واجهة ---------- */

  function toastHtml() {
    if (!state.toast) return '';
    return '<div class="ma-toast ' + (state.toastKind === 'err' ? 'err' : 'ok') + '">' +
      '<span class="ma-grow">' + esc(state.toast) + '</span>' +
      (state.toastUndo ? '<button data-ma-act="live:undo">' + esc(CONTENT.live.undo_ar) + '</button>' : '') +
      '</div>';
  }

  function flash(text, kind, undo) {
    state.toast = text;
    state.toastKind = kind || 'ok';
    state.toastUndo = !!undo;
    clearTimeout(flash._t);
    flash._t = setTimeout(function () { state.toast = null; rerender(); }, 3200);
  }

  function header() {
    var m = match();
    var titles = { hub: 'حلّل ماتش', plan: SCREENS.plan, live: SCREENS.live, review: SCREENS.review, read: SCREENS.read, player: SCREENS.player_report, team: SCREENS.team_report, legacy: UI.previous_ar };
    var t = titles[state.screen] || 'حلّل ماتش';
    var sub = (m && state.screen !== 'hub') ? (m.title || 'بدون اسم') : (CONTENT.summary_ar || '');
    return '<div class="ma-top">' +
      (state.screen !== 'hub' ? '<button class="ma-back" data-ma-act="nav:hub" aria-label="رجوع">‹</button>' : '') +
      '<div class="ma-top-t"><b>' + esc(t) + '</b><span>' + esc(sub) + '</span></div>' +
      '</div>';
  }

  function steps() {
    if (!match() || state.screen === 'legacy') return '';
    var _player = state.screen === 'player';
    var list = [['plan', 'قبل'], ['live', 'أثناء'], ['review', 'بعد'], ['read', 'قراءة'], [_player ? 'player' : 'team', _player ? 'تقرير اللاعب' : 'ورقة المدير']];
    var order = { plan: 0, live: 1, review: 2, read: 3, team: 4, player: 4 };
    var cur = order[state.screen] === undefined ? 0 : order[state.screen];
    return '<div class="ma-steps">' + list.map(function (x, i) {
      var cls = 'ma-step' + (x[0] === state.screen ? ' on' : (i < cur ? ' done' : ''));
      return '<button class="' + cls + '" data-ma-act="nav:' + x[0] + '">' + C.toAr(i + 1) + ' ' + esc(x[1]) + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- الرئيسية ---------- */

  function savedMatches() {
    var s = load();
    if (!s.matches.length) return '<div class="ma-empty">مفيش ماتشات محفوظة لسه. ابدأ بـ«حلّل ماتشك».</div>';
    return s.matches.slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); }).map(function (m) {
      var names = (m.focusIds || []).map(indTitle).filter(Boolean).slice(0, 2).join(' · ');
      var d = new Date(m.updatedAt || m.createdAt || Date.now());
      var date = C.toAr(d.getDate()) + '/' + C.toAr(d.getMonth() + 1);
      return '<div class="ma-saved">' +
        '<div class="ma-grow"><div class="ma-h3">' + esc(m.title || 'بدون اسم') + '</div>' +
        '<div class="ma-muted">' + date + ' · ' + esc(statusLabel(m.status)) + (names ? ' · ' + esc(names) : '') + '</div></div>' +
        '<button class="ma-btn sm primary" data-ma-act="open:match" data-id="' + esc(m.id) + '">افتح</button>' +
        '</div>';
    }).join('');
  }

  function catalogMatches() {
    var cat = root.MDM_MATCH_LAB && root.MDM_MATCH_LAB.matches;
    if (!cat || !cat.length) return '';
    return '<div class="ma-card"><div class="ma-h2">ماتشات جاهزة</div>' +
      cat.slice(0, 6).map(function (m) {
        return '<div class="ma-mark"><span class="t">‹</span><span class="ma-grow">' + esc(m.ar || m.id) +
          '<span class="ma-muted" style="display:block">' + esc(m.channel || '') + (m.level ? ' · ' + esc(m.level) : '') + '</span></span>' +
          '<button class="ma-btn sm" data-ma-act="open:catalog" data-id="' + esc(m.id) + '">افتح</button></div>';
      }).join('') + '</div>';
  }

  function screenHub() {
    return '<div class="ma-body">' +
      '<div class="ma-hero"><div class="ma-kicker">تحليل الماتش</div>' +
      '<h1 class="ma-h1">' + esc(CONTENT.title_ar || 'حلّل ماتش') + '</h1>' +
      '<p class="ma-lead">' + esc(CONTENT.summary_ar || '') + '</p>' +
      '<button class="ma-btn primary wide" data-ma-act="plan:new">' + esc(UI.new_ar || 'حلّل ماتشك') + '</button></div>' +
      '<div class="ma-card"><div class="ma-h2">' + esc(UI.saved_ar || 'ماتشات محفوظة') + '</div>' + savedMatches() + '</div>' +
      catalogMatches() +
      '<div class="ma-card"><div class="ma-muted">' + esc(UI.focus_explainer_ar || '') + '</div></div>' +
      '</div>';
  }

  /* ---------- قبل الماتش ---------- */

  function blankPlan(catalogMatchId) {
    var cat = null;
    if (catalogMatchId && root.MDM_MATCH_LAB) {
      (root.MDM_MATCH_LAB.matches || []).forEach(function (m) { if (m.id === catalogMatchId) cat = m; });
    }
    return {
      catalogMatchId: catalogMatchId || null,
      catalog: cat,
      title: cat ? (cat.ar || '') : '',
      age: '',
      pitchFormat: '',
      halfMin: 45,
      focusIds: [],
      role: '',
      note: '',
      coverage: { mode: 'whole', periodIndex: 0, fromMin: 0, toMin: 45 }
    };
  }

  function planQuestions() {
    var qs = (CONTENT.before_match && CONTENT.before_match.questions) || [];
    function qHead(q, n) {
      return '<div class="ma-q"><div class="ma-qn">' + C.toAr(n) + '</div><div class="ma-grow">' +
        '<div class="ma-q-t">' + esc(q.label_ar) + '</div>' +
        '<div class="ma-q-w">' + esc(q.why_ar || '') + '</div>' +
        '<div class="ma-q-u">' + esc(q.use_ar || '') + '</div></div></div>';
    }
    return { focus: qs[0], expected: qs[1], watch: qs[2], head: qHead };
  }

  function planScreen() {
    var p = state.plan;
    var Q = planQuestions();
    var phases = (CONTENT.phases || []).map(function (ph) {
      return '<div class="ma-phase"><div class="ma-phase-h"><b>' + esc(ph.title_ar) + '</b><span>' + esc(ph.scope_ar) + '</span></div>' +
        (ph.indicators || []).map(function (ind) {
          var idx = p.focusIds.indexOf(ind.id);
          return '<button class="ma-ind' + (idx >= 0 ? ' on' : '') + '" data-ma-act="plan:focus" data-id="' + esc(ind.id) + '">' +
            '<span class="ma-ind-name">' + esc(ind.title_ar) + '</span>' +
            (idx >= 0 ? '<span class="ma-ord">' + C.toAr(idx + 1) + '</span>' : '') + '</button>';
        }).join('') + '</div>';
    }).join('');

    var chosen = p.focusIds.map(function (id, i) {
      var d = def(id);
      if (!d) return '';
      return '<div class="ma-def"><b>' + C.toAr(i + 1) + '. ' + esc(d.title_ar) + (i === 0 ? ' · نقطة التركيز' : '') + '</b>' +
        '<div class="ma-def-w">' + esc(d.what_ar) + '</div>' +
        '<div class="ma-def-s"><b>النجاح:</b> ' + esc(d.success_ar) + '</div></div>';
    }).join('');

    var cat = p.catalog;
    var cov = p.coverage;
    var half = Number(p.halfMin) || 45;

    return '<div class="ma-body">' +
      '<div class="ma-card">' +
        '<div class="ma-field"><label>اسم الماتش (اختياري)</label>' +
        '<input data-ma-change="plan:title" value="' + esc(p.title) + '" placeholder="مثال: ماتش الجمعة · الشوط الأول"></div>' +
        (cat ? '<div class="ma-muted">المصدر: ' + esc(cat.channel || '') + (cat.level ? ' · ' + esc(cat.level) : '') + '</div>' : '') +
        '<div class="ma-grid3">' +
          '<div class="ma-field"><label>سن الفريق</label><input inputmode="numeric" data-ma-change="plan:age" value="' + esc(C.toAr(p.age)) + '" placeholder="١٥"></div>' +
          '<div class="ma-field"><label>شكل الملعب</label><select data-ma-change="plan:pitch"><option value="">اختر</option>' +
            ['خماسي', 'سباعي', '١١'].map(function (x) { return '<option value="' + x + '"' + (p.pitchFormat === x ? ' selected' : '') + '>' + x + '</option>'; }).join('') +
          '</select></div>' +
          '<div class="ma-field"><label>مدة الشوط (دقيقة)</label><input inputmode="numeric" data-ma-change="plan:half" value="' + esc(C.toAr(p.halfMin)) + '"></div>' +
        '</div>' +
        '<div class="ma-muted">الاسم والإعدادات مش أسئلة تحليل. مدة الشوط بتحكم عداد الشوط، مش لازم ٤٥.</div>' +
      '</div>' +

      '<div class="ma-card">' + Q.head(Q.focus, 1) + phases + '</div>' +
      '<div class="ma-card">' + (chosen || '<div class="ma-empty">اختار نقطة تركيز واحدة على الأقل.</div>') + '</div>' +

      '<div class="ma-card">' + Q.head(Q.expected, 2) +
        '<div class="ma-grid2">' +
          '<div class="ma-field"><label>الدور اللي هتبص عليه</label><input data-ma-change="plan:role" value="' + esc(p.role) + '" placeholder="مثال: المحور"></div>' +
          '<div class="ma-field"><label>توقع صغير (اختياري)</label><input data-ma-change="plan:note" value="' + esc(p.note) + '" placeholder="مثال: يتحرك ورا وسط الخصم"></div>' +
        '</div>' +
        '<div class="ma-muted">التوقع ما بيغيّرش طريقة العد.</div>' +
      '</div>' +

      '<div class="ma-card">' + Q.head(Q.watch, 3) +
        '<div class="ma-seg">' +
          [['touchline', 'من الخط'], ['video', 'فيديو'], ['both', 'الاتنين']].map(function (x) {
            return '<button class="' + (cov.mode === x[0] ? 'on' : '') + '" data-ma-act="plan:covMode" data-val="' + x[0] + '">' + x[1] + '</button>';
          }).join('') + '</div>' +
        '<div class="ma-seg" style="margin-top:8px">' +
          [['whole', 'الماتش كله'], ['half', 'شوط'], ['custom', 'فترة ببداية ونهاية']].map(function (x) {
            return '<button class="' + (cov.rangeMode === x[0] ? 'on' : '') + '" data-ma-act="plan:rangeMode" data-val="' + x[0] + '">' + x[1] + '</button>';
          }).join('') + '</div>' +
        (cov.rangeMode && cov.rangeMode !== 'whole' ?
          '<div class="ma-grid3" style="margin-top:8px">' +
            '<div class="ma-field"><label>الشوط</label><select data-ma-change="plan:covPeriod">' +
              '<option value="0"' + (Number(cov.periodIndex) === 0 ? ' selected' : '') + '>الأول</option>' +
              '<option value="1"' + (Number(cov.periodIndex) === 1 ? ' selected' : '') + '>التاني</option></select></div>' +
            '<div class="ma-field"><label>من دقيقة</label><input inputmode="numeric" data-ma-change="plan:covFrom" value="' + esc(C.toAr(cov.fromMin)) + '"></div>' +
            '<div class="ma-field"><label>لحد دقيقة</label><input inputmode="numeric" data-ma-change="plan:covTo" value="' + esc(C.toAr(cov.rangeMode === 'half' ? half : cov.toMin)) + '"></div>' +
          '</div>' : '') +
        '<div class="ma-muted">هنثبت الفترة قبل الرصد. لو الفيديو مقطوع، سجّل الجزء اللي اتشاف بس.</div>' +
      '</div>' +

      '<button class="ma-btn primary wide" data-ma-act="plan:start">ابدأ الماتش</button>' +
      '</div>';
  }

  function buildCoveragePlan(p) {
    var ranges = [];
    var cov = p.coverage || {};
    if (cov.rangeMode === 'half' || cov.rangeMode === 'custom') {
      var idx = Number(cov.periodIndex) || 0;
      var half = Number(C.toEn(p.halfMin)) || 45;
      var from = cov.rangeMode === 'half' ? 0 : Math.max(0, Number(C.toEn(cov.fromMin)) || 0) * 60;
      var to = cov.rangeMode === 'half' ? half * 60 : Math.max(from + 60, (Number(C.toEn(cov.toMin)) || half) * 60);
      ranges.push({ periodIndex: idx, fromSec: from, toSec: to });
    }
    return { mode: cov.mode || 'touchline', ranges: ranges };
  }

  function startMatch() {
    var p = state.plan;
    if (!p.focusIds.length) { flash('اختار نقطة تركيز واحدة على الأقل', 'err'); rerender(); return; }
    var half = Math.max(1, Number(C.toEn(p.halfMin)) || 45);
    var covPlan = buildCoveragePlan(p);
    var periods = [
      { name: 'الشوط الأول', scheduledSec: half * 60, displayBaseSec: 0 },
      { name: 'الشوط التاني', scheduledSec: half * 60, displayBaseSec: half * 60 }
    ];
    var m = C.newMatch({
      title: p.title || (p.catalog ? p.catalog.ar : '') || 'ماتش جديد',
      catalogMatchId: p.catalogMatchId,
      age: p.age === '' ? null : Number(C.toEn(p.age)) || null,
      pitchFormat: p.pitchFormat || null,
      focusIds: p.focusIds.slice(0, 3),
      expectedRole: p.role,
      expectedNote: p.note,
      coveragePlan: { mode: covPlan.mode, ranges: [] },
      periods: periods,
      contentVersion: CONTENT.content_version || '1.0.0'
    });
    m.status = 'live';
    // نربط الفترات بأرقامها بعد ما اتولدت معرّفاتها
    m.coveragePlan.ranges = covPlan.ranges.map(function (r) {
      return { periodId: m.periods[r.periodIndex].id, fromSec: r.fromSec, toSec: r.toSec };
    });
    var ok = commit(function (s) { s.matches.push(m); });
    if (!ok) { rerender(); return; }
    state.matchId = m.id;
    state.catalogMatchId = p.catalogMatchId;
    state.periodId = m.periods[0].id;
    state.plan = null;
    state.pending = {}; state.pendingCov = {};
    state.screen = 'live';
    rerender();
  }

  /* ---------- أثناء الماتش ---------- */

  function activePeriod(m) {
    if (!m) return null;
    if (state.periodId) {
      for (var i = 0; i < m.periods.length; i++) if (m.periods[i].id === state.periodId) return m.periods[i];
    }
    return C.currentPeriod(m);
  }

  function recordEvent(type) {
    var m = match();
    if (!m) return;
    var p = activePeriod(m);
    var elapsed = p && p.status === 'running' ? C.periodElapsedSec(p) : null;
    var d = eventDef(type);
    var vt = null;
    var _gv = (typeof opts.getVideoTime === 'function') ? opts.getVideoTime : currentVideoTime;
    try { vt = _gv(); } catch (e) { vt = null; }
    var ev = C.makeEvent({
      matchId: m.id,
      type: type,
      periodId: p ? p.id : null,
      elapsedSec: elapsed,
      team: (d && d.default_team) || 'unknown',
      focusHintId: type === 'middle' ? (m.focusIds[0] || null) : null,
      videoMark: vt && vt.videoSec !== null && vt.videoSec !== undefined
        ? { videoId: vt.videoId || null, videoSec: Math.max(0, Math.floor(vt.videoSec)), status: 'exact' }
        : null
    });
    var ok = commit(function (s) { s.events.push(ev); });
    if (!ok) { flash(CONTENT.live.save_failure_ar, 'err'); rerender(); return; }
    state.lastEventId = ev.id;
    flash(CONTENT.live.save_success_ar + (elapsed === null ? ' — من غير وقت، ثبّت الدقيقة في المراجعة' : ''), 'ok', true);
    rerender();
  }

  function undoLast() {
    if (!state.lastEventId) return;
    var id = state.lastEventId;
    if (!commit(function (s) { C.undoEvent(s, id); })) { rerender(); return; }
    state.lastEventId = null;
    state.toast = UI.undo_confirm_ar || 'اتشالت العلامة';
    state.toastKind = 'ok';
    state.toastUndo = false;
    rerender();
  }

  function periodAction(kind) {
    updateMatch(function (m) {
      var p = activePeriod(m);
      if (!p) return;
      if (kind === 'start') C.startPeriod(p);
      else if (kind === 'pause') C.pausePeriod(p);
      else if (kind === 'resume') C.resumePeriod(p);
      else if (kind === 'close') C.closePeriod(p);
      m.status = 'live';
    });
    rerender();
  }

  function screenLive() {
    var m = match();
    if (!m) return screenHub();
    var p = activePeriod(m);
    var elapsed = p ? C.periodElapsedSec(p) : 0;
    var focusId = m.focusIds[0];
    var primaryType = eventForIndicator(focusId);
    var fdef = def(focusId);
    var evs = (CONTENT.live && CONTENT.live.events) || [];
    var marks = C.liveEvents(load(), m.id).sort(function (a, b) { return b.capturedAtMs - a.capturedAtMs; }).slice(0, 6);

    var clockBtns = '';
    if (p) {
      if (p.status === 'running') {
        clockBtns = '<button class="ma-btn" data-ma-act="live:pause">وقّف</button>' +
          '<button class="ma-btn primary" data-ma-act="live:close">اقفل الشوط</button>';
      } else if (p.status === 'closed') {
        clockBtns = '<button class="ma-btn wide" data-ma-act="live:next">الشوط التاني</button>';
      } else {
        clockBtns = '<button class="ma-btn primary wide" data-ma-act="live:start">ابدأ الشوط</button>';
      }
    }

    var _vurl = String(m.videoUrl || '').trim();
    var _vidCard = '<div class="ma-card" style="margin-top:12px"><div class="ma-h2">فيديو الماتش</div>' +
      '<div class="ma-field"><label>رابط الفيديو</label><input data-ma-change="live:videoUrl" value="' + esc(_vurl) + '" placeholder="رابط يوتيوب أو مسار ملف فيديو على الجهاز"></div>' +
      (_vurl ? videoPlayerHtml(_vurl) : '<div class="ma-muted">حط الرابط هنا والمشغّل يفتح جوه الشاشة، وأي علامة تتسجل بتوقيت الفيديو.</div>') +
      '</div>';

    var periodChips = m.periods.map(function (pp) {
      var on = p && pp.id === p.id;
      return '<button class="ma-chip' + (on ? ' on' : '') + '" data-ma-act="live:period" data-id="' + esc(pp.id) + '">' + esc(pp.name) + '</button>';
    }).join(' ');

    return '<div class="ma-body">' +
      '<div class="ma-card"><div class="ma-clock">' +
        '<div class="p" id="ma-period-name">' + esc(p ? p.name : '') + '</div>' +
        '<div class="v" id="ma-clock-v">' + C.clockLabel(elapsed) + '</div>' +
        '<div class="m" id="ma-clock-m">' + (p ? 'دقيقة الماتش ' + C.toAr(C.matchMinute(p, elapsed)) : '') + '</div>' +
        '<div class="b">' + clockBtns + '</div>' +
        '<div class="ma-row tight" style="justify-content:center;margin-top:10px">' + periodChips + '</div>' +
      '</div></div>' +

      (fdef ? '<div class="ma-focusbar"><b>نقطة التركيز: ' + esc(fdef.title_ar) + '</b>' +
        '<span>' + esc(fdef.success_ar) + '</span></div>' : '') +

      '<div class="ma-muted" style="margin-bottom:8px">' + esc(CONTENT.live.mode_hint_ar) + '</div>' +
      '<div class="ma-evgrid">' + evs.map(function (ev) {
        var primary = ev.id === primaryType;
        return '<button class="ma-ev' + (primary ? ' primary' : '') + '" data-ma-act="live:event" data-type="' + esc(ev.id) + '">' +
          (primary ? '<span class="badge">التركيز</span>' : '') +
          '<span class="l">' + esc(ev.label_ar) + '</span>' +
          '<span class="s">' + esc(ev.stamp_at_ar) + '</span></button>';
      }).join('') + '</div>' +

      _vidCard +
      '<div class="ma-card" style="margin-top:12px"><div class="ma-row"><div class="ma-h3 ma-grow">آخر العلامات</div>' +
        '<span class="ma-chip num">' + C.toAr(C.liveEvents(load(), m.id).length) + '</span></div>' +
        (marks.length ? marks.map(function (e) {
          var d = eventDef(e.type);
          return '<div class="ma-mark"><span class="t">' + (e.elapsedSec === null ? '—' : C.clockLabel(e.elapsedSec)) + '</span>' +
            '<span class="ma-grow">' + esc(d ? d.label_ar : e.type) + '</span>' +
            '<span class="ma-muted">' + esc(teamLabel(e.team)) + '</span></div>';
        }).join('') : '<div class="ma-empty">لسه مفيش علامات. أول دوسة بتتحفظ فورًا.</div>') +
      '</div>' +
      '<button class="ma-btn primary wide" data-ma-act="nav:review">خلّص الرصد</button>' +
      '</div>';
  }

  /* ---------- بعد الماتش ---------- */

  function previewStore(m) {
    var s = load();
    var obs = s.observations.filter(function (o) { return !o.deletedAt; });
    Object.keys(state.pending).forEach(function (k, i) {
      var p = state.pending[k];
      var ex = obs.filter(function (o) { return o.eventId === p.eventId && o.indicatorId === p.indicatorId; })[0];
      if (p.result === null) { if (ex) ex.deletedAt = 1; return; }
      if (ex) { ex.result = p.result; }
      else {
        obs.push({
          id: 'pending-' + i, eventId: p.eventId, indicatorId: p.indicatorId,
          sequenceId: p.sequenceId || p.eventId, result: p.result, observedOrder: i + 1
        });
      }
    });
    var cov = s.coverageByIndicator.slice();
    Object.keys(state.pendingCov).forEach(function (ind) {
      var ex = cov.filter(function (c) { return c.matchId === m.id && c.indicatorId === ind; })[0];
      if (ex) ex.state = state.pendingCov[ind];
      else cov.push({ matchId: m.id, indicatorId: ind, state: state.pendingCov[ind], actualRanges: [] });
    });
    return { events: s.events, observations: obs, coverageByIndicator: cov };
  }

  function eventsFor(m, ind) {
    var s = load();
    return s.events.filter(function (e) {
      return e.matchId === m.id && !e.deletedAt && e.type === ind.event_type && C.isInCoverage(m, e, null);
    }).sort(C.compareObs);
  }

  function obsFor(store, eventId, indId) {
    return store.observations.filter(function (o) {
      return o.eventId === eventId && o.indicatorId === indId && !o.deletedAt;
    })[0];
  }

  function currentCov(m, indId) {
    if (state.pendingCov[indId]) return state.pendingCov[indId];
    return C.coverageState(load(), m.id, indId).state;
  }

  function pendingCount() {
    var n = 0;
    Object.keys(state.pending).forEach(function (k) { if (state.pending[k].result !== null) n++; });
    return n + Object.keys(state.pendingCov).length;
  }

  function reviewCard(m, ind, store) {
    var score = C.scoreIndicator(C.indicatorObservations(store, m, ind.id), ind.id);
    var cov = currentCov(m, ind.id);
    var evs = eventsFor(m, ind);
    var isFocus = m.focusIds.indexOf(ind.id) >= 0;
    var open = state.openInd[ind.id] || isFocus;
    var grade = score.grade !== null ? C.gradeEntry(CONTENT, ind.id, score.grade) : null;

    var head = '<div class="ma-indcard-h">' +
      '<div class="n">' + esc(ind.title_ar) + '</div>' +
      (score.observed > 0
        ? '<span class="ma-chip num">' + esc(sampleText(score.successes, score.observed, cov)) + '</span>'
        : '<span class="ma-chip">' + esc(UI.no_sample_ar || '') + '</span>') +
      (grade ? '<span class="ma-chip ' + (score.grade <= 2 ? 'bad' : score.grade === 3 ? 'warn' : 'ok') + '">' + esc(grade.label_ar) + '</span>' : '') +
      '<button class="ma-btn sm ghost" data-ma-act="review:toggle" data-id="' + esc(ind.id) + '">' + (open ? 'اقفل' : 'افتح') + '</button>' +
      '</div>';

    if (!open) return '<div class="ma-indcard' + (isFocus ? ' focus' : '') + '">' + head + '</div>';

    var obsRows = evs.map(function (ev) {
      var key = ev.id + '|' + ind.id;
      var saved = obsFor(store, ev.id, ind.id);
      var pend = state.pending[key];
      var cur = pend ? pend.result : (saved ? saved.result : null);
      var note = (saved && saved.evidenceText) || ev.note || '';
      var clock = ev.elapsedSec === null ? '—' : C.clockLabel(ev.elapsedSec);
      var seq = pend && pend.sequenceId ? pend.sequenceId : (saved && saved.sequenceId) || ev.id;
      var grouped = seq !== ev.id;
      return '<div class="ma-obs' + (state.openObs[key] ? ' open' : '') + '">' +
        '<div class="ma-obs-h"><span class="t">' + clock + '</span>' +
          '<span class="n">' + esc(teamLabel(ev.team)) + (ev.timerMode === 'manual' ? ' · علامة مضافة' : '') + '</span>' +
          '<button class="ma-btn sm ghost" data-ma-act="review:more" data-k="' + esc(key) + '">تفاصيل</button></div>' +
        '<div class="ma-res">' + statesList().map(function (st) {
          return '<button class="' + (cur === st.id ? 'on ' + st.id : '') + '" data-ma-act="review:state" data-ev="' + esc(ev.id) + '" data-ind="' + esc(ind.id) + '" data-val="' + esc(st.id) + '">' + esc(st.label_ar) + '</button>';
        }).join('') + '</div>' +
        '<div class="ma-obs-more">' +
          '<div><label class="ma-muted">الدقيقة (د:ث)</label><input data-ma-change="review:clock" data-ev="' + esc(ev.id) + '" value="' + (ev.elapsedSec === null ? '' : clock) + '" placeholder="١٢:٣٠"></div>' +
          '<div><label class="ma-muted">الفريق</label><select data-ma-change="review:team" data-ev="' + esc(ev.id) + '">' +
            ['ours', 'theirs', 'unknown'].map(function (t) {
              return '<option value="' + t + '"' + (ev.team === t ? ' selected' : '') + '>' + teamLabel(t) + '</option>';
            }).join('') + '</select></div>' +
          '<div class="full"><label class="ma-muted">ملاحظة</label><input data-ma-change="review:note" data-ev="' + esc(ev.id) + '" data-ind="' + esc(ind.id) + '" value="' + esc(note) + '" placeholder="ملاحظة قصيرة على اللقطة"></div>' +
          '<div class="full ma-row tight">' +
            '<button class="ma-btn sm ghost" data-ma-act="review:group" data-k="' + esc(key) + '">' + (grouped ? 'فك الاستحواذ' : 'نفس الاستحواذ') + '</button>' +
            (ev.videoMark ? '<button class="ma-btn sm ghost" data-ma-act="review:video" data-ev="' + esc(ev.id) + '">ارجع للقطة · ' + C.toAr(Math.floor(ev.videoMark.videoSec)) + 'ث</button>'
              : '<button class="ma-btn sm ghost" data-ma-act="review:video" data-ev="' + esc(ev.id) + '">اربط وقت الفيديو</button>') +
            '<button class="ma-btn sm danger" data-ma-act="review:del" data-ev="' + esc(ev.id) + '" data-ind="' + esc(ind.id) + '">احذف</button>' +
          '</div>' +
        '</div></div>';
    }).join('');

    var addRow = state.adding === ind.id
      ? '<div class="ma-obs"><div class="ma-row tight">' +
          '<input id="ma-add-min" inputmode="numeric" placeholder="١٢:٣٠" style="max-width:110px" value="' + esc(state.addMin || '') + '">' +
          '<select id="ma-add-team"><option value="ours">عندنا</option><option value="theirs">عندهم</option><option value="unknown">مش محدد</option></select>' +
          '<button class="ma-btn sm primary" data-ma-act="review:addSave" data-ind="' + esc(ind.id) + '">ضيف</button>' +
          '<button class="ma-btn sm ghost" data-ma-act="review:addCancel">إلغاء</button>' +
        '</div></div>'
      : '<button class="ma-btn sm" data-ma-act="review:addOpen" data-ind="' + esc(ind.id) + '">+ ضيف علامة فاتت</button>';

    var covRow = '<div class="ma-cov">' +
      [['none', 'ما راجعتهوش'], ['partial', 'متابعة جزئية'], ['reviewed', UI.done_caption_ar || 'راجعت الفترة']].map(function (x) {
        return '<button class="ma-chip' + (cov === x[0] ? ' on' : '') + '" data-ma-act="review:cov" data-ind="' + esc(ind.id) + '" data-val="' + x[0] + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div>';

    var drills = '';
    if (score.low) {
      drills = '<div class="ma-drills"><div class="ma-h3">تمرين للمؤشر الواطي</div>' +
        (ind.drills || []).map(function (d) {
          var st = drillStatus(d.drill_id);
          return '<div class="ma-drill"><div class="dn">' + esc(d.drill_name_ar) + '</div>' +
            '<div class="dg">' + esc(d.goal_ar) + '</div>' +
            '<div class="dm"><span class="ma-chip">' + C.toAr(d.age_min) + '–' + C.toAr(d.age_max) + ' سنة</span>' +
            (d.pitch && d.pitch.length ? '<span class="ma-chip">' + esc(d.pitch.join(' / ')) + '</span>' : '') +
            (st === 'missing' ? '<span class="ma-chip bad">' + esc(UI.invalid_drill_ar || '') + '</span>' : '') +
            '<button class="ma-btn sm primary" data-ma-act="drill:open" data-id="' + esc(d.drill_id) + '" data-q="' + esc(d.drill_query || '') + '">' +
            esc(CONTENT.decision.button_ar || 'افتح التمرين') + '</button></div></div>';
        }).join('') +
        '<div class="ma-muted">' + esc(CONTENT.decision.age_ar || '') + '</div></div>';
    }

    return '<div class="ma-indcard' + (isFocus ? ' focus' : '') + '">' + head +
      '<div class="ma-indcard-b">' +
        '<div class="ma-defrow"><span class="k">بنقيس إيه</span><span class="v">' + esc(ind.what_ar) + '</span></div>' +
        '<div class="ma-defrow"><span class="k">فرصة تتحسب إمتى</span><span class="v">' + esc(ind.opportunity_ar) + '</span></div>' +
        '<div class="ma-defrow"><span class="k">النجاح شكله إيه</span><span class="v">' + esc(ind.success_ar) + '</span></div>' +
        '<div class="ma-sep"></div>' + covRow +
        '<div class="ma-sep"></div>' + (obsRows || '<div class="ma-empty">مفيش علامات للنوع ده.</div>') + addRow +
        (score.mergeNeeded ? '<div class="ma-chip warn" style="margin-top:6px">علامتين لنفس الاستحواذ — ادمجهم قبل الحسبة</div>' : '') +
        (score.unknownCount ? '<div class="ma-muted" style="margin-top:6px">' + C.toAr(score.unknownCount) + ' «مش باين» في الفترة — تنبيه، مش فشل.</div>' : '') +
        (grade ? '<div class="ma-defrow" style="margin-top:8px"><span class="k">التفسير</span><span class="v">' + esc(ind.interpretation_ar || '') + '</span></div>' : '') +
        drills +
      '</div></div>';
  }

  function screenReview() {
    var m = match();
    if (!m) return screenHub();
    var store = previewStore(m);
    var phases = (CONTENT.phases || []).map(function (ph) {
      var focusFirst = (ph.indicators || []).slice().sort(function (a, b) {
        var fa = m.focusIds.indexOf(a.id) >= 0 ? 0 : 1;
        var fb = m.focusIds.indexOf(b.id) >= 0 ? 0 : 1;
        return fa - fb;
      });
      return '<div class="ma-phase-sec"><h2>' + esc(ph.title_ar) + '</h2>' +
        '<div class="ma-muted">' + esc(ph.scope_ar) + '</div>' +
        focusFirst.map(function (ind) { return reviewCard(m, ind, store); }).join('') + '</div>';
    }).join('');

    var n = pendingCount();
    return '<div class="ma-body" style="padding-bottom:120px">' +
      '<div class="ma-card flat"><div class="ma-muted">' + esc(CONTENT.observation.period_ar) + '</div></div>' +
      phases +
      '<div class="ma-savebar"><button class="ma-btn primary wide" data-ma-act="review:save">حفظ المراجعة' +
        (n ? ' (' + C.toAr(n) + ')' : '') + '</button>' +
        '<div class="ma-muted" style="text-align:center;margin-top:4px">الحالات بتتكتب بس لما تدوس حفظ. اللي ما اتفرجتش عليه بيفضل من غير رقم.</div></div>' +
      '</div>';
  }

  function saveReview() {
    var m = match();
    if (!m) return;
    var keys = Object.keys(state.pending);
    var covKeys = Object.keys(state.pendingCov);
    if (!keys.length && !covKeys.length) { state.screen = 'read'; rerender(); return; }
    var ok = commit(function (s) {
      keys.forEach(function (k, i) {
        var p = state.pending[k];
        var ex = s.observations.filter(function (o) {
          return o.eventId === p.eventId && o.indicatorId === p.indicatorId && !o.deletedAt;
        })[0];
        if (p.result === null) { if (ex) ex.deletedAt = C.nowMs(); return; }
        if (ex) { ex.result = p.result; ex.sequenceId = p.sequenceId || ex.sequenceId; }
        else {
          s.observations.push({
            id: C.uuid(), matchId: m.id, eventId: p.eventId, indicatorId: p.indicatorId,
            sequenceId: p.sequenceId || p.eventId, result: p.result, observedOrder: i + 1,
            scoreState: 'unknown', relativeNumbers: 'unknown'
          });
        }
      });
      covKeys.forEach(function (ind) {
        var ex = s.coverageByIndicator.filter(function (c) { return c.matchId === m.id && c.indicatorId === ind; })[0];
        if (ex) { ex.state = state.pendingCov[ind]; }
        else s.coverageByIndicator.push({ matchId: m.id, indicatorId: ind, state: state.pendingCov[ind], actualRanges: [] });
      });
      s.matches.forEach(function (mm) { if (mm.id === m.id) { mm.status = 'review'; mm.updatedAt = C.nowMs(); } });
    });
    if (!ok) { rerender(); return; }
    state.pending = {}; state.pendingCov = {};
    state.screen = 'read';
    rerender();
  }
  /* ---------- القراءة والقرار ---------- */

  function allIndicatorIds() {
    var ids = [];
    (CONTENT.phases || []).forEach(function (ph) {
      (ph.indicators || []).forEach(function (i) { ids.push(i.id); });
    });
    return ids;
  }

  function savedDecision(m) {
    return load().decisions.filter(function (d) { return d.matchId === m.id; })[0] || null;
  }

  function readingFor(m) {
    var s = load();
    var scores = C.scoreMatch(s, m, allIndicatorIds());
    var ambiguous = m.focusIds.some(function (id) {
      var sc = scores[id];
      if (!sc) return false;
      if (sc.unknownCount > 0 || sc.mergeNeeded) return true;
      return (sc.observations || []).some(function (o) { return o.elapsedSec === null || o.elapsedSec === undefined; });
    });
    var r = C.buildReading(CONTENT, m, scores, s, {
      evidenceClipCount: state.evidenceClips ? 2 : 0,
      ambiguousBeforeFourth: ambiguous,
      titleFor: indTitle
    });
    return { reading: r, scores: scores, ambiguous: ambiguous };
  }

  function sampleText(successes, observed, cov) {
    var base = missingLabel(C.sampleLabel(successes, observed, UI));
    return cov === 'reviewed' ? base : base + ' في اللي اتشاف';
  }

  function kindChip(kind) {
    if (kind === 'confirmed_low') return '<span class="ma-chip bad">أولوية مؤكدة</span>';
    if (kind === 'partial_low') return '<span class="ma-chip warn">تنبيه · جزء مرصود</span>';
    if (kind === 'mixed') return '<span class="ma-chip warn">ظهر واختفى</span>';
    if (kind === 'positive') return '<span class="ma-chip ok">نقطة متابعة</span>';
    return '<span class="ma-chip">اللي اتشاف أقل من المطلوب</span>';
  }

  function drillOf(ind, drillId) {
    if (!ind || !drillId) return null;
    var hit = (ind.drills || []).filter(function (d) { return d.drill_id === drillId; })[0];
    return hit || null;
  }

  function decisionLine(m, reading) {
    var d = savedDecision(m);
    if (!d) return 'راجع الفرصة دي من أولها قبل ما تغيّر الخطة';
    if (d.kind === 'practice' && d.drillId) {
      var ind = def(d.indicatorId);
      var dr = drillOf(ind, d.drillId);
      var name = dr ? dr.drill_name_ar : d.drillId;
      var tail = d.successCheckText || d.taskText || (dr ? dr.goal_ar : '');
      return 'الحصة الجاية: تمرين «' + name + '»' + (tail ? '؛ ' + tail : '') + '.';
    }
    if (d.kind === 'maintain') return reading.text;
    return d.taskText || 'راجع الفرصة دي من أولها قبل ما تغيّر الخطة';
  }

  function screenRead() {
    var m = match();
    if (!m) return screenHub();
    var R = readingFor(m);
    var reading = R.reading;
    var scores = R.scores;
    var ind = reading.indicatorId ? def(reading.indicatorId) : null;
    var score = reading.indicatorId ? scores[reading.indicatorId] : null;
    var drills = (ind && ind.drills) || [];
    var hasDrill = drills.length > 0;
    var kind = state.decisionKind || C.decisionKindFor(score, hasDrill);
    if (state.drillId === null && drills.length) state.drillId = drills[0].drill_id;

    var kpis = m.focusIds.map(function (id) {
      var sc = scores[id] || { successes: 0, observed: 0, grade: null };
      var cov = C.coverageState(load(), m.id, id).state;
      var ge = sc.grade !== null ? C.gradeEntry(CONTENT, id, sc.grade) : null;
      var sub = ge ? ge.label_ar : (sc.observed ? (UI.few_samples_ar || '') : (UI.no_sample_ar || ''));
      if (cov !== 'reviewed' && ge) sub += ' · ' + (UI.partial_ar || '');
      return '<div><div class="v">' + esc(sc.observed ? sampleText(sc.successes, sc.observed, cov) : '—') + '</div>' +
        '<div class="k">' + esc(indTitle(id)) + '</div>' +
        '<div class="k">' + esc(sub) + '</div></div>';
    }).join('');

    var evBtn = '<button class="ma-chip' + (state.evidenceClips ? ' on' : '') + '" data-ma-act="read:evidence">' +
      (state.evidenceClips ? '✓ ' : '') + 'عندي لقطتين واضحين لنفس النمط</button>';

    var drillCards = (kind === 'practice' && hasDrill) ? drills.map(function (d) {
      return '<button class="ma-drillbtn" data-ma-act="read:drill" data-id="' + esc(d.drill_id) + '">' +
        '<span style="display:block;font-weight:700' + (state.drillId === d.drill_id ? ';color:var(--ma-accent)' : '') + '">' + esc(d.drill_name_ar) + '</span>' +
        '<span class="ma-muted">' + esc(d.goal_ar) + '</span>' +
        '<span class="ma-muted" style="display:block">' + C.toAr(d.age_min) + '–' + C.toAr(d.age_max) + ' سنة' + (d.pitch && d.pitch.length ? ' · ' + esc(d.pitch.join(' / ')) : '') + '</span></button>';
    }).join('') : '';

    var readShort = shortReading(reading.text);
    var readPrefix = readShort !== reading.text ? reading.text.slice(0, reading.text.indexOf('«')).trim() : '';

    return '<div class="ma-body">' +
      '<div class="ma-reading">' + esc(readShort) +
        (readPrefix ? '<div class="ma-muted" style="margin-top:8px;font-weight:400">' + esc(readPrefix) + '</div>' : '') +
        '<div class="tag">' + kindChip(reading.kind) +
        (reading.coverage !== 'reviewed' ? '<span class="ma-chip warn" style="margin-inline-start:6px">' + esc(UI.partial_ar || '') + '</span>' : '') + '</div>' +
      '</div>' +
      '<div class="ma-card" style="margin-top:12px"><div class="ma-kpi">' + kpis + '</div>' +
        '<div class="ma-muted" style="margin-top:8px">' + esc(CONTENT.scoring.no_average_ar) + '</div></div>' +

      '<div class="ma-card"><div class="ma-h3">دليل القراءة</div>' +
        '<div class="ma-muted">' + esc(CONTENT.scoring.coverage_trust_ar) + '</div>' +
        '<div style="margin-top:8px">' + evBtn + '</div></div>' +

      '<div class="ma-card"><div class="ma-h3">' + esc(CONTENT.reading.plan_vs_execution.title_ar) + '</div>' +
        '<div class="ma-muted">' + esc(CONTENT.reading.plan_vs_execution.scope_ar) + '</div>' +
        '<div class="ma-hypo">' + CONTENT.reading.plan_vs_execution.outcomes.map(function (o) {
          return '<button class="' + (state.hypothesis === o.id ? 'on' : '') + '" data-ma-act="read:hypo" data-id="' + esc(o.id) + '">' + esc(o.label_ar) + '</button>';
        }).join('') + '</div>' +
        '<details style="margin-top:8px"><summary class="ma-muted">إزاي تقرر؟</summary><ul class="ma-checks">' +
        CONTENT.reading.plan_vs_execution.check_ar.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></details></div>' +

      '<div class="ma-card"><div class="ma-h2">' + esc(CONTENT.decision.title_ar) + '</div>' +
        '<div class="ma-muted">' + esc(CONTENT.decision.rule_ar) + '</div>' +
        '<div class="ma-hypo" style="margin-top:8px">' +
          [['practice', 'تمرين في الحصة'], ['review', 'مراجعة لقطة'], ['maintain', 'خلّيه زي ما هو']].map(function (x) {
            return '<button class="' + (kind === x[0] ? 'on' : '') + '" data-ma-act="read:kind" data-id="' + x[0] + '">' + x[1] + '</button>';
          }).join('') + '</div>' +
        (kind === 'practice' ? drillCards : '') +
        '<div class="ma-field" style="margin-top:10px"><label>المهمة في الحصة</label>' +
          '<input data-ma-change="read:task" value="' + esc(state.taskText) + '" placeholder="مثال: افتح الزاوية قبل التمريرة"></div>' +
        '<div class="ma-field"><label>هتشوف النجاح إزاي؟</label>' +
          '<input data-ma-change="read:check" value="' + esc(state.successCheck) + '" placeholder="مثال: الاستلام ورا الخط بلمسة واحدة"></div>' +
        '<button class="ma-btn primary wide" data-ma-act="read:saveDecision">' + esc(CONTENT.decision.button_ar ? 'حفظ القرار' : 'حفظ القرار') + '</button>' +
        '<div class="ma-muted" style="margin-top:6px">' + esc(CONTENT.decision.recheck_ar) + '</div></div>' +

      '<div class="ma-grid2">' +
        '<button class="ma-btn" data-ma-act="nav:player">تقرير اللاعب</button>' +
        '<button class="ma-btn" data-ma-act="nav:team">ورقة المدير</button>' +
      '</div></div>';
  }

  function saveDecision() {
    var m = match();
    if (!m) return;
    var R = readingFor(m);
    var reading = R.reading;
    var ind = reading.indicatorId ? def(reading.indicatorId) : null;
    var score = reading.indicatorId ? R.scores[reading.indicatorId] : null;
    var kind = state.decisionKind || C.decisionKindFor(score, !!(ind && (ind.drills || []).length));
    var decision = {
      id: C.uuid(),
      matchId: m.id,
      indicatorId: reading.indicatorId,
      evidenceEventIds: state.evidenceClips && score ? (score.sampleEventIds || []).slice(0, 2) : [],
      kind: kind,
      drillId: kind === 'practice' ? state.drillId : null,
      taskText: state.taskText,
      successCheckText: state.successCheck,
      hypothesis: state.hypothesis,
      createdAt: C.nowMs()
    };
    var ok = commit(function (s) {
      s.decisions = s.decisions.filter(function (d) { return d.matchId !== m.id; });
      s.decisions.push(decision);
      s.matches.forEach(function (mm) { if (mm.id === m.id) { mm.status = 'saved'; mm.updatedAt = C.nowMs(); } });
    });
    if (ok) flash('اتحفظ', 'ok');
    rerender();
  }

  /* ---------- تقرير اللاعب ---------- */

  function evidenceRows(m) {
    var s = load();
    var events = {};
    s.events.forEach(function (e) { events[e.id] = e; });
    return s.observations.filter(function (o) {
      if (o.deletedAt) return false;
      var ev = events[o.eventId];
      return ev && ev.matchId === m.id && !ev.deletedAt;
    }).map(function (o) {
      var ev = events[o.eventId];
      return {
        observationId: o.id,
        result: o.result,
        clock: ev.elapsedSec === null ? 'بدون وقت' : C.clockLabel(ev.elapsedSec),
        label: indTitle(o.indicatorId),
        note: o.evidenceText || ev.note || '',
        eventId: ev.id
      };
    });
  }

  function evidenceSelect(rows, selected, field, filterResult) {
    var list = rows.filter(function (r) { return !filterResult || r.result === filterResult; });
    return '<select data-ma-change="' + field + '">' +
      '<option value="">اختار اللقطة</option>' +
      list.map(function (r) {
        var txt = r.clock + ' · ' + r.label + (r.note ? ' · ' + r.note : '');
        return '<option value="' + esc(r.observationId) + '"' + (selected === r.observationId ? ' selected' : '') + '>' + esc(txt) + '</option>';
      }).join('') + '</select>';
  }

  function playerPreview() {
    var p = state.player;
    var ready = p.name && p.strengthObs && p.improveObs && p.strengthText && p.improveText && p.task;
    if (!ready) return null;
    var rows = evidenceRows(match());
    function sit(id) {
      var r = rows.filter(function (x) { return x.observationId === id; })[0];
      return r ? 'دقيقة ' + r.clock : '';
    }
    return C.playerSentences(CONTENT.player_report.templates_ar, {
      strengthSituation: sit(p.strengthObs),
      strength: p.strengthText,
      improveSituation: sit(p.improveObs),
      improvement: p.improveText,
      exerciseSituation: 'الحصة الجاية',
      task: p.task
    });
  }

  /* أسماء لاعيبة المدرب من سجل اللاعبين على الجهاز — مش من الموسوعة */
  window.__maFillPlayers = function () {
    var dl = document.getElementById('maPlayerNames');
    if (!dl || dl.getAttribute('data-filled') === '1') return;
    var P = root.MDM_PLAYERS;
    if (!P || typeof P.dumpAll !== 'function') return;
    dl.setAttribute('data-filled', '1');
    try {
      Promise.resolve(P.dumpAll()).then(function (list) {
        (list || []).forEach(function (pl) {
          var nm = String((pl && (pl.name || pl.ar)) || '').trim();
          if (!nm) return;
          var o = document.createElement('option');
          o.value = nm;
          dl.appendChild(o);
        });
      });
    } catch (e) {}
  };

  function screenPlayer() {
    var m = match();
    if (!m) return screenHub();
    var s = load();
    var reports = s.playerReports.filter(function (r) { return r.matchId === m.id; });
    var rows = evidenceRows(m);
    var p = state.player;
    var sentences = playerPreview();

    var list = reports.length ? '<div class="ma-card"><div class="ma-h3">تقارير محفوظة</div>' + reports.map(function (r) {
      return '<div class="ma-mark"><span class="ma-grow"><b>' + esc(r.displayName) + '</b>' +
        '<span class="ma-muted" style="display:block">' + esc((r.sentences || []).join(' ')) + '</span></span></div>';
    }).join('') + '</div>' : '';

    return '<div class="ma-body">' +
      '<div class="ma-card flat"><div class="ma-muted">' + esc(CONTENT.player_report.guard_ar) + '</div></div>' +
      list +
      '<div class="ma-card"><div class="ma-h2">تقرير لاعب</div>' +
        '<div class="ma-field"><label>اسم اللاعب</label><input data-ma-change="player:name" list="maPlayerNames" autocomplete="off" onfocus="window.__maFillPlayers&&window.__maFillPlayers()" value="' + esc(p.name) + '" placeholder="اسم من سجل اللاعبين أو اسم تدخله"><datalist id="maPlayerNames"></datalist></div>' +
        '<div class="ma-field"><label>دليل القوة</label>' + evidenceSelect(rows, p.strengthObs, 'player:strengthObs', 'success') + '</div>' +
        '<div class="ma-field"><label>اللي عمله كويس (قوة)</label><input data-ma-change="player:strengthText" value="' + esc(p.strengthText) + '" placeholder="مثال: فتح جسمه قبل الاستلام"></div>' +
        '<div class="ma-field"><label>دليل التطوير</label>' + evidenceSelect(rows, p.improveObs, 'player:improveObs', 'failure') + '</div>' +
        '<div class="ma-field"><label>اللي محتاج يتطور</label><input data-ma-change="player:improveText" value="' + esc(p.improveText) + '" placeholder="مثال: يظهر في زاوية لزميله قبل التمريرة"></div>' +
        '<div class="ma-field"><label>مهمة الحصة</label><input data-ma-change="player:task" value="' + esc(p.task) + '" placeholder="مهمة واحدة تقدر تشوفها"></div>' +
        (sentences
          ? '<div class="ma-card flat"><div class="ma-h3">المعاينة · ٣ جمل</div>' +
            sentences.map(function (x, i) { return '<p style="margin:4px 0;font-size:15px">' + C.toAr(i + 1) + '. ' + esc(x) + '</p>'; }).join('') + '</div>' +
            '<button class="ma-btn primary wide" data-ma-act="player:save">حفظ تقرير اللاعب</button>'
          : '<div class="ma-muted">المعاينة بتظهر لما تربط دليلين وتكتب المهمة. مفيش تقرير من غير دليل.</div>') +
      '</div></div>';
  }

  function savePlayer() {
    var m = match();
    var p = state.player;
    var sentences = playerPreview();
    if (!m || !sentences) { flash('لازم تربط دليل قوة ودليل تطوير وتكتب المهمة', 'err'); rerender(); return; }
    var rows = evidenceRows(m);
    function row(id) { return rows.filter(function (x) { return x.observationId === id; })[0]; }
    var report = {
      id: C.uuid(),
      matchId: m.id,
      playerId: p.name,
      displayName: p.name,
      strengthObservationId: p.strengthObs,
      improveObservationId: p.improveObs,
      taskText: p.task,
      sentences: sentences,
      createdAt: C.nowMs()
    };
    var ok = commit(function (s) {
      s.playerReports = s.playerReports.filter(function (r) { return !(r.matchId === m.id && r.displayName === p.name); });
      s.playerReports.push(report);
    });
    if (ok) { flash('اتحفظ', 'ok'); state.player = { name: '', strengthObs: '', improveObs: '', strengthText: '', improveText: '', task: '' }; }
    rerender();
  }

  /* ---------- ورقة المدير ---------- */

  function shortReading(text) {
    var t = String(text || '');
    var a = t.indexOf('«'), b = t.lastIndexOf('»');
    if (a >= 0 && b > a + 1) return t.slice(a + 1, b);
    return t;
  }

  function coverageLine(m) {
    var ranges = (m.coveragePlan && m.coveragePlan.ranges) || [];
    if (!ranges.length) return 'الماتش كله';
    return ranges.map(function (r) {
      var p = m.periods.filter(function (x) { return x.id === r.periodId; })[0];
      return (p ? p.name : 'شوط') + ' · من ' + C.clockLabel(r.fromSec) + ' لـ ' + C.clockLabel(r.toSec);
    }).join(' · ');
  }

  function screenTeam() {
    var m = match();
    if (!m) return screenHub();
    var R = readingFor(m);
    var slots = C.teamSlots(m, R.scores, (CONTENT.team_report && CONTENT.team_report.numeric_slots) || 3);
    var anyPartial = m.focusIds.some(function (id) { return C.coverageState(load(), m.id, id).state !== 'reviewed'; });
    var decisionText = decisionLine(m, R.reading);

    return '<div class="ma-body">' +
      '<div class="ma-sheet">' +
        '<div class="ma-sheet-h"><div class="t">' + esc(CONTENT.team_report.header_ar) + '</div>' +
          '<div class="s">' + esc(m.title || 'بدون اسم') + ' · ' + esc(coverageLine(m)) + '</div></div>' +
        '<div class="ma-slots">' + slots.filter(function (s) { return !!s.indicatorId; }).map(function (s) {
          var d = s.indicatorId ? def(s.indicatorId) : null;
          return '<div class="ma-slot"><div class="v">' + esc(missingLabel(C.sampleLabel(s.successes, s.observed, UI))) + '</div>' +
            '<div class="k">' + esc(d ? d.title_ar : '—') + '</div>' +
            (s.hasSample && anyPartial ? '<div class="c">' + esc(UI.partial_ar || '') + '</div>' : '') + '</div>';
        }).join('') + '</div>' +
        '<div class="line"><b>القراءة</b><p>' + esc(shortReading(R.reading.text)) + '</p></div>' +
        '<div class="line"><b>القرار</b><p>' + esc(decisionText) + '</p></div>' +
        '<div class="ma-muted" style="margin-top:14px">' + esc(CONTENT.scoring.grade_disclaimer_ar) + '</div>' +
      '</div>' +
      '<div class="ma-noprint" style="margin-top:12px">' +
        '<button class="ma-btn primary wide" data-ma-act="team:print">اطبع ورقة المدير</button>' +
        '<div class="ma-muted" style="margin-top:6px">' + (decisionText.length > 240 ? 'القرار مش داخل في صفحة واحدة — قصّره قبل الطباعة.' : 'صفحة واحدة. من غير أسماء لاعيبة أو روابط فيديو.') + '</div>' +
      '</div></div>';
  }

  /* ---------- التمرين القديم ---------- */

  function legacyData(id) {
    try { return JSON.parse(root.localStorage.getItem(C.legacyKey(id)) || '{}') || {}; } catch (e) { return {}; }
  }

  function screenLegacy() {
    var id = state.legacyId || state.catalogMatchId;
    var d = legacyData(id);
    var cat = null;
    if (root.MDM_MATCH_LAB) (root.MDM_MATCH_LAB.matches || []).forEach(function (m) { if (m.id === id) cat = m; });
    function block(title, unit, kind, catItems) {
      var answers = d[kind] || [];
      var items = (catItems && catItems.length)
        ? catItems.map(function (t, i) { return { t: t, v: answers[i] || '' }; })
        : answers.map(function (v, i) { return { t: 'إجابة ' + C.toAr(i + 1), v: v || '' }; });
      if (!items.length) return '';
      return '<div class="ma-card"><div class="ma-h3">' + esc(title + ' · ' + C.toAr(items.length) + ' ' + unit) + '</div>' +
        items.map(function (x, i) {
          var done = (d.done || {})[i] ? ' ✓' : '';
          return '<div class="ma-mark"><span class="ma-grow">' + C.toAr(i + 1) + '. ' + esc(x.t) + done +
            (x.v ? '<span class="ma-muted" style="display:block">' + esc(x.v) + '</span>' : '') + '</span></div>';
        }).join('') + '</div>';
    }
    return '<div class="ma-body">' +
      '<div class="ma-card"><div class="ma-kicker">' + esc(UI.previous_ar || 'التمرين القديم') + '</div>' +
        '<div class="ma-h2">' + esc(cat ? cat.ar : 'تمرين قديم') + '</div>' +
        '<div class="ma-muted">' + esc(CONTENT.summary_ar) + ' — البيانات القديمة للقراءة بس، وما اتحولتش لأحداث أو درجات.</div></div>' +
      block('قبل الماتش', 'أسئلة', 'before', cat ? cat.before : null) +
      block('وانت بتتفرج', 'حاجات', 'during', cat ? cat.during : null) +
      block('بعد الماتش', 'استنتاجات', 'after', cat ? cat.after : null) +
      '<button class="ma-btn primary wide" data-ma-act="nav:plan">ابدأ تحليل جديد</button></div>';
  }

  /* ---------- الأكشن ---------- */

  function parseClock(text) {
    var t = C.toEn(String(text || '')).trim();
    if (!t) return null;
    var m = t.match(/^(\d{1,3}):(\d{1,2})$/);
    if (m) return (+m[1]) * 60 + (+m[2]);
    var n = Number(t);
    return isFinite(n) ? Math.max(0, Math.floor(n)) : null;
  }

  function findEvent(id) {
    var s = load();
    return s.events.filter(function (e) { return e.id === id; })[0] || null;
  }

  function act(name, ds) {
    var m = match();
    switch (name) {
      case 'nav:hub': state.screen = 'hub'; state.plan = null; break;
      case 'nav:plan': state.screen = m ? 'plan' : 'plan'; if (!state.plan) state.plan = blankPlan(state.catalogMatchId); break;
      case 'nav:live': state.screen = 'live'; break;
      case 'nav:review': state.screen = 'review'; break;
      case 'nav:read': state.screen = 'read'; break;
      case 'nav:player': state.screen = 'player'; break;
      case 'nav:team': state.screen = 'team'; break;

      case 'plan:new': state.plan = blankPlan(null); state.catalogMatchId = null; state.screen = 'plan'; break;
      case 'open:catalog': state.catalogMatchId = ds.id; state.plan = blankPlan(ds.id); state.screen = 'plan'; break;
      case 'open:match':
        state.matchId = ds.id;
        var mm = match();
        state.periodId = mm ? C.currentPeriod(mm).id : null;
        state.pending = {}; state.pendingCov = {}; state.drillId = null;
        state.screen = mm && (mm.status === 'saved' || mm.status === 'review') ? 'read' : 'live';
        break;
      case 'plan:focus': {
        var p = state.plan;
        var i = p.focusIds.indexOf(ds.id);
        if (i >= 0) p.focusIds.splice(i, 1);
        else if (p.focusIds.length < 3) p.focusIds.push(ds.id);
        else flash('٣ نقاط بالكتير — شيل واحدة الأول', 'err');
        break;
      }
      case 'plan:covMode': state.plan.coverage.mode = ds.val; break;
      case 'plan:rangeMode': state.plan.coverage.rangeMode = ds.val; break;
      case 'plan:start': startMatch(); return;

      case 'live:event': recordEvent(ds.type); return;
      case 'live:undo': undoLast(); return;
      case 'live:start': periodAction('start'); return;
      case 'live:pause': periodAction('pause'); return;
      case 'live:close': periodAction('close'); return;
      case 'live:period': state.periodId = ds.id; break;
      case 'live:next': {
        var nx = m.periods.filter(function (p2) { return p2.status !== 'closed'; })[0] || m.periods[m.periods.length - 1];
        state.periodId = nx.id;
        periodAction('start');
        return;
      }

      case 'review:toggle': state.openInd[ds.id] = !state.openInd[ds.id]; break;
      case 'review:more': state.openObs[ds.k] = !state.openObs[ds.k]; break;
      case 'review:state': {
        var key = ds.ev + '|' + ds.ind;
        state.pending[key] = { eventId: ds.ev, indicatorId: ds.ind, result: ds.val };
        break;
      }
      case 'review:cov': state.pendingCov[ds.ind] = ds.val; break;
      case 'review:addOpen': state.adding = ds.ind; break;
      case 'review:addCancel': state.adding = null; break;
      case 'review:addSave': {
        var ind = def(ds.ind);
        var elMin = document.getElementById('ma-add-min');
        var elTeam = document.getElementById('ma-add-team');
        var sec = parseClock(elMin ? elMin.value : '');
        var per = activePeriod(m);
        var ev = C.makeEvent({
          matchId: m.id, type: ind ? ind.event_type : 'middle', periodId: per ? per.id : null,
          elapsedSec: sec, timerMode: sec === null ? 'manual' : 'manual',
          team: elTeam ? elTeam.value : 'unknown'
        });
        ev.manual = true;
        if (commit(function (s) { s.events.push(ev); })) { state.adding = null; state.addMin = ''; }
        break;
      }
      case 'review:group': {
        var p3 = state.pending[ds.k];
        if (!p3) { flash('اختار حالة للعلامة الأول', 'err'); break; }
        if (p3.sequenceId) delete p3.sequenceId;
        else {
          var evId = ds.k.split('|')[0];
          var indId = ds.k.split('|')[1];
          var list = eventsFor(m, def(indId));
          var idx = list.map(function (e) { return e.id; }).indexOf(evId);
          var prev = idx > 0 ? list[idx - 1] : null;
          if (prev) p3.sequenceId = prev.id;
          else flash('مفيش علامة قبلها لنفس المؤشر', 'err');
        }
        break;
      }
      case 'review:del': {
        var dk = ds.ev + '|' + ds.ind;
        state.pending[dk] = { eventId: ds.ev, indicatorId: ds.ind, result: null };
        break;
      }
      case 'review:video': {
        var evv = findEvent(ds.ev);
        var mark = evv && evv.videoMark;
        if (mark && typeof opts.openVideo !== 'function' && seekVideo(mark.videoSec)) break;
        if (mark && typeof opts.openVideo === 'function') {
          try { opts.openVideo({ videoId: mark.videoId, videoSec: mark.videoSec, startSec: C.previewStartSec(mark.videoSec) }); break; } catch (e) {}
        }
        flash(CONTENT.video.status_ar.unlinked, 'err');
        break;
      }
      case 'review:save': saveReview(); return;

      case 'drill:open': openDrill(ds.id, ds.q); return;

      case 'read:evidence': state.evidenceClips = !state.evidenceClips; break;
      case 'read:hypo': state.hypothesis = ds.id; break;
      case 'read:kind': state.decisionKind = ds.id; break;
      case 'read:drill': state.drillId = ds.id; break;
      case 'read:saveDecision': saveDecision(); return;

      case 'player:save': savePlayer(); return;
      case 'team:print': try { root.print(); } catch (e) {} return;
      default: break;
    }
    rerender();
  }

  function change(name, el, ds) {
    var v = el.value;
    switch (name) {
      case 'plan:title': state.plan.title = v; return;
      case 'plan:age': state.plan.age = v; return;
      case 'plan:pitch': state.plan.pitchFormat = v; return;
      case 'plan:half': state.plan.halfMin = v; return;
      case 'plan:role': state.plan.role = v; return;
      case 'plan:note': state.plan.note = v; return;
      case 'plan:covPeriod': state.plan.coverage.periodIndex = Number(v) || 0; return;
      case 'plan:covFrom': state.plan.coverage.fromMin = v; return;
      case 'plan:covTo': state.plan.coverage.toMin = v; return;
      case 'live:videoUrl': {
        var _m2 = match();
        if (!_m2) return;
        commit(function (s) { s.matches.forEach(function (x) { if (x.id === _m2.id) x.videoUrl = v; }); });
        rerender(); return;
      }

      case 'review:clock': {
        var sec = parseClock(v);
        commit(function (s) {
          s.events.forEach(function (e) { if (e.id === ds.ev) { e.elapsedSec = sec; e.timerMode = 'manual'; } });
        });
        rerender(); return;
      }
      case 'review:team':
        commit(function (s) { s.events.forEach(function (e) { if (e.id === ds.ev) e.team = v; }); });
        rerender(); return;
      case 'review:note':
        commit(function (s) {
          s.events.forEach(function (e) { if (e.id === ds.ev) e.note = v; });
          s.observations.forEach(function (o) { if (o.eventId === ds.ev && o.indicatorId === ds.ind) o.evidenceText = v; });
        });
        return;

      case 'read:task': state.taskText = v; return;
      case 'read:check': state.successCheck = v; return;

      case 'player:name': state.player.name = v; return;
      case 'player:strengthObs': state.player.strengthObs = v; rerender(); return;
      case 'player:improveObs': state.player.improveObs = v; rerender(); return;
      case 'player:strengthText': state.player.strengthText = v; return;
      case 'player:improveText': state.player.improveText = v; return;
      case 'player:task': state.player.task = v; return;
      default: return;
    }
  }

  /* ---------- الرسم والربط ---------- */

  function safeBottom() {
    try {
      var t = document.getElementById('tabbar');
      if (!t) return 0;
      var r = t.getBoundingClientRect();
      return Math.round(r.height) || 76; // الشريط موجود بس لسه ما اتقاسش
    } catch (e) { return 0; }
  }

  function html() {
    var body;
    if (state.screen === 'plan') body = planScreen();
    else if (state.screen === 'live') body = screenLive();
    else if (state.screen === 'review') body = screenReview();
    else if (state.screen === 'read') body = screenRead();
    else if (state.screen === 'player') body = screenPlayer();
    else if (state.screen === 'team') body = screenTeam();
    else if (state.screen === 'legacy') body = screenLegacy();
    else body = screenHub();
    return '<div class="ma' + (theme === 'dark' ? '' : ' light') + '" data-ma-screen="' + esc(state.screen) + '" style="--ma-safe:' + safeBottom() + 'px">' +
      header() + steps() + body + toastHtml() + '</div>';
  }

  function rerender() {
    if (hostEl) hostEl.innerHTML = html();
    else if (root.MDM && typeof root.MDM.rerender === 'function') { try { root.MDM.rerender(); } catch (e) {} }
    else {
      var h = document.getElementById('mdm-ma-host');
      if (h) h.innerHTML = html();
    }
    if (state.screen === 'live') startTicker();
  }

  function onClick(e) {
    var t = e.target;
    while (t && t !== document && !(t.getAttribute && t.getAttribute('data-ma-act'))) t = t.parentNode;
    if (!t || t === document || !t.getAttribute) return;
    var name = t.getAttribute('data-ma-act');
    var ds = {};
    for (var i = 0; i < t.attributes.length; i++) {
      var a = t.attributes[i];
      if (a.name.indexOf('data-') === 0) ds[a.name.slice(5).replace(/-([a-z])/g, function (x, c) { return c.toUpperCase(); })] = a.value;
    }
    e.preventDefault();
    act(name, ds);
  }

  function onChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute || !t.getAttribute('data-ma-change')) return;
    var ds = {};
    for (var i = 0; i < t.attributes.length; i++) {
      var a = t.attributes[i];
      if (a.name.indexOf('data-') === 0) ds[a.name.slice(5).replace(/-([a-z])/g, function (x, c) { return c.toUpperCase(); })] = a.value;
    }
    change(t.getAttribute('data-ma-change'), t, ds);
  }

  var bound = false;
  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener('click', onClick, false);
    document.addEventListener('change', onChange, false);
  }

  var tickTimer = null;
  function startTicker() {
    if (tickTimer) return;
    tickTimer = setInterval(function () {
      if (state.screen !== 'live' || !hostEl) return;
      var m = match();
      var p = m ? activePeriod(m) : null;
      if (!p) return;
      var el = C.periodElapsedSec(p);
      var v = document.getElementById('ma-clock-v');
      var mi = document.getElementById('ma-clock-m');
      var pn = document.getElementById('ma-period-name');
      if (v) v.textContent = C.clockLabel(el);
      if (mi) mi.textContent = 'دقيقة الماتش ' + C.toAr(C.matchMinute(p, el));
      if (pn) pn.textContent = p.name;
    }, 1000);
  }

  function mount(el, o) {
    hostEl = el;
    if (o) for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) opts[k] = o[k];
    bind();
    el.innerHTML = html();
    if (state.screen === 'live') startTicker();
  }

  function openMatchLab(id) {
    state.catalogMatchId = id || null;
    state.plan = blankPlan(id || null);
    state.screen = 'plan';
    if (!hostEl && root.MDM && typeof root.MDM.rerender === 'function') { try { root.MDM.rerender(); } catch (e) {} }
    else rerender();
    return html();
  }

  root.MDM_MATCH_ANALYSIS = {
    version: CONTENT.content_version || '1.0.0',
    contentVersion: CONTENT.content_version || '1.0.0',
    html: html,
    render: html,
    mount: mount,
    bind: bind,
    open: function (screen, o) {
      if (o) for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) opts[k] = o[k];
      if (screen) state.screen = screen;
      rerender();
    },
    openMatchLab: openMatchLab,
    openLegacy: function (id) { state.legacyId = id; state.screen = 'legacy'; rerender(); },
    matchLab: function (id) {
      if (id && (state.catalogMatchId !== id || !state.plan)) { state.catalogMatchId = id; state.plan = blankPlan(id); }
      return html();
    },
    mlabLoad: legacyData,
    setExerciseResolver: function (fn) { opts.drillResolver = fn; },
    setVideoHooks: function (o) { if (o) for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) opts[k] = o[k]; },
    setRosterResolver: function (fn) { opts.roster = fn; },
    setTheme: function (t) { theme = (t === 'dark' ? 'dark' : 'light'); rerender(); return theme; },
    store: { key: C.STORE_KEY, load: load, legacyKey: C.legacyKey },
    core: C,
    content: CONTENT,
    state: state,
    screen: function () { return state.screen; }
  };
})(typeof window !== 'undefined' ? window : this);
