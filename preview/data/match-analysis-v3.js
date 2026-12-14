/* مِضمار — تحليل الماتش: الرصد اللحظي الموصول بالمراجعة · عداد الأشواط بمقاطع · علامة الفيديو.
   أوفلاين بالكامل. */
(function () {
  var D = window.MDM_MATCH_ANALYSIS_V1 || null;
  if (!D) return;
  var A = window.MDM_MA || (window.MDM_MA = {});
  var KEY = 'mdm_match_analysis_v1';
  function st() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function put(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function mmss(s) { s = Math.max(0, Math.floor(+s || 0)); var m = Math.floor(s / 60), r = s % 60; return ar(m) + ':' + (r < 10 ? '٠' : '') + ar(r); }
  function host() {
    var el = document.getElementById('maHost');
    if (!el) { el = document.createElement('div'); el.id = 'maHost'; el.setAttribute('dir', 'rtl');
      el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#F6F0E4;overflow:auto;padding:14px 12px 96px;font-family:inherit';
      document.body.appendChild(el); }
    try { if (A.ma4fix) A.ma4fix(); } catch (e) { }
    return el;
  }
  function getMatch(id) { var s = st(); var m = null; (s.matches || []).forEach(function (x) { if (x.id === id) m = x; }); return m; }
  function saveMatch(m) { var s = st(); s.matches = s.matches || []; var done = false;
    s.matches = s.matches.map(function (x) { if (x.id === m.id) { done = true; return m; } return x; });
    if (!done) s.matches.unshift(m); put(s); }

  /* ---------- عداد الشوط: مقاطع، مش ساعة الجهاز ---------- */
  function elapsedOf(period) {
    var t = 0;
    (period.segments || []).forEach(function (g) {
      var end = g.endedAtMs || Date.now();
      t += Math.max(0, Math.floor((end - g.startedAtMs) / 1000));
    });
    return t;
  }
  function startPeriod(m, periodId) {
    var p = null; (m.periods || []).forEach(function (x) { if (x.id === periodId) p = x; });
    if (!p) return;
    p.segments = p.segments || [];
    var last = p.segments[p.segments.length - 1];
    if (last && !last.endedAtMs) return;
    p.segments.push({ elapsedAtStartSec: elapsedOf(p), startedAtMs: Date.now() });
    p.status = 'live';
    saveMatch(m);
  }
  function stopPeriod(m, periodId) {
    var p = null; (m.periods || []).forEach(function (x) { if (x.id === periodId) p = x; });
    if (!p) return;
    var last = (p.segments || [])[p.segments.length - 1];
    if (last && !last.endedAtMs) { last.endedAtMs = Date.now(); }
    p.status = 'closed';
    saveMatch(m);
  }
  A.elapsedOf = elapsedOf;

  /* ---------- علامة الفيديو من مرساة الشوط ---------- */
  function videoFromAnchor(anchor, elapsedSec) {
    if (!anchor || anchor.videoSec == null || anchor.matchElapsedSec == null) return null;
    var v = +anchor.videoSec + (+elapsedSec - +anchor.matchElapsedSec);
    return v < 0 ? null : v;
  }
  A.videoFromAnchor = videoFromAnchor;

  /* ---------- ماتش جديد ---------- */
  A.ma3new = function () {
    var h = '<div style="font-weight:800;font-size:18px;margin-bottom:10px">ماتش جديد</div>';
    h += '<div style="color:#6B5B45;margin-bottom:10px">اختار مؤشر أساسي واحد، ونقطتين بالكتير.</div>';
    h += '<div id="maFocus">';
    (D.phases || []).forEach(function (p) {
      h += '<div style="font-weight:800;margin:10px 0 4px">' + esc(p.title_ar) + '</div>';
      (p.indicators || []).forEach(function (i) {
        h += '<button data-ind="' + esc(i.id) + '" onclick="MDM_MA.ma3pick(this)" style="display:block;width:100%;text-align:right;margin-bottom:6px;padding:12px;border:1px solid #D9CBB2;border-radius:12px;background:#FBF7EE;font-weight:700">' + esc(i.title_ar) + '</button>';
      });
    });
    h += '</div>';
    h += '<button onclick="MDM_MA.ma3start()" style="width:100%;margin-top:12px;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800;font-size:17px">ابدأ الرصد</button>';
    host().innerHTML = h;
    window.__maPicked = [];
  };
  A.ma3pick = function (btn) {
    var id = btn.getAttribute('data-ind');
    var list = window.__maPicked || (window.__maPicked = []);
    var at = list.indexOf(id);
    if (at >= 0) { list.splice(at, 1); btn.style.background = '#FBF7EE'; btn.style.borderColor = '#D9CBB2'; }
    else { if (list.length >= 3) { alert('نقطتين زيادة بالكتير مع الأساسية'); return; } list.push(id); btn.style.background = '#FDEBDC'; btn.style.borderColor = '#F07827'; }
  };
  A.ma3start = function () {
    var picked = window.__maPicked || [];
    if (!picked.length) { alert('اختار مؤشر أساسي واحد على الأقل'); return; }
    var m = { id: 'm-' + Date.now(), schemaVersion: 1, contentVersion: D.content_version || '',
      title: 'ماتش ' + new Date().toLocaleDateString('ar-EG'), focusIds: picked.slice(), events: [],
      periods: [{ id: 'p1', order: 1, name: 'الشوط الأول', segments: [], status: 'idle' },
                { id: 'p2', order: 2, name: 'الشوط التاني', segments: [], status: 'idle' }],
      coveragePlan: { mode: 'touchline', ranges: [] }, status: 'live', createdAt: Date.now() };
    saveMatch(m);
    A.ma3live(m.id);
  };

  /* ---------- الرصد: دوسة = سطر محفوظ فورًا ---------- */
  A.ma3live = function (matchId) {
    var m = getMatch(matchId);
    if (!m) return;
    var p = (m.periods || [])[0];
    var running = !!(p.segments && p.segments.length && !p.segments[p.segments.length - 1].endedAtMs);
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
      '<button onclick="MDM_MA.ma2home()" style="border:0;background:#FBF7EE;border-radius:12px;padding:8px 12px;font-weight:800">‹ خروج</button>' +
      '<div style="font-weight:800;font-size:18px">رصد الماتش</div></div>';
    h += '<div style="background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:12px;margin-bottom:10px;display:flex;align-items:center;gap:10px">' +
      '<div style="font-weight:800;font-size:22px" id="maClock">' + mmss(elapsedOf(p)) + '</div>' +
      '<div style="color:#6B5B45">' + esc(p.name) + '</div>' +
      '<button onclick="MDM_MA.ma3toggle(\'' + m.id + '\',\'' + p.id + '\')" style="margin-inline-start:auto;border:0;border-radius:12px;padding:10px 14px;font-weight:800;background:' + (running ? '#8A4A12' : '#F07827') + ';color:#fff">' + (running ? 'اقفل الشوط' : 'ابدأ الشوط') + '</button></div>';
    var last = m.events.length ? m.events[m.events.length - 1] : null;
    if (last) h += '<div style="color:#6B5B45;margin-bottom:8px">آخر علامة: ' + esc((D.live.events || []).filter(function (e) { return e.id === last.type; }).map(function (e) { return e.label_ar; })[0] || last.type) + ' · ' + mmss(last.elapsedSec) + ' <button onclick="MDM_MA.ma3undo(\'' + m.id + '\')" style="border:0;background:#FBF7EE;border-radius:10px;padding:4px 10px;font-weight:800">تراجع</button></div>';
    (D.live.events || []).forEach(function (e) {
      var primary = (e.indicator_ids || []).some(function (i) { return (m.focusIds || []).indexOf(i) >= 0; });
      h += '<button onclick="MDM_MA.ma3tap(\'' + m.id + '\',\'' + esc(e.id) + '\')" style="display:block;width:100%;text-align:right;margin-bottom:8px;padding:' + (primary ? '18px' : '13px') + ';border:1px solid ' + (primary ? '#F07827' : '#D9CBB2') + ';border-radius:14px;background:' + (primary ? '#FDEBDC' : '#FBF7EE') + ';font-weight:' + (primary ? '800' : '700') + ';font-size:' + (primary ? '17px' : '15px') + '">' + esc(e.label_ar) + '</button>';
    });
    h += '<button onclick="MDM_MA.ma2review(\'' + m.id + '\')" style="width:100%;margin-top:10px;padding:14px;border:0;border-radius:14px;background:#3E3A34;color:#fff;font-weight:800;font-size:17px">خلّصت الرصد · راجع</button>';
    if (A.ma4summary) h += A.ma4summary(m.id);
    host().innerHTML = h;
    try { if (window.__maTick) clearInterval(window.__maTick); } catch (e) { }
    window.__maTick = setInterval(function () {
      var el = document.getElementById('maClock');
      if (!el) { clearInterval(window.__maTick); return; }
      var mm = getMatch(matchId); if (!mm) return;
      var pp = (mm.periods || [])[0];
      el.textContent = mmss(elapsedOf(pp));
    }, 1000);
  };
  A.ma3toggle = function (matchId, periodId) {
    var m = getMatch(matchId); if (!m) return;
    var p = null; (m.periods || []).forEach(function (x) { if (x.id === periodId) p = x; });
    var running = !!(p.segments && p.segments.length && !p.segments[p.segments.length - 1].endedAtMs);
    if (running) stopPeriod(m, periodId); else startPeriod(m, periodId);
    A.ma3live(matchId);
  };
  A.ma3tap = function (matchId, type) {
    var m = getMatch(matchId); if (!m) return;
    var p = (m.periods || [])[0];
    var ev = (D.live.events || []).filter(function (e) { return e.id === type; })[0] || {};
    var videoSec = null;
    try { var v = document.querySelector('#maHost video, video'); if (v && v.currentTime > 0) videoSec = Math.floor(v.currentTime); } catch (e) { }
    var rec = { id: 'ev-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5), matchId: matchId, type: type,
      periodId: p.id, elapsedSec: elapsedOf(p), capturedAtMs: Date.now(), timerMode: 'live',
      team: ev.default_team || 'unknown', focusHintId: ((ev.indicator_ids || [])[0] || null),
      videoMark: videoSec == null ? null : { videoSec: videoSec, status: 'exact' } };
    m.events.push(rec);
    m.status = 'live';
    saveMatch(m);
    A.ma3live(matchId);
  };
  A.ma3undo = function (matchId) {
    var m = getMatch(matchId); if (!m || !m.events.length) return;
    var last = m.events.pop();
    var s = st();
    s.obs = (s.obs || []).filter(function (o) { return !(o.match_id === matchId && o.event_id === last.id); });
    put(s); saveMatch(m);
    A.ma3live(matchId);
  };
})();
