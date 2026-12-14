/* مِضمار — بنية الوحدة التدريبية (ملف إعداد واحد).
   البنية متطابقة مع وحدات المنهج الـ٣٤ اللي اتبنت على درايف (CoachPath):
   التأسيس (٥–٨): إحماء · رئيسي · تكتيكي · تقسيمة = ٦٠
   البراعم (٩–١١): إحماء · رئيسي · تقسيمة · تهدئة = ٦٠
   تطوير الشباب: إحماء · رئيسي · تقسيمة = ٦٠
   الأوقات دي افتراضية للعرض بس — كل وحدة بتحمل أوقاتها الحقيقية من الحزمة. */
window.MIDMAR_SESSION_CONFIG = {
  version: 4,
  default: "التأسيس",
  shapes: [
    { key: "1v1", ar: "١ ضد ١", players: 2 },
    { key: "2v2", ar: "٢ ضد ٢", players: 4 },
    { key: "1v2", ar: "١ ضد ٢", players: 3 },
    { key: "2v1", ar: "٢ ضد ١", players: 3 }
  ],
  phases: [
    { id: "التأسيس", ar: "التأسيس", parts: [
      { key: "warmup", ar: "إحماء",   minutes: 10 },
      { key: "main",   ar: "رئيسي",   minutes: 15 },
      { key: "tactic", ar: "تكتيكي",  minutes: 15 },
      { key: "ssg",    ar: "تقسيمة",  minutes: 20 }
    ]},
    { id: "البراعم", ar: "البراعم", parts: [
      { key: "warmup",   ar: "إحماء",   minutes: 10 },
      { key: "main",     ar: "رئيسي",   minutes: 20 },
      { key: "ssg",      ar: "تقسيمة",  minutes: 20 },
      { key: "cooldown", ar: "تهدئة",   minutes: 10 }
    ]},
    { id: "تطوير الشباب", ar: "تطوير الشباب", parts: [
      { key: "warmup", ar: "إحماء",  minutes: 15 },
      { key: "main",   ar: "رئيسي",  minutes: 25 },
      { key: "ssg",    ar: "تقسيمة", minutes: 20 }
    ]}
  ]
};
