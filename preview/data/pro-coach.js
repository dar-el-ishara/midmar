/* مِضمار — «المدرب المحترف»: مكان واحد بيجمع اللي بيفرّق المدرب عن أي حد بيدي تمارين */
(function () {
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v === undefined || v === null ? "" : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function num(v) { return '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">' + ar(v) + "</span>"; }
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function L(k, d) { try { var v = localStorage.getItem("mdm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem("mdm_" + k, JSON.stringify(v)); } catch (e) {} }
  function go(r) { if (window.MDM_GO) window.MDM_GO(r); }
  function bk() { return '<span style="font-size:20px">›</span> '; }
  function card(inner, style) { return '<div class="card" style="margin-top:12px;' + (style || "") + '">' + inner + '</div>'; }
  function TA(id, ph, val) {
    return '<textarea id="' + id + '" placeholder="' + esc(ph) + '" style="width:100%;min-height:86px;padding:11px 12px;border-radius:12px;border:1px solid #C98B3E;background:#1F1D1B;color:#F5EFE6;font-family:inherit;font-size:15px;line-height:1.8">' + esc(val || "") + '</textarea>';
  }
  function IN(id, ph, val, type) {
    return '<input id="' + id + '" type="' + (type || "text") + '" placeholder="' + esc(ph) + '" value="' + esc(val || "") + '" style="width:100%;padding:11px 12px;border-radius:12px;border:1px solid #C98B3E;background:#1F1D1B;color:#F5EFE6;font-family:inherit;font-size:15px" />';
  }
  function gv(id) { var e = document.getElementById(id); return e ? String(e.value || "").trim() : ""; }
  function dtAr(iso) {
    try {
      var d = new Date(iso), p = function (n) { return n < 10 ? "0" + n : "" + n; };
      return num(d.getDate()) + "/" + num(d.getMonth() + 1) + "/" + num(d.getFullYear()) + " · " + num(p(d.getHours())) + ":" + num(p(d.getMinutes()));
    } catch (e) { return ""; }
  }
  function sbs() { return (window.MIDMAR_SB && MIDMAR_SB.all) ? (MIDMAR_SB.all() || []) : []; }
  function reasons() { return L("proReason", {}); }
  function reviews() { var a = L("proReview", []); return Object.prototype.toString.call(a) === "[object Array]" ? a : []; }
  function cnt(n, one, none) { return n ? num(n) + ' ' + one : none; }
  function parents() { return L("proParents", {}); }

  /* ---------- الشاشة الرئيسية ---------- */
  function view() {
    var ss = sbs(), rs = reasons(), noWhy = 0;
    ss.forEach(function (s) { if (!rs[s.id]) noWhy++; });
    var rv = reviews().length, pn = 0;
    var pobj = parents();
    Object.keys(pobj).forEach(function (k) { pn += (pobj[k] || []).length; });
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>المدرب المحترف</h1>';
    h += card('<div style="line-height:1.95">ستة حاجات بتفرّق المدرب عن أي حد بيدي تمارين: سبب مكتوب لكل حصة · قياس قبل وبعد · شدة حقيقية مسجلة · مراجعة نفسه بعد الحصة · إدارة الناس · توثيق. كلهم هنا في مكان واحد.</div>');
    h += '<div class="section-title"><h2>حالة الشغل عندك</h2></div>';
    var _s1 = (noWhy ? num(noWhy) + ' حصة من غير سبب مكتوب' : 'كل حصة ليها سبب مكتوب');
    var _s2 = cnt(rv, 'مراجعة', 'مفيش مراجعات');
    var _s3 = cnt(pn, 'ملاحظة أهل', 'مفيش ملاحظات أهل');
    h += '<div class="statline">' + [_s1, _s2, _s3].map(function (t, i) {
      return '<span class="seg">' + (i ? '<span class="dot">·</span>' : '') + t + '</span>';
    }).join('') + '</div>';
    h += '<div class="row" onclick="MDM_PRO.openReason()"><div><div class="ttl">سبب الحصة</div><div class="sub">' + (noWhy ? num(noWhy) + ' حصة من غير سبب مكتوب' : 'كل حصة ليها سبب مكتوب') + '</div></div><span>‹</span></div>';
    h += '<div class="row" onclick="MDM_PLAYERS.openList()"><div><div class="ttl">قياس قبل وبعد</div><div class="sub">القياسات والاختبارات في ملف كل لاعب</div></div><span>‹</span></div>';
    h += '<div class="row" onclick="MDM.openLoadCalc()"><div><div class="ttl">الشدة الحقيقية</div><div class="sub">حمل الجلسة من كلام اللاعب، مش من تقديرك</div></div><span>‹</span></div>';
    h += '<div class="row" onclick="MDM_PRO.openReview()"><div><div class="ttl">مراجعة ٦٠ ثانية</div><div class="sub">' + (rv ? num(rv) + ' مراجعة محفوظة' : 'لسه مفيش مراجعة') + '</div></div><span>‹</span></div>';
    h += '<div class="row" onclick="MDM_PRO.openParents()"><div><div class="ttl">ملف الأهل</div><div class="sub">' + (pn ? num(pn) + ' ملاحظة محفوظة' : 'مين وليه · إيه اللي اتقال · إيه اللي اتفق عليه') + '</div></div><span>‹</span></div>';
    h += '<div class="row" onclick="MDM.openMySessions()"><div><div class="ttl">التوثيق</div><div class="sub">ورقة الحصة اللي تسلمها وتفضل معاك</div></div><span>‹</span></div>';
    return h;
  }

  /* ---------- سبب الحصة ---------- */
  function reasonView() {
    var ss = sbs(), rs = reasons();
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>سبب الحصة</h1>';
    h += card('<div style="line-height:1.95">مفيش حصة من غير سبب. السؤال واحد: إيه المشكلة اللي الحصة دي بتعالجها؟ السبب بيتخزن مع الحصة وبيظهر في ورقتها.</div>');
    if (!ss.length) {
      h += card('<div style="line-height:1.95">لسه مفيش حصص محفوظة.</div><button class="btn wide" style="margin-top:12px" onclick="MDM.openMySessions()">افتح حصصي</button>');
      return h;
    }
    h += '<div class="section-title"><h2>حصصك</h2></div><div class="muted" style="margin:0 0 10px;text-align:right">' + num(ss.length) + ' حصة محفوظة</div>';
    h += ss.slice().reverse().map(function (s) {
      var why = rs[s.id];
      return '<div class="row" onclick="MDM_PRO.reasonOne(\'' + s.id + '\')"><div><div class="ttl">' + esc(s.name || "حصة") + '</div>' +
        '<div class="sub">' + (why ? esc(why) : 'من غير سبب مكتوب') + '</div></div><span>‹</span></div>';
    }).join("");
    return h;
  }
  function reasonOne(sid) {
    var s = (window.MIDMAR_SB && MIDMAR_SB.byId) ? MIDMAR_SB.byId(sid) : null;
    var rs = reasons();
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>سبب الحصة</h1>';
    h += '<div class="section-title"><h2>' + esc((s && s.name) || "حصة") + '</h2></div>';
    h += card('<div style="line-height:1.9;margin-bottom:10px">إيه المشكلة اللي الحصة دي بتعالجها؟</div>' + TA("pr-why", "مثال: الفريق بيخسر الكورة في الخروج من الضغط", rs[sid] || ""));
    h += '<button class="btn wide" style="margin-top:12px" onclick="MDM_PRO.saveReason(\'' + sid + '\')">حفظ السبب</button>';
    h += '<div class="muted" id="pr-msg" style="margin-top:8px"></div>';
    return h;
  }
  function saveReason(sid) {
    var t = gv("pr-why");
    var rs = reasons();
    if (!t) { var m = document.getElementById("pr-msg"); if (m) m.textContent = "اكتب السبب الأول."; return; }
    rs[sid] = t; S("proReason", rs);
    var m2 = document.getElementById("pr-msg"); if (m2) m2.textContent = "اتحفظ. السبب مربوط بالحصة.";
  }
  /* شاشة بداية الحصة: السبب إجباري قبل الإنشاء */
  function reasonNew() {
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>قبل ما تبدأ</h1>';
    h += card('<div style="line-height:1.95;margin-bottom:10px">إيه المشكلة اللي الحصة دي بتعالجها؟ من غير جواب، الحصة دي مش خطة، دي تمرين متجمّع.</div>' + TA("pr-new-why", "مثال: الظهير بيتأخر في الرجوع بعد الهجمة"));
    h += '<button class="btn wide" style="margin-top:12px" onclick="MDM_PRO.newSave()">ابدأ الحصة بالسبب ده</button>';
    h += '<button class="btn ghost wide" style="margin-top:8px" onclick="MDM_PRO.newSaveSkip()">ابدأ دلوقتي</button>';
    h += '<button class="btn ghost wide" style="margin-top:8px" onclick="MDM.back()">رجوع</button>';
    h += '<div class="muted" id="pr-new-msg" style="margin-top:8px"></div>';
    return h;
  }
  function newSave() {
    var t = gv("pr-new-why");
    var s = MIDMAR_SB.create(null);
    if (t) { var rs = reasons(); rs[s.id] = t; S("proReason", rs); }
    go({ n: "mysession", id: s.id });
  }
  /* «ابدأ دلوقتي»: السبب اختياري، بيتكتب بعدين من شاشة الحصة */
  function newSaveSkip() {
    var s = MIDMAR_SB.create(null);
    go({ n: "mysession", id: s.id });
  }

  /* ---------- مراجعة ٦٠ ثانية ---------- */
  function reviewView() {
    var a = reviews().slice().reverse();
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>مراجعة ٦٠ ثانية</h1>';
    h += card('<div style="line-height:1.95">بعد كل حصة، دقيقة واحدة: إيه اللي نفع؟ وإيه اللي هتغيّره المرة الجاية؟ اللي مش مكتوب بيتنسي.</div>' +
      '<div style="margin-top:10px">' + TA("pr-rv-good", "إيه اللي نفع في الحصة؟") + '</div>' +
      '<div style="margin-top:8px">' + TA("pr-rv-chg", "إيه اللي هتغيّره المرة الجاية؟") + '</div>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM_PRO.saveReview()">احفظ المراجعة</button>' +
      '<div class="muted" id="pr-rv-msg" style="margin-top:8px"></div>');
    if (!a.length) { h += card('<div style="line-height:1.95">لسه مفيش مراجعات محفوظة.</div>'); return h; }
    h += '<div class="section-title"><h2>المراجعات</h2></div><div class="muted" style="margin:0 0 10px;text-align:right">' + cnt(a.length, 'مراجعة محفوظة', 'مفيش مراجعات') + '</div>';
    h += a.map(function (r) {
      return card('<div class="muted">' + dtAr(r.ts) + '</div>' +
        '<div style="line-height:1.9;margin-top:6px"><b>نفع:</b> ' + esc(r.good) + '</div>' +
        (r.change ? '<div style="line-height:1.9"><b>هيتغيّر:</b> ' + esc(r.change) + '</div>' : ''));
    }).join("");
    return h;
  }
  function saveReview() {
    var g = gv("pr-rv-good"), c = gv("pr-rv-chg");
    if (!g && !c) { var m = document.getElementById("pr-rv-msg"); if (m) m.textContent = "اكتب حاجة واحدة على الأقل."; return; }
    var a = reviews(); a.push({ ts: new Date().toISOString(), good: g, change: c }); S("proReview", a);
    var m2 = document.getElementById("pr-rv-msg"); if (m2) m2.textContent = "اتحفظت.";
    go({ n: "proReview" });
  }

  /* ---------- ملف الأهل ---------- */
  function dbAll() {
    return new Promise(function (res) {
      if (!window.indexedDB) return res([]);
      var r = indexedDB.open("midmar_players", 1);
      r.onupgradeneeded = function (e) { var d = e.target.result; if (!d.objectStoreNames.contains("players")) d.createObjectStore("players", { keyPath: "id" }); };
      r.onsuccess = function () {
        var d = r.result;
        try {
          var q = d.transaction("players", "readonly").objectStore("players").getAll();
          q.onsuccess = function () { res(q.result || []); };
          q.onerror = function () { res([]); };
        } catch (e) { res([]); }
      };
      r.onerror = function () { res([]); };
    });
  }
  function parentsList() {
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>ملف الأهل</h1>';
    h += card('<div style="line-height:1.95">لكل لاعب: مين وليه، مين بيتكلم مع مين، إيه اللي اتقال، وإيه اللي متفق عليه. ده أكتر حاجة بتوقع المدرب الشاب.</div>');
    h += '<div id="pr-parents-list"><div class="muted" style="margin-top:12px">بحمّل اللاعبين…</div></div>';
    dbAll().then(function (list) {
      var el = document.getElementById("pr-parents-list");
      if (!el) return;
      if (!list.length) {
        el.innerHTML = card('<div style="line-height:1.95">مفيش لاعبين مسجلين لسه.</div><button class="btn wide" style="margin-top:12px" onclick="MDM_PLAYERS.openAdd()">ضيف لاعب</button>');
        return;
      }
      var pobj = parents();
      el.innerHTML = list.map(function (p) {
        var n = (pobj[p.id] || []).length;
        return '<div class="row" onclick="MDM_PRO.parentsOne(\'' + p.id + '\')"><div><div class="ttl">' + esc(p.name || "لاعب") + '</div>' +
          '<div class="sub">' + (n ? num(n) + ' ملاحظة' : 'لسه مفيش ملاحظات') + '</div></div><span>‹</span></div>';
      }).join("");
    });
    return h;
  }
  function parentsOne(pid) {
    var pobj = parents(), list = pobj[pid] || [];
    var h = '<button class="back" onclick="MDM.back()">' + bk() + '</button><h1>ملف الأهل</h1>';
    h += '<div class="section-title"><h2>ملاحظة جديدة</h2></div>';
    h += card(IN("pr-who", "مين؟ (اسم ولي الأمر)") +
      '<div style="margin-top:8px">' + IN("pr-rel", "صلة القرابة (أب · أم · أخ · غير ذلك)") + '</div>' +
      '<div style="margin-top:8px">' + IN("pr-phone", "رقم التواصل", "", "tel") + '</div>' +
      '<div style="margin-top:8px">' + TA("pr-said", "إيه اللي اتقال؟") + '</div>' +
      '<div style="margin-top:8px">' + TA("pr-agreed", "إيه اللي متفق عليه؟") + '</div>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM_PRO.saveParent(\'' + pid + '\')">احفظ الملاحظة</button>' +
      '<div class="muted" id="pr-p-msg" style="margin-top:8px"></div>');
    h += '<div class="section-title"><h2>الملاحظات</h2></div><div class="muted" style="margin:0 0 10px;text-align:right">' + cnt(list.length, 'ملاحظة', 'مفيش ملاحظات') + '</div>';
    if (!list.length) h += card('<div style="line-height:1.95">لسه مفيش ملاحظات على اللاعب ده.</div>');
    else h += list.slice().reverse().map(function (x) {
      return card('<div class="muted">' + dtAr(x.ts) + '</div>' +
        '<div style="line-height:1.9;margin-top:6px"><b>' + esc(x.who || "—") + '</b>' + (x.rel ? ' · ' + esc(x.rel) : '') + (x.phone ? ' · ' + num(x.phone) : '') + '</div>' +
        (x.said ? '<div style="line-height:1.9"><b>اتقال:</b> ' + esc(x.said) + '</div>' : '') +
        (x.agreed ? '<div style="line-height:1.9"><b>اتفقنا:</b> ' + esc(x.agreed) + '</div>' : ''));
    }).join("");
    return h;
  }
  function saveParent(pid) {
    var o = { ts: new Date().toISOString(), who: gv("pr-who"), rel: gv("pr-rel"), phone: gv("pr-phone"), said: gv("pr-said"), agreed: gv("pr-agreed") };
    if (!o.who && !o.said && !o.agreed) { var m = document.getElementById("pr-p-msg"); if (m) m.textContent = "اكتب مين، أو إيه اللي اتقال."; return; }
    var pobj = parents(); pobj[pid] = pobj[pid] || []; pobj[pid].push(o); S("proParents", pobj);
    go({ n: "proParent", id: pid });
  }

  window.MDM_PRO = {
    view: view, openReason: function () { go({ n: "proReason" }); }, reasonView: reasonView, reasonOne: reasonOne, saveReason: saveReason,
    reasonNew: reasonNew, newSave: newSave, newSaveSkip: newSaveSkip,
    openReview: function () { go({ n: "proReview" }); }, reviewView: reviewView, saveReview: saveReview,
    openParents: function () { go({ n: "proParents" }); }, parentsList: parentsList, parentsOne: parentsOne, saveParent: saveParent
  };
})();
