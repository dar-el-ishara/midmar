/* مِضمار — تقرير الفريق (شاشة مستقلة)
   بيجمّع اللي متسجل فعلًا: التحليلات الموجّهة المحفوظة + تقارير اللاعبين من الماتشات
   + سجلات اللاعبين (قياسات واختبارات). مفيش رقم بيتحسب من غير بيانات، ولو مفيش داتا
   بتقول «مفيش رصيد» بدل ما تختلق. */
(function () {
  "use strict";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function word(n, one, two, few, many) {
    n = Math.abs(Number(n) || 0);
    if (n === 1) return one;
    if (n === 2) return two;
    if (n >= 3 && n <= 10) return few;
    return many;
  }
  function cnt(n, one, two, few, many) { return ar(n) + " " + word(n, one, two, few, many); }
  function dateAr(ms) {
    if (!ms) return "";
    try {
      var d = new Date(Number(ms));
      var mo = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
      return ar(d.getDate()) + " " + mo[d.getMonth()] + " " + ar(d.getFullYear());
    } catch (e) { return ""; }
  }
  function jread(k, dflt) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v == null ? dflt : v; } catch (e) { return dflt; } }

  function points() { return ((window.MIDMAR_FOCUS_POINTS || {}).focus_points || []); }
  function pointTitle(id) {
    var p = points().filter(function (x) { return x && x.id === id; })[0];
    return p ? String(p.title || '') : '';
  }
  function drillsOf(id) {
    var m = (window.MDM_POINT_DRILLS || {})[id];
    return (m && Array.isArray(m.d)) ? m.d : [];
  }
  function drillName(id) {
    var L = (window.LIB && window.LIB.drillIndex) || [];
    for (var i = 0; i < L.length; i++) if (L[i] && L[i].id === id) return String(L[i].name_ar || id);
    return String(id);
  }

  /* ---- مصادر الداتا ---- */
  function guidedList() {
    var all = jread("midmar_guided_analysis_v1", {});
    var out = [];
    Object.keys(all || {}).forEach(function (k) {
      var v = all[k] || {};
      var notes = v.notes || {};
      var filled = Object.keys(notes).filter(function (p) { return String(notes[p] || "").trim(); }).length;
      out.push({ key: k, match: String(v.match || "").trim(), at: Number(v.at) || 0, notes: notes, filled: filled });
    });
    out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
    return out;
  }
  function coreStore() {
    try {
      var C = window.MDM_MATCH_ANALYSIS_CORE;
      if (!C || !C.parseStore) return { matches: [], playerReports: [] };
      var raw = jread(C.STORE_KEY, null);
      var s = C.parseStore(raw);
      return s || { matches: [], playerReports: [] };
    } catch (e) { return { matches: [], playerReports: [] }; }
  }
  function playersAll() {
    try {
      if (!window.MDM_PLAYERS || !MDM_PLAYERS.dumpAll) return Promise.resolve([]);
      return MDM_PLAYERS.dumpAll().then(function (l) { return Array.isArray(l) ? l : []; }).catch(function () { return []; });
    } catch (e) { return Promise.resolve([]); }
  }

  /* ---- الحساب من الداتا الحقيقية ---- */
  function topPoints(list) {
    var tally = {}, sample = {};
    list.forEach(function (g) {
      Object.keys(g.notes || {}).forEach(function (pid) {
        var t = String(g.notes[pid] || "").trim();
        if (!t) return;
        tally[pid] = (tally[pid] || 0) + 1;
        if (!sample[pid]) sample[pid] = t;
      });
    });
    return Object.keys(tally).map(function (pid) { return { id: pid, n: tally[pid], text: sample[pid] }; })
      .sort(function (a, b) { return b.n - a.n; });
  }

  function lastMeasure(p) {
    var arr = Array.isArray(p.measurements) ? p.measurements : [];
    var tests = Array.isArray(p.tests) ? p.tests : [];
    var out = null;
    arr.concat(tests).forEach(function (r) {
      if (!r) return;
      var at = Number(r.at || r.dateMs || 0);
      if (!out || at > (out.at || 0)) out = { title: String(r.title || r.kind || ""), value: r.value, delta: r.delta, at: at };
    });
    return out;
  }

  /* ---- الرسم ---- */
  function row(inner) { return '<div class="tr-row">' + inner + '</div>'; }
  function sec(title, sub) {
    return '<div class="tr-sec"><div class="tr-h">' + esc(title) + '</div>' + (sub ? '<div class="tr-sub">' + esc(sub) + '</div>' : '') + '</div>';
  }

  function html(players) {
    players = Array.isArray(players) ? players : [];
    var g = guidedList(), store = coreStore();
    var matches = Array.isArray(store.matches) ? store.matches : [];
    var rep = Array.isArray(store.playerReports) ? store.playerReports : [];
    var tp = topPoints(g);
    var h = '';

    h += '<div class="tr-top"><button class="tr-back" id="tr-close">→ رجوع</button>' +
      '<h1>تقرير الفريق</h1>' +
      '<div class="tr-sub">كل حاجة هنا متسجلة على جهازك. مفيش رقم محسوب من غير بيانات.</div></div>';

    h += '<div class="tr-stats">' +
      '<div class="tr-stat"><div class="tr-num">' + ar(g.length) + '</div><div class="tr-lab">' + cnt(g.length, "تحليل موجّه", "تحليلين موجّهين", "تحليلات موجّهة", "تحليل موجّه") + '</div></div>' +
      '<div class="tr-stat"><div class="tr-num">' + ar(matches.length) + '</div><div class="tr-lab">' + cnt(matches.length, "ماتش محلَّل", "ماتشين محلَّلين", "ماتشات محلَّلة", "ماتش محلَّل") + '</div></div>' +
      '<div class="tr-stat"><div class="tr-num">' + ar(players.length) + '</div><div class="tr-lab">' + cnt(players.length, "لاعب مسجّل", "لاعبين مسجّلين", "لاعبين مسجّلين", "لاعب مسجّل") + '</div></div>' +
      '</div>';

    if (!g.length && !matches.length && !players.length) {
      h += '<div class="tr-card"><div class="tr-empty">مفيش رصيد لسه. ابدأ بتحليل موجّه أو سجّل لاعب، وبعدها الشاشة دي هتتكوّن لوحدها.</div>' +
        '<button class="tr-btn" onclick="MDM.openGuided()">ابدأ تحليل موجّه</button></div>';
      return h;
    }

    /* آخر التحليلات */
    h += sec("آخر التحليلات", g.length ? "أحدث " + ar(Math.min(4, g.length)) + " من " + ar(g.length) : "");
    if (!g.length) h += '<div class="tr-card"><div class="tr-empty">مفيش تحليل موجّه محفوظ.</div></div>';
    else h += g.slice(0, 4).map(function (x) {
      var nm = x.match || "من غير اسم";
      var first = "";
      Object.keys(x.notes || {}).some(function (pid) { var t = String(x.notes[pid] || "").trim(); if (t) { first = t; return true; } return false; });
      return row('<div class="tr-ttl">' + esc(nm) + '</div>' +
        '<div class="tr-meta">' + esc(dateAr(x.at)) + ' · كتبت في ' + cnt(x.filled, "نقطة", "نقطتين", "نقط", "نقطة") + '</div>' +
        (first ? '<div class="tr-note">' + esc(first.slice(0, 120)) + '</div>' : ''));
    }).join("");

    /* أكتر النقط اللي بتتكرر */
    if (tp.length) {
      h += sec("النقط اللي بتتكرر عندك", "من الملاحظات اللي كتبتها بنفسك");
      h += tp.slice(0, 3).map(function (x) {
        var ds = drillsOf(x.id).slice(0, 2);
        var _t = pointTitle(x.id) || String(x.text || '').slice(0, 70);
        return row('<div class="tr-ttl">' + esc(_t) + '</div>' +
          '<div class="tr-meta">' + esc(cnt(x.n, "مرة", "مرتين", "مرات", "مرة")) + ' في تحليلاتك</div>' +
          (ds.length ? '<div class="tr-drills">' + ds.map(function (d) {
            return '<button class="tr-chip" onclick="MDM.openExercise(\'' + esc(d) + '\')">' + esc(drillName(d)) + '</button>';
          }).join("") + '</div>' : ''));
      }).join("");
    }

    /* مقارنة اللاعبين */
    h += sec("مقارنة اللاعبين", players.length ? "آخر قياس أو اختبار لكل لاعب" : "");
    if (!players.length) h += '<div class="tr-card"><div class="tr-empty">مفيش رصيد لاعبين. سجّل لاعب من «اللاعبين».</div></div>';
    else {
      h += '<div class="tr-card tr-tbl">' + players.slice(0, 12).map(function (p) {
        var m = lastMeasure(p);
        var nm = String(p.name || p.full_name || "لاعب");
        var pos = String(p.position || "");
        var val = m ? (String(m.title || "") + ": " + ar(m.value)) : "مفيش قياس";
        var dl = (m && m.delta != null && m.delta !== "") ? (Number(m.delta) > 0 ? "▲ " : (Number(m.delta) < 0 ? "▼ " : "")) + ar(Math.abs(Number(m.delta) || 0)) : "";
        return '<div class="tr-prow"><div class="tr-pn">' + esc(nm) + (pos ? '<span class="tr-pos">' + esc(pos) + '</span>' : '') + '</div>' +
          '<div class="tr-pv">' + esc(val) + (dl ? ' <b>' + dl + '</b>' : '') + '</div></div>';
      }).join("") + '</div>';
    }

    /* تقارير اللاعبين من الماتشات */
    if (rep.length) {
      h += sec("تقارير اللاعبين من الماتشات", ar(rep.length));
      h += rep.slice(0, 5).map(function (r) {
        var s = Array.isArray(r.sentences) ? r.sentences.join(" · ") : "";
        return row('<div class="tr-ttl">' + esc(r.playerName || "لاعب") + '</div>' +
          '<div class="tr-meta">' + esc(dateAr(r.at)) + '</div><div class="tr-note">' + esc(s.slice(0, 140)) + '</div>');
      }).join("");
    }
    return h;
  }

  var CSS = '#trHost{position:fixed;inset:0;z-index:2147483000;background:#F6F0E4;overflow:auto;' +
    'padding:16px 14px 40px;font-family:Cairo,system-ui,sans-serif;color:#1B1B1B;direction:rtl}' +
    '#trHost *{box-sizing:border-box}' +
    '#trHost h1{font-family:Vazirmatn,Cairo,sans-serif;font-size:22px;margin:6px 0 4px}' +
    '.tr-back{background:#EDE5D4;border:1px solid #DED3BD;color:#3B3226;border-radius:12px;padding:8px 12px;font-size:14px;font-family:inherit}' +
    '.tr-top{margin-bottom:12px}.tr-sub{color:#6B5B45;font-size:13px;line-height:1.8}' +
    '.tr-stats{display:flex;gap:8px;margin:12px 0 4px}' +
    '.tr-stat{flex:1;background:#FFFDF7;border:1px solid #E4D9C3;border-radius:14px;padding:10px 8px;text-align:center}' +
    '.tr-num{font-family:Vazirmatn,Cairo,sans-serif;font-size:24px;font-weight:700;color:#B4551E}' +
    '.tr-lab{color:#6B5B45;font-size:12px;line-height:1.6;margin-top:2px}' +
    '.tr-sec{margin:18px 0 8px}.tr-h{font-family:Vazirmatn,Cairo,sans-serif;font-size:17px;font-weight:700}' +
    '.tr-card{background:#FFFDF7;border:1px solid #E4D9C3;border-radius:16px;padding:12px}' +
    '.tr-empty{color:#6B5B45;line-height:1.9;font-size:13.5px}' +
    '.tr-row{background:#FFFDF7;border:1px solid #E4D9C3;border-radius:14px;padding:11px 12px;margin-bottom:8px}' +
    '.tr-ttl{font-weight:700;font-size:14.5px}.tr-meta{color:#8A7355;font-size:12.5px;margin-top:3px}' +
    '.tr-note{color:#3B3226;font-size:13px;line-height:1.85;margin-top:6px}' +
    '.tr-drills{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}' +
    '.tr-chip{background:#F1E7D3;border:1px solid #DFD2B8;border-radius:999px;padding:6px 10px;font-size:12.5px;font-family:inherit;color:#3B3226}' +
    '.tr-tbl{padding:6px 10px}' +
    '.tr-prow{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #EFE6D6;font-size:13.5px}' +
    '.tr-prow:last-child{border-bottom:0}' +
    '.tr-pos{color:#8A7355;font-size:12px;margin-inline-start:6px}' +
    '.tr-pv{color:#3B3226}.tr-btn{background:#B4551E;color:#FFF8EE;border:0;border-radius:12px;padding:10px 14px;font-size:14px;font-family:inherit;margin-top:10px}';

  function mount(players) {
    var host = document.getElementById("trHost");
    if (!host) {
      var st = document.createElement("style"); st.id = "trCss"; st.textContent = CSS;
      document.head.appendChild(st);
      host = document.createElement("div"); host.id = "trHost";
      document.body.appendChild(host);
    }
    host.innerHTML = html(players);
    var b = document.getElementById("tr-close");
    if (b) b.onclick = close;
    try { host.scrollTop = 0; } catch (e) {}
  }
  function close() {
    var host = document.getElementById("trHost");
    if (host && host.parentNode) host.parentNode.removeChild(host);
  }
  function open() {
    try { mount([]); } catch (e) { console.error('team-report mount failed', e); }
    playersAll().then(function (l) { try { mount(l); } catch (e) { console.error('team-report mount failed', e); } });
  }

  window.MDM_TEAM_REPORT = { open: open, close: close, html: html, version: 1 };
})();
