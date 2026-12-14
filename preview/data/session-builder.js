/* مِضمار — بناء الحصة: تجميع تمارين، ترتيبها، وقت كل جزء، وورقة حصة A4 تتطبع أو تتشارك. */
(function () {
  function L(k, d) { try { var v = localStorage.getItem("mdm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem("mdm_" + k, JSON.stringify(v)); } catch (e) {} }
  function LB() { return window.MDM_LIB || null; }
  function dr(id) { var L = LB(); return (L && L.drill) ? L.drill(id) : null; }
  function to(m) { var L = LB(); if (L && L.toast) L.toast(m); }
  function bk() { var L = LB(); return (L && L.back) ? L.back() : "‹"; }
  function em(ic, t1, t2) { var L = LB(); return (L && L.empty) ? L.empty(ic, t1, t2) : ""; }
  function st() { var L = LB(); return (L && L.state) ? L.state : null; }
  function digits(s) { return String(s == null ? "" : s).replace(/[٠-٩]/g, function (c) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(c)); }); }
  function ar(n) { return digits(n); }
  function arb(n) { return String(n == null ? "" : n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".charAt(+d); }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function today() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function arDate(iso) {
    var p = String(iso || today()).split("-");
    if (p.length !== 3) return iso || "";
    var m = parseInt(p[1], 10), d = parseInt(p[2], 10), y = parseInt(p[0], 10);
    if (!(m >= 1 && m <= 12) || !d || !y) return iso || "";
    return ar(d) + " " + MONTHS[m - 1] + " " + ar(y);
  }

  /* ---------- المخزن ---------- */
  function all() {
    var v = L("sessions", []);
    return Object.prototype.toString.call(v) === "[object Array]" ? v : [];
  }
  function save(list) { S("sessions", list); }
  function activeId() { return L("sessActive", null); }
  function setActive(id) { S("sessActive", id); }
  function byId(id) {
    var a = all();
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function newId() { return "s" + Date.now().toString(36) + Math.floor(Math.random() * 900 + 100).toString(36); }

  /* يوم الخطة بتاع النهاردة — مصدر واحد للمرحلة ودقايق بلوك «تطبيق على الملعب» */
  function todayDay() {
    try {
      var P = window.MDM_PATH; if (!P) return null;
      var tn = Number(P.todayNo && P.todayNo()) || 1;
      var ds = (P.days && P.days()) || [];
      for (var i = 0; i < ds.length; i++) if (ds[i].no === tn) return ds[i];
    } catch (e) {}
    return null;
  }
  function todayApplyMin() {
    var d = todayDay(), bs = (d && d.blocks) || [], m = 0;
    for (var i = 0; i < bs.length; i++) if (String(bs[i].key) === "apply") m = parseInt(bs[i].minutes, 10) || 0;
    return m > 0 ? m : 60;
  }
  /* مراحل المكتبة اللي بتخص مرحلة المدرب دلوقتي. «تطوير الشباب» بتاخد «الشباب» معاها. */
  /* اسم مرحلة الخطة («الأساس») مش اسم مرحلة المكتبة («التأسيس») — الربط برقم المستوى،
     والاسم بيتستخدم لو الرقم مش معروف. المستوى ٣ بياخد «تطوير الشباب» و«الشباب» مع بعض. */
  var STAGE_PHASES = { 1: ["التأسيس"], 2: ["البراعم"], 3: ["تطوير الشباب", "الشباب"] };
  function todayPhases() {
    var d = todayDay(); if (!d) return null;
    var byNo = STAGE_PHASES[Number(d.stage)];
    if (byNo) return byNo;
    var nm = String(d.stageName || "");
    if (!nm) return null;
    if (nm.indexOf("تطوير") >= 0) return ["تطوير الشباب", "الشباب"];
    return [nm];
  }
  /* مدة التمرين جاهزة للعرض في المكتبة (نص فيه وسم ورقم عربي) — بنستخرج الرقم منها.
     المدة الخام رقم أو نص، فالاتنين بيشتغلوا. مفيش مدة ⇒ null. */
  function durMin(d) {
    if (!d) return null;
    var v = d.duration;
    if (typeof v === "number") return v > 0 ? Math.round(v) : null;
    var t = String(v == null ? "" : v).replace(/<[^>]*>/g, " ")
      .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); })
      .replace(/[\u06f0-\u06f9]/g, function (c) { return String(c.charCodeAt(0) - 0x6f0); });
    var m = t.match(/[0-9]+/);
    var n = m ? parseInt(m[0], 10) : 0;
    return n > 0 ? n : null;
  }
  /* نص المدة للعرض: ٢ ← «دقيقتين»، ٣ إلى ١٠ ← «دقايق»، والباقي «دقيقة» */
  function durTxt(m) {
    var n = Number(m) || 0;
    if (!n) return "";
    var w = (n === 2) ? "دقيقتين" : ((n >= 3 && n <= 10) ? "دقايق" : "دقيقة");
    return ar(n) + " " + w;
  }
  function create(name) {
    var a = all();
    var s = { id: newId(), name: name || ("حصة " + ar(a.length + 1)), date: today(), rest: 2, target: 60, items: [] };
    a.push(s); save(a); setActive(s.id);
    return s;
  }
  /* نسخة من حصة محفوظة: نفس التمارين والدقايق والهدف، بتاريخ النهارده، وبتتفتح على طول. */
  function copySession(sid) {
    var src = byId(sid); if (!src) return null;
    var a = all();
    var s = {
      id: newId(), name: (src.name || "حصة") + " (نسخة)", date: today(),
      rest: src.rest, target: src.target,
      items: (src.items || []).map(function (it) { return { d: it.d, m: it.m, n: it.n }; })
    };
    a.push(s); save(a); setActive(s.id);
    return s;
  }
  /* آخر حصة محفوظة قبل ٥ أيام على الأقل (حصة الأسبوع اللي فات). */
  function lastWeekSession() {
    var a = all(), best = null;
    var now = new Date(); now.setHours(0, 0, 0, 0);
    a.forEach(function (s) {
      var t = Date.parse(String(s.date || "").slice(0, 10) + "T00:00:00");
      if (!(t > 0)) return;
      var days = Math.round((now.getTime() - t) / 86400000);
      if (days >= 5 && (!best || t > best.t)) best = { s: s, t: t };
    });
    return best ? best.s : null;
  }
  function ensureActive() {
    var id = activeId(), s = id ? byId(id) : null;
    return s || create(null);
  }
  function targetOf(s) { var t = parseInt(s && s.target, 10); return (t > 0 ? t : 60); }
  function barState(s) {
    var a = actualMin(s), t = targetOf(s), d = a - t;
    if (!(s.items || []).length) return { key: "empty", label: "لسه فاضي", color: "#6F665C", pct: 0, diff: d };
    if (Math.abs(d) <= 5) return { key: "ok", label: "مظبوط", color: "#FFC24D", pct: 100, diff: d };
    if (d < 0) return { key: "short", label: "ناقص " + arb(-d) + " دقيقة", color: "#F07827", pct: Math.max(4, Math.round(a / t * 100)), diff: d };
    return { key: "over", label: "زيادة " + arb(d) + " دقيقة", color: "#D9503F", pct: 100, diff: d };
  }
  function totalMin(s) {
    var t = 0;
    (s.items || []).forEach(function (it) { t += Math.max(0, parseInt(it.m, 10) || 0); });
    return t;
  }
  function actualMin(s) {
    var n = (s.items || []).length;
    var rest = Math.max(0, parseInt(s.rest, 10) || 0);
    return totalMin(s) + (n > 1 ? rest * (n - 1) : 0);
  }

  /* ---------- التعديل ---------- */
  function add(drillId, silent) {
    var s = ensureActive();
    var a = all();
    for (var i = 0; i < a.length; i++) if (a[i].id === s.id) a[i] = s;
    /* دقايق التمرين من مدة التمرين نفسه؛ لو مفيش مدة، ١٠ */
    var _dd = dr(drillId), _mm = durMin(_dd);
    (s.items = s.items || []).push({ d: drillId, m: (_mm > 0 ? _mm : 10), n: "" });
    save(a);
    if (silent) return;
    var d = dr(drillId);
    to("اتضاف للحصة: " + ((d && d.name_ar) || drillId));
  }
  function mutate(sid, fn) {
    var a = all();
    for (var i = 0; i < a.length; i++) {
      if (a[i].id === sid) { fn(a[i]); save(a); return; }
    }
  }

  /* ---------- العرض ---------- */
  function listView() {
    var a = all().filter(function (s) { return s && (s.items || []).length; });
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>حصصي</h1>';
    if (false) {
      h += '<div class="card" style="margin-top:12px"><div style="line-height:1.9">تحب تبدأ حصة جديدة؟ هتتفتح فاضية وتتجمع فيها التمارين اللي تضيفها.</div>' +
        '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">' +
        '<button class="btn" onclick="MDM.sbNewYes()">أيوه، ابدأ حصة</button>' +
        '<button class="btn ghost" onclick="MDM.sbNewNo()">لأ، رجوع</button></div></div>';
    } else {
      h += '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" onclick="MDM.sbNewAsk()">حصة جديدة</button>' +
        '<button class="btn ghost" onclick="MDM.openSheet()">ابدأ من قالب</button>' +
        (lastWeekSession() ? '<button class="btn ghost" onclick="MDM.sbCopyLastWeek()">ابدأ من حصة الأسبوع اللي فات</button>' : '') + '</div>';
    }
    if (!a.length) {
      h += '<div class="card" style="margin-top:12px;line-height:1.95">ابدأ حصة جديدة، واختار التمارين من المكتبة، وحدّد دقايق كل تمرين، وبعدها اطبع ورقة الحصة. </div>';
      h += '<button class="btn wide" style="margin-top:12px" onclick="MDM.openLibrary()">افتح المكتبة</button>';
      return h;
    }
    h += '<div class="section-title"><h2>الحصص المحفوظة</h2><span class="muted">' + ar(a.length) + '</span></div>';
    h += a.slice().reverse().map(function (s) {
      return '<div class="row" onclick="MDM.sbOpen(\'' + s.id + '\')"><div><div class="ttl">' + esc(s.name) + '</div>' +
        '<div class="sub">' + arDate(s.date) + ' · ' + ar((s.items || []).length) + ' تمرين · ' + ar(totalMin(s)) + ' دقيقة' + (s.done ? '، اتنفّذت' : '') + '</div>' +
        '<button class="btn ghost" style="margin-top:8px;min-height:40px" onclick="event.stopPropagation();MDM.sbCopy(\'' + s.id + '\')">انسخ</button></div><span>‹</span></div>';
    }).join("");
    return h;
  }


  /* ---------- وضع الاختيار ---------- */
  function pickSel() { var v = L("sbPick", []); return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function pickToggle(id) {
    var a = pickSel(), i = a.indexOf(id);
    if (i >= 0) a.splice(i, 1); else a.push(id);
    S("sbPick", a);
    return a;
  }
  function pickBarText() {
    var a = pickSel();
    if (!a.length) return "لسه مختارتش حاجة";
    var n = a.length === 1 ? "تمرين واحد" : ar(a.length) + " تمارين";
    return n;
  }
  /* مجموع دقايق التمارين المختارة — بيتحسب من مدة كل تمرين في المكتبة وقت الرسم */
  function pickMin() {
    var a = pickSel(), t = 0;
    for (var i = 0; i < a.length; i++) { var m = durMin(dr(a[i])); t += (m > 0 ? m : 10); }
    return t;
  }
  function pickSumText() {
    var _id = activeId(), s = _id ? byId(_id) : null;
    var tgt = targetOf(s || {});
    return "المجموع " + ar(pickMin()) + (tgt ? (" من " + ar(tgt)) : "") + " دقيقة";
  }
  function pickView() {
    var LB2 = LB(), allD = (LB2 && LB2.all) ? LB2.all() : [];
    var q = String(L("sbPickQ", "") || "").trim();
    var sel = pickSel();
    /* نطاق القائمة: «مرحلتي» (الافتراضي) أو «كل المكتبة». العدد في الشريحة بيتحسب من نفس القائمة. */
    var ph = todayPhases();
    var scope = String(L("sbPickScope", "mine") || "mine");
    if (scope === "mine" && !ph) scope = "all";
    /* المرحلة من حزمة المكتبة بالمعرّف — عناصر قايمة الاختيار مش دايمًا شايلة phase */
    var PHB = {};
    (function () {
      var P0 = window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers;
      for (var c0 in (P0 || {})) ((P0[c0] || {}).drills || []).forEach(function (d0) { if (d0 && d0.id) PHB[d0.id] = String(d0.phase || ""); });
    })();
    var phaseOf = function (d) { return String((d && d.phase) || PHB[d && d.id] || ""); };
    var inScope = function (d) { return scope !== "mine" || (ph || []).indexOf(phaseOf(d)) >= 0; };
    var mineN = allD.filter(inScope).length;
    var allN = allD.length;
    var list = allD.filter(function (d) {
      if (!inScope(d)) return false;
      if (!q) return true;
      return (String(d.name_ar || "").indexOf(q) >= 0) || (String(d.id || "").indexOf(q) >= 0);
    });
    var h = '<button class="back" onclick="MDM.openMySessions()">' + bk() + '</button>';
    h += '<h1>ضيف تمارين للحصة</h1>';
    h += '<div class="chips" style="margin:0 0 10px">' +
      '<span class="chip ' + (scope === "mine" ? "on" : "") + '" onclick="MDM.sbPickScope(\'mine\')">مرحلتي ' + ar(mineN) + '</span>' +
      '<span class="chip ' + (scope === "all" ? "on" : "") + '" onclick="MDM.sbPickScope(\'all\')">كل المكتبة ' + ar(allN) + '</span>' +
      '</div>';
    h += '<div class="card"><input id="sbp-q" value="' + esc(q) + '" oninput="MDM.sbPickQ(this.value)" placeholder="دوّر باسم التمرين" style="width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit;font-family:inherit;font-size:15px">';
    h += '<div class="muted" style="margin-top:8px">' + ar(list.length) + ' تمرين' + (q ? ' فيه «' + esc(q) + '»' : '') + '</div></div>';
    if (!list.length) {
      h += em("search", "مفيش تمرين بالاسم ده", "جرّب كلمة أقصر");
    } else {
      h += '<div class="muted" id="sbp-sum" style="margin:12px 2px 0;font-weight:700">' + pickSumText() + '</div>';
      h += '<div class="card" style="margin-top:8px;padding:0">' + list.slice(0, 800).map(function (d) {
        var on = sel.indexOf(d.id) >= 0;
        var _mm = durMin(d), _meta = [];
        if (_mm) _meta.push(durTxt(_mm));
        if (d.age) _meta.push(String(d.age));
        return '<div class="sbp-row" data-id="' + esc(d.id) + '" onclick="MDM.sbPickT(this)" style="display:flex;align-items:center;gap:10px;padding:12px 12px;border-bottom:1px solid var(--line);' + (on ? 'background:rgba(240,120,39,.10)' : '') + '">' +
          '<span class="sbp-box' + (on ? ' on' : '') + '" style="flex:0 0 22px;width:22px;height:22px;border-radius:7px;border:1.5px solid ' + (on ? '#F07827' : '#6F665C') + ';background:' + (on ? '#F07827' : 'transparent') + ';color:#1A1000;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">' + (on ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A1000" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l4.5 4.5L19.5 6.5"/></svg>' : '') + '</span>' +
          '<span style="flex:1 1 auto;min-width:0">' + esc(d.name_ar || d.id) +
          (_meta.length ? '<span class="muted" style="display:block;font-size:13px;margin-top:2px">' + esc(_meta.join(' · ')) + '</span>' : '') +
          '</span></div>';
      }).join("") + '</div>';
    }
    h += '<div id="sbp-bar" style="position:fixed;left:0;right:0;bottom:78px;z-index:60;padding:10px 14px;background:#1B1B1B;border-top:1px solid #3A3630;box-shadow:0 -8px 18px rgba(0,0,0,.45);display:flex;gap:10px;align-items:center;flex-wrap:wrap">' +
      '<div id="sbp-count" style="flex:1 1 auto;font-weight:600">' + pickBarText() + '</div>' +
      '<button class="btn" onclick="MDM.sbPickAdd()">ضيفهم للحصة</button></div>';
    return h;
  }

  function editorView(sid) {
    var s = byId(sid);
    if (!s) return '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>حصصي</h1>' + em("content", "الحصة مش موجودة", "");
    setActive(s.id);
    var items = s.items || [];
    var h = '<button class="back" onclick="MDM.openMySessions()">' + bk() + '</button>';
    h += '<h1>' + esc(s.name) + '</h1>';
    h += '<div class="card"><div class="kv"><b>التاريخ</b><span>' + arDate(s.date) + '</span></div>' +
      (items.length ? '<div class="kv"><b>عدد التمارين</b><span id="sb-count" data-count="' + items.length + '">' + ar(items.length) + '</span></div>' : '') +
      (items.length ? '<div class="kv"><b>الراحة بين التمارين</b><span>' + ar(s.rest || 0) + ' دقيقة</span></div>' : '') +
      '</div>';
    if (items.length) {
      if (s.done) {
        h += '<div class="card" style="margin-top:12px"><div class="kv"><b>الحصة اتنفّذت</b><span>' + arDate(s.doneAt) + '</span></div>' +
          '<div class="kv"><b>الوقت الفعلي</b><span>' + ar(s.actual || 0) + ' دقيقة</span></div></div>' +
          '<button class="btn ghost wide" style="margin-top:10px" onclick="MDM.sbUndone(\'' + s.id + '\')">رجّعها غير منفّذة</button>';
      } else {
        var _dp = String(s.date || today()).split("-");
        var _ds = 'padding:7px 9px;border-radius:11px;border:1px solid var(--line);background:transparent;color:inherit;text-align:center';
        h += '<div class="card" style="margin-top:12px"><div class="kv"><b>تاريخ التنفيذ</b><span style="display:flex;gap:6px;align-items:center;justify-content:flex-end">' +
          '<input id="sb-done-d" type="text" inputmode="numeric" maxlength="2" dir="ltr" aria-label="اليوم" value="' + esc(arb(_dp[2] || "")) + '" placeholder="يوم" style="width:48px;' + _ds + '">' +
          '<input id="sb-done-m" type="text" inputmode="numeric" maxlength="2" dir="ltr" aria-label="الشهر" value="' + esc(arb(_dp[1] || "")) + '" placeholder="شهر" style="width:48px;' + _ds + '">' +
          '<input id="sb-done-y" type="text" inputmode="numeric" maxlength="4" dir="ltr" aria-label="السنة" value="' + esc(arb(_dp[0] || "")) + '" placeholder="سنة" style="width:70px;' + _ds + '">' +
          '</span></div>' +
          '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px"><span>الوقت الفعلي</span>' +
          '<input id="sb-actual" type="text" inputmode="numeric" dir="ltr" value="' + arb(actualMin(s)) + '" style="width:78px;padding:7px 9px;border-radius:11px;border:1px solid var(--line);background:transparent;color:inherit">' +
          '<span>دقيقة</span></div></div>' +
          '<button class="btn wide" style="margin-top:10px" onclick="MDM.sbDone(\'' + s.id + '\')">الحصة اتنفّذت</button>';
      }
    }

    var bs = barState(s);
    h += '<div class="card" style="margin-top:12px;padding:16px">' +
      '<div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap">' +
      '<div style="font-family:var(--fh);font-size:34px;font-weight:700;line-height:1.25">' + ar(actualMin(s)) + ' <span style="font-size:16px;font-weight:600">من ' + ar(targetOf(s)) + ' دقيقة</span></div>' +
      '<span style="font-weight:700;color:' + bs.color + '">' + bs.label + '</span></div>' +
      (function () {
        var w = 100, f = Math.max(2, Math.min(100, bs.pct));
        return '<svg class="sbbar" viewBox="0 0 100 12" preserveAspectRatio="none" width="100%" height="12" role="img" aria-label="' + bs.label + '" style="display:block;margin-top:12px">' +
          '<rect x="0" y="0" width="100" height="12" rx="6" fill="#3A3630"/>' +
          '<rect x="' + (w - f) + '" y="0" width="' + f + '" height="12" rx="6" fill="' + bs.color + '"/></svg>';
      })() +
      '<div style="margin-top:12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
      '<span>الهدف</span>' +
      '<input id="sb-target" type="text" inputmode="numeric" dir="ltr" value="' + arb(targetOf(s)) + '" onchange="MDM.sbTarget(\'' + s.id + '\',this.value)" style="width:78px;padding:7px 9px;border-radius:11px;border:1px solid var(--line);background:var(--surface);color:inherit;font-family:inherit;font-size:15px">' +
      '<span>دقيقة</span></div>' +
      (items.length ? '<div class="muted" id="sb-sum" style="margin-top:8px">وقت التمارين ' + ar(totalMin(s)) + ' دقيقة، والراحة ' + ar(actualMin(s) - totalMin(s)) + ' دقيقة</div>' : '') +
      '</div>';
    h += '<div class="section-title"><h2>التمارين</h2><span class="muted">بالترتيب</span></div>';
    h += '<button class="btn wide" onclick="MDM.sbPick()" style="margin-bottom:10px">ضيف تمارين</button>';
    if (!items.length) {
      h += '<div class="card" style="line-height:1.95">الحصة فاضية. اضغط «ضيف تمارين» واختار من المكتبة.</div>';
    } else {
      h += '<div id="sb-list" data-sid="' + s.id + '">';
      h += items.map(function (it, i) {
        var d = dr(it.d) || { id: it.d, name_ar: it.d };
        var thumb = (window.MIDMAR_DRILL_FIG_RAW ? window.MIDMAR_DRILL_FIG_RAW(d) : "");
        return '<div class="card" style="margin-top:10px">' +
          '<div class="sb-grip" style="display:flex;align-items:center;justify-content:center;width:34px;min-height:34px;border-radius:9px;border:1px solid var(--line);color:#b9b2a6;font-size:16px;cursor:grab;touch-action:none">⋮⋮</div>' +
          '<div style="display:flex;align-items:flex-start;gap:10px">' +
          (thumb ? '<div aria-hidden="true" style="flex:0 0 96px;width:96px;border-radius:12px;overflow:hidden;background:#191817;border:1px solid var(--line)">' + thumb.replace('<svg ', '<svg style="width:100%;height:auto;display:block" ') + '</div>' : '') +
          '<div style="flex:1 1 auto;font-family:var(--fh);font-size:calc(var(--base)*1.02);line-height:1.5">' + ar(i + 1) + '. ' + esc(d.name_ar || d.id) + '</div></div>' +
          '<div style="display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap">' +
          '<button class="btn" style="padding:6px 10px;font-size:14px" onclick="MDM.openExercise(\'' + it.d + '\')">افتح التمرين</button>' +
          '<button class="btn ghost" style="padding:6px 10px;font-size:14px" onclick="MDM.sbMove(\'' + s.id + '\',' + i + ',-1)">↑ فوق</button>' +
          '<button class="btn ghost" style="padding:6px 10px;font-size:14px" onclick="MDM.sbMove(\'' + s.id + '\',' + i + ',1)">↓ تحت</button>' +
          '<span style="flex:1 1 auto"></span>' +
          '<button class="btn ghost sb-del" style="padding:6px 10px;font-size:14px" onclick="MDM.sbDelAsk(this,\'' + s.id + '\',' + i + ')">حذف</button></div>' +
          '<div style="display:flex;align-items:center;gap:10px;margin-top:10px">' +
          '<span class="muted">الدقايق</span>' +
          '<input type="text" inputmode="numeric" dir="ltr" min="1" max="180" value="' + arb(parseInt(it.m, 10) || 10) + '" onchange="MDM.sbMin(\'' + s.id + '\',' + i + ',this.value)" style="width:88px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit;font-family:inherit;font-size:15px">' +
          '</div>' +
          '<div style="margin-top:10px"><input placeholder="ملاحظة المدرب" value="' + esc(it.n || "") + '" onchange="MDM.sbNote(\'' + s.id + '\',' + i + ',this.value)" style="width:100%;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit;font-family:inherit;font-size:14.5px"></div>' +
          '</div>';
      }).join("");
      h += '</div>';
    }
    h += '<div class="section-title"><h2>الورقة</h2></div>';
    h += '<div class="card"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<span class="muted">راحة بين التمارين (دقايق)</span>' +
      '<input type="text" inputmode="numeric" dir="ltr" min="0" max="30" value="' + arb(parseInt(s.rest, 10) || 0) + '" onchange="MDM.sbRest(\'' + s.id + '\',this.value)" style="width:88px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);background:var(--surface);color:inherit;font-family:inherit;font-size:15px">' +
      '</div>' +
      (actualMin(s) > 0 ? '<div style="margin-top:10px" class="muted">الوقت الفعلي مع الراحة: ' + ar(actualMin(s)) + ' دقيقة</div>' : '') + '</div>';
    h += '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">' +
      (items.length
        ? '<button class="btn" onclick="MDM.sbPrint(\'' + s.id + '\')">صدّر ورقة الحصة</button>'
        : '<button class="btn" disabled style="opacity:.45">صدّر ورقة الحصة</button>' +
          '<div class="muted" style="flex:1 1 100%;line-height:1.8">الورقة فاضية، ضيف تمارين الأول وبعدها اطبع.</div>') +
      '<button class="btn ghost" onclick="MDM.sbCopy(\'' + s.id + '\')">انسخ الحصة</button>' +
      '<button class="btn ghost" onclick="MDM.sbRename(\'' + s.id + '\')">اسم الحصة</button>' +
      '<button class="btn ghost" onclick="MDM.sbDeleteSession(\'' + s.id + '\')">امسح الحصة</button></div>';
    return h;
  }

  /* ---------- ورقة A4 ---------- */
  function stepsOf(d) {
    var st = d.steps;
    if (Object.prototype.toString.call(st) === "[object Array]") return st.filter(function (x) { return String(x || "").trim(); });
    if (typeof st === "string" && st.trim()) return st.split(/\s*\|\s*|\n+/).filter(Boolean);
    return [];
  }
  function svgOf(d) {
    try {
      if (typeof MIDMAR_DRILL_ANIM !== "function") return "";
      var html = MIDMAR_DRILL_ANIM(d) || "";
      var m = html.match(/<svg[\s\S]*?<\/svg>/);
      return m ? m[0] : "";
    } catch (e) { return ""; }
  }

  function sheetHtml(sid) {
    var s = byId(sid);
    if (!s) return "";
    var items = s.items || [];
    var rows = items.map(function (it, i) {
      var d = dr(it.d) || { id: it.d, name_ar: it.d };
      return { i: i + 1, id: d.id, name: d.name_ar || d.id, m: parseInt(it.m, 10) || 0, n: it.n || "", d: d };
    });
    var _st = st(); var coach = (_st && _st.profile) || {};
    var coachName = coach.name || "محمد علي";
    var coachPhone = coach.phone || "+201094099234";

    var h = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<style>' +
      '@font-face{font-family:Cairo;src:url("ce-fonts/fonts/cairo-arabic-400.woff2") format("woff2");font-weight:400;}' +
      '@font-face{font-family:Cairo;src:url("ce-fonts/fonts/cairo-arabic-700.woff2") format("woff2");font-weight:700;}' +
      '@page{size:A4;margin:12mm}' +
      'body{font-family:Cairo,system-ui,sans-serif;color:#1b1b1b;margin:0;font-size:11.5pt;line-height:1.75}' +
      'h1{font-size:20pt;margin:0 0 2mm}' +
      '.meta{color:#555;font-size:10.5pt;margin-bottom:5mm}' +
      'table{width:100%;border-collapse:collapse;margin:0 0 5mm}' +
      'th,td{border:1px solid #bbb;padding:2mm 2.5mm;font-size:10.5pt;text-align:right}' +
      'th{background:#f1efe9}' +
      '.ex{border:1px solid #ccc;border-radius:3mm;padding:3mm;margin:0 0 4mm;page-break-inside:avoid}' +
      '.exh{display:flex;justify-content:space-between;align-items:baseline;gap:3mm;border-bottom:1px solid #e2ded4;padding-bottom:2mm;margin-bottom:2mm}' +
      '.exn{font-weight:700;font-size:13pt}' +
      '.exi{color:#666;font-size:9.5pt}' +
      '.exm{color:#8a3b12;font-weight:700;font-size:11pt;white-space:nowrap}' +
      'ol{margin:0;padding-inline-start:6mm}' +
      'li{margin:0 0 1.2mm}' +
      '.note{margin-top:2mm;background:#f7f5ef;border-radius:2mm;padding:2mm 3mm;font-size:10.5pt}' +
      '.fig{margin-top:3mm;width:74mm}' +
      '.fig svg{width:100%;height:auto;display:block}' +
      '.tot{display:flex;gap:6mm;justify-content:space-between;border-top:2px solid #1b1b1b;padding-top:2mm;margin-top:2mm;font-weight:700}' +
      '.ft{margin-top:6mm;color:#777;font-size:9pt;display:flex;justify-content:space-between}' +
      '</style></head><body>';

    h += '<h1>' + esc(s.name) + '</h1>';
    var _why = (function () { try { var _m = JSON.parse(localStorage.getItem('mdm_proReason') || '{}'); return _m[sid] || ''; } catch (e) { return ''; } })();
    if (_why) h += '<div class="note" style="margin-bottom:5mm"><b>سبب الحصة:</b> ' + esc(_why) + '</div>';
    h += '<div class="meta">' + arDate(s.date) + ' · المدرب ' + esc(coachName) + ' · ' + '<bdi dir="ltr" style="unicode-bidi:isolate">' + esc(digits(coachPhone)) + '</bdi>' + '</div>';

    h += '<table><tr><th style="width:12mm">#</th><th>التمرين</th><th style="width:22mm">الدقايق</th></tr>' +
      rows.map(function (r) {
        return '<tr><td>' + ar(r.i) + '</td><td>' + esc(r.name) + '</td><td>' + ar(r.m) + '</td></tr>';
      }).join("") + '</table>';

    h += rows.map(function (r) {
      var steps = stepsOf(r.d);
      var fig = svgOf(r.d);
      var x = '<div class="ex"><div class="exh"><div><span class="exn">' + ar(r.i) + '. ' + esc(r.name) + '</span></div>' +
        '<span class="exm">' + ar(r.m) + ' دقيقة</span></div>';
      if (steps.length) {
        x += '<ol>' + steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join("") + '</ol>';
      }
      if (r.n) x += '<div class="note">ملاحظة المدرب: ' + esc(r.n) + '</div>';
      if (fig) x += '<div class="fig">' + fig + '</div>';
      return x + '</div>';
    }).join("");

    h += '<div class="tot"><span>زمن التمارين: ' + ar(totalMin(s)) + ' دقيقة</span>' +
      '<span>الوقت الفعلي مع الراحة: ' + ar(actualMin(s)) + ' دقيقة</span></div>';
    h += '<div class="ft"><span>مِضمار — مساحة العمل الرياضية</span><span>' + esc(coachName) + ' · ' + '<bdi dir="ltr" style="unicode-bidi:isolate">' + esc(digits(coachPhone)) + '</bdi>' + '</span></div>';
    return h + '</body></html>';
  }

  function print(sid) {
    var html = sheetHtml(sid);
    if (!html) return;
    var s = byId(sid) || {};
    try {
      if (window.MidmarNative && window.MidmarNative.printHtml) {
        window.MidmarNative.printHtml(html, String(s.name || "ورقة حصة"));
        return;
      }
    } catch (e) {}
    var w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 400); }
    else to("الطباعة مش متاحة هنا");
  }

  function isoOk(v) { return /^\d{4}-\d{2}-\d{2}$/.test(String(v || "")) && !!Date.parse(String(v) + "T00:00:00"); }
  function markDone(sid, min, dateIso) {
    mutate(sid, function (s) {
      s.done = true;
      var _d = digits(dateIso);
      s.doneAt = isoOk(_d) ? _d : (isoOk(s.date) ? s.date : today());
      s.actual = Math.max(1, Math.min(600, parseInt(digits(min), 10) || actualMin(s)));
    });
  }
  function unmarkDone(sid) { mutate(sid, function (s) { delete s.done; delete s.doneAt; delete s.actual; }); }
  /* ---------- حصة ٦٠ دقيقة: تجميع تمارين القايمة المعروضة على بنية إحماء · رئيسي · تهدئة ---------- */
  function blockOf(d) {
    var b = String((d && d.block) || "").trim();
    if (!b) { var bs = (d && d.blocks) || []; b = bs.length ? String(bs[0]) : ""; }
    return b;
  }
  function build60(ids, label) {
    var list = [], seen = {}, i;
    for (i = 0; i < (ids || []).length; i++) {
      var d = dr(ids[i]);
      if (d && !seen[d.id]) { seen[d.id] = 1; list.push(d); }
    }
    if (!list.length) { to("مفيش تمارين في الفلتر"); return null; }
    var REST = 2;
    function mins(d) { var m = durMin(d); return m > 0 ? m : 10; }
    var W = [], M = [], C = [];
    for (i = 0; i < list.length; i++) {
      var b = blockOf(list[i]);
      if (b.indexOf("إحماء") >= 0 || b.indexOf("تسخين") >= 0) W.push(list[i]);
      else if (b.indexOf("تهدئة") >= 0 || b.indexOf("ختام") >= 0) C.push(list[i]);
      else M.push(list[i]);
    }
    if (!M.length) M = list.slice();
    function uniqMinutes(arr) {
      var o = {}, out = [];
      for (var k = 0; k < arr.length; k++) { var v = mins(arr[k]); if (!o[v]) { o[v] = 1; out.push(v); } }
      out.sort(function (x, y) { return x - y; });
      return out;
    }
    var Wm = uniqMinutes(W), Mm = uniqMinutes(M), Cm = uniqMinutes(C);
    var best = null;
    function consider(useW, useC, k, wv, cvs, mvs) {
      var n = (useW ? 1 : 0) + k + (useC ? 1 : 0);
      if (n < 2) return;
      var sum = (useW ? wv : 0) + (useC ? cvs : 0);
      for (var q = 0; q < mvs.length; q++) sum += mvs[q];
      var total = sum + REST * (n - 1);
      var score = Math.abs(total - 60) * 10 - (useW ? 6 : 0) - (useC ? 6 : 0) - k;
      if (!best || score < best.score) best = { score: score, useW: useW, useC: useC, wv: wv, cvs: cvs, mvs: mvs.slice() };
    }
    for (var k = 1; k <= 3; k++) {
      (function (kk) {
        var idx = [];
        function rec(depth, start) {
          if (depth === kk) {
            var wcount = W.length ? Wm.length : 1, ccount = C.length ? Cm.length : 1;
            for (var wi = 0; wi < wcount; wi++) {
              var useW = W.length ? true : false, wv = W.length ? Wm[wi] : 0;
              for (var ci = 0; ci < ccount; ci++) {
                var useC = C.length ? true : false, cvs = C.length ? Cm[ci] : 0;
                var mvs = [];
                for (var q = 0; q < idx.length; q++) mvs.push(Mm[idx[q]]);
                consider(useW, useC, kk, wv, cvs, mvs);
              }
            }
            return;
          }
          for (var j = start; j < Mm.length; j++) { idx.push(j); rec(depth + 1, j); idx.pop(); }
        }
        rec(0, 0);
      })(k);
    }
    if (!best) return null;
    function take(arr, v, used) {
      for (var a1 = 0; a1 < arr.length; a1++) if (mins(arr[a1]) === v && !used[arr[a1].id]) return arr[a1];
      for (var a2 = 0; a2 < arr.length; a2++) if (!used[arr[a2].id]) return arr[a2];
      return null;
    }
    var used = {}, picks = [];
    if (best.useW) { var pw = take(W, best.wv, used); if (pw) { used[pw.id] = 1; picks.push(pw); } }
    for (var q2 = 0; q2 < best.mvs.length; q2++) { var pm = take(M, best.mvs[q2], used); if (pm) { used[pm.id] = 1; picks.push(pm); } }
    if (best.useC) { var pc = take(C, best.cvs, used); if (pc) { used[pc.id] = 1; picks.push(pc); } }
    if (picks.length < 2) { to("مفيش تمارين كفاية في الفلتر"); return null; }
    var tot = REST * (picks.length - 1);
    for (var z = 0; z < picks.length; z++) tot += mins(picks[z]);
    /* الاسم بيتحسب من مجموع التمارين نفسه، مش من الرقم المطلوب */
    var sess = create("حصة " + arb(tot) + " دقيقة");
    mutate(sess.id, function (x) {
      x.target = 60; x.rest = REST;
      x.items = picks.map(function (dd) { return { d: dd.id, m: mins(dd), n: "" }; });
    });
    setActive(sess.id);
    to("حصة " + arb(tot) + " دقيقة: " + arb(picks.length) + " تمارين" + (tot < 60 ? "، ناقص " + arb(60 - tot) + " دقيقة" : ""));
    return sess.id;
  }

  window.MIDMAR_SB = {
    markDone: markDone, unmarkDone: unmarkDone,
    all: all, byId: byId, create: create, add: add, mutate: mutate, build60: build60,
    addMany: function (ids) { for (var i = 0; i < ids.length; i++) add(ids[i], true); },
    listView: listView, editorView: editorView, sheetHtml: sheetHtml, print: print,
    totalMin: totalMin, actualMin: actualMin, ensureActive: ensureActive, activeId: activeId, setActive: setActive,
    pickView: pickView, pickToggle: pickToggle, pickSel: pickSel, pickBarText: pickBarText, pickSumText: pickSumText, pickMin: pickMin,
    targetOf: targetOf, barState: barState,
    copySession: copySession, lastWeekSession: lastWeekSession
  };
})();
