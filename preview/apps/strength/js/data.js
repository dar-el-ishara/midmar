window.TRACKS = {
 L1:["المستوى 1: مبادئ التدريب","Level 1"],L2:["المستوى 2: فسيولوجيا التدريب","Level 2"],L3:["المستوى 3: الميكانيكا الحيوية","Level 3"],L4:["المستوى 4: علم الحركة","Level 4"],
 BM:["مختبر القدرات البدنية","Biomotor Lab"],ST:["مختبر القوة","Strength Lab"],SP:["مركز تطوير السرعة","Speed Center"],PL:["مختبر البليومتري","Plyometrics Lab"],
 AG:["مختبر الرشاقة وتغيير الاتجاه","Agility Lab"],EN:["مختبر التحمل","Endurance Lab"],YT:["إعداد الناشئين","Youth"],TS:["مركز الاختبارات","Testing"],PR:["التخطيط وإدارة الأحمال","Periodization"],IN:["الوقاية والأداء","Prevention"],NU:["التغذية والاستشفاء","Nutrition & Recovery"]
};
// متطلبات المراكز: وصفية عامة، بلا أرقام ثابتة
window.POS = [
 ["gk","حارس المرمى","Goalkeeper","قفزات ومدّ جانبي سريع، قدرة انفجارية قصيرة، رشاقة وتفاعل، تحمل تكراري للحركات القصيرة."],
 ["cb","قلب الدفاع","Centre Back","قوة في الالتحام والقفز، تسارع قصير وكبح، سرعة في الارتداد للخلف، أحمال أقل نسبياً في الجري عالي السرعة المتكرر."],
 ["fb","الظهير","Full Back","تحمل متقطع مرتفع وجري بسرعات عالية متكرر، تسارع وتغيير اتجاه، دعم هجومي ودفاعي."],
 ["cm","لاعب الوسط","Midfielder","تحمل متقطع عالٍ وقدرة على تكرار الجهد، تغيير اتجاه متكرر، التحامات متوسطة."],
 ["w","الجناح","Winger","تسارع وسرعة قصوى، انطلاقات متكررة، تغيير اتجاه بالكرة، قدرة على تكرار الانطلاقات."],
 ["st","المهاجم","Striker","تسارع قصير وقفز والتحام، سرعة رد فعل، انطلاقات قصيرة متكررة براحة متفاوتة."]
];
window.POSCOLS = ["السرعة","القوة","التحمل","التسارع","تغيير الاتجاه","القفز","الالتحامات","الأداء المتكرر"];
window.POSNOTE = "هذه أوصاف عامة مبنية على مراجعات (Stølen 2005، Turner 2014، Haugen 2014)، ومتطلبات المراكز تختلف حسب أسلوب اللعب ومستوى المنافسة. مفيش هنا تصنيفات رقمية ثابتة.";
window.YOUTH = [
 ["3-5","3–5 سنوات","اللعب الحر، الجري والقفز والتسلق والتوازن بشكل ممتع. لا برامج بدنية رسمية؛ ألعاب قصيرة متنوعة.","تعلم الحركة الأساسية بالألعاب: مطاردة، تقليد حيوانات، قفز بين حلقات، دحرجة.","تقييم بالملاحظة فقط: هل يجري ويقفز ويتوازن بثقة؟"],
 ["6-9","6–9 سنوات","بناء المهارات الحركية الأساسية: توافق، توازن، قفز بتحكم، سرعة قصيرة بالألعاب.","ألعاب سباق قصيرة، قفز بتحكم، تمارين بوزن الجسم بشكل ممتع، تغيير اتجاه بسيط.","ملاحظة جودة الحركة، واختبارات لعبية بسيطة بدون ضغط."],
 ["10-12","10–12 سنة","تعلم تقنية الجري والهبوط، قوة بوزن الجسم، رشاقة بالكرة، تحمل بالألعاب. نراقب بداية النمو السريع.","تمارين وزن الجسم بتقنية، تعليم الهبوط، سرعة قصيرة، ألعاب مصغرة.","قياس الطول والوزن دورياً وملاحظة التقنية، واختبارات سهلة مقارنة اللاعب بنفسه."],
 ["13-15","13–15 سنة","مرحلة نمو سريع عند كثيرين: نراعي النضج، التوافق المؤقت، تحميل تدريجي، تقوية الجذع والأوتار.","قوة بإشراف بحمل متدرج، قفز متدرج، سرعة وتسارع، تحمل متقطع.","اختبارات قوة وقفز وسرعة مع مقارنة ذاتية وملاحظة النمو."],
 ["16-18","16–18 سنة","انتقال إلى برامج أكثر تخصصاً بحسب النضج والخبرة. لا نطبق برامج البالغين تلقائياً.","قوة متدرجة وبليومتري وسرعة وتحمل محدد، تخطيط أسبوعي حول المباريات.","اختبارات أوسع ومتابعة الأحمال والاستشفاء."]
];
window.YOUTH_COLS = ["أهداف النمو الحركي","الألعاب والتمارين","التقييم"];
// الاختبارات: بدون معايير عمرية جاهزة
window.TESTS = [
 {id:"s5",g:"السرعة",n:"عدو 5 م",en:"5m Sprint",u:"s",dir:"low",aim:"تقييم التسارع القصير",eq:"ساعة توقيت أو خلايا ضوئية، أقماع",steps:"ضع خطي بداية ونهاية على 5 م. اللاعب يبدأ من وضع ثابت بقدم أمامية خلف خط البداية. سجل الزمن لأقرب 0.01 ث.",rec:"أفضل محاولة من 2-3 محاولات براحة كافية.",std:"نفس الأرضية والحذاء وطريقة البداية ونفس القائم بالتوقيت.",err:"بداية مبكرة، اختلاف طريقة التوقيت اليدوي، مسافة غير دقيقة.",ref:["haugen2014","rumpf2016"]},
 {id:"s10",g:"السرعة",n:"عدو 10 م",en:"10m Sprint",u:"s",dir:"low",aim:"تسارع",eq:"ساعة أو خلايا ضوئية",steps:"نفس بروتوكول 5 م لمسافة 10 م.",rec:"أفضل محاولة.",std:"نفس الظروف.",err:"توقيت يدوي غير دقيق.",ref:["haugen2014"]},
 {id:"s20",g:"السرعة",n:"عدو 20 م",en:"20m Sprint",u:"s",dir:"low",aim:"تسارع وسرعة",eq:"ساعة أو خلايا",steps:"نفس البروتوكول لمسافة 20 م.",rec:"أفضل محاولة.",std:"نفس الظروف.",err:"إحماء غير كافٍ.",ref:["haugen2014"]},
 {id:"s30",g:"السرعة",n:"عدو 30 م",en:"30m Sprint",u:"s",dir:"low",aim:"سرعة قصوى",eq:"ساعة أو خلايا",steps:"نفس البروتوكول لمسافة 30 م مع إحماء كامل.",rec:"أفضل محاولة.",std:"نفس الظروف.",err:"شد أوتار عند عدم الإحماء.",ref:["haugen2014"]},
 {id:"t505",g:"الرشاقة",n:"اختبار 505",en:"505 Test",u:"s",dir:"low",aim:"تغيير الاتجاه 180 درجة",eq:"ساعة، أقماع",steps:"اجرِ 10 م تجاه خط، ثم 5 م بعده وعد، سجل زمن الـ 5+5. يُجرى لكل رجل.",rec:"زمن كل جانب والفرق بينهما.",std:"نفس المسافات والأرضية.",err:"تجاوز الخط، اختلاف المسافة.",ref:["sheppard2006","dossantos2019"]},
 {id:"ttest",g:"الرشاقة",n:"T-Test",en:"T-Test",u:"s",dir:"low",aim:"رشاقة متعددة الاتجاهات",eq:"4 أقماع، ساعة",steps:"أقماع على شكل T. جري أمامي ثم جانبي ثم رجوع، حسب البروتوكول المعتمد لديك.",rec:"أفضل محاولة.",std:"قياس المسافات الدقيق.",err:"تقاطع القدمين، لمس القمع.",ref:["sheppard2006"]},
 {id:"illinois",g:"الرشاقة",n:"اختبار إلينوي",en:"Illinois Agility Test",u:"s",dir:"low",aim:"رشاقة مخططة",eq:"8 أقماع، ساعة",steps:"مسار مخطط: 8 أقماع بأبعاد 10×5 م، استلقاء ثم انطلاق حول الأقماع بزجزاج والعودة بأقصى سرعة.",rec:"أفضل محاولة.",std:"نفس المسار.",err:"قياسات المسار.",ref:["hachana2013"]},
 {id:"cmj",g:"القدرة",n:"قفزة CMJ",en:"Countermovement Jump",u:"cm",dir:"high",aim:"قدرة الرجلين العمودية",eq:"جهاز قفز أو تطبيق، أو شريط",steps:"اللاعب بيدين على الوسط ينزل ويقفز لأقصى ارتفاع ويهبط بثبات. سجل الارتفاع (cm).",rec:"أفضل 2-3 محاولات.",std:"اليدان على الوسط، نفس الحذاء، نفس طريقة القياس.",err:"ثني الركبتين في الهواء.",ref:["markovic2007"]},
 {id:"sj",g:"القدرة",n:"قفزة SJ",en:"Squat Jump",u:"cm",dir:"high",aim:"قدرة بدون حركة مضادة",eq:"نفس CMJ",steps:"ثبات 2 ث في وضع القرفصاء ثم قفزة بدون نزول مسبق.",rec:"أفضل محاولة.",std:"ثبات بدون حركة مضادة.",err:"حركة مضادة مخفية.",ref:["markovic2007"]},
 {id:"broad",g:"القدرة",n:"القفز الطويل",en:"Broad Jump",u:"cm",dir:"high",aim:"قدرة أفقية",eq:"شريط قياس",steps:"قفزة أمامية من وقوف وقياس المسافة من خط البداية إلى أقرب نقطة هبوط.",rec:"أفضل محاولة.",std:"قياس من الكعب الخلفي.",err:"سقوط للخلف.",ref:["markovic2007"]},
 {id:"vj",g:"القدرة",n:"القفز العمودي",en:"Vertical Jump",u:"cm",dir:"high",aim:"قدرة عمودية",eq:"حائط وطباشير أو جهاز",steps:"قياس الوصول ثم قفزة وقياس أعلى لمسة.",rec:"أفضل محاولة.",std:"نفس الطريقة.",err:"خطأ الوصول.",ref:["markovic2007"]},
 {id:"yoyo",g:"التحمل",n:"Yo-Yo IR1",en:"Yo-Yo Intermittent Recovery",u:"m",dir:"high",aim:"تحمل متقطع",eq:"أقماع، صوت الاختبار الرسمي",steps:"جري 2×20 م بإشارات صوتية متصاعدة مع راحة نشطة 10 ث. توقف عند فشل متتالٍ. سجل المسافة الكلية.",rec:"المسافة بالمتر.",std:"نفس الصوت والأرضية.",err:"صوت غير رسمي.",ref:["bangsbo2008"]},
 {id:"beep",g:"التحمل",n:"Beep Test (20 m Shuttle)",en:"Multistage Shuttle Run",u:"level",dir:"high",aim:"قدرة هوائية",eq:"صوت الاختبار، أقماع",steps:"جري ذهاباً وإياباً على 20 م مع إشارات متسارعة. سجل المستوى والتكرار.",rec:"المستوى (مثل 9.5).",std:"نفس الصوت والأرضية.",err:"خطأ العد.",ref:["leger1988"]},
 {id:"cooper",g:"التحمل",n:"اختبار كوبر",en:"Cooper 12-min Run",u:"m",dir:"high",aim:"قدرة هوائية",eq:"مضمار أو مسافة معلمة",steps:"جري أقصى مسافة في 12 دقيقة مع توزيع الجهد. سجل المسافة. مناسب عند ملاءمته للاعب.",rec:"المسافة بالمتر.",std:"نفس المضمار.",err:"بداية سريعة جداً.",ref:["cooper1968"]},
 {id:"grip",g:"القوة",n:"قوة القبضة",en:"Grip Strength",u:"kg",dir:"high",aim:"قوة عامة للقبضة",eq:"Dynamometer",steps:"قياس بوضعية موحدة للذراع وعدة محاولات.",rec:"أفضل محاولة لكل يد.",std:"نفس الوضعية.",err:"تغير الوضعية.",ref:["roberts2011"]},
 {id:"iso",g:"القوة",n:"قوة ثابتة",en:"Isometric Strength Test",u:"kg",dir:"high",aim:"قوة ثابتة",eq:"جهاز قياس قوة",steps:"حسب بروتوكول الجهاز والوضعية المعتمدة (مثال: سحب ثابت من منتصف الفخذ بزاوية موحدة).",rec:"أفضل محاولة.",std:"نفس الوضعية.",err:"تغير زاوية المفصل.",ref:["grgic2022"]},
 {id:"submax",g:"القوة",n:"اختبار تحت أقصى",en:"Submaximal Strength Test",u:"kg",dir:"high",aim:"تقدير القوة بأمان",eq:"أوزان",steps:"أداء تكرارات بحمل تحت أقصى بإشراف مؤهل. لا تقدير لـ 1RM هنا.",rec:"الوزن والتكرارات.",std:"نفس التمرين والإيقاع.",err:"تقنية ضعيفة.",ref:["faig2009","mayhew2004"]},
 {id:"slb",g:"التوازن",n:"توازن على قدم",en:"Single Leg Balance",u:"s",dir:"high",aim:"توازن ساكن",eq:"ساعة",steps:"الوقوف على قدم واحدة بعينين مفتوحتين وتسجيل الزمن حتى فقدان الثبات.",rec:"زمن كل رجل.",std:"نفس الأرضية.",err:"عدم تحديد معيار الفقد.",ref:["springer2007"]},
 {id:"yb",g:"التوازن",n:"Y Balance",en:"Y Balance Test",u:"cm",dir:"high",aim:"توازن ديناميكي",eq:"جهاز Y أو شريط",steps:"وقوف على قدم ومد التانية في ثلاثة اتجاهات وقياس المسافة.",rec:"أبعد مسافة لكل اتجاه.",std:"نفس البروتوكول.",err:"لمس الأرض.",ref:["plisky2006"]}
];
window.VID = [
 ["nhoikoUEI8U","Starting Strength","Learning to Squat","القوة","مبتدئ"],
 ["LmkXGA8_bkk","The Strength Co.","The Right Way to Squat: Coach's Step-by-Step Breakdown","القوة","مبتدئ"],
 ["5bJEigM5iVg","Squat University","FIX Your RDL Form! (Ultimate Romanian Deadlift Tutorial)","القوة","متوسط"],
 ["xDmFkJxPzeM","Jeff Nippard","How To Build Great Glutes with Perfect Hip Thrust Technique","القوة","مبتدئ"],
 ["alnu4OwjB1E","The Musculoskeletal Clinic","Nordic drops | The MSK Physio","الوقاية","متوسط"],
 ["2Jx3V9bWP-s","How To Run Faster - By Performance Lab","Sprint Mechanics Coaching Live With Coach Morey","السرعة","متوسط"],
 ["JyFqGo6_jDI","Vernon Griffith II","Exploring Acceleration and Change of Direction with Michael Drach","السرعة","متقدم"],
 ["xeR4RprByc4","The Movement System","A Coaches Guide to Plyometric Training","البليومتري","متوسط"],
 ["Q-zGIZJOmic","Razor's Edge Performance","Training Plyometrics Part 1, Landing Mechanics","البليومتري","مبتدئ"],
 ["J-bNaQli_1U","Sportsmith","Improving change of direction ability, deceleration drills and coaching transitional movements","الرشاقة","متقدم"],
 ["3GTczG3CCrw","The Physical Performance Hub","The Ultimate Change of Direction Drill: From Beginner to Pro","الرشاقة","متوسط"],
 ["KVCI8HOOSGE","Soccer Wizdom - Pierce Hugh Campbell","Soccer Player Training - 7 Minute HIIT (Intermediate)","التحمل","متوسط"],
 ["GaRvQf229AA","wod-science","Why Football's FASTEST Players Have High VO2max","التحمل","متوسط"],
 ["2fwomr0mWlc","Park Pediatrics","When Can Kids Start Lifting Weights? Pediatrician Explains Safe Strength Training","الناشئون","مبتدئ"],
 ["uds2GhjON2o","Football Canada","Long-Term Athlete Development","الناشئون","مبتدئ"],
 ["St37NwTocc0","Coach Tony Holler","How to Develop Athletic Kids: Speed Training, Movement Skills & Multi-Sport Athletes","الناشئون","مبتدئ"],
 ["CSZKowV145o","Sport Rehab Guide","Countermovement Jump Test Protocol","الاختبارات","متوسط"],
 ["XOkNXwFq_k8","MAT","How to perform the Y Balance Test (YBT) using the MAT","الاختبارات","متوسط"],
 ["-qbXjsPxCo4","Chris Kruger","T-Test Agility","الاختبارات","مبتدئ"],
 ["9E0faOGaOnU","Juman Ali","Yo-Yo Intermittent Recovery Test to find Aerobic Capacity","الاختبارات","متوسط"],
 ["q_0fKHYFV6I","Human Kinetics","Explaining Periodization and why it is valuable","التخطيط","متوسط"],
 ["z53YuD3VrlU","NSCA","Periodization and Programming for Strength Power Sports, with Mike Stone and Meg Stone","التخطيط","متقدم"],
 ["EcKgszFkomk","Sebastian Oreb","Periodization - Explained Simply","التخطيط","مبتدئ"],
 ["RSJIp7e7fyY","FIFA","The 11+ Warm-up: Part 1","الوقاية","مبتدئ"],
 ["mwlp75MS6Rg","National Academy of Sports Medicine (NASM)","How to do a Plank | Proper Form & Technique | NASM","القوة","مبتدئ"],
 ["WDIpL0pjun0","National Academy of Sports Medicine (NASM)","How to do a Push-Up | Proper Form & Technique | NASM","القوة","مبتدئ"],
 ["P8iSOHX73FE","Dr. Carl Baird","Farmer's Carry Basics: The Best Core Exercise For A Strong, Pain Free Back","القوة","مبتدئ"]
,
 ["6TKxM_d8frE","Girls Gone Strong | Women's Health & Fitness","Static Split Squat","القوة","مبتدئ"],
 ["Zfr6wizR8rs","Squat University","The BEST Single-Leg RDL Tutorial (Romanian Deadlift)","القوة","متوسط"],
 ["lG3MsPmEQQk","Squat University"," Bulgarian Split Squat Tutorial","القوة","متوسط"],
 ["9dNL_mtObGQ","AskDoctorJo","Side Planks - Ask Doctor Jo","الثبات","مبتدئ"],
 ["SKOMwg1JLrU","National Academy of Sports Medicine (NASM)","How to do a Glute bridge","القوة","مبتدئ"],
 ["g_BYB0R-4Ws","Children's Hospital Colorado","Core Exercise: Dead Bug","الثبات","مبتدئ"],
 ["n8ZZG9gElhs","Hinge Health","How to Do a Pallof Press: A Guide from Physical Therapists","الثبات","مبتدئ"],
 ["52r_Ul5k03g","CrossFit","The Box Jump","القوة","متوسط"],
 ["lBIcQzr-cQs","Physiotutors","Copenhagen Adduction Exercise | Adductor Strain Pre- and Rehab","القوة","متوسط"],
 ["2cs8800ifcQ","Uhan Performance","A-Skip Running Drill","السرعة","مبتدئ"]
,
 ["x3NPAxiMRPw","megsquats","HOW TO GET YOUR FIRST PULL-UP | Most Common Weakpoints, Progression + Accessories","القوة","متوسط"],
 ["tImomBJFc28","Girls Gone Strong | Women's Health & Fitness","Inverted Row","القوة","مبتدئ"],
 ["k8ipHzKeAkQ","Children's Hospital Colorado","Exercises with an Athletic Trainer: Standing Calf Raises","القوة","مبتدئ"],
 ["WCFCdxzFBa4","Get Exercise Confident","How to do the STEP UP: technique and common mistakes","القوة","مبتدئ"],
 ["M5uxEQH5BUM","National Academy of Sports Medicine (NASM)","How to do Lateral Band Walking","الوقاية","مبتدئ"],
 ["9_jLW6VkU8A","BuiltLean®","Speed Skaters Exercise (Skater Hops): Proper Form","القوة","متوسط"],
 ["aFkv2m9FTGs","PureGym","How To Do Inch Worm Exercise","المرونة","مبتدئ"],
 ["ouVNZ5j1lnw","Coach Haris","How to Do Plank Shoulder Taps Exercise Tutorial","الثبات","مبتدئ"],
 ["pUhzfvVMysU","Alta Performance","Prone I-Y-T-W Exercise","الوقاية","مبتدئ"],
 ["AADhmd5chSM","Mind Pump TV","How to Bear Crawl","التوافق","مبتدئ"],
 ["67XP-AekUoA","Redefining Strength","30 Agility Ladder Drills - Beginner, Intermediate and Advanced Variations","الرشاقة","مبتدئ"],
 ["rZ2TpUc1I9M","ALTIS World","Use these simple wall drills to learn about sprint positions, and teach acceleration concepts.","السرعة","مبتدئ"],
 ["mzPvzMivukw","Hospital for Special Surgery","Back Exercises to Strengthen and Stretch (Half-Kneeling Hip Flexor Stretch) | HSS","المرونة","مبتدئ"]
,
 ["dVgtvAXeBQw","Athletics Coach","The Fundamentals - Standing Long Jump","القوة","مبتدئ"],
 ["Ct9ZGZW7Q_4","Brookbush Institute","Medicine Ball Chest Pass","القوة","متوسط"],
 ["flIzNFC05j0","Dr. Michael Jeanfavre","Lateral Lunge & Cossack Squat Exercise - Tutorial","القوة","مبتدئ"],
 ["xHvRuwaeQyo","Basketball Australia","Hoops at Home - Defensive Slides left & right","الرشاقة","مبتدئ"],
 ["5i3AAEgQkaQ","CU Anschutz Orthopedics","Single Leg Balance  CU Orthopedics","التوازن","مبتدئ"],
 ["dGVBm19BFpE","Physiofitness Physical Therapy","90/90 Hip Stretch","المرونة","مبتدئ"],
 ["-CiWQ2IvY34","Squat University","The World's Greatest Stretch (Mobility Exercise) by Squat University","المرونة","مبتدئ"],
 ["Y8Vqc2gypkE","[P]rehab","Ankle Mobility Exercises To Improve Ankle Dorsiflexion","المرونة","مبتدئ"],
 ["PlWXk4ybHsQ","Glazier Clinics","4 Successful Fundamentals for Defensive Back Backpedal | Glazier Clinics","الرشاقة","متوسط"],
 ["5g6ijVFSoeI","Nottingham Physio","Single-Leg Hop To Stick — Reactive Power & Landing Control","القوة","متوسط"],
 ["G107AsdCIYk","Dr. Carl Baird","The Glute Bridge March | Safe Glute Bridge Variation For Back Pain","الثبات","مبتدئ"],
 ["QzE9kPz4WT4","Coach Tony Holler","5 Second Sprint Training | Increase Your Max Speed","السرعة","متوسط"]
,
 ["Ho0RKr9ijnI","CAB Training","Full Acceleration Workout for Football","السرعة","متوسط"],
 ["XuRTYe9z3EE","John Shepherd track & field coach","MAX VELOCITY SPRINT DRILLS: THEY’LL MAKE YOU FASTER #SPRINTING","السرعة","متوسط"],
 ["cFsP42jtBvU","CoachFmt","RUN FASTER WITH RESISTED SLED SPRINTS","السرعة","متوسط"],
 ["g8X7AdU6Vos","Matt Tometz","Here’s how to sprint a Flying 10","السرعة","متقدم"],
 ["02RPZIHoKM4","The Basketball Doctors","ACL Injury Prevention - Single Leg Landing Mechanics","الوقاية","متوسط"],
 ["b5zqiwetj90","AYSO Soccer","AYSO Coach's Corner: Heading the Ball","كرة القدم","مبتدئ"],
 ["ifEIrdKO1Ks","CAB Training","3 Agility Cone Drills for Youth Football","الرشاقة","مبتدئ"],
 ["SVG8Qmp1sy0","Simple Speed Coach","How To Improve Your Pro Agility (5-10-5) for Football | NFL Combine Training","الرشاقة","متوسط"],
 ["04gHPwpFN1Y","STATSports","Mirror Agility Drill for Elite Speed & Reaction Training #speed #soccer #athlete  #performance","الرشاقة","مبتدئ"],
 ["oJW-cVihkGw","joedefranco","DeFrancosGym.com - Linebacker Agility Drills [visual cue]","الرشاقة","متوسط"]
];
window.VIDNOTE = "الفيديوهات روابط يوتيوب حقيقية تم التحقق من وجودها واسم القناة والعنوان عبر خدمة oEmbed الرسمية. المستوى المكتوب تقدير داخلي ويحتاج مراجعة، ومحتوى الفيديو لم يُراجَع علمياً بالكامل. تُفتح خارج التطبيق.";
window.EXTRA_LINKS = [
 ["دليل تنفيذ FIFA 11+ (F-MARC)","https://www.fifa.com/en/health-wellbeing/fifa-11-plus"],
 ["الموقع الرسمي F-MARC","https://www.fifa.com/en/health-wellbeing/fifa-11-plus"],
 ["NSCA: Youth Training and Long-Term Athletic Development (بيان موقف)","https://www.nsca.com/about-us/position-statements/youth-training-and-long-term-athletic-development"]
];
