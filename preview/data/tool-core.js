/* مِضمار — نواة حساب الحمل للأدوات (ورقة الحصة · التفريغ).
   ملف مستقل: مابيلمسش أي حاجة في التطبيق، بيعرّف window.MDM_TOOLCORE بس.
   كل رقم بيتحسب من داتا التمرين نفسها (المدة · عدد اللاعبين · الشدة).
   أي رقم بيتقدّر بيتعلّم «تقدير» في الشاشة، ومصدره مكتوب جانب المعادلة. */
window.MDM_TOOLCORE = (function () {
  var AR = "٠١٢٣٤٥٦٧٨٩";

  function arb(n) {
    if (n === null || n === undefined || n === "") return "";
    return String(n).replace(/[0-9]/g, function (d) { return AR.charAt(+d); });
  }
  function num(s) {
    var t = String(s == null ? "" : s).replace(/[٠-٩]/g, function (c) { return String(AR.indexOf(c)); });
    var v = parseFloat(t.replace(/[^\d.\-]/g, ""));
    return isFinite(v) ? v : NaN;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- المصادر: كل معادلة جانبها مرجعها ---------- */
  var SOURCES = {
    srpe: {
      id: "s1",
      ar: "حمل الحصة = شدة الإحساس بالمجهود (RPE من ١ لـ١٠) × مدة الحصة بالدقايق، والوحدة اسمها AU.",
      ref: "Foster C, Florhaug JA, Franklin J, et al. A new approach to monitoring exercise training. J Strength Cond Res. 2001;15(1):109–115.",
      url: "https://pubmed.ncbi.nlm.nih.gov/11708692/"
    },
    rpe_soccer: {
      id: "s2",
      ar: "طريقة RPE مقبولة لقياس حمل تدريبات الكورة، وبتتفق مع قياسات النبض وGPS في التمارين اللي فيها كرة.",
      ref: "Impellizzeri FM, Rampinini E, Coutts AJ, et al. Use of RPE-based training load in soccer. Med Sci Sports Exerc. 2004;36(6):1042–1047.",
      url: "https://pubmed.ncbi.nlm.nih.gov/15179175/"
    },
    acwr: {
      id: "s3",
      ar: "نسبة الحمل الحاد (٧ أيام) للحمل المزمن (متوسط ٢٨ يوم)، نطاق ٠٫٨ لـ١٫٣ هو اللي اتربط بأقل معدل إصابات في الدراسات الرصدية.",
      ref: "Gabbett TJ. The training-injury prevention paradox: should athletes be training smarter and harder? Br J Sports Med. 2016;50(5):273–280.",
      url: "https://pubmed.ncbi.nlm.nih.gov/26758673/"
    },
    acwr_limit: {
      id: "s4",
      ar: "حدود الأداة: ACWR مؤشر تخطيط، مش تنبؤ بإصابة. فيه نقد منشور لاستخدامه كتنبؤ (اعتماد على متوسطات متحركة، ومشاكل إحصائية في النسبة).",
      ref: "Impellizzeri FM, Woodcock S, Coutts AJ, McCall A. What role do chronic workloads play in the acute to chronic workload ratio? Time to dismiss ACWR and its underlying theory? Sports Med. 2021.",
      url: "https://pubmed.ncbi.nlm.nih.gov/33332011/"
    }
  };

  /* ---------- قراءة التمارين من التطبيق ---------- */
  function drills() {
    var L = window.MDM_LIB;
    try {
      if (L && typeof L.all === "function") { var a = L.all(); if (Array.isArray(a) && a.length) return a; }
      if (L && Array.isArray(L.drills)) return L.drills;
      if (L && L.pack && Array.isArray(L.pack.drills)) return L.pack.drills;
      if (L && L.data && Array.isArray(L.data.drills)) return L.data.drills;
    } catch (e) {}
    if (window.MDM_PACK && Array.isArray(window.MDM_PACK.drills)) return window.MDM_PACK.drills;
    if (Array.isArray(window.MDM_DRILLS)) return window.MDM_DRILLS;
    if (window.MIDMAR_LIB && Array.isArray(window.MIDMAR_LIB.drills)) return window.MIDMAR_LIB.drills;
    return [];
  }
  function drill(id) {
    var L = window.MDM_LIB;
    try { if (L && typeof L.drill === "function") { var d = L.drill(id); if (d) return d; } } catch (e) {}
    var all = drills(), i;
    for (i = 0; i < all.length; i++) if (all[i] && all[i].id === id) return all[i];
    return null;
  }

  /* ---------- المدة ---------- */
  function minutesOf(d) {
    if (!d) return 0;
    var v = num(d.minutes);
    if (!(v > 0)) v = num(d.duration);
    return v > 0 ? Math.round(v) : 0;
  }

  /* ---------- الشدة: من الداتا، وإلا تقدير معلَّم ---------- */
  /* جدول تقدير الشدة لما التمرين مالوش رقم شدة.
     المصدر: مدى RPE المعتاد لأنواع التمارين في Foster 2001 و Impellizzeri 2004
     (تمارين تقنية/تكتيكية بلا ضغط = ٤–٥ · لعب مصغّر مكثّف = ٧–٨). */
  var RPE_WORDS = [
    { k: ["منخفض", "خفيف", "قليلة", "low"], v: 4 },
    { k: ["متوسط", "معتدل", "medium", "moderate"], v: 6 },
    { k: ["عالي", "مرتفع", "شديد", "high"], v: 8 },
    { k: ["اقصى", "أقصى", "max", "maximal"], v: 9.5 }
  ];
  var RPE_BLOCK = [
    { k: ["احماء", "إحماء", "تسخين", "warm"], v: 4 },
    { k: ["تهدئة", "ختام", "تبريد", "cool"], v: 3 },
    { k: ["رئيسي", "main"], v: 6.5 }
  ];
  var RPE_HINT = [
    { k: ["بدني", "لياقة", "سرعة", "قوة", "تحمل", "رشاقة"], v: 1.2 },
    { k: ["لعب", "مصغر", "ssg", "مباراة", "تطبيق"], v: 0.8 },
    { k: ["تكنيك", "مهار", "تقني", "تحكم", "تمرير"], v: -0.6 },
    { k: ["تكتيك", "خطط", "بناء", "استحواذ"], v: -0.3 }
  ];

  function txt(d) {
    return [d && d.block, (d && d.blocks || []).join(" "), d && d.topic, (d && d.topics || []).join(" "),
      d && d.task, d && d.area, d && d.goal, d && d.name_ar].join(" ").toLowerCase();
  }

  /* بيرجع {v: رقم الشدة, tag: "data"|"word"|"est", why: جملة تشرح مصدر الرقم} */
  function rpeOf(d) {
    if (!d) return { v: 0, tag: "est", why: "تمرين مش موجود في المكتبة" };
    var raw = d.intensity, v = num(raw);
    if (v > 1 && v <= 10) {
      return { v: Math.round(v * 10) / 10, tag: "data", why: "الشدة من بيانات التمرين نفسه" };
    }
    if (v > 10 && v <= 100) {
      /* نسبة مجهود مئوية */
      var r = Math.round((v / 100) * 10 * 10) / 10;
      return { v: Math.max(1, Math.min(10, r)), tag: "data", why: "الشدة نسبة مئوية في بيانات التمرين، اتحولت لمقياس ١٠" };
    }
    var w = String(raw || "").toLowerCase(), i;
    for (i = 0; i < RPE_WORDS.length; i++) {
      for (var j = 0; j < RPE_WORDS[i].k.length; j++) {
        if (w.indexOf(RPE_WORDS[i].k[j]) >= 0) {
          return { v: RPE_WORDS[i].v, tag: "word", why: "الشدة مكتوبة بالكلام في التمرين («" + raw + "»)، اتحولت لمقياس ١٠" };
        }
      }
    }
    /* تقدير من وصف التمرين */
    var t = txt(d), base = 6, hit = "";
    for (i = 0; i < RPE_BLOCK.length; i++) {
      for (var k = 0; k < RPE_BLOCK[i].k.length; k++) {
        if (t.indexOf(RPE_BLOCK[i].k[k]) >= 0) { base = RPE_BLOCK[i].v; hit = RPE_BLOCK[i].k[0]; break; }
      }
      if (hit) break;
    }
    var adj = 0, adjWhy = [];
    for (i = 0; i < RPE_HINT.length; i++) {
      for (var m = 0; m < RPE_HINT[i].k.length; m++) {
        if (t.indexOf(RPE_HINT[i].k[m]) >= 0) { adj += RPE_HINT[i].v; adjWhy.push(RPE_HINT[i].k[0]); break; }
      }
    }
    var pn = num(d.players_n) || num(d.players) || 0;
    if (pn && pn <= 6 && /لعب|مصغر|ssg|مباراة/.test(t)) { adj += 0.7; adjWhy.push("عدد لاعبين قليل"); }
    var out = Math.max(1, Math.min(10, Math.round((base + adj) * 10) / 10));
    return {
      v: out, tag: "est",
      why: "التمرين مالوش رقم شدة، فالشدة مقدّرة من نوعه" + (hit ? " («" + hit + "»)" : "") +
        (adjWhy.length ? " + " + adjWhy.join(" + ") : "")
    };
  }

  /* ---------- حمل الحصة ---------- */
  function itemLoad(d, mins) {
    var r = rpeOf(d), m = num(mins) > 0 ? num(mins) : minutesOf(d);
    return { au: Math.round(m * r.v), mins: m, rpe: r.v, tag: r.tag, why: r.why };
  }
  function sessionLoad(items) {
    var au = 0, mins = 0, est = 0, n = 0, rows = [], i;
    for (i = 0; i < (items || []).length; i++) {
      var it = items[i], d = drill(it.d), m = num(it.m);
      if (!(m > 0)) m = minutesOf(d);
      var r = itemLoad(d, m);
      au += r.au; mins += m; n++;
      if (r.tag === "est") est++;
      rows.push({ id: it.d, name: (d && (d.name_ar || d.name_en)) || it.d, mins: m, rpe: r.rpe, au: r.au, tag: r.tag });
    }
    return { au: Math.round(au), mins: Math.round(mins), items: n, estItems: est, rows: rows };
  }

  /* ---------- ACWR ---------- */
  function acwr(acute, chronic) {
    if (!(chronic > 0)) return { ratio: null, zone: "na" };
    var r = acute / chronic;
    var zone = r < 0.8 ? "low" : (r <= 1.3 ? "sweet" : (r <= 1.5 ? "high" : "veryhigh"));
    return { ratio: Math.round(r * 100) / 100, zone: zone };
  }
  /* التنبيه بالكلام: السبب مش الرقم */
  function acwrText(ratio, zone) {
    if (ratio === null) return "مفيش أسابيع كفاية قبل كده، فمفيش نسبة نقارن بيها. الأداة بتحتاج ٤ أسابيع ماضية على الأقل.";
    var p = Math.round(Math.abs(ratio - 1) * 100) + " في المية";
    if (zone === "sweet") return "حمل الأسبوع ده قريب من متوسط آخر ٤ أسابيع (فرق " + p + "). ده النطاق اللي الدراسات الرصدية ربطته بأقل معدل إصابات، مش ضمان.";
    if (zone === "low") return "حمل الأسبوع ده أقل من متوسط آخر ٤ أسابيع بـ" + p + ". لو ده مش تخفيف مقصود، فالأسبوع اللي بعده بيرجع بقفزة، والقفزة هي اللي بتتربط بالإصابة مش الحمل العالي نفسه.";
    if (zone === "high") return "حمل الأسبوع ده أعلى من متوسط آخر ٤ أسابيع بـ" + p + ". الزيادة الكبيرة في أسبوع واحد هي اللي الدراسات بتربطها بارتفاع الإصابات.";
    return "حمل الأسبوع ده أعلى من متوسط آخر ٤ أسابيع بـ" + p + "، ده قفزة كبيرة. الأفضل توزّع الزيادة على أسبوعين بدل أسبوع.";
  }

  /* ---------- تواريخ ---------- */
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function iso(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }
  function arDate(s) {
    var p = String(s || "").split("-");
    if (p.length < 3) return s || "";
    return arb(+p[2]) + " " + (MONTHS[+p[1] - 1] || "") + " " + arb(p[0]);
  }
  function weekStart(s) {
    var d = new Date(String(s || iso()) + "T00:00:00");
    var dow = d.getDay(); /* 0=الأحد */
    d.setDate(d.getDate() - dow);
    return iso(d);
  }
  function addDays(s, n) {
    var d = new Date(String(s) + "T00:00:00");
    d.setDate(d.getDate() + n);
    return iso(d);
  }
  function daysBetween(a, b) {
    return Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 86400000);
  }

  return {
    arb: arb, num: num, esc: esc, SOURCES: SOURCES,
    drills: drills, drill: drill, minutesOf: minutesOf, rpeOf: rpeOf,
    itemLoad: itemLoad, sessionLoad: sessionLoad, acwr: acwr, acwrText: acwrText,
    iso: iso, arDate: arDate, weekStart: weekStart, addDays: addDays, daysBetween: daysBetween, MONTHS: MONTHS
  };
})();
