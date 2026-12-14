/* مِضمار — ربط المكتبات بمصدر: «بيبني إيه» في التمرين، «طبّقه بالتمارين دي» في الدرس.
   الداتا من data/links-src.js — كل ربط جواه مصدره، واللي ملهوش مصدر مش بيترسم خالص. */
(function () {
  function L() { return window.MIDMAR_LINKS || { drill: {}, lesson: {} }; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function src(t) {
    return '<div class="muted" style="font-size:12px;margin-top:4px;line-height:1.65">' + esc(t) + '</div>';
  }
  function row(title, sub) {
    return '<div style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.07)">' +
      '<div style="line-height:1.7">' + esc(title) + '</div>' + src(sub) + '</div>';
  }
  /* الجملة الحرفية لازم تكون جملة فعلية من التمرين: لو هي نفس اسم المبدأ أو أقصر من ٣٠ حرف،
     الرابط الحرفي بيتشال والتمرين بيرجع للتصنيف العادي بدل سطر بيلف حول نفسه. */
  function normAr(x) {
    return String(x == null ? "" : x).replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي")
      .replace(/[^\u0621-\u064A0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function literalOK(p) {
    var q = normAr(p.quote), n = normAr(p.name || p.phrase);
    if (q.length < 30) return false;
    if (n && q === n) return false;
    return true;
  }
  /* الجملة بتتعرض كاملة؛ اللي وصل من الداتا مقصوص عند ٢٢٠ حرف بيتحط عليه «…» بدل ما يتقطع في نص الكلمة. */
  function cutQuote(q) {
    var t = String(q == null ? "" : q);
    if (t.length < 220) return t;
    return t.replace(/\s+\S*$/, "") + "…";
  }
  /* الصفات البدنية مش مبادئ لعب: بتتعرض تحت عنوان لوحدها بلا لينك */
  var PHYS = { P24: 1, P25: 1, P26: 1 };
  /* مبادئ التمرين من بياناته نفسها — لو مش موجودة، بيرجع null ويشتغل الاشتقاق القديم */
  function ownPrin(id) {
    var P = window.MIDMAR_LIBRARY_PACK; if (!P) return null;
    var d = null, ks = Object.keys(P.centers || {});
    for (var i = 0; i < ks.length && !d; i++) {
      var arr = (P.centers[ks[i]] || {}).drills || [];
      for (var j = 0; j < arr.length; j++) if (arr[j] && arr[j].id === id) { d = arr[j]; break; }
    }
    if (!d) return null;
    var pids = [d.principle_id, d.principle_id_2].filter(function (x, k, a) { return x && a.indexOf(x) === k; });
    if (!pids.length) return null;
    var byId = {}; (P.principles || []).forEach(function (p) { if (p && p.id) byId[p.id] = p; });
    var out = [];
    pids.forEach(function (pid) {
      if (!byId[pid]) return;
      out.push({ id: pid, name: byId[pid].name, via: "field", src: "من بيانات التمرين: حقل المبدأ " + pid });
    });
    return out.length ? out : null;
  }
  /* درس المبدأ: المعرّف الأول (P03 → prin-p03) وبعدين الاسم */
  function lessonIdx() {
    var byId = {}, byName = {};
    try {
      (window.MDM_SCI.prin.modules[0].lessons || []).forEach(function (l) {
        if (!l) return;
        byId[l.id] = 1;
        if (l.t) byName[String(l.t).trim()] = 1;
      });
    } catch (e) {}
    return { id: byId, name: byName };
  }
  function hasLesson(idx, p) {
    var k = "prin-" + String(p.id || "").toLowerCase();
    return !!(idx.id[k] || idx.name[String(p.name || "").trim()]);
  }
  /* ١) التمرين: «بيبني إيه» — مبادئ ليها درس في المكتبة · «هدف تدريب» — لسه ملهاش درس · «الصفة البدنية» */
  /* تمرين مالوش صف في links-src: بنبنيه من هدف التمرين (goal_id) ومبادئ الداتا اللي from_goals بتاعها فيه.
     لو السلسلة مش مكتملة، مفيش ربط — ومفيش سطر بيتعرض. */
  var _built = null;
  function builtLinks() {
    if (_built) return _built;
    _built = {};
    var P = window.MIDMAR_LIBRARY_PACK; if (!P) return _built;
    var goals = {}, prins = P.principles || [];
    (P.goals || []).forEach(function (g) { goals[g.id] = g; });
    var byGoal = {};
    prins.forEach(function (p) { (p.from_goals || []).forEach(function (g) { (byGoal[g] = byGoal[g] || []).push(p); }); });
    for (var k in (P.centers || {})) {
      ((P.centers[k] || {}).drills || []).forEach(function (d) {
        var gid = String(d.goal_id || ""), g = goals[gid];
        if (!g || !(byGoal[gid] || []).length) return;
        _built[d.id] = {
          topic: d.topic || "", goals: [gid],
          prin: byGoal[gid].map(function (p) {
            return { id: p.id, name: p.name, via: "field", src: "من هدف التمرين: " + gid + " — " + String(g.name || "") };
          }),
          sci: []
        };
      });
    }
    return _built;
  }
  function drillHtml(id) {
    /* المبدأ في بيانات التمرين نفسه (principle_id) أقوى من أي اشتقاق: بيتعرض الأول وبمصدره. */
    var own = ownPrin(id);
    var d = own ? { topic: "", goals: [], prin: own, sci: [] } : ((L().drill || {})[id] || builtLinks()[id]);
    if (!d || !(d.prin || []).length) return "";
    var idx = lessonIdx();
    var prin = [], goal = [], phys = [];
    d.prin.forEach(function (p) {
      var nm = String(p.name || "").trim();
      if (PHYS[p.id]) return phys.push(p);
      if (hasLesson(idx, p)) return prin.push(p);
      return goal.push(p);
    });
    function body(p) {
      if (p.via === "literal" && literalOK(p)) {
        return "من نص التمرين — بتبني مبدأ «" + String(p.name || p.phrase || "") + "»: «" + cutQuote(p.quote) + "»";
      }
      return p.src || "";
    }
    /* مفيش سطر بلا مصدر: الصف اللي مالوش جملة أو مصدر بيتشال، والقسم الفاضي ما بيتعرضش */
    function card(list, fn) {
      var rows = list.map(function (p) { return { p: p, t: fn(p) }; })
        .filter(function (x) { return String(x.t || "").trim().length > 0; });
      if (!rows.length) return "";
      return '<div class="xd-card">' + rows.map(function (x) { return row(x.p.name, x.t); }).join("") + "</div>";
    }
    var h = "";
    var cP = card(prin, body), cG = card(goal, function (p) { return p.src || ""; }), cH = card(phys, function (p) { return p.src || ""; });
    if (cP) h += '<div class="xd-sect">بيبني إيه</div>' + cP;
    if (cG) h += '<div class="xd-sect">هدف تدريب</div>' + cG;
    if (cH) h += '<div class="xd-sect">الصفة البدنية</div>' + cH;
    return h;
  }
  /* ٢) الدرس: «طبّقه بالتمارين دي» — بس لو فيه ٣ تمارين على الأقل بمصدر */
  function lessonHtml(id) {
    var d = (L().lesson || {})[id];
    if (!d || !(d.drills || []).length || d.drills.length < 3) return "";
    var n = d.drills.length;
    var rows = d.drills.slice(0, 5).map(function (x) { return row(x.name, x.src || ""); }).join("");
    var cnt = n >= 3 && n <= 10 ? ["", "", "", "تلاتة تمارين", "أربعة تمارين", "خمسة تمارين", "ستة تمارين", "سبعة تمارين", "تمانية تمارين", "تسعة تمارين", "عشرة تمارين"][n] : (n + " تمرين");
    return '<div class="xd-sect">طبّقه بالتمارين دي</div><div class="xd-card">' + rows +
      '<div class="muted" style="font-size:12px;margin-top:8px">' + cnt + " من مكتبة التمارين، والدرس نفسه بيسردهم.</div></div>";
  }
  function insert(app, html) {
    var xd = app.querySelector(".xd") || app;
    var d = document.createElement("div");
    d.id = "linkSec";
    d.innerHTML = html;
    var first = null;
    [].forEach.call(xd.children, function (c) {
      if (!first && (c.classList.contains("xd-panel") || c.classList.contains("xd-sect"))) first = c;
    });
    if (first) xd.insertBefore(d, first); else xd.appendChild(d);
  }
  /* الربط بيترسم بعد ما الشاشة تتفتح: بنلفّ دوال الفتح نفسها (زي ما كان الشغل القديم بيعمل)
     ونستنى الرسم يخلص. مفيش مراقب DOM — مفيش أي خطر لفة لا نهائية. */
  function attach(kind, id) {
    var app = document.getElementById("app");
    if (!app || !id) return;
    var old = document.getElementById("linkSec");
    if (old) old.remove();
    var html = kind === "drill" ? drillHtml(id) : lessonHtml(id);
    if (!html) return;
    insert(app, html);
  }
  function wrap(name, kind, argIdx) {
    var f = window.MDM && window.MDM[name];
    if (typeof f !== "function") return false;
    window.MDM[name] = function () {
      var out = f.apply(this, arguments);
      var id = arguments[argIdx];
      setTimeout(function () { attach(kind, id); }, 260);
      setTimeout(function () { attach(kind, id); }, 700);
      return out;
    };
    return true;
  }
  function boot(tries) {
    var ok = false;
    ok = wrap("openExercise", "drill", 0) || ok;
    ok = wrap("openCLess", "lesson", 0) || ok;
    ok = wrap("openCless", "lesson", 0) || ok;
    if (!ok && tries > 0) return setTimeout(function () { boot(tries - 1); }, 200);
  }
  boot(25);
})();
