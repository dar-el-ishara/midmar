/* ===== محرّك الحصة: يبني حصة من بيانات المكتبة، محليًا وبلا إنترنت ===== */
(function () {
  /* الفئات الحقيقية في المكتبة: تسخين · رئيسي · تهدئة */
  var BLOCKS = ['تسخين', 'رئيسي', 'رئيسي', 'تهدئة'];
  var DEFAULT_PROFILE = { players: 14, balls: 18, cones: 24, goals: 4, bibs: 12, barriers: 4, flags: 0, pitch_length_m: 40, pitch_width_m: 25, pitch_area_m2: 1000 };
  var COOLDOWN = { builtin: true, name_ar: 'تهدئة عامة', minutes: 7, steps: ['جري خفيف ٢ دقيقة', 'تمدد للعضلات اللي اشتغلت ٣ دقايق', 'سؤال للمدرب يقوله للاعيبة ٢ دقيقة'] };
  var SPLIT = { 45: [10, 15, 10, 10], 60: [10, 20, 15, 15], 75: [15, 25, 20, 15], 90: [15, 30, 25, 20] };
  function lib() {
    var P = window.MIDMAR_LIBRARY_PACK || {}, c = P.centers || {}, out = [];
    for (var k in c) out = out.concat(c[k].drills || []);
    return out;
  }
  function num(v) { var m = String(v == null ? '' : v).match(/[0-9٠-٩]+/); if (!m) return null; return parseInt(m[0].replace(/[٠-٩]/g, function (ch) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(ch)); }), 10); }
  function ageBandOf(a) { if (!a) return null; var n = num(a); if (n === null) return null; return n <= 8 ? 'البراعم' : (n <= 11 ? 'التأسيس' : 'الشباب'); }
  /* المدى العمري الحقيقي: age_min/age_max. الشرائح (age/phase) للعرض بس. */
  function ageBounds(d) {
    if (!d || d.age_min == null || d.age_max == null) return null;
    var lo = Number(d.age_min), hi = Number(d.age_max);
    if (!isFinite(lo) || !isFinite(hi)) return null;
    return [lo, hi];
  }
  function fitsAge(d, age) {
    var b = ageBounds(d);
    if (!b) return true; /* تمرين من غير مدى مسجل: مش بيتفلتر بالسن */
    return age >= b[0] && age <= b[1];
  }
  function family(g) { return String(g || '').charAt(0).toUpperCase(); }
  /* fail-closed: التمرين مايترشحش لو هدفه unknown أو مش مصنّف */
  function eligible(d) {
    if (!d) return false;
    if (d.goal_unmapped) return false;
    if (String(d.goal_state || '') === 'none') return false;
    if (!d.goal_id && !d.principle_id) return false;
    return true;
  }
  function sizeRank(cls) { return ({ 'صغير': 1, 'متوسط': 2, 'كبير': 3 })[String(cls || '').trim()] || 0; }
  /* سماحية ٢٥٪ في المساحة: قبول مقاس واحد فرق */
  function spaceOk(d, o) {
    var sr = sizeRank(d.pitch_size_class); if (!sr) return null;
    var want = o.space || 2, diff = Math.abs(sr - want);
    return diff === 0 ? 0 : (diff === 1 ? 1 : 2);
  }
  function score(d, o) {
    var s = 0, why = [];
    if (o.goal && d.goal_id === o.goal) { s += 40; why.push('نفس هدف الحصة'); }
    else if (o.goal && d.goal_id_2 === o.goal) { s += 30; why.push('بيخدم هدف الحصة كهدف تاني'); }
    if (o.principle && d.principle_id === o.principle) { s += 20; why.push('على المبدأ الأساسي للهدف'); }
    else if (o.principle && d.principle_id_2 === o.principle) { s += 10; why.push('المبدأ داخل فيه كهدف تاني'); }
    var pm = num(d.players_min), px = num(d.players_max), np = o.players || 14;
    if (pm !== null && px !== null) {
      if (np >= pm && np <= px) { s += 20; why.push('بيشتغل بـ' + np + ' لاعب زي عددك'); }
      else if (np >= pm - 2 && np <= px + 4) { s += 12; why.push('قريب من عدد لاعيبتك'); }
    }
    var sp = spaceOk(d, o);
    if (sp === 0) { s += 15; why.push('مساحته على مقاس ملعبك'); }
    else if (sp === 1) { s += 8; why.push('مساحته قريبة من ملعبك'); }
    var _b = ageBounds(d);
    if (o.age && _b && o.age >= _b[0] && o.age <= _b[1]) { s += 15; why.push('مناسب لسن ' + o.age); }
    else if (!o.age) { var ab = ageBandOf(d.age); if (o.band && ab === o.band) { s += 15; why.push('مناسب لسن ' + o.band); } }
    if (d.coaching_points && d.coaching_points.length) s += 5;
    if (d.errPairs && d.errPairs.length) s += 5;
    return { s: s, why: why };
  }
  function byBlock(list, block) { return list.filter(function (d) { return String(d.block || '').indexOf(block) >= 0; }); }
  function matchMode(d, o, mode) {
    if (mode === 'goal') return (d.goal_id === o.goal) || (d.goal_id_2 === o.goal);
    if (mode === 'family') return family(d.goal_id) === family(o.goal) || family(d.goal_id_2) === family(o.goal);
    if (mode === 'principle') return d.principle_id === o.principle;
    if (mode === 'both') { var gm = (d.goal_id === o.goal) || (d.goal_id_2 === o.goal); return gm && (d.principle_id === o.principle || d.principle_id_2 === o.principle); }
    if (mode === 'principle2') return d.principle_id === o.principle || d.principle_id_2 === o.principle;
    return true; /* تهدئة عامة */
  }
  function pick(list, o, used, twins, prevPrinciple, mode) {
    var best = null;
    list.forEach(function (d) {
      if (!eligible(d)) return;
      if (used[d.id]) return;
      if (d.twin_of && (twins[d.twin_of] || used[d.twin_of])) return;
      if (d.id && twins[d.id]) return;
      if (prevPrinciple && d.principle_id && d.principle_id === prevPrinciple && d.principle_id_2 === prevPrinciple) return;
      if (!matchMode(d, o, mode)) return;
      if (o.age && !fitsAge(d, o.age)) return;
      var r = score(d, o);
      if (!best || r.s > best.r.s) best = { d: d, r: r };
    });
    return best;
  }
  /* المبدأ اللي أساسي في أقل من ٥ تمارين: بنوسّع للي فيه كهدف تاني، ونقولها */
  function principleWidened(all, o) {
    if (!o.principle) return false;
    var prim = all.filter(function (d) { return d.principle_id === o.principle; }).length;
    return prim < 5;
  }

  /* ===== الأدوات والمساحة: فحص إمكانية التنفيذ ===== */
  function ceilDiv(a, b) { return Math.ceil(a / Math.max(1, b)); }
  function checkFit(d, p) {
    var r = d && d.req;
    if (!r) return { status: 'blocked', reason: 'أدواته مش متسجلة', need: null };
    var pl = (p && p.players) || 14;
    var maxP = r.max_players || num(d.players_max) || 0;
    var minP = r.min_players || num(d.players_min) || 0;
    if (minP && minP > pl) return { status: 'impossible', reason: 'محتاج ' + minP + ' لاعب على الأقل وعندك ' + pl };
    var stations = maxP ? Math.min(4, ceilDiv(pl, maxP)) : 1;
    var area = (p && p.pitch_area_m2) || 800;
    var avail = area;
    var need = { stations: stations };
    var mode = r.balls_mode, b = r.balls;
    if (b == null) return { status: 'blocked', reason: 'عدد الكور مش متسجل', need: null };
    if (mode === 'none') need.balls = 0;
    else if (mode === 'per_player') need.balls = b * pl;
    else if (mode === 'per_pair') need.balls = b * Math.ceil(pl / 2);
    else if (mode === 'total') need.balls = b * stations;
    else need.balls = b * stations; /* one / per_group */
    var cones = (r.cones != null) ? r.cones : 4;
    need.cones = cones * stations;
    need.flags = (r.flags || 0) * stations;
    need.goals = (r.goals || 0) * stations;
    need.barriers = (r.barriers || 0) * stations;
    need.area_m2 = r.area_m2;
    var shortfall = [];
    if (p && p.balls != null && need.balls > p.balls) shortfall.push('كور (محتاج ' + need.balls + ' · عندك ' + p.balls + ')');
    if (p && p.cones != null && need.cones > p.cones) shortfall.push('أقماع (محتاج ' + need.cones + ' · عندك ' + p.cones + ')');
    if (p && p.goals != null && need.goals > p.goals) shortfall.push('مرامي (محتاج ' + need.goals + ' · عندك ' + p.goals + ')');
    if (p && p.flags != null && need.flags > p.flags) shortfall.push('أعلام (محتاج ' + need.flags + ' · عندك ' + p.flags + ')');
    if (p && p.barriers != null && need.barriers > p.barriers) shortfall.push('حواجز (محتاج ' + need.barriers + ' · عندك ' + p.barriers + ')');
    var areaStatus = null;
    if (need.area_m2 && avail) {
      var ratio = need.area_m2 / avail;
      if (ratio > 1.25) { shortfall.push('مساحة (التمرين ' + Math.round(need.area_m2) + ' م² · عندك ' + Math.round(avail) + ' م²)'); areaStatus = 'blocked'; }
      else if (ratio > 1) areaStatus = 'adapt';
    }
    if (r.quality === 'unknown' && !need.area_m2 && r.area_kind !== 'unmeasured') return { status: 'blocked', reason: 'مساحته مش متسجلة', need: need };
    var est = [];
    if (r.cones == null) est.push('أقماع ' + cones);
    if (r.balls_mode === 'one' || r.balls_mode === 'per_group') est.push('كور ' + need.balls);
    if (r.area_kind !== 'stated_m' && need.area_m2) est.push('مساحة ' + Math.round(need.area_m2) + ' م²');
    if (!need.area_m2) est.push('مساحة غير محددة في المصدر');
    if (shortfall.length) return { status: 'blocked', reason: shortfall.join(' · '), need: need, shortfall: shortfall };
    if (areaStatus === 'adapt') return { status: 'adaptable', reason: 'قلّل المربع من ' + Math.round(need.area_m2) + ' لـ ' + Math.round(avail) + ' م²', need: need, estimated: est };
    return { status: 'fit', need: need, derived: est.length > 0, estimated: est };
  }
  function build(opts) {
    var o = opts || {};
    o.players = o.players || 14;
    o.band = o.band || 'التأسيس';
    var mins = o.minutes || 60;
    var split = SPLIT[mins] || SPLIT[60];
    var all = lib();
    var used = (o.usedIds && typeof o.usedIds === 'object') ? o.usedIds : {};
    var twins = {}, parts = [], level = [], notes = [];
    var prevP = null;
    var widened = principleWidened(all, o);
    BLOCKS.forEach(function (blk, i) {
      var pool = byBlock(all, blk);
      if (o.profile) pool = pool.filter(function (d) { var f = checkFit(d, o.profile); d._fit = f; return f.status === 'fit' || f.status === 'adaptable'; });
      if (!pool.length) { parts.push({ block: blk, minutes: split[i], drill: null, why: 'مفيش تمرين في مرحلة «' + blk + '»' }); return; }
      var modes = [];
      if (o.principle && o.goal) modes.push('both', 'goal', 'family');
      else if (o.principle) modes.push(widened ? 'principle2' : 'principle', 'family');
      else if (o.goal) modes.push('goal', 'family');
      else modes.push('family');
      if (blk === 'تهدئة' || blk === 'تسخين') modes = modes.concat(['any']);
      var p = null, usedMode = null;
      for (var m = 0; m < modes.length && !p; m++) { p = pick(pool, o, used, twins, prevP, modes[m]); usedMode = modes[m]; }
      if (!p && blk === 'تهدئة') { parts.push({ block: blk, minutes: Math.min(COOLDOWN.minutes, split[i]), drill: COOLDOWN, builtin: true, why: 'مفيش تمرين تهدئة مناسب، فالقالب العام: جري خفيف · تمدد · سؤال' }); return; }
      if (!p) { parts.push({ block: blk, minutes: split[i], drill: null, why: 'مفيش تمرين مناسب: مرحلة «' + blk + '» · هدف ' + (o.goal || 'غير محدد') + ' · ' + o.players + ' لاعب · مساحة ' + (o.space === 1 ? 'صغيرة' : o.space === 3 ? 'كبيرة' : 'متوسطة') + ' · سن ' + o.band }); return; }
      used[p.d.id] = 1;
      if (p.d.twin_of) twins[p.d.twin_of] = 1;
      if (p.d.id) twins[p.d.id] = 1;
      prevP = p.d.principle_id || prevP;
      level.push(num(p.d.difficulty) || 1);
      var whyTxt = p.r.why.join(' · ');
      if (usedMode === 'family' && o.goal && p.d.goal_id !== o.goal) whyTxt = (whyTxt ? whyTxt + ' · ' : '') + 'مفيش تمرين على هدف الحصة بالظبط، فده أقرب هدف (' + p.d.goal_id + ')';
      if (usedMode === 'any') whyTxt = (whyTxt ? whyTxt + ' · ' : '') + (blk === 'تسخين' ? 'تسخين عام، مش مربوط بهدف الحصة' : 'تهدئة عامة، مش مربوطة بهدف الحصة');
      if (widened && p.d.principle_id !== o.principle && p.d.principle_id_2 === o.principle) whyTxt = (whyTxt ? whyTxt + ' · ' : '') + 'وسّعنا: المبدأ ده أساسي في تمارين قليلة، فالتمرين ده بيخدمه كهدف تاني';
      parts.push({ block: blk, minutes: split[i], drill: p.d, why: whyTxt, widened: usedMode === 'family' || usedMode === 'any', fit: o.profile ? checkFit(p.d, o.profile) : null });
    });
    var usedMin = parts.reduce(function (a, x) { return a + x.minutes; }, 0);
    if (usedMin < mins) {
      for (var q = parts.length - 1; q >= 0; q--) { if (parts[q].block === 'رئيسي') { parts[q].minutes += (mins - usedMin); break; } }
    }
    var total = parts.reduce(function (a, x) { return a + x.minutes; }, 0);
    var lvl = Math.min.apply(null, level.filter(Boolean).length ? level : [1]);
    var missing = parts.filter(function (p) { return !p.drill; }).length;
    if (widened && parts.some(function (p) { return p.drill && p.drill.principle_id !== o.principle && p.drill.principle_id_2 === o.principle; })) notes.push('المبدأ اللي بيخدم الهدف أساسي في أقل من ٥ تمارين، فوسّعنا لتمارين بتخدمه كهدف تاني.');
    if (parts.some(function (p) { return p.widened; })) notes.push('فيه تمرين أو أكتر مش على هدف الحصة بالظبط، ومكتوب جنبه السبب.');
    return { parts: parts, minutes: total, level: lvl, levelText: lvl === 3 ? 'صعبة' : (lvl === 2 ? 'متوسطة' : 'سهلة'), notes: notes, missing: missing, note: missing ? 'فيه جزء من غير تمرين مطابق' : '' };
  }
  /* ٣ حصص مرقّمة، ومفيش تمرين بيتكرر بينهم */
  function buildPlan(opts) {
    var o = opts || {}, n = o.count || 3, used = {}, out = [];
    for (var i = 1; i <= n; i++) {
      var s = build({ players: o.players, band: o.band, minutes: o.minutes, space: o.space, goal: o.goal, principle: o.principle, usedIds: used });
      s.index = i;
      out.push(s);
    }
    return out;
  }
  window.MDM_ENGINE = { DEFAULT_PROFILE: DEFAULT_PROFILE, COOLDOWN: COOLDOWN, build: build, buildPlan: buildPlan, eligible: eligible, score: score, ageBandOf: ageBandOf, ageBounds: ageBounds, fitsAge: fitsAge, lib: lib, checkFit: checkFit };
})();
