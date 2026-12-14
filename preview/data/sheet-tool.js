/* مِضمار — ورقة الحصة.
   فورم تبني بيه حصة من مكتبة التمارين (تختار وترتب)، ومخرج A4 جاهز للطباعة/الـPDF
   فيه اسم الأكاديمية والتاريخ والمدرب.
   بيعرّف window.MDM_SHEET بس. بيحتاج tool-core.js قبله.
   بيفتح كشاشة كاملة فوق التطبيق من غير ما يلمس الراوتر. */
(function () {
  var C = window.MDM_TOOLCORE;
  var KEY_DOCS = "mdm_sheet2_docs";
  var KEY_CUR = "mdm_sheet2_cur";

  var S = null;      /* الورقة المفتوحة */
  var mode = "list"; /* list | build */
  var q = "";
  var partFilter = "";

  function L(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function W(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return C.esc(s); }
  function arb(n) { return C.arb(n); }
  /* عزل اللاتيني جوه العربي علشان الترتيب ما يقلبش */
  function lat(s) { return '<bdi dir="ltr" style="unicode-bidi:isolate">' + esc(s) + '</bdi>'; }

  function docs() { var a = L(KEY_DOCS, []); return Array.isArray(a) ? a : []; }
  function saveDocs(a) { W(KEY_DOCS, a); }

  function newDoc() {
    return {
      id: "sh" + Date.now().toString(36),
      academy: L("mdm_sheet2_academy", "") || "",
      coach: L("mdm_sheet2_coach", "") || "",
      date: C.iso(),
      age: "",
      goal: "",
      target: 60,
      items: [],
      notes: ""
    };
  }
  function findDoc(id) {
    var a = docs(), i;
    for (i = 0; i < a.length; i++) if (a[i].id === id) return a[i];
    return null;
  }
  function persist() {
    if (!S) return;
    var a = docs(), i, hit = false;
    for (i = 0; i < a.length; i++) if (a[i].id === S.id) { a[i] = S; hit = true; }
    if (!hit) a.unshift(S);
    saveDocs(a);
    W(KEY_CUR, S.id);
    if (S.academy) W("mdm_sheet2_academy", S.academy);
    if (S.coach) W("mdm_sheet2_coach", S.coach);
  }

  /* ---------- الجزء (إحماء · رئيسي · تهدئة) من داتا التمرين ---------- */
  function partOf(d) {
    var b = String((d && d.block) || "").trim();
    if (!b) { var bs = (d && d.blocks) || []; b = bs.length ? String(bs[0]) : ""; }
    var t = b + " " + String((d && d.phase) || "");
    if (/احماء|إحماء|تسخين|warm/i.test(t)) return "warm";
    if (/تهدئة|ختام|تبريد|cool/i.test(t)) return "cool";
    if (/رئيسي|main/i.test(t)) return "main";
    return "main";
  }
  var PART_AR = { warm: "إحماء", main: "رئيسي", cool: "تهدئة" };

  /* ---------- أرقام الورقة ---------- */
  function calc() {
    var rows = [], tot = 0, au = 0, est = 0, byPart = { warm: { m: 0, au: 0 }, main: { m: 0, au: 0 }, cool: { m: 0, au: 0 } };
    (S.items || []).forEach(function (it) {
      var d = C.drill(it.d);
      var m = C.num(it.m) > 0 ? C.num(it.m) : C.minutesOf(d);
      var r = C.itemLoad(d, m);
      var p = partOf(d);
      tot += m; au += r.au;
      if (r.tag === "est") est++;
      byPart[p].m += m; byPart[p].au += r.au;
      rows.push({ it: it, d: d, m: m, rpe: r.rpe, au: r.au, tag: r.tag, why: r.why, part: p,
        name: (d && (d.name_ar || d.name_en)) || it.d });
    });
    return { rows: rows, mins: Math.round(tot), au: Math.round(au), est: est, byPart: byPart };
  }

  /* ---------- شاشة الاختيار ---------- */
  function picker() {
    var all = C.drills(), out = [], i, d;
    var qq = q.trim().toLowerCase();
    for (i = 0; i < all.length && out.length < 60; i++) {
      d = all[i];
      if (!d || !d.id) continue;
      if (partFilter && partOf(d) !== partFilter) continue;
      if (qq) {
        var hay = [d.name_ar, d.name_en, d.topic, d.goal, d.age].join(" ").toLowerCase();
        if (hay.indexOf(qq) < 0) continue;
      }
      out.push(d);
    }
    return out;
  }

  function chip(label, val, cur) {
    return '<button class="sh-chip' + (val === cur ? " on" : "") + '" onclick="MDM_SHEET.act(\'part\',\'' + val + '\')">' + label + '</button>';
  }

  function buildView() {
    var c = calc();
    var h = "";
    h += '<div class="sh-head">';
    h += '<button class="sh-back" onclick="MDM_SHEET.act(\'list\')">→ كل الأوراق</button>';
    h += '<div class="sh-title">ورقة الحصة</div>';
    h += '<button class="sh-primary" onclick="MDM_SHEET.print()">طباعة · PDF</button>';
    h += '</div>';

    /* بيانات الورقة */
    h += '<div class="sh-card">';
    h += '<div class="sh-row2">';
    h += '<label class="sh-f"><span>الأكاديمية</span><input id="sh-academy" value="' + esc(S.academy) + '" placeholder="اسم الأكاديمية" oninput="MDM_SHEET.act(\'f\',\'academy\',this.value)"></label>';
    h += '<label class="sh-f"><span>المدرب</span><input id="sh-coach" value="' + esc(S.coach) + '" placeholder="اسم المدرب" oninput="MDM_SHEET.act(\'f\',\'coach\',this.value)"></label>';
    h += '</div>';
    h += '<div class="sh-row2">';
    h += '<label class="sh-f"><span>التاريخ</span><input dir="ltr" style="direction:ltr;unicode-bidi:bidi-override;text-align:center" inputmode="numeric" value="' + dmyAr(S.date) + '" placeholder="١٣ / ١٢ / ٢٠٢٦" onchange="MDM_SHEET.act(\'f\',\'date\',this.value)"></label>';
    h += '<label class="sh-f"><span>السن / الفئة</span><input value="' + esc(S.age) + '" placeholder="مثال: ٢٠١٥ — براعم" oninput="MDM_SHEET.act(\'f\',\'age\',this.value)"></label>';
    h += '</div>';
    h += '<label class="sh-f"><span>هدف الحصة</span><input value="' + esc(S.goal) + '" placeholder="مثال: التحكم في الكرة تحت ضغط" oninput="MDM_SHEET.act(\'f\',\'goal\',this.value)"></label>';
    h += '<label class="sh-f"><span>مدة الحصة المستهدفة (دقيقة)</span><input inputmode="numeric" value="' + arb(S.target) + '" onchange="MDM_SHEET.act(\'f\',\'target\',this.value)"></label>';
    h += '</div>';
    h += '<div class="sh-sum">';
    h += '<div class="sh-s"><span>الوقت</span><b>' + numWord(c.mins) + '</b><i>دقيقة</i></div>';
    h += '<div class="sh-s"><span>حمل الحصة</span><b>' + numWord(c.au) + '</b><i>AU</i></div>';
    h += '<div class="sh-s"><span>التمارين</span><b>' + numWord(c.rows.length) + '</b><i>تمرين</i></div>';
    h += '</div>';

    /* التمارين المختارة */
    h += '<div class="sh-card">';
    h += '<div class="sh-sec"><span>التمارين بالترتيب</span><span class="sh-muted">' + arb(c.rows.length) + ' تمرين</span></div>';
    if (!c.rows.length) {
      h += '<div class="sh-empty">لسه مفيش تمارين. اختار من المكتبة تحت، ورتبهم بالسهم.</div>';
    } else {
      h += '<div class="sh-list">';
      c.rows.forEach(function (r, i) {
        h += '<div class="sh-item">';
        h += '<span class="sh-num">' + arb(i + 1) + '</span>';
        h += '<div class="sh-ibody">';
        h += '<div class="sh-iname">' + esc(r.name) + '</div>';
        h += '<div class="sh-imeta">' + PART_AR[r.part] + ' · شدة ' + arb(r.rpe) + (r.tag === "est" ? ' <span class="sh-est">تقدير</span>' : '') + ' · حمل ' + arb(r.au) + '</div>';
        h += '</div>';
        h += '<input class="sh-min" inputmode="numeric" value="' + arb(r.m) + '" onchange="MDM_SHEET.act(\'m\',' + i + ',this.value)" title="الدقايق">';
        h += '<div class="sh-move">';
        h += '<button onclick="MDM_SHEET.act(\'up\',' + i + ')">▲</button>';
        h += '<button onclick="MDM_SHEET.act(\'down\',' + i + ')">▼</button>';
        h += '<button class="sh-del" onclick="MDM_SHEET.act(\'rm\',' + i + ')">✕</button>';
        h += '</div>';
        h += '</div>';
      });
      h += '</div>';
    }
    /* تنبيهات بالكلام */
    var msgs = [];
    var t = C.num(S.target) || 0;
    if (t && c.mins > t + 5) msgs.push("الحصة أطول من المستهدف بـ" + arb(c.mins - t) + " دقيقة. لو الوقت مش مرن، شيل تمرين من الآخر مش من الإحماء.");
    if (t && c.mins < t - 10) msgs.push("الحصة أقصر من المستهدف بـ" + arb(t - c.mins) + " دقيقة. اللاعيبة هتقف مستنية، وده وقت ضايع من الحصة.");
    if (!c.byPart.warm.m) msgs.push("مفيش إحماء في الورقة. الجسم محتاج تسخين قبل الجزء الرئيسي، خصوصًا في السن الصغير.");
    if (!c.byPart.cool.m) msgs.push("مفيش تهدئة. اقفل الحصة بتمرين هادي ٥ دقايق.");
    if (c.est) msgs.push(arb(c.est) + " تمرين شدة بتاعتهم مقدّرة من وصف التمرين مش من رقم في الداتا، فالحمل الكلي تقريبي.");
    if (msgs.length) {
      h += '<div class="sh-warn">' + msgs.map(function (x) { return '<div class="sh-wrow">' + esc(x) + '</div>'; }).join("") + '</div>';
    }
    h += '</div>';

    /* توزيع الأجزاء */
    h += '<div class="sh-card sh-parts">';
    h += '<div class="sh-sec"><span>توزيع الحمل على أجزاء الحصة</span><span class="sh-muted">نسبة من حمل الحصة</span></div>';
    ["warm", "main", "cool"].forEach(function (k) {
      var v = c.byPart[k], pc = c.au ? Math.round((v.au / c.au) * 100) : 0;
      h += '<div class="sh-prow"><span class="sh-pn">' + PART_AR[k] + '</span>';
      h += '<div class="sh-bar"><i style="width:' + pc + '%"></i></div>';
      h += '<span class="sh-pv">' + arb(v.m) + ' د · ' + arb(pc) + ' في المية</span></div>';
    });
    h += '<div class="sh-src">حمل الحصة = شدة الإحساس بالمجهود (١–١٠) × الدقايق، والوحدة AU. المصدر: ' + lat('Foster C, et al. J Strength Cond Res. 2001;15(1):109–115') + ' · ولتمارين الكورة: ' + lat('Impellizzeri FM, et al. Med Sci Sports Exerc. 2004;36(6):1042–1047') + '</div>';
    h += '</div>';

    /* المكتبة */
    h += '<div class="sh-card">';
    h += '<div class="sh-sec"><span>من المكتبة</span><span class="sh-muted">' + arb(C.drills().length) + ' تمرين</span></div>';
    h += '<input id="sh-q" class="sh-search" value="' + esc(q) + '" placeholder="دوّر باسم التمرين أو الموضوع" oninput="MDM_SHEET.act(\'q\',this.value)">';
    h += '<div class="sh-chips">' + chip("الكل", "", partFilter) + chip("إحماء", "warm", partFilter) + chip("رئيسي", "main", partFilter) + chip("تهدئة", "cool", partFilter) + '</div>';
    var list = picker();
    if (!list.length) {
      h += '<div class="sh-empty">مفيش تمارين مطابقة. جرّب كلمة تانية أو شيل الفلتر.</div>';
    } else {
      h += '<div class="sh-lib">';
      list.forEach(function (d) {
        var r = C.rpeOf(d), m = C.minutesOf(d);
        h += '<button class="sh-lrow" onclick="MDM_SHEET.act(\'add\',\'' + d.id + '\')">';
        h += '<span class="sh-lname">' + esc(d.name_ar || d.name_en || d.id) + '</span>';
        h += '<span class="sh-lmeta">' + (m ? arb(m) + ' د' : 'مدة مش محددة') +
          (d.players_n || d.players ? ' · ' + arb(d.players_n || d.players) + ' لاعب' : '') +
          ' · شدة ' + arb(r.v) + (r.tag === "est" ? '*' : '') + '</span>';
        h += '<span class="sh-plus">+</span>';
        h += '</button>';
      });
      h += '</div>';
    }
    h += '<div class="sh-src">* الشدة المعلَّمة بنجمة مقدّرة من نوع التمرين، مش رقم شدة مكتوب في الداتا.</div>';
    h += '</div>';

    h += '<div class="sh-actions">';
    h += '<button class="sh-ghost" onclick="MDM_SHEET.act(\'del\')">مسح الورقة</button>';
    h += '<button class="sh-primary" onclick="MDM_SHEET.act(\'save\')">حفظ</button>';
    h += '</div>';
    return h;
  }

  function listView() {
    var a = docs(), h = "";
    h += '<div class="sh-head">';
    h += '<button class="sh-back" onclick="MDM_SHEET.close()">✕</button>';
    h += '<div class="sh-title">ورق الحصص</div>';
    h += '<button class="sh-primary" onclick="MDM_SHEET.act(\'new\')">حصة جديدة</button>';
    h += '</div>';
    if (!a.length) {
      h += '<div class="sh-card"><div class="sh-empty">مفيش ورق محفوظة. اعمل حصة جديدة، اختار تمارين من المكتبة، واطلع PDF فيه اسم الأكاديمية والتاريخ والمدرب.</div></div>';
    } else {
      h += '<div class="sh-card"><div class="sh-list">';
      a.forEach(function (d) {
        var n = (d.items || []).length;
        h += '<button class="sh-docrow" onclick="MDM_SHEET.act(\'open\',\'' + d.id + '\')">';
        h += '<div><div class="sh-iname">' + esc(d.goal || "حصة بدون هدف مكتوب") + '</div>';
        h += '<div class="sh-imeta">' + C.arDate(d.date) + ' · ' + arb(n) + ' تمرين' + (d.academy ? ' · ' + esc(d.academy) : '') + '</div></div>';
        h += '<span class="sh-plus">›</span></button>';
      });
      h += '</div></div>';
    }
    return h;
  }

  /* ---------- الطباعة ---------- */
  function sheetHTML(doc) {
    var save = S; S = doc;
    var c = calc(); S = save;
    var rows = c.rows, i;
    var parts = [["warm", "الإحماء"], ["main", "الجزء الرئيسي"], ["cool", "التهدئة"]];
    var h = '<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8">';
    h += '<title>ورقة حصة — ' + esc(doc.academy || "مِضمار") + '</title><style>';
    h += '@page{size:A4;margin:12mm}*{box-sizing:border-box}';
    h += 'body{background:#F4F1EA;color:#1B1F24;margin:0;font-family:Vazirmatn,Cairo,system-ui,sans-serif}';
    h += '.p{width:182mm;max-width:100%;margin:0 auto;padding:0 0 6mm}';
    h += '.hd{border-bottom:2.5px solid #F07827;padding-bottom:3mm;margin-bottom:4mm}';
    h += '.ac{font-size:18pt;font-weight:800;line-height:1.3}.tt{font-size:10.5pt;color:#F07827;font-weight:700;margin-top:1mm}';
    h += '.meta{font-size:9.5pt;line-height:1.9;margin-top:2.5mm;display:flex;flex-wrap:wrap;gap:1mm 6mm}';
    h += '.meta b{color:#F07827;font-weight:700}';
    h += '.meta b{color:#F07827;font-weight:700}';
    h += '.goal{background:#EDE7D8;border:1px solid #DED6C4;border-radius:3mm;padding:3mm 4mm;font-size:10.5pt;line-height:1.8;margin-bottom:4mm}';
    h += 'table{width:100%;border-collapse:collapse;font-size:9.5pt}';
    h += 'th{background:#1B1F24;color:#F4F1EA;font-weight:700;padding:2.2mm 2mm;text-align:right;font-size:9pt}';
    h += 'td{border-bottom:1px solid #DED6C4;padding:2.2mm 2mm;vertical-align:top;line-height:1.6}';
    h += 'tr.pr td{background:#EDE7D8;font-weight:800;color:#F07827;font-size:10pt}';
    h += '.c{text-align:center}.n{color:#8A8577}';
    h += '.tot{margin-top:3mm;background:#EDE7D8;border:1px solid #DED6C4;border-radius:3mm;padding:3mm 4mm;display:flex;gap:6mm;font-size:11pt;font-weight:800}';
    h += '.tot span{color:#F07827}';
    h += '.notes{margin-top:4mm;border:1px dashed #DED6C4;border-radius:3mm;padding:3mm 4mm;font-size:10pt;line-height:1.9;min-height:18mm}';
    h += '.ft{margin-top:2mm;font-size:7.6pt;color:#6B6658;line-height:1.7;border-top:1px solid #DED6C4;padding-top:2mm}';
    h += '.ft.refs{direction:ltr;text-align:left;font-size:7.2pt;border-top:0;padding-top:1mm;margin-top:1mm}';
    h += '</style></head><body><div class="p">';
    h += '<div class="hd"><div class="ac">' + esc(doc.academy || "أكاديمية") + '</div>';
    h += '<div class="tt">ورقة حصة تدريبية</div>';
    h += '<div class="meta"><span><b>التاريخ:</b> <span dir="ltr" style="direction:ltr;unicode-bidi:bidi-override">' + dmyAr(doc.date) + '</span></span>';
    if (String(doc.coach || '').trim()) h += '<span><b>المدرب:</b> ' + esc(doc.coach) + '</span>';
    if (String(doc.age || '').trim()) h += '<span><b>الفئة:</b> ' + esc(doc.age) + '</span>';
    h += '<span><b>مدة الحصة:</b> ' + numWord(c.mins) + ' دقيقة</span></div></div>';
    if (doc.goal) h += '<div class="goal"><b>هدف الحصة:</b> ' + esc(doc.goal) + '</div>';
    h += '<table><thead><tr><th style="width:8mm">#</th><th>التمرين</th><th style="width:16mm">الدقايق</th><th style="width:12mm">الشدة</th><th style="width:18mm">الحمل</th><th style="width:22mm">اللاعبين</th><th style="width:40mm">الأدوات</th></tr></thead><tbody>';
    var n = 0;
    parts.forEach(function (p) {
      var pr = rows.filter(function (r) { return r.part === p[0]; });
      if (!pr.length) return;
      h += '<tr class="pr"><td colspan="7">' + p[1] + '</td></tr>';
      pr.forEach(function (r) {
        n++;
        var players = r.d ? (r.d.players_n || r.d.players || "") : "";
        var eq = r.d ? (r.d.equipment || "") : "";
        h += '<tr><td class="c n">' + arb(n) + '</td><td>' + esc(r.name) +
          ((r.d && r.d.name_en && /[A-Za-z]/.test(String(r.d.name_en))) ? '<div class="n" style="font-size:8pt">' + esc(r.d.name_en) + '</div>' : '') + '</td>';
        h += '<td class="c">' + arb(r.m) + '</td><td class="c">' + arb(r.rpe) + (r.tag === "est" ? '*' : '') + '</td>';
        h += '<td class="c">' + arb(r.au) + '</td><td class="c">' + esc(players) + '</td><td>' + esc(eq) + '</td></tr>';
      });
    });
    h += '</tbody></table>';
    h += '<div class="tot"><div>إجمالي الوقت: <span>' + numWord(c.mins) + ' دقيقة</span></div><div>حمل الحصة: <span>' + numWord(c.au) + ' AU</span></div>';
    h += '<div>عدد التمارين: <span>' + numWord(c.rows.length) + '</span></div></div>';
    h += '<div class="notes"><b>ملاحظات المدرب:</b> ' + esc(doc.notes || "") + '</div>';
    h += '<div class="ft">حمل الحصة = شدة الإحساس بالمجهود (١–١٠) × الدقايق، والوحدة AU.</div>';
    h += '<div class="ft refs"><div>Foster C, Florhaug JA, Franklin J, et al. A new approach to monitoring exercise training. J Strength Cond Res. 2001;15(1):109–115.</div>';
    h += '<div>Impellizzeri FM, Rampinini E, Coutts AJ, et al. Use of RPE-based training load in soccer. Med Sci Sports Exerc. 2004;36(6):1042–1047.</div></div>';
    h += '<div class="ft">';
    if (c.est) h += '* شدة مقدّرة من نوع التمرين (مفيش رقم شدة مكتوب في بيانات التمرين)، فالحمل الكلي تقريبي. ';
    h += 'مِضمار · <span dir="ltr" style="direction:ltr;unicode-bidi:bidi-override">' + dmyAr(doc.date) + '</span></div>';
    h += '</div></body></html>';
    return h;
  }

  function printDoc(doc) {
    var html = sheetHTML(doc);
    var fr = document.createElement("iframe");
    fr.style.cssText = "position:fixed;left:-9999px;top:0;width:210mm;height:297mm;border:0";
    document.body.appendChild(fr);
    var d = fr.contentWindow.document;
    d.open(); d.write(html); d.close();
    setTimeout(function () {
      try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) {}
      setTimeout(function () { try { document.body.removeChild(fr); } catch (e) {} }, 60000);
    }, 350);
  }

  /* ---------- العرض ---------- */
  function root() {
    var el = document.getElementById("mdm-sheet-root");
    if (!el) {
      el = document.createElement("div");
      el.id = "mdm-sheet-root";
      document.body.appendChild(el);
    }
    return el;
  }
  var CSS = ''
    + '#mdm-sheet-root{position:fixed;inset:0;z-index:9990;background:#F4F1EA;color:#1B1F24;overflow-y:auto;'
    + 'direction:rtl;font-family:Vazirmatn,Cairo,system-ui,sans-serif;padding:0 0 90px}'
    + '#mdm-sheet-root *{box-sizing:border-box}'
    + '.sh-head{position:sticky;top:0;background:#F4F1EA;display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #DED6C4;z-index:2}'
    + '.sh-title{flex:1;font-size:17px;font-weight:800}'
    + '.sh-back{background:transparent;border:0;color:#F07827;font-size:13px;font-weight:700;padding:6px}'
    + '.sh-primary{background:#F07827;color:#fff;border:0;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:800;font-family:inherit}'
    + '.sh-ghost{background:transparent;color:#1B1F24;border:1px solid #DED6C4;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:700;font-family:inherit}'
    + '.sh-card{background:#EDE7D8;border:1px solid #DED6C4;border-radius:14px;margin:12px;padding:12px}'
    + '.sh-row2{display:flex;gap:8px}.sh-row2>*{flex:1}'
    + '.sh-f{display:block;margin-bottom:9px}.sh-f span{display:block;font-size:11px;color:#6B6658;margin-bottom:4px}'
    + '.sh-f input{width:100%;background:#F4F1EA;border:1px solid #DED6C4;border-radius:9px;padding:9px 10px;font-size:14px;font-family:inherit;color:#1B1F24}'
    + '.sh-sum{display:flex;gap:7px;margin:2px 12px 0}'
    + '.sh-s{flex:1;background:#EDE7D8;border:1px solid #DED6C4;border-radius:12px;padding:9px 6px;text-align:center}'
    + '.sh-s span{display:block;font-size:10px;color:#6B6658;margin-bottom:3px}'
    + '.sh-s b{display:block;font-size:19px;font-weight:800;color:#1B1F24;line-height:1.15;white-space:nowrap}'
    + '.sh-s i{display:block;font-size:9.5px;color:#F07827;font-style:normal;margin-top:2px}'
    + '.sh-sec{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:800;margin-bottom:9px}'
    + '.sh-muted{font-size:11px;color:#6B6658;font-weight:600}'
    + '.sh-empty{font-size:12.5px;color:#6B6658;line-height:1.9;padding:6px 2px}'
    + '.sh-list{display:flex;flex-direction:column;gap:7px}'
    + '.sh-item{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:11px;padding:8px}'
    + '.sh-num{width:22px;height:22px;border-radius:50%;background:#1B1F24;color:#F4F1EA;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:0 0 auto}'
    + '.sh-ibody{flex:1;min-width:0}.sh-iname{font-size:13.5px;font-weight:700;line-height:1.4}'
    + '.sh-imeta{font-size:10.5px;color:#6B6658;margin-top:2px}'
    + '.sh-est{background:#F07827;color:#fff;border-radius:5px;padding:0 4px;font-size:9px;font-weight:700}'
    + '.sh-min{width:52px;background:#EDE7D8;border:1px solid #DED6C4;border-radius:8px;padding:6px;text-align:center;font-size:13px;font-family:inherit;color:#1B1F24}'
    + '.sh-move{display:flex;gap:3px;flex-direction:column}'
    + '.sh-move button{background:#EDE7D8;border:1px solid #DED6C4;border-radius:6px;width:26px;height:19px;font-size:9px;color:#1B1F24;padding:0;line-height:1}'
    + '.sh-del{color:#B23A2B !important;font-size:11px !important}'
    + '.sh-warn{margin-top:10px;border-right:3px solid #F07827;padding:2px 10px}'
    + '.sh-wrow{font-size:11.5px;line-height:1.85;color:#1B1F24}'
    + '.sh-prow{display:flex;align-items:center;gap:9px;margin-bottom:7px;font-size:11.5px}'
    + '.sh-pn{width:44px;font-weight:700;flex:0 0 auto}.sh-pv{width:126px;color:#6B6658;text-align:left;white-space:nowrap;flex:0 0 auto;font-size:10px}'
    + '.sh-bar{flex:1;height:9px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:6px;overflow:hidden}'
    + '.sh-bar i{display:block;height:100%;background:#F07827}'
    + '.sh-src{font-size:10px;color:#6B6658;line-height:1.8;margin-top:9px;border-top:1px dashed #DED6C4;padding-top:7px}'
    + '.sh-search{width:100%;background:#F4F1EA;border:1px solid #DED6C4;border-radius:10px;padding:9px 11px;font-size:13.5px;font-family:inherit;margin-bottom:8px;color:#1B1F24}'
    + '.sh-chips{display:flex;gap:6px;margin-bottom:9px;flex-wrap:wrap}'
    + '.sh-chip{background:#F4F1EA;border:1px solid #DED6C4;color:#1B1F24;border-radius:20px;padding:5px 11px;font-size:11.5px;font-weight:700;font-family:inherit}'
    + '.sh-chip.on{background:#1B1F24;color:#F4F1EA;border-color:#1B1F24}'
    + '.sh-lib{display:flex;flex-direction:column;gap:5px;max-height:340px;overflow-y:auto}'
    + '.sh-lrow{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:10px;padding:8px 10px;text-align:right;font-family:inherit;color:#1B1F24}'
    + '.sh-lname{flex:1;font-size:12.5px;font-weight:700;line-height:1.4}'
    + '.sh-lmeta{font-size:10px;color:#6B6658}'
    + '.sh-plus{color:#F07827;font-size:17px;font-weight:800;line-height:1}'
    + '.sh-actions{position:fixed;bottom:0;right:0;left:0;display:flex;gap:8px;justify-content:space-between;background:#F4F1EA;border-top:1px solid #DED6C4;padding:10px 14px}'
    + '.sh-docrow{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:11px;padding:11px;text-align:right;font-family:inherit;color:#1B1F24;width:100%}'
    + '.sh-docrow>div{flex:1}';

  function render() {
    var el = root();
    if (!document.getElementById("mdm-sheet-css")) {
      var st = document.createElement("style");
      st.id = "mdm-sheet-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var focusQ = false;
    el.innerHTML = (mode === "list" || !S) ? listView() : buildView();
    if (focusQ) {
      var i2 = document.getElementById("sh-q");
      if (i2) { i2.focus(); try { i2.setSelectionRange(i2.value.length, i2.value.length); } catch (e) {} }
    }
    el.scrollTop = el.scrollTop;
  }

  /* ---------- الأكشنز ---------- */
  /* الصفر بيتكتب كلمة عشان مايبانش نقطة ترقيم */
  function numWord(n) {
    var v = Number(n) || 0;
    if (v === 0) return "صفر";
    return arb(v);
  }
  function dmyAr(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return "";
    var f = function (x) { return String(x).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); };
    return f(parseInt(p[2], 10)) + " / " + f(parseInt(p[1], 10)) + " / " + f(p[0]);
  }
  function isoFromDmy(txt) {
    var t = String(txt || "").replace(/[٠-٩]/g, function (c) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(c)); }).trim();
    var m = t.match(/^(\d{4})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{1,2})$/);
    if (m) return m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
    var m2 = t.match(/^(\d{1,2})\s*[\/\-.]\s*(\d{1,2})\s*[\/\-.]\s*(\d{2,4})$/);
    if (!m2) return "";
    var d = +m2[1], mo = +m2[2], y = +m2[3];
    if (y < 100) y += 2000;
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return "";
    return y + "-" + ("0" + mo).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  function act(a, v1, v2) {
    if (a === "q") { q = String(v1 || ""); render(); var i2 = document.getElementById("sh-q"); if (i2) { i2.focus(); try { i2.setSelectionRange(i2.value.length, i2.value.length); } catch (e) {} } return; }
    if (a === "part") { partFilter = v1; render(); return; }
    if (a === "list") { persist(); mode = "list"; render(); return; }
    if (a === "new") { S = newDoc(); mode = "build"; persist(); render(); return; }
    if (a === "open") { var d = findDoc(v1); if (d) { S = d; mode = "build"; render(); } return; }
    if (a === "save") { persist(); toast("اتحفظت"); return; }
    if (a === "del") {
      if (!confirm("تمسح الورقة دي؟")) return;
      var arr = docs().filter(function (x) { return x.id !== S.id; });
      saveDocs(arr); S = null; mode = "list"; render(); return;
    }
    if (!S) return;
    if (a === "f") {
      if (v1 === "date") {
        var _iso = isoFromDmy(v2);
        if (_iso) { S.date = _iso; persist(); render(); }
        return;
      }
      var val = v1 === "target" ? (C.num(v2) || 0) : v2;
      S[v1] = val; persist();
      if (v1 === "target") render();
      return;
    }
    if (a === "add") {
      var dr = C.drill(v1);
      if (!dr) return;
      var m = C.minutesOf(dr);
      S.items.push({ d: dr.id, m: m > 0 ? m : 10, n: "" });
      persist(); render(); return;
    }
    if (a === "m") { var i = +v1; if (S.items[i]) { S.items[i].m = C.num(v2) || 0; persist(); render(); } return; }
    if (a === "rm") { S.items.splice(+v1, 1); persist(); render(); return; }
    if (a === "up") { var k = +v1; if (k > 0) { var t = S.items[k]; S.items[k] = S.items[k - 1]; S.items[k - 1] = t; persist(); render(); } return; }
    if (a === "down") { var j = +v1; if (j < S.items.length - 1) { var u = S.items[j]; S.items[j] = S.items[j + 1]; S.items[j + 1] = u; persist(); render(); } return; }
  }

  function toast(m) {
    var L2 = window.MDM_LIB;
    if (L2 && L2.toast) { L2.toast(m); return; }
    var t = document.createElement("div");
    t.textContent = m;
    t.style.cssText = "position:fixed;bottom:86px;right:50%;transform:translateX(50%);background:#1B1F24;color:#F4F1EA;padding:9px 16px;border-radius:20px;font:700 13px Vazirmatn,Cairo,sans-serif;z-index:9995";
    document.body.appendChild(t);
    setTimeout(function () { try { t.remove(); } catch (e) {} }, 1600);
  }

  window.MDM_SHEET = {
    open: function (id) {
      if (id) { var d = findDoc(id); if (d) { S = d; mode = "build"; render(); return; } }
      var cur = L(KEY_CUR, "");
      S = (cur && findDoc(cur)) || null;
      mode = S ? "build" : "list";
      render();
    },
    close: function () { persist(); var el = document.getElementById("mdm-sheet-root"); if (el) el.innerHTML = ""; if (el) el.style.display = "none"; },
    act: act,
    print: function () {
      if (!S) return;
      var c0 = null; try { c0 = calc(); } catch (e0) { c0 = null; }
      if (!c0 || !c0.rows || !c0.rows.length) { toast("ضيف تمرين الأول، وبعدها اطبع الورقة."); return; }
      persist(); printDoc(S);
    },
    sheetHTML: sheetHTML,
    newDoc: newDoc,
    current: function () { return S; },
    docs: docs
  };
})();
