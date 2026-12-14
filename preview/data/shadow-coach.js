/* مِضمار — مدرب الظل: وضع الجيب.
   بيقرا هدف الحصة والتمرين ونقاط التدريب بصوت عالي، وبيعرض ستين ثانية كلام
   متبنية من بيانات الحصة نفسها. أوفلاين بالكامل. */
(function () {
  var KEY_RATE = 'mdm_shadow_rate';
  var KEY_SEEN = 'mdm_shadow_seen';

  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }
  function arr(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
  function clean(s) {
    return String(s == null ? '' : s).replace(/\s+/g, ' ').replace(/[«»]/g, '').replace(/[.\u066B]+$/,'').trim();
  }

  /* ===== مصادر النص: تمارين اليوم، وورقة الحصة لو اتملت ===== */
  function todayDrills() {
    var out = [];
    try {
      if (window.MDM_PATH && MDM_PATH.today) {
        var d = MDM_PATH.today();
        (MDM_PATH.blocksOf ? MDM_PATH.blocksOf(d) : []).forEach(function (b) {
          (b.items || []).forEach(function (it) {
            arr(it.drills).forEach(function (x) { if (x && x.id) out.push(x); });
          });
        });
      }
    } catch (e) {}
    if (out.length) return out;
    try {
      if (window.MDM_PATH_UI && MDM_PATH_UI.dayDrills) {
        var dno = 0;
        try { var t = MDM_PATH && MDM_PATH.today ? MDM_PATH.today() : null; if (t && t.no !== undefined) dno = t.no; } catch (e) {}
        var dd = MDM_PATH_UI.dayDrills(dno);
        if (arr(dd).length) return arr(dd);
        dd = MDM_PATH_UI.dayDrills();
        if (arr(dd).length) return arr(dd);
      }
    } catch (e) {}
    return out;
  }

  function sheetVals() {
    try {
      var raw = JSON.parse(localStorage.getItem('mdm_sheet') || 'null');
      var v = raw && raw.values ? raw.values : raw;
      return v && typeof v === 'object' ? v : {};
    } catch (e) { return {}; }
  }

  /* ===== بناء كلام الستين ثانية من البيانات ===== */
  function script() {
    var ds = todayDrills(), sh = sheetVals();
    var goal = clean(sh.goal || '');
    var drill = clean(sh.drill || '');
    var points = [];

    if (sh.coachingPoints) {
      String(sh.coachingPoints).split(/[·\n]+/).forEach(function (x) { var c = clean(x); if (c) points.push(c); });
    }
    if (!points.length && ds[0]) {
      arr(ds[0].coaching_points).forEach(function (x) {
        String(x).split(/[·\n]+/).forEach(function (y) { var c = clean(y); if (c) points.push(c); });
      });
    }
    if (!goal && ds[0]) {
      goal = arr(ds[0].goal).map(clean).filter(Boolean).slice(0, 3).join('، ');
    }
    if (!drill && ds[0]) drill = clean(ds[0].name_ar || '');

    points = points.filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 3);

    var watch = '';
    if (ds[0] && arr(ds[0].errPairs).length) {
      var e = ds[0].errPairs[0];
      watch = clean(typeof e === 'string' ? e : (e && (e.fix || e.err || e.wrong)) || '');
    }
    if (!watch && ds[0]) {
      var st = arr(ds[0].steps);
      if (st.length) watch = clean(st[0]);
    }

    var lines = [];
    if (goal) lines.push('هدف النهارده: ' + goal + '.');
    if (drill) lines.push('التمرين: ' + drill + '.');
    if (points.length) lines.push('أهم نقاط التدريب: ' + points.join('، ') + '.');
    if (watch) lines.push('خلي بالك من حاجة واحدة: ' + watch + '.');
    if (!lines.length) lines.push('مفيش بيانات خطة النهارده لسه. افتح خطة النهارده الأول عشان الكلام يتبني منها.');
    return { text: lines.join(' '), goal: goal, drill: drill, points: points, watch: watch, drills: ds };
  }

  /* ===== الصوت ===== */
  function nat() { return window.MidmarNative || null; }
  function ttsOk() {
    var N = nat();
    try { return !!(N && N.ttsAvailable && N.ttsAvailable()); } catch (e) { return false; }
  }
  function rate() {
    var v = 1;
    try { v = parseFloat(localStorage.getItem(KEY_RATE) || '1'); } catch (e) {}
    if (!(v > 0)) v = 1;
    return v;
  }
  function setRate(v) { try { localStorage.setItem(KEY_RATE, String(v)); } catch (e) {} }
  /* بيدوّر على الملف المسجّل الأول، وبيرجع لـTTS لو مش موجود */
  function speakSlug(kind, slug, text) {
    try {
      if (window.MDM_VOICE) { var r = MDM_VOICE.play(kind, slug, text); return r !== 'none'; }
    } catch (e) {}
    return speak(text);
  }

  function speak(text) {
    var N = nat();
    if (!N || !N.ttsSpeak) return false;
    try { return !!N.ttsSpeak(text, rate()); } catch (e) { return false; }
  }
  function stop() { var N = nat(); try { if (N && N.ttsStop) N.ttsStop(); } catch (e) {} }
  function keep(on) { var N = nat(); try { if (N && N.keepAwake) N.keepAwake(!!on); } catch (e) {} }

  var RATES = [{ v: 0.75, t: 'بطيء' }, { v: 1, t: 'عادي' }, { v: 1.25, t: 'سريع' }];

  /* ===== الشاشة ===== */
  function screen() {
    var S = script();
    var ok = ttsOk();
    var r = rate();
    var h = '<button class="back" onclick="MDM.shadowExit()">→ خطة النهارده</button>';
    h += '<h1>مدرب الظل</h1>';
    h += '<div class="card" style="border-color:var(--accent)">' +
      '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.15);margin-bottom:6px">' + esc(n(60)) + ' ثانية قبل الحصة</div>' +
      '<div class="muted">الكلام ده مبني من بيانات خطة النهارده نفسها.</div></div>';

    if (!ok) {
      h += '<div class="card"><div class="muted" style="line-height:1.9">الصوت العربي مش متاح على الجهاز ده. الكلام مكتوب تحت بخط كبير، ولو حبيت تسمعه سطّب صوت عربي من إعدادات الجهاز.</div></div>';
    }

    h += '<div class="card"><div style="font-size:calc(var(--base)*1.28);line-height:2">' + esc(S.text) + '</div></div>';

    if (ok) {
      h += '<button class="btn wide" style="padding:20px;font-size:calc(var(--base)*1.15)" onclick="MDM.shadowPlay()">شغّل الصوت</button>';
      h += '<button class="btn wide ghost" style="margin-top:10px;padding:16px" onclick="MDM.shadowStop()">قف</button>';
      h += '<div class="section-title"><h2>سرعة الصوت</h2></div><div class="chips">' +
        RATES.map(function (x) {
          return '<span class="chip' + (Math.abs(x.v - r) < 0.01 ? ' on' : '') + '" onclick="MDM.shadowRate(' + x.v + ')">' + x.t + '</span>';
        }).join('') + '</div>';
      h += '<div class="muted" style="margin-top:10px">الشاشة مش هتقفل وانت في وضع الجيب.</div>';
    }

    h += '<button class="btn wide ghost" style="margin-top:10px;padding:16px" onclick="MDM.shadowRun()">أثناء الحصة · مؤقت البلوكات</button>';
    h += '<button class="btn wide ghost" style="margin-top:10px;padding:16px" onclick="MDM.shadowPost()">بعد الحصة · تلات جمل</button>';
    var _p = curPost();
    if (_p && (_p.fix || _p.best || _p.focus)) {
      h += '<div class="card" style="margin-top:12px"><div class="muted">آخر تلات جمل محفوظة</div>' +
        (_p.best ? '<div style="line-height:1.9">أحسن لاعب: ' + esc(_p.best) + '</div>' : '') +
        (_p.focus ? '<div style="line-height:1.9">محتاج تركيز: ' + esc(_p.focus) + '</div>' : '') +
        (_p.fix ? '<div style="line-height:1.9">تعديل الحصة الجاية: ' + esc(_p.fix) + '</div>' : '') + '</div>';
    }
    h += '<div class="section-title"><h2>اللي هتقوله</h2></div>';
    var rows = [];
    if (S.goal) rows.push(['الهدف', S.goal]);
    if (S.drill) rows.push(['التمرين', S.drill]);
    S.points.forEach(function (p, i) { rows.push(['نقطة ' + n(i + 1), p]); });
    if (S.watch) rows.push(['خلي بالك', S.watch]);
    if (!rows.length) rows.push(['الحصة', 'مفيش بيانات لسه']);
    rows.forEach(function (x) {
      h += '<div class="row"><div><div class="ttl">' + esc(x[0]) + '</div><div class="sub">' + esc(x[1]) + '</div></div></div>';
    });
    if (S.drills.length) {
      h += '<div class="section-title"><h2>تمارين النهارده</h2></div>';
      S.drills.forEach(function (d) {
        h += '<div class="row"><div><div class="ttl">' + esc(clean(d.name_ar || '')) + '</div>' +
          '<div class="sub">' + esc(arr(d.goal).map(clean).slice(0, 2).join('، ')) + '</div></div></div>';
      });
    }
    return h;
  }

  /* ===== ٢) أثناء الحصة: مؤقت البلوكات ونداء النقطة الجاية ===== */
  var KEY_POST = 'mdm_shadow_post';
  var RUN = { blocks: [], i: 0, left: 0, on: false, iv: null, said: {} };

  function blocksOfDay() {
    var out = [];
    try {
      if (window.MDM_PATH && MDM_PATH.today && MDM_PATH.blocksOf) {
        MDM_PATH.blocksOf(MDM_PATH.today()).forEach(function (b) {
          var m = b.minutes || 0, names = [];
          (b.items || []).forEach(function (it) { if (it.minutes) m += it.minutes; if (it.name) names.push(clean(it.name)); });
          if (m > 0) out.push({ name: names.length ? names.slice(0, 2).join('، ') : clean(b.name || 'بلوك'), min: m });
        });
      }
    } catch (e) {}
    return out;
  }
  function mmss(sec) {
    var s = Math.max(0, Math.round(sec)), m = Math.floor(s / 60);
    return n(m) + ':' + n(('0' + (s % 60)).slice(-2));
  }
  function runScreen() {
    if (!RUN.blocks.length) RUN.blocks = blocksOfDay();
    if (!RUN.blocks.length) {
      return '<button class="back" onclick="MDM.shadowExit()">→ خطة النهارده</button><h1>مدرب الظل</h1>' +
        '<div class="card"><div class="muted">مفيش بلوكات لليوم ده، افتح خطة النهارده الأول.</div></div>';
    }
    var b = RUN.blocks[RUN.i] || RUN.blocks[0];
    var nx = RUN.blocks[RUN.i + 1];
    var h = '<button class="back" onclick="MDM.shadowStopRun()">→ وقف</button>';
    h += '<h1>' + esc(b.name) + '</h1>';
    h += '<div class="card" style="text-align:center;border-color:var(--accent)">' +
      '<div id="shr-time" style="font-family:var(--fh);font-size:calc(var(--base)*2.6);line-height:1.2">' + esc(mmss(RUN.left || b.min * 60)) + '</div>' +
      '<div class="muted" id="shr-sub">' + esc(n(b.min)) + ' دقيقة · بلوك ' + esc(n(RUN.i + 1)) + ' من ' + esc(n(RUN.blocks.length)) + '</div>' +
      '</div>';
    if (nx) h += '<div class="card"><div class="muted">اللي بعده</div><div style="font-family:var(--fh)">' + esc(nx.name) + '</div></div>';
    h += '<button class="btn wide" id="shr-btn" style="padding:20px;font-size:calc(var(--base)*1.15)" onclick="MDM.shadowStart()">' +
      (RUN.on ? 'شغال… اقف من فوق' : 'ابدأ المؤقت') + '</button>';
    h += '<div style="display:flex;gap:10px;margin-top:10px">' +
      '<button class="btn ghost" style="flex:1;padding:16px" onclick="MDM.shadowPrev()">اللي فات</button>' +
      '<button class="btn ghost" style="flex:1;padding:16px" onclick="MDM.shadowNext()">اللي بعده</button></div>';
    h += '<div class="muted" style="margin-top:12px;line-height:1.9">هيعدّي الوقت لوحده ويقول بصوت قبل آخر دقيقتين من كل بلوك، وبعدين ينقلك للبلوك اللي بعده. الشاشة مش هتقفل.</div>';
    return h;
  }
  function paint() {
    var b = RUN.blocks[RUN.i] || RUN.blocks[0];
    var t = document.getElementById('shr-time');
    if (t && b) t.textContent = mmss(RUN.left);
    var btn = document.getElementById('shr-btn');
    if (btn && RUN.on) btn.textContent = 'شغال… اقف من فوق';
  }
  function startRun() {
    if (!RUN.blocks.length) RUN.blocks = blocksOfDay();
    if (!RUN.blocks.length) return;
    if (!RUN.left) RUN.left = (RUN.blocks[RUN.i] || RUN.blocks[0]).min * 60;
    if (RUN.iv) return;
    RUN.on = true;
    keep(true);
    RUN.iv = setInterval(function () {
      RUN.left--;
      var b = RUN.blocks[RUN.i];
      if (!b) { stopRun(); return; }
      if (RUN.left === 120 && !RUN.said['b' + RUN.i]) { RUN.said['b' + RUN.i] = 1; speakSlug('system', 'two_min_left__' + b.key, 'باقي دقيقتين على ' + b.name + '.'); }
      if (RUN.left <= 0) {
        var nx = RUN.blocks[RUN.i + 1];
        if (nx) {
          RUN.i++;
          RUN.left = nx.min * 60;
          speakSlug('system', 'block_done__' + b.key + '__' + nx.key, 'خلصنا ' + b.name + '. يلا ننتقل لـ' + nx.name + '.');
          if (window.MDM && MDM.render) MDM.render();
        } else {
          speakSlug('system', 'session_done', 'خلصت الحصة. افتح مدرب الظل وخد التلات جمل.');
          stopRun();
          return;
        }
      }
      paint();
    }, 1000);
  }
  function stopRun() {
    if (RUN.iv) { clearInterval(RUN.iv); RUN.iv = null; }
    RUN.on = false;
    stop();
    keep(false);
  }
  function gotoBlock(k) {
    if (!RUN.blocks.length) RUN.blocks = blocksOfDay();
    RUN.i = Math.max(0, Math.min(RUN.blocks.length - 1, k));
    RUN.left = (RUN.blocks[RUN.i] || { min: 0 }).min * 60;
    if (window.MDM && MDM.render) MDM.render();
  }

  /* ===== ٣) بعد الحصة: تلات جمل ===== */
  function posts() { try { return JSON.parse(localStorage.getItem(KEY_POST) || '{}') || {}; } catch (e) { return {}; } }
  function dayNo() { try { var d = MDM_PATH.today(); return d && d.no !== undefined ? d.no : 1; } catch (e) { return 1; } }
  function savePost(o) {
    var all = posts();
    all[dayNo()] = o;
    try { localStorage.setItem(KEY_POST, JSON.stringify(all)); } catch (e) {}
  }
  function curPost() { return posts()[dayNo()] || null; }
  var PICK = { best: '', focus: '' };

  function postScreen() {
    var p = curPost() || {};
    var h = '<button class="back" onclick="MDM.shadowExit()">→ خطة النهارده</button>';
    h += '<h1>بعد الحصة</h1>';
    h += '<div class="card"><div class="muted" style="line-height:1.9">تلات جمل بس. اختار اللاعب من قايمتك بضغطة، واكتب التعديل اللي هتعمله الحصة الجاية.</div></div>';
    h += '<div class="section-title"><h2>أحسن لاعب</h2></div><div id="shr-best" class="chips"></div>';
    h += '<div class="section-title"><h2>لاعب محتاج تركيز</h2></div><div id="shr-focus" class="chips"></div>';
    h += '<div class="section-title"><h2>تعديل واحد للحصة الجاية</h2></div>' +
      '<textarea id="shr-fix" style="width:100%;min-height:90px;padding:12px;border-radius:12px;border:1px solid var(--line);background:transparent;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95);line-height:1.9">' + esc(p.fix || '') + '</textarea>';
    h += '<button class="btn wide" style="margin-top:12px" onclick="MDM.shadowSavePost()">احفظ التلات جمل</button>';
    if (p.ts) h += '<div class="muted" style="margin-top:10px">محفوظة قبل كده، وآخر تعديل: ' + esc(p.fix || 'مفيش') + '</div>';
    return h;
  }
  function fillPickers() {
    var host = document.getElementById('shr-best');
    if (!host) return;
    var p = curPost() || {};
    PICK.best = PICK.best || p.best || '';
    PICK.focus = PICK.focus || p.focus || '';
    var render2 = function (list) {
      ['best', 'focus'].forEach(function (which) {
        var box = document.getElementById(which === 'best' ? 'shr-best' : 'shr-focus');
        if (!box) return;
        var html = '';
        if (!list.length) html = '<span class="muted">قايمة اللاعبين فاضية. ضيف لاعبين من حسابي.</span>';
        list.forEach(function (x) {
          var nm = clean(x.name || x.name_ar || x.n || x.ar || '');
          if (!nm) return;
          var on = PICK[which] === nm;
          html += '<span class="chip' + (on ? ' on' : '') + '" onclick="MDM.shadowPick(\'' + which + '\',\'' + nm.replace(/'/g, "\\'") + '\')">' + esc(nm) + '</span>';
        });
        html += '<span class="chip' + (!PICK[which] ? ' on' : '') + '" onclick="MDM.shadowPick(\'' + which + '\',\'\')">مفيش</span>';
        box.innerHTML = html;
      });
    };
    var list = [];
    try {
      if (window.MDM_PLAYERS && MDM_PLAYERS.dumpAll) {
        MDM_PLAYERS.dumpAll().then(function (arr) { render2(arr || []); }).catch(function () { render2([]); });
        return;
      }
    } catch (e) {}
    render2(list);
  }
  function savePostFromScreen() {
    var fixEl = document.getElementById('shr-fix');
    var fix = fixEl ? clean(fixEl.value) : '';
    if (!PICK.best && !PICK.focus && !fix) return false;
    savePost({ best: PICK.best, focus: PICK.focus, fix: fix, ts: new Date().toISOString(), day: dayNo() });
    return true;
  }

  window.MDM_SHADOW = {
    screen: screen, script: script, speak: speak, stop: stop, keep: keep,
    rate: rate, setRate: setRate, ttsOk: ttsOk, todayDrills: todayDrills,
    runScreen: runScreen, startRun: startRun, stopRun: stopRun, gotoBlock: gotoBlock,
    postScreen: postScreen, fillPickers: fillPickers, savePostFromScreen: savePostFromScreen,
    pick: function (which, nm) { PICK[which] = nm || ''; fillPickers(); },
    blocksOfDay: blocksOfDay, curPost: curPost, mmss: mmss,
    next: function () { gotoBlock(RUN.i + 1); }, prev: function () { gotoBlock(RUN.i - 1); },
    idx: function () { return RUN.i; }
  };
})();
