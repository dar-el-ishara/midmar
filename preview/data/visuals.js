/* مِضمار — دروس مشروحة: نص + رسم بالكود + خريطة ذهنية.
   كل درس: عنوان، فقرات قصيرة، رسم SVG، وخريطة ذهنية (فرع + أبناء). */
window.MIDMAR_VISUALS = {
  version: 1,
  lessons: [
    {
      id: "v-phys-energy",
      title: "أنظمة الطاقة الثلاثة",
      sub: "فسيولوجيا التمرين",
      center: "c2",
      lead: "الجسم بيصنع الطاقة بثلاث طرق. كل طريقة لها مدة تشتغل فيها، ومحور التدريب هو إنك تعرف أي نظام بيشتغل في التمرين اللي بتحضّره. ",
      facts: [
        { h: "الفوسفاجين", t: "أسرع طريق وأقصره: ٦ إلى ١٠ ثواني. بيغطي الانطلاق والوثب. " },
        { h: "اللاكتيكي", t: "من ٣٠ ثانية لحد دقيقتين تقريبًا. بيغطي التكرارات المتصلة والضغط العالي. " },
        { h: "الهوائي", t: "من دقيقتين وفوق، وهو الأساس في الاستشفاء واللعب المستمر. " }
      ],
      art: '<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="360" height="240" rx="14" fill="#14181D"/><line x1="26" y1="176" x2="344" y2="176" stroke="#3A4148" stroke-width="2"/><line x1="26" y1="176" x2="26" y2="46" stroke="#3A4148" stroke-width="2"/><rect x="44" y="62" width="70" height="114" rx="8" fill="#F07827"/><rect x="146" y="96" width="70" height="80" rx="8" fill="#E8802A"/><rect x="248" y="126" width="70" height="50" rx="8" fill="#F2E7D3"/><text x="79" y="52" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">١٠ ثواني</text><text x="181" y="86" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">دقيقتين</text><text x="283" y="116" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">أطول</text><text x="79" y="200" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">فوسفاجين</text><text x="181" y="200" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">لاكتيكي</text><text x="283" y="200" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="Cairo,sans-serif">هوائي</text><text x="352" y="228" fill="#E8802A" font-size="13" text-anchor="start" font-family="Cairo,sans-serif">الزمن ←</text></svg>',
      map: {
        root: "الطاقة",
        branches: [
          { label: "فوسفاجين", kids: ["١٠ ثواني", "انطلاق"] },
          { label: "لاكتيكي", kids: ["دقيقتين", "تكرارات"] },
          { label: "هوائي", kids: ["أطول", "استشفاء"] }
        ]
      },
      source: "فسيولوجيا التمرين — أنظمة الطاقة"
    },
    {
      id: "v-anat-knee",
      title: "مفصل الركبة",
      sub: "تشريح",
      center: "c2",
      lead: "الركبة مفصل بين عظمة الفخذ والقصبة، ومفيش بينهم تعشيق عظمي. اللي بيثبتها أربطة وعضلات، وده اللي يخليها قوية وضعيفة في نفس الوقت. ",
      facts: [
        { h: "الغضروف", t: "بيقلل الاحتكاك وبيوزّع الحمل على السطح كله. " },
        { h: "الأربطة", t: "الجانبية بتمنع الحركة الجانبية، والصلبية بتمنع انزلاق القصبة للأمام. " },
        { h: "الغشاء الزلالي", t: "بيفرز سائل بيغذّي الغضروف، وحركة المفصل هي اللي بتدفعه. " }
      ],
      art: '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="360" height="280" rx="14" fill="#14181D"/><path d="M108 26 h76 v60 q0 16 -38 16 q-38 0 -38 -16 z" fill="#F2E7D3"/><circle cx="129" cy="112" r="17" fill="#F2E7D3"/><circle cx="163" cy="112" r="17" fill="#F2E7D3"/><rect x="114" y="120" width="80" height="22" rx="9" fill="#E8802A"/><path d="M116 144 h60 v74 q0 10 -30 10 q-30 0 -30 -10 z" fill="#F2E7D3"/><rect x="86" y="66" width="7" height="92" rx="3" fill="#F07827"/><rect x="199" y="66" width="7" height="92" rx="3" fill="#F07827"/><circle cx="146" cy="86" r="15" fill="#F2E7D3" stroke="#8C949C" stroke-width="2"/><line x1="250" y1="44" x2="186" y2="44" stroke="#8C949C" stroke-width="1"/><line x1="268" y1="78" x2="162" y2="86" stroke="#8C949C" stroke-width="1"/><line x1="278" y1="112" x2="208" y2="104" stroke="#8C949C" stroke-width="1"/><line x1="272" y1="152" x2="184" y2="136" stroke="#8C949C" stroke-width="1"/><line x1="46" y1="112" x2="84" y2="104" stroke="#8C949C" stroke-width="1"/><line x1="100" y1="240" x2="118" y2="214" stroke="#8C949C" stroke-width="1"/><text x="356" y="48" fill="#F2E7D3" font-size="15" text-anchor="start" font-family="Cairo,sans-serif">عظمة الفخذ</text><text x="356" y="82" fill="#F2E7D3" font-size="15" text-anchor="start" font-family="Cairo,sans-serif">الرضفة</text><text x="356" y="116" fill="#F07827" font-size="15" text-anchor="start" font-family="Cairo,sans-serif">رباط</text><text x="356" y="156" fill="#E8802A" font-size="15" text-anchor="start" font-family="Cairo,sans-serif">الغضروف</text><text x="6" y="116" fill="#F07827" font-size="15" text-anchor="end" font-family="Cairo,sans-serif">رباط</text><text x="6" y="244" fill="#F2E7D3" font-size="15" text-anchor="end" font-family="Cairo,sans-serif">عظمة القصبة</text></svg>',
      map: {
        root: "الركبة",
        branches: [
          { label: "عظام", kids: ["فخذ", "قصبة"] },
          { label: "أربطة", kids: ["جانبية", "صلبية"] },
          { label: "حماية", kids: ["غضروف", "سائل"] }
        ]
      },
      source: "التشريح — مفصل الركبة"
    },
    {
      id: "v-tact-press",
      title: "الضغط العالي ٤-٣-٣",
      sub: "تكتيك",
      center: "c1",
      lead: "الضغط مش جري ورا الكورة. هو إنك تقفل التمريرة للأمام وتسيب لهم تمريرة للخلف، وتستنى الغلط في مكان محدد. ",
      facts: [
        { h: "الأمامي", t: "بيقفل قلبه الدفاع وبيوجّه اللعب على جنب واحد. " },
        { h: "الوسط", t: "الثلاثة بيقفلوا خط التمرير بينهم، وأي تمريرة بين الخطوط تبقى فرصة استخلاص. " },
        { h: "الخلفي", t: "بيغطي المسافة ورا الضغط، ولو الكورة عدّت لازم يبقى فيه غطاء. " }
      ],
      art: '<svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="360" height="250" rx="14" fill="#14181D"/><text x="180" y="30" fill="#E8802A" font-size="13" text-anchor="middle" font-family="Cairo,sans-serif">السهم = الاتجاه اللي بنقفله</text><rect x="24" y="46" width="312" height="182" rx="10" fill="#1B2027" stroke="#3A4148" stroke-width="2"/><line x1="180" y1="46" x2="180" y2="228" stroke="#3A4148" stroke-width="2"/><circle cx="180" cy="136" r="32" fill="none" stroke="#3A4148" stroke-width="2"/><circle cx="86" cy="78" r="9" fill="#F07827"/><circle cx="146" cy="78" r="9" fill="#F07827"/><circle cx="214" cy="78" r="9" fill="#F07827"/><circle cx="116" cy="132" r="9" fill="#F07827"/><circle cx="180" cy="132" r="9" fill="#F07827"/><circle cx="244" cy="132" r="9" fill="#F07827"/><circle cx="96" cy="198" r="9" fill="#F2E7D3"/><circle cx="180" cy="198" r="9" fill="#F2E7D3"/><circle cx="264" cy="198" r="9" fill="#F2E7D3"/><path d="M244 132 q26 -14 40 -30" stroke="#E8802A" stroke-width="3" fill="none" marker-end="url(#ah3)"/><path d="M116 132 q-26 26 -14 46" stroke="#E8802A" stroke-width="3" fill="none" marker-end="url(#ah3)"/><defs><marker id="ah3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#E8802A"/></marker></defs></svg>',
      map: {
        root: "الضغط العالي",
        branches: [
          { label: "الهدف", kids: ["غلط محدد", "تمريرة للخلف"] },
          { label: "الخطوط", kids: ["أمامي", "وسط", "خلفي"] },
          { label: "الشرط", kids: ["غطاء ورا", "جنب مقفول"] }
        ]
      },
      source: "الخطط والضغط — ٤-٣-٣"
    }
  ]
};
