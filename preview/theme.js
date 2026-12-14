/* تشخيص مؤقت: أي استثناء أو promise مرفوض يوصل logcat بتاج MIDMARJS */
try {
  window.addEventListener('error', function (e) {
    try { console.error('WINERR ' + (e && e.message) + ' @' + (e && e.filename) + ':' + (e && e.lineno)); } catch (x) {}
  });
  window.addEventListener('unhandledrejection', function (e) {
    try { var r = e && e.reason; console.error('REJECT ' + ((r && (r.message || r)) || 'unknown')); } catch (x) {}
  });
} catch (x) {}
window.MIDMAR_THEMES = {
  "version": 1,
  "default": "light",
  "themes": {
    "c": { "bg": "#F4F1EA", "surface": "#EDE7D8", "surface2": "#E7E0CF", "line": "#DED6C4",
      "text": "#1B1F24", "muted": "#5C5750", "accent": "#F07827", "accent2": "#D9691B",
      "card": "#EDE7D8", "cardText": "#1B1F24", "cardMuted": "#4A453F", "accentInk": "#A34E0E", "headingInk": "#1B1F24", "labelInk": "#A34E0E", "shadow": "0 4px 14px rgba(27,31,36,.08)" },
    "dark": { "bg": "#14161A", "surface": "#1D2126", "surface2": "#23282F", "line": "#333A42",
      "text": "#EFE3D0", "muted": "#B9AE9F", "accent": "#F07827", "accent2": "#E8802A",
      "card": "#F2E7D3", "cardText": "#231F1C", "cardMuted": "#6B5F52", "accentInk": "#F0A65C", "headingInk": "#F2A65C", "labelInk": "#F0A65C", "shadow": "0 6px 18px rgba(0,0,0,.35)" },
    "sun": { "bg": "#FFFCF2", "surface": "#FFFFFF", "surface2": "#F4EBDC", "line": "#101010",
      "text": "#000000", "muted": "#262626", "accent": "#F07827", "accent2": "#E08A2E",
      "card": "#FFFFFF", "cardText": "#000000", "cardMuted": "#262626", "accentInk": "#8F3F00", "headingInk": "#000000", "labelInk": "#8F3F00", "shadow": "0 2px 0 #101010" },
    "light": { "bg": "#F4F1EA", "surface": "#EDE7D8", "surface2": "#E7E0CF", "line": "#DED6C4",
      "text": "#1B1F24", "muted": "#5C5750", "accent": "#F07827", "accent2": "#D9691B",
      "card": "#EDE7D8", "cardText": "#1B1F24", "cardMuted": "#4A453F", "accentInk": "#A34E0E", "headingInk": "#1B1F24", "labelInk": "#A34E0E", "shadow": "0 4px 14px rgba(27,31,36,.08)" },
  },
  "fonts": { "heading": "'Noto Kufi Arabic', 'Vazirmatn', system-ui, sans-serif", "body": "'Noto Naskh Arabic', 'Cairo', system-ui, sans-serif" },
  "radius": { "card": "16px", "pill": "999px", "chip": "10px" },
  "sizes": { "base": "16.5px", "h1": "25px", "h2": "19.5px", "small": "13.5px" }
};

/* MIDMARJS-PERF: قياس السلاسة على الجهاز (تشخيص مؤقت، بيطبع على logcat بتاج MIDMARJS) */
(function () {
  try {
    if (window.PerformanceObserver) {
      new PerformanceObserver(function (l) {
        l.getEntries().forEach(function (e) { console.log('PERF longtask ' + Math.round(e.duration) + 'ms at ' + Math.round(e.startTime)); });
      }).observe({ entryTypes: ['longtask'] });
    }
  } catch (e) {}
  var on = false, last = 0, d = [], tm = null;
  function frame(t) {
    if (!on) return;
    if (last) d.push(t - last);
    last = t;
    requestAnimationFrame(frame);
  }
  function report() {
    on = false; last = 0;
    if (d.length < 5) { d = []; return; }
    var s = d.slice().sort(function (a, b) { return a - b; });
    var n = s.length, sum = 0, i;
    for (i = 0; i < n; i++) sum += s[i];
    var over = function (x) { var c = 0; for (var k = 0; k < n; k++) if (s[k] > x) c++; return c; };
    console.log('PERF scroll route=' + ((window.MDM_ROUTE && window.MDM_ROUTE.n) || '?') + ' frames=' + n +
      ' avg=' + (sum / n).toFixed(1) + 'ms p50=' + s[Math.floor(n * .5)].toFixed(1) + ' p95=' + s[Math.floor(n * .95)].toFixed(1) +
      ' max=' + s[n - 1].toFixed(1) + ' over20=' + over(20) + ' over33=' + over(33) + ' nodes=' + document.getElementsByTagName('*').length);
    d = [];
  }
  if (typeof window.addEventListener === 'function') window.addEventListener('scroll', function () {
    if (!on) { on = true; last = 0; d = []; requestAnimationFrame(frame); }
    clearTimeout(tm); tm = setTimeout(report, 700);
  }, { passive: true, capture: true });
})();
