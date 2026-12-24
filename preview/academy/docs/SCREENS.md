# الشاشات — 70 شاشة

مولّد من جدول المسارات الفعلي في التطبيق (`js/router.js` + `js/screens/*`). كل شاشة اتفتحت واترسمت فعليًا في الاختبار **T18** بالأدوار المسموحة لها، ومقاسة في **T20** (لمس/تباين/RTL/قص).

- **عدد الشاشات: 70** (+ شاشة أدوات داخلية `#/dev/tests` مش من ضمن العدّ).
- **منفّذة كاملة: 70** · منفّذة جزئية: ٠ · مش منفّذة: ٠ — بمعنى: الشاشة ليها وظيفة حقيقية على قاعدة البيانات، مش عنوان فاضي. القيود العامة (سيرفر، نشر، APK) في `BLOCKERS.md`.
- تغطية الأدوار: مدير 66 · مدرب 50 · لاعب 14 · عامة 2.

| المعرّف | الشاشة | المسار | الأدوار | الحالة | اختبار يغطيها |
|---|---|---|---|---|---|
| S01 | تسجيل الدخول | `/login` | all | منفّذة كاملة | T01 · T13 |
| S02 | إعداد الأكاديمية | `/setup` | all | منفّذة كاملة | T01 |
| S03 | إنشاء حساب | `/accounts/new` | admin | منفّذة كاملة | T02 |
| S04 | كلمة المرور | `/password` | admin · coach · player | منفّذة كاملة | T13 |
| S05 | الحساب والمساعدة | `/account` | admin · coach · player | منفّذة كاملة | T01 |
| S06 | لوحة التحكم | `/dashboard` | admin | منفّذة كاملة | T18 |
| S07 | لوحة المدرب | `/dashboard/coach` | coach | منفّذة كاملة | T05 |
| S08 | لوحتي | `/dashboard/player` | player | منفّذة كاملة | T13 |
| S09 | مهام اليوم | `/today` | admin · coach | منفّذة كاملة | T18 |
| S10 | الالتزام | `/compliance` | admin · coach | منفّذة كاملة | T18 |
| S11 | الأكاديمية | `/academy` | admin | منفّذة كاملة | T01 |
| S12 | تعديل الأكاديمية | `/academy/edit` | admin | منفّذة كاملة | T01 |
| S13 | الفئات والمواسم | `/academy/seasons` | admin | منفّذة كاملة | T18 |
| S14 | سجل التدقيق | `/audit` | admin | منفّذة كاملة | T14 |
| S15 | صحة البيانات والمحتوى | `/health` | admin | منفّذة كاملة | T10 |
| S16 | المدربون | `/coaches` | admin | منفّذة كاملة | T02 |
| S17 | ملف المدرب | `/coaches/:id` | admin · coach | منفّذة كاملة | T05 |
| S18 | مدرب جديد | `/coaches/new` | admin | منفّذة كاملة | T02 |
| S19 | تعديل مدرب | `/coaches/:id/edit` | admin · coach | منفّذة كاملة | T06 |
| S20 | الإسناد | `/assignments` | admin | منفّذة كاملة | T03 |
| S21 | نشاط المدرب | `/coaches/:id/activity` | admin · coach | منفّذة كاملة | T05 |
| S22 | اللاعبون | `/players` | admin · coach | منفّذة كاملة | T04 |
| S23 | ملف اللاعب | `/players/:id` | admin · coach · player | منفّذة كاملة | T05 |
| S24 | لاعب جديد | `/players/new` | admin · coach | منفّذة كاملة | T04 |
| S25 | تعديل لاعب | `/players/:id/edit` | admin · coach | منفّذة كاملة | T06 |
| S26 | استيراد لاعبين | `/players/import` | admin · coach | منفّذة كاملة | T04 |
| S27 | أرشفة لاعب | `/players/:id/archive` | admin | منفّذة كاملة | T18 |
| S28 | بطاقة اللاعب | `/players/:id/card` | admin · coach · player | منفّذة كاملة | T18 |
| S29 | المجموعات | `/groups` | admin · coach | منفّذة كاملة | T03 |
| S30 | ملف المجموعة | `/groups/:id` | admin · coach · player | منفّذة كاملة | T05 |
| S31 | مجموعة جديدة | `/groups/new` | admin | منفّذة كاملة | T03 |
| S32 | تعديل مجموعة | `/groups/:id/edit` | admin | منفّذة كاملة | T03 |
| S33 | أعضاء المجموعة | `/groups/:id/members` | admin · coach | منفّذة كاملة | T04 |
| S34 | المكتبة | `/library` | admin · coach · player | منفّذة كاملة | T10 |
| S35 | التمارين | `/library/drills` | admin · coach | منفّذة كاملة | T10 |
| S36 | تفاصيل التمرين | `/library/drills/:id` | admin · coach | منفّذة كاملة | T10 |
| S37 | الدروس | `/library/lessons` | admin · coach · player | منفّذة كاملة | T10 |
| S38 | موضوع | `/library/lessons/:topic` | admin · coach · player | منفّذة كاملة | T18 |
| S39 | الوحدات العمرية | `/library/units` | admin · coach | منفّذة كاملة | T18 |
| S40 | الكورسات | `/library/courses` | admin · coach · player | منفّذة كاملة | T18 |
| S41 | بحث شامل | `/library/search` | admin · coach | منفّذة كاملة | T10 |
| S42 | الخطط | `/plans` | admin · coach | منفّذة كاملة | T11 |
| S43 | خطة ٢٠١٥ | `/plans/2015` | admin · coach | منفّذة كاملة | T11 |
| S44 | أسبوع | `/plans/2015/week/:week` | admin · coach | منفّذة كاملة | T11 |
| S45 | حصة من الخطة | `/plans/2015/session/:sid` | admin · coach | منفّذة كاملة | T11 |
| S46 | بند الخطة | `/plans/2015/item/:index` | admin · coach | منفّذة كاملة | T11 |
| S47 | مقترح F2 | `/plans/2015/f2` | admin · coach | منفّذة كاملة | T11 |
| S48 | حالة البنود | `/plans/2015/status` | admin · coach | منفّذة كاملة | T11 |
| S49 | الحصص | `/sessions` | admin · coach | منفّذة كاملة | T07 |
| S50 | حصة تدريبية | `/sessions/:id` | admin · coach | منفّذة كاملة | T07 |
| S51 | الحضور | `/attendance` | admin · coach | منفّذة كاملة | T07 |
| S52 | تسجيل الحضور | `/sessions/:id/attendance` | admin · coach | منفّذة كاملة | T07 |
| S53 | التقييمات | `/assessments` | admin · coach | منفّذة كاملة | T08 |
| S54 | تقييم جديد | `/assessments/new` | admin · coach | منفّذة كاملة | T08 |
| S55 | بروتوكولات القياس | `/assessments/protocols` | admin · coach | منفّذة كاملة | T08 |
| S56 | نتيجة تقييم | `/assessments/:id` | admin · coach · player | منفّذة كاملة | T08 |
| S57 | مقارنة نتائج | `/assessments/compare` | admin · coach | منفّذة كاملة | T09 |
| S58 | قياس ناقص | `/assessments/pending` | admin · coach | منفّذة كاملة | T08 |
| S59 | ملف التطور | `/development/:id` | admin · coach · player | منفّذة كاملة | T09 |
| S60 | رسوم التطور | `/development/:id/charts` | admin · coach · player | منفّذة كاملة | T09 |
| S61 | ملاحظات اللاعب | `/development/:id/notes` | admin · coach · player | منفّذة كاملة | T18 |
| S62 | التقارير | `/reports` | admin · coach | منفّذة كاملة | T12 |
| S63 | تقرير الالتزام | `/reports/attendance` | admin · coach | منفّذة كاملة | T12 |
| S64 | تقرير التقدم | `/reports/progress` | admin · coach | منفّذة كاملة | T09 |
| S65 | تقرير مجموعة | `/reports/group` | admin · coach | منفّذة كاملة | T09 |
| S66 | تقرير محفوظ | `/reports/view/:id` | admin · coach | منفّذة كاملة | T12 |
| S67 | الإعدادات | `/settings` | admin | منفّذة كاملة | T18 |
| S68 | الحسابات | `/settings/users` | admin | منفّذة كاملة | T02 |
| S69 | النسخ الاحتياطي | `/settings/backup` | admin | منفّذة كاملة | T15 |
| S70 | الصلاحيات | `/settings/permissions` | admin | منفّذة كاملة | T06 |

