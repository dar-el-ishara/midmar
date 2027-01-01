/* MIDMAR — طبقة عرض: NumberFlow · Motion · Bézier Easing + جزر React محمّلة محليًا.
   مفيش لمس لأي محتوى أو بيانات: كل الإضافات عناصر جديدة.
   لو جزيرة ما جاهزة في ٣ ثواني بتتشال، والأصل يفضل زي ما هو. */
(function () {
  'use strict';
  var M = window.MDM_MOTION, NF = window.NumberFlow, BE = window.BezierEasing;
  if (!M || !NF || !BE) return;

  var doc = document, root = doc.documentElement;
  var SELF_SRC = (doc.currentScript && doc.currentScript.src) || '';
  var SELF_DIR = SELF_SRC ? SELF_SRC.replace(/[^\/]*$/, '') : '';
  root.classList.add('mdmui');

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var EASE = BE(0.22, 1, 0.36, 1);
  var EASE_BAR = BE(0.32, 0.72, 0, 1);

  try {
    var S = window.NumberFlowStyles;
    if (S && S.length) {
      var st = doc.createElement('style');
      st.id = 'mdmui-nf';
      st.textContent = S[1] + '\n' + S[2];
      doc.head.appendChild(st);
    }
  } catch (e) {}

  /* ---------------- أدوات ---------------- */
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function an(v) { try { return arNum(v); } catch (e) { return String(v); } }
  function el(tag, cls, html) {
    var d = doc.createElement(tag);
    if (cls) d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  }
  function q(sel, root) { try { return (root || doc).querySelector(sel); } catch (e) { return null; } }
  function qa(sel, root) { try { return [].slice.call((root || doc).querySelectorAll(sel)); } catch (e) { return []; } }

  /* مصدر الحقيقة للأرقام: نفس مفتاح الحالة اللي التطبيق بيكتبه — عشان ما نعرضش أصفار كاذبة */
  function doneMap() {
    var d = {};
    try {
      var raw = localStorage.getItem('midmar_v3') || localStorage.getItem('midmar_v3_mirror') || localStorage.getItem('midmar_v2') || '{}';
      var o = JSON.parse(raw);
      if (o && o.done && typeof o.done === 'object') d = o.done;
    } catch (e) {}
    return d;
  }
  function progress() {
    var o = { done: 0, total: 0, pct: 0, drills: 0, units: 0, sections: 0 };
    try { o.done = Object.keys(doneMap()).length; } catch (e) {}
    try { o.total = TOT.lessons || 0; o.drills = TOT.drills || 0; o.units = TOT.units || 0; } catch (e) {}
    try { o.sections = (DATA.sections || []).length; } catch (e) {}
    o.pct = o.total ? Math.round(o.done / o.total * 100) : 0;
    return o;
  }

  /* ---------------- جزر React ---------------- */
  var HOSTS = [];
  var reactReady = false, loading = false;
  var OFF = (function () {
    try {
      var m = (location.search || '').match(/[?&]off=([a-z,]+)/i);
      return m ? m[1].toLowerCase().split(',') : [];
    } catch (e) { return []; }
  })();
  function off(name) { return OFF.indexOf('all') > -1 || OFF.indexOf(name) > -1; }

  function mkHost(name, props, opts) {
    if (off(name)) return null;
    var d = doc.createElement('div');
    d.className = 'mdm-island';
    d.setAttribute('data-island', name);
    var rec = { host: d, name: name, props: props || {}, holder: (opts && opts.holder) || null, done: false };
    HOSTS.push(rec);
    d.addEventListener('mdm-island-fail', function () { restore(rec); });
    if (reactReady) setTimeout(function () { mountOne(rec); }, 0);
    setTimeout(function () { if (!rec.done && !d.getAttribute('data-island-ready')) restore(rec); }, 3200);
    return d;
  }
  function ready(rec) { rec.done = true; if (rec.holder) rec.holder.style.display = 'none'; }
  function restore(rec) {
    var d = rec.host;
    if (rec.holder) rec.holder.style.display = '';
    if (d && d.parentNode) d.parentNode.removeChild(d);
  }
  function mountOne(rec) {
    try {
      if (!window.MDMReact || !rec.host.parentNode) return;
      if (rec.host.getAttribute('data-island-mounted') === '1') return;
      window.MDMReact.mount(rec.host, rec.name, rec.props, function () { ready(rec); });
    } catch (e) { restore(rec); }
  }
  function loadReact() {
    if (reactReady || loading) return;
    loading = true;
    var s = doc.createElement('script');
    s.src = SELF_DIR + 'vendor/react-islands.js';
    s.onload = function () { reactReady = true; for (var i = 0; i < HOSTS.length; i++) mountOne(HOSTS[i]); };
    s.onerror = function () { for (var i = 0; i < HOSTS.length; i++) restore(HOSTS[i]); };
    doc.head.appendChild(s);
  }
  function idleLoad() {
    try {
      if (window.requestIdleCallback) window.requestIdleCallback(loadReact, { timeout: 2200 });
      else setTimeout(loadReact, 1200);
    } catch (e) { setTimeout(loadReact, 1200); }
  }

  /* ---------------- حركة فانيلا ---------------- */
  function bars() {
    var list = qa('.pbar > i'), i, e, w, pct, n = 0;
    for (i = 0; i < list.length && n < 30; i++) {
      e = list[i]; w = e.style.width || '';
      if (!w) continue;
      pct = parseFloat(w);
      if (!isFinite(pct) || pct <= 0.5) continue;
      e.style.transition = 'none'; e.style.width = '0%';
      try { M.animate(e, { width: pct + '%' }, { duration: 0.8, ease: EASE_BAR, delay: 0.05 * n }); }
      catch (err) { e.style.width = pct + '%'; }
      n++;
    }
  }
  function rings() {
    var rs = qa('.ring svg'), i;
    for (i = 0; i < rs.length && i < 3; i++) {
      var c = rs[i].querySelectorAll('circle');
      if (c.length < 2) continue;
      var e = c[c.length - 1];
      var dash = parseFloat(e.getAttribute('stroke-dasharray'));
      var o = parseFloat(e.getAttribute('stroke-dashoffset'));
      if (!isFinite(dash) || !isFinite(o) || o >= dash) continue;
      (function (e, dash, o) {
        try {
          e.setAttribute('stroke-dashoffset', dash);
          M.animate(dash, o, { duration: 1.1, ease: EASE, onUpdate: function (v) { e.setAttribute('stroke-dashoffset', v); } });
        } catch (err) { e.setAttribute('stroke-dashoffset', o); }
      })(e, dash, o);
    }
  }
  function pageIn() {
    var page = q('#view .page') || q('.page');
    if (!page) return;
    var kids = [], i, e;
    for (i = 0; i < page.children.length && kids.length < 16; i++) {
      e = page.children[i];
      if (!e.offsetHeight) continue;
      kids.push(e);
    }
    if (!kids.length) return;
    var clear = function () { for (var j = 0; j < kids.length; j++) { try { kids[j].style.opacity = ''; kids[j].style.transform = ''; } catch (x) {} } };
    try {
      var a = M.animate(kids, { opacity: [0.55, 1], y: [10, 0] }, { duration: 0.32, ease: EASE, delay: M.stagger(0.03) });
      if (a && a.finished) a.finished.then(clear).catch(clear);
    } catch (err) { clear(); }
    setTimeout(clear, 900);
  }

  /* ---------------- تركيب الجزيرة في مكانها ---------------- */
  function place(node, anchor, pos) {
    if (!node) return null;
    if (!anchor) { var page = q('#view .page'); if (page) page.appendChild(node); return node; }
    if (pos === 'before') anchor.parentNode.insertBefore(node, anchor);
    else if (pos === 'after') anchor.parentNode.insertBefore(node, anchor.nextSibling);
    else anchor.parentNode.insertBefore(node, anchor);
    return node;
  }

  /* ---------------- محتوى الشاشات ---------------- */
  function numsBlock(rows) {
    var w = el('div', 'card mdm-nums'), h = '<div class="mdm-nums-row">';
    for (var i = 0; i < rows.length; i++) {
      var v = rows[i].v;
      var shown = (typeof v === 'number') ? an(v) : (v == null ? '…' : String(v));
      h += '<div class="mdm-num"><b data-x>' + shown + '</b><span>' + rows[i].k + '</span></div>';
    }
    w.innerHTML = h + '</div>';
    return w;
  }

  var TODAY = '';
  try { TODAY = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}

  function build(page, route) {
    var p = progress();
    var name = route.page, sub = route.sub;

    function addGlass(cfg, anchor, pos) {
      var n = mkHost('glass', { kicker: cfg.kicker || '', date: cfg.date || TODAY, title: cfg.title || '', chips: cfg.chips || [] });
      place(n, anchor, pos); return n;
    }
    function addMq(items, anchor, pos) {
      var n = mkHost('marquee', { items: items }); place(n, anchor, pos); return n;
    }
    function addNums(rows, anchor, pos) {
      /* أرقام ثابتة بس: جزيرة العدّاد كانت بتبدأ من صفر وتعدّ لحد الرقم،
         فبتعرض صفر مؤقت (وصفر كاذب لو الحركة اتوقفت). الأرقام هنا محسوبة من نفس المصدر. */
      var w = numsBlock(rows);
      place(w, anchor, pos);
      return w;
    }
    function addSpot(cfg, anchor, pos) {
      var n = mkHost('spotlight', cfg); place(n, anchor, pos); return n;
    }

    if (name === 'home') {
      var hero = q('.hero', page) || page;
      var g = addGlass({
        kicker: 'مِضمار', title: 'مرجعك في علوم الرياضة والأداء',
        chips: [{ v: an(p.done), k: 'درس خلصته' }, { v: an(p.pct) + '٪', k: 'من المنهج' }]
      }, hero, 'after');
      var m = addMq([an(p.total) + ' درس', an(p.drills) + ' تمرين', an(p.units) + ' وحدة', 'خطة ١٠٠ يوم', 'بيشتغل أوفلاين'], g, 'after');
      var nb = addNums([{ v: p.done, k: 'درس خلصته' }, { v: Math.max(0, p.total - p.done), k: 'درس فاضل' }, { v: p.pct, k: '٪ من المنهج' }], m, 'after');
      addSpot({
        kicker: 'تقدّمك في المنهج', value: an(p.done) + ' من ' + an(p.total),
        sub: p.done ? 'كمّل على نفس الإيقاع' : 'لسه ما بدأتش — أول درس مستنيك',
        pct: p.pct, href: '#/path'
      }, nb, 'after');
      addApproval({
        badge: 'اقتراح', title: 'نبدأ بجلسة اليوم؟',
        reason: '٣ دروس قصيرة + ٥ أسئلة + ملاحظة واحدة. حوالي ٢٥ دقيقة.',
        options: ['بدل: خطة الـ١٠٠ يوم', 'بدل: مراجعة المستحق'],
        accept: 'يلا نبدأ', decline: 'مش دلوقتي',
        onAccept: function () { try { go('#/review/s'); } catch (e) {} },
        onDecline: function () { try { showMsg('تمام، زي ما تحب'); } catch (e) {} }
      }, q('.split', page) || null, 'before');
    }

    else if (name === 'plan') {
      var L = [];
      try { L = dailyPlan() || []; } catch (e) {}
      var doneN = 0, nx = 1;
      try { doneN = L.filter(function (d) { return dayState(d) === 'done'; }).length; nx = nextDayN(); } catch (e) {}
      var firstCard = q('.card', page);
      var g2 = addGlass({
        kicker: 'خطة الـ١٠٠ يوم', title: 'يوم ' + an(nx) + ' هو اللي جاي',
        chips: [{ v: an(doneN), k: 'خلصتها' }, { v: an(Math.max(0, L.length - doneN)), k: 'فاضلة' }]
      }, firstCard, 'before');
      var m2 = addMq(['يوم ' + an(nx) + ' جاي', '٣ دروس في اليوم', '٥ أسئلة', 'ملاحظة', 'تمرين تطبيقي'], g2, 'after');
      var n2 = addNums([{ v: doneN, k: 'يوم خلصته' }, { v: Math.max(0, L.length - doneN), k: 'يوم فاضل' }, { v: nx, k: 'يومك الحالي' }], m2, 'after');
      addSpot({ kicker: 'الخطة', value: an(doneN) + ' من ' + an(L.length), sub: 'يوم مكتمل', pct: L.length ? Math.round(doneN / L.length * 100) : 0, href: '#/day/' + nx }, n2, 'after');
      addTabs({
        active: 'all',
        tabs: [{ id: 'all', label: 'كل الأيام' }, { id: 'done', label: 'خلصتها' }, { id: 'next', label: 'اللي جاي' }],
        onChange: function (id) {
          var g = q('.pgrid', page); if (!g) return;
          [].slice.call(g.children).forEach(function (k) {
            var st = k.className || '';
            k.style.display = id === 'all' ? '' : (id === 'done' ? (/pday\s+done/.test(st) ? '' : 'none') : (/pday\s+done/.test(st) ? 'none' : ''));
          });
        }
      }, q('.pgrid', page), 'before');
    }

    else if (name === 'review' && sub === 's') {
      var plan = null;
      try { plan = sesPlan(); } catch (e) {}
      var ids = (plan && plan.ids) || [];
      var lessons = [];
      for (var i = 0; i < ids.length; i++) { var l = null; try { l = LBYID[ids[i]]; } catch (e) {} if (l) lessons.push({ id: l.id, t: l.t, s: l.s }); }
      if (!lessons.length) return;
      var secName = ''; try { secName = (SEC[lessons[0].s] || {}).name || ''; } catch (e) {}
      var anchor = q('h2', page), shell = q('.card', page);
      var g3 = addGlass({ kicker: 'حصة اليوم', title: 'خطة الجلسة: اقرأ · حل · اكتب' }, anchor || shell, anchor ? 'before' : 'after');
      var m3 = addMq(['٣ دروس قصيرة', '٥ أسئلة', 'ملاحظة واحدة بكلامك', 'تمرين تطبيقي', secName], g3, 'after');
      var stepNow = 1;
      try { stepNow = Math.min(4, Math.max(1, sesPlan().step || 1)); } catch (e) {}
      addTabs({
        active: 's' + stepNow,
        tabs: [{ id: 's1', label: 'الدرس ١' }, { id: 's2', label: 'الدرس ٢' }, { id: 's3', label: 'الدرس ٣' }, { id: 's4', label: 'الأسئلة' }],
        onChange: function (id) { try { sesStep(+String(id).replace('s', '') || 1); } catch (e) {} }
      }, m3, 'after');
      var rows = [], nn = anchor ? anchor.nextElementSibling : null;
      while (nn && nn.tagName === 'A' && (nn.classList.contains('row') || nn.classList.contains('card'))) { rows.push(nn); nn = nn.nextElementSibling; }
      var listNode = null;
      if (rows.length) {
        var holder = doc.createElement('div');
        holder.className = 'mdm-rows';
        rows[0].parentNode.insertBefore(holder, rows[0]);
        for (var r = 0; r < rows.length; r++) holder.appendChild(rows[r]);
        listNode = mkHost('sortable', {
          items: lessons.map(function (x) { return { id: x.id, title: x.t, meta: secName, href: '#/lesson/' + x.id }; }),
          onReorder: function (newIds) {
            try { var pp = sesPlan(); pp.ids = newIds.slice(); save(); if (window.showMsg) showMsg('تم ترتيب الجلسة'); } catch (e) {}
          }
        }, { holder: holder });
        holder.parentNode.insertBefore(listNode, holder);
      }
      var last = listNode || (rows.length ? rows[rows.length - 1] : (anchor || shell));
      var n3 = addNums([{ v: lessons.length, k: 'دروس' }, { v: 5, k: 'أسئلة' }, { v: 45, k: 'دقيقة' }], last, 'after');
      addApproval({
        badge: 'اقتراح', title: 'نبدأ بالدرس الأول؟',
        reason: 'أقصر طريق لبداية الجلسة: ' + lessons[0].t + (secName ? ' — ' + secName : ''),
        options: ['بدل: ابدأ بمراجعة سريعة', 'بدل: افتح الخطة اليومية'],
        accept: 'يلا نبدأ', decline: 'مش دلوقتي',
        onAccept: function () { try { go('#/lesson/' + lessons[0].id); } catch (e) {} },
        onDecline: function () { try { showMsg('تمام، الجلسة زي ما هي'); } catch (e) {} }
      }, n3, 'after');
      addSpot({ kicker: 'المنهج', value: an(p.total) + ' درسًا · ' + an(p.drills) + ' تمرينًا', sub: p.done ? ('خلصت ' + an(p.done) + ' درسًا') : 'لسه ما بدأتش — ابدأ من أول درس', pct: p.pct, href: '#/path' }, null, null);
    }

    else if (name === 'dash') {
      var h1 = q('h1', page);
      var g4 = addGlass({ kicker: 'لوحتي', title: 'صورة كاملة لتقدمك', chips: [{ v: an(p.done), k: 'درس خلصته' }, { v: an(p.pct) + '٪', k: 'من المنهج' }] }, h1, 'after');
      var n4 = addNums([{ v: p.done, k: 'درس مكتمل' }, { v: Math.max(0, p.total - p.done), k: 'فاضل' }, { v: p.sections, k: 'قسم' }], g4, 'after');
      addSpot({ kicker: 'المنهج', value: an(p.done) + ' من ' + an(p.total), sub: 'درسًا خلصته · ' + an(p.pct) + '٪ من المنهج', pct: p.pct, href: '#/path' }, n4, 'after');
    }

    else if (name === 'day') {
      var c = q('.card', page);
      var dn = 0, tot = 0, nx2 = sub;
      try { var d = dayById(+sub); if (d) { dn = dayDone(d); tot = dayLessons(d).length; } } catch (e) {}
      var g5 = addGlass({ kicker: 'يوم ' + an(sub), title: dn ? ('خلصت ' + an(dn) + ' من ' + an(tot)) : 'اليوم لسه ما بدأش', chips: [{ v: an(tot), k: 'دروس' }, { v: '٥', k: 'أسئلة' }] }, c, 'after');
      var n5 = addNums([{ v: dn, k: 'درس خلصته' }, { v: Math.max(0, tot - dn), k: 'فاضل' }, { v: 5, k: 'أسئلة' }], g5, 'after');
      addApproval({
        badge: 'اقتراح', title: 'نبدأ أول درس في اليوم؟',
        reason: 'الترتيب مبني على المسار — أول درس هو الأساس.',
        accept: 'افتح أول درس', decline: 'مش دلوقتي',
        onAccept: function () { try { var dd = dayById(+sub); var ls = dayLessons(dd); if (ls[0]) go('#/lesson/' + ls[0].id); } catch (e) {} }
      }, n5, 'after');
    }

    else if (name === 'path') {
      var h2p = q('h1', page);
      var g6 = addGlass({ kicker: 'المسار', title: 'من الصفر للاحتراف', chips: [{ v: an(p.total), k: 'درس' }, { v: an(p.pct) + '٪', k: 'خلصت' }] }, h2p, 'after');
      addNums([{ v: p.done, k: 'درس خلصته' }, { v: Math.max(0, p.total - p.done), k: 'فاضل' }, { v: p.sections, k: 'قسم' }], g6, 'after');
    }

    else if (name === 'stage') {
      var cS = q('.card', page);
      var lsS = [], dnS = 0;
      try { var _dm = doneMap(); lsS = lessonsOfStage(+sub) || []; dnS = lsS.filter(function (id) { return _dm[id]; }).length; } catch (e) {}
      var g7 = addGlass({ kicker: 'المرحلة', title: 'مرحلتك الحالية', chips: [{ v: an(dnS), k: 'خلصت' }, { v: an(Math.max(0, lsS.length - dnS)), k: 'فاضل' }] }, cS, 'after');
      addNums([{ v: lsS.length, k: 'درس في المرحلة' }, { v: dnS, k: 'خلصته' }, { v: lsS.length ? Math.round(dnS / lsS.length * 100) : 0, k: '٪' }], g7, 'after');
    }

    else if (name === 'section') {
      var nb2 = addNums([{ v: p.done, k: 'درس خلصته' }, { v: p.total, k: 'درس في المنهج' }, { v: p.pct, k: '٪' }], q('.card.tight', page) || q('p.mut', page), 'after');
      addSpot({ kicker: 'القسم', value: an(p.done) + ' من ' + an(p.total), sub: 'درسًا خلصته · ' + an(p.pct) + '٪ من المنهج', pct: p.pct, href: '#/path' }, null, null);
    }

    else if (name === 'lib') {
      var mL = addMq(['مكتبة التمارين', an(p.drills) + ' تمرين', 'بحث بالجيل والمهارة', 'كل تمرين مربوط بدروسه'], q('p.mut', page), 'after');
      addNums([{ v: p.drills, k: 'تمرين' }, { v: p.total, k: 'درس' }, { v: p.units, k: 'وحدة' }], mL, 'after');
    }

    else if (name === 'glossary') {
      var nG = 0;
      try { nG = (window.GLOSS && window.GLOSS.length) || 0; } catch (e) {}
      if (!nG) { try { nG = (window.MDM_TERMS && window.MDM_TERMS.length) || 0; } catch (e) {} }
      var mG = addMq(['المعجم', 'مصطلح إنجليزي · معناه · استخدامه', 'بحث فوري'], q('p.mut', page), 'after');
      addNums([{ v: nG || '…', k: 'بند في المعجم' }, { v: p.total, k: 'درس' }, { v: p.sections, k: 'قسم' }], mG, 'after');
    }

    else if (name === 'audit') {
      addNums([{ v: p.total, k: 'درس' }, { v: p.drills, k: 'تمرين' }, { v: p.units, k: 'وحدة' }], q('h1', page), 'after');
    }

    else if (name === 'cert') {
      addNums([{ v: p.done, k: 'درس خلصته' }, { v: p.pct, k: '٪ من المنهج' }, { v: p.sections, k: 'قسم' }], q('h1', page), 'after');
    }
  }

  function addTabs(cfg, anchor, pos) {
    var n = mkHost('tabs', cfg);
    place(n, anchor, pos);
    return n;
  }
  function addApproval(cfg, anchor, pos) {
    var n = mkHost('approval', cfg);
    place(n, anchor, pos);
    return n;
  }

  /* ---------------- التشغيل ---------------- */
  function route() {
    var h = (location.hash || '#/home').slice(2);
    var parts = h.split('/').filter(Boolean);
    return { page: (parts[0] || 'home').split('?')[0], sub: parts[1] || '' };
  }

  var lastRoute = null;
  function enhance() {
    HOSTS = [];
    var r = route();
    var page = q('#view .page');
    if (!page) return;
    try { build(page, r); } catch (e) { try { console.error('MIDMAR ui', e && e.message); } catch (x) {} }
    for (var hi = 0; hi < HOSTS.length; hi++) { try { mountOne(HOSTS[hi]); } catch (e) {} }
    var key = r.page + '/' + r.sub;
    if (!reduce && key !== lastRoute) { try { pageIn(); } catch (e) {} }
    lastRoute = key;
    try { bars(); } catch (e) {}
    try { rings(); } catch (e) {}
    idleLoad();
  }

  var _sm = window.showMsg;
  if (typeof _sm === 'function') {
    window.showMsg = function (m) {
      var r = _sm.apply(this, arguments);
      try {
        var t = doc.getElementById('toast');
        if (t && !reduce) {
          var a = M.animate(t, { opacity: [0, 1], y: [16, 0], scale: [0.94, 1], x: '-50%' }, { duration: 0.38, ease: EASE });
          if (a && a.finished) a.finished.then(function () { t.style.transform = ''; t.style.opacity = ''; }).catch(function () { t.style.transform = ''; t.style.opacity = ''; });
        }
      } catch (e) {}
      return r;
    };
  }

  var _r = window.render;
  if (typeof _r === 'function') {
    window.render = function () {
      var out = _r.apply(this, arguments);
      try { enhance(); } catch (e) {}
      return out;
    };
  }

  enhance();
})();
