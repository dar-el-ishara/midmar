/* مِضمار — بوابات الأدوات: الأداة متفتحش قبل الدروس اللي بتعلّمها.
   كل أداة: اسم، بتعمل إيه، امتى تستخدمها، مثال بأرقام، و٣ دروس. */
(function () {
  var T = {
    loadcalc: {
      name: "حاسبة الحمل",
      what: "بتجمع حمل كل جلسة (الدقايق × الشدة)، وتقارن حملك الأسبوع ده بمتوسط الأسابيع اللي فاتت، وتطلع النسبة بينهم.",
      when: "كل أسبوع، وقبل ما تزوّد الحمل أو تقلله.",
      ex: "جلسة ٧٥ دقيقة بشدة ٧ من ١٠ = ٥٢٥ وحدة حمل. لو الأسبوع ده ٣٦٠٠ وحدة ومتوسط الأسابيع اللي فاتت ٣٠٠٠، النسبة ١٫٢ — داخل النطاق المنشور. لو طلعت ١٫٦ تبقى قفزة كبيرة.",
      lessons: ["d-s15-t4", "d-s15-t5", "d-s15-t1"]
    },
    season: {
      name: "خطة الموسم",
      what: "بتقسّم الموسم لقوالب ٨ و١٢ و١٦ أسبوع، ولسنة كاملة ٣٥ أسبوع فيها ٦٨ حصة و١٢ مباراة، وكل أسبوع له حمله المستهدف.",
      when: "قبل بداية الموسم، وكل ٤ أسابيع لما تراجع الخطة.",
      ex: "لو الحمل الأسبوعي في التحميل ٤٠٠٠ وحدة، أسبوع التفريغ بيبقى حوالي ٢٤٠٠ — أقل بحوالي ٤٠٪ — وبعدها ترجع للتحميل.",
      lessons: ["d-s15-t3", "d-s15-t11", "d-s15-t9"]
    },
    sheet: {
      name: "ورقة الحصة",
      what: "ورقة تملأها قبل الحصة: هدف واحد، التمارين، دقايق كل تمرين، الشدة، والأدوات.",
      when: "قبل كل حصة، وتراجعها بعدها.",
      ex: "تسخين ١٢ دقيقة + ٤ تمارين × ١٨ دقيقة + تهدئة ٨ دقايق = ٩٢ دقيقة، وهدف واحد مكتوب فوق: التمرير في العمق.",
      lessons: ["d-s16-d1", "d-s16-d4", "d-s16-d6"]
    },
    deload: {
      name: "التفريغ",
      what: "بيحسب أسبوع أخف من أسابيع التحميل، ويوضّح اللي اتشال من الحمل واللي اتعوّض.",
      when: "لما علامات الإرهاق تبان، أو قبل مباراة مهمة.",
      ex: "٣ أسابيع تحميل بحمل ٥٢٠ وحدة في الأسبوع، وأسبوع التفريغ ٣١٠ — أقل بحوالي ٤٠٪، وبعدها الحمل يرجع تدريجيًا.",
      lessons: ["d-s15-t12", "d-s15-t3", "d-s15-t11"]
    }
  };

  function done(id) {
    try { return !!(window.MDM_SP && MDM_SP.isDone && MDM_SP.isDone(id)); } catch (e) { return false; }
  }
  function count(k) {
    var t = T[k]; if (!t) return 0;
    var n = 0;
    t.lessons.forEach(function (id) { if (done(id)) n++; });
    return n;
  }
  function isOpen(k) {
    var t = T[k]; if (!t) return true;
    return count(k) >= t.lessons.length;
  }
  function title(id) {
    try { var l = MDM_SP.libLesson(id); if (l && l.ar) return l.ar; } catch (e) { }
    return id;
  }
  function screen(k) {
    var t = T[k];
    if (!t) return "";
    var c = count(k), n = t.lessons.length;
    var h = '<button class="back" onclick="MDM.back()">رجوع</button>' +
      '<h1>' + t.name + '</h1>' +
      '<div class="card" style="margin:12px 0"><div class="ttl" style="margin-bottom:6px">بتعمل إيه</div><div class="muted" style="line-height:1.95">' + t.what + '</div></div>' +
      '<div class="card" style="margin:12px 0"><div class="ttl" style="margin-bottom:6px">امتى تستخدمها</div><div class="muted" style="line-height:1.95">' + t.when + '</div></div>' +
      '<div class="card" style="margin:12px 0"><div class="ttl" style="margin-bottom:6px">مثال بأرقام</div><div class="muted" style="line-height:1.95">' + t.ex + '</div></div>' +
      '<div class="daySecT">الدروس اللي بتعلّمها</div><div class="daySecBox">' +
      t.lessons.map(function (id) {
        var d = done(id);
        return '<div class="row" onclick="location.hash=\'#/lesson/' + id + '\'"><div><div class="ttl">' + title(id) + '</div><div class="sub">' + (d ? 'خلصته' : 'لسه') + '</div></div><span style="color:' + (d ? '#F07827' : '#3E3A34') + '">' + (d ? '✓' : '▶') + '</span></div>';
      }).join('') +
      '</div>' +
      '<div class="card" style="margin:12px 0"><div class="muted" style="line-height:1.95">' + (c >= n ? 'خلصت الدروس التلاتة — الأداة مفتوحة.' : ('لسه ' + arNum(c) + ' من ' + arNum(n) + ' دروس. الأداة بتفتح لما التلاتة يخلصوا.')) + '</div>' +
      '<button class="btn" style="margin-top:10px" onclick="location.hash=\'#/lesson/' + t.lessons[0] + '\'">' + (c >= n ? 'افتح الأداة' : 'اتعلم الأول') + '</button></div>';
    return h;
  }
  function arNum(x) { try { return window.cntNum ? cntNum(x) : String(x); } catch (e) { return String(x); } }

  window.MDM_GATE = { tools: T, count: count, isOpen: isOpen, screen: screen, title: title };
})();
