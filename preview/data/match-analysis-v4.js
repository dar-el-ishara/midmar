/* مِضمار — تحليل الماتش: تغطية المؤشر · تقرير لاعب مربوط · طباعة نضيفة · ملخص الرصد. */
(function () {
  var D = window.MDM_MATCH_ANALYSIS_V1 || null;
  if (!D) return;
  var A = window.MDM_MA || (window.MDM_MA = {});
  var KEY = 'mdm_match_analysis_v1';
  function st() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function put(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function host() { var el = document.getElementById('maHost'); if (el) return el; el = document.createElement('div');
    el.id = 'maHost'; el.setAttribute('dir', 'rtl');
    el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#F6F0E4;overflow:auto;padding:14px 12px 96px;font-family:inherit';
    document.body.appendChild(el); return el; }
  function match(id) { var s = st(), m = null; (s.matches || []).forEach(function (x) { if (x.id === id) m = x; }); return m; }
  function saveMatch(m) { var s = st(); s.matches = (s.matches || []).map(function (x) { return x.id === m.id ? m : x; }); put(s); }

  /* ---------- ١) تغطية كل مؤشر: reviewed / partial / none ---------- */
  A.coverageOf = function (matchId, indicatorId) {
    var s = st(), c = null;
    (s.coverage || []).forEach(function (x) { if (x.match_id === matchId && x.indicator_id === indicatorId) c = x.state; });
    return c || 'none';
  };
  A.setCoverage = function (matchId, indicatorId, state) {
    var s = st(); s.coverage = s.coverage || [];
    var found = null;
    s.coverage.forEach(function (x) { if (x.match_id === matchId && x.indicator_id === indicatorId) found = x; });
    if (found) found.state = state; else s.coverage.push({ match_id: matchId, indicator_id: indicatorId, state: state });
    put(s);
    if (A.ma2review) A.ma2review(matchId);
  };
  A.coverageLabel = function (state) {
    return state === 'reviewed' ? 'اتقاس كله' : (state === 'partial' ? 'جزء منه' : 'ما اتقاسش');
  };

  /* ---------- ٤) ملخص صغير تحت أزرار الرصد ---------- */
  A.ma4summary = function (matchId) {
    var m = match(matchId); if (!m) return '';
    var p = (m.periods || [])[0] || {};
    var focus = (m.focusIds || [])[0] || '';
    var name = '';
    (D.phases || []).forEach(function (ph) { (ph.indicators || []).forEach(function (i) { if (i.id === focus) name = i.title_ar; }); });
    return '<div class="maNoPrint" style="margin-top:14px;background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:12px;display:flex;gap:14px;font-size:14px;color:#6B5B45">' +
      '<div>الشوط: <b style="color:#3E3A34">' + esc(p.name || '—') + '</b></div>' +
      '<div>العلامات: <b style="color:#3E3A34">' + ar((m.events || []).length) + '</b></div>' +
      '<div>الأساسي: <b style="color:#3E3A34">' + esc(name || '—') + '</b></div></div>';
  };

  /* ---------- ٢) سجل اللاعبين ---------- */
  function roster() {
    var out = [];
    try {
      var db = window.MDM_DB_PLAYERS;
      if (Array.isArray(db)) out = db.map(function (p) { return { id: p.id || p.name, name: p.name || p.name_ar || '' }; });
      else if (db && Array.isArray(db.players)) out = db.players.map(function (p) { return { id: p.id || p.name, name: p.name || p.name_ar || '' }; });
    } catch (e) { }
    return out.filter(function (p) { return p.name; });
  }
  A.ma4roster = roster;

  A.ma4setPlayer = function (matchId, pid, pname) {
    var m = match(matchId); if (!m) return;
    m.playerId = pid || null; m.playerName = pname || '';
    saveMatch(m);
    if (A.ma2player) A.ma2player();
  };

  /* ---------- ٣) طباعة نضيفة ---------- */
  A.ma4printCss = function () {
    if (document.getElementById('maPrintCss')) return;
    var css = document.createElement('style'); css.id = 'maPrintCss';
    css.textContent = '@media print{body>*{visibility:hidden!important}#maHost,#maHost *{visibility:visible!important}' +
      '#maHost{position:absolute!important;inset:0!important;padding:0!important;background:#fff!important}' +
      '.maNoPrint,.maNoPrint *{display:none!important}}';
    document.head.appendChild(css);
  };
  A.ma4print = function () { A.ma4printCss(); try { window.print(); } catch (e) { } };

  /* الشاشة تغطي فوتر التطبيق بالكامل */
  A.ma4fix = function () {
    if (!document.getElementById('maOverlayCss')) {
      var css = document.createElement('style'); css.id = 'maOverlayCss';
      css.textContent = '#maHost{z-index:2147483000!important;box-shadow:0 0 0 100vmax #F6F0E4}';
      document.head.appendChild(css);
    }
  };

  /* سجل تقارير اللاعبين اللي اتكتبوا في الماتش */
  A.ma4saveReport = function (matchId, sentences) {
    var m = match(matchId); if (!m) return;
    if (!m.playerName) return;
    m.reports = m.reports || [];
    m.reports.push({ playerId: m.playerId || null, playerName: m.playerName, sentences: sentences.slice(0, 3), at: Date.now() });
    saveMatch(m);
  };
  A.ma4reports = function (matchId) { var m = match(matchId); return (m && m.reports) || []; };
  A.ma4nextPlayer = function (matchId) {
    var m = match(matchId); if (!m) return;
    m.playerId = null; m.playerName = '';
    saveMatch(m);
    if (A.ma2player) A.ma2player();
  };

  A.ma4version = '4';
})();
