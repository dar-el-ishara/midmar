/* مِضمار — مكتبة مدرب الظل: ٧٠ جلسة، كل بلوك بيتشغل بصوته المسجّل. */
(function () {
  var SS = window.MIDMAR_SESSIONS || [];
  var MAP = window.MDM_SHADOW_MAP || {};
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function byId(id) { for (var i = 0; i < SS.length; i++) if (SS[i].id === id) return SS[i]; return null; }
  function groups() {
    var g = {}, order = [];
    SS.forEach(function (s) { var k = s.age_group || '—'; if (!g[k]) { g[k] = []; order.push(k); } g[k].push(s); });
    return order.map(function (k) { return { name: k, list: g[k] }; });
  }
  function voiceCount() { return Object.keys(MAP).length; }
  function list() {
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button><h1>مدرب الظل</h1>';
    h += '<div class="muted" style="line-height:1.95">' + ar(SS.length) + ' جلسة، و' + ar(voiceCount()) + ' منها بصوت مسجّل. تفتح الجلسة وتشغّل البلوك بصوته قبل ما تقوله للاعيبة.</div>';
    groups().forEach(function (g) {
      h += '<div class="section-title"><h2>' + esc(g.name) + ' · ' + ar(g.list.length) + '</h2></div>';
      g.list.forEach(function (s) {
        var m = MAP[s.id] || {}, nb = Object.keys(m.blocks || {}).length;
        h += '<div class="card" style="margin:8px 0;cursor:pointer" onclick="MDM_SHADOWLIB.open(\'' + esc(s.id) + '\')">' +
          '<div style="font-weight:700">' + esc(s.title) + '</div>' +
          '<div class="muted" style="margin-top:4px;line-height:1.85">' + esc(s.phase || '') + ' · ' + ar(s.total_minutes || 0) + ' دقيقة · ' + ar((s.parts || []).length) + ' بلوك' + (m.pre ? ' · صوت ✓' : ' · مفيش صوت') + '</div></div>';
      });
    });
    return h;
  }
  function detail(id) {
    var s = byId(id);
    if (!s) return '<button class="back" onclick="MDM_SHADOWLIB.back()">→ مدرب الظل</button><h1>الجلسة مش موجودة</h1>';
    var m = MAP[s.id] || {}, blocks = m.blocks || {};
    var h = '<button class="back" onclick="MDM_SHADOWLIB.back()">→ مدرب الظل</button><h1>' + esc(s.title) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + esc(s.age_group || '') + ' · ' + esc(s.phase || '') + ' · ' + ar(s.total_minutes || 0) + ' دقيقة · أسبوع ' + ar(s.week || 0) + '</div>';
    if (s.objective) h += '<div class="card" style="margin-top:10px"><div class="ttl">هدف الجلسة</div><div style="line-height:1.95;margin-top:6px">' + esc(s.objective) + '</div></div>';
    /* ٦٠ ثانية قبل الحصة: ملخص مكتوب + الصوت المسجّل بتاعه */
    var SEC = window.MDM_SHADOW_SEC || {};
    var clips = [];
    if (m.pre) clips.push(m.pre);
    (s.parts || []).forEach(function (p, i) { var c = (m.blocks || {})[String(i + 1)]; if (c) clips.push(c); });
    var tot = clips.reduce(function (a, c) { return a + (SEC[c] || 0); }, 0);
    var cue = '';
    (s.parts || []).forEach(function (p) { if (!cue && p && p.desc) cue = p.desc; });
    h += '<div class="card" style="margin-top:12px;border-color:var(--accent)">' +
      '<div class="ttl">٦٠ ثانية قبل الحصة</div>' +
      '<div style="line-height:1.95;margin-top:6px">' + esc(s.objective || '') + '</div>' +
      '<div class="muted" style="margin-top:6px;line-height:1.9">' + (s.parts || []).map(function (p, i) { return ar(i + 1) + '. ' + esc(p.name || '') + ' ' + ar(p.minutes || 0) + 'د'; }).join(' · ') + '</div>' +
      (cue ? '<div class="muted" style="margin-top:6px;line-height:1.9">أول حاجة تركز عليها: ' + esc(cue) + '</div>' : '') +
      '<div class="muted" style="margin-top:6px">صوت مسجّل: ' + ar(Math.round(tot)) + ' ثانية</div>' +
      (clips.length ? '<button class="mpBtn" style="margin-top:8px" onclick="MDM_SHADOWLIB.playAll(\'' + esc(s.id) + '\')">اسمع الستين ثانية</button>' : '') +
      '</div>';
    h += '<div class="row" style="margin:10px 0"><button class="mpBtn" onclick="MDM_SHADOWLIB.playAll(\'' + esc(s.id) + '\')">شغّل الجلسة كلها بالصوت</button>' +
      (m.pre ? '<button class="mpBtn" style="margin-inline-start:8px" onclick="MDM_SHADOWLIB.play(\'' + esc(m.pre) + '\')">مقدمة الجلسة</button>' : '') + '</div>';
    (s.parts || []).forEach(function (p, i) {
      var clip = blocks[String(i + 1)] || '';
      h += '<div class="card" style="margin:8px 0"><div style="font-weight:700">' + ar(i + 1) + '. ' + esc(p.name || '') + ' · ' + ar(p.minutes || 0) + ' دقيقة</div>' +
        (p.desc ? '<div class="muted" style="margin-top:4px;line-height:1.9">' + esc(p.desc) + '</div>' : '') +
        (clip ? '<button class="mpBtn" style="margin-top:8px" onclick="MDM_SHADOWLIB.play(\'' + esc(clip) + '\')">شغّل البلوك</button>' : '<div class="muted" style="margin-top:6px">مفيش صوت مسجّل للبلوك ده.</div>') + '</div>';
    });
    return h;
  }
  var seqTimer = null;
  function stopAll() { try { if (window.MDM_VOICE) MDM_VOICE.stop(); } catch (e) {} if (seqTimer) { clearTimeout(seqTimer); seqTimer = null; } }
  function play(clip) {
    stopAll();
    try { if (window.MDM_VOICE) MDM_VOICE.play('shadow', clip, ''); } catch (e) {}
  }
  function playAll(sid) {
    var s = byId(sid); if (!s) return;
    var m = MAP[sid] || {}, blocks = m.blocks || {};
    var q = [];
    if (m.pre) q.push(m.pre);
    (s.parts || []).forEach(function (p, i) { var c = blocks[String(i + 1)]; if (c) q.push(c); });
    stopAll();
    var i = 0;
    function next() {
      if (i >= q.length) { seqTimer = null; return; }
      var clip = q[i++];
      var el = null;
      try { el = new Audio('audio/shadow/' + clip + '.ogg'); el.play(); } catch (e) {}
      var wait = 3000;
      if (el) { el.onended = function () { next(); }; el.onerror = function () { next(); }; wait = 8000; }
      seqTimer = setTimeout(function () { if (seqTimer) next(); }, wait);
    }
    next();
  }
  window.MDM_SHADOWLIB = {
    view: list, detail: detail, open: function (id) { try { state.route = { n: 'shadowlibSess', id: id }; render(); window.scrollTo(0, 0); } catch (e) {} },
    back: function () { try { state.route = { n: 'shadowlib' }; render(); window.scrollTo(0, 0); } catch (e) {} },
    play: play, playAll: playAll, stop: stopAll,
    count: function () { return SS.length; },
    voiced: voiceCount
  };
})();
