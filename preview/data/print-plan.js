/* مِضمار — طباعة وتصدير PDF: خطة اليوم والدرس بورقة كريمي جاهزة للطباعة.
   بيستخدم نفس مسار الطباعة في التطبيق (MidmarNative.printHtml) ولو مش موجود بيطبع من المتصفح. */
(function () {
  var BG = '#F4F1EA', INK = '#1B1F24', OR = '#F07827', LINE = 'rgba(48,52,58,.45)';
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function n(x) { return String(x == null ? '' : x).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function esc(s) { var t = (window.txt ? window.txt(s) : String(s == null ? '' : s)); return String(t).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }

  function shell(title, body) {
    return '<style>html,body{background:' + BG + ';margin:0}@page{margin:0}' +
      'table{width:100%;border-collapse:collapse;font-size:17px}td,th{border:1px solid ' + LINE + ';padding:9px;text-align:right}</style>' +
      '<div dir="rtl" style="direction:rtl;text-align:right;font-family:sans-serif;background:' + BG + ';color:' + INK + ';' +
      '-webkit-print-color-adjust:exact;print-color-adjust:exact;padding:13mm 11mm;font-size:17px;line-height:1.75;min-height:100vh;box-sizing:border-box">' +
      '<h1 style="font-size:24px;margin:0 0 6px">' + esc(title) + '</h1>' + body + '</div>';
  }

  /* ===== خطة اليوم ===== */
  function dayHtml(off) {
    var P = window.MDM_PATH, UI = window.MDM_PATH_UI;
    if (!P || !P.today) return shell('خطة اليوم', '<div>مفيش بيانات خطة.</div>');
    var o = parseInt(off, 10) || 0, base = P.today(), all = P.days();
    var d = o ? all[((base ? base.no : 1) - 1) + o] : base;
    if (!d) return shell('خطة اليوم', '<div>مفيش خطة لليوم ده. آخر يوم في المسار هو يوم ' + esc(n(all.length)) + '.</div>');
    var ttl = o === 0 ? 'خطة النهارده' : (o === 1 ? 'خطة بكرة' : ('خطة يوم ' + n(d.no)));
    var items = [], tot = 0;
    P.blocksOf(d).forEach(function (b) {
      (b.items || []).forEach(function (it) {
        var st = P.stateOf ? P.stateOf(d.no, it.key) : 0;
        items.push({ name: it.name, min: b.minutes || 0, done: st === 2, open: st === 1 });
        tot += b.minutes || 0;
      });
    });
    var rows = items.map(function (x) {
      return '<tr><td>' + esc(x.name) + '</td><td style="width:120px;text-align:center;font-weight:700;font-size:19px">' + esc(n(x.min)) + ' دقيقة</td>' +
        '<td style="width:120px;text-align:center">' + (x.done ? 'خلص' : (x.open ? 'بدأ' : 'لسه')) + '</td></tr>';
    }).join('');
    /* المجموع في الهيدر وفي آخر الجدول من نفس القيم المعروضة، عشان أي فرق يبان فورًا */
    var shown = items.reduce(function (a, x) { return a + (Number(x.min) || 0); }, 0);
    var body = '<div style="margin-bottom:12px">' + esc(n(items.length)) + ' بنود · مجموع ' + esc(n(shown)) + ' دقيقة</div>' +
      '<table><tr><th>البند</th><th style="width:120px;text-align:center">الدقايق</th><th style="width:120px;text-align:center">الحالة</th></tr>' + rows +
      '<tr><td style="font-weight:700">المجموع</td><td style="width:120px;text-align:center;font-weight:700;font-size:20px">' + esc(n(shown)) + ' دقيقة</td><td></td></tr></table>';
    return shell(ttl, body);
  }

  /* ===== الدرس ===== */
  function lessonHtml(id) {
    var L = null;
    try { L = (window.MDM_SP && MDM_SP.libLesson) ? MDM_SP.libLesson(id) : null; } catch (e) {}
    if (!L) return shell('الدرس', '<div>الدرس مش موجود.</div>');
    var body = '<div class="muted" style="margin-bottom:10px">' + esc(L.subjAr || '') + '</div>';
    if (L.sum) body += '<p>' + esc(L.sum) + '</p>';
    var flat = function (v) {
      if (v == null) return '';
      if (typeof v === 'string') return v;
      if (Array.isArray(v)) return v.map(flat).join(' ');
      if (typeof v === 'object') { var o = []; for (var k in v) o.push(flat(v[k])); return o.join(' '); }
      return '';
    };
    var b = flat(L.body);
    if (b) body += '<p>' + esc(b) + '</p>';
    if (L.goals) body += '<h2 style="font-size:19px;margin:14px 0 6px">أهداف الدرس</h2><ul>' +
      (Array.isArray(L.goals) ? L.goals : [L.goals]).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul>';
    return shell(L.ar || L.title || id, body);
  }

  function send(html, title) {
    try {
      if (window.MidmarNative && window.MidmarNative.printHtml) { window.MidmarNative.printHtml(html, title || 'طباعة'); return 'native'; }
    } catch (e) {}
    try {
      var w = window.open('', '_blank');
      if (w) { w.document.write(html); w.document.close(); w.focus(); w.print(); return 'browser'; }
    } catch (e) {}
    return 'none';
  }

  window.MDM_PRINTPLAN = {
    dayHtml: dayHtml, lessonHtml: lessonHtml, send: send,
    printDay: function (off) { var t = (parseInt(off, 10) || 0) === 1 ? 'خطة بكرة' : 'خطة اليوم'; return send(dayHtml(off), t); },
    printLesson: function (id) { return send(lessonHtml(id), 'درس'); }
  };
})();
