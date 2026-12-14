(function(){
"use strict";

// ---------- APP_INTRO: نص شاشة التعريف الأولى. عدّل هذا الثابت وحده لتغيير الشاشة. ----------
var APP_INTRO={
 sub:"Sports Injury Rehab Pro",
 title:"التأهيل الرياضي والإصابات",
 lead:"مرجع تأهيل: كلام واضح، وفقرات تشرح العلم الذي يقوم عليه.",
 points:[
 {t:"موسوعة الإصابات",d:"ميكانيزم الإصابة، والعلامات التي تستدعي مراجعة مختص، ومتى لا يكفي التعلم الذاتي.",i:"inj"},
 {t:"تمارين واختبارات وظيفية",d:"خطوات تنفيذ مصوّرة، وحدود كل اختبار، وما لا يستطيع قياسه.",i:"ex"},
 {t:"مرجع عند كل معلومة",d:"تستطيع التحقق من المصدر بنفسك قبل الاعتماد على أي جملة.",i:"ref"}
 ],
 cta:"ابدأ"
};


// ---------- دمج الدروس المتقاطعة (طبقة واحدة فوق البيانات) ----------
var LESSON_ALIAS={};
var MERGES=[
 {a:"l_phys4",b:"l_phys5",ar:"انقباض العضلة والتحكم العصبي في قوتها",en:"Muscle contraction and neural control of tension",
 intro:"هذا الدرس يغطي موضوعين متصلين: كيف تنقبض الليفة العضلية على مستوى الخيوط والجسور المستعرضة، وكيف يتحول ذلك إلى قوة متدرجة يضبطها الجهاز العصبي. الرابط بينهما أن الجسر المستعرض هو الحدث الجزيئي، والوحدة الحركية هي الحدث العصبي، والقوة التي تراها في الملعب ناتجة عن الاثنين معًا.",
 order:["الانقباض ليس انتفاخًا، بل انزلاقًا","تسلسل الأحداث من العصب إلى الحركة","داخل القطعة العضلية","كيف ترتخي العضلة؟","الطاقة والارتخاء: نقطتان تُنسيان","القوة قرار عصبي قبل أن تكون عضليًا","حجم الوحدة يحدد دقتها","أنواع الانقباض","النفضة والجمع والاندماج","التجنيد: كيف تزيد القوة بلا عضلة أكبر؟","أرقام تحكم القوة: خمسون ضعفًا وتدرّج وثبات","الشد والطول: أين تنتج العضلة أقصى قوة","لماذا يهم الطول في التمرين؟","ماذا يعني هذا للتدريب؟","كيف تستخدم هذا في التدريب؟","كيف تبني جلسة على هذا الأساس؟","ثلاثة أخطاء شائعة في الفهم","ما لا يقوله هذا النموذج"],
 rename:{"الشد والطول: علاقة لا تُهمل":"الشد والطول: أين تنتج العضلة أقصى قوة"},
 fold:{"النفضة والجمع والتدرج بالتفصيل":"النفضة والجمع والاندماج","الطول الذي تنتج عنده العضلة أقصى قوة":"الشد والطول: أين تنتج العضلة أقصى قوة"}},
 {a:"l_mus1",b:"l_mus2",ar:"بنية العضلة الهيكلية وقراءة بطاقتها",en:"Skeletal muscle structure and reading a muscle card",
 intro:"هذا الدرس يغطي تركيب العضلة الهيكلية من الغلاف الخارجي حتى الساركومير، ثم يشرح كيف تقرأ بطاقة العضلة في التطبيق: المنشأ والارتكاز والحركة والتعصيب. الرابط أن البطاقة تصف بنية قرأتها للتو، فمن يعرف البنية يقرأ البطاقة بمعنى لا بحفظ.",
 order:["العضلة عضو لا خيط","ثلاثة أغلفة تحمل القوة","كيف تصل القوة إلى العظم","الليفة: خلية طويلة بأكثر من نواة","الساركومير: الوحدة الوظيفية","كل ليفة تحتاج أمرًا عصبيًا","وظائف تتجاوز الحركة","مصطلحات تبدأ كلها من كلمة واحدة","البطاقة ليست قاموسًا، بل خريطة حركة","المنشأ والارتكاز: من يثبت ومن يتحرك","الحركة: الفعل الذي يهمك","العصب والشريان: لماذا يهمان غير المختص؟","لماذا تُسمَّى العضلات بهذه الأسماء؟","كيف تستخدم البطاقة في التدريب؟","أربعة أخطاء في قراءة البطاقة","ربط البطاقة بالحركة الكاملة","كيف تستخدم هذا في التدريب والتأهيل؟"],
 rename:{"ثلاثة أغلفة: من الخارج إلى الداخل":"ثلاثة أغلفة تحمل القوة"},
 fold:{"ثلاث طبقات تحمل القوة":"ثلاثة أغلفة تحمل القوة"}},
 {a:"l_phys1",b:"l_phys3",ar:"طاقة العضلة والاستجابة القلبية التنفسية والتعب",en:"Muscle energy, cardiorespiratory response and fatigue",
 intro:"هذا الدرس يغطي كيف تصنع العضلة الطاقة هوائيًا ولاهوائيًا، وكيف تستجيب الأجهزة القلبية والتنفسية للجهد، ومتى يظهر التعب. الرابط أن الطاقة هي المورد والاستجابة هي طريقة الإنفاق، والتعب هو النقطة التي يختل فيها التوازن بينهما.",
 order:["لماذا تحتاج العضلة طاقة أصلًا؟","طريقان لإنتاج ثلاثي فوسفات الأدينوسين (ATP)","ثلاثة أنواع من الألياف، وأين تجدها","ما الذي يحدد السرعة وما الذي يحدد التعب؟","لماذا ينهار الأداء في آخر الشوط؟","التعب ليس حاجة واحدة","بعد جهد شديد قصير","بعد جهد طويل منخفض الشدة","الاستشفاء: ماذا يعني هذا لجدول التدريب؟","الاستشفاء النشط: ما نعرفه وما لا نعرفه","القلب والتنفس: ما نعرفه وما لا نبالغ فيه","ماذا يعني هذا للتدريب؟","حدود هذه الصورة","علامات تحتاج مختصًا لا خطة تدريب","كيف تقيس التعافي بلا مختبر؟","ماذا يعني ذلك للاعب المصاب؟"],
 rename:{"ماذا يعني هذا لجدول التدريب؟":"الاستشفاء: ماذا يعني هذا لجدول التدريب؟"},
 fold:{"ثلاثة أنواع لا نوعان":"ثلاثة أنواع من الألياف، وأين تجدها"}},
 {a:"l_bio1",b:"l_bio2",ar:"الميكانيكا الحيوية: الروافع والعزم",en:"Biomechanics: levers and torque",
 intro:"هذا الدرس يغطي أساسيات الميكانيكا الحيوية ثم الروافع والعزم في الجسم. الرابط أن الرافعة هي التطبيق العملي لقوانين القوة والمسافة والزاوية، وكل مفصل في الجسم رافعة بنسبة أذرع معينة تحدد ما يكسبه وما يدفعه ثمنًا.",
 order:["ما الميكانيكا الحيوية ولماذا يحتاجها المدرب؟","الإجهاد والتشوه: الزوج الذي يفسر كل إصابة","المنطقة المرنة والمنطقة اللدنة","القوة والسرعة: لماذا اللامركزي أخطر","شكل العضلة يحدد وظيفتها","العظم كرافعة","العضلة لا تدفع، بل تدير","لماذا تبذل عضلاتنا قوة أكبر مما نتوقع؟","الرقم الذي يغير فهمك للتدريب","ثلاثة عوامل تغيّر العزم في التمرين","الترتيب يحدد المقايضة: قوة أو مدى","تطبيقات مباشرة في الصالة","مثال من الملعب: المضرب","تطبيق: وتر الرضفة كمثال","كيف تقرأ حركة لاعب في ثلاث خطوات؟","التقنية كتقليل للعزم","التكيف: لماذا تسبق القوةُ تحمُّلَ الأنسجة؟","ما لا يعنيه هذا"]},
 {a:"l_prev1",b:"l_prev2",ar:"الوقاية: إدارة الحمل وبرامج الوقاية",en:"Prevention: load management and prevention programs",
 intro:"هذا الدرس يغطي إدارة الحمل وتدرجه، ثم برامج الوقاية من الإحماء إلى التوازن والقوة. الرابط أن الوقاية تبدأ من قياس الحمل قبل إضافة أي تمرين، لأن التمرين الصحيح فوق حمل غير محسوب يتحول إلى سبب إصابة.",
 order:["الوقاية ليست فحصًا واحدًا","الحمل هو ما يحدد الإصابة التراكمية","قواعد الحمل","خمس قواعد عملية","عوامل ترفع الحمل دون أن تلاحظ","عوامل داخلية: ما لا يمكنك تغييره وما يمكنك تغييره","قواعد تصحيح خطأ التدريب","مثال أسبوعي عملي","ماذا تفعل عند أول علامة؟","علامات تستدعي إيقاف الزيادة فورًا","برنامج الكاحل بقاعدة 10-5-10","برنامج الركبة","المأبض","برنامج إحماء منظم، وماذا يقول الدليل؟","المعدات والبيئة وقواعد اللعب","مصفوفة هادون: أين يقع إجراء الوقاية؟"],
 rename:{"أولًا: قواعد الحمل":"قواعد الحمل","ثانيًا: برنامج الكاحل بقاعدة 10-5-10":"برنامج الكاحل بقاعدة 10-5-10","ثالثًا: برنامج الركبة":"برنامج الركبة","رابعًا: المأبض":"المأبض","خامسًا: برنامج إحماء منظم، وماذا يقول الدليل؟":"برنامج إحماء منظم، وماذا يقول الدليل؟","سادسًا: المعدات والبيئة وقواعد اللعب":"المعدات والبيئة وقواعد اللعب"}},
 {a:"l_asm1",b:"l_asm2",ar:"التقييم السريري: التاريخ والفحص",en:"Clinical assessment: history and examination",
 intro:"هذا الدرس يغطي نصفَي التقييم: التاريخ الذي يُجمع بالكلام، والفحص الذي يحدد ما يحتاج تدخلًا عاجلًا. الرابط أن التاريخ هو الذي يوجه الفحص، والفحص هو الذي يثبت أو ينفي ما ظهر في التاريخ، ولا يصح واحد بلا الآخر.",
 order:["الدقائق الأولى: قبل أي تقييم","التقييم نصفان لا نصف واحد","التاريخ: أربعة أسئلة تكاد تحدد الإصابة","أسئلة الإصابة الحالية","التاريخ الرياضي","التاريخ الصحي العام","التاريخ عند الرياضية","لماذا توقيت التورم مهم إلى هذا الحد؟","علامات حمراء في التاريخ نفسه","كيف تسأل؟","التاريخ ليس استجوابًا","كيف تكتب تقييمًا يمكن الرجوع إليه؟","الفحص: هدفه الأول ما يحتاج تدخلًا عاجلًا","الطفل ليس بالغًا صغيرًا","ما تفعله أنت وما لا تفعله","ما لا تفعله في هذه المرحلة"],
 fold:{"التاريخ نصف التقييم":"التقييم نصفان لا نصف واحد","كيف توثق التاريخ؟":"كيف تكتب تقييمًا يمكن الرجوع إليه؟"}},
 {a:"l_youth1",b:"l_youth2",ar:"الناشئ: النمو والحمل والوقاية",en:"The young athlete: growth, load and prevention",
 intro:"هذا الدرس يغطي ما يتغير في جسم الناشئ أثناء النمو، وكيف يُدار حمله ويُبنى برنامج وقايته. الرابط أن مناطق النمو النشطة هي سبب اختلاف الحمل، وأن الوقاية عند الناشئ تبدأ من تدرّج الحمل لا من نسخ برنامج البالغ.",
 order:["الجسم في مرحلة النمو ليس نسخة صغيرة","مناطق النمو تحت الحمل","قوة العظم ليست كتلته فقط","قوة تتقدم أسرع من تحمل","الشكوى النموذجية","كيف تفرّق بين شكوى نمو وشكوى أخرى؟","لماذا لا تُدار بالقوة ولا بالتجاهل؟","ماذا يعني ذلك عمليًا؟","علامات تستدعي التوقف","علامات تستدعي مختصًا لا خطة تدريب","الحمل والاستشفاء: ما يتغير عند الناشئ","لماذا يهم هذا في التخطيط؟","ما يقوله المرجع عن الوقاية عند الناشئين","الوقاية العملية","ثلاثة أخطاء شائعة مع الناشئين","ما لا يجب أن تفعله بلا مختص","دور المدرب والأهل","التواصل مع الأهل","ماذا تسجّل قبل أن تحوّل؟"],
 fold:{"ما الذي يتغير في مرحلة النمو؟":"الجسم في مرحلة النمو ليس نسخة صغيرة","ما يقوله المرجع عن الناشئين عمومًا":"ما يقوله المرجع عن الوقاية عند الناشئين"}},
 {a:"l_inj1",b:"l_inj2",ar:"الإصابة الرياضية: الأنواع والميكانيزم",en:"Sports injury: types and mechanism",
 intro:"هذا الدرس يغطي تقسيم الإصابات إلى حادة وتراكمية وتفسيرها الميكانيكي، ثم يطبّق ذلك على أنسجة العضلة نفسها: الشد والرض وما بينهما. الرابط أن اسم الإصابة يتبع الميكانيزم، ومن يعرف الميكانيزم يعرف أي نسيج تحمّل القوة وأي إصابة يتوقع بعدها.",
 order:["ما نسميه إصابة رياضية","التقسيم الأول: حادة أم تراكمية","الإصابة التي تبدو لحظية وهي نهاية سلسلة","التفسير الميكانيكي: إجهاد وتشوه","الصيغة التي تسمعها في الملعب","أنواع الأنسجة وأزمنة تكيفها","كيف تُصاب كل الأنسجة","ثلاث كلمات تُستخدم بالتبادل وهي ليست كذلك","لماذا يحدث الشد في نفس المكان دائمًا؟","ما يشعر به اللاعب","الرض المباشر: الفخذ الأمامي هو الأشهر","الشفاء: إصلاح بندبة لا تجديد","مضاعفتان يجب ألا تفوتهما","وجع العضلات المتأخر: ليس إصابة تمزق","من أكثر عرضة لأي نوع؟","عبء التراكمية ليس صغيرًا","كيف تستخدم هذا الدرس في الملعب"]},
 {a:"l_terms1",b:"l_terms2",ar:"المصطلحات: حركات المفاصل ومصطلحات الإصابة",en:"Terminology: joint movements and injury terms",
 intro:"هذا الدرس يغطي مصطلحين في مكان واحد: أسماء الحركة في المفاصل، وأسماء الإصابة في الأنسجة. الرابط أن الاثنين لغة واحدة يكتب بها التقرير والخطة، فمن يخطئ في اسم الحركة يخطئ في وصف التمرين، ومن يخطئ في اسم الإصابة يخطئ في اختيار الخطة.",
 order:["لماذا نبدأ بهذا الدرس؟","القاعدة الأولى: الوضع التشريحي","1) الثني والبسط (Flexion / Extension)","2) التبعيد والتقريب (Abduction / Adduction)","3) الدوران (Rotation)","4) الكبّ والبطح (Pronation / Supination) في الساعد","5) حركات الكاحل والقدم","6) حركات اللوح والفك","7) الإبهام: التقابل والإعادة (Opposition / Reposition)","أي مفصل يسمح بأي حركة؟ (ملخص الجدول 9.1 في المرجع)","تدرّب: حدد الحركة","الشد والرض والقطع","الرباط والالتواء","الوتر: من الالتهاب إلى الاعتلال","القلع والكسر والكسر التراكمي","مصطلحات الشفاء","لماذا التصنيف ليس تشخيصًا؟","مصطلحات ستقابلها في التقارير","مصطلحان يُستخدمان خطأً كثيرًا"],
 rename:{"ملخص":"الخلاصة"},
 fold:{"لماذا تهم المصطلحات؟":"لماذا نبدأ بهذا الدرس؟","الشد والرض: التسمية تتبع الميكانيزم":"الشد والرض والقطع","كلمة أخيرة عن الشفاء":"مصطلحات الشفاء"}},
 {a:"l_test1",b:"l_rts1",ar:"الاختبارات الوظيفية والعودة إلى الرياضة",en:"Functional tests and return to sport",
 intro:"هذا الدرس يغطي كيف يُستخدم الاختبار الوظيفي كأداة قياس، ثم كيف تتحول نتائجه إلى قرار عودة إلى الرياضة. الرابط أن الاختبار يعطي رقمًا، والقرار يحتاج أكثر من رقم: معايير مقاسة، وحمل قريب من المنافسة، وحالة نفسية، ومتابعة بعد العودة.",
 order:["ما الاختبار الوظيفي وما ليس هو","لماذا مفيش درجة نجاح موحدة؟","ما الذي يقيسه الاختبار وما الذي لا يقيسه","ثلاثة اختبارات شائعة وما تقيسه فعلًا","ثلاثة أخطاء تجعل الاختبار بلا قيمة","لماذا لا تُعاد الاختبارات كل يوم؟","كيف تستخدم الاختبار في التأهيل من أول يوم؟","ما تكتبه في السجل","القرار ليس لحظة واحدة","ثلاث درجات للعودة لا درجة واحدة","لماذا الإصابة السابقة هي أخطر عامل؟","معايير تُقاس لا تُحس","لماذا الاختبار العملي صعب؟","كيف تصمم اختبارًا قريبًا من المنافسة؟","الجانب النفسي جزء من المعيار","أدوات المتابعة","ما يخسره اللاعب وهو غائب","ما لا يجوز فعله","مثال تطبيقي على لاعب كرة قدم"]},
 {a:"l_massage1",b:"l_nutr1",ar:"التغذية والوسائل المساعدة: ما يثبته الدليل",en:"Nutrition and supportive methods: what the evidence shows",
 intro:"هذا الدرس يغطي ما يُبنى عليه الأداء من داخل الجسم (الطاقة والبروتين والسوائل)، ثم ما يُضاف من خارجه من وسائل مساعدة كالتدليك والحجامة. الرابط أن الاثنين يُقاسان بنفس المسطرة: هل يوجد دليل، ولمن، وبأي توقيت، وما ثمنه؟",
 order:["التغذية ليست مكملًا، بل كمية وتوقيت","الطاقة تحدد الاتجاه","الكربوهيدرات بالأرقام","البروتين","السوائل","المكملات","ما تفعله أنت وما لا تفعله","التدليك: أين موضعه في التأهيل؟","التوقيت أهم من التقنية","تحذير صريح في أول عشرة أيام","الحجامة: ماذا تقول المراجعات؟","الآثار الجانبية والاختيار","كيف تقرأ هذا كمدرب؟"],
 rename:{"أولًا: الطاقة تحدد الاتجاه":"الطاقة تحدد الاتجاه","ثانيًا: الكربوهيدرات بالأرقام":"الكربوهيدرات بالأرقام","ثالثًا: البروتين":"البروتين","رابعًا: المكملات":"المكملات"},
 fold:{"البروتين: الكمية والتوزيع":"البروتين"}},
 {a:"l_conc1",b:"l_face1",ar:"الارتجاج وإصابات الوجه",en:"Concussion and facial injuries",
 intro:"هذا الدرس يغطي إصابتين في منطقة واحدة: الارتجاج الذي لا يظهر في صورة، وإصابات الوجه التي قد تهدد المجرى الهوائي في دقائق. الرابط أن الاثنين يُداران بقرار لحظي واحد: أوقف اللعب أولًا، ثم رتّب ما بعده.",
 order:["ما هو الارتجاج تحديدًا","الأعراض التي تُرى من الخارج","الأعراض التي يقولها اللاعب","قاعدة اللحظة الأولى: يُزال فورًا","ماذا تفعل في أول دقائق؟","اختبار التوازن في الملعب","لماذا مفيش «درجة» للارتجاج","الارتجاج الخفيف الذي لا يوقف اللاعب","لماذا العودة المبكرة خطر؟","العودة: مسار متدرج لا قرار واحد","علامات تحتاج مستشفى فورًا","كيف تحدث؟","ما الذي نراه فعلًا؟","ما يهدد الحياة: المجرى الهوائي","متى تُحوّل فورًا؟","العين: لا تجربة ولا أدوية","الأسنان: الوقت عامل حقيقي","الأنف والنزيف","كيف تقرأ الفحص السريري؟","ما تفعله في أول دقيقة","المعدات: الفرق بين وجودها وصلاحيتها","الوقاية أبسط من العلاج","لماذا صارت إصابات الوجه أكثر تعقيدًا؟","كيف تسجّل إصابة الوجه؟","كيف تستخدم هذا كمدرب؟"]},
 {a:"l_back1",b:"l_hip1",ar:"ألم أسفل الظهر والأربية",en:"Low back and groin pain",
 intro:"هذا الدرس يغطي منطقتين يختلط فيهما الألم كثيرًا: أسفل الظهر والأربية. الرابط أن السؤال الأول في الاثنين واحد: هل هذا الألم من المفصل أم من النسيج الرخو حوله؟ والإجابة تغيّر الخطة والوقاية.",
 order:["لماذا يصعب تحديد السبب؟","ما الذي يزيد الألم عند الرياضي؟","الظهر أم الورك؟ سؤال يغيّر الخطة","علامات حمراء تُخرج الحالة من التدريب","ماذا يقول الدليل عن علاج الظهر؟","التمرين: ما الذي يُبنى فعلًا؟","ماذا يعني ذلك للرياضي؟","الحمل في فترة النمو","الوقاية في الرياضات ذات الدوران والرفع","دور المدرب مع ألم الظهر","لماذا يصعب الاتفاق على الاسم؟","ما الموجود تحت الجلد فعلًا؟","الالتواء الحاد للمقرّبات","أول أيام: ماذا يُفعل وما لا يُفعل","التأهيل: من انقباض بلا حركة إلى اللعب","ماذا يقول الدليل عن علاج الأربية؟","الوقاية: برنامج لا يعمل بالسحر","علامات تحتاج تقييمًا","دور المدرب مع ألم الأربية","حدود هذا التطبيق"],
 rename:{"ماذا يقول الدليل عن العلاج؟|a":"ماذا يقول الدليل عن علاج الظهر؟","دور المدرب|a":"دور المدرب مع ألم الظهر","ماذا يقول الدليل عن العلاج؟|b":"ماذا يقول الدليل عن علاج الأربية؟","دور المدرب|b":"دور المدرب مع ألم الأربية"}},
 {a:"l_knee1",b:"l_ham1",ar:"الركبة الحادة وإصابة المأبض",en:"Acute knee and hamstring injury",
 intro:"هذا الدرس يغطي الركبة في أول 12 ساعة، والمأبض الذي يتكرر عند العدّائين. الرابط أن الاثنين يقاسان بالحمل والزمن: الركبة تحتاج تشخيصًا سريعًا لأن التورم المبكر يغيّر المعنى، والمأبض يحتاج قوة لامركزية وإحماءً متدرجًا لأن التكرار هو الخطر الحقيقي.",
 order:["العلامة التي تغيّر كل حاجة: التورم في أول 12 ساعة","الآلية تحكي القصة قبل الفحص","ما يحتاج تدخلًا عاجلًا","هل يحتاج كل مصاب رنينًا مغناطيسيًا فورًا؟","الناشئ ليس بالغًا صغيرًا","الوقاية: أرقام تستحق التوقف","العودة: معايير لا تاريخ","دور المدرب مع الركبة الحادة","أين تحدث ولماذا؟","كيف تبدو في الملعب؟","أقوى عامل خطر: الإصابة السابقة","التكرار: العدو الحقيقي","الإحماء: أول خط دفاع","القوة اللامركزية: الرقم الذي يستحق الحفظ","عوامل تُنسى: التعب والسطح والمعدات","علامات تحتاج تقييمًا","متى يفيد التصوير؟","التأهيل والعودة: معايير لا تاريخ","دور المدرب مع المأبض"],
 rename:{"دور المدرب|a":"دور المدرب مع الركبة الحادة","دور المدرب|b":"دور المدرب مع المأبض"}}
];
(function(){
 function sections(body){
 var out=[],cur=null;
 (body||[]).forEach(function(bl){
 if(bl&&bl[0]==="h"){cur={h:bl[1],items:[]};out.push(cur)}
 else{if(!cur){cur={h:null,items:[]};out.push(cur)}cur.items.push(bl)}
 });
 return out;
 }
 MERGES.forEach(function(m){
 var ia=-1,ib=-1,i;
 for(i=0;i<LESSONS.length;i++){if(LESSONS[i].id===m.a)ia=i;if(LESSONS[i].id===m.b)ib=i}
 if(ia<0||ib<0)return;
 var A=LESSONS[ia],B=LESSONS[ib];
 var secs=sections(A.body).map(function(x){x.src="a";return x})
 .concat(sections(B.body).map(function(x){x.src="b";return x}));
 secs.forEach(function(s){
 if(!s.h||!m.rename)return;
 if(m.rename[s.h])s.h=m.rename[s.h];
 var k=m.rename[s.h+"|"+s.src];
 if(k)s.h=k;
 });
 var qas=[],sums=[];
 secs.forEach(function(s){
 s.items=s.items.filter(function(b){if(b&&b[0]==="qa"){qas.push(b);return false}return true});
 });
 secs=secs.filter(function(s){
 if(s.h==="الخلاصة"){sums=sums.concat(s.items);return false}
 if(s.h==="أسئلة مراجعة"){s.items.forEach(function(b){qas.push(b)});return false}
 return true;
 });
 var byHead={},ordered=[];
 secs.forEach(function(s){
 var k=s.h||"__";
 if(byHead[k]){byHead[k].items=byHead[k].items.concat(s.items);return}
 byHead[k]=s;ordered.push(s);
 });
 if(m.fold)Object.keys(m.fold).forEach(function(from){
 var t=byHead[from],to=byHead[m.fold[from]];
 if(t&&to&&t!==to){to.items=to.items.concat(t.items);ordered=ordered.filter(function(x){return x!==t});delete byHead[from]}
 });
 var fin=[];
 function norm(h){return String(h||"").replace(/[\u064B-\u0652\u0670\u0640]/g,"").replace(/[؟?\s،:]/g,"").replace(/[\u0660-\u0669]/g,function(d){return String.fromCharCode(d.charCodeAt(0)-1584)})}
 if(m.order)m.order.forEach(function(h){
 var nh=norm(h),hit=null;
 for(var j=0;j<ordered.length;j++){var sh=norm(ordered[j].h);
 if(sh===nh||(sh&&nh.indexOf(sh)===0)||(nh&&sh.indexOf(nh)===0)){hit=ordered[j];break}}
 if(hit&&fin.indexOf(hit)<0)fin.push(hit);
 });
 ordered.forEach(function(s){if(fin.indexOf(s)<0)fin.push(s)});
 var seen={},body=[];
 function push(bl){var k=JSON.stringify(bl);if(seen[k])return;seen[k]=1;body.push(bl)}
 push(["p",m.intro]);
 fin.forEach(function(s){
 if(!s.items.length)return;
 if(s.h)push(["h",s.h]);
 s.items.forEach(push);
 });
 var qpairs=[];
 qas.forEach(function(b){(b.slice(1)||[]).forEach(function(pr){qpairs.push(pr)})});
 if(qpairs.length)body.push(["qa"].concat(qpairs));
 if(sums.length){body.push(["h","الخلاصة"]);sums.forEach(push)}
 A.body=body;
 var refs=(A.refs||[]).slice();
 (B.refs||[]).forEach(function(r){if(refs.indexOf(r)<0)refs.push(r)});
 A.refs=refs;A.ar=m.ar;A.en=m.en;A.mergedFrom=[m.a,m.b];
 LESSONS.splice(ib,1);
 LESSON_ALIAS[m.b]=m.a;
 try{if(typeof S!=="undefined"&&S&&S.done&&S.done[m.b]){S.done[m.a]=1}}catch(e){}
 });
})();

var $=function(s){return document.querySelector(s)};
var app=$("#app");
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
// ---------- local storage (all data stays on this device) ----------
var KEY="sirp_v1";
var S;
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){S={}}
S.done=S.done||{};S.bm=S.bm||{};S.notes=S.notes||{};S.quiz=S.quiz||[];S.rts=S.rts||{};S.seen=S.seen||{};S.last=S.last||null;S.ack=S.ack||false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function seen(k){S.seen[k]=1;save()}
// ---------- helpers ----------
var byId=function(arr,id){for(var i=0;i<arr.length;i++)if(arr[i].id===id)return arr[i]};
var DISC='<div class="warn"><b>تنبيه:</b> هذا التطبيق تعليمي وليس بديلًا عن الطبيب أو أخصائي العلاج الطبيعي المرخص. لا يقدم تشخيصًا طبيًا ولا برنامجًا فرديًا لحالة مصابة دون تقييم مهني.</div>';
function citeMark(html,refs){
 if(!html||html.indexOf("[[r:")<0)return html;
 return html.replace(/\[\[r:([a-z0-9_]+)\]\]/g,function(_,k){
 var r=REFS[k];if(!r)return "";
 var n=refs?refs.indexOf(k):-1;var lab=n>=0?String(n+1):"\u2022";
 var l=refLink(k);var t=esc(r.a+(r.y?" ("+r.y+")":""));
 return '<sup class="cite">'+(l?'<a href="'+esc(l)+'" target="_blank" rel="noopener" title="'+t+'">['+lab+']</a>':'['+lab+']')+'</sup>';
 });
}
var TYPEAR={"Range":"مدى الحركة","Range of Motion":"مدى الحركة","Mobility":"حركية","Isometric":"أيزومتريك","Eccentric":"إكسنتريك","Resistance":"مقاومة","Balance":"توازن","Plyometrics":"بلايومتريك","Neuromuscular":"عصبي عضلي","Sport-specific":"خاص بالرياضة","Core":"الجذع","Functional":"وظيفي","Proprioception":"حس الوضع","Isotonic":"أيزوتونيك","Landing Training":"تدريب الهبوط","Control":"تحكم","Concentric-Eccentric":"تقصير وإطالة","Anti-rotation":"مقاومة الدوران","Scapular control":"تحكم اللوح","Scapular":"لوح الكتف","Hip":"ورك","Knee":"ركبة","Ankle":"كاحل","Shoulder":"كتف","Neck":"رقبة","Trunk":"جذع","Posture":"قوام","Endurance":"تحمل","Power":"قدرة","Warm-up":"إحماء","Cool-down":"تهدئة","Stretching":"إطالة","Mobility drill":"تمرين حركية","Stability":"ثبات","Strength":"قوة","Agility":"رشاقة"};
function typeAr(v){return String(v==null?"":v).split("/").map(function(x){var k=x.trim();return TYPEAR[k]||k}).join(" / ")}
function licAr(v){var x=String(v==null?"":v);return x.replace(/Public domain/g,"ملك عام").replace(/modified by/g,"تعديل").replace(/Wikimedia Commons/g,"ويكيميديا كومنز").replace(/Wikipedia/g,"ويكيبيديا")}
var ARD="0123456789";
// ---------- عزل التعبيرات الرقمية المركّبة حتى لا تتقلب في العرض RTL ----------
var NUMX=/[0-9\u0660-\u0669]+[ \u00A0]?[%\u066A]|[0-9\u0660-\u0669]+(?:[ \u00A0]?[-\u2013\u2014\/:.][ \u00A0]?[0-9\u0660-\u0669]+[ \u00A0]?[%\u066A]?)+/g;
var NUMCOUNT=0;
function isolateNums(root){
 if(!root)return 0;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while(n=w.nextNode()){
 var t=n.nodeValue;if(!t||!/[0-9\u0660-\u0669]/.test(t))continue;
 var p=n.parentElement,skip=false;
 while(p&&p!==document.body){
 var tg=p.tagName;
 if(tg==="SCRIPT"||tg==="STYLE"||tg==="TEXTAREA"){skip=true;break}
 var cl=(p.getAttribute&&p.getAttribute("class"))||"";
 if(/(^|\s)numx(\s|$)/.test(cl)){skip=true;break}
 p=p.parentElement;
 }
 if(skip)continue;
 NUMX.lastIndex=0;if(NUMX.test(t))list.push(n);
 }
 list.forEach(function(node){
 var t=node.nodeValue,frag=document.createDocumentFragment(),last=0,m;
 NUMX.lastIndex=0;
 while((m=NUMX.exec(t))){
 if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
 var sp=document.createElement("span");sp.className="numx"+((m[0].match(/[-\u2013\u2014\/]/g)||[]).length>1?" plan":"");sp.textContent=m[0];
 frag.appendChild(sp);last=m.index+m[0].length;NUMCOUNT++;
 }
 if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
 node.parentNode.replaceChild(frag,node);
 });
 return NUMCOUNT;
}
function arabize(root){
 if(!root)return;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
 while(n=w.nextNode()){
 var t=n.nodeValue;if(!t||!/[0-9]/.test(t))continue;
 var p=n.parentElement,skip=false;
 while(p&&p!==document.body){
 var cl=(p.getAttribute&&p.getAttribute('class'))||'';
 if(/(^|\s)en(\s|$)/.test(cl)){skip=true;break}
 if(p.tagName==='SCRIPT'||p.tagName==='STYLE'){skip=true;break}
 p=p.parentElement;
 }
 if(skip)continue;
 n.nodeValue=t.replace(/[0-9\u0660-\u0669]+(?:[.\u066B,][0-9\u0660-\u0669]+)?/g,function(tok){
 if(tok==="0"||tok==="\u0660")return "\u0635\u0641\u0631";
 return tok.replace(/[0-9]/g,function(d){return ARD[+d]});
 });
 }
}

// ---------- رفع أي رقم عربي-هندي أصغر من 18 بكسل ----------
var DNLIFT=0;
function liftDigits(root){
 if(!root)return 0;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,list=[];
 while(n=w.nextNode()){
 var t=n.nodeValue;
 if(!t||!/[\u0660-\u0669]/.test(t))continue;
 var p=n.parentElement;if(!p)continue;
 var skip=false,q=p;
 while(q&&q!==document.body){
 var cl=(q.getAttribute&&q.getAttribute("class"))||"";
 if(/(^|\s)dn(\s|$)/.test(cl)||q.tagName==="SCRIPT"||q.tagName==="STYLE"){skip=true;break}
 q=q.parentElement;
 }
 if(skip)continue;
 var fs=parseFloat(getComputedStyle(p).fontSize)||0;
 if(fs<18)list.push(n);
 }
 list.forEach(function(node){
 var t=node.nodeValue,frag=document.createDocumentFragment(),last=0,m;
 var re=/[\u0660-\u0669]+(?:[\u066B.,][\u0660-\u0669]+)?/g;
 while((m=re.exec(t))){
 if(m.index>last)frag.appendChild(document.createTextNode(t.slice(last,m.index)));
 var sp=document.createElement("span");sp.className="dn";sp.textContent=m[0];
 frag.appendChild(sp);last=m.index+m[0].length;DNLIFT++;
 }
 if(last<t.length)frag.appendChild(document.createTextNode(t.slice(last)));
 if(last>0&&node.parentNode)node.parentNode.replaceChild(frag,node);
 });
 window.__dnLifted=DNLIFT;
 return list.length;
}

function refsHtml(ids){
 if(!ids||!ids.length)return "";
 return '<h2>المراجع التي قرأتها</h2><ol class="srcs">'+ids.map(function(id){
 var r=REFS[id];if(!r)return "";
 var l=refLink(id);
 return '<li><b>'+esc(r.ar||r.t)+'</b><div class="ref">'+esc(r.t)+'</div>'+
 '<div class="cap en">'+esc(r.a)+(r.y?" · "+r.y:"")+(r.j?" · "+esc(r.j):"")+'</div>'+
 '<div class="cap">نوع الدليل: '+esc(r.type)+'</div><div class="cap">حدود الاستنتاج: '+esc(r.limit)+'</div>'+
 (l?'<a class="btn s" href="'+esc(l)+'" target="_blank" rel="noopener">ابحث في المصادر</a>':'')+'</li>';
 }).join("")+'</ol>';
}
function bmBtn(k){var on=S.bm[k];return '<button class="btn s" data-bm="'+esc(k)+'">'+(on?" في المفضلة":" أضف للمفضلة")+'</button>'}
function noteBox(k){return '<h2>ملاحظاتي</h2><textarea id="note" rows="3" placeholder="ملاحظات خاصة تُحفظ على جهازك فقط">'+esc(S.notes[k]||"")+'</textarea>'}
function bindCommon(k){
 var b=app.querySelector("[data-bm]");if(b)b.onclick=function(){if(S.bm[k])delete S.bm[k];else S.bm[k]=1;save();b.textContent=S.bm[k]?" في المفضلة":" أضف للمفضلة"};
 var n=$("#note");if(n)n.oninput=function(){S.notes[k]=n.value;save()};
}
function row(t,v){return v?'<tr><th>'+t+'</th><td>'+v+'</td></tr>':""}
function list(a){return a&&a.length?'<ul>'+a.map(function(x){return '<li>'+esc(x)+'</li>'}).join("")+'</ul>':""}
// ---------- views ----------

var ICO={
 home:'<svg viewBox="0 0 24 24"><path d="M4 11l8-6 8 6"/><path d="M6.5 10v9h11v-9"/></svg>',
 body:'<svg viewBox="0 0 24 24"><path d="M8 4.5h8v3.5c0 2.2-1.6 3.4-4 3.4s-4-1.2-4-3.4z"/><path d="M9 12.2v7.3"/><path d="M15 12.2v7.3"/><path d="M9 15.5h6"/><path d="M9 18h6"/></svg>',
 torso:'<svg viewBox="0 0 24 24"><path d="M9 4h6l1.5 4-1.5 3 1.5 3v6H9v-6l1.5-3L9 8z"/><path d="M12 8v9"/></svg>',
 joint:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v5"/><path d="M12 16v5"/></svg>',
 injury:'<svg viewBox="0 0 24 24"><rect x="3.5" y="9" width="17" height="6" rx="2"/><path d="M9.5 9v6"/><path d="M14.5 9v6"/></svg>',
 exercise:'<svg viewBox="0 0 24 24"><path d="M4 8v8"/><path d="M7 6v12"/><path d="M17 6v12"/><path d="M20 8v8"/><path d="M7 12h10"/></svg>',
 test:'<svg viewBox="0 0 24 24"><path d="M5 19V9"/><path d="M12 19V5"/><path d="M19 19v-7"/></svg>',
 builder:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16"/><path d="M9 14h6"/></svg>',
 rts:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 12l4-4"/><path d="M12 12l-2 5"/></svg>',
 cases:'<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="2"/><path d="M9 7V5h6v2"/><path d="M12 11v4"/><path d="M10 13h4"/></svg>',
 quiz:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.7.3-1 .9-1 1.6"/><path d="M12 17h.01"/></svg>',
 glossary:'<svg viewBox="0 0 24 24"><path d="M5 5.5h9a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H5z"/><path d="M19 8v11"/></svg>',
 refs:'<svg viewBox="0 0 24 24"><path d="M7 4h7l4 4v12H7z"/><path d="M14 4v4h4"/><path d="M9.5 13h5"/><path d="M9.5 16h3"/></svg>',
 progress:'<svg viewBox="0 0 24 24"><path d="M4 18h16"/><rect x="6" y="11" width="3.5" height="6"/><rect x="11" y="8" width="3.5" height="9"/><rect x="16" y="13" width="3.5" height="4"/></svg>',
 more:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>'
};
var TITLES={home:"التأهيل الرياضي والإصابات",academy:"الأكاديمية العلمية",lesson:"درس",anatomy:"التشريح",body:"الجسم التفاعلي",joints:"المفاصل",joint:"مفصل",muscle:"عضلة",injuries:"موسوعة الإصابات",injury:"إصابة",exercises:"مكتبة التمارين",exercise:"تمرين",tests:"الاختبارات الوظيفية",test:"اختبار",builder:"مصمم البرامج",rts:"العودة للرياضة",cases:"محاكي الحالات",case:"حالة",quiz:"اختبارات المعرفة",glossary:"قاموس المصطلحات",refs:"المراجع العلمية",progress:"تقدمي",more:"المزيد",about:"عن التطبيق",bookmarks:"المفضلة",search:"بحث"};

var TILEICO={"#/anatomy":"torso","#/body":"body","#/joints":"joint","#/injuries":"injury","#/exercises":"exercise","#/tests":"test","#/builder":"builder","#/rts":"rts","#/cases":"cases","#/quiz":"quiz","#/glossary":"glossary","#/refs":"refs","#/progress":"progress"};
var TILECOL={"#/anatomy":"#c8102e","#/body":"#c8102e","#/joints":"#d97706","#/injuries":"#d97706","#/exercises":"#1f2328","#/tests":"#1f2328","#/builder":"#c8102e","#/rts":"#d97706","#/cases":"#1f2328","#/quiz":"#c8102e","#/glossary":"#1f2328","#/refs":"#d97706","#/progress":"#1f2328"};
var V={};
V.home=function(){
 var total=LESSONS.length,done=Object.keys(S.done).length;
 var last=S.last&&S.last.h?'<a class="card link" href="'+esc(S.last.h)+'"><small class="cap">استكمل آخر ما فتحته</small><br><b>'+esc(S.last.t)+'</b></a>':"";
 var ack=S.ack?"":'<div class="cap safety home-safety">في الطوارئ اتصل بالإسعاف (123).</div>';
 var tiles=[["#/anatomy","مختبر التشريح"],["#/body","الجسم التفاعلي"],["#/joints","ميكانيكا المفاصل"],["#/injuries","موسوعة الإصابات"],["#/exercises","مكتبة التمارين"],["#/tests","الاختبارات الوظيفية"],["#/builder","مصمم البرامج التعليمية"],["#/rts","العودة للرياضة"],["#/cases","محاكي الحالات"],["#/quiz","اختبارات المعرفة"],["#/glossary","قاموس المصطلحات"],["#/refs","المراجع العلمية"],["#/progress","تقدمي"]];
 return '<h1>مرحبًا</h1>'+last+
 '<div class="card"><b>تقدمي في الأكاديمية</b><div class="counter"><span class="num">'+done+'</span> من <span class="num">'+total+'</span> درس</div><div class="bar"><i style="width:'+Math.round(done/total*100)+'%"></i></div></div>'+
 '<form id="sf" role="search" class="card"><input id="q" type="search" placeholder="ابحث: عضلة، إصابة، تمرين، مصطلح..." autocomplete="off"></form>'+
 '<div class="grid">'+tiles.map(function(t,ix){var k=(TILEICO[t[0]]||"more");var c=TILECOL[t[0]]||"#d97706";var wide=(ix===tiles.length-1&&tiles.length%2===1)?" wide":"";return '<a class="tile'+wide+'" href="'+t[0]+'" style="border-top-color:'+c+';color:'+c+'"><span style="color:'+c+'">'+ICO[k]+'</span><b style="color:var(--ink)">'+t[1]+'</b></a>'}).join("")+'</div>'+
 '<h2>اختصارات</h2><div class="row"><a class="btn" href="#/injuries">ادرس إصابة جديدة</a><a class="btn s" href="#/body">افتح التشريح التفاعلي</a><a class="btn s" href="#/builder">أنشئ برنامجًا تعليميًا</a></div>'+ack;
};
V.more=function(){
 var items=[["#/joints","المفاصل"],["#/exercises","مكتبة التمارين"],["#/tests","الاختبارات الوظيفية"],["#/builder","مصمم البرامج"],["#/rts","العودة للرياضة"],["#/cases","محاكي الحالات"],["#/quiz","الاختبارات"],["#/glossary","القاموس"],["#/refs","المراجع"],["#/progress","تقدمي"],["#/bookmarks","المفضلة"],["#/about","عن التطبيق وحدوده"]];
 return '<h1>المزيد</h1>'+items.map(function(i){return '<a class="card link" href="'+i[0]+'"><b>'+i[1]+'</b></a>'}).join("");
};
V.about=function(){
 return '<h1>عن التطبيق وحدوده</h1>'+DISC+'<div class="card"><h3>ما الموجود الآن</h3><ul><li>'+MUSCLES.length+' عضلة ببيانات المنشأ والارتكاز والتعصيب والحركة.</li><li>'+INJURIES.length+' صفحات إصابات بتسعة أقسام علمية و16 بندًا.</li><li>'+CASES.length+' حالات تعليمية.</li><li>'+EXERCISES.length+' تمرينًا تأهيليًا (نصوص فقط).</li><li>'+TESTS.length+' اختبارات وظيفية.</li><li>'+LESSONS.length+' دروسًا، '+QUIZ.length+' سؤالًا، '+GLOSSARY.length+' مصطلحًا.</li></ul><h3>حدود حالية</h3><ul><li>كل تمرين مرسوم داخل التطبيق كشكل تخطيطي لكل خطوة، لا تصوير مختص.</li><li>بيانات العضلات من موسوعة تشريح مفتوحة، وقد روجعت مقابل كتاب تشريح مرجعي.</li><li>الأسماء العربية والنطق كتبهما المطوّر وتحتاج مراجعة لغوية/علمية.</li><li>لا يقدم التطبيق تشخيصًا ولا برنامجًا فرديًا؛ هذا حد مقصود لا نقص مؤقت.</li></ul><h3>الخصوصية</h3><p>كل ما تسجله (تقدم، ملاحظات، نتائج) يُحفظ على جهازك فقط ولا يُرسل لأي خادم. لا تُدخل بيانات صحية تعريفية لأشخاص آخرين.</p><button class="btn s" id="wipe">مسح كل بياناتي من هذا الجهاز</button></div>';
};
// anatomy
var REG={lower:"الطرف السفلي",upper:"الطرف العلوي",trunk:"الجذع"};
V.anatomy=function(p){
 var reg=p.get("r")||"",q=(p.get("q")||"").toLowerCase();
 var list_=MUSCLES.filter(function(m){return (!reg||m.region===reg)&&(!q||(m.en+" "+m.ar+" "+m.pron).toLowerCase().indexOf(q)>=0)});
 var ch='<div class="chips"><a class="pill '+(reg?"":"on")+'" href="#/anatomy">الكل</a>'+Object.keys(REG).map(function(k){return '<a class="pill '+(reg===k?"on":"")+'" href="#/anatomy?r='+k+'">'+REG[k]+'</a>'}).join("")+'</div>';
 return '<h1>مختبر التشريح الوظيفي</h1>'+ch+'<div class="cap"><span class="num">'+list_.length+'</span> عضلة · <a href="#/body">اختر من الجسم</a> · <a href="#/joints">المفاصل</a></div>'+
 list_.map(function(m){return '<a class="card link" href="#/muscle/'+m.id+'"><b>'+esc(m.ar)+'</b><div class="cap">النطق: '+esc(m.pron)+'</div></a>'}).join("");
};
V.muscle=function(p,id){
 var m=byId(MUSCLES,id);if(!m)return nf();seen("m:"+id);S.last={h:"#/muscle/"+id,t:m.ar};save();
 var inj=m.inj.map(function(i){var x=byId(INJURIES,i);return x?'<a class="pill r" href="#/injury/'+i+'">'+esc(x.ar)+'</a>':""}).join("");
 var ex=EXERCISES.filter(function(e){return INJURIES.some(function(j){return m.inj.indexOf(j.id)>=0&&j.ex.indexOf(e.id)>=0})}).slice(0,6).map(function(e){return '<a class="pill g" href="#/exercise/'+e.id+'">'+esc(e.ar)+'</a>'}).join("");
 var img=m.img?'<img class="thumb" loading="lazy" src="'+esc(m.img.src)+'" alt="'+esc(m.en)+'"><div class="cap">الصورة: <a href="'+esc(m.img.page)+'" target="_blank" rel="noopener">ويكيميديا كومنز</a> · '+esc(licAr(m.img.lic))+' · '+esc(licAr(m.img.by))+'</div>':'';
 return '<h1>'+esc(m.ar)+'</h1>'+(m.latin?'<div class="cap">الاسم اللاتيني: <span class="en">'+esc(m.latin)+'</span></div>':'')+'<div class="cap">النطق بالعربية: '+esc(m.pron)+'</div>'+img+
 '<div class="card"><table>'+row("الوظيفة (ملخص عربي)",esc(m.fn))+row("المنشأ",esc(m.origin))+row("الارتكاز",esc(m.insertion))+row("الحركة",esc(m.action))+row("التعصيب",esc(m.nerve))+row("التروية الدموية",esc(m.artery))+(m.antag?row("العضلات المضادة",esc(m.antag)):"")+'</table></div>'+
 (inj?'<h2>الإصابات المرتبطة</h2><div>'+inj+'</div>':"")+(ex?'<h2>تمارين مرتبطة</h2><div>'+ex+'</div>':"")+
 '<div class="warn">مصدر البيانات التشريحية: <a href="'+esc(m.wp)+'" target="_blank" rel="noopener">ويكيبيديا</a> (CC BY-SA). تحتاج مطابقة بكتاب تشريح. المعلومات المذكورة بالإنجليزية هي كما وردت في المصدر.</div>'+
 '<div class="row">'+bmBtn("m:"+id)+'</div>'+noteBox("m:"+id);
};
// 2D body
var ZONES=[
 {id:"neck",t:"الرقبة والكتف",sub:["shoulder"],inj:["rotator"],shape:'<rect x="105" y="62" width="40" height="22" rx="6"/>'},
 {id:"shoulderL",t:"الكتف",sub:["shoulder"],inj:["rotator"],shape:'<ellipse cx="82" cy="100" rx="22" ry="16"/>'},
 {id:"shoulderR",t:"الكتف",sub:["shoulder"],inj:["rotator"],shape:'<ellipse cx="168" cy="100" rx="22" ry="16"/>'},
 {id:"chest",t:"الصدر",sub:["chest"],inj:[],shape:'<rect x="98" y="88" width="54" height="40" rx="8"/>'},
 {id:"arm",t:"الذراع والساعد",sub:["arm","forearm"],inj:[],shape:'<rect x="55" y="112" width="22" height="90" rx="9"/><rect x="173" y="112" width="22" height="90" rx="9"/>'},
 {id:"abdomen",t:"البطن",sub:["abdomen"],inj:["lbp","groin"],shape:'<rect x="100" y="130" width="50" height="46" rx="8"/>'},
 {id:"back",t:"الظهر (يُعرض هنا تجاورًا)",sub:["back"],inj:["lbp"],shape:'<rect x="108" y="86" width="34" height="8" rx="4"/>'},
 {id:"hip",t:"الورك والألوية",sub:["glutes","pelvis"],inj:["lbp","groin"],shape:'<rect x="92" y="178" width="66" height="30" rx="10"/>'},
 {id:"adductors",t:"الأربية والمقرّبات",sub:["adductors"],inj:["groin"],shape:'<rect x="116" y="206" width="18" height="52" rx="8"/>'},
 {id:"thighF",t:"الفخذ الأمامي",sub:["thighfront"],inj:["quad","patellar"],shape:'<rect x="92" y="208" width="26" height="62" rx="10"/>'},
 {id:"thighB",t:"الفخذ الخلفي",sub:["thighback"],inj:["hamstring"],shape:'<rect x="132" y="208" width="26" height="62" rx="10"/>'},
 {id:"knee",t:"الركبة",sub:["thighfront","thighback"],inj:["acl","patellar"],shape:'<ellipse cx="105" cy="280" rx="15" ry="12"/><ellipse cx="145" cy="280" rx="15" ry="12"/>'},
 {id:"calf",t:"الساق (السمانة)",sub:["calf"],inj:["calf","achilles"],shape:'<rect x="132" y="294" width="26" height="62" rx="10"/>'},
 {id:"shin",t:"الساق الأمامية",sub:["shin"],inj:["ankle"],shape:'<rect x="92" y="294" width="26" height="62" rx="10"/>'},
 {id:"ankle",t:"الكاحل والقدم",sub:["shin"],inj:["ankle","achilles"],shape:'<ellipse cx="105" cy="370" rx="16" ry="10"/><ellipse cx="145" cy="370" rx="16" ry="10"/>'}
];
V.body=function(p){
 var z=p.get("z");var cur=ZONES.filter(function(a){return a.id===z})[0];
 var svg='<svg viewBox="0 0 250 395" xmlns="http://www.w3.org/2000/svg"><ellipse cx="125" cy="38" rx="24" ry="28" fill="#13243b" stroke="#24415f"/><rect x="85" y="84" width="80" height="130" rx="30" fill="#0f2037" stroke="#24415f"/><rect x="88" y="206" width="30" height="170" rx="14" fill="#0f2037" stroke="#24415f"/><rect x="132" y="206" width="30" height="170" rx="14" fill="#0f2037" stroke="#24415f"/>'+
 ZONES.map(function(a){return '<a href="#/body?z='+a.id+'"><g class="zone'+(cur&&cur.id===a.id?' on':'')+'" fill-opacity=".55">'+a.shape+'</g></a>'}).join("")+'</svg>';
 var out='<h1>الجسم التفاعلي (2D)</h1><div class="cap">رسم تخطيطي ثنائي الأبعاد للتنقل بين المناطق وليس نموذجًا ثلاثي الأبعاد. اضغط على منطقة.</div><div class="body">'+svg+'</div>';
 if(!cur){out+='<h2>المناطق</h2>'+ZONES.map(function(z){var n=MUSCLES.filter(function(m){return z.sub.indexOf(m.sub)>=0}).length;return '<a class="card link" href="#/body?z='+z.id+'"><b>'+esc(z.t)+'</b><span class="pill">'+(window.arCount?arCount(n,'muscle'):(n+' عضلة'))+'</span>'+(z.inj.length?'<span class="pill r">'+(window.arCount?arCount(z.inj.length,'injury'):(z.inj.length+' إصابة'))+'</span>':'')+'</a>'}).join("");}
 if(cur){
 var ms=MUSCLES.filter(function(m){return cur.sub.indexOf(m.sub)>=0});
 out+='<h2>'+cur.t+'</h2>'+(ms.length?ms.map(function(m){return '<a class="card link" href="#/muscle/'+m.id+'"><b>'+esc(m.ar)+'</b></a>'}).join(""):"")+
 (cur.inj.length?'<h3>إصابات مرتبطة</h3>'+cur.inj.map(function(i){var x=byId(INJURIES,i);return '<a class="pill r" href="#/injury/'+i+'">'+esc(x.ar)+'</a>'}).join(""):"")+'<div class="cap">ملاحظة: التقسيم بالتقريب لأغراض التعلم.</div>';
 }
 out+='<div class="chips" style="margin-top:10px"><a class="pill" href="#/body?z=back">الظهر</a><a class="pill" href="#/body?z=hip">الورك والألوية</a><a class="pill" href="#/anatomy?r=trunk">كل عضلات الجذع</a></div>';
 return out;
};
var JOINT_INJ={knee:["acl","patellar"],ankle:["ankle","achilles"],hip:["groin"],shoulder:["rotator"],spine:["lbp"],elbow:[],wrist:[]};
V.joints=function(){
 var rows=JOINTS.map(function(j){
  var ins=(JOINT_INJ[j.id]||[]).map(function(x){var o=byId(INJURIES,x);return o?'<a class="pill" href="#/injury/'+o.id+'">'+esc(o.ar)+'</a>':''}).join("");
  return '<a class="card link" href="#/joint/'+j.id+'"><b>'+esc(j.ar)+'</b><span class="pill">'+esc(j.en)+'</span>'+
   '<div class="cap">العظام: '+esc(j.bones)+'</div>'+
   '<div class="cap">الحركة: '+esc(j.mov)+'</div>'+
   (ins?'<div class="cap">إصابات مرتبطة: '+ins+'</div>':'')+
  '</a>';
 }).join("");
 var withInj=Object.keys(JOINT_INJ).filter(function(k){return (JOINT_INJ[k]||[]).length}).length;
 return '<h1>ميكانيكا المفاصل</h1><div class="cap"><span class="num">'+JOINTS.length+'</span> مفصل · '+withInj+' منها لها إصابات مرتبطة في الموسوعة. اختر مفصلاً تشوف عظامه وحركته والإصابات المرتبطة به.</div>'+rows;
};
V.joint=function(p,id){var j=byId(JOINTS,id);if(!j)return nf();seen("j:"+id);S.last={h:"#/joint/"+id,t:j.ar};save();
 var rel=INJURIES.filter(function(i){return (id==="knee"&&(i.id==="acl"||i.id==="patellar"))||(id==="ankle"&&(i.id==="ankle"||i.id==="achilles"))||(id==="hip"&&i.id==="groin")||(id==="shoulder"&&i.id==="rotator")||(id==="spine"&&i.id==="lbp")});
 return '<h1>'+esc(j.ar)+'</h1>'+'<div class="card"><table>'+row("العظام",esc(j.bones))+row("الأربطة",esc(j.lig))+row("الحركات",esc(j.mov))+row("الثبات",esc(j.stab))+row("اضطرابات شائعة",esc(j.dis))+'</table></div>'+(rel.length?'<h2>إصابات مرتبطة</h2>'+rel.map(function(i){return '<a class="pill r" href="#/injury/'+i.id+'">'+esc(i.ar)+'</a>'}).join(""):"")+refsHtml(j.ref)+bmBtn("j:"+id)};
// injuries
V.injuries=function(p){
 var c=p.get("c")||"";var l=INJURIES.filter(function(i){return !c||i.cat===c});
 return '<h1>موسوعة الإصابات الرياضية</h1><div class="chips"><a class="pill '+(c?"":"on")+'" href="#/injuries">الكل</a>'+Object.keys(INJ_CATS).map(function(k){return '<a class="pill '+(c===k?"on":"")+'" href="#/injuries?c='+k+'">'+INJ_CATS[k]+'</a>'}).join("")+'</div>'+
 l.map(function(i){return '<a class="card link" href="#/injury/'+i.id+'"><b>'+esc(i.ar)+'</b><span class="pill">'+esc(i.region)+'</span>'+(S.seen["i:"+i.id]?'<span class="pill g">تمت دراستها</span>':'')+'</a>'}).join("");
};
function sec(n,t,body){return body?'<h2>'+n+'. '+t+'</h2>'+body:""}
V.injury=function(p,id){var i=byId(INJURIES,id);if(!i)return nf();seen("i:"+id);S.last={h:"#/injury/"+id,t:i.ar};save();
 var ph='<table>'+i.phases.map(function(x){return '<tr><th>المرحلة '+x[0]+'</th><td><b>'+esc(x[1])+'</b><br>'+esc(x[2])+'</td></tr>'}).join("")+'</table><div class="cap">هذه المراحل إطار تعليمي وليست جدولًا ثابتًا ولا تضمن مدة تعافٍ.</div>';
 var ex=i.ex.map(function(e){var x=byId(EXERCISES,e);return x?'<a class="pill g" href="#/exercise/'+e+'">'+esc(x.ar)+'</a>':""}).join("");
 var mu=i.muscles.map(function(e){var x=byId(MUSCLES,e);return x?'<a class="pill" href="#/muscle/'+e+'">'+esc(x.ar)+'</a>':""}).join("");
 return '<h1>'+esc(i.ar)+'</h1><div class="cap">النطق: '+esc(i.pron)+'</div>'
 sec(1,"التعريف",'<p>'+esc(i.def)+'</p>')+sec(2,"التركيب التشريحي المرتبط",'<p>'+esc(i.anat)+'</p>'+(mu?'<div>'+mu+'</div>':""))+sec(3,"آلية حدوث الإصابة",list(i.mech))+sec(4,"عوامل الخطورة",list(i.risk))+sec(5,"الأعراض والعلامات الشائعة",list(i.signs))+sec(6,"الفحوصات التي يجريها المختص",list(i.exam))+sec(7,"الاختبارات الخاصة",list(i.special))+sec(8,"وسائل التقييم الطبي",list(i.assess))+sec(9,"خيارات التدخل العلاجي العامة",list(i.interv))+sec(10,"مراحل التأهيل وأهداف كل مرحلة (11)",ph)+sec(12,"أمثلة التمارين",'<div>'+ex+'</div>')+sec(13,"معايير التقدم",list(i.prog))+sec(14,"معايير العودة للنشاط",list(i.rts))+sec(15,"الوقاية",list(i.prev))+
 '<div class="cap safety"><b>مفيش تشخيص قطعي من الأعراض.</b> الألم المفاجئ الشديد أو التنميل أو الضعف أو التورم السريع أو العجز عن تحميل الوزن: راجع الطبيب. <a href="#/lesson/l_fa1">الإسعاف</a></div>'+
 '<div class="card"><b>حدود الدليل:</b> '+esc(i.limits)+'</div>'+
 '<h2>16. المراجع</h2>'+refsHtml(i.refs).replace('<h2>المراجع</h2>',"")+
 '<div class="row">'+bmBtn("i:"+id)+'<a class="btn s" href="#/builder?i='+id+'">افتح في مصمم البرامج</a></div>'+noteBox("i:"+id);
};
// exercises
V.exercises=function(p){
 var t=p.get("t")||"";var types=[["Range","مدى الحركة"],["Mobility","حركية"],["Isometric","أيزومتريك"],["Eccentric","إكسنتريك"],["Resistance","مقاومة"],["Balance","توازن"],["Plyometrics","بلايومتريك"],["Neuromuscular","عصبي عضلي"],["Sport-specific","خاص بالرياضة"],["Core","الجذع"]];
 var l=EXERCISES.filter(function(e){return !t||e.type.indexOf(t)>=0});
 return '<h1>مكتبة التمارين التأهيلية</h1><div class="chips"><a class="pill '+(t?"":"on")+'" href="#/exercises">الكل</a>'+types.map(function(k){return '<a class="pill '+(t===k[0]?"on":"")+'" href="#/exercises?t='+k[0]+'">'+k[1]+'</a>'}).join("")+'</div>'+
 l.map(function(e){return '<a class="card link" href="#/exercise/'+e.id+'"><b>'+esc(e.ar)+'</b><span class="pill">'+esc(typeAr(e.type))+'</span><span class="pill y">'+esc(e.level)+'</span></a>'}).join("")+
 '<div class="warn">'+EXERCISES.length+' تمرينًا؛ نصوص فقط، بلا صور أو فيديو بعد. لا يُفترض أن تمرينًا مناسب لكل إصابة في المنطقة نفسها.</div>';
};
V.exercise=function(p,id){var e=byId(EXERCISES,id);if(!e)return nf();seen("e:"+id);S.last={h:"#/exercise/"+id,t:e.ar};save();
 var src=e.src==="general"?'<div class="warn">المصدر: وصف تعليمي عام كتبه المطوّر؛ <b>يحتاج مراجعة</b>، ولم يُنسب لدراسة محددة.</div>':refsHtml([e.src]);
 return '<h1>'+esc(e.ar)+'</h1>+<div class="cap safety">الرسومات مرسومة داخل التطبيق كشكل تخطيطي لكل خطوة، وليست تصوير مختص. لا تنفذ تمرينًا تأهيليًا لإصابة دون إشراف مختص.</div>'+
 (window.EXKEYS&&EXKEYS[id]?'<h2>الحركة خطوة بخطوة</h2><div class="card" id="exa"><div id="exv"></div><div class="cap" id="exc" style="font-size:14px;color:var(--tx);margin-top:6px"></div><div class="row"><button class="btn s" id="exp" type="button">إيقاف مؤقت</button></div></div>':'')+'<div class="card"><table>'+row("النوع",esc(typeAr(e.type)))+row("المستوى",esc(e.level))+row("العضلات المستهدفة",esc(e.muscles))+row("الهدف الوظيفي",esc(e.goal))+row("وضع البداية",esc(e.start))+row("طريقة التنفس",esc(e.breath))+row("الأدوات",esc(e.equip))+row("المرحلة التي قد يُستخدم فيها",esc(e.phase))+'</table></div>'+
 '<h2>خطوات التنفيذ</h2>'+e.steps.map(function(s,i){var im=(window.EXIMG&&EXIMG[id]&&EXIMG[id][i])||"";return '<div class="card">'+im+'<p><b>'+(i+1)+'.</b> '+esc(s)+'</p></div>'}).join("")+'<h2>الأخطاء الشائعة</h2>'+list(e.errors)+'<h2>التعديلات</h2>'+list(e.mods)+'<div class="alert"><b>احتياطات السلامة:</b> '+esc(e.caution)+'</div><h2>مصدر المعلومة</h2>'+src+'<div class="row">'+bmBtn("e:"+id)+'</div>';
};

// exercise animation player: interpolates between keyframe poses (no network)
function exAnim(id){var box=document.getElementById("exv");if(!box||!window.EXKEYS||!EXKEYS[id])return;var K=EXKEYS[id],E0=byId(EXERCISES,id);
 var cap=document.getElementById("exc"),btn=document.getElementById("exp");
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function mix(a,b,t){var o={},k;for(k in a)o[k]=a[k];for(k in b){var x=a[k],y=b[k];if(x==null){o[k]=y}else if(typeof y==="number"&&typeof x==="number"){o[k]=x+(y-x)*t}else if(Object.prototype.toString.call(y)==="[object Array]"&&typeof y[0]==="number"&&x&&typeof x[0]==="number"){o[k]=[x[0]+(y[0]-x[0])*t,x[1]+(y[1]-x[1])*t]}else{o[k]=t>.5?y:x}}return o}
 var MOVE=1400,HOLD=900,n=K.length,total=HOLD+(n)*(MOVE+HOLD),playing=!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches),t0=null,off=0,last=-1,lastStep=-1;
 function frame(el){var T=el%total,i,pose,step;
 if(T<HOLD){pose=K[0][1];step=K[0][0]}
 else{T-=HOLD;i=Math.floor(T/(MOVE+HOLD));var r=T-i*(MOVE+HOLD),from=K[i][1],to=K[(i+1)%n][1];step=K[(i+1)%n][0];
 if(i===n-1&&n>1){step=K[0][0]}
 if(r<MOVE){pose=mix(from,to,ease(r/MOVE))}else{pose=to}}
 if(Math.abs(el-last)>=0 ){box.innerHTML=EXFRAME(id,Math.max(0,step),pose);last=el}
 if(step!==lastStep){lastStep=step;cap.textContent=step<0?"وضع البداية":(step+1)+". "+E0.steps[step]}}
 function loop(ts){if(!document.body.contains(box))return;if(playing){if(t0===null)t0=ts-off;off=ts-t0;frame(off)}requestAnimationFrame(loop)}
 window.__exFrame=frame;frame(0);btn.onclick=function(){playing=!playing;btn.textContent=playing?"إيقاف مؤقت":"تشغيل";if(playing)t0=null};
 if(!playing)btn.textContent="تشغيل";requestAnimationFrame(loop)}
// tests
V.tests=function(){return '<h1>مركز الاختبارات الوظيفية</h1>'+TESTS.map(function(t){return '<a class="card link" href="#/test/'+t.id+'"><b>'+esc(t.ar)+'</b></a>'}).join("")+'<div class="warn">لا تُحدَّد درجات نجاح موحدة لكل الأعمار والرياضات والإصابات.</div>'};
V.test=function(p,id){var t=byId(TESTS,id);if(!t)return nf();seen("t:"+id);S.last={h:"#/test/"+id,t:t.ar};save();
 var rec=S.notes["tres:"+id]||"";
 return '<h1>'+esc(t.ar)+'</h1>+<div class="card"><table>'+row("الهدف",esc(t.goal))+row("الأدوات",esc(t.equip))+row("طريقة القياس",esc(t.measure))+row("تسجيل النتيجة",esc(t.record))+row("شروط الاختبار",esc(t.cond))+'</table></div><h2>خطوات التنفيذ</h2><ol>'+t.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ol><h2>الأخطاء المحتملة</h2>'+list(t.errors)+'<div class="alert"><b>حدود تفسير النتيجة:</b> '+esc(t.limit)+'</div>'+
 '<h2>سجل نتائجي (على جهازك فقط)</h2><textarea id="tres" rows="3" placeholder="مثال: الجانب الأيمن / الأيسر / التاريخ">'+esc(rec)+'</textarea>'+refsHtml(t.refs)};
// academy
V.academy=function(){
 return '<h1>الأكاديمية العلمية</h1>'+MODULES.map(function(m){var ls=LESSONS.filter(function(l){return l.mod===m.id});var d=ls.filter(function(l){return S.done[l.id]}).length;
 var body=ls.length?ls.map(function(l){return '<a class="card link" href="#/lesson/'+l.id+'"><b>'+esc(l.ar)+'</b> '+(S.done[l.id]?'<span class="pill g">تم</span>':'')+(l.status==="outline"?'<span class="pill y">مختصر</span>':'')+'</a>'}).join(""):'<div class="cap">لا دروس بعد.</div>';
 return '<h2>'+m.n+'. '+esc(m.ar)+' </h2><div class="bar"><i style="width:'+(ls.length?Math.round(d/ls.length*100):0)+'%"></i></div>'+body}).join("");
};
function renderBody(l){
 var C=function(x){return citeMark(esc(x),l.refs)};
 var out=[],i=0;
 var allErr=l.body.filter(function(b){return b&&b[0]==="err"}).map(function(b){return b[1]});
 var errDone=false;
 while(i<l.body.length){
 var b=l.body[i];if(!b){i++;continue}
 var t=b[0];
 if(t==="err"){
 if(!errDone&&allErr.length){errDone=true;
 out.push('<div class="warn"><b>أخطاء شائعة:</b><ol class="errs">'+allErr.map(function(x){return '<li>'+C(x)+'</li>'}).join("")+'</ol></div>')}
 i++;continue}
 if(t==="h"){out.push('<h2>'+esc(b[1])+'</h2>');i++;continue}
 if(t==="ul"){out.push('<ul>'+b.slice(1).map(function(x){return '<li>'+C(x)+'</li>'}).join("")+'</ul>');i++;continue}
 if(t==="ol"){out.push('<ol>'+b.slice(1).map(function(x){return '<li>'+C(x)+'</li>'}).join("")+'</ol>');i++;continue}
 if(t==="ex"){out.push('<div class="card"><b>مثال:</b> '+C(b[1])+'</div>');i++;continue}
 if(t==="def"){out.push('<div class="card"><b>'+esc(b[1])+'</b>: '+C(b[2])+'</div>');i++;continue}
 if(t==="rt"){out.push('<div class="rt">'+b.slice(1).map(function(x){return '<div class="ri">'+esc(x)+'</div>'}).join("")+'</div>');i++;continue}
 if(t==="svg"){out.push('<div class="card">'+b[1]+'<div class="cap">'+esc(b[2]||"")+'</div></div>');i++;continue}
 if(t==="qa"){out.push('<h2>أسئلة مراجعة</h2>'+b.slice(1).map(function(pr,ix){var uid=l.id+"_"+ix;return '<details class="q" id="qa_'+uid+'"><summary>'+(ix+1)+'. '+esc(pr[0])+'</summary><div class="ans" style="margin-top:8px">'+C(pr[1])+'</div></details>'}).join(""));i++;continue}
 if(t==="p"){out.push((!l._leadDone?(l._leadDone=1,'<p class="lead">'):'<p>')+C(b[1])+'</p>');i++;continue}
 out.push('<p>'+C(b[1])+'</p>');i++;
 }
 return out.join("");
}
V.lesson=function(p,id){var l=byId(LESSONS,id);if(!l)return nf();seen("l:"+id);S.last={h:"#/lesson/"+id,t:l.ar};save();
 var leadDone=false;
 var body=renderBody(l);
 return '<div class="card lv"><h1>'+esc(l.ar)+'</h1>'+'<div class="cap lmeta">طول الدرس: '+(function(){var w=0;(l.body||[]).forEach(function(b){b.slice(1).forEach(function(x){if(typeof x==="string"){w+=x.replace(/\[\[r:[a-z0-9_]+\]\]/g," ").split(/\s+/).filter(Boolean).length}else if(Array.isArray(x)){x.forEach(function(y){w+=String(y).split(/\s+/).filter(Boolean).length})}})});return w})()+' كلمة · مراجع: '+((l.refs||[]).length)+'</div></div>'+(l.emergency?'<div class="cap safety"><b>في الطوارئ:</b> اطلب الإسعاف فورًا. صفحة تعليمية، وليست تدريبًا على الإسعافات الأولية.</div>':'')+body+refsHtml(l.refs)+
 '<div class="note">كل رقم في هذا الدرس مأخوذ من مصدره المذكور أعلاه، والرأي الشخصي مكتوب بجانبه «استنتاج مني».</div>'+
 '<div class="row"><button class="btn g" id="done">'+(S.done[id]?' تم (إلغاء)':'تعليم كمكتمل')+'</button>'+bmBtn("l:"+id)+'</div>'+noteBox("l:"+id);
};
// builder
V.builder=function(p){
 var iid=p.get("i")||INJURIES[0].id,ph=parseInt(p.get("p")||"1",10),lv=p.get("l")||"",sp=p.get("s")||"كرة القدم";
 var inj=byId(INJURIES,iid);var phr=inj.phases[ph-1];
 var ex=inj.ex.map(function(e){return byId(EXERCISES,e)}).filter(function(e){if(!e)return false;var r=e.phase.split("-");var a=parseInt(r[0],10),b=parseInt(r[r.length-1],10);return ph>=a&&ph<=b});
 var opt=function(a,v){return a.map(function(x){return '<option value="'+esc(x[0])+'"'+(String(x[0])===String(v)?" selected":"")+'>'+esc(x[1])+'</option>'}).join("")};
 var GEN={"1":["حماية النسج وتخفيف الأعراض","تجنب ما يثير الألم، حركة لطيفة، إدارة التورم."],"2":["استعادة الحركة","مدى حركة بلا ألم حاد."],"3":["بناء القوة","متساوي القياس ثم متدرج."],"4":["تحكم عصبي عضلي","توازن وتحكم الحوض والركبة."],"5":["تدريب وظيفي","مهام يومية ثم جري وقفز بحسب التقييم."],"6":["تأهيل خاص بالرياضة","مهارات اللعبة بالتدرج."],"7":["العودة للرياضة","بقرار الفريق الطبي ومعايير موضوعية."]};
 return '<h1>مصمم البرامج التعليمية للتأهيل</h1>+'+
 '<div class="card"><label>الإصابة</label><select id="bi">'+opt(INJURIES.map(function(i){return [i.id,i.ar]}),iid)+'</select><label>المرحلة</label><select id="bp">'+opt([1,2,3,4,5,6,7].map(function(x){return [x,"المرحلة "+x+": "+GEN[x][0]]}),ph)+'</select><label>المستوى الوظيفي</label><select id="bl">'+opt([["","—"],["بداية","بداية"],["متوسط","متوسط"],["متقدم","متقدم"]],lv)+'</select><label>النشاط الرياضي</label><select id="bs">'+opt([["كرة القدم","كرة القدم"],["رياضات أخرى","رياضات أخرى"]],sp)+'</select></div>'+
 '<div class="card"><h3>المنطقة: '+esc(inj.region)+'</h3><h3>الهدف العام للمرحلة</h3><p>'+esc(GEN[ph][1])+'</p><h3>الخاص بهذه الإصابة</h3><p><b>'+esc(phr[1])+':</b> '+esc(phr[2])+'</p>'+
 (ph===7?'<h3>متطلبات العودة</h3>'+list(inj.rts):'<h3>مؤشرات التقدم (عامة للإصابة)</h3>'+list(inj.prog))+
 '<h3>أمثلة تمارين تُدرس في هذه المرحلة</h3>'+(ex.length?ex.map(function(e){return '<a class="pill g" href="#/exercise/'+e.id+'">'+esc(e.ar)+'</a>'}).join(""):'<div class="cap">لا تمارين مدرجة لهذه المرحلة في هذه الإصابة بعد.</div>')+
 '<h3>أسباب عدم التقدم (عامة)</h3><ul><li>حمل أعلى من تحمل النسيج</li><li>ألم أو تورم متزايد</li><li>ضعف الالتزام أو عدم كفاية الراحة والنوم</li><li>تقييم أو تشخيص يحتاج مراجعة المختص</li></ul><h3>احتياطات السلامة</h3><ul><li>توقف عند ألم حاد أو تنميل أو ضعف مفاجئ وراجع الطبيب</li><li>لا تنتقل للمرحلة التالية دون تقييم</li></ul></div>'+refsHtml(inj.refs);
};
V.cases=function(){return '<h1>محاكي الحالات التعليمية</h1><div class="cap">'+CASES.length+' حالة. كل حالة تبدأ بقصة قصيرة وأسئلة، وتكتب إجابتك قبل ما تكشف التفسير.</div>'+CASES.map(function(c){var inj=byId(INJURIES,c.inj);return '<a class="card link" href="#/case/'+c.id+'"><b>'+esc(c.ar)+'</b>'+(inj?'<span class="pill">'+esc(inj.ar)+'</span>':'')+'<div class="cap">'+esc(c.intro)+'</div><div class="cap">'+c.steps.length+' أسئلة</div></a>'}).join("")};
V.case=function(p,id){var c=byId(CASES,id);if(!c)return nf();seen("c:"+id);
 return '<h1>'+esc(c.ar)+'</h1>+<div class="card">'+esc(c.intro)+'</div>'+c.steps.map(function(s,i){return '<div class="card"><b>'+(i+1)+'. '+esc(s.q)+'</b><textarea rows="2" placeholder="اكتب إجابتك ثم اكشف التفسير" data-ans="'+i+'"></textarea><button class="btn s" data-rev="'+i+'">اكشف التفسير</button><div class="rev" id="rv'+i+'" style="display:none;margin-top:6px">'+esc(s.a)+'</div></div>'}).join("")+'<div class="warn">حالة تعليمية افتراضية وليست توصية لتشخيص أو علاج لاعب فعلي. <a href="#/injury/'+c.inj+'">صفحة الإصابة</a></div>'+refsHtml(c.refs)};
// RTS
var RTS_ITEMS=["الأعراض","المدى الحركي","القوة","التوازن","الأداء الوظيفي","الثقة الحركية","التحمل","متطلبات الرياضة","الاستعداد النفسي","رأي الفريق الطبي"];
V.rts=function(){
 var st=S.rts;var cnt={ok:0,no:0,na:0};RTS_ITEMS.forEach(function(k){var v=st[k]||"na";cnt[v]=(cnt[v]||0)+1});
 var rows=RTS_ITEMS.map(function(k,idx){var v=st[k]||"na";var name="r"+idx;
 return '<div class="card"><b>'+k+'</b><div class="seg" style="margin-top:6px">'+[["ok","مؤشر متوفر ومحقق"],["no","متوفر وغير محقق"],["na","غير متوفر / لم يُقَس"]].map(function(o){return '<label><input type="radio" name="'+name+'" data-k="'+k+'" value="'+o[0]+'"'+(v===o[0]?" checked":"")+'><span>'+o[1]+'</span></label>'}).join("")+'</div></div>'}).join("");
 var miss=RTS_ITEMS.filter(function(k){return (st[k]||"na")==="na"});var no=RTS_ITEMS.filter(function(k){return st[k]==="no"});
 return '<h1>مركز العودة للرياضة</h1>+<div class="card"><h3>ثلاث مراحل</h3><ul><li><b>العودة للمشاركة (Return to Participation):</b> المشاركة بنشاط معدل.</li><li><b>العودة للرياضة (Return to Sport):</b> العودة للرياضة نفسها.</li><li><b>العودة للأداء (Return to Performance):</b> العودة لمستوى الأداء السابق أو أعلى.</li></ul><a href="#/lesson/l_rts1">اقرأ الدرس</a></div>'+
 '<h2>قائمة التقييم</h2>'+rows+'<div class="card"><h3>تقرير المؤشرات</h3><div class="row"><span class="pill g">محققة: '+cnt.ok+'</span><span class="pill y">غير محققة: '+(cnt.no||0)+'</span><span class="pill r">غير متوفرة: '+(cnt.na||0)+'</span></div>'+(no.length?'<p>غير محققة: '+no.join("، ")+'</p>':"")+(miss.length?'<p>مؤشرات مفقودة: '+miss.join("، ")+'</p>':"")+'<div class="alert"><b>هذا التقرير ليس موافقة طبية بالعودة للملاعب.</b> القرار للفريق الطبي.</div></div>'+refsHtml(["ardern16","grindem16"]);
};
// quiz
var QS=null;
V.quiz=function(p){
 var m=p.get("m")||"";
 if(!QS||QS.mod!==m||p.get("new")){var pool=QUIZ.filter(function(q){return !m||q.mod===m});QS={mod:m,i:0,score:0,pool:pool.slice().sort(function(){return Math.random()-.5}),ans:null}}
 var chips='<div class="chips"><a class="pill '+(m?"":"on")+'" href="#/quiz?new=1">الكل</a>'+MODULES.filter(function(x){return QUIZ.some(function(q){return q.mod===x.id})}).map(function(x){return '<a class="pill '+(m===x.id?"on":"")+'" href="#/quiz?m='+x.id+'&new=1">'+esc(x.ar)+'</a>'}).join("")+'</div>';
 if(!QS.pool.length)return '<h1>اختبارات المعرفة</h1>'+chips+'<div class="card">لا أسئلة لهذه الوحدة بعد.</div>';
 if(QS.i>=QS.pool.length){S.quiz.push({t:Date.now(),m:m,s:QS.score,n:QS.pool.length});save();var sc=QS.score,n=QS.pool.length;QS=null;return '<h1>النتيجة</h1><div class="card"><h2>'+sc+' / '+n+'</h2><div class="bar"><i style="width:'+Math.round(sc/n*100)+'%"></i></div><a class="btn" href="#/quiz?new=1">اختبار جديد</a></div>'}
 var q=QS.pool[QS.i];
 return '<h1>اختبارات المعرفة</h1>'+chips+'<div class="cap">سؤال '+(QS.i+1)+' من '+QS.pool.length+' · النتيجة '+QS.score+'</div><div class="card"><b>'+esc(q.q)+'</b>'+q.o.map(function(o,i){return '<button class="opt" data-a="'+i+'">'+esc(o)+'</button>'}).join("")+'<div id="fb"></div></div>';
};
V.glossary=function(p){var q=(p.get("q")||"").toLowerCase();var l=GLOSSARY.filter(function(g){return !q||g.join(" ").toLowerCase().indexOf(q)>=0});
 return '<h1>قاموس المصطلحات</h1><div class="cap">النطق العربي تقريبي ويحتاج مراجعة.</div><div class="card"><table>'+l.map(function(g){return '<tr><th class="en">'+esc(g[0])+'</th><td><b>'+esc(g[2])+'</b><div class="cap">النطق: '+esc(g[1])+'</div></td></tr>'}).join("")+'</table></div>'};
V.refs=function(){return '<h1>المراجع العلمية</h1><div class="cap">كل مرجع تم التحقق من وجوده عبر قاعدة كروسريف (Crossref) بتاريخ 3 ديسمبر 2026. لا مراجع من السوشيال ميديا.</div>'+refsHtml(Object.keys(REFS)).replace('<h2>المراجع</h2>',"")};
V.bookmarks=function(){var k=Object.keys(S.bm);var out=k.map(function(x){var t=x.split(":");var m={m:["muscle",MUSCLES],i:["injury",INJURIES],e:["exercise",EXERCISES],l:["lesson",LESSONS],j:["joint",JOINTS]}[t[0]];if(!m)return "";var o=byId(m[1],t[1]);return o?'<a class="card link" href="#/'+m[0]+'/'+t[1]+'"><b>'+esc(o.ar)+'</b></a>':""}).join("");return '<h1>المفضلة</h1>'+(out||'<div class="card">لا عناصر بعد.</div>')};
V.progress=function(){
 var rows=MODULES.map(function(m){var ls=LESSONS.filter(function(l){return l.mod===m.id});var d=ls.filter(function(l){return S.done[l.id]}).length;var pct=ls.length?Math.round(d/ls.length*100):0;return '<div class="card"><div class="row"><b>'+esc(m.ar)+'</b><span class="pill pct"><span class="num">'+d+'</span> / <span class="num">'+ls.length+'</span></span></div><div class="bar"><i style="width:'+pct+'%"></i></div></div>'}).join("");
 var q=S.quiz.slice(-5).reverse().map(function(x){return '<tr><td>'+new Date(x.t).toLocaleDateString("ar-EG")+'</td><td>'+x.s+' / '+x.n+'</td></tr>'}).join("");
 var c=function(p){return Object.keys(S.seen).filter(function(k){return k.indexOf(p)===0}).length};
 return '<h1>تقدمي</h1><div class="card"><table>'+row("عضلات تمت دراستها",c("m:")+" / "+MUSCLES.length)+row("إصابات تمت دراستها",c("i:")+" / "+INJURIES.length)+row("تمارين",c("e:")+" / "+EXERCISES.length)+'</table></div><h2>الوحدات</h2>'+rows+'<h2>آخر الاختبارات</h2><div class="card">'+(q?'<table>'+q+'</table>':'لا نتائج بعد.')+'</div><div class="cap">البيانات محفوظة على جهازك فقط.</div>';
};
function nf(){return '<h1>مش موجود</h1><a class="btn" href="#/home">الرئيسية</a>'}
// search
V.search=function(p){
 var q=(p.get("q")||"").toLowerCase().trim();if(!q)return '<h1>بحث</h1>';
 var hit=function(s){return s.toLowerCase().indexOf(q)>=0};var out="";
 var add=function(t,arr){if(arr.length)out+='<h2>'+t+'</h2>'+arr.join("")};
 var card=function(h,a,b){return '<a class="card link" href="'+h+'"><b>'+esc(a)+'</b></a>'};
 add("عضلات",MUSCLES.filter(function(m){return hit(m.ar+" "+m.en+" "+m.pron+" "+m.fn)}).map(function(m){return card("#/muscle/"+m.id,m.ar,m.en)}));
 add("إصابات",INJURIES.filter(function(m){return hit(m.ar+" "+m.en+" "+m.def)}).map(function(m){return card("#/injury/"+m.id,m.ar,m.en)}));
 add("تمارين",EXERCISES.filter(function(m){return hit(m.ar+" "+m.en+" "+m.muscles)}).map(function(m){return card("#/exercise/"+m.id,m.ar,m.en)}));
 add("اختبارات",TESTS.filter(function(m){return hit(m.ar+" "+m.en)}).map(function(m){return card("#/test/"+m.id,m.ar,m.en)}));
 add("دروس",LESSONS.filter(function(m){return hit(m.ar+" "+m.en+" "+JSON.stringify(m.body))}).map(function(m){return card("#/lesson/"+m.id,m.ar,m.en)}));
 add("مصطلحات",GLOSSARY.filter(function(g){return hit(g.join(" "))}).map(function(g){return '<div class="card"><b class="en">'+esc(g[0])+'</b> — '+esc(g[2])+'</div>'}));
 return '<h1>نتائج البحث</h1>'+(out||'<div class="card">لا نتائج.</div>');
};
// ---------- router ----------
function route(){
 var h=location.hash||"#/home";var parts=h.slice(2).split("?");var seg=parts[0].split("/");var p=new URLSearchParams(parts[1]||"");
 var name=seg[0]||"home";if(!seg[1]&&(name==="case"||name==="exercise"||name==="muscle"||name==="joint"||name==="test")){name=name+"s"}if(name==="lesson"&&seg[1]&&typeof LESSON_ALIAS!=="undefined"&&LESSON_ALIAS[seg[1]])seg[1]=LESSON_ALIAS[seg[1]];var fn=V[name]||nf;
 app.innerHTML=typeof fn==="function"?fn(p,seg[1]):nf();
 var bkx=document.getElementById("bk");if(bkx)bkx.style.visibility=(name==="home"?"hidden":"visible");
 var tt=document.getElementById("ttl");
 if(tt){
 var lab=TITLES[name]||"";
 if(name==="lesson"||name==="injury"||name==="exercise"||name==="muscle"||name==="test"||name==="case"||name==="joint"){
 var ob=byId({lesson:LESSONS,injury:INJURIES,exercise:EXERCISES,muscle:MUSCLES,test:TESTS,case:CASES,joint:JOINTS}[name]||[],seg[1]);
 if(ob&&ob.ar)lab=ob.ar;
 }
 tt.textContent=lab;
 }
 window.scrollTo(0,0);
 [].forEach.call(document.querySelectorAll("#nav a"),function(a){var r=a.getAttribute("data-r");var on=(r===name)||(r==="anatomy"&&(name==="muscle"||name==="body"||name==="joints"||name==="joint"))||(r==="injuries"&&(name==="injury"))||(r==="academy"&&(name==="lesson"))||(r==="more"&&["cases","case","exercises","exercise","tests","test","builder","rts","quiz","glossary","refs","progress","bookmarks","about"].indexOf(name)>=0);a.classList.toggle("on",!!on)});
 bind(name,seg[1],p);
 arabize(document.body);
 isolateNums(document.body);
 liftDigits(document.body);
 fitBars();
}
function bind(name,id,p){
 if(["muscle","injury","exercise","joint","lesson"].indexOf(name)>=0){bindCommon({muscle:"m:",injury:"i:",exercise:"e:",joint:"j:",lesson:"l:"}[name]+id)}
 var a=$("#ack");if(a)a.onclick=function(){S.ack=true;save();route()};
 var w=$("#wipe");if(w)w.onclick=function(){if(confirm("مسح كل بياناتك المحفوظة على هذا الجهاز؟")){localStorage.removeItem(KEY);S={done:{},bm:{},notes:{},quiz:[],rts:{},seen:{},last:null,ack:false};location.hash="#/home"}};
 var d=$("#done");if(d)d.onclick=function(){if(S.done[id])delete S.done[id];else S.done[id]=1;save();route()};
 if(name==="builder"){var go=function(){location.hash="#/builder?i="+$("#bi").value+"&p="+$("#bp").value+"&l="+encodeURIComponent($("#bl").value)+"&s="+encodeURIComponent($("#bs").value)};["bi","bp","bl","bs"].forEach(function(x){$("#"+x).onchange=go})}
 if(name==="case"){[].forEach.call(app.querySelectorAll("[data-rev]"),function(b){b.onclick=function(){var r=$("#rv"+b.getAttribute("data-rev"));r.style.display=r.style.display==="none"?"block":"none"}})}
 if(name==="lesson"){[].forEach.call(app.querySelectorAll("[data-qa]"),function(b){b.onclick=function(){var r=$("#qa_"+b.getAttribute("data-qa"));if(!r)return;var on=r.style.display==="none";r.style.display=on?"block":"none";b.textContent=on?"إخفاء الإجابة":"أظهر الإجابة"}})}
 if(name==="home")bindSearch();
 if(name==="exercise")exAnim(id);
 if(name==="test"){var t=$("#tres");if(t)t.oninput=function(){S.notes["tres:"+id]=t.value;save()}}
 if(name==="rts"){[].forEach.call(app.querySelectorAll("input[data-k]"),function(r){r.onchange=function(){S.rts[r.getAttribute("data-k")]=r.value;save();var y=window.scrollY;route();window.scrollTo(0,y)}})}
 if(name==="quiz"&&QS){[].forEach.call(app.querySelectorAll(".opt"),function(b){b.onclick=function(){
 var q=QS.pool[QS.i],a=parseInt(b.getAttribute("data-a"),10);
 [].forEach.call(app.querySelectorAll(".opt"),function(x,i){x.disabled=true;if(i===q.a)x.classList.add("ok");else if(i===a)x.classList.add("bad")});
 if(a===q.a)QS.score++;
 var r=REFS[q.ref];$("#fb").innerHTML='<p>'+esc(q.e)+'</p>'+(r?'<div class="cap">المرجع: '+esc(r.a)+(r.y?" ("+r.y+")":"")+'</div>':"")+'<button class="btn g" id="nx">'+(QS.i+1>=QS.pool.length?"النتيجة":"التالي")+'</button>';
 $("#nx").onclick=function(){QS.i++;route()}}})}
}
function bindSearch(){var f=$("#sf");if(!f)return;f.onsubmit=function(e){e.preventDefault();var q=$("#q").value.trim();if(q)location.hash="#/search?q="+encodeURIComponent(q)};}
bindSearch();
function fitBars(){
 var s=document.getElementById("sos"), n=document.getElementById("nav"), R=document.documentElement.style;
 if(!n)return;
 var nh=Math.round(n.getBoundingClientRect().height), sh=s?Math.round(s.getBoundingClientRect().height):0;
 R.setProperty("--navh",nh+"px");
 R.setProperty("--bbar",(nh+sh+20)+"px");
}
window.addEventListener("resize",fitBars);
window.addEventListener("orientationchange",fitBars);
if(window.ResizeObserver){var RO=new ResizeObserver(function(){fitBars()});}
var BK=document.getElementById("bk");if(BK)BK.onclick=function(){if(history.length>1)history.back();else location.hash="#/home"};
window.addEventListener("hashchange",route);
// ---------- شاشة التعريف الأولى ----------
var INTRO_ICO={
 inj:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3 3.2 4.6 6.4 4.6 9.4 0 3.4-2 5.6-4.6 5.6s-4.6-2.2-4.6-5.6C7.4 9.4 9 6.2 12 3z"/><path d="M9.6 13.2l1.9 1.9 3-3.4"/></svg>',
 ex:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 9.5h6.5l1.5-4 2.5 13 1.8-9h4.7"/><path d="M3.5 19.5h17"/></svg>',
 ref:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h9a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M8 4.5v12h9"/><path d="M10.5 8.5h4"/></svg>'
};
function showIntro(){
 if(document.getElementById("introOv"))return;
 var o=document.createElement("div");o.id="introOv";
 o.innerHTML='<div style="max-width:520px;margin:0 auto;width:100%">'+
 '<div class="sub">'+esc(APP_INTRO.sub)+'</div>'+'<h1>'+esc(APP_INTRO.title)+'</h1>'+
 '<p class="lead">'+esc(APP_INTRO.lead)+'</p>'+
 APP_INTRO.points.map(function(p){return '<div class="pt">'+(INTRO_ICO[p.i]||"")+'<div><b>'+esc(p.t)+'</b><span>'+esc(p.d)+'</span></div></div>'}).join("")+
 '<button class="btn" id="introGo" style="width:100%;margin-top:6px">'+esc(APP_INTRO.cta)+'</button>'+
 '</div>';
 document.body.appendChild(o);
 var b=document.getElementById("introGo");if(b)b.onclick=hideIntro;
}
function hideIntro(){
 var o=document.getElementById("introOv");if(o&&o.parentNode)o.parentNode.removeChild(o);
 S.intro=1;save();
}
var _more=V.more;
V.more=function(){return _more.apply(this,arguments)+'<div class="row" style="margin-top:12px"><button class="btn s" id="introBtn" type="button">ما هذا التطبيق؟</button></div>'};
document.addEventListener("click",function(e){
 var t=e.target;
 while(t&&t!==document){ if(t.id==="introBtn"){showIntro();return} t=t.parentNode }
});
if(!S.intro)showIntro();

route();
if(window.ResizeObserver){var _s=document.getElementById("sos"),_n=document.getElementById("nav");if(_s)RO.observe(_s);if(_n)RO.observe(_n);}
fitBars();
if("serviceWorker" in navigator&&location.protocol.indexOf("http")===0){navigator.serviceWorker.register("sw.js").catch(function(){})}
})();
