/* مِضمار v4 — محور الحمل والتقسيم (Load & Periodization axis)
   كل حاجة بتتخزن على الجهاز (localStorage) وبتشتغل أوفلاين بعد أول فتح.
   كل رقم أو عتبة في الشاشة معاه مرجعه. الحساب مش تشخيص إصابة. */
(function () {
  'use strict';
  var LAX = window.LAX = window.LAX || {};
  var KEY = 'midmar_load_v1';
  var ARD = '٠١٢٣٤٥٦٧٨٩';

  /* ---------- أدوات ---------- */
  function ar(n) { return String(n == null ? '' : n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }
  function msg(t) { if (window.showMsg) { window.showMsg(t); } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function today() { return iso(new Date()); }
  function parseISO(s) { var p = String(s || '').split('-'); return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1); }
  function addDays(s, n) { var d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
  function dayNum(s) { return Math.round(parseISO(s).getTime() / 86400000); }
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  function arD(s) { var p = String(s || '').split('-'); return p.length === 3 ? ar(+p[2]) + ' ' + MONTHS[+p[1] - 1] : ''; }
  function arDMY(s) { var p = String(s || '').split('-'); return p.length === 3 ? ar(+p[2]) + ' ' + MONTHS[+p[1] - 1] + ' ' + ar(p[0]) : ''; }
  function arRange(a, b) {
    var x = String(a).split('-'), y = String(b).split('-');
    if (x.length !== 3 || y.length !== 3) return '';
    if (x[1] === y[1] && x[0] === y[0]) return ar(+x[2]) + ' لـ ' + ar(+y[2]) + ' ' + MONTHS[+x[1] - 1];
    return arD(a) + ' لـ ' + arD(b);
  }
  /* العلامة العشرية العربية الموحّدة */
  function dec(v, d) { return '<bdi dir="ltr">' + ar((+v).toFixed(d == null ? 2 : d)).replace('.', '\u066B') + '</bdi>'; }
  function uid(p) { return (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function pct1(x) { return Math.round(x * 10) / 10; }
  /* رقم بفواصل آلاف + أرقام عربية: ٢,٦٠٨ */
  function nf(n) { var v = String(Math.round(+n || 0)); return '<bdi dir="ltr">' + ar(v.replace(/\B(?=(\d{3})+(?!\d))/g, '\u066C')) + '</bdi>'; }
  function numOf(str) {
    var t = String(str == null ? '' : str).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).replace(/[^\d.\-]/g, '');
    var v = parseFloat(t); return isFinite(v) ? v : 0;
  }
  /* نص التاريخ بالمصري: ١٥/١٢/٢٠٢٦ ↔ 2026-12-15 */
  function toISO(str) {
    var raw = String(str == null ? '' : str).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 1632); });
    var nums = raw.replace(/[^\d\s\/\-\.]/g, ' ').split(/[^\d]+/).filter(Boolean);
    if (nums.length < 3) return null;
    var d = +nums[0], y = +nums[2], m = null;
    for (var i = 0; i < MONTHS.length; i++) { if (raw.indexOf(MONTHS[i]) >= 0) { m = i + 1; break; } }
    if (m == null) {
      m = +nums[1];
      if (String(nums[2]).length !== 4) return null;
      if (m > 12 && d <= 12) { var t2 = d; d = m; m = t2; }
    }
    if (!(y > 1900 && y < 2200 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
    var dt = new Date(y, m - 1, d);
    if (dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return iso(dt);
  }
  function dInput(isoStr) { return arDMY(isoStr || today()); }

  /* ---------- المصادر (لاتيني + شرح عربي) ---------- */
  var SRC = [
    { id: 'foster01', lat: 'Foster C, et al. A New Approach to Monitoring Exercise Training. J Strength Cond Res. 2001;15(1):109-115. DOI 10.1519/00124278-200102000-00019', ar: 'طريقة تقييم الجهد بعد الحصة: الشدة × المدة = وحدة حمل الجلسة.' },
    { id: 'foster98', lat: 'Foster C. Monitoring training in athletes with reference to overtraining syndrome. Med Sci Sports Exerc. 1998;30(7):1164-1168. DOI 10.1097/00005768-199807000-00023', ar: 'مفهومَي الرتابة (monotony) والإجهاد (strain) في متابعة الحمل الأسبوعي.' },
    { id: 'borg82', lat: 'Borg GAV. Psychophysical bases of perceived exertion. Med Sci Sports Exerc. 1982;14(5):377-381. DOI 10.1249/00005768-198205000-00012', ar: 'أساس مقياس الإحساس بالجهد اللي بنستخدمه من صفر لعشرة.' },
    { id: 'imp04', lat: 'Impellizzeri FM, et al. Use of RPE-Based Training Load in Soccer. Med Sci Sports Exerc. 2004;36(6):1042-1047. DOI 10.1249/01.MSS.0000128199.23901.2F', ar: 'التحقق من طريقة الشدة × المدة في لاعيبة كرة القدم نفسهم.' },
    { id: 'haddad17', lat: 'Haddad M, et al. Session-RPE Method for Training Load Monitoring: Validity, Ecological Usefulness, and Influencing Factors. Front Neurosci. 2017;11:612. DOI 10.3389/fnins.2017.00612', ar: 'صلاحية الطريقة وعوامل بتأثر على الرقم (نوم، تغذية، خبرة اللاعب بالمقياس).' },
    { id: 'bourdon17', lat: 'Bourdon PC, et al. Monitoring Athlete Training Loads: Consensus Statement. Int J Sports Physiol Perform. 2017;12(Suppl 2):S2-161-S2-170. DOI 10.1123/ijspp.2017-0208', ar: 'بيان توافق: راقب الحمل بأكتر من مقياس، ومقياس واحد مش كفاية.' },
    { id: 'soligard16', lat: 'Soligard T, et al. How much is too much? (Part 1) International Olympic Committee consensus statement on load in sport and risk of injury. Br J Sports Med. 2016;50(17):1030-1041. DOI 10.1136/bjsports-2016-096581', ar: 'العلاقة بين الحمل والإصابة معقدة ومتعددة العوامل؛ مفيش حد واحد آمن للكل.' },
    { id: 'gabbett16', lat: 'Gabbett TJ. The training-injury prevention paradox: should athletes be training smarter and harder? Br J Sports Med. 2016;50(5):273-280. DOI 10.1136/bjsports-2015-095788', ar: 'الحمل المزمن العالي ممكن يحمي، والحمل المنخفض المتكرر مش أمان في حد ذاته.' },
    { id: 'blanch16', lat: 'Blanch P, Gabbett TJ. Has the athlete trained enough to return to play safely? The acute:chronic workload ratio permits clinicians to quantify a player\'s risk of subsequent injury. Br J Sports Med. 2016;50(8):471-475. DOI 10.1136/bjsports-2015-095445', ar: 'مصدر فكرة النسبة والنطاق ٠\u066B٨ لـ ١\u066B٣، من دراسات كريكيت ورجبي ودوري أسترالي.' },
    { id: 'hulin16', lat: 'Hulin BT, et al. Spikes in acute workload are associated with increased injury risk in elite cricket fast bowlers. Br J Sports Med. 2016;48(8):708-712. DOI 10.1136/bjsports-2013-092524', ar: 'القفزة في الحمل الحاد مرتبطة بخطر أعلى — في عينة رماة سريعين كريكيت نخبة.' },
    { id: 'bowen17', lat: 'Bowen L, et al. Accumulated workloads and the acute:chronic workload ratio relate to injury risk in elite youth football players. Br J Sports Med. 2017;51(5):452-459. DOI 10.1136/bjsports-2015-095820', ar: 'في شباب نخبة كرة قدم: ارتباط موجود، وده ارتباط مش سببية.' },
    { id: 'imp20', lat: 'Impellizzeri FM, et al. Acute:Chronic Workload Ratio: Conceptual Issues and Fundamental Pitfalls. Int J Sports Physiol Perform. 2020;15(6):907-913. DOI 10.1123/ijspp.2019-0864', ar: 'مفيش دراسة قدّرت تأثير سببي؛ تغيير النسبة عشان تقلل الإصابات يفضل تخمين.' },
    { id: 'imp21', lat: 'Impellizzeri FM, et al. What Role Do Chronic Workloads Play in the Acute to Chronic Workload Ratio? Time to Dismiss ACWR and Its Underlying Theory. Sports Med. 2021;51(3):581-592. DOI 10.1007/s40279-020-01378-6', ar: 'دعوة صريحة لإسقاط المؤشر والنظرية اللي وراه.' },
    { id: 'lolli19', lat: 'Lolli L, et al. Mathematical coupling causes spurious correlation within the conventional acute-to-chronic workload ratio calculations. Br J Sports Med. 2019;53(15):921-922. DOI 10.1136/bjsports-2017-098110', ar: 'الحمل الحاد جزء من الحساب المزمن، فالارتباط الناتج مضلل رياضيًا.' },
    { id: 'williams17', lat: 'Williams S, et al. Better way to determine the acute:chronic workload ratio? Br J Sports Med. 2017;51(3):209-210. DOI 10.1136/bjsports-2016-096589', ar: 'المتوسط المتحرك الأسي (EWMA) بدل النافذة الثابتة.' },
    { id: 'maupin20', lat: 'Maupin D, et al. The Relationship Between Acute:Chronic Workload Ratios and Injury Risk in Sports: A Systematic Review. Open Access J Sports Med. 2020;11:51-75. DOI 10.2147/OAJSM.S231405', ar: 'مراجعة منهجية للعلاقة بين النسبة وخطر الإصابة.' },
    { id: 'wang20', lat: 'Wang C, et al. Analyzing Activity and Injury: Lessons Learned from the Acute:Chronic Workload Ratio. Sports Med. 2020;50(7):1243-1254. DOI 10.1007/s40279-020-01280-1', ar: 'دروس مستخلصة من تجربة استخدام النسبة في الأبحاث.' },
    { id: 'issurin10', lat: 'Issurin VB. New Horizons for the Methodology and Physiology of Training Periodization. Sports Med. 2010;40(3):189-206. DOI 10.2165/11319770-000000000-00000', ar: 'التقسيم بالبلوكات وتجميع الأحمال في فترات مركزة.' },
    { id: 'turner11', lat: 'Turner A. The Science and Practice of Periodization: A Brief Review. Strength Cond J. 2011;33(1):34-46. DOI 10.1519/SSC.0b013e3182079cdf', ar: 'مراجعة نماذج التقسيم: التقليدي والمتموج والبلوكات.' }
  ];
  var SRCID = {}; SRC.forEach(function (s, i) { s.n = i + 1; SRCID[s.id] = s; });
  function cite(ids) {
    return '<div class="src-cite lax-cite" dir="ltr">' + ids.map(function (id) {
      var s = SRCID[id]; if (!s) return '';
      return '<span class="lax-cn">[' + s.n + ']</span> ' + esc(s.lat);
    }).join('<br>') + '</div>';
  }
  function citeAr(ids) {
    return '<div class="hint lax-srcnote">المصادر: ' + ids.map(function (id) {
      var s = SRCID[id]; return s ? '[' + ar(s.n) + '] ' + esc(s.ar) : '';
    }).filter(Boolean).join(' · ') + '</div>';
  }

  /* ---------- الحالة (كلها على الجهاز) ---------- */
  function blank() { return { v: 1, players: [], sel: null, plan: null, method: 'simple' }; }
  var S = blank();
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var p = JSON.parse(raw); if (p && p.players && p.players.length !== undefined) S = p; }
  } catch (e) { /* تخزين مقفول: الشاشة بتشتغل من غير حفظ */ }
  if (!S.players) S.players = [];
  if (!S.method) S.method = 'simple';

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); return true; }
    catch (e) { msg('مش قادر أحفظ على الجهاز — البيانات هتضيع لما تقفل'); return false; }
  }
  function P(id) { for (var i = 0; i < S.players.length; i++) if (S.players[i].id === id) return S.players[i]; return null; }
  function sel() {
    var p = P(S.sel);
    if (!p) { if (!S.players.length) { S.players.push({ id: 'p-' + Date.now().toString(36), name: 'أنا', pos: '', sessions: [] }); save(); } S.sel = S.players[0].id; p = S.players[0]; }
    if (!p.sessions) p.sessions = [];
    return p;
  }
  function dataStart(p) {
    var m = null;
    (p.sessions || []).forEach(function (s) { if (!m || s.d < m) m = s.d; });
    return m;
  }
  function dayMap(p) {
    var m = {};
    (p.sessions || []).forEach(function (s) { var L = (+s.min || 0) * (+s.rpe || 0); m[s.d] = (m[s.d] || 0) + L; });
    return m;
  }
  function load(s) { return Math.round((+s.min || 0) * (+s.rpe || 0)); }

  /* ---------- الحساب ---------- */
  function winLoad(map, ref, n) { var t = 0; for (var i = 0; i < n; i++) t += (map[addDays(ref, -i)] || 0); return t; }
  function availDays(p, ref, n) {
    var st = dataStart(p); if (!st) return 0;
    var c = 0; for (var i = 0; i < n; i++) { if (addDays(ref, -i) >= st) c++; else break; } return c;
  }
  function metrics(p, ref, method) {
    var map = dayMap(p);
    var acute = winLoad(map, ref, 7);
    var av28 = availDays(p, ref, 28);
    var av7 = availDays(p, ref, 7);
    var chronSum = winLoad(map, ref, av28 || 0);
    var chronic = av28 ? (chronSum / av28) * 7 : 0;
    var prevWeek = winLoad(map, addDays(ref, -7), 7);
    var wow = prevWeek > 0 ? (acute - prevWeek) / prevWeek : null;
    var ratio = (chronic > 0 && av28 >= 14) ? acute / chronic : null;
    /* EWMA: ويليامز ٢٠١٧ */
    var e7 = null, e28 = null, l7 = 2 / 8, l28 = 2 / 29;
    if (av28) {
      for (var i = av28 - 1; i >= 0; i--) {
        var L = map[addDays(ref, -i)] || 0;
        if (e7 == null) { e7 = L; e28 = L; } else { e7 = L * l7 + e7 * (1 - l7); e28 = L * l28 + e28 * (1 - l28); }
      }
    }
    var ratioEw = (e28 && e28 > 0) ? e7 / e28 : null;
    /* الرتابة والإجهاد (فوستر ١٩٩٨) على آخر ٧ أيام */
    var xs = [], sum = 0;
    for (var j = 0; j < 7; j++) { var v = map[addDays(ref, -j)] || 0; xs.push(v); sum += v; }
    var mean = sum / 7, sd = Math.sqrt(xs.reduce(function (a, x) { return a + (x - mean) * (x - mean); }, 0) / 7);
    var monotony = sd > 0 ? mean / sd : null;
    var strain = monotony ? acute * monotony : null;
    var sessions = (p.sessions || []).filter(function (s) { return s.d >= addDays(ref, -27) && s.d <= ref; }).length;
    var lastD = null; (p.sessions || []).forEach(function (s) { if (!lastD || s.d > lastD) lastD = s.d; });
    return {
      map: map, ref: ref, acute: acute, chronic: chronic, chronSum: chronSum, av28: av28, av7: av7,
      ratio: method === 'ewma' ? ratioEw : ratio, ratioSimple: ratio, ratioEw: ratioEw,
      prevWeek: prevWeek, wow: wow, monotony: monotony, strain: strain, sessions: sessions, lastD: lastD,
      e7: e7, e28: e28
    };
  }
  function band(r) {
    if (r == null) return { id: 'na', label: 'مش محسوبة', cls: '', note: 'محتاج بيانات كفاية الأول.' };
    if (r < 0.8) return { id: 'low', label: 'أقل من المعتاد', cls: 'blu', note: 'الحمل أقل من المعتاد. ده مش أمان تلقائي: جابيت (٢٠١٦) ربط الحمل المنخفض المتكرر بخطر أعلى مش أقل.' };
    if (r < 1.3) return { id: 'ok', label: 'داخل نطاق الموديل ٠\u066B٨ لـ ١\u066B٣', cls: 'grn', note: 'ده النطاق اللي اقترحه موديل بلانش وجابيت (٢٠١٦). النطاق نفسه متنازع عليه، ومش حد إصابة معتمد.' };
    if (r < 1.5) return { id: 'high', label: 'أعلى من المعتاد', cls: 'gold', note: 'الأسبوع أعلى من متوسط الشهر. يستاهل تبص على مصدر الزيادة قبل ما تكررها.' };
    return { id: 'spike', label: 'قفزة حمل', cls: 'org', note: 'قفزة كبيرة فوق متوسط الشهر. ده اللي اتربط بالخطر في موديل جابيت، لكن الربط مش سببية.' };
  }
  /* سلسلة يومية للرسوم: آخر ٢٨ يوم */
  function series(p, ref) {
    var out = [];
    for (var i = 27; i >= 0; i--) {
      var d = addDays(ref, -i);
      var av = availDays(p, d, 28);
      var m = { d: d, daily: dayMap(p)[d] || 0, av: av };
      m.week = av >= 7 ? winLoad(dayMap(p), d, 7) : null;
      m.chron = av >= 14 ? (winLoad(dayMap(p), d, av) / av) * 7 : null;
      m.ratio = (m.chron > 0) ? m.week / m.chron : null;
      out.push(m);
    }
    return out;
  }

  /* ---------- رسوم SVG (من غير أي مكتبة) ---------- */
  var CW = 340, CH = 168, PT = 14, PB = 16, PL = 36, PR = 8;
  function sx(i, n) { return PL + (CW - PL - PR) * (n <= 1 ? 0 : i / (n - 1)); }
  function sy(v, max) { var h = CH - PT - PB; return PT + h - (max > 0 ? Math.min(1, v / max) * h : 0); }
  function frame(inner) {
    return '<svg class="lax-svg dg" viewBox="0 0 ' + CW + ' ' + CH + '" role="img" style="width:100%;height:auto;display:block">' +
      '<line x1="' + PL + '" y1="' + (CH - PB) + '" x2="' + (CW - PR) + '" y2="' + (CH - PB) + '" stroke="#E7DECF"/>' + inner + '</svg>';
  }
  function yGrid(max, step) {
    var s = '', v = step;
    while (v < max) { var y = sy(v, max); s += '<line x1="' + PL + '" y1="' + y + '" x2="' + (CW - PR) + '" y2="' + y + '" stroke="#F0E8DA" stroke-dasharray="3 4"/><text x="' + (PL - 4) + '" y="' + (y + 3) + '" font-size="9" fill="#8A8073" text-anchor="end" direction="ltr">' + ar(v) + '</text>'; v += step; }
    return s;
  }
  function xLabels(rows) {
    if (!rows.length) return '';
    var idx = [0, Math.floor(rows.length / 2), rows.length - 1], out = '';
    idx.forEach(function (i) {
      if (!rows[i]) return;
      var x = Math.min(CW - PR - 8, Math.max(PL + 8, sx(i, rows.length)));
      out += '<text x="' + x + '" y="' + (CH - 5) + '" font-size="9" fill="#8A8073" text-anchor="middle" direction="ltr">' + ar(Number(rows[i].d.split('-')[2])) + '</text>';
    });
    return out;
  }
  function rangeLine(rows) {
    if (!rows.length) return '';
    return '<div class="hint dg" style="margin-top:2px">من ' + arD(rows[0].d) + ' لـ ' + arD(rows[rows.length - 1].d) + '</div>';
  }
  function segs(rows, get, max) {
    var out = [], cur = [];
    rows.forEach(function (r, i) {
      var v = get(r);
      if (v == null) { if (cur.length > 1) out.push(cur.join(' ')); cur = []; return; }
      cur.push(sx(i, rows.length) + ',' + sy(v, max));
    });
    if (cur.length > 1) out.push(cur.join(' '));
    return out;
  }
  function chartDaily(p, ref) {
    var rows = series(p, ref), max = 0;
    rows.forEach(function (r) { max = Math.max(max, r.daily, r.week == null ? 0 : r.week / 7); });
    max = Math.max(1, max * 1.12);
    var bw = (CW - PL - PR) / rows.length * 0.62, bars = '', line = '';
    var acuteStart = rows.length - 7;
    bars += '<rect x="' + sx(acuteStart, rows.length) + '" y="' + PT + '" width="' + (CW - PR - sx(acuteStart, rows.length)) + '" height="' + (CH - PT - PB) + '" fill="#D9531E" opacity="0.05"/>';
    rows.forEach(function (r, i) {
      var y = sy(r.daily, max), h = (CH - PB) - y;
      if (r.daily > 0) bars += '<rect x="' + (sx(i, rows.length) - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + Math.max(1, h) + '" rx="2" fill="#D9531E" opacity="' + (i >= acuteStart ? 0.92 : 0.55) + '"/>';
    });
    line = segs(rows, function (r) { return r.week == null ? null : r.week / 7; }, max)
      .map(function (pts) { return '<polyline points="' + pts + '" fill="none" stroke="#1F6FB2" stroke-width="2"/>'; }).join('');
    return frame(yGrid(max, Math.max(50, Math.round(max / 4 / 50) * 50)) + bars + line + xLabels(rows)) +
      '<div class="lax-leg dg"><i style="background:#D9531E"></i>حمل اليوم <i style="background:#1F6FB2"></i>متوسط اليوم في آخر ٧ أيام <span class="lax-legsh"></span>آخر ٧ أيام</div>' + rangeLine(rows);
  }
  function chartAcuteChronic(p, ref) {
    var rows = series(p, ref), max = 0;
    rows.forEach(function (r) { max = Math.max(max, r.week || 0, r.chron || 0); });
    max = Math.max(1, max * 1.12);
    var a = segs(rows, function (r) { return r.week; }, max).map(function (pts) { return '<polyline points="' + pts + '" fill="none" stroke="#D9531E" stroke-width="2.4"/>'; }).join('');
    var c = segs(rows, function (r) { return r.chron; }, max).map(function (pts) { return '<polyline points="' + pts + '" fill="none" stroke="#178A4C" stroke-width="2.4" stroke-dasharray="5 4"/>'; }).join('');
    return frame(yGrid(max, Math.max(100, Math.round(max / 4 / 100) * 100)) + a + c + xLabels(rows)) +
      '<div class="lax-leg dg"><i style="background:#D9531E"></i>الحاد (٧ أيام) <i style="background:#178A4C"></i>المزمن (متوسط الأسبوع على ٢٨ يوم)</div>' + rangeLine(rows);
  }
  function chartRatio(p, ref) {
    var rows = series(p, ref), max = 2;
    var y13 = sy(1.3, max), y08 = sy(0.8, max), y15 = sy(1.5, max);
    var bandRect = '<rect x="' + PL + '" y="' + y13 + '" width="' + (CW - PL - PR) + '" height="' + (y08 - y13) + '" fill="#178A4C" opacity="0.08"/>';
    var refs = '<line x1="' + PL + '" y1="' + y08 + '" x2="' + (CW - PR) + '" y2="' + y08 + '" stroke="#178A4C" stroke-dasharray="3 3" opacity=".7"/>' +
      '<line x1="' + PL + '" y1="' + y13 + '" x2="' + (CW - PR) + '" y2="' + y13 + '" stroke="#178A4C" stroke-dasharray="3 3" opacity=".7"/>' +
      '<line x1="' + PL + '" y1="' + y15 + '" x2="' + (CW - PR) + '" y2="' + y15 + '" stroke="#C0392B" stroke-dasharray="4 3" opacity=".8"/>' +
      '<text x="' + (PL - 4) + '" y="' + (y15 + 3) + '" font-size="9" fill="#C0392B" text-anchor="end" direction="ltr">١٫٥</text>' +
      '<text x="' + (PL - 4) + '" y="' + (y13 + 3) + '" font-size="9" fill="#178A4C" text-anchor="end" direction="ltr">١٫٣</text>' +
      '<text x="' + (PL - 4) + '" y="' + (y08 + 3) + '" font-size="9" fill="#178A4C" text-anchor="end" direction="ltr">٠٫٨</text>';
    var segs = [], cur = [];
    rows.forEach(function (r, i) {
      if (r.ratio == null) { if (cur.length > 1) segs.push(cur.join(' ')); cur = []; return; }
      cur.push(sx(i, rows.length) + ',' + sy(Math.min(2.4, r.ratio), max));
    });
    if (cur.length > 1) segs.push(cur.join(' '));
    var lines = segs.map(function (s) { return '<polyline points="' + s + '" fill="none" stroke="#6D4FB8" stroke-width="2.4"/>'; }).join('');
    var dots = rows.map(function (r, i) {
      if (r.ratio == null) return '';
      return '<circle cx="' + sx(i, rows.length) + '" cy="' + sy(Math.min(2.4, r.ratio), max) + '" r="2.4" fill="#6D4FB8"/>';
    }).join('');
    return frame(bandRect + refs + lines + dots + xLabels(rows)) +
      '<div class="lax-leg dg"><i style="background:#6D4FB8"></i>النسبة يوم بيوم <span class="lax-legsh grn"></span>نطاق الموديل (٠\u066B٨ لـ ١\u066B٣) <span class="lax-legsh red"></span>خط ١\u066B٥</div>' + rangeLine(rows);
  }

  /* ---------- ستايل المحور (جوه نفس هوية v4) ---------- */
  var CSS = '.lax-kpis{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}' +
    '.lax-kpi{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}' +
    '.lax-kpi b{font-size:24px;display:block;line-height:1.3;unicode-bidi:isolate}' +
    '.lax-kpi b bdi,.lax-hint bdi,.lax-leg bdi{unicode-bidi:isolate;direction:ltr;display:inline-block}' +
    '.lax-kpi span{font-size:11.5px;color:var(--dim)}' +
    '.lax-svg{max-width:100%}' +
    '.lax-leg{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:11px;color:var(--dim);margin-top:6px}' +
    '.lax-leg i{width:10px;height:10px;border-radius:3px;display:inline-block}' +
    '.lax-legsh{width:14px;height:10px;border-radius:3px;background:rgba(217,83,30,.22);display:inline-block}' +
    '.lax-legsh.grn{background:rgba(23,138,76,.20)}.lax-legsh.red{background:rgba(192,57,43,.28)}' +
    '.lax-cite{font-size:10.5px;line-height:1.55;color:var(--dim2);margin-top:9px;border-top:1px dashed var(--line);padding-top:7px;text-align:left}' +
    '.lax-cn{color:var(--org2);font-weight:700}' +
    '.lax-srcnote{font-size:11.5px;margin-top:7px}' +
    '.lax-tbl{width:100%;border-collapse:collapse;font-size:12.5px}' +
    '.lax-tbl th,.lax-tbl td{padding:7px 5px;border-bottom:1px solid var(--line);text-align:right}' +
    '.lax-tbl th{color:var(--dim);font-weight:700;font-size:11px}' +
    '.lax-form{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}' +
    '.lax-form label{font-size:12px;color:var(--dim);display:block;margin-bottom:3px}' +
    '.lax-form input,.lax-form select{width:100%;background:var(--surface);border:1px solid var(--line2);border-radius:11px;padding:9px 10px;font-size:14px;color:var(--txt)}' +
    '.lax-range{width:100%;accent-color:#D9531E;height:28px}' +
    '.lax-rpe{display:flex;align-items:center;gap:8px;margin-top:2px}' +
    '.lax-rpe b{font-size:22px;min-width:36px;text-align:center;}' +
    '.lax-alert{border-right:4px solid var(--org);background:rgba(217,83,30,.07);border-radius:12px;padding:11px 13px;margin:10px 0}' +
    '.lax-alert.g{background:rgba(23,138,76,.08);border-color:var(--grn)}' +
    '.lax-alert.b{background:rgba(31,111,178,.07);border-color:var(--blu)}' +
    '.lax-alert.gold{background:rgba(169,116,26,.10);border-color:var(--gold)}' +
    '.lax-alert b{display:block;font-size:14px;margin-bottom:3px}' +
    '.lax-alert p{font-size:12.5px;color:var(--dim);margin:0;line-height:1.7}' +
    '.lax-wk{display:flex;align-items:center;gap:8px;font-size:12px;padding:5px 0;border-bottom:1px solid var(--line)}' +
    '.lax-wk .bar{height:8px;border-radius:4px;background:var(--org);opacity:.85}' +
    '.lax-tabs{display:flex;gap:6px;flex-wrap:wrap;overflow-x:auto;margin:10px 0 4px;scrollbar-width:none}' +
    '.lax-tab{flex:none;border:1px solid var(--line2);background:var(--surface);border-radius:20px;padding:7px 12px;font-size:12px;font-weight:700;color:var(--dim)}' +
    '.lax-tab.on{background:var(--org);border-color:var(--org);color:#fff}' +
    '.lax-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}';
  function injectCSS() {
    if (document.getElementById('lax-css')) return;
    var s = document.createElement('style'); s.id = 'lax-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* ---------- عناصر مشتركة ---------- */
  function back(h, t) { return '<button class="backbtn" onclick="go(\'' + h + '\')"><svg class="ico sm"><use href="#i-chev"/></svg>' + (t || 'رجوع') + '</button>'; }
  function playerBar(p, base) {
    if (S.players.length <= 1) return '';
    return '<div class="lax-tabs">' + S.players.map(function (x) {
      return '<button class="lax-tab' + (x.id === p.id ? ' on' : '') + '" onclick="LAX.pick(\'' + x.id + '\')">' + esc(x.name) + '</button>';
    }).join('') + '</div>';
  }
  function rpeWord(v) {
    return ['راحة', 'سهل جدًا', 'سهل', 'متوسط', 'متوسط+', 'شديد شوية', 'شديد', 'شديد جدًا', 'صعب جدًا', 'أقصى تقريبًا', 'أقصى جهد'][v] || '';
  }

  /* ---------- الصفحة الرئيسية للمحور ---------- */
  function vHub() {
    var p = sel(), m = metrics(p, today(), S.method), b = band(m.ratio);
    var h = '<h1>الحمل والتقسيم</h1>' +
      '<p class="mut">خمس أدوات بتشتغل مع بعض: تسجّل حمل الحصة، تشوف الحمل الحاد والمزمن، تعرف لو فيه قفزة، تبني خطة موسم، وتحفظ تاريخ كل لاعب. كل حاجة بتتحفظ على جهازك وبتشتغل من غير نت.</p>';
    h += '<div class="card glass"><div style="display:flex;align-items:center;gap:8px"><b style="flex:1;font-size:15px">' + esc(p.name) + '</b><span class="badge ' + b.cls + '">' + b.label + '</span></div>' +
      '<div class="lax-kpis">' +
      '<div class="lax-kpi"><b>' + nf(m.acute) + '</b><span>حمل آخر ٧ أيام (وحدة)</span></div>' +
      '<div class="lax-kpi"><b>' + nf(m.chronic) + '</b><span>المزمن — متوسط الأسبوع (وحدة)</span></div>' +
      '<div class="lax-kpi"><b>' + (m.ratio == null ? '—' : dec(m.ratio, 2)) + '</b><span>الحاد ÷ المزمن</span></div>' +
      '<div class="lax-kpi"><b>' + nf(m.sessions) + '</b><span>حصة في آخر ٢٨ يوم</span></div>' +
      '</div>' +
      '<p class="hint dg" style="margin-top:8px">' + (m.ratio == null ? '' : nf(m.acute) + ' ÷ ' + nf(m.chronic) + ' = ' + dec(m.ratio, 2) + ' — المزمن هنا متوسط أسبوعي، مش متوسط يومي.') + '</p>' +
      '<a class="btn block" href="#/load/acwr">افتح الحمل الحاد والمزمن</a></div>';
    h += '<div class="split" style="margin-top:14px">' +
      '<a class="tile" href="#/load/calc"><svg class="ico"><use href="#i-clock"/></svg><b>حاسبة حمل الجلسة</b><span>شدة × مدة = وحدة حمل</span></a>' +
      '<a class="tile" href="#/load/acwr"><svg class="ico"><use href="#i-chart"/></svg><b>الحاد والمزمن</b><span>النسبة والرسم والتنبيه</span></a>' +
      '<a class="tile" href="#/load/plan"><svg class="ico"><use href="#i-path"/></svg><b>خطة الموسم</b><span>فترات وأسابيع وأحمال</span></a>' +
      '<a class="tile" href="#/load/log"><svg class="ico"><use href="#i-user"/></svg><b>سجل اللاعبين</b><span>تاريخ حمل لكل لاعب</span></a>' +
      '<a class="tile" href="#/load/sci"><svg class="ico"><use href="#i-book"/></svg><b>النقد والحدود</b><span>المصادر واللي الأداة مش بتقوله</span></a>' +
      '<a class="tile" href="#/load/calc"><svg class="ico"><use href="#i-flame"/></svg><b>سجّل حصة</b><span>أسرع طريق للبيانات</span></a>' +
      '</div>';
    h += '<div class="card"><b style="font-size:14px">قبل ما تستخدم أي رقم هنا</b>' +
      '<p class="mut" style="font-size:12.5px;margin-top:6px">وحدة الحمل (AU) رقم نسبي للاعب واحد — بتقارن بيها أسابيع نفس اللاعب، مش بتقارنها بلاعب تاني ولا بحد منشور. النسبة (ACWR) مؤشر وصفي متنازع عليه، مش تشخيص ومش إنذار إصابة. أي ألم مستمر يروح لطبيب.</p>' +
      citeAr(['foster01', 'imp20', 'soligard16']) + '</div>';
    return h;
  }

  /* ---------- حاسبة حمل الجلسة ---------- */
  var C = { kind: 'حصة' };
  var KINDS = ['حصة', 'مباراة', 'جيم', 'استشفاء'];
  function vCalc() {
    var p = sel(), d = C.d || today(), min = C.min || 90, rpe = (C.rpe == null ? 6 : C.rpe);
    var h = back('#/load') + '<h1>حاسبة حمل الجلسة</h1>' +
      '<p class="mut">الحمل = شدة الجهد × المدة. الشدة من صفر لعشرة زي ما اللاعب حسّها، والمدة بالدقايق، والناتج بوحدة حمل (AU) بتتجمع على الأسبوع.</p>';
    h += playerBar(p);
    h += '<div class="card">';
    h += '<div class="lax-form"><div><label for="lax-d">التاريخ</label>' +
      '<div style="display:flex;gap:6px;align-items:center;position:relative"><input id="lax-d" type="text" style="text-align:center" value="' + dInput(d) + '" oninput="LAX.calcLive()" placeholder="١٥ ديسمبر ٢٠٢٦" aria-label="تاريخ الحصة">' +
      '<button type="button" class="btn ghost sm" aria-label="اختار من التقويم" onclick="LAX.pickDate()" style="padding:9px 10px;flex:none"><svg class="ico sm"><use href="#i-clock"/></svg></button>' +
      '<input id="lax-dp" type="date" value="' + d + '" onchange="LAX.datePicked(this.value)" aria-hidden="true" tabindex="-1" style="position:absolute;left:0;bottom:0;width:1px;height:1px;opacity:0;pointer-events:none"></div></div>' +
      '<div><label for="lax-kind">نوع الحصة</label><select id="lax-kind" onchange="LAX.calcLive()">' +
      KINDS.map(function (k) { return '<option' + (k === C.kind ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></div></div>';
    h += '<label for="lax-min" style="font-size:12px;color:var(--dim);display:block;margin:10px 0 3px">المدة (دقيقة)</label>' +
      '<input id="lax-min" type="text" inputmode="numeric" value="' + ar(min) + '" oninput="LAX.calcLive()" aria-label="مدة الحصة بالدقايق" style="width:100%;background:var(--surface);border:1px solid var(--line2);border-radius:11px;padding:9px 10px;font-size:16px;text-align:center">' +
      '<div class="chips" style="margin-top:6px">' + [45, 60, 75, 90, 105, 120].map(function (n) {
        return '<button class="chip' + (n === min ? ' on' : '') + '" onclick="LAX.setMin(' + n + ')">' + ar(n) + '</button>';
      }).join('') + '</div>';
    h += '<label style="font-size:12px;color:var(--dim);display:block;margin:12px 0 2px">شدة الجهد (RPE) — «الحصة كانت عاملة إيه؟»</label>' +
      '<div class="lax-rpe"><input class="lax-range" id="lax-rpe" type="range" min="0" max="10" step="1" value="' + rpe + '" oninput="LAX.rpeMove(this.value)">' +
      '<b id="lax-rpe-val">' + ar(rpe) + '</b></div>' +
      '<div class="hint" id="lax-rpe-lbl">' + rpeWord(rpe) + '</div>';
    h += '<div id="lax-live" style="margin-top:12px"></div>';
    h += '<button class="btn block" onclick="LAX.addSession()" style="margin-top:10px"><svg class="ico sm"><use href="#i-check"/></svg> أضف الحصة للسجل</button>';
    h += '</div>';
    h += '<div class="card"><b style="font-size:14px">تلات حاجات بتخلي الرقم معنى</b><ul class="mut" style="font-size:12.5px;margin-top:6px;padding-right:18px">' +
      '<li>اسأل بعد الحصة بنص ساعة تقريبًا: «الحصة كلها كانت عاملة إيه؟» — متوسط الإحساس، مش أشد لحظة.</li>' +
      '<li>الشدة بتتقال من اللاعب نفسه. لو لسه متعوّدش على السلّم، أول أسبوعين رقمه تقريبي (هدّاد وزملاؤه ٢٠١٧).</li>' +
      '<li>نفس الرقم على لاعبين مختلفين مش معناه نفس الحمل الفعلي — الوحدة بتقارن بيها نفس اللاعب مع نفسه.</li></ul>' +
      citeAr(['foster01', 'imp04', 'haddad17']) + cite(['foster01', 'imp04', 'haddad17']) + '</div>';
    h += lastSessionsCard(p);
    return h;
  }
  function lastSessionsCard(p) {
    var list = (p.sessions || []).slice().sort(function (a, b) { return a.d < b.d ? 1 : -1; }).slice(0, 8);
    var h = '<h2><svg class="ico"><use href="#i-clock"/></svg>آخر الحصص</h2>';
    if (!list.length) return h + '<p class="card mut">لسه مفيش حصص مسجّلة. أول حصة تسجّلها هي اللي الرسم كله هيتبني عليها.</p>';
    h += '<table class="lax-tbl"><tr><th>التاريخ</th><th>النوع</th><th>دقيقة</th><th>RPE</th><th>الحمل</th><th></th></tr>' +
      list.map(function (s) {
        return '<tr><td>' + arD(s.d) + '</td><td>' + esc(s.kind || 'حصة') + '</td><td>' + ar(s.min) + '</td><td>' + ar(s.rpe) + '</td><td><b>' + ar(load(s)) + '</b></td>' +
          '<td><button onclick="LAX.delSession(\'' + p.id + '\',\'' + s.id + '\')" aria-label="امسح" style="color:var(--red);font-size:16px">×</button></td></tr>';
      }).join('') + '</table>';
    return h;
  }
  function calcPreview() {
    var p = sel(), el = $('lax-live'); if (!el) return;
    var min = numOf($('lax-min') ? $('lax-min').value : 0);
    var rpe = +($('lax-rpe') ? $('lax-rpe').value : 0) || 0;
    var d = toISO($('lax-d') ? $('lax-d').value : '') || today();
    var kind = ($('lax-kind') ? $('lax-kind').value : 'حصة');
    var L = Math.round(min * rpe);
    var q = { id: p.id, name: p.name, pos: p.pos, sessions: (p.sessions || []).concat([{ id: 'tmp', d: d, min: min, rpe: rpe, kind: kind }]) };
    var after = metrics(q, d, S.method), before = metrics(p, d, S.method);
    var bb = band(after.ratio);
    var warn = '';
    if (min > 0 && after.ratio != null && after.ratio >= 1.5) warn = '<div class="lax-alert"><b>بعد الحصة دي النسبة تبقى ' + dec(after.ratio, 2) + ' — قفزة فوق ١\u066B٥</b><p>ده مش منع، بس يستاهل تسأل: الزيادة دي مبررة ولا ممكن تتوزع على أكتر من يوم؟ العتبات من موديل جابيت، ومتنازع عليها (إمبيليزيري وزملاؤه ٢٠٢٠).</p></div>';
    else if (min > 0 && after.wow != null && after.wow >= 0.25) warn = '<div class="lax-alert gold"><b>الأسبوع أعلى من اللي قبله بـ' + ar(Math.round(after.wow * 100)) + '٪</b><p>مفيش رقم «آمن» معتمد للزيادة الأسبوعية. اللي بيهم إنك تعرف مصدر الزيادة وتقدر تشرحه.</p></div>';
    el.innerHTML = '<div class="lax-kpis">' +
      '<div class="lax-kpi"><b>' + nf(L) + '</b><span>حمل الحصة (AU)</span></div>' +
      '<div class="lax-kpi"><b>' + nf(after.acute) + '</b><span>الأسبوع بعد الإضافة (كان ' + nf(before.acute) + ')</span></div>' +
      '<div class="lax-kpi"><b>' + (after.ratio == null ? '—' : dec(after.ratio, 2)) + '</b><span>النسبة بعد الإضافة</span></div>' +
      '<div class="lax-kpi"><b style="font-size:13px;padding-top:4px">' + bandShort(after.ratio) + '</b><span>' + (after.ratio == null ? 'محتاج بيانات أكتر' : 'حالة الحمل بعد الإضافة') + '</span></div>' +
      '</div>' + warn +
      '<p class="hint dg" style="margin-top:6px">الحساب: ' + ar(min) + ' دقيقة × جهد ' + ar(rpe) + ' = ' + nf(L) + ' وحدة.' +
      (after.ratio == null ? '' : ' · النسبة: ' + nf(after.acute) + ' ÷ ' + nf(after.chronic) + ' = ' + dec(after.ratio, 2) + ' (المزمن اتغيّر من ' + nf(before.chronic) + ' لـ ' + nf(after.chronic) + ' لأن الحصة بتدخل حساب الشهر كمان)') + '</p>';
    if (window.arabize) try { arabize(el); } catch (e) { }
  }

  /* ---------- الحمل الحاد والمزمن ---------- */
  function bandShort(r) {
    if (r == null) return '—';
    if (r < 0.8) return 'أقل من المعتاد';
    if (r < 1.3) return 'داخل النطاق';
    if (r < 1.5) return 'أعلى من المعتاد';
    return 'قفزة حمل';
  }
  function alerts(m) {
    var out = [];
    if (!m.sessions) { out.push({ cls: 'b', t: 'مفيش بيانات في آخر ٢٨ يوم', p: 'سجّل حصص من صفحة الحاسبة الأول. من غير بيانات مفيش حمل حاد ولا مزمن.' }); return out; }
    if (m.av28 < 14) out.push({ cls: 'b', t: 'التاريخ اللي وراك قصير', p: 'المزمن محسوب على ' + ar(m.av28) + ' يوم بس. النسبة قبل ١٤ يوم مش بتتحسب هنا، لأن مفيش شهر كامل تقارن بيه.' });
    if (m.ratio != null) {
      if (m.ratio >= 1.5) out.push({ cls: '', t: 'قفزة حمل — النسبة ' + dec(m.ratio, 2), p: 'الأسبوع أعلى من متوسط الشهر بنسبة كبيرة. في موديل جابيت القفزة دي مرتبطة بخطر أعلى (عينة كريكيت ورجبي)، والمراجعات المنهجية لقت النتائج غير متسقة. القرار: شوف الحصة اللي عملت القفزة قبل ما تضيف زيها.' });
      else if (m.ratio >= 1.3) out.push({ cls: 'gold', t: 'أعلى من المعتاد — النسبة ' + dec(m.ratio, 2), p: 'فوق النطاق اللي الموديل سماه الأقل خطورة، وتحت خط القفزة. مش إنذار، بس رقم يستاهل تفسير.' });
      else if (m.ratio < 0.8) out.push({ cls: 'b', t: 'أقل من المعتاد — النسبة ' + dec(m.ratio, 2), p: 'الحمل نازل. جابيت (٢٠١٦) لاحظ إن الحمل المنخفض المتكرر بيرتبط بخطر أعلى مش أقل، لأن اللياقة نفسها بتحمي.' });
      else out.push({ cls: 'g', t: 'داخل نطاق الموديل ٠\u066B٨ لـ ١\u066B٣', p: 'ده النطاق اللي اقترحه بلانش وجابيت (٢٠١٦). النطاق نفسه منقود: مش مشتق من بيانات إصابة، والمراجعات لقت الدليل غير متسق.' });
    }
    if (m.wow != null && m.wow >= 0.25) out.push({ cls: 'gold', t: 'زيادة أسبوعية ' + ar(Math.round(m.wow * 100)) + '٪', p: 'الأسبوع أعلى من اللي قبله. مفيش نسبة زيادة معتمدة علميًا؛ اللي بيهم إن الزيادة تكون متفسرة ومتوزعة.' });
    if (m.monotony != null && m.monotony >= 2) out.push({ cls: 'gold', t: 'رتابة عالية (' + dec(m.monotony, 1) + ')', p: 'أحمال الأيام متقاربة جدًا من غير تذبذب. فوستر (١٩٩٨) اقترح إن الرتابة العالية مع إجهاد عالي مرتبطة بعلامات إجهاد مزمن — ده اقتراح تفسيري، مش قانون.' });
    return out;
  }
  function vAcwr() {
    var p = sel(), ref = today(), m = metrics(p, ref, S.method), b = band(m.ratio);
    var h = back('#/load') + '<h1>الحمل الحاد والمزمن</h1>' +
      '<p class="mut">الحاد = مجموع حمل آخر ٧ أيام. المزمن = متوسط الأسبوع على آخر ٢٨ يوم. النسبة بينهم هي ACWR. الرقم ده <b>وصفي ومتنازع عليه</b> — اقرا الحدود قبل ما تعتمد عليه.</p>';
    h += playerBar(p);
    h += '<div class="lax-tabs">' +
      '<button class="lax-tab' + (S.method === 'simple' ? ' on' : '') + '" onclick="LAX.method(\'simple\')">نافذة ثابتة (المتعارف عليه)</button>' +
      '<button class="lax-tab' + (S.method === 'ewma' ? ' on' : '') + '" onclick="LAX.method(\'ewma\')">متوسط متحرك أسي EWMA</button></div>';
    h += '<div class="card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="flex:1;font-size:15px">' + esc(p.name) + ' · ' + arD(ref) + '</b><span class="badge ' + b.cls + '">' + b.label + '</span></div>' +
      '<div class="lax-kpis">' +
      '<div class="lax-kpi"><b>' + nf(m.acute) + '</b><span>حاد — مجموع ٧ أيام (وحدة)</span></div>' +
      '<div class="lax-kpi"><b>' + nf(m.chronic) + '</b><span>مزمن — متوسط الأسبوع على ' + ar(m.av28) + ' يوم (وحدة)</span></div>' +
      '<div class="lax-kpi"><b>' + (m.ratio == null ? '—' : dec(m.ratio, 2)) + '</b><span>النسبة الحاد ÷ المزمن</span></div>' +
      '<div class="lax-kpi"><b>' + nf(m.sessions) + '</b><span>حصة في آخر ٢٨ يوم</span></div>' +
      '</div>' +
      '<p class="hint dg" style="margin-top:8px">' + (m.ratio == null ? '' : nf(m.acute) + ' ÷ ' + nf(m.chronic) + ' = ' + dec(m.ratio, 2)) + '</p>' +
      '<p class="hint" style="margin-top:8px">الطريقة: ' + (S.method === 'ewma' ? 'المتوسط المتحرك الأسي (ويليامز وزملاؤه ٢٠١٧) — بيوزن الأيام القريبة أكتر.' : 'نافذة ٧ أيام على ٢٨ يوم (الطريقة الأشهر في الأدبيات) — كل يوم في الشهر ليه نفس الوزن.') + '</p>' +
      '<p class="hint">' + b.note + '</p></div>';
    var al = alerts(m);
    if (al.length) h += '<h2><svg class="ico"><use href="#i-flame"/></svg>التنبيه</h2>' + al.map(function (a) {
      return '<div class="lax-alert ' + a.cls + '"><b>' + a.t + '</b><p>' + a.p + '</p></div>';
    }).join('');
    h += '<h2><svg class="ico"><use href="#i-chart"/></svg>حمل كل يوم — آخر ٢٨ يوم</h2><div class="card">' + chartDaily(p, ref) + '</div>';
    h += '<h2><svg class="ico"><use href="#i-chart"/></svg>الحاد مقابل المزمن</h2><div class="card">' + chartAcuteChronic(p, ref) +
      '<p class="hint" style="margin-top:6px">الخطين بنفس الوحدة (وحدة حمل في الأسبوع). لما الأحمر يعلو فوق الأخضر بفرق كبير، ده اللي بيتقال عليه قفزة.</p></div>';
    h += '<h2><svg class="ico"><use href="#i-chart"/></svg>النسبة يوم بيوم</h2><div class="card">' + chartRatio(p, ref) +
      '<p class="hint" style="margin-top:6px">كل نقطة بتحسب النسبة في يومها من الـ٢٨ يوم اللي قبله. الأيام اللي مفيش لها شهر كامل بتتساب من غير نقطة.</p>' +
      citeAr(['blanch16', 'williams17']) + cite(['blanch16', 'williams17']) + '</div>';
    h += '<h2><svg class="ico"><use href="#i-target"/></svg>الرتابة والإجهاد</h2><div class="card"><div class="lax-kpis">' +
      '<div class="lax-kpi"><b>' + (m.monotony == null ? '—' : dec(m.monotony, 1)) + '</b><span>الرتابة (فوستر)</span></div>' +
      '<div class="lax-kpi"><b>' + (m.strain == null ? '—' : nf(m.strain)) + '</b><span>الإجهاد = الحمل × الرتابة</span></div></div>' +
      '<p class="mut" style="font-size:12.5px;margin-top:8px">الرتابة = متوسط الحمل اليومي ÷ الانحراف المعياري للأسبوع. لما كل يوم شبيه بالتاني الرقم بيعلى. فوستر (١٩٩٨) اقترح الرقمين دول كعلامة على حمل متكرر من غير تذبذب — اقترحهم كملاحظة، مش كحد.</p>' +
      citeAr(['foster98']) + cite(['foster98']) + '</div>';
    h += critiqueCard();
    h += limitsCard();
    return h;
  }
  function critiqueCard() {
    return '<h2><svg class="ico"><use href="#i-book"/></svg>النقد اللي لازم تقراه</h2><div class="card">' +
      '<p class="mut" style="font-size:13px">ACWR مش قانون. دي قائمة النقد الأساسي عليه، وكل نقطة معاها مصدرها:</p>' +
      '<ul class="mut" style="font-size:12.5px;padding-right:18px;line-height:1.9">' +
      '<li><b>الحاد جزء من المزمن.</b> الرقمين مش مستقلين، والارتباط الناتج عن النسبة مضلل رياضيًا <span class="dg">[14]</span>.</li>' +
      '<li><b>مفيش تقدير سببي.</b> مفيش دراسة قدّرت تأثير سببي؛ تغيير النسبة عشان تقلل الإصابات يفضل تخمين <span class="dg">[12]</span>.</li>' +
      '<li><b>دعوة لإسقاطه.</b> فيه ورقة ٢٠٢١ عنوانها «وقت إسقاط ACWR والنظرية اللي وراه» <span class="dg">[13]</span>.</li>' +
      '<li><b>النطاق ٠\u066B٨ لـ ١\u066B٣ من الموديل.</b> اقترحه بلانش وجابيت من دراسات على كريكيت ورجبي ودوري أسترالي، ومش مشتق من بيانات إصابة <span class="dg">[9]</span>.</li>' +
      '<li><b>المراجعات المنهجية مش متسقة.</b> مش كل الدراسات لقت نفس الاتجاه <span class="dg">[16][17]</span>.</li>' +
      '<li><b>عينات معينة.</b> أشهر نتائج القفزة جاية من رماة كريكيت سريعين <span class="dg">[10]</span> وشباب نخبة في كرة القدم <span class="dg">[11]</span> — النتيجة على عينة مش قاعدة لكل اللاعبين.</li>' +
      '<li><b>طريقة الحساب بتغيّر الرقم.</b> النافذة الثابتة وEWMA بيدّوا أرقام مختلفة لنفس البيانات <span class="dg">[15]</span>، والاتنين فيهم نفس مشكلة النسبة.</li>' +
      '<li><b>اللي بيفضل مفيد:</b> إنك تشوف الحمل بترتيب زمني، وتعرف من أني حصة جت القفزة، وتستخدم الرقم في حوار مع اللاعب — مش كقرار آلي <span class="dg">[6][7]</span>.</li>' +
      '</ul>' + cite(['lolli19', 'imp20', 'imp21', 'blanch16', 'maupin20', 'wang20', 'hulin16', 'bowen17', 'williams17', 'bourdon17', 'soligard16']) + '</div>';
  }
  function limitsCard() {
    return '<h2><svg class="ico"><use href="#i-lock"/></svg>حدود الأداة</h2><div class="card"><ul class="mut" style="font-size:12.5px;padding-right:18px;line-height:1.9">' +
      '<li>الأداة مش بتشخّص إصابة ولا بتقول إن اللاعب في خطر. بتوصف حمل.</li>' +
      '<li>الحمل بوحدة نسبية (AU). مفيش مقارنة بين لاعبين، ومفيش «رقم مثالي» منشور.</li>' +
      '<li>أول ٤ أسابيع عند أي لاعب جديد: المزمن ناقص، فالنسبة مش معناها حاجة. الأداة بتقول كده بدل ما تطلع رقم.</li>' +
      '<li>الحمل الخارجي (مسافة، سرعة، عدد قفزات) مش داخل هنا. لو متاح، ضيفه كمصدر تاني للمتابعة.</li>' +
      '<li>أي ألم أو علامة إجهاد مستمرة: طبيب، مش تعديل رقم.</li></ul>' +
      citeAr(['bourdon17', 'soligard16']) + '</div>';
  }

  /* ---------- خطة الموسم ---------- */
  function planDefaults() {
    var p = sel(), m = metrics(p, today(), S.method);
    var base = Math.max(300, Math.round((m.chronic || 0) / 50) * 50 || 600);
    return { start: today(), weeks: 20, prep: 6, comp: 12, trans: 2, perWeek: 4, base: base, model: 'classic' };
  }
  function buildWeeks(cfg) {
    var out = [], total = cfg.weeks, prep = Math.min(cfg.prep, total), comp = Math.min(cfg.comp, total - prep), trans = Math.max(0, total - prep - comp);
    for (var i = 1; i <= total; i++) {
      var phase, focus, target;
      if (i <= prep) {
        phase = 'إعداد';
        focus = i <= Math.ceil(prep / 2) ? 'قاعدة عامة وحجم' : 'شدة خاصة باللعبة';
        var ramp = 0.70 + 0.30 * ((i - 1) / Math.max(1, prep - 1));
        target = cfg.base * ramp;
      } else if (i <= prep + comp) {
        phase = 'منافسة';
        focus = 'مباريات + صيانة اللياقة';
        var w = i - prep;
        target = cfg.base * (w % 2 === 0 ? 1.02 : 0.94);
      } else {
        phase = 'انتقال';
        focus = 'استشفاء وإعادة بناء';
        target = cfg.base * (i === prep + comp + 1 ? 0.55 : 0.42);
      }
      if (i % 4 === 0 && phase !== 'انتقال') { target = target * 0.78; focus = 'أسبوع تخفيف (deload) — ' + focus; }
      out.push({
        i: i, phase: phase, focus: focus, target: Math.round(target / 10) * 10,
        start: addDays(cfg.start, (i - 1) * 7), end: addDays(cfg.start, (i - 1) * 7 + 6)
      });
    }
    for (var j = 0; j < out.length; j++) {
      var prev = j ? out[j - 1].target : out[0].target;
      out[j].delta = prev > 0 ? (out[j].target - prev) / prev : 0;
    }
    return out;
  }
  function phaseColor(ph) { return ph === 'إعداد' ? '#1F6FB2' : (ph === 'منافسة' ? '#D9531E' : '#178A4C'); }
  function vPlan() {
    var cfg = S.plan || planDefaults();
    var weeks = buildWeeks(cfg), maxT = Math.max.apply(null, weeks.map(function (w) { return w.target; }).concat([1]));
    var h = back('#/load') + '<h1>خطة الموسم والتقسيم</h1>' +
      '<p class="mut">الخطة بتقسّم الموسم لفترات، وكل أسبوع له حمل مستهدف بوحدة الحمل اللي بتسجّلها. الأرقام هنا <b>أهداف تخطيط</b> مش قياسات، والافتراضات مكتوبة في آخر الصفحة.</p>';
    h += '<div class="card"><div class="lax-form">' +
      '<div><label>بداية الموسم</label><input type="text" style="text-align:center" value="' + dInput(cfg.start) + '" onchange="LAX.planSet(\'start\',this.value)" aria-label="بداية الموسم" placeholder="١٥ ديسمبر ٢٠٢٦"></div>' +
      '<div><label>عدد الأسابيع</label><input type="text" inputmode="numeric" style="text-align:center" value="' + ar(cfg.weeks) + '" oninput="LAX.planSet(\'weeks\',this.value)" aria-label="عدد الأسابيع"></div>' +
      '<div><label>أسابيع الإعداد</label><input type="text" inputmode="numeric" style="text-align:center" value="' + ar(cfg.prep) + '" oninput="LAX.planSet(\'prep\',this.value)" aria-label="أسابيع الإعداد"></div>' +
      '<div><label>أسابيع المنافسة</label><input type="text" inputmode="numeric" style="text-align:center" value="' + ar(cfg.comp) + '" oninput="LAX.planSet(\'comp\',this.value)" aria-label="أسابيع المنافسة"></div>' +
      '<div><label>حمل الأسبوع الأساسي (AU)</label><input type="text" inputmode="numeric" style="text-align:center" value="' + ar(cfg.base) + '" oninput="LAX.planSet(\'base\',this.value)" aria-label="حمل الأسبوع الأساسي (AU)"></div>' +
      '<div><label>حصص في الأسبوع</label><input type="text" inputmode="numeric" style="text-align:center" value="' + ar(cfg.perWeek) + '" oninput="LAX.planSet(\'perWeek\',this.value)" aria-label="حصص في الأسبوع"></div>' +
      '</div>' +
      '<div class="btnrow"><button class="btn" onclick="LAX.buildPlan()"><svg class="ico sm"><use href="#i-check"/></svg> ابنِ الخطة واحفظها</button>' +
      '<button class="btn ghost" onclick="LAX.resetPlan()">استخدم بيانات اللاعب</button></div>' +
      '<p class="hint">بعد أي تعديل في الخانات اضغط «ابنِ الخطة واحفظها» عشان الجدول يتحدّث. حمل الأسبوع الأساسي = اللي بيتبني عليه الموسم. لو عندك حمل مزمن مسجّل، الزرار التاني بياخده من بيانات اللاعب.</p></div>';
    h += '<h2><svg class="ico"><use href="#i-chart"/></svg>أحمال الأسابيع المستهدفة</h2><div class="card">' +
      weeks.map(function (w) {
        var pct = Math.round(w.target / maxT * 100);
        return '<div class="lax-wk"><span style="width:34px;color:var(--dim)">' + ar(w.i) + '</span>' +
          '<span style="flex:1;min-width:0"><b style="font-size:12.5px">' + esc(w.phase) + '</b>' +
          '<span class="hint" style="display:block;font-size:10.5px">' + esc(w.focus) + '</span>' +
          '<span style="display:block;height:8px;border-radius:4px;background:#EDE4D5;margin-top:3px"><i style="display:block;height:8px;border-radius:4px;width:' + pct + '%;background:' + phaseColor(w.phase) + '"></i></span></span>' +
          '<span style="width:66px;text-align:left"><b class="dg" style="">' + nf(w.target) + '</b>' +
          '<span class="hint" style="display:block;font-size:10px">' + (w.delta >= 0 ? 'زيادة ' : 'نقص ') + ar(Math.abs(Math.round(w.delta * 100))) + '٪</span></span></div>';
      }).join('') + '</div>';
    h += '<h2><svg class="ico"><use href="#i-path"/></svg>أسابيع الموسم بالتاريخ</h2><div class="card" style="overflow-x:auto"><table class="lax-tbl"><tr><th>أسبوع</th><th>الأيام</th><th>الفترة</th><th>الهدف</th></tr>' +
      weeks.map(function (w) {
        return '<tr><td>' + ar(w.i) + '</td><td colspan="2">' + arRange(w.start, w.end) + '</td><td><span class="badge" style="border-color:' + phaseColor(w.phase) + '55;background:' + phaseColor(w.phase) + '14;color:' + phaseColor(w.phase) + '">' + esc(w.phase) + '</span></td><td><b class="dg">' + nf(w.target) + '</b></td></tr>';
      }).join('') + '</table></div>';
    h += '<div class="card"><b style="font-size:14px">الافتراضات (تخطيط، مش نتائج دراسة)</b>' +
      '<ul class="mut" style="font-size:12.5px;padding-right:18px;line-height:1.9;margin-top:6px">' +
      '<li>الإعداد بيطلع من ٧٠٪ لـ١٠٠٪ من الحمل الأساسي على طول أسابيع الإعداد. النسبة دي اختيار تخطيطي، مش رقم منشور.</li>' +
      '<li>كل أسبوع رابع بيخف لـ٧٨٪ — تقليد شائع في التخطيط، والدليل عليه محدود ومتنازع عليه.</li>' +
      '<li>المنافسة بتذبذب حول ١٠٠٪ (±٦–٨٪) عشان المباريات نفسها بتعمل تذبذب طبيعي.</li>' +
      '<li>الانتقال بينزل لـ٥٥٪ ثم ٤٢٪ — راحة نسبية، مش توقف كامل.</li>' +
      '<li>الهدف بالوحدة اللي بتسجّلها. لو اللاعب سجّل أقل أو أكتر، ده اللي بيتقاس في صفحة الحمل، والخطة تتعدّل على أساسه.</li></ul>' +
      citeAr(['issurin10', 'turner11', 'soligard16']) + cite(['issurin10', 'turner11', 'soligard16']) + '</div>';
    return h;
  }

  /* ---------- سجل اللاعبين ---------- */
  function vLog() {
    var h = back('#/load') + '<h1>سجل اللاعبين</h1>' +
      '<p class="mut">كل لاعب له تاريخ حمل مستقل. البيانات بتتحفظ على الجهاز وبتفضل موجودة بعد ما تقفل التطبيق، وبتشتغل من غير نت.</p>';
    if (!S.players.length) h += '<p class="card mut">مفيش لاعبين. ضيف أول واحد.</p>';
    h += S.players.map(function (p) {
      var m = metrics(p, today(), S.method), b = band(m.ratio);
      return '<a class="row" href="#/load/player/' + p.id + '"><span class="n"><span class="t">' + esc(p.name) + '</span>' +
        '<span class="s">' + ar((p.sessions || []).length) + ' حصة مسجّلة · الأسبوع ' + ar(m.acute) + ' وحدة' + (p.pos ? ' · ' + esc(p.pos) : '') + '</span></span>' +
        '<span class="badge ' + b.cls + '">' + (m.ratio == null ? '—' : dec(m.ratio, 2)) + '</span></a>';
    }).join('');
    h += '<h2><svg class="ico"><use href="#i-user"/></svg>ضيف لاعب</h2><div class="card">' +
      '<div class="lax-form"><div><label>الاسم</label><input id="lax-pname" type="text" placeholder="اسم اللاعب"></div>' +
      '<div><label>المركز (اختياري)</label><input id="lax-ppos" type="text" placeholder="مثال: جناح"></div></div>' +
      '<button class="btn block" onclick="LAX.addPlayer()" style="margin-top:8px">ضيف</button></div>';
    h += '<h2><svg class="ico"><use href="#i-lock"/></svg>النسخ والاسترجاع</h2><div class="card">' +
      '<p class="mut" style="font-size:12.5px">البيانات ملك جهازك. خد نسخة قبل أي تحديث للتطبيق.</p>' +
      '<div class="btnrow"><button class="btn ghost sm" onclick="LAX.exportJSON()">صدّر JSON</button>' +
      '<button class="btn ghost sm" onclick="LAX.exportCSV()">صدّر CSV</button>' +
      '<label class="btn ghost sm" style="cursor:pointer">استورد JSON<input type="file" accept="application/json,.json" onchange="LAX.importFile(this)" style="display:none"></label>' +
      '<button class="btn ghost sm" onclick="LAX.clearAll()" style="color:var(--red)">امسح كل البيانات</button></div></div>';
    h += '<p class="hint" style="margin-top:12px">ملاحظة: لو بتدرب أطفال، خزّن الأسماء بالطريقة اللي مدرستك أو أكاديميتك بتسمح بيها، ومتحطّش بيانات شخصية زيادة عن اللي محتاجه.</p>';
    return h;
  }
  function vPlayer(id) {
    var p = P(id); if (!p) return back('#/load/log') + '<h1>اللاعب مش موجود</h1>';
    var m = metrics(p, today(), S.method), b = band(m.ratio);
    var list = (p.sessions || []).slice().sort(function (a, b2) { return a.d < b2.d ? 1 : -1; });
    var h = back('#/load/log', 'السجل') + '<h1>' + esc(p.name) + '</h1>' +
      '<p class="mut">' + (p.pos ? esc(p.pos) + ' · ' : '') + ar(list.length) + ' حصة مسجّلة' + (m.lastD ? ' · آخر حصة ' + arD(m.lastD) : '') + '</p>';
    h += '<div class="card"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><b style="flex:1">آخر ٢٨ يوم</b><span class="badge ' + b.cls + '">' + b.label + '</span></div>' +
      '<div class="lax-kpis"><div class="lax-kpi"><b>' + nf(m.acute) + '</b><span>حاد — ٧ أيام</span></div>' +
      '<div class="lax-kpi"><b>' + nf(m.chronic) + '</b><span>مزمن — متوسط الأسبوع</span></div>' +
      '<div class="lax-kpi"><b>' + (m.ratio == null ? '—' : dec(m.ratio, 2)) + '</b><span>النسبة</span></div>' +
      '<div class="lax-kpi"><b>' + ar(m.sessions) + '</b><span>حصة في ٢٨ يوم</span></div></div>' +
      '<div class="btnrow"><a class="btn sm" href="#/load/calc" onclick="LAX.pick(\'' + p.id + '\')">سجّل حصة</a>' +
      '<a class="btn ghost sm" href="#/load/acwr" onclick="LAX.pick(\'' + p.id + '\')">الرسم الكامل</a></div></div>';
    h += '<h2><svg class="ico"><use href="#i-clock"/></svg>كل الحصص</h2>';
    if (!list.length) h += '<p class="card mut">مفيش حصص.</p>';
    else h += '<div class="card" style="overflow-x:auto"><table class="lax-tbl"><tr><th>التاريخ</th><th>النوع</th><th>دقيقة</th><th>RPE</th><th>الحمل</th><th></th></tr>' +
      list.map(function (s) {
        return '<tr><td>' + arD(s.d) + '</td><td>' + esc(s.kind || 'حصة') + '</td><td>' + ar(s.min) + '</td><td>' + ar(s.rpe) + '</td><td><b>' + ar(load(s)) + '</b></td>' +
          '<td><button onclick="LAX.delSession(\'' + p.id + '\',\'' + s.id + '\')" aria-label="امسح" style="color:var(--red);font-size:16px">×</button></td></tr>';
      }).join('') + '</table></div>';
    h += '<div class="card"><div class="btnrow"><button class="btn ghost sm" onclick="LAX.renamePlayer(\'' + p.id + '\')">غيّر الاسم</button>' +
      '<button class="btn ghost sm" style="color:var(--red)" onclick="LAX.delPlayer(\'' + p.id + '\')">امسح اللاعب</button></div></div>';
    return h;
  }

  /* ---------- صفحة المصادر والحدود ---------- */
  function vSci() {
    var h = back('#/load') + '<h1>المصادر والحدود</h1>' +
      '<p class="mut">كل رقم في المحور ده راجع لمصدر مكتوب. القايمة دي هي اللي اتبنى عليها الحساب والنصوص، والـDOI مكتوب عشان تقدر تفتح الورقة بنفسك.</p>';
    h += '<div class="card"><b style="font-size:14px">اللي الأداة بتعمله</b><ul class="mut" style="font-size:12.5px;padding-right:18px;line-height:1.9;margin-top:6px">' +
      '<li>بتحوّل حصة (شدة × مدة) لوحدة حمل قابلة للجمع على الأسبوع.</li>' +
      '<li>بتحسب حمل ٧ أيام وحمل ٢٨ يوم، والنسبة بينهم بطريقتين.</li>' +
      '<li>بتنبّه على القفزات والزيادة الأسبوعية والرتابة، وبتقول مصدر كل عتبة.</li>' +
      '<li>بتبني خطة موسم بأهداف أسبوعية، وبتخزّن تاريخ كل لاعب على الجهاز.</li></ul></div>';
    h += '<div class="card"><b style="font-size:14px">اللي الأداة مش بتعمله</b><ul class="mut" style="font-size:12.5px;padding-right:18px;line-height:1.9;margin-top:6px">' +
      '<li>مش بتتنبأ بإصابة، ومش بتقول «اللاعب في خطر».</li>' +
      '<li>مش بتقارن لاعب بلاعب، ومفيش فيها «رقم مثالي» للكل.</li>' +
      '<li>مش بتغني عن الطبيب ولا عن قياس الحمل الخارجي (GPS، عدد القفزات).</li>' +
      '<li>مش بتقدم النسبة كقانون — بتقدمها كمؤشر ليه نقد منشور، والنقد مكتوب في صفحة الحمل.</li></ul></div>';
    h += '<h2><svg class="ico"><use href="#i-book"/></svg>المصادر (' + ar(SRC.length) + ')</h2><div class="card">' +
      SRC.map(function (s) {
        return '<div style="padding:8px 0;border-bottom:1px solid var(--line)">' +
          '<div class="src-cite" dir="ltr" style="font-size:11px;line-height:1.55;color:#3A342C;text-align:left"><b class="lax-cn">[' + s.n + ']</b> ' + esc(s.lat) + '</div>' +
          '<div class="hint" style="margin-top:3px">' + esc(s.ar) + '</div></div>';
      }).join('') + '</div>';
    return h;
  }

  /* ---------- التوجيه ---------- */
  var CUR = { a: '', b: '' };
  function repaint() {
    var v = $('view'); if (!v) return;
    var y = window.scrollY;
    v.innerHTML = '<div class="page">' + LAX.page(CUR.a, CUR.b) + '</div>';
    if (CUR.a === 'calc') setTimeout(function () { try { calcPreview(); } catch (e) { } }, 40);
    if (window.arabize) { try { arabize(v); } catch (e) { } }
    if (window.arDigitsIn) { try { window.arDigitsIn(v); } catch (e) { } }
    window.scrollTo(0, y);
  }
  LAX.page = function (a, b) {
    CUR = { a: a || '', b: b || '' };
    injectCSS();
    if (CUR.a === 'calc') setTimeout(function () { try { calcPreview(); } catch (e) { } }, 40);
    switch (CUR.a) {
      case 'calc': return vCalc();
      case 'acwr': return vAcwr();
      case 'plan': return vPlan();
      case 'log': return vLog();
      case 'player': return vPlayer(CUR.b);
      case 'sci': return vSci();
      default: return vHub();
    }
  };

  /* ---------- أفعال ---------- */
  LAX.pick = function (id) { if (P(id)) { S.sel = id; save(); } repaint(); };
  LAX.method = function (m) { S.method = (m === 'ewma' ? 'ewma' : 'simple'); save(); repaint(); };
  function syncCalc() {
    if ($('lax-min')) C.min = numOf($('lax-min').value) || C.min;
    if ($('lax-rpe')) C.rpe = +$('lax-rpe').value;
    if ($('lax-d')) C.d = toISO($('lax-d').value) || C.d || today();
    if ($('lax-kind')) C.kind = $('lax-kind').value;
  }
  LAX.setMin = function (n) { syncCalc(); C.min = +n; repaint(); };
  LAX.pickDate = function () {
    var el = $('lax-dp'); if (!el) return;
    try { if (el.showPicker) { el.showPicker(); return; } } catch (e) { }
    try { el.click(); } catch (e) { }
  };
  LAX.datePicked = function (v) {
    var d = toISO(v); if (!d) return;
    C.d = d;
    if ($('lax-d')) $('lax-d').value = dInput(d);
    calcPreview();
  };
  LAX.rpeMove = function (v) {
    C.rpe = +v;
    if ($('lax-rpe-val')) $('lax-rpe-val').textContent = ar(v);
    if ($('lax-rpe-lbl')) $('lax-rpe-lbl').textContent = rpeWord(+v);
    calcPreview();
  };
  LAX.calcLive = function () { syncCalc(); calcPreview(); };
  LAX.addSession = function () {
    syncCalc();
    var p = sel(), min = +C.min || 0, rpe = C.rpe == null ? 0 : +C.rpe;
    if (min <= 0) { msg('اكتب مدة الحصة بالدقايق'); return; }
    if (rpe < 0 || rpe > 10) { msg('الشدة من صفر لعشرة'); return; }
    p.sessions = p.sessions || [];
    p.sessions.push({ id: uid('s'), d: C.d || today(), min: min, rpe: rpe, kind: C.kind || 'حصة' });
    save();
    msg('اتسجلت: ' + min + ' × ' + rpe + ' = ' + (min * rpe) + ' وحدة');
    repaint();
  };
  LAX.delSession = function (pid, sid) {
    var p = P(pid); if (!p) return;
    p.sessions = (p.sessions || []).filter(function (s) { return s.id !== sid; });
    save(); msg('اتمسحت'); repaint();
  };
  LAX.addPlayer = function () {
    var n = ($('lax-pname') && $('lax-pname').value || '').trim();
    if (!n) { msg('اكتب اسم اللاعب'); return; }
    var p = { id: uid('p'), name: n, pos: ($('lax-ppos') && $('lax-ppos').value || '').trim(), sessions: [] };
    S.players.push(p); S.sel = p.id; save(); msg('اتضاف ' + n); repaint();
  };
  LAX.renamePlayer = function (id) {
    var p = P(id); if (!p) return;
    var n = window.prompt('الاسم الجديد', p.name);
    if (n == null) return;
    n = String(n).trim(); if (!n) return;
    p.name = n; save(); repaint();
  };
  LAX.delPlayer = function (id) {
    var p = P(id); if (!p) return;
    if (!window.confirm('تمسح ' + p.name + ' وكل حصصه؟ مفيش رجوع إلا من نسخة محفوظة.')) return;
    S.players = S.players.filter(function (x) { return x.id !== id; });
    if (S.sel === id) S.sel = S.players.length ? S.players[0].id : null;
    save(); msg('اتمسح'); window.location.hash = '#/load/log';
  };
  LAX.planSet = function (k, v) {
    if (!S.plan) S.plan = planDefaults();
    S.plan[k] = (k === 'start') ? (toISO(v) || S.plan.start) : Math.round(numOf(v));
    if (k === 'weeks' || k === 'prep' || k === 'comp') {
      var tot = +S.plan.weeks || 20;
      if ((+S.plan.prep || 0) + (+S.plan.comp || 0) > tot) S.plan.comp = Math.max(0, tot - (+S.plan.prep || 0));
    }
    save();
    if (k === 'start') repaint();
  };
  LAX.buildPlan = function () {
    if (!S.plan) S.plan = planDefaults();
    save(); msg('الخطة اتحفظت'); repaint();
  };
  LAX.resetPlan = function () {
    var p = sel(), m = metrics(p, today(), S.method);
    S.plan = planDefaults();
    if (m.chronic > 0) S.plan.base = Math.max(100, Math.round(m.chronic / 50) * 50);
    save(); msg('الخطة اتبنت من بيانات ' + p.name); repaint();
  };

  /* ---------- نسخ واسترجاع ---------- */
  function download(name, text, mime) {
    try {
      var b = new Blob([text], { type: mime || 'application/json;charset=utf-8' });
      var u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = name; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(u); if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
      msg('اتنزل الملف: ' + name);
    } catch (e) { msg('التنزيل مش متاح على المتصفح ده'); }
  }
  LAX.exportJSON = function () { download('midmar-load-' + today() + '.json', JSON.stringify(S, null, 2)); };
  LAX.exportCSV = function () {
    var rows = ['player,date,kind,minutes,rpe,load'];
    S.players.forEach(function (p) {
      (p.sessions || []).slice().sort(function (a, b) { return a.d < b.d ? -1 : 1; }).forEach(function (s) {
        rows.push([p.name, s.d, s.kind || 'حصة', s.min, s.rpe, load(s)].map(function (x) { return '"' + String(x).replace(/"/g, '""') + '"'; }).join(','));
      });
    });
    download('midmar-load-' + today() + '.csv', '\ufeff' + rows.join('\r\n'), 'text/csv;charset=utf-8');
  };
  LAX.importFile = function (input) {
    var f = input && input.files && input.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(String(r.result));
        if (!d || !d.players || d.players.length === undefined) throw new Error('bad');
        if (!window.confirm('الاستيراد هيستبدل البيانات الحالية بـ' + d.players.length + ' لاعب. نكمل؟')) return;
        S = { v: 1, players: d.players, sel: d.sel || (d.players[0] && d.players[0].id), plan: d.plan || null, method: d.method || 'simple' };
        save(); msg('اتستوردت البيانات'); repaint();
      } catch (e) { msg('الملف مش نسخة صالحة'); }
    };
    r.readAsText(f);
  };
  LAX.clearAll = function () {
    if (!window.confirm('هتمسح كل اللاعبين والحصص من الجهاز. متأكد؟')) return;
    S = blank(); save(); msg('اتمسح كله'); window.location.hash = '#/load';
  };

  injectCSS();
  /* لو الصفحة اتفتحت على #/load مباشرة، الطلب بيوصل قبل ما الملف ده يتحمّل —
     فبنعيد الرسم أول ما الموديول يجهز. */
  if (typeof location !== 'undefined' && String(location.hash).indexOf('#/load') === 0) {
    setTimeout(function () { try { if (typeof window.render === 'function') window.render(); } catch (e) {} }, 0);
  }
})();
