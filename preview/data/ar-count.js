/* عدّ عربي مركزي: رقم + اسم بالصيغة الصحيحة.
   الاستخدام: arCount(2,'player')  أو  arCount(n,{one:'فريق',two:'فريقان',few:'فرق',many:'فريقًا',zero:'فرق'})
   القاعدة: 0 = لا + جمع، 1 = مفرد، 2 = مثنى، 3–10 = جمع، 11+ = مفرد منصوب. */
(function () {
  var NOUNS = {
    player: { one: 'لاعب', two: 'لاعبان', few: 'لاعبين', many: 'لاعبًا', zero: 'لاعبين' },
    team: { one: 'فريق', two: 'فريقان', few: 'فرق', many: 'فريقًا', zero: 'فرق' },
    squad: { one: 'فريق', two: 'فريقان', few: 'فرق', many: 'فريقًا', zero: 'فرق' },
    goal: { one: 'هدف', two: 'هدفان', few: 'أهداف', many: 'هدفًا', zero: 'أهداف' },
    muscle: { one: 'عضلة', two: 'عضلتان', few: 'عضلات', many: 'عضلة', zero: 'عضلات' },
    injury: { one: 'إصابة', two: 'إصابتان', few: 'إصابات', many: 'إصابة', zero: 'إصابات' },
    question: { one: 'سؤال', two: 'سؤالان', few: 'أسئلة', many: 'سؤالًا', zero: 'أسئلة' },
    lesson: { one: 'درس', two: 'درسان', few: 'دروس', many: 'درسًا', zero: 'دروس' },
    session: { one: 'حصة', two: 'حصتان', few: 'حصص', many: 'حصة', zero: 'حصص' },
    exercise: { one: 'تمرين', two: 'تمرينان', few: 'تمارين', many: 'تمرينًا', zero: 'تمارين' },
    test: { one: 'اختبار', two: 'اختباران', few: 'اختبارات', many: 'اختبارًا', zero: 'اختبارات' },
    video: { one: 'فيديو', two: 'فيديوان', few: 'فيديوهات', many: 'فيديو', zero: 'فيديوهات' },
    week: { one: 'أسبوع', two: 'أسبوعان', few: 'أسابيع', many: 'أسبوعًا', zero: 'أسابيع' },
    joint: { one: 'مفصل', two: 'مفصلان', few: 'مفاصل', many: 'مفصلًا', zero: 'مفاصل' },
    case: { one: 'حالة', two: 'حالتان', few: 'حالات', many: 'حالة', zero: 'حالات' },
    term: { one: 'مصطلح', two: 'مصطلحان', few: 'مصطلحات', many: 'مصطلحًا', zero: 'مصطلحات' },
    plan: { one: 'خطة', two: 'خطتان', few: 'خطط', many: 'خطة', zero: 'خطط' },
    match: { one: 'مباراة', two: 'مباراتان', few: 'مباريات', many: 'مباراة', zero: 'مباريات' },
    group: { one: 'مجموعة', two: 'مجموعتان', few: 'مجموعات', many: 'مجموعة', zero: 'مجموعات' },
    report: { one: 'تقرير', two: 'تقريران', few: 'تقارير', many: 'تقريرًا', zero: 'تقارير' },
    source: { one: 'مصدر', two: 'مصدران', few: 'مصادر', many: 'مصدرًا', zero: 'مصادر' }
  };
  function arCount(n, form) {
    var o = typeof form === 'string' ? (NOUNS[form] || { one: form, two: form, few: form, many: form, zero: form }) : form;
    n = Math.abs(Number(n) || 0);
    if (n === 0) return 'لا ' + (o.zero || o.few || o.one);
    if (n === 1) return '1 ' + o.one;
    if (n === 2) return (o.two || (o.one + ' ' + o.one));
    if (n <= 10) return n + ' ' + (o.few || o.one);
    return n + ' ' + (o.many || o.one);
  }
  window.arCount = arCount;
  window.AR_NOUNS = NOUNS;
})();
