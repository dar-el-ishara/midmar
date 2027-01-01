/* مِضمار — ورشة التمرين · الشاشات والمحرك · v1
   البيانات في workshop-data.js (window.MIDMAR_WORKSHOP)
   بتترسم جوه التطبيق من render(): page==='workshop' → vWorkshop(a,b) */
(function () {
  var W = window.MIDMAR_WORKSHOP || {};
  var KEY = 'mdm_ws_v2';

  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function N(n) { try { return arNum(n); } catch (e) { return String(n); } }
  function MIN(m) {
    var v = String(m == null ? '' : m);
    if (/^[0-9\u0660-\u0669]+\+?$/.test(v)) return ' · الدقيقة ' + E(v);
    if (!v) return '';
    return ' · التوقيت: ' + E(v);
  }
  function store() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{"drafts":{},"tests":{},"gen":null}'); }
    catch (e) { return { drafts: {}, tests: {}, gen: null }; }
  }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function back(to) { return '<button class="backbtn" onclick="go(\'' + to + '\')"><svg class="ico sm"><use href="#i-chev"/></svg>رجوع</button>'; }
  function ic(name, cls) { return '<svg class="ico ' + (cls || '') + '"><use href="#i-' + name + '"/></svg>'; }
  function row(title, sub, href) {
    return '<a class="row" href="' + href + '"><span class="n"><span class="t">' + E(title) + '</span><span class="s">' + E(sub) + '</span></span>' + ic('chev', 'chev') + '</a>';
  }
  function skillById(id) { var o = null; (W.skills || []).forEach(function (s) { if (s.id === id) o = s; }); return o; }
  function typesAll() { return (W.types && W.types.bySkill && W.types.bySkill.receiving) || []; }
  function typeById(id) { var o = null; typesAll().forEach(function (t) { if (t.id === id) o = t; }); return o; }
  function ageRow(y) { var o = null; (W.ageTable || []).forEach(function (r) { if (r.year === y) o = r; }); return o; }
  function yt(v) {
    if (!v) return '';
    return '<a class="card" href="' + E(v.intent) + '" style="display:block;padding:12px;margin-bottom:10px;text-decoration:none;color:inherit">' +
      '<div style="display:flex;gap:10px;align-items:center">' +
      '<span style="flex:none;width:52px;height:36px;border-radius:8px;background:#1B2430;border:1px solid var(--line);display:grid;place-items:center;color:#FFB27A">&#9654;</span>' +
      '<span style="flex:1;min-width:0"><b style="font-size:13.5px;display:block">' + E(v.title_ar) + '</b>' +
      '<span class="mut" style="font-size:12px">' + E(v.channel) + ' · ' + E(v.duration) + '</span></span></div>' +
      '<div class="mut" style="font-size:12.5px;margin-top:6px">' + E(v.summary_ar) + '</div></a>';
  }

  /* ================= ١ · القسم ================= */
  function list() {
    var st = store(), dn = Object.keys(st.drafts || {}).length;
    var h = '<h1>ورشة التمرين</h1>';
    h += '<div class="card" style="border:2px solid #C98B3E;padding:14px"><b style="font-size:15px">' + E(W.spine.rule) + '</b>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px">' + (W.spine.questions || []).map(function (q) {
        return '<span class="chip">' + N(q.n) + ' · ' + E(q.q) + '</span>';
      }).join('') + '</div></div>';
    h += '<div class="mut" style="font-size:12.5px;margin:2px 0 8px">' +
      N(W.meta.typesReady) + ' أنواع جاهزة بتمارينها من ' + N(W.meta.typesTotal) + ' · ' +
      N(W.meta.drillsInTypes) + ' تمرين في الأنواع · ' + N(W.meta.drills) + ' تمرين فريد في القسم كله</div>';
    h += '<h2>' + ic('ball') + 'ابدأ من هنا</h2><div class="card">' +
      row('الورشة — حط أي تمرين وطوّره', 'بتسألك الـ٣، وتطلعلك التمرين مطوّر وكل خطوة وليه', '#/workshop/build') +
      row('المولّد — تمرين كامل من ٤ اختيارات', 'السن · عدد اللاعبين · السلوك · المساحة', '#/workshop/generate') +
      row('اختبار الكابتن — ' + N((W.captainTests || []).length) + ' اختبار', 'تمرين جاهز · طوّره · وآخر واحد حر', '#/workshop/captain') +
      (dn ? row('محفوظاتي — ' + N(dn) + ' تمرين', 'التمارين اللي طلّعتها وحفظتها', '#/workshop/saved') : '') +
      '</div>';
    h += '<h2>' + ic('book') + 'المهارات</h2><div class="card">' + (W.skills || []).map(function (s) {
      return row(N(s.order) + ' · ' + s.title, s.subtitle + ' · ' + s.mode.verdict + ' · ' + N(s.treatment.weeks) + ' أسابيع', '#/workshop/skill/' + s.id);
    }).join('') + '</div>';
    h += '<h2>' + ic('chart') + 'جدول الأعمار — ٢٠١٨ إلى ٢٠٠٨</h2><div class="card">' +
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px">' +
      '<tr class="mut" style="text-align:right"><th style="padding:6px 4px">الجيل</th><th>السن</th><th>المساحة</th><th>اللاعبين</th><th>الشدة</th></tr>' +
      (W.ageTable || []).map(function (r) {
        return '<tr style="border-top:1px solid var(--line)"><td style="padding:6px 4px"><b>' + E(r.year) + '</b></td><td>' + E(r.age) + '</td><td>' + E(r.area) + '</td><td>' + E(r.players) + '</td><td>' + E(r.intensity) + '</td></tr>';
      }).join('') + '</table></div>' +
      '<p class="hint" style="margin:8px 0 0;font-size:12px">' + pitchCompareLine(W.ageTable) + '</p>' +
      '<div style="margin-top:10px;font-size:12.5px;line-height:1.8">' + (W.ageTable || []).map(function (r) {
        return '<div style="margin:6px 0"><b>' + E(r.year) + ' · ' + E(r.age) + ':</b> ' + E(r.expect) + ' <span class="mut">— مش متوقع: ' + E(r.notExpect) + '</span></div>';
      }).join('') + '</div></div>';
    return h;
  }

  /* ================= ٢ · المهارة ================= */
  function skill(id) {
    var s = skillById(id);
    if (!s) return '<h1>المهارة مش موجودة</h1>' + back('#/workshop');
    var h = back('#/workshop') + '<h1>' + E(s.title) + '</h1><p class="mut" style="margin:0 0 10px">' + E(s.subtitle) + '</p>';
    h += '<div class="card"><div style="font-size:14px;line-height:1.85">' + E(s.what) + '</div>' +
      '<div style="font-size:14px;line-height:1.85;margin-top:8px">' + E(s.whyItMatters) + '</div></div>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0">' +
      '<a class="chip" href="#/workshop/factory/' + s.id + '">المصنع · الست خطوات</a>' +
      '<a class="chip" href="#/workshop/captain/' + s.id + '">اختبار الكابتن</a>' +
      '<a class="chip" href="#/workshop/drills/' + s.id + '">التمارين التلاتة</a></div>';
    h += '<h2>' + ic('ball') + 'أنواع الاستلام (' + N(typesAll().length) + ' نوع)</h2><div class="card">' +
      typesAll().map(function (t) {
        return '<a class="row" href="#/workshop/type/' + t.id + '"><span class="n"><span class="t">' + E(t.name) + '</span>' +
          '<span class="s">' + E(t.sign) + (t.ready ? '' : ' · الوحدة في الدفعة الجاية') + '</span></span>' + ic('chev', 'chev') + '</a>';
      }).join('') + '</div>';
    h += '<h2>' + ic('target') + '٥ علامات نقص تشوفها بعينك</h2><div class="card">' + s.signs.map(function (x, i) {
      return '<div style="margin:8px 0;font-size:13px;line-height:1.75"><b>' + N(i + 1) + '.</b> لو شفته ' + E(x['if']) + ' <span class="mut">→</span> ' + E(x.then) + '</div>';
    }).join('') + '</div>';
    h += '<h2>' + ic('clock') + 'اختبار الدقيقتين — قبل ما تبدأ</h2><div class="card">' +
      '<b style="font-size:14px">' + E(s.test2min.name) + '</b>' +
      '<div style="font-size:13px;line-height:1.8;margin-top:6px">' + E(s.test2min.setup) + '<br>' + E(s.test2min.how) + '</div>' +
      '<div style="margin-top:8px;font-size:12.5px">' + s.test2min.thresholds.map(function (t) {
        return '<div style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding:4px 0"><b>' + E(t.band) + '</b><span class="mut">' + E(t.meaning) + '</span></div>';
      }).join('') + '</div></div>';
    h += '<h2>' + ic('user') + 'فردي ولا جماعي؟</h2><div class="card"><b style="color:#C2410C">الحكم: ' + E(s.mode.verdict) + '</b>' +
      '<div style="font-size:13px;line-height:1.8;margin-top:4px">' + E(s.mode.why) + '</div></div>';
    h += '<div class="card"><b>العلاج:</b> ' + N(s.treatment.weeks) + ' أسابيع · ' + N(s.treatment.perWeek) + ' حصص في الأسبوع · ' + N(s.treatment.minutesPerSession) + ' دقيقة في الحصة</div>';
    h += '<h2>' + ic('play') + 'فيديو يوضح المهارة</h2>' + yt(s.video.primary) +
      '<div class="mut" style="font-size:12px;margin:2px 0 6px">بديل لو مش فاتح:</div>' + yt(s.video.alt);
    return h;
  }

  function typeView(id) {
    var t = typeById(id);
    if (!t) return '<h1>النوع مش موجود</h1>';
    var h = back('#/workshop/skill/' + t.skillId) + '<h1>' + E(t.name) + '</h1>';
    h += '<div class="card"><b>علامة النقص:</b> <span style="font-size:13px">' + E(t.sign) + '</span></div>';
    h += '<div class="card"><b>ينفع لأنهي جيل:</b> ' + E(t.ages) + '<div class="mut" style="font-size:12.5px;margin-top:4px">' + E(t.agesNote) + '</div></div>';
    h += '<div class="card"><b>فردي ولا جماعي:</b> ' + E(t.mode) + ' · <b>' + N(t.weeks) + ' أسابيع</b> · ' + N(t.perWeek) + ' حصص في الأسبوع · ' + N(t.minutesPerSession) + ' دقيقة في الحصة</div>';
    h += '<div class="card"><b>اختبار الدقيقتين: ' + E(t.test.name) + '</b><div style="font-size:12.5px;line-height:1.8;margin-top:4px">' + E(t.test.setup) + '<br>' + E(t.test.how) + '</div></div>';
    h += '<div class="card" style="border:2px solid #C98B3E"><b>علامة النجاح:</b> ' + E(t.metric) + '</div>';
    if (t.drillObjs && t.drillObjs.length) {
      h += '<h2>' + ic('play') + 'تمارين النوع (' + N(t.drillObjs.length) + ')</h2>';
      t.drillObjs.forEach(function (d, i) { h += drillCard(d, i); });
    } else {
      h += '<div class="card">الوحدة دي لسه في الدفعة الجاية — النوع متعرّف وعلامته واختباره جاهزين، والتمارين التلاتة هتيجي في الدفعة اللي بعده.</div>';
    }
    return h;
  }

  /* ================= ٣ · المصنع ================= */
  function factory(id) {
    var s = skillById(id);
    if (!s) return '<h1>المهارة مش موجودة</h1>';
    var h = back('#/workshop/skill/' + s.id) + '<h1>المصنع · ' + E(s.title) + '</h1>' +
      '<p class="mut" style="margin:0 0 10px">الست خطوات على المهارة دي من الأول للآخر. نفس الخطوات في كل مهارة، واللي بيتغير هو المثال.</p>';
    (W.steps || []).forEach(function (st, i) {
      h += '<div class="card"><div style="display:flex;gap:8px;align-items:baseline"><span style="color:#C2410C;font-weight:800">' + N(st.n) + '</span>' +
        '<b style="font-size:15px">' + E(st.name) + '</b></div>' +
        '<div class="mut" style="font-size:12.5px;margin-top:4px">السؤال: ' + E(st.question) + '</div>' +
        '<div style="font-size:13px;margin-top:6px;line-height:1.75"><b>القاعدة:</b> ' + E(st.rule) + '</div>' +
        '<div style="margin-top:8px;background:rgba(201,139,62,.12);border-radius:10px;padding:9px 11px;font-size:13px;line-height:1.8">' +
        '<b style="color:#C2410C">على المهارة دي:</b> ' + E(s.factoryExamples[i]) + '</div></div>';
    });
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0"><a class="chip" href="#/workshop/captain/' + s.id + '">جرّب نفسك · اختبار الكابتن</a>' +
      '<a class="chip" href="#/workshop/drills/' + s.id + '">شوف التمارين</a></div>';
    return h;
  }

  /* ================= ٤ · الورشة ================= */
  function build() {
    var h = back('#/workshop') + '<h1>الورشة</h1>' +
      '<div class="card" style="border:2px solid #C98B3E"><b>' + E(W.spine.rule) + '</b>' +
      '<div class="mut" style="font-size:13px;margin-top:6px">حط أي تمرين في دماغك، وامشي معايا على الـ٣.</div></div>';
    h += '<div class="card"><textarea id="wsIn" rows="4" placeholder="مثال: ٤ لاعبين بيعدّوا الكورة بين أقماع، المسافة ١٠ متر، كل واحد يمرر ويرجع مكانه." style="width:100%;border:1px solid var(--line);border-radius:12px;padding:10px;font-family:inherit;font-size:13.5px;background:transparent;color:inherit;resize:vertical"></textarea>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button class="btn" onclick="MDM_WORKSHOP.read()">اقرا التمرين</button></div></div>';
    h += '<div id="wsStep2"></div>';
    return h;
  }

  function read() {
    var el = document.getElementById('wsIn'), box = document.getElementById('wsStep2');
    if (!box) return;
    var txt = (el && el.value || '').trim();
    if (txt.length < 8) { box.innerHTML = '<div class="card">اكتب التمرين الأول — جملة واحدة كفاية.</div>'; return; }
    var d = W.detect || {};
    var has = function (arr) { return (arr || []).some(function (w) { return txt.indexOf(w) > -1; }); };
    var flags = [
      ['فيه كورة', has(d.ball), 'لو مفيش كورة، التمرين مش تبع القسم.'],
      ['فيه خصم', has(d.opponent), 'لو مفيش خصم، مفيش قرار.'],
      ['فيه صف أو طابور', has(d.queue), 'الصف بيقتل التمرين.'],
      ['فيه مرمى أو بوابة', has(d.hasGoal), 'من غير هدف أو باب، مفيش اتجاه.'],
      ['فيه رقم', /[٠-٩]/.test(txt), 'من غير رقم، مفيش قياس.']
    ];
    box.innerHTML = '<div class="card"><b style="font-size:14px">القراءة الأولية</b>' +
      flags.map(function (f) {
        return '<div style="display:flex;gap:8px;margin:7px 0;font-size:13px;line-height:1.7">' +
          '<span style="color:' + (f[1] ? '#2E7D32' : '#B3261E') + ';font-weight:800">' + (f[1] ? '✓' : '✗') + '</span>' +
          '<div><b>' + E(f[0]) + '</b>' + (f[1] ? '' : ' <span class="mut">— ' + E(f[2]) + '</span>') + '</div></div>';
      }).join('') +
      '<div class="mut" style="font-size:12px;margin-top:6px">القراءة دي على الكلام بس — صحّحها من تحت لو غلطت.</div></div>' +
      '<div id="ws3">' + three(txt) + '</div>';
  }

  function three(txt) {
    var opts = (W.behaviors || []).map(function (b) { return '<option value="' + E(b.id) + '">' + E(b.name) + '</option>'; }).join('');
    var ages = (W.ageTable || []).map(function (r) { return '<option value="' + E(r.year) + '">' + E(r.year) + ' · ' + E(r.age) + '</option>'; }).join('');
    var st = 'width:100%;margin:6px 0;padding:9px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-family:inherit;font-size:13.5px';
    return '<div class="card"><b style="font-size:14px">التلاتة</b>' +
      '<div class="mut" style="font-size:12.5px;margin-top:8px">١ · السلوك إيه؟</div>' +
      '<select id="wsB" style="' + st + '">' + opts + '</select>' +
      '<div class="mut" style="font-size:12.5px">٢ · أصغر لعبة تجبره — عدد اللاعبين اللي معاك</div>' +
      '<input id="wsP" type="number" min="2" max="24" value="8" style="' + st + '">' +
      '<div class="mut" style="font-size:12.5px">السن</div>' +
      '<select id="wsY" style="' + st + '">' + ages + '</select>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button class="btn" onclick="MDM_WORKSHOP.fix(\'' + encodeURIComponent(txt).slice(0, 500) + '\')">طلّع التمرين مطوّر</button></div></div>';
  }

  function fix(enc) {
    var txt = decodeURIComponent(enc);
    var bid = (document.getElementById('wsB') || {}).value || 'b-receive';
    var players = parseInt((document.getElementById('wsP') || {}).value || '8', 10);
    var year = (document.getElementById('wsY') || {}).value || '2013';
    var b = null; (W.behaviors || []).forEach(function (x) { if (x.id === bid) b = x; });
    var a = ageRow(year) || {};
    var half = Math.max(2, Math.round(players / 2));
    var m2 = Math.max(120, players * (a.areaPerPlayer || 32));
    var wid = Math.round(Math.sqrt(m2 * 1.5)), len = Math.round(m2 / wid);
    var out = {
      id: 'd' + Date.now(), name: b.name + ' · ' + half + ' ضد ' + half, behavior: b.plain,
      setup: len + ' في ' + wid + ' متر · ' + half + ' ضد ' + half + ' · كورة · أقماع',
      steps: ['١) ' + half + ' ضد ' + half + ' في المساحة دي، والكورة بتبدأ من النص.', '٢) ' + b.plain, '٣) اللي بيغلط، الكورة للخصم على طول من غير توقف.'],
      rule: 'القاعدة: ' + b.metric + ' — لو الكورة ضاعت، الكورة للخصم ونقطة.',
      time: (a.minutesPerGame || '٣ دقايق') + ' × ٤ أشواط · راحة ' + (a.restSec || '٩٠ ثانية') + ' · شدة ' + (a.intensity || ''),
      success: b.metric + ' — ٧ من ١٠', mistake: b.mistake, escalate: b.escalate,
      age: year, from: txt.slice(0, 140)
    };
    var s = store(); s.drafts[out.id] = out; save(s);
    var box = document.getElementById('ws3');
    if (box) box.innerHTML += '<div class="card" style="border:2px solid #C98B3E"><b style="color:#C2410C;font-size:15px">التمرين مطوّر</b>' +
      '<div style="font-size:13px;line-height:1.9;margin-top:6px">' +
      '<b>الاسم:</b> ' + E(out.name) + '<br><b>الإعداد:</b> ' + E(out.setup) + '<br>' +
      '<b>الخطوات:</b> ' + E(out.steps.join(' ')) + '<br><b>القاعدة:</b> ' + E(out.rule) + '<br>' +
      '<b>الوقت:</b> ' + E(out.time) + '<br><b>علامة النجاح:</b> ' + E(out.success) + '<br>' +
      '<b>الغلط الشائع:</b> ' + E(out.mistake) + '<br><b>التصعيد:</b> ' + E(out.escalate) + '</div>' +
      '<div class="mut" style="font-size:12px;margin-top:8px">ليه كده: السلوك بقى واحد وبرقم · المساحة والعدد اتظبطوا على ' + E(year) + ' · القاعدة بتعاقب الغلط · والتصعيد حاجة واحدة بس.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><a class="chip" href="#/workshop/saved">اتحفظ في محفوظاتي</a></div></div>';
  }

  /* ================= ٥ · المولّد ================= */
  function generate() {
    var s = store(), last = s.gen || { year: '٢٠١٨', players: 8, bid: 'b-receive', area: 'مساحة حرة' };
    var st = 'width:100%;padding:8px;border-radius:10px;border:1px solid var(--line);background:transparent;color:inherit;font-family:inherit;font-size:13px';
    var h = back('#/workshop') + '<h1>المولّد</h1><p class="mut" style="margin:0 0 10px">اختار ٤ حاجات، ويطلع تمرين كامل يتقال للكابتن على الملعب.</p>';
    h += '<div class="card"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' +
      '<label class="mut" style="font-size:12px">السن<select id="gnY" onchange="MDM_WORKSHOP.gen()" style="' + st + '">' +
      (W.ageTable || []).map(function (r) { return '<option value="' + E(r.year) + '"' + (last && last.year === r.year ? ' selected' : '') + '>' + E(r.year) + '</option>'; }).join('') + '</select></label>' +
      '<label class="mut" style="font-size:12px">عدد اللاعبين<input id="gnP" type="number" min="4" max="24" value="' + (last ? last.players : 8) + '" oninput="MDM_WORKSHOP.gen()" style="' + st + '"></label>' +
      '<label class="mut" style="font-size:12px">السلوك<select id="gnB" onchange="MDM_WORKSHOP.gen()" style="' + st + '">' +
      (W.behaviors || []).map(function (b) { return '<option value="' + E(b.id) + '"' + (last && last.bid === b.id ? ' selected' : '') + '>' + E(b.name) + '</option>'; }).join('') + '</select></label>' +
      '<label class="mut" style="font-size:12px">المساحة<select id="gnA" onchange="MDM_WORKSHOP.gen()" style="' + st + '">' +
      ['مساحة حرة', 'نص ملعب خماسي', 'ملعب خماسي'].map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label>' +
      '</div></div><div id="gnOut">' + (last ? genCard(last) : '') + '</div>';
    return h;
  }

  function gen() {
    var year = (document.getElementById('gnY') || {}).value || '2013';
    var players = parseInt((document.getElementById('gnP') || {}).value || '8', 10);
    var bid = (document.getElementById('gnB') || {}).value || 'b-receive';
    var area = (document.getElementById('gnA') || {}).value || 'مساحة حرة';
    var s = store(); s.gen = { year: year, players: players, bid: bid, area: area }; save(s);
    var o = document.getElementById('gnOut');
    if (o) o.innerHTML = genCard(s.gen);
  }

  /* قاعدة المساحة على ملعب خماسي (قرار محمد ٣١ ديسمبر): الأساس ملعب خماسي كامل ٤٠×٢٠ م لحد ١٢ لاعب،
     وكل لاعب زيادة فوق ١٢ بيضيف ١٠ م في الطول والعرض ثابت ٢٠ م. المقاسات من التطبيق نفسه (ملعب خماسي ٤٠×٢٠). */
  function curPitch() {
    return (window.MDM_PITCH ? window.MDM_PITCH() : { l: 40, w: 20, perSide: 5, ar: 'خماسي', label: '٤٠×٢٠ متر' });
  }
  /* قاعدة المساحة (قرار محمد ٣١ ديسمبر · معدّلة ١ يناير): الأساس = الملعب المختار في الإعدادات،
     وقاعدة «+١٠ م لكل لاعب فوق العدد الكامل» (العدد الكامل = ٢×لاعبي الفريق + ٢ حارس). */
  function futsalTxt(n) {
    n = parseInt(n, 10) || 0;
    var P = curPitch(), base = (P.perSide || 5) * 2 + 2;
    if (n <= base) return N(P.l) + ' في ' + N(P.w) + ' متر';
    var L = P.l + 10 * (n - base);
    return N(L) + ' في ' + N(P.w) + ' متر (+١٠ م لكل لاعب فوق ' + N(base) + ')';
  }
  function pitchCompareLine(rows) {
    var P = curPitch(), over = [];
    (rows || []).forEach(function (r) {
      var m = String(r.area || '').replace(/[\u0660-\u0669]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); })
        .match(/(\d+(?:\.\d+)?)\s*في\s*(\d+(?:\.\d+)?)/);
      if (!m) return;
      if (parseFloat(m[1]) > P.l + 0.01 || parseFloat(m[2]) > P.w + 0.01) over.push(r.year);
    });
    var base = 'المقارنة بملعبك المختار: ' + P.ar + ' ' + P.label + '. ';
    if (!over.length) return base + 'كل مقاسات الجدول بتدخل فيه.';
    return base + 'الصفوف دي أوسع منه: ' + over.join(' · ') + '.';
  }

  function genCard(g) {
    var b = null; (W.behaviors || []).forEach(function (x) { if (x.id === g.bid) b = x; });
    b = b || {}; var a = ageRow(g.year) || {};
    var half = Math.max(2, Math.round(g.players / 2));
    var _P = curPitch(); var areaTxt = g.area === 'مساحة حرة' ? a.area : (g.area === 'نص ملعب خماسي' ? (N(_P.l / 2) + ' في ' + N(_P.w) + ' متر') : futsalTxt(g.players));
    return '<div class="card" style="border:2px solid #C98B3E"><b style="color:#C2410C;font-size:15px">' + E(b.name || '') + ' · ' + E(g.year) + '</b>' +
      '<div style="font-size:13px;line-height:1.9;margin-top:6px">' +
      '<b>الإعداد:</b> ' + E(areaTxt) + ' · ' + E(half + ' ضد ' + half) + ' (' + E(N(g.players)) + ' لاعب) · كورة وأقماع · شدة ' + E(a.intensity || '') + '<br>' +
      '<b>الخطوات:</b> ١) تسخين بكورة لكل لاعب دقيقتين. ٢) ' + E(b.plain || '') + '. ٣) الجول بيحسب بس لو السلوك ده حصل قبل التسديدة.<br>' +
      '<b>القاعدة:</b> لو الكورة ضاعت أو السلوك ما حصلش، الكورة للخصم على طول.<br>' +
      '<b>الوقت:</b> ' + E(a.minutesPerGame || '') + ' × ٤ أشواط · راحة ' + E(a.restSec || '') + ' · حوالي ١٨ دقيقة.<br>' +
      '<b>علامة النجاح:</b> ' + E(b.metric || '') + ' — ٧ من ١٠.<br>' +
      '<b>الغلط الشائع:</b> ' + E(b.mistake || '') + '<br><b>التصعيد:</b> ' + E(b.escalate || '') + '</div>' +
      '<div class="mut" style="font-size:12px;margin-top:8px">لمواليد ' + E(g.year) + ': ' + E(a.expect || '') + ' — ومش متوقع ' + E(a.notExpect || '') + '.</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px"><button class="btn" onclick="MDM_WORKSHOP.saveGen()">احفظ التمرين</button></div></div>';
  }

  function saveGen() {
    var s = store(), g = s.gen || {};
    var b = null; (W.behaviors || []).forEach(function (x) { if (x.id === g.bid) b = x; });
    var a = ageRow(g.year) || {}, id = 'g' + Date.now();
    s.drafts[id] = { id: id, name: (b && b.name) + ' · ' + g.year, behavior: b && b.plain, setup: a.area + ' · ' + g.players + ' لاعب', success: b && b.metric, age: g.year, from: 'المولّد' };
    save(s); go('#/workshop/saved');
  }

  /* ================= ٦ · اختبار الكابتن ================= */
  function captain(id) {
    var h = back(id ? '#/workshop/skill/' + id : '#/workshop') + '<h1>اختبار الكابتن</h1>';
    var tests = (W.captainTests || []).filter(function (t) { return !id || t.skillId === id; });
    var st = store();
    if (!id) {
      h += '<p class="mut" style="margin:0 0 10px">كل مهارة ليها ٣ اختبارات: تمرين جاهز · طوّره · وآخر واحد حر. الحل مخبي لحد ما تكتب إجابتك — عشان تتعلم تفكر مش تحفظ.</p><div class="card">';
      (W.skills || []).forEach(function (s) {
        var n = tests.filter(function (t) { return t.skillId === s.id; }).length;
        h += row(s.title + ' — ' + N(n) + ' اختبارات', 'تمرين جاهز · طوّره · حر', '#/workshop/captain/' + s.id);
      });
      return h + '</div>';
    }
    tests.forEach(function (t) {
      var done = (st.tests || {})[t.id];
      h += '<div class="card"><b style="font-size:14px">' + E(t.title) + (done && done.score != null ? ' <span style="color:#2E7D32;font-size:12px">· اتقيّم ' + N(done.score) + ' من ٣</span>' : '') + '</b>' +
        '<div style="font-size:13px;line-height:1.8;margin-top:6px"><b>المعطى:</b> ' + E(t.given) + '</div>' +
        '<div style="font-size:13px;line-height:1.8;margin-top:6px"><b>المطلوب:</b> ' + E(t.ask) + '</div>' +
        '<textarea id="ta_' + t.id + '" rows="3" placeholder="اكتب إجابتك الأول..." style="width:100%;margin-top:8px;border:1px solid var(--line);border-radius:10px;padding:8px;font-family:inherit;font-size:13px;background:transparent;color:inherit"></textarea>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px"><button class="chip" onclick="MDM_WORKSHOP.reveal(\'' + t.id + '\',1)">مش عارف — وريني</button>' +
        '<button class="btn" onclick="MDM_WORKSHOP.reveal(\'' + t.id + '\',0)">شوف الإجابة</button></div>' +
        '<div id="rv_' + t.id + '"></div></div>';
    });
    return h;
  }

  function reveal(tid, blank) {
    var t = null; (W.captainTests || []).forEach(function (x) { if (x.id === tid) t = x; });
    if (!t) return;
    var ta = document.getElementById('ta_' + tid), written = ta ? ta.value.trim() : '';
    var rv = document.getElementById('rv_' + tid);
    if (!rv) return;
    if (!blank && written.length < 4) { rv.innerHTML = '<div style="font-size:12.5px;color:#B3261E;margin-top:6px">اكتب إجابتك الأول (ولو مش عارف دوس «مش عارف»).</div>'; return; }
    var st = store(); st.tests = st.tests || {}; st.tests[tid] = { written: written, score: (st.tests[tid] || {}).score };
    save(st);
    var h = '<div style="margin-top:10px;background:rgba(46,125,50,.09);border-radius:12px;padding:10px">' +
      '<b style="color:#2E7D32">الحل الصح</b><div style="font-size:13px;line-height:1.85;margin-top:4px">' + E(t.answer) + '</div>' +
      '<div style="font-size:12.5px;line-height:1.8;margin-top:6px"><b>ليه:</b> ' + E(t.why) + '</div></div>';
    if (t.wrong && t.wrong.length) {
      h += '<div style="margin-top:8px;background:rgba(179,38,30,.07);border-radius:12px;padding:10px"><b style="color:#B3261E">حلول غلط شائعة</b>' +
        t.wrong.map(function (w) { return '<div style="font-size:12.5px;line-height:1.8;margin:6px 0"><b>' + E(w.text) + '</b><br><span class="mut">ليه غلط: ' + E(w.whyWrong) + '</span></div>'; }).join('') + '</div>';
    }
    if (written) h += '<div class="mut" style="font-size:12px;margin-top:8px"><b>إجابتك:</b> ' + E(written) + '</div>';
    if (t.checklist) h += '<div style="margin-top:8px;font-size:12.5px;line-height:1.85"><b>قائمة التصحيح:</b><br>' + t.checklist.map(function (c) { return '• ' + E(c); }).join('<br>') + '</div>';
    h += '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px"><span class="mut" style="font-size:12px">قيّم نفسك:</span>' +
      [0, 1, 2, 3].map(function (n) { return '<button class="chip" onclick="MDM_WORKSHOP.score(\'' + tid + '\',' + n + ')">' + N(n) + ' من ٣</button>'; }).join('') + '</div>';
    rv.innerHTML = h;
  }

  function score(tid, n) {
    var st = store(); st.tests = st.tests || {}; st.tests[tid] = st.tests[tid] || {};
    st.tests[tid].score = n; save(st);
    var rv = document.getElementById('rv_' + tid);
    if (rv) rv.insertAdjacentHTML('beforeend', '<div style="font-size:12px;color:#2E7D32;margin-top:6px">اتسجل: ' + N(n) + ' من ٣</div>');
  }

  /* ================= ٧ · التمارين ================= */
  function drillCard(d, i) {
    var step = (W.steps || [])[(d.stepTag || 1) - 1] || {};
    return '<div class="card"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px"><span class="chip">' + N(i + 1) + ' · ' + E(d.kind) + '</span>' +
      '<span class="chip">الخطوة ' + N(d.stepTag) + ': ' + E(step.name || '') + '</span></div>' +
      '<b style="font-size:15px">' + E(d.title) + '</b>' +
      '<div style="margin-top:8px;background:rgba(201,139,62,.12);border-radius:10px;padding:9px 11px;font-size:12.5px;line-height:1.8">' +
      '<b>موقف الماتش:</b> ' + E(d.matchMoment.match) + ' — ' + E(d.matchMoment.competition) + MIN(d.matchMoment.minute) + '<br>' +
      E(d.matchMoment.whatHappened) + '<br><span class="mut">' + E(d.matchMoment.whatToWatch) + '</span></div>' +
      '<div style="font-size:12.5px;line-height:1.9;margin-top:8px">' +
      '<b>الإعداد:</b> ' + E(d.setup.area) + ' · ' + E(d.setup.players) + ' · ' + E(d.setup.equipment.join(' · ')) + '<br>' + E(d.setup.structure) + '<br>' +
      (d.setup.capacity ? '<b>سقف التمرين:</b> ' + N(d.setup.capacity.playersMax) + ' لاعب · ' + N(d.setup.capacity.balls) + ' كورة · المساحة الكلية ' + E(d.setup.capacity.areaTotal) + '<br>' : '') +
      '<b>الوقت:</b> ' + E(d.time.duration) + ' · ' + E(d.time.reps) + ' · راحة ' + E(d.time.rest) + '<br>' +
      '<b>علامة النجاح:</b> ' + E(d.success.metric) + ' — ' + E(d.success.target) + '<br>' +
      '<b>الغلط الشائع:</b> ' + E(d.commonMistake.mistake) + ' <span class="mut">الحل: ' + E(d.commonMistake.fix) + '</span></div>' +
      '<div style="margin-top:8px;font-size:12.5px;line-height:1.9"><b>المستويات:</b>' + d.levels.map(function (l) { return '<br>· ' + E(l.level) + ': ' + E(l.change); }).join('') + '</div>' +
      '<div style="margin-top:8px;font-size:13px;line-height:1.9"><b>المدرب بيقول:</b><br>' + d.coachSays.map(function (c) { return E(c); }).join('<br>') + '</div>' +
      '<details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;font-weight:700">التمرين ده لكل الأعمار (١١ جيل)</summary>' +
      '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11.5px;margin-top:8px">' +
      '<tr class="mut" style="text-align:right"><th style="padding:4px">الجيل</th><th>السن</th><th>اللاعبين</th><th>الشدة</th><th>إزاي تعمله</th></tr>' +
      (d.ageRows || []).map(function (r) {
        return '<tr style="border-top:1px solid var(--line)"><td style="padding:5px 3px"><b>' + E(r.year) + '</b></td><td>' + E(r.age) + '</td><td>' + E(r.players) + '</td><td>' + E(r.intensity) + '</td><td style="line-height:1.65">' + E(r.note) + '</td></tr>';
      }).join('') + '</table></div></details></div>';
  }

  function drills(id) {
    var s = skillById(id);
    if (!s) return '<h1>المهارة مش موجودة</h1>';
    var h = back('#/workshop/skill/' + s.id) + '<h1>تمارين ' + E(s.title) + '</h1>' +
      '<p class="mut" style="margin:0 0 10px">تلاتة بالترتيب: تمهيدي · موقف لعب · تقسيمة مشروطة. كل تمرين مكتوب عليه أي خطوة من الست هو بيوضحها.</p>';
    s.drills.forEach(function (d, i) {
      var step = (W.steps || [])[(d.stepTag || 1) - 1] || {};
      h += '<div class="card"><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px"><span class="chip">' + N(i + 1) + ' · ' + E(d.kind) + '</span>' +
        '<span class="chip">الخطوة ' + N(d.stepTag) + ': ' + E(step.name || '') + '</span></div>' +
        '<b style="font-size:15px">' + E(d.title) + '</b>' +
        '<div style="margin-top:8px;background:rgba(201,139,62,.12);border-radius:10px;padding:9px 11px;font-size:12.5px;line-height:1.8">' +
        '<b>موقف الماتش:</b> ' + E(d.matchMoment.match) + ' — ' + E(d.matchMoment.competition) + MIN(d.matchMoment.minute) + '<br>' +
        E(d.matchMoment.whatHappened) + '<br><span class="mut">' + E(d.matchMoment.whatToWatch) + '</span></div>' +
        '<div style="font-size:12.5px;line-height:1.9;margin-top:8px">' +
        '<b>الإعداد:</b> ' + E(d.setup.area) + ' · ' + E(d.setup.players) + ' · ' + E(d.setup.equipment.join(' · ')) + '<br>' + E(d.setup.structure) + '<br>' +
        '<b>الوقت:</b> ' + E(d.time.duration) + ' · ' + E(d.time.reps) + ' · راحة ' + E(d.time.rest) + '<br>' +
        '<b>علامة النجاح:</b> ' + E(d.success.metric) + ' — ' + E(d.success.target) + '<br>' +
        '<b>الغلط الشائع:</b> ' + E(d.commonMistake.mistake) + ' <span class="mut">الحل: ' + E(d.commonMistake.fix) + '</span></div>' +
        '<div style="margin-top:8px;font-size:12.5px;line-height:1.9"><b>المستويات:</b>' + d.levels.map(function (l) { return '<br>· ' + E(l.level) + ': ' + E(l.change); }).join('') + '</div>' +
        '<div style="margin-top:8px;font-size:13px;line-height:1.9"><b>المدرب بيقول:</b><br>' + d.coachSays.map(function (c) { return E(c); }).join('<br>') + '</div>' +
        '<details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;font-weight:700">التمرين ده لكل الأعمار (١١ جيل)</summary>' +
        '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:11.5px;margin-top:8px">' +
        '<tr class="mut" style="text-align:right"><th style="padding:4px">الجيل</th><th>السن</th><th>اللاعبين</th><th>الشدة</th><th>إزاي تعمله</th></tr>' +
        (d.ageRows || []).map(function (r) {
          return '<tr style="border-top:1px solid var(--line)"><td style="padding:5px 3px"><b>' + E(r.year) + '</b></td><td>' + E(r.age) + '</td><td>' + E(r.players) + '</td><td>' + E(r.intensity) + '</td><td style="line-height:1.65">' + E(r.note) + '</td></tr>';
        }).join('') + '</table></div></details></div>';
    });
    return h;
  }

  /* ================= محفوظاتي ================= */
  function saved() {
    var s = store(), ids = Object.keys(s.drafts || {});
    var h = back('#/workshop') + '<h1>محفوظاتي</h1>';
    if (!ids.length) return h + '<div class="card">لسه مفيش حاجة محفوظة. افتح الورشة أو المولّد وطلّع تمرين.</div>';
    ids.reverse().forEach(function (id) {
      var d = s.drafts[id];
      h += '<div class="card"><b style="font-size:14px">' + E(d.name) + '</b>' +
        '<div style="font-size:12.5px;line-height:1.8;margin-top:4px">' + E(d.behavior || '') + '<br><span class="mut">' + E(d.setup || '') + '</span></div>' +
        (d.success ? '<div style="font-size:12px;margin-top:6px"><b>النجاح:</b> ' + E(d.success) + '</div>' : '') +
        '<div class="mut" style="font-size:11.5px;margin-top:6px">من: ' + E(d.from || '') + ' · ' + E(d.age || '') + '</div></div>';
    });
    return h;
  }

  window.MDM_WORKSHOP = {
    list: list, skill: skill, factory: factory, build: build, generate: generate,
    captain: captain, drills: drills, saved: saved,
    read: read, fix: fix, gen: gen, saveGen: saveGen, reveal: reveal, score: score
  };

  window.vWorkshop = function (a, b) {
    try {
      if (!a) return list();
      if (a === 'build') return build();
      if (a === 'generate') return generate();
      if (a === 'saved') return saved();
      if (a === 'captain') return captain(b || null);
      if (a === 'skill') return skill(b);
      if (a === 'type') return typeView(b);
      if (a === 'factory') return factory(b);
      if (a === 'drills') return drills(b);
      return list();
    } catch (err) {
      return '<h1>ورشة التمرين</h1><div class="card">حصل خطأ في التحميل: ' + E(err && err.message) + '</div>';
    }
  };
  window.MDM = window.MDM || {};
  window.MDM.openWorkshop = function () { go('#/workshop'); };

  if ((location.hash || '').indexOf('#/workshop') === 0) { try { render(); } catch (e) {} }
})();
