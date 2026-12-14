/* مِضمار — موديول رسم وتحريك التمارين
   ملف واحد، JavaScript + SVG، بدون مكتبات وبدون شبكة. يعمل أوفلاين داخل WebView.
   الاستخدام:
     MIDMAR_ANIM.mount(el, drill)              // تمرين من PLAN_LIB
     MIDMAR_ANIM.mount(el, {week: w, part: 1}) // جزء من وحدة تدريبية
     MIDMAR_ANIM.mount(el, {drill: d, anim: d.anim})
   التمرين بلا بيانات حركة بيتعرض كرسم ثابت + الخطوات المكتوبة (بدون حركة مزيفة). */
(function () {
  if (window.MIDMAR_ANIM) return;
  var NS = 'http://www.w3.org/2000/svg';
  var AR = '٠١٢٣٤٥٦٧٨٩';
  var UID = 0;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return AR[+d]; }); }
  /* أرقام القميص لاتينية بس — الباقي في الموديول عربي زي ما هو */
  /* كورة ماسكة في لاعب: تتزح شويّة عن نص القرص عشان رقم اللاعب ميتغطاش */
  function ballXY(b) {
    var bx = b[0] + 2.6, by = b[1] + 2.6;
    if (bx > 98.4) bx = 98.4; if (bx < 1.6) bx = 1.6;
    if (by > 58.4) by = 58.4; if (by < 1.6) by = 1.6;
    return [bx, by];
  }
  function lat(s) { return String(s).replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); }); }
  function iso(t) {
    return esc(t).replace(/([0-9]+(?:[\u2013\u2014\-\u00d7:/][0-9]+)*)/g, '<bdi dir="ltr">$1</bdi>');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }

  /* ---------- مساحات اللعب ---------- */
  var PITCH = {
    square: { w: 80, h: 80 },
    area: { w: 100, h: 52 },
    half: { w: 120, h: 80 },
    full: { w: 120, h: 76 }
  };

  /* ---------- تحويل التمرين/الوحدة لمسرح واحد ---------- */
  function normPitch(p) {
    var k = (p && p.kind) || 'area';
    var base = PITCH[k] || PITCH.area;
    return {
      kind: k,
      w: num(p && p.w, base.w),
      h: num(p && p.h, base.h),
      label: (p && p.label) || '',
      goals: (p && p.goals) || 0, midGoals: !!(p && p.midGoals),
      divider: !!(p && p.divider),
      zones: (p && p.zones) || null,
      hzones: (p && p.hzones) || null,
      boxes: (p && p.boxes) || null,
      /* شبكة ملاعب: n ملعب جانب بعض */
      grid: (p && p.grid) || null,
      gridGoals: (p && p.gridGoals) || ''
    };
  }

  function normPlayer(p, i) {
    return {
      id: p.id || ('p' + i),
      x: num(p.x, 50), y: num(p.y, 50),
      team: (p.team === 'b' || p.team === 'g' || p.team === 'n') ? p.team : 'a',
      /* المدرب مالوش حرف جوه القرص: «م» المفردة بتتشابه مع «؟» في الحجم الصغير،
         والاسم مكتوب فوق القرص في اللابل، فالقرص بيفضل من غير حرف */
      n: (p.team === 'g' && p.role) ? '' : (p.n != null ? String(p.n) : (p.role ? '' : ar(i + 1))),
      role: p.role || '',
      ghost: !!p.ghost,
      ball: !!p.ball
    };
  }

  /* خطوة: {say, moves:[{id,to:[x,y]}], dribble:{id,to}, ball:{to:id|[x,y]}, hold}
     moves = جري بدون كورة (سهم متقطع)، dribble = جري بالكورة، ball = تمريرة (سهم متصل) */
  function normStep(s) {
    var st = { say: s.say || '', moves: [], dribbles: [], ball: null, reset: null, hold: num(s.hold, 420) };
    /* reset = كرة جديدة بتحط في مكانها من غير أي خط (تمارين الكور المتعددة) */
    if (s.reset && Array.isArray(s.reset)) st.reset = [num(s.reset[0], 50), num(s.reset[1], 50)];
    (s.moves || []).forEach(function (m) {
      if (m && m.id && m.to) st.moves.push({ id: m.id, to: [num(m.to[0], 0), num(m.to[1], 0)] });
    });
    var dr = s.dribble ? (Array.isArray(s.dribble) ? s.dribble : [s.dribble]) : [];
    dr.forEach(function (d) {
      if (d && d.id && d.to) st.dribbles.push({ id: d.id, to: [num(d.to[0], 0), num(d.to[1], 0)] });
    });
    if (s.swap) {
      st.swap = [];
      s.swap.forEach(function (w) { if (w && w.id) st.swap.push({ id: w.id, team: w.team || 'a', ghost: !!w.ghost }); });
    }
    if (s.ball) {
      if (Array.isArray(s.ball.to)) st.ball = { to: [num(s.ball.to[0], 0), num(s.ball.to[1], 0)] };
      else if (s.ball.to) st.ball = { to: s.ball.to };
      else if (Array.isArray(s.ball)) st.ball = { to: [num(s.ball[0], 0), num(s.ball[1], 0)] };
    }
    /* addBall = كرة إضافية بتظهر في الملعب والكورة اللي قبلها بتفضل مكانها */
    if (s.addBall) {
      var ab = s.addBall;
      if (Array.isArray(ab)) st.addBall = { at: [num(ab[0], 50), num(ab[1], 50)] };
      else if (typeof ab === 'string') st.addBall = { to: ab };
      else if (ab && Array.isArray(ab.at)) st.addBall = { at: [num(ab.at[0], 50), num(ab.at[1], 50)] };
      else if (ab && ab.to) st.addBall = { to: ab.to };
    }
    /* moveBall = تمريرة/تحريك لكرة إضافية: {i:1, to:'a3'} أو {i:1, to:[x,y]} */
    if (s.moveBall) {
      st.moveBalls = [];
      (Array.isArray(s.moveBall) ? s.moveBall : [s.moveBall]).forEach(function (m) {
        if (!m) return;
        if (typeof m === 'string') st.moveBalls.push({ i: 1, to: m });
        else if (m.to != null) st.moveBalls.push({ i: Math.max(1, num(m.i, 1)), to: (Array.isArray(m.to) ? [num(m.to[0], 0), num(m.to[1], 0)] : m.to) });
      });
    }
    return st;
  }

  function normAnim(a) {
    var sc = {
      pitch: normPitch(a.pitch),
      cones: [], players: [], ball: null, steps: [], text: [], note: a.note || ''
    };
    if (a.coneLabels) sc.coneLabels = a.coneLabels.slice();
    (a.cones || []).forEach(function (c) {
      if (Array.isArray(c)) sc.cones.push([num(c[0], 0), num(c[1], 0)]);
      else if (c && c.x != null) sc.cones.push([num(c.x, 0), num(c.y, 0)]);
    });
    if (a.rect) sc.cones.push({ rect: [num(a.rect[0], 0), num(a.rect[1], 0), num(a.rect[2], 40), num(a.rect[3], 40)] });
    (a.players || []).forEach(function (p, i) { sc.players.push(normPlayer(p, i)); });
    if (a.ball) {
      if (Array.isArray(a.ball)) sc.ball = [num(a.ball[0], 50), num(a.ball[1], 50)];
      else if (a.ball.at) {
        var h = sc.players.filter(function (p) { return p.id === a.ball.at; })[0];
        if (h) sc.ball = [h.x, h.y];
      }
    }
    /* balls = كرات إضافية من أول المشهد: [{at:'a1'}] أو [[x,y]] أو ['a1'] */
    sc.balls = [];
    (a.balls || []).forEach(function (b) {
      if (Array.isArray(b)) sc.balls.push({ holder: null, pos: [num(b[0], 50), num(b[1], 50)] });
      else if (typeof b === 'string') sc.balls.push({ holder: b, pos: null });
      else if (b && Array.isArray(b.at)) sc.balls.push({ holder: null, pos: [num(b.at[0], 50), num(b.at[1], 50)] });
      else if (b && b.at) sc.balls.push({ holder: b.at, pos: null });
    });
    (a.steps || []).forEach(function (s) { sc.steps.push(normStep(s)); });
    return sc;
  }

  /* رسم قديم من كوتش باث: {w,h,items:[{t,x,y,...}]} — يتعرض ثابت بدون حركة */
  function fromLegacy(g) {
    var sc = {
      pitch: { kind: 'area', w: num(g.w, 100), h: num(g.h, 70), label: '', goals: 0, divider: !!g.mid },
      cones: [], players: [], ball: null, steps: [], legacy: true
    };
    (g.items || []).forEach(function (i) {
      if (i.t === 'cone') sc.cones.push([num(i.x, 0), num(i.y, 0)]);
      else if (i.t === 'p' || i.t === 'q' || i.t === 'g') {
        sc.players.push({
          id: 'L' + sc.players.length, x: num(i.x, 0), y: num(i.y, 0),
          team: i.t === 'p' ? 'a' : (i.t === 'q' ? 'b' : 'g'), n: i.l || '', role: '', ghost: false
        });
      } else if (i.t === 'ball') sc.ball = [num(i.x, 0), num(i.y, 0)];
      else if (i.t === 'goal') sc.goals2 = (sc.goals2 || []).concat([[num(i.x, 0), num(i.y, 0), num(i.w, 14), num(i.h, 3)]]);
    });
    return sc;
  }

  /* بيانات الحركة ممكن تيجي مع التمرين نفسه، أو من الملف اللي بيولّدها بالمعرّف */
  function reg(kind, id) {
    var D = window.MIDMAR_ANIM_DATA;
    return (D && D[kind] && id && D[kind][id]) ? D[kind][id] : null;
  }

  /* تمرين من مكتبة التطبيق (PLAN_LIB): عنده anim؟ يبقى متحرك. عنده g؟ رسم ثابت. */
  function fromDrill(d) {
    var an = d.anim || reg('drills', d.id);
    if (an) {
      var sc = normAnim(an);
      sc.title = d.name || '';
      sc.sub = arLabel([d.ages, d.goal].filter(Boolean).join(' · '));
      sc.text = (d.steps || []).slice();
      return sc;
    }
    if (d.g) {
      var s2 = fromLegacy(d.g);
      s2.title = d.name || '';
      s2.sub = arLabel([d.ages, d.goal].filter(Boolean).join(' · '));
      s2.text = (d.steps || []).slice();
      return s2;
    }
    /* مفيش بيانات حركة ولا رسم قديم: نرسم من «وضع البداية» لو المواصفات واضحة */
    var s3 = specScene(d);
    if (!s3) {
      s3 = {
        pitch: { kind: 'area', w: 100, h: 52, label: '', goals: 0, divider: false },
        cones: [], players: [], ball: null, steps: [], text: (d.steps || []).slice()
      };
      s3.pitch.label = shortArea(d.area);
    }
    s3.title = d.name || '';
    s3.sub = arLabel([d.ages, d.goal].filter(Boolean).join(' · '));
    return s3;
  }

  function shortArea(a) {
    if (!a) return '';
    var first = String(a).split(/[\u2014\u00b7]/).map(function (x) { return x.trim(); })
      .filter(function (x) { return x.length >= 4; })[0] || '';
    var MAX = 56;
    if (first.length > MAX) {
      var t = first.slice(0, MAX), sp = t.lastIndexOf(' ');
      if (sp > 20) t = t.slice(0, sp);
      first = t;
    }
    /* ما نقصّش جوه قوس: لو القوس اتفتح وما اتقفلش، نرجع لأول القوس */
    var bal = function (x) { var d = 0; for (var i = 0; i < x.length; i++) { var c = x.charAt(i); if (c === '(') d++; else if (c === ')') d--; } return d === 0; };
    while (!bal(first) && first.indexOf('(') >= 0) first = first.slice(0, first.lastIndexOf('(')).trim();
    first = first.replace(/[\s\u060c,+\-:\u00b7\u2014]+$/, '');
    return first.replace(/\s+/g, ' ').trim();
  }
  /* أرقام الكارت عربية زي باقي التطبيق — ومفيش رقم لاتيني في سطر مواصفة */
  function arLabel(t) {
    return String(t == null ? '' : t).replace(/[0-9]/g, function (d) { return AR[+d]; });
  }

  /* ---------- مشهد من «وضع البداية» (sp) ----------
     التمرين في المكتبة مافيهوش إحداثيات: sp بلوكات مواصفات (المساحة، العدد،
     وضع البداية، المرمى). فبنرسم اللي المواصفات بتقوله بالظبط: المساحة ومقاسها،
     عدد الملاعب، عدد اللاعبين والفريقين، الكرة، والمرمى. وأي حاجة مش واضحة من
     النص مبنرسمهاش — رسم ناقص أهون من رسم بيقول حاجة غلط. */
  function spFact(d, k) {
    var a = (d && d.sp) || [];
    for (var i = 0; i < a.length; i++) if (a[i] && a[i].k === k && a[i].t) return String(a[i].t);
    return '';
  }
  function firstNum(t, lo, hi) {
    var m = lat(t).match(/\d{1,3}/g) || [];
    for (var i = 0; i < m.length; i++) { var n = parseInt(m[i], 10); if (n >= lo && n <= hi) return n; }
    return 0;
  }
  /* عدد الملاعب اللي نص المساحة بيقولها */
  function claimedPitches(t) {
    t = lat(t);
    var n = 0;
    if (/ملعب(ين|ان)|ملعبَي|ساحتين|ساحتان|ملعبين/.test(t)) n = 2;
    var UN = 'ملاعب|ساحات|ملعب|دواير|دوائر|داير';
    var w = [[new RegExp('(ثلاث|ثلاثة|3)\\s*(' + UN + ')'), 3], [new RegExp('(أربع|أربعة|4)\\s*(' + UN + ')'), 4],
             [new RegExp('(خمس|خمسة|5)\\s*(' + UN + ')'), 5], [new RegExp('(ست|ستة|6)\\s*(' + UN + ')'), 6],
             [new RegExp('(سبع|سبعة|7)\\s*(' + UN + ')'), 7], [new RegExp('(ثماني|ثمانية|8)\\s*(' + UN + ')'), 8]];
    for (var i = 0; i < w.length; i++) if (w[i][0].test(t)) n = Math.max(n, w[i][1]);
    var m = t.match(new RegExp('(\\d)\\s*(' + UN + ')'));
    if (m) n = Math.max(n, parseInt(m[1], 10));
    return n || 1;
  }
  function specPitch(areaT) {
    var t = lat(areaT);
    /* المقاس بيكتب «١٥ في ١٢» مش «١٥×١٢»: علامة الضرب بين أرقام عربية
       بتتقلب في السطر العربي، فـ«10×20» كانت بتطلع «٢٠×١٠» */
    var labT = lat(shortArea(areaT))
      .replace(/(\d+)\s*[×x*]\s*(\d+)/g, '$1 في $2')
      .replace(/(\d+)\s*(?:[\u2013\u2014-]|إلى|الى)\s*(\d+)/g, 'من $1 لـ$2');
    var p = { kind: 'area', w: 100, h: 56, label: arLabel(labT) };
    if (/نصف ملعب|نص الملعب/.test(t)) { p.kind = 'half'; p.w = 120; p.h = 80; return p; }
    if (/دائرة|دايرة|دوائر|دواير|حلقة/.test(t)) { p.kind = 'circle'; p.w = 76; p.h = 58; return p; }
    var m = t.match(/(\d{1,3})\s*(?:في|×|x|\*)\s*(\d{1,3})/);
    if (m) {
      var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
      if (a >= 5 && b >= 5 && a <= 120 && b <= 120) {
        p.kind = Math.abs(a - b) <= 6 ? 'square' : 'area';
        /* الرسم بيحافظ على نسب المساحة: مربع يطلع مربع، والطويل يطلع طويل */
        var hh = 100 * b / a;
        if (hh > 76) { p.h = 76; p.w = Math.max(60, Math.round(76 * a / b)); }
        else p.h = Math.max(40, Math.round(hh));
      }
    }
    return p;
  }
  function specVs(t) {
    var m = lat(t).match(/(?:^|[^\d])(\d{1,2})\s*ضد\s*(\d{1,2})(?!\d)/);
    return m ? [parseInt(m[1], 10), parseInt(m[2], 10)] : null;
  }
  /* صفوف لاعبين جوه مستطيل: side = l (شمال) / r (يمين) / all */
  function specBlock(rect, n, side) {
    var out = [];
    if (n <= 0) return out;
    var rowsN = n <= 3 ? 1 : (n <= 6 ? 2 : 3);
    var colsN = Math.ceil(n / rowsN);
    var x0 = rect.x0, x1 = rect.x1;
    if (side === 'l') x1 = rect.x0 + (rect.x1 - rect.x0) * 0.40;
    if (side === 'r') x0 = rect.x0 + (rect.x1 - rect.x0) * 0.60;
    for (var r = 0; r < rowsN; r++) {
      var cnt = Math.min(colsN, n - r * colsN);
      if (cnt <= 0) break;
      var y = rowsN === 1 ? (rect.y0 + rect.y1) / 2 : rect.y0 + (rect.y1 - rect.y0) * (r / (rowsN - 1));
      for (var c = 0; c < cnt; c++) {
        var x = cnt === 1 ? (x0 + x1) / 2 : x0 + (x1 - x0) * (c / (cnt - 1));
        out.push([+x.toFixed(1), +y.toFixed(1)]);
      }
    }
    return out;
  }
  function specCell(i, cols, rows, W, H, band) {
    var cw = W / cols, ch = (H - band) / rows;
    var x0 = (i % cols) * cw, y0 = band + Math.floor(i / cols) * ch;
    return { x0: x0 + 8, x1: x0 + cw - 8, y0: y0 + 7, y1: y0 + ch - 7 };
  }
  function specScene(d) {
    var areaT = spFact(d, 'area'), pT = spFact(d, 'players'), sT = spFact(d, 'team_shape'),
        bT = spFact(d, 'ball_start'), gT = spFact(d, 'goals');
    if (!areaT && !pT) return null;
    var pitch = specPitch(areaT || d.area || '');
    var cells = claimedPitches(areaT);
    /* الفريقين: من وضع البداية، ولو مش مذكورين فيها من اسم التمرين —
       ولو الاتنين قالوا حاجة مختلفة، مبنرسمش (اسم التمرين مطبوع فوق الرسم) */
    var vSpec = specVs(sT + ' ' + pT), vName = specVs(d.name || '');
    if (vSpec && vName && (vSpec[0] !== vName[0] || vSpec[1] !== vName[1])) return null;
    var v = vSpec || vName;
    var total = firstNum(lat(pT).replace(/\d{1,2}\s*ضد\s*\d{1,2}/g, ' '), 2, 26);
    /* مفيش عدد في وضع البداية؟ ناخده من خانة «العدد» بتاعة التمرين نفسه */
    if (!total) total = firstNum(lat(d.n || ''), 2, 26);
    if (!total && v && cells > 1) total = (v[0] + v[1]) * cells;
    if (!total || total > 26) return null;
    /* فريقين: لازم العدد الكلي يطابق (ن+م) في الملعب الواحد، أو موزّع على الملاعب */
    var per = null;
    if (v) {
      if (cells === 1 && total === v[0] + v[1]) per = v;
      else if (cells > 1 && total === v[0] + v[1] && v[0] % cells === 0 && v[1] % cells === 0) per = [v[0] / cells, v[1] / cells];
      else if (cells > 1 && total === (v[0] + v[1]) * cells) per = v;
      else if (cells > 1 && total === v[0] + v[1]) per = v;
      else return null;
    }
    /* الكرة: كل واحد بكرته، ولا كرة واحدة في النص */
    var bt = bT + ' ' + pT + ' ' + (d.equip || '');
    var ballMode = 'none';
    if (/بكورته|بكورتها|كرة لكل|كورة لكل|بكرة لكل|كلهم بكرة|كلهم بكور|كل لاعب بكرة|كل طفل بكرة/.test(bt)) ballMode = 'each';
    else if (/كرة واحدة|كورة واحدة|كرة بين|كرة ثابتة|كرة تُلعب|كرة مع/.test(bt)) ballMode = 'one';
    else if (/كور|كرة/.test(bt + ' ' + (d.name || '') + ' ' + (d.org || ''))) ballMode = 'one';
    /* المرمى: مرمى في كل نهاية، ولا مرمى من قمعتين، ولا بوابات (عددها متغيّر فمبنرسمهاش) */
    var goals = 'none';
    if (/لا يوجد مرمى|مفيش مرمى|بدون مرمى/.test(gT)) goals = 'none';
    else if (/قمعين|قمعتين|قمعيّة|أهداف قمعية|مرمى من قمع/.test(gT)) goals = 'cones';
    else if (/مرمى|مرامي|جون/.test(gT)) goals = 'goal';
    if (/بوابات|بوابة/.test(gT) && goals === 'goal') goals = 'none';
    var W = pitch.w, H = pitch.h;
    var band = pitch.label ? 9 : 5;
    var players = [], cones = [], ball = null;
    if (cells > 6) return null;          /* أكتر من ٦ ملاعب مش هتتقري على الموبايل */
    if (cells > 1) {
      /* الأعمدة والصفوف لازم يطلعوا عدد الملاعب بالظبط */
      var cols = cells <= 4 ? cells : (cells === 6 ? 3 : cells);
      var rows = cells / cols;
      pitch.grid = { cols: cols, rows: rows };
      if (goals === 'goal') pitch.gridGoals = 'goal';
      else if (goals === 'cones') pitch.gridGoals = 'cones';
      H = pitch.h = rows === 1 ? 56 : 78;
    } else if (goals === 'goal') {
      pitch.goals = 2;
    } else if (goals === 'cones') {
      [-3.4, 3.4].forEach(function (dy) { cones.push([4.6, H / 2 + dy]); cones.push([W - 4.6, H / 2 + dy]); });
    }
    function addBlock(rect, n, side, team) {
      specBlock(rect, n, side).forEach(function (xy) {
        players.push({ id: 's' + players.length, x: xy[0], y: xy[1], n: players.length + 1, team: team });
      });
    }
    var ci, rect;
    if (cells === 1 && pitch.kind === 'circle') {
      /* مساحة دايرية: اللاعبين على الدايرة نفسها، مش في الأركان */
      var cxr = W / 2, cyr = (H + 12) / 2, rr = (Math.min(W, H - 12) / 2 - 4) * 0.7;
      var ringPush = function (n, a0, a1, team, closed) {
        for (var q = 0; q < n; q++) {
          var f = closed ? q / n : (n === 1 ? 0.5 : q / (n - 1));
          var ang = a0 + (a1 - a0) * f;
          players.push({ id: 's' + players.length, x: +(cxr + Math.cos(ang) * rr).toFixed(1), y: +(cyr + Math.sin(ang) * rr).toFixed(1), n: players.length + 1, team: team });
        }
      };
      if (per) { ringPush(per[0], Math.PI * 0.5, Math.PI * 1.5, 'a', false); ringPush(per[1], -Math.PI * 0.5, Math.PI * 0.5, 'b', false); }
      else ringPush(total, -Math.PI / 2, Math.PI * 1.5, 'a', true);
    } else {
      for (ci = 0; ci < cells; ci++) {
        rect = cells > 1 ? specCell(ci, pitch.grid.cols, pitch.grid.rows, W, H, band)
                         : { x0: 11, x1: W - 11, y0: band + 9, y1: H - 10 };
        if (per) {
          addBlock(rect, per[0], 'l', 'a');
          addBlock(rect, per[1], 'r', 'b');
        } else {
          var n = Math.floor(total / cells) + (ci < total % cells ? 1 : 0);
          addBlock(rect, n, 'all', 'a');
        }
      }
    }
    /* تنفيس: مفيش قرصين راكبين على بعض في الرسم */
    for (var it = 0; it < 24; it++) {
      var moved = false;
      for (var i2 = 0; i2 < players.length; i2++) for (var j2 = i2 + 1; j2 < players.length; j2++) {
        var pA = players[i2], pB = players[j2];
        var ddx = pB.x - pA.x, ddy = pB.y - pA.y, dd = Math.sqrt(ddx * ddx + ddy * ddy);
        if (dd < 6.2) {
          if (dd < 0.01) { ddx = 1; ddy = 0; dd = 1; }
          var push = (6.2 - dd) / 2 + 0.05, ux = ddx / dd, uy = ddy / dd;
          pA.x -= ux * push; pA.y -= uy * push;
          pB.x += ux * push; pB.y += uy * push;
          moved = true;
        }
      }
      players.forEach(function (p2) {
        p2.x = Math.max(4.5, Math.min(W - 4.5, p2.x));
        p2.y = Math.max(band + 3, Math.min(H - 4.5, p2.y));
      });
      if (!moved) break;
    }
    if (ballMode === 'each') players.forEach(function (p) { p.ball = true; });
    else if (ballMode === 'one') {
      ball = cells > 1 ? [W / 2, band + (H - band) / 2] : [W / 2, H / 2];
      /* الكرة ما تقعدش على قرص لاعب — تتزح لأقرب مساحة فاضية */
      for (var k2 = 0; k2 < players.length; k2++) {
        var dx2 = ball[0] - players[k2].x, dy2 = ball[1] - players[k2].y;
        if (Math.sqrt(dx2 * dx2 + dy2 * dy2) < 6) { ball = [ball[0] + 6.5, ball[1] + 5.5]; k2 = -1; }
      }
      ball[0] = Math.max(6, Math.min(W - 6, ball[0]));
      ball[1] = Math.max(band + 4, Math.min(H - 6, ball[1]));
    }
    return {
      pitch: pitch, cones: cones, players: players, ball: ball, balls: [], steps: [],
      text: (d.steps || []).slice(), spec: true
    };
  }

  /* جزء من وحدة تدريبية: {week:{title,parts:[...]}, part:index} — الخطوات من بلوك «الخطوات» */
  function fromUnit(src) {
    var w = src.week || src;
    var parts = w.parts || [];
    var p = parts[num(src.part, 0)] || parts[0] || null;
    var sc = {
      pitch: { kind: 'area', w: 100, h: 52, label: '', goals: 0, divider: false },
      cones: [], players: [], ball: null, steps: [], text: []
    };
    sc.title = (p && p.title) || w.title || w.topic || '';
    sc.sub = [(w.topic || ''), (p && p.part) || '', (p && p.minP) || ''].filter(Boolean).join(' · ');
    if (p && p.blocks) {
      p.blocks.forEach(function (b) {
        if (b.k === 'n' && b.v) sc.text = sc.text.concat(b.v);
        else if (b.k === 'p' && b.l === 'الهدف' && b.v) sc.sub = String(b.v).slice(0, 90) + (sc.sub ? ' · ' + sc.sub : '');
      });
    }
    var pa = p ? (p.anim || reg('parts', p.id)) : null;
    if (pa) {
      var a = normAnim(pa);
      sc.pitch = a.pitch; sc.cones = a.cones; sc.players = a.players; sc.ball = a.ball; sc.steps = a.steps;
    }
    return sc;
  }

  /* ---------- هامش الأمان: شريط النص فوق، وكل قرص وقمع جوه الإطار ----------
     شريط علوي محجوز للنص (لو فيه ليبل)، وهامش ٦ وحدات من كل ناحية،
     وأي نقطة في الرسم أو في أي خطوة بتتقص على الصندوق ده. */
  function fitToBox(sc) {
    if (!sc || !sc.pitch) return sc;
    var W = sc.pitch.w, H = sc.pitch.h;
    /* الشريط العلوي بيتحجز على قد سطوره الفعلية: سطر واحد ٩، سطرين ١٤ —
       عشان سطر المواصفة لما يبقى سطرين ما يركبش على أول صف أقراص */
    var labLinesN = 0;
    if (sc.pitch.label) {
      var lt = String(sc.pitch.label);
      var lf1 = Math.min(3.0 * Math.max(1, W / 100), (W - 10) / Math.max(6, lt.length * 0.47));
      labLinesN = lf1 >= 2.8 ? 1 : 2;
    }
    var band = sc.pitch.label ? (labLinesN > 1 ? 14 : 9) : 5;
    var top = band;
    /* لافتة الدور بتترسم فوق القرص، فمحتاجة ٦ وحدات فوقه — والحد الأدنى ١٥ زي ما كان */
    if ((sc.players || []).some(function (p) { return p.role; })) top = Math.max(15, band + 6);
    var pb = { x0: 6, x1: W - 6, y0: top, y1: H - 7 };            /* الأقراص + كورها */
    var cb = { x0: 4.5, x1: W - 4.5, y0: Math.max(4.5, top - 1.5), y1: H - 5.5 };  /* الأقماع */
    function cut(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
    function cutPt(xy, b) { return [cut(xy[0], b.x0, b.x1), cut(xy[1], b.y0, b.y1)]; }
    /* قرص مش بيركب على قمع: مسافة أقل من CL بتزق النقطة بعيد عن القمع */
    var CL = 6.2;
    function offCones(xy) {
      var pt = xy.slice();
      for (var pass = 0; pass < 2; pass++) {
        (sc.cones || []).forEach(function (k) {
          if (!k || k.rect) return;
          var dx = pt[0] - k[0], dy = pt[1] - k[1], d = Math.sqrt(dx * dx + dy * dy);
          if (d < 0.001) { dx = 0; dy = -1; d = 1; }
          if (d < CL) { pt = [k[0] + (dx / d) * CL, k[1] + (dy / d) * CL]; }
        });
      }
      return pt;
    }
    (sc.cones || []).forEach(function (k) { if (!k || k.rect) return; var c = cutPt(k, cb); k[0] = c[0]; k[1] = c[1]; });
    (sc.players || []).forEach(function (p) { var c = cutPt(offCones(cutPt([p.x, p.y], pb)), pb); p.x = c[0]; p.y = c[1]; });
    if (sc.ball) { var b0 = cutPt(sc.ball, pb); sc.ball[0] = b0[0]; sc.ball[1] = b0[1]; }
    (sc.steps || []).forEach(function (st) {
      (st.moves || []).forEach(function (m) { m.to = cutPt(offCones(cutPt(m.to, pb)), pb); });
      (st.dribbles || []).forEach(function (d) { d.to = cutPt(offCones(cutPt(d.to, pb)), pb); });
      if (st.ball && Array.isArray(st.ball.to)) st.ball.to = cutPt(st.ball.to, pb);
      if (st.reset) st.reset = cutPt(st.reset, pb);
      if (st.addBall && st.addBall.at) st.addBall.at = cutPt(st.addBall.at, pb);
      (st.moveBalls || []).forEach(function (m) { if (Array.isArray(m.to)) m.to = cutPt(m.to, pb); });
    });
    (sc.balls || []).forEach(function (b) { if (b.pos) b.pos = cutPt(b.pos, pb); });
    return sc;
  }

  function build(source, opts) {
    opts = opts || {};
    var sc;
    if (!source) sc = { pitch: normPitch(), cones: [], players: [], ball: null, steps: [], text: [] };
    else if (source.week || source.parts) sc = fromUnit(source);
    else if (source.anim || source.g || source.steps || source.name) sc = fromDrill(source);
    else sc = { pitch: normPitch(source.pitch), cones: [], players: [], ball: null, steps: [], text: [] };
    if (opts.title) sc.title = opts.title;
    if (!sc.title) sc.title = '';
    /* كرة حرة + لاعب شايل كرة = كرتين مرسومين فوق بعض. كرة اللاعب هي الحقيقة. */
    if (sc.ball && (sc.players || []).some(function (p) { return p.ball; })) sc.ball = null;
    return fitToBox(sc);
  }

  /* ---------- حساب إطارات الحركة ---------- */
  function frames(sc) {
    var pos = {}, holder = null, ball = sc.ball ? sc.ball.slice() : null, teams = {};
    /* مين صاحب الكورة: في مشهد فيه تمرير ولاعب واحد بس بيبدأ بالكورة،
       الكورة بتتنقل منه ومحدش تاني بيعرض كرة تحته */
    var carriers = {};
    sc.players.forEach(function (p) { if (p.ball) carriers[p.id] = true; });
    var owners0 = Object.keys(carriers);
    var passScene = sc.steps.some(function (s) { return !!s.ball; });
    var own0 = (passScene && owners0.length === 1) ? owners0[0] : null;
    var own = own0;
    sc.players.forEach(function (p) { pos[p.id] = [p.x, p.y]; teams[p.id] = { team: p.team, ghost: p.ghost }; });
    /* ballAt = مكان الكورة الحقيقي (مع صاحبها أو حرة) — بيترسم منه خط التمريرة/التسديدة */
    function ballAt() {
      if (holder && pos[holder]) return [pos[holder][0], pos[holder][1] + 4.1];
      if (ball) return ball.slice();
      /* الكورة مع اللاعب اللي شايلها من الأول: بتترسم معاه مش ككرة رئيسية */
      if (own && pos[own]) return [pos[own][0], pos[own][1] + 4.1];
      return null;
    }
    /* كرات إضافية: كل واحدة إما مع لاعب أو واقفة في مكان */
    var extras = (sc.balls || []).map(function (b) { return { holder: b.holder || null, pos: b.pos ? b.pos.slice() : null }; });
    function exPos(e) {
      if (e.holder && pos[e.holder]) return [pos[e.holder][0], pos[e.holder][1] + 4.1];
      return e.pos ? e.pos.slice() : null;
    }
    function exList() { return extras.map(function (e) { return exPos(e); }); }
    var out = [{ pos: clone(pos), ball: ball && ball.slice(), ballAt: ballAt(), holder: holder, own: own, teams: cloneT(teams), extras: exList() }];
    sc.steps.forEach(function (st) {
      var cur = { pos: clone(pos), ball: ball && ball.slice(), ballAt: ballAt(), holder: holder, own: own, teams: cloneT(teams), extras: exList() };
      if (st.dribbles.length) {
        st.dribbles.forEach(function (d) {
          if (!pos[d.id]) return;
          pos[d.id] = d.to.slice();
          holder = d.id;
          if (!carriers[d.id]) ball = [d.to[0], d.to[1] + 4.1];
          else ball = null;
        });
      }
      st.moves.forEach(function (m) { if (pos[m.id]) pos[m.id] = m.to.slice(); });
      if (st.reset) { holder = null; ball = st.reset.slice(); if (own0) own = null; }
      if (st.ball) {
        var from = ball ? ball.slice() : null;
        if (typeof st.ball.to === 'string') {
          if (pos[st.ball.to]) { holder = st.ball.to; ball = carriers[st.ball.to] ? null : pos[st.ball.to].slice(); if (own0) own = st.ball.to; }
        } else {
          holder = null; ball = st.ball.to.slice(); if (own0) own = null;
        }
        st._from = from;
      }
      if (holder && pos[holder] && !carriers[holder]) { ball = [pos[holder][0], pos[holder][1] + 4.1]; }
      if (st.addBall) {
        extras.push({ holder: st.addBall.to || null, pos: st.addBall.at ? st.addBall.at.slice() : null });
      }
      if (st.moveBalls) {
        st._moves = [];
        st.moveBalls.forEach(function (m) {
          var k = m.i - 1, e = extras[k];
          if (!e) return;
          var from = exPos(e), h0 = e.holder || null;
          if (typeof m.to === 'string') { if (pos[m.to]) { e.holder = m.to; e.pos = null; } }
          else { e.holder = null; e.pos = m.to.slice(); }
          st._moves.push({ from: from, to: exPos(e), h0: h0, h1: e.holder || null });
        });
      }
      if (st.swap) st.swap.forEach(function (w) { if (teams[w.id]) teams[w.id] = { team: w.team, ghost: w.ghost }; });
      st._before = cur;
      out.push({ pos: clone(pos), ball: ball && ball.slice(), ballAt: ballAt(), holder: holder, own: own, teams: cloneT(teams), extras: exList() });
    });
    return out;
  }
  function clone(o) { var r = {}; for (var k in o) r[k] = o[k].slice(); return r; }
  function cloneT(o) { var r = {}; for (var k in o) r[k] = { team: o[k].team, ghost: o[k].ghost }; return r; }

  /* ---------- الماركب ---------- */
  function pitchMarkup(sc) {
    var W = sc.pitch.w, H = sc.pitch.h, m = 2.2;
    var s = '';
    s += '<rect class="ma-turf" x="0" y="0" width="' + W + '" height="' + H + '" rx="2.6"/>';
    if (sc.pitch.kind !== 'circle') s += '<rect class="ma-line" x="' + m + '" y="' + m + '" width="' + (W - 2 * m) + '" height="' + (H - 2 * m) + '" rx="1.2" fill="none"/>';
    if (sc.pitch.kind === 'half' || sc.pitch.kind === 'full') {
      s += '<line class="ma-line" x1="' + (W - m) + '" y1="' + (H * 0.3) + '" x2="' + (W - 2.2) + '" y2="' + (H * 0.3) + '"/>';
      s += '<line class="ma-line" x1="' + (W - m) + '" y1="' + (H * 0.7) + '" x2="' + (W - 2.2) + '" y2="' + (H * 0.7) + '"/>';
      s += '<rect class="ma-line" x="' + (W - 16) + '" y="' + (H / 2 - 15) + '" width="13.8" height="30" fill="none"/>';
      s += '<rect class="ma-line" x="' + (W - 6) + '" y="' + (H / 2 - 7) + '" width="3.8" height="14" fill="none"/>';
      if (sc.pitch.kind === 'full') s += '<line class="ma-line" x1="' + (W / 2) + '" y1="' + m + '" x2="' + (W / 2) + '" y2="' + (H - m) + '"/>' +
        '<circle class="ma-line" cx="' + (W / 2) + '" cy="' + (H / 2) + '" r="' + (H * 0.13) + '" fill="none"/>';
      s += '<path class="ma-goal" d="M' + (W - 2) + ',' + (H / 2 - 7) + ' L' + (W - 0.6) + ',' + (H / 2 - 7) + ' L' + (W - 0.6) + ',' + (H / 2 + 7) + ' L' + (W - 2) + ',' + (H / 2 + 7) + ' Z"/>';
    } else {
      if (sc.pitch.kind === 'circle' && !sc.pitch.grid) {
        /* مساحة دايرية: دايرة كبيرة بس، من غير خطوط ملعب — ومزحزحة لتحت
           عشان سطر المواصفات ما يركبش على حرف الدايرة */
        var cyc = (H + 12) / 2, rc = Math.min(W, H - 12) / 2 - 3;
        s += '<circle class="ma-line" cx="' + (W / 2) + '" cy="' + cyc + '" r="' + rc + '" fill="none"/>';
      }
      /* مفيش دايرة في مساحة مربعة: الساحة اللي مواصفاتها «٢٠ في ٢٠» مالهاش دايرة،
         والقوس بيتحسب في مواضعه بس (الماركب بيقول الحقيقة، مش بيضيف) */
      if (sc.pitch.midGoals) {
        /* هدفين ظهر لظهر في النص: كل فريق بيهجم على الهدف اللي قدامه */
        var cxg = W / 2, gh = 5.2;
        s += '<line class="ma-line" x1="' + cxg + '" y1="' + m + '" x2="' + cxg + '" y2="' + (H - m) + '" stroke-dasharray="2 2"/>';
        /* كل هدف بشكل بوابة مفتوحة ناحية ملعبه، عشان ما يتقريش حيطة */
        s += '<path class="ma-goal" d="M' + (cxg - 3.4) + ',' + (H / 2 - gh) + ' L' + (cxg - 0.7) + ',' + (H / 2 - gh) + ' L' + (cxg - 0.7) + ',' + (H / 2 + gh) + ' L' + (cxg - 3.4) + ',' + (H / 2 + gh) + ' L' + (cxg - 3.4) + ',' + (H / 2 - gh + 1.1) + ' Z"/>';
        s += '<path class="ma-goal" d="M' + (cxg + 3.4) + ',' + (H / 2 - gh) + ' L' + (cxg + 0.7) + ',' + (H / 2 - gh) + ' L' + (cxg + 0.7) + ',' + (H / 2 + gh) + ' L' + (cxg + 3.4) + ',' + (H / 2 + gh) + ' L' + (cxg + 3.4) + ',' + (H / 2 - gh + 1.1) + ' Z"/>';
      }
      if (sc.pitch.goals === 1) {
        /* هدف صغير في طرف واحد بس */
        s += '<path class="ma-goal" d="M' + (W - 2) + ',' + (H / 2 - 6) + ' L' + (W - 0.6) + ',' + (H / 2 - 6) + ' L' + (W - 0.6) + ',' + (H / 2 + 6) + ' L' + (W - 2) + ',' + (H / 2 + 6) + ' Z"/>';
      }
      if (sc.pitch.goals === 2) {
        s += '<path class="ma-goal" d="M2,' + (H / 2 - 6) + ' L0.6,' + (H / 2 - 6) + ' L0.6,' + (H / 2 + 6) + ' L2,' + (H / 2 + 6) + ' Z"/>';
        s += '<path class="ma-goal" d="M' + (W - 2) + ',' + (H / 2 - 6) + ' L' + (W - 0.6) + ',' + (H / 2 - 6) + ' L' + (W - 0.6) + ',' + (H / 2 + 6) + ' L' + (W - 2) + ',' + (H / 2 + 6) + ' Z"/>';
      }
    }
    /* شبكة ملاعب: n ملعب جانب بعض بخط متقطع، ومرمى صغير في كل طرف —
       عشان السطر لما يقول «ستة ملاعب» الرسمة تبين ستة فعلاً */
    if (sc.pitch.grid) {
      var gcols = Math.max(1, num(sc.pitch.grid.cols, 1)), grows = Math.max(1, num(sc.pitch.grid.rows, 1));
      /* الشريط العلوي بتاع سطر المواصفات بيتحجز الأول، والرسم كله يبدأ تحته */
      var gBand = 0;
      if (sc.pitch.label) {
        var lt2 = String(sc.pitch.label);
        gBand = 9;
      }
      var gi;
      for (gi = 1; gi < gcols; gi++) s += '<line class="ma-zone" x1="' + (W * gi / gcols) + '" y1="' + gBand + '" x2="' + (W * gi / gcols) + '" y2="' + (H - m) + '" stroke-dasharray="2 2"/>';
      for (gi = 1; gi < grows; gi++) s += '<line class="ma-zone" x1="' + m + '" y1="' + (H * gi / grows) + '" x2="' + (W - m) + '" y2="' + (H * gi / grows) + '" stroke-dasharray="2 2"/>';
      var style = sc.pitch.gridGoals || '';
      /* مساحة دايرية مقسومة: دايرة في كل خانة، عددها بعدد الدواير المعلنة */
      if (sc.pitch.kind === 'circle') {
        var cwc = W / gcols, chc = (H - gBand) / grows;
        for (var gr3 = 0; gr3 < grows; gr3++) for (var gc3 = 0; gc3 < gcols; gc3++) {
          var ccx = gc3 * cwc + cwc / 2, ccy = gBand + gr3 * chc + chc / 2;
          s += '<circle class="ma-line" cx="' + ccx + '" cy="' + ccy + '" r="' + (Math.min(cwc, chc) / 2 - 3.5) + '" fill="none"/>';
        }
      }
      if (style) {
        /* مرمى في طرف كل ملعب صغير: فوق وتحت، في نص عرض الملعب — مش على الخط الفاصل */
        var cw = W / gcols, ch = H / grows;
        for (var gr2 = 0; gr2 < grows; gr2++) for (var gc2 = 0; gc2 < gcols; gc2++) {
          var cxc = gc2 * cw + cw / 2;
          var yTop = gr2 * ch + (gr2 === 0 ? gBand + 4.2 : 6.0);
          var yBot = (gr2 + 1) * ch - 6.0;
          [yTop, yBot].forEach(function (yg, k) {
            if (style === 'cones') {
              [-3.3, 3.3].forEach(function (dx) {
                s += '<path class="ma-cone" d="M' + (cxc + dx - 1.5) + ',' + (yg + (k ? 1.5 : -1.5) + 1.4) + ' L' + (cxc + dx) + ',' + (yg + (k ? 1.5 : -1.5) - 2.2) + ' L' + (cxc + dx + 1.5) + ',' + (yg + (k ? 1.5 : -1.5) + 1.4) + ' Z"/>';
              });
            } else {
              s += '<path class="ma-goal" d="M' + (cxc - 3.4) + ',' + yg + ' L' + (cxc + 3.4) + ',' + yg + ' L' + (cxc + 3.4) + ',' + (yg + (k ? -1.6 : 1.6)) + ' L' + (cxc - 3.4) + ',' + (yg + (k ? -1.6 : 1.6)) + ' Z"/>';
            }
          });
        }
      }
    }
    /* سطر المواصفات: لو طويل بيتقسم سطرين بدل ما يطلع بره الملعب */
    var minFont = sc.pitch.grid ? 1.9 : 2.8;
    var labLines = (function (t, W) {
      t = String(t || '');
      if (!t) return [];
      var maxW = W - 10;
      var capF = 3.0 * Math.max(1, W / 100);   /* الخط بيتقاس على عرض الملعب، عشان الكروت العريضة ما يبقاش سطرها صغير */
      var f1 = Math.min(capF, maxW / Math.max(6, t.length * 0.47));
      if (f1 >= minFont) return [{ t: t, f: f1 }];
      /* يفضّل القسمة عند «·» عشان السطر ما يتقطعش في نص معنى */
      var segs = t.split('·');
      if (segs.length > 1) {
        var bestS = null;
        for (var k = 1; k < segs.length; k++) {
          var a2 = segs.slice(0, k).join('·').trim(), b2 = segs.slice(k).join('·').trim();
          var f2 = Math.min(Math.min(2.9, maxW / Math.max(6, a2.length * 0.47)), Math.min(2.9, maxW / Math.max(6, b2.length * 0.47)));
          if (!bestS || f2 > bestS.f) bestS = { a: a2, b: b2, f: f2 };
        }
        if (bestS) return [{ t: bestS.a, f: bestS.f }, { t: bestS.b, f: bestS.f }];
      }
      var words = t.split(' ');
      var best = null;
      for (var i = 1; i < words.length; i++) {
        var a = words.slice(0, i).join(' '), b = words.slice(i).join(' ');
        var fa = Math.min(2.9, maxW / Math.max(6, a.length * 0.52));
        var fb = Math.min(2.9, maxW / Math.max(6, b.length * 0.52));
        var fm = Math.min(fa, fb);
        if (!best || fm > best.f) best = { a: a, b: b, f: fm };
      }
      return best ? [{ t: best.a, f: best.f }, { t: best.b, f: best.f }] : [{ t: t, f: f1 }];
    })(sc.pitch.label, W);
    var bandH = labLines.length > 1 ? 14 : 9;

    /* مناطق النهاية: خط متقطع على مسافة من كل طرف */
    (sc.pitch.zones || []).forEach(function (z) {
      var zTop = sc.pitch.label ? bandH : m;
      s += '<line class="ma-zone" x1="' + z + '" y1="' + zTop + '" x2="' + z + '" y2="' + (H - m) + '" stroke-dasharray="2 2"/>';
    });
    /* مناطق الجنب: خطين أفقيين بيقفلوا شريطين على الطرفين */
    (sc.pitch.hzones || []).forEach(function (z) {
      s += '<line class="ma-zone" x1="' + m + '" y1="' + z + '" x2="' + (W - m) + '" y2="' + z + '" stroke-dasharray="2 2"/>';
    });
    /* محطات: مستطيلات متقطعة بعنوان صغير في نصها */
    (sc.pitch.boxes || []).forEach(function (b) {
      s += '<rect class="ma-box" x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="1.6" fill="none" stroke-dasharray="2.4 2"/>';
      if (b.label) s += '<text class="ma-boxlab" x="' + (b.x + b.w / 2) + '" y="' + (b.y + 4.4) + '" text-anchor="middle">' + esc(b.label) + '</text>';
    });
    if (labLines.length) {
      /* سطر صغير جوه الملعب = مواصفات التمرين (المقاس بالحروف + التفاصيل).
         العنوان الحقيقي بيتكتب مرة واحدة فوق الكارت في الشريط الغامق،
         فمفيش عنوانين بيتنافسوا على عين اللي بيقرا. */
      var ys = labLines.length > 1 ? [5.6, 11.0] : [6.0];
      labLines.forEach(function (ln, k) {
        /* لو السطر أطول من عرض الملعب، بنثبّته على العرض بـ textLength — مش بنستنى الخط يطلّع بره */
        var twEst = ln.t.length * 0.5 * ln.f;
        var tlAttr = twEst > (W - 14) ? ' textLength="' + (W - 14) + '" lengthAdjust="spacingAndGlyphs"' : '';
        s += '<text class="ma-area' + (k ? ' ma-area2' : '') + '" style="font-size:' + ln.f.toFixed(2) + 'px" x="' + (W / 2) + '" y="' + ys[k] + '" text-anchor="middle"' + tlAttr + '>' + esc(ln.t) + '</text>';
      });
    }
    if (sc.pitch.divider) s += '<line class="ma-line" x1="' + (W / 2) + '" y1="' + m + '" x2="' + (W / 2) + '" y2="' + (H - m) + '" stroke-dasharray="2 2"/>';
    return s;
  }

  function coneMarkup(x, y) {
    return '<path class="ma-cone" d="M' + (x - 1.7) + ',' + (y + 1.6) + ' L' + x + ',' + (y - 2.4) + ' L' + (x + 1.7) + ',' + (y + 1.6) + ' Z"/>';
  }

  function playerMarkup(p) {
    var cls = p.team === 'b' ? 'ma-pb' : (p.team === 'g' ? 'ma-pg' : (p.team === 'n' ? 'ma-pn' : 'ma-pa'));
    return '<g class="ma-pl ' + cls + (p.ghost ? ' ma-ghost' : '') + '" data-id="' + esc(p.id) + '" transform="translate(' + p.x + ',' + p.y + ')">' +
      '<circle class="ma-disc" r="3.1"/>' +
      (p.ball ? '<circle class="ma-ball ma-pball" cx="0" cy="4.1" r="1.6"/>' : '') +
      (p.n ? '<text class="ma-num" y="1.15" text-anchor="middle">' + esc(ar(p.n)) + '</text>' : '') +
      (p.role ? '<text class="ma-role" y="-6.2" text-anchor="middle">' + esc(p.role) + '</text>' : '') +
      '</g>';
  }

  function styleTag() {
    return '<style>' +
      '.ma-wrap{direction:rtl;font-family:Vazirmatn,Cairo,"Noto Sans Arabic","Segoe UI",Tahoma,system-ui,sans-serif;color:#1f2328;' +
      '--ma-pitch:#efe6d2;--ma-line:#8C7F63;--ma-a:#c8102e;--ma-b:#1f2328;--ma-g:#d97706;--ma-ball:#fff;--ma-ink:#1f2328}' +
      '.ma-card{background:#fffaf0;border:1px solid #e2d9c6;border-radius:18px;overflow:hidden}' +
      '.ma-svg{display:block;width:100%;height:auto;background:var(--ma-pitch)}' +
      '.ma-turf{fill:var(--ma-pitch)}' +
      '.ma-line{stroke:var(--ma-line);stroke-width:.5;opacity:.75}' +
      '.ma-goal{fill:none;stroke:var(--ma-ink);stroke-width:.9}' +
      '.ma-area{font-size:3.4px;font-weight:600;fill:var(--ma-line);opacity:.9}' +
      '.ma-area2{font-weight:500;opacity:.72}' +
      '.ma-zone{stroke:var(--ma-line);opacity:.5}' +
      '.ma-box{stroke:var(--ma-line);opacity:.45}' +
      '.ma-boxlab{fill:var(--ma-line);font-size:3px;font-weight:600;opacity:.85}' +
      '.ma-cone{fill:var(--ma-g);stroke:#8a5200;stroke-width:.25}' +
      '.ma-disc{stroke:#fff;stroke-width:.5}' +
      '.ma-pa .ma-disc{fill:var(--ma-a)}.ma-pb .ma-disc{fill:var(--ma-b)}.ma-pg .ma-disc{fill:var(--ma-g)}' +
      /* لاعب محايد (حائط): قرص أبيض بحلقة غامقة — مينتميش لفريق، بيلعب مع اللي معاه الكورة */
      '.ma-pn .ma-disc{fill:#fff;stroke:var(--ma-ink);stroke-width:.7}.ma-pn .ma-num{fill:var(--ma-ink)}' +
      '.ma-num{font-size:5.1px;fill:#fff;font-weight:800;letter-spacing:0}' +
      '.ma-role{font-size:2.4px;fill:var(--ma-ink);opacity:.9;paint-order:stroke;stroke:var(--ma-pitch);stroke-width:.9px;stroke-linejoin:round}' +
      '.ma-ghost .ma-disc{fill:rgba(255,255,255,.55);stroke:var(--ma-g);stroke-width:.9;stroke-dasharray:1.4 1}' +
      '.ma-pg .ma-num{fill:#7a4600}' +
      '.ma-ball{fill:var(--ma-ball);stroke:#1b1b1b;stroke-width:.45}' +
      '.ma-pass{stroke:#B3261E;stroke-width:.85;fill:none}' +
      '.ma-run{stroke:#1f6feb;stroke-width:.8;fill:none;stroke-dasharray:2 1.6}' +
      '.ma-drib{stroke:#1f6feb;stroke-width:1.05;fill:none;stroke-linecap:round}' +
      '.ma-trail{stroke:none;fill:#1f6feb}' +
      '.ma-conelab{font-size:3.4px;font-weight:700;fill:#8C7F63}' +
      '.ma-arrowhead-a{fill:#B3261E}.ma-arrowhead-b{fill:#1f6feb}' +
      '.ma-ctl{display:flex;align-items:center;gap:8px;padding:9px 11px;border-top:1px solid #e2d9c6;background:#fffaf0}' +
      '.ma-btn{width:34px;height:34px;flex:0 0 auto;border-radius:50%;background:#c8102e;color:#fffaf0;border:0;display:flex;align-items:center;justify-content:center}' +
      '.ma-btn[disabled]{opacity:.4}' +
      '.ma-btn svg{width:16px;height:16px;fill:currentColor}' +
      '.ma-range{flex:1 1 auto;accent-color:#d97706;height:22px;direction:ltr}' +
      '.ma-count{font-size:13px;color:rgba(31,35,40,.72);min-width:44px;text-align:center;font-variant-numeric:tabular-nums}' +
      '.ma-say{padding:9px 13px 12px;font-size:15px;line-height:1.65;color:#1f2328;background:#fffaf0;border-top:1px solid #e2d9c6;min-height:46px}' +
      '.ma-say b{color:#c8102e;font-weight:700}' +
      '.ma-head{padding:12px 14px 10px;font-size:21px;font-weight:700;line-height:1.25;color:#1f2328;background:#fffaf0;border-bottom:1px solid #e2d9c6}' +
      '.ma-head bdi{white-space:nowrap}' +
      '.ma-head small{display:block;color:rgba(31,35,40,.72);font-size:12.5px;margin-top:3px}' +
      '.ma-legend{padding:7px 13px;font-size:11.5px;color:rgba(31,35,40,.72);background:#fffaf0;border-top:1px solid #e2d9c6}' +
      '.ma-note{padding:9px 13px;font-size:12.5px;color:rgba(31,35,40,.72);background:#f6f1e7;border-top:1px solid #e2d9c6}' +
      '</style>';
  }

  var ICO = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M7 5l9 7-9 7z"/><path d="M17 5h1.6v14H17z"/></svg>',
    prev: '<svg viewBox="0 0 24 24"><path d="M17 5l-9 7 9 7z"/><path d="M5.4 5H7v14H5.4z"/></svg>'
  };

  /* ---------- التركيب ---------- */
  function mount(host, source, opts) {
    opts = opts || {};
    if (!host) return null;
    var sc = build(source, opts);
    var fr = frames(sc);
    var W = sc.pitch.w, H = sc.pitch.h;
    var uid = 'ma' + (++UID);
    var moving = sc.steps.length > 0 && sc.players.length > 0;
    var owners0m = sc.players.filter(function (p) { return p.ball; }).map(function (p) { return p.id; });
    var singleOwner = (sc.steps.some(function (s) { return !!s.ball; }) && owners0m.length === 1) ? owners0m[0] : null;

    var h = styleTag();
    h += '<div class="ma-wrap" dir="rtl">';
    var sub = sc.sub ? (sc.sub.length > 96 ? sc.sub.slice(0, 94) + '…' : sc.sub) : '';
    if (sc.title) h += '<div class="ma-head">' + iso(sc.title) + (sub ? '<small>' + iso(sub) + '</small>' : '') + '</div>';
    var hasDrawing = sc.players.length > 0 || sc.cones.length > 0 || !!sc.ball;
    h += '<div class="ma-card">';
    if (hasDrawing) {
    h += '<svg class="ma-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(sc.title || 'رسم التمرين') + '">';
    h += '<defs><marker id="' + uid + 'pa" markerWidth="4" markerHeight="4" refX="3.2" refY="2" orient="auto">' +
      '<path class="ma-arrowhead-a" d="M0,0 L4,2 L0,4 z"/></marker>' +
      '<marker id="' + uid + 'pas" markerWidth="2.6" markerHeight="2.6" refX="2.1" refY="1.3" orient="auto">' +
      '<path class="ma-arrowhead-a" d="M0,0 L2.6,1.3 L0,2.6 z"/></marker>' +
      '<marker id="' + uid + 'pbs" markerWidth="2.6" markerHeight="2.6" refX="2.1" refY="1.3" orient="auto">' +
      '<path class="ma-arrowhead-b" d="M0,0 L2.6,1.3 L0,2.6 z"/></marker>' +
      '<marker id="' + uid + 'pb" markerWidth="4" markerHeight="4" refX="3.2" refY="2" orient="auto">' +
      '<path class="ma-arrowhead-b" d="M0,0 L4,2 L0,4 z"/></marker></defs>';
    h += '<g class="ma-pitch">' + pitchMarkup(sc) + '</g>';
    h += '<g class="ma-cones">';
    sc.cones.forEach(function (c) {
      if (c.rect) h += '<rect class="ma-line" x="' + c.rect[0] + '" y="' + c.rect[1] + '" width="' + c.rect[2] + '" height="' + c.rect[3] + '" fill="none" stroke-dasharray="2 1.6"/>';
      else h += coneMarkup(c[0], c[1]);
    });
    h += '</g>';
    if (sc.coneLabels && sc.coneLabels.length) {
      h += '<g class="ma-conelabs">';
      var ci = 0;
      sc.cones.forEach(function (c) {
        if (c.rect) return;
        var lb = sc.coneLabels[ci++];
        if (lb == null || lb === '') return;
        var ly = c[1] > H - 14 ? c[1] - 5.4 : c[1] + 6.2;
        h += '<text class="ma-conelab" x="' + c[0] + '" y="' + ly + '" text-anchor="middle">' + esc(lat(String(lb))) + '</text>';
      });
      h += '</g>';
    }
    if (sc.goals2) sc.goals2.forEach(function (g) {
      h += '<rect class="ma-goal" x="' + g[0] + '" y="' + g[1] + '" width="' + g[2] + '" height="' + g[3] + '" fill="rgba(0,0,0,.08)"/>';
    });
    h += '<g class="ma-arrows"></g>';
    h += '<g class="ma-players">';
    sc.players.forEach(function (p) { h += playerMarkup(p); });
    h += '</g>';
    var extraCount = (sc.balls || []).length + (sc.steps || []).filter(function (s) { return !!s.addBall; }).length;
    if (extraCount > 0) {
      h += '<g class="ma-extras">';
      for (var xi = 0; xi < extraCount; xi++) h += '<circle class="ma-ball ma-extra" r="1.9" cx="-10" cy="-10"/>';
      h += '</g>';
    }
    var _b0 = sc.ball ? ballXY(sc.ball) : [-10, -10];
    h += '<circle class="ma-ball ma-main" r="1.9" cx="' + _b0[0] + '" cy="' + _b0[1] + '"/>';
    h += '</svg>';
    }

    if (moving) {
      h += '<div class="ma-legend">أحمر: تمريرة · أزرق متقطع: جري · أزرق بكرات: دربل</div>';
      h += '<div class="ma-ctl" dir="ltr">' +
        '<button class="ma-btn ma-b-play" aria-label="تشغيل">' + ICO.play + '</button>' +
        '<button class="ma-btn ma-b-prev" aria-label="الخطوة السابقة">' + ICO.prev + '</button>' +
        '<input class="ma-range" type="range" min="0" max="' + sc.steps.length + '" step="1" value="0" aria-label="خطوات التمرين">' +
        '<button class="ma-btn ma-b-next" aria-label="الخطوة التالية">' + ICO.next + '</button>' +
        '<span class="ma-count">البداية</span>' +
        '</div>';
      h += '<div class="ma-say">' + (sc.steps[0].say ? esc(sc.steps[0].say) : '') + '</div>';
    } else {
      /* قايمة الخطوات اتشالت من المحرّك: التطبيق بيعرضها تحت الرسم، وكانت بتظهر مرتين */
      h += '<div class="ma-note">' + (sc.spec
        ? 'الرسم من وضع البداية: المساحة وعدد اللاعبين والفريقين والمرمى — مش مخطط حركة.'
        : (sc.legacy
          ? 'الرسم ثابت للتمرين ده — بيانات الحركة خطوة بخطوة لسه ما اتضافتش.'
          : (hasDrawing
            ? 'الرسم توضيحي للتمرين ده — بيانات الحركة خطوة بخطوة لسه ما اتضافتش.'
            : 'التمرين ده لسه مافيهوش رسم ولا بيانات حركة.'))) + '</div>';
    }
    h += '</div></div>';
    host.innerHTML = h;

    var svg = host.querySelector('.ma-svg');
    var gArrows = svg ? svg.querySelector('.ma-arrows') : null;
    var ballEl = svg ? svg.querySelector('.ma-main') : null;
    var extraEls = svg ? Array.prototype.slice.call(svg.querySelectorAll('.ma-extra')) : [];
    var pEls = {};
    if (svg) Array.prototype.forEach.call(svg.querySelectorAll('.ma-pl'), function (el) { pEls[el.getAttribute('data-id')] = el; });

    var inst = { step: 0, playing: false, t: 0, last: 0, raf: 0, destroyed: false };

    function applyState(st) {
      if (!svg) return;
      for (var id in st.pos) {
        var el = pEls[id];
        if (!el) continue;
        el.setAttribute('transform', 'translate(' + st.pos[id][0].toFixed(2) + ',' + st.pos[id][1].toFixed(2) + ')');
        var tm = st.teams && st.teams[id];
        if (tm) {
          var cls = 'ma-pl ' + (tm.team === 'b' ? 'ma-pb' : (tm.team === 'g' ? 'ma-pg' : (tm.team === 'n' ? 'ma-pn' : 'ma-pa'))) + (tm.ghost ? ' ma-ghost' : '');
          if (el.getAttribute('class') !== cls) el.setAttribute('class', cls);
        }
      }
      if (st.ball) { var _bp = ballXY(st.ball); ballEl.setAttribute('cx', _bp[0].toFixed(2)); ballEl.setAttribute('cy', _bp[1].toFixed(2)); }
      for (var xi = 0; xi < extraEls.length; xi++) {
        var q = st.extras ? st.extras[xi] : null;
        if (q) {
          extraEls[xi].setAttribute('cx', q[0].toFixed(2));
          extraEls[xi].setAttribute('cy', q[1].toFixed(2));
          if (extraEls[xi].style.display === 'none') extraEls[xi].style.display = '';
        } else if (extraEls[xi].style.display !== 'none') {
          extraEls[xi].style.display = 'none';
        }
      }
      if (singleOwner !== null) {
        for (var pid in pEls) {
          var pb = pEls[pid].querySelector('.ma-pball');
          if (pb) pb.style.display = (pid === st.own) ? '' : 'none';
        }
      }
    }

    /* خط تمريرة مش بيلمس لاعب: لو الخط بيعدي من جنب قرص لاعب، يتقوس حواليه */
    var PR = 5.4;
    function bowPass(x1, y1, x2, y2, skip, posNow) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / L, ny = dx / L;
      var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      var s = 0, side = 1;
      function curve(t) {
        var cx = mx + nx * 2 * s * side, cy = my + ny * 2 * s * side, mt = 1 - t;
        return [mt * mt * x1 + 2 * mt * t * cx + t * t * x2, mt * mt * y1 + 2 * mt * t * cy + t * t * y2];
      }
      for (var it = 0; it < 9; it++) {
        var worst = 99, wx = 0, wy = 0, hit = false;
        for (var pid in posNow) {
          if (skip && skip[pid]) continue;
          var px = posNow[pid][0], py = posNow[pid][1];
          /* اللاعب اللي على راس الخط مش عائق: الخط بيخرج من عند كرته */
          if (Math.sqrt((px - x1) * (px - x1) + (py - y1) * (py - y1)) < PR + 1 ||
              Math.sqrt((px - x2) * (px - x2) + (py - y2) * (py - y2)) < PR + 1) continue;
          for (var k = 1; k <= 24; k++) {
            var q = curve(k / 25);
            var d = Math.sqrt((q[0] - px) * (q[0] - px) + (q[1] - py) * (q[1] - py));
            if (d < worst) { worst = d; wx = px; wy = py; hit = true; }
          }
        }
        if (!hit || worst >= PR) break;
        if (it === 0) side = ((wx - mx) * nx + (wy - my) * ny) >= 0 ? -1 : 1;
        s += (PR - worst) + 1.4;
        if (s > 16) break;
      }
      var shortL = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) < 14;
      var mk = 'url(#' + uid + (shortL ? 'pas' : 'pa') + ')';
      if (s <= 0.35) {
        return '<line class="ma-pass" x1="' + x1.toFixed(2) + '" y1="' + y1.toFixed(2) +
          '" x2="' + x2.toFixed(2) + '" y2="' + y2.toFixed(2) + '" marker-end="' + mk + '"/>';
      }
      var cx2 = mx + nx * 2 * s * side, cy2 = my + ny * 2 * s * side;
      return '<path class="ma-pass" fill="none" d="M' + x1.toFixed(2) + ' ' + y1.toFixed(2) + 'Q' +
        cx2.toFixed(2) + ' ' + cy2.toFixed(2) + ' ' + x2.toFixed(2) + ' ' + y2.toFixed(2) + '" marker-end="' + mk + '"/>';
    }

    function drawArrows(i) {
      if (!gArrows) return;
      gArrows.innerHTML = '';
      if (i <= 0) return;
      var st = sc.steps[i - 1], b = fr[i - 1], a = fr[i];
      var s = '';
      /* الخط بيقصر عند نهاية القرص، عشان رأس السهم ما يختفيش تحته */
      function trim(p0, p1) {
        var dx = p1[0] - p0[0], dy = p1[1] - p0[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
        var small = L < 14;
        var head = small ? Math.min(2.2, L * 0.28) : Math.min(4.2, L * 0.4);
        var tail = small ? Math.min(1.1, L * 0.18) : Math.min(1.6, L * 0.2);
        return {
          x1: p0[0] + (dx / L) * tail, y1: p0[1] + (dy / L) * tail,
          x2: p1[0] - (dx / L) * head, y2: p1[1] - (dy / L) * head, L: L, dx: dx, dy: dy, small: small
        };
      }
      st.moves.forEach(function (m) {
        var p0 = b.pos[m.id], p1 = a.pos[m.id];
        if (!p0 || !p1) return;
        if (Math.abs(p0[0] - p1[0]) < .3 && Math.abs(p0[1] - p1[1]) < .3) return;
        var g = trim(p0, p1);
        s += '<line class="ma-run" x1="' + g.x1.toFixed(2) + '" y1="' + g.y1.toFixed(2) + '" x2="' + g.x2.toFixed(2) + '" y2="' + g.y2.toFixed(2) + '" marker-end="url(#' + uid + (g.small ? 'pbs' : 'pb') + ')"/>';
      });
      st.dribbles.forEach(function (d) {
        var d0 = b.pos[d.id], d1 = a.pos[d.id];
        if (!d0 || !d1) return;
        if (Math.abs(d0[0] - d1[0]) < .3 && Math.abs(d0[1] - d1[1]) < .3) return;
        var q = trim(d0, d1);
        s += '<line class="ma-drib" x1="' + q.x1.toFixed(2) + '" y1="' + q.y1.toFixed(2) + '" x2="' + q.x2.toFixed(2) + '" y2="' + q.y2.toFixed(2) + '" marker-end="url(#' + uid + (q.small ? 'pbs' : 'pb') + ')"/>';
        /* كرات صغيرة على الخط: الكورة مشيت مع اللاعب */
        var n = Math.max(1, Math.round(q.L / 13));
        for (var k = 1; k <= n; k++) {
          var tt = k / (n + 1);
          s += '<circle class="ma-trail" cx="' + (q.x1 + (q.x2 - q.x1) * tt).toFixed(2) + '" cy="' + (q.y1 + (q.y2 - q.y1) * tt).toFixed(2) + '" r=".95"/>';
        }
      });
      (st._moves || []).forEach(function (mv) {
        if (!mv.from || !mv.to) return;
        var ddx = mv.to[0] - mv.from[0], ddy = mv.to[1] - mv.from[1], LL = Math.sqrt(ddx * ddx + ddy * ddy) || 1;
        var cut2 = Math.min(3.9, LL * 0.4);
        var sk = {}; if (mv.h0) sk[mv.h0] = 1; if (mv.h1) sk[mv.h1] = 1;
        s += bowPass(mv.from[0] + ddx / LL * cut2, mv.from[1] + ddy / LL * cut2,
          mv.to[0] - ddx / LL * cut2, mv.to[1] - ddy / LL * cut2, sk, a.pos);
      });
      if (st.ball && !st.reset && b.ballAt && a.ballAt) {
        var bBall = b.ballAt, aBall = a.ballAt;
        var dx = aBall[0] - bBall[0], dy = aBall[1] - bBall[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
        var ux = dx / L, uy = dy / L, cut = Math.min(3.9, L * 0.4);
        var sk2 = {}; if (b.holder) sk2[b.holder] = 1; if (a.holder) sk2[a.holder] = 1;
        if (b.own) sk2[b.own] = 1; if (a.own) sk2[a.own] = 1;
        s += bowPass(bBall[0] + ux * cut, bBall[1] + uy * cut, aBall[0] - ux * cut, aBall[1] - uy * cut, sk2, a.pos);
      }
      gArrows.innerHTML = s;
    }

    function setSay(i) {
      var box = host.querySelector('.ma-say');
      if (box) box.innerHTML = (i > 0 ? '<b>' + ar(i) + ' · </b>' : '') + esc((sc.steps[Math.max(0, i - 1)] || {}).say || '');
    }

    function setUI(i) {
      var r = host.querySelector('.ma-range');
      if (r) r.value = String(i);
      var c = host.querySelector('.ma-count');
      if (c) c.textContent = i === 0 ? 'البداية' : ar(i) + '/' + ar(sc.steps.length);
      var bp = host.querySelector('.ma-b-prev'), bn = host.querySelector('.ma-b-next');
      if (bp) bp.disabled = i <= 0;
      if (bn) bn.disabled = i >= sc.steps.length;
      setSay(i);
    }

    function go(i, instant) {
      i = Math.max(0, Math.min(sc.steps.length, i));
      inst.step = i; inst.t = 0;
      drawArrows(i);
      if (instant || i === 0) applyState(fr[i]);
      setUI(i);
    }

    function frame(ts) {
      if (inst.destroyed) return;
      if (!inst.last) inst.last = ts;
      var dt = Math.min(80, ts - inst.last);
      inst.last = ts;
      var i = inst.step;
      if (i > 0 && i <= sc.steps.length) {
        var ms = num(sc.steps[i - 1].ms, 900);
        inst.t = Math.min(1, inst.t + dt / ms);
        var e = ease(inst.t);
        var a = fr[i - 1], b = fr[i], cur = { pos: {}, ball: null };
        for (var id in b.pos) {
          var p0 = a.pos[id] || b.pos[id];
          cur.pos[id] = [lerp(p0[0], b.pos[id][0], e), lerp(p0[1], b.pos[id][1], e)];
        }
        if (b.ball) {
          var b0 = a.ball || b.ball;
          var be = Math.min(1, inst.t / 0.65);           // الكرة أسرع من اللاعب
          cur.ball = [lerp(b0[0], b.ball[0], ease(be)), lerp(b0[1], b.ball[1], ease(be))];
        }
        if (b.extras && b.extras.length) {
          cur.extras = b.extras.map(function (q, k) {
            var q0 = (a.extras && a.extras[k]) || q;
            if (!q) return null;
            return [lerp(q0[0], q[0], e), lerp(q0[1], q[1], e)];
          });
        }
        applyState(cur);
        if (inst.t >= 1) {
          applyState(b);
          if (inst.playing) {
            var hold = num(sc.steps[i - 1].hold, 420);
            if (!inst.waitUntil) inst.waitUntil = ts + hold;
            if (ts >= inst.waitUntil) {
              inst.waitUntil = 0;
              if (i >= sc.steps.length) { setPlaying(false); }
              else go(i + 1);
            }
          }
        }
      }
      if (inst.playing) inst.raf = requestAnimationFrame(frame);
    }

    function setPlaying(on) {
      inst.playing = on;
      var b = host.querySelector('.ma-b-play');
      if (b) { b.innerHTML = on ? ICO.pause : ICO.play; b.setAttribute('aria-label', on ? 'إيقاف' : 'تشغيل'); }
      if (on) {
        if (inst.step >= sc.steps.length) go(0, true);
        if (inst.step === 0) go(1, false);
        inst.last = 0; inst.waitUntil = 0;
        inst.raf = requestAnimationFrame(frame);
      } else if (inst.raf) { cancelAnimationFrame(inst.raf); inst.raf = 0; }
    }

    if (moving) {
      host.querySelector('.ma-b-play').onclick = function () { setPlaying(!inst.playing); };
      host.querySelector('.ma-b-next').onclick = function () { setPlaying(false); go(inst.step + 1, true); };
      host.querySelector('.ma-b-prev').onclick = function () { setPlaying(false); go(inst.step - 1, true); };
      var rng = host.querySelector('.ma-range');
      rng.oninput = function () { setPlaying(false); go(+rng.value, true); };
      go(0, true);
      if (opts.autoplay) setPlaying(true);
    } else if (opts.autoplay) {
      // لا حركة: نمر على الخطوات المكتوبة بس
      var lis = host.querySelectorAll('.ma-list li');
      var k = 0;
      inst.timer = setInterval(function () {
        if (inst.destroyed || !lis.length) return;
        Array.prototype.forEach.call(lis, function (l) { l.className = ''; });
        lis[k % lis.length].className = 'on';
        k++;
      }, 1400);
    }

    inst.play = function () { if (moving) setPlaying(true); };
    inst.pause = function () { if (moving) setPlaying(false); };
    inst.go = function (i) { if (moving) { setPlaying(false); go(i, true); } };
    inst.state = function () { return { step: inst.step, total: sc.steps.length, moving: moving }; };
    inst.destroy = function () {
      inst.destroyed = true;
      if (inst.raf) cancelAnimationFrame(inst.raf);
      if (inst.timer) clearInterval(inst.timer);
      host.innerHTML = '';
    };
    return inst;
  }

  window.MIDMAR_ANIM = {
    version: '1.0.0',
    mount: mount,
    build: build,
    specScene: specScene,
    hasMotion: function (source) {
      var sc = build(source);
      return sc.steps.length > 0 && sc.players.length > 0;
    }
  };
})();
