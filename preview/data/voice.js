/* voice.js — بيشغّل الصوت المسجّل لو الملف موجود، ويرجع لمحرك التليفون لو مش موجود.
   مش بيعتمد على أي دالة تانية عشان يشتغل من الصفحة المبنية. */
(function () {
  var BASE = 'audio/';
  var M = window.MDM_VOICE_MANIFEST || { block: {}, system: {}, drill: {} };
  var cur = null;
  function has(kind, slug) { return !!(M[kind] && M[kind][slug]); }
  function stop() {
    if (cur) { try { cur.pause(); cur.currentTime = 0; } catch (e) {} cur = null; }
    try { if (window.MidmarNative && window.MidmarNative.ttsStop) window.MidmarNative.ttsStop(); } catch (e) {}
  }
  function tts(text, rate) {
    var N = window.MidmarNative;
    if (!N || !N.ttsSpeak) return false;
    try { return !!N.ttsSpeak(String(text || ''), rate || 0.9); } catch (e) { return false; }
  }
  function play(kind, slug, fallbackText, rate) {
    if (has(kind, slug)) {
      try {
        stop();
        cur = new Audio(BASE + kind + '/' + slug + '.ogg');
        var p = cur.play();
        if (p && p.catch) p.catch(function () { cur = null; tts(fallbackText, rate); });
        return 'file';
      } catch (e) { cur = null; }
    }
    return tts(fallbackText, rate) ? 'tts' : 'none';
  }
  window.MDM_VOICE = { play: play, stop: stop, has: has, src: function (kind, slug) { return BASE + kind + '/' + slug + '.ogg'; } };
})();
