/* مِضمار — شاشة الاختبارات: ٢٥ اختبار في ٥ قدرات + بروتوكول الجلسة.
   قواعد القراءة: مفيش «ممتاز/ضعيف». القيم المرجعية «أعلى/حول/أقل من متوسط فئته»،
   والاختبار اللي ماله نورم منشور بيتعرض بالرقم والتحسن الشخصي بس. */
(function () {
  var T = window.MDM_TESTS || {};
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function tests() { return T.tests || []; }
  function byId(id) { var a = tests(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function statusLabel(t) {
    var s = (t.norms && t.norms.status) || 'none';
    if (s === 'percentile_table') return 'نسب مئوية منشورة';
    if (s === 'reference_values') return 'قيم مرجعية منشورة';
    if (s === 'criterion_hfz') return 'معيار منطقة صحية';
    return 'مفيش نورم منشور';
  }
  function line(html) { return '<div class="muted" style="line-height:1.9;margin-top:6px">' + html + '</div>'; }
  function card(inner) { return '<div class="card" style="margin:12px 0">' + inner + '</div>'; }
  function sec(t) { return '<div class="section-title"><h2>' + esc(t) + '</h2></div>'; }
  function list(arr) {
    if (!arr || !arr.length) return '';
    return '<ul style="margin:6px 0 0;padding-inline-start:18px;line-height:1.95">' + arr.map(function (x) {
      return '<li>' + esc(typeof x === 'string' ? x : (x.ar || x.text || '')) + '</li>';
    }).join('') + '</ul>';
  }
  function table(p) {
    var cols = p.percentiles || [], rows = (p.rows || []).filter(function (r) { return r.sex === 'male'; }).slice(0, 8);
    if (!rows.length) rows = (p.rows || []).slice(0, 8);
    var h = '<div style="overflow:auto;margin-top:8px"><table style="width:100%;border-collapse:collapse;font-size:calc(var(--base)*.82)">';
    h += '<tr><th style="padding:6px;border-bottom:1px solid var(--line,#e8d9c0)">السن</th>' +
      cols.map(function (c) { return '<th style="padding:6px;border-bottom:1px solid var(--line,#e8d9c0)"><bdi dir="ltr">' + ar(c) + '</bdi>%</th>'; }).join('') + '</tr>';
    rows.forEach(function (r) {
      h += '<tr><td style="padding:6px;border-bottom:1px solid var(--line,#e8d9c0)">' + ar(r.age) + '</td>' +
        (r.values || []).map(function (v) { return '<td style="padding:6px;border-bottom:1px solid var(--line,#e8d9c0)"><bdi dir="ltr">' + ar(v) + '</bdi></td>'; }).join('') + '</tr>';
    });
    return h + '</table></div>';
  }
  function normsBlock(t) {
    var n = t.norms || {}, s = n.status || 'none', h = '';
    if (s === 'percentile_table') {
      h += card('<div class="ttl">النسب المئوية المنشورة</div>' + table(n) +
        line('قارن رقم اللاعب بالعمود اللي بيقابله في سنّه. ' + esc((T.reading_rules && T.reading_rules.percentile_semantics && T.reading_rules.percentile_semantics.performance) || '')));
    } else if (s === 'reference_values') {
      h += card('<div class="ttl">القيم المرجعية المنشورة</div>' + (n.groups || []).map(function (g) {
        return '<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)">' +
          '<span>' + esc(g.label_ar || ('سن ' + ar(g.age))) + '</span>' +
          '<b><bdi dir="ltr">' + ar(g.mean) + ' ± ' + ar(g.sd) + '</bdi> ' + esc(g.unit || n.unit || '') + '</b>' +
          '<span class="muted">ن=' + ar(g.n) + '</span></div>';
      }).join('') +
        line('قراءة النتيجة: <b>أعلى من متوسط فئته</b> · <b>حول متوسط فئته</b> · <b>أقل من متوسط فئته</b> — ودي الكلمات المعتمدة للقراءة.'));
    } else if (s === 'criterion_hfz') {
      h += card('<div class="ttl">معيار منطقة صحية</div>' + line(esc(n.note || '') || 'المعيار منشور كمنطقة صحية، مش نسبة مئوية.')); 
    } else {
      h += card('<div class="ttl">مفيش نورم منشور</div>' +
        line(esc((T.reading_rules && T.reading_rules.no_norm) || 'الاختبار ده ماله نورم منشور. بيتسجل الرقم ويتقارن باللاعب نفسه في القياس اللي بعده.')) +
        line('الخانة المرجعية بتفضل فاضية، واللي بيتعرض هو الرقم والتحسن الشخصي بس.'));
    }
    return h;
  }

  /* ---------- تسجيل النتائج وتقرير التقدم ---------- */
  var RK = 'mdm_test_results';
  function results() { try { var a = JSON.parse(localStorage.getItem(RK) || '[]'); return (a && a.length) ? a : []; } catch (e) { return []; } }
  function saveResults(a) { try { localStorage.setItem(RK, JSON.stringify(a)); } catch (e) {} }
  function num(v) { var n = Number(String(v).replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }).replace(/[^0-9.\-]/g, '')); return isFinite(n) ? n : null; }
  function fmt(n) { return String(Math.round(n * 100) / 100).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function dt(ts) { var d = new Date(ts); return ar(d.getDate()) + '/' + ar(d.getMonth() + 1) + '/' + ar(d.getFullYear()); }
  function forTest(id) { return results().filter(function (r) { return r.test_id === id; }); }
  function players() { var m = {}, a = results(); for (var i = 0; i < a.length; i++) { m[a[i].player] = (m[a[i].player] || 0) + 1; } return m; }
  function recordBlock(t) {
    var rows = forTest(t.id), byP = {};
    for (var i = 0; i < rows.length; i++) { (byP[rows[i].player] = byP[rows[i].player] || []).push(rows[i]); }
    var h = '<div class="card" style="margin:12px 0"><div class="ttl">سجّل نتيجة</div>' +
      '<div class="muted" style="margin-top:6px;line-height:1.9">اكتب رقم القياس واسم اللاعب. كل قياس بيتسجل بتاريخه.</div>' +
      '<input id="tstVal" inputmode="decimal" placeholder="القيمة" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      '<input id="tstPl" placeholder="اسم اللاعب" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      '<button class="mpBtn" style="margin-top:10px;width:100%" onclick="MDM_TESTS_UI.save(\'' + esc(t.id) + '\')">سجّل النتيجة</button>' +
      '<div id="tstMsg" class="muted" style="margin-top:8px"></div></div>';
    if (!rows.length) return h + '<div class="muted" style="margin-top:6px">لسه مفيش نتايج مسجلة للاختبار ده.</div>';
    var ps = Object.keys(byP), out = '';
    for (var j = 0; j < ps.length; j++) {
      var list = byP[ps[j]].slice().sort(function (a, b) { return a.ts - b.ts; });
      var last = list[list.length - 1], prev = list.length > 1 ? list[list.length - 2] : null;
      var diff = prev ? (last.value - prev.value) : null;
      var dir = diff === null ? 'أول قياس مسجل' : (Math.abs(diff) < 1e-9 ? 'نفس القياس' : 'الفرق: ' + (diff > 0 ? '+' : '') + fmt(diff));
      out += '<div style="margin-top:10px;border-top:1px solid #eee;padding-top:8px">' +
        '<div style="font-weight:700">' + esc(ps[j]) + ' · ' + ar(list.length) + ' قياس</div>' +
        '<div class="muted" style="line-height:1.9;margin-top:4px">الأخير: <b>' + fmt(last.value) + '</b> (' + dt(last.ts) + ')' +
        (prev ? ' · اللي قبله: ' + fmt(prev.value) + ' (' + dt(prev.ts) + ') · ' + dir : '') + '</div>' +
        '<div class="muted" style="line-height:1.8;font-size:14px;margin-top:2px">' +
        list.map(function (r) { return fmt(r.value) + ' (' + dt(r.ts) + ')'; }).join(' ← ') + '</div></div>';
    }
    return h + '<div class="card" style="margin:12px 0"><div class="ttl">تقرير التقدم</div>' + out + '</div>';
  }
  function view() {
    var ab = T.abilities || [];
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>الاختبارات</h1>';
    h += card('<div style="line-height:1.95">' + ar(tests().length) + ' اختبار في ' + ar(ab.length) + ' قدرات، وبروتوكول جلسة ' +
      ar((T.protocol && T.protocol.duration_min) || 120) + ' دقيقة. كل اختبار جنبه طريقة قياسه ومصدره وطريقة قراءة نتيجته.</div>' +
      line('القراءة بتاعة القيم المرجعية تلات كلمات بس: «أعلى من متوسط فئته» أو «حول متوسط فئته» أو «أقل من متوسط فئته». والاختبار اللي ماله نورم منشور بيتعرض بالرقم والتحسن الشخصي بس.'));
    var P = T.protocol || {};
    if (P.title_ar) {
      h += sec('بروتوكول جلسة الاختبار');
      h += card('<div class="ttl">' + esc(P.title_ar) + '</div>' +
        (P.when_ar ? line('<b>إمتى:</b> ' + esc(P.when_ar)) : '') +
        (P.time_of_day_ar ? line('<b>وقت اليوم:</b> ' + esc(P.time_of_day_ar)) : '') +
        (P.order && P.order.length ? line('<b>الترتيب:</b> ' + esc(P.order.map(function (x) { return typeof x === 'string' ? x : (x.name_ar || x.title_ar || x.name || x.text_ar || x.id || ''); }).join(' ← '))) : '') +
        (P.rest ? line('<b>الراحة:</b> ' + esc(typeof P.rest === 'string' ? P.rest : JSON.stringify(P.rest))) : '') +
        (P.standardization ? line('<b>التوحيد:</b> ' + esc(typeof P.standardization === 'string' ? P.standardization : (P.standardization.ar || ''))) : '') +
        (P.equipment_checklist ? line('<b>أدوات الجلسة:</b> ' + esc(P.equipment_checklist.join(' · '))) : ''));
    }
    ab.forEach(function (a) {
      var mine = tests().filter(function (t) { return t.ability === a.id; });
      if (!mine.length) return;
      h += sec(a.ar + ' · ' + ar(mine.length));
      h += '<div class="card" style="padding:6px 0">' + mine.map(function (t) {
        return '<div class="row" onclick="MDM_TESTS_UI.open(\'' + esc(t.id) + '\')"><div><div class="ttl">' + esc(t.name_ar) + '</div>' +
          '<div class="sub">' + esc(statusLabel(t)) + (t.ages_norm ? ' · ' + ar(t.ages_norm[0]) + '–' + ar(t.ages_norm[1]) + ' سنة' : '') + '</div></div><span>‹</span></div>';
      }).join('') + '</div>';
    });
    return h;
  }
  function detail(id) {
    var t = byId(id);
    if (!t) return '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button><h1>الاختبار مش موجود</h1>';
    var h = '<button class="back" onclick="MDM_TESTS_UI.back()">→ الاختبارات</button>';
    h += '<h1>' + esc(t.name_ar) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + esc(t.ability_ar || '') + ' · ' + esc(statusLabel(t)) + (t.ages_norm ? ' · ' + ar(t.ages_norm[0]) + '–' + ar(t.ages_norm[1]) + ' سنة' : '') + '</div>';
    if (t.purpose_ar) h += card('<div class="ttl">بيعمل إيه</div><div style="line-height:1.95;margin-top:6px">' + esc(t.purpose_ar) + '</div>');
    if (t.equipment) h += card('<div class="ttl">الأدوات</div>' + list(t.equipment));
    if (t.setup_ar) h += card('<div class="ttl">التحضير</div><div style="line-height:1.95;margin-top:6px">' + esc(t.setup_ar) + '</div>');
    if (t.steps) h += card('<div class="ttl">الخطوات</div>' + list(t.steps));
    if (t.measurement_ar) h += card('<div class="ttl">القياس</div><div style="line-height:1.95;margin-top:6px">' + esc(t.measurement_ar) + '</div>');
    var extra = [];
    if (t.trials) extra.push('<b>المحاولات:</b> ' + esc(typeof t.trials === 'string' ? t.trials : JSON.stringify(t.trials)));
    if (t.calculation) extra.push('<b>الحساب:</b> ' + esc(typeof t.calculation === 'string' ? t.calculation : JSON.stringify(t.calculation)));
    if (extra.length) h += card(extra.map(function (x) { return '<div style="line-height:1.95">' + x + '</div>'; }).join(''));
    h += normsBlock(t);
    if (t.player_line) h += card('<div class="ttl">سطر تقوله للاعب</div><div style="line-height:1.95;margin-top:6px">' + esc(t.player_line) + '</div>' +
      line('القالب فيه {value} و{cmp} و{mean} — بتملا من رقم القياس ومن متوسط فئته.'));
    if (t.parent_line) h += card('<div class="ttl">سطر تقوله للأهل</div><div style="line-height:1.95;margin-top:6px">' + esc(t.parent_line) + '</div>');
    if (t.mistakes) h += card('<div class="ttl">أخطاء شائعة</div>' + list(t.mistakes));
    if (t.safety_ar) h += card('<div class="ttl">السلامة</div><div style="line-height:1.95;margin-top:6px">' + esc(t.safety_ar) + '</div>');
    h += recordBlock(t);
    if (t.locator_ar) h += '<div class="muted" style="margin-top:10px;font-size:14px;line-height:1.8">المصدر: ' + esc(t.locator_ar) + '</div>';
    return h;
  }
  window.MDM_TESTS_UI = {
    view: view, detail: detail,
    open: function (id) { try { state.route = { n: 'test', id: id }; render(); window.scrollTo(0, 0); } catch (e) {} },
    back: function () { try { state.route = { n: 'tests' }; render(); window.scrollTo(0, 0); } catch (e) {} },
    count: function () { return tests().length; },
    save: function (id) {
      try {
        var v = num((document.getElementById('tstVal') || {}).value);
        var p = String(((document.getElementById('tstPl') || {}).value) || '').trim() || 'أنا';
        var msg = document.getElementById('tstMsg');
        if (v === null) { if (msg) msg.textContent = 'اكتب رقم صحيح.'; return; }
        var a = results();
        a.push({ test_id: id, player: p, value: v, ts: Date.now() });
        saveResults(a);
        state.route = { n: 'test', id: id }; render();
      } catch (e) {}
    },
    resultsCount: function () { return results().length; },
    players: function () { return players(); }
  };
})();
