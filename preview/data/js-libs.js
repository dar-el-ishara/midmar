/* مِضمار — مكتبات جاهزة شغالة أوفلاين: Konva (بورد التكتيك) · perfect-freehand (الخط) · SortableJS (سحب التمارين) · Chart.js (الخط الزمني).
   كلها محمّلة محلياً من vendor/ ومدمجة في الحزمة، مفيش أي طلب شبكة. */
(function () {
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function L(k, d) { try { var v = localStorage.getItem("mdm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem("mdm_" + k, JSON.stringify(v)); } catch (e) {} }
  function go(r) { if (window.MDM_GO) window.MDM_GO(r); }
  function toast(m) { if (window.MDM_LIB && window.MDM_LIB.toast) window.MDM_LIB.toast(m); }

  /* ================= ١) SortableJS: سحب التمارين في بناء الحصة ================= */
  function sbDrag() {
    var el = document.getElementById("sb-list");
    if (!el || !window.Sortable || el.getAttribute("data-srt") === "1") return;
    var sid = el.getAttribute("data-sid");
    el.setAttribute("data-srt", "1");
    new Sortable(el, {
      handle: ".sb-grip", animation: 150, ghostClass: "sb-ghost",
      onEnd: function (evt) {
        if (evt.oldIndex === evt.newIndex || !window.MIDMAR_SB) return;
        MIDMAR_SB.mutate(sid, function (s) {
          var a = s.items || [];
          var it = a.splice(evt.oldIndex, 1)[0];
          a.splice(evt.newIndex, 0, it);
        });
        toast("اتغيّر ترتيب التمارين");
        go({ n: "mysession", id: sid });
      }
    });
  }

  /* ================= ٢) Chart.js: الخط الزمني للتقدم ================= */
  function weekKey(d) {
    var t = new Date(d.getTime()); t.setHours(0, 0, 0, 0);
    var day = (t.getDay() + 6) % 7; t.setDate(t.getDate() - day);
    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
  }
  function series() {
    var ss = (window.MIDMAR_SB && MIDMAR_SB.all) ? (MIDMAR_SB.all() || []) : [];
    var by = {}, now = new Date();
    for (var i = 0; i < 8; i++) {
      var d = new Date(now.getTime()); d.setDate(d.getDate() - i * 7);
      by[weekKey(d)] = { n: 0, m: 0, t: new Date(d.getTime()) };
    }
    ss.forEach(function (s) {
      if (!s || !s.done) return;
      var dt = Date.parse(s.doneAt || s.date || "");
      if (!dt) return;
      var k = weekKey(new Date(dt));
      if (!by[k]) return;
      by[k].n += 1;
      by[k].m += (s.actual || (window.MIDMAR_SB.totalMin ? MIDMAR_SB.totalMin(s) : 0));
    });
    return Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return a.t - b.t; });
  }
  function timelineView() {
    var h = '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>الخط الزمني</h1>';
    var arr = series(), tot = 0, mins = 0;
    arr.forEach(function (x) { tot += x.n; mins += x.m; });
    if (!tot) {
      h += '<div class="card" style="margin-top:12px;line-height:1.95">لسه مفيش حصص منفّذة في آخر تمن أسابيع، فالخط الزمني مش هيعرض حاجة. اعمل حصة واحدة على الأقل وارجع للشاشة دي.</div>';
      h += '<button class="btn wide" style="margin-top:12px" onclick="MDM.openMySessions()">حصصي</button>';
      return h;
    }
    h += '<div class="card" style="margin-top:12px"><div style="line-height:1.9">آخر تمن أسابيع: ' + ar(tot) + ' حصص منفّذة · مجموع وقت التنفيذ ' + ar(mins) + ' دقيقة.</div></div>';
    h += '<div class="section-title"><h2>الحصص كل أسبوع</h2></div>';
    h += '<div class="card"><div style="height:220px"><canvas id="tl-sess"></canvas></div></div>';
    h += '<div class="section-title"><h2>وقت التمارين كل أسبوع</h2></div>';
    h += '<div class="card"><div style="height:220px"><canvas id="tl-min"></canvas></div></div>';
    return h;
  }
  function timelineBoot() {
    if (!window.Chart) return;
    var arr = series();
    var labels = arr.map(function (x) { return ar(x.t.getDate()) + "/" + ar(x.t.getMonth() + 1); });
    var grid = { color: "rgba(246,242,233,.10)" };
    var tickX = { color: "#b9b2a6", font: { family: "inherit", size: 11 } };
    var tickY = { color: "#b9b2a6", font: { family: "inherit", size: 11 }, callback: function (v) { return ar(v); } };
    function mk(id, data, label, color) {
      var el = document.getElementById(id);
      if (!el) return;
      new Chart(el.getContext("2d"), {
        type: "line",
        data: { labels: labels, datasets: [{ label: label, data: data, borderColor: color, backgroundColor: "rgba(240,120,39,.14)", fill: true, tension: .3, pointRadius: 3, pointBackgroundColor: color, borderWidth: 2 }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (c) { return ar(c.parsed.y) + " " + label; } } } },
          scales: { x: { grid: grid, ticks: tickX }, y: { beginAtZero: true, grid: grid, ticks: Object.assign({ precision: 0 }, tickY) } }
        }
      });
    }
    mk("tl-sess", arr.map(function (x) { return x.n; }), "حصص", "#F07827");
    mk("tl-min", arr.map(function (x) { return x.m; }), "دقايق", "#FFC24D");
  }

  /* ================= ٣) Konva + perfect-freehand: بورد التكتيك ================= */
  var B = { stage: null, layer: {}, mode: "move", pending: null, draw: null, size: 11, form: "4-3-3" };
  var SIZES = {
    "5": { ratio: 2.0, forms: ["1-2-1"] },
    "7": { ratio: 1.5, forms: ["2-3-1", "3-2-1"] },
    "9": { ratio: 1.5, forms: ["3-3-2", "2-4-2", "3-2-3"] },
    "11": { ratio: 1.54, forms: ["4-3-3", "4-4-2", "3-5-2"] }
  };
  function formAr(f) { return String(f).split("-").map(function (x) { return ar(x); }).join("-"); }
  function bstate() {
    var v = L("board", null);
    if (!v) return { size: 11, by: {} };
    if (v && v.by) return v;
    if (v && v.p) return { size: 11, by: { "11": { p: v.p, ink: v.ink || [], form: "4-3-3" } } };
    return { size: 11, by: {} };
  }
  function bcur() {
    var st = bstate(), k = String(B.size);
    if (!st.by[k]) st.by[k] = { p: {}, ink: [], form: SIZES[k].forms[0] };
    if (!st.by[k].form) st.by[k].form = SIZES[k].forms[0];
    return st.by[k];
  }
  function bsave(st) { S("board", st); }
  function layout(size, form) {
    var lines = String(form).split("-").map(function (x) { return parseInt(x, 10) || 1; });
    var out = [[0.5, 0.94]], n = lines.length, yTop = 0.54, yBot = 0.84;
    for (var i = 0; i < n; i++) {
      var y = n === 1 ? 0.69 : yBot - (yBot - yTop) * i / (n - 1);
      var k = lines[i];
      for (var j = 0; j < k; j++) {
        var x = k === 1 ? 0.5 : 0.14 + (0.72 * j / (k - 1));
        out.push([x, y]);
      }
    }
    return out;
  }
  function boardView() {
    var st = bstate();
    B.size = parseInt(st.size, 10) || 11;
    B.form = bcur().form;
    var cfg = SIZES[String(B.size)];
    var h = '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>بورد التكتيك</h1>';
    h += '<div class="card" style="margin-top:12px;line-height:1.9">اختار حجم الفريق والتشكيلة، اسحب اللاعيبة بإيدك، ارسم سهم بضغطتين أو ارسم بالقلم. البورد بيحفظ كل حجم لوحده.</div>';
    h += '<div class="section-title"><h2>حجم الفريق</h2><span class="muted">' + ar(B.size) + ' ضد ' + ar(B.size) + '</span></div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 6px">' + [5, 7, 9, 11].map(function (n) {
      return '<button class="' + (n === B.size ? 'btn' : 'btn ghost') + '" onclick="MDM_BOARD.size(' + n + ')">' + ar(n) + ' ضد ' + ar(n) + '</button>';
    }).join("") + '</div>';
    h += '<div class="muted" style="margin:2px 0 10px">ملعب ' + ar(B.size) + ' ضد ' + ar(B.size) + '</div>';
    h += '<div class="section-title"><h2>التشكيلة</h2><span class="muted">' + formAr(B.form) + '</span></div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 6px">' + cfg.forms.map(function (f) {
      return '<button class="' + (f === B.form ? 'btn' : 'btn ghost') + '" onclick="MDM_BOARD.form(\'' + f + '\')">' + formAr(f) + '</button>';
    }).join("") + '</div>';
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">' +
      '<button class="btn" id="tb-move" onclick="MDM_BOARD.mode(\'move\')">تحريك</button>' +
      '<button class="btn ghost" id="tb-arrow" onclick="MDM_BOARD.mode(\'arrow\')">سهم</button>' +
      '<button class="btn ghost" id="tb-pen" onclick="MDM_BOARD.mode(\'pen\')">قلم</button>' +
      '<button class="btn ghost" onclick="MDM_BOARD.clearInk()">امسح الرسم</button>' +
      '<button class="btn ghost" onclick="MDM_BOARD.reset()">رجّع التشكيلة</button>' +
      '<button class="btn" onclick="MDM_BOARD.share()">ابعت الصورة</button>' +
      '<button class="btn ghost" onclick="MDM_BOARD.exportImg()">اطبع أو احفظ الصورة</button></div>';
    h += '<div id="tb-wrap" style="width:100%;background:#121110;border:1px solid rgba(246,242,233,.14);border-radius:14px;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none"><div id="tb-stage"></div></div>';
    h += '<div id="tb-msg" class="muted" style="margin-top:10px;line-height:1.9"></div>';
    return h;
  }
  function boardMount() {
    if (!window.Konva) { var m0 = document.getElementById("tb-msg"); if (m0) m0.textContent = "محرك الرسم مش محمّل."; return; }
    var wrap = document.getElementById("tb-stage");
    if (!wrap) return;
    var maxH = Math.min(560, Math.round((window.innerHeight || 800) * 0.62));
    var cw = Math.max(240, wrap.parentNode.clientWidth - 2);
    var ratio = (SIZES[String(B.size)] || SIZES["11"]).ratio;
    var W = Math.min(cw, Math.floor(maxH / ratio));
    var H = Math.round(W * ratio);
    wrap.style.width = W + "px";
    wrap.style.margin = "0 auto";
    if (B.stage) { try { B.stage.destroy(); } catch (e) {} B.stage = null; }
    var st = new Konva.Stage({ container: "tb-stage", width: W, height: H });
    B.stage = st;
    var pitch = new Konva.Layer({ listening: false }), pl = new Konva.Layer(), ink = new Konva.Layer({ listening: false });
    B.layer.pitch = pitch; B.layer.players = pl; B.layer.ink = ink;
    st.add(pitch); st.add(pl); st.add(ink);

    var line = "rgba(246,242,233,.42)";
    pitch.add(new Konva.Rect({ x: 0, y: 0, width: W, height: H, fill: "#121110" }));
    pitch.add(new Konva.Rect({ x: 10, y: 10, width: W - 20, height: H - 20, stroke: line, strokeWidth: 2 }));
    pitch.add(new Konva.Line({ points: [10, H / 2, W - 10, H / 2], stroke: line, strokeWidth: 2 }));
    pitch.add(new Konva.Circle({ x: W / 2, y: H / 2, radius: W * 0.11, stroke: line, strokeWidth: 2 }));
    var bw = W * 0.52, bh = H * 0.14;
    pitch.add(new Konva.Rect({ x: (W - bw) / 2, y: 10, width: bw, height: bh, stroke: line, strokeWidth: 2 }));
    pitch.add(new Konva.Rect({ x: (W - bw) / 2, y: H - 10 - bh, width: bw, height: bh, stroke: line, strokeWidth: 2 }));

    var cur = bcur(), pos = layout(B.size, B.form), rad = Math.max(9, W * 0.032);
    function mkPlayer(i, home, x, y) {
      var g = new Konva.Group({ x: x, y: y, draggable: true, id: "pl" + (home ? "h" : "a") + i });
      g.add(new Konva.Circle({ radius: rad, fill: home ? "#F07827" : "#3a3733", stroke: home ? "#1A1000" : "rgba(246,242,233,.5)", strokeWidth: 2 }));
      g.add(new Konva.Text({ x: -rad, y: -rad + 1, width: rad * 2, height: rad * 2, text: ar(i + 1), fontSize: Math.round(rad * 1.15), fontStyle: "600", fill: home ? "#1A1000" : "#f6f2e9", align: "center", verticalAlign: "middle", listening: false }));
      g.on("dragend", function () { saveBoard(); });
      return g;
    }
    for (var i = 0; i < B.size; i++) {
      var k = "h" + i, sp = cur.p && cur.p[k];
      pl.add(mkPlayer(i, true, sp ? sp[0] * W : pos[i][0] * W, sp ? sp[1] * H : pos[i][1] * H));
    }
    for (var j = 0; j < B.size; j++) {
      var k2 = "a" + j, sp2 = cur.p && cur.p[k2], q = pos[j];
      pl.add(mkPlayer(j, false, sp2 ? sp2[0] * W : q[0] * W, sp2 ? sp2[1] * H : (1 - q[1]) * H));
    }
    (cur.ink || []).forEach(function (o) { ink.add(inkNode(o, W, H)); });

    st.on("click tap", function (e) {
      var pt = st.getPointerPosition(); if (!pt || B.mode !== "arrow") return;
      if (!B.pending) {
        B.pending = pt;
        var dot = new Konva.Circle({ x: pt.x, y: pt.y, radius: 4, fill: "#FFC24D" });
        dot.name("pendingDot"); B.layer.players.add(dot); B.layer.players.draw();
        return;
      }
      var a = B.pending; B.pending = null;
      var pd = st.findOne(".pendingDot"); if (pd) pd.destroy();
      var o = { t: "a", x1: a.x / W, y1: a.y / H, x2: pt.x / W, y2: pt.y / H };
      ink.add(inkNode(o, W, H)); ink.draw(); pushInk(o);
    });
    st.on("mousedown touchstart", function () {
      if (B.mode !== "pen") return;
      var pt = st.getPointerPosition(); if (!pt) return;
      B.draw = { pts: [[pt.x, pt.y]] };
    });
    st.on("mousemove touchmove", function () {
      if (B.mode !== "pen" || !B.draw) return;
      var pt = st.getPointerPosition(); if (!pt) return;
      B.draw.pts.push([pt.x, pt.y]);
      if (B.draw.line) B.draw.line.destroy();
      B.draw.line = new Konva.Line({ points: strokePts(B.draw.pts), stroke: "#FFC24D", strokeWidth: 4, lineCap: "round", lineJoin: "round", tension: .4 });
      ink.add(B.draw.line); ink.draw();
    });
    st.on("mouseup touchend", function () {
      if (B.mode !== "pen" || !B.draw) return;
      var pts = B.draw.pts;
      if (B.draw.line) B.draw.line.destroy();
      B.draw = null;
      if (pts.length < 2) { ink.draw(); return; }
      var o = { t: "s", pts: pts.map(function (p) { return [p[0] / W, p[1] / H]; }) };
      ink.add(inkNode(o, W, H)); ink.draw(); pushInk(o);
    });
    setModeUI();
  }
  function strokePts(pts) {
    if (window.perfectFreehand && pts.length > 2) {
      var out = window.perfectFreehand.getStroke(pts.map(function (p) { return [p[0], p[1], 0.5]; }));
      var flat = [];
      out.forEach(function (p) { flat.push(p[0], p[1]); });
      if (flat.length > 4) return flat;
    }
    var f2 = []; pts.forEach(function (p) { f2.push(p[0], p[1]); });
    return f2;
  }
  function inkNode(o, W, H) {
    if (o.t === "a") {
      return new Konva.Arrow({ points: [o.x1 * W, o.y1 * H, o.x2 * W, o.y2 * H], stroke: "#F07827", fill: "#F07827", strokeWidth: 4, pointerLength: 12, pointerWidth: 11, lineCap: "round" });
    }
    var pts = o.pts.map(function (p) { return [p[0] * W, p[1] * H]; });
    var flat = strokePts(pts);
    return new Konva.Line({ points: flat, stroke: "#FFC24D", strokeWidth: 4, lineCap: "round", lineJoin: "round", tension: .4, closed: (window.perfectFreehand && pts.length > 2) });
  }
  function pushInk(o) { var st = bstate(), c = bcur(); c.ink = (c.ink || []).concat([o]).slice(-120); st.by[String(B.size)] = c; bsave(st); }
  function saveBoard() {
    if (!B.stage) return;
    var W = B.stage.width(), H = B.stage.height(), st = bstate(), c = bcur();
    c.p = c.p || {};
    B.layer.players.getChildren().forEach(function (g) {
      var id = g.id(); if (!id || id.indexOf("pl") !== 0) return;
      c.p[id.slice(2)] = [g.x() / W, g.y() / H];
    });
    st.by[String(B.size)] = c; bsave(st);
  }
  function setModeUI() {
    ["move", "arrow", "pen"].forEach(function (m) {
      var b = document.getElementById("tb-" + m);
      if (!b) return;
      b.className = B.mode === m ? "btn" : "btn ghost";
    });
    var msg = document.getElementById("tb-msg");
    if (msg) msg.textContent = B.mode === "arrow" ? "دوس على نقطة البداية وبعدها على نقطة النهاية." : (B.mode === "pen" ? "ارسم بإيدك على البورد." : "اسحب اللاعيبة بإيدك.");
  }
  function exportImg() {
    if (!B.stage) return;
    var url = B.stage.toDataURL({ pixelRatio: 2 });
    var h = '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>صورة البورد</h1>';
    h += '<div class="card" style="margin-top:12px;padding:8px"><img src="' + url + '" style="width:100%;border-radius:12px;display:block" /></div>';
    h += '<button class="btn wide" style="margin-top:12px" onclick="MDM_BOARD.share()">ابعت الصورة</button>';
    h += '<button class="btn ghost wide" style="margin-top:8px" onclick="MDM_BOARD.print()">اطبع أو احفظ الصورة</button>';
    h += '<div class="muted" style="margin-top:10px;line-height:1.9">الصورة دي هي نفس البورد اللي فوق، بخلفيته الداكنة، وجاهزة تتبعت على أي تطبيق على الموبايل.</div>';
    window.__boardImg = url;
    window.__boardImgHTML = h;
    go({ n: "boardimg" });
  }
  function shareImg() {
    var url = window.__boardImg || "";
    if (!url && B.stage) { try { url = B.stage.toDataURL({ pixelRatio: 2 }); } catch (e) {} }
    if (!url) return;
    try {
      if (window.MidmarNative && typeof window.MidmarNative.shareImage === "function") { window.MidmarNative.shareImage(url); return; }
    } catch (e) {}
    var note = document.getElementById("tb-msg");
    try {
      var b64 = String(url).split(",")[1] || "";
      var bin = atob(b64), n = bin.length, arr = new Uint8Array(n);
      for (var i = 0; i < n; i++) arr[i] = bin.charCodeAt(i);
      var blob = new Blob([arr], { type: "image/png" });
      if (navigator.canShare && window.File && navigator.canShare({ files: [new File([blob], "midmar-board.png", { type: "image/png" })] })) {
        navigator.share({ files: [new File([blob], "midmar-board.png", { type: "image/png" })] });
        return;
      }
    } catch (e) {}
    if (note) note.textContent = "الشير مش متاح على النسخة دي. استخدم «اطبع أو احفظ الصورة».";
  }
  function printBoard() {
    var url = window.__boardImg || "";
    if (!url) return;
    var html = '<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>@page{margin:12mm}body{margin:0;font-family:sans-serif}img{width:100%}</style></head><body><img src="' + url + '"></body></html>';
    try { if (window.MidmarNative && window.MidmarNative.printHtml) { window.MidmarNative.printHtml(html, "بورد التكتيك"); return; } } catch (e) {}
    var w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 400); }
  }

  window.MDM_BOARD = {
    view: boardView, mount: boardMount,
    mode: function (m) { B.mode = m; B.pending = null; setModeUI(); },
    size: function (n) {
      saveBoard();
      var st = bstate(); st.size = n; bsave(st); B.size = n; B.form = bcur().form; B.pending = null;
      go({ n: "board" });
    },
    form: function (f) {
      var st = bstate(), c = bcur(); c.form = f; c.p = {}; st.by[String(B.size)] = c; bsave(st);
      B.form = f; B.pending = null; go({ n: "board" });
    },
    clearInk: function () { var st = bstate(), c = bcur(); c.ink = []; st.by[String(B.size)] = c; bsave(st); if (B.layer.ink) { B.layer.ink.destroyChildren(); B.layer.ink.draw(); } },
    reset: function () { var st = bstate(), c = bcur(); c.p = {}; st.by[String(B.size)] = c; bsave(st); boardMount(); },
    exportImg: exportImg, print: printBoard, share: shareImg
  };
  window.MDM_TIMELINE = { view: timelineView, boot: timelineBoot };

  /* ================= نقطة التشغيل بعد كل رسم شاشة ================= */
  window.MDM_BOOT = function (r) {
    if (!r) return;
    if (r.n === "mysession") { try { sbDrag(); } catch (e) {} }
    if (r.n === "timeline") { try { timelineBoot(); } catch (e) {} }
    if (r.n === "board") { try { boardMount(); } catch (e) {} }
  };
})();
