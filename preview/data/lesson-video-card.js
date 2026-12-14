/* مِضمار — كارت فيديو الدرس (يوتيوب) بيتحط جوه شاشة الدرس جنب الرسم.
   بيقرا MDM_LESSON_VIDEOS[lesson_id] اللي جاي من lesson-videos-data.js.
   درس مالوش فيديو = مفيش كارت خالص. الزر بيفتح يوتيوب بره التطبيق. */
(function () {
  "use strict";
  function keyOf(id) { return String(id == null ? "" : id).split(":").pop(); }
  function entryOf(id) {
    var V = (window.MDM_LESSON_VIDEOS || {})[keyOf(id)] || {};
    if (String(V.status || "") !== "youtube") return null;
    if (!String(V.video_id || "").trim()) return null;
    return V;
  }
  function inject(id) {
    if (!entryOf(id)) return;
    var host = document.getElementById("app");
    if (!host) return;
    var k = keyOf(id);
    var old = host.querySelector('[data-lessonvid]');
    if (old && old.getAttribute("data-lessonvid") === k) return;
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var html = (window.MDM && MDM.lessonYtCard) ? MDM.lessonYtCard(k) : "";
    if (!html) return;
    var box = document.createElement("div");
    box.innerHTML = html;
    var el = box.firstChild;
    if (!el) return;
    el.setAttribute("data-lessonvid", k);
    var anchor = host.querySelector(".lesson-art") || host.querySelector(".lesson-map, #lesson-map");
    if (anchor && anchor.parentNode) {
      var wrap = anchor.parentNode;
      if (anchor.nextSibling) wrap.insertBefore(el, anchor.nextSibling);
      else wrap.appendChild(el);
    } else {
      var first = host.querySelector("h1");
      if (first && first.parentNode) first.parentNode.insertBefore(el, first.nextSibling);
      else host.appendChild(el);
    }
  }
  function wrap(name) {
    try {
      var f = window.MDM && MDM[name];
      if (typeof f !== "function" || f.__vidWrapped) return;
      var w = function (id) {
        lastId = id;
        var r = f.apply(this, arguments);
        [0, 80, 250, 600].forEach(function (t) {
          setTimeout(function () { try { inject(lastId); } catch (e) {} }, t);
        });
        return r;
      };
      w.__vidWrapped = true;
      MDM[name] = w;
    } catch (e) {}
  }
  var lastId = null;
  function ready() {
    wrap("openCLesson"); wrap("openSciLesson"); wrap("openLesson");
    /* الشاشة بتترسم متأخر وبطرق مختلفة، فالمراقب ده بيضمن إن الكارت يتحط بعد أي رسم */
    try {
      var mo = new MutationObserver(function () {
        if (!lastId) return;
        try { inject(lastId); } catch (e) {}
      });
      mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();
  window.MDM_LESSON_VIDEO_CARD = { inject: inject, has: function (id) { return !!entryOf(id); }, version: 1 };
})();
