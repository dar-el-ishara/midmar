# محور الحمل والتقسيم — محتوى ومراجع (١٥ ديسمبر ٢٠٢٦)

المحور ده جوه مِضمار v4: `preview/v4/load-axis.js`، والمكان في التطبيق `#/load`. المحتوى كله عربي RTL بنفس هوية v4 (كريمي، Cairo)، والحساب كله على الجهاز (localStorage: `midmar_load_v1`) — بيشتغل أوفلاين بعد أول فتح، ومفيش أي خدمة مدفوعة ولا مكتبة خارجية.

## الأجزاء الخمسة

1. **حاسبة حمل الجلسة** — الشدة (RPE ٠–١٠) × المدة (دقيقة) = وحدة حمل (AU). الرقم بيتجمع على الأسبوع. [1][3][4]
2. **الحمل الحاد والمزمن** — الحاد = مجموع آخر ٧ أيام. المزمن = متوسط الأسبوع على آخر ٢٨ يوم (المجموع ÷ عدد الأيام المتاحة × ٧). النسبة = الحاد ÷ المزمن، بطريقتين: نافذة ثابتة، ومتوسط متحرك أسي (EWMA). [8][9][15]
3. **تنبيه القفزة** — عتبات الموديل: أقل من ٠.٨، النطاق ٠.٨–١.٣، ١.٣–١.٥، ١.٥ فأعلى، بالإضافة إلى الزيادة الأسبوعية والرتابة. كل عتبة معاها مصدرها، ومكتوب إنها من الموديل مش من بيانات إصابة. [8][9][10][12][13]
4. **خطة الموسم** — فترات: إعداد · منافسة · انتقال، بأسابيع وتواريخ وحمل مستهدف لكل أسبوع. الافتراضات مكتوبة صريح كاختيارات تخطيطية. [18][19][7]
5. **سجل اللاعبين** — لكل لاعب تاريخ حصص مستقل، مع تصدير/استيراد JSON وCSV، وكله محفوظ على الجهاز.

## الحدود والقواعد المتفق عليها

- ACWR **متنازع عليه**: مفيش تقدير سببي، والنسبة فيها ارتباط رياضي بين الحاد والمزمن، والنطاق ٠.٨–١.٣ مش مشتق من بيانات إصابة. الشاشة بتقول ده في نفس الصفحة، مش في حاشية. [12][13][14][15]
- كل رقم أو عتبة في الواجهة معاه مؤلف · سنة · DOI. مفيش رقم مقرر من غير مصدر.
- نتائج دراسة على عينة معينة مكتوب جنبها العينة (رماة كريكيت سريعين، شباب نخبة كرة قدم)، ومش بتتقدم كقاعدة لكل اللاعبين. [10][11]
- أرقام النسخ والـDOI بالحروف اللاتينية في سطر LTR منفصل (`.src-cite`)، والنص العربي بالأرقام العربية — مفيش خلط في سطر واحد.
- لو البيانات مش كفاية (أقل من ١٤ يوم تاريخ، أو مفيش حمل مزمن)، الأداة بتقول كده وبتسيب النسبة من غير رقم بدل ما تطلع رقم مضلل.

## جدول المراجع (متحقق منها عبر Crossref، والـDOI هو المعرّف الرسمي)

| # | المرجع |
|---|---|
| 1 | Foster C, et al. A New Approach to Monitoring Exercise Training. J Strength Cond Res. 2001;15(1):109-115. DOI 10.1519/00124278-200102000-00019 |
| 2 | Foster C. Monitoring training in athletes with reference to overtraining syndrome. Med Sci Sports Exerc. 1998;30(7):1164-1168. DOI 10.1097/00005768-199807000-00023 |
| 3 | Borg GAV. Psychophysical bases of perceived exertion. Med Sci Sports Exerc. 1982;14(5):377-381. DOI 10.1249/00005768-198205000-00012 |
| 4 | Impellizzeri FM, et al. Use of RPE-Based Training Load in Soccer. Med Sci Sports Exerc. 2004;36(6):1042-1047. DOI 10.1249/01.MSS.0000128199.23901.2F |
| 5 | Haddad M, et al. Session-RPE Method for Training Load Monitoring. Front Neurosci. 2017;11:612. DOI 10.3389/fnins.2017.00612 |
| 6 | Bourdon PC, et al. Monitoring Athlete Training Loads: Consensus Statement. Int J Sports Physiol Perform. 2017;12(Suppl 2):S2-161-S2-170. DOI 10.1123/ijspp.2017-0208 |
| 7 | Soligard T, et al. How much is too much? (Part 1) IOC consensus statement on load in sport and risk of injury. Br J Sports Med. 2016;50(17):1030-1041. DOI 10.1136/bjsports-2016-096581 |
| 8 | Gabbett TJ. The training-injury prevention paradox. Br J Sports Med. 2016;50(5):273-280. DOI 10.1136/bjsports-2015-095788 |
| 9 | Blanch P, Gabbett TJ. Has the athlete trained enough to return to play safely? Br J Sports Med. 2016;50(8):471-475. DOI 10.1136/bjsports-2015-095445 |
| 10 | Hulin BT, et al. Spikes in acute workload are associated with increased injury risk in elite cricket fast bowlers. Br J Sports Med. 2016;48(8):708-712. DOI 10.1136/bjsports-2013-092524 |
| 11 | Bowen L, et al. Accumulated workloads and the acute:chronic workload ratio relate to injury risk in elite youth football players. Br J Sports Med. 2017;51(5):452-459. DOI 10.1136/bjsports-2015-095820 |
| 12 | Impellizzeri FM, et al. Acute:Chronic Workload Ratio: Conceptual Issues and Fundamental Pitfalls. Int J Sports Physiol Perform. 2020;15(6):907-913. DOI 10.1123/ijspp.2019-0864 |
| 13 | Impellizzeri FM, et al. What Role Do Chronic Workloads Play in the Acute to Chronic Workload Ratio? Time to Dismiss ACWR and Its Underlying Theory. Sports Med. 2021;51(3):581-592. DOI 10.1007/s40279-020-01378-6 |
| 14 | Lolli L, et al. Mathematical coupling causes spurious correlation within the conventional acute-to-chronic workload ratio calculations. Br J Sports Med. 2019;53(15):921-922. DOI 10.1136/bjsports-2017-098110 |
| 15 | Williams S, et al. Better way to determine the acute:chronic workload ratio? Br J Sports Med. 2017;51(3):209-210. DOI 10.1136/bjsports-2016-096589 |
| 16 | Maupin D, et al. The Relationship Between Acute:Chronic Workload Ratios and Injury Risk in Sports: A Systematic Review. Open Access J Sports Med. 2020;11:51-75. DOI 10.2147/OAJSM.S231405 |
| 17 | Wang C, et al. Analyzing Activity and Injury: Lessons Learned From the Acute:Chronic Workload Ratio. Sports Med. 2020;50(7):1243-1254. DOI 10.1007/s40279-020-01280-1 |
| 18 | Issurin VB. New Horizons for the Methodology and Physiology of Training Periodization. Sports Med. 2010;40(3):189-206. DOI 10.2165/11319770-000000000-00000 |
| 19 | Turner A. The Science and Practice of Periodization: A Brief Review. Strength Cond J. 2011;33(1):34-46. DOI 10.1519/SSC.0b013e3182079cdf |

## افتراضات خطة الموسم (تخطيط، مش نتائج دراسة)

- الإعداد: تصاعد من ٧٠٪ إلى ١٠٠٪ من الحمل الأساسي على طول أسابيع الإعداد.
- أسبوع تخفيف كل ٤ أسابيع عند ٧٨٪ من هدف الأسبوع (تقليد تخطيطي، دليله محدود).
- المنافسة: ١٠٢٪ / ٩٤٪ بالتناوب حول الحمل الأساسي.
- الانتقال: ٥٥٪ ثم ٤٢٪.
- الحمل الأساسي الافتراضي = الحمل المزمن المسجّل للاعب (مقرّب لأقرب ٥٠)، وأقل قيمة ٣٠٠ وحدة.

## للباني (الدمج)

- ملف جديد: `preview/v4/load-axis.js` (مستقل، بيفتح صفحة `#/load`).
- تعديلات `preview/v4/index.html` تلاتة بس: سطر `<script src="load-axis.js">` بعد `blueprint.js`، وفرع `else if(page==='load')` في الراوتر قبل فرع `book`، و`load:'train'` في خريطة `renderNav`، وكارت `#/load` في شبكة الصفحة الرئيسية.
- مفيش تعديل على `sw.js` ولا على أي بيانات موجودة. مفتاح التخزين منفصل (`midmar_load_v1`) فمفيش تعارض مع `midmar_v3`.
