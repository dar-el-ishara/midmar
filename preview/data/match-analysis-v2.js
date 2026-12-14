/* مِضمار — تحليل الماتش (المراحل ٢–٤): رصد لحظي · مراجعة ودرجة · قراءة وقرار · تقارير.
   أوفلاين بالكامل. المحتوى من window.MDM_MATCH_ANALYSIS_V1. التخزين على الجهاز. */
(function () {
  var D = window.MDM_MATCH_ANALYSIS_V1 || null;
  if (!D) return;
  var A = window.MDM_MA || (window.MDM_MA = {});
  var KEY = 'mdm_match_analysis_v1';
  var MAXS = (D.scoring && D.scoring.max_sample) || 4;

  function st() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function stSave(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function mmss(t) { t = Math.max(0, Math.floor(+t || 0)); var m2 = Math.floor(t / 60), r2 = t % 60; return ar(m2) + ':' + (r2 < 10 ? '٠' : '') + ar(r2); }
  function ind(id) { var out = null; (D.phases || []).forEach(function (p) { (p.indicators || []).forEach(function (x) { if (x.id === id) out = x; }); }); return out; }
  function host() {
    var el = document.getElementById('maHost');
    if (!el) { el = document.createElement('div'); el.id = 'maHost'; el.setAttribute('dir', 'rtl');
      el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#F6F0E4;overflow:auto;padding:14px 12px 96px;font-family:inherit';
      document.body.appendChild(el); }
    try { if (A.ma4fix) A.ma4fix(); } catch (e) { }
    return el;
  }

  /* ---------- الحسبة: أول ٤ فرص صالحة، الدرجة = نجاحات + ١ ---------- */
  function scoreObs(obs, indicatorId) {
    var list = (obs || []).filter(function (o) { return o && o.indicator_id === indicatorId; });
    list.sort(function (a, b) {
      var ea = (a.elapsed_sec == null ? 1e9 : +a.elapsed_sec), eb = (b.elapsed_sec == null ? 1e9 : +b.elapsed_sec);
      if (ea !== eb) return ea - eb;
      return (+a.observed_order || 0) - (+b.observed_order || 0);
    });
    var seenEv = {}, seenSeq = {}, valid = [], unknown = 0, excluded = 0, dup = 0;
    list.forEach(function (o) {
      if (seenEv[o.event_id]) { dup++; return; }
      seenEv[o.event_id] = 1;
      if (o.result === 'unknown') { unknown++; return; }
      if (o.result === 'excluded') { excluded++; return; }
      var key = o.sequence_id || o.event_id;
      if (seenSeq[key]) { dup++; return; }
      seenSeq[key] = 1;
      valid.push(o.result);
    });
    var first = valid.slice(0, MAXS);
    var succ = first.filter(function (r) { return r === 'success'; }).length;
    var k = first.length;
    var grade = (k >= MAXS) ? succ + 1 : null;
    var label = (k >= MAXS) ? (ar(succ) + ' من ٤') : (k > 0 ? (ar(succ) + ' من ' + ar(k)) : 'مفيش فرصة واضحة');
    return { k: k, successes: succ, grade: grade, unknown: unknown, excluded: excluded, duplicates: dup, label: label };
  }
  A.scoreObs = scoreObs;

  /* ---------- القراءة: أول درجة ١ أو ٢ بالترتيب الأصلي ---------- */
  function readPriority(obs, focusIds) {
    var rows = (focusIds || []).map(function (id) { return { id: id, s: scoreObs(obs, id) }; });
    var low = null;
    rows.forEach(function (r) { if (!low && r.s.grade && r.s.grade <= 2) low = r; });
    if (low) return { kind: 'low', row: low, rows: rows };
    var base = rows[0] || null;
    if (base && base.s.grade) return { kind: 'base', row: base, rows: rows };
    return { kind: 'none', row: null, rows: rows };
  }
  A.readPriority = readPriority;

  function readSentence(obs, focusIds) {
    var R = readPriority(obs, focusIds);
    if (R.kind === 'none') return 'اللي اتشاف لحد دلوقتي قليل. راجع فرصة أو اتنين كمان قبل ما تغيّر أي حاجة.';
    var i = ind(R.row.id) || {};
    var s = R.row.s;
    var head = (i.title_ar || R.row.id) + ': ' + s.label;
    if (R.kind === 'low') return head + '. ده أقل من المطلوب في اللي اتشاف، وقرار الحصة يبدأ منه.';
    return head + '. مش أولوية نزلة، فخلّي الأساسي زي ما هو وراجع الباقي لو حبيت.';
  }
  A.readSentence = readSentence;

  function decisionText(obs, focusIds) {
    var R = readPriority(obs, focusIds);
    if (!R.row) return 'راجع الفرصة دي من أولها قبل ما تغيّر الخطة.';
    var i = ind(R.row.id) || {};
    if (R.kind === 'low' && i.low_action_ar) return i.low_action_ar;
    return 'كمّل على نفس الخطة، وخلّي التركيز على ' + (i.title_ar || R.row.id) + ' في الحصة الجاية.';
  }
  A.decisionText = decisionText;

  /* ---------- المراجعة ---------- */
  function ensure(matchId) {
    var s = st();
    s.matches = s.matches || [];
    s.obs = s.obs || [];
    var m = null;
    s.matches.forEach(function (x) { if (x.id === matchId) m = x; });
    if (!m) {
      m = { id: matchId, schemaVersion: 1, contentVersion: D.content_version || '', title: 'ماتش', focusIds: [], events: [], createdAt: Date.now(), status: 'draft' };
      s.matches.push(m);
      stSave(s);
    }
    return { store: s, match: m };
  }
  function obsFor(matchId) { var s = st(); return (s.obs || []).filter(function (o) { return o.match_id === matchId; }); }
  function setResult(matchId, eventId, indicatorId, result) {
    var s = st();
    s.obs = s.obs || [];
    var found = null;
    s.obs.forEach(function (o) { if (o.match_id === matchId && o.event_id === eventId && o.indicator_id === indicatorId) found = o; });
    if (!found) {
      found = { id: 'obs-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), match_id: matchId, event_id: eventId, indicator_id: indicatorId, result: result };
      s.obs.push(found);
    } else { found.result = result; }
    stSave(s);
  }
  A.setResult = setResult;

  function reviewScreen(matchId) {
    var m = ensure(matchId).match;
    var obs = obsFor(matchId);
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
      '<button onclick="MDM_MA.ma2home()" style="border:0;background:#FBF7EE;border-radius:12px;padding:8px 12px;font-weight:800">‹ رجوع</button>' +
      '<div style="font-weight:800;font-size:18px">مراجعة الماتش</div></div>';
    h += '<div style="color:#6B5B45;margin-bottom:10px">خد أول ٤ فرص واضحة لكل مؤشر. «مش باين» مش فشل، وبيتعد جنب العينة.</div>';
    /* العلامات اللي اتسجلت في الرصد: كل علامة تاخد نتيجتها هنا */
    if ((m.events || []).length) {
      h += '<div style="font-weight:800;margin:6px 0">العلامات (' + ar(m.events.length) + ')</div>';
      m.events.slice().reverse().slice(0, 30).forEach(function (e) {
        var lab = ''; (D.live.events || []).forEach(function (x) { if (x.id === e.type) lab = x.label_ar; });
        var iid = (e.focusHintId || '');
        var cur = null; (obs || []).forEach(function (o) { if (o.event_id === e.id && o.indicator_id === iid) cur = o.result; });
        h += '<div style="background:#fff;border:1px solid #E7DCC8;border-radius:12px;padding:10px;margin-bottom:8px">' +
          '<div style="font-weight:700">' + esc(lab || e.type) + ' · ' + esc(mmss(e.elapsedSec)) + (e.videoMark ? (' · فيديو ' + esc(mmss(e.videoMark.videoSec))) : '') + '</div>' +
          '<div style="display:flex;gap:6px;margin-top:8px">' +
          [['success', 'نجاح'], ['failure', 'فشل'], ['unknown', 'مش باين']].map(function (r) {
            var on = cur === r[0];
            return '<button onclick="MDM_MA.setResult(\'' + m.id + '\',\'' + e.id + '\',\'' + iid + '\',\'' + r[0] + '\');MDM_MA.ma2review(\'' + m.id + '\')" style="flex:1;padding:9px;border-radius:10px;border:1px solid ' + (on ? '#F07827' : '#D9CBB2') + ';background:' + (on ? '#FDEBDC' : '#FBF7EE') + ';font-weight:800">' + r[1] + '</button>';
          }).join('') + '</div></div>';
      });
    }
    (D.phases || []).forEach(function (p) {
      h += '<div style="font-weight:800;margin:14px 0 6px">' + esc(p.title_ar) + '</div>';
      (p.indicators || []).forEach(function (i) {
        var s = scoreObs(obs, i.id);
        var cov = (A.coverageOf ? A.coverageOf(m.id, i.id) : 'none');
        h += '<div style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:12px;margin-bottom:10px">' +
          '<div style="font-weight:800">' + esc(i.title_ar) + ' · ' + esc(s.label) + (s.grade ? (' · درجة ' + ar(s.grade)) : '') + '</div>' +
          '<div style="margin-top:6px;display:flex;gap:6px;align-items:center"><span style="color:#6B5B45;font-size:13px">التغطية: ' + esc(A.coverageLabel ? A.coverageLabel(cov) : cov) + '</span>' +
          [['reviewed', 'اتقاس كله'], ['partial', 'جزء منه'], ['none', 'ما اتقاسش']].map(function (c) {
            var on = cov === c[0];
            return '<button onclick="MDM_MA.setCoverage(\'' + m.id + '\',\'' + i.id + '\',\'' + c[0] + '\')" style="border:1px solid ' + (on ? '#F07827' : '#D9CBB2') + ';background:' + (on ? '#FDEBDC' : '#fff') + ';border-radius:9px;padding:4px 8px;font-weight:700;font-size:12px">' + c[1] + '</button>';
          }).join('') + '</div>' +
          '<div style="color:#6B5B45;font-size:13px;margin-top:6px">' + esc(i.what_ar || '') + '</div>' +
          '<div style="color:#6B5B45;font-size:13px;margin-top:4px">النجاح: ' + esc(i.success_ar || '') + '</div>' +
          (s.unknown ? '<div style="color:#8A4A12;font-size:13px;margin-top:4px">مش باين: ' + ar(s.unknown) + '</div>' : '') +
          '</div>';
      });
    });
    h += '<button onclick="MDM_MA.ma2read()" style="width:100%;margin-top:8px;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800;font-size:17px">القراءة والقرار</button>';
    host().innerHTML = h;
  }
  A.ma2review = reviewScreen;

  /* ---------- القراءة والقرار ---------- */
  function readScreen() {
    var s = st();
    var m = (s.matches || [])[0];
    if (!m) { host().innerHTML = '<div>مفيش ماتش.</div>'; return; }
    var obs = obsFor(m.id);
    var R = readPriority(obs, m.focusIds);
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
      '<button onclick="MDM_MA.ma2review(\'' + m.id + '\')" style="border:0;background:#FBF7EE;border-radius:12px;padding:8px 12px;font-weight:800">‹ رجوع</button>' +
      '<div style="font-weight:800;font-size:18px">القراءة والقرار</div></div>';
    h += '<div style="background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:14px;margin-bottom:10px;font-size:17px;line-height:1.9">' + esc(readSentence(obs, m.focusIds)) + '</div>';
    h += '<div style="font-weight:800;margin:10px 0 6px">القرار</div>';
    h += '<div style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:14px;line-height:1.9">' + esc(decisionText(obs, m.focusIds)) + '</div>';
    var drill = null;
    if (R.row) { var i = ind(R.row.id) || {}; drill = (i.drills || [])[0] || null; }
    if (drill) {
      h += '<button onclick="MDM_MA.ma2drill(\'' + esc(drill.id || '') + '\')" style="width:100%;margin-top:10px;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800">افتح التمرين المقترح</button>';
    }
    h += '<button onclick="MDM_MA.ma2player()" style="width:100%;margin-top:10px;padding:14px;border:1px solid #D9CBB2;border-radius:14px;background:#FBF7EE;font-weight:800">تقرير اللاعب</button>';
    h += '<button onclick="MDM_MA.ma2team()" style="width:100%;margin-top:10px;padding:14px;border:1px solid #D9CBB2;border-radius:14px;background:#FBF7EE;font-weight:800">ورقة المدير</button>';
    host().innerHTML = h;
  }
  A.ma2read = readScreen;

  A.ma2drill = function (drillId) {
    if (!drillId) return;
    try {
      if (window.MDM && typeof window.MDM.openExercise === 'function') { window.MDM.openExercise(drillId); return; }
    } catch (e) { }
    alert('التمرين موجود في المكتبة: ' + drillId);
  };

  /* ---------- تقرير اللاعب: ٣ جمل بس ---------- */
  function playerScreen() {
    var s = st(), m = (s.matches || [])[0];
    if (!m) { host().innerHTML = '<div>مفيش ماتش.</div>'; return; }
    var obs = obsFor(m.id);
    var good = obs.filter(function (o) { return o.result === 'success'; })[0];
    var bad = obs.filter(function (o) { return o.result === 'failure' && (!good || o.indicator_id !== good.indicator_id); })[0] ||
      obs.filter(function (o) { return o.result === 'failure'; })[0];
    var name = m.playerName || 'اللاعب';
    var ros = (A.ma4roster ? A.ma4roster() : []);
    var picker = '<div style="margin-bottom:10px"><div style="color:#6B5B45;font-size:13px;margin-bottom:4px">اللاعب</div>' +
      (ros.length ? ('<select onchange="MDM_MA.ma4setPlayer(\'' + m.id + '\',this.value,this.options[this.selectedIndex].text)" style="width:100%;padding:10px;border-radius:12px;border:1px solid #D9CBB2;background:#FBF7EE;font-weight:700">' +
        '<option value="">اختار لاعب</option>' + ros.map(function (p) { return '<option value="' + esc(p.id) + '"' + (m.playerId === p.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'; }).join('') + '</select>')
        : '<input onchange="MDM_MA.ma4setPlayer(\'' + m.id + '\',null,this.value)" value="' + esc(m.playerName || '') + '" placeholder="اكتب اسم اللاعب" style="width:100%;padding:10px;border-radius:12px;border:1px solid #D9CBB2;background:#FBF7EE"></div>') + '</div>';
    var lines = [];
    if (good) lines.push('عمل كويس في ' + ((ind(good.indicator_id) || {}).title_ar || '') + '.');
    if (bad) lines.push('محتاج يشتغل على ' + ((ind(bad.indicator_id) || {}).title_ar || '') + '.');
    lines.push('مهمته في الحصة الجاية: ' + decisionText(obs, m.focusIds));
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
      '<button class="maNoPrint" onclick="MDM_MA.ma2read()" style="border:0;background:#FBF7EE;border-radius:12px;padding:8px 12px;font-weight:800">‹ رجوع</button>' +
      '<div style="font-weight:800;font-size:18px">تقرير اللاعب</div></div>';
    h += picker;
    if (good || bad) {
      h += '<div style="background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:14px;line-height:2">' +
        '<div style="font-weight:800;margin-bottom:6px">' + esc(name) + '</div>' +
        lines.slice(0, 3).map(function (t) { return '<div>· ' + esc(t) + '</div>'; }).join('') + '</div>';
      h += '<button onclick="MDM_MA.ma4saveReport(\'' + m.id + '\',' + JSON.stringify(lines.slice(0, 3)).replace(/"/g, '&quot;') + ')" style="width:100%;margin-top:10px;padding:13px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800">احفظ التقرير</button>';
    } else {
      h += '<div style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:14px;line-height:1.9">' +
        'لسه مفيش ٤ فرص مسجلة للاعب ده. سجّلهم في المراجعة والتقرير هيتكتب لوحده.</div>';
    }
    var done = (A.ma4reports ? A.ma4reports(m.id) : []);
    if (done.length) {
      h += '<div style="font-weight:800;margin:16px 0 6px">تقارير اتكتبت (' + ar(done.length) + ')</div>';
      h += done.slice().reverse().map(function (r) {
        return '<div style="background:#fff;border:1px solid #E7DCC8;border-radius:12px;padding:10px;margin-bottom:8px">' +
          '<div style="font-weight:700">' + esc(r.playerName) + '</div>' +
          (r.sentences || []).map(function (t) { return '<div style="color:#6B5B45;font-size:13px">· ' + esc(t) + '</div>'; }).join('') + '</div>';
      }).join('');
    }
    h += '<button class="maNoPrint" onclick="MDM_MA.ma4nextPlayer(\'' + m.id + '\')" style="width:100%;margin-top:10px;padding:13px;border:1px solid #D9CBB2;border-radius:14px;background:#FBF7EE;font-weight:800">تقرير اللاعب اللي بعده</button>';
    host().innerHTML = h;
  }
  A.ma2player = playerScreen;

  /* ---------- ورقة المدير: صفحة واحدة ---------- */
  function teamScreen() {
    var s = st(), m = (s.matches || [])[0];
    if (!m) { host().innerHTML = '<div>مفيش ماتش.</div>'; return; }
    var obs = obsFor(m.id);
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">' +
      '<button class="maNoPrint" onclick="MDM_MA.ma2read()" style="border:0;background:#FBF7EE;border-radius:12px;padding:8px 12px;font-weight:800">‹ رجوع</button>' +
      '<div style="font-weight:800;font-size:18px">ورقة المدير</div>' +
      '<button class="maNoPrint" onclick="MDM_MA.ma4print()" style="margin-inline-start:auto;border:0;background:#F07827;color:#fff;border-radius:12px;padding:8px 12px;font-weight:800">اطبع</button></div>';
    h += '<div style="background:#fff;border:1px solid #D9CBB2;border-radius:14px;padding:14px">';
    h += '<div style="font-weight:800;font-size:17px">' + esc(m.title || 'ماتش') + '</div>';
    h += '<div style="color:#6B5B45;margin:6px 0 12px">اللي اتشاف: ' + ar(obs.length) + ' علامة</div>';
    (m.focusIds || []).forEach(function (id) {
      var i = ind(id) || {}, sc = scoreObs(obs, id);
      h += '<div style="display:flex;justify-content:space-between;border-top:1px solid #E7DCC8;padding:10px 0">' +
        '<div>' + esc(i.title_ar || id) + '</div><div style="font-weight:800">' + esc(sc.label) + (sc.grade ? (' · ' + ar(sc.grade)) : '') + '</div></div>';
    });
    h += '<div style="border-top:1px solid #E7DCC8;padding:12px 0 0;line-height:1.9">' + esc(readSentence(obs, m.focusIds)) + '</div>';
    h += '<div style="margin-top:10px;line-height:1.9"><b>القرار:</b> ' + esc(decisionText(obs, m.focusIds)) + '</div>';
    h += '</div>';
    host().innerHTML = h;
  }
  A.ma2team = teamScreen;

  A.ma2home = function () { if (typeof A.home === 'function') return A.home(); };

  /* المراجعة تبقى محطة «خلصت الرصد» بدل الشاشة القديمة */
  try {
    var prevFinish = A.finish;
    A.finish = function () {
      var s = st(); var m = (s.matches || [])[0];
      if (m) return reviewScreen(m.id);
      if (typeof prevFinish === 'function') return prevFinish.apply(this, arguments);
    };
  } catch (e) { }

  /* أرقام الدرجات للعرض في البوابة */
  A.maVersion = '2';
})();
