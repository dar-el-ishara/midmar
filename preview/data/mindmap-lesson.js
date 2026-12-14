/* مِضمار — الخريطة الذهنية للدرس
   موديول واحد: بياخد بيانات الخريطة (نص حقيقي من الدرس) ويرسمها SVG بعقد وفروع.
   مفيش صور جاهزة، ومفيش مكتبات خارجية. بيقرا ألوان الثيم من متغيرات CSS بتاعة التطبيق. */
(function () {
  "use strict";
  var D = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return D[+d]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/<[^>]*>/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var DATA = function () { return window.MIDMAR_LESSON_MAPS || { maps: {}, byDay: {} }; };
  function mapFor(id) {
    var d = DATA();
    if (!d.maps) return null;
    if (d.maps[id]) return d.maps[id];
    var alt = String(id || "").replace(/^.*:/, "");
    if (d.maps[alt]) return d.maps[alt];
    /* المعرّف ممكن يوصل بحالة مختلفة (L7 مقابل l7) — نطابق من غير حساسية للحالة */
    var want = String(alt || id || "").toLowerCase();
    if (!want) return null;
    var keys = Object.keys(d.maps);
    for (var i = 0; i < keys.length; i++) {
      if (String(keys[i]).toLowerCase() === want) return d.maps[keys[i]];
    }
    return null;
  }
  function has(id) { return !!mapFor(id); }

  /* ---- قياس النص بالخط الحقيقي (Canvas) ---- */
  var _cv = null, _ctx = null, _cache = {};
  function ctx() {
    if (_ctx) return _ctx;
    try { _cv = document.createElement("canvas"); _ctx = _cv.getContext("2d"); } catch (e) { _ctx = null; }
    return _ctx;
  }
  function bodyFamily() {
    var fam = "";
    try { fam = getComputedStyle(document.body).fontFamily || ""; } catch (e) { }
    if (!fam) fam = "'Cairo','Noto Naskh Arabic',system-ui,sans-serif";
    return fam;
  }
  function headFamily() {
    var fam = "";
    try { fam = getComputedStyle(document.documentElement).getPropertyValue("--fh").trim(); } catch (e) { }
    if (!fam) fam = "'Noto Kufi Arabic','Vazirmatn',system-ui,sans-serif";
    return fam;
  }
  function fontStr(weight, size) { return weight + " " + size + "px " + bodyFamily(); }
  function fontHead(weight, size) { return weight + " " + size + "px " + headFamily(); }
  function measure(t, font) {
    var c = ctx();
    if (!c) return t.length * 6.4;
    c.font = font;
    return c.measureText(t).width;
  }
  function wrap(t, maxW, font, maxLines) {
    t = String(t || "").replace(/\s+/g, " ").trim();
    if (!t) return [];
    var words = t.split(" "), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (measure(test, font) <= maxW || !cur) cur = test;
      else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    /* ما تسيبش كلمة يتيمة لوحدها في آخر سطر */
    if (lines.length > 1) {
      var w = lines[lines.length - 1].split(" ");
      if (w.length === 1) {
        var prev = lines[lines.length - 2].split(" ");
        if (prev.length > 2) {
          var cand = prev[prev.length - 1] + " " + lines[lines.length - 1];
          if (measure(cand, font) <= maxW) { lines[lines.length - 2] = prev.slice(0, -1).join(" "); lines[lines.length - 1] = cand; }
        }
      }
    }
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 4 && measure(last + "…", font) > maxW) last = last.slice(0, -1).replace(/\s+\S*$/, "");
      lines[maxLines - 1] = last.replace(/[\s،؛.\-]+$/, "") + "…";
    }
    return lines;
  }

  /* ---- الثيم: بنقرا متغيرات CSS اللي التطبيق حاططها ---- */
  function cv(name, fb) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      if (v) return v;
      v = getComputedStyle(document.body).getPropertyValue(name).trim();
      if (v) return v;
    } catch (e) { }
    return fb;
  }
  function hex2rgb(h) {
    h = String(h).trim();
    var m = /^#([0-9a-f]{6})$/i.exec(h); if (m) { var n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    m = /^#([0-9a-f]{3})$/i.exec(h); if (m) { var s = m[1]; return [parseInt(s[0] + s[0], 16), parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16)]; }
    m = /rgba?\(([^)]+)\)/.exec(h); if (m) { var p = m[1].split(",").map(Number); return [p[0] | 0, p[1] | 0, p[2] | 0]; }
    return null;
  }
  function lum(rgb) { return (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255; }
  function mix(a, b, t) { // a over b with t of a
    var A = hex2rgb(a) || [0, 0, 0], B = hex2rgb(b) || [255, 255, 255];
    return "rgb(" + A.map(function (v, i) { return Math.round(v * t + B[i] * (1 - t)); }).join(",") + ")";
  }
  function theme() {
    var bg = cv("--bg", "#F4F1EA"), text = cv("--text", "#1B1F24"),
        muted = cv("--muted", "#5C5750"), accent = cv("--accent", "#F07827"),
        accent2 = cv("--accent2", "#D9691B"), line = cv("--line", "#DED6C4"),
        card = cv("--card", "#EDE7D8");
    var dark = lum(hex2rgb(bg) || [244, 241, 234]) < 0.45;
    var pal = dark
      ? { idea: "#F0A65C", explain: "#7EC0CE", field: "#8FB4E8", mistakes: "#EC8A73", terms: "#C0A6E6", links: "#D9B473" }
      : { idea: accent2 || "#D9691B", explain: "#1F7A8C", field: "#2F5E9E", mistakes: "#B5462F", terms: "#6E4F9E", links: "#8A6A2F" };
    return { bg: bg, text: text, muted: muted, accent: accent, accent2: accent2, line: line, card: card, dark: dark, pal: pal };
  }

  /* ---- التخطيط والرسم ---- */
  var ORDER = ["idea", "explain", "field", "mistakes", "terms", "links"];

  function render(idOrMap, opts) {
    opts = opts || {};
    var m = typeof idOrMap === "string" ? mapFor(idOrMap) : idOrMap;
    if (!m || !m.branches || !m.branches.length) return "";
    var th = theme();
    var W = opts.width || 360;
    var P = 12;
    var F = fontStr(400, 14.5), FB = fontStr(700, 11.5), FH = fontHead(700, 15.5);
    var LH = 23, maxLines = 3;

    var rootW = Math.min(W - 2 * P, 280);
    var tSizes = [17.5, 16.5, 15.5, 14.5, 13.5], titleLines = null, tSize = 17.5;
    for (var ti = 0; ti < tSizes.length; ti++) {
      var cand = wrap(m.title, rootW - 30, fontHead(700, tSizes[ti]), 3);
      var cut = cand.length && /…$/.test(cand[cand.length - 1]);
      if (!cut || ti === tSizes.length - 1) { titleLines = cand; tSize = tSizes[ti]; break; }
    }
    var tLH = Math.round(tSize * 1.4);
    var rootH = titleLines.length * tLH + 26;
    var rootX = (W - rootW) / 2, rootY = P;

    var colGap = 14;
    var colW = (W - 2 * P - colGap) / 2;
    var leafW = colW - 30;
    var headW = colW - 2;
    var headH = 34;
    var topY = rootY + rootH + 40;

    var n = m.branches.length, half = Math.ceil(n / 2);
    var cols = { r: [], l: [] };
    m.branches.forEach(function (b, i) {
      var side = i < half ? "r" : "l";
      var leaves = (b.leaves || []).map(function (t) {
        var lines = wrap(t, leafW, F, maxLines);
        return { lines: lines, h: lines.length * LH + 14 };
      });
      var bodyH = leaves.reduce(function (a, x) { return a + x.h; }, 0);
      cols[side].push({ b: b, leaves: leaves, h: headH + 12 + bodyH, idx: i });
    });

    var colY = { r: topY, l: topY };
    var placed = [];
    ["r", "l"].forEach(function (side) {
      var x0 = side === "r" ? W - P - colW : P;
      var y = colY[side];
      cols[side].forEach(function (c) {
        var hx = side === "r" ? x0 + colW - headW : x0;
        placed.push({ side: side, x: hx, y: y, w: headW, h: c.h, head: c.b, leaves: c.leaves, colX: x0, colW: colW, idx: c.idx });
        y += c.h + 20;
      });
      colY[side] = y;
    });
    var H = Math.max(colY.r, colY.l) - 10;

    var s = '<svg class="mdm-mmap" viewBox="0 0 ' + W + " " + H + '" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="الخريطة الذهنية للدرس" style="display:block;width:100%;height:auto">';
    s += '<defs>';
    s += '<linearGradient id="mmRoot" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + th.accent + '"/><stop offset="1" stop-color="' + th.accent2 + '"/></linearGradient>';
    s += '<filter id="mmSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="' + (th.dark ? "#000" : "#1B1F24") + '" flood-opacity="' + (th.dark ? ".45" : ".14") + '"/></filter>';
    s += '</defs>';

    /* العمود الفقري: من العقدة الرئيسية لفرعينها */
    var spineX = W / 2;
    var spineTop = rootY + rootH;
    var spineBottom = spineTop;
    placed.forEach(function (p) { spineBottom = Math.max(spineBottom, p.y + headH / 2); });
    s += '<line x1="' + spineX + '" y1="' + spineTop + '" x2="' + spineX + '" y2="' + spineBottom + '" stroke="' + th.line + '" stroke-width="2.5" stroke-linecap="round"/>';
    placed.forEach(function (p) {
      var innerX = p.side === "r" ? p.x - 2 : p.x + p.w + 2;
      var hy = p.y + headH / 2;
      var col = th.pal[p.head.k] || th.accent;
      s += '<path d="M' + spineX + ' ' + hy + ' L' + innerX + ' ' + hy + '" stroke="' + col + '" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>';
      s += '<circle cx="' + spineX + '" cy="' + hy + '" r="3.6" fill="' + col + '"/>';
    });

    /* العقدة الرئيسية */
    s += '<g filter="url(#mmSh)"><rect x="' + rootX + '" y="' + rootY + '" width="' + rootW + '" height="' + rootH + '" rx="18" fill="url(#mmRoot)"/></g>';
    titleLines.forEach(function (ln, i) {
      var ty = rootY + 25 + i * tLH;
      s += '<text x="' + (W / 2) + '" y="' + ty + '" direction="ltr" text-anchor="middle" font-family="' + esc(headFamily()) + '" font-size="' + tSize + '" font-weight="700" fill="#221A12">' + esc(ln) + '</text>';
    });

    /* الفروع */
    placed.forEach(function (p) {
      var col = th.pal[p.head.k] || th.accent;
      var fill = mix(col, th.bg, th.dark ? 0.2 : 0.14);
      var band = mix(col, th.bg, th.dark ? 0.07 : 0.05);
      /* شريط خفيف بيجمع الفرع وأوراقه */
      s += '<rect x="' + p.colX + '" y="' + (p.y - 6) + '" width="' + p.colW + '" height="' + (p.h + 6) + '" rx="16" fill="' + band + '"/>';
      s += '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.w + '" height="' + headH + '" rx="17" fill="' + fill + '" stroke="' + col + '" stroke-opacity=".55" stroke-width="1.2"/>';
      var bx = p.side === "r" ? p.x + p.w - 17 : p.x + 17;
      s += '<circle cx="' + bx + '" cy="' + (p.y + headH / 2) + '" r="10" fill="' + col + '" fill-opacity=".2"/>';
      s += '<text x="' + bx + '" y="' + (p.y + headH / 2 + 4) + '" direction="ltr" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col + '" font-family="' + esc(bodyFamily()) + '">' + ar(p.idx + 1) + '</text>';
      var lx = p.side === "r" ? p.x + p.w - 33 : p.x + 33;
      s += '<text x="' + lx + '" y="' + (p.y + headH / 2 + 5.5) + '" direction="ltr" text-anchor="' + (p.side === "r" ? "end" : "start") + '" font-family="' + esc(headFamily()) + '" font-size="15.5" font-weight="700" fill="' + col + '">' + esc(p.head.label) + '</text>';

      /* الأوراق + وصل منحني لكل ورقة */
      var textEdge = p.side === "r" ? p.colX + p.colW - 16 : p.colX + 16;
      var y = p.y + headH + 12;
      var anchor = p.side === "r" ? "end" : "start";
      var hcx = p.side === "r" ? p.x + p.w - 24 : p.x + 24;
      var hby = p.y + headH;
      p.leaves.forEach(function (lf) {
        var cy = y + 10;
        var dotX = p.side === "r" ? textEdge + 9 : textEdge - 9;
        var d = "M" + hcx + " " + hby + " C" + hcx + " " + (hby + 14) + " " + dotX + " " + (cy - 14) + " " + dotX + " " + cy;
        s += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-opacity=".42" stroke-width="1.5"/>';
        s += '<circle cx="' + dotX + '" cy="' + cy + '" r="3.4" fill="' + col + '"/>';
        lf.lines.forEach(function (ln, i) {
          var ty = y + 16 + i * LH;
          s += '<text x="' + textEdge + '" y="' + ty + '" direction="ltr" text-anchor="' + anchor + '" font-family="' + esc(bodyFamily()) + '" font-size="14" fill="' + th.text + '" fill-opacity=".94">' + esc(ln) + '</text>';
        });
        y += lf.h;
      });
    });
    s += "</svg>";
    return s;
  }

  /* حارس: أي ورقة مش نص تتشال، والخريطة اللي تفضل أقل من ٤ أوراق متترسمش */
  function leafText(x) {
    if (x === null || x === undefined) return '';
    if (typeof x === 'string') return x;
    if (typeof x === 'number') return String(x);
    if (Object.prototype.toString.call(x) === '[object Array]') {
      var out = [];
      for (var i = 0; i < x.length; i++) { var v = leafText(x[i]); if (v) out.push(v); }
      return out.join(' ');
    }
    if (typeof x === 'object') {
      var ks = ['x', 'text', 'ar', 'title', 'label', 'h'];
      for (var q = 0; q < ks.length; q++) { var v2 = leafText(x[ks[q]]); if (v2 && v2.replace(/\s+/g, ' ').trim()) return v2; }
    }
    return '';
  }
  function cleanMap(m) {
    if (!m || !m.branches) return null;
    var br = [];
    for (var i = 0; i < m.branches.length; i++) {
      var b = m.branches[i] || {};
      var leaves = [];
      var src = b.leaves || [];
      for (var j = 0; j < src.length; j++) {
        var t = String(leafText(src[j]) || '').replace(/\s+/g, ' ').trim();
        if (!t || t.indexOf('[object') >= 0) continue;
        leaves.push(t);
      }
      if (leaves.length) br.push({ k: b.k || '', label: b.label || '', leaves: leaves });
    }
    var total = br.reduce(function (a, b) { return a + b.leaves.length; }, 0);
    if (total < 4) return null;
    return { id: m.id, title: m.title, en: m.en, subj: m.subj, branches: br };
  }

  function sectionHTML(id, opts) {
    var m = cleanMap(mapFor(id));
    if (!m) return "";
    var svg = render(m, opts);
    if (!svg) return "";
    var nodes = m.branches.reduce(function (a, b) { return a + 1 + (b.leaves || []).length; }, 1);
    return '<div class="section-title"><h2>الخريطة الذهنية</h2><span class="muted">' +
      ar(m.branches.length) + ' فروع · ' + ar(nodes) + ' عقدة</span></div>' +
      '<div class="card" id="lesson-map" style="padding:10px 8px 8px">' + svg + '</div>';
  }

  window.MIDMAR_LESSON_MAP = {
    version: 1,
    render: render,
    sectionHTML: sectionHTML,
    has: has,
    get: mapFor,
    count: function () { var d = DATA(); return d.count || Object.keys(d.maps || {}).length; },
    /* تقرير قياس: بيرجع عدد الدروس اللي ليها خريطة وعدد العقد */
    audit: function (ids) {
      var out = { total: 0, withMap: 0, empty: 0, nodes: 0, branches: 0, badLeaves: [] };
      (ids || Object.keys(DATA().maps || {})).forEach(function (id) {
        out.total++;
        var m = mapFor(id);
        if (!m) { out.empty++; return; }
        out.withMap++;
        out.branches += m.branches.length;
        m.branches.forEach(function (b) {
          out.nodes += 1 + b.leaves.length;
          b.leaves.forEach(function (t) { if (!t || t.replace(/\s/g, "").length < 3) out.badLeaves.push(id); });
        });
      });
      return out;
    }
  };
})();
