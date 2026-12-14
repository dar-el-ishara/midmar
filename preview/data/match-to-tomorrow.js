/* مِضمار — «من الماتش لبكرة»: ٨ مشاكل بتتشاف في ماتش البراعم، كل واحدة وراها ٣ تمارين حقيقية من المكتبة،
   وزرار واحد يبني بيهم حصة بكرة، والملاحظة تفضل مربوطة بالحصة: اتشافت في ماتش إيه → اتعملت حصة إيه → عدّى كام يوم. */
(function () {
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function L(k, d) { try { var v = localStorage.getItem("mdm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function S(k, v) { try { localStorage.setItem("mdm_" + k, JSON.stringify(v)); } catch (e) {} }
  function go(r) { if (window.MDM_GO) window.MDM_GO(r); }
  function SB() { return window.MIDMAR_SB || null; }
  function libDrill(id) { var L2 = window.MDM_LIB; return (L2 && L2.drill) ? L2.drill(id) : null; }
  function dmin(d) { var m = parseInt(d && (d.minutes || d.duration), 10); return m > 0 ? m : 10; }
  function goalTxt(d) {
    var g = d && d.goal;
    if (Object.prototype.toString.call(g) === "[object Array]") g = g.filter(Boolean).join(" · ");
    return String(g == null ? "" : g).trim();
  }
  function problems() { return (window.MDM_M2T_DATA && window.MDM_M2T_DATA.problems) || []; }
  function find(pid) {
    var a = problems();
    for (var i = 0; i < a.length; i++) if (a[i].id === pid) return a[i];
    return null;
  }
  function links() { var v = L("m2t", []); return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function linkOf(pid) {
    var a = links();
    for (var i = a.length - 1; i >= 0; i--) if (a[i] && a[i].pid === pid) return a[i];
    return null;
  }
  function dayWord(n) {
    if (n <= 0) return "النهارده";
    if (n === 1) return "امبارح";
    if (n === 2) return "عدّى يومين";
    if (n <= 10) return "عدّى " + ar(n) + " أيام";
    return "عدّى " + ar(n) + " يوم";
  }
  function daysSince(iso) {
    var t = Date.parse(iso || "");
    if (!t) return -1;
    var a = new Date(t), b = new Date();
    a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0);
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }
  function matchName(lk) { return (lk && lk.m) ? String(lk.m) : "من غير ماتش محدد"; }

  /* ---------- القايمة ---------- */
  function view() {
    var ps = problems(), h = "";
    h += '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>من الماتش لبكرة</h1>';
    h += '<div class="card" style="margin-top:12px"><div style="line-height:1.95">شفت مشكلة في الماتش؟ اختارها من اللي تحت. كل مشكلة وراها ٣ تمارين حقيقية من المكتبة، وزرار واحد يبني بيهم حصة بكرة. والملاحظة تفضل مربوطة بالحصة، فتعرف بعدها: المشكلة دي اتشافت في ماتش إيه، واتعملت لها حصة إيه، وعدّى كام يوم. </div>' +
      '<div class="muted" style="margin-top:10px">خطّط · نفّذ · راجع</div></div>';
    h += '<div class="section-title"><h2>٨ مشاكل بتتكرر</h2><span class="muted">' + ar(ps.length) + '</span></div>';
    h += ps.map(function (p) {
      var lk = linkOf(p.id);
      var sub = lk ? ("اتعملت لها حصة · " + dayWord(daysSince(lk.at))) : (ar((p.drills || []).length) + ' تمارين جاهزة');
      return '<div class="row" onclick="MDM_M2T.openProblem(\'' + p.id + '\')"><div><div class="ttl">' + esc(p.t) + '</div>' +
        '<div class="sub">' + sub + '</div></div><span>‹</span></div>';
    }).join("");
    return h;
  }

  /* ---------- مشكلة واحدة ---------- */
  function problemView(pid, m) {
    var p = find(pid);
    if (!p) return '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>من الماتش لبكرة</h1>' +
      '<div class="card" style="margin-top:12px">المشكلة دي مش موجودة. </div>';
    var lk = linkOf(p.id), h = "";
    h += '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button><h1>' + esc(p.t) + '</h1>';
    h += '<div class="card" style="margin-top:12px"><div class="xd-sect" style="margin-top:0">تشوفها في الماتش</div>' +
      '<div style="line-height:1.95">' + esc(p.see) + '</div>' +
      '<div class="xd-sect">ليه بتحصل</div><div style="line-height:1.95">' + esc(p.why) + '</div></div>';

    h += '<div class="section-title"><h2>٣ تمارين من المكتبة</h2><span class="muted">' + ar((p.drills || []).length) + '</span></div>';
    h += (p.drills || []).map(function (x, i) {
      var d = libDrill(x.id), nm = d ? (d.name_ar || d.id) : x.id, mn = d ? dmin(d) : 0, gl = goalTxt(d);
      return '<div class="card" style="margin-top:10px">' +
        '<div class="xd-et">' + ar(i + 1) + '. ' + esc(nm) + (mn ? ' · ' + ar(mn) + ' دقيقة' : '') + '</div>' +
        (gl ? '<div class="xd-its" style="margin-top:6px">هدف التمرين: ' + esc(gl) + '</div>' : '') +
        '<div style="line-height:1.9;margin-top:8px">' + esc(x.why) + '</div>' +
        '<button class="btn ghost" style="margin-top:10px" onclick="MDM.openExercise(\'' + x.id + '\')">افتح التمرين كامل</button>' +
        '</div>';
    }).join("");

    if (!lk) {
      h += '<div class="card" style="margin-top:14px"><div style="line-height:1.95">دخّل التلاتة في حصة بكرة، وحدّد انت وقت كل تمرين بعدين من شاشة الحصة.</div>' +
        '<button class="btn wide" style="margin-top:12px" onclick="MDM_M2T.make(\'' + p.id + '\')">دخّلها في حصة بكرة</button></div>';
    } else {
      var dn = daysSince(lk.at);
      h += '<div class="section-title"><h2>المشكلة دي بقت حصة</h2></div>';
      h += '<div class="card"><div style="line-height:2">اتشافت في: ' + esc(matchName(lk)) + '</div>' +
        '<div style="line-height:2">اتعملت حصة: ' + esc(lk.name || "حصة") + '</div>' +
        '<div style="line-height:2">' + dayWord(dn) + '</div></div>';
      h += '<button class="btn wide" style="margin-top:12px" onclick="MDM.sbOpen(\'' + lk.sid + '\')">افتح الحصة</button>';
      h += '<button class="btn ghost wide" style="margin-top:10px" onclick="MDM_PRO.openReview()">راجع بعد الحصة · ٦٠ ثانية</button>';
      h += '<button class="btn ghost wide" style="margin-top:10px" onclick="MDM_M2T.make(\'' + p.id + '\')">اعمل حصة تانية بنفس التمارين</button>';
    }
    return h;
  }

  /* ---------- الزرار: يبني حصة بكرة ---------- */
  function make(pid, m) {
    var p = find(pid), sb = SB();
    if (!p || !sb) return;
    var mm = String(m || window.__m2tM || "");
    var ids = (p.drills || []).map(function (x) { return x.id; });
    var name = "حصة بكرة · " + (p.short || p.t);
    var s = sb.create(name);
    if (!s || !s.id) return;
    sb.addMany(ids);
    sb.mutate(s.id, function (x) {
      (x.items || []).forEach(function (it) {
        var d = libDrill(it.d);
        it.m = d ? dmin(d) : 10;
        it.n = (p.short || p.t);
      });
    });
    var rs = L("proReason", {});
    rs[s.id] = "من الماتش لبكرة: " + p.t + (mm ? " · اتشافت في " + mm : "");
    S("proReason", rs);
    var a = links();
    a.push({ pid: pid, m: mm, at: new Date().toISOString(), sid: s.id, name: name });
    S("m2t", a);
    if (window.MDM_LIB && window.MDM_LIB.toast) window.MDM_LIB.toast("اتعملت حصة بكرة · " + ar(ids.length) + " تمارين");
    go({ n: "mysession", id: s.id });
  }

  window.MDM_M2T = {
    view: view,
    problemView: problemView,
    make: make,
    openProblem: function (pid) { go({ n: "m2tp", pid: pid, m: (window.__m2tM || "") }); },
    setMatch: function (m) { window.__m2tM = String(m || ""); },
    linkOf: linkOf,
    problems: problems
  };

  /* ---------- المحتوى ---------- */
  window.MDM_M2T_DATA = {
    meta: {
      name: "midmar-match-to-tomorrow",
      count: 8,
      how_to_use: "٨ مشاكل بتتشاف في ماتش البراعم. كل مشكلة مربوطة بـ٣ تمارين موجودة فعلاً في مكتبة ٥٨٨ تمرين، وزرار واحد يبني بيهم حصة بكرة ويسجّل إن المشكلة دي بقت حصة.",
      rules: "مفيش أرقام ولا نتايج ولا مواعيد مخترعة. أسماء التمارين ومعرّفاتها من المكتبة نفسها."
    },
    problems: [
      {
        id: "m2t1",
        short: "كله ورا الكورة",
        t: "كل الفريق بيجري ورا الكورة",
        see: "الكورة في حتة واحدة والملعب كله فاضي: خمس ست أطفال ورا الكورة، ومفيش حد واقف في مكانه ولا حد بيدي حل.",
        why: "الطفل في السن ده بيتبع الكورة لأنه عايز يلمسها، ومش عنده فكرة إن المكان اللي هو واقف فيه ليه قيمة. عشان كده أول حاجة بتتعلمها معاه: يرفع راسه ويشوف المساحة، وتاني حاجة: يفضل في مكانه ويستقبل.",
        drills: [
          { id: "ب-٠٧٦", why: "مدافعين بيلفوا في نفس المساحة، والطفل لازم يعدي واحد منهم بالكورة قبل ما يوصل للخط التاني، فبيضطر يبص حواليه بدل ما يمشي ورا الكورة." },
          { id: "ب-٠٦٧", why: "الكورة بتتنقل بين أربع أركان، والطفل بيتحرك للركن اللي بعده بعد التمريرة، فمحدش بيلزق في الكورة." },
          { id: "drill-pre-007", why: "٢ ضد ٢ في تلات ملاعب صغيرة والحركة مشي سريع من غير جري بالكورة، فكل طفل بيفضل في مساحته ويسترجع مكانه." }
        ]
      },
      {
        id: "m2t2",
        short: "بيشوطها بعيد",
        t: "أول ما الكورة توصله بيشوطها بعيد",
        see: "الكورة بترتد من رجله وتروح للخصم، أو بتطلع بره الملعب، وأحياناً بيشوطها وهو مش شايف فين المرمى.",
        why: "الشوت أسهل حاجة يعملها الطفل تحت ضغط. لو مش متأكد إنه يقدر يتحكم في الكورة، بيركلها بعيد وخلاص. الحل مش كلام، الحل لمسة أولى بتتعمل في التمرين لحد ما تبقى عادة.",
        drills: [
          { id: "ب-٠٧١", why: "كل طفل بكورته، واللمسة الأولى لازم تطلع في اتجاه المرمى من غير مدافع في الأول، فالحركة بتتكرر بسرعة." },
          { id: "ب-٠٥٣", why: "٣ ضد ٣، والهدف بيتحسب من اللمسة الأولى اللي تطلع الكورة من تحت رجله في اتجاه المساحة، مش واقفة تحته." },
          { id: "ب-٠٣١", why: "كلهم بكورة في مربع واحد وممنوع التخبط، فبيحتاج يبص ويغيّر اتجاهه بدل ما يشوت." }
        ]
      },
      {
        id: "m2t3",
        short: "راسه في الأرض",
        t: "راسه في الأرض ومش شايف حد",
        see: "بياخد الكورة وبيبص على رجله. مش شايف الزميل اللي جنبه ولا المدافع اللي جاي، وبيفقد الكورة وهو مش حاسس.",
        why: "رفع الرأس مهارة زي أي مهارة: بتتعلم في التمرين مش بالكلام. لو التمرين بيخليه يبص على الكورة بس، مش هيرفع راسه في الماتش.",
        drills: [
          { id: "ب-٠٠١", why: "طفلين أشباح بيلفوا وسط الأطفال، فلو راسه في الأرض مش هيعرف يهرب ولا يعمل اللمسات المطلوبة." },
          { id: "ب-٠١١", why: "بوابات على الجناب لازم يعدي منها بالكورة، فبيحتاج يبص قبل ما يتحرك." },
          { id: "ب-٠٢٨", why: "أقماع صغيرة وكبيرة موزعة في المساحة، والطفل بيلف ويلعب بلمسات، فراسه لازم تبقى مرفوعة عشان يلاقي القمع الجاي." }
        ]
      },
      {
        id: "m2t4",
        short: "الاستلام بيبعّد الكورة",
        t: "الاستلام بيبعّد الكورة عنه",
        see: "الكورة بتلمس رجله وبترتد متر أو مترين قدامه، والمدافع بياخدها، أو الكورة بتلزق تحت جسمه ومش عارف يتحرك.",
        why: "اللمسة الأولى الواقفة تحت جسم الطفل هي أول حاجة بتتكسر في الماتش. الطفل بيعملها صح في التمرين من غير مدافع، وبتضيع أول ما حد يقرب.",
        drills: [
          { id: "ب-٠٧٢", why: "لمسة واحدة تطلع الكورة في اتجاه القمع، مش تفضل تحتها، والطفل بيكررها لوحده بكورته." },
          { id: "ب-٠٧٣", why: "اللمسة الأولى بتتوجه لزميل بيتحرك، فالكورة لازم تطلع في اتجاهه مش في اتجاه رجله." },
          { id: "ب-٠٥٥", why: "يستلم بلمسة واحدة، وفي نفس الحركة يلف بالكورة ناحية المساحة الفاضية، فالكورة بتطلع من تحت رجله." }
        ]
      },
      {
        id: "m2t5",
        short: "مفيش تمرير",
        t: "مفيش تمرير، كل واحد بيلعب لنفسه",
        see: "واحد بيجري بالكورة من مرمى لمرمى، والباقي واقفين بيتفرجوا، والكورة بتضيع في الآخر ومحدش استفاد.",
        why: "التمرير محتاج حاجتين الطفل لسه بيتعلمهم: يرفع راسه، ويبص على الزميل قبل ما الكورة توصله. التمرير في دايرة صغيرة أو في مساحة فيها بوابات بيخليه يعمل الاتنين من غير ما يفكر.",
        drills: [
          { id: "ب-٠١٩", why: "تلات دواير × أربع أطفال: الكورة لازم تلف، والطفل بيتعلم يتحرك بعد ما يمرر." },
          { id: "ب-٠٣٥", why: "التمريرة لازم تعدي من بوابة، فالاتجاه والدقة بقوا شرط مش اختيار." },
          { id: "ب-٠٦٨", why: "٣ ضد ٣ بأربع بوابات، فالقرار بيتكرر: أمرر ولا أجري بالكورة؟" }
        ]
      },
      {
        id: "m2t6",
        short: "بيبعد عن المواجهة",
        t: "بيبعد عن الكورة لو حد قرب منه",
        see: "أول ما المدافع يقرب، الطفل بيسيب الكورة أو يجري بعيد عنها بدل ما يواجه، وأحياناً بيبعد عن الكورة المشتركة خالص.",
        why: "الخوف من الالتحام طبيعي في السن ده، وبيتعالج بالمواجهة الصغيرة المتكررة: ١ ضد ١ في مساحة صغيرة، من غير جمهور ومن غير خسارة كبيرة.",
        drills: [
          { id: "ب-٠٢٩", why: "ست ملاعب ١ ضد ١، وكل طفل بيلعب مهاجم ومدافع، فبيتعلم يحمي الكورة بجسمه." },
          { id: "ب-٠٠٩", why: "استلام تحت ضغط وتسديد في ملعب صغير، فالمواجهة بقت جزء من اللعب مش حاجة مخيفة." },
          { id: "ب-٠٤٠", why: "١ ضد ١ بالتمويه والتسديد، فبيتعلم يعدي المدافع بخطوة بدل ما يبعد عن الكورة." }
        ]
      },
      {
        id: "m2t7",
        short: "محدش بيرجع",
        t: "محدش بيرجع يدافع",
        see: "الكورة بتتسرق في نص الملعب، والباقي بيكمل هجوم، والخصم بيجري لوحده على المرمى ومحدش بيحاول يلحق.",
        why: "الطفل مش بيرجع لأنه مش عارف إنه لازم يرجع، مش لأنه مش عايز. لازم يتقاله بصوت عالي مين بيرجع ومين بيغطي، ويتكرر في التمرين لحد ما يبقى عادة.",
        drills: [
          { id: "ب-٠٨٢", why: "أربع بوابات وأربع مدافعين، وكل مدافع مسؤول عن بوابته، فالدور واضح ومحدش مستني حد." },
          { id: "ب-٠٨١", why: "صفين مهاجمين ومدافعين، ومسؤولية المدافع واضحة: وقّف المهاجم اللي قصادك." },
          { id: "ب-٠٨٣", why: "٣ ضد ٣، والمدافع بيقول بصوت عالي مين بيضغط ومين بيغطي قبل ما يتحرك، فالفريق بيدافع كوحدة." }
        ]
      },
      {
        id: "m2t8",
        short: "بيقفوا في آخر الماتش",
        t: "بيقفوا في آخر الماتش",
        see: "آخر عشر دقايق مفيش جري، والتمريرات بقت قصيرة، واللاعب واقف مستني الكورة توصله بدل ما يتحرك لها.",
        why: "التحمل في السن ده مش جري لمسافة طويلة. التحمل بيتعلم في ألعاب صغيرة فيها رجوع سريع وراحة قصيرة، والكورة بترجع بسرعة فمفيش وقت للوقوف.",
        drills: [
          { id: "لي-ت-٠٠٣", why: "جري ١٥ متر للجزيرة ورجوع بالكورة، أربع جولات: الجري بقى ليه هدف، فمش بيعدّ لفات." },
          { id: "لي-ت-٠٠٥", why: "٩٠ ثانية لعب متواصل والكورة الجديدة بتدخل فوراً من المدرب، فمفيش توقفات ولا وقوف." },
          { id: "لي-ت-٠١٢", why: "٦ ضد ٦ والكورة بترجع في نفس اللحظة، فالرجوع واللحاق بيتكرروا طول الجولة." }
        ]
      }
    ]
  };
})();
