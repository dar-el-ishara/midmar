/* درس النوم, الزاوية اللي مش في درس «النوم والاستشفاء: ما تقوله الأدلة» (pr6):
   الساعات حسب السن، اللي بيبوّظ النوم، العلامات في التمرين، واللي المدرب يقوله للوالد. */
(function () {
  var S = window.MDM_SCI = window.MDM_SCI || {};
  var sec = S.strength;
  if (!sec || !sec.modules) return;

  var mod = null;
  sec.modules.forEach(function (m) {
    if ((m.lessons || []).some(function (l) { return l.id === "pr6"; })) mod = m;
  });
  if (!mod) return;

  var lesson = {
    id: "sl1",
    t: "النوم: الساعات حسب السن وعلامات القلة",
    en: "Sleep: Hours by Age",
    lv: "",
    b: [
      { t: "h", x: "كام ساعة حسب السن" },
      { t: "p", x: "توصية الأكاديمية الأمريكية لطب النوم (٢٠١٦): الولد من ٦ إلى ١٢ سنة ينام من ٩ إلى ١٢ ساعة في اليوم، والمراهق من ١٣ إلى ١٨ سنة ينام من ٨ إلى ١٠ ساعات في اليوم. الرقم لليوم كله مش لليل بس، فالقيلولة بتتحسب." },
      { t: "p", x: "وفي دراسة على ١١٢ رياضياً مراهقاً (Milewski وزملاؤه، ٢٠١٤): اللي بيناموا أقل من ٨ ساعات في الليلة كانوا ١.٧ مرة أكتر عرضة للإصابة من اللي بيناموا ٨ ساعات أو أكتر. دي دراسة رصدية على رياضيين في مدرسة واحدة، فمعناها إن النوم عامل يستحق المتابعة، مش إن قلة النوم هي سبب الإصابة الوحيد." },
      { t: "h", x: "إيه اللي بيبوّظ النوم" },
      { t: "p", x: "الشاشة قبل النوم، والكافيين بعد العصر (بيبسي وشاي وقهوة ومشروبات الطاقة)، وموعد نوم بيتغير كل يوم، وتمرين قوي متأخر، والسهر في الإجازات وبعدها العودة المفاجئة. الأربعة الأولى بتتظبط بالاتفاق مع اللاعب والوالد، مش بالكلام في الحصة." },
      { t: "h", x: "علامات قلة النوم على الولد في التمرين" },
      { t: "p", x: "بيفقد تركيزه بسرعة في الشرح، وبيشتكي من ثقل في الساقين من غير حمل يستاهل، ورد فعله أبطأ من عادته، وبيتوتّر بسرعة على الغلطات، ونعسانه بيبان في الاستراحة. العلامات دي مش تشخيص، لكنها سبب كافي إنك تسأل عن نومه قبل ما تزوّد الحمل." },
      { t: "h", x: "اللي المدرب يقوله للوالد" },
      { t: "p", x: "اسأل عن عدد الساعات الحقيقي مش «بينام كويس». اتفق على موعد نوم ثابت، وعلى إبعاد الشاشة قبل النوم بنص ساعة، وقلل الكافيين بعد العصر. ولو فيه شخير مستمر أو توقف عن التنفس أو نعاس في الفصل، المكان الصح طبيب مش تمرين زيادة. التطبيق مش بيشخّص، وبيقدّم مبادئ عامة بس." }
    ],
    src: [
      "American Academy of Sleep Medicine (2016), الساعات الموصى بها حسب السن",
      "Milewski et al. (2014), قلة النوم وخطر الإصابة عند الرياضيين المراهقين"
    ],
    srcLine: "Paruthi S, et al. (2016), Recommended Amount of Sleep for Pediatric Populations (AASM) · Milewski MD, et al. (2014), Chronic lack of sleep and sports injuries in adolescent athletes",
    src_source: "توصية الأكاديمية الأمريكية لطب النوم + دراسة رصدية على رياضيين مراهقين",
    src_source_type: "توصية إجماع خبراء + دراسة رصدية",
    src_access: "الاتنين متاحين مجانًا",
    src_license: "",
    src_confidence: "متأكد",
    src_list: [
      {
        name: "Paruthi S, Brooks LJ, D'Ambrosio C, et al. (2016). Recommended amount of sleep for pediatric populations: a consensus statement of the American Academy of Sleep Medicine. J Clin Sleep Med 12(6):785-786",
        title: "Recommended Amount of Sleep for Pediatric Populations",
        section: "الساعات الموصى بها: ٦ إلى ١٢ سنة و١٣ إلى ١٨ سنة",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877308/",
        quote: "Children 6 to 12 years of age should sleep 9 to 12 hours per 24 hours"
      },
      {
        name: "Milewski MD, Skaggs DL, Bishop GA, et al. (2014). Chronic lack of sleep is associated with increased sports injuries in adolescent athletes. J Pediatr Orthop 34(2):129-133",
        title: "Chronic lack of sleep is associated with increased sports injuries in adolescent athletes",
        section: "خطر الإصابة عند من ينام أقل من ٨ ساعات",
        url: "https://pubmed.ncbi.nlm.nih.gov/25028798/",
        quote: "Athletes who slept on average <8 hours per night were 1.7 times more likely to have had an injury"
      },
      {
        name: "Walsh NP, et al., Sleep and the athlete: recommendations (British Journal of Sports Medicine)",
        title: "Sleep and the athlete",
        section: "مفيش رقم واحد يناسب كل اللاعيبة، والقرار فردي",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10293556/",
        quote: ""
      }
    ],
    q: [
      {
        q: "ولد عنده ١٠ سنين ومراهق عنده ١٦. كام ساعة نوم في اليوم لكل واحد؟",
        o: ["٨ ساعات للاتنين", "٩ إلى ١٢ ساعة للولد، و٨ إلى ١٠ للمراهق", "١٠ ساعات للولد و١٢ للمراهق", "٦ إلى ٨ للولد و٧ للمراهق"],
        a: 1,
        why: "توصية الأكاديمية الأمريكية لطب النوم: ٩ إلى ١٢ ساعة للي عندهم ٦ إلى ١٢ سنة، و٨ إلى ١٠ للي عندهم ١٣ إلى ١٨ سنة."
      },
      {
        q: "لاعب بيقول «بينام كويس». إيه اللي بيسأل عنه المدرب بعد كده؟",
        o: ["مفيش، كلامه كفاية", "عدد الساعات الفعلي، وموعد النوم، والكافيين بعد العصر", "نوع المرتبة اللي بينام عليها", "المكمل اللي بياخده قبل النوم"],
        a: 1,
        why: "إحساس اللاعب مش مقياس. الساعات الفعلية وموعد النوم والكافيين هي اللي تتظبط بالاتفاق مع الوالد."
      },
      {
        q: "لاعب بيفقد تركيزه بسرعة وبيشتكي من ثقل الساقين من غير حمل يستاهل. أول حاجة تعملها إيه؟",
        o: ["تزوّد الحمل عشان يتعود", "تسأل عن نومه قبل ما تلمس الحمل", "تستبعد الإصابة بس وتكمّل", "تغيّر التمرين كله"],
        a: 1,
        why: "قلة النوم بتشبه أعراض الإفراط التدريبي، فلازم تستبعد النوم الأول قبل ما تقرر إن اللاعب مش متعافي من الحمل."
      },
      {
        q: "إيه الحد اللي لازم تعرفه في الدرس ده؟",
        o: ["التطبيق بيشخّص اضطرابات النوم", "التطبيق بيقدّم مبادئ عامة، والشخير المستمر أو النعاس في الفصل مكانه طبيب", "الرقم واحد يناسب كل اللاعيبة", "قلة النوم سبب مؤكد لكل إصابة"],
        a: 1,
        why: "الأرقام توصيات عامة، والدراسة اللي ذكرناها رصدية. أي علامة مستمرة تروح لطبيب، والتطبيق مش أداة تشخيص."
      }
    ]
  };

  var idx = mod.lessons.map(function (l) { return l.id; }).indexOf("pr6");
  if (idx < 0) mod.lessons.push(lesson); else mod.lessons.splice(idx + 1, 0, lesson);

  window.MDM_SAN = window.MDM_SAN || {};
  window.MDM_SAN.sl1 = {
    min: 6,
    max: null,
    shurut: [
      "الولد عنده ٦ سنين على الأقل، والرقم بيتقاس على اليوم كله مش على الليل بس.",
      "فيه موعد نوم شبه ثابت، والشاشة بعيدة قبل النوم بنص ساعة.",
      "المدرب بيسأل عن الساعات فعليًا، مش عن إحساس اللاعب إنه نام كفاية."
    ],
    ghalib: "من ٦ إلى ١٢ سنة: ٩ إلى ١٢ ساعة في اليوم. من ١٣ إلى ١٨ سنة: ٨ إلى ١٠ ساعات في اليوم.",
    asghar: "لو أصغر من ٦ سنين: الرقم بيتغيّر حسب السن، والمرجع طبيب الأطفال مش التطبيق.",
    src: [
      "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877308/",
      "https://pubmed.ncbi.nlm.nih.gov/25028798/"
    ]
  };
})();
