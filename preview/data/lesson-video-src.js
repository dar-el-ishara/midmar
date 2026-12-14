/* مِضمار — فيديو الدرس كعنصر في قايمة «المصادر» اللي شاشة الدرس بترندرها أصلًا.
   مفيش HTML جديد ومفيش مكوّن جديد: بنضيف عنصر في src_list بتاع الدرس. */
(function () {
  "use strict";
  function arDigits(x) { return String(x == null ? "" : x).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  var D = window.MDM_LESSON_VIDEOS_DATA || {};
  var byLesson = {};
  Object.keys(D).forEach(function (day) {
    var v = D[day];
    if (!v || !v.lesson_id || !v.video_id) return;
    byLesson[String(v.lesson_id)] = v;
  });
  function entryFor(id) {
    var v = byLesson[String(id || "").split(":").pop()];
    if (!v) return null;
    var dur = String(v.duration || "");
    var sum = String(v.summary_ar || "").split("\n")[0];
    var ch = String(v.channel || "").trim();
    return {
      name: String(v.title || ""),
      title: dur ? ("المدة " + arDigits(dur)) : "",
      section: sum,
      url: String(v.url || ("https://www.youtube.com/watch?v=" + v.video_id))
    };
  }
  var n = 0;
  function addTo(les) {
    if (!les || !les.id) return;
    var e = entryFor(les.id);
    if (!e) return;
    if (!Array.isArray(les.src_list)) les.src_list = [];
    for (var i = 0; i < les.src_list.length; i++) {
      var x = les.src_list[i] || {};
      if (String(x.url || "") === e.url) return;
    }
    les.src_list.push(e);
    n++;
  }
  try {
    var P = window.MIDMAR_LIBRARY_PACK || {};
    var cs = P.centers || {};
    Object.keys(cs).forEach(function (c) { ((cs[c] || {}).lessons || []).forEach(addTo); });
  } catch (e) {}
  try {
    var S = window.MDM_SCI || {};
    Object.keys(S).forEach(function (s) {
      (((S[s] || {}).modules) || []).forEach(function (m) { ((m || {}).lessons || []).forEach(addTo); });
    });
  } catch (e) {}
  try {
    (window.MDM_EXTRA_LESSONS || []).forEach(function (g) { ((g || {}).lessons || []).forEach(addTo); });
  } catch (e) {}
  try {
    var TH = window.MDM_THICK_LESSONS || {};
    Object.keys(TH).forEach(function (k) { addTo(TH[k]); });
  } catch (e) {}
  window.MDM_LESSON_VIDEO_SRC = { count: function () { return n; }, entryFor: entryFor, version: 1 };
})();

/* احتياطي: لو الدرس بيترندر من نسخة تانية من الداتا، بنضيف السطر جوه بلوك «المصادر» نفسه بعد الرسم */
(function () {
  "use strict";
  function keyOf(id) { return String(id == null ? "" : id).split(":").pop(); }
  function html(e) {
    var esc = function (x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    return '<div class="xd-card" data-vidsrc="1" style="margin-bottom:10px">' +
      '<div class="xd-et">' + esc(e.name) + '</div>' +
      '<div class="xd-its">' + esc(e.title) + '</div>' +
      (e.section ? '<div class="xd-its">' + esc(e.section) + '</div>' : '') +
      '<div class="xd-its" style="margin-top:6px"><a class="srcl" href="' + esc(e.url) + '" target="_blank" rel="noopener" dir="ltr">اتفرج على يوتيوب ↗</a></div></div>';
  }
  function inject(id) {
    var e = (window.MDM_LESSON_VIDEO_SRC && MDM_LESSON_VIDEO_SRC.entryFor) ? MDM_LESSON_VIDEO_SRC.entryFor(id) : null;
    if (!e) return;
    var box = document.querySelector('.srcd');
    if (!box) return;
    if (box.querySelector('[data-vidsrc]') || box.querySelector('a[href*="youtu"]')) return;
    var d = document.createElement('div');
    d.innerHTML = html(e);
    var el = d.firstChild;
    if (el) {
      box.appendChild(el);
      /* لو بلوك المصادر مقفول (details)، بنفتحه عشان سطر الفيديو يبان */
      try { if (String(box.tagName).toUpperCase() === 'DETAILS') box.open = true; } catch (e) {}
    }
  }
  function ready() {
    try {
      var f = window.MDM && MDM.openCLesson;
      if (typeof f === 'function' && !f.__vidSrcWrapped) {
        var w = function (id) { var r = f.apply(this, arguments); [0, 120, 400, 900].forEach(function (t) { setTimeout(function () { try { inject(id); } catch (e) {} }, t); }); return r; };
        w.__vidSrcWrapped = true;
        MDM.openCLesson = w;
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();

/* الفيديو في شاشة اليوم بقى بند في مصفوفة بنود اليوم (d50DayCards) — مفيش حقن بعد الرسم هنا. */
