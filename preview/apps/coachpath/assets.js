/* الصور محلية: بتتحمّل من ملفات التطبيق نفسه.
   مفيش سيرفر، مفيش مفاتيح، مفيش روابط موقّعة، ومفيش أي طلب شبكة. */
window.ASSET = (function () {
  var MAP = {};
  function apply() {
    document.querySelectorAll('img[data-asset]').forEach(function (img) {
      var k = img.getAttribute('data-asset');
      if (!k) return;
      if (window.OFF && OFF.url && OFF.url(k)) {
        var u = OFF.url(k);
        if (img.getAttribute('src') !== u) img.setAttribute('src', u);
        return;
      }
      if (img.getAttribute('src') !== k) img.setAttribute('src', k);
    });
  }
  function want() {}
  function refresh() { apply(); }
  function signed() { return Promise.resolve({}); }
  try { new MutationObserver(function () { apply(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  window.addEventListener('load', apply);
  return { apply: apply, want: want, refresh: refresh, signed: signed, url: function (k) { return MAP[k] || ''; } };
})();
