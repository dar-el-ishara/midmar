/* مِضمار — واجهة الخطة: خطة النهارده · تقدّمك · المسار · سجل الأيام · تغطية الأقسام */
(function () {
  var P = window.MDM_PATH;
  function n(x) { return (window.cntNum ? cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? txt(s) : String(s || "")); }

  function ring(done, total, sz) {
    var s0 = sz || 56, r = (s0 - 9) / 2, c = 2 * Math.PI * r;
    var p = total ? Math.min(1, done / total) : 0;
    return '<span class="pathRing" style="width:' + s0 + 'px;height:' + s0 + 'px">' +
      '<svg width="' + s0 + '" height="' + s0 + '" viewBox="0 0 ' + s0 + ' ' + s0 + '">' +
      '<circle cx="' + s0 / 2 + '" cy="' + s0 / 2 + '" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="5"/>' +
      '<circle cx="' + s0 / 2 + '" cy="' + s0 / 2 + '" r="' + r + '" fill="none" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - p)).toFixed(1) + '" transform="rotate(-90 ' + s0 / 2 + ' ' + s0 / 2 + ')"/>' +
      '</svg><span class="pathRingT">' + (done ? n(done) + ' من ' + n(total) : 'ابدأ') + '</span></span>';
  }
  function dot(v) { return '<span class="pathDot' + (v === 2 ? ' done' : v === 1 ? ' open' : '') + '"></span>'; }

  function sub(it) {
    if (it.quick && it.questions) return n(it.questions.length) + ' سؤال سريع على درسين النهارده';
    if (it.old && it.lessons && it.lessons[0]) {
      return 'بطاقات وملخص · ' + esc(it.lessons[0].ar || it.lessons[0].title || '') +
        (it.readMin !== undefined ? (' · قراءة ' + n(it.readMin) + ' دقيقة' + (it.notesMin > 0 ? (' · ملاحظات ' + n(it.notesMin)) : '')) : '');
    }
    if (it.kind === 'lessons' && it.readMin !== undefined && it.notesMin !== undefined) {
      var _lc = (it.lessons || []).length;
      return (_lc ? (n(_lc) + ' درس · ') : '') + 'قراءة ' + n(it.readMin) + ' دقيقة' +
        (it.notesMin > 0 ? (' · تدوين ملاحظات ' + n(it.notesMin) + ' دقيقة') : '') +
        (it.lessons && it.lessons[0] ? (' · ' + esc(it.lessons[0].ar || it.lessons[0].title || '')) : '');
    }
    if (it.kind === 'facts') {
      var M = (window.MIDMAR_FACTS || {}).meta || {};
      var per = +M.facts_per_day || 0;
      return (per ? n(per) + ' معلومات اليوم' : 'معلومات اليوم') + ' · بتتغير بالتاريخ';
    }
    if (it.kind === 'drills') { var dd = dayDrills(it._d || {}); if (dd.length) return dd.map(function (x) { return esc(x.name_ar || x.id); }).join(' · '); }
    if (it.lessons) return it.lessons.map(function (l) { return esc(l.ar); }).join(" · ");
    if (it.terms) return n(it.terms.length) + ' مصطلح — ' + esc((it.terms[0] || {}).subj || "");
    if (it.cl) return it.cl.map(function (x) { return esc(x.ar || x.title || ""); }).join(" · ");
    if (it.questions) return n(it.questions.length) + ' سؤال على دروس اليوم';
    if (it.old && it.lessons && it.lessons[0]) return 'درس فات · ' + esc(it.lessons[0].ar || it.lessons[0].title || '');
    if (it.kind === 'analysis') return 'الأهداف المتوقعة · الحمل الداخلي والخارجي · نسبة الحمل الحاد للمزمن · معدل إجهاد الجلسة';
    if (it.kind === 'drills') return 'اختار ٣ تمارين من المكتبة لحصتك';
    if (it.kind === 'task') return 'ابنِ حصة كاملة من تمارينك';
    return "";
  }
  /* ٣ تمارين حقيقية لبلوك «تطبيق على الملعب»: من المكتبة، على مرحلة اليوم نفسه،
     وبيتغيّروا كل يوم (إزاحة محسوبة من رقم اليوم) — مفيش نفس التلاتة كل يوم. */
  var PICK_KEY = 'mdm_pickOff';
  function pickOffsets() { try { return JSON.parse(localStorage.getItem(PICK_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function doneIds() {
    var o = {}, a = {}, b = {};
    try { a = JSON.parse(localStorage.getItem("mdm_drillDone") || "{}") || {}; } catch (e) { a = {}; }
    try { b = JSON.parse(localStorage.getItem("mdm_doneL") || "{}") || {}; } catch (e) { b = {}; }
    for (var k in b) if (b[k]) o[k] = 1;
    for (var k2 in a) if (a[k2]) o[k2] = 1;
    return o;
  }
  function pathOrder(byId) {
    var PTH = window.MIDMAR_PATHS || {}, best = null, bestN = -1;
    Object.keys(PTH).forEach(function (c) {
      var o = (PTH[c] || {}).order || [], n = 0;
      for (var i = 0; i < o.length && i < 500; i++) if (byId[o[i]]) n++;
      if (n > bestN) { bestN = n; best = o; }
    });
    return best || [];
  }
  /* ٣ تمارين بلوك «تطبيق على الملعب»: من ترتيب المسار، على مرحلة اليوم، ومش من اللي خلصه.
     «غيّرهم» بيزوّد إزاحة محفوظة لليوم نفسه، فالتلاتة بيتغيّروا ويفضلوا محفوظين. */
  function dayDrills(d) {
    var LB = window.MIDMAR_LIBRARY_PACK; if (!LB || !d) return [];
    var MAP = { 1: ["التأسيس"], 2: ["البراعم"], 3: ["تطوير الشباب", "الشباب"] };
    var want = MAP[Number(d.stage)] || null;
    var byId = {};
    for (var c in (LB.centers || {})) ((LB.centers[c] || {}).drills || []).forEach(function (x) { if (x && x.id) byId[x.id] = x; });
    var ord = pathOrder(byId), base = ord.length ? ord : Object.keys(byId);
    var pool = base.filter(function (id) {
      var x = byId[id]; if (!x) return false;
      return want ? want.indexOf(String(x.phase || "")) >= 0 : true;
    });
    if (!pool.length) pool = base.filter(function (id) { return !!byId[id]; });
    if (!pool.length) return [];
    var dm = doneIds(), fresh = pool.filter(function (id) { return !dm[id]; });
    if (fresh.length < 3) fresh = pool;
    var off = Number(pickOffsets()[String(d.no)]) || 0;
    var start = ((Number(d.no) || 1) * 3 + off * 3) % fresh.length;
    var out = [];
    for (var i = 0; i < fresh.length && out.length < 3; i++) out.push(byId[fresh[(start + i) % fresh.length]]);
    return out;
  }
  function reroll(dno) {
    var o = pickOffsets(), k = String(dno || 0);
    o[k] = (Number(o[k]) || 0) + 1;
    try { localStorage.setItem(PICK_KEY, JSON.stringify(o)); } catch (e) {}
  }

  function cmd(it, dno) {
    if (it.lessons && it.lessons[0]) return "MDM.openCLesson('" + it.lessons[0].id + "')";
    if (it.terms && it.terms[0]) return "MDM.openCLesson('" + it.terms[0].lesson + "')";
    if (it.cl && it.cl[0]) return "MDM.openCLesson('" + it.cl[0].id + "')";
    if (it.kind === 'facts') return "MDM.openFacts()";
    if (it.kind === 'analysis') return "MDM.openLibCenter('c5')";
    if (it.kind === 'drills') { var _dd = dayDrills(it._d || {}); return _dd.length ? ("MDM.openExercise('" + _dd[0].id + "')") : "MDM.openLibrary()"; }
    if (it.kind === 'task') return "MDM.openMySessions()";
    if (it.questions) return "MDM.openDayQuiz(" + (dno - 1) + ")";
    return "";
  }

  function head(d, big, noKick) {
    var items = P.itemsOf(d), done = P.doneCount(d);
    var st = P.stages().filter(function (s) { return s.stage === d.stage; })[0] || {};
    return '<div class="pathHead">' + (noKick ? '' : '<span class="pathKick">خطة النهارده</span>') +
      '<span class="pathDay" onclick="MDM.openStages()">المستوى ' + n(d.stage) + ' — ' + esc(d.stageName) + '</span></div>' +
      '<div class="pathTop"><span onclick="MDM.startDay(' + (d.no || 0) + ')" style="cursor:pointer">' + ring(done, items.length, big ? 62 : 56) + '</span>' +
      '<div class="pathTopTxt"><span class="pathMin">يوم ' + n(d.no || (window.mdmTodayDayNo && window.mdmTodayDayNo()) || (P.days().indexOf(d) + 1) || d.dayInStage) + '</span>' +
      '<span class="pathSub">' + n(d.blocks.length) + ' بلوكات · ' + n(items.length) + ' مهام' +
      (done > 0 ? ' · خلصت ' + n(done) : '') +
      (st.doneDays ? ' · المستوى خلص ' + pctNum(st.pct) : '') + '</span></div></div>' +
      '<div class="pathNote">ابدأ بالبند الأول، والباقي اختياري.</div>';
  }

  /* ===== اليوم الحالي: «أنت في يوم X من Y» + «ابدأ من يوم تاني» ===== */
  var _pickOpen = false;
  /* ===== الخطة المعتمدة ٥٠ يوم: مصدر واحد لكل الأرقام والشاشات ===== */
  function d50() { var D = window.MIDMAR_DAILY50 || {}; return D.days || []; }
  function d50lessons() {
    var n0 = 0;
    d50().forEach(function (d) { (d.blocks || []).forEach(function (b) { if (b && b.lesson_id) n0++; }); });
    return n0;
  }
  /* تغطية الأقسام من الخطة المعتمدة نفسها */
  function d50coverage() {
    var m = {};
    d50().forEach(function (d) {
      (d.blocks || []).forEach(function (b) {
        if (!b || !b.lesson_id) return;
        var sec = String(b.section || "بدون قسم");
        if (!m[sec]) m[sec] = { name: sec, lessons: 0, days: [], maxGap: 0 };
        m[sec].lessons++;
        m[sec].days.push(Number(d.day) || 0);
      });
    });
    return Object.keys(m).map(function (k) {
      var r = m[k];
      r.days.sort(function (a, b) { return a - b; });
      r.first = r.days[0] || 0;
      r.last = r.days[r.days.length - 1] || 0;
      var g = 0;
      for (var i = 1; i < r.days.length; i++) g = Math.max(g, r.days[i] - r.days[i - 1]);
      r.maxGap = g;
      return r;
    });
  }
  function todayLine(d) {
    var total = ((window.MIDMAR_DAILY50 && (window.MIDMAR_DAILY50.days || []).length) || (P.totalDays ? P.totalDays() : (P.days() || []).length)) || 0;
    var cur = (P.currentDay ? P.currentDay() : 0) || 0;
    if (!total || !cur) return "";
    var h = '<div class="pathToday"><div class="pathTodayT">أنت في يوم ' + n(cur) + ' من ' + n(total) + '</div>' +
      '<div class="pathTodayS">' + ((d && d.no === cur) ? 'ده يوم النهارده' : (d && d.no ? 'اليوم اللي فاتحه: يوم ' + n(d.no) : '')) + '</div>' +
      '<button class="btn ghost pathTodayB" onclick="MDM_PATH_UI.pickToggle()">ابدأ من يوم تاني</button></div>';
    if (_pickOpen) {
      h += '<div class="pathPick"><div class="pathPickH">ابدأ من يوم تاني</div>' +
        '<div class="pathPickS">اكتب رقم اليوم من ١ لـ' + n(total) + '. الخطة هتحسب النهارده إنه اليوم ده، واللي خلصته قبل كده بيفضل محسوب.</div>' +
        '<div class="pathPickRow"><input id="pathPickIn" type="number" inputmode="numeric" min="1" max="' + total + '" value="' + n(cur) + '">' +
        '<button class="btn" onclick="MDM_PATH_UI.setDay()">حوّل</button>' +
        '<button class="btn ghost" onclick="MDM_PATH_UI.pickToggle()">إلغاء</button></div></div>';
    }
    return h;
  }
  function pickToggle() { _pickOpen = !_pickOpen; if (window.MDM && MDM.render) MDM.render(); }
  function setDay() {
    var el = document.getElementById('pathPickIn');
    var v = el ? parseInt(el.value, 10) : 0;
    if (!v || v < 1) return;
    try { P.setStartDay(v); } catch (e) {}
    _pickOpen = false;
    if (window.MDM && MDM.render) MDM.render();
  }
  /* فيديو القسم: بيتعرض فوق دروس اليوم، وحالته بتتقال صريح — نزل ولا لأ، وكام من كام، ومين قسم لسه من غير فيديو */
  /* فيديو القسم جوه خطة اليوم عند البند بتاعه — مش كارتين تنزيل تحت.
     لو الحزمة مش موجودة، مكان الفيديو زر تنزيل. */
  function vidInlineHtml(sections) {
    if (!window.MDM_sectionVideo) return "";
    var st = null;
    try { st = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { st = null; }
    var ready = !!(st && st.pack && st.state === "ready");
    var shortPack = !!(ready && st.secTotal && Number(st.sec || 0) < Number(st.secTotal));
    if (shortPack) ready = false;
    for (var i = 0; i < sections.length; i++) {
      var name = sections[i];
      var vs = window.MDM_sectionVideo(name) || [];
      if (!vs.length) continue;
      var v = vs[0];
      /* قاعدة: مفيش وعد. الفيديو بيظهر بس لما يكون الأصل منشور فعلًا؛
         ولو منشور ومش على الجهاز: كارت تنزيل للفيديو ده لوحده. */
      if (!ready) {
        if (!(window.MidmarNative && MidmarNative.sectionVideoPublished && MidmarNative.sectionVideoPublished(v.id))) return "";
        var has = false;
        try { has = !!MidmarNative.sectionVideoExists(v.id); } catch (e) { has = false; }
        var sz = 0;
        try { sz = Number(MidmarNative.sectionVideoBytes(v.id)) || 0; } catch (e) { sz = 0; }
        var mb = sz ? Math.round(sz / 1048576) : 0;
        return '<div class="mpCard"><div class="mpT">فيديو القسم · ' + esc(name) + '</div>' +
          '<div class="mpS">' + (has ? 'الفيديو على جهازك، بيفتح من غير نت.' : 'بينزل لوحده' + (mb ? '، حجمه ' + n(mb) + ' ميجا' : '') + '، وبيفضل على جهازك.') + '</div>' +
          '<button class="mpBtn" onclick="MDM.openSectionVideo(\'' + v.id + '\')">' + (has ? 'شغّل فيديو القسم' : 'نزّل فيديو القسم') + '</button></div>';
      }
      return '<div class="secVid"><div class="secVidH">فيديو القسم · ' + esc(name) + (v.dur ? ' · ' + n(Math.round(v.dur)) + ' ثانية' : '') + '</div>' +
        '<video controls playsinline preload="metadata" src="' + v.src + '"></video></div>';
    }
    return "";
  }

  function sectionVideoRow(d) {
    if (!d || !window.MDM_sectionVideo) return "";
    var st = null;
    try { st = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { st = null; }
    var ready = !!(st && st.pack && st.state === "ready");
    /* حزمة قديمة على الجهاز: علامة الجاهزية موجودة بس فيها فيديوهات أقل من المطلوب — منعرضش مشغّل لملف مش موجود */
    var shortPack = !!(ready && st.secTotal && Number(st.sec || 0) < Number(st.secTotal));
    /* الإضافة تتعرض بس لو اللي على الجهاز حزمة كاملة قديمة معروفة (٣٧ فيديو أو أكتر).
       أقل من كده = حزمة ناقصة أو مش متوافقة → تحميل كامل، مش إضافة بتكسر فيديوهات. */
    var DELTA_MIN = 37;
    var deltaOk = !!(shortPack && Number(st.sec || 0) >= DELTA_MIN);
    if (shortPack) ready = false;
    var seen = {}, seenSrc = {}, withV = [], without = [];
    P.itemsOf(d).forEach(function (it) {
      (it.lessons || []).forEach(function (l) {
        var s = (l && (l.subjAr || l.subj)) || "";
        if (!s || seen[s]) return;
        seen[s] = 1;
        /* قسمين مختلفين ممكن يشاوروا على نفس الفيديو (الوقاية من الإصابات = إصابات الملاعب):
           الفيديو بيتعرض مرة واحدة في اليوم */
        var vs = window.MDM_sectionVideo(s) || [];
        if (vs.length) {
          var src = vs[0] && vs[0].src;
          if (src && seenSrc[src]) return;
          if (src) seenSrc[src] = 1;
          withV.push(s);
        } else { without.push(s); }
      });
    });
    var h = "";
    if (withV.length && !ready) { withV = []; }
    if (withV.length) {
      h += '<div class="secVidCount">' + (shortPack
        ? 'حزمتك فيها ' + n(st.sec || 0) + ' من ' + n(st.secTotal) + ' فيديو قسم — نزّل الباقي'
        : (ready
          ? 'فيديوهات الأقسام نزلت: ' + n((st && st.sec) || 0) + ' من ' + n((st && st.secTotal) || 0)
          : 'فيديوهات الأقسام لسه ما نزلتش')) + '</div>';
      if (!ready) {
        /* كارت تنزيل واحد بس للحزمة: لو فيديو اليوم هيظهر كارت الحزمة، منكررش نفس الزرار */
        if (deltaOk) {
          /* حزمة قديمة موجودة: الإضافة الصغيرة بتفك فوقها من غير ما تلمس أي ملف قديم */
          h += '<div class="mpCard"><div class="mpT">فيه فيديوهات أقسام جديدة</div>' +
            '<div class="mpS">حزمتك فيها ' + n(st.sec || 0) + ' من ' + n(st.secTotal) + '. نزّل الإضافة الصغيرة بس، والملفات القديمة بتفضل زي ما هي.</div>' +
            '<button class="mpBtn" onclick="MDM.startMediaDelta()">نزّل الإضافة</button></div>';
        } else if (window.MDM && MDM.mpBlock) {
          h += MDM.mpBlock(st || { packBytes: 0 }, shortPack ? "الحزمة اللي على الجهاز ناقصة" : "فيديوهات الأقسام لسه ما نزلتش", shortPack ? "نزّل الحزمة كاملة من جديد." : "شرح الأقسام جوه حزمة الفيديوهات.");
        }
      } else {
        /* المشغّل مكانه صفحة القسم نفسها (عند الدرس المطابق). هنا مكتبة تحميل بس. */
        h += '<div class="secVidLib"><div class="secVidLibT">فيديوهات الأقسام نزلت (' + n(withV.length) + ')</div>' +
          '<div class="muted" style="line-height:1.9">فيديو كل قسم بقى جوه صفحة القسم نفسه، فوق دروسه. من هنا تنزّل الحزمة بس.</div>' +
          '<button class="btn ghost" style="margin-top:8px" onclick="MDM.openCoverage()">روح لأقسام الخطة</button></div>';
      }
    }
    /* الأقسام اللي ملهاش فيديو: مفيش سطر ولا وعد. */
    return h ? '<div class="secVids">' + h + '</div>' : "";
  }

  /* ===== الناقص في اليوم: صورة أو فيديو لسه ما اتعملوش ===== */
  function assetLine(d) {
    /* مفيش وعد: لحد ما يبقى فيه تنزيل صور فعلًا، مفيش سطر بيقول "هتتنزّل" ولا "لسه ما اتعملتش".
       الفيديو ليه كارت حالته الحقيقية في صفحة اليوم، والصور هتاخد كارت زي كده لما التنزيل يتبني. */
    return "";
  }

  function alertBox() {
    var od = P.overdue();
    if (!od.length) return "";
    return '<div class="pathAlert"><div class="pathAlertH">قسم محتاج يفتح</div>' +
      od.slice(0, 4).map(function (c) { return '<div class="pathAlertR">' + esc(c.name) + ' · فات عليه ' + n(c.maxGap) + ' يوم</div>'; }).join('') +
      '<button class="btn ghost" onclick="MDM.openCoverage()">شوف التغطية</button></div>';
  }


  function heroSlot() {
    var src = (window.MDM_ART || {})['hero'] || "";
    if (src) return '<div class="heroSlot"><img class="illImg illHero" src="' + src + '" alt="" loading="lazy"></div>';
    return '<div class="heroSlot">' + (window.MIDMAR_HERO_SCENE ? window.MIDMAR_HERO_SCENE(390, 220) : '') + '</div>';
  }

  function homeBlock() {
    var d = P.today();
    if (!d) return "";
    var h = alertBox() + heroSlot() + progCard() + todayLine(d) + assetLine(d) + '<div class="pathBox">' + head(d, false);
    P.blocksOf(d).forEach(function (b) {
      h += '<div class="pathBlockH"><span>' + esc(b.name) + '</span>' + (b.minutes ? '<span class="pathMins">' + n(b.minutes) + ' دقيقة</span>' : '') + '</div>';
      b.items.forEach(function (it) {
        it._d = d; /* عشان «اختيار ٣ تمارين» يعرف مرحلة اليوم */
        h += '<div class="pathRow" onclick="' + cmd(it, d.no) + '">' + dot(P.stateOf(d.no, it.key)) +
          '<div class="pathRowT"><div class="pathName">' + esc(it.name) + '</div><div class="pathItemSub">' + sub(it) + '</div></div>' +
          (it.kind === 'drills' ? '<button class="btn ghost" style="padding:6px 10px;font-size:13px;flex:none" onclick="event.stopPropagation();MDM_PATH_UI.reroll(' + d.no + ')">غيّرهم</button>' : '') +
          '</div>';
      });
    });
    h += '<button class="btn wide" onclick="MDM.openToday(0)">افتح اليوم كامل</button>';
    h += '</div>';
    return h;
  }

  function progCard() {
    var d = P.today(), w = P.week(), lg = P.log();
    var st = P.stages().filter(function (s) { return s.stage === d.stage; })[0] || { pct: 0, days: 1, doneDays: 0 };
    var daysDone = Object.keys(lg).length;
    return '<div class="progCard">' +
      '<div class="progSub">المستوى ' + n(d.stage) + ' — ' + esc(d.stageName) + ' · ' + n(st.days) + ' يوم</div>' +
      '<div class="stageBar"><span style="width:' + (st.pct || 0) + '%"></span></div>' +
      '<div class="progRow">' + (st.doneDays ? 'المستوى خلص ' + pctNum(st.pct) + ' · ' + n(st.doneDays) + ' من ' + n(st.days) + ' يوم' : 'أول المستوى') + '</div>' +
      '<div class="progRow">آخر ٧ أيام: ' + n(w.lessons) + ' درس في ' + n(w.topics.length) + ' موضوع</div>' +
      (daysDone ? '<div class="progRow">أيام خلصتها: ' + n(daysDone) + '</div>' : '') +
      '<div class="progBtns"><button class="btn ghost" onclick="MDM.openLog()">سجل الأيام</button>' +
      '<button class="btn ghost" onclick="MDM.openStages()">المسار</button></div></div>';
  }

  function topicSrc(name) {
    var R = window.MIDMAR_PATH_ORDER || {};
    var lv = R.levels || [];
    for (var i = 0; i < lv.length; i++) {
      var ts = lv[i].topics || [];
      for (var j = 0; j < ts.length; j++) if (ts[j].title === name) return ts[j];
    }
    return null;
  }
  function srcLine(name) {
    var t = topicSrc(name);
    if (!t) return "";
    var srcs = t.sources || [];
    if (!srcs.length) return '<div class="pathSrc empty">بدون مصدر</div>';
    var first = String(srcs[0].org || srcs[0].title || "");
    var all = srcs.map(function (x) {
      var org = String(x.org || ""), title = String(x.title || ""), url = String(x.url || "");
      var line = (org ? org + ' · ' + title : title).replace(/\s*[—–]\s*/g, ' · ');
      return '<div style="margin-top:4px">' + (line ? '<bdi dir="ltr" style="unicode-bidi:isolate">' + esc(line) + '</bdi>' : '') +
        (url ? ' · <a href="' + esc(url) + '" style="color:#F07827" dir="ltr">المصدر</a>' : '') + '</div>';
    }).join("");
    return '<div class="xd-src pathSrcBox"><details class="pathSrcWrap" onclick="event.stopPropagation()"><summary class="pathSrc">المصدر: <bdi dir="ltr" style="unicode-bidi:isolate">' + esc(first) + '</bdi></summary>' +
      '<div class="pathSrcFull">' + all + '</div></details></div>';
  }
  /* عدّاد «خلصت X من Y» وشريط التقدم — من نفس محرك المسار وقت الرسم */
  function progLine(d) {
    var items = P.itemsOf(d), done = P.doneCount(d), tot = items.length;
    /* رقم واحد لمهام اليوم: نفس الرقم اللي في الرئيسية وخططي */
    try { if (window.MDM && MDM.todayPlanCount) { var _tp = MDM.todayPlanCount(); if (_tp) tot = _tp; } } catch (e) {}
    if (!tot) return "";
    var pct = Math.round(done * 100 / tot);
    var _dm = (P.dayMinutes ? P.dayMinutes(d) : 0), _dt = (P.dayTarget ? P.dayTarget() : 0);
    var _sumLine = _dm ? ('المجموع ' + n(_dm) + (_dt ? (' من ' + n(_dt)) : '') + ' دقيقة') : '';
    return '<div class="card" style="margin-top:12px;padding:12px">' +
      '<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline">' +
      '<span style="font-weight:700">' + (done ? ('خلصت ' + n(done) + ' من ' + n(tot)) : ('لسه ما خلصتش حاجة — ' + n(tot) + ' مهام مستنياك')) + '</span>' +
      '</div>' +
      /* الشريط بلون الهوية على خلفية غامقة — مش تدرّج أحمر (الأحمر معناه غلط بس).
         ستايل مباشر على العنصرين، مش كلاس .pbar (الكلاس ده بياخده تنسيق تاني بيلغي الخلفية). */
      /* شريط SVG مش ديف ملوّن: بعض التنسيقات بيلغي خلفية الديفات جوه الكارت، والـSVG بيرسم زي ما هو.
         الاتجاه RTL، فالتعبئة بتبدأ من اليمين (x = 100 − النسبة). */
      '<svg width="100%" height="8" viewBox="0 0 100 8" preserveAspectRatio="none" style="margin-top:8px;display:block" aria-hidden="true">' +
      '<rect x="0" y="0" width="100" height="8" rx="4" fill="#DED6C4"></rect>' +
      (pct > 0 ? '<rect x="' + (100 - pct) + '" y="0" width="' + pct + '" height="8" rx="4" fill="#F07827"></rect>' : '') +
      '</svg>' +
      (_sumLine ? '<div class="muted" style="margin-top:8px;font-weight:700">' + _sumLine + '</div>' : '') + '</div>';
  }

  /* «فايت من امبارح»: المهام اللي من أيام سابقة ولسه مش مخلصتش، من نفس محرك المسار.
     الأرقام كلها من carryover() وقت الرسم — مفيش رقم ثابت. */
  function carryBox(dno) {
    var co = [];
    try { co = (P.carryover && P.carryover()) || []; } catch (e) { co = []; }
    if (!co.length) return "";
    var daySet = {}, days = 0;
    co.forEach(function (x) { if (!daySet[x.day]) { daySet[x.day] = 1; days++; } });
    /* الأحدث الأول: اللي فات من أقرب يوم هو اللي يهم المدرب، مش يوم ١ */
    co = co.slice().sort(function (a, b) { return (+b.day) - (+a.day); });
    /* سقف ٣ في الخطة: الباقي بيفضل في سجل أيامه، عشان مفيش تكديس على يوم واحد */
    var shown = co.slice(0, 3);
    var daysTxt = (window.arCount ? arCount(days, "يوم سابق", "يومين سابقين", "أيام سابقة", "يوم سابق") : (n(days) + ' يوم'));
    var h = '<div class="card" style="margin-top:12px;padding:12px">' +
      '<div style="font-weight:700">فايت من أيام سابقة</div>' +
      '<div class="muted" style="margin-top:4px">' + n(co.length) + ' بند لسه مش مخلص من ' + daysTxt +
      (function () { try { var mi = P.missed ? P.missed() : null; return (mi && mi.days) ? (' · فاتك ' + n(mi.days) + ' يوم دراسة') : ''; } catch (e) { return ''; } })() + '</div>' +
      '<div class="muted" style="margin-top:2px">مش لازم تخلصهم النهارده. الخطة بتتوزع عليك، واللي فاضل بيفضل في يومه.</div>';
    shown.forEach(function (x) {
      h += '<div class="pathRow" onclick="MDM.openToday(' + x.day + ')">' + dot(P.stateOf(x.day, x.key)) +
        '<div class="pathRowT"><div class="pathName">' + esc(x.name) + '</div>' +
        '<div class="pathItemSub">يوم ' + n(x.day) + '</div></div></div>';
    });
    if (co.length > shown.length) {
      h += '<div class="muted" style="margin-top:6px">و' + n(co.length - shown.length) + ' كمان موزّعين على أيامهم في سجل الأيام</div>';
    }
    h += '</div>';
    return h;
  }

  /* مكان فيديو اليوم: بيتعرض بس لما يكون فيه فيديو مربوط باليوم في MDM_DAY_VIDEOS */
  /* فيديو اليوم: لو الحزمة مش نازلة بنور حالة واضحة بدل مشغّل أسود فاضي */
  /* بوابة «حلّل»: لازم يخلص أول ٣ دروس في قسم تحليل الأداء الأول */
  function analysisLessons() {
    var out = [], seen = {};
    (P.days() || []).forEach(function (dd) {
      (dd.blocks || []).forEach(function (b) {
        (b.items || []).forEach(function (it) {
          (it.lessons || []).forEach(function (l) {
            if (l && l.subjAr === "تحليل الأداء" && !seen[l.id]) { seen[l.id] = 1; out.push(l.id); }
          });
        });
      });
    });
    return out;
  }
  function analysisGate() {
    var ids = analysisLessons().slice(0, 3), done = 0;
    for (var i = 0; i < ids.length; i++) {
      try { if (window.MDM_SP && MDM_SP.isDone && MDM_SP.isDone(ids[i])) done++; } catch (e) { }
    }
    return { need: ids.length, done: done, open: ids.length > 0 && done >= ids.length, first: ids[0] || null };
  }

  function todayView(off) {
    /* off = ٠ النهارده · ١ بكرة · ٢ بعده: إزاحة من يوم النهارده مش رقم يوم مطلق */
    var o = parseInt(off, 10) || 0, base = P.today(), all = P.days();
    var d = o ? all[((base ? base.no : 1) - 1) + o] : base;
    var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + 'رجوع</button>';
    if (!d) {
      return h + '<h1>' + (o === 1 ? 'خطة بكرة' : 'خطة اليوم') + '</h1>' +
        '<div class="card"><div style="line-height:1.95">مفيش خطة لليوم ده. آخر يوم في المسار هو يوم ' + n(all.length) + '.</div></div>';
    }
    var ttl = o === 0 ? 'خطة النهارده' : (o === 1 ? 'خطة بكرة' : ('يوم ' + n(d.no || 0)));
    h += '<h1>' + ttl + '</h1>' + head(d, true, true) + todayLine(d) + assetLine(d) + (window.MDM && MDM.dayYtRow ? MDM.dayYtRow(d.no) : '') + (o ? '' : carryBox(o)) + progLine(d) + '<div class="daySecT">تعلّم</div>';
    h += '<div class="card" style="margin:12px 0"><div class="ttl" style="margin-bottom:6px">قالب حصة جاهز</div><div class="muted" style="line-height:1.9">ورقة حصة كاملة تملأها وتطبعها، بدل ما تجمّع حصة من الأول.</div><button class="btn" style="margin-top:10px" onclick="MDM.openSheet()">افتح القالب</button></div>';
    var _n = 0, _all = P.itemsOf(d), _vidShown = {};
    P.blocksOf(d).forEach(function (b) {
      b.items.forEach(function (it) {
        it._d = d;
        _n++;
        /* التمارين بقت في قسم «درّب» — البند هنا بيشاور عليها بدل ما يكرّرها */
        if (it.key === 'practice') {
          h += '<div class="pathCard dayPtr"><div class="pathCardH"><span class="pathMins" style="min-width:26px;font-weight:700;color:#F07827">' + n(_n) + '</span>' +
            '<span class="pathName">' + esc(it.name) + '</span>' +
            '<span class="pathMins">' + esc(b.name) + (b.minutes ? ' · ' + n(b.minutes) + ' دقيقة' : '') + '</span></div>' +
            '<div class="muted" style="line-height:1.9">التمارين بقت في قسم «درّب» تحت.</div>' +
            '<div class="pathActs"><button class="btn ghost" onclick="MDM.pathMark(' + d.no + ',\'' + it.key + '\')">تم</button></div></div>';
          return;
        }
        var st = P.stateOf(d.no, it.key);
        var _isec = [];
        (it.lessons || []).forEach(function (l) { var sn = (l && (l.subjAr || l.subj)) || ""; if (sn && _isec.indexOf(sn) < 0) _isec.push(sn); });
        var _ivh = "";
        for (var _q = 0; _q < _isec.length && !_ivh; _q++) {
          if (!_vidShown[_isec[_q]]) { _ivh = vidInlineHtml([_isec[_q]]); if (_ivh) _vidShown[_isec[_q]] = 1; }
        }
        h += '<div class="pathCard' + (st === 2 ? ' isDone' : '') + '">' +
          '<div class="pathCardH"><span class="pathMins" style="min-width:26px;font-weight:700;color:#F07827">' + n(_n) + '</span>' +
          '<span class="pathName">' + esc(it.name) + '</span>' +
          '<span class="pathMins" style="white-space:nowrap">' + (b.minutes ? n(b.minutes) + ' دقيقة' : '') + '</span></div>' +
          (b.name ? '<div class="pathBlk">' + esc(b.name) + '</div>' : '') + _ivh +
          '<div class="pathItemSub">' + sub(it) + '</div>' + srcLine(it.name) +
          '<div class="pathCardB"><button class="btn" onclick="' + cmd(it, d.no) + '">افتح</button>' +
          '<button class="btn ghost" onclick="MDM.pathMark(' + d.no + ',\'' + it.key + '\')">' + (st === 2 ? 'رجّع' : 'تم') + '</button>' +
          '<button class="btn ghost" onclick="MDM.pathDefer(' + d.no + ',\'' + it.key + '\')" style="' + (st === 1 ? 'border-color:#E8B27C;color:#E8B27C' : '') + '">' + (st === 1 ? 'واقف عنده ✓' : 'واقف عنده') + '</button>' + (it.kind === 'drills' ? '<button class="btn ghost" onclick="MDM_PATH_UI.reroll(' + d.no + ')">غيّرهم</button>' : '') + '</div></div>';
      });
    });
    /* درّب: وحدة تدريب جاهزة من مكتبة التمارين لنفس اليوم */
    var _dr = dayDrills(d) || [];
    h += '<div class="daySecT">درّب</div><div class="daySecBox">' +
      '<div class="daySecS">وحدة تدريب جاهزة · ' + n(_dr.length) + ' تمرين من المكتبة</div>' +
      (_dr.length ? _dr.map(function (x) {
        return '<div class="row" onclick="MDM.openExercise(\'' + x.id + '\')"><div><div class="ttl">' + esc(x.name_ar || x.id) + '</div><div class="sub">تمرين من المكتبة</div></div><span style="color:var(--accent2)">▶</span></div>';
      }).join('') : '<div class="muted">مفيش تمارين لليوم ده.</div>') +
      '<button class="btn ghost" style="margin-top:8px" onclick="MDM_PATH_UI.reroll(' + (d.no || 0) + ')">غيّرهم</button></div>';

    /* حلّل: تحليل الماتش */
    var _ag = analysisGate();
    h += '<div class="daySecT">حلّل</div><div class="daySecBox">' +
      (_ag.open
        ? '<div class="daySecS">تحليل ماتش: تسديدات على الملعب · شبكة تمرير · بناء هجمة.</div>' +
          '<button class="btn" style="margin-top:8px" onclick="MDM_DBUI.openSB()">افتح تحليل الماتش</button>'
        : '<div class="daySecS">لسه ما خلصتش دروس تحليل الأداء. اتعلم الأول، وبعد كده التحليل بيفتح.</div>' +
          '<div class="muted" style="margin-top:4px">' + n(_ag.done) + ' من ' + n(_ag.need) + ' دروس خلصت</div>' +
          (_ag.first ? '<button class="btn" style="margin-top:8px" onclick="location.hash=\'#/lesson/' + _ag.first + '\'">اتعلم تحليل الأداء</button>' : '')) +
      '</div>';

    h += '<div class="pathFoot"><button class="btn wide" onclick="MDM.nextDay(' + (d.no || 0) + ')">اليوم اللي بعده</button>' +
      '<button class="btn wide ghost" onclick="MDM.openStages()">المسار والمستويات</button>' +
      '<button class="btn wide ghost" onclick="MDM.openLog()">سجل الأيام</button>' +
      '<button class="btn wide ghost" onclick="MDM.openCoverage()">تغطية الأقسام</button></div>';
    return h;
  }

  function stagesView() {
    var now = P.today() || {};
    var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + 'رجوع</button><h1>المسار</h1>';
    /* قسمين منفصلين، وكل قسم أرقامه من اللي تحته بس */
    var _st = P.stages(), _sd = 0, _sl = 0;
    _st.forEach(function (s) { _sd += (s.days || 0); _sl += (s.lessons || 0); });
    h += '<div class="stageMeta">الخطة اللي بتشتغل عليها</div>';
    h += '<div class="card"><div class="ttl">' + n(d50().length) + ' يوم · ' + n(d50lessons()) + ' درس</div>' +
      '<div class="muted" style="line-height:1.9;margin-top:6px">' + n(window.MDM && MDM.todayPlanCount ? MDM.todayPlanCount() : 0) + ' مهام في اليوم · ١٢٠ دقيقة</div></div>';
    h += '<div class="section-title"><h2>المنهج الكامل · ' + n(_sd) + ' يوم</h2><span class="muted">' + n(_st.length) + ' مستويات</span></div>';
    _st.forEach(function (st) {
      var cur = now.stage === st.stage;
      h += '<div class="stageCard' + (cur ? ' isNow' : '') + '">' +
        '<div class="stageCardH"><span class="stageNo">المستوى ' + n(st.stage) + '</span>' +
        '<span class="stageName">' + esc(st.name) + '</span>' + (cur ? '<span class="stageNow">إنت هنا</span>' : (st.stage > (now.stage || 1) ? '<span class="stageLock">' + ti('lock', 16) + '</span>' : '')) + '</div>' +
        '<div class="stageNums">' + n(st.days) + ' يوم · ' + n(st.lessons) + ' درس · ' + n(st.topics.length) + ' موضوع</div>' +
        '<div class="stageBar"><span style="width:' + (st.pct || 0) + '%"></span></div>' +
        (st.doneDays ? '<div class="stagePct">خلصت ' + n(st.doneDays) + ' من ' + n(st.days) + ' يوم · ' + pctNum(st.pct) + '</div>' : '') +
        '<div class="stageTopics">' + st.topics.slice(0, 5).map(function (t) { return esc(t); }).join(' · ') +
          (st.topics.length > 5 ? ' و' + n(st.topics.length - 5) + ' موضوع كمان' : '') + '</div>' +
        '</div>';
    });
    h += '<div class="pathFoot"><button class="btn wide" onclick="MDM.openToday(0)">خطة النهارده</button>' +
      '<button class="btn wide ghost" onclick="MDM.openLog()">سجل الأيام</button>' +
      '<button class="btn wide ghost" onclick="MDM.openCoverage()">تغطية الأقسام</button></div>';
    return h;
  }

  function logView() {
    var tn = P.todayNo(), lg = P.log(), ds = P.days();
    var from = Math.max(1, tn - 13);
    var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + 'رجوع</button><h1>سجل الأيام</h1>';
    var dd = Object.keys(lg).length;
    h += '<div class="stageMeta">من يوم ' + n(from) + ' ليوم ' + n(tn) + (dd ? ' · خلصت ' + n(dd) + ' يوم' : '') + '</div>';
    for (var no = tn; no >= from; no--) {
      var d = ds[no - 1];
      if (!d) continue;
      var done = P.doneCount(d), total = P.itemsOf(d).length;
      var topics = d.blocks[0].items.map(function (it) { return esc(it.name); }).join(' · ');
      var lessons = d.blocks[0].items.reduce(function (a, it) { return a + (it.lessons || []).length; }, 0);
      h += '<div class="logRow' + (lg[no] ? ' isDone' : '') + '">' +
        '<div class="logTop"><span class="logNo">يوم ' + n(no) + '</span>' +
        '<span class="logSt">' + (lg[no] ? 'خلص' : (done ? n(done) + ' من ' + n(total) : '')) + '</span></div>' +
        '<div class="logTopics">' + topics + '</div>' +
        '<div class="logMeta">المستوى ' + n(d.stage) + ' — ' + esc(d.stageName) + ' · ' + n(lessons) + ' درس</div>' +
        '</div>';
    }
    h += '<div class="pathFoot"><button class="btn wide" onclick="MDM.openToday(0)">خطة النهارده</button></div>';
    return h;
  }

  function coverageView() {
    var rows = d50coverage(), LIM = Number(P.gapLimit) || 14;
    rows.forEach(function (r) { r.flag = r.maxGap > LIM; });
    var od = rows.filter(function (r) { return r.flag; }).sort(function (a, b) { return b.maxGap - a.maxGap; });
    var worst = rows.reduce(function (a, r) { return Math.max(a, r.maxGap); }, 0);
    var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + 'رجوع</button><h1>تغطية الأقسام</h1>';
    h += '<div class="stageMeta">القاعدة: مفيش قسم يعدّي ' + n(LIM) + ' يوم. أطول فاصل دلوقتي ' + n(worst) + ' يوم. </div>';
    if (od.length) {
      /* سطر واحد بيتفتح بالدوس — الصندوق الطويل فوق كل حاجة كان بيغطي الشاشة */
      h += '<details class="covAlert"><summary>' + n(od.length) + ' قسم عدّى ' + n(LIM) + ' يوم، أطولهم ' + n(worst) + '</summary>' +
        od.map(function (c) { return '<div class="covAlertR">' + esc(c.name) + ' · ' + n(c.maxGap) + ' يوم</div>'; }).join('') + '</details>';
    }
    /* أقسام الخطة الأول بترتيبها، وبعدهم فاصل «عملي» لأقسام ليه دروس بس مش من الـ١٨ */
    var C = window.MIDMAR_PLAN_SECTIONS || {}, ord = C.order || [], pos = {};
    ord.forEach(function (k, i) { pos[k] = i; });
    var main = [], prac = [];
    rows.forEach(function (r) { (pos[r.name] === undefined ? prac : main).push(r); });
    main.sort(function (a, b) { return pos[a.name] - pos[b.name]; });
    prac.sort(function (a, b) { return b.lessons - a.lessons; });
    function rowHTML(r) {
      return '<tr class="' + (r.flag ? 'covBad' : '') + '"><td>' + esc(r.name) + '</td><td>' + n(r.lessons) + '</td><td>' + n(r.first) + '</td><td>' + n(r.last) + '</td><td>' + n(r.maxGap) + '</td></tr>';
    }
    var _sum = rows.reduce(function (a, r) { return a + (r.lessons || 0); }, 0);
    h += '<div class="stageMeta">مجموع دروس الأقسام ' + n(_sum) + '، منهم ' + n(main.length) + ' قسم خطة و' + n(prac.length) + ' قسم عملي</div>';
    h += '<div class="covWrap"><table class="covT"><thead><tr><th>القسم</th><th>دروس</th><th>أول</th><th>آخر</th><th>أطول فاصل</th></tr></thead><tbody>' +
      main.map(rowHTML).join('') +
      (prac.length ? '<tr class="covSep"><td colspan="5">عملي</td></tr>' + prac.map(rowHTML).join('') : '') +
      '</tbody></table></div>';
    return h;
  }

  function startItem(dno, key) {
    var d = P.days()[dno - 1]; if (!d) return;
    var items = P.itemsOf(d), it = null;
    for (var i = 0; i < items.length; i++) if (items[i].key === key) it = items[i];
    if (!it) return;
    it._d = d;
    var c = cmd(it, dno);
    if (c) { try { (new Function(c))(); } catch (e) {} }
  }
  window.MDM_PATH_UI = { pickToggle: pickToggle, sectionVideoRow: sectionVideoRow, setDay: setDay, todayLine: todayLine, assetLine: assetLine, startItem: startItem, reroll: function (dno) { reroll(dno); if (window.MDM && MDM.render) MDM.render(); }, dayDrills: dayDrills, homeBlock: homeBlock, today: function (o) { return todayView(o); }, day: todayView, coverage: coverageView, stages: stagesView, log: logView };
})();
