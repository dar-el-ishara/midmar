# مِضمار · إدارة الأكاديمية (`preview/academy`)

تطبيق إدارة أكاديمية كرة قدم (مدير · مدرب · لاعب) يشتغل **بدون سيرفر**: موقع ثابت + قاعدة بيانات داخل الجهاز (IndexedDB)، عربي RTL، بنفس هوية مِضمار الكريمية وخطوطها المحلية.

## التشغيل
```bash
cd preview
node academy/dev/serve.mjs        # http://127.0.0.1:8081/academy/index.html
```

## المحتوى
بيتقرأ من ملفات المشروع الأصلية وقت التشغيل — مفيش نسخ ولا إعادة كتابة:
`app/data/lesson-drills.js` (٧٩٣ تمرينًا) · `app/data/lessons/*` (٩٢٨ درسًا) · `app/data/lib-units.js` (٧٠ وحدة) · `app/data/courses.js` (٣١ كورس) · `app/drill-boards-data.js` (٥٩٠ رسمة) · `specs/drill-specs-all-clean.json` (٥٩٠ مواصفة).
خطة ٢٠١٥ مولّدة من `data/source/plan_82_final_v5.csv` بأمر `node dev/build-data.mjs`.

## البنية
```
index.html · manifest.json
css/app.css                     هوية كريمي · RTL · مكوّنات
js/db.js                        IndexedDB + ترحيلات (v1 → v2)
js/auth.js                      PBKDF2 + الجلسة
js/repo.js / repo2.js / data.js البيانات والصلاحيات وسجل التدقيق
js/stats.js                     التجميعات
js/content.js                   تحميل المحتوى الأصلي + بحث
js/router.js · main.js          التنقل والهيكل وحُرّاس الأدوار
js/ui.js                        ٤٦ مكوّنًا
js/screens/*                    ٧٠ شاشة
js/tests.js                     اختبارات فعلية + قياس وصول
data/*                          خطة ٢٠١٥ · مواصفات التمارين · فهارس
dev/*                           سيرفر محلي · مولّدات بيانات · أدوات تحقق
docs/*                          الفحص · السجل · الشاشات · الاختبارات · الدليل · القيود
```

## التوثيق
- `docs/AUDIT.md` — فحص المشروع الفعلي والموجود/الناقص.
- `docs/REQUIREMENTS.md` — سجل المتطلبات (٤٠ بندًا بمصدرها).
- `docs/SCREENS.md` — الـ٧٠ شاشة وحالتها.
- `docs/TEST-REPORT.md` — نتائج الاختبارات وقياس الوصول.
- `docs/GUIDE.md` — دليل المدير والمدرب.
- `docs/BLOCKERS.md` — اللي محتاج تدخل خارجي.
