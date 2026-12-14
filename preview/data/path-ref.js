/* path-order.js — ترتيب موضوعات مِضمار. مولّد آليًا، مفيش أرقام مكتوبة بإيد. */
window.MIDMAR_PATH_ORDER = {
 "meta": {
  "file": "path-order.js",
  "version": "1.0",
  "generated": "2026-12-09",
  "purpose": "ترتيب موضوعات المسار على ٤ مستويات + بلوكات اليوم الثلاثة. البيلدر بيحمّله زي ما هو. ",
  "matching": "المطابقة بالعنوان الحرفي (title) — العناوين منقولة حرفيًا من توزيع البيلدر الحالي. ",
  "rules": [
   "كل صف وراه مصدر مفتوح",
   "اللي مفيش له مصدر مكتوب مفيش مصدر",
   "الاستنتاج مكتوب استنتاج"
  ],
  "order_source": "midmar-study-order-sourced.json (2026-12-09)",
  "order_note": "ترتيب الموضوعات من المصادر المتحققة؛ التعلم الحركي وتخطيط التدريب مالهمش موضوع مستقل فمش داخلين"
 },
 "levels": [
  {
   "level": 1,
   "name": "الأساس",
   "lessons_before": 49,
   "topics": [
    {
     "level": 1,
     "order": 1,
     "id": "t01",
     "title": "التشريح",
     "was_level": 4,
     "moved": true,
     "reason": "أول موديول في سنة أولى بكالوريوس علوم رياضة (Anatomy)، وأول محتوى في قسم العلوم عند NSCA. مفيش حاجة قبله: الفسيولوجيا والميكانيكا والتأهيل كلهم بيفترضوه. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 1,
     "order": 2,
     "id": "t02",
     "title": "فسيولوجيا الجهد",
     "was_level": 3,
     "moved": true,
     "reason": "سنة أولى: Human Physiology and Practical Skills + Bioenergetics. لازم قبل حمل التدريب والتغذية والاستشفاء، لأن كلهم بيتكلموا في وظائف الأعضاء. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 1,
     "order": 3,
     "id": "t03",
     "title": "الميكانيكا",
     "was_level": 4,
     "moved": true,
     "reason": "سنة أولى: Introduction to Biomechanics. ولازم قبل الوقاية والتأهيل لأنهم بيبنوا على فهم الحركة والحمل. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 2,
     "order": 2,
     "id": "t10",
     "title": "التغذية",
     "was_level": 3,
     "moved": true,
     "reason": "سنة أولى في البكالوريوس بس بشكل أساسي (Physical Activity, Nutrition and Health)، والتغذية التطبيقية سنة تانية (Applied Sport and Exercise Nutrition). يعني بعد الفسيولوجيا مباشرة، مش في مستوى ٣.",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 3,
     "order": 5,
     "id": "t21",
     "title": "النفسي",
     "was_level": 4,
     "moved": true,
     "reason": "علم النفس: مقدمة في سنة أولى وتطبيقي في سنة تانية (Applied Sport and Exercise Psychology). المحتوى التطبيقي مكانه بعد الأساس البدني، مش في مستوى ٤.",
     "confidence": "استنتاج",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      }
     ],
     "source_ids": [
      "S11",
      "S2"
     ]
    },
    {
     "level": 1,
     "order": 4,
     "id": "t04",
     "title": "إيه اللي بتعمله كمدرب",
     "was_level": 1,
     "moved": false,
     "reason": "أول مجال في الرخصة C عند UEFA: الفلسفة والقيم ومنهجية التدريس. المدرب بيعرف دوره قبل ما يدرّب محتوى. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      },
      {
       "org": "The FA / England Football Learning",
       "title": "Football Coaching Courses",
       "url": "https://learn.englandfootball.com/courses/football"
      }
     ],
     "source_ids": [
      "S2",
      "S6"
     ]
    },
    {
     "level": 1,
     "order": 5,
     "id": "t05",
     "title": "تصميم الحصة",
     "was_level": 1,
     "moved": false,
     "reason": "UEFA C: «التخطيط والتنفيذ والمراجعة» مجال مستقل من أول رخصة، وبيوصف بأنه كفاءة أساسية للمدرب المبتدئ. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      },
      {
       "org": "The FA / England Football Learning",
       "title": "UEFA B Diploma (course page)",
       "url": "https://learn.englandfootball.com/courses/football/uefa-b-licence"
      }
     ],
     "source_ids": [
      "S2",
      "S7"
     ]
    },
    {
     "level": 1,
     "order": 6,
     "id": "t06",
     "title": "الإصابات والإسعافات",
     "was_level": 3,
     "moved": true,
     "reason": "UEFA C بتحط «الرعاية والسلامة» جوه مجال البيئة وفيها الإسعافات الأولية وحماية الطفل — يعني في أول رخصة. التأهيل نفسه مش هنا (مكانه مستوى ٣).",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      }
     ],
     "source_ids": [
      "S2"
     ]
    },
    {
     "level": 1,
     "order": 7,
     "id": "t07",
     "title": "التعامل مع الأطفال",
     "was_level": 1,
     "moved": false,
     "reason": "UEFA C: المناخ التحفيزي والتطور النفسي والاجتماعي ومعرفة اللاعب، وقاعدة US Soccer للفئات الصغيرة Play–Practice–Play.",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      },
      {
       "org": "U.S. Soccer",
       "title": "Five Things to Know About the Grassroots Pathway (2018)",
       "url": "https://www.ussoccer.com/stories/2018/01/five-things-to-know-about-the-grassroots-pathway"
      }
     ],
     "source_ids": [
      "S2",
      "S8"
     ]
    },
    {
     "level": 1,
     "order": 8,
     "id": "t08",
     "title": "أساسيات الكورة",
     "was_level": 1,
     "moved": false,
     "reason": "UEFA C: «المهارات الفردية» أول بند تحت «اللاعب». والتمرين هو الطبقة اللي بتتنفذ من أول يوم. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      },
      {
       "org": "U.S. Soccer",
       "title": "Five Things to Know About the Grassroots Pathway (2018)",
       "url": "https://www.ussoccer.com/stories/2018/01/five-things-to-know-about-the-grassroots-pathway"
      }
     ],
     "source_ids": [
      "S2",
      "S8"
     ]
    }
   ]
  },
  {
   "level": 2,
   "name": "البناء",
   "lessons_before": 119,
   "topics": [
    {
     "level": 2,
     "order": 1,
     "id": "t09",
     "title": "النمو والتطور",
     "was_level": 2,
     "moved": false,
     "reason": "UEFA C بتحط خصائص النضج البدني وأثره على الحمل بعد التطور البدني. والبناء على التشريح والفسيولوجيا اللي في مستوى ١.",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      },
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      }
     ],
     "source_ids": [
      "S2",
      "S11"
     ]
    },
    {
     "level": 2,
     "order": 8,
     "id": "t16",
     "title": "التكتيك الأساسي",
     "was_level": 2,
     "moved": false,
     "reason": "UEFA B بتنقل من اللاعب للفريق: «إدارة كل جوانب تحسين أداء الفرد والفريق». الجماعي بعد الفردي. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA B diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0268-11ef99fa5b58-23355f79b44c-1000/uefa_diploma_b_2020_es.pdf"
      },
      {
       "org": "The FA / England Football Learning",
       "title": "UEFA B Diploma (course page)",
       "url": "https://learn.englandfootball.com/courses/football/uefa-b-licence"
      }
     ],
     "source_ids": [
      "S3",
      "S7"
     ]
    },
    {
     "level": 2,
     "order": 4,
     "id": "t12",
     "title": "اللياقة وعناصرها",
     "was_level": 2,
     "moved": false,
     "reason": "سنة تانية: Exercise Physiology. عناصر اللياقة بتتدرس بعد الفسيولوجيا مش قبلها. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 2,
     "order": 5,
     "id": "t13",
     "title": "القوة والإعداد",
     "was_level": 2,
     "moved": false,
     "reason": "سنة تانية: Principles of Strength and Conditioning. وNSCA: تصميم البرنامج ٤٠% بعد قسم العلوم. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S11",
      "S9"
     ]
    },
    {
     "level": 2,
     "order": 6,
     "id": "t14",
     "title": "السرعة والرشاقة",
     "was_level": 2,
     "moved": false,
     "reason": "NSCA: السرعة والرشاقة جوه مجال تقنية التمرين (٢٥%) اللي بييجي مع تصميم البرنامج. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S9"
     ]
    },
    {
     "level": 2,
     "order": 7,
     "id": "t15",
     "title": "المرونة",
     "was_level": 2,
     "moved": false,
     "reason": "نفس مجال تقنية التمرين عند NSCA (Movement preparation).",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S9"
     ]
    },
    {
     "level": 2,
     "order": 3,
     "id": "t11",
     "title": "النوم والاستشفاء",
     "was_level": 3,
     "moved": true,
     "reason": "NSCA بيحط الاستشفاء وفترات الراحة جوه تقنية التمرين وتصميم البرنامج — يعني مع الإعداد البدني، مش مع الإصابات. وتجربة Ericsson بتوري إن النوم جزء من الأداء. ",
     "confidence": "استنتاج",
     "sources": [
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      },
      {
       "org": "Ericsson et al. (1993)",
       "title": "The Role of Deliberate Practice in the Acquisition of Expert Performance",
       "url": "https://andymatuschak.org/files/papers/Ericsson%20et%20al%20-%201993%20-%20The%20role%20of%20deliberate%20practice%20in%20the%20acquisition%20of%20expert%20performance.pdf"
      }
     ],
     "source_ids": [
      "S9",
      "S15"
     ]
    }
   ]
  },
  {
   "level": 3,
   "name": "التقدم",
   "lessons_before": 173,
   "topics": [
    {
     "level": 3,
     "order": 1,
     "id": "t17",
     "title": "حمل التدريب",
     "was_level": 3,
     "moved": false,
     "reason": "NSCA: تصميم البرنامج بيشمل الحجم والشدة وفترات الراحة والتقسيم الدوري — ولازم بعد الفسيولوجيا والقوة. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      },
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      }
     ],
     "source_ids": [
      "S9",
      "S11"
     ]
    },
    {
     "level": 3,
     "order": 2,
     "id": "t18",
     "title": "القياس والاختبارات",
     "was_level": 4,
     "moved": true,
     "reason": "ACSM بترتّب: تقييم وقياس قبل أي وصف. وNSCA عندها مجال اختبار وتقييم مستقل. القياس لازم قبل تحليل الأداء. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "ACSM",
       "title": "ACSM’s Guidelines for Exercise Testing and Prescription (TOC)",
       "url": "https://studentebookhub.com/wp-content/uploads/2024/preview/9781496339065.pdf"
      },
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      }
     ],
     "source_ids": [
      "S10",
      "S9"
     ]
    },
    {
     "level": 3,
     "order": 3,
     "id": "t19",
     "title": "تحليل الأداء",
     "was_level": 3,
     "moved": false,
     "reason": "UEFA B بتضيف تحليل أداء المباراة والتغذية الراجعة، بعد القياس. تحليل من غير قياس بيبقى رأي. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA B diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0268-11ef99fa5b58-23355f79b44c-1000/uefa_diploma_b_2020_es.pdf"
      },
      {
       "org": "ACSM",
       "title": "ACSM’s Guidelines for Exercise Testing and Prescription (TOC)",
       "url": "https://studentebookhub.com/wp-content/uploads/2024/preview/9781496339065.pdf"
      }
     ],
     "source_ids": [
      "S3",
      "S10"
     ]
    },
    {
     "level": 3,
     "order": 4,
     "id": "t20",
     "title": "الوقاية والتأهيل",
     "was_level": 3,
     "moved": false,
     "reason": "«الطب الرياضي» سنة تالتة في البكالوريوس، بعد التشريح والفسيولوجيا والميكانيكا وحمل التدريب. المكان ده صح. ",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      },
      {
       "org": "UEFA",
       "title": "Syllabus of minimum content: UEFA C diploma (2020)",
       "url": "https://editorial.uefa.com/resources/0267-11ec01bba280-63cf6747f768-1000/uefa_diploma_c_2020_en.pdf"
      }
     ],
     "source_ids": [
      "S11",
      "S2"
     ]
    }
   ]
  },
  {
   "level": 4,
   "name": "الاحتراف",
   "lessons_before": 135,
   "topics": [
    {
     "level": 4,
     "order": 1,
     "id": "t22",
     "title": "إدارة الأكاديمية",
     "was_level": 4,
     "moved": false,
     "reason": "NSCA: التنظيم والإدارة آخر مجال وأقل وزن (١٥%). البكالوريوس: التطوير المهني سنة تالتة. مكانه صح في ٤.",
     "confidence": "مؤكد",
     "sources": [
      {
       "org": "NSCA",
       "title": "CSCS Exam Description",
       "url": "https://www.nsca.com/certification/cscs/certified-strength-and-conditioning-specialist-exam-description/"
      },
      {
       "org": "Newcastle University",
       "title": "Programme Regulations 2026/27 — BSc (Hons) Sport and Exercise Science",
       "url": "https://teaching.ncl.ac.uk/docs/regsdocs2026/documents/-RC600,%201306U_2627_vFinal.pdf"
      }
     ],
     "source_ids": [
      "S9",
      "S11"
     ]
    }
   ]
  }
 ],
 "moves": [
  {
   "title": "التشريح",
   "from_level": 4,
   "to_level": 1,
   "reason": "أول موديول في سنة أولى بكالوريوس علوم رياضة (Anatomy)، وأول محتوى في قسم العلوم عند NSCA. مفيش حاجة قبله: الفسيولوجيا والميكانيكا والتأهيل كلهم بيفترضوه. "
  },
  {
   "title": "فسيولوجيا الجهد",
   "from_level": 3,
   "to_level": 1,
   "reason": "سنة أولى: Human Physiology and Practical Skills + Bioenergetics. لازم قبل حمل التدريب والتغذية والاستشفاء، لأن كلهم بيتكلموا في وظائف الأعضاء. "
  },
  {
   "title": "الميكانيكا",
   "from_level": 4,
   "to_level": 1,
   "reason": "سنة أولى: Introduction to Biomechanics. ولازم قبل الوقاية والتأهيل لأنهم بيبنوا على فهم الحركة والحمل. "
  },
  {
   "title": "الإصابات والإسعافات",
   "from_level": 3,
   "to_level": 1,
   "reason": "UEFA C بتحط «الرعاية والسلامة» جوه مجال البيئة وفيها الإسعافات الأولية وحماية الطفل — يعني في أول رخصة. التأهيل نفسه مش هنا (مكانه مستوى ٣)."
  },
  {
   "title": "التغذية",
   "from_level": 3,
   "to_level": 2,
   "reason": "سنة أولى في البكالوريوس بس بشكل أساسي (Physical Activity, Nutrition and Health)، والتغذية التطبيقية سنة تانية (Applied Sport and Exercise Nutrition). يعني بعد الفسيولوجيا مباشرة، مش في مستوى ٣."
  },
  {
   "title": "النوم والاستشفاء",
   "from_level": 3,
   "to_level": 2,
   "reason": "NSCA بيحط الاستشفاء وفترات الراحة جوه تقنية التمرين وتصميم البرنامج — يعني مع الإعداد البدني، مش مع الإصابات. وتجربة Ericsson بتوري إن النوم جزء من الأداء. "
  },
  {
   "title": "القياس والاختبارات",
   "from_level": 4,
   "to_level": 3,
   "reason": "ACSM بترتّب: تقييم وقياس قبل أي وصف. وNSCA عندها مجال اختبار وتقييم مستقل. القياس لازم قبل تحليل الأداء. "
  },
  {
   "title": "النفسي",
   "from_level": 4,
   "to_level": 3,
   "reason": "علم النفس: مقدمة في سنة أولى وتطبيقي في سنة تانية (Applied Sport and Exercise Psychology). المحتوى التطبيقي مكانه بعد الأساس البدني، مش في مستوى ٤."
  }
 ],
 "stay": [
  "إيه اللي بتعمله كمدرب",
  "تصميم الحصة",
  "التعامل مع الأطفال",
  "أساسيات الكورة",
  "النمو والتطور",
  "اللياقة وعناصرها",
  "القوة والإعداد",
  "السرعة والرشاقة",
  "المرونة",
  "التكتيك الأساسي",
  "حمل التدريب",
  "تحليل الأداء",
  "الوقاية والتأهيل",
  "إدارة الأكاديمية"
 ],
 "day_blocks": [
  {
   "order": 1,
   "name": "بلوك جديد",
   "minutes": 40,
   "lessons": 2,
   "what": "درسين من موضوع اليوم (أو درس من كل موضوع لو اليوم فيه موضوعين)، قراءة مقفولة (blocked) مش مخلوطة. ",
   "evidence": "Brunmair & Richter ٢٠١٩: الخلط بيفيد المواد المتشابهة والمعقدة في التدريب، وأثره في النصوص الشرحية غير دال؛ وفي الكلمات التكديس أحسن (g = −٠٫٣٩).",
   "sources": [
    "S13"
   ]
  },
  {
   "order": 2,
   "name": "مراجعة متباعدة",
   "minutes": 20,
   "terms": 12,
   "questions": 10,
   "what": "١٢ مصطلح من مخزون اليوم-٣ واليوم-١٠ + ١٠ أسئلة (٧ على مادة قديمة و٣ على الجديد): استرجاع قبل الكشف. ",
   "evidence": "Cepeda et al. ٢٠٠٦: الفاصل الأمثل بيكبر مع فترة الاحتفاظ؛ Kim ٢٠٢٢: الفاصل الأطول أحسن في الاختبار المؤجل؛ Roediger & Karpicke ٢٠٠٦: الاسترجاع أحسن من إعادة القراءة على المدى المؤجل. ",
   "sources": [
    "S12",
    "S17",
    "S16"
   ]
  },
  {
   "order": 3,
   "name": "تطبيق",
   "minutes": 50,
   "drills": true,
   "session_build": true,
   "what": "تمارين من بنك الـ٢٩٧ + بناء حصة/وحدة من موضوع اليوم (بلوك التطبيق مش بند دراسة).",
   "evidence": "Roediger & Karpicke ٢٠٠٦ (اختبار) · Kerfoot et al. ٢٠٠٦ (أسئلة يومية حافظت على المستوى ١٤ أسبوع مقابل نزول خطي في التكديس) · Nakata & Webb ٢٠١٥ (حجم دفعة المصطلحات مش الرافعة، التباعد هو) · UEFA C (التخطيط والتنفيذ جزء من أول رخصة).",
   "sources": [
    "S16",
    "S19",
    "S18",
    "S2"
   ]
  }
 ],
 "cycle": {
  "chosen": {
   "name": "دورة ١٤ يوم",
   "days": 14,
   "pattern": "٨ أيام فيهم موضوعين (درس لكل موضوع) + ٦ أيام فيهم موضوع واحد بدرسين = ٢٢ موضوع في ١٤ يوم",
   "gap_days": 14,
   "lessons_per_day": 2,
   "minutes_per_day": 110,
   "why": "الفاصل ١٤ يوم جوه المدى اللي الأدبيات بتدعمه، و٢ درس/يوم بتغطي ٤٨٦ خانة على ٢٤٣ يوم. "
  },
  "appearances_per_topic": 17.4
 },
 "first_cycle_days": [
  {
   "day": 1,
   "new": [
    {
     "topic": "t01",
     "title": "التشريح",
     "lessons": 1
    },
    {
     "topic": "t02",
     "title": "فسيولوجيا الجهد",
     "lessons": 1
    }
   ],
   "review": [],
   "minutes": 110
  },
  {
   "day": 2,
   "new": [
    {
     "topic": "t03",
     "title": "الميكانيكا",
     "lessons": 1
    },
    {
     "topic": "t04",
     "title": "إيه اللي بتعمله كمدرب",
     "lessons": 1
    }
   ],
   "review": [],
   "minutes": 110
  },
  {
   "day": 3,
   "new": [
    {
     "topic": "t05",
     "title": "تصميم الحصة",
     "lessons": 1
    },
    {
     "topic": "t06",
     "title": "الإصابات والإسعافات",
     "lessons": 1
    }
   ],
   "review": [],
   "minutes": 110
  },
  {
   "day": 4,
   "new": [
    {
     "topic": "t07",
     "title": "التعامل مع الأطفال",
     "lessons": 1
    },
    {
     "topic": "t08",
     "title": "أساسيات الكورة",
     "lessons": 1
    }
   ],
   "review": [
    "التشريح",
    "فسيولوجيا الجهد"
   ],
   "minutes": 110
  },
  {
   "day": 5,
   "new": [
    {
     "topic": "t09",
     "title": "النمو والتطور",
     "lessons": 1
    },
    {
     "topic": "t10",
     "title": "التغذية",
     "lessons": 1
    }
   ],
   "review": [
    "الميكانيكا",
    "إيه اللي بتعمله كمدرب"
   ],
   "minutes": 110
  },
  {
   "day": 6,
   "new": [
    {
     "topic": "t11",
     "title": "النوم والاستشفاء",
     "lessons": 1
    },
    {
     "topic": "t12",
     "title": "اللياقة وعناصرها",
     "lessons": 1
    }
   ],
   "review": [
    "تصميم الحصة",
    "الإصابات والإسعافات"
   ],
   "minutes": 110
  },
  {
   "day": 7,
   "new": [
    {
     "topic": "t13",
     "title": "القوة والإعداد",
     "lessons": 1
    },
    {
     "topic": "t14",
     "title": "السرعة والرشاقة",
     "lessons": 1
    }
   ],
   "review": [
    "التعامل مع الأطفال",
    "أساسيات الكورة"
   ],
   "minutes": 110
  },
  {
   "day": 8,
   "new": [
    {
     "topic": "t15",
     "title": "المرونة",
     "lessons": 1
    },
    {
     "topic": "t16",
     "title": "التكتيك الأساسي",
     "lessons": 1
    }
   ],
   "review": [
    "النمو والتطور",
    "التغذية"
   ],
   "minutes": 110
  },
  {
   "day": 9,
   "new": [
    {
     "topic": "t17",
     "title": "حمل التدريب",
     "lessons": 2
    }
   ],
   "review": [
    "النوم والاستشفاء",
    "اللياقة وعناصرها"
   ],
   "minutes": 110
  },
  {
   "day": 10,
   "new": [
    {
     "topic": "t18",
     "title": "القياس والاختبارات",
     "lessons": 2
    }
   ],
   "review": [
    "القوة والإعداد",
    "السرعة والرشاقة"
   ],
   "minutes": 110
  },
  {
   "day": 11,
   "new": [
    {
     "topic": "t19",
     "title": "تحليل الأداء",
     "lessons": 2
    }
   ],
   "review": [
    "المرونة",
    "التكتيك الأساسي",
    "التشريح",
    "فسيولوجيا الجهد"
   ],
   "minutes": 110
  },
  {
   "day": 12,
   "new": [
    {
     "topic": "t20",
     "title": "الوقاية والتأهيل",
     "lessons": 2
    }
   ],
   "review": [
    "حمل التدريب",
    "الميكانيكا",
    "إيه اللي بتعمله كمدرب"
   ],
   "minutes": 110
  },
  {
   "day": 13,
   "new": [
    {
     "topic": "t21",
     "title": "النفسي",
     "lessons": 2
    }
   ],
   "review": [
    "القياس والاختبارات",
    "تصميم الحصة",
    "الإصابات والإسعافات"
   ],
   "minutes": 110
  },
  {
   "day": 14,
   "new": [
    {
     "topic": "t22",
     "title": "إدارة الأكاديمية",
     "lessons": 2
    }
   ],
   "review": [
    "تحليل الأداء",
    "التعامل مع الأطفال",
    "أساسيات الكورة"
   ],
   "minutes": 110
  }
 ],
 "coverage": {
  "slots": 486,
  "path_items": 502,
  "study_lessons": 476,
  "centre_lessons": 26,
  "short_by": 16,
  "rule": "٤٨٦ خانة (٢٤٣ × ٢ درس) مقابل ٥٠٢ بند مسار → ١٦ يوم بياخدوا درس تالت في نفس البلوك الجديد (يوم كل ~١٥ يوم)",
  "reference_lessons": 9,
  "reference_detail": "٨ بطاقات تمرين (ssu-ex-e01..e08) + ١ معجم مصطلحات (ssu-glossary)",
  "if_new_6_added": {
   "total": 508,
   "short_by": 22,
   "rule": "لو الستة دروس الجديدة دخلت المكتبة، ٢٢ يوم بياخدوا درس تالت"
  },
  "tools": {
   "drills": 297,
   "terms": 2799,
   "questions": 2760,
   "videos": 57,
   "note": "أدوات مش بنود دراسة: التمارين بتستخدم في بلوك التطبيق، المصطلحات في بلوك المراجعة، الأسئلة في بلوك المراجعة، الفيديوهات داعم. "
  }
 },
 "notes": [
  "عدد الدروس لكل موضوع مش عندي — الإجماليات القديمة للمستويات (٤٩/١١٩/١٧٣/١٣٥) لازم تتحسب تاني بعد النقل. ",
  "الموضوعات ٢٢ زي ما جت من البيلدر؛ قسم «المحتوى الرياضي» مش من الـ٢٢ ومكانه آخر المسار زي ما اتفقنا. ",
  "الوقاية والتأهيل اتساب في مستوى ٣، والإسعافات الأولية اتنقلت لمستوى ١ — دول موضوعين مختلفين في التوزيع. "
 ]
};
