/* مِضمار — تحليل الماتش (المرحلة ١): تسجيل اللحظات.
   أوفلاين بالكامل: المحتوى مضمّن في الحزمة، والحفظ على الجهاز. مفيش أي طلب شبكة. */
(function () {
  var D = window.MDM_MATCH_ANALYSIS_V1 || null;
  if (!D) return;
  var KEY = 'mdm_ma_v1';

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } }
  function sessions() { var s = load(); return s.sessions || []; }
  function putSession(sess) {
    var st = load(), list = st.sessions || [];
    var i = -1;
    list.forEach(function (x, k) { if (x.id === sess.id) i = k; });
    if (i >= 0) list[i] = sess; else list.unshift(sess);
    st.sessions = list; save(st);
  }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function two(n) { n = +n || 0; return (n < 10 ? '٠' : '') + ar(n); }

  var indicators = [];
  (D.phases || []).forEach(function (p) {
    (p.indicators || []).forEach(function (i) { indicators.push({ id: i.id, title: i.title_ar, phase: p.title_ar, ev: i.event_type, what: i.what_ar, success: i.success_ar }); });
  });
  var events = (D.live && D.live.events) || [];
  var evById = {}; events.forEach(function (e) { evById[e.id] = e; });
  var indById = {}; indicators.forEach(function (i) { indById[i.id] = i; });

  var S = { screen: 'home', sess: null, t0: 0 };

  function nowMin(sess) {
    if (!sess || !sess.startedAt) return '';
    var m = Math.floor((Date.now() - sess.startedAt) / 60000);
    return two(m) + "'";
  }

  function host() {
    var el = document.getElementById('maHost');
    if (!el) {
      el = document.createElement('div');
      el.id = 'maHost';
      el.setAttribute('dir', 'rtl');
      el.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#F6F0E4;overflow:auto;padding:14px 12px 96px;font-family:inherit';
      document.body.appendChild(el);
    }
    return el;
  }
  function close() { var el = document.getElementById('maHost'); if (el) el.remove(); }

  function head(title, backFn) {
    return '<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">' +
      (backFn ? '<button onclick="' + backFn + '" style="border:0;background:transparent;color:#A34E0E;font-weight:700;font-size:15px">→ رجوع</button>' : '') +
      '<div style="flex:1;font-weight:800;font-size:18px;color:#3E3A34">' + esc(title) + '</div></div>';
  }

  function renderHome() {
    var list = sessions();
    var h = head(D.title_ar || 'حلّل ماتش') +
      '<div style="color:#6B5B45;line-height:1.9;margin-bottom:14px">' + esc(D.summary_ar || '') + '</div>' +
      '<button onclick="MDM_MA.setup()" style="width:100%;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800;font-size:17px">' + esc((D.ui_copy && D.ui_copy.new_ar) || 'حلّل ماتشك') + '</button>';
    h += '<div style="margin:18px 0 8px;font-weight:800;color:#3E3A34">' + esc((D.ui_copy && D.ui_copy.saved_ar) || 'ماتشات محفوظة') + '</div>';
    if (!list.length) h += '<div style="color:#6B5B45">مفيش ماتش محفوظ لسه.</div>';
    else h += list.map(function (s, i) {
      return '<div onclick="MDM_MA.open(' + i + ')" style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:12px;margin-bottom:10px">' +
        '<div style="font-weight:700;color:#3E3A34">' + esc(s.name || 'ماتش') + '</div>' +
        '<div style="color:#6B5B45;font-size:13px;margin-top:4px">' + ar((s.events || []).length) + ' علامة · ' + esc(s.periodLabel || '') + '</div></div>';
    }).join('');
    host().innerHTML = h;
  }

  function renderSetup() {
    var h = head('قبل الماتش', 'MDM_MA.home()');
    var q = (D.before_match && D.before_match.questions) || [];
    q.forEach(function (x) {
      h += '<div style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:12px;margin-bottom:10px">' +
        '<div style="font-weight:700;color:#3E3A34">' + esc(x.label_ar) + '</div>' +
        '<div style="color:#6B5B45;font-size:13px;line-height:1.8;margin-top:4px">' + esc(x.why_ar) + '</div></div>';
    });
    h += '<div style="margin:14px 0 6px;font-weight:800;color:#3E3A34">اختار نقطة أساسية (ونقطتين زيادة بالكتير)</div>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px">' + indicators.map(function (i) {
      return '<button data-ind="' + i.id + '" onclick="MDM_MA.pick(this)" style="border:1px solid #D9CBB2;background:#FBF7EE;color:#3E3A34;border-radius:999px;padding:8px 12px;font-size:14px">' + esc(i.title) + '</button>';
    }).join('') + '</div>';
    h += '<div style="margin:14px 0 6px;font-weight:800;color:#3E3A34">الفترة اللي هتراقبها</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      ['الشوط الأول', 'الشوط التاني', 'الماتش كله'].map(function (p, k) {
        return '<button data-period="' + k + '" onclick="MDM_MA.period(this)" style="border:1px solid #D9CBB2;background:#FBF7EE;color:#3E3A34;border-radius:999px;padding:8px 12px">' + p + '</button>';
      }).join('') + '</div>';
    h += '<button onclick="MDM_MA.start()" style="width:100%;margin-top:18px;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800;font-size:17px">ابدأ الرصد</button>';
    host().innerHTML = h;
    S.picked = []; S.period = 2;
  }

  function renderLive() {
    var sess = S.sess;
    var counts = {};
    (sess.events || []).forEach(function (e) { counts[e.ev] = (counts[e.ev] || 0) + 1; });
    var h = head('أثناء الماتش', 'MDM_MA.back()');
    h += '<div style="color:#6B5B45;font-size:13px;margin-bottom:10px">' + esc(sess.periodLabel || '') + ' · ' + ar((sess.events || []).length) + ' علامة · الدقيقة ' + nowMin(sess) + '</div>';
    h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' + events.map(function (e) {
      var main = (sess.focus || []).indexOf(e.id) >= 0 || (indById[sess.focus && sess.focus[0]] && indById[sess.focus[0]].ev === e.id);
      return '<button onclick="MDM_MA.tap(\'' + e.id + '\')" style="padding:16px 10px;border-radius:16px;border:1px solid ' + (main ? '#F07827' : '#D9CBB2') + ';background:' + (main ? '#FDEBDC' : '#FBF7EE') + ';color:#3E3A34;font-weight:700;font-size:15px;line-height:1.5">' +
        esc(e.label_ar) + (counts[e.id] ? '<div style="font-size:12px;color:#A34E0E;margin-top:4px">' + ar(counts[e.id]) + '</div>' : '') + '</button>';
    }).join('') + '</div>';
    var last = (sess.events || [])[sess.events.length - 1];
    h += '<div style="display:flex;gap:10px;margin-top:14px">' +
      (last ? '<button onclick="MDM_MA.undo()" style="flex:1;padding:12px;border-radius:14px;border:1px solid #D9CBB2;background:#FBF7EE;color:#A34E0E;font-weight:700">تراجع</button>' : '') +
      '<button onclick="MDM_MA.finish()" style="flex:1;padding:12px;border-radius:14px;border:0;background:#3E3A34;color:#FBF7EE;font-weight:700">خلصت</button></div>';
    h += '<div style="color:#6B5B45;font-size:12px;line-height:1.8;margin-top:12px">' + esc((D.live && D.live.mode_hint_ar) || '') + '</div>';
    host().innerHTML = h;
  }

  function renderReview() {
    var sess = S.sess;
    var byEv = {};
    (sess.events || []).forEach(function (e) { (byEv[e.ev] = byEv[e.ev] || []).push(e); });
    var h = head('العلامات اللي سجلتها', 'MDM_MA.back()');
    h += events.map(function (e) {
      var list = byEv[e.id] || [];
      if (!list.length) return '';
      return '<div style="background:#FBF7EE;border:1px solid #D9CBB2;border-radius:14px;padding:12px;margin-bottom:10px">' +
        '<div style="font-weight:700;color:#3E3A34">' + esc(e.label_ar) + ' · ' + ar(list.length) + '</div>' +
        '<div style="color:#6B5B45;font-size:13px;margin-top:4px">' + list.map(function (x) { return two(x.min) + "'"; }).join(' · ') + '</div></div>';
    }).join('') || '<div style="color:#6B5B45">مفيش علامات.</div>';
    h += '<button onclick="MDM_MA.saveNow()" style="width:100%;margin-top:12px;padding:14px;border:0;border-radius:14px;background:#F07827;color:#fff;font-weight:800;font-size:17px">حفظ الماتش</button>';
    host().innerHTML = h;
  }

  var API = {
    open: function (i) { var s = sessions()[i]; if (!s) return; S.sess = s; S.screen = 'live'; renderLive(); },
    home: function () { S.screen = 'home'; S.sess = null; renderHome(); },
    setup: function () { S.screen = 'setup'; renderSetup(); },
    pick: function (btn) {
      var id = btn.getAttribute('data-ind');
      var at = S.picked.indexOf(id);
      if (at >= 0) { S.picked.splice(at, 1); btn.style.background = '#FBF7EE'; btn.style.borderColor = '#D9CBB2'; }
      else {
        if (S.picked.length >= 3) { alert('نقطتين زيادة بالكتير مع الأساسية'); return; }
        S.picked.push(id); btn.style.background = '#FDEBDC'; btn.style.borderColor = '#F07827';
      }
    },
    period: function (btn) {
      S.period = +btn.getAttribute('data-period');
      var all = btn.parentNode.querySelectorAll('button');
      for (var k = 0; k < all.length; k++) { all[k].style.background = '#FBF7EE'; all[k].style.borderColor = '#D9CBB2'; }
      btn.style.background = '#FDEBDC'; btn.style.borderColor = '#F07827';
    },
    start: function () {
      if (!S.picked.length) { alert('اختار نقطة أساسية واحدة على الأقل'); return; }
      S.sess = {
        id: 'ma-' + Date.now(), name: 'ماتش ' + new Date().toLocaleDateString('ar-EG'),
        focus: S.picked.slice(), period: S.period,
        periodLabel: ['الشوط الأول', 'الشوط التاني', 'الماتش كله'][S.period] || 'الماتش كله',
        startedAt: Date.now(), events: []
      };
      S.screen = 'live'; renderLive();
    },
    tap: function (ev) {
      var sess = S.sess;
      sess.events.push({ ev: ev, min: Math.floor((Date.now() - (sess.startedAt || Date.now())) / 60000), at: Date.now() });
      putSession(sess);
      renderLive();
    },
    undo: function () { var s = S.sess; if (s && s.events.length) { s.events.pop(); putSession(s); renderLive(); } },
    finish: function () { S.screen = 'review'; renderReview(); },
    saveNow: function () { putSession(S.sess); alert((D.live && D.live.save_success_ar) || 'اتحفظ'); API.home(); },
    back: function () { if (S.screen === 'review') { S.screen = 'live'; renderLive(); } else { API.home(); } },
    close: close
  };
  window.MDM_MA = API;

  window.MDM.openMatchAnalysis = function () { S.screen = 'home'; renderHome(); };

  // مدخل «حلّل ماتش» الحالي بيفتح الشاشة الجديدة
  try {
    var prev = window.MDM.openMatchLab;
    window.MDM.openMatchLab = function (id) {
      if (window.MDM_MA) { window.MDM.openMatchAnalysis(); return; }
      if (typeof prev === 'function') return prev.apply(this, arguments);
    };
  } catch (e) { }
})();
