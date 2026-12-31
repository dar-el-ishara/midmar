/* MIDMAR — طبقة العرض (عيّنة على شاشتين: #/review/s و #/plan)
   NumberFlow · Motion · Bézier Easing (فانيلا) + خمس جزر React محمّلة محليًا.
   مفيش لمس لأي محتوى: كل الإضافات عناصر جديدة، واللي بيتستبدل بيترجع زي ما كان لو الجزيرة وقعت. */
(function () {
  'use strict';
  var M = window.MDM_MOTION, NF = window.NumberFlow, BE = window.BezierEasing;
  if (!M || !NF || !BE) return;

  var doc = document, root = doc.documentElement;
  /* مسار الطبقة نفسها — عشان باندل الجزر يتحمّل من نفس مكان الملف مهما كان المسار */
  var SELF_SRC = (doc.currentScript && doc.currentScript.src) || '';
  var SELF_DIR = SELF_SRC ? SELF_SRC.replace(/[^\/]*$/, '') : '';
  root.classList.add('mdmui');

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  var EASE = BE(0.22, 1, 0.36, 1);
  var EASE_BAR = BE(0.32, 0.72, 0, 1);

  /* ستايل NumberFlow */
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
  function parseNum(txt) {
    var s = String(txt == null ? '' : txt).trim();
    var m = s.match(/^([^\d٠-٩]*)([\d٠-٩][\d٠-٩.,٬\s]*)([^\d٠-٩]*)$/);
    if (!m) return null;
    var d = m[2].replace(/[^0-9٠-٩]/g, '');
    if (!d) return null;
    var n = 0;
    for (var i = 0; i < d.length; i++) { var k = AR.indexOf(d[i]); n = n * 10 + (k > -1 ? k : +d[i]); }
    if (!isFinite(n)) return null;
    return { n: n, pre: m[1], suf: m[3] };
  }
  function counter(el) {
    var p = parseNum(el.textContent);
    if (!p) return;
    var target = p.n, nf;
    try {
      nf = new NF();
      nf.locales = 'ar-EG';
      nf.format = { useGrouping: false, numberingSystem: 'arab' };
      nf.animated = !reduce;
    } catch (e) { return; }
    el.textContent = '';
    if (p.pre) el.appendChild(doc.createTextNode(p.pre));
    el.appendChild(nf);
    if (p.suf) el.appendChild(doc.createTextNode(p.suf));
    try { nf.update(0); } catch (e) {}
    if (reduce) { try { nf.update(target); } catch (e) {} return; }
    try {
      var a = M.animate(0, target, {
        duration: target > 300 ? 1.1 : 0.85, ease: EASE,
        onUpdate: function (v) { try { nf.update(Math.round(v)); } catch (e) {} }
      });
      if (a && a.finished) a.finished.then(function () { try { nf.update(target); } catch (e) {} }).catch(function () {});
    } catch (e) { try { nf.update(target); } catch (e2) {} }
  }
  function bars() {
    var list = doc.querySelectorAll('.pbar > i'), i, el, w, pct, n = 0;
    for (i = 0; i < list.length && n < 30; i++) {
      el = list[i]; w = el.style.width || '';
      if (!w) continue;
      pct = parseFloat(w);
      if (!isFinite(pct) || pct <= 0.5) continue;
      el.style.transition = 'none'; el.style.width = '0%';
      try { M.animate(el, { width: pct + '%' }, { duration: 0.8, ease: EASE_BAR, delay: 0.05 * n }); }
      catch (e) { el.style.width = pct + '%'; }
      n++;
    }
  }
  function rings() {
    var rs = doc.querySelectorAll('.ring svg'), i;
    for (i = 0; i < rs.length && i < 3; i++) {
      var c = rs[i].querySelectorAll('circle');
      if (c.length < 2) continue;
      var el = c[c.length - 1];
      var dash = parseFloat(el.getAttribute('stroke-dasharray'));
      var off = parseFloat(el.getAttribute('stroke-dashoffset'));
      if (!isFinite(dash) || !isFinite(off) || off >= dash) continue;
      (function (el, dash, off) {
        try {
          el.setAttribute('stroke-dashoffset', dash);
          M.animate(dash, off, { duration: 1.1, ease: EASE, onUpdate: function (v) { el.setAttribute('stroke-dashoffset', v); } });
        } catch (e) { el.setAttribute('stroke-dashoffset', off); }
      })(el, dash, off);
    }
  }
  function pageIn() {
    var page = doc.querySelector('#view .page') || doc.querySelector('.page');
    if (!page) return;
    var kids = [], i, el;
    for (i = 0; i < page.children.length && kids.length < 16; i++) {
      el = page.children[i];
      if (!el.offsetHeight) continue;
      kids.push(el);
    }
    if (!kids.length) return;
    var clear = function () {
      for (var j = 0; j < kids.length; j++) {
        try { kids[j].style.opacity = ''; kids[j].style.transform = ''; } catch (e) {}
      }
    };
    try {
      var a = M.animate(kids, { opacity: [0.55, 1], y: [10, 0] }, { duration: 0.32, ease: EASE, delay: M.stagger(0.03) });
      if (a && a.finished) a.finished.then(clear).catch(clear);
    } catch (e) { clear(); }
    /* شبكة أمان: لو أي أنيميشن اتقطع، منسيبش عنصر مخفي */
    setTimeout(clear, 900);
  }

  /* ---------------- جزر React ---------------- */
  var HOSTS = [];        // {host, name, props, holder}
  var reactReady = false, loading = false;

  var OFF = (function () {
    try {
      var m = (location.search || '').match(/[?&]off=([a-z,]+)/i);
      return m ? m[1].toLowerCase().split(',') : [];
    } catch (e) { return []; }
  })();
  function off(name) { return OFF.indexOf('all') > -1 || OFF.indexOf(name) > -1; }

  function mkHost(name, props, opts) {
    if (off(name)) { var skip = doc.createElement('div'); skip.style.display = 'none'; return skip; }
    var d = doc.createElement('div');
    d.className = 'mdm-island';
    d.setAttribute('data-island', name);
    var rec = { host: d, name: name, props: props || {}, holder: (opts && opts.holder) || null, done: false };
    HOSTS.push(rec);
    d.addEventListener('mdm-island-fail', function () { restore(rec); });
    if (reactReady) setTimeout(function () { mountOne(rec); }, 0);
    /* لو الجزيرة ما جاهزة في ٣ ثواني: نشيلها ونسيب الأصل زي ما هو */
    setTimeout(function () { if (!rec.done && !d.getAttribute('data-island-ready')) restore(rec); }, 3200);
    return d;
  }
  function ready(rec) {
    rec.done = true;
    if (rec.holder) { rec.holder.style.display = 'none'; }
  }
  function restore(rec) {
    var d = rec.host;
    if (rec.holder) { rec.holder.style.display = ''; }   // الأصل يرجع زي ما كان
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
    s.onload = function () {
      reactReady = true;
      for (var i = 0; i < HOSTS.length; i++) mountOne(HOSTS[i]);
    };
    s.onerror = function () { for (var i = 0; i < HOSTS.length; i++) restore(HOSTS[i]); };
    doc.head.appendChild(s);
  }
  function idleLoad() {
    try {
      if (window.requestIdleCallback) window.requestIdleCallback(loadReact, { timeout: 2200 });
      else setTimeout(loadReact, 1200);
    } catch (e) { setTimeout(loadReact, 1200); }
  }

  /* ---------------- أدوات بناء المحتوى ---------------- */
  function el(tag, cls, html) {
    var d = doc.createElement(tag);
    if (cls) d.className = cls;
    if (html != null) d.innerHTML = html;
    return d;
  }
  function an(v) { try { return arNum(v); } catch (e) { return String(v); } }
  function numStrip(rows, bez) {
    return mkHost('counters', { rows: rows, ease: bez || EASE });
  }

  /* ---------------- شاشة الحصة (#/review/s) ---------------- */
  function pageSession(page) {
    var plan = null;
    try { plan = sesPlan(); } catch (e) {}
    var ids = (plan && plan.ids) || [];
    var lessons = [];
    for (var i = 0; i < ids.length; i++) {
      var l = null;
      try { l = LBYID[ids[i]]; } catch (e) {}
      if (l) lessons.push({ id: l.id, t: l.t, s: l.s });
    }
    if (!lessons.length) return;

    var secName = '';
    try { secName = (SEC[lessons[0].s] || {}).name || ''; } catch (e) {}
    var today = '';
    try {
      var d = new Date();
      today = d.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' });
    } catch (e) {}

    var anchor = page.querySelector('h2');
    var shell = page.querySelector('.card');

    /* 1) Liquid Glass */
    var glass = mkHost('glass', {
      kicker: 'حصة اليوم', date: today,
      title: 'خطة الجلسة: اقرأ · حل · اكتب',
      chips: []
    });
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(glass, anchor);
    else if (shell && shell.parentNode) shell.parentNode.insertBefore(glass, shell.nextSibling);

    /* 2) Magic UI marquee */
    var mq = mkHost('marquee', {
      items: ['٣ دروس قصيرة', '٥ أسئلة', 'ملاحظة واحدة بكلامك', 'تمرين تطبيقي', secName]
    });
    glass.parentNode.insertBefore(mq, glass.nextSibling);

    /* 3) Animate UI — خطوات الجلسة */
    var tabs = mkHost('tabs', {
      active: 's1',
      tabs: [{ id: 's1', label: 'الدرس ١' }, { id: 's2', label: 'الدرس ٢' }, { id: 's3', label: 'الدرس ٣' }, { id: 's4', label: 'الأسئلة' }],
      onChange: function (id) {
        var n = +String(id).replace('s', '') || 1;
        try { sesStep(n); } catch (e) {}
      }
    });
    mq.parentNode.insertBefore(tabs, mq.nextSibling);

    /* 4) dnd-kit — بدل صفوف الدروس (الصفوف الأصلية تفضل ظاهرة لحد ما الجزيرة تجهز) */
    var rows = [], n = anchor ? anchor.nextElementSibling : null;
    while (n && n.tagName === 'A' && (n.classList.contains('row') || n.classList.contains('card'))) { rows.push(n); n = n.nextElementSibling; }
    var list = null;
    if (rows.length) {
      var holder = doc.createElement('div');
      holder.className = 'mdm-rows';
      rows[0].parentNode.insertBefore(holder, rows[0]);
      for (var r = 0; r < rows.length; r++) holder.appendChild(rows[r]);
      list = mkHost('sortable', {
        items: lessons.map(function (x) { return { id: x.id, title: x.t, meta: secName, href: '#/lesson/' + x.id }; }),
        onReorder: function (newIds) {
          try {
            var p = sesPlan(); p.ids = newIds.slice(); save();
            if (window.showMsg) showMsg('تم ترتيب الجلسة');
          } catch (e) {}
        }
      }, { holder: holder });
      holder.parentNode.insertBefore(list, holder);
    }

    /* 5) NumberFlow — شريط أرقام */
    var nums = numStrip([{ v: lessons.length, k: 'دروس' }, { v: 5, k: 'أسئلة' }, { v: 45, k: 'دقيقة' }]);
    var lastNode = list || (rows.length ? rows[rows.length - 1] : (anchor || shell));
    if (lastNode && lastNode.parentNode) lastNode.parentNode.insertBefore(nums, lastNode.nextSibling);

    /* 6) Affect UI — اقتراح */
    var first = lessons[0];
    var ap = mkHost('approval', {
      badge: 'اقتراح', title: 'نبدأ بالدرس الأول؟',
      reason: 'أقصر طريق لبداية الجلسة: ' + first.t + (secName ? ' — ' + secName : ''),
      options: ['بدل: ابدأ بمراجعة سريعة', 'بدل: افتح الخطة اليومية'],
      accept: 'يلا نبدأ', decline: 'مش دلوقتي',
      onAccept: function () { try { go('#/lesson/' + first.id); } catch (e) {} },
      onDecline: function () { try { showMsg('تمام، الجلسة زي ما هي'); } catch (e) {} }
    });
    nums.parentNode.insertBefore(ap, nums.nextSibling);

    /* 7) React Bits — كارت ببقعة ضوء */
    var dn = 0, tot = 0, dr = 0;
    try { dn = Object.keys(S.done || {}).length; tot = TOT.lessons || 0; dr = TOT.drills || 0; } catch (e) {}
    var sp = mkHost('spotlight', {
      kicker: 'المنهج', value: an(tot) + ' درسًا · ' + an(dr) + ' تمرينًا',
      sub: dn ? ('خلصت ' + an(dn) + ' درسًا') : 'لسه ما بدأتش — ابدأ من أول درس',
      pct: tot ? Math.round(dn / tot * 100) : 0, href: '#/path'
    });
    ap.parentNode.insertBefore(sp, ap.nextSibling);
  }

  /* ---------------- شاشة الخطة (#/plan) ---------------- */
  function pagePlan(page) {
    var L = [], doneN = 0, nx = 1;
    try { L = dailyPlan() || []; doneN = L.filter(function (d) { return dayState(d) === 'done'; }).length; nx = nextDayN(); } catch (e) {}
    if (!L.length) return;

    var today = '';
    try { today = new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) {}

    var firstCard = page.querySelector('.card');
    var glass = mkHost('glass', {
      kicker: 'خطة الـ١٠٠ يوم', date: today,
      title: 'يوم ' + an(nx) + ' هو اللي جاي',
      chips: [{ v: an(doneN), k: 'خلصتها' }, { v: an(L.length - doneN), k: 'فاضلة' }]
    });
    if (firstCard && firstCard.parentNode) firstCard.parentNode.insertBefore(glass, firstCard);
    else page.appendChild(glass);

    var mq = mkHost('marquee', {
      items: ['يوم ' + an(nx) + ' جاي', '٣ دروس في اليوم', '٥ أسئلة', 'ملاحظة', 'تمرين تطبيقي']
    });
    glass.parentNode.insertBefore(mq, glass.nextSibling);

    var nums = numStrip([{ v: doneN, k: 'يوم خلصته' }, { v: L.length - doneN, k: 'يوم فاضل' }, { v: nx, k: 'يومك الحالي' }]);
    mq.parentNode.insertBefore(nums, mq.nextSibling);

    /* Animate UI — فلتر الشبكة */
    var grid = page.querySelector('.pgrid');
    var tabs = mkHost('tabs', {
      active: 'all',
      tabs: [{ id: 'all', label: 'كل الأيام' }, { id: 'done', label: 'خلصتها' }, { id: 'next', label: 'اللي جاي' }],
      onChange: function (id) {
        var g = page.querySelector('.pgrid'); if (!g) return;
        var kids = g.children, i, st;
        for (i = 0; i < kids.length; i++) {
          st = kids[i].className || '';
          kids[i].style.display =
            id === 'all' ? '' :
            id === 'done' ? (/pday\s+done/.test(st) ? '' : 'none') :
            (/pday\s+done/.test(st) ? 'none' : '');
        }
      }
    });
    nums.parentNode.insertBefore(tabs, nums.nextSibling);

    var sp = mkHost('spotlight', {
      kicker: 'الخطة', value: doneN + ' من ' + L.length,
      sub: 'يوم مكتمل — كمّل على نفس الإيقاع', pct: L.length ? Math.round(doneN / L.length * 100) : 0, href: '#/day/' + nx
    });
    tabs.parentNode.insertBefore(sp, tabs.nextSibling);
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
    var page = doc.querySelector('#view .page');
    if (!page) return;
    try {
      if (r.page === 'review' && r.sub === 's') pageSession(page);
      else if (r.page === 'plan') pagePlan(page);
    } catch (e) { try { console.error('MIDMAR ui', e && e.message); } catch (_) {} }
    for (var hi = 0; hi < HOSTS.length; hi++) { try { mountOne(HOSTS[hi]); } catch (e) {} }
    var routeKey = r.page + '/' + r.sub;
    if (!reduce && routeKey !== lastRoute) { try { pageIn(); } catch (e) {} }
    lastRoute = routeKey;
    try { bars(); } catch (e) {}
    try { rings(); } catch (e) {}
    idleLoad();
  }

  /* التوست */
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
