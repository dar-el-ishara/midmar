/* يركّب الأهداف الجديدة على دروس المكتبة (بعد ما LIB يتبني، وبإعادة محاولة) */
(function () {
  var O = window.MDM_LESSON_GOALS || {};
  /* الهدف الجديد بيستبدل القديم. والدرس اللي مفيش له مفتاح في الفهرس
     بيتشال منه الهدف القديم — بقايا نسخ مكررة مش بتفضل على الشاشة. */
  function apply(list) {
    (list || []).forEach(function (l) {
      if (!l) return;
      if (O[l.id]) l.goal = O[l.id];
      else if (l.goal) l.goal = "";
    });
  }
  function run() {
    var n = 0;
    try { var idx = (window.LIB && LIB.lessonIndex) || []; apply(idx); n += idx.length; } catch (e) {}
    try {
      var cs = (window.LIB && LIB.centers) || {};
      Object.keys(cs).forEach(function (k) { apply((cs[k] || {}).lessons || []); });
    } catch (e) {}
    try {
      var P = window.MIDMAR_LIBRARY_PACK || {}, c2 = P.centers || {};
      Object.keys(c2).forEach(function (k) { apply((c2[k] || {}).lessons || []); });
    } catch (e) {}
    try {
      var I = window.MIDMAR_LIB_INDEX || null;
      if (I && I.lessons) apply(I.lessons);
    } catch (e) {}
    return n;
  }
  window.MDM_APPLY_GOALS = run;
  run();
  [50, 300, 1200, 3000].forEach(function (ms) { setTimeout(run, ms); });
  try { window.addEventListener('load', run); } catch (e) {}
})();
