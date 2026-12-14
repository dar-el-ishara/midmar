/* مِضمار — شاشة اكتشاف المواهب: ٢٦ مؤشر على ٥ مجالات + الفئات العمرية + النضج + الأخطاء + خطة المتابعة.
   قواعد: مفيش ألفاظ تقييمية، والمقارنة بالنفس مش بغيره. */
(function () {
  var T = window.MDM_TALENT || {};
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function inds() { return T.indicators || []; }
  function doms() { return T.domains || []; }
  function bands() { return T.age_bands || []; }
  function byId(id) { var a = inds(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function bandLabel(id) { var b = bands(); for (var i = 0; i < b.length; i++) if (b[i].id === id) return b[i].label_ar; return id; }
  function dirLabel(d) { return d === 'track' ? 'بيتابع بالتتبع' : d === 'higher' ? 'الأعلى أحسن' : d === 'lower' ? 'الأقل أحسن' : ''; }
  function card(inner) { return '<div class="card" style="margin:12px 0">' + inner + '</div>'; }
  function list(a) { if (!a || !a.length) return ''; return '<ul style="margin:6px 0 0;padding-inline-start:20px;line-height:1.95">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }

  function view() {
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>' + esc((T.meta && T.meta.title_ar) || 'اكتشاف المواهب') + '</h1>';
    if (T.meta && T.meta.purpose_ar) h += '<div class="muted" style="line-height:1.95">' + esc(T.meta.purpose_ar) + '</div>';
    h += card('<div class="ttl">الأرقام</div>' +
      '<div style="margin-top:6px;line-height:1.95">' + ar(inds().length) + ' مؤشر · ' + ar(doms().length) + ' مجالات · ' + ar(bands().length) + ' فئة عمرية · ' + ar((T.sources || []).length) + ' مصدر</div>');
    h += card('<div class="ttl">كارت اللاعب وملفه</div><div class="row" style="margin-top:8px"><button class="mpBtn" onclick="MDM_TALENT_UI.newCard()">كارت تقييم لاعب</button></div>' +
      (loadP().length ? '<div style="margin-top:10px">' + loadP().map(function (p) { return '<div style="margin-top:6px"><a href="javascript:void(0)" onclick="MDM_TALENT_UI.openFile(\'' + esc(p.id) + '\')">' + esc(p.name) + '</a> <span class="muted">· ' + esc(bandLabel(p.band)) + ' · ' + esc(matLabel(p.maturity)) + ' · ' + ar(measOf(p.id).length) + ' قياس</span></div>'; }).join('') + '</div>' : '<div class="muted" style="margin-top:8px">لسه مفيش لاعبين مسجلين.</div>'));
    var ds = doms();
    for (var i = 0; i < ds.length; i++) {
      var d = ds[i], mine = inds().filter(function (x) { return x.domain === d.id; });
      h += '<div class="section-title"><h2>' + esc(d.name_ar || d.id) + ' · ' + ar(mine.length) + '</h2></div>';
      for (var j = 0; j < mine.length; j++) {
        var x = mine[j];
        h += '<div class="card" style="margin:8px 0;cursor:pointer" onclick="MDM_TALENT_UI.open(\'' + esc(x.id) + '\')">' +
          '<div style="font-weight:700">' + esc(x.name_ar) + '</div>' +
          '<div class="muted" style="margin-top:4px;line-height:1.85">' + esc(x.unit || '') + (x.time_min ? ' · ' + ar(x.time_min) + ' دقيقة' : '') + (x.measure && x.measure.who_ar ? ' · ' + esc(x.measure.who_ar) : '') + '</div></div>';
      }
    }
    if (T.process && T.process.steps && T.process.steps.length) {
      h += '<div class="section-title"><h2>خطوات العمل</h2></div>' + card(list((T.process.steps || []).map(function (s) { return typeof s === 'string' ? s : (s.title_ar || s.step_ar || s.text_ar || ''); })));
    }
    if (T.process && T.process.decision_rules && T.process.decision_rules.length) {
      h += '<div class="section-title"><h2>قواعد القرار</h2></div>' + card(list((T.process.decision_rules || []).map(function (r) { return typeof r === 'string' ? r : (r.rule_ar || r.text_ar || r.if_ar || ''); })));
    }
    if (T.errors && T.errors.length) {
      h += '<div class="section-title"><h2>أخطاء استبعاد</h2></div>' + card(list(T.errors.map(function (e) { return typeof e === 'string' ? e : (e.name_ar || e.text_ar || e.error_ar || ''); })));
    }
    if (T.maturity && T.maturity.method_ar) {
      h += '<div class="section-title"><h2>النضج</h2></div>' + card('<div style="line-height:1.95">' + esc(T.maturity.method_ar) + '</div>' +
        (T.maturity.how_to_read_ar ? '<div class="muted" style="margin-top:6px;line-height:1.9">' + esc(T.maturity.how_to_read_ar) + '</div>' : ''));
    }
    if (T.followup && T.followup.items && T.followup.items.length) {
      h += '<div class="section-title"><h2>خطة المتابعة</h2></div>' + card(list(T.followup.items.map(function (x) { return typeof x === 'string' ? x : (x.name_ar || x.text_ar || ''); })));
    }
    return h;
  }
  function detail(id) {
    var x = byId(id);
    if (!x) return '<button class="back" onclick="MDM_TALENT_UI.back()">→ اكتشاف المواهب</button><h1>المؤشر مش موجود</h1>';
    var h = '<button class="back" onclick="MDM_TALENT_UI.back()">→ اكتشاف المواهب</button>';
    h += '<h1>' + esc(x.name_ar) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + esc(x.name_en || '') + ' · ' + esc(x.unit || '') + (dirLabel(x.direction) ? ' · ' + esc(dirLabel(x.direction)) : '') + '</div>';
    if (x.measure) {
      h += card('<div class="ttl">الأداة</div><div style="line-height:1.95;margin-top:6px">' + esc(x.measure.tool_ar || '') + '</div>' +
        (x.measure.how_ar ? '<div class="ttl" style="margin-top:10px">إزاي تقيس</div><div style="line-height:1.95;margin-top:6px">' + esc(x.measure.how_ar) + '</div>' : '') +
        '<div class="muted" style="margin-top:8px;line-height:1.9">' + (x.measure.time_min ? ar(x.measure.time_min) + ' دقيقة' : '') + (x.measure.who_ar ? ' · ' + esc(x.measure.who_ar) : '') + (x.measure.when_ar ? ' · ' + esc(x.measure.when_ar) : '') + '</div>');
    }
    if (x.bands && x.bands.length) h += card('<div class="ttl">الفئات العمرية</div><div style="margin-top:6px;line-height:1.95">' + x.bands.map(function (b) { return esc(bandLabel(b)); }).join(' · ') + '</div>');
    if (x.standard && x.standard.linked_test_ar) h += card('<div class="ttl">مربوط باختبار</div><div style="margin-top:6px;line-height:1.95">' + esc(x.standard.linked_test_ar) + '</div>');
    if (x.read_ar) h += card('<div class="ttl">إزاي تقرا الرقم</div><div style="line-height:1.95;margin-top:6px">' + esc(x.read_ar) + '</div>');
    if (x.notes_ar) h += card('<div class="ttl">ملاحظات</div><div style="line-height:1.95;margin-top:6px">' + esc(x.notes_ar) + '</div>');
    if (x.source_ids && x.source_ids.length) h += '<div class="muted" style="margin-top:10px;font-size:14px;line-height:1.8">مصادر: ' + ar(x.source_ids.length) + '</div>';
    return h;
  }


  /* ربط مؤشرات المواهب باختبارات محور الاختبارات اللي ليها قيم منشورة */
  var LINK = { ph_speed: 'sprint_20m', ph_power: 'sbj', ph_agility: 'shuttle_10x5', ph_endurance: 'shuttle_20m_pacer', ph_strength: 'handgrip' };
  function testById(id) {
    var a = (window.MDM_TESTS && MDM_TESTS.tests) || [];
    for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function bandAge(bid) {
    var b = bands();
    for (var i = 0; i < b.length; i++) if (b[i].id === bid && b[i].ages) return Math.round((b[i].ages[0] + b[i].ages[1]) / 2);
    return null;
  }
  function bandCompare(indId, value, bid) {
    var tid = LINK[indId]; if (!tid) return null;
    var t = testById(tid); if (!t || !t.norms) return null;
    var age = bandAge(bid); if (!age) return null;
    var n = t.norms, out = null;
    if (n.status === 'reference_values' && n.groups && n.groups.length) {
      var best = null;
      n.groups.forEach(function (g) { if (!best || Math.abs(g.age - age) < Math.abs(best.age - age)) best = g; });
      if (best) out = { label: best.label_ar, mean: best.mean, sd: best.sd, unit: n.unit || t.unit || '', test: t.name_ar };
    } else if (n.status === 'percentile_table' && n.rows && n.rows.length) {
      var row = null;
      n.rows.forEach(function (r) { if (r.sex === 'male' && r.age === age) row = r; });
      if (!row) n.rows.forEach(function (r) { if (!row || Math.abs(r.age - age) < Math.abs(row.age - age)) row = r; });
      var i50 = (n.percentiles || []).indexOf(50);
      if (row && i50 >= 0 && Math.abs(row.age - age) <= 1) out = { label: 'سن ' + row.age, mean: row.values[i50], unit: n.unit || '', test: t.name_ar };
    }
    if (!out) return null;
    out.diff = value - out.mean;
    return out;
  }
  /* ---------- كارت تقييم اللاعب وملفه ---------- */
  var PK = 'mdm_talent_players', MK = 'mdm_talent_meas';
  function loadP() { try { return JSON.parse(localStorage.getItem(PK) || '[]') || []; } catch (e) { return []; } }
  function saveP(a) { try { localStorage.setItem(PK, JSON.stringify(a)); } catch (e) {} }
  function loadM() { try { return JSON.parse(localStorage.getItem(MK) || '[]') || []; } catch (e) { return []; } }
  function saveM(a) { try { localStorage.setItem(MK, JSON.stringify(a)); } catch (e) {} }
  var MAT = [['before', 'قبل الذروة'], ['around', 'حول الذروة'], ['after', 'بعد الذروة']];
  function matLabel(v) { for (var i = 0; i < MAT.length; i++) if (MAT[i][0] === v) return MAT[i][1]; return ''; }
  function playerById(id) { var a = loadP(); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function measOf(pid) { return loadM().filter(function (x) { return x.pid === pid; }); }
  function cardForm() {
    var h = '<button class="back" onclick="MDM_TALENT_UI.back()">→ اكتشاف المواهب</button><h1>كارت تقييم لاعب</h1>';
    h += '<div class="card"><div class="ttl">اللاعب</div>' +
      '<input id="tpName" placeholder="اسم اللاعب" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      '<input id="tpPos" placeholder="المركز (اختياري)" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      '<div class="muted" style="margin-top:10px">الفئة العمرية</div><select id="tpBand" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      bands().map(function (b) { return '<option value="' + esc(b.id) + '">' + esc(b.label_ar) + '</option>'; }).join('') + '</select>' +
      '<div class="muted" style="margin-top:10px">فئة النضج (بتتعرض كفئة بس، مش رقم سنين)</div><select id="tpMat" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1px solid #ddd;font-family:inherit">' +
      MAT.map(function (m) { return '<option value="' + m[0] + '">' + esc(m[1]) + '</option>'; }).join('') + '</select></div>';
    h += '<div class="card"><div class="ttl">القياسات</div><div class="muted" style="margin-top:4px">سجّل اللي قسته بس. اللي تسيبه فاضي مش بيتسجل.</div>';
    inds().forEach(function (x) {
      if (String(x.id).indexOf('matur') >= 0) return; /* النضج بيتسجل كفئة من فوق، مش رقم */
      h += '<div style="margin-top:10px"><div style="font-weight:700">' + esc(x.name_ar) + ' <span class="muted">(' + esc(x.unit || '') + ')</span></div>' +
        '<input class="tpv" data-ind="' + esc(x.id) + '" inputmode="decimal" placeholder="القيمة" style="width:100%;margin-top:4px;padding:9px;border-radius:10px;border:1px solid #ddd;font-family:inherit"></div>';
    });
    h += '</div><button class="mpBtn" style="width:100%" onclick="MDM_TALENT_UI.saveCard()">حفظ الكارت</button>';
    return h;
  }
  function fileView(pid) {
    var p = playerById(pid);
    if (!p) return '<button class="back" onclick="MDM_TALENT_UI.back()">→ اكتشاف المواهب</button><h1>اللاعب مش موجود</h1>';
    var ms = measOf(pid).slice().sort(function (a, b) { return a.ts - b.ts; });
    var h = '<button class="back" onclick="MDM_TALENT_UI.back()">→ اكتشاف المواهب</button><h1>' + esc(p.name) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + esc(bandLabel(p.band)) + (p.pos ? ' · ' + esc(p.pos) : '') + ' · النضج: ' + esc(matLabel(p.maturity)) + ' · ' + ar(ms.length) + ' قياس</div>';
    h += '<div class="card" style="margin-top:12px"><div class="ttl">آخر تقييم</div>';
    if (!ms.length) h += '<div class="muted" style="margin-top:6px">لسه مفيش قياسات.</div>';
    else {
      var lastDate = new Date(ms[ms.length - 1].ts).toLocaleDateString('ar-EG');
      h += '<div class="muted" style="margin-top:6px">' + esc(lastDate) + '</div>';
      var byInd = {};
      ms.forEach(function (x) { (byInd[x.ind] = byInd[x.ind] || []).push(x); });
      Object.keys(byInd).forEach(function (k) {
        var arr = byInd[k], last = arr[arr.length - 1], prev = arr.length > 1 ? arr[arr.length - 2] : null;
        var t = byId(k) || {};
        var diff = prev ? (last.value - prev.value) : null;
        var isMat = (String(k).indexOf('matur') >= 0) || (String(t.name_ar || '').indexOf('النضج') >= 0);
        var cmp = isMat ? null : bandCompare(k, last.value, p.band);
        h += '<div style="margin-top:8px"><b>' + esc(t.name_ar || k) + ':</b> ' + (isMat ? ('فئة النضج: ' + esc(matLabel(p.maturity) || 'مش محددة')) : (esc(String(last.value)) + ' ' + esc(t.unit || ''))) +
          (diff === null ? ' · أول قياس' : ' · الفرق عن اللي قبله: ' + (diff > 0 ? '+' : '') + esc(String(Math.round(diff * 100) / 100))) +
          (cmp ? '<div class="muted" style="margin-top:2px">متوسط فئته (' + esc(cmp.label) + '): ' + esc(String(cmp.mean)) + ' ' + esc(cmp.unit) + ' · الفرق: ' + (cmp.diff > 0 ? '+' : '') + esc(String(Math.round(cmp.diff * 100) / 100)) + '</div>' : '<div class="muted" style="margin-top:2px">مفيش متوسط فئة منشور للمؤشر ده.</div>') + '</div>';
      });
    }
    h += '</div>';
    h += '<div class="card"><div class="ttl">توصيات</div>' +
      '<div style="margin-top:6px;line-height:1.95">' + esc((T.reporting && T.reporting.rules_ar || []).join(' · ') || '') + '</div>' +
      ((T.followup && T.followup.items || []).length ? '<div class="muted" style="margin-top:8px;line-height:1.9">' + (T.followup.items || []).map(function (x) { return esc(typeof x === 'string' ? x : (x.text_ar || '')); }).join(' · ') + '</div>' : '') +
      ((T.reporting && T.reporting.player_line_ar) ? '<div class="muted" style="margin-top:8px">قالب سطر اللاعب: ' + esc(T.reporting.player_line_ar) + '</div>' : '') + '</div>';
    return h;
  }
  window.MDM_TALENT_UI = {
    view: view, detail: detail,
    open: function (id) { try { state.route = { n: 'talentInd', id: id }; render(); window.scrollTo(0, 0); } catch (e) {} },
    back: function () { try { state.route = { n: 'talent' }; render(); window.scrollTo(0, 0); } catch (e) {} },
    count: function () { return inds().length; },
    newCard: function () { try { state.route = { n: 'talentCard' }; render(); window.scrollTo(0, 0); } catch (e) {} },
    openFile: function (pid) { try { state.route = { n: 'talentFile', id: pid }; render(); window.scrollTo(0, 0); } catch (e) {} },
    cardView: function () { return cardForm(); },
    fileView: function (pid) { return fileView(pid); },
    playersCount: function () { return loadP().length; },
    saveCard: function () {
      try {
        var name = String((document.getElementById('tpName') || {}).value || '').trim();
        if (!name) { return; }
        var pid = 'tp' + Date.now().toString(36);
        var ps = loadP();
        ps.push({ id: pid, name: name, pos: String((document.getElementById('tpPos') || {}).value || '').trim(), band: (document.getElementById('tpBand') || {}).value || '', maturity: (document.getElementById('tpMat') || {}).value || '', ts: Date.now() });
        saveP(ps);
        var ms = loadM(), n = 0, ts = Date.now();
        [].slice.call(document.querySelectorAll('.tpv')).forEach(function (inp) {
          var v = String(inp.value || '').replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }).replace(/[^0-9.\-]/g, '');
          if (v === '') return;
          var num2 = Number(v); if (!isFinite(num2)) return;
          var indId = String(inp.getAttribute('data-ind') || '');
          if (indId.indexOf('matur') >= 0) return; /* النضج بيتسجل كفئة، مش رقم */
          ms.push({ pid: pid, ind: indId, value: num2, ts: ts }); n++;
        });
        saveM(ms);
        state.route = { n: 'talentFile', id: pid }; render(); window.scrollTo(0, 0);
      } catch (e) {}
    }
  };
})();
