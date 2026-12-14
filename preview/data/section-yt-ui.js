/* مِضمار — فيديو يوتيوب حقيقي تحت الدرس، جنب الفيديو المولّد. */
(function () {
  var Y = window.MDM_SECTION_YT || null;
  if (!Y) return;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function keysOf() { return Object.keys(Y); }
  function entryFor(center, section) {
    if (!section) return null;
    if (center && Y[center + '|' + section]) return Y[center + '|' + section];
    var k = keysOf();
    for (var i = 0; i < k.length; i++) { if (k[i].slice(k[i].indexOf('|') + 1) === section) return Y[k[i]]; }
    return null;
  }
  function entryForLesson(l) {
    if (!l) return null;
    return entryFor(l.center, l.subjAr) || entryFor(null, l.subjAr) || entryFor(l.center, l.ch) || entryFor(null, l.ch);
  }
  function isAnalysis(e) {
    if (!e) return false;
    if (e.analysis === true) return true;
    var ch = String(e.channel || '');
    return /Tactics|Made Simple|تحليل/.test(ch);
  }
  window.MDM_ytBlock = function (lessonId) {
    try {
      var L = null;
      var C = (window.LIB && window.LIB.centers) || {};
      Object.keys(C).forEach(function (cid) {
        ((C[cid] || {}).lessons || []).forEach(function (l) { if (l && l.id === lessonId) L = { center: cid, ch: l.ch, subjAr: l.subjAr }; });
      });
      if (!L) return '';
      var sec = String(L.subjAr || L.ch || '');
      if (!sec) return '';
      var e = entryForLesson(L);
      if (!e || !e.video_id) return '';
      var h = '<div class="secYt" style="margin-top:14px;background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:12px">' +
        '<div style="font-weight:800;margin-bottom:2px">فيديو يوتيوب · ' + esc(sec) + '</div>' +
        '<div style="color:#6B5B45;font-size:13px;margin-bottom:8px">' + esc(e.title || '') + ' · ' + esc(e.channel || '') + (e.dur ? (' · ' + esc(e.dur)) : '') + '</div>';
      h += '<div style="line-height:1.9">' + esc(e.ar_what || '') + '</div>';
      if (e.ar_benefit) h += '<div style="line-height:1.9;margin-top:6px">' + esc(e.ar_benefit) + '</div>';
      if (isAnalysis(e)) h += '<div style="color:#8A4A12;font-size:13px;margin-top:8px">قناة تحليل متخصصة — مش مرجع أكاديمي.</div>';
      h += '<a href="' + esc(e.url || ('https://www.youtube.com/watch?v=' + e.video_id)) + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:10px;padding:11px 14px;border-radius:12px;background:#F07827;color:#fff;font-weight:800;text-decoration:none">افتح على يوتيوب</a>';
      h += '</div>';
      return h;
    } catch (x) { return ''; }
  };
  /* عدّ الأقسام اللي ليها فيديو يوتيوب فعليًا من الشاشة */
  window.MDM_ytCount = function () {
    var C = (window.LIB && window.LIB.centers) || {}, n = 0, seen = {};
    Object.keys(C).forEach(function (cid) {
      ((C[cid] || {}).lessons || []).forEach(function (l) {
        if (!l) return;
        var k = cid + '|' + (l.subjAr || l.ch || '');
        if (seen[k]) return;
        if (window.MDM_ytBlock(l.id)) { seen[k] = 1; n++; }
      });
    });
    return n;
  };
})();
