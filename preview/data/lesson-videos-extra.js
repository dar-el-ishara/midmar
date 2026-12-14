/* مِضمار — وصل فيديوهات أيام الخطة بشاشة الدرس (يقرا lesson-videos-data.js)
   نطاق منفصل عن MDM_DAY_VIDEOS بتاع فيديوهات الميديا المحلية عشان مايتلخبطوش. */
(function () {
  var D = window.MDM_LESSON_VIDEOS_DATA || {};
  window.MDM_LESSON_DAY_VIDEOS = window.MDM_LESSON_DAY_VIDEOS || {};
  window.MDM_LESSON_VIDEOS = window.MDM_LESSON_VIDEOS || {};
  var n = 0;
  Object.keys(D).forEach(function (day) {
    var v = D[day];
    if (!v || !v.video_id) return;
    window.MDM_LESSON_DAY_VIDEOS[String(day)] = v;
    var id = v.lesson_id;
    if (!id) return;
    var prev = window.MDM_LESSON_VIDEOS[id] || {};
    var merged = {};
    for (var k in prev) { if (Object.prototype.hasOwnProperty.call(prev, k)) merged[k] = prev[k]; }
    merged.lesson_id = id;
    merged.status = "youtube";
    merged.video_id = v.video_id;
    merged.channel = v.channel;
    merged.url = v.url;
    merged.summary_ar = v.summary_ar;
    merged.duration = v.duration;
    merged.day = v.day;
    merged.egypt_ok = !!(v.egypt && v.egypt.ok);
    merged.delivered_in = "lesson-videos-data.js";
    window.MDM_LESSON_VIDEOS[id] = merged;
    n++;
  });
  if (window.MDM) {
    window.MDM.dayVideo = function (day) { return window.MDM_LESSON_DAY_VIDEOS[String(day)] || null; };
    window.MDM.dayVideosCount = function () { return Object.keys(window.MDM_LESSON_DAY_VIDEOS).length; };
  }
})();
