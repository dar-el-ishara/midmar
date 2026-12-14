/* ورقة الحصة — بنية الأجزاء وحقول الورقة من ملف الأداة الموثّق */
window.MDM_SHEET_OLD = {"id":"session-sheet","name":"ورقة الحصة","version":1,"intro":"هيكل حصة ٦٠ دقيقة بثلاثة أجزاء، ومدة الحصة لكل فئة عمرية من المعايير الكندية، وحقول الورقة اللي المدرب بيملاها. ","sources":[{"id":"s9","ar":"خطط حصص النشاط البدني للفئات تحت ٩ إلى تحت ١٢ سنة — نادي سوري","en":"U9-U12 Active Start Session Plans (Surrey FC)","url":"https://surreyfc.com/wp-content/uploads/2022/10/U9-U12-Active-Start-Session-Plans.pdf"},{"id":"s4","ar":"معايير القواعد الأساسية — كرة القدم الكندية ٢٠٢٦","en":"Canada Soccer Grassroots Standards 2026","url":"https://www.canadasoccer.com/wp-content/uploads/2026/02/2026-CS-GrassrootsStandards-EN_final91.pdf"},{"id":"s10","ar":"مسرد مصطلحات التكتيك والتدريب — كوتشز فويس","en":"Glossary: football tactics and coaching definitions (Coaches' Voice)","url":"https://learning.coachesvoice.com/cv/glossary-football-tactics-coaching/"}],"structure60":[{"id":"warmup","ar":"تسخين","en":"warm-up","minutes":{"min":10,"max":15},"pctOfSession":{"min":17,"max":25},"content":"لعب صغير بأقل من عدد اللاعبين الكامل، وكرة في كل لعبة","source":"s9"},{"id":"main","ar":"الجزء الرئيسي","en":"main part","minutes":{"min":40,"max":45},"pctOfSession":{"min":67,"max":75},"content":"نشاط تحليلي على الهدف، وبعده لعبة كاملة أو مصغّرة بنفس الهدف","source":"s9"},{"id":"cooldown","ar":"ختام","en":"cool-down","minutes":5,"pctOfSession":8,"content":"مشي خفيف وتمدد قصير ومراجعة كلمة واحدة عن الهدف","source":"s9"}],"structureSource":"نموذج الحصة في المصدر: تسخين ١٠ – ١٥ دقيقة، لعبة ١٥ – ٢٠، نشاط ١٠ – ١٥، لعبة ١٥ – ٢٠، ختام ٥ دقايق. إجمالي ٥٥ – ٧٥ دقيقة. ","ageProfiles":[{"ages":"٥ – ٨","sessionMinutes":{"min":30,"max":60},"ballSize":3,"matchFormat":"٣ ضد ٣","parts":{"warmup":10,"main":"الباقي","cooldown":5},"note":"في السن ده الحصة كلها ألعاب صغيرة، ومفيش جزء بدني منفصل","source":"s4"},{"ages":"٩ – ١١","sessionMinutes":{"min":45,"max":75},"ballSize":"٣ أو ٤","matchFormat":"٤ ضد ٤ أو ٥ ضد ٥","parts":{"warmup":{"min":10,"max":15},"main":"الباقي","cooldown":5},"source":"s4"},{"ages":"١٢ – ١٦","sessionMinutes":{"min":60,"max":90},"ballSize":"٤ في تحت ١٢ و٥ في تحت ١٣","matchFormat":"٩ ضد ٩","parts":{"warmup":{"min":15,"max":20},"main":"الباقي","cooldown":{"min":5,"max":10}},"source":"s4"}],"fields":[{"id":"goal","ar":"الهدف","en":"objective","required":true,"hint":"هدف واحد للحصة، مكتوب بجملة واحدة","example":"التمرير للأمام تحت ضغط"},{"id":"players","ar":"عدد اللاعبين","en":"players","required":true,"hint":"عدد اللاعبين المتوقع في الحصة، والمدى اللي ينفع","example":"١٢ لاعب، ينفع من ٨ إلى ٢٠"},{"id":"drill","ar":"التمرين","en":"practice","required":true,"hint":"اسم التمرين وشكله وعدد اللاعبين","example":"٤ ضد ٢ في مربع ٢٠ × ٢٠"},{"id":"sets","ar":"المجموعات","en":"sets","required":true,"hint":"عدد التكرارات أو الجولات والراحة بينها","example":"٤ جولات × ٣ دقايق وراحة دقيقة"},{"id":"time","ar":"الوقت","en":"time","required":true,"hint":"دقايق كل جزء، ومجموع الحصة","example":"تسخين ١٢ + رئيسي ٤٣ + ختام ٥"},{"id":"equipment","ar":"الأدوات","en":"equipment","required":true,"hint":"كل اللي محتاجه قبل ما توصل الملعب","example":"١٢ كرة، ٨ أقماع، ٤ أطقم"},{"id":"coachingPoints","ar":"نقاط التدريب","en":"coaching points","required":true,"hint":"٣ نقاط كفاية، وكلها عن الهدف","example":"افتح جسمك قبل الاستقبال · الوزن على القدم الأمامية · أول لمسة بعيد عن الضغط"},{"id":"progressions","ar":"التطوير","en":"progressions","required":false,"hint":"إزاي تصعّب أو تسهّل لو المجموعة مش ماشية","example":"قلل مساحة المربع أو زوّد مدافع"},{"id":"notes","ar":"ملاحظات بعد الحصة","en":"notes","required":false,"hint":"سطرين بعد الحصة: اللي نجح واللي تعمله المرة الجاية","example":"التمرين كان صعب على الفئة الأصغر، المرة الجاية مربع أكبر"}],"coachingPointsRules":["٣ نقاط كفاية في الحصة الواحدة","كل نقطة مربوطة بالهدف المكتوب","النقطة بصيغة فعل: افتح، اضغط، التصق","مفيش نقطة عن حاجة مش في التمرين"],"exampleSession":{"ages":"٩ – ١٢","total":60,"parts":[{"part":"تسخين","minutes":12,"drill":"لعبة ٣ ضد ٣ في مساحة صغيرة بكرتين"},{"part":"رئيسي ١","minutes":20,"drill":"نشاط تحليلي: التمرير للأمام تحت ضغط ٤ ضد ٢"},{"part":"رئيسي ٢","minutes":23,"drill":"لعبة ٥ ضد ٥ بهدفين وشرط لمسة واحدة بعد التمريرة الأمامية"},{"part":"ختام","minutes":5,"drill":"مشي وتمدد ومراجعة الهدف"}],"source":"s9"},"uiTexts":{"part":"الجزء","minutes":"الدقايق","pct":"نسبة الحصة","drill":"التمرين"}};

(function () {
  var D = window.MDM_SHEET_OLD || {};
  var F = D.fields || [], P = D.ageProfiles || [], S = D.structure60 || [];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function load() {
    try { var v = JSON.parse(localStorage.getItem('mdm_sheet') || '{}'); if (v && v.band != null) return v; } catch (e) {}
    return { band: 0, total: 60, values: {} };
  }
  var st = load();
  function save() { try { localStorage.setItem('mdm_sheet', JSON.stringify(st)); } catch (e) {} }
  function prof() { return P[st.band] || P[0] || {}; }
  function partMinutes() {
    var p = prof().parts || {}, t = Number(st.total) || 0;
    function take(x, dflt) { if (x == null) return dflt; if (typeof x === 'object') return x.min; return x; }
    var w = take(p.warmup, 10), c = take(p.cooldown, 5);
    var m = t - w - c; if (m < 0) m = 0;
    return { warmup: w, main: m, cooldown: c, total: t };
  }
  function pct(x, t) { return t > 0 ? Math.round(x / t * 100) : 0; }
  function partsTable() {
    var pm = partMinutes(), t = pm.total;
    var rows = [[S[0] ? S[0].ar : '', pm.warmup], [S[1] ? S[1].ar : '', pm.main], [S[2] ? S[2].ar : '', pm.cooldown]];
    return '<div class="card"><div style="display:flex;font-size:14px;opacity:.7;padding-bottom:6px"><span style="flex:1">' + esc(D.uiTexts.part) + '</span><span style="width:80px;text-align:center">' + esc(D.uiTexts.minutes) + '</span><span style="width:90px;text-align:end">' + esc(D.uiTexts.pct) + '</span></div>' +
      rows.map(function (r) {
        var _k = (r[0] === (S[0] ? S[0].ar : '') ? 'warm' : (r[0] === (S[1] ? S[1].ar : '') ? 'main' : 'cool'));
        return '<div style="display:flex;align-items:center;padding:9px 0;border-bottom:1px solid var(--line,#e8d9c0)">' +
          '<span style="flex:1">' + esc(r[0]) + '</span><b id="sh-' + _k + '-min" data-min="' + r[1] + '" style="width:80px;text-align:center">' + r[1] + '</b>' +
          '<span id="sh-' + _k + '-pct" data-pct="' + pct(r[1], t) + '" style="width:90px;text-align:end;opacity:.8">' + pct(r[1], t) + '٪</span></div>';
      }).join('') +
      '<div class="muted" style="margin-top:10px;line-height:1.9">مجموع الحصة ' + t + ' دقيقة. الجزء الرئيسي = الباقي بعد التسخين والختام. </div>' +
      (prof().note ? '<div class="muted" style="margin-top:6px;line-height:1.9">' + esc(prof().note) + '</div>' : '') + '</div>';
  }
  function fieldRow(f) {
    var v = st.values[f.id] || '';
    var long = f.id === 'coachingPoints' || f.id === 'notes' || f.id === 'progressions' || f.id === 'equipment';
    var input = long
      ? '<textarea data-f="' + f.id + '" oninput="MDM_SHEETCALC.set(this)" rows="2" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:inherit;font-size:15px;line-height:1.8;margin-top:6px">' + esc(v) + '</textarea>'
      : '<input data-f="' + f.id + '" oninput="MDM_SHEETCALC.set(this)" value="' + esc(v) + '" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-family:inherit;font-size:15px;margin-top:6px">';
    return '<div style="padding:10px 0;border-bottom:1px solid var(--line,#e8d9c0)">' +
      '<div style="font-family:var(--fh);font-size:16px">' + esc(f.ar) + (f.required ? ' <span class="muted" style="font-size:14px">مطلوب</span>' : '') + '</div>' +
      '<div class="muted" style="line-height:1.8;margin-top:2px">' + esc(f.hint) + '</div>' + input +
      '<div class="muted" style="margin-top:4px;font-size:14px">مثال: ' + esc(f.example) + '</div></div>';
  }
  function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
  function agesAr(s) { return String(s == null ? '' : s).replace(/\s*[–—−-]\s*/g, ' إلى '); }
  function sheetHtml() {
    var pm = partMinutes(), t = pm.total;
    var rows = [[S[0].ar, pm.warmup], [S[1].ar, pm.main], [S[2].ar, pm.cooldown]];
    var BG = '#F4F1EA', INK = '#1B1F24', OR = '#F07827', LINE = 'rgba(48,52,58,.45)';
    return '<style>html,body{background:' + BG + ';margin:0}@page{margin:0}</style>' +
      '<div dir="rtl" style="direction:rtl;text-align:right;font-family:sans-serif;background:' + BG + ';color:' + INK + ';min-height:100vh;box-sizing:border-box;' +
      '-webkit-print-color-adjust:exact;print-color-adjust:exact;padding:13mm 11mm;font-size:17px;line-height:1.75">' +
      '<h1 style="font-size:24px;margin:0 0 6px;color:' + INK + '">ورقة حصة — ' + esc(agesAr(prof().ages || '')) + '</h1>' +
      '<div style="margin-bottom:14px;font-size:17px">مدة الحصة: ' + arNum(t) + ' دقيقة</div>' +
      '<table style="width:100%;border-collapse:collapse;margin-bottom:16px;font-size:17px">' +
      '<tr><th style="border:1px solid ' + LINE + ';padding:9px;text-align:right;font-size:17px">الجزء</th><th style="border:1px solid ' + LINE + ';padding:9px;width:110px;text-align:center;font-size:17px">الدقايق</th></tr>' +
      rows.map(function (r) {
        return '<tr><td style="border:1px solid ' + LINE + ';padding:9px;color:' + OR + ';font-weight:700">' + esc(r[0]) + '</td>' +
          '<td style="border:1px solid ' + LINE + ';padding:9px;width:110px;text-align:center">' + arNum(r[1]) + ' دقيقة</td></tr>';
      }).join('') + '</table>' +
      F.map(function (f) {
        var v = st.values[f.id];
        return '<div style="margin-bottom:12px"><div style="font-weight:700;font-size:18px;color:' + INK + '">' + esc(f.ar) + '</div>' +
          '<div style="white-space:pre-wrap;font-size:17px">' + (v && String(v).trim() ? esc(v) : 'مفيش') + '</div></div>';
      }).join('') + '</div>';
  }
  var C = {};
  C.view = function () {
    var p = prof();
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button>';
    h += '<h1>' + esc(D.name) + '</h1>';
    h += '<div class="card"><div style="line-height:1.95">' + esc(D.intro) + '</div></div>';
    h += '<div class="section-title"><h2>الفئة</h2></div><div class="chips">' + P.map(function (x, i) {
      return '<button class="chip' + (i === st.band ? ' on' : '') + '" onclick="MDM_SHEETCALC.setBand(' + i + ')">' + esc(x.ages) + '</button>';
    }).join('') + '</div>';
    h += '<div class="card"><div style="display:flex;justify-content:space-between;gap:10px"><span>مدة الحصة المنشورة</span><b>' + (p.sessionMinutes ? (p.sessionMinutes.min + ' – ' + p.sessionMinutes.max + ' دقيقة') : '') + '</b></div>' +
      (p.matchFormat ? '<div style="display:flex;justify-content:space-between;gap:10px;margin-top:8px"><span>نظام المباراة</span><b>' + esc(p.matchFormat) + '</b></div>' : '') +
      '<div style="margin-top:12px">دقايق الحصة</div>' +
      '<input type="text" inputmode="numeric" dir="ltr" min="15" max="120" value="' + st.total + '" oninput="MDM_SHEETCALC.setTotal(this.value)" style="width:100%;padding:11px;border-radius:12px;border:1px solid var(--line,#e8d9c0);background:transparent;color:inherit;font-size:16px;margin-top:6px"></div>';
    h += '<div id="sheetparts">' + partsTable() + '</div>';
    h += '<div class="section-title"><h2>الورقة</h2></div><div class="card">' + F.map(fieldRow).join('') + '</div>';
    if ((D.coachingPointsRules || []).length) {
      h += '<div class="section-title"><h2>قواعد نقاط التدريب</h2></div><div class="card"><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
        D.coachingPointsRules.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
    }
    h += '<div style="margin:14px 0"><button class="btn" onclick="MDM_SHEETCALC.print()">طباعة الورقة</button></div>';
    return h;
  };
  C.setBand = function (i) { st.band = i; var p = P[i]; if (p && p.sessionMinutes) st.total = p.sessionMinutes.min; save(); if (window.MDM && MDM.render) MDM.render(); };
  C.setTotal = function (v) { st.total = Number(v) || 0; save(); var box = document.getElementById('sheetparts'); if (box) box.innerHTML = partsTable(); };
  C.set = function (el) { var f = el.getAttribute('data-f'); if (!f) return; st.values[f] = el.value; save(); };
  C.print = function () {
    var html = sheetHtml();
    try {
      if (window.MidmarNative && window.MidmarNative.printHtml) { window.MidmarNative.printHtml(html, 'ورقة حصة'); return; }
      var w = window.open('', '_blank');
      if (w) { w.document.write(html); w.document.close(); setTimeout(function () { try { w.print(); } catch (e) {} }, 300); }
    } catch (e) {}
  };
  window.MDM_SHEETCALC = C;
})();
