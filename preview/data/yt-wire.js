/* مِضمار — يوتيوب: يوصّل بيانات الأيام (yt-100.js) بشاشات التطبيق، ويسمح بأكتر من فيديو للدرس الواحد. */
(function () {
  var D = window.MDM_YT_DAY || {};
  var days = {};
  Object.keys(D).forEach(function (d) {
    var arr = (D[d] || []).filter(function (x) { return x && x.video_id; });
    if (arr.length) days[String(+d)] = arr;
  });
  window.MDM_YT_DAYS = days;
  window.MDM_LESSON_DAY_VIDEOS = window.MDM_LESSON_DAY_VIDEOS || {};
  window.MDM_LESSON_VIDEOS = window.MDM_LESSON_VIDEOS || {};
  Object.keys(days).forEach(function (d) {
    var first = days[d][0];
    window.MDM_LESSON_DAY_VIDEOS[d] = first;
    var id = first.lesson_id;
    if (!id) return;
    var prev = window.MDM_LESSON_VIDEOS[id] || {}, m = {}, k;
    for (k in prev) { if (Object.prototype.hasOwnProperty.call(prev, k)) m[k] = prev[k]; }
    m.lesson_id = id;
    m.status = 'youtube';
    m.video_id = first.video_id;
    m.channel = first.channel;
    m.url = first.url;
    m.summary_ar = first.summary_ar;
    m.title_ar = first.title_ar;
    m.duration = first.duration;
    m.day = +d;
    m.delivered_in = 'yt-100.js';
    window.MDM_LESSON_VIDEOS[id] = m;
  });
  if (window.MDM) {
    window.MDM.dayVideos = function (day) { return days[String(+day)] || []; };
    window.MDM.dayVideo = function (day) { var a = days[String(+day)] || []; return a.length ? a[0] : null; };
    window.MDM.dayVideosCount = function () { return Object.keys(days).length; };
  }
})();
