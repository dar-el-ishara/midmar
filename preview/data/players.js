/* مِضمار — مركز اللاعبين (المرحلة أ) — تخزين محلي IndexedDB، من غير سيرفر */
(function () {
  var DB = "midmar_players", VER = 1, _db = null;
  var ARD = "٠١٢٣٤٥٦٧٨٩٠";
  var MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  function ar(v) {
    return String(v === undefined || v === null ? "" : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }).replace(/([٠-٩])\.([٠-٩])/g, "$1٫$2");
  }
  /* أي رقم في جملة عربية بيتعرض معزول الاتجاه وإلا بيتقلب */
  function num(v) { return '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">\u200E' + ar(v) + '\u200E' + "</span>"; }
  function dateAr(iso) {
    if (!iso) return "";
    var p = String(iso).split("-");
    if (p.length < 3) return esc(iso);
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return esc(iso);
    return num(d) + " " + MONTHS[m - 1] + " " + num(y);
  }
  function esc(s) { return String(s === undefined || s === null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function today() { var d = new Date(), m = d.getMonth() + 1, dd = d.getDate(); return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (dd < 10 ? "0" + dd : dd); }
  function uid(p) { return (p || "p") + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var SEL = 'style="width:100%;padding:11px 12px;border-radius:12px;border:1px solid #C98B3E;background:#1F1D1B;color:#F5EFE6;font-family:inherit;font-size:15px"';

  function open() {
    return new Promise(function (res, rej) {
      if (_db) return res(_db);
      if (!window.indexedDB) return rej(new Error("المتصفح مش بيدعم التخزين المحلي"));
      var r = indexedDB.open(DB, VER);
      r.onupgradeneeded = function (e) {
        var d = e.target.result;
        if (!d.objectStoreNames.contains("players")) d.createObjectStore("players", { keyPath: "id" });
        if (!d.objectStoreNames.contains("meta")) d.createObjectStore("meta", { keyPath: "k" });
      };
      r.onsuccess = function () { _db = r.result; res(_db); };
      r.onerror = function () { rej(r.error); };
    });
  }
  function store(mode) { return open().then(function (d) { return d.transaction("players", mode).objectStore("players"); }); }
  function getAll() {
    return store("readonly").then(function (s) {
      return new Promise(function (res, rej) { var q = s.getAll(); q.onsuccess = function () { res(q.result || []); }; q.onerror = function () { rej(q.error); }; });
    });
  }
  function getOne(id) {
    return store("readonly").then(function (s) {
      return new Promise(function (res, rej) { var q = s.get(id); q.onsuccess = function () { res(q.result || null); }; q.onerror = function () { rej(q.error); }; });
    });
  }
  /* قاعدة: ممنوع تسجيل قياس أو ملاحظة أو دورة بتاريخ بعد النهاردة — التحقق هنا في الكود مش في الواجهة بس */
  function isFutureDate(v) {
    if (!v) return false;
    var m = String(v).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return false;
    return m[0] > today();
  }
  function futureField(p) {
    var bad = [];
    (p.tests || []).forEach(function (t) { if (isFutureDate(t.date)) bad.push("قياس"); });
    (p.notes || []).forEach(function (n) { if (isFutureDate(n.date)) bad.push("ملاحظة"); });
    (p.cycles || []).forEach(function (c) { if (isFutureDate(c.start_date || c.date)) bad.push("دورة"); });
    if (isFutureDate(p.joined_at)) bad.push("تاريخ الانضمام");
    return bad;
  }
  function put(p) {
    var bad = futureField(p);
    if (bad.length) {
      return Promise.reject(new Error("التاريخ مينفعش يكون بعد النهاردة: " + bad.join(" · ")));
    }
    p.updated_at = new Date().toISOString();
    return store("readwrite").then(function (s) {
      return new Promise(function (res, rej) { var q = s.put(p); q.onsuccess = function () { res(p); }; q.onerror = function () { rej(q.error); }; });
    });
  }
  function remove(id) {
    return store("readwrite").then(function (s) {
      return new Promise(function (res, rej) { var q = s.delete(id); q.onsuccess = function () { res(true); }; q.onerror = function () { rej(q.error); }; });
    });
  }

  function ageBand(year) {
    var y = parseInt(year, 10);
    if (!y) return "";
    var a = new Date().getFullYear() - y;
    var u = Math.ceil(a / 2) * 2;
    if (u < 6) u = 6; if (u > 18) u = 18;
    return "U" + u;
  }
  function ageNow(year) {
    var y = parseInt(year, 10);
    if (!y) return "";
    var a = new Date().getFullYear() - y;
    return '<span id="pl-age" data-age="' + a + '">' + num(a) + " سنة</span>";
  }

  /* ستايل Body OS: برتقالي · رمادي · أحمر خفيف — مفيش أخضر */
  function statusChip(s) {
    var c = s === "مصاب" ? "#B4442E" : s === "متوقف" ? "#6F665C" : "#E0762F";
    return '<span style="display:inline-block !important;font-size:14px;font-weight:700 !important;color:#fff !important;background:' + c + ' !important;border-radius:999px;padding:1px 10px !important">' + esc(s || "نشط") + "</span>";
  }

  /* ---------- قايمة اللاعبين ---------- */
  /* ---------- النوم: سؤالين بضغطتين بعد كل حصة ---------- */
  function weekKey(iso) {
    var t = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!t) return "";
    var d = new Date(+t[1], +t[2] - 1, +t[3]);
    var day = (d.getDay() + 6) % 7;           /* الاثنين أول الأسبوع */
    d.setDate(d.getDate() - day);
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function sleepLowWeeks(p) {
    var by = {};
    (p.sleep || []).forEach(function (x) {
      if (!x || x.hours !== "lt7") return;
      var k = weekKey(x.date);
      if (k) by[k] = (by[k] || 0) + 1;
    });
    return Object.keys(by).filter(function (k) { return by[k] >= 2; });
  }
  function sleepLow(p) { return sleepLowWeeks(p).length > 0; }
  function todaySleep(p) {
    var d = today(), out = null;
    (p.sleep || []).forEach(function (x) { if (x && x.date === d) out = x; });
    return out || {};
  }
  function sleepSet(id, field, value) {
    getOne(id).then(function (p) {
      if (!p) return;
      p.sleep = p.sleep || [];
      var d = today(), cur = null;
      p.sleep.forEach(function (x) { if (x && x.date === d) cur = x; });
      if (!cur) { cur = { date: d }; p.sleep.push(cur); }
      if (field === "hours") cur.hours = value; else cur.tired = (value === "yes");
      return put(p).then(function () { fillProfile(id); });
    }).catch(function (e) {
      var box = document.getElementById("pl-file");
      if (box) box.insertAdjacentHTML("afterbegin", '<div class="card"><div class="muted">مش قادر أسجّل: ' + esc(e && e.message) + "</div></div>");
    });
  }
  function sleepCard(p) {
    var cur = todaySleep(p), low = sleepLow(p);
    var chip = function (lab, on, cmd) {
      return '<button class="plchip' + (on ? " on" : "") + '" onclick="' + cmd + '">' + lab + "</button>";
    };
    var h = '<div class="card">' +
      '<div class="ttl" style="font-family:var(--fh);font-weight:700;margin-bottom:6px">النوم بعد آخر حصة</div>' +
      '<div class="muted" style="line-height:1.9;margin-bottom:10px">سؤالين بضغطتين، والسجل على الجهاز بس.</div>' +
      '<div class="muted" style="margin:8px 0 6px">نام كام ساعة امبارح؟</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      chip("أقل من ٧", cur.hours === "lt7", "MDM_PLAYERS.sleepSet('" + p.id + "','hours','lt7')") +
      chip("٧ إلى ٨", cur.hours === "7to8", "MDM_PLAYERS.sleepSet('" + p.id + "','hours','7to8')") +
      chip("٩ وأكتر", cur.hours === "9plus", "MDM_PLAYERS.sleepSet('" + p.id + "','hours','9plus')") +
      "</div>" +
      '<div class="muted" style="margin:14px 0 6px">بيشتكي من تعب؟</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
      chip("أيوه", cur.tired === true, "MDM_PLAYERS.sleepSet('" + p.id + "','tired','yes')") +
      chip("لأ", cur.tired === false, "MDM_PLAYERS.sleepSet('" + p.id + "','tired','no')") +
      "</div>";
    if (low) {
      h += '<div style="margin-top:14px;display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<span style="background:#6F665C;color:#F3ECE1;font-size:12px;font-weight:700;border-radius:999px;padding:1px 8px">نوم قليل</span>' +
        '<span class="muted">اتسجل «أقل من ٧» مرتين في نفس الأسبوع.</span></div>' +
        '<button class="btn ghost" style="margin-top:10px" onclick="MDM.openSciLes(\'strength\',\'sl1\')">راجع الدرس</button>';
    }
    return h + "</div>";
  }

  function listView() {
    var h = '<button class="back" onclick="MDM.back()">رجوع</button><h1>اللاعبين</h1>';
    h += '<div class="card" style="padding:12px"><div class="muted" style="line-height:1.9;margin-bottom:10px">كل لاعب عنده سجل على الجهاز: القياسات والاختبارات والحضور والماتشات. البيانات مش بتطلع من الموبايل.</div>' +
      '<button class="btn wide" onclick="MDM_PLAYERS.openAdd()">لاعب جديد</button></div>';
    /* مدخل الموسوعة ظاهر هنا بدل ما يكون مستخبي تحت «المزيد» */
    h += '<div class="row" onclick="MDM_DBUI.openSec(\'players\')" style="margin:8px 0 12px">' +
      '<div><div class="ttl">الموسوعة</div><div class="sub">لاعيبة وأندية ومدربين ومنتخبات، كل واحد ببطاقته</div></div>' +
      '<span class="chev">‹</span></div>';
    h += '<div id="pl-list"><div class="card"><div class="muted">بيفتح…</div></div></div>';
    setTimeout(fillList, 0);
    return h;
  }
  function fillList() {
    var box = document.getElementById("pl-list");
    if (!box) return;
    getAll().then(function (rows) {
      rows.sort(function (a, b) { return String(a.name || "").localeCompare(String(b.name || ""), "ar"); });
      if (!rows.length) {
        box.innerHTML = '<div class="card" style="text-align:center;padding:24px 16px"><div style="font-family:var(--fh);font-size:16px;margin-bottom:6px">لسه مفيش لاعبين</div>' +
          '<div class="muted" style="line-height:1.9;margin-bottom:12px">ابدأ بضغطة على «لاعب جديد» وسجّل الاسم وسنة الميلاد والمركز.</div>' +
          '<button class="btn" onclick="MDM_PLAYERS.openAdd()">لاعب جديد</button></div>';
        return;
      }
      box.innerHTML = rows.map(function (p) {
        var last = (p.measurements || []).slice(-1)[0];
        var lastTxt = last ? ("آخر قياس " + num(last.height_cm) + " سم") : "";
        return '<div class="row" onclick="MDM_PLAYERS.openProfile(\'' + p.id + '\')"><div><div class="ttl">' + esc(p.name) +
          '</div><div class="sub">' + [num(p.birth_year), esc(p.age_band || ""), esc(p.position || ""), lastTxt].filter(Boolean).join(" · ") +
          '</div></div><span style="display:flex;align-items:center;gap:8px">' +
          (sleepLow(p) ? '<span style="background:#6F665C;color:#F3ECE1;font-size:12px;font-weight:700;border-radius:999px;padding:1px 8px">نوم قليل</span>' : "") +
          statusChip(p.status) + "‹</span></div>";
      }).join("");
    }).catch(function (e) {
      box.innerHTML = '<div class="card"><div class="muted">مش قادر أفتح قاعدة البيانات: ' + esc(e && e.message) + "</div></div>";
    });
  }

  /* ---------- إضافة لاعب ---------- */
  var POS = ["حارس", "قلب دفاع", "ظهير", "وسط مدافع", "وسط", "صانع ألعاب", "جناح", "مهاجم"];
  function opt(v, lab) { return '<option value="' + esc(v) + '">' + (lab || esc(v)) + "</option>"; }
  function datePickers(prefix, iso) {
    var p = String(iso || today()).split("-"), y = +p[0], m = +p[1], d = +p[2];
    var days = "", i;
    for (i = 1; i <= 31; i++) days += '<option value="' + i + '"' + (i === d ? " selected" : "") + ">" + ar(i) + "</option>";
    var months = "";
    for (i = 1; i <= 12; i++) months += '<option value="' + i + '"' + (i === m ? " selected" : "") + ">" + MONTHS[i - 1] + "</option>";
    var years = "";
    for (i = 0; i <= 12; i++) years += '<option value="' + (y - i) + '"' + (i === 0 ? " selected" : "") + ">" + ar(y - i) + "</option>";
    return '<div style="display:flex;gap:8px">' +
      '<select id="' + prefix + '-d" ' + SEL + ">" + days + "</select>" +
      '<select id="' + prefix + '-m" ' + SEL + ">" + months + "</select>" +
      '<select id="' + prefix + '-y" ' + SEL + ">" + years + "</select></div>";
  }
  function addView() {
    var years = [], y = new Date().getFullYear();
    for (var i = 0; i <= 20; i++) years.push(y - 5 - i);
    var h = '<button class="back" onclick="MDM.back()">رجوع</button><h1>لاعب جديد</h1>';
    h += '<div class="card"><div id="pl-err" class="statusline bad" style="display:none;margin-bottom:10px"></div>';
    h += field("الاسم", '<input id="pl-name" type="text" placeholder="اسم اللاعب" style="width:100%;padding:11px 12px;border-radius:12px;border:1px solid #C98B3E;background:#1F1D1B;color:#F5EFE6;font-family:inherit;font-size:15px">');
    h += field("سنة الميلاد", '<select id="pl-year" ' + SEL + '><option value="">اختار</option>' + years.map(function (v) { return opt(v, ar(v)); }).join("") + "</select>");
    h += field("المركز", '<select id="pl-pos" ' + SEL + '><option value="">اختار</option>' + POS.map(function (v) { return opt(v); }).join("") + "</select>");
    h += field("القدم", '<select id="pl-foot" ' + SEL + '><option value="">اختار</option>' + opt("يمين") + opt("شمال") + opt("الاتنين") + "</select>");
    h += field("تاريخ الانضمام", datePickers("pl-join", today()));
    h += field("موافقة ولي الأمر", '<select id="pl-guard" ' + SEL + '><option value="">اختار</option><option value="1">نعم</option><option value="0">لا</option></select>');
    h += field("رقم القميص (اختياري)", '<input id="pl-jersey" type="text" inputmode="numeric" dir="ltr" style="width:100%;padding:11px 12px;border-radius:12px;border:1px solid #C98B3E;background:#1F1D1B;color:#F5EFE6;font-family:inherit;font-size:15px">');
    h += '<button class="btn wide" style="margin-top:6px" onclick="MDM_PLAYERS.saveNew()">حفظ</button></div>';
    return h;
  }
  function field(lab, inner) {
    return '<div style="margin-bottom:12px"><div class="muted" style="margin-bottom:5px;font-weight:600">' + lab + "</div>" + inner + "</div>";
  }
  function saveNew() {
    var g = function (id) { var e = document.getElementById(id); return e ? String(e.value || "").trim() : ""; };
    var miss = [];
    if (!g("pl-name")) miss.push(["pl-name", "الاسم"]);
    if (!g("pl-year")) miss.push(["pl-year", "سنة الميلاد"]);
    if (!g("pl-pos")) miss.push(["pl-pos", "المركز"]);
    if (!g("pl-foot")) miss.push(["pl-foot", "القدم"]);
    if (g("pl-guard") === "") miss.push(["pl-guard", "موافقة ولي الأمر"]);
    var err = document.getElementById("pl-err");
    if (miss.length) {
      if (err) { err.style.display = "block"; err.textContent = "ناقص: " + miss.map(function (x) { return x[1]; }).join(" · "); }
      var el = document.getElementById(miss[0][0]); if (el && el.focus) el.focus();
      return;
    }
    var jd = g("pl-join-d"), jm = g("pl-join-m"), jy = g("pl-join-y");
    var joined = jy + "-" + (jm.length < 2 ? "0" + jm : jm) + "-" + (jd.length < 2 ? "0" + jd : jd);
    var p = {
      id: uid("p"), name: g("pl-name"), birth_year: parseInt(g("pl-year"), 10), age_band: ageBand(g("pl-year")),
      position: g("pl-pos"), foot: g("pl-foot"), jersey_no: g("pl-jersey") ? parseInt(g("pl-jersey"), 10) : "",
      joined_at: joined, status: "نشط", guardian_ok: g("pl-guard") === "1",
      created_at: new Date().toISOString(), updated_at: new Date().toISOString(),
      measurements: [], tests: [], attendance: [], matches: [], notes: []
    };
    put(p).then(function () { MDM_PLAYERS.openProfile(p.id); }).catch(function (e) {
      if (err) { err.style.display = "block"; err.textContent = "مش قادر أحفظ: " + (e && e.message ? e.message : ""); }
    });
  }

  /* ---------- ملف اللاعب ---------- */
  /* ---------- تسجيل قياس / اختبار / حضور / ملاحظة / هدف ---------- */
  function inp(id, label, type) {
    return '<div style="margin:6px 0"><div class="muted" style="font-size:13px;margin-bottom:4px">' + label + '</div>' +
      '<input id="' + id + '" type="' + type + '" style="width:100%;box-sizing:border-box;padding:9px;border-radius:10px;border:1px solid var(--line);font-family:inherit;font-size:15px;background:#fff;color:#1B1F24"></div>';
  }
  function addCard(p) {
    var K = [["measure", "قياس"], ["test", "اختبار"], ["att", "حضور"], ["note", "ملاحظة"], ["goal", "هدف"]];
    return '<div class="card"><div style="font-family:var(--fh);font-size:16px;margin-bottom:8px">سجّل جديد</div>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' + K.map(function (k) {
        return '<button class="plchip" onclick="MDM_PLAYERS.addOpen(\'' + esc(p.id) + '\',\'' + k[0] + '\')">' + k[1] + '</button>';
      }).join('') + '</div><div id="pl-add" style="margin-top:10px"></div></div>';
  }
  function addOpen(pid, kind) {
    var box = document.getElementById("pl-add");
    if (!box) return;
    var f = "";
    if (kind === "measure") f = inp("pl-h", "الطول (سم)", "number") + inp("pl-w", "الوزن (كجم)", "number");
    else if (kind === "test") f = inp("pl-tn", "اسم الاختبار", "text") + inp("pl-tv", "النتيجة", "number") + inp("pl-tu", "الوحدة", "text");
    else if (kind === "att") f = '<div class="muted" style="margin:6px 0">حضور في تاريخ</div>';
    else f = inp("pl-tx", kind === "goal" ? "الهدف" : "الملاحظة", "text");
    f += inp("pl-d", "التاريخ", "date");
    box.innerHTML = f + '<button class="btn wide" style="margin-top:8px" onclick="MDM_PLAYERS.addSave(\'' + pid + '\',\'' + kind + '\')">حفظ</button>';
    var d = document.getElementById("pl-d");
    if (d && !d.value) { try { d.value = new Date().toISOString().slice(0, 10); } catch (e) {} }
  }
  function val(id) { var e = document.getElementById(id); return e ? String(e.value || "").trim() : ""; }
  function addSave(pid, kind) {
    return getOne(pid).then(function (p) {
      if (!p) return;
      var date = val("pl-d") || "";
      if (kind === "measure") {
        var hh = val("pl-h"), ww = val("pl-w");
        if (!hh && !ww) { try { toast("اكتب الطول أو الوزن"); } catch (e) {} return; }
        p.measurements = (p.measurements || []).concat([{ height_cm: hh, weight_kg: ww, date: date }]);
      } else if (kind === "test") {
        var tn = val("pl-tn"), tv = val("pl-tv");
        if (!tn) { try { toast("اكتب اسم الاختبار"); } catch (e) {} return; }
        p.tests = (p.tests || []).concat([{ test_name: tn, raw: tv, unit: val("pl-tu"), date: date }]);
      } else if (kind === "att") {
        p.attendance = (p.attendance || []).concat([{ date: date, present: true }]);
      } else if (kind === "note") {
        var tx = val("pl-tx");
        if (!tx) { try { toast("اكتب الملاحظة"); } catch (e) {} return; }
        p.notes = (p.notes || []).concat([{ text: tx, date: date }]);
      } else if (kind === "goal") {
        var gx = val("pl-tx");
        if (!gx) { try { toast("اكتب الهدف"); } catch (e) {} return; }
        p.goals = (p.goals || []).concat([{ text: gx, date: date }]);
      }
      p.updated_at = new Date().toISOString();
      return put(p).then(function () {
        fillProfile(pid);
      });
    }).catch(function () { try { toast("مش قادر أحفظ"); } catch (e) {} });
  }

  function profileView(id) {
    var h = '<button class="back" onclick="MDM.back()">رجوع</button><div id="pl-file"><div class="card"><div class="muted">بيفتح…</div></div></div>';
    setTimeout(function () { fillProfile(id); }, 0);
    return h;
  }
  function fillProfile(id) {
    var box = document.getElementById("pl-file");
    if (!box) return;
    getOne(id).then(function (p) {
      if (!p) { box.innerHTML = '<div class="card"><div class="muted">اللاعب مش موجود.</div></div>'; return; }
      var m = (p.measurements || []).slice(-1)[0];
      var h = '<h1 style="margin-bottom:4px">' + esc(p.name) + "</h1>";
      h += '<div class="muted" style="margin-bottom:12px">' + [num(p.birth_year), '<span id="pl-band" data-band="' + esc(p.age_band || "") + '">' + esc(p.age_band || "") + "</span>", esc(p.position || ""), "قدم " + esc(p.foot || "")].filter(Boolean).join(" · ") + "</div>";
      h += '<div class="card">' + kv("السن", ageNow(p.birth_year)) + kv("الحالة", statusChip(p.status)) +
        kv("انضم في", dateAr(p.joined_at)) + (p.jersey_no ? kv("رقم القميص", num(p.jersey_no)) : "") +
        kv("موافقة ولي الأمر", p.guardian_ok ? "موجودة" : "لسه") + "</div>";
      var stats = kv("آخر قياس", m ? (num(m.height_cm) + " سم · " + num(m.weight_kg) + " كجم · " + dateAr(m.date)) : "") +
        kv("القياسات", (p.measurements || []).length ? num((p.measurements || []).length) : "") +
        kv("الاختبارات", (p.tests || []).length ? num((p.tests || []).length) : "") +
        kv("الحضور", (p.attendance || []).length ? num((p.attendance || []).length) : "") +
        kv("الماتشات", (p.matches || []).length ? num((p.matches || []).length) : "");
      if (stats) h += '<div class="card">' + stats + "</div>";
      h += addCard(p);
      h += sleepCard(p);
      h += logBlock(p);
      h += '<div class="card"><div class="muted" style="line-height:1.9">التصدير والاستيراد جايين في نفس المرحلة. دلوقتي السجل محفوظ على الجهاز وبيفتح تاني بعد ما تقفل التطبيق.</div></div>';
      box.innerHTML = h;
    }).catch(function (e) {
      box.innerHTML = '<div class="card"><div class="muted">مش قادر أفتح الملف: ' + esc(e && e.message) + "</div></div>";
    });
  }
  /* ---------- السجل: سجل زمني واحد لكل لاعب ---------- */
  var LOGF = "all";
  var FOCUS_AR = { legs_power: "قوة الرجلين", speed_control: "التحكم في السرعة", pass_accuracy: "دقة التمرير", first_touch: "التحكم الأول" };
  function focusAr(k) { return FOCUS_AR[k] || ""; }
  function logItems(p) {
    var out = [];
    (p.tests || []).forEach(function (t, i) {
      out.push({
        kind: "قياس", key: "test", date: t.date || "",
        title: (t.test_name || t.name || "قياس") + (focusAr(t.focus_key) ? " · " + focusAr(t.focus_key) : ""),
        value: (t.raw === undefined || t.raw === null || t.raw === "") ? "" : (num(t.raw) + " " + esc(t.unit || "")),
        delta: (t.delta_prev === undefined || t.delta_prev === null || t.delta_prev === "") ? null : Number(t.delta_prev),
        state: t.delta_state || t.verdict || "",
        order: i
      });
    });
    (p.cycles || []).forEach(function (c, i) {
      out.push({
        kind: "دورة", key: "cycle", date: c.start_date || c.date || "",
        title: focusAr(c.focus_key) || "دورة تدريب",
        value: esc(c.status || "مفتوحة"),
        delta: null, state: c.verdict || "",
        order: 100 + i
      });
    });
    (p.notes || []).forEach(function (n, i) {
      out.push({
        kind: "ملاحظة", key: "note", date: n.date || "",
        title: esc(n.text || n.body || ""),
        value: "", delta: null, state: "",
        order: 200 + i
      });
    });
    (p.attendance || []).forEach(function (a, i) {
      out.push({ kind: "حضور", key: "att", date: a.date || "", title: (a.present === false ? "غياب" : "حضور"), value: "", delta: null, state: "", order: 300 + i });
    });
    (p.goals || []).forEach(function (g, i) {
      out.push({ kind: "هدف", key: "goal", date: g.date || "", title: esc(g.text || g.body || ""), value: "", delta: null, state: "", order: 400 + i });
    });
    out.sort(function (a, b) {
      var d = String(b.date).localeCompare(String(a.date));
      return d !== 0 ? d : (b.order - a.order);
    });
    return out;
  }
  function stateChip(s) {
    if (!s) return "";
    var cls = (s === "حقيقي") ? "plstate real" : "plstate quiet";
    return '<span class="' + cls + '">' + esc(s) + "</span>";
  }
  function deltaTxt(d) {
    if (d === null) return '<span class="muted" style="font-size:13px">أول قياس</span>';
    if (!isFinite(d) || d === 0) return '<span class="muted" style="font-size:13px">زي اللي قبله</span>';
    var sign = d > 0 ? "+" : "\u2212";
    return '<span class="pldelta">' + sign + ar(Math.abs(d)) + "</span>";
  }
  var W = ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"];
  function rowsWord(n) {
    if (!n) return "";
    if (n === 1) return "سطر واحد";
    if (n === 2) return "سطرين";
    if (n <= 10) return W[n] + " سطور";
    return num(n) + " سطر";
  }
  var LOG_CSS = '<style>' +
    '.plchip{font-family:inherit;font-size:13px;font-weight:700;padding:7px 13px;border-radius:999px;cursor:pointer;background:#EFE8D9;color:#1B1F24;border:1px solid #D9CBB2}' +
    '.plchip.on{background:#F07827 !important;color:#1B1000 !important;border-color:#F07827 !important}' +
    '.plstate{display:inline-block;font-size:13px;font-weight:700;border-radius:999px;padding:1px 9px}' +
    '.plstate.real{background:#F07827 !important;color:#1B1000 !important}' +
    '.plstate.quiet{background:#E3D8C4 !important;color:#3E3A34 !important}' +
    '.pldelta{font-size:13px;font-weight:700;color:#F07827;direction:ltr;unicode-bidi:isolate;display:inline-block}' +
    '</style>';
  function logBlock(p) {
    return '<div class="card" id="pl-log" data-pid="' + esc(p.id) + '">' + LOG_CSS + logInner(p) + "</div>";
  }
  function logInner(p) {
    var items = logItems(p);
    var F = [["all", "الكل"], ["test", "قياسات"], ["cycle", "دورات"], ["note", "ملاحظات"]];
    var h = '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:8px">' +
      '<div style="font-family:var(--fh);font-size:16px">السجل</div>' +
      '<div class="muted" style="font-size:13px">' + rowsWord(items.length) + "</div></div>";
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + F.map(function (f) {
      var on = LOGF === f[0];
      return '<button class="plchip' + (on ? " on" : "") + '" onclick="MDM_PLAYERS.logFilter(\'' + f[0] + '\')">' + f[1] + "</button>";
    }).join("") + "</div>";
    var rows = items.filter(function (x) { return LOGF === "all" || x.key === LOGF; });
    if (!rows.length) {
      h += '<div style="text-align:center;padding:18px 8px"><div style="font-family:var(--fh);font-size:15px;margin-bottom:6px">لسه مفيش قياس</div>' +
        '<div class="muted" style="line-height:1.9">أول قياس في الحصة الجاية، وهتلاقي هنا حكايته من آخرها.</div></div>';
      return h;
    }
    h += rows.map(function (r) {
      var meta = [dateAr(r.date), r.kind].filter(Boolean).join(" · ");
      return '<div style="display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid var(--line)">' +
        '<div style="flex:1;min-width:0">' +
        '<div style="font-size:15px;font-weight:600">' + r.title + "</div>" +
        '<div class="muted" style="font-size:13px;margin-top:2px">' + meta + "</div></div>" +
        '<div style="text-align:left;white-space:nowrap">' +
        (r.value ? '<div style="font-size:15px;font-weight:700">' + r.value + "</div>" : "") +
        (r.value && r.key === "test" ? '<div style="margin-top:3px">' + deltaTxt(r.delta) + "</div>" : "") +
        (r.state ? '<div style="margin-top:4px">' + stateChip(r.state) + "</div>" : "") +
        "</div></div>";
    }).join("");
    return h;
  }
  function kv(k, v) {
    if (!v) return "";
    return '<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px solid var(--line)"><span class="muted" style="font-weight:600">' + k + '</span><span style="font-weight:600">' + v + "</span></div>";
  }

  window.MDM_PLAYERS = {
    listView: listView, addView: addView, profileView: profileView,
    addOpen: addOpen, addSave: addSave,
    saveNew: saveNew, sleepSet: sleepSet,
    openList: function () { window.MDM_PLAYERS_GO({ n: "players" }); },
    openAdd: function () { window.MDM_PLAYERS_GO({ n: "playeradd" }); },
    openProfile: function (id) { window.MDM_PLAYERS_GO({ n: "player", id: id }); },
    logFilter: function (f) {
      LOGF = f || "all";
      var cur = document.getElementById("pl-log");
      if (!cur) return;
      var pid = cur.getAttribute("data-pid");
      getOne(pid).then(function (p) { if (p) cur.innerHTML = logInner(p); });
    },
    count: function () { return getAll().then(function (r) { return r.length; }); },
    dumpAll: function () { return getAll(); },
    restoreAll: function (arr) { return Promise.all((arr || []).map(function (x) { return put(x); })); },
    wipeAll: function () {
      return open().then(function (d) {
        return new Promise(function (res, rej) {
          var tx = d.transaction(["players", "meta"], "readwrite");
          tx.objectStore("players").clear(); tx.objectStore("meta").clear();
          tx.oncomplete = function () { res(true); }; tx.onerror = function () { rej(tx.error); };
        });
      });
    }
  };
})();
