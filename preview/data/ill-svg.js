/* مِضمار — نظام الرسوم المسطحة (كود فقط، بدون صور)
   دالة واحدة: MIDMAR_ILL_SVG(kind, w, h, dark) → نص SVG
   الأنواع: hero · library · science · english · session · pitch
   بلا تدرجات وبلا ظلال وبلا كتابة وصفية داخل الرسم. */
(function () {
  function round(n) { return Math.round(n * 10) / 10; }

  function svgOpen(w, h, bg) {
    return '<svg class="illSvg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h +
      '" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">' +
      '<rect width="' + w + '" height="' + h + '" fill="' + bg + '"/>';
  }

  function pitch(w, h, ink, u) {
    var p = w * 0.055, q = h * 0.09;
    var x0 = p, y0 = q, x1 = w - p, y1 = h - q;
    var sw = 2.2 * u;
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round">';
    o += '<rect x="' + round(x0) + '" y="' + round(y0) + '" width="' + round(x1 - x0) + '" height="' + round(y1 - y0) + '" rx="' + round(1.5 * u) + '"/>';
    o += '<line x1="' + round((x0 + x1) / 2) + '" y1="' + round(y0) + '" x2="' + round((x0 + x1) / 2) + '" y2="' + round(y1) + '"/>';
    var r = Math.min(w, h) * 0.13;
    o += '<circle cx="' + round(w / 2) + '" cy="' + round(h / 2) + '" r="' + round(r) + '"/>';
    var bw = (x1 - x0) * 0.14, bh = (y1 - y0) * 0.46;
    o += '<rect x="' + round(x0) + '" y="' + round((h - bh) / 2) + '" width="' + round(bw) + '" height="' + round(bh) + '"/>';
    o += '<rect x="' + round(x1 - bw) + '" y="' + round((h - bh) / 2) + '" width="' + round(bw) + '" height="' + round(bh) + '"/>';
    o += '</g>';
    return o;
  }

  function cone(x, y, sz, red) {
    return '<path d="M' + round(x) + ' ' + round(y - sz) + ' L' + round(x + sz * 0.82) + ' ' + round(y) +
      ' L' + round(x - sz * 0.82) + ' ' + round(y) + ' Z" fill="' + red + '"/>';
  }

  function ball(x, y, r, ink, bg) {
    return '<g><circle cx="' + round(x) + '" cy="' + round(y) + '" r="' + round(r) + '" fill="' + bg + '" stroke="' + ink + '" stroke-width="' + round(r * 0.34) + '"/>' +
      '<circle cx="' + round(x) + '" cy="' + round(y) + '" r="' + round(r * 0.34) + '" fill="' + ink + '"/></g>';
  }

  function arrow(x1, y1, x2, y2, ink, u, dash) {
    var a = Math.atan2(y2 - y1, x2 - x1), hs = 5.5 * u;
    var bx = x2 - Math.cos(a) * hs, by = y2 - Math.sin(a) * hs;
    var d = dash ? ' stroke-dasharray="' + round(4 * u) + ' ' + round(3.2 * u) + '"' : '';
    return '<g stroke="' + ink + '" stroke-width="' + round(2.4 * u) + '" fill="none" stroke-linecap="round"' + d + '>' +
      '<line x1="' + round(x1) + '" y1="' + round(y1) + '" x2="' + round(bx) + '" y2="' + round(by) + '"/></g>' +
      '<path d="M' + round(x2) + ' ' + round(y2) + ' L' + round(bx - Math.sin(a) * hs * 0.62) + ' ' + round(by + Math.cos(a) * hs * 0.62) +
      ' L' + round(bx + Math.sin(a) * hs * 0.62) + ' ' + round(by - Math.cos(a) * hs * 0.62) + ' Z" fill="' + ink + '"/>';
  }

  function player(x, y, r, ink, bg, fill, label) {
    var o = '<g><circle cx="' + round(x) + '" cy="' + round(y) + '" r="' + round(r) + '" fill="' + fill +
      '" stroke="' + ink + '" stroke-width="' + round(r * 0.22) + '"/>';
    return o + '</g>';
  }

  function kindHero(w, h, ink, bg, red, u) {
    /* نصف ملعب فقط: خط منتصف على اليسار + دايرة + منطقة جزاء + مرمى */
    var p = w * 0.05, q = h * 0.1, x0 = p, y0 = q, x1 = w - p, y1 = h - q;
    var sw = 2 * u;
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round">';
    o += '<rect x="' + round(x0) + '" y="' + round(y0) + '" width="' + round(x1 - x0) + '" height="' + round(y1 - y0) + '" rx="' + round(1.4 * u) + '"/>';
    o += '<line x1="' + round(x0) + '" y1="' + round(h / 2) + '" x2="' + round(x0 + (x1 - x0) * 0.46) + '" y2="' + round(h / 2) + '"/>';
    o += '<circle cx="' + round(x0 + (x1 - x0) * 0.46) + '" cy="' + round(h / 2) + '" r="' + round(Math.min(w, h) * 0.17) + '"/>';
    var bw = (x1 - x0) * 0.16, bh = (y1 - y0) * 0.52;
    o += '<rect x="' + round(x1 - bw) + '" y="' + round((h - bh) / 2) + '" width="' + round(bw) + '" height="' + round(bh) + '"/>';
    o += '</g>';
    var r = Math.min(w, h) * 0.05;
    o += player(w * 0.66, h * 0.34, r, ink, bg, red, '1');
    o += player(w * 0.82, h * 0.56, r, ink, bg, red, '2');
    o += player(w * 0.6, h * 0.66, r, ink, bg, red, '3');
    o += ball(w * 0.72, h * 0.47, Math.min(w, h) * 0.05, ink, bg);
    o += arrow(w * 0.64, h * 0.6, w * 0.78, h * 0.5, ink, u, true);
    o += cone(w * 0.2, h * 0.24, Math.min(w, h) * 0.045, red);
    o += cone(w * 0.2, h * 0.76, Math.min(w, h) * 0.045, red);
    return o;
  }

  function kindPitch(w, h, ink, bg, red, u) {
    var p = w * 0.06, q = h * 0.1, x0 = p, y0 = q, x1 = w - p, y1 = h - q;
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2 * u) + '" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect x="' + round(x0) + '" y="' + round(y0) + '" width="' + round(x1 - x0) + '" height="' + round(y1 - y0) + '" rx="' + round(1.4 * u) + '"/>' +
      '<line x1="' + round(x0 + (x1 - x0) * 0.5) + '" y1="' + round(y0) + '" x2="' + round(x0 + (x1 - x0) * 0.5) + '" y2="' + round(y1) + '"/></g>';
    o += ball(w * 0.5, h * 0.5, Math.min(w, h) * 0.08, ink, bg);
    o += arrow(w * 0.36, h * 0.6, w * 0.47, h * 0.51, ink, u, true);
    o += cone(w * 0.16, h * 0.34, Math.min(w, h) * 0.065, red);
    o += cone(w * 0.84, h * 0.68, Math.min(w, h) * 0.065, red);
    return o;
  }

  function kindLibrary(w, h, ink, bg, red, u) {
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2 * u) + '" stroke-linejoin="round">' +
      '<rect x="' + round(w * 0.06) + '" y="' + round(h * 0.1) + '" width="' + round(w * 0.88) + '" height="' + round(h * 0.8) + '" rx="' + round(2 * u) + '"/></g>';
    var cols = 4, rows = 3, i, j;
    for (j = 0; j < rows; j++) {
      for (i = 0; i < cols; i++) {
        var x = w * (0.17 + i * 0.22), y = h * (0.3 + j * 0.22);
        o += cone(x, y, Math.min(w, h) * 0.055, red);
      }
    }
    o += ball(w * 0.82, h * 0.2, Math.min(w, h) * 0.075, ink, bg);
    o += arrow(w * 0.3, h * 0.84, w * 0.62, h * 0.84, ink, u, true);
    return o;
  }

  function kindScience(w, h, ink, bg, red, u) {
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2.2 * u) + '" stroke-linecap="round">';
    o += '<path d="M' + round(w * 0.08) + ' ' + round(h * 0.14) + ' L' + round(w * 0.08) + ' ' + round(h * 0.86) + ' L' + round(w * 0.92) + ' ' + round(h * 0.86) + '"/>';
    o += '</g>';
    var pts = [[0.12, 0.72], [0.26, 0.38], [0.38, 0.56], [0.52, 0.24], [0.64, 0.5], [0.78, 0.36], [0.9, 0.62]];
    var d = 'M' + round(w * pts[0][0]) + ' ' + round(h * pts[0][1]);
    for (var i = 1; i < pts.length; i++) d += ' L' + round(w * pts[i][0]) + ' ' + round(h * pts[i][1]);
    o += '<path d="' + d + '" fill="none" stroke="' + red + '" stroke-width="' + round(2.6 * u) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    pts.forEach(function (p) { o += '<circle cx="' + round(w * p[0]) + '" cy="' + round(h * p[1]) + '" r="' + round(2.2 * u) + '" fill="' + ink + '"/>'; });
    var bx = w * 0.5, by = h * 0.5, hr = Math.min(w, h) * 0.045;
    o += '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2 * u) + '" stroke-linecap="round" opacity="0.28">' +
      '<circle cx="' + round(bx) + '" cy="' + round(by - hr * 3) + '" r="' + round(hr) + '"/>' +
      '<line x1="' + round(bx) + '" y1="' + round(by - hr * 1.8) + '" x2="' + round(bx) + '" y2="' + round(by + hr * 1.4) + '"/>' +
      '<line x1="' + round(bx - hr * 1.6) + '" y1="' + round(by - hr * 0.6) + '" x2="' + round(bx + hr * 1.6) + '" y2="' + round(by - hr * 0.6) + '"/>' +
      '<line x1="' + round(bx) + '" y1="' + round(by + hr * 1.4) + '" x2="' + round(bx - hr * 1.5) + '" y2="' + round(by + hr * 3.2) + '"/>' +
      '<line x1="' + round(bx) + '" y1="' + round(by + hr * 1.4) + '" x2="' + round(bx + hr * 1.5) + '" y2="' + round(by + hr * 3.2) + '"/></g>';
    return o;
  }

  function kindEnglish(w, h, ink, bg, red, u) {
    var bw = w * 0.56, bh = h * 0.44, bx = w * 0.08, by = h * 0.16;
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2.4 * u) + '" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M' + round(bx + 6 * u) + ' ' + round(by) + ' L' + round(bx + bw - 6 * u) + ' ' + round(by) +
      ' Q' + round(bx + bw) + ' ' + round(by) + ' ' + round(bx + bw) + ' ' + round(by + 6 * u) +
      ' L' + round(bx + bw) + ' ' + round(by + bh - 6 * u) + ' Q' + round(bx + bw) + ' ' + round(by + bh) + ' ' + round(bx + bw - 6 * u) + ' ' + round(by + bh) +
      ' L' + round(bx + bw * 0.42) + ' ' + round(by + bh) + ' L' + round(bx + bw * 0.3) + ' ' + round(by + bh + 9 * u) +
      ' L' + round(bx + bw * 0.32) + ' ' + round(by + bh) + ' L' + round(bx + 6 * u) + ' ' + round(by + bh) +
      ' Q' + round(bx) + ' ' + round(by + bh) + ' ' + round(bx) + ' ' + round(by + bh - 6 * u) +
      ' L' + round(bx) + ' ' + round(by + 6 * u) + ' Q' + round(bx) + ' ' + round(by) + ' ' + round(bx + 6 * u) + ' ' + round(by) + ' Z"/></g>';
    o += '<g stroke="' + ink + '" stroke-width="' + round(2 * u) + '" stroke-linecap="round">' +
      '<line x1="' + round(bx + bw * 0.14) + '" y1="' + round(by + bh * 0.36) + '" x2="' + round(bx + bw * 0.8) + '" y2="' + round(by + bh * 0.36) + '"/>' +
      '<line x1="' + round(bx + bw * 0.14) + '" y1="' + round(by + bh * 0.58) + '" x2="' + round(bx + bw * 0.62) + '" y2="' + round(by + bh * 0.58) + '"/>' +
      '<line x1="' + round(bx + bw * 0.14) + '" y1="' + round(by + bh * 0.8) + '" x2="' + round(bx + bw * 0.72) + '" y2="' + round(by + bh * 0.8) + '"/></g>';
    o += '<g fill="none" stroke="' + red + '" stroke-width="' + round(2.4 * u) + '" stroke-linecap="round">' +
      '<circle cx="' + round(w * 0.74) + '" cy="' + round(h * 0.34) + '" r="' + round(Math.min(w, h) * 0.1) + '"/>' +
      '<path d="M' + round(w * 0.74) + ' ' + round(h * 0.44) + ' L' + round(w * 0.74) + ' ' + round(h * 0.66) + '"/>' +
      '<path d="M' + round(w * 0.68) + ' ' + round(h * 0.52) + ' L' + round(w * 0.8) + ' ' + round(h * 0.52) + '"/>' +
      '<path d="M' + round(w * 0.74) + ' ' + round(h * 0.66) + ' L' + round(w * 0.69) + ' ' + round(h * 0.76) + ' M' + round(w * 0.74) + ' ' + round(h * 0.66) + ' L' + round(w * 0.79) + ' ' + round(h * 0.76) + '"/></g>';
    return o;
  }

  function kindSession(w, h, ink, bg, red, u) {
    var o = '<g fill="none" stroke="' + ink + '" stroke-width="' + round(2 * u) + '" stroke-linejoin="round">' +
      '<rect x="' + round(w * 0.06) + '" y="' + round(h * 0.12) + '" width="' + round(w * 0.88) + '" height="' + round(h * 0.76) + '" rx="' + round(2 * u) + '"/>' +
      '<line x1="' + round(w * 0.39) + '" y1="' + round(h * 0.12) + '" x2="' + round(w * 0.39) + '" y2="' + round(h * 0.88) + '"/>' +
      '<line x1="' + round(w * 0.61) + '" y1="' + round(h * 0.12) + '" x2="' + round(w * 0.61) + '" y2="' + round(h * 0.88) + '"/></g>';
    o += '<rect x="' + round(w * 0.06) + '" y="' + round(h * 0.12) + '" width="' + round(w * 0.33) + '" height="' + round(h * 0.76) + '" fill="' + ink + '" opacity="0.1"/>';
    o += arrow(w * 0.18, h * 0.7, w * 0.5, h * 0.4, ink, u, true);
    o += arrow(w * 0.5, h * 0.4, w * 0.82, h * 0.62, ink, u, true);
    o += ball(w * 0.5, h * 0.4, Math.min(w, h) * 0.075, ink, bg);
    o += cone(w * 0.3, h * 0.3, Math.min(w, h) * 0.07, red);
    o += cone(w * 0.7, h * 0.72, Math.min(w, h) * 0.07, red);
    return o;
  }

  window.MIDMAR_ILL_SVG = function (kind, w, h, dark) {
    w = w || 390; h = h || 219;
    var ink = dark ? '#8A8580' : '#B9B3AC';
    var bg = dark ? '#1A1817' : '#F6F1E7';
    var red = dark ? '#F07827' : '#F07827';
    var text = dark ? '#F5EFE6' : '#1F2328';
    var u = Math.min(w, h) / 100;
    var body;
    if (kind === 'hero') body = kindHero(w, h, ink, bg, red, u);
    else if (kind === 'library') body = kindLibrary(w, h, ink, bg, red, u);
    else if (kind === 'science') body = kindScience(w, h, ink, bg, red, u);
    else if (kind === 'english') body = kindEnglish(w, h, ink, bg, red, u);
    else if (kind === 'session') body = kindSession(w, h, ink, bg, red, u);
    else body = kindPitch(w, h, ink, bg, red, u);
    return svgOpen(w, h, bg, text) + body + '</svg>';
  };
})();
