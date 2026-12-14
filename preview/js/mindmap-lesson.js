/* مِضمار — الخريطة الذهنية للدرس (نسخة ٢)
   SVG بالكود من نص الدرس، RTL، ألوان من متغيرات الثيم، وتكبير ملء الشاشة بزوم الإصبعين. */
(function () {
  "use strict";
  var AR = "٠١٢٣٤٥٦٧٨٩";
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function num(s) { return String(s == null ? "" : s).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  function esc(s) {
    return num(String(s == null ? "" : s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  var PAL = { idea: "#D9691B", explain: "#1F7A8C", field: "#2F5E9E", mistakes: "#B5462F", terms: "#6E4F9E", links: "#8A6A2F" };
  var ORDER = ["idea", "explain", "field", "mistakes", "terms", "links"];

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
    var m = /^#([0-9a-f]{6})$/i.exec(h);
    if (m) { var n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
    m = /^#([0-9a-f]{3})$/i.exec(h);
    if (m) { var s = m[1]; return [parseInt(s[0] + s[0], 16), parseInt(s[1] + s[1], 16), parseInt(s[2] + s[2], 16)]; }
    m = /rgba?\(([^)]+)\)/.exec(h);
    if (m) { var p = m[1].split(",").map(Number); return [p[0] | 0, p[1] | 0, p[2] | 0]; }
    return null;
  }
  function mix(a, b, t) {
    var A = hex2rgb(a) || [0, 0, 0], B = hex2rgb(b) || [255, 255, 255];
    return "rgb(" + A.map(function (v, i) { return Math.round(v * t + B[i] * (1 - t)); }).join(",") + ")";
  }
  function theme() {
    var bg = cv("--bg", "#F4F1EA"), text = cv("--text", "#1B1F24"), muted = cv("--muted", "#5C5750"),
        accent = cv("--accent", "#F07827"), accent2 = cv("--accent2", "#D9691B"), line = cv("--line", "#DED6C4"),
        card = cv("--card", "#EDE7D8");
    var l = hex2rgb(bg) || [244, 241, 234];
    var dark = (0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]) / 255 < 0.45;
    return { bg: bg, text: text, muted: muted, accent: accent, accent2: accent2, line: line, card: card, dark: dark };
  }

  /* ---- قياس النص بخط المتصفح الحقيقي ---- */
  var _cv = null, _ctx = null;
  function ctx() {
    if (_ctx !== null) return _ctx;
    try { _cv = document.createElement("canvas"); _ctx = _cv.getContext("2d"); } catch (e) { _ctx = false; }
    return _ctx;
  }
  function fam(name, fb) {
    var v = "";
    try { v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); } catch (e) { }
    return v || fb;
  }
  function bodyFam() { return fam("--fb", "'Noto Naskh Arabic','Cairo',system-ui,sans-serif"); }
  function headFam() { return fam("--fh", "'Noto Kufi Arabic','Vazirmatn',system-ui,sans-serif"); }
  function fBody(w, s) { return w + " " + s + "px " + bodyFam(); }
  function fHead(w, s) { return w + " " + s + "px " + headFam(); }
  var _mspan = null;
  function measure(t, f) {
    /* قياس بالـDOM بنفس الخط المرسوم بالظبط (Canvas بيختلف مع الأقواس والاتجاه) */
    if (!_mspan) {
      _mspan = document.createElement("span");
      _mspan.style.cssText = "position:fixed;visibility:hidden;white-space:pre;left:-9999px;top:-9999px;direction:rtl;pointer-events:none";
      document.body.appendChild(_mspan);
    }
    _mspan.style.font = f;
    _mspan.textContent = t;
    var w = _mspan.getBoundingClientRect().width;
    return w || 0;
  }
  function wrap(t, maxW, font, maxLines) {
    t = String(t == null ? "" : t).replace(/\s+/g, " ").trim();
    if (!t) return [];
    var words = t.split(" "), lines = [], cur = "";
    for (var i = 0; i < words.length; i++) {
      var test = cur ? cur + " " + words[i] : words[i];
      if (measure(test, font) <= maxW || !cur) cur = test;
      else { lines.push(cur); cur = words[i]; }
    }
    if (cur) lines.push(cur);
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 3 && measure(last + "…", font) > maxW) last = last.replace(/\s*\S+$/, "");
      lines[maxLines - 1] = last.replace(/[\s،؛.\-]+$/, "") + "…";
    }
    return lines;
  }

  function norm(map) {
    if (!map || !map.branches) return null;
    var br = [];
    for (var i = 0; i < map.branches.length; i++) {
      var b = map.branches[i] || {};
      var leaves = [];
      for (var j = 0; j < (b.leaves || []).length; j++) {
        var t = String(b.leaves[j] == null ? "" : b.leaves[j]).replace(/\s+/g, " ").trim();
        if (t.length >= 4) leaves.push(t);
      }
      if (leaves.length) br.push({ k: b.k || ORDER[br.length] || "idea", label: b.label || "", leaves: leaves });
    }
    var total = br.reduce(function (a, b) { return a + b.leaves.length; }, 0);
    if (!br.length || total < 4) return null;
    return { id: map.id, title: map.title || "", sub: map.sub || "", branches: br };
  }

  function render(map, opts) {
    opts = opts || {};
    var m = norm(map);
    if (!m) return "";
    var th = theme();
    var W = opts.width || 372, PAD = 10;
    var rootW = W - 2 * PAD;
    var F = fBody(400, 13.5), FH = fHead(700, 12.5);
    var LH = 20, headerH = 24, colGap = 10, cardGap = 10;
    var colW = (W - 2 * PAD - colGap) / 2;
    var leafW = colW - 40;

    // عنوان الجذر
    var tSize = 17.5, tLines = null;
    for (var s2 = 17.5; s2 >= 15; s2 -= 1) {
      var cand = wrap(m.title, rootW - 40, fHead(700, s2), 6);
      if (cand.length <= 3 || s2 <= 15.1) { tLines = cand; tSize = s2; break; }
    }
    var tLH = Math.round(tSize * 1.45);
    var subLine = m.sub ? String(m.sub) : "";
    var rootH = tLines.length * tLH + 24 + (subLine ? 20 : 0);
    var rootY = PAD, rootX = (W - rootW) / 2;
    var topY = rootY + rootH + 28;

    // قياس كل فرع: الأوراق ملفوفة والارتفاع محسوب من السطور الفعلية
    var items = m.branches.map(function (b, i) {
      var leaves = [];
      for (var j = 0; j < b.leaves.length; j++) {
        var lines = wrap(b.leaves[j], leafW, F, 5);
        leaves.push({ lines: lines, h: lines.length * LH + 7 });
      }
      var bodyH = leaves.reduce(function (a, x) { return a + x.h; }, 0);
      return { k: b.k, label: b.label, leaves: leaves, h: 6 + headerH + 8 + bodyH + 14, i: i };
    });

    // التوزيع: النص الأول يمين، والباقي شمال، مع موازنة الارتفاعات
    var n = items.length, best = 1, bestDiff = 1e9, cum = 0, totalH = items.reduce(function (a, x) { return a + x.h + cardGap; }, 0);
    for (var k = 1; k <= n; k++) {
      cum += items[k - 1].h + cardGap;
      var diff = Math.abs(cum - (totalH - cum));
      if (diff < bestDiff) { bestDiff = diff; best = k; }
    }
    if (best < 1) best = 1;
    if (best > n - 1 && n > 1) best = n - 1;
    var right = items.slice(0, best), left = items.slice(best);
    var yR = topY, yL = topY;
    right.forEach(function (it) { it.x = W - PAD - colW; it.y = yR; yR += it.h + cardGap; });
    left.forEach(function (it) { it.x = PAD; it.y = yL; yL += it.h + cardGap; });
    var H = Math.max(yR, yL) + PAD - cardGap;
    var placed = right.concat(left);

    var out = [];
    out.push('<svg class="mdm-mmap" viewBox="0 0 ' + W + " " + H + '" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="الخريطة الذهنية للدرس" style="display:block;width:100%;height:auto">');
    out.push('<defs><linearGradient id="mmG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + th.accent + '"/><stop offset="1" stop-color="' + th.accent2 + '"/></linearGradient></defs>');

    // الوصلات تحت الكروت
    var spineX = W / 2, spineTop = rootY + rootH, spineBot = spineTop;
    placed.forEach(function (it) { spineBot = Math.max(spineBot, it.y + headerH / 2 + 6); });
    out.push('<path d="M' + spineX + ' ' + spineTop + ' V' + spineBot + '" stroke="' + th.line + '" stroke-width="2" fill="none" stroke-linecap="round"/>');
    placed.forEach(function (it) {
      var col = PAL[it.k] || th.accent;
      var hy = it.y + 6 + headerH / 2;
      var innerX = (it.x > W / 2) ? it.x : it.x + colW;
      out.push('<path d="M' + spineX + ' ' + hy + ' H' + innerX + '" stroke="' + col + '" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>');
      out.push('<circle cx="' + spineX + '" cy="' + hy + '" r="3" fill="' + col + '"/>');
    });

    // الجذر
    out.push('<rect x="' + rootX + '" y="' + rootY + '" width="' + rootW + '" height="' + rootH + '" rx="18" fill="url(#mmG)"/>');
    tLines.forEach(function (ln, i) {
      out.push('<text x="' + (W / 2) + '" y="' + (rootY + 19 + i * tLH) + '" text-anchor="middle" font-family="' + headFam() + '" font-size="' + tSize + '" font-weight="700" direction="rtl" fill="#1A1000">' + esc(ln) + '</text>');
    });
    if (subLine) {
      out.push('<text x="' + (W / 2) + '" y="' + (rootY + 19 + tLines.length * tLH + 2) + '" text-anchor="middle" font-family="' + bodyFam() + '" font-size="12.5" direction="rtl" fill="#3A2308" opacity=".85">' + esc(subLine) + '</text>');
    }

    // كروت الفروع
    placed.forEach(function (it, idx) {
      var col = PAL[it.k] || th.accent;
      var fill = mix(col, th.bg, 0.08), stroke = mix(col, th.bg, 0.38);
      out.push('<g>');
      out.push('<rect x="' + it.x + '" y="' + it.y + '" width="' + colW + '" height="' + it.h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>');
      // شريط العنوان جوه الكارت
      out.push('<rect x="' + (it.x + 6) + '" y="' + (it.y + 6) + '" width="' + (colW - 12) + '" height="' + headerH + '" rx="10" fill="' + mix(col, th.bg, 0.2) + '"/>');
      var bx = it.x + colW - 22, by = it.y + 6 + headerH / 2;
      out.push('<circle cx="' + bx + '" cy="' + by + '" r="8" fill="' + col + '"/>');
      out.push('<text x="' + bx + '" y="' + (by + 4) + '" text-anchor="middle" font-family="' + headFam() + '" font-size="10" font-weight="700" fill="#FFFFFF">' + ar(idx + 1) + '</text>');
      out.push('<text x="' + (bx - 13) + '" y="' + (by + 4.5) + '" direction="rtl" text-anchor="start" font-family="' + headFam() + '" font-size="12.5" font-weight="700" fill="' + (th.dark ? mix(col, "#FFFFFF", 0.6) : mix(col, "#000000", 0.8)) + '">' + esc(it.label) + '</text>');
      // الأوراق
      var ly = it.y + 6 + headerH + 8;
      it.leaves.forEach(function (lf) {
        out.push('<circle cx="' + (it.x + colW - 15) + '" cy="' + (ly + 7) + '" r="2.4" fill="' + col + '"/>');
        lf.lines.forEach(function (ln, kk) {
          out.push('<text x="' + (it.x + colW - 24) + '" y="' + (ly + 12 + kk * LH) + '" direction="rtl" text-anchor="start" font-family="' + bodyFam() + '" font-size="13.5" fill="' + th.text + '">' + esc(ln) + '</text>');
        });
        ly += lf.h;
      });
      out.push('</g>');
    });
    out.push('</svg>');
    return out.join("");
  }


  /* ---- خريطة قسم واحد: المركز عنوان القسم، وكل جملة ورقة (بدون اختصار) ---- */
  function renderFan(m, opts) {
    opts = opts || {};
    if (!m || !m.leaves || !m.leaves.length) return "";
    var th = theme();
    var W = opts.width || 372, PAD = 10;
    var rootW = W - 2 * PAD;
    var F = fBody(400, 13.5);
    var LH = 20, colGap = 10, cardGap = 8, pad = 10;
    var colW = (W - 2 * PAD - colGap) / 2;
    var leafW = colW - 24;
    var tSize = 17, tLines = null;
    for (var s2 = 17; s2 >= 14; s2 -= 1) {
      var cand = wrap(m.title, rootW - 36, fHead(700, s2), 8);
      if (cand.length <= 3 || s2 <= 14.1) { tLines = cand; tSize = s2; break; }
    }
    var tLH = Math.round(tSize * 1.45);
    var rootH = tLines.length * tLH + 24 + (m.sub ? 18 : 0);
    var rootY = PAD, rootX = (W - rootW) / 2;
    var topY = rootY + rootH + 26;
    var items = m.leaves.map(function (t) {
      var lines = wrap(t, leafW, F, 14);
      return { lines: lines, h: lines.length * LH + pad * 2 };
    });
    var right = [], left = [], hR = 0, hL = 0;
    items.forEach(function (it) {
      if (hR <= hL) { right.push(it); hR += it.h + cardGap; }
      else { left.push(it); hL += it.h + cardGap; }
    });
    var yR = topY, yL = topY;
    right.forEach(function (it) { it.x = W - PAD - colW; it.y = yR; yR += it.h + cardGap; });
    left.forEach(function (it) { it.x = PAD; it.y = yL; yL += it.h + cardGap; });
    var H = Math.max(yR, yL) + PAD;
    var out = [];
    out.push('<svg class="mdm-mmap" viewBox="0 0 ' + W + " " + H + '" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="خريطة القسم" style="display:block;width:100%;height:auto">');
    out.push('<defs><linearGradient id="mmG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + th.accent + '"/><stop offset="1" stop-color="' + th.accent2 + '"/></linearGradient></defs>');
    var spineX = W / 2, spineTop = rootY + rootH, spineBot = spineTop;
    var all = right.concat(left);
    all.forEach(function (it) { spineBot = Math.max(spineBot, it.y + 14); });
    out.push('<path d="M' + spineX + ' ' + spineTop + ' V' + spineBot + '" stroke="' + th.line + '" stroke-width="2" fill="none" stroke-linecap="round"/>');
    all.forEach(function (it) {
      var cy = it.y + 14, innerX = (it.x > W / 2) ? it.x : it.x + colW;
      out.push('<path d="M' + spineX + ' ' + cy + ' H' + innerX + '" stroke="' + th.accent + '" stroke-opacity=".4" stroke-width="2" fill="none"/>');
      out.push('<circle cx="' + spineX + '" cy="' + cy + '" r="2.8" fill="' + th.accent + '"/>');
    });
    out.push('<rect x="' + rootX + '" y="' + rootY + '" width="' + rootW + '" height="' + rootH + '" rx="18" fill="url(#mmG2)"/>');
    tLines.forEach(function (ln, i) {
      out.push('<text x="' + (W / 2) + '" y="' + (rootY + 19 + i * tLH) + '" text-anchor="middle" font-family="' + headFam() + '" font-size="' + tSize + '" font-weight="700" direction="rtl" fill="#1A1000">' + esc(ln) + '</text>');
    });
    if (m.sub) out.push('<text x="' + (W / 2) + '" y="' + (rootY + 19 + tLines.length * tLH + 2) + '" text-anchor="middle" font-family="' + bodyFam() + '" font-size="12" direction="rtl" fill="#3A2308" opacity=".85">' + esc(m.sub) + '</text>');
    all.forEach(function (it) {
      out.push('<g>');
      out.push('<rect x="' + it.x + '" y="' + it.y + '" width="' + colW + '" height="' + it.h + '" rx="12" fill="' + mix(th.accent, th.bg, 0.07) + '" stroke="' + mix(th.accent, th.bg, 0.35) + '" stroke-width="1"/>');
      out.push('<circle cx="' + (it.x + colW - 12) + '" cy="' + (it.y + 16) + '" r="2.4" fill="' + th.accent + '"/>');
      it.lines.forEach(function (ln, kk) {
        out.push('<text x="' + (it.x + colW - 20) + '" y="' + (it.y + pad + 6 + kk * LH) + '" direction="rtl" text-anchor="start" font-family="' + bodyFam() + '" font-size="13.5" fill="' + th.text + '">' + esc(ln) + '</text>');
      });
      out.push('</g>');
    });
    out.push('</svg>');
    return out.join("");
  }
  function sectionHTMLs(maps) {
    if (!maps || !maps.length) return "";
    var h = '<div class="section-title"><h2>شرح الدرس كخرائط</h2><span class="muted">' + ar(maps.length) + ' خرائط</span></div>';
    for (var i = 0; i < maps.length; i++) {
      var svg = renderFan(maps[i]);
      if (!svg) continue;
      h += '<div class="card mdm-mmap-card" onclick="MIDMAR_MINDMAP.zoom(this)" style="padding:10px 8px 8px;cursor:zoom-in">' + svg + '</div>';
    }
    return h;
  }


  /* ---- شرح الدرس كخرائط: قسم لكل خريطة، كل جملة ورقة — من سجل الدرس نفسه، بدون داتا زيادة ---- */
  function reprList(x) {
    if (Object.prototype.toString.call(x) === '[object Array]') return x;
    if (typeof x !== 'string') return [];
    var s = x, i = 0, n = s.length;
    function ws() { while (i < n && " \t\r\n,".indexOf(s[i]) >= 0) i++; }
    function val() {
      ws();
      if (i >= n) return null;
      var c = s[i];
      if (c === '[') { i++; var out = []; while (true) { ws(); if (i >= n) break; if (s[i] === ']') { i++; break; } out.push(val()); } return out; }
      if (c === '"' || c === "'") {
        var q = c; i++; var buf = '';
        while (i < n) {
          var ch = s[i];
          if (ch === '\\' && i + 1 < n) { var nx = s[i + 1]; buf += (nx === 'n' ? '\n' : nx === 't' ? '\t' : nx); i += 2; continue; }
          if (ch === q) { i++; break; }
          buf += ch; i++;
        }
        return buf;
      }
      var st = i;
      while (i < n && ",]".indexOf(s[i]) < 0) i++;
      return s.slice(st, i).trim();
    }
    try { var v = val(); return Object.prototype.toString.call(v) === '[object Array]' ? v : []; } catch (e) { return []; }
  }
  function cleanT(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }
  function points(text) {
    var out = [];
    String(text || '').split(/\n+|•/).forEach(function (chunk) {
      chunk = chunk.replace(/^[\s•\-–—]+/, '').trim();
      if (!chunk) return;
      chunk.split(/(?<=[.!؟])\s+/).forEach(function (sn) {
        sn = sn.trim();
        if (sn.length >= 3) out.push(sn);
      });
    });
    return out;
  }
  function fromLesson(L) {
    if (!L) return [];
    var title = cleanT(L.ar || L.t || L.title);
    var body = reprList(L.body);
    var groups = [], cur = null;
    body.forEach(function (r) {
      if (Object.prototype.toString.call(r) === '[object Array]' && r.length >= 2) {
        var h = cleanT(r[0]), t = String(r[1] || '');
        if (h) { cur = { h: h, t: t }; groups.push(cur); }
        else if (cur) cur.t += '\n' + t;
        else { cur = { h: '', t: t }; groups.push(cur); }
      } else if (typeof r === 'string' && r.trim()) {
        if (cur) cur.t += '\n' + r; else { cur = { h: '', t: r }; groups.push(cur); }
      }
    });
    var maps = [];
    groups.forEach(function (g) {
      var pts = points(g.t);
      if (!pts.length) return;
      maps.push({ title: g.h || title, sub: g.h ? title : '', leaves: pts });
    });
    return maps;
  }
  function lessonMapsHTML(L) {
    var maps = fromLesson(L);
    if (!maps.length) return '';
    var nMap = maps.filter(function (m) { return m.leaves.length > 1; }).length;
    var h = '<div class="section-title"><h2>شرح الدرس كخرائط</h2><span class="muted">' + ar(nMap) + ' خرائط</span></div>';
    for (var i = 0; i < maps.length; i++) {
      var m = maps[i];
      if (m.leaves.length < 2) {
        /* قسم بجملة واحدة: كارت نص صغير، مش خريطة بفرع واحد */
        h += '<div class="card mm-note" style="padding:12px 14px">' +
          '<div style="font-family:var(--fh);font-weight:700;color:var(--accentInk,#A34E0E);margin-bottom:6px">' + esc(m.title) + '</div>' +
          '<p style="margin:0;line-height:1.95">' + esc(m.leaves[0]) + '</p></div>';
        continue;
      }
      var svg = renderFan(m);
      if (!svg) continue;
      h += '<div class="card mdm-mmap-card" onclick="MIDMAR_MINDMAP.zoom(this)" style="padding:10px 8px 8px;cursor:zoom-in">' + svg + '</div>';
    }
    return h;
  }

  function countNodes(m) {
    m = norm(m);
    if (!m) return 0;
    return m.branches.reduce(function (a, b) { return a + 1 + b.leaves.length; }, 1);
  }

  function sectionHTML(id, opts) {
    var map = (window.MIDMAR_LESSON_MAPS && window.MIDMAR_LESSON_MAPS.maps) ? window.MIDMAR_LESSON_MAPS.maps[id] : null;
    var m = norm(map);
    if (!m) return "";
    var svg = render(m, opts);
    if (!svg) return "";
    var nodes = countNodes(m);
    return '<div class="section-title"><h2>الخريطة الذهنية</h2><span class="muted">' +
      ar(m.branches.length) + ' فروع · ' + ar(nodes) + ' عقدة</span></div>' +
      '<div class="card mdm-mmap-card" onclick="MIDMAR_MINDMAP.zoom(this)" style="padding:10px 8px 8px;cursor:zoom-in">' +
      svg + '<div class="mdm-mmap-hint">اضغط للتكبير · زوّم بإصبعين</div></div>';
  }

  /* ---- تكبير ملء الشاشة بزوم الإصبعين ---- */
  function zoom(el) {
    if (!el) return;
    var svgEl = el.querySelector("svg");
    if (!svgEl) return;
    var box = document.createElement("div");
    box.className = "mdm-mmzoom";
    box.style.cssText = "position:fixed;inset:0;z-index:9999;background:#0d0d0d;display:flex;flex-direction:column;overflow:hidden;touch-action:none";
    var bar = document.createElement("div");
    bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;color:#fff;font-family:" + headFam() + ";font-size:15px";
    var lbl = document.createElement("span"); lbl.textContent = "الخريطة · زوّم بإصبعين";
    var btn = document.createElement("button");
    btn.type = "button"; btn.textContent = "قفل ✕";
    btn.style.cssText = "background:#F07827;color:#111;border:0;border-radius:10px;padding:8px 14px;font-weight:700;font-family:inherit;font-size:15px";
    bar.appendChild(lbl); bar.appendChild(btn);
    var host = document.createElement("div");
    host.style.cssText = "flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden";
    var inner = document.createElement("div");
    inner.style.cssText = "width:100%;transform-origin:center center;will-change:transform";
    inner.innerHTML = svgEl.outerHTML;
    var s = inner.querySelector("svg");
    if (s) { s.removeAttribute("width"); s.style.width = "100%"; s.style.height = "auto"; s.style.background = "#fff"; s.style.borderRadius = "10px"; }
    host.appendChild(inner); box.appendChild(bar); box.appendChild(host);
    document.body.appendChild(box);
    document.documentElement.style.overflow = "hidden";
    var scale = 1, tx = 0, ty = 0, startD = 0, startScale = 1, sx = 0, sy = 0, startX = 0, startY = 0;
    function apply() { inner.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + scale + ")"; }
    function dist(t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); }
    host.addEventListener("touchstart", function (e) {
      if (e.touches.length === 2) { startD = dist(e.touches); startScale = scale; }
      else if (e.touches.length === 1) { startX = e.touches[0].clientX - tx; startY = e.touches[0].clientY - ty; }
    }, { passive: true });
    host.addEventListener("touchmove", function (e) {
      if (e.touches.length === 2 && startD) {
        scale = Math.min(4, Math.max(0.6, startScale * (dist(e.touches) / startD)));
        apply(); e.preventDefault();
      } else if (e.touches.length === 1) {
        tx = e.touches[0].clientX - startX; ty = e.touches[0].clientY - startY; apply();
      }
    }, { passive: false });
    function close() { if (box.parentNode) box.parentNode.removeChild(box); document.documentElement.style.overflow = ""; }
    btn.onclick = close;
    box.addEventListener("click", function (e) { if (e.target === host || e.target === box) close(); });
  }


  /* ---- تحميل عند الطلب: شظية الخرائط تتحمّل أول مرة يتفتح فيها درس منها ---- */
  var _pending = {}, _loading = {};
  function ensure(id, cb) {
    var M = window.MIDMAR_LESSON_MAPS;
    if (M && M.maps && M.maps[id]) { if (cb) cb(true); return true; }
    var idx = window.MIDMAR_MINDMAP_INDEX || {};
    var file = idx[id];
    if (!file) { if (cb) cb(false); return false; }
    if (cb) (_pending[file] = _pending[file] || []).push(cb);
    if (_loading[file]) return false;
    _loading[file] = true;
    var s = document.createElement("script");
    s.src = (window.MIDMAR_MINDMAP_BASE || "data/mindmap/") + file;
    s.async = true;
    s.onerror = function () { _loading[file] = false; var q = _pending[file] || []; delete _pending[file]; q.forEach(function (f) { try { f(false); } catch (e) { } }); };
    document.head.appendChild(s);
    return false;
  }
  function _onChunk() {
    for (var f in _pending) {
      if (!_pending.hasOwnProperty(f)) continue;
      var q = _pending[f]; delete _pending[f];
      q.forEach(function (fn) { try { fn(true); } catch (e) { } });
    }
  }
  function placeholder(id) {
    return '<div class="section-title"><h2>الخريطة الذهنية</h2></div>' +
      '<div class="card" id="lesson-map-loading" style="padding:14px;text-align:center;color:var(--muted)">الخريطة بتتحمّل…</div>';
  }


  /* ---- خريطة اليوم (الخطة اليومية) ---- */
  function dayMap(n) {
    var M = window.MIDMAR_DAY_MAPS || {};
    return M[String(n)] || M[n] || null;
  }
  function dayHTML(n, opts) {
    var m = dayMap(n);
    if (!m) return "";
    var svg = render(m, opts);
    if (!svg) return "";
    var nodes = countNodes(m);
    return '<div class="section-title"><h2>خريطة اليوم</h2><span class="muted">' +
      ar(m.branches.length) + ' فروع · ' + ar(nodes) + ' عقدة</span></div>' +
      '<div class="card mdm-mmap-card" onclick="MIDMAR_MINDMAP.zoom(this)" style="padding:10px 8px 8px;cursor:zoom-in">' +
      svg + '<div class="mdm-mmap-hint">اضغط للتكبير · زوّم بإصبعين</div></div>';
  }
  var _dayLoading = false, _dayPending = [];
  function ensureDay(n, cb) {
    if (dayMap(n)) { if (cb) cb(true); return true; }
    if (cb) _dayPending.push(cb);
    if (_dayLoading) return false;
    _dayLoading = true;
    var s = document.createElement("script");
    s.src = (window.MIDMAR_MINDMAP_BASE || "data/") + "daymaps-rest.js";
    s.async = true;
    s.onerror = function () { _dayLoading = false; var q = _dayPending; _dayPending = []; q.forEach(function (f) { try { f(false); } catch (e) { } }); };
    document.head.appendChild(s);
    return false;
  }
  function _onDayChunk() {
    _dayLoading = false;
    var q = _dayPending; _dayPending = [];
    q.forEach(function (f) { try { f(true); } catch (e) { } });
  }

  window.MIDMAR_MINDMAP = {
    version: 2, render: render, sectionHTML: sectionHTML, zoom: zoom,
    ensure: ensure, _onChunk: _onChunk, placeholder: placeholder,
    dayHTML: dayHTML, ensureDay: ensureDay, _onDayChunk: _onDayChunk,
    renderFan: renderFan, sectionHTMLs: sectionHTMLs, fromLesson: fromLesson, lessonMapsHTML: lessonMapsHTML,
    has: function (id) { return !!(window.MIDMAR_LESSON_MAPS && window.MIDMAR_LESSON_MAPS.maps && window.MIDMAR_LESSON_MAPS.maps[id]); },
    audit: function (ids) {
      var out = { total: 0, withMap: 0, branches: 0, nodes: 0, minLeaves: 99, bad: [] };
      (ids || Object.keys((window.MIDMAR_LESSON_MAPS || {}).maps || {})).forEach(function (id) {
        out.total++;
        var m = norm((window.MIDMAR_LESSON_MAPS.maps || {})[id]);
        if (!m) { out.bad.push(id); return; }
        out.withMap++;
        out.branches += m.branches.length;
        var n = countNodes(m);
        out.nodes += n;
        var leaves = m.branches.reduce(function (a, b) { return a + b.leaves.length; }, 0);
        if (leaves < out.minLeaves) out.minLeaves = leaves;
      });
      return out;
    }
  };
})();
