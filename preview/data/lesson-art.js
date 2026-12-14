/* مِضمار — رسم توضيحي لكل درس (SVG من الكود، بدون صور وبدون مكتبات)
   MIDMAR_LESSON_ART.sectionHTML(id) → بلوك HTML جاهز للتركيب في شاشة الدرس.
   كل النصوص عربية من نص الدرس نفسه. الثيم من متغيرات CSS بتاعة التطبيق. */
(function () {
  "use strict";
  var D = function () { return window.MIDMAR_LESSON_ART_DATA || { byId: {} }; };
  function spec(id) {
    var b = D().byId || {};
    if (!id) return null;
    if (b[id]) return b[id];
    var alt = String(id).replace(/^.*:/, "");
    if (b[alt]) return b[alt];
    var k = Object.keys(b), want = String(alt).toLowerCase();
    for (var i = 0; i < k.length; i++) if (k[i].toLowerCase() === want) return b[k[i]];
    return null;
  }
  function has(id) { return !!spec(id); }

  /* ---------- الثيم ---------- */
  function cv(name, fb) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      if (v) return v;
      v = getComputedStyle(document.body).getPropertyValue(name).trim();
      if (v) return v;
    } catch (e) { }
    return fb;
  }
  function pal(o) {
    o = o || {};
    return {
      card: o.card || cv("--surface", "#FFFFFF"),
      bg: o.bg || cv("--bg", "#FFFCF2"),
      text: o.text || cv("--text", "#101010"),
      muted: o.muted || cv("--muted", "#6B5F52"),
      line: o.line || cv("--line", "#E8D9C0"),
      accent: o.accent || cv("--accent", "#F07827"),
      deep: o.deep || cv("--surface2", "#2E2A26"),
      ink: o.ink || cv("--accentInk", "#8F3F00"),
      soft: o.soft || "#FCEBDD"
    };
  }

  /* ---------- قياس النص ---------- */
  var _cv = null;
  function ctx() {
    if (_cv !== undefined) return _cv;
    try { _cv = document.createElement("canvas").getContext("2d"); } catch (e) { _cv = null; }
    return _cv;
  }
  var FH = "'Noto Kufi Arabic','Cairo',system-ui,sans-serif";
  var FB = "'Noto Naskh Arabic','Cairo',system-ui,sans-serif";
  function measure(t, size, bold, head) {
    var c = ctx();
    if (c) {
      c.font = (bold ? "700 " : "400 ") + size + "px " + (head ? FH : FB);
      return c.measureText(String(t)).width;
    }
    return String(t).length * size * 0.52;
  }
  function wrap(t, maxW, size, bold, maxLines, head) {
    t = String(t == null ? "" : t).replace(/\s+/g, " ").trim();
    if (!t) return [];
    var words = t.split(" "), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (measure(test, size, bold, head) <= maxW || !cur) cur = test;
      else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 3 && measure(last + "…", size, bold, head) > maxW) last = last.replace(/\s+\S*$/, "");
      lines[maxLines - 1] = last.replace(/[\s،؛.\-]+$/, "") + "…";
    }
    return lines;
  }

  /* ---------- أدوات SVG ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/<[^>]*>/g, "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  function T(x, y, txt, size, weight, anchor, fill, opt) {
    opt = opt || {};
    var fam = opt.head === false ? FB : FH;
    var st = "font-family:" + fam + ";font-size:" + size + "px;font-weight:" + (weight || 400) +
      (opt.ls ? ";letter-spacing:" + opt.ls : "") + (opt.op ? ";opacity:" + opt.op : "") + ";direction:rtl";
    /* اتجاه المستند RTL: في SVG معناها إن start = يمين و end = شمال، فبنقلبهم هنا */
    var a = anchor === "start" ? "end" : (anchor === "end" ? "start" : "middle");
    return '<text x="' + r1(x) + '" y="' + r1(y) + '" text-anchor="' + a + '" fill="' + fill +
      '" style="' + st + '">' + esc(txt) + "</text>";
  }
  function line(x1, y1, x2, y2, stroke, w, dash) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) +
      '" stroke="' + stroke + '" stroke-width="' + (w || 1.4) + '" stroke-linecap="round"' +
      (dash ? ' stroke-dasharray="' + dash + '"' : "") + "/>";
  }
  function rect(x, y, w, h, fill, stroke, sw, rx) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) +
      '" rx="' + (rx == null ? 10 : rx) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : "") + "/>";
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '"' : "") + "/>";
  }
  function arrowDefs(id, color) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
      '<path d="M0 0 L10 5 L0 10 z" fill="' + color + '"/></marker></defs>';
  }
  function svgOpen(W, H, p, label) {
    return '<svg class="mdm-art" viewBox="0 0 ' + W + " " + H + '" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(label) + '" ' +
      'style="display:block;width:100%;height:auto;max-width:700px;margin:0 auto">' +
      rect(0.8, 0.8, W - 1.6, H - 1.6, p.card, p.line, 1.4, 16);
  }

  /* ---------- الرأس ---------- */
  /* اسم النوع بيظهر فوق كل رسم: كل حاجة باسمها */
  var KINDS = { timeline: "خط زمني", compare: "مقارنة", pyramid: "هرم", cycle: "دورة", chart: "رسم بياني", parts: "أجزاء الدرس" };
  function kindName(sp) { return KINDS[(sp && sp.k) || ""] || "رسم توضيحي"; }
  function head(sp, p, W, kicker) {
    var s = T(W - 16, 22, kicker || kindName(sp), 10.5, 600, "end", p.ink, { ls: "0.3px" });
    var lines = wrap(sp.t, W - 60, 15.5, true, 2, true);
    var y = 42;
    lines.forEach(function (ln, i) { s += T(W - 16, y + i * 20, ln, 15.5, 700, "end", p.text); });
    y = y + (lines.length - 1) * 20 + 12;
    s += rect(W - 16 - 44, y, 44, 3, p.accent, null, 0, 1.5);
    return { s: s, y: y + 18 };
  }

  /* ---------- ١) تسلسل ---------- */
  function drawTimeline(sp, p, W) {
    var h = head(sp, p, W), s = h.s, y = h.y;
    var nodes = (sp.n || []).slice(0, 6);
    var spineX = W - 52;
    var textRight = spineX - 20;
    var textW = textRight - 22;
    var rows = nodes.map(function (n) {
      var tl = wrap(n.h || "", textW, 13.5, true, 2, true);
      var dl = wrap(n.d || "", textW, 12, false, 2, false);
      var chipW = n.s ? Math.min(textW, measure(n.s, 11, true, true) + 18) : 0;
      var hgt = tl.length * 19 + (n.s ? 24 : 0) + dl.length * 16 + 18;
      return { n: n, tl: tl, dl: dl, chipW: chipW, h: hgt };
    });
    var total = rows.reduce(function (a, r) { return a + r.h; }, 0);
    var H = y + total + 14;
    var spineTop = y + 4, spineBot = y + total - 12;
    s += line(spineX, spineTop, spineX, spineBot, p.line, 2.4);
    var cy = y + 2;
    rows.forEach(function (r) {
      var ty = cy + 15;
      s += circle(spineX, ty - 4, 6.2, p.accent, p.card, 2);
      s += line(spineX - 6, ty - 4, textRight + 4, ty - 4, p.line, 1.4);
      r.tl.forEach(function (ln, i) { s += T(textRight, ty + i * 19, ln, 13.5, 700, "end", p.text); });
      var dy = ty + (r.tl.length - 1) * 19 + 8;
      if (r.n.s) {
        s += rect(textRight - r.chipW, dy, r.chipW, 19, p.soft, p.accent, 1.1, 9.5);
        s += T(textRight - 9, dy + 13.5, r.n.s, 11, 700, "end", p.ink);
        dy += 25;
      }
      r.dl.forEach(function (ln, i) { s += T(textRight, dy + i * 16 + 4, ln, 12, 400, "end", p.muted, { head: false }); });
      cy += r.h;
    });
    return { s: svgOpen(W, H, p, "تسلسل: " + sp.t) + s + "</svg>", H: H };
  }

  /* ---------- ١ب) خطوات مرقّمة ---------- */
  function drawSteps(sp, p, W) {
    var h = head(sp, p, W), s = h.s, y = h.y;
    var nodes = (sp.n || []).slice(0, 5);
    var spineX = W - 44;
    var textRight = spineX - 26;
    var textW = textRight - 22;
    var rows = nodes.map(function (n) {
      var tl = wrap(n.h || "", textW, 13, true, 1, true);
      var dl = wrap(n.d || "", textW, 11.8, false, 3, false);
      return { n: n, tl: tl, dl: dl, h: 30 + dl.length * 15.5 + 10 };
    });
    var total = rows.reduce(function (a, r) { return a + r.h; }, 0);
    var H = y + total + 12;
    s += line(spineX, y + 8, spineX, y + total - 8, p.line, 2, "3 4");
    var cy = y + 2;
    rows.forEach(function (r, i) {
      var by = cy + 12;
      s += circle(spineX, by, 11.5, p.soft, p.accent, 1.4);
      s += T(spineX, by + 4.5, arDigit(i + 1), 11.5, 700, "middle", p.ink);
      s += line(spineX - 11, by, textRight + 6, by, p.line, 1.3);
      s += T(textRight, by + 4, r.tl[0] || "", 13, 700, "end", p.text);
      r.dl.forEach(function (ln, j) { s += T(textRight, by + 22 + j * 15.5, ln, 11.8, 400, "end", p.muted, { head: false }); });
      cy += r.h;
    });
    return { s: svgOpen(W, H, p, "خطوات: " + sp.t) + s + "</svg>", H: H };
  }
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function arDigit(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }

  /* ---------- ٢) دورة ---------- */
  function drawCycle(sp, p, W) {
    var h = head(sp, p, W), s = h.s;
    var nodes = (sp.c || []).slice(0, 5);
    var n = nodes.length;
    var R = n <= 4 ? 104 : 98;
    var cx = W / 2, cy = h.y + R + 26;
    var H = h.y + 2 * R + 74;
    var cardW = 92, cardH = 44;
    var pos = [];
    for (var i = 0; i < n; i++) {
      var ang = (-90 - (360 / n) * i) * Math.PI / 180;
      pos.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), ang: ang });
    }
    var step = (Math.PI * 2) / n;
    var trim = 0.34;
    for (var j = 0; j < n; j++) {
      var a1 = pos[j].ang - trim, a2 = pos[j].ang - step + trim;
      var sx = cx + R * Math.cos(a1), sy = cy + R * Math.sin(a1);
      var ex = cx + R * Math.cos(a2), ey = cy + R * Math.sin(a2);
      s += '<path d="M' + r1(sx) + " " + r1(sy) + " A " + R + " " + R + " 0 0 0 " + r1(ex) + " " + r1(ey) +
        '" fill="none" stroke="' + p.accent + '" stroke-width="2.2" stroke-linecap="round"/>';
      var tx = Math.sin(a2), ty = -Math.cos(a2);
      var nx = -Math.cos(a2), ny = -Math.sin(a2);
      var ah = 7.5;
      s += '<path d="M' + r1(ex) + " " + r1(ey) + " L" + r1(ex - tx * ah + nx * 4.4) + " " + r1(ey - ty * ah + ny * 4.4) +
        " L" + r1(ex - tx * ah - nx * 4.4) + " " + r1(ey - ty * ah - ny * 4.4) + ' Z" fill="' + p.accent + '"/>';
    }
    var cl = wrap(sp.center || sp.t, 66, 11, true, 2, true);
    s += circle(cx, cy, 33, p.soft, p.accent, 1.4);
    cl.forEach(function (ln, i) { s += T(cx, cy + 4 + (i - (cl.length - 1) / 2) * 14, ln, 11, 700, "middle", p.ink); });
    pos.forEach(function (pt, i) {
      var x = pt.x - cardW / 2, yy = pt.y - cardH / 2;
      s += rect(x, yy, cardW, cardH, p.card, p.line, 1.4, 11);
      var ls = wrap(nodes[i].h, cardW - 16, 11.5, true, 2, true);
      ls.forEach(function (ln, k) { s += T(pt.x, pt.y + 4 + (k - (ls.length - 1) / 2) * 13, ln, 11.5, 700, "middle", p.text); });
    });
    return { s: svgOpen(W, H, p, "دورة: " + sp.t) + s + "</svg>", H: H };
  }

  /* ---------- ٣) مقارنة ---------- */
  /* لون النص اللي يتقري على خلفية معيّنة: خلفية فاتحة = نص غامق، خلفية غامقة = نص فاتح */
  function inkOn(fill) {
    var c = String(fill || "").trim();
    var m = c.match(/^#([0-9a-fA-F]{6})$/);
    if (!m) return "#1A1000";
    var r = parseInt(m[1].slice(0, 2), 16), g = parseInt(m[1].slice(2, 4), 16), b = parseInt(m[1].slice(4, 6), 16);
    function lin(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    var L = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    function ratio(a, b2) { var hi = Math.max(a, b2), lo = Math.min(a, b2); return (hi + 0.05) / (lo + 0.05); }
    var darkL = 0.0, creamL = 0.98;
    /* نختار اللون اللي نسبة التباين بتاعته أعلى على الخلفية دي */
    return ratio(L, darkL) >= ratio(L, creamL) ? "#1A1000" : "#FFFCF2";
  }
  function drawCompare(sp, p, W) {
    var h = head(sp, p, W), s = h.s, y = h.y;
    var gap = 42;
    var colW = (W - 32 - gap) / 2;
    var rightX = W - 16 - colW, leftX = 16;
    function col(items, x, title, accent) {
      var out = "", yy = y;
      var rows = items.map(function (t) {
        var ls = wrap(t, colW - 28, 11.5, false, 6, false);
        return { ls: ls, h: ls.length * 15 + 12 };
      });
      var bodyH = rows.reduce(function (a, r) { return a + r.h; }, 0);
      out += rect(x, yy, colW, bodyH + 40, p.card, p.line, 1.3, 12);
      var hdrFill = accent ? p.accent : p.deep;
      out += rect(x + 1, yy + 1, colW - 2, 30, hdrFill, accent ? null : p.line, accent ? 0 : 1, 11);
      out += T(x + colW / 2, yy + 21, title, 12, 700, "middle", inkOn(hdrFill));
      var cy = y + 38;
      rows.forEach(function (r) {
        out += circle(x + colW - 11, cy + 6, 2.6, accent ? p.accent : p.deep);
        r.ls.forEach(function (ln, i) { out += T(x + colW - 19, cy + 10 + i * 15, ln, 11.5, 400, "end", p.text, { head: false }); });
        cy += r.h;
      });
      return { out: out, h: bodyH + 40 };
    }
    var R = col(shorten(sp.ri || [], 4), rightX, sp.rh || "", true);
    var L = col(shorten(sp.li || [], 4), leftX, sp.lh || "", false);
    var bodyH = Math.max(R.h, L.h);
    s += R.out + L.out;
    s += line(W / 2, y + 6, W / 2, y + bodyH - 6, p.line, 1.2, "3 4");
    var H = y + bodyH + 16;
    return { s: svgOpen(W, H, p, "مقارنة: " + sp.t) + s + "</svg>", H: H };
  }
  function shorten(arr, n) { return arr.slice(0, n); }

  /* ---------- ٤) أجزاء/تشريح ---------- */
  function heartArt(p) {
    var s = "";
    s += '<path d="M0 -22 C -16 -40 -40 -30 -40 -8 C -40 16 -14 30 0 44 C 14 30 40 16 40 -8 C 40 -30 16 -40 0 -22 Z" fill="' + p.soft + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<path d="M0 -14 L0 34" stroke="' + p.text + '" stroke-width="1.6" opacity=".55"/>';
    s += '<path d="M-26 -22 C -14 -12 -14 4 -24 12" fill="none" stroke="' + p.text + '" stroke-width="1.6" opacity=".55"/>';
    s += '<path d="M14 -26 C 22 -38 32 -40 34 -48" fill="none" stroke="' + p.accent + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M-12 -26 C -16 -38 -24 -40 -26 -48" fill="none" stroke="' + p.accent + '" stroke-width="3" stroke-linecap="round"/>';
    return { art: s, anchors: [[34, -46], [-26, -46], [24, 6], [-26, 8], [2, 40]] };
  }
  function jointArt(p) {
    var s = "";
    s += '<path d="M-22 -58 h44 v40 q0 12 -22 12 q-22 0 -22 -12 z" fill="' + p.card + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += circle(-13, -6, 9, p.card, p.text, 2);
    s += circle(13, -6, 9, p.card, p.text, 2);
    s += rect(-22, 4, 44, 12, p.soft, p.text, 2, 6);
    s += '<path d="M-18 18 h36 v40 q0 10 -18 10 q-18 0 -18 -10 z" fill="' + p.card + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<path d="M-32 -30 C -40 0 -36 34 -28 56" fill="none" stroke="' + p.accent + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M32 -30 C 40 0 36 34 28 56" fill="none" stroke="' + p.accent + '" stroke-width="3" stroke-linecap="round"/>';
    return { art: s, anchors: [[0, -46], [0, 10], [40, 2], [-40, 2], [0, 52]] };
  }
  var _uid = 0;
  function muscleArt(p) {
    var s = "", id = "mclip" + (++_uid);
    var belly = "M0 -56 C 20 -52 30 -22 24 8 C 20 26 -20 26 -24 8 C -30 -22 -20 -52 0 -56 Z";
    s += '<defs><clipPath id="' + id + '"><path d="' + belly + '"/></clipPath></defs>';
    s += '<path d="M-7 -78 h14 v24 h-14 z" fill="' + p.accent + '"/>';
    s += '<path d="M-7 34 h14 v24 h-14 z" fill="' + p.accent + '"/>';
    s += '<path d="' + belly + '" fill="' + p.soft + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<g clip-path="url(#' + id + ')">';
    for (var i = -3; i <= 4; i++) {
      var yy = i * 10;
      s += '<path d="M-26 ' + (yy - 9) + ' L26 ' + (yy + 9) + '" fill="none" stroke="' + p.text + '" stroke-width="1.1" opacity=".22"/>';
    }
    s += "</g>";
    s += line(0, -52, 0, 22, p.text, 1.1, "3 4");
    return { art: s, anchors: [[0, -70], [-20, -20], [20, -20], [0, 10], [0, 50]] };
  }

  function lungArt(p) {
    var s = "";
    s += rect(-7, -64, 14, 30, p.card, p.text, 2, 5);
    s += '<path d="M-7 -36 C -34 -30 -44 0 -38 30 C -34 48 -12 48 -6 34 L -6 -30 Z" fill="' + p.soft + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<path d="M7 -36 C 34 -30 44 0 38 30 C 34 48 12 48 6 34 L 6 -30 Z" fill="' + p.soft + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += '<path d="M-6 -30 C -14 -18 -20 -8 -24 2" fill="none" stroke="' + p.text + '" stroke-width="1.4" opacity=".5"/>';
    s += '<path d="M6 -30 C 14 -18 20 -8 24 2" fill="none" stroke="' + p.text + '" stroke-width="1.4" opacity=".5"/>';
    return { art: s, anchors: [[0, -58], [-26, -6], [26, -6], [-16, 30], [16, 30]] };
  }
  function boneArt(p) {
    var s = "";
    s += '<path d="M-14 -56 q-16 -4 -16 -14 q0 -12 12 -12 q10 0 12 10 h12 q2 -10 12 -10 q12 0 12 12 q0 10 -16 14 v96 q16 4 16 14 q0 12 -12 12 q-10 0 -12 -10 h-12 q-2 10 -12 10 q-12 0 -12 -12 q0 -10 16 -14 z" fill="' + p.soft + '" stroke="' + p.text + '" stroke-width="2.2" stroke-linejoin="round"/>';
    s += line(0, -40, 0, 44, p.text, 1.2, "4 4");
    return { art: s, anchors: [[0, -58], [26, 0], [0, 50], [-26, 0], [0, -8]] };
  }
  function drawParts(sp, p, W) {
    var flow = !!sp.flow;
    var h = head(sp, p, W, flow ? "مسار الدرس" : "أجزاء الدرس"), s = h.s, y = h.y;
    var parts = (sp.p || []).slice(0, 5);
    var boxX = 34, boxW = W - 68;
    var gap = 26;
    var rows = parts.map(function (x) {
      var nl = wrap(x.h || "", boxW - 74, 13, true, 2, true);
      var dl = wrap(x.d || "", boxW - 74, 11, false, 2, false);
      return { h: nl, d: dl, hgt: Math.max(48, nl.length * 17 + dl.length * 14 + 20) };
    });
    var total = rows.reduce(function (a, r) { return a + r.hgt; }, 0) + gap * (rows.length - 1);
    var H = y + total + 26;
    var cy = y;
    rows.forEach(function (r, i) {
      s += rect(boxX, cy, boxW, r.hgt, i % 2 === 0 ? p.soft : p.card, p.line, 1.3, 12);
      s += circle(boxX + boxW - 24, cy + 24, 12, p.accent, null, 0);
      s += T(boxX + boxW - 24, cy + 28.5, arDigit(i + 1), 11.5, 700, "middle", "#1A1000");
      var ty = cy + 24;
      r.h.forEach(function (ln, k) { s += T(boxX + boxW - 44, ty + k * 17, ln, 13, 700, "end", p.text); });
      var dy = ty + (r.h.length - 1) * 17 + 15;
      r.d.forEach(function (ln, k) { s += T(boxX + boxW - 44, dy + k * 14, ln, 11, 400, "end", p.muted, { head: false }); });
      if (flow && i < rows.length - 1) {
        var ax = boxX + boxW - 24, ay = cy + r.hgt;
        s += line(ax, ay + 3, ax, ay + gap - 5, p.accent, 2);
        s += '<path d="M' + r1(ax) + " " + r1(ay + gap - 1) + " L" + r1(ax - 5) + " " + r1(ay + gap - 8) +
          " L" + r1(ax + 5) + " " + r1(ay + gap - 8) + ' Z" fill="' + p.accent + '"/>';
      }
      cy += r.hgt + gap;
    });
    return { s: svgOpen(W, H, p, "أجزاء: " + sp.t) + s + "</svg>", H: H };
  }

  /* ---------- ٥) هرم/تصنيف ---------- */
  function drawPyramid(sp, p, W) {
    var h = head(sp, p, W), s = h.s, y = h.y;
    var layers = (sp.y || []).slice(0, 5);
    var n = layers.length;
    var topW = 132, botW = W - 60;
    var lh = 46, gap = 6;
    var H = y + n * (lh + gap) + 12;
    layers.forEach(function (l, i) {
      var w1 = topW + (botW - topW) * (i / Math.max(1, n));
      var w2 = topW + (botW - topW) * ((i + 1) / Math.max(1, n));
      var yy = y + i * (lh + gap);
      var cx = W / 2;
      var pts = [
        [cx - w1 / 2, yy], [cx + w1 / 2, yy],
        [cx + w2 / 2, yy + lh], [cx - w2 / 2, yy + lh]
      ].map(function (pt) { return r1(pt[0]) + "," + r1(pt[1]); }).join(" ");
      var fill = i % 2 === 0 ? p.soft : p.card;
      s += '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + p.text + '" stroke-width="1.5" stroke-linejoin="round"/>';
      var name = wrap(l.h || "", w2 - 26, 12.5, true, 1, true)[0] || "";
      s += T(cx, yy + lh / 2 + 4, name, 12.5, 700, "middle", p.text);
      if (l.d) {
        var d = wrap(l.d, w2 - 30, 10, false, 1, false)[0] || "";
        if (d) s += T(cx, yy + lh / 2 + 17, d, 10, 400, "middle", p.muted, { head: false });
      }
    });
    return { s: svgOpen(W, H, p, "تصنيف: " + sp.t) + s + "</svg>", H: H };
  }

  /* ---------- ٦) خط بياني ---------- */
  function drawChart(sp, p, W) {
    var h = head(sp, p, W), s = h.s, y = h.y;
    var bars = (sp.b || []).slice(0, 6);
    var x0 = 34, x1 = W - 30, baseY = y + 176, topY = y + 26;
    var maxV = Math.max.apply(null, bars.map(function (b) { return b.v; })) * 1.12 || 1;
    var H = baseY + 58;
    for (var g = 1; g <= 3; g++) {
      var gy = baseY - (baseY - topY) * (g / 4);
      s += line(x0, gy, x1, gy, p.line, 1, "4 5");
    }
    s += line(x0, baseY, x1, baseY, p.text, 1.8);
    s += line(x1, baseY, x1, topY - 6, p.text, 1.8);
    if (sp.u) s += T(x1 - 4, topY - 12, sp.u, 11, 700, "end", p.ink);
    var slot = (x1 - x0) / bars.length;
    var bw = Math.min(46, slot * 0.56);
    bars.forEach(function (b, i) {
      var cx = x1 - slot * (i + 0.5);
      var bh = Math.max(3, (baseY - topY) * (b.v / maxV));
      var by = baseY - bh;
      s += '<path d="M' + r1(cx - bw / 2) + " " + r1(baseY) + " V" + r1(by + 6) + " q0 -6 6 -6 h" + r1(bw - 12) +
        " q6 0 6 6 V" + r1(baseY) + ' Z" fill="' + p.accent + '" opacity="' + (0.55 + 0.09 * Math.min(5, i)) + '"/>';
      var vt = b.x && String(b.x).length <= 9 ? b.x : arDigit(b.v);
      s += T(cx, by - 7, vt, 10.8, 700, "middle", p.ink);
      var ls = wrap(b.l || "", slot - 4, 9.8, false, 2, false);
      ls.forEach(function (ln, k) { s += T(cx, baseY + 14 + k * 12, ln, 9.8, 400, "middle", p.muted, { head: false }); });
    });
    return { s: svgOpen(W, H, p, "خط بياني: " + sp.t) + s + "</svg>", H: H };
  }

  /* ---------- التركيب ---------- */
  function svg(id, opts) {
    var sp = typeof id === "string" ? spec(id) : id;
    if (!sp) return "";
    var p = pal(opts);
    var W = 360;
    var out = "";
    try {
      if (sp.k === "timeline") out = (sp.n || []).some(function (n) { return n.s; }) ? drawTimeline(sp, p, W).s : drawSteps(sp, p, W).s;
      else if (sp.k === "cycle") out = drawCycle(sp, p, W).s;
      else if (sp.k === "compare") out = drawCompare(sp, p, W).s;
      else if (sp.k === "parts") out = drawParts(sp, p, W).s;
      else if (sp.k === "pyramid") out = drawPyramid(sp, p, W).s;
    } catch (e) { return ""; }
    return out;
  }
  function sectionHTML(id, opts) {
    var sp = typeof id === "string" ? spec(id) : id;
    if (!sp) return "";
    var inner = svg(sp, opts);
    if (!inner) return "";
    return '<div class="lesson-art" data-art="' + esc(sp.k) + '" style="margin:14px 0">' + inner + "</div>";
  }

  window.MIDMAR_LESSON_ART = {
    version: 1,
    kindName: kindName,
    has: has,
    spec: spec,
    svg: svg,
    sectionHTML: sectionHTML,
    count: function () { return Object.keys(D().byId || {}).length; }
  };
})();
