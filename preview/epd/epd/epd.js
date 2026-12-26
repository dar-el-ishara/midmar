/* مِضمار — منظومة التطوير الكروي للاعبين · ELITE PLAYER DEVELOPMENT
   قسم مستقل جوه التطبيق الحالي. بيقرأ من بيانات التطبيق نفسها (DATA / DBYID / S.season)
   وبيحفظ في S.epd بنفس save(). ما بيخترعش محتوى: أي حقل مش في المصدر بيظهر «مش في المصدر».
*/
(function () {
  var D = window.MIDMAR_EPD || { meta: {}, tracks: [], weeks: {}, cls: {}, cardFields: [] };
  var KEY = 'epd';

  function st() {
    if (!S.epd || typeof S.epd !== 'object') S.epd = { track: '2015', starts: {}, units: {}, hw: {}, daily: {}, matches: [], positions: {}, scrim: {}, minute: {} };
    var e = S.epd;
    ['starts', 'units', 'hw', 'daily', 'positions', 'scrim', 'minute', 'adapt'].forEach(function (k) { if (!e[k] || typeof e[k] !== 'object') e[k] = {}; });
    if (!Array.isArray(e.matches)) e.matches = [];
    if (!e.track) e.track = '2015';
    return e;
  }
  function saveEpd() { try { save(); } catch (x) { } }
  function trackById(id) { return D.tracks.filter(function (t) { return t.id === id; })[0] || D.tracks[0]; }
  function content() { return window.MIDMAR_EPD_CONTENT || { years: {}, drills: {}, meta: {} }; }
  // أسابيع المسار: أسابيع ملف المحتوى + أسابيع الخطة الأصلية اللي الملف ما بيغطيهاش (دمج بالرقم).
  function weeksOf(id) {
    var c = content();
    var base = D.weeks[id] || null;
    var cw = (c.years && c.years[id] && c.years[id].weeks) || null;
    if (!cw || !cw.length) return base;
    if (!base) return cw;
    var byN = {}; base.forEach(function (w) { byN[w.n] = w; });
    cw.forEach(function (w) { byN[w.n] = w; });
    return Object.keys(byN).map(function (k) { return byN[k]; }).sort(function (a, b) { return a.n - b.n; });
  }
  function trackMeta(id) {
    var t = trackById(id); var c = content();
    if (c.years && c.years[id]) {
      var m = JSON.parse(JSON.stringify(t));
      var cw = (c.years[id].weeks || []).length;
      var merged = weeksOf(id) || [];
      var covered = merged.length;
      var isDraft = covered < 40 || !!c.years[id].issues;
      m.state = isDraft ? 'draft' : 'content';
      m.weeksContent = covered;
      m.source = c.years[id].source_note || t.source || 'ملف محتوى ' + id;
      var fromFile = cw, fromPlan = Math.max(0, covered - cw);
      var issues = c.years[id].issues || null;
      m.note = (issues
        ? 'مسودة محتوى مرفوضة: ' + (issues.note || 'عيوب مفتوحة') + ' — المحتوى معروض للمراجعة مش للتدريب'
        : isDraft
        ? 'مسودة محتوى: ' + arNum(covered) + ' أسبوع من ٤٠ — المدقق قبلها في وضع «جزئي»'
        : 'محتوى معتمد — المدقق قبل الملف')
        + (fromPlan > 0
          ? ' · ' + arNum(fromFile) + ' أسبوع من ملف المحتوى + ' + arNum(fromPlan) + ' أسبوع من الخطة الأصلية (أسابيع ١–' + arNum(fromPlan) + ')'
          : '');
      delete m.noSource;
      return m;
    }
    return t;
  }
  function roster() { try { return (typeof season === 'function') ? season().players : []; } catch (x) { return []; } }
  function planStart(id) {
    var e = st();
    if (e.starts[id]) return e.starts[id];
    var d = new Date(); return d.toISOString().slice(0, 10);
  }
  function weekNow(id) {
    var s = planStart(id); var t = new Date(s + 'T00:00:00');
    if (isNaN(t.getTime())) return 1;
    var diff = Math.floor((Date.now() - t.getTime()) / 604800000);
    return Math.max(1, Math.min(40, diff + 1));
  }
  function unitKey(id) { return id; }
  function unitState(uid) { var u = st().units[uid] || {}; return u.done ? 'خلص' : (u.open ? 'بدأ' : 'لسه'); }
  function trackDone(id) {
    var w = weeksOf(id); if (!w) return { done: 0, total: 80 };
    var total = 0, done = 0;
    w.forEach(function (x) { x.units.forEach(function (u) { total++; if (unitState(u.id) === 'خلص') done++; }) });
    return { done: done, total: total };
  }
  function h(html) { return html; }
  function badge(txt, cls) { return '<span class="badge ' + (cls || '') + '">' + txt + '</span>'; }
  function stateBadge(t) {
    if (t.state === 'content') return badge('محتوى معتمد', 'grn');
    if (t.state === 'draft') return badge('مسودة محتوى — مرفوضة', 'gold');
    if (t.state === 'audit') return badge('مقفول مكتبيًا', 'gold');
    return badge('بنية جاهزة', '');
  }
  function card(url, title, sub, icon) {
    return '<a class="card" href="' + url + '" style="display:block;margin:9px 0">'
      + '<div style="display:flex;gap:10px;align-items:center">'
      + '<span style="flex:1;min-width:0"><b style="font-size:15px;display:block">' + title + '</b>'
      + (sub ? '<span class="mut" style="font-size:12.5px;display:block;margin-top:3px">' + sub + '</span>' : '') + '</span>'
      + '<svg class="ico chev"><use href="#i-chev"/></svg></div></a>';
  }
  function back(url, label) { return '<button class="backbtn" onclick="go(\'' + url + '\')"><svg class="ico sm"><use href="#i-chev"/></svg>' + label + '</button>'; }
  function dbyid(){ try{ return (typeof DBYID!=='undefined')?DBYID:{} }catch(e){ return {} } }
  function drillName(id) {
    var d = dbyid()[id];
    if (d) return d.n;
    var n = nDrill(id);
    if (n) return n.name_ar;
    var g = gapOf(id);
    return g ? g.name : id;
  }
  function drillCls(id) {
    if (nDrill(id)) return 'جديد · جاهز';
    var g = gapOf(id);
    if (g) return g.kind === 'new' ? 'جديد' : 'طبقة الدروس';
    return (D.cls || {})[id] || 'غير قابل للتحقق';
  }
  function dupBlock(did, uid) {
    var dp = dupOf(did);
    if (!dp) return '';
    var pickedAlt = ((st().alt || {})[String(uid || '') + '|' + did]) || null;
    var hh = '<h2>تكرار في الخطة</h2><div class="card" style="border-color:#B45309">'
      + '<p style="margin:0;font-size:13.5px"><b>التمرين ده مستخدم في ' + arNum(dp.uses) + ' خانات:</b> ' + dp.usedIn.map(function (x) { return 'أسبوع ' + arNum(x.week) + ' · حصة ' + esc(x.session) + ' · ' + esc(x.block); }).join(' · ') + '</p>'
      + '<p class="hint" style="margin:6px 0 0">التكرار حقيقي في الخطة المصدر، ومش مغطّى باختلاف صياغة.</p>';
    if (dp.alt) {
      hh += '<div class="card tight" style="margin-top:8px"><b style="font-size:13px">بديل من المكتبة: ' + esc(dp.alt.name) + '</b>'
        + '<p class="hint" style="margin:4px 0 0">نفس كود الهدف ' + esc(dp.code) + ' + السن ' + arNum(11) + ' + العدد · مرشحين ' + arNum(dp.altCount) + '</p>'
        + (pickedAlt
          ? '<p style="margin:6px 0 0;font-size:13px"><span class="badge org">ببديل</span> مختار: ' + esc(drillName(pickedAlt)) + ' <button class="chip" onclick="EPD.clearAlt(\'' + did + '\',\'' + uid + '\')">امسح</button></p>'
          : '<button class="btn ghost sm" style="margin-top:8px" onclick="EPD.pickAlt(\'' + uid + '\',\'' + did + '\',\'' + dp.alt.id + '\')">اعتمده كـ«ببديل»</button>')
        + '</div>';
    } else {
      hh += '<p style="margin:8px 0 0;font-size:13px">مفيش بديل مطابق — نفس التمرين مستخدم في أسبوعين.</p>';
    }
    return hh + '</div>';
  }
  function dups() { return (window.MIDMAR_EPD_DUPS || { dups: [] }).dups || []; }
  function dupOf(id) {
    var hit = null;
    dups().forEach(function (x) { if (x.drillId === id) hit = x; });
    return hit;
  }
  function gapOf(id) {
    var pg = fill().planGaps || {};
    var hit = null;
    Object.keys(pg).forEach(function (u) { pg[u].forEach(function (x) { if (x.drillId === id) hit = x; }); });
    return hit;
  }
  function clsBadge(c) {
    var m = { 'أصلي': 'grn', 'مكيّف': 'blu', 'بديل': 'org', 'جديد': 'vio', 'طبقة الدروس': 'blu', 'غير قابل للتحقق': '' };
    return badge(c, m[c] || '');
  }

  function playersRange(d) {
    var t = String(d.players || '');
    var nums = (t.match(/[\u0660-\u0669\d]+/g) || []).map(function (x) { return +String(x).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); }); });
    if (!nums.length) return null;
    return { min: Math.min.apply(null, nums), max: Math.max.apply(null, nums) };
  }
  function isCompetitive(d) {
    var txt = (String(d.n || '') + ' ' + String(d.setup || '') + ' ' + String(d.topic || ''));
    if (/ضد|vs|1v1|2v2|3v2|١ض١|٢ض٢|٣ض٣|٤ض٤/.test(txt)) return true;
    return (String(d.block || '') === 'لعب' || String(d.topic || '') === 'مباريات');
  }
  function facetsOf(id) {
    try { var F = window.MIDMAR_DRILL_FACETS; return F && F.drills ? F.drills[id] : null; } catch (e) { return null; }
  }
  function compCandidates(attendance, goalCodes, age) {
    var all = (typeof DATA !== 'undefined' && DATA.drills) ? DATA.drills : [];
    var goals = goalCodes || [];
    var out = [], noGoal = 0, noAge = 0;
    all.forEach(function (d) {
      var f = facetsOf(d.id);
      if (!f) return;
      if (!isCompetitive(d)) return;
      if (age && !(f.a0 <= age && f.a1 >= age)) { noAge++; return; }
      if (goals.length && goals.indexOf(f.g) < 0) { noGoal++; return; }
      var r = playersRange(d);
      if (!r) return;
      if (attendance && r.min > attendance) return;
      out.push({ id: d.id, n: d.n, min: r.min, max: r.max, topic: d.topic || '', g: f.g || '', band: f.a0 + '–' + f.a1 });
    });
    out.sort(function (a, b) { return a.min - b.min; });
    return { list: out.slice(0, 12), total: out.length, noGoal: noGoal, noAge: noAge };
  }

  function unitCtx(uid) {
    var out = { codes: [], age: 0, week: null, track: null };
    D.tracks.forEach(function (t) {
      var ws = weeksOf(t.id); if (!ws) return;
      ws.forEach(function (w) { w.units.forEach(function (u) { if (u.id === uid) { out.codes = w.goalCodes || []; out.week = w.n; out.track = t; } }); });
    });
    out.age = out.track ? out.track.age : 0;
    return out;
  }

  /* ---------------- الرئيسية / لوحة المدرب ---------------- */
  function dashboard() {
    var e = st(); var t = trackById(e.track);
    var wk = weekNow(t.id); var ws = weeksOf(t.id);
    var week = ws ? ws.filter(function (x) { return x.n === wk; })[0] : null;
    var pg = trackDone(t.id);
    var todayUnits = week ? week.units : [];
    var present = 0, absent = 0;
    Object.keys(e.units).forEach(function (k) { var a = (e.units[k] || {}).att || {}; Object.keys(a).forEach(function (p) { if (a[p] === 1) present++; else absent++; }); });
    var due = [];
    if (week) week.units.forEach(function (u) { if (!e.daily[u.id] || !e.daily[u.id].saved) due.push(u.id); });
    var follow = [];
    Object.keys(e.daily).forEach(function (k) { var r = e.daily[k]; if (r && r.follow) follow.push({ u: k, txt: r.follow }); });
    var subs = Object.keys(e.units).filter(function (k) { return e.units[k] && e.units[k].comp; }).length;
    var lastM = e.matches.length ? e.matches[e.matches.length - 1] : null;
    var hh = '<h1>منظومة التطوير الكروي</h1><p class="mut">ELITE PLAYER DEVELOPMENT · ٦ مسارات · ٤٠ أسبوع · وحدتين في الأسبوع · ٦٠ دقيقة مرجعية</p>';
    hh += '<div class="card" style="margin:10px 0"><div style="display:flex;gap:8px;flex-wrap:wrap">'
      + badge('تمرين: ' + arNum(D.meta.drillTotal), 'org') + badge('أسماء فريدة: ' + arNum(D.meta.drillUniqueNames))
      + badge('لوحات: ' + arNum(D.meta.boards)) + badge('اختبارات: ' + arNum(D.meta.norms))
      + badge('استمارات: ' + arNum(D.meta.forms) + ' / ' + arNum(D.meta.formItems) + ' بند')
      + '</div><p class="hint" style="margin:8px 0 0">التمرين: ' + arNum(D.meta.drillLibrary) + ' في مكتبة كاملة + ' + arNum(D.meta.drillLessonLayer) + ' في طبقة الدروس = ' + arNum(D.meta.drillTotal) + ' · الأسماء الفريدة ' + arNum(D.meta.drillUniqueNames) + '</p></div>';

    hh += '<h2>المجموعات الست</h2><div class="split" style="gap:8px">';
    D.tracks.forEach(function (x) {
      var w = weekNow(x.id); var d = trackDone(x.id); var xm = trackMeta(x.id);
      hh += '<a class="tile" href="#/epd/track/' + x.id + '" style="text-decoration:none">'
        + '<b>' + x.label + '</b><span>' + x.u + ' · ' + arNum(x.age) + ' سنة</span>'
        + '<span>' + stateBadge(xm) + '</span>'
        + '<span>الأسبوع ' + arNum(w) + ' · خلص ' + arNum(d.done) + ' من ' + arNum(d.total) + ' وحدة</span>'
        + (xm.weeksContent ? '<span>' + arNum(xm.weeksContent) + ' أسبوع محتوى من ' + arNum(xm.weeks || 40) + '</span>' : '') + '</a>';
    });
    hh += '</div>';

    hh += '<h2>الأسبوع الحالي · ' + t.label + '</h2>';
    if (!week) hh += '<div class="card"><p class="mut" style="margin:0">المسار ده بنية جاهزة بس، مفيش محتوى أسبوع لسه.</p></div>';
    else {
      hh += '<div class="card"><b style="font-size:14px">أسبوع ' + arNum(week.n) + ' · ' + week.phaseLabel + '</b>'
        + (week.goalCodes.length ? '<p class="mut" style="margin:6px 0 0;font-size:12.5px">أكواد أهداف الأسبوع: ' + week.goalCodes.join(' · ') + '</p>' : '')
        + '</div>';
      todayUnits.forEach(function (u) {
        hh += card('#/epd/unit/' + encodeURIComponent(u.id), u.label, u.drills.length + ' تمرين · ' + unitState(u.id), '');
      });
    }

    hh += '<h2>حالة اليوم</h2><div class="split" style="gap:8px">'
      + '<div class="tile"><b>' + arNum(present) + '</b><span>حضور مسجل</span></div>'
      + '<div class="tile"><b>' + arNum(absent) + '</b><span>غياب مسجل</span></div>'
      + '<div class="tile"><b>' + arNum(due.length) + '</b><span>وحدة مستنية تحليل</span></div>'
      + '<div class="tile"><b>' + arNum(follow.length) + '</b><span>لاعب محتاج متابعة</span></div>'
      + '<div class="tile"><b>' + arNum(subs) + '</b><span>تمرين ببديل (مسحوب من المكتبة)</span></div>'
      + '</div>';

    hh += '<h2>آخر تحليل مباراة</h2>';
    hh += lastM ? '<div class="card"><b>' + esc(lastM.opp || 'بدون خصم') + '</b><p class="mut" style="margin:4px 0 0;font-size:12.5px">' + esc(lastM.date || '') + ' · ' + esc(lastM.result || '') + '</p></div>'
      : '<div class="card"><p class="mut" style="margin:0">مفيش تحليل مباراة محفوظ.</p></div>';

    hh += '<h2>أدوات المنظومة</h2>'
      + card('#/epd/game', 'GAME INTELLIGENCE · تنظيم اللعب والتقسيمة', 'قواعد التقسيمة · ماذا تراقب · متى تتدخل · ماذا تسجل', '')
      + card('#/epd/players', 'ملف اللاعب و POSITION DISCOVERY', 'حضور · اختبارات · مراكز جربها · تطور', '')
      + card('#/epd/daily', 'التحليل اليومي', 'إيجابيات · أخطاء متكررة · متميزين · خطوة تالية', '')
      + card('#/epd/match', 'تحليل المباراة', 'نتيجة · تشكيل · مراحل · تحولات · أهداف تدريب', '')
      + card('#/epd/cycle', 'دورة الربط', 'خطة ← تنفيذ ← ملاحظة ← مباراة ← تحليل ← خطة الأسبوع اللي بعده', '')
      + card('#/epd/set', 'إعدادات المسارات', 'اختيار المجموعة · تاريخ بداية الموسم', '');

    if (D.decisions && D.decisions.length) {
      hh += '<h2>القرارات المقفولة</h2><div class="card"><ul style="margin:0;padding-inline-start:18px;font-size:12.5px">'
        + D.decisions.map(function (r) { return '<li><b>' + esc(r[0]) + ':</b> ' + esc(r[1]) + '</li>'; }).join('') + '</ul></div>';
    }
    hh += '<p class="hint" style="margin-top:14px">كل حاجة هنا محفوظة على الجهاز. المصادر: خطة ٢٠١٥ المعتمدة + سجل تدقيق ٢٠١٣ + مكتبة مِضمار.</p>';
    return hh;
  }

  /* ---------------- صفحة المسار ---------------- */
  function trackPage(id) {
    var t = trackMeta(id); var ws = weeksOf(id); var e = st(); var d = trackDone(id);
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>' + t.label + ' · ' + t.u + '</h1>';
    hh += '<p class="mut">' + arNum(t.age) + ' سنة في ٢٠٢٦ · ٤٠ أسبوع · وحدتين في الأسبوع · ٦٠ دقيقة مرجعية</p>';
    hh += '<div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">' + stateBadge(t) + badge('خلص ' + arNum(d.done) + ' من ' + arNum(d.total) + ' وحدة') + badge('الأسبوع ' + arNum(weekNow(id))) + '</div>';
    if (t.weeksContent) hh += badge(arNum(t.weeksContent) + ' أسبوع محتوى من ' + arNum(t.weeks || 40));
    if (t.source) hh += '<p class="hint" style="margin:8px 0 0">المصدر: ' + esc(t.source) + '</p>';
    if (t.note) hh += '<p class="mut" style="margin:6px 0 0;font-size:12.5px">' + esc(t.note) + '</p>';
    hh += '</div>';

    if (t.auditNote) hh += '<div class="gate">' + esc(t.auditNote) + '</div>';
    if (t.noSource) hh += '<div class="gate" style="border-color:#B4231F"><b style="color:#B4231F">' + esc(t.noSource) + '</b><br>الأسابيع كلها بنية بس — مفيش محتوى، ومش هيتكتب من غير مصدر.</div>';
    if (t.state === 'audit' || t.closed) {
      hh += '<h2>المقفول مكتبيًا — جولة ٢٤ ديسمبر</h2><div class="card"><ul style="margin:0;padding-inline-start:18px;font-size:13px">'
        + (t.closed || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      hh += '<h2>المفتوح — جولة ٢٤ ديسمبر</h2><div class="card"><ul style="margin:0;padding-inline-start:18px;font-size:13px">'
        + (t.open || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
        + '<p class="hint" style="margin:8px 0 0">المفتوح مش هيتعاد فتحه من غير دليل جديد.</p></div>';
      hh += '<h2>محفوظ بقواعده — جولة ٢٤ ديسمبر</h2><div class="card"><ul style="margin:0;padding-inline-start:18px;font-size:13px">'
        + (t.kept || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      hh += '<div class="gate">محتوى الحصص نفسه في الملف المرجعي بره الريبو. الشاشة بتعرض القرارات والقواعد بس، ومفيش تمرين مخترع.</div>';
    }

    hh += '<h2>الأسابيع (' + arNum(ws ? ws.length : 40) + ')</h2>';
    if (!ws) {
      hh += '<div class="card"><p class="mut" style="margin:0">البنية جاهزة: ٤٠ أسبوع × وحدتين. المحتوى لسه ما اتبناش للمسار ده.</p></div>';
      return hh;
    }
    var curPhase = null;
    ws.forEach(function (w) {
      if (w.phaseLabel !== curPhase) { curPhase = w.phaseLabel; hh += '<h2 style="font-size:14px;margin:16px 0 8px">' + esc(curPhase) + '</h2>'; }
      var done = w.units.filter(function (u) { return unitState(u.id) === 'خلص'; }).length;
      hh += '<a class="row" href="#/epd/week/' + id + '/' + w.n + '"><span class="n"><span class="t">أسبوع ' + arNum(w.n) + (w.theme ? ' · ' + esc(w.theme) : '') + '</span>'
        + '<span class="s">' + (w.goalCodes.length ? 'أهداف: ' + w.goalCodes.join(' · ') : (w.units.some(function (u) { return u.parts; }) ? arNum(w.units.length) + ' حصة · محتوى حقيقي' : 'بنية بدون محتوى')) + ' · خلص ' + arNum(done) + ' من ' + arNum(w.units.length) + '</span></span>'
        + '<svg class="ico chev"><use href="#i-chev"/></svg></a>';
    });
    return hh;
  }

  /* ---------------- صفحة الأسبوع ---------------- */
  function weekPage(id, n) {
    var t = trackById(id); var ws = weeksOf(id); var w = ws ? ws.filter(function (x) { return x.n === +n; })[0] : null;
    var hh = back('#/epd/track/' + id, t.label) + '<h1>أسبوع ' + arNum(n) + '</h1>';
    if (!w) return hh + '<div class="card"><p class="mut" style="margin:0">الأسبوع مش موجود في المصدر.</p></div>';
    hh += '<p class="mut">' + esc(w.phaseLabel) + (w.goalCodes.length ? ' · أهداف: ' + w.goalCodes.join(' · ') : '') + '</p>';
    w.units.forEach(function (u) {
      var psm = ((fill().planSlots || {})[u.id] || {}).measure || null;
      var mLabel = u.measure ? 'حصة قياس' : u.label;
      hh += '<div class="card"' + (u.measure ? ' style="border-color:#7A5B22"' : '') + '><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">' + esc(mLabel) + '</b>' + (u.measure ? badge('قياس', 'gold') : '') + badge(unitState(u.id)) + '</div>';
      if (u.measure) {
        hh += '<p class="hint" style="margin:6px 0 0">' + esc(psm ? psm.name : 'بروتوكول قياس') + (psm && psm.note ? ' · ' + esc(psm.note) : '') + ' · نوع مختلف عن وحدة التدريب</p>';
      }
      if (u.parts && u.parts.length) {
        var dn = u.parts.filter(function (x) { return x.k === 'drill' || x.drillId; }).length;
        hh += '<p class="hint" style="margin:6px 0 0">' + arNum(u.parts.length) + ' بلوك · منها ' + arNum(dn) + ' تمرين · ' + arNum(u.minutes || 60) + ' دقيقة</p>';
        hh += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">' + u.parts.filter(function (x) { return x.k === 'drill'; }).map(function (x) {
          return '<span class="chip">' + esc(x.name) + '</span>';
        }).join('') + '</div>';
      }
      else if (!u.drills.length && !u.measure) {
        var psp = ((fill().planSlots || {})[u.id] || {});
        var proto = psp.unit || psp.comp || null;
        hh += '<p class="mut" style="margin:6px 0 0;font-size:12.5px">' + (proto ? esc(proto.name) + ' · ' + esc(proto.note || '') : 'مفيش تمارين في المصدر للوحدة دي.') + '</p>';
      }
      else if (u.drills.length) {
        hh += '<p class="hint" style="margin:6px 0 0">' + arNum(u.drills.length) + ' تمرين: إحماء · وحدة · موقف لعب</p>';
        hh += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">' + u.drills.map(function (did) {
          return '<a class="chip" href="#/epd/card/' + encodeURIComponent(did) + '/' + encodeURIComponent(u.id) + '">' + esc(drillName(did)) + '</a>';
        }).join('') + '</div>';
      }
      hh += '<a class="btn ghost block" style="margin-top:10px" href="#/epd/unit/' + encodeURIComponent(u.id) + '">افتح الوحدة</a></div>';
    });
    hh += '<h2>واجبات الأسبوع</h2>';
    if (w.homework && w.homework.length) {
      var kk = id + '|' + n; var hwdone = (st().hw[kk] || {});
      hh += '<div class="card">' + w.homework.map(function (x, ix) {
        var on = !!hwdone['h' + ix];
        return '<div class="kv"><b style="min-width:40px">' + arNum(ix + 1) + '</b><span style="flex:1;font-size:13px">' + esc(x) + '</span>'
          + '<button class="chip' + (on ? ' on' : '') + '" onclick="EPD.toggleHw(\'' + kk + '\',\'h' + ix + '\')">' + (on ? 'تم' : 'لسه') + '</button></div>';
      }).join('') + '</div>';
    } else hh += homeworkBlock(id, n);
    hh += '<h2>تقييم مستحق؟</h2><div class="card"><p class="mut" style="margin:0;font-size:13px">' + ((+n % 8 === 0) ? 'الأسبوع ده نقطة تقييم دورية (كل ٨ أسابيع). افتح القياس والاستمارات.' : 'مفيش تقييم دوري مستحق الأسبوع ده.') + '</p>'
      + '<div style="display:flex;gap:8px;margin-top:10px"><a class="btn ghost sm" href="#/norms">جداول القياس</a><a class="btn ghost sm" href="#/forms">استمارات التقييم</a></div></div>';
    return hh;
  }

  function homeworkBlock(tid, n) {
    var e = st(); var k = tid + '|' + n;
    var done = e.hw[k] || {};
    var hh = '<div class="card">';
    (D.homework || []).forEach(function (row) {
      var id = row[0]; var on = !!done[id];
      hh += '<div class="kv" style="align-items:flex-start"><b style="min-width:96px">' + esc(row[1]) + '</b><span style="flex:1;font-size:12.5px">' + esc(row[2]) + '</span>'
        + '<button class="chip' + (on ? ' on' : '') + '" onclick="EPD.toggleHw(\'' + k + '\',\'' + id + '\')">' + (on ? 'تم' : 'لسه') + '</button></div>';
    });
    hh += '<p class="hint" style="margin:8px 0 0">الواجبات قوالب عامة من طلب المنظومة، ونص التمرين المهاري بيرتبط بهدف الأسبوع لما المحتوى يتبني.</p></div>';
    return hh;
  }

  /* ---------------- الوحدة ---------------- */
  var PARTS = [
    { k: 'warm', label: 'إحماء كروي بموقف مباراة', min: 15 },
    { k: 'unit', label: 'موقف تدريبي رئيسي (هدف الأسبوع)', min: 25 },
    { k: 'comp', label: 'مواجهة تنافسية (١ض١ · ٢ض٢ · ٣ض٢)', min: 10 },
    { k: 'game', label: 'مباراة تطبيقية / تقسيمة منظمة', min: 10 }
  ];
  function unitPage(uid) {
    var e = st(); var found = null, tid = null;
    D.tracks.forEach(function (t) {
      var ws = weeksOf(t.id); if (!ws) return;
      ws.forEach(function (w) { w.units.forEach(function (u) { if (u.id === uid) { found = { u: u, w: w }; tid = t.id; } }); });
    });
    if (!found) return '<h1>الوحدة مش موجودة</h1><p class="mut">ارجع للمسار.</p>';
    var u = found.u, w = found.w;
    var mins = e.minute[uid] || {};
    var total = 0; PARTS.forEach(function (p) { total += +(mins[p.k] != null ? mins[p.k] : p.min); });
    var rec = e.units[uid] || {};
    var isMeasure = !!u.measure;
    var hh = back('#/epd/week/' + tid + '/' + w.n, 'أسبوع ' + arNum(w.n)) + '<h1>' + (isMeasure ? 'حصة قياس' : esc(u.label)) + '</h1>';
    hh += '<p class="mut">' + trackById(tid).label + ' · أسبوع ' + arNum(w.n) + ' · ' + esc(w.phaseLabel) + '</p>';
    if (isMeasure) {
      var ms = ((fill().planSlots || {})[uid] || {}).measure || null;
      hh += '<div class="card" style="border-color:#7A5B22"><div style="display:flex;gap:8px;flex-wrap:wrap">' + badge('قياس', 'gold') + badge('نوع مختلف عن وحدة التدريب') + (ms && ms.note ? badge(esc(ms.note)) : '') + '</div>'
        + '<p style="margin:8px 0 0;font-size:13.5px"><b>' + esc(ms ? ms.name : 'بروتوكول قياس') + '</b></p>'
        + '<p class="hint" style="margin:6px 0 0">الحصة دي مش وحدة تدريب: مفيش إحماء/رئيسي/تقسيمة، لأن الخطة مخصصاها لقياس خط الأساس. النتيجة بتتسجل في «قياس» مش في «درّب».</p></div>';
    }
    var psU = ((fill().planSlots || {})[uid] || {});
    var isProtocol = !!(psU.unit || psU.comp);
    if (!isMeasure) hh += '<div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">' + badge('الزمن المرجعي ٦٠ دقيقة', 'org') + badge('المجموع الحالي ' + arNum(total) + ' دقيقة') + badge(unitState(uid)) + '</div>';
    var tm = (fill().timing || {})[uid];
    var gaps = (fill().planGaps || {})[uid] || null;
    if (gaps && gaps.length) {
      hh += '<div class="gate" style="margin-top:8px">';
      hh += gaps.map(function (g) {
        return g.kind === 'new'
          ? '<div style="margin:2px 0"><bdi dir="ltr">' + esc(g.drillId) + '</bdi> · ' + esc(g.name) + ' — ' + (nDrill(g.drillId) ? 'تمرين جديد <b>جاهز للتدريب</b> (source: null · ٣٢ حقل)' : 'الخطة بتشاور على رقم تمرين مش موجود في المكتبة — مسجّل كتمرين جديد (source: null)') + '</div>'
          : '<div style="margin:2px 0"><bdi dir="ltr">' + esc(g.drillId) + '</bdi> · ' + esc(g.name) + ' — موجود في طبقة الدروس (٧٩٣ تمرين) ومش في فهرس المكتبة (٥٩٠)</div>';
      }).join('');
      hh += '</div>';
    }
    if (tm && !isProtocol && !isMeasure) hh += '<p class="hint" style="margin:8px 0 0">التوزيع المعتمد: ' + arNum(15) + ' إحماء · ' + arNum(25) + ' رئيسي · ' + arNum(10) + ' مواجهة · ' + arNum(10) + ' تقسيمة = ' + arNum(60) + ' · (المصدر الأصلي: ' + ((tm.oldSplit || []).map(function (s) { return esc(s.block) + ' ' + arNum(s.minutes); }).join(' · ') || 'بلوكات بدون أزمنة') + ')</p>';
    if (!isMeasure) hh += '</div>';

    if (u.parts && u.parts.length) {
      hh += '<h2>الحصة بالبلوكات</h2>';
      var tot = 0;
      u.parts.forEach(function (pt) {
        tot += (+pt.minutes || 0);
        var tag = pt.k === 'warm' ? 'إحماء' : (pt.k === 'game' ? 'مباراة' : (pt.k === 'note' ? 'ملاحظة' : 'تمرين'));
        hh += '<div class="card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:14px">' + esc(pt.name) + '</b>' + badge(tag, pt.k === 'drill' ? 'org' : '') + (pt.minutes ? badge(arNum(pt.minutes) + ' دقيقة') : '') + '</div>';
        if (pt.setup) hh += '<p class="mut" style="margin:8px 0 0;font-size:13px">' + esc(pt.setup) + '</p>';
        if (pt.steps && pt.steps.length) hh += '<ol style="margin:8px 0 0;padding-inline-start:20px;font-size:13px">' + pt.steps.map(function (x) { return '<li style="margin:4px 0">' + esc(x) + '</li>'; }).join('') + '</ol>';
        if (pt.cue) hh += '<p style="margin:8px 0 0;font-size:13px"><b>نقطة تدريب:</b> ' + esc(pt.cue) + '</p>';
        if (pt.source) hh += '<p class="hint" style="margin:6px 0 0">المصدر: ' + esc(pt.source) + '</p>';
        if (pt.video) hh += '<p class="hint" style="margin:4px 0 0">فيديو شرح: متاح في ملف الخطة</p>';
        hh += '</div>';
      });
      hh += '<div class="gate">مجموع البلوكات ' + arNum(tot) + ' دقيقة · التمارين دي بأسماء من خطة ٢٠١٣ ومش مربوطة بأكواد مكتبة.</div>';
      if (u.closing && u.closing.rules) {
        var R = u.closing.rules;
        hh += '<h2>قواعد التقسيمة الختامية</h2><div class="card">'
          + [['الانتشار', R.spread], ['الدعم', R.support], ['الضغط', R.pressure], ['التغطية', R.cover], ['التوازن', R.balance], ['التحولات', R.transitions]].map(function (x) {
            return '<div class="kv" style="align-items:flex-start"><b style="min-width:90px">' + x[0] + '</b><span style="flex:1;font-size:13px">' + esc(x[1] || '—') + '</span></div>';
          }).join('')
          + (u.closing.goal_link_ar ? '<p class="hint" style="margin:8px 0 0">ربطها بهدف الوحدة: ' + esc(u.closing.goal_link_ar) + '</p>' : '') + '</div>';
      }
    } else {
    hh += '<h2>بنية الوحدة</h2>';
    PARTS.forEach(function (p) {
      var ids = (u.blocks && u.blocks[p.k]) ? u.blocks[p.k] : [];
      hh += '<div class="card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1;font-size:14px">' + esc(p.label) + '</b>'
        + '<input type="number" inputmode="numeric" value="' + (mins[p.k] != null ? mins[p.k] : p.min) + '" onchange="EPD.setMin(\'' + uid + '\',\'' + p.k + '\',this.value)" style="width:74px;padding:8px;border-radius:10px;border:1px solid var(--line2);background:var(--card2);color:var(--txt)">'
        + '<span class="mut" style="font-size:12px">دقيقة</span></div>';
      if (ids.length) {
        hh += '<div style="margin-top:8px">' + ids.map(function (did) {
          var dp = dupOf(did);
          var dupTag = dp ? '<span class="s" style="color:#B45309">· مستخدم كمان في ' + dp.usedIn.filter(function (x) { return ('2015:W' + String(x.week).padStart(2, '0') + '-' + x.session) !== uid; }).map(function (x) { return 'أسبوع ' + arNum(x.week); }).join(' و') + '</span>' : '';
          return '<a class="row" href="#/epd/card/' + encodeURIComponent(did) + '/' + encodeURIComponent(uid) + '"><span class="n"><span class="t">' + esc(drillName(did)) + '</span><span class="s">' + esc(drillCls(did)) + dupTag + '</span></span><svg class="ico chev"><use href="#i-chev"/></svg></a>';
        }).join('') + '</div>';
      } else {
        var psl = ((fill().planSlots || {})[uid] || {})[p.k] || null;
        if (psl) {
          hh += '<p style="margin:8px 0 0;font-size:13px"><b>' + esc(psl.name) + '</b>' + (psl.note ? ' <span class="mut">· ' + esc(psl.note) + '</span>' : '') + '</p>'
            + '<p class="hint" style="margin:4px 0 0">الخطة بتحدد الخانة دي كـ«' + esc(psl.name) + '» — مش تمرين، فمفيش تمرين يتحط هنا.</p>';
        } else {
        hh += '<p class="mut" style="margin:8px 0 0;font-size:12.5px">' + (p.k === 'comp' || p.k === 'game'
          ? 'المصدر مفيهوش تمرين مخصص للمرحلة دي.'
          : 'مفيش تمرين في المصدر.') + '</p>';
        if (p.k === 'comp') {
          var picked = (rec.comp || '');
          var sug = (fill().comp || {})[uid] || null;
          if (sug && sug.drillId) {
            hh += '<div class="card tight" style="margin-top:8px;border-color:#2E6B4F"><b style="font-size:13px">اقتراح موثّق: ' + esc(sug.name) + '</b>'
              + '<p class="hint" style="margin:4px 0 0">' + esc(sug.why) + ' · مرشحين ' + arNum(sug.count) + '</p>'
              + '<button class="btn ghost sm" style="margin-top:8px" onclick="EPD.pickComp(\'' + uid + '\',\'' + p.k + '\',\'' + sug.drillId + '\')">اعتمده كـ«ببديل»</button></div>';
          } else if (sug && !sug.drillId) {
            var nd2 = (fill().newDrills || {})[uid] || null;
            if (nd2) {
              hh += '<div class="card tight" style="margin-top:8px;border-color:#7A5B22"><b style="font-size:13px">تمرين جديد للكود ' + esc(nd2.goal_code || '') + ': ' + esc(nd2.name_ar) + '</b>'
                + '<p class="hint" style="margin:4px 0 0">' + esc(sug.why) + ' · مكتوب من الصفر · جديد · source: null · ' + arNum(nd2.players_min) + '–' + arNum(nd2.players_max) + ' لاعب · ' + esc(nd2.area || '') + '</p>'
                + '<button class="btn ghost sm" style="margin-top:8px" onclick="EPD.pickComp(\'' + uid + '\',\'' + p.k + '\',\'' + nd2.id + '\',\'جديد\')">اعتمده كتمرين جديد</button></div>';
            } else {
              hh += '<div class="gate" style="margin-top:8px">' + esc(sug.why) + '</div>';
            }
          }
          hh += '<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><input id="att_' + p.k + '" inputmode="numeric" placeholder="عدد الحاضرين" style="flex:1;padding:9px;border-radius:10px;border:1px solid var(--line2);background:var(--card2);color:var(--txt)">'
            + '<button class="btn ghost sm" onclick="EPD.findComp(\'' + uid + '\',\'' + p.k + '\')">اقترح من المكتبة</button></div>';
          hh += '<div id="compout_' + p.k + '"></div>';
          if (picked) {
            hh += '<div class="card tight" style="margin-top:8px"><b style="font-size:13.5px">مختار: ' + esc(drillName(picked)) + '</b> <span class="badge org">ببديل</span>'
              + '<button class="chip" style="margin-inline-start:8px" onclick="EPD.clearComp(\'' + uid + '\',\'' + p.k + '\')">امسح</button></div>';
          }
          hh += '<p class="hint" style="margin:8px 0 0">قاعدة السحب: نفس كود الهدف + السن المناسب + أقل عدد لاعبين ≤ الحضور. أكواد الأهداف والسن موجودة في فهرس المكتبة (٥٩٠ تمرين). أي اختيار بيتحسب «ببديل» لحد تأكيدك.</p>';
        }
        }
      }
      hh += '</div>';
    });

    }
    hh += '<h2>الحضور</h2><div class="card">';
    var ros = roster();
    if (!ros.length) hh += '<p class="mut" style="margin:0">مفيش لاعبين. <a href="#/season">ضيفهم من سجل الموسم</a>.</p>';
    else {
      var att = rec.att || {};
      ros.forEach(function (p) {
        var v = att[p.id];
        hh += '<div class="kv"><b style="min-width:120px">' + esc(p.name) + '</b><span style="flex:1"></span>'
          + '<button class="chip' + (v === 1 ? ' on' : '') + '" onclick="EPD.att(\'' + uid + '\',\'' + p.id + '\',1)">حضر</button>'
          + '<button class="chip' + (v === 0 ? ' on' : '') + '" onclick="EPD.att(\'' + uid + '\',\'' + p.id + '\',0)">غاب</button></div>';
      });
    }
    hh += '</div>';

    hh += '<h2>ملاحظة المدرب</h2><div class="card"><textarea rows="3" onchange="EPD.note(\'' + uid + '\',this.value)" placeholder="ملاحظة على الوحدة">' + esc(rec.note || '') + '</textarea>'
      + '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn org" onclick="EPD.closeUnit(\'' + uid + '\')">اقفل الوحدة كمنفذة</button>'
      + '<a class="btn ghost" href="#/epd/daily/' + encodeURIComponent(uid) + '">التحليل اليومي</a></div></div>';
    return hh;
  }

  function contentCard(d, uid) {
    var hh = back(uid ? '#/epd/unit/' + encodeURIComponent(uid) : '#/epd', uid ? 'الوحدة' : 'منظومة التطوير');
    if (window.epdReadyBadge) { try { hh += epdReadyBadge(d.id); } catch (x) { } }
    hh += '<h1>' + esc(d.name_ar) + '</h1><p class="mut">' + esc(d.name_en || '') + ' · ' + esc(d.goal_code || '') + ' · سن ' + arNum(d.age_min) + ' لـ' + arNum(d.age_max) + '</p>';
    hh += '<div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">' + clsBadge(d.classification === 'original' ? 'أصلي' : d.classification === 'adapted' ? 'مكيّف' : d.classification === 'substitute' ? 'بديل' : d.classification === 'new' ? 'جديد' : 'غير قابل للتحقق')
      + badge('من ' + arNum(d.players_min) + ' لـ' + arNum(d.players_max) + ' لاعب') + (d.source ? badge('المصدر: ' + esc(d.source)) : badge('مكتوب من الصفر')) + '</div>'
      + (d.area ? '<p class="hint" style="margin:8px 0 0">المساحة: ' + esc(d.area) + '</p>' : '') + '</div>';
    /* EPD visual layer: «افهم التمرين قبل ما تنفذه» + «شاهد التمرين عمليًا» */
    if (window.epdEnsure) { try { epdEnsure(); } catch (e) { } }
    if (window.epdExplainHTML) { try { hh += epdExplainHTML(d); if (window.epdNotesById) hh += epdNotesById(d.id); hh += epdVideoHTML(d); } catch (e) { } }
    var rows = [['موقف المباراة', d.match_situation_ar], ['الهدف الفني', d.technical_goal_ar], ['الهدف التكتيكي', d.tactical_goal_ar], ['التنظيم', d.organization_ar], ['حركة اللاعبين والكرة', d.movement_ar], ['دور المدرب', d.coach_role_ar], ['الأدوات', (Array.isArray(d.equipment) ? d.equipment : (d.equipment ? String(d.equipment).split(/\s*[·،,]\s*/).filter(Boolean) : [])).join(' · ')], ['تصعيب', d.harder_ar], ['تسهيل', d.easier_ar], ['قياس النجاح', d.success_measure_ar], ['لو العدد أقل', d.players_short_ar], ['لو العدد أكبر', d.players_over_ar], ['بحث الفيديو', d.video_query]];
    hh += '<div class="card">' + rows.map(function (r) { return '<div class="kv" style="align-items:flex-start"><b style="min-width:130px">' + esc(r[0]) + '</b><span style="flex:1;font-size:13px">' + esc(r[1] || '—') + '</span></div>'; }).join('') + '</div>';
    if (d.steps_ar && d.steps_ar.length) hh += '<h2>الخطوات</h2><div class="card"><ol style="margin:0;padding-inline-start:20px;font-size:13.5px">' + d.steps_ar.map(function (s) { return '<li style="margin:5px 0">' + esc(s) + '</li>'; }).join('') + '</ol></div>';
    var dp2 = dupOf(d.id);
    if (dp2) {
      var pickedAlt = ((st().alt || {})[String(uid || '') + '|' + d.id]) || null;
      hh += '<h2>تكرار في الخطة</h2><div class="card" style="border-color:#B45309">'
        + '<p style="margin:0;font-size:13.5px"><b>التمرين ده مستخدم في ' + arNum(dp2.uses) + ' خانات:</b> ' + dp2.usedIn.map(function (x) { return 'أسبوع ' + arNum(x.week) + ' · حصة ' + esc(x.session) + ' · ' + esc(x.block); }).join(' · ') + '</p>'
        + '<p class="hint" style="margin:6px 0 0">التكرار حقيقي في الخطة المصدر، ومش مغطّى باختلاف صياغة.</p>';
      if (dp2.alt) {
        hh += '<div class="card tight" style="margin-top:8px"><b style="font-size:13px">بديل من المكتبة: ' + esc(dp2.alt.name) + '</b>'
          + '<p class="hint" style="margin:4px 0 0">نفس كود الهدف ' + esc(dp2.code) + ' + السن ' + arNum(11) + ' + العدد · مرشحين ' + arNum(dp2.altCount) + '</p>'
          + (pickedAlt
            ? '<p style="margin:6px 0 0;font-size:13px"><span class="badge org">ببديل</span> مختار: ' + esc(drillName(pickedAlt)) + ' <button class="chip" onclick="EPD.clearAlt(\'' + d.id + '\',\'' + uid + '\')">امسح</button></p>'
            : '<button class="btn ghost sm" style="margin-top:8px" onclick="EPD.pickAlt(\'' + uid + '\',\'' + d.id + '\',\'' + dp2.alt.id + '\')">اعتمده كـ«ببديل»</button>')
          + '</div>';
      } else {
        hh += '<p style="margin:8px 0 0;font-size:13px">مفيش بديل مطابق — نفس التمرين مستخدم في أسبوعين.</p>';
      }
      hh += '</div>';
    }
    if (d.errors_fix_ar && d.errors_fix_ar.length) hh += '<h2>أخطاء وتصحيح</h2><div class="card">' + d.errors_fix_ar.map(function (e) { return '<div class="kv" style="align-items:flex-start"><b style="min-width:120px">' + esc(e.error) + '</b><span style="flex:1;font-size:13px">' + esc(e.fix) + '</span></div>'; }).join('') + '</div>';
    return hh;
  }

  function ndNote(d) {
    var hh = '<h2>حالة التمرين</h2><div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">'
      + badge('جديد', 'vio') + badge('source: null') + badge('جاهز للتدريب', 'grn') + badge(arNum(d.minutes) + ' دقيقة في الملف') + '</div>';
    if (d.plan_slot) hh += '<p class="hint" style="margin:8px 0 0">الخانة في خطة ٢٠١٥: أسبوع ' + arNum(d.plan_slot.week) + ' · حصة ' + esc(d.plan_slot.session) + ' · ' + esc(d.plan_slot.block) + ' · كود ' + esc(d.plan_slot.goal) + '</p>';
    hh += '<p class="hint" style="margin:6px 0 0">مدة البلوك في العقد ٢٥ دقيقة للرئيسي و١٠ للمواجهة. مدة التمرين في الملف ' + arNum(d.minutes) + ' دقيقة' + (+d.minutes !== (d.phase === 'main' ? 25 : 10) ? ' — <b>فرق مسجّل ومحتاج قرار</b>' : '') + '.</p>';
    hh += '<p class="hint" style="margin:6px 0 0">حقل replaces: <b>null</b> — <b>غير قابل للتحقق</b> · الربط بالمكان من صف الخطة (أسبوع + حصة + بلوك).</p>';
    if (d.timing_ar) hh += '<p class="hint" style="margin:6px 0 0">توزيع الوقت: ' + esc(d.timing_ar) + '</p>';
    if (Array.isArray(d.timing_parts) && d.timing_parts.length) {
      hh += '<div style="margin-top:6px">' + d.timing_parts.map(function (t) { return '<span class="chip" style="margin:3px 3px 0 0">' + esc(t.label || t.name || '') + ' · ' + arNum(t.minutes) + ' د</span>'; }).join('') + '</div>';
    }
    return hh + '</div>';
  }
  function fill() { return window.MIDMAR_EPD_FILL || { enrich: {}, comp: {}, timing: {}, newDrills: {} }; }
  function nDrill(did) {
    var N = window.MIDMAR_EPD_NDRILLS || {};
    if ((N.byId || {})[did]) return N.byId[did];
    var full = (N.byCode || {})[did];
    return full ? (N.byId || {})[full] : null;
  }
  function newDrill(did) {
    var nd = fill().newDrills || {};
    var hit = null;
    Object.keys(nd).forEach(function (uid) { if (nd[uid] && nd[uid].id === did) hit = nd[uid]; });
    return hit;
  }

  /* ---------------- بطاقة التمرين ٢٢ حقل ---------------- */
  function cardPage(did, uid) {
    var d = dbyid()[did];
    if (!d) {
      var cd = (content().drills || {})[did];
      if (cd) return contentCard(cd, uid);
      var nrd = nDrill(did);
      if (nrd) return contentCard(nrd, uid) + ndNote(nrd);
      var nd = newDrill(did);
      if (nd) return contentCard(nd, uid);
    }
    if (!d) {
      return back(uid ? '#/epd/unit/' + encodeURIComponent(uid) : '#/epd', uid ? 'الوحدة' : 'منظومة التطوير')
        + '<h1>تمرين جديد لسه مالوش مواصفة</h1><p class="mut">المعرّف <bdi dir="ltr">' + esc(did) + '</bdi> موجود في خطة المصدر، ومش موجود في مكتبة التمارين.</p>'
        + '<div class="card"><p class="mut" style="margin:0;font-size:13px">التصنيف: جديد · محتاجه يتبني ويتعتمد قبل ما يتحسب تمرينًا جاهزًا.</p></div>';
    }
    if (!window.MIDMAR_DRILL_BOARDS && typeof ensureDrillBoards === 'function') { try { ensureDrillBoards(); } catch (e) { } }
    var hasBoard = window.MIDMAR_DRILL_BOARDS ? !!window.MIDMAR_DRILL_BOARDS[did] : null;
    var val = {
      n: d.n, block: d.block, week: uid || '—', goal: d.goal, goalTactic: null, situation: null,
      players: d.players, space: d.setup, equipment: d.equipment, board: hasBoard ? 'موجود' : null,
      steps: d.setup, playerMove: null, ballMove: null, roles: null, coachSays: d.coaching_points,
      errors: d.errors, fix: d.errors, hard: d.progress, easy: d.regress, alts: null,
      success: d.success, next: null, hw: null
    };
    var en = (fill().enrich || {})[String(uid || '') + '|' + did] || {};
    var enSrc = {};
    var A = function (t) { try { return (typeof arNum === 'function') ? arNum(String(t)) : t; } catch (x) { return t; } };
    if (en.tactic) { val.goalTactic = A(en.tactic); enSrc.goalTactic = en.tacticSrc; }
    if (en.next) { val.next = A(en.next); enSrc.next = en.nextSrc; }
    if (en.alts) { val.alts = A(en.alts); enSrc.alts = en.altsSrc; }
    var wr = ((window.MIDMAR_EPD_WRITTEN || {}).byId || {})[did] || null;
    if (wr) {
      var WS = 'ملف الكتابة (٢٠١٥)';
      if (wr.match_situation_ar) { val.situation = A(wr.match_situation_ar); enSrc.situation = WS; }
      if (wr.movement_ar) { val.playerMove = A(wr.movement_ar); enSrc.playerMove = WS; }
      if (wr.ball_move_ar) { val.ballMove = A(wr.ball_move_ar); enSrc.ballMove = WS; }
      if (wr.roles_ar) { val.roles = A(wr.roles_ar); enSrc.roles = WS; }
      if (wr.homework_ar) { val.hw = A(wr.homework_ar); enSrc.hw = WS; }
    }
    var missing = (D.cardFields || []).filter(function (f) { return val[f[0]] == null || val[f[0]] === '' || (Array.isArray(val[f[0]]) && !val[f[0]].length); });
    var hh = back(uid ? '#/epd/unit/' + encodeURIComponent(uid) : '#/epd', uid ? 'الوحدة' : 'منظومة التطوير');
    if (window.epdReadyBadge) { try { hh += epdReadyBadge(d.id); } catch (x) { } }
    hh += '<h1>' + esc(d.n) + '</h1><p class="mut">' + esc(d.topic || '') + ' · ' + ((d.minutes || d.duration) ? arNum(d.minutes || d.duration) + ' دقيقة' : 'المدة مش في المصدر') + ' · ' + esc(d.block || '') + '</p>';
    hh += '<div class="card"><div style="display:flex;gap:8px;flex-wrap:wrap">' + clsBadge(drillCls(did)) + badge(arNum(missing.length) + ' حقل مش في المصدر') + '</div></div>';
    hh += dupBlock(did, uid);
    if (hasBoard === null) hh += '<div class="gate">الرسم بيتحمّل.</div>';
    if (hasBoard) {
      hh += '<details class="card"><summary style="cursor:pointer;font-weight:800;font-size:14px">الرسم التوضيحي</summary><div style="margin-top:8px" class="dboard">' + window.MIDMAR_DRILL_BOARDS[did].svg + '</div></details>';
    }
    hh += '<h2>البطاقة (٢٢ حقل)</h2><div class="card">';
    var own = (st().card || {})[did] || {};
    (D.cardFields || []).forEach(function (f) {
      var v = own[f[0]] != null && own[f[0]] !== '' ? own[f[0]] : val[f[0]];
      var empty = (v == null || v === '' || (Array.isArray(v) && !v.length));
      var txt = empty ? '' : (Array.isArray(v) ? v.join(' · ') : String(v));
      hh += '<div class="kv" style="align-items:flex-start"><b style="min-width:120px">' + esc(f[1]) + '</b><span style="flex:1;font-size:13px' + (empty ? ';color:var(--dim)' : '') + '">' + (empty ? 'مش في المصدر' : esc(txt)) + (enSrc[f[0]] ? '<br><span class="mut" style="font-size:11px">المصدر: ' + esc(enSrc[f[0]]) + '</span>' : '') + '</span></div>';
      if (empty) {
        hh += '<p class="hint" style="margin:0 0 4px">المصدر مبيذكرش الحقل ده — سجّله بنفسك.</p>'
          + '<input placeholder="اكتبه هنا" value="' + esc(own[f[0]] || '') + '" onchange="EPD.setField(\'' + did + '\',\'' + f[0] + '\',this.value)" style="margin:0 0 10px">';
      }
    });
    hh += '</div>';
    var pm = String(d.players || '').match(/([\u0660-\u0669\d]+)/g);
    var pmin = pm && pm.length ? pm[0] : null, pmax = pm && pm.length > 1 ? pm[pm.length - 1] : (pm && pm.length ? pm[0] : null);
    var ad = (st().adapt || {})[did + '|' + (uid || '')] || '';
    hh += '<h2>عدد اللاعبين والتكيّف</h2><div class="card">'
      + '<div class="kv"><b style="min-width:120px">عدد اللاعبين في المصدر</b><span>' + esc(d.players || 'غير محدد في المصدر') + '</span></div>'
      + '<div class="kv"><b style="min-width:120px">أقل عدد صالح</b><span>' + (pmin ? arNum(pmin) : 'غير محدد في المصدر') + '</span></div>'
      + '<div class="kv"><b style="min-width:120px">أكبر عدد صالح</b><span>' + (pmax ? arNum(pmax) : 'غير محدد في المصدر') + '</span></div>'
      + '<p class="hint" style="margin:8px 0 4px">مفيش عدد ثابت لأي فئة: العدد بيتحدد في كل حصة، والتكيّف بيتسجل هنا.</p>'
      + '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'
      + ['بديل من نفس كود الهدف', 'تصغير المساحة', 'تقسيم لمجموعتين', 'تمرين تاني'].map(function (o) {
        return '<button class="chip' + (ad === o ? ' on' : '') + '" onclick="EPD.setAdapt(\'' + did + '\',\'' + (uid || '') + '\',\'' + o + '\')">' + o + '</button>';
      }).join('') + '</div></div>';
    if (missing.length) hh += '<div class="gate">' + arNum(missing.length) + ' حقل محتاج محتوى جديد. ممنوع يتكتب تخمين: الحقول دي بتتملأ لما المحتوى يتبني ويتعتمد.</div>';
    return hh;
  }

  /* ---------------- GAME INTELLIGENCE ---------------- */
  function gamePage() {
    var e = st(); var sc = e.scrim || {};
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>GAME INTELLIGENCE · تنظيم اللعب والتقسيمة</h1>';
    hh += '<p class="mut">قواعد التقسيمة المنظمة: ١٤ بند. بتتطبق على كل تقسيمة في آخر الوحدة.</p>';
    hh += '<div class="card">';
    (D.scrimmage ? D.scrimmage.rules : []).forEach(function (r) {
      hh += '<div class="kv" style="align-items:flex-start"><b style="min-width:130px">' + esc(r[1]) + '</b><span style="flex:1;font-size:12.5px">' + esc(r[2]) + '</span></div>';
    });
    hh += '</div>';
    hh += '<h2>توزيع الفرق حسب الحضور</h2><div class="card">'
      + '<p class="mut" style="margin:0 0 8px;font-size:12.5px">مفيش عدد ثابت: اكتب عدد الحاضرين النهاردة والمساحة بتتحسب من قاعدة الورشة (٣٠ م² للاعب في اللعب الصغير، ٤٠ في الكبير).</p>'
      + '<div style="display:flex;gap:8px;align-items:center"><input id="scP" inputmode="numeric" placeholder="عدد الحاضرين" style="flex:1;padding:10px;border-radius:12px;border:1px solid var(--line2);background:var(--card2);color:var(--txt)">'
      + '<button class="btn org sm" onclick="EPD.calcTeams()">احسب</button></div><div id="scOut" style="margin-top:10px"></div></div>';
    hh += '<h2>سيناريو تقسيمة</h2><div class="card">'
      + '<label class="hint">عدد اللاعبين في كل فريق</label><input id="scN" value="' + esc(sc.n || '') + '" placeholder="مثال: ٤ ضد ٤" style="margin:6px 0 10px">'
      + '<label class="hint">المساحة</label><input id="scA" value="' + esc(sc.a || '') + '" placeholder="مثال: ٣٠ × ٢٠" style="margin:6px 0 10px">'
      + '<label class="hint">القاعدة اللي بتفرض السلوك</label><input id="scR" value="' + esc(sc.r || '') + '" placeholder="مثال: هدف بلمستين بس" style="margin:6px 0 10px">'
      + '<label class="hint">هدف كل فريق</label><input id="scG" value="' + esc(sc.g || '') + '" placeholder="مثال: ٦ تمريرات متتالية = نقطة" style="margin:6px 0 10px">'
      + '<button class="btn org block" onclick="EPD.saveScrim()">احفظ السيناريو</button></div>';
    if (sc.saved) hh += '<div class="gate">السيناريو محفوظ.</div>';
    hh += '<h2>تمارين نوع «لعب»</h2><div class="card"><p class="mut" style="margin:0 0 8px;font-size:13px">التمارين اللي نوعها لعبة أو موقف لعب في المكتبة.</p><a class="btn ghost block" href="#/lib/football">افتح مكتبة كرة القدم</a></div>';
    return hh;
  }

  /* ---------------- ملف اللاعب ---------------- */
  function playersPage() {
    var ros = roster(); var e = st();
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>ملف اللاعب</h1><p class="mut">حضور · اختبارات · مراكز · تطور</p>';
    if (!ros.length) return hh + '<div class="card"><p class="mut" style="margin:0">مفيش لاعبين. <a href="#/season">ضيفهم من سجل الموسم</a>.</p></div>';
    ros.forEach(function (p) {
      var att = 0, miss = 0;
      Object.keys(e.units).forEach(function (uid) { var a = (e.units[uid].att || {})[p.id]; if (a === 1) att++; if (a === 0) miss++; });
      var pos = e.positions[p.id] || [];
      hh += '<div class="card"><div style="display:flex;gap:8px;align-items:center"><b style="flex:1">' + esc(p.name) + '</b>'
        + badge('حضور ' + arNum(att)) + badge('غياب ' + arNum(miss)) + '</div>'
        + '<p class="mut" style="margin:6px 0 0;font-size:12.5px">' + (p.yob ? esc(p.yob) + ' · ' : '') + (p.cat ? esc(p.cat) + ' · ' : '') + arNum((p.ms || []).length) + ' قياس</p>'
        + '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><a class="btn ghost sm" href="#/season/' + p.id + '">القياسات والتقرير</a>'
        + '<button class="btn ghost sm" onclick="EPD.addPos(\'' + p.id + '\')">أضف ملاحظة مركز</button></div>';
      if (pos.length) hh += '<div style="margin-top:8px">' + pos.map(function (x) {
        return '<div class="kv"><b>' + esc(x.pos) + '</b><span>' + esc(x.note || '') + ' · ' + esc(x.src || '') + '</span></div>';
      }).join('') + '</div>';
      hh += '<p class="hint" style="margin:6px 0 0">' + esc(D.positions.rule) + '</p></div>';
    });
    return hh;
  }

  /* ---------------- التحليل اليومي ---------------- */
  function dailyPage(uid) {
    var e = st();
    var ids = Object.keys(e.units);
    var cur = uid || ids[ids.length - 1] || null;
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>التحليل اليومي</h1>';
    if (!cur) return hh + '<div class="card"><p class="mut" style="margin:0">مفيش وحدة اتفتحت لسه. افتح وحدة من المسار الأول.</p></div>';
    var r = e.daily[cur] || {};
    var u = e.units[cur] || {};
    var att = u.att || {};
    var present = Object.keys(att).filter(function (k) { return att[k] === 1; });
    hh += '<p class="mut">الوحدة: ' + esc(cur) + '</p>';
    hh += '<div class="card"><b>الحضور</b><p class="mut" style="margin:6px 0 0;font-size:13px">' + (present.length ? arNum(present.length) + ' حاضر' : 'مفيش حضور مسجل') + '</p></div>';
    var fields = [['pos', 'الإيجابيات'], ['err', 'الأخطاء المتكررة'], ['star', 'اللاعبون المتميزون'], ['follow', 'لاعبين محتاجين متابعة'], ['hw', 'واجبات ما بعد التدريب'], ['next', 'الخطوة التالية']];
    hh += '<div class="card">';
    fields.forEach(function (f) {
      hh += '<label class="hint">' + f[1] + '</label><textarea rows="2" style="margin:6px 0 10px" onchange="EPD.daily(\'' + cur + '\',\'' + f[0] + '\',this.value)">' + esc(r[f[0]] || '') + '</textarea>';
    });
    hh += '<button class="btn org block" onclick="EPD.saveDaily(\'' + cur + '\')">احفظ التحليل</button></div>';
    return hh;
  }

  /* ---------------- تحليل المباراة ---------------- */
  function matchPage() {
    var e = st();
    var F = [['date', 'التاريخ'], ['opp', 'المنافس'], ['result', 'النتيجة'], ['shape', 'التشكيل والمراكز'],
      ['inpos', 'السلوك الجماعي بالاستحواذ'], ['outpos', 'السلوك دون الكرة'], ['trans', 'التحولات'],
      ['chances', 'خلق الفرص وإنهاؤها'], ['derr', 'الأخطاء الدفاعية'], ['decisions', 'قرارات اللاعبين'],
      ['pros', 'الإيجابيات'], ['cons', 'السلبيات'], ['indiv', 'تحليل فردي للاعبين'], ['goals', 'أهداف التدريب للماتشات الجاية']];
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>تحليل المباراة</h1>';
    var _tid = e.track || '2015'; var _wn = weekNow(_tid);
    var _wk = (weeksOf(_tid) || []).filter(function (x) { return x.n === _wn; })[0];
    var _codes = _wk ? (_wk.goalCodes || []) : [];
    var _conf = (e.matchDraft && e.matchDraft.codes) || [];
    hh += '<div class="card"><b style="font-size:14px">أهداف الأسبوع المرشحة</b>'
      + '<p class="hint" style="margin:6px 0 8px">' + esc(trackById(_tid).label) + ' · أسبوع ' + arNum(_wn) + ' — الربط مقترح، مش قسري.</p>';
    if (!_codes.length) hh += '<p class="mut" style="margin:0;font-size:13px">مفيش أكواد أهداف للأسبوع ده في المصدر.</p>';
    else hh += '<div style="display:flex;flex-wrap:wrap;gap:6px">' + _codes.map(function (c) {
      return '<button class="chip' + (_conf.indexOf(c) >= 0 ? ' on' : '') + '" onclick="EPD.toggleGoal(\'' + c + '\')">' + esc(c) + '</button>';
    }).join('') + '</div><p class="hint" style="margin:8px 0 0">اللي تختاره بيتسجل مع تحليل المباراة كأهداف مؤكدة.</p>';
    hh += '</div>';
    hh += '<div class="card">';
    F.forEach(function (f) {
      if (f[0] === 'date' || f[0] === 'opp' || f[0] === 'result') {
        hh += '<div style="margin-bottom:10px"><label class="hint" style="display:block;margin-bottom:4px">' + f[1] + '</label><input id="mf_' + f[0] + '" style="width:100%"></div>';
      } else {
        hh += '<div style="margin-bottom:10px"><label class="hint" style="display:block;margin-bottom:4px">' + f[1] + '</label><textarea rows="2" id="mf_' + f[0] + '" style="width:100%"></textarea></div>';
      }
    });
    hh += '<button class="btn org block" onclick="EPD.saveMatch()">احفظ تحليل المباراة</button></div>';
    hh += '<h2>التحليلات المحفوظة (' + arNum(e.matches.length) + ')</h2>';
    if (!e.matches.length) hh += '<div class="card"><p class="mut" style="margin:0">مفيش تحليل محفوظ.</p></div>';
    else e.matches.slice().reverse().forEach(function (m) {
      hh += '<div class="card"><div style="display:flex;gap:8px"><b>' + esc(m.opp || 'بدون خصم') + '</b>' + badge(esc(m.result || '—')) + '<span class="mut" style="margin-right:auto;font-size:12px">' + esc(m.date || '') + '</span></div>'
        + '<p class="mut" style="margin:6px 0 0;font-size:12.5px">' + esc((m.goals || '').slice(0, 120)) + '</p></div>';
    });
    return hh;
  }

  /* ---------------- دورة الربط ---------------- */
  function cyclePage() {
    var e = st();
    var opened = Object.keys(e.units).length;
    var closed = Object.keys(e.units).filter(function (k) { return e.units[k].done; }).length;
    var analyses = Object.keys(e.daily).filter(function (k) { return e.daily[k].saved; }).length;
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>دورة الربط</h1><p class="mut">خطة ← تنفيذ ← ملاحظة ← مباراة ← تحليل ← خطة الأسبوع اللي بعده</p>';
    var rows = [['خطة', 'المسار والأسبوع', 'محفوظة في المسار'], ['تنفيذ', arNum(closed) + ' وحدة مقفولة من ' + arNum(opened) + ' مفتوحة', ''], ['ملاحظة', arNum(analyses) + ' تحليل يومي محفوظ', ''], ['مباراة', arNum(e.matches.length) + ' تحليل مباراة', ''], ['خطة الأسبوع اللي بعده', 'بتتقرأ من أهداف التدريب في تحليل المباراة', '']];
    hh += '<div class="card">' + rows.map(function (r) { return '<div class="kv"><b>' + r[0] + '</b><span>' + r[1] + '</span></div>'; }).join('') + '</div>';
    hh += '<div class="gate">الربط بيشتغل على البيانات المحفوظة فعلًا. مفيش ربط تلقائي بأهداف التدريب لسه: ده الجزء اللي محتاج بناء في المرحلة اللي بعده.</div>';
    return hh;
  }

  function setPage() {
    var e = st();
    var hh = back('#/epd', 'منظومة التطوير') + '<h1>إعدادات المسارات</h1>';
    hh += '<div class="card"><label class="hint">المجموعة الحالية</label><div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 14px">';
    D.tracks.forEach(function (t) {
      hh += '<button class="chip' + (e.track === t.id ? ' on' : '') + '" onclick="EPD.setTrack(\'' + t.id + '\')">' + t.label + '</button>';
    });
    hh += '</div><label class="hint">تاريخ بداية الموسم لكل مجموعة</label>';
    D.tracks.forEach(function (t) {
      hh += '<div class="kv"><b style="min-width:110px">' + t.label + '</b><input type="date" value="' + planStart(t.id) + '" onchange="EPD.setStart(\'' + t.id + '\',this.value)" style="flex:1;padding:8px;border-radius:10px;border:1px solid var(--line2);background:var(--card2);color:var(--txt)"></div>';
    });
    hh += '</div>';
    return hh;
  }

  /* ---------------- واجهة ---------------- */
  function view(a, b, c) {
    try {
      if (!a) return dashboard();
      if (a === 'track') return trackPage(b);
      if (a === 'week') return weekPage(b, c);
      if (a === 'unit') return unitPage(decodeURIComponent(b));
      if (a === 'card') return cardPage(decodeURIComponent(b), c ? decodeURIComponent(c) : null);
      if (a === 'game') return gamePage();
      if (a === 'players') return playersPage();
      if (a === 'daily') return dailyPage(b ? decodeURIComponent(b) : null);
      if (a === 'match') return matchPage();
      if (a === 'cycle') return cyclePage();
      if (a === 'set') return setPage();
      return dashboard();
    } catch (x) {
      return '<h1>حصل خطأ في الشاشة</h1><p class="mut">' + esc(String(x && x.message || x)) + '</p>';
    }
  }

  /* ---------------- أفعال ---------------- */
  var API = {
    view: view,
    setTrack: function (id) { st().track = id; saveEpd(); render(); },
    setStart: function (id, v) { st().starts[id] = v; saveEpd(); render(); },
    setMin: function (uid, k, v) { var e = st(); if (!e.minute[uid]) e.minute[uid] = {}; e.minute[uid][k] = Math.max(0, Math.min(180, +v || 0)); saveEpd(); render(); },
    att: function (uid, pid, v) { var e = st(); if (!e.units[uid]) e.units[uid] = {}; if (!e.units[uid].att) e.units[uid].att = {}; e.units[uid].att[pid] = v; e.units[uid].open = 1; saveEpd(); render(); },
    note: function (uid, v) { var e = st(); if (!e.units[uid]) e.units[uid] = {}; e.units[uid].note = v; saveEpd(); },
    closeUnit: function (uid) { var e = st(); if (!e.units[uid]) e.units[uid] = {}; e.units[uid].done = 1; saveEpd(); showMsg('الوحدة اتقفلت كمنفذة'); render(); },
    toggleHw: function (k, id) { var e = st(); if (!e.hw[k]) e.hw[k] = {}; e.hw[k][id] = !e.hw[k][id]; saveEpd(); render(); },
    daily: function (uid, f, v) { var e = st(); if (!e.daily[uid]) e.daily[uid] = {}; e.daily[uid][f] = v; saveEpd(); },
    saveDaily: function (uid) { var e = st(); if (!e.daily[uid]) e.daily[uid] = {}; e.daily[uid].saved = 1; saveEpd(); showMsg('التحليل اتحفظ'); render(); },
    saveScrim: function () { var e = st(); e.scrim = { n: ($('scN') || {}).value || '', a: ($('scA') || {}).value || '', r: ($('scR') || {}).value || '', g: ($('scG') || {}).value || '', saved: 1 }; saveEpd(); showMsg('السيناريو اتحفظ'); render(); },
    addPos: function (pid) {
      var pos = prompt('المركز (مثال: ظهير أيمن)'); if (!pos) return;
      var note = prompt('الملاحظة من التدريب أو المباراة') || '';
      var src = prompt('المصدر: تدريب ولا مباراة') || '';
      var e = st(); if (!e.positions[pid]) e.positions[pid] = [];
      e.positions[pid].push({ pos: pos, note: note, src: src });
      saveEpd(); showMsg('الملاحظة اتضافت'); render();
    },
    calcTeams: function () {
      var el = $('scP'); var n = parseInt(String((el || {}).value || '').replace(/[^0-9]/g, ''), 10);
      var box = $('scOut'); if (!box) return;
      if (!n || n < 4) { box.innerHTML = '<p class="mut" style="margin:0;font-size:13px">اكتب عدد ٤ على الأقل.</p>'; return; }
      var t = Math.floor(n / 2), rest = n % 2;
      var small = n * 30, big = n * 40;
      var hh2 = '<div class="kv"><b style="min-width:120px">فريقان</b><span>' + arNum(t) + ' ضد ' + arNum(t) + (rest ? ' · لاعب يتبدل كل ٣ دقايق' : '') + '</span></div>'
        + '<div class="kv"><b style="min-width:120px">ثلاث فرق</b><span>' + arNum(Math.floor(n / 3)) + ' × ٣ · الفريق اللي بره يلعب دور الحكام المساعدين</span></div>'
        + '<div class="kv"><b style="min-width:120px">المساحة (صغير)</b><span>' + arNum(small) + ' م² · مثال ' + arNum(Math.round(Math.sqrt(small * 1.5))) + ' × ' + arNum(Math.round(Math.sqrt(small / 1.5))) + ' م</span></div>'
        + '<div class="kv"><b style="min-width:120px">المساحة (كبير)</b><span>' + arNum(big) + ' م² · مثال ' + arNum(Math.round(Math.sqrt(big * 1.5))) + ' × ' + arNum(Math.round(Math.sqrt(big / 1.5))) + ' م</span></div>'
        + '<p class="hint" style="margin:8px 0 0">الأرقام محسوبة من قاعدة الورشة نفسها، مش قياس ملعب. لو المساحة الحقيقية أقل، صغّرها أو قسّم لمجموعتين.</p>';
      box.innerHTML = hh2;
    },
    findComp: function (uid, k) {
      var el = $('att_' + k); var n = parseInt(String((el || {}).value || '').replace(/[^0-9]/g, ''), 10) || 0;
      var box = $('compout_' + k); if (!box) return;
      var ctx = unitCtx(uid);
      var res = compCandidates(n, ctx.codes, ctx.age);
      if (!res.list.length) { box.innerHTML = '<div class="gate">مفيش تمرين مطابق في المكتبة.</div>'; return; }
      box.innerHTML = '<div class="card" style="margin-top:8px"><b style="font-size:13px">مرشحين (' + arNum(res.total) + ') — نفس كود الهدف + السن + العدد</b>'
        + '<p class="hint" style="margin:6px 0 8px">أكواد الأسبوع: ' + (ctx.codes.length ? ctx.codes.join(' · ') : 'مفيش') + ' · السن ' + arNum(ctx.age) + '</p>'
        + res.list.map(function (c) {
          return '<div class="kv"><b style="min-width:60px">' + arNum(c.min) + (c.max !== c.min ? '–' + arNum(c.max) : '') + '</b><span style="flex:1;font-size:12.5px">' + esc(c.n) + '<br><span class="mut">' + esc(c.topic) + ' · ' + esc(c.g) + ' · سن ' + esc(c.band) + '</span></span>'
            + '<button class="chip" onclick="EPD.pickComp(\'' + uid + '\',\'' + k + '\',\'' + c.id + '\')">اختار</button></div>';
        }).join('') + '</div>';
    },
    pickComp: function (uid, k, did, kind) {
      var e = st(); if (!e.units[uid]) e.units[uid] = {};
      e.units[uid].comp = did; e.units[uid].compKind = kind || 'ببديل';
      saveEpd(); showMsg(kind === 'جديد' ? 'اتسجل كتمرين جديد — محتاج تأكيدك' : 'اتسجل كـ«ببديل» — محتاج تأكيدك'); render();
    },
    pickAlt: function (uid, did, altId) {
      var e = st(); if (!e.alt) e.alt = {}; e.alt[uid + '|' + did] = altId;
      saveEpd(); showMsg('اتسجل كـ«ببديل» — محتاج تأكيدك'); render();
    },
    clearAlt: function (did, uid) { var e = st(); if (e.alt) delete e.alt[uid + '|' + did]; saveEpd(); render(); },
    clearComp: function (uid, k) { var e = st(); if (e.units[uid]) { delete e.units[uid].comp; delete e.units[uid].compKind; } saveEpd(); render(); },
    setAdapt: function (did, uid, v) { var e = st(); if (!e.adapt) e.adapt = {}; e.adapt[did + '|' + uid] = v; saveEpd(); showMsg('التكيّف اتسجل'); render(); },
    setField: function (did, k, v) { var e = st(); if (!e.card) e.card = {}; if (!e.card[did]) e.card[did] = {}; e.card[did][k] = v; saveEpd(); showMsg('اتحفظ'); },
    toggleGoal: function (c) {
      var e = st(); if (!e.matchDraft) e.matchDraft = { codes: [] };
      var i = e.matchDraft.codes.indexOf(c);
      if (i >= 0) e.matchDraft.codes.splice(i, 1); else e.matchDraft.codes.push(c);
      saveEpd(); render();
    },
    saveMatch: function () {
      var F = ['date', 'opp', 'result', 'shape', 'inpos', 'outpos', 'trans', 'chances', 'derr', 'decisions', 'pros', 'cons', 'indiv', 'goals'];
      var m = {};
      F.forEach(function (k) { var el = $('mf_' + k); m[k] = el ? el.value : ''; });
      if (!m.opp && !m.date) { showMsg('اكتب المنافس أو التاريخ'); return; }
      var e = st(); m.id = 'm' + Date.now();
      m.week = (e.track || '2015') + '|' + weekNow(e.track || '2015');
      m.codes = (e.matchDraft && e.matchDraft.codes) || [];
      e.matches.push(m); delete e.matchDraft; saveEpd(); showMsg('تحليل المباراة اتحفظ'); render();
    }
  };
  window.EPD = API;
  window.MIDMAR_EPD_UI = { view: view };
})();
