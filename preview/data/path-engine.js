/* مِضمار — محرك المسار: ٤ مستويات بالعمق · ٢ دروس/يوم · ٣ بلوكات (٤٠+٢٠+٥٠)
   الترتيب من data/path-ref.js · كل رقم في الواجهة بيتحسب من هنا */
(function () {
  var L = window.MIDMAR_LIBRARY_PACK || {}, C = L.centers || {};
  var CL = (window.MIDMAR_CENTER_LESSONS || {}).lessons || [];
  /* بركة الدروس: ٢٦ مراجعة فئات + ٦ تحليل وأداء + ٨ دروس مراكز أساسية */
  var _an = [], _pos = [], _age = CL.map(function (l) { return { id: l.id, ar: l.ar || l.title || '', title: l.ar || l.title || '', label: 'مراجعة فئات' }; });
  (window.MDM_EXTRA_LESSONS || []).forEach(function (B) {
    (B.lessons || []).forEach(function (l) {
      var it = { id: l.id, ar: l.ar || l.title || '', title: l.ar || l.title || '', label: '' };
      if (B.center === 'c5') { it.label = 'درس تحليل وأداء'; _an.push(it); }
      else if (B.center === 'c1s4' && l.foundational) { it.label = 'درس مراكز'; _pos.push(it); }
    });
  });
  var POOL = _an.concat(_pos, _age);
  var EB = window.MIDMAR_EXAM_BANK || {};
  var O = window.MDM_PATH_ORDER || {};
  var KEY = 'mdm.path.v4';
  var GAP_LIMIT = 14;

  /* ===== شكل بنود اليوم من مكان واحد =====
     كل بند بلوك لوحده بالترتيب، والعدد والمجموع بيتحسبوا من القايمة دي وقت الرسم.
     عايز عدد تاني أو دقايق تانية؟ عدّل السطور دي بس، مفيش رقم محروق في أي مكان تاني. */
  /* ===== بنود اليوم السبعة من المواصفة v1.1 (قسم ٨) =====
     الأسماء والترتيب حرفيًا، والمدد نسب افتراضية على ١٢٠ دقيقة،
     وبتتوزّع تلقائيًا لو المتعلم غيّر مدته اليومية. */
  var DAY_SHAPE = [
    { key: 'prev', name: 'مراجعة سابقة', block: 'مراجعة', min: 10, kind: 'lesson', past: true },
    { key: 'core', name: 'الدرس العلمي الأساسي', block: 'علم', min: 35, kind: 'lesson' },
    { key: 'explain', name: 'شرح وتوضيح وتطبيق', block: 'علم', min: 25, kind: 'lesson' },
    { key: 'link', name: 'ربط الموضوع بعلوم أخرى', block: 'علم', min: 15, kind: 'lesson', other: true },
    { key: 'test', name: 'اختبار واسترجاع نشط', block: 'مراجعة', min: 15, kind: 'quiz' },
    { key: 'practice', name: 'تطبيق أو مهمة عملية', block: 'تطبيق', min: 15, kind: 'drills' },
    { key: 'wrap', name: 'تلخيص وتسجيل التقدم', block: 'تلخيص', min: 5, kind: 'note' }
  ];
  var SHAPE_BASE = 0;
  DAY_SHAPE.forEach(function (x) { SHAPE_BASE += x.min; });
  /* توزيع المدد على الوقت اليومي المتاح: النسب ثابتة والمجموع يساوي الوقت بالظبط */
  function shapeFor(total) {
    var t = parseInt(total, 10);
    if (!(t > 0)) t = SHAPE_BASE;
    var out = DAY_SHAPE.map(function (x) { return { key: x.key, name: x.name, block: x.block, min: x.min, kind: x.kind, past: x.past, other: x.other, _v: x.min * t / SHAPE_BASE }; });
    var sum = 0;
    out.forEach(function (x) { x.min = Math.max(1, Math.round(x._v)); sum += x.min; });
    /* الفرق يترحّل على أكبر بند عشان المجموع يطابق الوقت بالظبط */
    var diff = t - sum, big = 0;
    for (var i2 = 1; i2 < out.length; i2++) if (out[i2].min > out[big].min) big = i2;
    out[big].min += diff;
    if (out[big].min < 1) out[big].min = 1;
    return out;
  }

  /* دقايق قراءة الدرس الحقيقية: ١٨٠ كلمة في الدقيقة، وأقل حاجة ٣ دقايق */
  /* كاش عدد الكلمات لكل درس — كان بيتفك ويتعدّ من الأول في كل نداء (لحد ١٤ مرة للبند) */
  var _wcCache = {}, _rmCache = {};
  function _flatAll(v) {
    if (v === null || v === undefined) return '';
    if (typeof v === 'string') return v + ' ';
    if (Array.isArray(v)) return v.map(_flatAll).join(' ');
    if (typeof v === 'object') { var o = ''; for (var k in v) o += _flatAll(v[k]); return o; }
    return '';
  }
  function lessonWords(l) {
    var id = l && (l.id || l.key);
    if (id && _wcCache[id] != null) return _wcCache[id];
    var w = 0;
    ['body', 'intro', 'sum', 'use', 'case', 'ex', 'mistakes', 'goals', 'review', 'terms', 'goal'].forEach(function (k) {
      w += _flatAll(l && l[k]).split(/\s+/).filter(Boolean).length;
    });
    if (id) _wcCache[id] = w;
    return w;
  }
  function readMinOf(lessons) {
    var key = (lessons || []).map(function (l) { return (l && (l.id || l.key)) || ''; }).join(',');
    if (_rmCache[key] != null) return _rmCache[key];
    var w = 0;
    (lessons || []).forEach(function (l) { w += lessonWords(l); });
    var _res = w ? Math.max(3, Math.round(w / 180)) : 0;
    _rmCache[key] = _res;
    return _res;
  }

  function tk(x) { return String(x).replace(/\s+/g, ' ').trim(); }

  function lessonsAll() {
    var out = [];
    ['c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'].forEach(function (k) {
      ((C[k] || {}).lessons || []).forEach(function (l) { l._c = k; out.push(l); });
    });
    /* دروس التحليل والأداء (٦) بتتجدول كدروس عادية في بلوك العلم */
    (window.MDM_EXTRA_LESSONS || []).forEach(function (B) {
      if (B.center !== 'c5') return;
      (B.lessons || []).forEach(function (l) {
        if (out.some(function (x) { return x.id === l.id; })) return;
        l._c = 'c5'; out.push(l);
      });
    });
    return out;
  }
  function questionsAll() {
    var out = [];
    (EB.days || []).forEach(function (d) { (d.questions || []).forEach(function (q) { out.push(q); }); });
    return out;
  }

  function build() {
    var all = lessonsAll();
    var topics = (O.topics || []).map(function (t) {
      var own = all.filter(function (l) { return (t.secs || []).indexOf(l.subjAr) >= 0; });
      return { key: t.key, name: t.name, secs: t.secs, all: own, q: own.slice() };
    });
    var totalLessons = topics.reduce(function (a, t) { return a + t.q.length; }, 0);

    /* كل موضوع بيتقسم ٤ أجزاء بالعمق، وكل مستوى فيه كل الـ٢٢ موضوع */
    topics.forEach(function (t) {
      var n = t.q.length;
      t.tiers = [[], [], [], []];
      t.q.forEach(function (l, i) { t.tiers[n ? Math.min(3, Math.floor(i * 4 / n)) : 0].push(l); });
      t.q = t.tiers[0].slice();
    });
    var stageTotals = [0, 0, 0, 0];
    topics.forEach(function (t) { t.tiers.forEach(function (x, i) { stageTotals[i] += x.length; }); });

    var qs = questionsAll(), cls = POOL.slice(), ci2 = 0;

    /* فهرس الأقسام للمراجعة المتناوبة */
    var secOf = {}, secTerms = topics.map(function () { return []; }), secQs = topics.map(function () { return []; });
    topics.forEach(function (t, i) {
      t.all.forEach(function (l) {
        secOf[l.id] = i;
        (l.terms || []).forEach(function (x) { secTerms[i].push({ t: x, lesson: l.id, subj: l.subjAr }); });
      });
    });
    qs.forEach(function (q) { var i = secOf[q.ref_id]; if (i !== undefined) secQs[i].push(q); });
    var secTermCur = 0, secQCur = 0, qCur = 0, lastSeen = {}, allTermIdx = 0, ALLT = [];
    topics.forEach(function (t, ix) { (secTerms[ix] || []).forEach(function (it) { ALLT.push(it); }); });

    var days = [], dayLessons = {}, dno = 0;

    [0, 1, 2, 3].forEach(function (si) {
      var stage = si + 1;
      var pool = topics.map(function (t) { return { t: t, q: (t.tiers[si] || []).slice() }; })
                        .filter(function (x) { return x.q.length; });
      if (!pool.length) return;
      var k = 0, guard = 0;
      while (pool.some(function (x) { return x.q.length; }) && guard++ < 500) {
        dno++;
        var picks = [];
        for (var tries = 0; tries < pool.length && picks.length < 2; tries++) {
          var px = pool[(k++) % pool.length];
          if (px.q.length && !picks.some(function (p) { return p.px === px; })) picks.push({ px: px, t: px.t, n: 1 });
        }
        var need = (O.lessonsPerDay || 2) - picks.reduce(function (a, p) { return a + p.n; }, 0);
        if (need > 0 && picks.length === 1 && picks[0].px.q.length >= 1 + need) { picks[0].n += need; need = 0; }
        for (var i2 = 0; i2 < pool.length && need > 0; i2++) {
          if (picks.some(function (p) { return p.px === pool[i2]; })) continue;
          if (pool[i2].q.length) { var nn = Math.min(need, pool[i2].q.length); picks.push({ px: pool[i2], t: pool[i2].t, n: nn }); need -= nn; }
        }
        if (!picks.length) { dno--; break; }

        var learnItems = [], dayL = [];
        picks.forEach(function (p) {
          var ls = p.px.q.splice(0, p.n);
          dayL = dayL.concat(ls);
          learnItems.push({ key: 'lessons:' + p.t.key, name: p.t.name, kind: 'lessons', lessons: ls, topic: p.t });
        });
        dayLessons[dno] = dayL;
        /* درس اليوم من طابور موضوع اليوم. مسار القراءة بيرتّب بس: لو الدرس الجاي في مسارك
           موجود أصلًا في طابور النهاردة بيتقدّم الأول، ومش بيستبدل دروس اليوم بدرس من برّه الطابور. */
        if (window.MDM_SP && window.MDM_SP.nextLessons && learnItems.length) {
          var _nx = window.MDM_SP.nextLessons(1);
          var _cl = _nx.length ? window.MDM_SP.libLesson(_nx[0]) : null;
          if (_cl) {
            var _same = dayL.filter(function (x) { return x.id === _cl.id; });
            if (_same.length) {
              learnItems[0] = { key: learnItems[0].key, name: learnItems[0].name, kind: 'lessons',
                lessons: _same.concat((learnItems[0].lessons || []).filter(function (x) { return x.id !== _cl.id; })),
                topic: learnItems[0].topic };
              dayL = _same.concat(dayL.filter(function (x) { return x.id !== _cl.id; }));
              dayLessons[dno] = dayL;
            }
          }
        }

        var b0 = (O.blocks || [])[0], b1 = (O.blocks || [])[1], b2 = (O.blocks || [])[2];

        /* مراجعة: ٣ أقسام بالتناوب (٤ مصطلحات لكل قسم) — كل قسم بيرجع كل ~٧ أيام */
        var revTerms = [], seen = {}, secTouched = [], daySeen = {};
        for (var s3 = 0; s3 < 3; s3++) {
          var ix = (secTermCur + s3) % topics.length;
          var pool2 = secTerms[ix];
          if (!pool2.length) continue;
          secTouched.push(topics[ix].name);
          for (var z = 0; z < 4; z++) {
            var it = pool2[(Math.floor(secTermCur / 3) * 4 + z) % pool2.length];
            var _k = it ? tk(it.t[0]) : '';
            if (it && !seen[it.lesson + '|' + it.t[0]] && !daySeen[_k] && !(lastSeen[_k] !== undefined && dno - lastSeen[_k] < 7)) { seen[it.lesson + '|' + it.t[0]] = 1; daySeen[_k] = 1; revTerms.push(it); }
          }
        }
        secTermCur += 3;
        var want = O.termsPerDay || 12;
        var guard2 = 0;
        while (revTerms.length < want && ALLT.length && guard2++ < ALLT.length) {
          var got = false;
          for (var q2 = 0; q2 < ALLT.length; q2++) {
            var cd = ALLT[(allTermIdx++) % ALLT.length], ck = tk(cd.t[0]);
            if (seen[cd.lesson + '|' + cd.t[0]]) continue;
            if (daySeen[ck]) continue;
            if (lastSeen[ck] !== undefined && dno - lastSeen[ck] < 7) continue;
            seen[cd.lesson + '|' + cd.t[0]] = 1; daySeen[ck] = 1; revTerms.push(cd); got = true; break;
          }
          if (!got) break;
        }
        revTerms.forEach(function (it) { if (it && it.t) lastSeen[tk(it.t[0])] = dno; });

        /* أسئلة: قسمين بالتناوب + دروس اليوم */
        var revQ = [], qSec = [];
        for (var s2 = 0; s2 < 2; s2++) {
          var ixq = (secQCur + s2) % topics.length;
          var pq = secQs[ixq];
          if (!pq.length) continue;
          qSec.push(topics[ixq].name);
          for (var zq = 0; zq < 3; zq++) {
            var q1 = pq[(Math.floor(secQCur / 2) * 3 + zq) % pq.length];
            if (q1 && !q1._u) { q1._u = 1; revQ.push(q1); }
          }
        }
        secQCur += 2;
        var qwant = O.questionsPerDay || 10;
        while (revQ.length < qwant && qCur < qs.length) { var qq = qs[qCur++]; if (!qq._u) { qq._u = 1; revQ.push(qq); } }
        if (qSec.length) secTouched = secTouched.concat(qSec);

        var reviewItems = [];
        if (revTerms.length) reviewItems.push({ key: 'terms', name: 'مصطلحات مراجعة', kind: 'terms', terms: revTerms, sections: secTouched });
        if (revQ.length) reviewItems.push({ key: 'quiz', name: 'أسئلة مراجعة', kind: 'quiz', questions: revQ, sections: qSec });

        var _termsIt = reviewItems.filter(function (x) { return x.kind === 'terms'; })[0] || null;
        var _quizIt = reviewItems.filter(function (x) { return x.kind === 'quiz'; })[0] || null;
        /* مراجعة اللي فات: درس قديم من بركة الدروس، مش درس النهارده */
        var _oldL = null;
        (function () {
          var todayIds = (dayLessons[dno] || []).map(function (l) { return l.id; });
          for (var gi = 0; gi < all.length; gi++) {
            var cand = all[(dno * 13 + gi) % all.length];
            if (cand && todayIds.indexOf(cand.id) < 0) { _oldL = cand; return; }
          }
        })();
        /* درس تاني من قسم مختلف: لو اليوم مختارش موضوعين، بنجيب درس من قسم تاني غير قسم الدرس الأول */
        var _learn2It = learnItems[1] || null;
        if (!_learn2It && learnItems[0]) {
          var _subjA = ((learnItems[0].lessons || [])[0] || {}).subjAr;
          var _other = all.filter(function (l) { return l.subjAr !== _subjA; });
          if (_other.length) _learn2It = { key: 'learn2', name: 'درس تاني', kind: 'lessons', lessons: [_other[(dno * 7) % _other.length]], topic: null };
        }
        var _quickQ = (revQ || []).slice(0, 5);
        var _poolOf = {
          prev: function () { return _oldL ? { key: 'prev', name: 'مراجعة سابقة', kind: 'lessons', lessons: [_oldL], old: true } : null; },
          core: function () { return learnItems[0] || null; },
          explain: function () {
            var _s0 = ((learnItems[0] || {}).lessons || [])[0] || {};
            var _have = (learnItems[0] || {}).lessons || [];
            var _tp2 = (picks[0] && picks[0].t) || null;
            var _tpAll = (_tp2 && _tp2.all && _tp2.all.length) ? _tp2.all : all;
            var _same = _tpAll.filter(function (l) {
              if (_have.some(function (x) { return x.id === l.id; })) return false;
              return l.subjAr === _s0.subjAr;
            });
            if (!_same.length) _same = _tpAll.filter(function (l) { return !_have.some(function (x) { return x.id === l.id; }); });
            if (!_same.length) _same = all.filter(function (l) { return !_have.some(function (x) { return x.id === l.id; }); });
            if (!_same.length) return null;
            return { key: 'explain', name: 'شرح وتوضيح وتطبيق', kind: 'lessons', lessons: [_same[(dno * 3) % _same.length]], topic: null };
          },
          link: function () { return _learn2It; },
          test: function () {
            /* البند لازم يفضل موجود دايمًا: لو بنك المراجعة رجع فاضي،
               بناخد أسئلة اليوم نفسه (الدرس الأساسي أو السريع) بدل ما البند يختفي. */
            if (_quizIt) return _quizIt;
            var _fq = (_quickQ || []).slice();
            if (!_fq.length) {
              (learnItems[0] && learnItems[0].lessons ? learnItems[0].lessons : []).forEach(function (l) {
                (l.quiz || []).forEach(function (x) { if (_fq.length < 5) _fq.push(x); });
              });
            }
            return { key: 'test', name: 'اختبار واسترجاع نشط', kind: 'quiz', questions: _fq, sections: qSec };
          },
          practice: function () {
            var dd = (window.MDM_PATH_UI && MDM_PATH_UI.dayDrills) ? MDM_PATH_UI.dayDrills({ stage: stage, no: dno }) : [];
            return (dd && dd.length) ? { key: 'practice', name: 'تطبيق أو مهمة عملية', kind: 'drills', drills: dd } : null;
          },
          wrap: function () { return { key: 'wrap', name: 'تلخيص وتسجيل التقدم', kind: 'note' }; }
        };
        var _shape = shapeFor(dayTarget());
        var _blocks = [], _usedIds = {};
        _shape.forEach(function (sp) {
          var mk = _poolOf[sp.key], it = mk ? mk() : null;
          if (!it) return;
          it.key = sp.key; it.name = sp.name;
          var _bm = sp.min;
          if (sp.kind === 'lesson') {
            /* الدقايق لازم تطابق المحتوى: دروس حقيقية لحد ٦٠٪ من وقت البند، والباقي تدوين ملاحظات */
            var _ls = (it.lessons || []).slice();
            var _read = readMinOf(_ls), _tries = 0;
            var _need = Math.max(3, Math.round(sp.min * 0.6));
            /* الدرس العلمي والشرح بيتغذّوا من طابور موضوع اليوم نفسه، والباقي من المكتبة */
            var _tp3 = ((it.key === 'core' || it.key === 'explain') && picks[0] && picks[0].t) ? picks[0].t : null;
            var _topicPool = (_tp3 && _tp3.all && _tp3.all.length) ? _tp3.all : all;
            while (_read < _need && _tries < 14 && _ls.length) {
              var _subj0 = (_ls[0] || {}).subjAr;
              var _pool = _topicPool.filter(function (l) {
                if (_usedIds[l.id] || _ls.some(function (x) { return x.id === l.id; })) return false;
                return sp.other ? (l.subjAr !== _subj0) : (l.subjAr === _subj0);
              });
              if (!_pool.length) _pool = _topicPool.filter(function (l) { return !_usedIds[l.id] && !_ls.some(function (x) { return x.id === l.id; }); });
              if (!_pool.length) _pool = all.filter(function (l) { return !_usedIds[l.id] && !_ls.some(function (x) { return x.id === l.id; }); });
              if (!_pool.length) break;
              _ls.push(_pool[(dno * 3 + _tries * 5 + 1) % _pool.length]);
              _tries++;
              _read = readMinOf(_ls);
            }
            it.lessons = _ls;
            _ls.forEach(function (x) { if (x && x.id) _usedIds[x.id] = 1; });
            /* الوقت الكلي ما يعديش وقت البند: الدرس الأطول بيتكمل في بند تاني */
            if (_read > sp.min) _read = sp.min;
            var _notes = Math.max(0, sp.min - _read);
            it.readMin = _read; it.notesMin = _notes;
            it.name = sp.name; /* الاسم حرفي من المواصفة، والملاحظات بتظهر في سطر التفاصيل */
            _bm = sp.min;
          }
          _blocks.push({ key: sp.key, name: sp.block, minutes: _bm, items: [it] });
        });
        if (!_blocks.length) return;

        /* مكان فيديو اليوم: بيتفضى لحد ما الحزمة الصوتية المرئية توصل، ومش بيتغير أي حاجة لو مفيش */
        var _dvid = null;
        try { _dvid = (window.MDM_DAY_VIDEOS || {})[dno] || null; } catch (e) { _dvid = null; }
        /* فيديو اليوم مايتعرضش لو ملفه مش في الحزمة ومش على الجهاز */
        try { if (_dvid && window.mediaPresent && !mediaPresent(_dvid)) _dvid = null; } catch (e) { }
        days.push({
          no: dno, stage: stage, stageName: (O.stageNames || [])[stage - 1] || ('مرحلة ' + stage),
          video: _dvid,
          cycleDay: ((dno - 1) % (O.cycleDays || 14)) + 1, topic: picks[0].t.name,
          blocks: _blocks
        });
      }
    });

    var counts = {};
    days.forEach(function (d) { counts[d.stage] = (counts[d.stage] || 0) + 1; });
    var seenN = {};
    days.forEach(function (d) { seenN[d.stage] = (seenN[d.stage] || 0) + 1; d.dayInStage = seenN[d.stage]; d.daysInStage = counts[d.stage]; });

    return { days: days, totalLessons: totalLessons, stageTotals: stageTotals };
  }

  var DATA = null, BUILDING = false;
  /* حارس إعادة الدخول: بناء الخطة بينده على واجهة الخطة (تمارين اليوم)،
     ولو الواجهة نادت المحرك تاني أثناء البناء بنرجّع فاضي بدل ما ندخل في لفة. */
  function data() {
    if (BUILDING) return { days: [], totalLessons: 0, stageTotals: {} };
    if (!DATA) { BUILDING = true; try { DATA = build(); } finally { BUILDING = false; } }
    return DATA;
  }
  function days() { return data().days; }
  /* مجموع دقايق اليوم = مجموع دقايق بلوكاته، والهدف من إعدادات المسار */
  function dayMinutes(d) {
    var t = 0;
    ((d && d.blocks) || []).forEach(function (b) { t += Math.max(0, parseInt(b && b.minutes, 10) || 0); });
    return t;
  }
  function dayTarget() {
    /* الوقت اليومي: اختيار المتعلم بيفوز على الافتراضي، والمحرك بيعيد التوزيع عليه */
    try {
      var v = parseInt(localStorage.getItem('mdm_day_target'), 10);
      if (v > 0) return v;
    } catch (e) {}
    var O = window.MDM_PATH_ORDER || {};
    var t = parseInt(O.dayTargetMin, 10);
    return t > 0 ? t : 0;
  }
  /* ترتيب العرض: التطبيق على الملعب الأول، بعدها الدرس، بعدها المراجعة.
     المدرب لازم يلاقي تمرين على الأرض في أول بند، مش قراءة. */
  function blocksOf(d) {
    var ord = { apply: 0, learn: 1, review: 2 };
    DAY_SHAPE.forEach(function (sp, i2) { ord[sp.key] = i2; });
    return (d.blocks || []).slice().sort(function (x, y) {
      var a = ord[x && x.key] === undefined ? 9 : ord[x.key], b = ord[y && y.key] === undefined ? 9 : ord[y.key];
      return a - b;
    });
  }
  function itemsOf(d) { var a = []; blocksOf(d).forEach(function (b) { (b.items || []).forEach(function (i) { a.push(i); }); }); return a; }

  function st() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function stateOf(dno, key) { var s = st(); return ((s.days || {})[dno] || {})[key] || 0; }
  function mark(dno, key, val) {
    var s = st(); s.days = s.days || {}; s.days[dno] = s.days[dno] || {}; s.days[dno][key] = val;
    var d = days()[dno - 1];
    if (d && val === 2) {
      var full = itemsOf(d).every(function (it) { return (s.days[dno][it.key] || 0) === 2; });
      if (full) { s.log = s.log || {}; if (!s.log[dno]) s.log[dno] = new Date().toISOString().slice(0, 10); }
    }
    if (d && val !== 2 && s.log && s.log[dno]) delete s.log[dno];
    save(s);
  }
  function log() { return st().log || {}; }

  /* ===== الغياب: كام يوم دراسة فات من غير تقدم =====
     الحساب تقويمي: أيام من تاريخ البداية لليوم ناقص الأيام اللي فيها تقدم.
     الغياب مش فشل، والبنود الفائتة بتفضل في أيامها وبتتعرض بسقف، مش بتتكدس. */
  function missed() {
    var s = st();
    if (!s.start) return { days: 0, items: 0 };
    var elapsed = dayDiff(s.start, dayNo0());            /* كام يوم عدّى */
    if (!(elapsed > 0)) return { days: 0, items: 0 };
    var advanced = Math.max(0, todayNo() - 1);            /* كام يوم الخطة عدّتهم */
    var worked = Object.keys(log()).length;               /* كام يوم اتقفلوا فعلاً */
    var days = Math.max(0, advanced - worked);
    return { days: days, items: carryover().length };
  }
  /* يوم المسار الحالي: بيتقدم لما ٤ من بنود اليوم تخلص، أو لما يعدّي يومين تقويم على بداية اليوم.
     مش مربوط بـ«اليوم كامل ٦/٦» — مدرب بيدرب مرتين في الأسبوع لازم المسار يمشي معاه. */
  /* تاريخ محلي مش UTC — عشان الفرق بين يوم ويوم ما يزيحش يوم كامل في توقيت مصر */
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dayNo0() { return ymd(new Date()); }
  function dayDiff(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000); }
  function todayNo() {
    var s = st();
    if (!s.start) { s.start = dayNo0(); save(s); }
    var all = days();
    if (!all.length) return 1;
    var sd = s.days || {}, n = all.length;
    /* (١) تقدم بالشغل: كل يوم متتالي خلص منه ٤ بنود على الأقل */
    var byWork = 1;
    while (byWork < n) {
      var d = all[byWork - 1], items = itemsOf(d);
      var done = items.filter(function (it) { return (sd[byWork] || {})[it.key] === 2; }).length;
      if (!items.length || done < Math.min(4, items.length)) break;
      byWork++;
    }
    /* (٢) تقدم بالتقويم: كل يوم تقويمي = يوم مسار (ده اللي بيخلي «يوم ١» ما يعلقش للأبد) */
    var el = dayDiff(s.start, dayNo0());
    var byCal = Math.max(0, el) + 1;
    return Math.min(n, Math.max(1, Math.max(byWork, byCal)));
  }
  /* بنود الأيام اللي فاتت ومتعلّمتش — بتتجمع فوق بلوكات النهارده */
  function carryover() {
    var tn = todayNo(), sd = st().days || {}, out = [];
    for (var dno = 1; dno < tn; dno++) {
      var d = days()[dno - 1]; if (!d) continue;
      itemsOf(d).forEach(function (it) {
        if (((sd[dno] || {})[it.key] || 0) === 2) return;
        out.push({ day: dno, key: it.key, name: it.name, kind: it.kind, item: it });
      });
    }
    return out;
  }
  function today() { return days()[todayNo() - 1] || days()[0]; }
  function doneCount(d) { return itemsOf(d).filter(function (it) { return stateOf(d.no, it.key) === 2; }).length; }

  function stages() {
    var out = [], seen = {};
    days().forEach(function (d) {
      if (!seen[d.stage]) { seen[d.stage] = { stage: d.stage, name: d.stageName, days: 0, lessons: 0, topics: [], doneDays: 0 }; out.push(seen[d.stage]); }
      var s = seen[d.stage]; s.days++;
      d.blocks[0].items.forEach(function (it) { s.lessons += (it.lessons || []).length; if (s.topics.indexOf(it.name) < 0) s.topics.push(it.name); });
    });
    var lg = log();
    out.forEach(function (s) {
      days().forEach(function (d) { if (d.stage === s.stage && lg[d.no]) s.doneDays++; });
      s.pct = s.days ? Math.round(s.doneDays / s.days * 100) : 0;
    });
    return out;
  }

  /* تغطية الأقسام: القسم بيتفتح لما ييجي درس منه أو مصطلح/سؤال مراجعة منّه */
  /* اسم القسم القانوني: plan-sections.js بيعرّف ١٨ قسم وmerge بيحوّل الأسماء الخام ليهم */
  function secCanon(name) {
    var C = window.MIDMAR_PLAN_SECTIONS || {}, m = C.merge || {};
    var k = String(name === undefined || name === null ? "" : name).trim();
    return m[k] || k;
  }
  /* التغطية من الدروس بس: كل صف = قسم، والعدد = دروسه الفعلية.
     بنود المراجعة مش دروس، فمش بتعمل صفوف. أي قسم مالوش ولا درس مش بيظهر خالص. */
  function coverage() {
    var map = {}, order = [], seen = {};
    days().forEach(function (d) {
      itemsOf(d).forEach(function (it) {
        (it.lessons || []).forEach(function (l) {
          var s = secCanon((l && (l.subjAr || l.subj)) || '');
          if (!s) return;
          if (!map[s]) { map[s] = { name: s, days: [], lessons: 0, reviews: 0, ids: {} }; order.push(s); }
          var m = map[s];
          var id = (l && l.id) || '';
          if (!id || !m.ids[id]) { m.lessons++; if (id) m.ids[id] = 1; }
          if (m.days.indexOf(d.no) < 0) m.days.push(d.no);
        });
      });
    });
    var tn = todayNo();
    return order.map(function (name) {
      var m = map[name];
      m.days.sort(function (a, b) { return a - b; });
      var gaps = [];
      for (var i = 1; i < m.days.length; i++) gaps.push(m.days[i] - m.days[i - 1]);
      var last = m.days[m.days.length - 1];
      var nowGap = tn > last ? tn - last : 0;
      m.first = m.days[0]; m.last = last;
      m.maxGap = Math.max(gaps.length ? Math.max.apply(null, gaps) : 0, nowGap);
      m.flag = m.maxGap > GAP_LIMIT;
      return m;
    });
  }
  function overdue() { return coverage().filter(function (c) { return c.flag; }); }
  function worstGap() { var c = coverage(), w = 0; c.forEach(function (x) { if (x.maxGap > w) w = x.maxGap; }); return w; }

  /* ملخص آخر ٧ أيام من المسار */
  function week() {
    var tn = todayNo(), from = Math.max(1, tn - 6), lessons = 0, topics = [], done = 0, lg = log();
    days().forEach(function (d) {
      if (d.no < from || d.no > tn) return;
      d.blocks[0].items.forEach(function (it) {
        lessons += (it.lessons || []).length;
        if (topics.indexOf(it.name) < 0) topics.push(it.name);
      });
      if (lg[d.no]) done++;
    });
    return { from: from, to: tn, lessons: lessons, topics: topics, doneDays: done };
  }

  /* بداية المسار: التاريخ اللي اليوم الحالي بيتحسب منه */
  function startDate() { var s = st(); if (!s.start) { s.start = dayNo0(); save(s); } return s.start; }
  /* «ابدأ من يوم تاني»: بيحرّك بداية المسار بحيث النهارده يبقى رقم اليوم المطلوب */
  function setStartDay(no) {
    var all = days(); if (!all.length) return 1;
    var want = Math.max(1, Math.min(all.length, parseInt(no, 10) || 1));
    var s = st();
    var dt = new Date(dayNo0() + 'T00:00:00');
    dt.setDate(dt.getDate() - (want - 1));
    s.start = ymd(dt);
    save(s);
    return todayNo();
  }

  window.MDM_PATH = {
    order: O, gapLimit: GAP_LIMIT,
    days: days, today: today, todayNo: todayNo, currentDay: todayNo, startDate: startDate, setStartDay: setStartDay, itemsOf: itemsOf, blocksOf: blocksOf, carryover: carryover,
    reset: function () { DATA = null; }, shapeFor: shapeFor,
    dayMinutes: dayMinutes, dayTarget: dayTarget,
    mark: mark, stateOf: stateOf, doneCount: doneCount, log: log,
    missed: missed, coverage: coverage, overdue: overdue, worstGap: worstGap, stages: stages, week: week,
    totalDays: function () { return days().length; },
    totalLessons: function () { return data().totalLessons; }, secCanon: secCanon
  };
})();
