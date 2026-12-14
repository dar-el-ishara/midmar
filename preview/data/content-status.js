/* مِضمار — حالة المحتوى: published · draft · review (عقد البيانات)
   أي عنصر من غير الحقل = منشور، فمفيش تعديل جماعي على المحتوى القديم. */
(function () {
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }
  var AR = { published: 'منشور', draft: 'مسودة', review: 'يحتاج مراجعة' };
  function statusOf(x) {
    var v = x && (x.status || (x.meta && x.meta.status));
    v = String(v || '').trim().toLowerCase();
    return AR[v] ? v : 'published';
  }
  function labelAr(x) { return AR[statusOf(x)]; }
  /* شارة صغيرة بتظهر بس لما العنصر مش منشور، عشان الشاشة ما تتزحمش */
  function badge(x) {
    var s = statusOf(x);
    if (s === 'published') return '';
    return '<span class="chip" style="margin-inline-start:8px;border-color:var(--accent);color:var(--accent)">' + esc(AR[s]) + '</span>';
  }
  function counts(list) {
    var c = { published: 0, draft: 0, review: 0 };
    (list || []).forEach(function (x) { c[statusOf(x)]++; });
    return c;
  }
  window.MDM_STATUS = { statusOf: statusOf, labelAr: labelAr, badge: badge, counts: counts, AR: AR };
})();
