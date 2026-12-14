/* تشغيل محلي: المحتوى جاي مع التطبيق نفسه في content-bundle.js.
   مفيش سيرفر، مفيش كود مدرب، مفيش رقم سري، ومفيش أي طلب شبكة. */
(function(){
var READY = false, MEM = null;
/* علم داخلي للوحدات اللي بتقراه (offline.js · assets.js): الأصول محلية، مفيش روابط موقّعة. مش بوابة. */
window.OPEN_ACCESS = true;
function inject(d) {
  if (window.__SRCINJ || !d || !d.src) return;
  ['content', 'terms', 'stills', 'games', 'english'].forEach(function (k) {
    if (!d.src[k]) return;
    var sc = document.createElement('script'); sc.textContent = d.src[k]; document.head.appendChild(sc);
  });
  window.__SRCINJ = true;
}
function hydrate(d) {
  inject(d);
  window.ACAD = (d && d.subjects) || d || {};
  if (d && d.data) window.DATA = d.data;
  window.__SRVHYD = true; READY = true;
  setTimeout(function () {
    try { if (window.OFF) { OFF.hydrateUrls().then(function () { if (window.ASSET) ASSET.apply(); }); OFF.ui(); OFF.autoStart(); } } catch (e) {}
  }, 700);
}
window.SRV = {
  ready: function () { return READY; },
  enter: function () {
    var b = window.__BUNDLE;
    if (b) { MEM = b; hydrate(b); if (window.route) route(); return true; }
    var app = document.getElementById('app');
    if (app) app.innerHTML = '<div class="card"><h2 class="sec">المحتوى مش موجود في النسخة دي</h2><p>ملف المحتوى ناقص من النسخة. أعد تركيب التطبيق.</p></div>';
    return true;
  },
  reset: function () { READY = false; },
  mem: function () { return MEM; }
};
})();
