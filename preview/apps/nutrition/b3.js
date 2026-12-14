/* deep.js */
var DEEP = Object.assign({}, D1, D2, D3, D4, D5, D6, D7, D8, D9);


/* figs.js */
/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams (offline, no images, no green)
   Each figure is drawn in code: Arabic labels, dark theme colours, no external files. */
var FIGS = {

L15:'<div class="card"><b>أنظمة الطاقة الثلاثة وزمن كل واحد</b>'+
'<svg direction="ltr" viewBox="0 0 340 170" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="أنظمة الطاقة الثلاثة">'+
'<text x="330" y="16" text-anchor="end" fill="var(--acc)" font-size="12">الزمن بالثواني</text>'+
'<line x1="20" y1="150" x2="320" y2="150" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="20" y="30" width="34" height="26" rx="4" fill="#b45309"/>'+
'<text x="37" y="48" text-anchor="middle" fill="var(--ink)" font-size="11">0-10</text>'+
'<text x="64" y="48" fill="var(--ink)" font-size="12">فوسفات الكرياتين: انفجار قصير جدا</text>'+
'<rect x="20" y="70" width="86" height="26" rx="4" fill="var(--acc)"/>'+
'<text x="63" y="88" text-anchor="middle" fill="var(--ink)" font-size="11">10-120</text>'+
'<text x="116" y="88" fill="var(--ink)" font-size="12">التحلل السكري: جهد عالٍ متكرر</text>'+
'<rect x="20" y="110" width="210" height="26" rx="4" fill="var(--pri)"/>'+
'<text x="125" y="128" text-anchor="middle" fill="#ffffff" font-size="11">120 ثانية وأكثر</text>'+
'<text x="320" y="128" text-anchor="end" fill="var(--ink)" font-size="11">الأكسدة الهوائية</text>'+
'<text x="330" y="166" text-anchor="end" fill="var(--mut)" font-size="10">الشدة العالية تستخدم الأنظمة السريعة، والزمن الطويل يستخدم الهوائي</text>'+
'</svg></div>',

L2:'<div class="card"><b>إعادة تعبئة الجليكوجين بعد تمرين شاق</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="إعادة تعبئة الجليكوجين">'+
'<line x1="30" y1="140" x2="320" y2="140" stroke="var(--mut)"/>'+
'<line x1="30" y1="140" x2="30" y2="30" stroke="var(--mut)"/>'+
'<text x="34" y="26" fill="var(--mut)" font-size="10">نسبة المخزون</text>'+
'<polyline points="30,120 90,95 150,70 210,45 290,32" fill="none" stroke="var(--acc)" stroke-width="3"/>'+
'<circle cx="30" cy="120" r="4" fill="#b45309"/><circle cx="90" cy="95" r="4" fill="var(--acc)"/>'+
'<circle cx="150" cy="70" r="4" fill="var(--acc)"/><circle cx="210" cy="45" r="4" fill="var(--acc)"/>'+
'<circle cx="290" cy="32" r="4" fill="var(--pri)"/>'+
'<text x="34" y="156" fill="var(--mut)" font-size="10">مباشرة</text>'+
'<text x="96" y="156" fill="var(--mut)" font-size="10">ساعتان</text>'+
'<text x="156" y="156" fill="var(--mut)" font-size="10">6 ساعات</text>'+
'<text x="212" y="156" fill="var(--mut)" font-size="10">12 ساعة</text>'+
'<text x="276" y="156" fill="var(--mut)" font-size="10">24 ساعة</text>'+
'<text x="320" y="176" text-anchor="end" fill="var(--ink)" font-size="10">أسرع تعويض في أول ساعتين: من 1٫0 إلى 1٫2 جم/كجم/ساعة</text>'+
'</svg></div>',

L6:'<div class="card"><b>خطة الترطيب حول التمرين</b>'+
'<svg direction="ltr" viewBox="0 0 340 150" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="خطة الترطيب">'+
'<line x1="22" y1="26" x2="22" y2="140" stroke="var(--line)" stroke-width="2"/>'+
'<circle cx="22" cy="30" r="5" fill="var(--pri)"/><text x="36" y="34" fill="var(--ink)" font-size="11.5">قبل 3 ساعات من التمرين</text><text x="36" y="48" fill="var(--mut)" font-size="9.5">اشرب تدريجيا حتى يطلع البول فاتح اللون</text>'+
'<circle cx="22" cy="66" r="5" fill="var(--pri)"/><text x="36" y="70" fill="var(--ink)" font-size="11.5">قبل 30 دقيقة</text><text x="36" y="84" fill="var(--mut)" font-size="9.5">كوب إلى كوبين (نحو 300 إلى 500 مل)</text>'+
'<circle cx="22" cy="102" r="5" fill="var(--acc)"/><text x="36" y="106" fill="var(--ink)" font-size="11.5">أثناء التمرين</text><text x="36" y="120" fill="var(--mut)" font-size="9.5">من 150 إلى 250 مل كل 15 إلى 20 دقيقة</text>'+
'<circle cx="22" cy="138" r="5" fill="var(--acc)"/><text x="36" y="142" fill="var(--ink)" font-size="11.5">بعد التمرين: من 1٫25 إلى 1٫5 لتر لكل كجم مفقود</text>'+
'</svg></div>',

L7:'<div class="card"><b>النوافذ الثلاث حول التمرين</b>'+
'<svg direction="ltr" viewBox="0 0 340 165" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="نوافذ التغذية">'+
'<rect x="16" y="26" width="100" height="68" rx="8" fill="var(--card)" stroke="var(--pri)"/>'+
'<text x="66" y="48" text-anchor="middle" fill="var(--pri)" font-size="11.5">قبل التمرين</text>'+
'<text x="66" y="66" text-anchor="middle" fill="var(--ink)" font-size="9.5">كارب + دهون قليلة</text>'+
'<text x="66" y="82" text-anchor="middle" fill="var(--mut)" font-size="9.5">قبلها 3 إلى 4 ساعات</text>'+
'<rect x="120" y="26" width="100" height="68" rx="8" fill="var(--card)" stroke="var(--acc)"/>'+
'<text x="170" y="48" text-anchor="middle" fill="var(--acc)" font-size="11.5">أثناء التمرين</text>'+
'<text x="170" y="66" text-anchor="middle" fill="var(--ink)" font-size="9.5">30 إلى 60 جم كارب/ساعة</text>'+
'<text x="170" y="82" text-anchor="middle" fill="var(--mut)" font-size="9.5">مع سوائل</text>'+
'<rect x="224" y="26" width="100" height="68" rx="8" fill="var(--card)" stroke="#b45309"/>'+
'<text x="274" y="48" text-anchor="middle" fill="#b45309" font-size="11.5">بعد التمرين</text>'+
'<text x="274" y="66" text-anchor="middle" fill="var(--ink)" font-size="9.5">20 إلى 40 جم بروتين</text>'+
'<text x="274" y="82" text-anchor="middle" fill="var(--mut)" font-size="9.5">مع كارب سريع</text>'+
'<text x="320" y="118" text-anchor="end" fill="var(--ink)" font-size="11">الهدف: وقود متاح، ثم إمداد مستمر، ثم إصلاح وتعويض</text>'+
'<text x="320" y="140" text-anchor="end" fill="var(--mut)" font-size="10">لا وجبة ثقيلة في آخر 30 دقيقة قبل الجهد</text>'+
'</svg></div>'
};

FIGS.L1='<div class="card"><b>طبق اللاعب: كيف نقسم الوجبة</b>'+
'<svg direction="ltr" viewBox="0 0 340 200" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="طبق اللاعب">'+
'<circle cx="110" cy="100" r="70" fill="none" stroke="var(--mut)" stroke-width="2"/>'+
'<path d="M110 30 A70 70 0 0 0 110 170 Z" fill="var(--pri)" opacity="0.85"/>'+
'<path d="M110 30 A70 70 0 0 1 180 100 L110 100 Z" fill="var(--acc)" opacity="0.9"/>'+
'<path d="M180 100 A70 70 0 0 1 110 170 L110 100 Z" fill="#b45309" opacity="0.85"/>'+
'<text x="215" y="60" fill="var(--pri)" font-size="12">نصف: خضار وفاكهة</text>'+
'<text x="215" y="88" fill="var(--acc)" font-size="12">ربع: نشويات</text>'+
'<text x="215" y="116" fill="#b45309" font-size="12">ربع: بروتين</text>'+
'<text x="215" y="144" fill="var(--ink)" font-size="12">+ ماء مع كل وجبة</text>'+
'<text x="215" y="170" fill="var(--mut)" font-size="10">أيام الجهد العالي: نشويات أكثر</text>'+
'</svg></div>';

FIGS.L4='<div class="card"><b>حدود الدهون اليومية حسب منظمة الصحة العالمية</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="حدود الدهون">'+
'<text x="20" y="28" fill="var(--ink)" font-size="12">إجمالي الدهون</text>'+
'<rect x="20" y="34" width="300" height="16" rx="8" fill="var(--card)" stroke="var(--mut)"/>'+
'<rect x="20" y="34" width="90" height="16" rx="8" fill="var(--pri)"/>'+
'<text x="326" y="28" text-anchor="end" fill="var(--pri)" font-size="11">أقل من 30% من الطاقة</text>'+
'<text x="20" y="72" fill="var(--ink)" font-size="12">الدهون المشبعة</text>'+
'<rect x="20" y="78" width="300" height="16" rx="8" fill="var(--card)" stroke="var(--mut)"/>'+
'<rect x="20" y="78" width="30" height="16" rx="8" fill="var(--acc)"/>'+
'<text x="326" y="72" text-anchor="end" fill="var(--acc)" font-size="11">أقل من 10%</text>'+
'<text x="20" y="116" fill="var(--ink)" font-size="12">الدهون المتحولة</text>'+
'<rect x="20" y="122" width="300" height="16" rx="8" fill="var(--card)" stroke="var(--mut)"/>'+
'<rect x="20" y="122" width="8" height="16" rx="4" fill="#b45309"/>'+
'<text x="326" y="116" text-anchor="end" fill="#b45309" font-size="11">أقل من 1%</text>'+
'<text x="326" y="164" text-anchor="end" fill="var(--mut)" font-size="10">النوع والكمية أهم من إلغاء الدهون</text>'+
'</svg></div>';

FIGS.L11='<div class="card"><b>ترتيب الدليل في المكملات</b>'+
'<svg direction="ltr" viewBox="0 0 340 180" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="ترتيب الدليل">'+
'<rect x="40" y="22" width="260" height="34" rx="6" fill="var(--card)" stroke="#b45309"/>'+
'<text x="170" y="44" text-anchor="middle" fill="#b45309" font-size="11">مواد تُباع بكلام كبير ودليل صغير</text>'+
'<rect x="26" y="64" width="288" height="34" rx="6" fill="var(--card)" stroke="var(--acc)"/>'+
'<text x="170" y="86" text-anchor="middle" fill="var(--acc)" font-size="11">مواد لها دليل وجرعة محددة</text>'+
'<rect x="12" y="106" width="316" height="34" rx="6" fill="var(--card)" stroke="var(--pri)"/>'+
'<text x="170" y="128" text-anchor="middle" fill="var(--pri)" font-size="11">الطعام أولا: احتياجك اليومي من الأكل</text>'+
'<text x="326" y="166" text-anchor="end" fill="var(--mut)" font-size="10">الأساس عريض، والقمة ضيقة: المكمل إضافة لا أساس</text>'+
'</svg></div>';

FIGS.L12='<div class="card"><b>مقارنة مصادر الحديد والكالسيوم (لكل 100 جرام، USDA)</b>'+
'<svg direction="ltr" viewBox="0 0 340 218" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="مصادر الحديد والكالسيوم">'+
'<text x="326" y="16" text-anchor="end" fill="var(--acc)" font-size="12">حديد (ملجم)</text>'+
'<text x="326" y="36" text-anchor="end" fill="var(--ink)" font-size="10">عدس مطبوخ 3٫33</text>'+
'<rect x="186" y="40" width="100" height="10" rx="5" fill="var(--acc)"/>'+
'<text x="326" y="68" text-anchor="end" fill="var(--ink)" font-size="10">سبانخ نيئة 2٫71</text>'+
'<rect x="206" y="72" width="80" height="10" rx="5" fill="var(--acc)"/>'+
'<text x="326" y="100" text-anchor="end" fill="var(--ink)" font-size="10">لحم مفروم 2٫24</text>'+
'<rect x="222" y="104" width="64" height="10" rx="5" fill="var(--acc)"/>'+
'<text x="326" y="134" text-anchor="end" fill="var(--pri)" font-size="12">كالسيوم (ملجم)</text>'+
'<text x="326" y="154" text-anchor="end" fill="var(--ink)" font-size="10">موتزاريلا 782</text>'+
'<rect x="66" y="158" width="220" height="10" rx="5" fill="var(--pri)"/>'+
'<text x="326" y="182" text-anchor="end" fill="var(--ink)" font-size="10">فيتا 493</text>'+
'<rect x="146" y="186" width="140" height="10" rx="5" fill="var(--pri)"/>'+
'<text x="326" y="210" text-anchor="end" fill="var(--ink)" font-size="10">لبن كامل 113</text>'+
'<rect x="266" y="214" width="32" height="10" rx="5" fill="var(--pri)"/>'+
'</svg><div class="tag">الحديد النباتي يُمتص أفضل مع فيتامين C، وأقل مع الشاي. الأرقام لكل 100 جرام من USDA.</div>';



/* figs2.js */
/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams, part 2 (L16, L19, L21)
   Drawn in code: Arabic labels, dark theme, no green, no external files. */
var FIGS2 = {

L16:'<div class="card"><b>توزيع البروتين على أربع وجبات (لاعب 70 كجم)</b>'+
'<svg direction="ltr" viewBox="0 0 340 190" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="توزيع البروتين على الوجبات">'+
'<line x1="20" y1="160" x2="330" y2="160" stroke="var(--mut)" stroke-width="1"/>'+
'<line x1="20" y1="113" x2="330" y2="113" stroke="var(--acc)" stroke-width="1" stroke-dasharray="5 4"/>'+
''+
'<rect x="40" y="118" width="40" height="42" rx="4" fill="var(--pri)"/>'+
'<text x="60" y="112" text-anchor="middle" fill="var(--ink)" font-size="12">25</text>'+
'<text x="60" y="176" text-anchor="middle" fill="var(--mut)" font-size="11">فطور</text>'+
'<rect x="120" y="83" width="40" height="77" rx="4" fill="var(--acc)"/>'+
'<text x="140" y="77" text-anchor="middle" fill="var(--ink)" font-size="12">46</text>'+
'<text x="140" y="176" text-anchor="middle" fill="var(--mut)" font-size="11">غداء</text>'+
'<rect x="200" y="126" width="40" height="34" rx="4" fill="#b45309"/>'+
'<text x="220" y="120" text-anchor="middle" fill="var(--ink)" font-size="12">20</text>'+
'<text x="220" y="176" text-anchor="middle" fill="var(--mut)" font-size="11">سناك</text>'+
'<rect x="280" y="110" width="40" height="50" rx="4" fill="var(--pri)"/>'+
'<text x="300" y="104" text-anchor="middle" fill="var(--ink)" font-size="12">30</text>'+
'<text x="300" y="176" text-anchor="middle" fill="var(--mut)" font-size="11">عشاء</text>'+
'<text x="20" y="16" text-anchor="start" fill="var(--mut)" font-size="11">الجرامات</text>'+
'</svg><div class="tag" style="text-align:center">الخط المتقطع = الهدف لكل وجبة (28 جراما)</div><div class="tag">المجموع 121 جراما في اليوم. لا وجبة تحت 20 جراما، ولا وجبة تحمل كل اليوم.</div></div>',

L19:'<div class="card"><b>جرعة الكافيين: أين تقع في المدى المفيد</b>'+
'<svg direction="ltr" viewBox="0 0 340 150" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="مدى جرعة الكافيين">'+
'<rect x="20" y="50" width="70" height="34" rx="4" fill="var(--mut)"/>'+
'<text x="55" y="72" text-anchor="middle" fill="var(--ink)" font-size="11">أقل من 3</text>'+
'<rect x="95" y="50" width="105" height="34" rx="4" fill="var(--acc)"/>'+
'<text x="147" y="72" text-anchor="middle" fill="var(--ink)" font-size="12">3 إلى 6</text>'+
'<rect x="205" y="50" width="70" height="34" rx="4" fill="var(--pri)"/>'+
'<text x="240" y="72" text-anchor="middle" fill="var(--ink)" font-size="11">6 إلى 9</text>'+
'<rect x="280" y="50" width="40" height="34" rx="4" fill="#b45309"/>'+
'<text x="300" y="72" text-anchor="middle" fill="var(--ink)" font-size="11">أكثر</text>'+
'<text x="330" y="40" text-anchor="end" fill="var(--mut)" font-size="11">ملجم لكل كيلوجرام من وزن الجسم</text>'+
'<text x="330" y="106" text-anchor="end" fill="var(--acc)" font-size="11">المدى الفعال: من 3 إلى 6</text>'+
'<text x="330" y="124" text-anchor="end" fill="var(--pri)" font-size="11">لا فائدة إضافية تذكر</text>'+
'<text x="330" y="142" text-anchor="end" fill="#b45309" font-size="11">أعراض جانبية أعلى بلا فائدة</text>'+
'</svg><div class="tag">لاعب 70 كجم: المدى المفيد بين 210 و420 ملجم. والتوقيت نحو ساعة قبل الجهد.</div></div>',

L21:'<div class="card"><b>كيف تحسب معدل تعرقك في ثلاث خطوات</b>'+
'<svg direction="ltr" viewBox="0 0 340 170" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="حساب معدل التعرق">'+
'<rect x="150" y="10" width="170" height="30" rx="6" fill="var(--mut)"/>'+
'<text x="235" y="30" text-anchor="middle" fill="var(--ink)" font-size="12">1. الوزن قبل التمرين: 70٫0 كجم</text>'+
'<rect x="150" y="55" width="170" height="30" rx="6" fill="var(--mut)"/>'+
'<text x="235" y="75" text-anchor="middle" fill="var(--ink)" font-size="12">2. الوزن بعد التمرين: 69٫2 كجم</text>'+
'<rect x="150" y="100" width="170" height="30" rx="6" fill="var(--mut)"/>'+
'<text x="235" y="120" text-anchor="middle" fill="var(--ink)" font-size="12">3. المشروب أثناء التمرين: 0٫5 لتر</text>'+
'<rect x="20" y="52" width="110" height="34" rx="6" fill="var(--acc)"/>'+
'<text x="75" y="74" text-anchor="middle" fill="var(--ink)" font-size="12">الفقد 1٫3 لتر</text>'+
'<rect x="20" y="104" width="110" height="34" rx="6" fill="var(--pri)"/>'+
'<text x="75" y="126" text-anchor="middle" fill="var(--ink)" font-size="11">0٫87 لتر/ساعة</text>'+
'<text x="235" y="152" text-anchor="middle" fill="var(--mut)" font-size="11">(70٫0 - 69٫2) + 0٫5 = 1٫3 لتر في 90 دقيقة</text>'+
'</svg><div class="tag">بعد التمرين عوّض نحو 1٫5 لتر لكل كيلوجرام مفقود، موزعة على الساعات التالية.</div></div>'
};
FIGS=Object.assign(FIGS,FIGS2);


/* figs3.js */
/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams, part 3 (L17, L18, L20)
   Drawn in code: Arabic labels, dark theme, no green, no external files. */
var FIGS3 = {

L17:'<div class="card"><b>الحديد: ما يرفع الامتصاص وما يخفضه</b>'+
'<svg direction="ltr" viewBox="0 0 340 175" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="امتصاص الحديد">'+
'<rect x="170" y="10" width="160" height="30" rx="6" fill="var(--mut)"/>'+
'<text x="250" y="30" text-anchor="middle" fill="var(--ink)" font-size="12">حديد من الطعام</text>'+
'<path d="M250 40 L250 55 M250 55 L110 55 M250 55 L290 55" stroke="var(--mut)" stroke-width="1"/>'+
'<path d="M110 55 L110 70 M290 55 L290 70" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="30" y="70" width="160" height="34" rx="6" fill="var(--acc)"/>'+
'<text x="110" y="92" text-anchor="middle" fill="var(--ink)" font-size="12">هيمي: لحم وسمك ودجاج</text>'+
'<rect x="210" y="70" width="110" height="34" rx="6" fill="var(--pri)"/>'+
'<text x="265" y="92" text-anchor="middle" fill="var(--ink)" font-size="12">غير هيمي: بقول</text>'+
'<text x="110" y="122" text-anchor="middle" fill="var(--acc)" font-size="11">امتصاص أعلى</text>'+
'<text x="265" y="122" text-anchor="middle" fill="var(--pri)" font-size="11">امتصاص أقل</text>'+
'<rect x="30" y="134" width="290" height="30" rx="6" fill="var(--card)"/>'+
'<text x="175" y="154" text-anchor="middle" fill="var(--ink)" font-size="11">فيتامين C يرفع الامتصاص | الشاي والقهوة والكالسيوم يخفضونه</text>'+
'</svg><div class="tag">عدس مع ليمون أو برتقال، وشاي بعد الوجبة بساعة، وليس معها.</div></div>',

L18:'<div class="card"><b>الكالسيوم في 100 جرام من أطعمة مألوفة</b>'+
'<svg direction="ltr" viewBox="0 0 340 190" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="الكالسيوم في الأطعمة">'+
'<line x1="110" y1="20" x2="110" y2="170" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="110" y="24" width="150" height="18" rx="3" fill="var(--acc)"/>'+
'<text x="104" y="38" text-anchor="end" fill="var(--ink)" font-size="11">موتزاريلا</text>'+
'<text x="266" y="38" fill="var(--acc)" font-size="11">782</text>'+
'<rect x="110" y="52" width="82" height="18" rx="3" fill="var(--pri)"/>'+
'<text x="104" y="66" text-anchor="end" fill="var(--ink)" font-size="11">طحينة</text>'+
'<text x="198" y="66" fill="var(--pri)" font-size="11">426</text>'+
'<rect x="110" y="80" width="73" height="18" rx="3" fill="var(--pri)"/>'+
'<text x="104" y="94" text-anchor="end" fill="var(--ink)" font-size="11">سردين</text>'+
'<text x="189" y="94" fill="var(--pri)" font-size="11">382</text>'+
'<rect x="110" y="108" width="35" height="18" rx="3" fill="var(--mut)"/>'+
'<text x="104" y="122" text-anchor="end" fill="var(--ink)" font-size="11">زبادي</text>'+
'<text x="151" y="122" fill="var(--mut)" font-size="11">183</text>'+
'<rect x="110" y="136" width="23" height="18" rx="3" fill="var(--mut)"/>'+
'<text x="104" y="150" text-anchor="end" fill="var(--ink)" font-size="11">لبن</text>'+
'<text x="139" y="150" fill="var(--mut)" font-size="11">120</text>'+
'<text x="330" y="176" text-anchor="end" fill="var(--mut)" font-size="11">ملجم كالسيوم لكل 100 جرام (USDA)</text>'+
'</svg><div class="tag">المراهق يحتاج 1300 ملجم يوميا، والبالغ 1000. الوزن يوضح لماذا يحتاج المراهق مصدرا في كل وجبة.</div></div>',

L20:'<div class="card"><b>طريقان للكرياتين: تحميل سريع أو جرعة ثابتة</b>'+
'<svg direction="ltr" viewBox="0 0 340 165" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="طريقا الكرياتين">'+
'<text x="330" y="14" text-anchor="end" fill="var(--mut)" font-size="11">مخزون العضلة مع الوقت</text>'+
'<line x1="30" y1="130" x2="330" y2="130" stroke="var(--mut)" stroke-width="1"/>'+
'<path d="M30 128 L70 40 L320 40" stroke="var(--acc)" stroke-width="2" fill="none"/>'+
'<path d="M30 128 L320 62" stroke="var(--pri)" stroke-width="2" fill="none" stroke-dasharray="6 4"/>'+
'<text x="330" y="34" text-anchor="end" fill="var(--acc)" font-size="11">تحميل: 20 جراما لأيام قليلة</text>'+
'<text x="330" y="118" text-anchor="end" fill="var(--pri)" font-size="11">من 3 إلى 5 جرامات يوميا: نحو 28 يوما</text>'+
'<text x="30" y="146" fill="var(--mut)" font-size="11">البداية</text>'+
'<text x="320" y="146" text-anchor="end" fill="var(--mut)" font-size="11">بعد شهر</text>'+
'</svg><div class="tag">الطريقان يصلان لنفس المخزون، والفرق في السرعة. الصيانة من 3 إلى 5 جرامات يوميا بعد ذلك.</div></div>'
};
FIGS=Object.assign(FIGS,FIGS3);


/* figs4.js */
/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams, part 4 (L3, L5, L9)
   Drawn in code: Arabic labels, dark theme, no green, no external files. */
var FIGS4 = {

L3:'<div class="card"><b>البروتين في 100 جرام من أطعمة شائعة</b>'+
'<svg direction="ltr" viewBox="0 0 340 190" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="البروتين في الأطعمة">'+
'<line x1="110" y1="20" x2="110" y2="170" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="110" y="24" width="120" height="18" rx="3" fill="var(--acc)"/>'+
'<text x="104" y="38" text-anchor="end" fill="var(--ink)" font-size="11">دجاج مشوي</text>'+
'<text x="236" y="38" fill="var(--acc)" font-size="11">31٫0</text>'+
'<rect x="110" y="52" width="75" height="18" rx="3" fill="var(--pri)"/>'+
'<text x="104" y="66" text-anchor="end" fill="var(--ink)" font-size="11">تونة بالماء</text>'+
'<text x="191" y="66" fill="var(--pri)" font-size="11">19٫4</text>'+
'<rect x="110" y="80" width="49" height="18" rx="3" fill="var(--pri)"/>'+
'<text x="104" y="94" text-anchor="end" fill="var(--ink)" font-size="11">بيض مسلوق</text>'+
'<text x="165" y="94" fill="var(--pri)" font-size="11">12٫6</text>'+
'<rect x="110" y="108" width="40" height="18" rx="3" fill="var(--mut)"/>'+
'<text x="104" y="122" text-anchor="end" fill="var(--ink)" font-size="11">زبادي يوناني</text>'+
'<text x="156" y="122" fill="var(--mut)" font-size="11">10٫2</text>'+
'<rect x="110" y="136" width="35" height="18" rx="3" fill="var(--mut)"/>'+
'<text x="104" y="150" text-anchor="end" fill="var(--ink)" font-size="11">عدس مسلوق</text>'+
'<text x="151" y="150" fill="var(--mut)" font-size="11">9٫0</text>'+
'<text x="330" y="176" text-anchor="end" fill="var(--mut)" font-size="11">جرام بروتين لكل 100 جرام (USDA)</text>'+
'</svg><div class="tag">العدس أقل رقما، لكنه يحمل أليافا وكربوهيدرات، ولهذا يحتاج النباتي كمية أكبر.</div></div>',

L5:'<div class="card"><b>من احتياجك إلى سعراتك اليومية في ثلاث خطوات</b>'+
'<svg direction="ltr" viewBox="0 0 340 175" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="حساب السعرات">'+
'<rect x="95" y="10" width="150" height="34" rx="6" fill="var(--mut)"/>'+
'<text x="170" y="32" text-anchor="middle" fill="var(--ink)" font-size="12">1. احسب BMR بمعادلة Mifflin</text>'+
'<path d="M170 44 L170 58" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="95" y="58" width="150" height="34" rx="6" fill="var(--pri)"/>'+
'<text x="170" y="80" text-anchor="middle" fill="var(--ink)" font-size="12">2. اضرب في معامل النشاط</text>'+
'<path d="M170 92 L170 106" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="95" y="106" width="150" height="34" rx="6" fill="var(--acc)"/>'+
'<text x="170" y="128" text-anchor="middle" fill="var(--ink)" font-size="12">3. الناتج هو TDEE</text>'+
'<text x="330" y="158" text-anchor="end" fill="var(--mut)" font-size="11">BMR × 1٫2 إلى 1٫9 = TDEE</text>'+
'</svg><div class="tag">المعامل يعتمد على نشاطك اليومي كله، لا على التمرين وحده. والحاسبة تشرح كل خطوة.</div></div>',

L9:'<div class="card"><b>خط زمني ليوم المباراة (من اليمين إلى اليسار)</b>'+
'<svg direction="ltr" viewBox="0 0 340 175" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="خط زمني ليوم المباراة">'+
'<line x1="20" y1="90" x2="320" y2="90" stroke="var(--mut)" stroke-width="1"/>'+
'<circle cx="290" cy="90" r="5" fill="var(--acc)"/><text x="290" y="76" text-anchor="middle" fill="var(--acc)" font-size="11">قبل 3 ساعات</text><text x="290" y="112" text-anchor="middle" fill="var(--ink)" font-size="11">وجبة كاملة</text>'+
'<circle cx="215" cy="90" r="5" fill="var(--acc)"/><text x="215" y="76" text-anchor="middle" fill="var(--acc)" font-size="11">قبل ساعة</text><text x="215" y="112" text-anchor="middle" fill="var(--ink)" font-size="11">سناك خفيف</text>'+
'<circle cx="140" cy="90" r="5" fill="var(--pri)"/><text x="140" y="76" text-anchor="middle" fill="var(--pri)" font-size="11">أثناء اللعب</text><text x="140" y="112" text-anchor="middle" fill="var(--ink)" font-size="11">ماء وأملاح</text>'+
'<circle cx="60" cy="90" r="5" fill="#b45309"/><text x="60" y="76" text-anchor="middle" fill="#b45309" font-size="11">بعد المباراة</text><text x="60" y="112" text-anchor="middle" fill="var(--ink)" font-size="11">بروتين وكارب</text>'+
'<text x="320" y="150" text-anchor="end" fill="var(--mut)" font-size="11">ابدأ من اليمين: الوجبة ثم السناك ثم اللعب ثم الاستشفاء</text>'+
'</svg><div class="tag">الدرس يشرح: من 1 إلى 1٫2 جرام كربوهيدرات/كجم في الساعة الأولى بعد المباراة مع من 20 إلى 40 جراما بروتين.</div></div>'
};
FIGS=Object.assign(FIGS,FIGS4);


/* figs5.js */
/* SPORT NUTRITION & PERFORMANCE PRO - inline SVG diagrams, part 5 (L8, L10, L13, L14)
   Drawn in code: Arabic labels, dark theme, no green, no external files. */
var FIGS5 = {

L8:'<div class="card"><b>أربع أدوات للاستشفاء مرتبة بالأثر</b>'+
'<svg direction="ltr" viewBox="0 0 340 170" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="أدوات الاستشفاء">'+
'<rect x="20" y="20" width="300" height="28" rx="6" fill="var(--acc)"/>'+
'<text x="170" y="39" text-anchor="middle" fill="var(--ink)" font-size="12">النوم من 8 إلى 9 ساعات</text>'+
'<rect x="20" y="56" width="250" height="28" rx="6" fill="var(--pri)"/>'+
'<text x="145" y="75" text-anchor="middle" fill="var(--ink)" font-size="12">سعرات وبروتين كافيان</text>'+
'<rect x="20" y="92" width="200" height="28" rx="6" fill="var(--pri)"/>'+
'<text x="120" y="111" text-anchor="middle" fill="var(--ink)" font-size="12">كربوهيدرات لتعويض الجليكوجين</text>'+
'<rect x="20" y="128" width="150" height="28" rx="6" fill="var(--mut)"/>'+
'<text x="95" y="147" text-anchor="middle" fill="var(--ink)" font-size="12">سوائل وأملاح</text>'+
'</svg><div class="tag">الطول يمثل الأثر النسبي. المكملات تأتي بعد هذه الأربعة، لا قبلها.</div></div>',

L10:'<div class="card"><b>خطوط حمراء في تغذية الناشئ</b>'+
'<svg direction="ltr" viewBox="0 0 340 165" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="خطوط حمراء للناشئين">'+
'<rect x="20" y="14" width="300" height="30" rx="6" fill="var(--card)"/>'+
'<text x="330" y="34" text-anchor="end" fill="#b45309" font-size="12">لا معادلات الكبار ولا حجب سعرات</text>'+
'<rect x="20" y="50" width="300" height="30" rx="6" fill="var(--card)"/>'+
'<text x="330" y="70" text-anchor="end" fill="#b45309" font-size="12">لا حِميات قاسية ولا تنشيف قبل النمو</text>'+
'<rect x="20" y="86" width="300" height="30" rx="6" fill="var(--card)"/>'+
'<text x="330" y="106" text-anchor="end" fill="#b45309" font-size="12">لا مكملات ولا كرياتين تحت 18</text>'+
'<rect x="20" y="122" width="300" height="30" rx="6" fill="var(--mut)"/>'+
'<text x="330" y="142" text-anchor="end" fill="var(--acc)" font-size="12">البديل: طعام كاف + نوم + تدريب منظم</text>'+
'</svg><div class="tag">الحاسبة تحجب من هم تحت 18، والقرار في أي مكمل يحتاج طبيبا لا تطبيقا.</div></div>',

L13:'<div class="card"><b>أسبوع مزدحم: ثلاثة مباريات في سبعة أيام</b>'+
'<svg direction="ltr" viewBox="0 0 340 165" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="أسبوع مزدحم">'+
'<text x="330" y="14" text-anchor="end" fill="var(--mut)" font-size="11">كل عمود يوم، والارتفاع كمية الكربوهيدرات</text>'+
'<line x1="20" y1="130" x2="330" y2="130" stroke="var(--mut)" stroke-width="1"/>'+
'<rect x="30" y="70" width="30" height="60" rx="3" fill="var(--acc)"/><text x="45" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">مباراة</text>'+
'<rect x="75" y="100" width="30" height="30" rx="3" fill="var(--pri)"/><text x="90" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">استشفاء</text>'+
'<rect x="120" y="112" width="30" height="18" rx="3" fill="var(--mut)"/><text x="135" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">راحة</text>'+
'<rect x="165" y="88" width="30" height="42" rx="3" fill="var(--pri)"/><text x="180" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">تدريب</text>'+
'<rect x="210" y="70" width="30" height="60" rx="3" fill="var(--acc)"/><text x="225" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">مباراة</text>'+
'<rect x="255" y="100" width="30" height="30" rx="3" fill="var(--pri)"/><text x="270" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">استشفاء</text>'+
'<rect x="300" y="70" width="30" height="60" rx="3" fill="var(--acc)"/><text x="315" y="146" text-anchor="middle" fill="var(--mut)" font-size="10">مباراة</text>'+
'</svg><div class="tag">في الأسبوع المزدحم يرتفع الكربوهيدرات في أيام المباريات ويقل في أيام الراحة، والبروتين يبقى ثابتا.</div></div>',

L14:'<div class="card"><b>طبق يوم الراحة مقابل يوم المباراة</b>'+
'<svg direction="ltr" viewBox="0 0 340 160" width="100%" style="max-width:420px;display:block;margin:8px auto" role="img" aria-label="طبق الراحة والمباراة">'+
'<text x="20" y="20" fill="var(--ink)" font-size="11.5">يوم راحة</text>'+
'<rect x="20" y="26" width="120" height="26" fill="var(--acc)"/>'+
'<rect x="140" y="26" width="105" height="26" fill="var(--pri)"/>'+
'<rect x="245" y="26" width="75" height="26" fill="#b45309"/>'+
'<text x="80" y="44" text-anchor="middle" fill="#ffffff" font-size="10">40٪</text>'+
'<text x="192" y="44" text-anchor="middle" fill="#ffffff" font-size="10">35٪</text>'+
'<text x="282" y="44" text-anchor="middle" fill="#ffffff" font-size="10">25٪</text>'+
'<text x="20" y="76" fill="var(--ink)" font-size="11.5">يوم مباراة</text>'+
'<rect x="20" y="82" width="165" height="26" fill="var(--acc)"/>'+
'<rect x="185" y="82" width="90" height="26" fill="var(--pri)"/>'+
'<rect x="275" y="82" width="45" height="26" fill="#b45309"/>'+
'<text x="102" y="100" text-anchor="middle" fill="#ffffff" font-size="10">55٪</text>'+
'<text x="230" y="100" text-anchor="middle" fill="#ffffff" font-size="10">30٪</text>'+
'<text x="297" y="100" text-anchor="middle" fill="#ffffff" font-size="10">15٪</text>'+
'<text x="320" y="132" text-anchor="end" fill="var(--mut)" font-size="10">برتقالي: كربوهيدرات | أحمر: بروتين | بني: خضار</text>'+
'</svg><div class="tag">يوم المباراة: حصة الكربوهيدرات أكبر (55٪ من الطبق) والخضار أقل، والبروتين يبقى قريبا من نسبته في يوم الراحة.</div></div>'
};
FIGS=Object.assign(FIGS,FIGS5);


/* foods.js */
/* Values per 100 g, USDA FoodData Central SR Legacy (2018-04 release), copied unchanged. null = not reported by USDA. */
var FOODS=[{"id": "171477", "ar": "صدر دجاج مشوي", "en": "Chicken breast, roasted", "usda": "Chicken, broilers or fryers, breast, meat only, cooked, roasted", "cat": "meat", "state": "cooked", "n": {"kcal": 165.0, "p": 31.02, "f": 3.57, "c": 0.0, "fib": 0.0, "na": 74.0, "k": 256.0, "ca": 15.0, "fe": 1.04, "mg": 29.0, "vc": 0.0, "zn": 1.0}, "portion": {"d": "1 cup, chopped or diced", "g": 140.0}}, {"id": "171077", "ar": "صدر دجاج نيء", "en": "Chicken breast, raw", "usda": "Chicken, broiler or fryers, breast, skinless, boneless, meat only, raw", "cat": "meat", "state": "raw", "n": {"kcal": 120.0, "p": 22.5, "f": 2.62, "c": 0.0, "fib": 0.0, "na": 45.0, "k": 334.0, "ca": 5.0, "fe": 0.37, "mg": 28.0, "vc": 0.0, "zn": 0.68}, "portion": {"d": "4 oz", "g": 113.0}}, {"id": "174030", "ar": "لحم بقري مفروم 90% (نيء)", "en": "Beef, ground 90% lean", "usda": "Beef, ground, 90% lean meat / 10% fat, raw", "cat": "meat", "state": "raw", "n": {"kcal": 176.0, "p": 20.0, "f": 10.0, "c": 0.0, "fib": 0.0, "na": 66.0, "k": 321.0, "ca": 12.0, "fe": 2.24, "mg": 20.0, "vc": 0.0, "zn": 4.79}, "portion": {"d": "4 oz", "g": 113.0}}, {"id": "174370", "ar": "لحم ضأن مفروم (نيء)", "en": "Lamb, ground", "usda": "Lamb, ground, raw", "cat": "meat", "state": "raw", "n": {"kcal": 282.0, "p": 16.56, "f": 23.41, "c": 0.0, "fib": 0.0, "na": 59.0, "k": 222.0, "ca": 16.0, "fe": 1.55, "mg": 21.0, "vc": 0.0, "zn": 3.41}, "portion": {"d": "1 oz", "g": 28.4}}, {"id": "173709", "ar": "تونة معلبة بالماء (مصفاة)", "en": "Tuna, light, canned in water", "usda": "Fish, tuna, light, canned in water, drained solids (Includes foods for USDA's Food Distribution Program)", "cat": "meat", "state": "canned", "n": {"kcal": 86.0, "p": 19.44, "f": 0.96, "c": 0.0, "fib": 0.0, "na": 247.0, "k": 179.0, "ca": 17.0, "fe": 1.63, "mg": 23.0, "vc": 0.0, "zn": 0.69}, "portion": {"d": "1 oz", "g": 28.4}}, {"id": "175168", "ar": "سلمون مزروع مطبوخ", "en": "Salmon, Atlantic farmed, cooked", "usda": "Fish, salmon, Atlantic, farmed, cooked, dry heat", "cat": "meat", "state": "cooked", "n": {"kcal": 206.0, "p": 22.1, "f": 12.35, "c": 0.0, "fib": 0.0, "na": 61.0, "k": 384.0, "ca": 15.0, "fe": 0.34, "mg": 30.0, "vc": 3.7, "zn": 0.43}, "portion": {"d": "3 oz", "g": 85.0}}, {"id": "175177", "ar": "بلطي مطبوخ", "en": "Tilapia, cooked", "usda": "Fish, tilapia, cooked, dry heat", "cat": "meat", "state": "cooked", "n": {"kcal": 128.0, "p": 26.15, "f": 2.65, "c": 0.0, "fib": 0.0, "na": 56.0, "k": 380.0, "ca": 14.0, "fe": 0.69, "mg": 34.0, "vc": 0.0, "zn": 0.41}, "portion": {"d": "1 fillet", "g": 87.0}}, {"id": "175139", "ar": "سردين معلب بالزيت (مصفى)", "en": "Sardine, canned in oil", "usda": "Fish, sardine, Atlantic, canned in oil, drained solids with bone", "cat": "meat", "state": "canned", "n": {"kcal": 208.0, "p": 24.62, "f": 11.45, "c": 0.0, "fib": 0.0, "na": 307.0, "k": 397.0, "ca": 382.0, "fe": 2.92, "mg": 39.0, "vc": 0.0, "zn": 1.31}, "portion": {"d": "1 cup, drained", "g": 149.0}}, {"id": "171287", "ar": "بيض كامل نيء", "en": "Egg, whole, raw", "usda": "Egg, whole, raw, fresh", "cat": "dairy", "state": "raw", "n": {"kcal": 143.0, "p": 12.56, "f": 9.51, "c": 0.72, "fib": 0.0, "na": 142.0, "k": 138.0, "ca": 56.0, "fe": 1.75, "mg": 12.0, "vc": 0.0, "zn": 1.29}, "portion": {"d": "1 large", "g": 50.0}}, {"id": "173424", "ar": "بيض مسلوق", "en": "Egg, hard-boiled", "usda": "Egg, whole, cooked, hard-boiled", "cat": "dairy", "state": "cooked", "n": {"kcal": 155.0, "p": 12.58, "f": 10.61, "c": 1.12, "fib": 0.0, "na": 124.0, "k": 126.0, "ca": 50.0, "fe": 1.19, "mg": 10.0, "vc": 0.0, "zn": 1.05}, "portion": {"d": "1 cup, chopped", "g": 136.0}}, {"id": "171265", "ar": "لبن كامل الدسم", "en": "Milk, whole", "usda": "Milk, whole, 3.25% milkfat, with added vitamin D", "cat": "dairy", "state": "liquid", "n": {"kcal": 61.0, "p": 3.15, "f": 3.25, "c": 4.8, "fib": 0.0, "na": 43.0, "k": 132.0, "ca": 113.0, "fe": 0.03, "mg": 10.0, "vc": 0.0, "zn": 0.37}, "portion": {"d": "1 cup", "g": 244.0}}, {"id": "171267", "ar": "لبن 2% دسم", "en": "Milk, 2% fat", "usda": "Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D", "cat": "dairy", "state": "liquid", "n": {"kcal": 50.0, "p": 3.3, "f": 1.98, "c": 4.8, "fib": 0.0, "na": 47.0, "k": 140.0, "ca": 120.0, "fe": 0.02, "mg": 11.0, "vc": 0.2, "zn": 0.48}, "portion": {"d": "1 cup", "g": 244.0}}, {"id": "170886", "ar": "زبادي قليل الدسم", "en": "Yogurt, plain, low fat", "usda": "Yogurt, plain, low fat", "cat": "dairy", "state": "ready", "n": {"kcal": 63.0, "p": 5.25, "f": 1.55, "c": 7.04, "fib": 0.0, "na": 70.0, "k": 234.0, "ca": 183.0, "fe": 0.08, "mg": 17.0, "vc": 0.8, "zn": 0.89}, "portion": {"d": "1 container (6 oz)", "g": 170.0}}, {"id": "170894", "ar": "زبادي يوناني خالي الدسم", "en": "Yogurt, Greek, nonfat", "usda": "Yogurt, Greek, plain, nonfat (Includes foods for USDA's Food Distribution Program)", "cat": "dairy", "state": "ready", "n": {"kcal": 59.0, "p": 10.19, "f": 0.39, "c": 3.6, "fib": 0.0, "na": 36.0, "k": 141.0, "ca": 110.0, "fe": 0.07, "mg": 11.0, "vc": 0.0, "zn": 0.52}, "portion": {"d": "1 container", "g": 170.0}}, {"id": "173420", "ar": "جبنة فيتا", "en": "Cheese, feta", "usda": "Cheese, feta", "cat": "dairy", "state": "ready", "n": {"kcal": 265.0, "p": 14.21, "f": 21.49, "c": 3.88, "fib": 0.0, "na": 1139.0, "k": 62.0, "ca": 493.0, "fe": 0.65, "mg": 19.0, "vc": 0.0, "zn": 2.88}, "portion": {"d": "1 cup, crumbled", "g": 150.0}}, {"id": "170847", "ar": "جبنة موتزاريلا قليلة الدسم", "en": "Cheese, mozzarella part-skim", "usda": "Cheese, mozzarella, part skim milk", "cat": "dairy", "state": "ready", "n": {"kcal": 254.0, "p": 24.26, "f": 15.92, "c": 2.77, "fib": 0.0, "na": 619.0, "k": 84.0, "ca": 782.0, "fe": 0.22, "mg": 23.0, "vc": 0.0, "zn": 2.76}, "portion": {"d": "1 oz", "g": 28.4}}, {"id": "168878", "ar": "أرز أبيض مطبوخ", "en": "Rice, white, cooked", "usda": "Rice, white, long-grain, regular, enriched, cooked", "cat": "grains", "state": "cooked", "n": {"kcal": 130.0, "p": 2.69, "f": 0.28, "c": 28.17, "fib": 0.4, "na": 1.0, "k": 35.0, "ca": 10.0, "fe": 1.2, "mg": 12.0, "vc": 0.0, "zn": 0.49}, "portion": {"d": "1 cup", "g": 158.0}}, {"id": "168877", "ar": "أرز أبيض نيء", "en": "Rice, white, raw", "usda": "Rice, white, long-grain, regular, raw, enriched", "cat": "grains", "state": "raw", "n": {"kcal": 365.0, "p": 7.13, "f": 0.66, "c": 79.95, "fib": 1.3, "na": 5.0, "k": 115.0, "ca": 28.0, "fe": 4.31, "mg": 25.0, "vc": 0.0, "zn": 1.09}, "portion": {"d": "1 cup", "g": 185.0}}, {"id": "169737", "ar": "مكرونة مطبوخة", "en": "Pasta, cooked", "usda": "Pasta, cooked, enriched, without added salt", "cat": "grains", "state": "cooked", "n": {"kcal": 158.0, "p": 5.8, "f": 0.93, "c": 30.86, "fib": 1.8, "na": 1.0, "k": 44.0, "ca": 7.0, "fe": 1.28, "mg": 18.0, "vc": 0.0, "zn": 0.51}, "portion": {"d": "1 cup spaghetti not packed", "g": 124.0}}, {"id": "172688", "ar": "خبز قمح كامل", "en": "Bread, whole-wheat", "usda": "Bread, whole-wheat, commercially prepared", "cat": "grains", "state": "ready", "n": {"kcal": 252.0, "p": 12.45, "f": 3.5, "c": 42.71, "fib": 6.0, "na": 455.0, "k": 254.0, "ca": 161.0, "fe": 2.47, "mg": 75.0, "vc": 0.0, "zn": 1.77}, "portion": {"d": "1 slice", "g": 32.0}}, {"id": "174915", "ar": "خبز بيتا أبيض", "en": "Bread, pita, white", "usda": "Bread, pita, white, enriched", "cat": "grains", "state": "ready", "n": {"kcal": 275.0, "p": 9.1, "f": 1.2, "c": 55.7, "fib": 2.2, "na": 536.0, "k": 120.0, "ca": 86.0, "fe": 2.62, "mg": 26.0, "vc": 0.0, "zn": 0.84}, "portion": {"d": "1 pita, large (6-1/2\" dia)", "g": 60.0}}, {"id": "169705", "ar": "شوفان (جاف)", "en": "Oats, dry", "usda": "Oats (Includes foods for USDA's Food Distribution Program)", "cat": "grains", "state": "dry", "n": {"kcal": 389.0, "p": 16.89, "f": 6.9, "c": 66.27, "fib": 10.6, "na": 2.0, "k": 429.0, "ca": 54.0, "fe": 4.72, "mg": 177.0, "vc": 0.0, "zn": 3.97}, "portion": {"d": "1 cup", "g": 156.0}}, {"id": "170287", "ar": "برغل مطبوخ", "en": "Bulgur, cooked", "usda": "Bulgur, cooked", "cat": "grains", "state": "cooked", "n": {"kcal": 83.0, "p": 3.08, "f": 0.24, "c": 18.58, "fib": 4.5, "na": 5.0, "k": 68.0, "ca": 10.0, "fe": 0.96, "mg": 32.0, "vc": 0.0, "zn": 0.57}, "portion": {"d": "1 cup", "g": 182.0}}, {"id": "169700", "ar": "كسكسي مطبوخ", "en": "Couscous, cooked", "usda": "Couscous, cooked", "cat": "grains", "state": "cooked", "n": {"kcal": 112.0, "p": 3.79, "f": 0.16, "c": 23.22, "fib": 1.4, "na": 5.0, "k": 58.0, "ca": 8.0, "fe": 0.38, "mg": 8.0, "vc": 0.0, "zn": 0.26}, "portion": {"d": "1 cup, cooked", "g": 157.0}}, {"id": "170438", "ar": "بطاطس مسلوقة بقشرها", "en": "Potato, boiled in skin", "usda": "Potatoes, boiled, cooked in skin, flesh, without salt", "cat": "veg", "state": "cooked", "n": {"kcal": 87.0, "p": 1.87, "f": 0.1, "c": 20.13, "fib": 1.8, "na": 4.0, "k": 379.0, "ca": 5.0, "fe": 0.31, "mg": 22.0, "vc": 13.0, "zn": 0.3}, "portion": {"d": "0.5 cup", "g": 78.0}}, {"id": "168483", "ar": "بطاطا مخبوزة", "en": "Sweet potato, baked", "usda": "Sweet potato, cooked, baked in skin, flesh, without salt", "cat": "veg", "state": "cooked", "n": {"kcal": 90.0, "p": 2.01, "f": 0.15, "c": 20.71, "fib": 3.3, "na": 36.0, "k": 475.0, "ca": 38.0, "fe": 0.69, "mg": 27.0, "vc": 19.6, "zn": 0.32}, "portion": {"d": "1 cup", "g": 200.0}}, {"id": "168525", "ar": "ذرة حلوة مسلوقة", "en": "Corn, sweet, boiled", "usda": "Corn, sweet, yellow, cooked, boiled, drained, with salt", "cat": "veg", "state": "cooked", "n": {"kcal": 96.0, "p": 3.41, "f": 1.5, "c": 20.98, "fib": 2.4, "na": 253.0, "k": 218.0, "ca": 3.0, "fe": 0.45, "mg": 26.0, "vc": 5.5, "zn": 0.62}, "portion": {"d": "1 ear small (5-1/2\" to 6-1/2\" long)", "g": 89.0}}, {"id": "170457", "ar": "طماطم نيئة", "en": "Tomato, raw", "usda": "Tomatoes, red, ripe, raw, year round average", "cat": "veg", "state": "raw", "n": {"kcal": 18.0, "p": 0.88, "f": 0.2, "c": 3.89, "fib": 1.2, "na": 5.0, "k": 237.0, "ca": 10.0, "fe": 0.27, "mg": 11.0, "vc": 13.7, "zn": 0.17}, "portion": {"d": "1 cup cherry tomatoes", "g": 149.0}}, {"id": "168409", "ar": "خيار بقشره", "en": "Cucumber, raw", "usda": "Cucumber, with peel, raw", "cat": "veg", "state": "raw", "n": {"kcal": 15.0, "p": 0.65, "f": 0.11, "c": 3.63, "fib": 0.5, "na": 2.0, "k": 147.0, "ca": 16.0, "fe": 0.28, "mg": 13.0, "vc": 2.8, "zn": 0.2}, "portion": {"d": "0.5 cup slices", "g": 52.0}}, {"id": "168462", "ar": "سبانخ نيئة", "en": "Spinach, raw", "usda": "Spinach, raw", "cat": "veg", "state": "raw", "n": {"kcal": 23.0, "p": 2.86, "f": 0.39, "c": 3.63, "fib": 2.2, "na": 79.0, "k": 558.0, "ca": 99.0, "fe": 2.71, "mg": 79.0, "vc": 28.1, "zn": 0.53}, "portion": {"d": "1 cup", "g": 30.0}}, {"id": "170393", "ar": "جزر نيء", "en": "Carrot, raw", "usda": "Carrots, raw", "cat": "veg", "state": "raw", "n": {"kcal": 41.0, "p": 0.93, "f": 0.24, "c": 9.58, "fib": 2.8, "na": 69.0, "k": 320.0, "ca": 33.0, "fe": 0.3, "mg": 12.0, "vc": 5.9, "zn": 0.24}, "portion": {"d": "1 cup chopped", "g": 128.0}}, {"id": "169261", "ar": "بامية مسلوقة", "en": "Okra, boiled", "usda": "Okra, cooked, boiled, drained, without salt", "cat": "veg", "state": "cooked", "n": {"kcal": 22.0, "p": 1.87, "f": 0.21, "c": 4.51, "fib": 2.5, "na": 6.0, "k": 135.0, "ca": 77.0, "fe": 0.28, "mg": 36.0, "vc": 16.3, "zn": 0.43}, "portion": {"d": "0.5 cup slices", "g": 80.0}}, {"id": "169229", "ar": "باذنجان مسلوق", "en": "Eggplant, boiled", "usda": "Eggplant, cooked, boiled, drained, without salt", "cat": "veg", "state": "cooked", "n": {"kcal": 35.0, "p": 0.83, "f": 0.23, "c": 8.73, "fib": 2.5, "na": 1.0, "k": 123.0, "ca": 6.0, "fe": 0.25, "mg": 11.0, "vc": 1.3, "zn": 0.12}, "portion": {"d": "1 cup (1\" cubes)", "g": 99.0}}, {"id": "173944", "ar": "موز", "en": "Banana, raw", "usda": "Bananas, raw", "cat": "veg", "state": "raw", "n": {"kcal": 89.0, "p": 1.09, "f": 0.33, "c": 22.84, "fib": 2.6, "na": 1.0, "k": 358.0, "ca": 5.0, "fe": 0.26, "mg": 27.0, "vc": 8.7, "zn": 0.15}, "portion": {"d": "1 cup, mashed", "g": 225.0}}, {"id": "171688", "ar": "تفاح بقشره", "en": "Apple, raw with skin", "usda": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)", "cat": "veg", "state": "raw", "n": {"kcal": 52.0, "p": 0.26, "f": 0.17, "c": 13.81, "fib": 2.4, "na": 1.0, "k": 107.0, "ca": 6.0, "fe": 0.12, "mg": 5.0, "vc": 4.6, "zn": 0.04}, "portion": {"d": "1 cup, quartered or chopped", "g": 125.0}}, {"id": "169097", "ar": "برتقال", "en": "Orange, raw", "usda": "Oranges, raw, all commercial varieties", "cat": "veg", "state": "raw", "n": {"kcal": 47.0, "p": 0.94, "f": 0.12, "c": 11.75, "fib": 2.4, "na": 0.0, "k": 181.0, "ca": 40.0, "fe": 0.1, "mg": 10.0, "vc": 53.2, "zn": 0.07}, "portion": {"d": "1 cup, sections", "g": 180.0}}, {"id": "167765", "ar": "بطيخ", "en": "Watermelon, raw", "usda": "Watermelon, raw", "cat": "veg", "state": "raw", "n": {"kcal": 30.0, "p": 0.61, "f": 0.15, "c": 7.55, "fib": 0.4, "na": 1.0, "k": 112.0, "ca": 7.0, "fe": 0.24, "mg": 10.0, "vc": 8.1, "zn": 0.1}, "portion": {"d": "1 cup, balls", "g": 154.0}}, {"id": "168191", "ar": "تمر مجهول (Medjool)", "en": "Dates, Medjool", "usda": "Dates, medjool", "cat": "veg", "state": "dried", "n": {"kcal": 277.0, "p": 1.81, "f": 0.15, "c": 74.97, "fib": 6.7, "na": 1.0, "k": 696.0, "ca": 64.0, "fe": 0.9, "mg": 54.0, "vc": 0.0, "zn": 0.44}, "portion": {"d": "1 date, pitted", "g": 24.0}}, {"id": "171705", "ar": "أفوكادو", "en": "Avocado, raw", "usda": "Avocados, raw, all commercial varieties", "cat": "veg", "state": "raw", "n": {"kcal": 160.0, "p": 2.0, "f": 14.66, "c": 8.53, "fib": 6.7, "na": 7.0, "k": 485.0, "ca": 12.0, "fe": 0.55, "mg": 29.0, "vc": 10.0, "zn": 0.64}, "portion": {"d": "1 cup, cubes", "g": 150.0}}, {"id": "173021", "ar": "تين طازج", "en": "Figs, raw", "usda": "Figs, raw", "cat": "veg", "state": "raw", "n": {"kcal": 74.0, "p": 0.75, "f": 0.3, "c": 19.18, "fib": 2.9, "na": 1.0, "k": 232.0, "ca": 35.0, "fe": 0.37, "mg": 17.0, "vc": 2.0, "zn": 0.15}, "portion": {"d": "1 large (2-1/2\" dia)", "g": 64.0}}, {"id": "172421", "ar": "عدس مسلوق", "en": "Lentils, boiled", "usda": "Lentils, mature seeds, cooked, boiled, without salt", "cat": "legumes", "state": "cooked", "n": {"kcal": 116.0, "p": 9.02, "f": 0.38, "c": 20.13, "fib": 7.9, "na": 2.0, "k": 369.0, "ca": 19.0, "fe": 3.33, "mg": 36.0, "vc": 1.5, "zn": 1.27}, "portion": {"d": "1 cup", "g": 198.0}}, {"id": "173757", "ar": "حمص مسلوق", "en": "Chickpeas, boiled", "usda": "Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt", "cat": "legumes", "state": "cooked", "n": {"kcal": 164.0, "p": 8.86, "f": 2.59, "c": 27.42, "fib": 7.6, "na": 7.0, "k": 291.0, "ca": 49.0, "fe": 2.89, "mg": 48.0, "vc": 1.3, "zn": 1.53}, "portion": {"d": "1 cup", "g": 164.0}}, {"id": "173753", "ar": "فول مدمس (فول حب مسلوق)", "en": "Fava beans, boiled", "usda": "Broadbeans (fava beans), mature seeds, cooked, boiled, without salt", "cat": "legumes", "state": "cooked", "n": {"kcal": 110.0, "p": 7.6, "f": 0.4, "c": 19.65, "fib": 5.4, "na": 5.0, "k": 268.0, "ca": 36.0, "fe": 1.5, "mg": 43.0, "vc": 0.3, "zn": 1.01}, "portion": {"d": "1 cup", "g": 170.0}}, {"id": "173740", "ar": "فاصوليا حمراء مسلوقة", "en": "Kidney beans, boiled", "usda": "Beans, kidney, all types, mature seeds, cooked, boiled, without salt", "cat": "legumes", "state": "cooked", "n": {"kcal": 127.0, "p": 8.67, "f": 0.5, "c": 22.8, "fib": 6.4, "na": 1.0, "k": 405.0, "ca": 35.0, "fe": 2.22, "mg": 42.0, "vc": 1.2, "zn": 1.0}, "portion": {"d": "1 cup", "g": 177.0}}, {"id": "174289", "ar": "حمص بالطحينة (تجاري)", "en": "Hummus, commercial", "usda": "Hummus, commercial", "cat": "legumes", "state": "ready", "n": {"kcal": 237.0, "p": 7.78, "f": 17.82, "c": 15.0, "fib": 5.5, "na": 426.0, "k": 312.0, "ca": 47.0, "fe": 2.54, "mg": 75.0, "vc": 0.0, "zn": 1.44}, "portion": {"d": "1 tbsp", "g": 15.0}}, {"id": "172455", "ar": "فلافل (مطبوخ منزليا، وصفة USDA)", "en": "Falafel, home-prepared (USDA recipe)", "usda": "Falafel, home-prepared", "cat": "legumes", "state": "cooked", "n": {"kcal": 333.0, "p": 13.31, "f": 17.8, "c": 31.84, "fib": null, "na": 294.0, "k": 585.0, "ca": 54.0, "fe": 3.42, "mg": 82.0, "vc": 1.6, "zn": 1.5}, "portion": {"d": "1 patty (approx 2-1/4\" dia)", "g": 17.0}}, {"id": "170568", "ar": "لوز مقشر", "en": "Almonds, blanched", "usda": "Nuts, almonds, blanched", "cat": "nuts", "state": "dry", "n": {"kcal": 590.0, "p": 21.4, "f": 52.52, "c": 18.67, "fib": 9.9, "na": 19.0, "k": 659.0, "ca": 236.0, "fe": 3.28, "mg": 268.0, "vc": 0.0, "zn": 2.97}, "portion": {"d": "1 cup whole kernels", "g": 145.0}}, {"id": "170187", "ar": "عين جمل (جوز)", "en": "Walnuts, English", "usda": "Nuts, walnuts, english", "cat": "nuts", "state": "dry", "n": {"kcal": 654.0, "p": 15.23, "f": 65.21, "c": 13.71, "fib": 6.7, "na": 2.0, "k": 441.0, "ca": 98.0, "fe": 2.91, "mg": 158.0, "vc": 1.3, "zn": 3.09}, "portion": {"d": "1 cup, chopped", "g": 117.0}}, {"id": "170162", "ar": "كاجو نيء", "en": "Cashews, raw", "usda": "Nuts, cashew nuts, raw", "cat": "nuts", "state": "dry", "n": {"kcal": 553.0, "p": 18.22, "f": 43.85, "c": 30.19, "fib": 3.3, "na": 12.0, "k": 660.0, "ca": 37.0, "fe": 6.68, "mg": 292.0, "vc": 0.5, "zn": 5.78}, "portion": {"d": "1 oz", "g": 28.4}}, {"id": "170562", "ar": "بذور عباد الشمس", "en": "Sunflower seed kernels", "usda": "Seeds, sunflower seed kernels, dried", "cat": "nuts", "state": "dry", "n": {"kcal": 584.0, "p": 20.78, "f": 51.46, "c": 20.0, "fib": 8.6, "na": 9.0, "k": 645.0, "ca": 78.0, "fe": 5.25, "mg": 325.0, "vc": 1.4, "zn": 5.0}, "portion": {"d": "1 cup, with hulls, edible yield", "g": 46.0}}, {"id": "170189", "ar": "طحينة", "en": "Tahini (sesame butter)", "usda": "Seeds, sesame butter, tahini, from roasted and toasted kernels (most common type)", "cat": "nuts", "state": "ready", "n": {"kcal": 595.0, "p": 17.0, "f": 53.76, "c": 21.19, "fib": 9.3, "na": 115.0, "k": 414.0, "ca": 426.0, "fe": 8.95, "mg": 95.0, "vc": 0.0, "zn": 4.62}, "portion": {"d": "1 tbsp", "g": 15.0}}, {"id": "172470", "ar": "زبدة فول سوداني", "en": "Peanut butter, smooth", "usda": "Peanut butter, smooth style, without salt", "cat": "nuts", "state": "ready", "n": {"kcal": 598.0, "p": 22.21, "f": 51.36, "c": 22.31, "fib": 5.0, "na": 17.0, "k": 558.0, "ca": 49.0, "fe": 1.74, "mg": 168.0, "vc": 0.0, "zn": 2.51}, "portion": {"d": "2 tbsp", "g": 32.0}}, {"id": "171413", "ar": "زيت زيتون", "en": "Olive oil", "usda": "Oil, olive, salad or cooking", "cat": "fats", "state": "liquid", "n": {"kcal": 884.0, "p": 0.0, "f": 100.0, "c": 0.0, "fib": 0.0, "na": 2.0, "k": 1.0, "ca": 1.0, "fe": 0.56, "mg": 0.0, "vc": 0.0, "zn": 0.0}, "portion": {"d": "1 tablespoon", "g": 13.5}}, {"id": "169640", "ar": "عسل نحل", "en": "Honey", "usda": "Honey", "cat": "fats", "state": "ready", "n": {"kcal": 304.0, "p": 0.3, "f": 0.0, "c": 82.4, "fib": 0.2, "na": 4.0, "k": 52.0, "ca": 6.0, "fe": 0.42, "mg": 2.0, "vc": 0.5, "zn": 0.22}, "portion": {"d": "1 cup", "g": 339.0}}, {"id": "169655", "ar": "سكر", "en": "Sugar, granulated", "usda": "Sugars, granulated", "cat": "fats", "state": "dry", "n": {"kcal": 387.0, "p": 0.0, "f": 0.0, "c": 99.98, "fib": 0.0, "na": 1.0, "k": 2.0, "ca": 1.0, "fe": 0.05, "mg": 0.0, "vc": 0.0, "zn": 0.01}, "portion": {"d": "1 serving packet", "g": 2.8}}];
var FOOD_CATS={meat:"اللحوم والدواجن والأسماك",dairy:"البيض ومنتجات الألبان",grains:"الحبوب والنشويات",veg:"الخضراوات والفاكهة",legumes:"البقوليات",nuts:"المكسرات والبذور",fats:"الدهون والزيوت والسكريات"};
var FOOD_STATE={raw:"نيء",cooked:"مطبوخ",canned:"معلب",ready:"جاهز",dry:"جاف",liquid:"سائل",dried:"مجفف"};
