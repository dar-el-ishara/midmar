/* مِضمار — المحتوى أوفلاين: بيقيس اللي متاح على الجهاز فعلًا، وبيسمح بتنزيل خطة المسار كملف. */
(function () {
  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }
  function kb(b) {
    var v = Number(b) || 0;
    if (v >= 1048576) return n(Math.round(v / 1048576)) + ' ميجا';
    if (v >= 1024) return n(Math.round(v / 1024)) + ' كيلو';
    return n(v) + ' بايت';
  }

  /* ===== قياس اللي على الجهاز ===== */
  function media() {
    try {
      if (window.MidmarNative && window.MidmarNative.mediaStatus) {
        var s = window.MidmarNative.mediaStatus();
        var o = typeof s === 'string' ? JSON.parse(s) : s;
        if (o) return { known: true, files: Number(o.files) || 0, bytes: Number(o.bytes) || 0 };
      }
    } catch (e) {}
    return { known: false, files: 0, bytes: 0 };
  }
  function days() {
    try {
      if (window.MidmarNative && window.MidmarNative.dayStatus) {
        var o = JSON.parse(window.MidmarNative.dayStatus());
        return { known: true, files: Number(o.files) || 0, bytes: Number(o.bytes) || 0, total: Number(o.total) || 0 };
      }
    } catch (e) {}
    return { known: false, files: 0, bytes: 0, total: 0 };
  }
  function counts() {
    var drills = 0, lessons = 0, C = (window.MIDMAR_LIBRARY_PACK || {}).centers || {};
    for (var k in C) {
      if (C[k] && C[k].drills) drills += C[k].drills.length;
      if (C[k] && C[k].lessons) lessons += C[k].lessons.length;
    }
    var cur = (window.MDM_SP && MDM_SP.counts) ? MDM_SP.counts() : null;
    return { drills: drills, lessons: lessons, modules: cur ? cur.modules : 0, weeks: cur ? cur.weeks : 0, media: media() };
  }

  /* ===== ملف الخطة: HTML واحد يفتح على أي جهاز ===== */
  function planFile() {
    var C = (window.MDM_CURRICULUM || null), cur = counts();
    var ARD = '٠١٢٣٤٥٦٧٨٩';
    var ar = function (v) { return String(v == null ? '' : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }); };
    var body = '<h1>خطة المسار العلمي</h1>' +
      '<div>' + ar(cur.modules) + ' موديول · ' + ar(cur.lessons) + ' درس · ' + ar(cur.weeks) + ' أسبوع</div>';
    if (C && C.levels) {
      C.levels.forEach(function (lv) {
        body += '<h2>المستوى ' + ar(lv.level) + '، ' + esc(lv.title_ar) + '</h2><ul>';
        (C.modules || []).filter(function (m) { return m.level === lv.level; })
          .sort(function (a, b) { return a.order - b.order; })
          .forEach(function (m) {
            body += '<li>' + esc(m.title_ar) + ' — ' + ar((m.lesson_ids || []).length) + ' درس · ' + ar(m.estimated_weeks) + ' أسبوع</li>';
          });
        body += '</ul>';
      });
    }
    if (window.MDM_PRINTPLAN) {
      try { body += '<hr>' + window.MDM_PRINTPLAN.dayHtml(0); } catch (e) {}
    }
    return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
      '<title>خطة مِضمار</title><style>body{font-family:sans-serif;background:#F4F1EA;color:#1B1F24;padding:18px;line-height:1.9}h1{font-size:24px}h2{font-size:19px;color:#F07827}</style>' +
      '</head><body>' + body + '</body></html>';
  }

  function saveFile(html, name) {
    try {
      if (window.MidmarNative && window.MidmarNative.saveText) { window.MidmarNative.saveText(name, html); return 'native'; }
    } catch (e) {}
    try {
      var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      return 'browser';
    } catch (e) {}
    return 'none';
  }

  function screen() {
    var c = counts(), m = c.media;
    var h = '<button class="back" onclick="MDM.tab(\'profile\')">→ حسابي</button><h1>المحتوى أوفلاين</h1>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">التطبيق شغال من غير نت. اللي تحت ده اللي على جهازك فعلًا، مقيس دلوقتي مش مكتوب.</div></div>';
    h += '<div class="section-title"><h2>على الجهاز</h2></div>';
    h += '<div class="row"><div><div class="ttl">دروس علمية</div><div class="sub">كلها جوه التطبيق</div></div><b>' + esc(n(c.lessons)) + '</b></div>';
    h += '<div class="row"><div><div class="ttl">تمارين</div><div class="sub">كلها جوه التطبيق</div></div><b>' + esc(n(c.drills)) + '</b></div>';
    h += '<div class="row"><div><div class="ttl">فيديوهات التمارين</div><div class="sub">' +
      (m.known ? (esc(n(m.files)) + ' فيديو · ' + esc(kb(m.bytes))) : 'مش مقيسة هنا، بتتقاس جوه التطبيق') +
      '</div></div><b>' + (m.known ? esc(n(m.files)) : '؟') + '</b></div>';
    var d = days();
    h += '<div class="row"><div><div class="ttl">فيديوهات الأيام</div><div class="sub">' +
      (d.known ? (esc(n(d.files)) + ' من ' + esc(n(d.total)) + ' يوم على الجهاز' + (d.bytes ? ' · ' + esc(kb(d.bytes)) : '')) : 'بتتقاس جوه التطبيق') +
      '</div></div><b>' + (d.known ? esc(n(d.files)) : '؟') + '</b></div>';
    h += '<div class="section-title"><h2>محتاج نت</h2></div>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">فيديو اليوم بيتنزّل من صفحة اليوم نفسها، يوم واحد كل مرة، وبيفضل على جهازك تشغّله من غير نت. أي فيديو تاني مرتبط بدرس أو تمرين بيتفتح لما يكون فيه نت.</div></div>';
    h += '<div class="section-title"><h2>نزّل خطتك كملف</h2></div>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">ملف واحد فيه مسارك كامل بكل موديولاته ودروسه، ويفتح على أي جهاز من غير التطبيق.</div>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM.offlinePlan()">نزّل ملف الخطة</button></div>';
    return h;
  }

  window.MDM_OFFLINE = {
    screen: screen, counts: counts, planFile: planFile, saveFile: saveFile,
    download: function () { return saveFile(planFile(), 'midmar-plan.html'); }
  };
})();
