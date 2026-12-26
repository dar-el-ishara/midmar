/* مِضمار — EPD: «فهمني التمرين كمدرب مبتدئ» — أداة تعليم ١٠ خطوات (نسخة الاختبار).
   ملف مستقل بالكامل: مفيش أي تعديل على ورشة التمرين (epd-render.js · epd-visual.js · epd.css · epd/epd.js).
   الزرار بيركب نفسه على الكارت من هنا. كل الكلام من حقول التمرين المعتمدة نفسها — مفيش اختراع رقم ولا قاعدة. */
(function () {
  'use strict';
  var AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  function ar(n) { return String(n == null ? '' : n).replace(/[0-9]/g, function (d) { return AR[+d] }); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function txt(v) { return v == null ? '' : String(v).trim(); }
  function has(v) { return txt(v).length > 0; }
  function list(v) { return Array.isArray(v) ? v : []; }

  /* ---------- بيانات التمرين ---------- */
  function store() { var B = window.MIDMAR_EPD_VISUAL; return (B && B.d) ? B.d : {}; }
  function recOf(id) {
    var d = store();
    if (d[id]) return d[id];
    var B = window.MIDMAR_EPD_VISUAL || {}, m = B.map || {}, alt = m[id];
    if (alt && d[alt]) return d[alt];
    return null;
  }
  function loadRec(id, cb) {
    var r = recOf(id);
    if (r) { cb(r); return; }
    var y = String(id || '').slice(0, 4);
    fetch('data/epd/' + y + '.json', { cache: 'force-cache' }).then(function (x) { return x.json() }).then(function (j) {
      var dd = (j && j.d) || {}, B = window.MIDMAR_EPD_VISUAL;
      if (B) { if (!B.d) B.d = {}; for (var k in dd) if (!B.d[k]) B.d[k] = dd[k]; }
      cb(recOf(id));
    }).catch(function () { cb(null); });
  }

  /* ---------- مساعدات ---------- */
  function sec(title, body, cls) {
    if (!has(body)) return '';
    return '<div class="es-sec' + (cls ? ' ' + cls : '') + '"><div class="es-lbl">' + esc(title) + '</div><div class="es-tx">' + body + '</div></div>';
  }
  function paras(v) { return has(v) ? '<p>' + esc(v) + '</p>' : ''; }
  function missBox(what) { return '<div class="es-miss"><span>!</span>المصدر مافيهوش ' + esc(what) + ' — محتاج مراجعة المدرب</div>'; }
  function termsHTML(terms) {
    terms = list(terms).filter(function (t) { return t && (has(t.en) || has(t.ar)); });
    if (!terms.length) return '';
    return '<div class="es-terms">' + terms.map(function (t) {
      return '<span class="es-term">' + (has(t.en) ? '<bdi dir="ltr">' + esc(t.en) + '</bdi>' : '') +
        (has(t.ar) ? '<b>' + esc(t.ar) + '</b>' : '') + (has(t.pron) ? '<i>' + esc(t.pron) + '</i>' : '') + '</span>';
    }).join('') + '</div>';
  }
  function chips(pairs) {
    var out = pairs.filter(function (p) { return has(p[1]) }).map(function (p) {
      return '<div class="es-chip"><span>' + esc(p[0]) + '</span><b>' + esc(p[1]) + '</b></div>';
    });
    return out.length ? '<div class="es-chips">' + out.join('') + '</div>' : '';
  }
  function errPairs(v) {
    var out = [];
    list(v).forEach(function (e) {
      if (!e) return;
      if (typeof e === 'string') {
        var parts = e.split(/\s*(?:→|=>)\s*/);
        out.push({ error: txt(parts[0]), fix: txt(parts.slice(1).join(' ')) });
      } else {
        out.push({ error: txt(e.error || e.err || e.mistake), fix: txt(e.fix || e.correction || e.solution) });
      }
    });
    return out.filter(function (p) { return has(p.error) || has(p.fix) });
  }
  function successLine(e) {
    var pat = /ناجح|نجح|بيتحسب|قيس في الآخر|معيار/;
    var st = list(e.steps_ar).filter(function (s) { return pat.test(txt(s)) });
    return st.length ? txt(st[st.length - 1]) : '';
  }
  function drawingCounts(g) {
    var c = { cone: 0, goal: 0, gate: 0, zone: 0, line: 0 };
    list(g.marks).forEach(function (m) {
      var t = String((m && m.type) || 'cone').toLowerCase();
      if (c[t] != null) c[t]++;
    });
    return c;
  }
  function posWord(x, y) {
    var vx = x < 0.34 ? 'ناحية الشمال' : x > 0.66 ? 'ناحية اليمين' : 'في النص';
    var vy = y < 0.34 ? 'فوق' : y > 0.66 ? 'تحت' : '';
    return vy ? (vy + ' ' + vx) : vx;
  }
  function teamName(t) {
    t = String(t || 'A').toUpperCase();
    return t === 'A' ? 'فريق A (أزرق)' : t === 'B' ? 'فريق B (أحمر)' : t === 'C' ? 'المدرب (أخضر)' : 'محايد (رمادي)';
  }

  /* ---------- موضع كل ملاحظة مراجعة: الخطوة اللي بتتكلم عن نفس الحقل ---------- */
  var FIELD2STEP = [
    [/الفكرة|الهدف|المصدر|المرجع/, 1],
    [/التجهيز|المساحة|الأدوات|الأقماع|توزيع اللاعب|عدد اللاعب|اللاعبين/, 2],
    [/الرسم|الرسمة|التخطيط|البداية|النهاية/, 3],
    [/خطوات التنفيذ|التنفيذ|حركة اللاعب|مسار الكرة|الكرة|الوقت|التوقيت|الجولات/, 4],
    [/مثال|الموقف/, 5],
    [/دور المدرب|تعليمات|التعليق/, 6],
    [/الأخطاء/, 7],
    [/النجاح|القياس|التقييم/, 8],
    [/تصعيب|تسهيل|التبسيط/, 9]
  ];
  function noteField(t) { return txt((String(t).match(/الحقل:\s*([^·]+)/) || [])[1]); }
  function noteStep(t, isDrawing) {
    var f = noteField(t);
    var probe = f || String(t);
    for (var i = 0; i < FIELD2STEP.length; i++) if (FIELD2STEP[i][0].test(probe)) return FIELD2STEP[i][1];
    if (isDrawing) {
      if (/مسار الكرة|حركة اللاعب/.test(t)) return 4;
      return 3;
    }
    return 1;
  }
  function noteHTML(t) {
    var parts = String(t).split(/\s*·\s*/);
    var tag = (parts[0].match(/^\s*\[([^\]]+)\]/) || [])[1] || '';
    if (tag) parts[0] = parts[0].replace(/^\s*\[[^\]]+\]\s*/, '');
    var safety = tag === 'سلامة';
    var head = '<div class="es-cf-h"><b>محتاج مراجعة المدرب</b>' + (tag ? '<span class="es-cf-tag' + (safety ? ' bad' : '') + '">' + esc(tag) + '</span>' : '') + '</div>';
    var body = parts.filter(function (p) { return txt(p) }).map(function (p) {
      var m = p.match(/^(الحقل|الأصل|التعارض):\s*([\s\S]*)$/);
      if (m) return '<div class="es-cf-l"><i>' + esc(m[1]) + ':</i> ' + esc(m[2]) + '</div>';
      return '<div class="es-cf-l">' + esc(p) + '</div>';
    }).join('');
    return '<div class="es-cf' + (safety ? ' bad' : '') + '">' + head + body + '</div>';
  }

  /* ---------- الـ١٠ خطوات ---------- */
  function build(id, rec) {
    var e = rec.explain || {}, g = rec.drawing || {}, q = e.quick_summary || {};
    var notes = [];
    list(e.missing).forEach(function (t) { t = txt(t); if (t) notes.push({ t: t, step: noteStep(t, false) }); });
    list(g.missing).forEach(function (t) { t = txt(t); if (t) notes.push({ t: t, step: noteStep(t, true) }); });
    function at(n) { return notes.filter(function (x) { return x.step === n }) }
    /* الترتيب: المحتوى التعليمي الأول، والتحذير بعده — إلا تحذير السلامة اللي بيمنع التنفيذ فيفضل فوق */
    function isSafety(t) { return /^\s*\[سلامة\]/.test(String(t)) }
    function top(n) { return at(n).filter(function (x) { return isSafety(x.t) }).map(function (x) { return noteHTML(x.t) }).join('') }
    function bot(n) { return at(n).filter(function (x) { return !isSafety(x.t) }).map(function (x) { return noteHTML(x.t) }).join('') }

    var out = [];

    /* ١ فكرة التمرين */
    var h1 = top(1) + sec('يعني إيه؟', paras(e.core_idea_ar))
      + sec('هنعلّم اللاعب إيه بالظبط؟', paras(e.technical_goal_ar) + paras(e.tactical_goal_ar))
      + sec('ليه بنستخدمه في الوحدة دي؟', paras(e.why_we_use_it_ar)) + termsHTML(e.terms) + bot(1);
    out.push({ t: 'فكرة التمرين', hl: '', body: h1 });

    /* ٢ تجهيز الملعب */
    var c = drawingCounts(g), pl = list(g.players), drawn = [];
    if (c.cone) drawn.push(ar(c.cone) + ' قمع');
    if (c.goal) drawn.push(ar(c.goal) + ' مرمى');
    if (c.gate) drawn.push(ar(c.gate) + ' بوابة');
    if (c.zone) drawn.push(ar(c.zone) + ' منطقة');
    if (c.line) drawn.push(ar(c.line) + ' خط');
    if (pl.length) drawn.push(ar(pl.length) + ' لاعب مرسوم');
    var h2 = top(2) + sec('التجهيز من المصدر', paras(e.pitch_setup_ar))
      + chips([['المساحة والأدوات', q.setup], ['التنظيم', q.organization]])
      + sec('توزيع اللاعبين', paras(e.player_positions_ar))
      + sec('اللي مرسوم على الملعب فعلًا', drawn.length ? '<p>' + esc(drawn.join(' · ')) + '</p>' : missBox('تفاصيل مرسومة'))
      + figHTML(g, 'setup') + legendHTML(g) + bot(2);
    out.push({ t: 'تجهيز الملعب', hl: 'setup', body: h2 });

    /* ٣ شكل الملعب */
    var sym = [];
    if (c.cone) sym.push('المثلث البرتقالي = قمع');
    if (c.goal) sym.push('المستطيل الأبيض = مرمى');
    if (c.gate) sym.push('المستطيل المتقطّع = بوابة');
    if (c.zone) sym.push('المنطقة الرمادية = مساحة محددة');
    if (pl.length) sym.push('الدواير الملوّنة = لاعبين (أزرق فريق A · أحمر فريق B · أخضر المدرب)');
    if (list(g.step_numbers).length) sym.push('الدواير اللي فيها أرقام تحت = ترتيب الخطوات');
    if (list(g.player_arrows).length) sym.push('السهم الأسود = حركة لاعب');
    if (list(g.ball_arrows).length) sym.push('الأسهم الملوّنة = مسار الكرة');
    var pls = pl.map(function (p) {
      if (!p) return '';
      return '<li><b>' + esc(txt(p.id) || 'لاعب') + '</b>' + (has(p.role) ? ' — ' + esc(p.role) : '') +
        ' · ' + esc(teamName(p.team)) + ' · ' + esc(posWord(Number(p.x), Number(p.y))) + '</li>';
    }).filter(Boolean);
    var h3 = top(3) + figHTML(g, 'all') + legendHTML(g)
      + sec('الرموز على الرسمة', sym.length ? '<ul class="es-ul">' + sym.map(function (s) { return '<li>' + esc(s) + '</li>' }).join('') + '</ul>' : missBox('رموز'))
      + sec('مين فين على الرسمة', pls.length ? '<ul class="es-ul">' + pls.join('') + '</ul>' : missBox('توزيع لاعبين'))
      + termsHTML(e.terms) + bot(3);
    out.push({ t: 'شكل الملعب', hl: 'all', body: h3 });

    /* ٤ التنفيذ العملي */
    var st = list(e.steps_ar).map(function (s) { return txt(s) }).filter(Boolean), h4 = top(4);
    if (st.length) {
      h4 += '<div class="es-sec"><div class="es-lbl">إنت هتمشي مع اللاعبين بالترتيب ده</div><div class="es-steps">' +
        st.map(function (s, i) { return '<div class="es-step"><span class="es-n">' + ar(i + 1) + '</span><div>' + esc(s) + '</div></div>' }).join('') +
        '</div></div>';
    } else h4 += missBox('خطوات تنفيذ');
    h4 += sec('حركة اللاعب', paras(e.player_movement_ar)) + sec('حركة الكورة', paras(e.ball_movement_ar));
    if (!list(g.player_arrows).length && !list(g.ball_arrows).length) {
      h4 += '<div class="es-note">الرسمة فيها التوزيع بس — المصدر مش بينسب حركة اللاعب ولا مسار الكرة لاسم لاعب، فمفيش أسهم مرسومة. الحركة هنا من كلام الخطوات.</div>';
    }
    h4 += termsHTML(e.terms) + figHTML(g, 'exec') + bot(4);
    out.push({ t: 'التنفيذ العملي', hl: 'exec', body: h4 });

    /* ٥ مثال واقعي */
    out.push({ t: 'مثال واقعي', hl: '', body: top(5) + (sec('موقف من جوّه التمرين', paras(e.match_example_ar)) || missBox('مثال واقعي')) + bot(5) });

    /* ٦ دور المدرب */
    var h6 = top(6) + sec('إنت كمدرب هتقول إيه', paras(e.coach_cues_ar)) + sec('تراقب إيه', paras(e.watch_for_ar));
    if (has(q.watch_points)) h6 += sec('نقاط المراقبة باختصار', '<ul class="es-ul">' + list(q.watch_points).map(function (w) { return '<li>' + esc(txt(w)) + '</li>' }).join('') + '</ul>');
    out.push({ t: 'دور المدرب', hl: '', body: h6 + bot(6) });

    /* ٧ الأخطاء والتصحيح */
    var errs = errPairs(e.expected_errors_ar), h7 = top(7);
    if (errs.length) {
      h7 += '<div class="es-sec"><div class="es-lbl">الخطأ إيه والتصحيح إيه</div><div class="es-errs">' +
        errs.map(function (p) {
          return '<div class="es-err"><div class="es-e"><span>الخطأ</span>' + esc(p.error || '—') + '</div>' +
            '<div class="es-fx"><span>التصحيح</span>' + esc(p.fix || '—') + '</div></div>';
        }).join('') + '</div></div>';
    } else h7 += missBox('أخطاء متوقعة');
    out.push({ t: 'الأخطاء والتصحيح', hl: '', body: h7 + bot(7) });

    /* ٨ إزاي أعرف إن التمرين نجح */
    var sl = successLine(e), h8 = top(8);
    if (has(sl)) h8 += sec('المعيار المنصوص في المصدر', paras(sl));
    else h8 += '<div class="es-note">المصدر مافيهوش رقم أو معيار نجاح منصوص للتمرين ده — ده محتاج مراجعة المدرب. اللي تقدر تقيسه دلوقتي هو اللي تراقبه تحت.</div>';
    h8 += sec('اللي تراقبه وتحكم بيه', paras(e.watch_for_ar));
    if (has(q.organization)) h8 += chips([['الجرعة المنصوصة', q.organization]]);
    out.push({ t: 'إزاي أعرف إن التمرين نجح', hl: '', body: h8 + bot(8) });

    /* ٩ التصعيب والتسهيل */
    out.push({ t: 'التصعيب والتسهيل', hl: '', body: top(9) + (sec('لو عايز تسهّل', paras(e.easier_ar)) + sec('لو عايز تصعّب', paras(e.harder_ar)) || missBox('تصعيب وتسهيل')) + bot(9) });

    /* ١٠ قبل ما تنزل الملعب */
    var h10 = '<div class="es-final">';
    h10 += sec('الهدف', paras(e.technical_goal_ar) + paras(e.tactical_goal_ar));
    h10 += chips([['التجهيز', q.setup], ['التنظيم', q.organization], ['التنفيذ', q.execution]]);
    var cues = txt(e.coach_cues_ar);
    if (cues) {
      var first = cues.split(/[.؟!]\s/)[0];
      h10 += sec('أهم تعليمات المدرب', paras(first ? first + '.' : cues));
    }
    h10 += sec('معيار النجاح', has(sl) ? paras(sl) : '<p class="es-dim">المصدر مافيهوش معيار نجاح منصوص — راجع «اللي تراقبه» في الخطوة ٨.</p>');
    h10 += '</div>';
    if (notes.length) {
      h10 += '<div class="es-rev"><button type="button" class="es-rev-h" onclick="EPD_STEPS.revToggle(this)">' +
        '<span>كل ملاحظات المراجعة على التمرين</span><b>' + ar(notes.length) + ' ملاحظة</b><i>‹</i></button>' +
        '<div class="es-rev-b" hidden>' + notes.map(function (x) { return noteHTML(x.t) }).join('') + '</div></div>';
    }
    out.push({ t: 'قبل ما تنزل الملعب', hl: '', body: h10 });

    return out;
  }

  function figHTML(g, hl) {
    if (!window.EPD_RENDER) return '';
    var svg = '';
    try { svg = window.EPD_RENDER.render(g); } catch (e) { svg = ''; }
    if (!svg) return missBox('رسمة');
    return '<figure class="es-fig" data-hl="' + esc(hl || 'all') + '">' + svg + '</figure>';
  }
  function legendHTML(g) {
    if (!window.EPD_RENDER || !window.EPD_RENDER.legend) return '';
    try { return window.EPD_RENDER.legend(g) || ''; } catch (e) { return ''; }
  }

  /* ---------- الغلاف ---------- */
  var S = { id: '', name: '', rec: null, steps: [], i: 0 };

  function frameHTML() {
    var total = S.steps.length, cur = S.steps[S.i] || S.steps[0];
    var dots = '';
    for (var k = 0; k < total; k++) dots += '<button type="button" class="es-dot' + (k === S.i ? ' on' : '') + '" onclick="EPD_STEPS.go(' + k + ')" aria-label="خطوة ' + (k + 1) + '"></button>';
    return '<div class="es-hd"><div class="es-hd-t"><span class="es-k">فهمني التمرين كمدرب مبتدئ</span><b class="es-hd-n">' + esc(S.name || '') + '</b></div>' +
      '<button type="button" class="es-x" onclick="EPD_STEPS.close()" aria-label="قفل">×</button></div>' +
      '<div class="es-bar"><span class="es-cnt">الخطوة ' + ar(S.i + 1) + ' من ' + ar(total) + '</span>' +
      '<span class="es-ttl">' + esc(cur.t) + '</span></div>' +
      '<div class="es-dots">' + dots + '</div>' +
      '<div class="es-body" id="es-body">' + cur.body + '</div>' +
      '<div class="es-nav">' +
      '<button type="button" class="es-btn prev" onclick="EPD_STEPS.prev()"' + (S.i === 0 ? ' disabled' : '') + '>الخطوة السابقة</button>' +
      '<button type="button" class="es-btn next" onclick="EPD_STEPS.next()">' + (S.i >= total - 1 ? 'اقفل' : 'الخطوة التالية') + '</button>' +
      '</div>';
  }
  function paint() {
    var ov = document.getElementById('epd-steps-ov');
    if (!ov) return;
    ov.innerHTML = frameHTML();
    try { ov.scrollTop = 0; var b = document.getElementById('es-body'); if (b) b.scrollTop = 0; } catch (e) { }
  }

  window.EPD_STEPS = {
    open: function (btn) {
      var id = btn && btn.getAttribute ? btn.getAttribute('data-id') : btn;
      var name = btn && btn.getAttribute ? (btn.getAttribute('data-name') || '') : '';
      if (!id) return;
      S.id = id; S.name = name; S.i = 0; S.steps = []; S.rec = null;
      var ov = document.getElementById('epd-steps-ov');
      if (!ov) {
        ov = document.createElement('div');
        ov.id = 'epd-steps-ov'; ov.className = 'es-ov';
        ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
        document.body.appendChild(ov);
      }
      ov.innerHTML = '<div class="es-load">بيتحمّل شرح التمرين…</div>';
      ov.classList.add('on');
      document.documentElement.classList.add('es-lock');
      loadRec(id, function (rec) {
        if (!rec) { ov.innerHTML = '<div class="es-load">مفيش شرح محمّل للتمرين ده.</div>'; return; }
        S.rec = rec;
        S.steps = build(id, rec);
        paint();
      });
    },
    close: function () {
      var ov = document.getElementById('epd-steps-ov');
      if (ov) { ov.classList.remove('on'); ov.innerHTML = ''; }
      document.documentElement.classList.remove('es-lock');
    },
    go: function (i) {
      if (!S.steps.length) return;
      S.i = Math.max(0, Math.min(S.steps.length - 1, i | 0));
      paint();
    },
    next: function () { if (S.i >= S.steps.length - 1) { window.EPD_STEPS.close(); return; } window.EPD_STEPS.go(S.i + 1); },
    prev: function () { window.EPD_STEPS.go(S.i - 1); },
    revToggle: function (b) {
      var body = b && b.parentNode ? b.parentNode.querySelector('.es-rev-b') : null;
      if (!body) return;
      if (body.hasAttribute('hidden')) body.removeAttribute('hidden'); else body.setAttribute('hidden', '');
    },
    buttonHTML: buttonHTML
  };

  /* ---------- تركيب الزرار على الكارت (من غير أي تعديل في ملفات الورشة) ---------- */
  function buttonHTML(id, name) {
    return '<button type="button" class="es-open" data-id="' + esc(id) + '" data-name="' + esc(name || '') + '" onclick="EPD_STEPS.open(this)">' +
      '<span class="es-open-i">▶</span><span>فهمني التمرين كمدرب مبتدئ</span><i>١٠ خطوات</i></button>';
  }
  function cardId() {
    var m = String(location.hash || '').match(/^#\/epd\/card\/([^\/?#]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function inject() {
    var id = cardId();
    if (!id) return false;
    var sec = document.querySelector('section.epd');
    if (!sec || !sec.parentNode) return false;
    if (document.querySelector('.es-open[data-id="' + id.replace(/"/g, '') + '"]')) return true;
    var h1 = document.querySelector('h1');
    var name = h1 ? txt(h1.textContent) : '';
    var wrap = document.createElement('div');
    wrap.innerHTML = buttonHTML(id, name);
    var btn = wrap.firstChild;
    sec.parentNode.insertBefore(btn, sec);
    /* لينك مباشر للاختبار: ?steps=1 يفتح الوضع الجديد على طول */
    try {
      if (!window.__esAuto && /(?:^|[?&])steps=1(?:&|$)/.test(String(location.search || ''))) {
        window.__esAuto = 1;
        setTimeout(function () { try { window.EPD_STEPS.open(btn); } catch (e) { } }, 120);
      }
    } catch (e) { }
    return true;
  }
  var tries = 0, timer = setInterval(function () {
    tries++;
    var done = false;
    try { done = inject(); } catch (e) { }
    if (done || tries > 120) { clearInterval(timer); timer = null; }
  }, 400);
  window.addEventListener('hashchange', function () {
    tries = 0;
    if (!timer) timer = setInterval(function () {
      tries++;
      var done = false;
      try { done = inject(); } catch (e) { }
      if (done || tries > 120) { clearInterval(timer); timer = null; }
    }, 400);
  });
  document.addEventListener('keydown', function (ev) {
    var ov = document.getElementById('epd-steps-ov');
    if (!ov || !ov.classList.contains('on')) return;
    if (ev.key === 'Escape') window.EPD_STEPS.close();
    else if (ev.key === 'ArrowLeft') window.EPD_STEPS.next();
    else if (ev.key === 'ArrowRight') window.EPD_STEPS.prev();
  });
})();
