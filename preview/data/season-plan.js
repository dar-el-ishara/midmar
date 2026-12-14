/* خطة الموسم — الفترات والقوالب من ملف الأداة الموثّق */
window.MDM_SEASON = {"id":"season-plan","name":"خطة الموسم","version":1,"intro":"قوالب ٨ و١٢ و١٦ أسبوع مبنية على فترات فيفا ومعايير الفئات العمرية الكندية. الفترات والقيم من المصادر، وعدد المباريات محسوب من عدد أسابيع المنافسة. ","sources":[{"id":"s8","ar":"خطة التدريب — فيفا","en":"FIFA Training Plan (player development)","url":"https://prod-cms-files.demosphere.com/_deimos/_public_files/1x6xk7qg6u8ch/player-development/FIFA%20Training%20Plan.pdf?CacheKey=1379877604"},{"id":"s4","ar":"معايير القواعد الأساسية — كرة القدم الكندية ٢٠٢٦","en":"Canada Soccer Grassroots Standards 2026","url":"https://www.canadasoccer.com/wp-content/uploads/2026/02/2026-CS-GrassrootsStandards-EN_final91.pdf"},{"id":"s12","ar":"التخطيط الدوري لكرة القدم للشباب — برنامج تعرّف لتتعافى التابع للاتحاد الأمريكي","en":"Periodization for Youth Soccer (U.S. Soccer Recognize to Recover, M. Kovacs)","url":"https://ssprodst.blob.core.windows.net/library/478/59a72053-3314-439d-85f3-1af5a9442392-03-04-2026-05-29-58-214.pdf"}],"phases":[{"id":"prep_general","ar":"إعداد عام","en":"general preparation","focus":"قاعدة بدنية عامة وتقنية، وحمل بيزيد بالتدريج","weeks":{"min":4,"max":10,"typical":"٦ – ٨","source":"s8"},"structure":"الفترة بتتقسم ٣ أو ٤ دورات كل واحدة من أسبوع لـ٣ أسابيع","source":"s8","intensityPctMHR":"٧٠ – ٨٠٪ من أقصى معدل ضربات القلب في شغل القدرة الهوائية","loadPct":80,"loadBasis":"٨٠٪ من حمل ذروة المنافسة — رقم تقديري للترتيب بين الفترات، والقيمة المنشورة هي شدة ٧٠ – ٨٠٪ من أقصى معدل ضربات القلب","loadSourced":false},{"id":"prep_specific","ar":"إعداد خاص","en":"specific preparation","focus":"شدة أعلى ومحتوى قريب من المباراة، مع تقليل الحجم","weeks":{"min":2,"max":4,"typical":"٢ – ٤","source":"s8"},"loadPct":95,"loadBasis":"٩٥٪ من حمل ذروة المنافسة — تقديري للترتيب بين الفترات","loadSourced":false},{"id":"competition","ar":"منافسة","en":"competition","focus":"أداء في المباريات مع دورات تعافي","weeks":{"min":4,"max":8,"source":"s8"},"structure":"لما اللاعب بيلعب مباراتين في الأسبوع، لازم دورات تعافي وتجديد تتبرمج جوه الدورة الشهرية، وده أهم مع اللاعبين الصغار","source":"s8","loadPct":100,"loadBasis":"حمل ذروة المنافسة هو المرجع اللي باقي الفترات بتتقاس بيه","loadSourced":true},{"id":"transition","ar":"انتقال","en":"transition","focus":"راحة وتعافي، ومحتوى بسيط وممتع","weeks":{"min":2,"max":3,"source":"s8"},"loadPct":"٦٠ – ٧٠٪ من الشدة المطلوبة في فترة التدريب، ٣ – ٤ حصص في الأسبوع، مدة الحصة ٤٥ – ٦٠ دقيقة","loadBasis":"منشور","loadSourced":true,"warning":"أسبوعين لتلاتة راحة كاملة ممكن ينزّلوا التحمل العام ٢٠ – ٢٥٪ وأقصى استهلاك أكسجين ٤ – ٦٪","source":"s8","tips":["تعافي نفسي وبدني","حصص بسيطة وهدفها المتعة","وقت للعائلة","مش أكتر من حصتين منظمتين في الأسبوع","التركيز على العضلات الصغيرة والاختلالات","الحفاظ على لياقة معقولة قبل الإعداد"]}],"ageRules":[{"ages":"٥ – ٨","seasonWeeks":"٦ – ١٦","practiceToMatchRatio":"١ : ١ أو ٢ : ١","matchDaysPerWeek":1,"tournamentsPerSeason":0,"source":"s4"},{"ages":"٩ – ١١","seasonWeeks":"٦ – ٢٢","practiceToMatchRatio":"٢ : ١ أو ٣ : ١","matchDaysPerWeek":1,"tournamentsPerSeason":2,"source":"s4"},{"ages":"١٢ – ١٦","seasonWeeks":"١٠ – ٢٢","practiceToMatchRatio":"٢ : ١ أو ٣ : ١","matchDaysPerWeek":1,"tournamentsPerSeason":3,"source":"s4","note":"جدول المصدر بيغطي تحت ١٢ وتحت ١٣، والفئة ١٤ – ١٦ محتاجة مرجع إضافي"}],"templates":[{"id":"t8","weeks":8,"label":"قالب ٨ أسابيع","phases":[{"phase":"prep_general","weeks":[1,2,3],"loadPct":80,"matches":0,"focus":"قاعدة بدنية وتقنية، حمل بيزيد"},{"phase":"prep_specific","weeks":[4,5],"loadPct":95,"matches":1,"focus":"شدة أعلى وحجم أقل ومباراة ودية"},{"phase":"competition","weeks":[6,7],"loadPct":100,"matches":2,"focus":"مباريات مع تعافي"},{"phase":"transition","weeks":[8],"loadPct":65,"matches":0,"focus":"تعافي وحصص ممتعة"}],"totals":{"matches":3,"note":"مباراة واحدة في الأسبوع في أسابيع المنافسة، وزادت مباراة ودية في الإعداد الخاص"}},{"id":"t12","weeks":12,"label":"قالب ١٢ أسبوع","phases":[{"phase":"prep_general","weeks":[1,2,3,4],"loadPct":80,"matches":0,"focus":"قاعدة بدنية وتقنية"},{"phase":"prep_specific","weeks":[5,6],"loadPct":95,"matches":1,"focus":"شدة أعلى وحجم أقل"},{"phase":"competition","weeks":[7,8,9,10,11],"loadPct":100,"matches":5,"focus":"مباريات مع تعافي"},{"phase":"transition","weeks":[12],"loadPct":65,"matches":0,"focus":"تعافي"}],"totals":{"matches":6,"note":"خمس مباريات في المنافسة ومباراة ودية في الإعداد الخاص"}},{"id":"t16","weeks":16,"label":"قالب ١٦ أسبوع","phases":[{"phase":"prep_general","weeks":[1,2,3,4,5,6],"loadPct":80,"matches":0,"focus":"إعداد عام على ٣ دورات"},{"phase":"prep_specific","weeks":[7,8],"loadPct":95,"matches":2,"focus":"شدة أعلى ومباراتين وديتين"},{"phase":"competition","weeks":[9,10,11,12,13,14],"loadPct":100,"matches":6,"focus":"مباريات مع تعافي"},{"phase":"transition","weeks":[15,16],"loadPct":65,"matches":0,"focus":"تعافي ومحتوى ممتع"}],"totals":{"matches":8,"note":"ست مباريات في المنافسة ومباراتين وديتين"}}],"matchCountBasis":"عدد المباريات = عدد أسابيع المنافسة × يوم مباراة واحد في الأسبوع، وده اللي معايير الفئات العمرية بتقوله، وزادت المباريات الودية في الإعداد الخاص","uiTexts":{"phase":"الفترة","weeks":"الأسابيع","load":"نسبة الحمل","matches":"المباريات","focus":"التركيز"}};

(function () {
  var D = window.MDM_SEASON || {};
  var PH = D.phases || [], TP = D.templates || [];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function phaseById(id) { for (var i = 0; i < PH.length; i++) if (PH[i].id === id) return PH[i]; return null; }
  var st = { t: 0 };
  try { var v = JSON.parse(localStorage.getItem('mdm_season') || '{}'); if (v && v.t != null && TP[v.t]) st.t = v.t; } catch (e) {}
  function save() { try { localStorage.setItem('mdm_season', JSON.stringify(st)); } catch (e) {} }
  function wk(r) {
    var a = (r || []).slice();
    if (!a.length) return '';
    if (a.length === 1) return 'أسبوع ' + a[0];
    var contig = a.every(function (v, i) { return i === 0 || Number(v) === Number(a[i - 1]) + 1; });
    if (contig) return 'الأسابيع ' + a[0] + ' – ' + a[a.length - 1];
    return 'الأسابيع ' + a.join('، ');
  }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  /* جدول الموسم أسبوع بأسبوع: الفترة والحمل من الملف، والمباريات من الفترة، والمراجعة بيد المدرب */
  function revMap() { try { return JSON.parse(localStorage.getItem('mdm_seasonRev') || '{}') || {}; } catch (e) { return {}; } }
  function phaseOfWeek(t, w) {
    var ph = (t.phases || []);
    for (var i = 0; i < ph.length; i++) { if (w >= ph[i].weeks[0] && w <= ph[i].weeks[1]) return ph[i]; }
    return null;
  }
  function weekTable(t) {
    var rev = revMap(), ph = (t.phases || []), minLoad = 999, minId = '';
    ph.forEach(function (x) { var v = typeof x.loadPct === 'number' ? x.loadPct : null; if (v != null && v < minLoad) { minLoad = v; minId = x.phase; } });
    var h = '<div class="section-title"><h2>الموسم أسبوع بأسبوع</h2><span class="muted">' + arNum(t.weeks) + ' أسبوع</span></div>';
    h += '<div class="card" style="padding:0"><table style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr>' +
      '<th style="text-align:start;padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">الأسبوع</th>' +
      '<th style="text-align:start;padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">الفترة</th>' +
      '<th style="text-align:start;padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">الحمل</th>' +
      '<th style="text-align:start;padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">مباريات</th>' +
      '<th style="text-align:start;padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">مراجعة</th>' +
      '</tr></thead><tbody>';
    for (var w = 1; w <= t.weeks; w++) {
      var x = phaseOfWeek(t, w) || {}, p = phaseById(x.phase) || {};
      var loadTxt = (typeof x.loadPct === 'number') ? (pctNum(x.loadPct)) : 'مش منشورة';
      var isTaper = (x.phase === minId && ph.length > 1);
      var mTxt = (w === (x.weeks || [0])[0] && x.matches) ? arNum(x.matches) : '٠';
      var on = !!rev[w];
      h += '<tr>' +
        '<td style="padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">' + arNum(w) + '</td>' +
        '<td style="padding:8px;border-bottom:1px solid var(--line,#e8d9c0)">' + esc(p.ar || x.phase || '') + (isTaper ? ' <span class="muted" style="font-size:13px">تخفيف</span>' : '') + '</td>' +
        '<td style="padding:8px;border-bottom:1px solid var(--line,#e8d9c0)"><bdi dir="ltr">' + loadTxt + '</bdi></td>' +
        '<td style="padding:8px;border-bottom:1px solid var(--line,#e8d9c0)"><bdi dir="ltr">' + mTxt + '</bdi></td>' +
        '<td style="padding:8px;border-bottom:1px solid var(--line,#e8d9c0)"><button class="chip' + (on ? ' on' : '') + '" onclick="MDM_SEASONPLAN.tglRev(' + w + ')" style="min-height:34px;padding:4px 10px">' + (on ? 'خلصت' : 'علّم') + '</button></td></tr>';
    }
    h += '</tbody></table></div>';
    h += '<div class="muted" style="margin-top:8px;line-height:1.9">الحمل نسبة من ذروة المنافسة، ومنقولة من الفترة نفسها في الملف. المباريات بتتكتب في أول أسبوع من الفترة. «تخفيف» بيتعلّم لوحده على أقل فترة حمل في القالب. «مراجعة» علامة انت بتحطها وتفضل محفوظة.</div>';
    return h;
  }
  function C() {}
  C.view = function () {
    var t = TP[st.t] || TP[0] || {};
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>' + esc(D.name) + '</h1>';
    h += '<div class="card"><div style="line-height:1.95">' + esc(D.intro) + '</div></div>';
    h += '<div class="section-title"><h2>القالب</h2></div><div class="chips">' + TP.map(function (x, i) {
      return '<button class="chip' + (i === st.t ? ' on' : '') + '" onclick="MDM_SEASONPLAN.setT(' + i + ')">' + esc(x.label) + '</button>';
    }).join('') + '</div>';
    h += '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><span>' + esc(D.uiTexts.weeks) + '</span><b>' + (t.weeks || '') + ' أسبوع</b></div>' +
      (t.totals ? '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:8px"><span>' + esc(D.uiTexts.matches) + '</span><b>' + t.totals.matches + '</b></div>' +
        '<div class="muted" style="margin-top:6px;line-height:1.9">' + esc(t.totals.note) + '</div>' : '') + '</div>';
    h += '<div class="section-title"><h2>الفترات</h2></div>';
    h += (t.phases || []).map(function (x) {
      var p = phaseById(x.phase) || {};
      var loadLine = '';
      if (p.loadSourced === false) loadLine = '<div class="muted" style="margin-top:4px">تقدير ترتيب: <span dir="ltr">' + String(x.loadPct).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + '٪</span></div>';
      else if (typeof p.loadPct === 'string') loadLine = '<div class="muted" style="margin-top:4px">' + esc(p.loadPct) + '</div>';
      else if (p.loadPct != null) loadLine = '<div class="muted" style="margin-top:4px"><span dir="ltr">' + String(p.loadPct).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + '٪</span> من ذروة المنافسة</div>';
      return '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><b>' + esc(p.ar || x.phase) + '</b><span class="muted"><span class="wk-range" data-w1="' + x.weeks[0] + '" data-w2="' + x.weeks[x.weeks.length - 1] + '" data-count="' + x.weeks.length + '">' + esc(wk(x.weeks)) + '</span></span></div>' +
        '<div style="margin-top:6px;line-height:1.9">' + esc(x.focus || p.focus || '') + '</div>' +
        (x.matches ? '<div class="muted" style="margin-top:4px">' + esc(D.uiTexts.matches) + ': ' + x.matches + '</div>' : '') +
        loadLine +
        (p.intensityPctMHR ? '<div class="muted" style="margin-top:4px;line-height:1.9">' + esc(p.intensityPctMHR) + '</div>' : '') +
        (p.structure ? '<div class="muted" style="margin-top:4px;line-height:1.9">' + esc(p.structure) + '</div>' : '') +
        (p.warning ? '<div style="margin-top:6px;line-height:1.9;color:#d94f3d">' + esc(p.warning) + '</div>' : '') + '</div>';
    }).join('');
    h += weekTable(t);
    if ((D.ageRules || []).length) {
      h += '<div class="section-title"><h2>قواعد الفئات</h2></div><div class="card">' + D.ageRules.map(function (r) {
        return '<div style="padding:9px 0;border-bottom:1px solid var(--line,#e8d9c0)"><b>' + esc(r.ages) + '</b>' +
          '<div class="muted" style="line-height:1.9">أسابيع الموسم: ' + esc(r.seasonWeeks) + ' · نسبة التدريب للمباراة: ' + esc(r.practiceToMatchRatio) + ' · أيام مباريات: ' + r.matchDaysPerWeek + ' · بطولات: ' + r.tournamentsPerSeason + '</div>' +
          (r.note ? '<div class="muted" style="line-height:1.9">' + esc(r.note) + '</div>' : '') + '</div>';
      }).join('') + '</div>';
    }
    if (D.matchCountBasis) h += '<div class="card"><div class="muted" style="line-height:1.9">' + esc(D.matchCountBasis) + '</div></div>';
    h += '<div class="section-title"><h2>المراجع</h2></div><div class="card">' + (D.sources || []).map(function (s, i) {
      return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#e8d9c0)"><b>المرجع ' + (i + 1) + '</b><div>' + esc(s.ar) + '</div></div>';
    }).join('') + '</div>';
    return h;
  };
  C.tglRev = function (w) {
    var m = revMap(); if (m[w]) delete m[w]; else m[w] = 1;
    try { localStorage.setItem('mdm_seasonRev', JSON.stringify(m)); } catch (e) {}
    if (window.MDM && MDM.render) MDM.render();
  };
  C.setT = function (i) { st.t = i; save(); if (window.MDM && MDM.render) MDM.render(); };
  window.MDM_SEASONPLAN = C;
})();
