(function () {
  var D = window.APP;
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var app = document.getElementById('app');
  var scrollPos = {};

  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return String.fromCharCode(1632 + (+d)); });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  /* الفيديوهات جوّه الـAPK نفسها: مفيش تنزيل ومفيش جسر وسائط خارجي.
     الأرقام بتتقرأ من كتالوج الفيديوهات الحقيقي، والملفات بمساراتها الفعلية. */
  var VIDS = ((window.MIDMAR_DRILL_VIDEOS || {}).items) || [];

  function vBytes() { var n = 0; for (var i = 0; i < VIDS.length; i++) n += (+VIDS[i].bytes || 0); return n; }
  function vMb(b) { return Math.round(b / 1048576); }
  function nativeMedia() {
    try { if (window.MidmarNative && window.MidmarNative.mediaStatus) return JSON.parse(window.MidmarNative.mediaStatus()); } catch (e) {}
    return null;
  }
  function mediaState() {
    var nat = nativeMedia(), files = VIDS.length, bytes = vBytes();
    if (nat && typeof nat.files === "number" && nat.files > 0) {
      files = nat.files;
      if (typeof nat.bytes === "number" && nat.bytes > 0) bytes = nat.bytes;
    }
    return { files: files, bytes: bytes };
  }
  function videoSrc(item) {
    return "../../" + String((item && item.file) || "").replace(/^\/+/, "");
  }
  function partKey(t) {
    return String(t || "").replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/[^\w\u0600-\u06FF0-9]+/g, "").trim();
  }

  function mediaCard() {
    var m = mediaState();
    return '<a class="mediacard ready" href="#/v">' +
      '<div class="mc-top"><b>فيديوهات التمارين</b><span>' + ar(m.files) + ' فيديو · ' + ar(vMb(m.bytes)) + ' ميجا</span></div>' +
      '<div class="mc-note">كلها على الجهاز · بتشتغل بدون إنترنت</div>' +
      '</a>';
  }


  function viewVideos() {
    var m = mediaState();
    var h = topbar('فيديوهات التمارين', '#/');
    h += '<div class="stage-head"><h1>فيديوهات التمارين</h1>' +
      '<div class="meta">' + ar(m.files) + ' فيديو · ' + ar(vMb(m.bytes)) + ' ميجا · كلها على الجهاز</div></div>';
    if (!VIDS.length) return h + '<div class="notice">مفيش فيديوهات محمّلة في النسخة دي.</div>';
    for (var i = 0; i < VIDS.length; i++) {
      var v = VIDS[i];
      h += '<div class="videocard">' +
        '<div class="vc-head"><span class="vc-dot"></span>' + esc(v.t || 'فيديو') + '</div>' +
        '<video controls playsinline preload="none" src="' + esc(videoSrc(v)) + '"></video>' +
        (v.d ? '<div class="vc-note">' + esc(v.d) + '</div>' : '') +
        (v.lic ? '<div class="vc-note">الرخصة: ' + esc(v.lic) + '</div>' : '') +
        '</div>';
    }
    return h;
  }

  function readLast() {
    try {
    } catch (e) {}
    try { return JSON.parse(localStorage.getItem('tu_last') || 'null'); } catch (e) { return null; }
  }
  function writeLast(obj) {
    var raw = JSON.stringify(obj);
    try { localStorage.setItem('tu_last', raw); } catch (e) {}
  }
  function stageOf(key) {
    for (var i = 0; i < D.stages.length; i++) if (D.stages[i].key === key) return D.stages[i];
    return null;
  }
  function weekOf(stage, n) {
    for (var i = 0; i < stage.list.length; i++) if (stage.list[i].n === n) return stage.list[i];
    return null;
  }

  var ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    backL: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
  };

  function topbar(crumb, homeHref) {
    return '<div class="topbar">' +
      '<button class="back" onclick="history.back()" aria-label="رجوع">' + ICON.back + '</button>' +
      '<div class="crumb">' + esc(crumb) + '</div>' +
      (homeHref ? '<a class="home" href="' + homeHref + '">الرئيسية</a>' : '') +
      '</div>';
  }

  function bar(parts) {
    var total = 0, i;
    for (i = 0; i < parts.length; i++) total += parts[i].min;
    var h = '<div class="bar">';
    for (i = 0; i < parts.length; i++) {
      h += '<i style="width:' + (parts[i].min / total * 100).toFixed(2) + '%"></i>';
    }
    return h + '</div>';
  }

  function pills(parts) {
    var h = '<div class="pills">';
    for (var i = 0; i < parts.length; i++) {
      h += '<span class="pill">' + esc(parts[i].part) + ' ' + ar(parts[i].min) + '</span>';
    }
    return h + '</div>';
  }

  /* ---------------- home ---------------- */
  function viewHome() {
    var saved = readLast();
    var st = saved ? stageOf(saved.key) : null;
    var wk = st ? weekOf(st, saved.n) : null;

    var h = '<div class="hero">' +
      '<div class="kicker">المنهج الرسمي</div>' +
      '<h1>الوحدات التدريبية</h1>' +
      '<div class="rule"></div>' +
      '<p>' + esc(D.tagline) + '</p>' +
      '<div class="stat-row">' +
        '<div class="stat"><b>' + ar(D.stages.length) + '</b><span>مراحل</span></div>' +
        '<div class="stat"><b>' + ar(D.totalWeeks) + '</b><span>أسبوع</span></div>' +
        '<div class="stat"><b>' + ar(D.stages[0].minutes) + '</b><span>دقيقة للحصة</span></div>' +
      '</div>' +
      '</div>';

    if (st && wk) {
      h += '<a class="resume" href="#/w/' + st.key + '/' + wk.n + '">' +
        '<div class="txt">' +
          '<div class="lbl">كمّل من حيث وقفت</div>' +
          '<div class="ttl">' + esc(st.name) + ' · الأسبوع ' + ar(wk.n) + '</div>' +
          '<div class="sub">' + esc(wk.topic) + '</div>' +
        '</div>' +
        '<div class="go">' + ICON.chev + '</div>' +
      '</a>';
    }

    h += mediaCard();
    h += '<div class="section-label">المراحل</div>';
    for (var i = 0; i < D.stages.length; i++) {
      var s = D.stages[i];
      h += '<a class="stage-card" href="#/s/' + s.key + '">' +
        '<div class="num">' + ar(i + 1) + '</div>' +
        '<div class="body">' +
          '<h2>' + esc(s.name) + '</h2>' +
          '<div class="ages">' + esc(s.ages) + '</div>' +
          '<div class="split">' + s.split.split(' · ').map(function (x) { return '<span>' + esc(x.replace(/[0-9]+\s*$/, '').trim()) + '</span>'; }).join('') + '</div>' +
          '<div class="foot"><span>' + ar(s.weeks) + ' أسبوع</span><span>' + ar(s.minutes) + ' دقيقة للحصة</span></div>' +
        '</div>' +
        '<div class="arrow">' + ICON.chev + '</div>' +
      '</a>';
    }
    h += '<div class="foot-note">الوحدات التدريبية · ' + ar(D.totalWeeks) + ' أسبوع · الإصدار ' + esc(D.version) + '</div>';
    return h;
  }

  /* ---------------- stage ---------------- */
  function viewStage(key) {
    var s = stageOf(key);
    if (!s) return null;
    var h = topbar(s.name, '#/');
    h += '<div class="stage-head">' +
      '<h1>' + esc(s.name) + '</h1>' +
      '<div class="meta">' + esc(s.ages) + ' · ' + ar(s.weeks) + ' أسبوع · ' + ar(s.minutes) + ' دقيقة للحصة</div>' +
      pillsFromSplit(s.splitWords || s.split) +
      '</div>';
    h += '<div class="bar">' + splitBar(s) + '</div>';
    h += '<div class="section-label">الأسابيع</div>';
    for (var i = 0; i < s.list.length; i++) {
      var w = s.list[i];
      h += '<a class="week-row" href="#/w/' + s.key + '/' + w.n + '">' +
        '<div class="n">' + ar(w.n) + '</div>' +
        '<div class="info">' +
          '<div class="topic">' + esc(w.topic) + '</div>' +
          '<div class="drill">' + esc(w.src || w.drill) + '</div>' +
        '</div>' +
        '<span class="badge ' + (w.type === 'plan' ? 'plan' : 'gen') + '">' + esc(w.typeLabel) + '</span>' +
      '</a>';
    }
    return h;
  }
  function pillsFromSplit(split) {
    var bits = split.split(' · ');
    var h = '<div class="pills">';
    for (var i = 0; i < bits.length; i++) h += '<span class="pill">' + esc(bits[i]) + '</span>';
    return h + '</div>';
  }
  function splitBar(s) {
    var parts = [];
    var bits = s.split.split(' · ');
    for (var i = 0; i < bits.length; i++) {
      var m = bits[i].match(/(.+)\s+([0-9]+)\s*$/);
      if (m) {
        var num = parseInt(m[2].replace(/[0-9]/g, function (d) { return AR.indexOf(d); }), 10);
        parts.push({ part: m[1], min: num });
      }
    }
    var total = 0, k;
    for (k = 0; k < parts.length; k++) total += parts[k].min;
    if (!total) return '';
    var h = '';
    for (k = 0; k < parts.length; k++) h += '<i style="width:' + (parts[k].min / total * 100).toFixed(2) + '%"></i>';
    return h;
  }

  /* ---------------- week ---------------- */
  function viewWeek(key, n) {
    var s = stageOf(key);
    if (!s) return null;
    var w = weekOf(s, n);
    if (!w) return null;
    writeLast({ key: s.key, n: w.n });

    var h = topbar(s.name + ' · الأسبوع ' + ar(w.n), '#/');
    h += '<div class="week-head">' +
      '<div class="stage-line">' + esc(s.name) + '</div>' +
      '<h1>الأسبوع ' + ar(w.n) + '</h1>' +
      '<div class="topic">' + esc(w.topic) + '</div>' +
      (w.drill && w.drill !== w.topic ? '<div class="drill-name">' + esc(w.drill) + '</div>' : '') +
      '<div class="src">' + esc(w.srcYear || w.src || '') + '</div>' +
      '<div class="row">' +
        '<span class="badge ' + (w.type === 'plan' ? 'plan' : 'gen') + '">' + esc(w.typeLabel) + '</span>' +
        '<span class="total"><b>' + ar(w.total) + '</b> دقيقة</span>' +
      '</div>' +
      '</div>';
    h += bar(w.parts);
    h += '<div class="section-label">أجزاء الحصة</div>';

    for (var i = 0; i < w.parts.length; i++) {
      var p = w.parts[i];
      if (p.ph) {
        h += '<div class="part-card ph">' +
          '<div class="clock"><b>' + ar(p.min) + '</b><span>دقيقة</span></div>' +
          '<div class="mid">' +
            '<div class="pname">' + esc(p.part) + '</div>' +
            '<div class="ptitle">الجزء ده بيتجهز</div>' +
            '<div class="pnote">محتواه هيضاف في تحديث التطبيق الجاي.</div>' +
          '</div>' +
        '</div>';
      } else {
        var prev = '';
        if (p.blocks.length && p.blocks[0].k === 'p') prev = p.blocks[0].v;
        else if (p.blocks.length && p.blocks[0].v && p.blocks[0].v.length) prev = p.blocks[0].v[0];
        h += '<a class="part-card" href="#/p/' + s.key + '/' + w.n + '/' + i + '">' +
          '<div class="clock"><b>' + ar(p.min) + '</b><span>دقيقة</span></div>' +
          '<div class="mid">' +
            '<div class="pname">' + esc(p.part) + '</div>' +
            '<div class="ptitle">' + esc(p.title) + '</div>' +
            (prev ? '<div class="pnote clamp">' + esc(prev) + '</div>' : '') +
            (p.cool ? '<div class="cool-chip">تهدئة آخر 5 دقائق</div>' : '') +
          '</div>' +
          '<div class="chev">' + ICON.chev + '</div>' +
        '</a>';
      }
    }
    h += unitVideoCard(w.topic, s.key, w.n);
    h += '<div class="stepnav"><a href="#/s/' + s.key + '">كل أسابيع ' + esc(s.name) + '</a></div>';
    return h;
  }

  /* فيديوهات الوحدات (يوتيوب) — من data/unit-videos.js، متحقَّق منها، وبتشتغل بالنت */
  /* فيديوهات الوحدات بقت إنجليزي متحقق + سطر عربي تلخيصي (ملف unit-videos-en.js).
     ملف الفيديوهات العربي القديم مش بيتقرأ هنا خالص. */
  var UV = ((window.MDM_UNIT_VID_EN || {}).list) || [];
  function uvNorm(x) {
    return String(x || "")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0649/g, "\u064A")
      .replace(/[\u0640]/g, "")
      .replace(/[\u061B\u061F\u060C\u06D4\-\u2013\u2014_\/\\|()\[\]{}:,.!?"'\u00AB\u00BB]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function unitVideos(topic) {
    var t = uvNorm(topic), out = [];
    if (!t) return out;
    for (var i = 0; i < UV.length; i++) {
      var u = uvNorm(UV[i].topic || UV[i].unit);
      if (!u) continue;
      if (u === t || t.indexOf(u) >= 0 || u.indexOf(t) >= 0) out.push(UV[i]);
    }
    return out;
  }
  function uvClean(x) {
    return String(x || "")
      .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{1F900}-\u{1F9FF}]/gu, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  /* ترتيب العرض: عربي الأول، بعده الإنجليزي البصري، وأخيرًا الإنجليزي بالشرح الصوتي.
     كل فيديو بياخد شارة لغته، وثقة متوسطة بتاخد علامة «راجع». */
  function uvRank(v) {
    var l = String(v.lang || "");
    if (l.indexOf("عربي") >= 0) return 0;
    if (l.indexOf("بصري") >= 0) return 1;
    return 2;
  }
  function unitVideoCard(topic, stageKey, weekNo) {
    /* الأفضل بالمعرّف: u-<stage>-w<رقم الأسبوع> — يمنع إن موضوع متكرر في مرحلة تانية يجيب فيديو غلط */
    var list = [];
    var wantId = (stageKey && weekNo) ? ('u-' + stageKey + '-w' + (weekNo < 10 ? '0' + weekNo : weekNo)) : '';
    if (wantId) list = UV.filter(function (v) { return String(v.id || '') === wantId; });
    if (!list.length) list = unitVideos(topic).slice(0, 1);
    if (!list.length) return "";
    var h = '<div class="uvcard"><div class="vc-head"><span class="vc-dot"></span>فيديو الوحدة</div>';
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      var rev = (String(v.conf || '') === 'medium');
      /* السطر العربي التلخيصي الأول، وبعده عنوان الفيديو الإنجليزي، وبعده زرار الفيديو */
      if (v.summary) h += '<div class="uv-why">' + esc(v.summary) + '</div>';
      if (v.title) h += '<div class="uv-orig" dir="ltr">' + esc(uvClean(v.title)) + '</div>';
      h += '<div class="uv-meta"><span class="pill">إنجليزي</span>' + (rev ? ' <span class="pill">راجع</span>' : '') +
        ' ' + esc(v.channel || "") + (v.dur ? ' · ' + esc(v.dur) : "") + '</div>' +
        '<div class="uv-row">الفيديو مش متاح</div>';
    }
    return h + '</div>';
  }

  /* ---------------- part ---------------- */
  function viewPart(key, n, idx) {
    var s = stageOf(key);
    if (!s) return null;
    var w = weekOf(s, n);
    if (!w) return null;
    var p = w.parts[idx];
    if (!p) return null;
    if (p.ph) {
      var hp = topbar(s.name + ' · الأسبوع ' + ar(w.n) + ' · ' + p.part, '#/');
      hp += '<div class="part-head">' +
        '<div class="pname">' + esc(p.part) + ' · ' + ar(p.min) + ' دقيقة</div>' +
        '<h1>الجزء ده بيتجهز</h1>' +
        '<div class="sub"><span class="pill">' + esc(w.topic) + '</span></div>' +
        '</div>' +
        '<div class="notice">وقت الجزء محفوظ في الحصة (' + ar(p.min) + ' دقيقة) ومحتواه هيضاف في تحديث التطبيق الجاي.</div>' +
        (function(){
          var tot = w.parts.reduce(function(a,b){return a + (b.min||0)},0);
          var rows = w.parts.map(function(x,ix){
            var cur = ix === idx;
            return '<div class="item"' + (cur?' style="opacity:.55"':'') + '><span>' + esc(x.part) + ' · ' + ar(x.min) + ' دقيقة' + (cur?' (الجزء اللي انت فيه)':'') + '</span>' +
              (cur?'':'<a class="pill" href="#/p/' + s.key + '/' + w.n + '/' + ix + '">فتح</a>') + '</div>';
          }).join('');
          return '<div class="card"><h3>أجزاء الحصة كاملة</h3>' + rows +
            '<div class="sub">' + (window.arCount?arCount(w.parts.length,'part'):(w.parts.length+' جزء')) + ' · مجموع الوقت ' + ar(tot) + ' دقيقة · ' + esc(w.age || '') + '</div></div>';
        })() +
        '<div class="stepnav"><a href="#/w/' + s.key + '/' + w.n + '">كل أجزاء الأسبوع</a></div>';
      return hp;
    }

    var h = topbar(s.name + ' · الأسبوع ' + ar(w.n) + ' · ' + p.part, '#/');
    h += '<div class="part-head">' +
      '<div class="pname">' + esc(p.part) + ' · ' + ar(p.min) + ' دقيقة</div>' +
      '<h1>' + esc(p.title || w.topic) + '</h1>' +
      '<div class="sub">' +
        '<span class="pill">' + esc(w.topic) + '</span>' +
        (w.age && !titleHasAge(p.title, w.age) ? '<span class="pill orange">' + esc(w.age) + '</span>' : '') +
        '<span class="pill ' + (w.type === 'plan' ? 'red' : 'orange') + '">' + esc(w.typeLabel) + '</span>' +
      '</div>' +
      '</div>';

    h += '<div class="blocks">';
    for (var i = 0; i < p.blocks.length; i++) {
      var b = p.blocks[i];
      h += '<div class="block"><div class="lbl">' + esc(b.l) + '</div>';
      if (b.k === 'p') {
        h += '<p>' + esc(b.v) + '</p>';
      } else if (b.k === 'n') {
        h += '<ol>';
        for (var j = 0; j < b.v.length; j++) h += '<li><i>' + ar(j + 1) + '</i>' + esc(b.v[j]) + '</li>';
        h += '</ol>';
      } else {
        h += '<ul>';
        for (var k = 0; k < b.v.length; k++) h += '<li>' + esc(b.v[k]) + '</li>';
        h += '</ul>';
      }
      h += '</div>';
    }
    h += '</div>';

    if (p.cool) {
      h += '<div class="cooldown">' +
        '<div class="cool-lbl"><span class="cool-dot"></span>آخر 5 دقائق · تهدئة</div>' +
        '<p>' + esc(p.cool) + '</p>' +
        '</div>';
    }

    var prevIdx = -1, nextIdx = -1;
    for (var q = idx - 1; q >= 0; q--) if (!w.parts[q].ph) { prevIdx = q; break; }
    for (var r = idx + 1; r < w.parts.length; r++) if (!w.parts[r].ph) { nextIdx = r; break; }
    h += '<div class="stepnav">';
    if (prevIdx >= 0) h += '<a href="#/p/' + s.key + '/' + w.n + '/' + prevIdx + '">' + ICON.back + ' الجزء السابق</a>';
    if (nextIdx >= 0) h += '<a class="primary" href="#/p/' + s.key + '/' + w.n + '/' + nextIdx + '">الجزء التالي ' + ICON.chev + '</a>';
    if (prevIdx < 0 && nextIdx < 0) h += '<a href="#/w/' + s.key + '/' + w.n + '">رجوع للأسبوع</a>';
    h += '</div>';
    h += '<div class="stepnav"><a href="#/w/' + s.key + '/' + w.n + '">كل أجزاء الأسبوع</a></div>';
    return h;
  }

  function titleHasAge(title, age) {
    var digits = (age.match(/[0-9]+/g) || []).join('');
    if (!digits) return false;
    var t = (title.match(/[0-9]+/g) || []).join(' ');
    return t.indexOf(digits) >= 0;
  }

  /* ---------------- router ---------------- */
  var current = '';

  function render() {
    var hash = location.hash.replace(/^#/, '');
    if (!hash || hash === '/') hash = '/';
    if (current && current !== hash) scrollPos[current] = window.scrollY;
    current = hash;

    var html = null;
    var m;
    if (hash === '/') {
      html = viewHome();
    } else if ((m = hash.match(/^\/s\/([\w-]+)$/))) {
      html = viewStage(m[1]);
    } else if ((m = hash.match(/^\/w\/([\w-]+)\/(\d+)$/))) {
      html = viewWeek(m[1], parseInt(m[2], 10));
    } else if (hash === '/v') {
      html = viewVideos();
    } else if ((m = hash.match(/^\/p\/([\w-]+)\/(\d+)\/(\d+)$/))) {
      html = viewPart(m[1], parseInt(m[2], 10), parseInt(m[3], 10));
    }

    if (html === null && (hash === '/p' || hash === '/s' || hash === '/w')) {
      html = viewHome();
    }

    if (html === null) {
      html = topbar('مش موجود', '#/') + '<div class="notice">الصفحة اللي بتدور عليها مش موجودة.</div>';
      app.innerHTML = html;
      window.scrollTo(0, 0);
      return;
    }
    app.innerHTML = html;
    var y = scrollPos[hash] || 0;
    window.scrollTo(0, y);
    if (!y) window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);

  // resume: open the last week on launch
  var startHash = '';
  try {
    var saved0 = readLast();
    if (saved0 && stageOf(saved0.key) && weekOf(stageOf(saved0.key), saved0.n)) {
      startHash = '/w/' + saved0.key + '/' + saved0.n;
    }
  } catch (e) {}

  if (!location.hash && startHash) {
    history.replaceState(null, '', '#/');
    render();
    location.hash = '#' + startHash;
  } else {
    render();
  }
})();
