/* مِضمار — التفريغ (على مستوى الحصة الواحدة).
   نفس منطق حاسبة الحمل: إيه اللي اتشال من الحصة، وإيه اللي اتضاف،
   وأثر ده على حمل الحصة وحمل الأسبوع ونسبة الحمل الحاد/المزمن.
   بيعرّف window.MDM_DELOAD بس. بيحتاج tool-core.js قبله، وبيقرا ورق الحصص
   من نفس مخزن ورقة الحصة (mdm_sheet2_docs). */
(function () {
  var C = window.MDM_TOOLCORE;
  var KEY_ACT = "mdm_deload_actuals";   /* {docId:{done:{drillId:0|1}, m:{drillId:دقايق}, why:{drillId:سبب}, add:[{d,m}]}} */
  var KEY_CHR = "mdm_deload_chronic";   /* {weekIso: au} أسابيع سابقة كتبها المدرب أو جاية من حاسبة الحمل */

  var S = null;        /* {doc, act} */
  var mode = "list";
  var q = "";

  function L(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function W(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return C.esc(s); }
  function arb(n) { return C.arb(n); }
  function docs() { var a = L("mdm_sheet2_docs", []); return Array.isArray(a) ? a : []; }
  function findDoc(id) { var a = docs(), i; for (i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function actuals() { var o = L(KEY_ACT, {}); return (o && typeof o === "object") ? o : {}; }
  function actOf(docId) {
    var all = actuals();
    if (!all[docId]) all[docId] = { done: {}, m: {}, why: {}, add: [] };
    var a = all[docId];
    a.done = a.done || {}; a.m = a.m || {}; a.why = a.why || {}; a.add = a.add || [];
    return a;
  }
  function persist() { if (!S) return; var all = actuals(); all[S.doc.id] = S.act; W(KEY_ACT, all); }

  var REASONS = ["ضيق وقت", "عدد لاعبين أقل", "إصابة", "طقس", "ملعب مش متاح"];

  /* ---------- حساب ---------- */
  function sessionNums(doc, act) {
    var before = 0, after = 0, removed = [], added = [], est = 0, i;
    var items = (doc && doc.items) || [];
    for (i = 0; i < items.length; i++) {
      var it = items[i], d = C.drill(it.d);
      var pm = C.num(it.m) > 0 ? C.num(it.m) : C.minutesOf(d);
      var b = C.itemLoad(d, pm);
      before += b.au;
      if (b.tag === "est") est++;
      var done = act.done[it.d] === undefined ? 1 : act.done[it.d];
      var am = act.m[it.d] !== undefined ? C.num(act.m[it.d]) : pm;
      var aau = done ? Math.round(am * b.rpe) : 0;
      after += aau;
      if (!done || (done && am < pm)) {
        removed.push({ name: (d && (d.name_ar || d.name_en)) || it.d, lost: Math.round(b.au - aau), why: act.why[it.d] || (done ? "وقت أقل" : "اتشال") });
      }
    }
    for (i = 0; i < (act.add || []).length; i++) {
      var ai = act.add[i], ad = C.drill(ai.d);
      var amins = C.num(ai.m) > 0 ? C.num(ai.m) : C.minutesOf(ad);
      var ar = C.itemLoad(ad, amins);
      after += ar.au;
      added.push({ name: (ad && (ad.name_ar || ad.name_en)) || ai.d, gained: ar.au, mins: amins });
    }
    return {
      before: Math.round(before), after: Math.round(after),
      delta: Math.round(after - before),
      pct: before ? Math.round(((after - before) / before) * 100) : 0,
      removed: removed, added: added, est: est
    };
  }

  function weekNums(doc, act) {
    /* كل ورق نفس الأسبوع */
    var ws = C.weekStart(doc.date), we = C.addDays(ws, 6);
    var all = docs(), planned = 0, actual = 0, others = [], i;
    for (i = 0; i < all.length; i++) {
      var d = all[i];
      if (d.date < ws || d.date > we) continue;
      var a = (d.id === doc.id) ? act : actuals()[d.id];
      var p = 0, x = 0;
      ((d.items || [])).forEach(function (it) {
        var dr = C.drill(it.d), pm = C.num(it.m) > 0 ? C.num(it.m) : C.minutesOf(dr);
        var b = C.itemLoad(dr, pm);
        p += b.au;
        if (a && a.done && a.done[it.d] === 0) x += 0;
        else if (a && a.m && a.m[it.d] !== undefined) x += Math.round(C.num(a.m[it.d]) * b.rpe);
        else x += b.au;
      });
      if (a && a.add) a.add.forEach(function (ai) {
        var ad = C.drill(ai.d), am = C.num(ai.m) > 0 ? C.num(ai.m) : C.minutesOf(ad);
        x += C.itemLoad(ad, am).au;
      });
      planned += p; actual += x;
      if (d.id !== doc.id) others.push({ id: d.id, date: d.date, au: Math.round(x) });
    }
    /* الحمل المزمن: ٤ أسابيع سابقة */
    var chron = L(KEY_CHR, {}) || {};
    var prev = [], tot = 0, n = 0, k;
    for (k = 1; k <= 4; k++) {
      var w2 = C.addDays(ws, -7 * k);
      var v = chron[w2];
      if (v === undefined || v === null || v === "") {
        /* نجمع من الورق المحفوظ لنفس الأسبوع لو موجود */
        var sum = 0, found = false, j;
        for (j = 0; j < all.length; j++) {
          if (C.weekStart(all[j].date) !== w2) continue;
          found = true;
          ((all[j].items || [])).forEach(function (it) {
            var dr = C.drill(it.d), pm = C.num(it.m) > 0 ? C.num(it.m) : C.minutesOf(dr);
            sum += C.itemLoad(dr, pm).au;
          });
        }
        if (found) { prev.push({ w: w2, au: Math.round(sum), src: "ورق محفوظ" }); tot += sum; n++; }
        else prev.push({ w: w2, au: null, src: "ناقص" });
      } else {
        prev.push({ w: w2, au: Math.round(C.num(v)), src: "مكتوب" });
        tot += C.num(v); n++;
      }
    }
    var chronic = n ? tot / n : 0;
    var rBefore = C.acwr(planned, chronic), rAfter = C.acwr(actual, chronic);
    return { ws: ws, we: we, planned: Math.round(planned), actual: Math.round(actual), others: others,
      prev: prev, chronic: Math.round(chronic), weeks: n, rBefore: rBefore, rAfter: rAfter };
  }

  /* ---------- عرض ---------- */
  function listView() {
    var a = docs(), h = "";
    h += '<div class="dl-head"><button class="dl-back" onclick="MDM_DELOAD.close()">✕</button><div class="dl-title">التفريغ</div></div>';
    h += '<div class="dl-card"><div class="dl-intro">اختار الحصة اللي عايز تفريغها. الأداة بتوريك إيه اللي اتشال، إيه اللي اتضاف، وإيه اللي حصل لحمل الحصة وحمل الأسبوع.</div></div>';
    if (!a.length) {
      h += '<div class="dl-card"><div class="dl-empty">مفيش ورق حصص محفوظة. اعمل ورقة حصة الأول من أداة «ورقة الحصة»، وبعدين ارجع هنا تفردها.</div></div>';
      return h;
    }
    h += '<div class="dl-card"><div class="dl-sec">ورق الحصص</div><div class="dl-list">';
    a.forEach(function (d) {
      var n = (d.items || []).length;
      h += '<button class="dl-docrow" onclick="MDM_DELOAD.act(\'open\',\'' + d.id + '\')"><div><div class="dl-iname">' +
        esc(d.goal || "حصة بدون هدف مكتوب") + '</div><div class="dl-imeta">' + C.arDate(d.date) + ' · ' + arb(n) + ' تمرين</div></div><span class="dl-plus">›</span></button>';
    });
    h += '</div></div>';
    return h;
  }

  function rowHTML(it, d, act) {
    var pm = C.num(it.m) > 0 ? C.num(it.m) : C.minutesOf(d);
    var r = C.rpeOf(d);
    var done = act.done[it.d] === undefined ? 1 : act.done[it.d];
    var am = act.m[it.d] !== undefined ? act.m[it.d] : pm;
    var h = '<div class="dl-row' + (done ? "" : " off") + '">';
    h += '<button class="dl-tick' + (done ? " on" : "") + '" onclick="MDM_DELOAD.act(\'tog\',\'' + it.d + '\')">' + (done ? "✓" : "") + '</button>';
    h += '<div class="dl-rbody"><div class="dl-iname">' + esc((d && (d.name_ar || d.name_en)) || it.d) + '</div>';
    h += '<div class="dl-imeta">مخطط ' + arb(pm) + ' د · شدة ' + arb(r.v) + (r.tag === "est" ? '*' : '') + '</div></div>';
    h += '<input class="dl-min" inputmode="numeric" value="' + arb(done ? am : 0) + '" ' + (done ? "" : "disabled ") +
      'onchange="MDM_DELOAD.act(\'m\',\'' + it.d + '\',this.value)" title="الدقايق اللي اتعملت">';
    h += '</div>';
    if (!done) {
      h += '<div class="dl-why">' + REASONS.map(function (x) {
        return '<button class="dl-chip' + (act.why[it.d] === x ? " on" : "") + '" onclick="MDM_DELOAD.act(\'why\',\'' + it.d + '\',\'' + x + '\')">' + x + '</button>';
      }).join("") + '</div>';
    }
    return h;
  }

  function buildView() {
    var doc = S.doc, act = S.act;
    var sn = sessionNums(doc, act);
    var wk = weekNums(doc, act);
    var h = "";
    h += '<div class="dl-head"><button class="dl-back" onclick="MDM_DELOAD.act(\'list\')">→ كل الحصص</button><div class="dl-title">التفريغ</div></div>';

    h += '<div class="dl-card"><div class="dl-dochead"><div class="dl-iname">' + esc(doc.goal || "حصة") + '</div>';
    h += '<div class="dl-imeta">' + C.arDate(doc.date) + (doc.academy ? ' · ' + esc(doc.academy) : '') + '</div></div>';

    h += '<div class="dl-sec">اللي حصل في الحصة</div><div class="dl-list">';
    ((doc.items || [])).forEach(function (it) {
      var d = C.drill(it.d);
      h += rowHTML(it, d, act);
    });
    if (!(doc.items || []).length) h += '<div class="dl-empty">الورقة دي مفيهاش تمارين.</div>';
    h += '</div>';

    h += '<div class="dl-sec" style="margin-top:14px">اتضاف في اللحظة</div>';
    if ((act.add || []).length) {
      h += '<div class="dl-list">';
      act.add.forEach(function (ai, i) {
        var ad = C.drill(ai.d), am = C.num(ai.m) > 0 ? C.num(ai.m) : C.minutesOf(ad);
        var r = C.itemLoad(ad, am);
        h += '<div class="dl-row"><div class="dl-rbody"><div class="dl-iname">' + esc((ad && (ad.name_ar || ad.name_en)) || ai.d) +
          '</div><div class="dl-imeta">' + arb(am) + ' د · حمل ' + arb(r.au) + '</div></div>';
        h += '<button class="dl-del" onclick="MDM_DELOAD.act(\'rmadd\',' + i + ')">✕</button></div>';
      });
      h += '</div>';
    }
    h += '<input id="dl-q" class="dl-search" value="' + esc(q) + '" placeholder="دوّر على تمرين ضفته" oninput="MDM_DELOAD.act(\'q\',this.value)">';
    var all = C.drills(), qq = q.trim().toLowerCase(), shown = 0;
    h += '<div class="dl-lib">';
    for (var i = 0; i < all.length && shown < 12; i++) {
      var d = all[i];
      if (!d || !d.id) continue;
      if (qq) { var hay = [d.name_ar, d.name_en, d.topic].join(" ").toLowerCase(); if (hay.indexOf(qq) < 0) continue; }
      shown++;
      h += '<button class="dl-lrow" onclick="MDM_DELOAD.act(\'add\',\'' + d.id + '\')"><span class="dl-lname">' +
        esc(d.name_ar || d.name_en || d.id) + '</span><span class="dl-lmeta">' + (C.minutesOf(d) ? arb(C.minutesOf(d)) + ' د' : '') +
        '</span><span class="dl-plus">+</span></button>';
    }
    h += '</div></div>';

    /* أثر الحصة */
    h += '<div class="dl-card"><div class="dl-sec">أثر التفريغ على الحصة</div>';
    h += '<div class="dl-kpis">';
    h += '<div class="dl-kpi"><span>قبل</span><b>' + arb(sn.before) + '</b><i>AU</i></div>';
    h += '<div class="dl-kpi"><span>بعد</span><b>' + arb(sn.after) + '</b><i>AU</i></div>';
    h += '<div class="dl-kpi"><span>' + (sn.delta < 0 ? "نزل" : (sn.delta > 0 ? "زاد" : "زي المخطط")) + '</span><b class="' + (sn.delta < 0 ? "down" : (sn.delta > 0 ? "up" : "")) + '">' + arb(Math.abs(sn.delta)) + '</b><i>' + (sn.delta ? arb(Math.abs(sn.pct)) + ' في المية ' + (sn.delta < 0 ? "أقل" : "أكتر") : "AU") + '</i></div>';
    h += '</div>';
    if (sn.removed.length) {
      h += '<div class="dl-sub">اللي اتشال</div><div class="dl-lines">';
      sn.removed.forEach(function (x) {
        h += '<div class="dl-line"><span class="dl-dot">−</span><span class="dl-ltext">' + esc(x.name) + '</span><span class="dl-lval">' + arb(x.lost) + ' AU</span><span class="dl-lwhy">' + esc(x.why) + '</span></div>';
      });
      h += '</div>';
    }
    if (sn.added.length) {
      h += '<div class="dl-sub">اللي اتضاف</div><div class="dl-lines">';
      sn.added.forEach(function (x) {
        h += '<div class="dl-line"><span class="dl-dot add">+</span><span class="dl-ltext">' + esc(x.name) + '</span><span class="dl-lval">+' + arb(x.gained) + ' AU</span><span class="dl-lwhy">' + arb(x.mins) + ' د</span></div>';
      });
      h += '</div>';
    }
    if (!sn.removed.length && !sn.added.length) h += '<div class="dl-empty">مفيش تغيير. الحصة زي ما هي مخططة.</div>';
    h += '<div class="dl-note">' + esc(sn.delta < 0
      ? "الحصة نزلت حملها " + arb(Math.abs(sn.pct)) + " في المية عن المخطط. لو ده مش مقصود، الحمل الناقص بيفضل ناقص ومش بيتعوض لوحده."
      : (sn.delta > 0 ? "الحصة طلعت أعلى من المخطط بـ" + arb(sn.pct) + " في المية. الزيادة دي بتتحسب على الأسبوع كله، مش على الحصة لوحدها."
        : "الحصة طلعت زي المخطط بالظبط.")) + '</div>';
    h += '</div>';

    /* أثر الأسبوع */
    h += '<div class="dl-card"><div class="dl-sec">أثرها على حمل الأسبوع</div>';
    h += '<div class="dl-imeta" style="margin-bottom:8px">أسبوع ' + C.arDate(wk.ws) + ' إلى ' + C.arDate(wk.we) + ' · ' + arb(wk.others.length + 1) + ' حصة في الأسبوع</div>';
    h += '<div class="dl-kpis">';
    h += '<div class="dl-kpi"><span>الأسبوع مخطط</span><b>' + arb(wk.planned) + '</b><i>AU</i></div>';
    h += '<div class="dl-kpi"><span>الأسبوع بعد التفريغ</span><b>' + arb(wk.actual) + '</b><i>AU</i></div>';
    h += '<div class="dl-kpi"><span>متوسط ٤ أسابيع</span><b>' + (wk.weeks ? arb(wk.chronic) : "—") + '</b><i>' + (wk.weeks ? arb(wk.weeks) + ' أسبوع' : "ناقص") + '</i></div>';
    h += '</div>';
    h += '<div class="dl-ratio">';
    h += '<div class="dl-rrow"><span>نسبة الحمل قبل التفريغ</span><b>' + (wk.rBefore.ratio === null ? "—" : arb(wk.rBefore.ratio)) + '</b></div>';
    h += '<div class="dl-rrow"><span>نسبة الحمل بعد التفريغ</span><b>' + (wk.rAfter.ratio === null ? "—" : arb(wk.rAfter.ratio)) + '</b></div>';
    h += '</div>';
    h += '<div class="dl-alert">' + esc(C.acwrText(wk.rAfter.ratio, wk.rAfter.zone)) + '</div>';

    h += '<div class="dl-sub">الأسابيع اللي بنقارن بيها</div><div class="dl-lines">';
    wk.prev.forEach(function (p) {
      h += '<div class="dl-line"><span class="dl-ltext">أسبوع ' + C.arDate(p.w) + '</span>';
      h += '<input class="dl-min" inputmode="numeric" value="' + (p.au === null ? "" : arb(p.au)) + '" placeholder="—" onchange="MDM_DELOAD.act(\'chron\',\'' + p.w + '\',this.value)">';
      h += '<span class="dl-lwhy">' + p.src + '</span></div>';
    });
    h += '</div>';
    h += '<div class="dl-note">اكتب حمل أي أسبوع ناقص (بالـAU) وهيتحسب على طول. لما حاسبة الحمل تتوصل بالأداة، الأسابيع دي هتتلى لوحدها.</div>';
    h += '</div>';

    h += '<div class="dl-card dl-srcbox"><div class="dl-sec">المعادلات وحدودها</div>';
    h += '<div class="dl-src"><b>حمل الحصة:</b> ' + esc(C.SOURCES.srpe.ar) + ' <span class="dl-ref">' + esc(C.SOURCES.srpe.ref) + '</span></div>';
    h += '<div class="dl-src"><b>نسبة الحمل:</b> ' + esc(C.SOURCES.acwr.ar) + ' <span class="dl-ref">' + esc(C.SOURCES.acwr.ref) + '</span></div>';
    h += '<div class="dl-src"><b>حدود الأداة:</b> ' + esc(C.SOURCES.acwr_limit.ar) + ' ' + esc(C.SOURCES.acwr_limit.ref) + '</div>';
    h += '<div class="dl-src"><b>الشدة:</b> الشدة بتتقرا من بيانات التمرين؛ لو التمرين مالوش رقم شدة، بتتقدّر من نوعه وبتتعلم بنجمة' + (sn.est ? " (" + arb(sn.est) + " تمرين في الورقة دي)" : "") + '.</div>';
    h += '</div>';

    h += '<div class="dl-actions"><button class="dl-ghost" onclick="MDM_DELOAD.act(\'reset\')">رجّع الحصة زي المخطط</button><button class="dl-primary" onclick="MDM_DELOAD.act(\'save\')">حفظ</button></div>';
    return h;
  }

  var CSS = ''
    + '#mdm-deload-root{position:fixed;inset:0;z-index:9990;background:#F4F1EA;color:#1B1F24;overflow-y:auto;direction:rtl;'
    + 'font-family:Vazirmatn,Cairo,system-ui,sans-serif;padding:0 0 90px}'
    + '#mdm-deload-root *{box-sizing:border-box}'
    + '.dl-head{position:sticky;top:0;background:#F4F1EA;display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid #DED6C4;z-index:2}'
    + '.dl-title{flex:1;font-size:17px;font-weight:800}'
    + '.dl-back{background:transparent;border:0;color:#F07827;font-size:13px;font-weight:700;padding:6px}'
    + '.dl-card{background:#EDE7D8;border:1px solid #DED6C4;border-radius:14px;margin:12px;padding:12px}'
    + '.dl-intro{font-size:12.5px;line-height:1.9;color:#1B1F24}'
    + '.dl-empty{font-size:12.5px;color:#6B6658;line-height:1.9}'
    + '.dl-sec{font-size:13px;font-weight:800;margin-bottom:9px}'
    + '.dl-dochead{margin-bottom:12px}.dl-iname{font-size:14px;font-weight:700;line-height:1.4}'
    + '.dl-imeta{font-size:10.5px;color:#6B6658;margin-top:2px}'
    + '.dl-list{display:flex;flex-direction:column;gap:7px}'
    + '.dl-row{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:11px;padding:8px}'
    + '.dl-row.off{opacity:.72;border-style:dashed}'
    + '.dl-rbody{flex:1;min-width:0}'
    + '.dl-tick{width:26px;height:26px;border-radius:8px;border:1.5px solid #DED6C4;background:#EDE7D8;color:#F4F1EA;font-size:13px;font-weight:800;flex:0 0 auto;padding:0}'
    + '.dl-tick.on{background:#F07827;border-color:#F07827}'
    + '.dl-min{width:56px;background:#EDE7D8;border:1px solid #DED6C4;border-radius:8px;padding:6px;text-align:center;font-size:13px;font-family:inherit;color:#1B1F24}'
    + '.dl-why{display:flex;gap:5px;flex-wrap:wrap;padding:6px 4px 0 4px}'
    + '.dl-chip{background:#F4F1EA;border:1px solid #DED6C4;color:#1B1F24;border-radius:16px;padding:4px 9px;font-size:10.5px;font-weight:700;font-family:inherit}'
    + '.dl-chip.on{background:#1B1F24;color:#F4F1EA;border-color:#1B1F24}'
    + '.dl-del{background:transparent;border:1px solid #DED6C4;border-radius:8px;color:#B23A2B;width:28px;height:26px;font-size:11px;padding:0}'
    + '.dl-search{width:100%;background:#F4F1EA;border:1px solid #DED6C4;border-radius:10px;padding:8px 11px;font-size:13px;font-family:inherit;margin:10px 0 8px;color:#1B1F24}'
    + '.dl-lib{display:flex;flex-direction:column;gap:5px;max-height:230px;overflow-y:auto}'
    + '.dl-lrow{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:10px;padding:7px 10px;text-align:right;font-family:inherit;color:#1B1F24}'
    + '.dl-lname{flex:1;font-size:12px;font-weight:700}.dl-lmeta{font-size:10px;color:#6B6658}'
    + '.dl-plus{color:#F07827;font-size:17px;font-weight:800;line-height:1}'
    + '.dl-kpis{display:flex;gap:7px;margin-bottom:11px}'
    + '.dl-kpi{flex:1;background:#F4F1EA;border:1px solid #DED6C4;border-radius:11px;padding:9px;text-align:center}'
    + '.dl-kpi span{display:block;font-size:10px;color:#6B6658;margin-bottom:3px}'
    + '.dl-kpi b{display:block;font-size:19px;font-weight:800;line-height:1.2}'
    + '.dl-kpi b.down{color:#1B1F24}.dl-kpi b.up{color:#B23A2B}'
    + '.dl-kpi i{display:block;font-size:9.5px;color:#6B6658;font-style:normal;margin-top:2px}'
    + '.dl-sub{font-size:11.5px;font-weight:800;color:#F07827;margin:10px 0 6px}'
    + '.dl-lines{display:flex;flex-direction:column;gap:5px}'
    + '.dl-line{display:flex;align-items:center;gap:7px;font-size:11.5px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:9px;padding:7px 9px}'
    + '.dl-dot{width:18px;height:18px;border-radius:50%;background:#1B1F24;color:#F4F1EA;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:0 0 auto}'
    + '.dl-dot.add{background:#F07827}'
    + '.dl-ltext{flex:1;font-weight:700}.dl-lval{font-weight:800;color:#F07827}.dl-lwhy{font-size:10px;color:#6B6658}'
    + '.dl-note{font-size:11px;line-height:1.85;color:#1B1F24;border-right:3px solid #F07827;padding:2px 9px;margin-top:9px}'
    + '.dl-ratio{display:flex;flex-direction:column;gap:4px;margin-bottom:9px}'
    + '.dl-rrow{display:flex;justify-content:space-between;font-size:11.5px;color:#6B6658;background:#F4F1EA;border:1px solid #DED6C4;border-radius:8px;padding:7px 10px}'
    + '.dl-rrow b{color:#1B1F24;font-size:13px}'
    + '.dl-alert{background:#1B1F24;color:#F4F1EA;border-radius:10px;padding:10px 12px;font-size:11.5px;line-height:1.9}'
    + '.dl-srcbox .dl-src{font-size:10.5px;line-height:1.8;color:#1B1F24;margin-bottom:7px}'
    + '.dl-ref{display:block;color:#6B6658;font-size:9.5px;margin-top:3px;direction:ltr;text-align:left;line-height:1.5}'
    + '.dl-actions{position:fixed;bottom:0;right:0;left:0;display:flex;gap:8px;justify-content:space-between;background:#F4F1EA;border-top:1px solid #DED6C4;padding:10px 14px}'
    + '.dl-primary{background:#F07827;color:#fff;border:0;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:800;font-family:inherit}'
    + '.dl-ghost{background:transparent;color:#1B1F24;border:1px solid #DED6C4;border-radius:10px;padding:9px 14px;font-size:13px;font-weight:700;font-family:inherit}'
    + '.dl-docrow{display:flex;align-items:center;gap:8px;background:#F4F1EA;border:1px solid #DED6C4;border-radius:11px;padding:11px;text-align:right;font-family:inherit;color:#1B1F24;width:100%}'
    + '.dl-docrow>div{flex:1}';

  function root() {
    var el = document.getElementById("mdm-deload-root");
    if (!el) { el = document.createElement("div"); el.id = "mdm-deload-root"; document.body.appendChild(el); }
    return el;
  }
  function render() {
    var el = root();
    if (!document.getElementById("mdm-deload-css")) {
      var st = document.createElement("style"); st.id = "mdm-deload-css"; st.textContent = CSS; document.head.appendChild(st);
    }
    el.style.display = "block";
    el.innerHTML = (mode === "list" || !S) ? listView() : buildView();
  }
  function toast(m) {
    var L2 = window.MDM_LIB;
    if (L2 && L2.toast) { L2.toast(m); return; }
    var t = document.createElement("div"); t.textContent = m;
    t.style.cssText = "position:fixed;bottom:86px;right:50%;transform:translateX(50%);background:#1B1F24;color:#F4F1EA;padding:9px 16px;border-radius:20px;font:700 13px Vazirmatn,Cairo,sans-serif;z-index:9995";
    document.body.appendChild(t); setTimeout(function () { try { t.remove(); } catch (e) {} }, 1600);
  }

  function act(a, v1, v2) {
    if (a === "q") { q = String(v1 || ""); render(); var i2 = document.getElementById("dl-q"); if (i2) { i2.focus(); try { i2.setSelectionRange(i2.value.length, i2.value.length); } catch (e) {} } return; }
    if (a === "list") { persist(); mode = "list"; render(); return; }
    if (a === "open") {
      var d = findDoc(v1); if (!d) return;
      S = { doc: d, act: actOf(d.id) }; mode = "build"; render(); return;
    }
    if (!S) return;
    var A = S.act;
    if (a === "tog") { A.done[v1] = A.done[v1] === 0 ? 1 : 0; if (A.done[v1] === 0 && A.m[v1] === undefined) A.m[v1] = 0; persist(); render(); return; }
    if (a === "m") { A.m[v1] = C.num(v2) || 0; persist(); render(); return; }
    if (a === "why") { A.why[v1] = v2; persist(); render(); return; }
    if (a === "add") { A.add.push({ d: v1, m: C.minutesOf(C.drill(v1)) || 10 }); persist(); render(); return; }
    if (a === "rmadd") { A.add.splice(+v1, 1); persist(); render(); return; }
    if (a === "chron") {
      var ch = L(KEY_CHR, {}) || {}; ch[v1] = C.num(v2) || ""; W(KEY_CHR, ch); render(); return;
    }
    if (a === "reset") {
      if (!confirm("ترجّع الحصة زي المخطط؟")) return;
      var all = actuals(); delete all[S.doc.id]; W(KEY_ACT, all); S.act = actOf(S.doc.id); render(); return;
    }
    if (a === "save") { persist(); toast("اتحفظ"); return; }
  }

  window.MDM_DELOAD = {
    open: function (docId) {
      if (docId) { var d = findDoc(docId); if (d) { S = { doc: d, act: actOf(d.id) }; mode = "build"; render(); return; } }
      mode = "list"; render();
    },
    close: function () { persist(); var el = document.getElementById("mdm-deload-root"); if (el) { el.innerHTML = ""; el.style.display = "none"; } },
    act: act,
    /* الباني بيوصّل دي بحاسبة الحمل: مصفوفة [{week:"2026-12-01", au:2400}] */
    setWeekLoads: function (arr) {
      var ch = L(KEY_CHR, {}) || {};
      (arr || []).forEach(function (x) { if (x && x.week) ch[C.weekStart(x.week)] = C.num(x.au) || ""; });
      W(KEY_CHR, ch); render();
    },
    summary: function (docId) {
      var d = findDoc(docId); if (!d) return null;
      var a = actOf(docId);
      return { session: sessionNums(d, a), week: weekNums(d, a) };
    }
  };
})();
