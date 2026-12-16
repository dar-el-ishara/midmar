(function () {
 "use strict";
 var T = window.MIDMAR_THEMES, IDX = window.MIDMAR_INDEX;
 var D = "٠١٢٣٤٥٦٧٨٩";
 function toAr(n) { return lat(n); }
 function lat(t) { return t == null ? "" : String(t).replace(/[\u200e\u200f\u202a-\u202e]/g, "").replace(/[٠-٩]/g, function (d) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(d)); }).replace(/٫/g, "."); }
 function norm(s) {
 /* مصدر واحد للتطبيع: data/norm.js — نفس الدالة اللي بوابة البحث بتستخدمها */
 if (window.MDM_NORM) return window.MDM_NORM.norm(s);
 if (Array.isArray(s)) s = s.join(" · ");
 else if (s && typeof s === "object") s = s.name_ar || s.name || s.title || "";
 if (s === null || s === undefined) s = "";
 if (typeof s !== "string") s = String(s);
 return (s || "").replace(/[\u064B-\u0652\u0670\u0640]/g, "")
 .replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/[ىی]/g, "ي")
 .replace(/[٠-٩]/g, function (d) { return String(D.indexOf(d)); })
 .toLowerCase().trim();
 }

 var ICONS = {
 football: '<circle cx="12" cy="12" r="9"/><path d="M12 7l3.5 2.5-1.3 4.2h-4.4L8.5 9.5z"/><path d="M12 3v4M4.2 9.8l4.3-.3M19.8 9.8l-4.3-.3M7 20l3.2-3.3M17 20l-3.2-3.3"/>',
 science: '<path d="M9 3h6M10 3v6l-5 8a3 3 0 0 0 2.6 4h8.8a3 3 0 0 0 2.6-4l-5-8V3"/><path d="M7.5 15h9"/>',
 injury: '<rect x="2" y="9" width="20" height="6" rx="3" transform="rotate(-20 12 12)"/><circle cx="10" cy="12" r=".8"/><circle cx="14" cy="12" r=".8"/>',
 conditioning: '<path d="M6.5 8v8M4 10v4M17.5 8v8M20 10v4M6.5 12h11"/>',
 analysis: '<path d="M4 20V9M10 20V4M16 20v-7M22 20H2"/>',
 academy: '<path d="M3 7h6l2 2h10v10H3z"/>',
 coach: '<path d="M2 9l10-4 10 4-10 4z"/><path d="M6 11.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-5.5"/>',
 content: '<path d="M4 4h7v16H4zM13 4h7v16h-7z"/><path d="M6.5 8h2M6.5 12h2M15.5 8h2M15.5 12h2"/>',
 home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
 search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
 star: '<path d="M12 3.5l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 10l6.1-.9z"/>',
 user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
 gear: '<circle cx="12" cy="12" r="3.1"/><path d="M12 2.6l1.5 2.2 2.6-.6.5 2.6 2.5 1-.9 2.5 1.7 2-2.1 1.6.4 2.6-2.6.7-.9 2.5-2.6-.7-2.6.7-.9-2.5-2.6-.7.4-2.6L2.3 13.4l1.7-2-.9-2.5 2.5-1 .5-2.6 2.6.6z"/>',
 plan: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5h6v2H9z"/><path d="M8.5 11h3M8.5 15h3M14 11l1.5 1.5L18 10"/>',
 test: '<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M8 8.5l1.6 1.6L12.6 7M8 15l1.6 1.6L12.6 13.5"/><path d="M14.5 9h3M14.5 15.5h3"/>',
 phys: '<path d="M2 12h4l2-4 3 8 2.5-6 2 4h6.5"/>',
 nutrition: '<circle cx="12" cy="12" r="6.4"/><path d="M4 3v6.5M6 3v6.5M5 9.5V21"/><path d="M19.2 3c1.4 1.6 1.4 5 0 6.6V21"/>',
 biomech: '<circle cx="7" cy="17" r="2"/><circle cx="17" cy="7" r="2"/><path d="M9 16l6-8"/><path d="M12.5 13.5l3.5-1.5 1 3.5"/>',
 tracking: '<path d="M3 20h18"/><path d="M5 16l4-5 3 3 5-7"/><circle cx="17" cy="7" r="1.6"/><path d="M5 16v-1M9 11V9"/>',
 strength: '<path d="M4 8v8M7 6v12M17 6v12M20 8v8M7 12h10"/>',
 motionlab: '<circle cx="15" cy="9" r="4"/><path d="M3 17c3-2 6-2 9 0"/><path d="M3 20h8"/><path d="M19 15l2 2-2 2"/>',
 anatomy: '<circle cx="12" cy="4.6" r="2.1"/><path d="M12 6.7v6.6M9.4 8.6h5.2M9.2 11.2h5.6M9.6 13.4h4.8"/><path d="M12 13.3l-2.6 7.2M12 13.3l2.6 7.2"/>',
 sportsci: '<path d="M2 9l10-4 10 4-10 4z"/><path d="M6 11v4c0 1.3 2.7 2.5 6 2.5s6-1.2 6-2.5v-4"/><path d="M20 11v5"/>',
 rehab: '<path d="M6 18l3-6 4 2 2-4"/><circle cx="16" cy="7" r="2"/><path d="M4 21h16"/><path d="M9 9.5l2.5-1"/>',
 fcp: '<path d="M3 12a4 4 0 0 1 4-4h9l3 3-3 3h-4l-2.2 2.2H7A4 4 0 0 1 3 12z"/><circle cx="16.4" cy="11" r="1.2"/><path d="M11 4v3.6"/>',
 acad: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5"/>',
 ftl: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M12 5v14"/><circle cx="12" cy="12" r="2.4"/><path d="M6 9l3 3M18 15l-3-3"/>',
 psych: '<path d="M15 20v-2.5c2.5-.7 4-2.9 4-5.5a7 7 0 1 0-14 0c0 1.6.6 3 1.5 4V20z"/><path d="M9 10.5h1.5M13.5 10.5H15M9.5 14h5"/>',
 motor: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/><path d="M12 4V1M12 23v-3M4 12H1M23 12h-3"/>',
 units: '<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5"/><path d="M3 16.5L12 21l9-4.5"/>',
 coachpath: '<path d="M5 21V4"/><path d="M5 5h10l-1.5 3L15 11H5"/><circle cx="5" cy="21" r="1.6"/>',
 academypro: '<path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9.5 21v-6h5v6"/>',
 matchstudio: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M10.5 8.5l4 2.5-4 2.5z"/>',
 talentscout: '<circle cx="11" cy="10" r="6"/><path d="M15.5 14.5L21 20"/><path d="M8.5 8.5a3 3 0 0 1 3-1.5"/>',
 fitplayer: '<circle cx="14" cy="5" r="2"/><path d="M12 8l-3 4 3 2v6M12 14l4 2 1 4M9 12l-3 1"/>',
 };
 function appIcon(a, sz) {
 return ico(a && a.id, sz);
 }
 function ico(name, size) {
 var sz = size || 22;
 return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="display:block">' + (ICONS[name] || "") + "</svg>";
 }
 var state = { theme: "dark", scale: 1, homeV: null, route: { n: "home" }, stack: [], centers: {}, libCenters: {}, libLoading: {}, libVideos: {}, libFilter: {}, sessionShape: {}, favs: [], hist: [], profile: {}, intro: 0, readPos: ls("readPos", {}), drillDone: ls("drillDone", {}), drillQ: "", drillPart: "all", _drillJump: false, unitsQ: "", unitsPhase: "all", lastDrill: ls("lastDrill", null) };
 /* تقدّم الخطة بقى في المخزن الوحيد mdm_doneL (مفاتيح p:<تاريخ>:<ترتيب>) — مفيش state.planDone موازي */
 // المكتبة كلها بتيجي من ملف واحد: data/library/midmar-library.js
 // مفيش أي فهرس مكتوب بالإيد — كل الفهارس بتتبني من الحزمة وقت التشغيل.
 var PACK = window.MIDMAR_LIBRARY_PACK || null;
 function buildLib(p) {
 var out = { version: 0, meta: {}, schema: {}, labels: {}, drillIndex: [], unitIndex: [], curriculumIndex: [], lessonIndex: [], byCenter: {}, centers: {}, films: {} };
 if (!p) return out;
 out.version = (p.meta && p.meta.version) || p.version || 0;
 out.meta = p.meta || {};
 out.schema = p.schema || {};
 out.labels = p.labels || {};
 if (!out.schema.drill) out.schema.drill = { fields: [] };
 var cs = p.centers || {};
 Object.keys(cs).forEach(function (cid) {
 var c = cs[cid] || {}, drills = c.drills || [], units = c.units || [], cless = c.lessons || [];
 out.centers[cid] = { drills: drills, units: units, lessons: cless };
 out.byCenter[cid] = { drills: drills.length, units: units.length, lessons: cless.length };
 cless.forEach(function (l) { if (l && !l.center) l.center = cid; out.lessonIndex.push(l); });
 drills.forEach(function (d) {
 out.drillIndex.push({
 id: d.id, name_ar: d.name_ar || d.name || d.id, center: cid,
 goal: d.goal || "", phase: d.phase || "", source_tag: d.source_tag || "",
 kind: d.kind || d.entry_type || "تمرين"
 });
 });
 units.forEach(function (u) {
 out.unitIndex.push({ id: u.id, center: cid, title: u.title || "", total: u.total || 0, goal: u.goal || "", age_group: u.age_group || "", phase: u.phase || "", week: u.week });
 });
 });
 (p.curriculums || []).forEach(function (c) { out.curriculumIndex.push(c); });
 out.films = p.films || {};
 return out;
 }
 /* المرحلة بتتحسب من السن قبل بناء الفهرس، عشان drillIndex يبقى فيه phase صح (مصدر واحد للسن) */
try { normalizeStagePhases(); } catch (e) {}
var LIB = buildLib(PACK);
 // فهرس الدروس = محتوى المكتبة الحقيقي (مفيش سطر تجريبي)
 if (IDX) {
 // مصدر الحقيقة: دروس المكتبة (479) + تمارين المكتبة (186). ملفات data/centers مش مصدر الفهرس.
 var _libLes = (LIB.lessonIndex || []).map(function (l) {
 return { id: l.id, title: l.ar || l.title || l.name_ar || l.name || l.id, owner: l.center || "",
 centers: [l.center || ""], goal: (((window.MDM_LESSON_GOALS || {})[l.id]) || l.goal || ""), libLesson: true };
 });
 var _libDr = (LIB.drillIndex || []).map(function (d) {
 return { id: d.id, title: d.name_ar, owner: d.center, centers: [d.center], goal: d.goal, drill: true };
 });
 IDX.lessonIndex = _libLes.concat(_libDr);
 }
 var PERF = { open: null, paint: null, firstSearch: null, lastSearch: null, bench: null, benchAvg: null, fonts: null, render: null, beforeBoot: null };
 window.MIDMAR_PERF = PERF;
 function nowMs() { return (window.performance && window.performance.now) ? window.performance.now() : 0; }
 function ls(k, d) { try { var v = localStorage.getItem("mdm_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
 function ss(k, v) { try { localStorage.setItem("mdm_" + k, JSON.stringify(v)); } catch (e) {} }

 /* ===== مخزن التقدّم الوحيد =====
    كل تقدّم (دروس · بنود اليوم · أقسام الخطة) بيتكتب في mdm_doneL بمفاتيح من نوع واحد،
    وأي شاشة بتسأل MDM.isDone() بدل ما تقرا مفتاح خاص بيها. */
 var DONE_KEY = "mdm_doneL";
 function doneStore() { try { return JSON.parse(localStorage.getItem(DONE_KEY) || "{}") || {}; } catch (e) { return {}; } }
 function doneStoreSave(m) {
   try { localStorage.setItem(DONE_KEY, JSON.stringify(m)); } catch (e) {}
   try { state.doneL = m; } catch (e) {}
 }
 function doneKey(kind, a, b) {
   if (kind === "lesson" || kind === "drill") return String(a);      /* معرّف الدرس/التمرين زي ما هو */
   if (kind === "day") return "d:" + String(+a) + ":" + String(+b);
   if (kind === "plan") return "p:" + String(a) + ":" + String(+b);
   return String(kind) + ":" + String(a) + ":" + String(b);
 }
 function isDoneK(kind, a, b) { return !!doneStore()[doneKey(kind, a, b)]; }
 try { window.isDoneK = isDoneK; window.doneStore = doneStore; } catch (e) {}
 function setDoneK(kind, a, b, on) {
   var m = doneStore(), k = doneKey(kind, a, b);
   if (on) m[k] = Date.now(); else delete m[k];
   doneStoreSave(m);
 }
 MDM.isDone = function (kind, a, b) { return isDoneK(kind, a, b); };
 MDM.setDone = function (kind, a, b, on) { setDoneK(kind, a, b, on); };
 MDM.doneKeys = function () { return Object.keys(doneStore()); };
 MDM.doneStore = doneStore;
 /* ترحيل مرة واحدة من كل المفاتيح القديمة: mdm_d50done · mdm_sp_done · mdm_planDone */
 (function migrateDoneOnce() {
   try {
     var m = doneStore(), changed = false;
     try {
       var o50 = JSON.parse(localStorage.getItem("mdm_d50done") || "null");
       if (o50) { for (var k in o50) { if (o50[k]) { var nk = "d:" + k; if (!m[nk]) { m[nk] = (typeof o50[k] === "number" ? o50[k] : Date.now()); changed = true; } } } }
     } catch (e1) {}
     try {
       var oSp = JSON.parse(localStorage.getItem("mdm_sp_done") || "null");
       if (oSp) { for (var k2 in oSp) { if (oSp[k2] && !m[k2]) { m[k2] = (oSp[k2] === true ? Date.now() : oSp[k2]); changed = true; } } }
     } catch (e2) {}
     try {
       var oDr = JSON.parse(localStorage.getItem("mdm_drillDone") || "null");
       if (oDr) { for (var k3 in oDr) { if (oDr[k3] && !m[k3]) { m[k3] = (oDr[k3] === true ? Date.now() : oDr[k3]); changed = true; } } }
     } catch (e4) {}
     try {
       var oPlan = JSON.parse(localStorage.getItem("mdm_planDone") || "null");
       if (oPlan) { for (var dk in oPlan) { var arr = oPlan[dk] || []; for (var i = 0; i < arr.length; i++) { var nk2 = "p:" + dk + ":" + arr[i]; if (!m[nk2]) { m[nk2] = Date.now(); changed = true; } } } }
     } catch (e3) {}
     if (changed) doneStoreSave(m);
   } catch (e) {}
 })();
 function boot() {
  try { if (window.MDM_MATCH_ANALYSIS && MDM_MATCH_ANALYSIS.bind) MDM_MATCH_ANALYSIS.bind(); } catch (e) { }
  /* قايمة لاعيبة المدرب (سجل اللاعبين على الجهاز) — مش لاعيبة الموسوعة */
  try {
    if (window.MDM_MATCH_ANALYSIS && MDM_MATCH_ANALYSIS.setRosterResolver && window.MDM_PLAYERS) {
      MDM_MATCH_ANALYSIS.setRosterResolver(function () {
        try {
          return MDM_PLAYERS.dumpAll().then(function (l) {
            return (l || []).map(function (p) { return String((p && p.name) || '').trim(); }).filter(Boolean);
          });
        } catch (e) { return []; }
      });
    }
  } catch (e) { }

 var _sysDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
 state.theme = ls("theme", null) || (_sysDark ? "dark" : (T.default || "light"));
 state.scale = ls("scale", 1);
 state.favs = ls("favs", []);
 state.att = ls("att", {});
 state.hist = ls("hist", []);
 state.doneL = ls("doneL", {});
 state.quizPass = ls("quizPass", {});
 state.lastSec = ls("lastSec", {});
 state.selfEval = ls("selfEval", {});
 state.profile = ls("profile", {});
 /* أول تشغيل: ملف المتعلم بيتسأل قبل أي شاشة تانية — ٨ حقول */
 try { var _pc = state.profile || {}; if (!(_pc.name && _pc.goal && _pc.experience && (_pc.studyDays && _pc.studyDays.length) && _pc.prefTime)) { state.needProfile = true; state.route = { n: "home" }; state.stack = []; } } catch (e) {}
 state.stage = ls("stage", null);
 /* الفئة المحفوظة من نسخة قديمة ممكن يكون اسمها فيه السن جنبه ("التأسيس · ٤ إلى ٨ سنين").
    شريحة الفئة لازم تقرا السن من STAGE_NAMES بالمعرّف، فالاسم القديم بيتصلّح أو يتشال. */
 try {
  var _sg = state.stage;
  if (_sg && _sg.name) {
   var _hit = null;
   for (var _si = 0; _si < STAGE_NAMES.length; _si++) {
    if (STAGE_NAMES[_si].name === _sg.name) { _hit = STAGE_NAMES[_si]; break; }
   }
   if (!_hit) {
    for (var _sj = 0; _sj < STAGE_NAMES.length; _sj++) {
     if (String(_sg.name).indexOf(STAGE_NAMES[_sj].name) === 0) { _hit = STAGE_NAMES[_sj]; break; }
    }
   }
   if (!_hit) {
    for (var _sk = 0; _sk < STAGE_NAMES.length; _sk++) {
     if (Number(_sg.max) === STAGE_NAMES[_sk].hi) { _hit = STAGE_NAMES[_sk]; break; }
    }
   }
   if (_hit) { state.stage = { max: _hit.hi, name: _hit.name, id: _hit.id }; try { ss("stage", state.stage); } catch (e) {} }
   else { state.stage = null; state.welcome = true; }
  }
 } catch (e) { console.warn('stage normalize: ' + (e && e.message)); }
 state.welcome = !ls("welcomed", false);
 /* أول تشغيل: شاشة الترحيب الأول، وبعد اختيار المرحلة يروح لملف المتعلم */
 if (state.needProfile && !state.stage) state.welcome = true;
 try { normalizeStagePhases(); } catch (e) {}
 try { var _dm = drillDoneMap(); if (Object.keys(_dm).length) { state.drillDone = _dm; } } catch (e) { }
 applyTheme();
 }
 function applyTheme() {
 var _v = state.homeV || (function () { try { return localStorage.getItem("homeV"); } catch (e) { return null; } })();
 var _rn = (state.route && state.route.n) || "home";
 var _dark = (_rn === "exercise" || _rn === "videos" || _rn === "video" || _rn === "yt" || _rn === "home");
 var _sun = !!(state.sunMode);
 var _key = _sun ? "sun" : "c";
 try { document.documentElement.classList.toggle("sun", _sun); } catch (e) {}
 var th = (T.themes && T.themes[_key]) || T.themes.dark, r = document.documentElement.style;
 Object.keys(th).forEach(function (k) { r.setProperty("--" + k, th[k]); });
 r.setProperty("--card-r", T.radius.card); r.setProperty("--pill", T.radius.pill); r.setProperty("--chip-r", T.radius.chip);
 r.setProperty("--base", T.sizes.base); r.setProperty("--h1", T.sizes.h1); r.setProperty("--h2", T.sizes.h2); r.setProperty("--small", T.sizes.small);
 r.setProperty("--scale", String(_sun ? (state.scale || 1) * 1.2 : (state.scale || 1)));
 document.body.style.fontFamily = T.fonts.body;
 var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", th.bg);
 }
 try {
 if (window.matchMedia) {
 var _mq = window.matchMedia("(prefers-color-scheme: dark)");
 var _onSys = function (e) {
 if (ls("theme", null)) return;
 state.theme = e.matches ? "dark" : "light";
 try { applyTheme(); render(); } catch (err) {}
 };
 if (_mq.addEventListener) _mq.addEventListener("change", _onSys);
 else if (_mq.addListener) _mq.addListener(_onSys);
 }
 } catch (e) {}
 function comma(x) { return String(x == null ? "" : x).replace(/\s*,\s*/g, "، "); }
 function centerById(id) { for (var i = 0; i < IDX.centers.length; i++) if (IDX.centers[i].id === id) return IDX.centers[i]; return null; }
 /* الدروس بس — التمارين مش دروس، فمش بتتعد في رقم الدروس */
 function lessonsIndex() { return IDX.lessonIndex.filter(function (l) { return l.libLesson; }); }
 function countIn(id) { return lessonsIndex().filter(function (l) { return l.centers.indexOf(id) >= 0; }).length; }


function applyEmptySrcPatch() {
 var P = window.MIDMAR_EMPTY_SRC_PATCH || {};
 var byId = {};
 (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id) byId[l.id] = l; });
 (LIB.drillIndex || []).forEach(function (d) { if (d && d.id) byId[d.id] = d; });
 var n = 0;
 Object.keys(P).forEach(function (id) {
  var t = byId[id]; if (!t) return;
  var v = String(P[id] == null ? "" : P[id]);
  if (v && v !== t.srcLine) { t.srcLine = v; n++; }
 });
 window.__mdmEmptySrcPatch = n; return n;
}
function applySrcLinePatch() {
 var P = window.MIDMAR_SRCLINE_PATCH || {};
 var byId = {};
 (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id) byId[l.id] = l; });
 (LIB.drillIndex || []).forEach(function (d) { if (d && d.id) byId[d.id] = d; });
 var n = 0;
 Object.keys(P).forEach(function (id) {
  var t = byId[id]; if (!t) return;
  var v = String(P[id] == null ? "" : P[id]);
  if (v && v !== t.srcLine) { t.srcLine = v; n++; }
 });
 window.__mdmSrcPatch = n; return n;
}

 function applyFixes() {
 var F = window.MDM_LESSON_FIXES || {}, S = window.MDM_SRC_FILL || {};
 var byId = {}, byDrill = {};
 (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id) byId[l.id] = l; });
 (LIB.drillIndex || []).forEach(function (d) { if (d && d.id) byDrill[d.id] = d; });
 var n = 0;
 Object.keys(F).forEach(function (id) {
  var t = byId[id] || byDrill[id], s = F[id]; if (!t || !s) return;
  if (s.sum != null) t.sum = s.sum;
  if (s.body != null) t.body = s.body;
  if (s.srcLine != null) t.srcLine = s.srcLine;
  /* شروح ومفاتيح الإجابة على مستوى السؤال — بتتطبق قبل الخلط */
  if (Array.isArray(s.quiz) && Array.isArray(t.quiz)) {
   s.quiz.forEach(function (p2) {
    if (!p2 || typeof p2.q_index !== 'number') return;
    var it = t.quiz[p2.q_index];
    if (!it) return;
    if (p2.why != null) it.why = p2.why;
    if (p2.a != null) it.a = p2.a;
    if (p2.o != null) it.o = p2.o;
    if (p2.q != null) it.q = p2.q;
   });
  }
  if (s.why != null) t.why = s.why;
  if (s.a != null) t.a = s.a;
  n++;
 });
 Object.keys(S).forEach(function (id) {
  var t = byId[id] || byDrill[id], s = S[id]; if (!t || !s || !s.srcLine) return;
  t.srcLine = s.srcLine; n++;
 });
 /* شروح وتصحيحات إجابة بمطابقة نص السؤال — بتشتغل على أسئلة الدروس وبنك اليوم والامتحان */
 try {
  var _WT = window.MDM_WHY_TEXT || {}, _AT = window.MDM_ANS_TEXT || {};
  var _norm = function (t) { return String(t || '').replace(/\s+/g, ' ').trim(); };
  /* عدّادين بس، وكل واحد معناه واحد: مفاتيح مطبَّقة فريدة، وأسئلة اتغيّرت فريدة.
     السؤال بيتحسب مرة واحدة مهما تكرّرت إعادة التطبيق (العلامة مش متعدّدة ولا بتتحفظ). */
  window.__mdmWhyKeySet = window.__mdmWhyKeySet || {};
  var _markQ = function (q) {
   try { if (q.__wy) return 0; Object.defineProperty(q, '__wy', { value: 1, enumerable: false, configurable: true }); return 1; } catch (e) { return 1; }
  };
  var _applyQ = function (q) {
   if (!q || typeof q !== 'object') return 0;
   var key = _norm(q.q), hit = 0;
   if (!key) return 0;
   if (_WT[key] && (!q.why || _norm(q.why) === '' || _norm(q.why) === '.' || _norm(q.why).indexOf('المرجع') === 0 || _norm(q.why).indexOf('الإجابة لازم تذكر النقطة الأساسية') === 0)) { q.why = _WT[key]; hit = 1; window.__mdmWhyKeySet[key] = 1; }
   var a = _AT[key];
   if (a && a.a && (!a.old || _norm(q.a) === _norm(a.old))) { q.a = a.a; hit = 1; }
   return hit ? _markQ(q) : 0;
  };
  var _walkQuiz = function (arr) { var c = 0; (arr || []).forEach(function (q) { c += _applyQ(q); }); return c; };
  var _n2 = 0;
  (LIB.lessonIndex || []).forEach(function (l) { if (l && Array.isArray(l.quiz)) _n2 += _walkQuiz(l.quiz); });
  try { var _EB = window.MIDMAR_EXAM_BANK || window.MDM_EXAM_BANK; if (_EB && Array.isArray(_EB.days)) _EB.days.forEach(function (d) { _n2 += _walkQuiz(d && d.questions); }); } catch (e) { console.warn('exam bank why: ' + e.message); }
  try { var _D5 = window.MIDMAR_DAILY50 || window.MDM_DAILY50; if (_D5 && Array.isArray(_D5.days)) _D5.days.forEach(function (d) { (d.blocks || []).forEach(function (b) { _n2 += _walkQuiz(b && b.questions); }); }); } catch (e) { console.warn('daily bank why: ' + e.message); }
  window.__mdmWhyHits = (window.__mdmWhyHits || 0) + _n2;
  try { window.__seenWhyKeys = Object.keys(window.__mdmWhyKeySet).length; } catch (e) { window.__seenWhyKeys = 0; }
  /* نظافة: أي شرح أقصر من ٢٠ حرف أو ناتج مطابقة جزئية → يتشال ويرجع فاضي */
  var _cleanQ = function (q) {
   if (!q || typeof q !== 'object') return 0;
   var w = String(q.why || '').trim();
   if (w && w.length < 20) { q.why = ''; return 1; }
   return 0;
  };
  var _cleaned = 0;
  var _cleanAll = function (arr) { (arr || []).forEach(function (q) { _cleaned += _cleanQ(q); }); };
  (LIB.lessonIndex || []).forEach(function (l) { if (l && Array.isArray(l.quiz)) _cleanAll(l.quiz); });
  try { var _EBc = window.MIDMAR_EXAM_BANK || window.MDM_EXAM_BANK; if (_EBc && Array.isArray(_EBc.days)) _EBc.days.forEach(function (d) { ((d && d.questions) || []).forEach(function (q) { _cleaned += _cleanQ(q); }); }); } catch (e) { console.warn('exam bank clean: ' + e.message); }
  try { var _D5c = window.MIDMAR_DAILY50 || window.MDM_DAILY50; if (_D5c && Array.isArray(_D5c.days)) _D5c.days.forEach(function (d) { ((d && d.blocks) || []).forEach(function (b) { ((b && b.questions) || []).forEach(function (q) { _cleaned += _cleanQ(q); }); }); }); } catch (e) { console.warn('daily bank clean: ' + e.message); }
  window.__mdmWhyCleaned = _cleaned; n += _n2;
 } catch (e) { console.warn('why-text patch: ' + e.message); }
 window.__mdmFixes = n; return n;
}
/* إعادة تشغيل آمنة: الحزم (بنك الامتحان/الخطة/المكتبة) بتوصل بعد البوت، فنعيد التطبيق بعد وصولها */
try {
 window.MDM_APPLY_FIXES = function () { try { return applyFixes(); } catch (e) { console.warn('applyFixes rerun: ' + (e && e.message)); return 0; } };
 /* تطبيق واحد بس، بعد ما كل الحزم توصل — ومن غير أي إعادة رسم.
    الشروح بتتحط على الداتا في الذاكرة، وأي شاشة بتتفتح بعد كده بتقراها.
    قبل كده كنا بنعيد رسم الشاشة كلها ٤ مرات في أول ١٢ ثانية، وده اللي كان بيرعش الشاشة. */
 var _afDone = false, _afTries = 0;
 function _afReady() {
  try {
   var P = window.MIDMAR_LIBRARY_PACK;
   var okLib = !!(P && P.centers && Object.keys(P.centers).length);
   var okE = !!(window.MIDMAR_EXAM_BANK || window.MDM_EXAM_BANK);
   var okD = !!(window.MIDMAR_DAILY50 || window.MDM_DAILY50);
   return okLib && okE && okD;
  } catch (e) { return false; }
 }
 function _afPoll() {
  if (_afDone) return;
  if (_afReady() || _afTries >= 60) { _afDone = true; window.MDM_APPLY_FIXES(); return; }
  _afTries++;
  setTimeout(_afPoll, 500);
 }
 _afPoll();
} catch (e) { console.warn('applyFixes schedule: ' + (e && e.message));
}


/* خلط خيارات الأسئلة — ثابت لكل سؤال، مرة واحدة على الداتا.
   الترتيب بيتحسب من معرّف الدرس + رقم السؤال، فالسؤال بيطلع بنفس الترتيب كل مرة (مش عشوائي كل ريلود)،
   ومؤشر الإجابة الصح بيتحدّث مع الخلط عشان يفضل على نفس النص. */
var _SHUF_DONE = (typeof WeakSet === "function") ? new WeakSet() : null;
function _qSeed(str) { var h = 2166136261, t = String(str); for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = (h * 16777619) >>> 0; } return h >>> 0; }
function _qShuf(q, key) {
  if (!q || typeof q !== "object") return q;
  if (_SHUF_DONE && _SHUF_DONE.has(q)) return q;
  var o = q.o;
  if (!Array.isArray(o) || o.length < 2) return q;
  if (typeof q.a !== "number" || q.a < 0 || q.a >= o.length) return q;
  var arr = o.slice(), a = q.a, s = _qSeed(key), i, j, t;
  for (i = arr.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    j = s % (i + 1);
    t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    if (i === a) a = j; else if (j === a) a = i;
  }
  q.o = arr; q.a = a;
  if (_SHUF_DONE) _SHUF_DONE.add(q);
  return q;
}
function shuffleQuizOptions() {
  var n = 0;
  function walk(list, prefix) { (list || []).forEach(function (q, i) { if (q && q.o) { _qShuf(q, prefix + "|" + i); n++; } }); }
  try { (LIB.lessonIndex || []).forEach(function (l) { if (l && Array.isArray(l.quiz)) walk(l.quiz, l.id); }); } catch (e) { console.warn("shuffle lib: " + (e && e.message)); }
  try { (window.MDM_BATCH5_LESSONS || []).forEach(function (b) { (b.lessons || []).forEach(function (l) { if (l && Array.isArray(l.quiz)) walk(l.quiz, l.id); }); }); } catch (e) { console.warn("shuffle b5: " + (e && e.message)); }
  try { var LQ = window.MIDMAR_LIB_QUIZ || {}; Object.keys(LQ).forEach(function (k) { if (Array.isArray(LQ[k])) walk(LQ[k], "libquiz:" + k); }); } catch (e) { console.warn("shuffle libquiz: " + (e && e.message)); }
  try { ["MDM_CENTER_QUIZ", "MIDMAR_CENTER_QUIZ", "MDM_EXAM_BANK"].forEach(function (g) { var X = window[g]; if (!X) return; if (Array.isArray(X)) walk(X, g); else Object.keys(X).forEach(function (k) { if (Array.isArray(X[k])) walk(X[k], g + ":" + k); }); }); } catch (e) { console.warn("shuffle banks: " + (e && e.message)); }
  return n;
}
 function registerExtras() {
 /* دفعة المحتوى الأخيرة: بتستبدل نص الدروس الموجودة بنفس المعرّف (مش بتضيف نسخة تانية) */
 var _B5 = window.MDM_BATCH5_LESSONS || [];
 _B5.forEach(function (B) {
  var byId = {};
  (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id) byId[l.id] = l; });
  (B.lessons || []).forEach(function (l) {
   var tgt = byId[l.id];
   if (tgt) { for (var k in l) { if (k !== 'id') tgt[k] = l[k]; } }
   else { (B.lessons || []).length; LIB.lessonIndex.push(l); var C = LIB.centers[B.center] || (LIB.centers[B.center] = { id: B.center, name: B.name, drills: [], units: [], lessons: [] }); C.lessons = (C.lessons || []).concat([l]); l.center = B.center; }
  });
 });
 var LIST = window.MDM_EXTRA_LESSONS || [];
 /* الملف بيتنادى أكتر من مرة (قبل وبعد تحميل المكتبة) — الدروس بتتسجل مرة واحدة بس،
    وإلا القسم بيعدّ الدرس مرتين ويطلّع نفس الدرس مرتين في القايمة. */
 var _have = {};
 (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id) _have[l.id] = 1; });
 LIST.forEach(function (B) {
 var cid = B.center, ls = (B.lessons || []).filter(function (l) { return l && l.id && !_have[l.id]; });
 if (!ls.length) return;
 ls.forEach(function (l) { _have[l.id] = 1; });
 if (B.newCenter) {
 LIB.centers[cid] = { id: cid, name: B.name, drills: [], units: [], lessons: ls };
 LIB.byCenter[cid] = { drills: 0, units: 0, lessons: ls.length };
 if (window.MIDMAR_INDEX && MIDMAR_INDEX.centers && !MIDMAR_INDEX.centers.some(function (c) { return c.id === cid; })) {
 MIDMAR_INDEX.centers.push({ id: cid, name: (B.center === 'c1s4' ? 'دروس المراكز' : B.name), key: "positions", apps: [], sections: [{ id: cid + "s1", name: (B.center === 'c1s4' ? 'دروس المراكز' : B.name) }] });
 }
 } else {
 var C = LIB.centers[cid] || (LIB.centers[cid] = { id: cid, drills: [], units: [], lessons: [] });
 C.lessons = (C.lessons || []).concat(ls);
 LIB.byCenter[cid] = { drills: (C.drills || []).length, units: (C.units || []).length, lessons: C.lessons.length };
 }
 ls.forEach(function (l) { l.center = cid; if (!l.subjAr) l.subjAr = B.name; LIB.lessonIndex.push(l); });
 });
 }
 function applyThick() {
 var M = window.MDM_THICK_LESSONS || {};
 var byId = {};
 LIB.lessonIndex.forEach(function (l) { if (l && l.id) byId[l.id] = l; });
 var fresh = [];
 Object.keys(M).forEach(function (id) {
 var src = M[id], tgt = byId[id];
 if (tgt) { for (var k in src) { if (k !== "__sec") tgt[k] = src[k]; } }
 else { fresh.push(src); }
 });
 fresh.forEach(function (l) {
 var cid = l.__sec || "c1";
 var C = LIB.centers[cid];
 if (!C) { C = LIB.centers[cid] = { id: cid, name: l.subjAr || cid, drills: [], units: [], lessons: [] }; }
 C.lessons = (C.lessons || []).concat([l]);
 LIB.byCenter[cid] = { drills: (C.drills || []).length, units: (C.units || []).length, lessons: C.lessons.length };
 l.center = cid;
 LIB.lessonIndex.push(l);
 });
 }
 registerExtras();
 applyThick();
 try { applyFixes(); } catch (e) {}
 try { applySrcLinePatch(); } catch (e) {}
 try { applyEmptySrcPatch(); } catch (e) {}
 try { shuffleQuizOptions(); } catch (e) { console.warn("shuffleQuizOptions: " + (e && e.message)); }
 /* الفهرس بيتبني مرة واحدة من LIB بعد آخر patch — مفيش إعادة بناء هنا. */
 function libCount(id) { var b = LIB.byCenter && LIB.byCenter[id]; return b ? (b.drills || 0) : 0; }
 function libUnits(id) { var b = LIB.byCenter && LIB.byCenter[id]; return b ? (b.units || 0) : 0; }
 /* عدد دروس المركز من الفهرس بعد كل الدمج، بمعرّفات فريدة — نفس مصدر عدّاد التشخيص */
 function libLessonsTotal() {
  var seen = {}, c = 0;
  (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id && !seen[l.id]) { seen[l.id] = 1; c++; } });
  return c;
 }
 function libLessons(id) {
  var seen = {}, c = 0;
  (LIB.lessonIndex || []).forEach(function (l) { if (l && l.id && l.center === id && !seen[l.id]) { seen[l.id] = 1; c++; } });
  if (c) return c;
  var b = LIB.byCenter && LIB.byCenter[id];
  return b ? (b.lessons || 0) : 0;
 }
 function centerCount(id) { return countIn(id) + libCount(id); }


 // أرقام فيها ٥ بتتكتب كلام عشان ٥ بتتقري ٠ في الخطوط العربية
 var W1 = ["صفر","واحد","اثنان","ثلاثة","أربعة","خمسة","ستة","سبعة","ثمانية","تسعة"];
 var W10 = ["عشرة","أحد عشر","اثنا عشر","ثلاثة عشر","أربعة عشر","خمسة عشر","ستة عشر","سبعة عشر","ثمانية عشر","تسعة عشر"];
 var WT = {20:"عشرون",30:"ثلاثون",40:"أربعون",50:"خمسون",60:"ستون",70:"سبعون",80:"ثمانون",90:"تسعون"};
 var WH = {100:"مئة",200:"مئتان",300:"ثلاثمئة",400:"أربعمئة",500:"خمسمئة",600:"ستمئة",700:"سبعمئة",800:"ثمانمئة",900:"تسعمئة"};
 function numWords(n) {
 n = Number(n) || 0;
 if (n < 10) return W1[n];
 if (n < 20) return W10[n - 10];
 if (n < 100) { var t = Math.floor(n / 10) * 10, u = n % 10; return u ? W1[u] + " و" + WT[t] : WT[t]; }
 if (n < 1000) {
 var hh = Math.floor(n / 100) * 100, rest = n % 100;
 return rest ? WH[hh] + " و" + numWords(rest) : WH[hh];
 }
 return toAr(n);
 }
 function arToInt(m) {
 var n = 0;
 for (var i = 0; i < m.length; i++) {
 var ch = m.charAt(i), d = "٠١٢٣٤٥٦٧٨٩".indexOf(ch);
 if (d < 0) d = "0123456789".indexOf(ch);
 if (d >= 0) n = n * 10 + d;
 }
 return n;
 }
 // تحويل الأرقام لكلام وقت العرض: أي رقم فيه ٥، وأي مدى مختلط (رقم وحرف)
 var NUMW = null;
 function numWordList() {
 if (NUMW) return NUMW;
 var a = [];
 for (var i = 0; i <= 999; i++) a.push(numWords(i));
 ["إحدى عشرة", "اثنتا عشرة", "اثني عشرة", "ثلاث عشرة", "أربع عشرة", "خمس عشرة", "ست عشرة", "سبع عشرة", "ثماني عشرة", "ثمانية عشرة", "تسع عشرة"].forEach(function (w) { a.push(w); });
 a.sort(function (x, y) { return y.length - x.length; });
 NUMW = a;
 return NUMW;
 }
 function decWords(m) {
 var p = m.split(/[٫. ]/), a = arToInt(p[0]), b = arToInt(p[1]);
 return numWords(a) + " فاصلة " + numWords(b);
 }
 function hasFive(m) { return String(arToInt(String(m).split(/[٫. ]/)[0])).indexOf("5") >= 0 || (String(m).indexOf(".") >= 0 || String(m).indexOf("٫") >= 0 ? String(arToInt(String(m).split(/[٫. ]/)[1])).indexOf("5") >= 0 : false); }
 function isNumTok(x) { return /^[٠-٩0-9]{1,3}([٫. ][٠-٩0-9]{1,3})?$/.test(x); }
 function tokWords(x) { return x.indexOf(".") >= 0 || x.indexOf("٫") >= 0 ? decWords(x) : numWords(arToInt(x)); }
 /* قص النص على آخر مسافة قبل الحد — ممنوع تقطيع كلمة في نصها */
function cutAt(x, n) {
 var t = String(x == null ? "" : x);
 var lim = Math.max(1, parseInt(n, 10) || 0);
 if (t.length <= lim) return t;
 var head = t.slice(0, lim);
 var sp = head.lastIndexOf(" ");
 if (sp > Math.floor(lim * 0.5)) head = head.slice(0, sp);
 return head.replace(/[\s،,.:;]+$/, "") + "…";
}
function fixDigits(t) { return lat(t).replace(/([0-9])\s*[-–—]\s*([0-9])/g, "$1–$2"); }
 function leadMk(x) {
 /* علامة في أول النص (+ − • · ×): المتصفح بينقلها لآخر السطر في RTL،
    فبنحطها في صندوقين جانب بعض بـflex عشان تفضل في أول السطر زي ما اتكتبت */
 var v = String(x === undefined || x === null ? "" : x);
 var m = v.match(/^\s*([+\u2212\-•·×])\s*([\s\S]*)$/);
 if (!m) return txt(v);
 return '<span style="display:inline-flex;gap:4px;align-items:baseline"><span>' + m[1] + '</span><span>' + txt(m[2]) + '</span></span>';
}
function txt(x) {
 if (x === undefined || x === null) return "";
 /* مصفوفة أهداف: String(array) بتحط فاصلة إنجليزي بدون مسافة، فبتتقري كلمة واحدة */
 if (Object.prototype.toString.call(x) === "[object Array]") {
  x = x.filter(function (v) { return v !== undefined && v !== null && String(v).trim() !== ""; }).join("، ");
 }
 var v = String(x); if (/^(undefined|null|NaN)$/.test(v.trim()) || /\bundefined\b|\bNaN\b/.test(v)) return ""; return fixDigits(v); }
 function rvChip(id) {
 var R = (window.MIDMAR_REVIEW || {})[id];
 var st = R && R.st;
 if (!st && (window.MIDMAR_REVIEW_NEW || {})[id]) st = "مسودة";
 /* حالة المراجعة المكتوبة على الدرس نفسه — تظهر للمستخدم مش في الكود بس */
 if (!st) {
  var _L = null;
  try { _L = lessonEntry(id); } catch (e) { _L = null; }
  if (_L && _L.reviewStatus) st = String(_L.reviewStatus);
 }
 if (!st) return "";
 var c = (st === "معتمد للنشر" || st === "تمت المراجعة") ? "#F07827" : "#96480A";
 var bg = (st === "معتمد للنشر" || st === "تمت المراجعة") ? "rgba(180,24,31,.10)" : "rgba(150,72,10,.10)";
 return '<span class="chip" style="color:' + c + ';background:' + bg + ';border-color:' + c + '">' + st + '</span>';
 }

 // لو الرقم فيه ٥ نكتبه كلام، وإلا نكتبه أرقام
 function mdmRawEnum(v){ if (typeof v === 'string') return /^[a-z][a-z0-9_]*$/.test(v); if (v && typeof v === 'object') { try { return /^[a-z][a-z0-9_]*$/.test(String(v.kind || v.type || v.mode || '')); } catch (e) { return true; } } return false; }
/* عدد الحصص المنفّذة — بيتحسب من الداتا وقت الرسم، مفيش رقم ثابت */
function sbDoneN() {
  try {
    var a = (window.MIDMAR_SB && MIDMAR_SB.all()) || [], n = 0;
    for (var i = 0; i < a.length; i++) if (a[i] && a[i].done) n++;
    return n;
  } catch (e) { return 0; }
}
/* درس لسه محتاج مراجعة متخصص: نقول المصدر بالاسم وإيه اللي ناقص، مش كلمة «مسودة» بس */
/* اسمين لنفس الحاجة؟ (زي «السلامة والإسعافات» و«السلامة والإسعافات الأولية») — مانعرضش الاتنين */
function sameName(a, b) {
 var n = function (x) {
  return String(x == null ? "" : x)
   .replace(/[\u200e\u200f\u061c\u0640\u064b-\u0652]/g, "")
   .replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
   .replace(/\s+/g, " ").trim();
 };
 var x = n(a), y = n(b);
 if (!x || !y) return false;
 return x === y || x.indexOf(y) >= 0 || y.indexOf(x) >= 0;
}
function rvNote(id) {
 var st = "";
 try {
  var R = (window.MIDMAR_REVIEW || {})[id];
  st = (R && R.st) || "";
  if (!st && (window.MIDMAR_REVIEW_NEW || {})[id]) st = "مسودة";
  if (!st) { var _L = lessonEntry(id); if (_L && _L.reviewStatus) st = String(_L.reviewStatus); }
 } catch (e) { st = ""; }
 if (!st || st === "معتمد للنشر" || st === "تمت المراجعة") return "";
 var pub = "";
 try {
  var L = null;
  try { var _ix = (window.LIB && LIB.lessonIndex) || []; for (var i = 0; i < _ix.length; i++) { if (_ix[i] && _ix[i].id === id) { L = _ix[i]; break; } } } catch (e0) { L = null; }
  if (!L) { try { L = lessonEntry(id) || null; } catch (e1) { L = null; } }
  if (!L) { try { L = (window.MDM_THICK_LESSONS || {})[id] || null; } catch (e2) { L = null; } }
  var line = String((L && (L.srcLine || L.src_line)) || "");
  var m = line.match(/—\s*([^·]+)/);
  if (m) pub = m[1].replace(/\s+/g, " ").trim()
    .replace(/^مصدر خارجي[،,]?\s*/, "")
    .replace(/^المصدر[،,]?\s*/, "")
    .replace(/[·\s]+$/, "")
    .trim();
 } catch (e) { pub = ""; }
 return '<div class="muted" style="margin:6px 0 10px;line-height:1.85">المحتوى مبني على ' +
   (pub ? escT(pub) : "مصادر منشورة") + '، ولسه محتاج مراجعة متخصص.</div>';
}
/* نسبة مئوية: الرقم عربي والعلامة ملزوقة بعده (٢٠٪) — مش «% ٢٠» */
function pctNum(n) {
 var v = Math.round(Number(n) || 0);
 var d = String(v).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; });
 return '<span dir="rtl" style="unicode-bidi:isolate">' + d + '٪</span>';
}
window.pctNum = pctNum;
function cntNum(n) { return '<span class="numIso" dir="ltr">' + String(Number(n) || 0).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + '</span>'; }
function qNum(n) { return '<span class="numIso qn" dir="ltr">' + String(Number(n) || 0).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }) + '.</span>'; }
function nSp(n) { return '<span class="numIso">' + cntNum(n) + '</span>'; }
 function cntWord(n, one, two, many, many11) {
 if (n === 1) return one;
 if (n === 2) return two;
 if (n >= 3 && n <= 10) return many;
 return many11 || one;
 }
 function nLess(n) { return cntNum(n) + ' ' + cntWord(n, 'درس', 'درسين', 'دروس', 'درس'); }
function nDrill(n) { return cntNum(n) + ' ' + cntWord(n, 'تمرين', 'تمرينين', 'تمارين', 'تمرين'); }
function ageAr(k) {
 if (!k) return "";
 if (/[\u00B7\/]/.test(String(k)) || (String(k).match(/\u0625\u0644\u0649/g) || []).length > 1) return String(k).replace(/\s*[\u00B7\/]\s*/g, ' \u00B7 ').replace(/U/gi, "");
 var nums = String(k).match(/[0-9]+/g);
 if (!nums || nums.length < 2) return String(k).replace(/U/gi, "");
 var hi = parseInt(nums[nums.length - 1], 10);
 var unit = (hi >= 3 && hi <= 10) ? " سنين" : " سنة";
 return cntNum(nums[0]) + " إلى " + cntNum(nums[1]) + unit;
 }
 /* كابشن الرسم: الشرطة الطويلة بتتحول لفاصل — أي كاتب للكابشن */
 function figCapFix() {
 try {
 var els = document.querySelectorAll('.figcap'), i, t;
 for (i = 0; i < els.length; i++) {
 t = els[i].textContent;
 if (t && t.indexOf('\u2014') >= 0) els[i].textContent = t.replace(/[\s\u00A0]*\u2014[\s\u00A0]*/g, ' \u00B7 ');
 }
 } catch (e) {}
 }
 if (window.MutationObserver) {
 var _app0 = document.getElementById('app');
 if (_app0) new MutationObserver(function () { setTimeout(figCapFix, 30); }).observe(_app0, { childList: true, subtree: true });
 }
 window.mdmTodayDayNo = function () { try { return planDayNo(0); } catch (e) { return 0; } };
 function appCount(n) { return toAr(n) + (n === 1 ? " تطبيق" : (n === 2 ? " تطبيقان" : (n >= 3 && n <= 10 ? " تطبيقات" : " تطبيق"))); }
 /* عدّاد المصطلحات: ١ مصطلح · ٢ مصطلحان · ٣-١٠ مصطلحات · ١١+ مصطلح */
 function termCount(n) { return cntNum(n) + (n === 1 ? " مصطلح" : (n === 2 ? " مصطلحان" : (n >= 3 && n <= 10 ? " مصطلحات" : " مصطلح"))); }
 /* المراكز الحقيقية: كل مركز له اسم في الفهرس ومحتوى. c1s4 مخزن دروس مش مركز. */
function realCenters() {
 return visibleCenters().filter(function (c) { return c && c.id !== 'c1s4'; });
}
function nonFootballCenters() {
 return realCenters().filter(function (c) { return c.id !== 'c1'; });
}
function centerSectionNames(cid) {
 var c = centerById(cid) || {};
 return ((c.sections || []).map(function (x) { return x.name; })).filter(Boolean);
}
function visibleCenters() { return IDX.centers.filter(function (c) { return libCount(c.id) > 0 || libLessons(c.id) > 0 || (c.apps || []).length > 0; }); }
 function loadCenter(id) {
 if (state.centers[id]) return Promise.resolve(state.centers[id]);
 return new Promise(function (res, rej) {
 var s = document.createElement("script");
 s.src = "data/centers/" + id + ".js";
 s.onload = function () { state.centers[id] = window.MIDMAR_CENTER || { id: id, lessons: [] }; res(state.centers[id]); };
 /* مركز مالوش ملف بيانات (زي c1s4) لازم يفتح شاشته من LIB، مش يفضل واقف على المركز اللي قبله */
 s.onerror = function () { state.centers[id] = { id: id, lessons: [] }; res(state.centers[id]); };
 document.head.appendChild(s);
 });
 }
 function lessonEntry(id) {
  for (var i = 0; i < IDX.lessonIndex.length; i++) if (IDX.lessonIndex[i].id === id) return IDX.lessonIndex[i];
  /* دروس مش في الفهرس (دروس الفجوات والدروس اللي جوه الموديولات) بنجيبها من المكتبة نفسها */
  try {
   if (!window._mdmLibIdx) {
    var _m = {}, _c = (LIB && LIB.centers) || {};
    for (var k in _c) { var _a = (_c[k] && _c[k].lessons) || []; for (var j = 0; j < _a.length; j++) { if (_a[j] && _a[j].id && !_m[_a[j].id]) _m[_a[j].id] = _a[j]; } }
    window._mdmLibIdx = _m;
   }
   if (window._mdmLibIdx[id]) return window._mdmLibIdx[id];
  } catch (e) { }
  return null;
 }
 /* عنوان الدرس: الفهرس فيه سطور مختصرة من غير عنوان، فبنرجع للمكتبة نفسها */
 function lessonTitle(id) {
  var L = null; try { L = lessonEntry(id); } catch (e) { L = null; }
  if (L && L.ar) return L.ar;
  try {
   if (!window._mdmLibIdx) {
    var _m = {}, _c = (LIB && LIB.centers) || {};
    for (var k in _c) { var _a = (_c[k] && _c[k].lessons) || []; for (var j = 0; j < _a.length; j++) { if (_a[j] && _a[j].id && !_m[_a[j].id]) _m[_a[j].id] = _a[j]; } }
    window._mdmLibIdx = _m;
   }
   var x = window._mdmLibIdx[id];
   if (x && x.ar) return x.ar;
  } catch (e) { }
  return '';
 }
 function findLesson(id) {
 var e = lessonEntry(id); if (!e) return Promise.resolve(null);
 function fromLib() {
 var arr = (LIB.centers[e.owner] || {}).lessons || [];
 for (var j = 0; j < arr.length; j++) if (arr[j].id === id) return arr[j];
 return null;
 }
 return loadCenter(e.owner).then(function (c) {
 var ls = (c && c.lessons) || [];
 for (var i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i];
 return fromLib();
 }).catch(function () { return fromLib(); });
 }
 var _scrollMem = {};
 function routeKey(r) { if (!r) return ''; return [r.n, r.id || '', r.d === undefined ? '' : r.d, r.i === undefined ? '' : r.i, r.q || ''].join('|'); }
 function saveScroll() { var k = routeKey(state.route); if (k) _scrollMem[k] = window.scrollY || window.pageYOffset || 0; }
 function restoreScroll() { var k = routeKey(state.route); var y = _scrollMem[k] || 0; requestAnimationFrame(function () { window.scrollTo(0, y); }); }
 function go(r) { saveScroll(); state.stack.push(state.route); state.route = r; render(); window.scrollTo(0, 0); }
 window.MDM_PLAYERS_GO = function (r) { go(r); };
 window.MDM_GO = function (r) { go(r); };
 window.MDM_REFRESH = function () { render(); };
 function back() { if (!state.stack.length) { state.route = { n: "home" }; render(); window.scrollTo(0, 0); return true; } saveScroll(); state.route = state.stack.pop(); render(); restoreScroll(); return true; }
 function pushHist(id) {
 state.hist = state.hist.filter(function (x) { return x !== id; });
 state.hist.unshift(id); state.hist = state.hist.slice(0, 30); ss("hist", state.hist);
 }
 function ti(k, s) {
 var sz = s || 22;
 var P = {
 home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15V14H9v6.5H5.5A1.5 1.5 0 0 1 4 19z"/>',
 chart: '<path d="M4.5 19.5h15"/><path d="M7.5 19.5V12"/><path d="M12 19.5V6.5"/><path d="M16.5 19.5v-5"/>',
 book: '<path d="M12 6.5C10.5 5.2 8.6 4.5 6 4.5H4.5v13H6c2.6 0 4.5.7 6 2 1.5-1.3 3.4-2 6-2h1.5v-13H18c-2.6 0-4.5.7-6 2z"/><path d="M12 6.5v13"/>',
 pulse: '<path d="M20.3 5.7a5 5 0 0 0-7.1 0L12 6.9l-1.2-1.2a5 5 0 1 0-7.1 7.1l8.3 8.3 8.3-8.3a5 5 0 0 0 0-7.1z"/><path d="M3.8 12.4h3.9l1.6-2.8 2.5 5.6 1.8-3.3h4.1"/>',
 axis: '<path d="M20.2 12a8.2 8.2 0 1 1-3.3-6.5"/><path d="M20.6 4.2v4.6h-4.6"/><circle cx="12" cy="12" r="2.1"/>',
 bandage: '<rect x="3.2" y="8.6" width="17.6" height="6.8" rx="3.4" transform="rotate(-35 12 12)"/><path d="M9.9 10.3 14.1 13.7"/>',
 dumbbell: '<path d="M6.6 8.6v6.8M17.4 8.6v6.8M3.9 10.6v2.8M20.1 10.6v2.8M6.6 12h10.8"/>',
 apple: '<path d="M12 8.6c-1.1-1.9-2.9-2.5-4.3-1.5-1.8 1.3-2.2 5-.4 8 1 1.7 2.2 2.9 3.6 3.5 1 .4 1.4.4 2.4 0 1.4-.6 2.6-1.8 3.6-3.5 1.8-3 1.4-6.7-.4-8-1.4-1-3.2-.4-4.3 1.5z"/><path d="M12 8.6V5.4"/><path d="M12 5.4c1.6 0 2.9-.9 2.9-2.4-1.6 0-2.9.9-2.9 2.4z"/>',
 body: '<circle cx="12" cy="4.7" r="2"/><path d="M12 6.7v5.9"/><path d="M7.6 9.3 12 11l4.4-1.7"/><path d="M12 12.6 8.7 19M12 12.6 15.3 19"/>',
 flask: '<path d="M9 3.5h6"/><path d="M10 3.5v5.2L5.9 16.6A2 2 0 0 0 7.6 19.5h8.8a2 2 0 0 0 1.7-2.9L14 8.7V3.5"/><path d="M7.4 14h9.2"/>',
 globe: '<circle cx="12" cy="12" r="7.8"/><path d="M4.4 12h15.2"/><path d="M12 4.2c2.1 2.2 3.2 4.9 3.2 7.8s-1.1 5.6-3.2 7.8c-2.1-2.2-3.2-4.9-3.2-7.8s1.1-5.6 3.2-7.8z"/>',
 building: '<path d="M4 20h16"/><path d="M6.5 20V7.2L12 4.2l5.5 3V20"/><path d="M10 20v-4.6h4V20"/>',
 clipboard: '<rect x="6" y="4.8" width="12" height="15" rx="2"/><path d="M9.4 4.8V3.6h5.2v1.2"/><path d="M9.6 10h4.8"/><path d="M9.6 13.6h3.4"/>',
 layers: '<path d="M12 4.4 20 8.4l-8 4-8-4 8-4z"/><path d="M4.6 12.2 12 15.9l7.4-3.7"/><path d="M4.6 15.8 12 19.5l7.4-3.7"/>',
  level1: '<path d="M12 6.4 19.4 10.4l-7.4 4-7.4-4 7.4-4z"/>',
  level2: '<path d="M12 5.4 19.4 9.4l-7.4 4-7.4-4 7.4-4z"/><path d="M5.6 14.4 12 17.8l6.4-3.4"/>',
  level3: '<path d="M12 4.4 19.4 8.4l-7.4 4-7.4-4 7.4-4z"/><path d="M5.6 12.2 12 15.6l6.4-3.4"/><path d="M5.6 16.2 12 19.6l6.4-3.4"/>',
 calendar: '<rect x="4.5" y="6" width="15" height="13.5" rx="2"/><path d="M4.5 10.2h15"/><path d="M8.5 3.8v3.4M15.5 3.8v3.4"/>',
 search: '<circle cx="11" cy="11" r="6.4"/><path d="M15.8 15.8 20 20"/>',
 more: '<circle cx="5.5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.5" cy="12" r="1.5"/>',
 play: '<path d="M9 6.6 18 12l-9 5.4z"/>',
 ball: '<circle cx="12" cy="12" r="7.8"/><path d="M12 8.4 15.2 10.6l-1.2 3.8h-4L8.8 10.6z"/><path d="M12 4.2v4.2M18.6 9.4l-3.4 1.2M17.4 17.4l-3.4-3M6.6 17.4l3.4-3M5.4 9.4l3.4 1.2"/>',
 plus: '<path d="M12 6v12M6 12h12"/>',
 bolt: '<path d="M13.4 4 7 13.2h4.2L10 20l6.4-9.2h-4.2z"/>',
 clock: '<circle cx="12" cy="12" r="7.6"/><path d="M12 7.6V12l3 1.8"/>',
 open: '<path d="M14 4.5h5.5V10"/><path d="M19.5 4.5 12 12"/><path d="M18.5 14.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V7A1.5 1.5 0 0 1 6 5.5h3.5"/>',
 done: '<path d="M4.8 12.6 9.4 17.2 19.2 7.4"/>',
 back: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
 lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
 filter: '<path d="M4.5 6.5h15"/><path d="M7 12h10"/><path d="M10 17.5h4"/>',
 share: '<circle cx="6.5" cy="12" r="2.2"/><circle cx="17.5" cy="6.5" r="2.2"/><circle cx="17.5" cy="17.5" r="2.2"/><path d="M8.5 11 15.5 7.6M8.5 13l7 3.4"/>',
 download: '<path d="M12 4.5v10"/><path d="M8 11l4 3.8 4-3.8"/><path d="M4.8 19.5h14.4"/>',
 sound: '<path d="M5 9.5h3.2L12.5 6v12L8.2 14.5H5z"/><path d="M15.6 9.4a3.6 3.6 0 0 1 0 5.2"/><path d="M17.8 7.2a6.6 6.6 0 0 1 0 9.6"/>'
 };
 return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[k] || P.more) + '</svg>';
 }
 window.ti = ti;
 var TABS = [
 { n: "home", t: "اليوم", ic: "home" },
 { n: "library", t: "التمارين", ic: "ball" },
 { n: "plans", t: "خططي", ic: "layers" },
 { n: "sciencetab", t: "تعلّم", ic: "book" },
 { n: "profile", t: "حسابي", ic: "more" }
 ];
 /* شريط البحث الشامل: فوق كل قسم من الخمسة، وبيفتح شاشة البحث بنفس المحرك */
 function globalSearch() {
  return '<div class="gsearch" style="display:flex;align-items:center;gap:8px;margin:4px 0 12px;padding:11px 12px;border-radius:14px;border:1px solid var(--line);background:var(--card2,rgba(255,255,255,.04))">' +
   '<span style="display:flex;color:var(--muted)">' + ti('search', 18) + '</span>' +
   '<input id="gq" placeholder="ابحث في الدروس والتمارين والمصطلحات" ' +
   'style="flex:1;min-width:0;background:transparent;border:0;outline:0;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95)" ' +
   'onkeydown="if(event.key===\'Enter\'){MDM.search(this.value)}">' +
   '<button class="chip" style="flex:none" onclick="MDM.search((document.getElementById(\'gq\')||{}).value||\'\')">ابحث</button>' +
   '</div>';
 }

 var _tabbarLastKey = null, _tabbarLastHtml = null;
 function tabbar() {
 var el = document.getElementById("tabbar"), cur = state.route.n;
 /* الشريط بيتبني بس لما التاب يتغيّر — مش في كل رسمة (كان بيرمش مع كل تحديث تقدّم) */
 if (_tabbarLastKey === cur && _tabbarLastHtml !== null) { if (el.innerHTML !== _tabbarLastHtml) el.innerHTML = _tabbarLastHtml; return; }
 var _html = TABS.map(function (x, i) {
 var on = (cur === x.n) ? "on" : "";
 return '<button class="' + on + '" onclick="MDM.tab(\'' + x.n + '\')"><span class="ic">' + ti(x.ic, 22) + '</span><span class="lbl">' + x.t + '</span></button>';
 }).join("");
 _tabbarLastKey = cur; _tabbarLastHtml = _html;
 el.innerHTML = _html;
 }
 // ===== التقويم: شهر بيوم كل حصة =====
 var CAL_MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
 var CAL_WD = ["س","ح","ن","ث","ر","خ","ج"];
 var CAL_WD_FULL = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
 function calMid() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
 function calKeyOf(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
 function calDateOf(key) { var m = String(key || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return null; var d = new Date(+m[1], (+m[2]) - 1, +m[3]); d.setHours(0, 0, 0, 0); return d; }
 function calDayNo(dt) {
 if (!window.MDM_PATH || !MDM_PATH.days) return 0;
 var total = MDM_PATH.days().length || 0; if (!total) return 0;
 var tn = 1; try { tn = Number(MDM_PATH.todayNo()) || 1; } catch (e) {}
 var no = tn + Math.round((dt - calMid()) / 86400000);
 return (no >= 1 && no <= total) ? no : 0;
 }
 function calDoneMap() { try { return MDM_PATH.log() || {}; } catch (e) { return {}; } }
 function calView(mkey) {
 var base = calDateOf(String(mkey || "") + "-01");
 if (!base) { var t0 = calMid(); base = new Date(t0.getFullYear(), t0.getMonth(), 1); }
 var y = base.getFullYear(), mo = base.getMonth();
 var last = new Date(y, mo + 1, 0);
 var lead = (new Date(y, mo, 1).getDay() + 1) % 7;
 var done = calDoneMap(), todayKey = calKeyOf(calMid());
 var prevKey = calKeyOf(new Date(y, mo - 1, 1)).slice(0, 7), nextKey = calKeyOf(new Date(y, mo + 1, 1)).slice(0, 7);
 var h = '<h1>التقويم</h1>';
 h += '<div class="calNav"><button class="calArrow" onclick="MDM.openCal(\'' + prevKey + '\')">›</button>' +
 '<span class="calMonth">' + CAL_MONTHS[mo] + ' ' + cntNum(y) + '</span>' +
 '<button class="calArrow" onclick="MDM.openCal(\'' + nextKey + '\')">‹</button></div>';
 h += '<div class="calGrid">' + CAL_WD.map(function (x) { return '<span class="calWd">' + x + '</span>'; }).join('');
 for (var i = 0; i < lead; i++) h += '<span class="calCell isVoid"></span>';
 for (var dd = 1; dd <= last.getDate(); dd++) {
 var dt = new Date(y, mo, dd), key = calKeyOf(dt), no = calDayNo(dt), isDone = !!(no && done[no]);
 var cls = 'calCell' + (no ? ' has' : '') + (isDone ? ' isDone' : '') + (key === todayKey ? ' isToday' : '');
 h += '<span class="' + cls + '"' + (no ? ' onclick="MDM.openCalDay(\'' + key + '\')"' : '') + '><b>' + cntNum(dd) + '</b>' + (no ? '<span class="calMark"><i class="calDot"></i>' + (isDone ? '<i class="calChk">✓</i>' : '') + '</span>' : '') + '</span>';
 }
 h += '</div>';
 h += '<div class="calLegend"><span class="calLg"><i class="calDot"></i>يوم فيه حصص</span><span class="calLg"><i class="calDot"></i><i class="calChk">✓</i>خلصته</span></div>';
 h += '<div class="pathFoot"><button class="btn wide ghost" onclick="MDM.tab(\'today\')">خطة النهارده</button><button class="btn wide ghost" onclick="MDM.openStages()">المسار والمستويات</button></div>';
 return h;
 }
 function calDayView(key) {
 var dt = calDateOf(key);
 if (!dt) return '<h1>التقويم</h1>';
 var no = calDayNo(dt);
 var h = '<button class="back" onclick="MDM.openCal(\'' + key.slice(0, 7) + '\')">' + ti('back', 18) + 'التقويم</button>';
 h += '<div class="calDayHead"><span class="calDayWd">' + CAL_WD_FULL[dt.getDay()] + '</span><span class="calDayNo">' + cntNum(dt.getDate()) + ' ' + CAL_MONTHS[dt.getMonth()] + '</span></div>';
 if (!no) return h + '<div class="xd-card"><div class="xd-et">اليوم ده برّه المسار. المسار بيمشي من يوم ١ لحد آخر يوم فيه. </div></div>';
 var body = (window.MDM_PATH_UI && MDM_PATH_UI.day) ? String(MDM_PATH_UI.day(no)) : '';
 body = body.replace(/^<button class="back"[\s\S]*?<\/button>/, '').replace(/^<h1>[^<]*<\/h1>/, '');
 return h + body;
 }
 function stagesList() {
 return STAGE_NAMES.map(function (x, k) { return { max: (k === STAGE_NAMES.length - 1 ? 99 : x.hi), name: x.name, age: x.age }; });

 }
 function welcomeView() {
 var h = '<div class="brandA"><span class="logoA">مِضمار</span></div>';
 h += '<div class="card" style="margin-top:14px">';
 h += '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.16);margin-bottom:6px">أهلاً بيك</div>';
 h += '<div class="muted" style="line-height:1.95;margin-bottom:10px">مِضمار مكتبة تمارين وخطط حصص للمدرب، وبيشتغل من غير نت. اختار مرحلتك عشان المحتوى يترتب على سن لاعبينك.</div>';
 h += '<div class="muted" style="line-height:1.95;margin-bottom:14px">إنت مدرب في أنهي مرحلة؟ اختار مرة واحدة، والرئيسية بتتظبط على اختيارك، وتقدر تغيّره في أي وقت من «المسار والمستويات».</div>';
 h += '<div class="muted" style="line-height:1.95;margin-bottom:14px">بعد ما تختار، أول حاجة في الرئيسية هتكون زرار تنزيل المحتوى (فيديوهات التمارين وفيديوهات الأيام).</div>';
 h += stagesList().map(function (b) {
 return '<div class="row" onclick="MDM.pickStage(' + b.max + ',\'' + b.name + '\')"><div><div class="ttl">' + b.name + '</div><div class="sub">' + b.age + '</div></div><span>‹</span></div>';
 }).join("");
 var _st0 = stagesList()[0];
 if (_st0) h += '<div class="muted" style="margin-top:12px;text-align:center">مش متأكد؟ <a href="#" onclick="MDM.pickStage(' + _st0.max + ',\'' + _st0.name + '\');return false" style="color:#A34E0E;font-weight:600;text-decoration:none">ابدأ بالتأسيس</a></div>';
 h += '</div>';
 return h;
 }
 function moreView() {
 var h = '<h1>المزيد</h1>';
 var hv = state.homeV || "A";
 var rows = [
 { t: "الإعدادات", s: "الشكل وحجم الخط ومسح البيانات", go: "MDM.tab('settings')" },
 { t: "الملفات", s: "بياناتك ومتابعتك", go: "MDM.tab('profile')" },
 { t: "المفضلة", s: state.favs.length ? cntNum(state.favs.length) + " عنصر محفوظ" : "", go: "MDM.tab('favorites')" },
 { t: "التقويم", s: "شهر بيوم بيوم، والضغط على اليوم يفتح حصصه", go: "MDM.openCal()" },
 { t: "المدرب المحترف", s: "سبب الحصة · القياس · الشدة · المراجعة · ملف الأهل · التوثيق", go: "MDM_GO({n:'pro'})" },
 { t: "من الماتش لبكرة", s: m2tBlurb(), go: "MDM.openM2T('')" },
 { t: "الموسوعة", s: "لاعيبة وأندية ومدربين ومنتخبات، كل واحد ببطاقته", go: "MDM_DBUI.openSec('players')" },
 { t: "مسيرة اللاعبين", s: "محطات في تاريخ الكورة وأندية وبطولات ولاعبين ومدربين، ومع كل مدخل مرجع متحقق", go: "MDM.openHist('')" },
 { t: "الماتشات", s: "نتايج ومواعيد الدوريات", go: "MDM_DBUI.openMatches()" },
 { t: "التقييم والإتقان", s: "إتقانك في كل مجال من نتايج اختباراتك، والمراجعات المستحقة", go: "MDM.openMastery()" },
 { t: "قوانين اللعبة", s: "١٨ قانون IFAB ٢٠٢٦/٢٧: الدرس والمثال وقرار الحكم", go: "MDM.openLaws()" },
 { t: "بنك الأسئلة", s: "أسئلة جاهزة بدليلها لكل سؤال", go: "MDM_DBUI.openBank()" },
 { t: "ماتشات بالتحليل", s: "تسديدات على الملعب · شبكة تمرير · بناء هجمة", go: "MDM_DBUI.openSB()" },
 { t: "المصادر والتراخيص", s: "مصدر كل داتا جوه التطبيق ورخصتها", go: "MDM_DBUI.openSources()" },
 { t: "بورد التكتيك", s: "٥ و٧ و٩ و١١ لاعب بيتسحبوا بالإصبع · أسهم وقلم · تصدير صورة", go: "MDM.openBoard()" },
 { t: "اللاعبين", s: "سجل كل لاعب: القياسات والاختبارات والحضور والماتشات", go: "MDM_PLAYERS.openList()" },
 { t: "حاسبة الحمل", s: "حمل الجلسة من كلام اللاعب ومقارنته بالمرجع", go: "MDM.openLoadCalc()" },
 { t: "حصصي", s: "بناء الحصة وطباعة ورقتها · الحصص المنفّذة: " + cntNum(sbDoneN()), go: "MDM.openMySessions()" },
 { t: "وحدات بالمواليد", s: "اختار مواليد اللاعبين وتلاقي وحدة كاملة ٦٠ دقيقة", go: "MDM.openAges()" },
 { t: "وحدات بالموضوع", s: "سرعة · رشاقة · بدني · استحواذ · ضغط · تحولات", go: "MDM.openTopics()" },
 { t: "الوحدات التدريبية", s: cntNum((LIB.unitIndex || []).length) + " وحدة", go: "MDM.openUnits()" },
 { t: "الفيديوهات", s: (function () { var p = null; try { p = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { p = null; } var _V = []; try { _V = vidsPresent(); } catch (e) { _V = []; } if (!_V.length) return "مفيش فيديو محلي جوه الحزمة"; var n = cntNum(_V.length); return (p && p.pack && p.state === "ready") ? n + " فيديو أوفلاين جوه التطبيق" : n + " فيديو بعد تنزيل حزمة الفيديو"; })(), go: "MDM.openVideos()" }
 ];
 h += rows.map(function (x) {
 return '<div class="row" onclick="' + x.go + '"><div><div class="ttl">' + x.t + '</div><div class="sub">' + x.s + '</div></div><span>‹</span></div>';
 }).join("");
 return h;
 }

/* ===== هَب التابات الجديدة: مكان واحد لكل نوع محتوى ===== */
function hubRows(title, sub, rows) {
  var h = '<div class="xd"><div class="xd-hd"><span class="xd-hd-b"></span><div class="xd-hd-t">' + title + '</div>' +
    '<button class="xd-hd-b" onclick="MDM.search(\'\')">' + ti('search', 20) + '</button></div>';
  if (sub) h += '<div class="xd-goal">' + sub + '</div>';
  h += rows.map(function (x) {
    return '<div class="xd-item" onclick="' + x.go + '"><div class="xd-it"><div class="xd-itt">' + x.t + '</div>' +
      (x.s ? '<div class="xd-its">' + x.s + '</div>' : '') + '</div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  }).join('');
  return h + '</div>';
}
function hubGroups(title, sub, groups) {
  var h = '<div class="xd"><div class="xd-hd"><span class="xd-hd-b"></span><div class="xd-hd-t">' + title + '</div>' +
    '<button class="xd-hd-b" onclick="MDM.search(\'\')">' + ti('search', 20) + '</button></div>';
  if (sub) h += '<div class="xd-goal">' + sub + '</div>';
  (groups || []).forEach(function (g) {
    if (!g.rows || !g.rows.length) return;
    h += '<div class="xd-sect">' + g.t + '</div>';
    h += g.rows.map(function (x) {
      return '<div class="xd-item" onclick="' + x.go + '"><div class="xd-it"><div class="xd-itt">' + x.t + '</div>' +
        (x.s ? '<div class="xd-its">' + x.s + '</div>' : '') + '</div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
    }).join('');
  });
  return h + '</div>';
}
function plansTab() {
  var dn = (planDays() || []).length;
  var g = [
    { t: 'الخطة', rows: [
      { t: 'الخطة اليومية', s: cntNum(dn) + ' يوم · خطة يوم بيوم من الصفر', go: 'MDM.openD50()' },
      { t: 'التقويم', s: 'شهر بيوم بيوم، واضغط على اليوم تفتح حصته', go: 'MDM.openCal()' }
    ] },
    { t: 'الموسم', rows: [
      { t: 'قوالب الموسم', s: '٨ و١٢ و١٦ أسبوع', go: 'MDM.openSeason()' },
      { t: 'الموسم الكامل', s: cntNum((window.MIDMAR_SESSIONS || []).length) + ' حصة و١٢ مباراة · ٣٥ أسبوع', go: "location.hash='#/seasonlong'" }
    ] },
    { t: 'الحصة', rows: [
      { t: 'حصصي', s: 'بناء الحصة وطباعة ورقتها · المنفّذة: ' + cntNum(sbDoneN()), go: 'MDM.openMySessions()' },
      { t: 'التفريغ', s: 'اللي اتشال واللي اتضاف وأثر الحصة', go: 'MDM_DELOAD.open()' },
      { t: 'مدرب الظل', s: 'جلسات بصوت مسجّل قبل الحصة', go: 'MDM.openShadowLib()' }
    ] },
    { t: 'الحمل', rows: [
      { t: 'حاسبة حمل الجلسة', s: 'حمل الحصة من كلام اللاعب ومقارنته بالمرجع', go: 'MDM.openLoadCalc()' },
      { t: 'الحمل الأسبوعي', s: 'الحاد ÷ المزمن وخطر القفزة', go: "location.hash='#/acwr'" }
    ] }
  ];
  return hubGroups('خططي', 'الخطة والموسم والحصة — كل حاجة بتتخطّط هنا.', g);
}

function sessionTab() {
  var h = hubRows('الحصة', 'ابنِ حصة أو ابدأ من وحدة جاهزة.',
    [ { t: 'حصة النهاردة', s: 'الحصة المخططة لليوم', go: "MDM.tab('today')" },
      { t: 'ابدأ من وحدة جاهزة', s: cntNum((LIB.unitIndex || []).length) + ' وحدة كاملة', go: 'MDM.openUnits()' },
      { t: 'حصصي', s: 'بناء الحصة وطباعة ورقتها · الحصص المنفّذة: ' + cntNum(sbDoneN()), go: 'MDM.openMySessions()' } ]);
  return h + sessionTabFoot();
}
function sessionTabFoot() {
  var h = '', log = {};
  try { log = MDM_PATH.log() || {}; } catch (e) { log = {}; }
  var days = Object.keys(log).map(Number).filter(function (n) { return log[n]; });
  if (days.length) {
    var last = Math.max.apply(null, days);
    h += '<div class="xd-card" style="margin-top:14px"><div class="xd-et">آخر حصة اتسجلت: يوم ' + cntNum(last) + '</div>' +
      '<div class="xd-its" style="margin-top:6px">سجلت ' + cntNum(days.length) + ' ' + cntWord(days.length, 'يوم', 'يومين', 'أيام', 'يوم') + ' من الخطة لحد دلوقتي.</div>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM.tab(\'profile\')">شوف التقدم</button></div>';
  } else {
    h += '<div class="xd-card" style="margin-top:14px"><div class="xd-et">مفيش حصة مسجلة</div>' +
      '<div class="xd-its" style="margin-top:6px">افتح «حصة النهاردة»، وابدأ منها. أول ما تسجل حصة هتلاقيها هنا.</div>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM.tab(\'today\')">افتح حصة النهاردة</button></div>';
  }
  return h;
}
function progressTab() {
  return hubRows('التقدم', 'لاعبينك، حمل الحصة، وما اتدربش.',
    [ { t: 'اللاعبين', s: 'سجل كل لاعب: القياسات والاختبارات والحضور والماتشات', go: 'MDM_PLAYERS.openList()' },
      { t: 'حاسبة الحمل', s: 'حمل الجلسة من كلام اللاعب ومقارنته بالمرجع', go: 'MDM.openLoadCalc()' },
      { t: 'الخط الزمني', s: 'حصصك ووقت التمارين أسبوع بأسبوع في خط حقيقي', go: 'MDM.openTimeline()' } ]);
}
var MIDMAR_SCI_GROUPS = [
  { t: "تشريح وفسيولوجيا", ids: ["anatomy", "phys", "biomech", "fcp"] },
  { t: "تدريب وقوة", ids: ["strength", "plan", "fitplayer"] },
  { t: "تحليل وأداء", ids: ["matchstudio", "test", "tracking", "talentscout"] },
  { t: "تأهيل وإصابات", ids: ["rehab", "injury"] },
  { t: "علم نفس وأكاديمية", ids: ["psych", "acad", "academypro"] },
  { t: "مراجع", ids: ["sportsci", "units", "motionlab", "nutrition"] },
  { t: "أدوات المدرب", ids: ["ftl", "motor", "coachpath"] }
];
function sciAppById(id) { for (var i = 0; i < MIDMAR_APPS.length; i++) if (MIDMAR_APPS[i].id === id) return MIDMAR_APPS[i]; return null; }
function scienceTab() {
  var h = '<div class="xd"><div class="xd-hd"><span class="xd-hd-b"></span><div class="xd-hd-t">تعلّم</div>' +
    '<button class="xd-hd-b" onclick="MDM.search(\'\')">' + ti('search', 20) + '</button></div>';
  h += '<div class="xd-goal">العلوم والتحليل والقواعد والموسوعة — كل اللي بتتعلمه.</div>';
  if (window.MDM_SP) h += MDM_SP.row();
  h += '<div class="xd-sect">الأقسام العلمية</div>';
  h += '<div class="xd-item" onclick="MDM.openWrittenList()"><div class="xd-it"><div class="xd-itt">الدروس المكتوبة</div>' +
    '<div class="xd-its">مراجع مكتوبة بلغة عربية واضحة</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  h += '<div class="xd-sect">تطبيقات العلوم</div>';
  MIDMAR_SCI_GROUPS.forEach(function (g, gi) {
    h += '<details class="sciGrp"' + (gi === 0 ? ' open' : '') + '><summary>' + g.t +
      '<span class="gcnt">' + cntNum(g.ids.length) + '</span></summary>';
    g.ids.forEach(function (id) {
      var a = sciAppById(id); if (!a) return;
      h += '<div class="xd-item" onclick="MDM.openApp(\'' + a.id + '\')"><div class="xd-it"><div class="xd-itt">' + txt(a.n) +
        '</div><div class="xd-its">' + txt(a.s) + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
    });
    h += '</details>';
  });
  var K = [];
  if (window.MDM_LAWS) K.push({ t: 'قوانين اللعبة', s: '١٧ قانون: درس ومثال وسؤال', go: 'MDM_LAWS.open()' });
  K.push({ t: 'تحليل الأداء', s: 'من أول ما تشوف الماتش لحد التقرير', go: 'MDM.openYA()' });
  K.push({ t: 'ماتشات بالتحليل', s: 'تسديدات على الملعب وشبكة تمرير وبناء هجمة', go: 'MDM_DBUI.openSB()' });
  K.push({ t: 'القياس والاختبارات', s: '٥ قدرات وبروتوكول جلسة ' + cntNum((window.MDM_TESTS && MDM_TESTS.protocol && MDM_TESTS.protocol.duration_min) || 120) + ' دقيقة', go: 'MDM.openTests()' });
  K.push({ t: 'الإعداد النفسي', s: cntNum((window.MDM_PSYCH && MDM_PSYCH.session_plan || []).length) + ' جلسات و' + cntNum((window.MDM_PSYCH && MDM_PSYCH.tools || []).length) + ' أداة ملاحظة', go: 'MDM.openPsych()' });
  K.push({ t: 'الموسوعة', s: 'لاعبين ومدربين وأندية ومنتخبات، كل واحد ببطاقته', go: "MDM_DBUI.openSec('players')" });
  K.push({ t: 'مسيرة اللاعبين', s: 'محطات في تاريخ الكورة بمرجع متحقق', go: "MDM.openHist('')" });
  K.push({ t: 'الماتشات', s: 'نتايج ومواعيد الدوريات', go: 'MDM_DBUI.openMatches()' });
  K.push({ t: 'معلومات الكورة', s: '٥ حقائق كل يوم بفيديو', go: 'MDM.openFacts()' });
  K.push({ t: 'بورد التكتيك', s: '٥ و٧ و٩ و١١ لاعب · أسهم وقلم · تصدير صورة', go: 'MDM.openBoard()' });
  K.push({ t: 'بنك الأسئلة', s: 'أسئلة جاهزة بدليلها لكل سؤال', go: 'MDM_DBUI.openBank()' });
  K.push({ t: 'المصطلحات', s: 'شرح المصطلحات اللي بتتكرر في الدروس والخطط', go: 'MDM.openTerms()' });
  K.push({ t: 'المصادر والتراخيص', s: 'مصدر كل داتا جوه التطبيق ورخصتها', go: 'MDM_DBUI.openSources()' });
  h += '<div class="xd-sect">المعرفة والأدوات</div>';
  h += K.map(function (x) {
    return '<div class="xd-item" onclick="' + x.go + '"><div class="xd-it"><div class="xd-itt">' + x.t + '</div>' +
      '<div class="xd-its">' + x.s + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  }).join('');
  return h + '</div>';
}


 function noConnView() {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الفيديو</h1>';
 h += '<div class="card" style="text-align:center;padding:26px 18px">' +
 '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.1);margin-bottom:8px">الفيديو ده محتاج إنترنت</div>' +
 '<div class="muted" style="line-height:1.95;margin-bottom:14px">تقدر تتفرّج على الفيديوهات المتاحة من غير نت بعد التنزيل.</div>' +
 '<button class="btn wide" onclick="MDM.openVideos()">الفيديوهات الأوفلاين</button>' +
 '<button class="btn wide ghost" style="margin-top:8px" onclick="MDM.back()">رجوع</button></div>';
 return h;
 }
 function notFound(what) {
 var h = '<button class="back" onclick="MDM.tab(\'home\')">→ الرئيسية</button>';
 h += '<h1>الصفحة مش موجودة</h1>' +
   '<div class="card"><div style="line-height:1.95">اللينك ده مش شغال، ولا الحاجة اللي بيشاور عليها اتشالت. ارجع للرئيسية أو افتح المكتبة.</div>' +
   '<button class="btn wide" style="margin-top:10px" onclick="MDM.openLibrary()">افتح المكتبة</button></div>';
 return h;
 }
 function arNormQ(s) {
 s = String(s == null ? "" : s);
 s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
 s = s.replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه");
 s = s.replace(/[٠-٩]/g, function (c) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(c)); });
 s = s.replace(/[.،,؛;:!؟?()«»"'\-–—]/g, " ");
 return s.replace(/\s+/g, " ").trim();
 }
 /* تكبير الرسمة: الضغط عليها يفتحها ملء الشاشة، زوم بإصبعين وقفل واضح */
function figZoomClose() {
 var b = document.getElementById('figZoom');
 if (b && b.parentNode) b.parentNode.removeChild(b);
 document.documentElement.style.overflow = '';
 document.body.style.overflow = '';
}
function figZoomOpen(key) {
 var src = (window.__MDM_FIGS || {})[key];
 if (!src) { console.warn('fig zoom: missing ' + key); return; }
 figZoomClose();
 var box = document.createElement('div');
 box.id = 'figZoom';
 box.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#0d0d0d;display:flex;flex-direction:column;overflow:hidden;touch-action:none';
 var bar = document.createElement('div');
 bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;color:#fff;font-family:var(--fh,sans-serif);font-size:15px';
 var lbl = document.createElement('span');
 lbl.textContent = 'الرسم · زوّم بإصبعين';
 var btn = document.createElement('button');
 btn.type = 'button';
 btn.textContent = 'قفل ✕';
 btn.style.cssText = 'background:#F07827;color:#111;border:0;border-radius:10px;padding:8px 14px;font-size:15px;font-weight:700;font-family:inherit';
 btn.onclick = figZoomClose;
 bar.appendChild(lbl); bar.appendChild(btn);
 var stage = document.createElement('div');
 stage.style.cssText = 'flex:1;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none';
 var wrap = document.createElement('div');
 wrap.style.cssText = 'width:100%;transform-origin:center center;will-change:transform;direction:ltr';
 wrap.innerHTML = src;
 var svg = wrap.querySelector('svg');
 if (svg) { svg.setAttribute('width', '100%'); svg.style.maxWidth = '100%'; svg.style.height = 'auto'; svg.style.display = 'block'; }
 else { console.warn('fig zoom: no svg inside ' + key); }
 stage.appendChild(wrap); box.appendChild(bar); box.appendChild(stage);
 document.body.appendChild(box);
 document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
 var s = 1, tx = 0, ty = 0, start = null, base = null;
 function apply() { wrap.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; }
 function dist(t) { var dx = t[0].clientX - t[1].clientX, dy = t[0].clientY - t[1].clientY; return Math.sqrt(dx * dx + dy * dy); }
 stage.addEventListener('touchstart', function (e) {
 if (e.touches.length === 2) { start = dist(e.touches); base = s; }
 else if (e.touches.length === 1) { start = { x: e.touches[0].clientX, y: e.touches[0].clientY }; base = { x: tx, y: ty }; }
 }, { passive: true });
 stage.addEventListener('touchmove', function (e) {
 if (e.touches.length === 2 && typeof start === 'number') { var d = dist(e.touches); if (start > 0) s = Math.min(6, Math.max(1, base * d / start)); apply(); e.preventDefault(); }
 else if (e.touches.length === 1 && start && typeof start === 'object') { tx = base.x + (e.touches[0].clientX - start.x); ty = base.y + (e.touches[0].clientY - start.y); apply(); e.preventDefault(); }
 }, { passive: false });
 stage.addEventListener('touchend', function (e) { if (!e.touches.length) { start = null; if (s <= 1.02) { s = 1; tx = 0; ty = 0; apply(); } } }, { passive: true });
 box.addEventListener('click', function (e) { if (e.target === box || e.target === stage) figZoomClose(); });
 console.warn('fig zoom open: ' + key);
}
window.__mdmFigZoomOpen = figZoomOpen;
window.__mdmFigZoomClose = figZoomClose;
function quizItemHTML(q, qi) {
 var hasO = Array.isArray(q.o) && q.o.length > 0;
 var t = q.type || (hasO ? "mcq" : "write");
 var h = '<div class="card" id="lqc' + qi + '"><div style="font-family:var(--fh);font-size:17px;margin-bottom:8px">' + txt(q.q) + '</div>';
 if (t === "mcq" && hasO) {
 h += (q.o || []).map(function (o, oi) {
 return '<button class="btn wide ghost qopt" style="background:transparent;color:var(--text);border:1px solid var(--line);box-shadow:none" id="lqo' + qi + '_' + oi + '" onclick="MDM.quizPick(' + qi + ',' + oi + ')">' + leadMk(o) + '</button>';
 }).join("");
 } else if (t === "fill") {
 h += '<input class="qin" id="lqi' + qi + '" placeholder="اكتب إجابتك في كلمتين" autocomplete="off" autocapitalize="off">' +
 '<button class="btn wide" style="margin-top:8px" onclick="MDM.quizCheck(' + qi + ',\'fill\')">تحقق من الإجابة</button>';
 } else {
 h += '<textarea class="qin" id="lqi' + qi + '" rows="3" placeholder="اكتب إجابتك بجملتين"></textarea>' +
 '<button class="btn wide" style="margin-top:8px" onclick="MDM.quizCheck(' + qi + ',\'write\')">اعرض الإجابة النموذجية</button>';
 }
 return h + '<div id="lqr' + qi + '"></div></div>';
 }
 function paras(t) {
 t = String(t == null ? "" : t);
 if (!t) return "";
 if (t.length < 700) return "<p>" + t + "</p>";
 var parts = t.split(/([.!؟])\s+/), out = [], buf = "";
 for (var i = 0; i < parts.length; i += 2) {
 var sent = parts[i] + (parts[i + 1] || "");
 buf += (buf ? " " : "") + sent;
 if (buf.length >= 420) { out.push(buf); buf = ""; }
 }
 if (buf) out.push(buf);
 return out.map(function (x) { return "<p>" + x + "</p>"; }).join("");
 }
 function urlsOf(L) {
 var seen = {}, out = [];
 function scan(v) {
 if (v == null) return;
 if (typeof v === "string") {
 var m = v.match(/https?:\/\/[^\s"'<>)]+/g);
 if (m) m.forEach(function (u) {
 u = u.replace(/[.,;،]+$/, "");
 if (!seen[u]) { seen[u] = 1; out.push(u); }
 });
 return;
 }
 if (Object.prototype.toString.call(v) === "[object Array]") { v.forEach(scan); return; }
 if (typeof v === "object") { Object.keys(v).forEach(function (k) { scan(v[k]); }); }
 }
 scan(L);
 return out;
 }
 function toast(msg) {
 var el = document.getElementById("mdmToast");
 if (!el) {
 el = document.createElement("div");
 el.id = "mdmToast";
 el.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:78px;z-index:99999;background:#231F1C;color:#FFF6E9;padding:10px 18px;border-radius:999px;font-size:14px;box-shadow:0 6px 20px rgba(0,0,0,.28);opacity:0;transition:opacity .18s;pointer-events:none;max-width:88vw;text-align:center";
 document.body.appendChild(el);
 }
 el.textContent = msg;
 el.style.opacity = "1";
 clearTimeout(window.__mdmToastT);
 window.__mdmToastT = setTimeout(function () { el.style.opacity = "0"; }, 1900);
 }
 var _readT = null;
 function readBar() {
 var bar = document.getElementById("mdmRead");
 if (!bar) {
 bar = document.createElement("div");
 bar.id = "mdmRead";
 bar.style.cssText = "position:fixed;top:0;right:0;height:3px;background:#F07827;z-index:99999;width:0;transition:width .08s linear;display:none";
 document.body.appendChild(bar);
 }
 return bar;
 }
 function readSetup(r) {
 var bar = readBar();
 var isLesson = r && (r.n === "lesson" || r.n === "clesson");
 if (!isLesson) { bar.style.display = "none"; return; }
 bar.style.display = "block";
 bar.style.width = "0%";
 var saved = (state.readPos || {})[r.id];
 if (saved) setTimeout(function () { try { window.scrollTo(0, saved); } catch (e) {} }, 60);
 }
 var _navLastY = 0;
 window.addEventListener("scroll", function () {
 var r = state.route, y = window.scrollY || 0;
 if (!r || r.n !== "sciLes") { document.body.classList.remove("navhide"); _navLastY = y; return; }
 if (y > _navLastY + 8 && y > 90) document.body.classList.add("navhide");
 else if (y < _navLastY - 8) document.body.classList.remove("navhide");
 _navLastY = y;
 }, { passive: true });
 window.addEventListener("scroll", function () {
 var r = state.route, bar = document.getElementById("mdmRead");
 if (!bar || bar.style.display === "none" || !r || (r.n !== "lesson" && r.n !== "clesson")) return;
 var dh = document.documentElement.scrollHeight - window.innerHeight;
 bar.style.width = (dh > 0 ? Math.min(100, Math.round(window.scrollY * 100 / dh)) : 0) + "%";
 if (_readT) clearTimeout(_readT);
 _readT = setTimeout(function () {
 if (!state.readPos) state.readPos = {};
 state.readPos[r.id] = window.scrollY;
 ss("readPos", state.readPos);
 }, 400);
 }, { passive: true });
 function backLabel() {
 var prev = state.stack.length ? state.stack[state.stack.length - 1] : null;
 var M = {
 home: "الرئيسية", center: "المركز", lesson: "الدرس", clesson: "الدرس", csec: "القسم",
 search: "البحث", library: "المكتبة", libCenter: "المكتبة", units: "الوحدات", exercise: "التمرين",
 session: "الوحدة", videos: "الفيديوهات", video: "الفيديو", favorites: "المفضلة", settings: "الإعدادات",
 profile: "الملف", curriculums: "المناهج", curriculum: "المنهج", visual: "الدرس المشروح", card: "الكارت"
 };
 return "→ " + (prev && M[prev.n] ? M[prev.n] : "رجوع");
 }
 function bandFromAge(age) {
 var a = String(age == null ? '' : age).replace(/[\u0660-\u0669]/g, function (ch) { return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(ch)); });
 var m = a.match(/\d+/); if (!m) return '';
 var n = parseInt(m[0], 10);
 if (n <= 8) return 'التأسيس';
 if (n <= 11) return 'البراعم';
 return 'تطوير الشباب';
}
function emptyBox(big, title, note) {
 return '<div class="empty-state"><span class="big" style="display:flex;justify-content:center;margin-bottom:8px;color:var(--accent2)">' + ico(big, 34) + '</span><b>' + title + '</b><div class="muted" style="margin-top:6px">' + note + "</div></div>";
 }
 function secHead(icon, title, extra) {
 return '<div class="sec"><h2 class="t">' + ico(icon, 17) + '<span>' + title + '</span></h2><span class="ln"></span>' + (extra ? '<span class="muted">' + extra + '</span>' : '') + '</div>';
 }
 function brand() {
 return '<div class="brand"><div class="logo">مِضمار</div><div class="brule"></div><div class="tag">مساحة العمل الرياضية</div></div>';
 }
 function searchBox(q, auto) {
 return '<div class="searchbox"><span style="color:var(--muted)">' + ico("search", 18) + '</span><input id="q"' + (auto ? ' autofocus' : '') + ' onfocus="window.__mdmWarmSearch&&__mdmWarmSearch()" placeholder="ابحث باسم تمرين أو هدف أو درس أو مصطلح" value="' + (q || "") + '" oninput="MDM.liveSearch(this.value)" onkeydown="if(event.key===\'Enter\'){MDM.search(this.value)}"></div>';
 }
var MIDMAR_APPS = [
 { id: "fcp", n: "مدرب كرة القدم المحترف", s: "موسوعة تدريب: خطط ووحدات ومصطلحات" },
 { id: "ftl", n: "معمل التكتيك", s: "لوحة تكتيك تفاعلية: مراكز وأسهم وخطط جاهزة" },
 { id: "plan", n: "مخطط التدريب والتحميل", s: "بناء خطة الحمل من الموسم للوحدة" },
 { id: "units", n: "الوحدات التدريبية", s: "وحدات الحصة كاملة بأجزائها" },
 { id: "fitplayer", n: "لياقة اللعب", s: "برنامج لياقة وتمارين وإحماء يوم المباراة" },
 { id: "phys", n: "فسيولوجيا التمرين", s: "وحدات فسيولوجيا مربوطة بالملعب" },
 { id: "biomech", n: "الميكانيكا الحيوية", s: "دروس وعضلات وحاسبات" },
 { id: "anatomy", n: "التشريح ثلاثي الأبعاد", s: "أعضاء وعضلات بمجسمات ثلاثية الأبعاد" },
 { id: "motionlab", n: "معمل حركة الميكانيكا", s: "دروس برسوم متحركة وتمارين" },
 { id: "sportsci", n: "جامعة علوم الرياضة", s: "منهج علوم رياضة كامل بفصول ومقررات ومراجع" },
 { id: "injury", n: "الإصابات والتأهيل", s: "إصابات وبروتوكولات تأهيل" },
 { id: "rehab", n: "التأهيل الرياضي برو", s: "بروتوكولات تأهيل ومراحل العودة للملعب", ic: "apps/rehab/icon.svg" },
 { id: "strength", n: "القوة والتحضير البدني", s: "مسارات وتمارين ومصادر" },
 { id: "nutrition", n: "التغذية الرياضية", s: "وحدات تغذية بمصادر وحاسبات" },
 { id: "test", n: "اختبارات وتقييم اللاعبين", s: "اختبارات مقيسة وبطاقات نتائج", ic: "apps/test/icon.png" },
 { id: "tracking", n: "متابعة أداء اللاعبين", s: "تقييم واختبارات ومراكز" },
 { id: "matchstudio", n: "استوديو تحليل المباريات", s: "تحليل المباراة: أحداث وإحصاءات وتقارير", ic: "apps/matchstudio/icon.png" },
 { id: "talentscout", n: "كشف المواهب", s: "تقييم اللاعبين واختيار المواهب بمعايير", ic: "apps/talentscout/icon-512.png" },
 { id: "academypro", n: "إدارة الأكاديمية برو", s: "أكاديمية كاملة: لاعبين وفرق واشتراكات" },
 { id: "coachpath", n: "مرجع المدرب", s: "مرجع المدرب: دروس ومسارات للمدربين المتدربين", ic: "apps/coachpath/icons/icon-512.webp" },
 { id: "motor", n: "أكاديمية التعلم الحركي", s: "تعلّم المهارة والتحكم الحركي" },
 { id: "acad", n: "أكاديمية المدربين", s: "مسار شهادات المدرب ودروس معتمدة" },
 { id: "psych", n: "علم النفس الرياضي", s: "دروس نفسية للاعب والمدرّب", ic: "apps/psych/icon.svg" }
 ];

 function homeA() {
 var h = '<div class="brandA"><span class="logoA">مِضمار</span><span class="hdate">' + arDateShort() + '</span></div>';
 h += planHomeCard(true);
 var _c0 = visibleCenters()[0];
 var sb = (window.MIDMAR_SB ? MIDMAR_SB.all().filter(function (x) { return x && x.done; }).length : 0);
 var rows = [
 { ic: "book", n: cntNum((LIB.drillIndex || []).length), u: "تمرين", t: "المكتبة", go: "MDM.openLibrary()" },
 { ic: "flask", n: cntNum(sciTotals().lessons), u: "درس", t: "علوم الرياضة", go: "MDM.openLesson('" + (firstLessonId() || "") + "')" },
 { ic: "building", n: cntNum(visibleCenters().length), u: "مركز", t: "المراكز", go: "MDM.openCenters()" },
 { ic: "layers", n: cntNum((LIB.unitIndex || []).length), u: "وحدة", t: "الوحدات", go: "MDM.openUnits()" },
 { ic: "clipboard", n: sb ? cntNum(sb) : "", u: "حصة", t: "بناء الحصة", go: "MDM.openMySessions()" },
 { ic: "football", n: cntNum(factsPerDay()), u: "معلومة", t: "معلومات الكورة", go: "MDM.openFacts()" }
 ];
 rows = rows.filter(function (x) { return String(x.n) !== ""; });
 h += '<div class="rowsA">' + rows.map(function (x) {
 var empty = false;
 return '<div class="rowA" onclick="' + x.go + '"><span class="ric">' + ti(x.ic, 20) + '</span>' +
 '<span class="rt">' + x.t + '</span>' +
 '<span class="rn' + (empty ? " empty" : "") + '">' + x.n + (x.u ? '<i class="rnu">' + x.u + '</i>' : "") + '</span>' +
 '<span class="rchev">‹</span></div>';
 }).join("") + '</div>';
 return h;
 }

 function logoSVG(sz) {
 return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
 '<rect x="3.2" y="7.4" width="25.6" height="17.2" rx="2.4" stroke="currentColor" stroke-width="1.7"/>' +
 '<path d="M16 7.4v17.2" stroke="currentColor" stroke-width="1.7"/>' +
 '<circle cx="16" cy="16" r="4.3" stroke="currentColor" stroke-width="1.7"/></svg>';
 }
 var PHASES = ["إحماء", "رئيسي", "تبريد"];
 function phaseOf(x) {
 var t = String((x && (x.type || x.section || x.title)) || "");
 if (/إحماء|احماء|تسخين|تهيئة/.test(t)) return 0;
 if (/تهدئة|تبريد|استشفاء|ختام/.test(t)) return 2;
 return 1;
 }
 function timelineC(items) {
 var by = [[], [], []];
 items.forEach(function (x, i) { by[phaseOf(x)].push({ x: x, i: i }); });
 var mins = function (list) { return list.reduce(function (a, o) { return a + (Number(o.x.minutes) || 0); }, 0); };
 var total = mins(items.map(function (x, i) { return { x: x, i: i }; }));
 var bar = total > 0 ? '<div class="tlBar">' + by.map(function (list, i) {
 var m = mins(list);
 if (!m) return "";
 return '<i class="p' + i + '" style="flex:' + m + '"></i>';
 }).join("") + '</div>' : "";
 var rows = by.map(function (list, i) {
 if (!list.length) return "";
 var m = mins(list);
 return '<div class="tlPh"><div class="tlPhH"><span class="tlPip p' + i + '"></span><b>' + PHASES[i] + '</b>' +
 (m ? '<span class="tlMin">' + m + ' دقيقة</span>' : '') + '</div>' +
 list.map(function (o) {
 return '<div class="tlIt" onclick="' + planOpenCmd(o.x, 0, o.i) + '"><span class="tlT">' + txt(o.x.title || "") + '</span>' +
 (o.x.minutes ? '<span class="tlD">' + o.x.minutes + ' د</span>' : '') + '</div>';
 }).join("") + '</div>';
 }).join("");
 return bar + rows;
 }
 function illSrc(key) {
 var M = window.MDM_ILL || {};
 return (M && key && M[key]) ? M[key] : "";
 }
 function illBox(key, kind, cls) {
 var c = cls ? ' ' + cls : '';
 var src = (window.MDM_ART || {})[key] || "";
 if (src) return '<img class="illImg' + c + '" src="' + src + '" alt="" loading="lazy">';
 var SZ = { illHero: [390, 219], illSq: [176, 176], illRow: [262, 148], illBig: [362, 222] };
 var sz = SZ[cls] || [390, 219];
 var _rn2 = (window.MDM_ROUTE && window.MDM_ROUTE.n) || '';
 var _dk = /^(exercise|videos|video|yt)$/.test(_rn2);
 var svg = (kind === 'hero' && window.MIDMAR_HERO_SCENE) ? window.MIDMAR_HERO_SCENE(sz[0], sz[1])
   : (window.MIDMAR_ILL_SVG ? MIDMAR_ILL_SVG(kind || 'pitch', sz[0], sz[1], _dk) : '');
 return '<span class="illFlat' + c + '">' + svg + '</span>';
 }
 function secCardC(cn, kind) {
 return '<div class="secCard" onclick="MDM.openCenter(\'' + cn.id + '\')">' + illBox('sec:' + cn.id, kind || 'library', 'illSq') +
 '<span class="secG"></span><span class="secN">' + cn.name + '</span></div>';
 }
 function heroWrapC(d) {
 if (!d) return "";
 var cmd = 'MDM.openExercise(\'' + d.id + '\')';
 return '<div class="heroWrap" onclick="' + cmd + '"><div class="heroSlot">' + illBox('hero', 'hero', 'illHero') + '</div>' +
 '<div class="heroInfo"><span class="heroKick">تمرين النهارده</span>' +
 '<span class="heroTitle">' + txt(d.name_ar || "") + '</span>' +
 '<span class="heroMeta">' + [d.players ? d.players + ' لاعب' : "", d.duration ? txt(d.duration) : ""].filter(Boolean).join(' · ') + '</span>' +
 '<span class="heroMeta" style="margin-top:4px;color:#8A4A12">' + escT(drillBenefit(d)) + '</span></div></div>';
 }
 function thumbFor(refId) {
 var items = (window.MIDMAR_YT_VIDEOS || {}).items || [];
 if (!refId) return "";
 for (var i = 0; i < items.length; i++) if (items[i].drill === refId && items[i].thumb) return items[i].thumb;
 return "";
 }
 function ringC(done, total, sz, label) {
 var s0 = sz || 62, r = (s0 - 9) / 2, c = 2 * Math.PI * r;
 var p = total ? Math.min(1, done / total) : 0;
 return '<span class="ringWrap" style="width:' + s0 + 'px;height:' + s0 + 'px">' +
 '<svg width="' + s0 + '" height="' + s0 + '" viewBox="0 0 ' + s0 + ' ' + s0 + '">' +
 '<circle cx="' + s0 / 2 + '" cy="' + s0 / 2 + '" r="' + r + '" fill="#F07827" stroke="#1A1000" stroke-width="2" stroke-opacity=".25"/>' +
 '<circle cx="' + s0 / 2 + '" cy="' + s0 / 2 + '" r="' + r + '" fill="none" stroke="#1A1000" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - p)).toFixed(1) + '" transform="rotate(-90 ' + s0 / 2 + ' ' + s0 / 2 + ')"/>' +
 '</svg><span class="ringTxt">' + (label || (done > 0 ? done + ' من ' + total : 'ابدأ')) + '</span></span>';
 }
 function pitchBack() {
 return '<svg class="pitchBack" viewBox="0 0 120 80" preserveAspectRatio="none" aria-hidden="true">' +
 '<rect x="2" y="2" width="116" height="76" rx="6" fill="none" stroke="currentColor" stroke-width="2"/>' +
 '<line x1="60" y1="2" x2="60" y2="78" stroke="currentColor" stroke-width="2"/>' +
 '<circle cx="60" cy="40" r="14" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
 }
 function cardC(it, i) {
 var cmd = planOpenCmd(it, i, 0) || "MDM.openToday(0)";
 var mins = it.minutes ? '<span class="cm">' + it.minutes + ' دقيقة</span>' : '';
 return '<div class="cardC" onclick="' + cmd + '">' + illBox('drill:' + (it.ref_id || ""), 'pitch', 'illRow') +
 '<span class="cg"></span><span class="cb"><span class="ct">' + txt(it.title || "") + '</span>' + mins + '</span></div>';
 }
 /* الفايدة: من داتا التمرين نفسها — الهدف (اللي بيتحسّن) + سبب وجوده لو مكتوب.
    مفيش نص مؤلَّف: كل كلمة جاية من حقول التمرين. */
 function drillImprove(d) {
 if (!d) return "";
 var g = String(d.goal || "").split(/[,،]/).map(function (x) { return String(x).trim(); }).filter(Boolean);
 return g.length ? ("بيحسّن: " + g.join(" · ")) : "";
 }
 /* سبب وجود التمرين في الداتا نفسها (why الطويل لو موجود، وإلا سبب التصنيف) */
 function drillReason(d) {
 if (!d) return "";
 return String(d.why || d.category_why || "").trim();
 }
 function drillBenefit(d) {
 var a = drillImprove(d), b = drillReason(d);
 return [a, b].filter(Boolean).join(" — ");
 }
 /* مراحل المكتبة لمرحلة المدرب: ١ التأسيس · ٢ البراعم · ٣ تطوير الشباب والشباب */
 function stagePhasesNow() {
 try {
  var P = window.MDM_PATH; if (!P || !P.todayNo || !P.days) return null;
  var tn = Number(P.todayNo()) || 1, ds = P.days() || [], d = null;
  for (var i = 0; i < ds.length; i++) if (ds[i].no === tn) { d = ds[i]; break; }
  if (!d) return null;
  var m = { 1: ["التأسيس"], 2: ["البراعم"], 3: ["تطوير الشباب", "الشباب"] };
  return m[Number(d.stage)] || (d.stageName ? [String(d.stageName)] : null);
 } catch (e) { return null; }
 }
 /* تمرين النهارده: تمرين من مستوى المدرب نفسه (مش أول عنصر في المصفوفة)، ومش واحد خلصه، وفيه فيديو */
 function featuredDrill() {
 var items = (window.MIDMAR_YT_VIDEOS || {}).items || [];
 var ph = stagePhasesNow();
 var vid = {}, i, d;
 for (i = 0; i < items.length; i++) if (items[i].drill && items[i].thumb && !vid[items[i].drill]) vid[items[i].drill] = items[i].thumb;
 var pool = (LIB.drillIndex || []).filter(function (x) { return !!vid[x.id]; });
 if (ph && ph.length) {
  var same = pool.filter(function (x) { return ph.indexOf(String(x.phase || "")) >= 0; });
  var fresh = same.filter(function (x) { return !drillIsDone(x.id); });
  if (fresh.length) return { d: fresh[0], th: vid[fresh[0].id] };
  if (same.length) return { d: same[0], th: vid[same[0].id] };
 }
 var notDone = pool.filter(function (x) { return !drillIsDone(x.id); });
 if (notDone.length) return { d: notDone[0], th: vid[notDone[0].id] };
 return pool.length ? { d: pool[0], th: vid[pool[0].id] } : null;
 }
 function vDrills(n) {
 var items = (window.MIDMAR_YT_VIDEOS || {}).items || [], out = [], seen = {};
 for (var i = 0; i < items.length && out.length < n; i++) {
 var id = items[i].drill;
 if (!id || seen[id] || !items[i].thumb) continue;
 var d = (LIB.drillIndex || []).filter(function (x) { return x.id === id; })[0];
 if (!d) continue;
 seen[id] = 1; out.push({ d: d, th: items[i].thumb });
 }
 return out;
 }
 function weeksC() {
 var days = planDays(), curDay = planDayNo(0);
 var curWeek = Math.floor((curDay - 1) / 7) + 1, total = Math.ceil(days.length / 7), list = [];
 for (var w = 1; w <= Math.min(total, 4); w++) {
 var from = (w - 1) * 7, to = Math.min(from + 7, days.length), secs = {}, cnt = 0;
 for (var i = from; i < to; i++) {
 var d = days[i]; if (!d) continue;
 (d.items || []).forEach(function (it) { if (it.section) secs[it.section] = 1; cnt++; });
 }
 list.push({ w: w, cur: w === curWeek, cnt: cnt, names: Object.keys(secs) });
 }
 return { list: list, cur: curWeek, total: total };
 }
 function chipsC() {
 var c = visibleCenters().slice(0, 5);
 return '<div class="chipsC">' + c.map(function (x) {
 return '<span class="chipC" onclick="MDM.openCenter(\'' + x.id + '\')">' + ti("building", 15) + '<span>' + x.name + '</span></span>';
 }).join("") + '</div>';
 }
 function homeC1() {
 var L = vDrills(3);
 var h = '<div class="hdrC"><span class="brandC">مِضمار</span><span class="dateC">' + arDateShort() + '</span></div>';
 h += L.map(function (x) {
 return '<div class="bigC" onclick="MDM.openExercise(\'' + x.d.id + '\')">' + illBox('drill:' + x.d.id, 'pitch', 'illBig') +
 '<span class="bigG"></span><span class="bigB"><span class="bigT">' + txt(x.d.name_ar || "") + '</span>' +
 '<span class="bigM">' + [x.d.players ? x.d.players + ' لاعب' : "", x.d.duration ? txt(x.d.duration) : ""].filter(Boolean).join(' · ') + '</span></span></div>';
 }).join("");
 h += '<div class="secC"><span class="secT">الأقسام</span></div><div class="secGrid">' + visibleCenters().slice(0, 4).map(function (c, i) { return secCardC(c, ['library', 'science', 'english', 'session'][i]); }).join("") + '</div>';
 return h;
 }
 function homeC2() {
 var G = vDrills(6);
 var day = planDay(0);
 var items = ((day && day.items) || []).filter(function (x) { return !/مكمل/.test(String(x.title || "") + String(x.section || "")); });
 var h = '<div class="hdrC"><span class="brandC">مِضمار</span><span class="dateC">' + arDateShort() + '</span></div>';
 h += '<div class="gridC">' + G.map(function (x) {
 return '<div class="sqC" onclick="MDM.openExercise(\'' + x.d.id + '\')">' + illBox('drill:' + x.d.id, 'pitch', 'illSq') +
 '<span class="sqG"></span><span class="sqT">' + txt(x.d.name_ar || "") + '</span></div>';
 }).join("") + '</div>';
 h += '<div class="secC"><span class="secT">خطة النهارده</span><span class="secA" onclick="MDM.openToday(0)">عرض الكل</span></div>';
 h += '<div class="hsC">' + items.slice(0, 6).map(function (x, i) { return cardC(x, i); }).join("") + '</div>';
 return h;
 }
 function heroDrillC() {
 var P = window.MIDMAR_LIBRARY_PACK || {}, C = P.centers || {}, k, i, ds, d, M, arr = [];
 for (k in C) {
 ds = (C[k] || {}).drills || [];
 for (i = 0; i < ds.length; i++) {
 d = ds[i];
 if (!d || !d.steps) continue;
 M = (window.MIDMAR_DRILL_MODEL ? MIDMAR_DRILL_MODEL(d) : null);
 if (!M || !M.setup || !M.setup.teams || !M.setup.teams[0]) continue;
 var a = M.setup.teams[0], b = M.setup.teams[1];
 if (a < 4 || b < 4 || a > 7 || b > 7) continue;
 arr.push({ d: d, sc: a + b + (M.action ? 4 : 0) + (M.setup.cones ? 1 : 0) + (M.setup.goals ? 1 : 0) });
 }
 }
 arr.sort(function (x, y) { return y.sc - x.sc; });
 if (!arr.length) return null;
 var top = arr.slice(0, 12), n = planDayNo(0) || 1;
 return top[(n - 1) % top.length].d;
 }
 function feedCard(o) {
 var av = o.av || "#F07827", ink = o.ink || "#ffffff";
 return '<div class="feedIt" onclick="' + o.go + '">' +
 '<div class="feedIm" style="background-image:url(' + o.img + ')">' +
 (o.badge ? '<span class="feedBd">' + o.badge + '</span>' : '') + '</div>' +
 '<div class="feedMeta"><span class="feedAv" style="background:' + av + '">' + mi(o.ic, 22, ink) + '</span>' +
 '<div class="feedTx"><h3 style="text-align:right;margin:0">' + o.t + '</h3><div class="feedMs" style="text-align:right">' + o.s + '</div></div></div></div>';
 }
function homeC3() {
 var _nm = function (x) { return !/مكمل/.test(String(x.title || "") + String(x.section || "")); };
 var _day = planDay(0), _items = ((_day && _day.items) || []).filter(_nm);
 var _dno = planDayNo(0) || 1;
 var _mins = _items.reduce(function (a, b) { return a + (Number(b && b.minutes) || 0); }, 0);
 var _done = _items.filter(function (x, i) { return planIsDone(0, i); }).length;
 var h = '<div class="feedTop"><div class="feedPill"><span>مِضمار</span><span class="feedDot"></span></div></div>';
 if (state.stage && state.stage.name) {
  var _stx = stagesList().filter(function (x) { return x.name === state.stage.name; })[0] || {};
  var _ageX = _stx.age ? ' · ' + String(_stx.age).replace(' سنة', '') : '';
  h += '<div style="margin:6px 0 2px"><span class="chip" style="cursor:pointer" onclick="MDM.stageChip()">' + state.stage.name + _ageX + ' · تغيير</span></div>';
 }
 var _mp = null; try { _mp = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { _mp = null; }
 if (_mp && _mp.pack && _mp.state !== "ready") h += mediaPackCard();
 /* الكارت الأول بيقود لبرنامج الفئة (حصص وحداتها) — المنهج العلمي تحت باسمه */
 var _bs = (function () { try { return bandSessions(); } catch (e) { return []; } })();
 var _bd = _bs.filter(function (x) { return bandSessionDone(x.key); }).length;
 var _bnext = _bs.filter(function (x) { return !bandSessionDone(x.key); })[0] || null;
 h += '<div class="startCard">' +
  (_bs.length
   ? ('<div class="startKick">برنامج ' + txt((state.stage && state.stage.name) || '') + ' · ' + cntNum(_bs.length) + ' حصة</div>' +
      '<div class="startSub">' + (_bnext ? ('الجلسة الجاية: الأسبوع ' + toAr(_bnext.week) + ' · ' + toAr(_bnext.minutes) + ' دقيقة') : 'خلصت كل حصص الفئة') + ' · خلّصت ' + cntNum(_bd) + ' من ' + cntNum(_bs.length) + '</div>' +
      '<button class="btn wide" onclick="MDM.openD50()">' + (_bd ? 'كمّل البرنامج' : 'ابدأ البرنامج') + '</button></div>')
   : ('<div class="startKick">خطة النهارده · يوم ' + cntNum(_dno) + '</div>' +
      '<div class="startSub">' + (_items.length ? (cntNum(_items.length) + ' ' + cntWord(_items.length, 'مهمة', 'مهمتين', 'مهام', 'مهمة') + (_mins ? ' · ' + cntNum(_mins) + ' ' + cntWord(_mins, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : '')) : 'مفيش مهام النهارده') + '</div>' +
      '<button class="btn wide" onclick="MDM.openToday(0)">' + (_done ? 'كمّل النهارده' : 'ابدأ') + '</button></div>')) +
  '<div class="startSub">' + (_items.length ? (cntNum(_items.length) + ' ' + cntWord(_items.length, 'مهمة', 'مهمتين', 'مهام', 'مهمة') + (_mins ? ' · ' + cntNum(_mins) + ' ' + cntWord(_mins, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : '')) : 'مفيش مهام النهارده') + '</div>' +
  '<button class="btn wide" onclick="MDM.openToday(0)">' + (_done ? 'كمّل النهارده' : 'ابدأ') + '</button></div>';
 if (_items.length) {
  h += '<div class="progC"><span class="progRing">' + ringC(_done, _items.length, 58, toAr(_done) + '/' + toAr(_items.length)) + '</span>' +
   '<span class="progBody"><span class="progT">' + ((_day && _day.topic) ? txt(_day.topic) : 'تقدّمك') + '</span>' +
   '<span class="progS">خلّصت ' + toAr(_done) + ' من ' + toAr(_items.length) + ' مهام</span></span></div>';
 }
 /* عدّاد دروس خلّصتها — منفصل عن عدّاد مهام خطة اليوم */
 try {
  var _dnAll = Object.keys(state.doneL || {}).filter(function (k) { return !/^[dp]:/.test(String(k)) && k.indexOf(':') < 0; }).length;
  if (_dnAll > 0) h += '<div class="muted" style="margin-top:8px">دروس خلّصتها: ' + cntNum(_dnAll) + '</div>';
 } catch (e) {}
 /* كمّل من حيث وقفت: آخر درس فتحه المستخدم ولسه مخلصهوش */
 try {
  var _resume = null, _hs = (state.hist || []).slice(0, 12);
  /* ١) آخر درس خلصه: نكمّل اللي بعده في نفس القسم */
  try {
   var _ds = doneStore() || {}, _lastId = null, _lastT = 0;
   Object.keys(_ds).forEach(function (k) {
    if (/^[dp]:/.test(String(k)) || String(k).indexOf(':') >= 0) return;
    var t = Number(_ds[k]) || 0;
    if (t > _lastT) { _lastT = t; _lastId = k; }
   });
   if (_lastId) {
    var _loc = lessonLoc(_lastId);
    var _nxt = null;
    if (_loc) _nxt = secLessons(_loc.cid, _loc.name).filter(function (x) { var d2 = false; try { d2 = isDoneK('lesson', x.id); } catch (e3) { d2 = !!state.doneL[x.id]; } return !d2; })[0];
    var _tid = _nxt ? _nxt.id : _lastId;
    var _ttl = _nxt ? (_nxt.ar || _nxt.title || _tid) : (lessonTitle(_lastId) || _lastId);
    _resume = { id: _tid, t: _ttl, s: (_loc && _loc.name) || '' };
   }
  } catch (e0) { console.warn('resume doneStore', e0 && e0.message); }
  for (var _ri = 0; _ri < _hs.length; _ri++) {
   var _rid = _hs[_ri];
   var _rd = false;
   try { _rd = isDoneK('lesson', _rid); } catch (e) { _rd = !!state.doneL[_rid]; }
   if (!_rid || _rd) continue;
   var _RL = planLessonById(_rid);
   if (_RL) { _resume = { id: _rid, t: _RL.ar || _rid, s: _RL.subjAr || '' }; break; }
   try { var _tt = lessonTitle(_rid) || ''; if (_tt) { _resume = { id: _rid, t: _tt, s: '' }; break; } } catch (e2) {}
  }
  if (_resume) {
   h += '<div class="card" style="margin:12px 0 0"><div class="ttl">كمّل من حيث وقفت</div>' +
    '<div class="sub" style="margin-top:4px">' + escT(_resume.t) + (_resume.s ? ' · ' + escT(_resume.s) : '') + '</div>' +
    '<button class="btn wide" style="margin-top:10px" onclick="MDM.openCLesson(\'' + _resume.id + '\')">افتح الدرس</button></div>';
  }
 } catch (e) {}
 try { var _due = window.MDM_REMINDERS ? MDM_REMINDERS.dueNow() : [];
  if (_due.length) h += '<button class="btn wide ghost" style="margin-top:10px" onclick="MDM.reminders()">عندك ' + cntNum(_due.length) + ' ' + cntWord(_due.length, 'تنبيه مستحق', 'تنبيهين مستحقين', 'تنبيهات مستحقة', 'تنبيه مستحق') + '</button>'; } catch (e) {}
 if (_items.length) {
  h += '<div class="feedSec"><span class="feedSecT">مهام النهارده</span><span class="feedAll" onclick="MDM.openToday(0)">افتح اليوم كامل</span></div>';
  h += '<div class="rowsC">' + _items.map(function (x, i) {
   var _dn = false; try { _dn = planIsDone(0, i); } catch (e) {}
   return '<div class="rowC" onclick="' + planOpenCmd(x, 0, i) + '"><span class="rt"' + (_dn ? ' style="opacity:.55;text-decoration:line-through"' : '') + '>' + txt(x.title || '') + '</span><span class="rchev">' + (_dn ? '✓' : '‹') + '</span></div>';
  }).join('') + '</div>';
 }
 var _d1 = planDay(1), _i1 = ((_d1 && _d1.items) || []).filter(_nm);
 h += '<div class="feedSec"><span class="feedSecT">بكرة</span><span class="feedAll" onclick="MDM.openToday(1)">اعرض بكره</span></div>';
 h += '<div class="rowsC"><div class="rowC" onclick="MDM.openToday(1)"><span class="rt">' + (_i1.length ? ('يوم ' + cntNum(_dno + 1) + ' · ' + txt(_i1[0].title || '') + (_i1.length > 1 ? ' و' + cntNum(_i1.length - 1) + ' غيرها' : '')) : 'مفيش بنود لبكرة') + '</span><span class="rchev">‹</span></div></div>';
 return h;
}

function homeC() {
 var day = planDay(0);
 var items = ((day && day.items) || []).filter(function (x) { return !/مكمل/.test(String(x.title || "") + String(x.section || "")); });
 var done = items.filter(function (x, i) { return planIsDone(0, i); }).length;
 var F = featuredDrill();
 var h = '<div class="hdrC"><span class="brandC">مِضمار</span><span class="dateC">' + arDateShort() + '</span></div>';
 if (F) h += heroWrapC(F.d);
 h += '<div class="progC"><span class="progRing">' + ringC(done, items.length, 58) + '</span>' +
 '<span class="progBody"><span class="progT">خطة النهارده</span><span class="progS">' + (toAr(done) + ' من ' + toAr(items.length) + ' خلصوا') + '</span></span>' +
 '<button class="progBtn" onclick="MDM.openToday(0)">افتح</button></div>';
 if (items.length) {
 h += '<div class="secC"><span class="secT">أجزاء الحصة</span><span class="secA" onclick="MDM.openToday(0)">عرض الكل</span></div>';
 h += '<div class="hsC">' + items.slice(0, 6).map(function (x, i) { return cardC(x, i); }).join("") + '</div>';
 }
 var _c0 = visibleCenters()[0];
 var sb = (window.MIDMAR_SB ? MIDMAR_SB.all().filter(function (x) { return x && x.done; }).length : 0);
 var rows = [
 { ic: "book", n: cntNum((LIB.drillIndex || []).length), t: "المكتبة", go: "MDM.openLibrary()" },
 { ic: "flask", n: cntNum(sciTotals().lessons), t: "علوم الرياضة", go: "MDM.openLesson('" + (firstLessonId() || "") + "')" },
 { ic: "building", n: cntNum(visibleCenters().length), t: "المراكز", go: "MDM.openCenters()" },
 { ic: "layers", n: cntNum((LIB.unitIndex || []).length), t: "الوحدات", go: "MDM.openUnits()" },
 { ic: "clipboard", n: sb ? cntNum(sb) : "", t: "بناء الحصة", go: "MDM.openMySessions()" },
 { ic: "football", n: cntNum(factsPerDay()), t: "معلومات الكورة", go: "MDM.openFacts()" }
 ];
 h += '<div class="secC"><span class="secT">الأقسام</span></div>';
 rows = rows.filter(function (x) { return String(x.n) !== ""; });
 h += '<div class="rowsC">' + rows.map(function (x) {
 var empty = false;
 return '<div class="rowC" onclick="' + x.go + '"><span class="ric">' + ti(x.ic, 20) + '</span><span class="rt">' + x.t + '</span>' +
 '<span class="rn' + (empty ? " empty" : "") + '">' + x.n + '</span><span class="rchev">‹</span></div>';
 }).join("") + '</div>';
 return h;
 }
 function homeB() {
 var day = planDay(0), items = ((day && day.items) || []).filter(function (x) { return !/مكمل/.test(String(x.title || "") + String(x.section || "")); });
 var first = items[0] || null;
 var _c0 = visibleCenters()[0];
 var h = '<div class="hdrB"><div class="logoB">مِضمار</div><div class="tagB">' + arDateShort() + '</div></div>';
 h += '<div class="heroB" onclick="' + (first ? planOpenCmd(first, 0, 0) : "MDM.openToday(0)") + '">';
 h += '<div class="kickerB">خطة النهارده</div><div class="coachB">محمد علي · يوم ' + cntNum(day ? planDayNo(0) : 1) + '</div>';
 h += '<div class="titleB">' + (first ? txt(first.title || "") : "خطة النهارده") + '</div>';
 if (first) h += '<div class="subB">' + txt(first.section || first.type || "") + (first.minutes ? ' · ' + cntNum(first.minutes) + ' ' + cntWord(first.minutes, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : '') + '</div>';
 h += '<div class="ctaB">افتح</div></div>';
 var list = [
 { t: "المكتبة", s: cntNum((LIB.drillIndex || []).length) + " " + cntWord((LIB.drillIndex || []).length, 'تمرين', 'تمرينين', 'تمارين', 'تمرين') + " مفلتر بالسن والمساحة", go: "MDM.openLibrary()" },
 { t: "علوم الرياضة", s: cntNum(sciTotals().lessons) + " " + cntWord(sciTotals().lessons, 'درس', 'درسين', 'دروس', 'درس') + " بمراجع", go: "MDM.openLesson('" + (firstLessonId() || "") + "')" },
 { t: "المراكز", s: cntNum(realCenters().length) + " " + cntWord(realCenters().length, 'مركز', 'مركزين', 'مراكز', 'مركز') + " بتمارينها ودروسها", go: "MDM.openCenters()" },
 { t: "الوحدات", s: cntNum((LIB.unitIndex || []).length) + " " + cntWord((LIB.unitIndex || []).length, 'وحدة', 'وحدتين', 'وحدات', 'وحدة') + " تدريبية كاملة", go: "MDM.openUnits()" },
 { t: "بناء الحصة", s: "اجمع تمارينك واطبع ورقة الحصة", go: "MDM.openMySessions()" },
 { t: "معلومات الكورة", s: "معلومات اليوم بتتغير بالتاريخ", go: "MDM.openFacts()" }
 ];
 h += '<div class="listB">' + list.map(function (x) {
 return '<div class="rowB" onclick="' + x.go + '"><div><div class="tb">' + x.t + '</div><div class="sb">' + x.s + '</div></div><span class="chevB">‹</span></div>';
 }).join("") + '</div>';
 /* المراكز الجانبية: كل مركز باسمه والأقسام اللي جواه — الرقم من الليستة نفسها */
 var _nf = nonFootballCenters();
 if (_nf.length) {
  h += '<div class="section-title"><h2>المراكز الجانبية</h2><span class="muted">' + arCount(_nf.length, "مركز واحد", "مركزان", "مراكز", "مركز") + '</span></div>';
  h += _nf.map(function (c) {
   var secs = centerSectionNames(c.id);
   var nl = libLessons(c.id);
   var sub = (nl ? nLess(nl) : '') + (secs.length ? (nl ? ' · ' : '') + secs.slice(0, 3).join(' · ') + (secs.length > 3 ? ' …' : '') : '');
   return '<div class="rowB" onclick="MDM.openCenter(\'' + c.id + '\')"><div><div class="tb">' + txt(c.name || '') + '</div><div class="sb">' + sub + '</div></div><span class="chevB">‹</span></div>';
  }).join("");
 }
 return h;
 }

 function arDateShort() {
 var d = new Date();
 var m = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
 return cntNum(d.getDate()) + " " + m[d.getMonth()];
 }
 /* أول درس = أول درس في خطة النهارده، مش أول عنصر في فهرس المركز */
 function firstLessonId() {
 var day = planDay(0), items = (day && day.items) || [];
 for (var i = 0; i < items.length; i++) {
  var it = items[i];
  if (it && it.ref_id && it.app !== "talentscout") return it.ref_id;
 }
 var c2 = ((LIB.centers || {}).c2 || {}).lessons || [];
 return c2.length && c2[0].id ? c2[0].id : null;
 }

 /* ===== حزمة فيديوهات التمارين: بتتنزّل مرة واحدة على الجهاز =====
    الفيديوهات مش جوه الـAPK. الجسر الأصلي بيحمّلها ويحفظها، والصفحة بتقرأها من نفس المسار. */
 function mediaPackState() {
   try {
     if (!window.MidmarNative || !MidmarNative.mediaStatus) return null;
     var raw = MidmarNative.mediaStatus();
     return raw ? JSON.parse(raw) : null;
   } catch (e) { return null; }
 }
 function mpMB(bytes) {
   try { return cntNum(Math.round(Number(bytes) / 1048576)); } catch (e) { return "?"; }
 }
 MDM.mediaPackState = function () { return mediaPackState(); };
 MDM.mpBlock = mpBlock;
 MDM.rerender = function () { try { render(); } catch (e) { } };
 MDM.clFilter = function (v) { state.clFilter = v; try { render(); } catch (e) { } };
 MDM.mlabSet = mlabSet; MDM.mlabTick = mlabToggle; MDM.mlabReveal = function () { var e = document.getElementById("mlab-rev"); if (e) e.style.display = "block"; };
 function mediaPackCard() {
   var st = mediaPackState();
   if (!st) return "";
   /* لو التنزيل شغال في الخلفية، الشاشة تقرا النسبة من الخدمة مش من الذاكرة */
   if (st.busy === true && window.__mpBusy !== true) { window.__mpBusy = true; window.__mpErr = false; window.__mpPct = (typeof st.pct === "number" ? st.pct : -1); }
   if (st.busy === false && window.__mpBusy === true) { window.__mpBusy = false; window.__mpErr = (st.err === true); }
   if (st.pack && st.state === "ready") return "";
   return mpBlock(st, "فيديوهات التمارين", "نزّلها مرة واحدة، وبعد كده بتشتغل من غير نت.");
 }
 /* كارت الحزمة بحالاته: مش نازلة · بتنزل بالتقدّم والإيقاف · وقفت · جاهزة */
 function mpBlock(st, title, sub) {
   /* الشريط يقرا الحالة الحقيقية من الخدمة على أي شاشة، مش بس على شاشة الحزمة */
   if (st && st.busy === true && window.__mpBusy !== true) { window.__mpBusy = true; window.__mpErr = false; window.__mpPct = (typeof st.pct === "number" ? st.pct : -1); }
   if (st && st.busy === false && window.__mpBusy === true) { window.__mpBusy = false; window.__mpErr = (st.err === true); }
   /* لو التطبيق اتقفل والنزيل كان وقف، الحالة تفضل «وقف» مش ترجع لزرار التنزيل */
   if (st && st.busy === false && st.err === true && window.__mpBusy !== true && window.__mpErr !== true) { window.__mpErr = true; if (typeof st.pct === "number") window.__mpPct = st.pct; }
   var busy = window.__mpBusy === true;
   var pct = (window.__mpPct === undefined ? -1 : window.__mpPct);
   var total = st && st.packBytes ? st.packBytes : 0;
   var doneB = (total && pct > 0) ? Math.round(total * pct / 100) : 0;
   var h = '<div class="mpCard"><div class="mpT">' + title + '</div>';
   if (busy) {
     h += '<div class="mpS">' + (pct < 0 ? "بيفك الحزمة…" : ("نزّل " + mpMB(doneB) + " من " + mpMB(total) + " ميجا · " + pctNum(pct))) + '</div>';
     h += '<div class="mpBar"><i style="width:' + (pct < 0 ? 6 : Math.max(2, Math.min(100, pct))) + '%"></i></div>';
     h += '<button class="mpBtn ghost" onclick="MDM.cancelMediaPack()">إيقاف</button>';
   } else if (window.__mpErr) {
     h += '<div class="mpS">النزيل وقف' + (total ? ' بعد ' + mpMB(doneB) + ' من ' + mpMB(total) + ' ميجا' : '') + '. اتأكد من النت وكمّل من حيث وقف.</div>';
     h += '<div class="mpBar"><i style="width:' + Math.max(2, Math.min(100, pct)) + '%"></i></div>';
     h += '<button class="mpBtn" onclick="MDM.startMediaPack()">كمّل من حيث وقف</button>';
   } else {
     h += '<div class="mpS">' + (sub || "") + (total ? ' الحجم ' + mpMB(total) + ' ميجا.' : '') + '</div>';
     h += '<button class="mpBtn" onclick="MDM.startMediaPack()">نزّل الكل' + (total ? ' · ' + mpMB(total) + ' ميجا' : '') + '</button>';
   }
   return h + '</div>';
 }
 MDM.startMediaPack = function () {
   var st = mediaPackState() || {};
   try {
     if (window.MidmarNative && MidmarNative.isWifi && !MidmarNative.isWifi()) {
       var mb = st.packBytes ? mpMB(st.packBytes) : "?";
       if (!window.confirm("إنت مش على واي فاي. الحزمة " + mb + " ميجا هتتحسب من باقة النت. تنزّل؟")) return;
     }
   } catch (e) { }
   window.__mpBusy = true; window.__mpErr = false;
   if (window.__mpPct === undefined || window.__mpPct >= 100) window.__mpPct = 0;
   try { render(); } catch (e) { }
   try { MidmarNative.downloadMedia(); } catch (e) { window.__mpBusy = false; window.__mpErr = true; try { render(); } catch (e2) { } }
 };
 MDM.startMediaDelta = function () {
  window.__mpBusy = true; window.__mpErr = false;
  if (window.__mpPct === undefined || window.__mpPct >= 100) window.__mpPct = 0;
  try { render(); } catch (e) { }
  try {
    if (window.MidmarNative && MidmarNative.downloadMediaDelta) MidmarNative.downloadMediaDelta();
    else throw new Error("no bridge");
  } catch (e) { window.__mpBusy = false; window.__mpErr = true; try { render(); } catch (e2) { } }
};
MDM.cancelMediaPack = function () {
   try { if (window.MidmarNative && MidmarNative.cancelMedia) MidmarNative.cancelMedia(); } catch (e) { }
   window.__mpBusy = false; window.__mpErr = true;
   try { render(); } catch (e) { }
 };
 /* تقدّم التنزيل بيتحدّث في مكانه (نص + عرض الشريط) في rAF واحدة،
    من غير إعادة رسم الشاشة كلها — ده اللي كان بيعمل رعشة. */
 var __mpRAF = 0;
 function mpPaint() {
   if (__mpRAF) return;
   __mpRAF = requestAnimationFrame(function () {
     __mpRAF = 0;
     var cards = document.querySelectorAll('.mpCard');
     if (!cards.length) return;
     var st = null; try { st = mediaPackState() || {}; } catch (e) { st = {}; }
     var total = st.packBytes || 0;
     var busy = window.__mpBusy === true;
     var pct = (window.__mpPct === undefined ? -1 : window.__mpPct);
     var doneB = (total && pct > 0) ? Math.round(total * pct / 100) : 0;
     for (var i = 0; i < cards.length; i++) {
       var sEl = cards[i].querySelector('.mpS'), bar = cards[i].querySelector('.mpBar > i');
       if (sEl && busy) sEl.textContent = (pct < 0 ? "بيفك الحزمة…" : ("نزّل " + mpMB(doneB) + " من " + mpMB(total) + " ميجا · " + pctNum(pct)));
       if (bar) bar.style.width = (pct < 0 ? 6 : Math.max(2, Math.min(100, pct))) + '%';
     }
   });
 }
 MDM.mpPaint = mpPaint;
 MDM.mediaProgress = function (pct, state) {
   var wasBusy = window.__mpBusy === true;
   if (state === "done") { window.__mpPct = 100; window.__mpBusy = false; window.__mpErr = false; }
   else if (state === "error") { window.__mpBusy = false; window.__mpErr = true; }
   else { window.__mpPct = pct; window.__mpBusy = true; }
   /* الحالة اتغيّرت (خلص/وقف) محتاجة إعادة رسم مرة واحدة؛ التقدّم العادي بيتحدّث في مكانه */
   if (state === "done" || state === "error" || wasBusy !== (window.__mpBusy === true)) { try { render(); } catch (e) { } return; }
   mpPaint();
 };

 /* ===== حزمة ٢: فيديوهات الأيام ١-٣٠، بحالة وشريط تقدّم مستقلين ===== */
 function dayPackState() {
   try {
     if (!window.MidmarNative || !MidmarNative.dayStatus) return null;
     var raw = MidmarNative.dayStatus();
     return raw ? JSON.parse(raw) : null;
   } catch (e) { return null; }
 }
 function dayVideoBytes(day) {
   try { if (window.MidmarNative && MidmarNative.dayVideoBytes) { var _b = Number(MidmarNative.dayVideoBytes(day)) || 0; if (_b) return _b; } } catch (e) {}
   try { var _bb = Number((window.MDM_DAY_VIDEO_BYTES || {})[day] || 0); if (_bb) return _bb; } catch (e) {}
   return 0;
 }
 function dayMB(b) { var m = Math.round((Number(b) || 0) / 1048576); return cntNum(m < 1 ? 1 : m); }
 function dayFilesCount() {
   try { if (window.MidmarNative && MidmarNative.dayStatus) { var x = JSON.parse(MidmarNative.dayStatus()); return Number(x.files) || 0; } } catch (e) {}
   return 0;
 }
 /* كارت «فيديو اليوم» بالتنزيل اتشال: ملفات الميديا مش في الحزمة، والكارت كان بيوعد بحاجة مش موجودة. */
 /* كارت فيديو اليوم على يوتيوب: بيظهر بس لليوم اللي له فيديو مسجّل في data/lesson-videos-data.js.
    مفيش تنزيل ومفيش وعد بأوفلاين — الزر بيفتح يوتيوب بره التطبيق. */
 /* رقم واحد لبنود خطة اليوم: كل الشاشات بتقراه من هنا */
 function sessionNoteCard(sid) {
  var k = 'mdm_snote_' + String(sid || '');
  var v = ''; try { v = localStorage.getItem(k) || ''; } catch (e) { v = ''; }
  return '<div class="card" style="margin-top:12px"><div class="ttl" style="margin-bottom:6px">ملاحظة بعد الحصة</div>' +
    '<div class="muted" style="line-height:1.8;margin-bottom:8px">إيه اللي نفع؟ إيه اللي تغيّر؟ ده اللي هيبني الحصة الجاية.</div>' +
    '<textarea id="snote" rows="3" placeholder="اكتب ملاحظتك هنا" style="width:100%;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:10px;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95)">' + String(v).replace(/[&<>]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]; }) + '</textarea>' +
    '<button class="btn wide" style="margin-top:8px" onclick="MDM.saveSessionNote(\'' + String(sid || '').replace(/'/g, '') + '\')">حفظ الملاحظة</button></div>';
}
function todayPlanCount(off) {
   /* عدد المهام القابلة للتعليم في يوم الخطة — رقم واحد لكل الشاشات */
   try {
     var no = planDayNo(off || 0);
     var d = (d50Doc().days || []).filter(function (x) { return +x.day === +no; })[0];
     if (!d) return 0;
     var st = d50DayCardStats(d);
     return (st && st.total) ? st.total : 0;
   } catch (e) { return 0; }
 }
 MDM.todayPlanCount = todayPlanCount;
 /* نص عدد المهام: «مهمة واحدة» · «٢ مهام» — مش «٢ مهمتين» */
 function taskTxt(n) {
   var v = Number(n) || 0;
   if (v <= 0) return 'مفيش مهام';
   if (v === 1) return 'مهمة واحدة';
   return cntNum(v) + ' مهام';
 }
 MDM.taskTxt = taskTxt;
 function todayPlanDone(off) {
   try {
     var no = planDayNo(off || 0);
     var d = (d50Doc().days || []).filter(function (x) { return +x.day === +no; })[0];
     if (!d) return 0;
     /* نفس عدّاد الكروت: المهمة بتتحسب لما كل بنودها تخلص، مش عدد البنود */
     var cs0 = d50DayCardStats(d);
     return (cs0 && cs0.done) || 0;
   } catch (e) { return 0; }
 }
 MDM.todayPlanDone = todayPlanDone;
 /* صف فيديو اليوم: نفس مكوّن الصفوف اللي بتشتغل في شاشة اليوم، بيفتح يوتيوب بره التطبيق */
 function dayYtRow(no) {
   var V = null;
   try { V = (window.MDM && MDM.dayVideo) ? MDM.dayVideo(no) : null; } catch (e) { V = null; }
   if (!V || !String(V.video_id || "").trim()) return "";
   var e3 = function (x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
   var sub = [];
   if (V.channel) sub.push('<span dir="ltr">' + e3(V.channel) + '</span>');
   if (V.duration) sub.push(e3(fixDigits(String(V.duration))));
   sub.push('بيفتح على يوتيوب');
   return '<div class="row" onclick="MDM.openDayYt(\'' + e3(String(V.video_id)).replace(/'/g, '') + '\', ' + no + ')">' +
     '<div><div class="ttl">فيديو يشرح المعلومة</div><div class="sub">' + sub.join(' · ') + '</div></div><span>‹</span></div>';
 }
 MDM.dayYtRow = dayYtRow;
 /* مِضمار — مشغّل يوتيوب جوه التطبيق، ولو مفيش نت بيبان لينك بديل مش شاشة فاضية */
function dayYtView(vid, day) {
  var v = String(vid || '').replace(/[^A-Za-z0-9_-]/g, '');
  var u = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v);
  var e = 'https://www.youtube.com/embed/' + encodeURIComponent(v) + '?autoplay=0&playsinline=1&rel=0';
  if (!v) return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><div class="muted">الفيديو مش متاح.</div>';
  var V = null;
  try { V = (window.MDM && MDM.dayVideo) ? MDM.dayVideo(day || 0) : null; } catch (er) { V = null; }
  var ttl = V && String(V.video_id) === v ? String(V.title_ar || V.title || '') : '';
  var ch = V && String(V.video_id) === v ? String(V.channel || '') : '';
  return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>' +
    '<h1>فيديو يشرح المعلومة</h1>' +
    (ttl ? '<div class="ytSecT" style="margin-bottom:6px">' + txt(ttl) + '</div>' : '') +
    (ch ? '<div class="muted" style="margin-bottom:10px"><span dir="ltr">' + txt(ch) + '</span></div>' : '') +
    '<div style="position:relative;padding-top:56.25%;background:#000;border-radius:14px;overflow:hidden">' +
      '<iframe src="' + e + '" style="position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;border:0" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>' +
    '</div>' +
    '<div class="muted" style="margin-top:12px;line-height:1.9">الفيديو بيفتح جوه التطبيق ومحتاج نت. لو الشاشة فوق فاضية أو مكتوب «Video unavailable»، افتحه على يوتيوب من اللينك ده.</div>' +
    '<a class="btn" style="display:inline-block;margin-top:10px;text-decoration:none" href="' + u + '" target="_blank" rel="noopener">افتح على يوتيوب</a>';
}
function dayYtCard(no) {
   var V = null;
   try { V = (window.MDM && MDM.dayVideo) ? MDM.dayVideo(no) : null; } catch (e) { V = null; }
   if (!V || !String(V.video_id || "").trim()) return "";
   var e2 = function (x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
   var ch = String(V.channel || ""), dur = String(V.duration || ""), ttl = String(V.title_ar || V.title || "");
   var what = String(V.summary_ar || "");
   var _href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(String(V.video_id));
   return '<div class="mvcCard dayYtCard" style="display:block">' +
     '<h2>فيديو يشرح المعلومة</h2>' +
     '<div class="ytSecT" style="margin-bottom:6px">' + e2(ttl) + '</div>' +
     '<div class="muted" style="line-height:1.9;margin-bottom:8px">' +
       (ch ? '<span dir="ltr">' + e2(ch) + '</span>' : '') + (dur ? ' · ' + e2(fixDigits(dur)) : '') +
       ' · بيتشغّل جوه التطبيق، ومحتاج نت</div>' +
     (what ? '<div style="line-height:1.95;margin-bottom:10px">' + e2(what) + '</div>' : '') +
     '<button class="btn" style="margin-top:2px" onclick="MDM.openDayYt(\'' + e2(String(V.video_id)).replace(/'/g, '') + '\',' + (+no || 0) + ')">شغّل الفيديو جوه التطبيق</button>' +
     '<div style="margin-top:8px"><a class="btn ghost" style="display:inline-block;text-decoration:none" href="' + _href + '" target="_blank" rel="noopener">افتحه على يوتيوب</a></div>' +
     '<div class="muted" dir="ltr" style="margin-top:4px;font-size:12px;word-break:break-all">' + _href + '</div></div>';
 }
 MDM.openDayYt = function (vid, day) { go({ n: "dayyt", id: String(vid || ""), d: +(day || 0) }); };
MDM.dayYtCard = dayYtCard;
 MDM.playDayNative = function (day) { if (window.MidmarNative && MidmarNative.openDayVideo) MidmarNative.openDayVideo(day); };
 function dayDiagnostics() {
   try {
     if (!window.MidmarNative || !MidmarNative.dayDiagnostics) return '';
     var x = JSON.parse(MidmarNative.dayDiagnostics());
     var last = '';
     if (x.lastDay) {
       var ls = String(x.lastState || '');
       var what = ls === 'ready' ? 'اتفتح' : (ls === 'missing' ? 'مش موجود على الجهاز' : (ls === 'cancelled' ? 'التنزيل اتوقف' : (ls === 'download-failed' ? 'التنزيل مكملش' : 'الملف موجود، بس التشغيل فشل' + (ls.indexOf('error:') === 0 ? ' (' + escT(ls.slice(6)) + ')' : ''))));
       last = '<div>آخر محاولة: يوم ' + cntNum(x.lastDay) + '، ' + what + '</div>';
     }
     return '<div class="muted dayPackDiagnostics" style="margin:8px 0;line-height:1.9">فيديوهات الأيام على الجهاز: ' +
       cntNum(x.files) + ' من ' + cntNum(x.total) + (x.bytes ? ' · ' + dayMB(x.bytes) + ' ميجا' : '') +
       '<div>كل يوم بيتنزّل لوحده من صفحته، والحجم الكلي لو نزّلتهم كلهم ' + dayMB(x.expectedBytes) + ' ميجا.</div>' +
       '<div dir="ltr" class="nov" style="overflow-wrap:anywhere">' + escT(x.path) + '</div>' + last + '</div>';
   } catch (e) { return ''; }
 }
 MDM.dayPackReady = function () {
   var st = dayPackState();
   return !!(st && st.state === "ready");
 };
 var dayPackWatchKey = '';
 /* الشاشة دي بس اللي بتتابع التشخيص، وكل ٣ ثواني بدل ١٫٥ — والرسم بيحصل لما الرقم يتغيّر فعلاً */
 setInterval(function () {
   if (document.hidden) return;
   if (!document.querySelector('.dayPackDiagnostics')) return;
   var st = dayPackState(); if (!st) return;
   var key = [st.state, st.files, st.bytes].join(':');
   if (key === dayPackWatchKey) return;
   dayPackWatchKey = key;
   render();
 }, 3000);
 MDM.mediaProgress2 = function (pct, state) {
   var wasBusy = window.__mpBusy === true;
   if (state === "done") { window.__dpPct = 100; window.__dpBusy = false; window.__dpErr = false; window.__mpPct = 100; window.__mpBusy = false; window.__mpErr = false; }
   else if (state === "error") { window.__dpBusy = false; window.__dpErr = true; window.__mpBusy = false; window.__mpErr = true; }
   else { window.__dpPct = pct; window.__dpBusy = true; window.__mpPct = pct; window.__mpBusy = true; }
   if (state === "done" || state === "error" || wasBusy !== (window.__mpBusy === true)) { try { render(); } catch (e) { } return; }
   mpPaint();
 };

 function home() { return homeC3(); }
 function homeOLD() {
 if (!state.homeV) { try { var _hv = localStorage.getItem("homeV"); state.homeV = (_hv === "B" || _hv === "C" || _hv === "C1" || _hv === "C2" || _hv === "C3") ? _hv : "C3"; } catch (e) { state.homeV = "A"; } }
 if (state.homeV === "C1") return homeC1();
 if (state.homeV === "C2") return homeC2();
 if (state.homeV === "C3") return homeC3();
 if (state.homeV === "C") return homeC();
 return (state.homeV === "B") ? homeB() : homeA();
 }
 function center(id, kind) {
 var c = centerById(id); if (!c) return "";
 var K = kind || "";
 var _cAll = IDX.lessonIndex.filter(function (l) { return l.centers.indexOf(id) >= 0; });
 var lessons = _cAll.filter(function (l) { return !l.drill; });   /* دروس المركز */
 var cDrills = _cAll.filter(function (l) { return l.drill; });    /* تمارين المركز الحقيقية */
 var h = K ? '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>' : "";
 h += '<h1 style="display:flex;align-items:center;gap:8px">' + ico(c.key, 26) + c.name + "</h1>";
 var cd = state.centers[id];
 var _libC = (LIB.centers[id] && LIB.centers[id].lessons) || [];
 var capps = (c.apps || []).map(function (x) { return MIDMAR_APPS.filter(function (a) { return a.id === x; })[0]; }).filter(Boolean);
 var cUnits = (LIB.centers[id] && LIB.centers[id].units) || [];
 var cLess = (LIB.centers[id] && LIB.centers[id].lessons) || [];

 var _cdr = allDrills().filter(function (d) { return d.center === id; });
 if (_cdr.length && (!K || K === "secs")) {
 var _done = _cdr.filter(function (d) { return drillIsDone(d.id); }).length;
 h += '<div class="card" style="margin:8px 0 14px"><div class="muted">تمارين المركز</div>' +
 (_done
 ? '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-top:4px"><div class="pbig">' + cntNum(_done) + ' من ' + cntNum(_cdr.length) + '</div><div class="muted">خلصت</div></div>' +
 '<div class="pbar" style="margin:8px 0 0"><i style="width:' + Math.round(_done * 100 / _cdr.length) + '%"></i></div>'
 : '<div class="pbig" style="margin-top:4px">' + cntNum(_cdr.length) + ' تمرين</div>') + '</div>';
 h += '<div class="section-title"><h2>الفئات العمرية</h2><span class="muted">' + cntNum(shownBands().filter(function (b) { return bandDrills(b.id).length; }).length) + ' فئات</span></div>';
 h += shownBands().map(function (b) {
 var list = bandDrills(b.id);
 if (!list.length && !(state.stage && state.stage.id === b.id)) return '';
 var dn = list.filter(function (d) { return drillIsDone(d.id); }).length;
 var pct = list.length ? Math.round(dn * 100 / list.length) : 0;
 return '<div class="row" onclick="MDM.openDrillBand(\'' + b.id + '\')" style="padding:16px 14px;align-items:center">' +
 '<div style="flex:1;min-width:0"><div class="ttl" style="font-size:calc(var(--base)*1.08)">' + b.name + '</div>' +
 '<div class="sub">' + nDrill(list.length) + (dn ? ' · خلصت ' + toAr(dn) + ' (' + cntNum(pct) + '%)' : '') + '</div>' +
 (dn ? '<div class="pbar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>' : '') + '</div>' +
 '<span class="rowchev" style="margin-inline-start:10px">' + mi("chevron_left", 24) + '</span></div>';
 }).join("");
 var _ageOpts = [5, 8, 11, 12, 13, 14, 16, 18];
 if (allDrills().some(function (d) { return d.age_min != null && d.age_max != null; })) {
 h += '<div class="section-title"><h2>فلترة بالسن</h2><span class="muted">' + (state.ageF ? ('سن ' + toAr(state.ageF)) : 'اختار سن') + '</span></div>';
 h += '<div class="agechips">' + _ageOpts.map(function (a) {
 return '<button class="chip' + (state.ageF === a ? ' on' : '') + '" onclick="MDM.ageFilter(' + a + ')">' + toAr(a) + ' سنة</button>';
 }).join("") + (state.ageF ? '<button class="chip" onclick="MDM.ageFilter(0)">امسح</button>' : '') + '</div>';
 if (state.ageF) {
 var _fit = allDrills().filter(function (d) { return drillFitsAge(d, state.ageF); }).sort(drillOrder);
 h += '<div class="card" style="margin:8px 0 12px"><div class="muted">التمارين اللي مداها بيغطي سن ' + toAr(state.ageF) + '</div><div class="pbig" style="margin-top:4px">' + cntNum(_fit.length) + ' تمرين</div></div>';
 h += _fit.map(function (d) {
 return '<div class="row" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="ttl">' + comma(d.name_ar || d.name || d.id) + '</div><div class="sub">' + drillSub(d) + '</div></div><span>‹</span></div>';
 }).join("");
 }
 }
 if (state.lastDrill) {
 var _ld = drillById(state.lastDrill);
 if (_ld) h += '<div class="section-title"><h2>آخر تمرين وقفت عنده</h2></div>' +
 '<div class="row" onclick="MDM.openExercise(\'' + _ld.id + '\')"><div><div class="ttl">' + comma(_ld.name_ar || _ld.name || _ld.id) + '</div><div class="sub">' + drillSub(_ld) + '</div></div><span>‹</span></div>';
 }
 }
 if (K === "secs" && !_cdr.length) {
 var _secs = secList(id);
 var _grp = _secs.length >= 18 ? [["أساسيات", 0, 6], ["تخصص", 6, 12], ["متقدم", 12, _secs.length]] : [["الأقسام", 0, _secs.length]];
 h += '<div class="secgroups">' + _grp.map(function (g, gi) {
 var rows = _secs.slice(g[1], g[2]).map(function (s, k) {
 var n = secLessons(id, s.name).length;
 var dn = secLessons(id, s.name).filter(function (x) { return state.doneL[x.id]; }).length;
 return '<div class="secrow" onclick="MDM.openSecOrLesson(\'' + id + '\',' + (g[1] + k) + ')"><span class="secno">' + (g[1] + k + 1) + '</span><span class="secnm">' + s.name + '</span>' + (n ? '<span class="seccnt">' + cntNum(dn) + ' من ' + cntNum(n) + '</span>' : '') + '</div>';
 }).join("");
 return '<details class="secgrp"' + (gi === 0 ? ' open' : '') + '><summary>' + g[0] + '<span class="gcnt">' + cntNum(g[2] - g[1]) + ' ' + cntWord(g[2] - g[1], 'قسم', 'قسمين', 'أقسام', 'قسم') + '</span></summary>' + rows + '</details>';
 }).join("") + '</div>';
 }

 if (K === "apps" && capps.length) {
 h += '<div class="section-title"><h2>تطبيقات المركز</h2><span class="muted">' + cntNum(capps.length) + " تطبيقات</span></div>";
 h += capps.map(function (a) {
 return '<div class="row" onclick="location.href=\'apps/' + a.id + '/index.html\'"><span class="rowico">' + appIcon(a, 40) + '</span><div><div class="ttl">' + a.n + '</div><div class="sub">' + a.s + '</div></div><span>‹</span></div>';
 }).join("");
 }

 if (K === "units" && !cUnits.length) {
  h += '<div class="card"><div class="xd-et">مفيش وحدات مستقلة في المركز ده</div>' +
   '<div class="muted" style="margin-top:6px">الوحدات الكاملة موجودة في مركز كرة القدم، ودروس المركز هنا فيها التطبيق.</div>' +
   '<button class="btn" style="margin-top:10px;width:100%" onclick="MDM.openCenterBlock(\'' + id + '\',\'lessons\')">دروس المركز</button></div>';
 }
 if (K === "units" && cUnits.length) { cUnits = unitSort(cUnits);
 h += '<div class="section-title"><h2>وحدات المركز</h2><span class="muted">' + cntNum(cUnits.length) + " وحدة</span></div>";
 h += cUnits.map(unitRow).join("");
 }

 if (K === "lessons" && (mlabData().matches || []).length && id === "c2") {
  h += '<div class="section-title"><h2>حلّل ماتش</h2><span class="muted">' + cntNum(mlabData().matches.length) + ' ماتش</span></div>';
  h += mlabData().matches.map(function (m) {
   return '<div class="row" onclick="MDM.openMatchLab(\'' + m.id + '\')"><div><div class="ttl">' + txt(m.ar) + '</div><div class="sub">' + txt(m.level) + ' · ' + txt(m.channel) + '</div></div><span>‹</span></div>';
  }).join("");
 }
 /* دروس المركز النظرية بتتعرض كمان لما المركز ملهوش دروس في المكتبة (زي مركز كرة القدم،
    اللي دروسه في data/center-lessons.js). قبل كده كانت بتختفي والشاشة تفضل تمارين بس. */
 if (K === "lessons" || !cLess.length) h += centerLessonsBlock(id);
 /* فيديو الدرس بيتشال من القسم ده لو الدرس نفسه معروض فوق في «دروس المركز» — ممنوع نفس الدرس مرتين في نفس الشاشة */
 var _cLess = {};
 try { centerLessonsList(id).forEach(function (x) { if (x && x.id) _cLess[x.id] = 1; });
 /* دروس المركز الحقيقية في حزمة المكتبة، مش في خريطة MIDMAR_CENTER_LESSONS (اللي فيها c1 بس) */
 var _lp = (window.MIDMAR_LIBRARY_PACK && MIDMAR_LIBRARY_PACK.centers && MIDMAR_LIBRARY_PACK.centers[id] && MIDMAR_LIBRARY_PACK.centers[id].lessons) || [];
 _lp.forEach(function (x) { if (x && x.id) _cLess[x.id] = 1; });
 } catch (e) {}
 var cVids = vidsPresent().filter(function (v) { return v.center === id && !(v.kind === 'lesson' && _cLess[v.id]); });
 if (cVids.length) {
 h += '<div class="section-title"><h2>فيديو الدرس</h2><span class="muted">' + cntNum(cVids.length) + ' فيديو</span></div>';
 h += cVids.map(function (v) {
 /* أي حقل بيتطبع لازم يكون له بديل: مفيش undefined على الشاشة.
    وكل صف بيقول هو إيه: فيديو الدرس أو مقطع، مش اسم درس لوحده تحت عنوان فيديوهات. */
 var _vsub = v.d ? v.d : ((v.kind === 'lesson' ? 'فيديو الدرس' : 'مقطع فيديو') + (v.ch ? ' · ' + v.ch : '') + (v.lic ? ' · ' + v.lic : ''));
 return '<div class="row" onclick="MDM.openVideo(\'' + v.id + '\')"><div><div class="ttl">' + txt(v.t || '') + '</div><div class="sub">' + txt(_vsub) + '</div></div><span>‹</span></div>';
 }).join("");
 }
 if (cUnits.length && K !== "units") {
 h += '<div class="section-title"><h2>وحدات المركز</h2><span class="muted">' + cntNum(cUnits.length) + ' وحدة</span></div>';
 h += unitSort(cUnits).slice(0, 3).map(unitRow).join("");
 if (cUnits.length > 3) h += '<button class="btn ghost" style="margin-bottom:12px" onclick="MDM.openCenterBlock(\'' + id + '\',\'units\')">كل الوحدات</button>';
 }
 if (!K && cDrills.length) {
 h += '<div class="section-title"><h2>تمارين المركز</h2><span class="muted">' + cntNum(cDrills.length) + ' تمرين</span></div>';
 h += cDrills.slice(0, 4).map(function (l) {
 return '<div class="row" onclick="MDM.openExercise(\'' + l.id + '\')"><div><div class="ttl">' + escT(l.title) + '</div><div class="sub">' + (l.phase || "") + '</div></div><span>‹</span></div>';
 }).join("");
 if (cDrills.length > 4) h += '<button class="btn ghost" style="margin-bottom:12px" onclick="MDM.openCenterBlock(\'' + id + '\',\'exs\')">كل التمارين</button>';
 }
 /* العدّاد والصفوف من نفس المصفوفة اللي شاشة «كل الدروس» بتبني منها — مفيش عدّاد تاني جنبها */
 if (!K && cLess.length) {
 h += '<div class="section-title"><h2>دروس المركز</h2><span class="muted">' + nLess(cLess.length) + '</span></div>';
 h += cLess.slice(0, 4).map(function (l) {
 return '<div class="row" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl">' + escT(fixDigits(l.ar || l.title || l.id)) + '</div><div class="sub">' + (l.ch || "") + '</div></div><span>‹</span></div>';
 }).join("");
 if (cLess.length > 4) h += '<button class="btn ghost" style="margin-bottom:12px" onclick="MDM.openCenterBlock(\'' + id + '\',\'lessons\')">كل الدروس</button>';
 }
 if (K === "lessons" && cLess.length) {
 var order = (cd && cd.sections ? cd.sections : []).map(function (x) { return x.name; });
 var groups = {}, seen = [];
 cLess.forEach(function (l) { var g = l.subjAr || "دروس عامة"; if (!groups[g]) { groups[g] = []; seen.push(g); } groups[g].push(l); });
 var gOrder = order.filter(function (x) { return groups[x]; }).concat(seen.filter(function (x) { return order.indexOf(x) < 0; }));
 h += gOrder.map(function (g) {
 return '<div class="section-title"><h2>' + g + '</h2><span class="muted">' + nLess(groups[g].length) + '</span></div>' +
 groups[g].map(function (l) {
 return '<div class="row" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl">' + fixDigits(l.ar) + '</div><div class="sub">' + (l.ch || "") + '</div></div><span>‹</span></div>';
 }).join("");
 }).join("");
 }

 if (K === "exs") {
 if (cDrills.length) {
 h += '<div class="section-title"><h2>تمارين المركز</h2><span class="muted">' + cntNum(cDrills.length) + " تمرين</span></div>";
 h += cDrills.map(function (l) {
 return '<div class="row" onclick="MDM.openExercise(\'' + l.id + '\')"><div><div class="ttl">' + escT(l.title) + '</div><div class="sub">' + (l.placeholder ? "مش محتوى حقيقي" : "") + '</div></div><span>‹</span></div>';
 }).join("");
 } else {
 h += '<div class="card"><div class="xd-et">مفيش تمارين مستقلة في المركز ده</div><div class="muted" style="margin-top:6px">التطبيق هنا جوه الدروس — دوس على أي درس وابدأ منه.</div></div>';
 h += (cLess || []).slice(0, 12).map(function (l) {
  return '<div class="row" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl">' + escT(l.title || l.ar || l.id) + '</div></div><span>‹</span></div>';
 }).join('');
 }
 }

 if (!K) {
 var _clAll = cLess.length;   /* نفس مصدر صفوف الشاشة */
 var blocks = [
 ["exs", "school", "تمارين المركز", cDrills.length, "تمرين"],
 ["secs", "view_module", "أقسام المركز", secList(id).length, "قسم"],
 ["lessons", "menu_book", "دروس المركز", _clAll, "درس"],
 ["units", "layers", "وحدات المركز", cUnits.length, "وحدة"],
 ["apps", "folder", "تطبيقات المركز", capps.length, "تطبيق"]
 ];
 var _wforms = { "تمرين": ["تمرين", "تمرينان", "تمارين", "تمرين"], "قسم": ["قسم", "قسمين", "أقسام", "قسم"], "درس": ["درس", "درسان", "دروس", "درس"], "وحدة": ["وحدة", "وحدتان", "وحدات", "وحدة"], "تطبيق": ["تطبيق", "تطبيقان", "تطبيقات", "تطبيق"] };
 h += '<div class="section-title"><h2>ابدأ من هنا</h2></div>';
 h += blocks.filter(function (x) { return x[3] > 0 && !(x[0] === "lessons" && cLess.length > 0); }).map(function (x) {
 var _f = _wforms[x[4]] || [x[4], x[4], x[4], x[4]];
 return '<div class="row" onclick="MDM.openCenterBlock(\'' + id + '\',\'' + x[0] + '\')"><span class="rowico">' + mi(x[1], 24) + '</span><div><div class="ttl">' + x[2] + '</div><div class="sub">' + cntNum(x[3]) + ' ' + cntWord(x[3], _f[0], _f[1], _f[2], _f[3]) + '</div></div><span>‹</span></div>';
 }).join("");
 }
 return h;
 }

 // أقسام المركز = نفس تجميع البيانات بالحرف: subjAr للدروس، phase للتمارين.
 // مفيش أي تسمية مش موجودة في البيانات، وأي مجموعة فاضية مش بتظهر خالص.
 /* دروس المركز = اللي في حزمة المكتبة + اللي اتضاف من ملفات الدروس العلمية،
   عشان أقسام الدروس الجديدة تظهر في «أقسام المركز» زيها زي القديمة. */
function centerLessonsAll(cid) {
 var out = [], seen = {};
 function push(l) { if (!l || !l.id || seen[l.id]) return; seen[l.id] = 1; out.push(l); }
 ((LIB.centers[cid] && LIB.centers[cid].lessons) || []).forEach(push);
 (LIB.lessonIndex || []).forEach(function (l) { if (l && l.center === cid) push(l); });
 return out;
}
function secList(cid) {
 var c = centerById(cid); if (!c) return [];
 var les = centerLessonsAll(cid);
 var drl = (LIB.centers[cid] && LIB.centers[cid].drills) || [];
 var names = [], seen = {};
 if (les.length) {
 les.forEach(function (l) { var k = l.subjAr || "دروس عامة"; if (!seen[k]) { seen[k] = 1; names.push(k); } });
 } else if (drl.length) {
 drl.forEach(function (d) { var k = d.phase || ""; if (!k || seen[k]) return; seen[k] = 1; names.push(k); });
 }
 var order = (c.sections || []).map(function (x) { return x.name; });
 names.sort(function (a, b) {
 var ia = order.indexOf(a), ib = order.indexOf(b);
 if (ia < 0) ia = 999; if (ib < 0) ib = 999;
 return ia - ib;
 });
 return names.map(function (n) { return { name: n, drill: !les.length }; });
 }
 function secLessons(cid, name) {
 var ALL = centerLessonsAll(cid);
 var L = ALL.filter(function (x) { return (x.subjAr || "دروس عامة") === name; });
 if (L.length) return L;
 // مفيش دروس للقسم ده: نعرض تمارين المركز اللي مرحلتها بنفس اسم القسم (مطابقة بالاسم بس، بدون أي تخمين)
 var D = ((LIB.centers[cid] && LIB.centers[cid].drills) || []).filter(function (d) {
 return (d.phase || "") === name;
 }).map(function (d) { return { id: d.id, ar: d.name_ar || d.id, title: d.name_ar || d.id, drill: true }; });
 return D;
 }
 // ===== خطة النهارده — من data/study-plan.js =====
 var PLAN = window.MIDMAR_STUDY_PLAN || null;
 /* نوع الفيديو لكل درس: على الجهاز ولا لينك يوتيوب ولا مفيش */
function d50VideoKind(id) {
 var k = String(id || "");
 var V = (window.MDM_LESSON_VIDEOS || {})[k] || {};
 var G = (window.MDM_LESSON_GEN || {})[k] || "";
 /* الشريحة بتوعد بس بالفيديو اللي هيتعرض فعلاً: ملف موجود، أو يوتيوب ليه آي دي صالح */
 if (V.video_generated || G) { var _f = String(V.video_generated || G); return mediaPresent(_f) ? "local" : ""; }
 if (String(V.status || "") === "no_video") return "";
 if (ytIdOf(V)) return "yt";
 return "";
}
function d50VideoTxt(kind, id) {
 if (kind === "local") return "فيديو على الجهاز";
 if (kind === "yt") return "فيديو يوتيوب";
 var V = (window.MDM_LESSON_VIDEOS || {})[String(id || "")] || {};
 var why = String(V.no_video_reason || "").trim();
 return why ? ("بدون فيديو، " + why) : "بدون فيديو";
}
/* خطة النهارده بتقرا ملف الخطة الوحيد (daily-plan-50.js) — عدد الأيام من الداتا نفسها، مش من اسم الملف بس مش خطة */
var _planDaysCache = null, _planDaysSrc = null;
function planDays() {
 var D = window.MIDMAR_DAILY50 || null;
 /* مصدر واحد للخطة: لو الملف مش موجود الخطة تفضل فاضية وبتقول كده، مش تنزل على خطة تانية
    بعدد أيام وشكل بنود مختلف. */
 if (!D || !(D.days || []).length) return [];
 /* كاش: الخطة بتتبني مرة واحدة — قبل كده كانت بتتعاد ~٣٣ مرة في الرسمة الواحدة */
 if (_planDaysCache && _planDaysSrc === D) return _planDaysCache;
 var _out = D.days.map(function (d) {
  var items = (d.blocks || []).map(function (b) {
   var lid = String(b.lesson_id || "");
   var st = d50BlockState(b, d);
   return {
    title: b.title || d50Name(b.type),
    section: String(b.section || "").trim(),
    btype: d50Name(b.type),
    type: b.type,
    minutes: b.minutes,
    ref_id: lid,
    lesson_id: lid,
    why: st.why,
    vkind: lid ? d50VideoKind(lid) : "",
    vtxt: lid ? d50VideoTxt(d50VideoKind(lid), lid) : ""
   };
  });
  var _foc = ((window.MDM_DAY_FOCUS || {})[String(d.day)] || d.focus);
  return { key: "d50-" + d.day, day: d.day, focus: _foc, minutes: d.minutes, items: items, blocks: d.blocks };
 });
 _planDaysSrc = D; _planDaysCache = _out;
 return _out;
}
 function planStartMs() {
 var m = String((PLAN && PLAN.generated) || "").match(/(\d{4})-(\d{2})-(\d{2})/);
 var d = m ? new Date(+m[1], (+m[2]) - 1, +m[3]) : new Date();
 d.setHours(0, 0, 0, 0);
 return d.getTime();
 }
 function planKeyForDayNo(n) {
 var d = new Date(planStartMs());
 d.setDate(d.getDate() + (n - 1));
 return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
 }
 function planDayKey(dOff) {
 var d = new Date();
 d.setHours(0, 0, 0, 0);
 d.setDate(d.getDate() + (dOff || 0));
 return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
 }
 function planDayNo(dOff) {
 var total = planDays().length || 1;
 try { if (window.MDM_PATH && MDM_PATH.todayNo) { var _t = Number(MDM_PATH.todayNo()) || 1; return ((((_t - 1 + (dOff || 0)) % total) + total) % total) + 1; } } catch (e) {}
 var d = new Date();
 d.setHours(0, 0, 0, 0);
 d.setDate(d.getDate() + (dOff || 0));
 var diff = Math.round((d.getTime() - planStartMs()) / 86400000);
 return (((diff % total) + total) % total) + 1;
 }
 /* عدد الأيام اللي محمد علّم فيها بند واحد على الأقل */
 function planDoneDaysCount() {
  var pm = planDoneMap(), n = 0;
  Object.keys(pm).forEach(function (k) { if ((pm[k] || []).length) n++; });
  return n;
 }
 function planDay(dOff) { return planDays()[planDayNo(dOff) - 1] || null; }
 function planDayByKey(dk) {
 var days = planDays();
 for (var i = 0; i < days.length; i++) if (days[i] && planKeyForDayNo(i + 1) === dk) return days[i];
 return null;
 }
 function planDoneMap() {
 /* أقسام الخطة من المخزن الوحيد: مفاتيح p:<تاريخ>:<ترتيب> */
 var m = doneStore(), out = {};
 Object.keys(m).forEach(function (k) {
  if (k.indexOf("p:") !== 0) return;
  var rest = k.slice(2), at = rest.lastIndexOf(":");
  var dk = rest.slice(0, at), idx = +rest.slice(at + 1);
  if (!out[dk]) out[dk] = [];
  out[dk].push(idx);
 });
 return out;
 }
 function planIsDone(dOff, i) { return isDoneK("plan", planDayKey(dOff), i); }
 function planToggle(dOff, i) { setDoneK("plan", planDayKey(dOff), i, !planIsDone(dOff, i)); render(); }
 function lesOpenRef(o) { return String((o && (o.lesson_ref || o.lesson_id)) || ''); }
function planOpenCmd(it, i, dOff) {
 if (!it) return "";
 if (it.type === "تحليل أداء") return "MDM.openAnalysis(" + dOff + "," + i + ")";
 if (it.type === "وحدة تدريبية") return "MDM.openSession('" + (it.ref_id || "") + "')";
 if (it.app === "talentscout") return "MDM.openApp('talentscout')";
 if (it.ref_id) return "MDM.openCLesson('" + it.ref_id + "')";
 return "";
 }
 /* سطر مصدر الدرس من الحزمة نفسها (زي «المرجع ١ — كتابك، ص ٤-٦») */
 /* الشرح على الشاشة: لو الحقل فاضي، بنقول من أنهي درس وبنصرّح إن ده مكان الشرح مش الشرح نفسه */
function whyShow(q, lid) {
 /* الشرح بيتعرض بس لو نص حقيقي. أي شرح قصير أو مكسور بيتخفي خالص، والسؤال بيعرض الإجابة الصح بس. */
 var w = String((q && q.why) || '').replace(/\s+/g, ' ').trim();
 /* الشرح لازم يكون شرح فعلًا: الفاضي و«حسب المرجع» و«المرجع ١» بيتخفوا */
 if (/^حسب المرجع\.?$/.test(w) || /^المرجع\s*[٠-٩0-9]+\.?$/.test(w)) return '';
 if (w.replace(/\s/g, '').length >= 6) return w;
 return '';
}
function lessonSrcLine(id) {
  var t = lessonEntry(id);
  if (t && t.srcLine) return String(t.srcLine).split("\n")[0].trim();
  var cs = (LIB.centers || {});
  for (var c in cs) {
   var ls = (cs[c] || {}).lessons || [];
   for (var i = 0; i < ls.length; i++) if (ls[i].id === id && ls[i].srcLine) return String(ls[i].srcLine).split("\n")[0].trim();
  }
  return "";
 }
 function planSectionSource(sec, it) {
 var C = window.MIDMAR_PLAN_SECTIONS || null;
 var S = (C && C.sources) || {};
 var e = S[sec] || null;
 if (!e || !e.names || !e.names.length) {
  /* مفيش قسم مطابق: نرجع لسطر مصدر الدرس نفسه لو موجود */
  var lid = String((it && (it.ref_id || it.lesson_id)) || "");
  var ls = lid ? lessonSrcLine(lid) : "";
  if (ls) return { label: ls, full: "", empty: false, lessonSrc: true };
  return { label: "محتوى تدريبي", full: "", empty: true };
 }
 var shortName = String(e.names[0]).split(" — ")[0];
 return { label: "المصدر: " + shortName, full: e.names.join("\n"), empty: false };
 }
 function planSrcLine(sec, it) {
 var src = planSectionSource(sec, it);
 if (src.empty) {
  /* بند من إعداد التطبيق (مصطلحات/أسئلة/مراجعة/اختبار): مالوش مصدر خارجي، فمفيش سطر مصدر أصلًا */
  if (it && !it.lesson_id) return '';
  return '<div style="font-size:12px;color:var(--muted);opacity:.75;line-height:1.6;margin-top:2px">محتوى تدريبي — مش محتاج مصدر</div>';
 }
 var C = window.MIDMAR_PLAN_SECTIONS || {};
 var e = (C.sources || {})[sec] || {};
 var ids = e.ids || [];
 var links = ids.map(function (k) {
 var s2 = (window.MIDMAR_ORDER_SRC || {})[k] || null;
 return s2 ? s2 : null;
 }).filter(Boolean);
 var full = String(src.full || "").split("\n").filter(Boolean).map(function (x) { return '<div style="margin-top:4px">' + txt(x) + '</div>'; }).join("");
 return '<details style="margin-top:2px;max-width:100%" onclick="event.stopPropagation()"><summary style="font-size:12px;color:var(--muted);opacity:.75;line-height:1.6;cursor:pointer;list-style:none;white-space:normal;overflow-wrap:anywhere;word-break:normal;text-align:start">' + txt(src.label) + '</summary><div style="font-size:12px;color:var(--muted);line-height:1.7;margin-top:4px">' + full + '</div></details>';
 }
 function planItemRow(it, i, dOff) {
 var done = planIsDone(dOff, i);
 var cmd = planOpenCmd(it, i, dOff);
 return '<div class="card planrow" style="margin-top:10px;cursor:pointer" onclick="' + cmd + '">' +
 '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
 '<span class="muted" style="font-size:14px;min-width:0;flex:1 1 auto;overflow-wrap:anywhere;word-break:normal">' + txt(it.section || it.btype || it.type || "") + planSrcLine(it.section, it) + '</span>' +
 (it.minutes ? '<span class="muted" style="font-size:14px;white-space:nowrap;flex:0 0 auto">' + cntNum(it.minutes) + ' ' + cntWord(it.minutes, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') + '</span>' : '') + '</div>' +
 '<div class="ttl" style="margin:6px 0 4px;' + (done ? 'opacity:.55' : '') + '">' + txt(it.title || "") + '</div>' +
 (it.why ? '<div class="muted" style="font-size:14px;line-height:1.8">' + txt(it.why) + '</div>' : '') +
 '<div style="display:flex;gap:8px;margin-top:10px">' +
 (cmd ? '<button class="btn" onclick="event.stopPropagation();' + cmd + '">' + ti('open', 17) + 'افتح</button>' : '') +
 '<button class="btn ghost" onclick="event.stopPropagation();MDM.planToggle(' + dOff + ',' + i + ')">' + (done ? "خلصت" : "تم") + '</button>' +
 '</div></div>';
 }
 function planHomeCard(big) {
 var day = planDay(0);
 if (!day) return "";
 var items = (day.items || []).filter(function (x) { return !/مكمل/.test(String(x.title || "") + String(x.section || "")); }), done = items.filter(function (x, i) { return planIsDone(0, i); }).length;
 var h = '<div class="planbox' + (big ? " big" : "") + '">';
 h += '<div class="plankick">خطة النهارده</div>';
 h += '<div class="planmeta"><span>محمد علي</span>' + (state.stage && state.stage.name ? '<span>مسار ' + state.stage.name + '</span>' : '') + (day.focus ? '<span>' + txt(day.focus) + '</span>' : '') + '</div>';
 if (done > 0) h += '<div class="planbar"><div class="pbar"><i style="width:' + (items.length ? Math.round(done * 100 / items.length) : 0) + '%"></i></div><span class="muted">' + cntNum(done) + ' من ' + cntNum(items.length) + '</span></div>';
 h += items.slice(0, big ? 3 : 2).map(function (it, i) {
 var cmd = planOpenCmd(it, i, 0);
 return '<div class="row" onclick="' + cmd + '"><div><div class="ttl">' + txt(it.title || "") + '</div><div class="sub">' + txt(it.section || it.type || "") + (it.minutes ? ' · ' + cntNum(it.minutes) + ' ' + cntWord(it.minutes, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : '') + '</div></div><span>‹</span></div>';
 }).join("");
 h += '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn wide" style="flex:1" onclick="MDM.openToday(0)">افتح خطة النهارده</button>' +
 '<button class="btn wide ghost" style="flex:1" onclick="MDM.openApp(\'plan\')">مخطط التدريب والتحميل</button></div>';
 return h + '</div>';
 }
 function todayPlan(dOff) {
 dOff = dOff || 0;
 /* التاب الأول بيبدأ ببرنامج الفئة: حصص وحداتها. المنهج العلمي تحت باسمه. */
 if (dOff === 0) {
  var _bp = "";
  try { _bp = bandProgramBlock(); } catch (e) { console.warn('band program: ' + (e && e.message)); _bp = ""; }
  if (_bp) {
   var _bh = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
   var _bst = state.stage || {};
   var _bstx = stagesList().filter(function (x) { return x.name === _bst.name; })[0] || {};
   _bh += '<div class="muted" style="margin:6px 0 2px"><span class="chip" style="cursor:pointer" onclick="MDM.stageChip()">الفئة: ' + txt(_bst.name || '') + (_bstx.age ? ' · ' + txt(_bstx.age) : '') + ' · تغيير</span></div>';
   _bh += _bp;
   var _sci = 0; try { _sci = (d50Doc().days || []).length; } catch (e) { _sci = 0; }
   _bh += '<div class="section-title" style="margin-top:20px"><h2>المنهج العلمي</h2><span class="muted">' + cntNum(_sci) + ' يوم</span></div>';
   _bh += '<button class="btn wide ghost" onclick="MDM.openD50()">افتح المنهج العلمي</button>';
   return _bh;
  }
 }
 var day = planDay(dOff);
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
 if (!day) return h + '<h1>خطة النهارده</h1><div class="card muted">ملف الخطة مش محمّل. </div>';
 var items = day.items || [];
 /* العدّاد من نفس عدّاد كروت اليوم (نفس اللي زرار ✓ بيكتب فيه) */
 var _tpDay = (d50Doc().days || []).filter(function (d) { return +d.day === +planDayNo(dOff); })[0];
 var _tpStats = _tpDay ? d50DayCardStats(_tpDay) : null;
 var done = _tpStats ? _tpStats.done : 0;
 var _cs2 = (function () { var _d = (d50Doc().days || []).filter(function (d) { return +d.day === +planDayNo(dOff); })[0]; return _d ? d50DayCardStats(_d) : { total: items.length, done: done }; })();
 h += '<h1>خطة النهارده</h1>';
 h += '<div class="muted" style="margin-bottom:10px">' + (dOff === 0 ? "النهارده" : dOff < 0 ? "امبارح" : "بكرة") + ' · يوم ' +
  '<span class="numIso qn" dir="ltr">' + String(planDayNo(dOff)).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; }) + '</span>' +
  (day.focus ? '، ' + txt(day.focus) : '') + '</div>';
 var _dayMin = (items || []).reduce(function (a, b) { return a + (Number(b && b.minutes) || 0); }, 0);
 h += '<div class="muted" style="margin-bottom:10px">خلّصت ' + cntNum(done) + ' من ' + cntNum(items.length) + ' مهام' +
  (_dayMin ? ' · ' + cntNum(_dayMin) + ' ' + cntWord(_dayMin, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') + ' على البنود اللي تحت' : '') + '</div>';
 h += (function(){ try { return dayImgHtml(planDayNo(dOff)); } catch (e) { return ''; } })();
 h += (function(){ try { return dayFocusCard(planDayNo(dOff)); } catch (e) { return ''; } })();
 /* كارت يوتيوب اليوم: «فيديو يشرح المعلومة» — يظهر في كل يوم، فوق فيديو اليوم المحلي أو تحته */
 h += (function(){ try { return (window.MDM && MDM.dayYtCard) ? MDM.dayYtCard(planDayNo(dOff)) : ''; } catch (e) { return ''; } })();
 /* تعديل الخطة بنتايج التقييم: الأقسام اللي إتقانها أقل من ٧٠٪ بتظهر كمراجعة مقترحة فوق بنود اليوم */
 var _weak = (dOff === 0) ? masteryWeakAreas().slice(0, 3) : [];
 var _due = (dOff === 0) ? masteryDue() : [];
 if (_weak.length || _due.length) {
  h += '<div class="card" style="margin-top:6px;margin-bottom:12px"><div class="ttl" style="margin-bottom:6px">مراجعة مقترحة</div>' +
   (_due.length ? '<div class="muted" style="line-height:1.9;margin-bottom:8px">عندك ' + cntNum(_due.length) + ' ' + cntWord(_due.length, 'مراجعة مستحقة', 'مراجعتين مستحقتين', 'مراجعات مستحقة', 'مراجعة مستحقة') + ' من المراجعة اللي بترجع بعد فترة.</div>' : '') +
   _weak.map(function (o) {
    return '<div class="kv"><span>' + txt(o.label) + '</span><b>' + pctNum(o.score) + '</b></div>';
   }).join("") +
   (_due.length ? '<button class="btn wide" style="margin-top:10px" onclick="MDM.openCLesson(\'' + _due[0].id + '\')">ابدأ المراجعة المستحقة</button>' : '') +
   '<button class="btn ghost wide" style="margin-top:8px" onclick="MDM.openMastery()">شوف التقييم كامل</button></div>';
 }
 /* شاشة واحدة لليوم: نفس كروت شاشة اليوم المبسّطة */
 var _dno = planDayNo(dOff);
 var _d50 = (d50Doc().days || []).filter(function (d) { return +d.day === +_dno; })[0] || null;
 h += _d50 ? d50DayCards(_d50) : '';



 var _secCount = {}, _pm = planDoneMap();
 Object.keys(_pm).forEach(function (dk) {
 var dd = planDayByKey(dk);
 if (!dd) return;
 (_pm[dk] || []).forEach(function (idx) {
 var it = (dd.items || [])[idx];
 if (it && it.section) _secCount[it.section] = (_secCount[it.section] || 0) + 1;
 });
 });
 var _sk = Object.keys(_secCount);
 if (_sk.length) {
 h += '<div class="section-title"><h2>الأقسام اللي ذاكرتها</h2><span class="muted">' + cntNum(_sk.length) + '</span></div>';
 h += '<div class="card">' + _sk.sort(function (a, b) { return _secCount[b] - _secCount[a]; }).map(function (c) {
 return '<div class="kv"><span>' + txt(c) + '</span><b>' + cntNum(_secCount[c]) + '</b></div>';
 }).join("") + '</div>';
 }
 h += '<div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">' +
 '<button class="btn ghost" onclick="MDM.openToday(' + (dOff - 1) + ')">امبارح</button>' +
 (dOff !== 0 ? '<button class="btn ghost" onclick="MDM.openToday(0)">النهارده</button>' : '') +
 '<button class="btn ghost" onclick="MDM.openToday(' + (dOff + 1) + ')">بكرة</button></div>';
 return h;
 }
 function fpById(id) {
 var all = (window.MIDMAR_FOCUS_POINTS || {}).focus_points || [];
 for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
 return null;
 }
 function fpCard(f) {
 var h = '<div class="card" style="margin-top:12px">';
 h += '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.05)">' + txt(f.title || "") + '</div>';
 h += '<div class="fnote" style="margin-top:10px">شوف</div><div style="line-height:1.95">' + txt(f.look || "") + '</div>';
 h += '<div class="fnote" style="margin-top:10px">اكتب</div><div style="line-height:1.95">' + txt(f.write || "") + '</div>';
 var iff = Array.isArray(f['if']) ? f['if'] : [];
 if (iff.length) {
 h += '<div class="fnote" style="margin-top:10px">لو حصل كذا</div>';
 h += iff.map(function (x, k) { return '<div style="line-height:1.95;padding:6px 0;border-top:1px solid var(--line,#E8D9C0)">' + toAr(k + 1) + '. ' + txt(x) + '</div>'; }).join("");
 }
 h += '</div>';
 return h;
 }
 
/* نقطة تركيز اليوم + تمرينها + أسئلتها (MDM_PLAN_ANALYSIS) */
/* صورة اليوم: صورة مولّدة للـ٢٨ يوم اللي مالهاش صورة درس (مش بتلمس صور الدروس) */
function dayImgHtml(no) {
  var M = window.MDM_DAY_IMG || {};
  var src = M[String(+no)];
  if (!src) return '';
  return '<div class="card" style="padding:0;overflow:hidden;margin:12px 0;background:#121213">' +
    '<img src="' + src + '" alt="" loading="lazy" style="width:100%;display:block">' +
    '</div>';
}
function dayFocusCard(dayNo) {
  function lesc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]; }); }
  var A = (window.MDM_PLAN_ANALYSIS || {})[String(+dayNo)];
  if (!A) return '';
  var FP = (window.MIDMAR_FOCUS_POINTS || {}).focus_points || [];
  var pt = null; for (var i = 0; i < FP.length; i++) if (FP[i].id === A.p) pt = FP[i];
  var h = '<div class="card" style="margin:12px 0"><div class="ttl">نقطة تركيز النهاردة</div>';
  if (pt) h += '<div style="font-weight:700;margin-top:6px">' + lesc(String(pt.title || '')) + '</div>';
  if (A.why) h += '<div class="muted" style="line-height:1.9;margin-top:4px">' + lesc(String(A.why)) + '</div>';
  var d = A.d || {};
  if (d.library_text) h += '<div style="margin-top:8px;line-height:1.9"><b>تمرين:</b> ' + lesc(String(d.library_text)) + (d.id ? ' <span class="muted">(' + lesc(String(d.id)) + ')</span>' : '') + '</div>';
  if (d.id) h += '<button class="mpBtn" style="margin-top:6px" onclick="MDM.openExercise(\'' + String(d.id).replace(/'/g, '') + '\')">افتح التمرين</button>';
  var q = A.q || [];
  if (q.length) {
    h += '<div class="ttl" style="margin-top:12px">أسئلة (' + cntNum(q.length) + ')</div>';
    q.forEach(function (x, k) {
      h += '<div style="margin-top:8px;line-height:1.95"><b>' + cntNum(k + 1) + '.</b> ' + lesc(String(x.q || '')) + '</div>';
      if (x.a_ar) h += '<div class="muted" style="line-height:1.9;margin-top:2px">' + lesc(String(x.a_ar)) + '</div>';
    });
  }
  h += '</div>';
  return h;
}
function analysisView(dOff, i) {
 var day = planDay(dOff || 0);
 var it = day && (day.items || [])[i || 0];
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
 if (!it || it.type !== "تحليل أداء") return h + '<h1>تحليل الأداء</h1>' +
  '<div class="card"><div class="ttl" style="margin-bottom:6px">تحليل موجّه</div>' +
  '<div class="muted" style="line-height:1.9;margin-bottom:10px">' + cntNum(((window.MIDMAR_FOCUS_POINTS || {}).focus_points || []).length) + ' نقطة تمشي عليها واحدة واحدة وانت بتتفرج، وتكتب اللي شفته، ويتحفظ على جهازك.</div>' +
  '<button class="btn" onclick="MDM.openGuided()">ابدأ تحليل موجّه</button></div>' +
  '<div class="card" style="margin-top:10px"><button class="btn ghost wide" onclick="MDM.openYA()">افتح تحليل ماتش الولاد</button></div>';
 h += '<h1>تحليل الأداء</h1>';
 h += '<div class="card"><div class="ttl" style="margin-bottom:6px">' + txt(it.match || it.title || "") + '</div>';
 if (it.match_note) h += '<div class="muted" style="line-height:1.9">' + txt(it.match_note) + '</div>';
 h += '<div class="muted" style="line-height:1.9;margin-top:8px">اتفرج على ماتش · ماتش فريقك أو أي ماتش على التلفزيون · وانت ماسك ورقة. النقط اللي تحت بتقولك تبص على إيه وتكتب إيه.</div>';
 h += '</div>';
 var _m2tM = cutAt(String(it.match || it.title || "").replace(/['\\]/g, ""), 60).replace(/…$/, "");
 h += '<div class="row" onclick="MDM.openTerms()"><div><div class="ttl">المصطلحات والمراجع</div><div class="sub">مصطلح مش واضح في التحليل؟ اقرأ شرحه هنا</div></div></div>';
 h += '<div class="row" onclick="MDM.openM2T(\'' + _m2tM + '\')"><div><div class="ttl">من الماتش لبكرة</div><div class="sub">شفت مشكلة في الماتش؟ ٨ مشاكل بتتكرر في البراعم، ورا كل واحدة ٣ تمارين وحصة بكرة جاهزة</div></div><span>‹</span></div>';
 var ids = Array.isArray(it.focus_points) ? it.focus_points : [];
 var pts = [];
 ids.forEach(function (x) { var f = (typeof x === "string") ? fpById(x) : x; if (f) pts.push(f); });
 if (pts.length) {
 h += '<div class="section-title"><h2>ركّز على</h2><span class="muted">' + cntNum(pts.length) + ' ' + cntWord(pts.length, 'نقطة', 'نقطتين', 'نقاط', 'نقطة') + '</span></div>';
 h += pts.map(fpCard).join("");
 }
 if (Array.isArray(it.questions) && it.questions.length) {
 h += '<div class="section-title"><h2>اسأل نفسك</h2><span class="muted">' + cntNum(it.questions.length) + '</span></div>';
 h += '<div class="card">' + it.questions.map(function (x) { return '<div style="padding:7px 0;border-bottom:1px solid var(--line,#E8D9C0)">' + txt(x) + '</div>'; }).join("") + '</div>';
 }
 if (it.link) h += '<a class="btn" style="display:inline-block;margin-top:12px;text-decoration:none" href="' + it.link + '" target="_blank" rel="noopener">شوف الماتش</a>';
 return h;
 }
 function planLessonById(id) {
 var cs = (LIB && LIB.centers) || {};
 for (var k in cs) {
 var les = (cs[k] && cs[k].lessons) || [];
 for (var i = 0; i < les.length; i++) if (les[i].id === id) return les[i];
 }
 return null;
 }
 function qNorm(s) {
 return String(s == null ? "" : s)
 .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
 .replace(/[أإآا]/g, "ا")
 .replace(/ى/g, "ي")
 .replace(/ة/g, "ه")
 .replace(/[^\u0621-\u064A0-9a-zA-Z]/g, "")
 .toLowerCase();
 }
 function qKind(t) {
 t = String(t || "").toLowerCase();
 if (t === "tf") return "tf";
 if (t === "fill") return "fill";
 if (t === "write" || t === "open" || t === "essay") return "write";
 return "mcq";
 }
 function examBankDay(n) {
 var b = window.MIDMAR_EXAM_BANK || null;
 var days = (b && b.days) || [];
 for (var i = 0; i < days.length; i++) if (days[i] && Number(days[i].day) === Number(n)) return days[i];
 return null;
 }
 function qFromBank(x, it) {
 var t = qKind(x.type), o = Array.isArray(x.o) ? x.o : [];
 var _lq = x.ref_id ? planLessonById(x.ref_id) : null;
 var q = { t: t, sec: (_lq && _lq.subjAr) || (it && it.section) || x.section || "", lid: x.ref_id || (it && it.ref_id) || "", q: x.q || "", o: o, why: x.why || "", accept: Array.isArray(x.accept) ? x.accept : [], pts: Array.isArray(x.key_points) ? x.key_points : [], model: x.a || "" };
 if (t === "mcq") {
 var idx = -1;
 o.forEach(function (op, i) { if (idx < 0 && qNorm(op) === qNorm(x.a)) idx = i; });
 q.aIdx = idx;
 q.correct = idx >= 0 ? o[idx] : String(x.a || "");
 } else if (t === "tf") {
 q.aIdx = qNorm(x.a) === qNorm("صح") ? 1 : 0;
 q.correct = q.aIdx ? "صح" : "غلط";
 } else {
 q.correct = String(x.a || "");
 }
 return q;
 }
 function dayQuizPool(dOff) {
 var day = planDay(dOff);
 var out = [], bn = examBankDay(planDayNo(dOff));
 /* ١) دروس اليوم من الخطة اليومية الحقيقية (عدد الأيام من الداتا) */
 var lids = {}, secs = {};
 var _D50 = window.MIDMAR_DAILY50 || null, _d50 = null;
 if (_D50 && _D50.days) {
  var _n = planDayNo(dOff);
  for (var _i = 0; _i < _D50.days.length; _i++) if (Number(_D50.days[_i].day) === Number(_n)) { _d50 = _D50.days[_i]; break; }
 }
 if (_d50) {
  (_d50.blocks || []).forEach(function (b) {
   if (b.lesson_id) lids[b.lesson_id] = 1;
   (b.links || []).forEach(function (l) { if (l && l.id) lids[l.id] = 1; });
   if (b.section) secs[b.section] = 1;
  });
 } else if (day) {
  (day.items || []).forEach(function (it) {
   if (!it) return;
   var id = it.ref_id || it.lesson_id || it.id;
   if (id) lids[id] = 1;
   if (it.section) secs[it.section] = 1;
  });
 }
 Object.keys(lids).forEach(function (id) { var L = planLessonById(id); if (L && L.subjAr) secs[L.subjAr] = 1; });
 /* ٢) أسئلة بنك اليوم اللي بتخص دروس النهارده، والباقي مراجعة */
 var mine = [], rest = [];
 if (bn && Array.isArray(bn.questions)) bn.questions.forEach(function (x) {
  if (!x || !x.q) return;
  var own = (x.ref_id && lids[x.ref_id]) || (x.section && secs[x.section]);
  (own ? mine : rest).push(x);
 });
 /* ٣) ولو البنك فاضي أو ناقص: أسئلة الدروس نفسها (بتتضاف دايمًا) */
 Object.keys(lids).forEach(function (id) {
  var L = planLessonById(id);
  var qs = (L && Array.isArray(L.quiz)) ? L.quiz : [];
  qs.forEach(function (q) {
   if (!q || !q.q) return;
   var _sec = (L && L.subjAr) || '', _why = q.why || '';
   if (Array.isArray(q.o) && q.o.length >= 2) {
    mine.push({ type: 'mcq', ref_id: id, section: _sec, q: q.q, o: q.o, a: q.o[q.a], why: _why });
   } else {
    var _at = String(q.a == null ? '' : q.a).trim();
    if (_at === 'صح' || _at === 'غلط') mine.push({ type: 'tf', ref_id: id, section: _sec, q: q.q, o: [], a: _at, why: _why });
    else mine.push({ type: 'write', ref_id: id, section: _sec, q: q.q, o: [], a: _at, accept: q.accept || [], why: _why });
   }
  });
 });
 /* ٤) إزالة التكرار: نفس النص ونفس المصطلح ممنوعين */
 var seen = {}, fromDay = 0, other = 0;
 function _termKey(t) {
  var m = String(t || '').match(/[«"]([^»"]{2,40})[»"]/);
  if (m) return qNorm(m[1]);
  var s2 = String(t || '').replace(/^\s*(صح أم غلط|أكمل|اختر|اكتب)[:：\s]*/, '');
  return qNorm(s2.split(/\s+/).slice(0, 4).join(' '));
 }
 function _push(x, review) {
  var k = qNorm(x.q || '');
  if (!k || seen[k]) return false;
  var _isMcq = String(x.type || 'mcq') === 'mcq';
  var tk = _isMcq ? _termKey(x.q) : '';
  if (tk && seen['T:' + tk]) return false;
  seen[k] = 1;
  if (tk) seen['T:' + tk] = 1;
  var q = qFromBank(x, null);
  q.review = !!review;
  out.push(q); return true;
 }
 /* الأسئلة المفتوحة ليها أماكن محجوزة: مش منطقي امتحان من غير ولا سؤال كتابة */
 var _open = mine.filter(function (x) { return String(x.type || 'mcq') !== 'mcq'; });
 var _mcq = mine.filter(function (x) { return String(x.type || 'mcq') === 'mcq'; });
 _open.slice(0, 4).forEach(function (x) { if (_push(x, 0)) fromDay++; });
 _mcq.forEach(function (x) { if (out.length < 20 && _push(x, 0)) fromDay++; });
 _open.slice(4).forEach(function (x) { if (out.length < 20 && _push(x, 0)) fromDay++; });
 /* لو مفيش ولا سؤال مفتوح في الامتحان لحد هنا، خد ٤ من المراجعة */
 var _hasOpen = out.some(function (q) { var _t = q.t || q.type; return _t === 'write' || _t === 'fill' || !!(q.accept && q.accept.length); });
 if (!_hasOpen) {
  var _o4 = rest.filter(function (x) { var _t = String(x.type || 'mcq'); return _t === 'write' || _t === 'fill'; }).slice(0, 4);
  if (_o4.length) out = out.slice(0, Math.max(0, 20 - _o4.length));
  _o4.forEach(function (x) { if (_push(x, 1)) other++; });
 }
 rest.forEach(function (x) { if (out.length < 20 && _push(x, 1)) other++; });
 window._examMix = { fromDay: fromDay, other: other, lids: Object.keys(lids).length };
 /* خلط ثابت حسب اليوم والمحاولة */
 var att = (state.quizTry || {})[planDayKey(dOff)] || 0;
 var seed = planDayNo(dOff) * 7919 + 13 + att * 104729;
 for (var i = out.length - 1; i > 0; i--) {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  var j = seed % (i + 1), tmp = out[i]; out[i] = out[j]; out[j] = tmp;
 }
 return out.slice(0, 20);
 }
 function quizResMap() { return state.quizRes || {}; }
 function quizField(q, qi) {
 var _t = q.t || q.type;
 if (_t === "tf") {
 return '<label class="opt"><input type="radio" name="qz' + qi + '" value="1"><span>صح</span></label>' +
 '<label class="opt"><input type="radio" name="qz' + qi + '" value="0"><span>غلط</span></label>';
 }
 if (_t === "fill") return '<input type="text" name="qz' + qi + '" placeholder="اكتب الإجابة" style="margin-top:6px">';
 if (_t === "write") return '<textarea name="qz' + qi + '" rows="4" placeholder="اكتب إجابتك" style="margin-top:6px"></textarea>';
 if (!q.o || !q.o.length) return '<textarea name="qz' + qi + '" rows="4" placeholder="اكتب إجابتك" style="margin-top:6px"></textarea>';
 return (q.o || []).map(function (op, oi) {
 return '<label class="opt"><input type="radio" name="qz' + qi + '" value="' + oi + '"><span>' + leadMk(op) + '</span></label>';
 }).join("");
 }
 function quizRenderQuestions(pool, dOff, retry) {
 var h = '', cur = null, ownN = 0, revN = 0;
 pool.forEach(function (q) { if (q && q.review) revN++; else ownN++; });
 h += pool.map(function (q, qi) {
  var grp = q && q.review ? 'r' : 'o', head = '';
  if (!retry && grp !== cur) {
   cur = grp;
   head = '<div class="section-title" style="margin-top:14px"><h2>' + (grp === 'o' ? 'أسئلة دروس النهارده' : 'مراجعة من دروس تانية') + '</h2><span class="muted">' + cntNum(grp === 'o' ? ownN : revN) + ' ' + cntWord((grp === 'o' ? ownN : revN), 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + '</span></div>';
  }
  return head + '<div class="card" style="margin-top:10px"><div class="ttl" style="margin-bottom:8px">' + qNum(qi + 1) + ' ' + txt(q.q) + '</div>' +
 quizField(q, qi) + '<div class="muted" style="font-size:14px;margin-top:6px">' + txt(q.sec) + '</div></div>';
 }).join("");
 h += '<button class="btn" style="margin-top:14px;width:100%" onclick="MDM.quizSubmit(' + dOff + ',' + (retry ? 1 : 0) + ')">سلّم الامتحان</button>';
 return h;
 }
 function dayQuiz(dOff, retry) {
 dOff = dOff || 0;
 var key = planDayKey(dOff), res = quizResMap()[key];
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (retry ? "الأسئلة اللي غلطت فيها" : "امتحان دروس النهارده") + '</h1>';
 if (retry) {
 var pool = (res && res.retryPool) || [];
 if (!pool.length) return h + '';
 h += '<div class="muted" style="margin-bottom:10px">' + cntNum(pool.length) + ' ' + cntWord(pool.length, 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + '</div>';
 return h + quizRenderQuestions(pool, dOff, 1);
 }
 var pool = dayQuizPool(dOff);
 var _mx = window._examMix || null;
 var _own = pool.filter(function (q) { return !q.review; }).length, _rev = pool.length - _own;
 h += '<div class="muted" style="margin-bottom:10px">' + cntNum(_own) + ' ' + cntWord(_own, 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + ' من دروس النهارده' + (_rev ? (' · ' + cntNum(_rev) + ' ' + cntWord(_rev, 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + ' مراجعة من دروس تانية') : ' · مفيش مراجعة') + '</div>';
 if (!pool.length) return h + '<div class="card muted">دروس اليوم مالهاش أسئلة في المكتبة. </div>';
 if (res) {
 h += '<div class="card"><div class="muted">نتيجتك</div><div class="pbig">' + cntNum(res.score) + ' من ' + cntNum(res.total) + '</div></div>';
 if (res.open && res.open.length) {
 h += '<div class="section-title"><h2>أسئلة كتبتها</h2><span class="muted">' + cntNum(res.open.length) + '</span></div>';
 h += res.open.map(function (o, oi) {
 return '<div class="card" style="margin-top:10px"><div class="ttl">' + txt(o.q) + '</div>' +
 (o.pts && o.pts.length ? '<div class="muted" style="margin-top:8px">نموذج الإجابة:</div><ul style="margin:6px 0;padding-inline-start:20px;line-height:1.9">' + o.pts.map(function (p) { return '<li>' + txt(p) + '</li>'; }).join("") + '</ul>' : '') +
 (o.ans ? '<div class="muted" style="margin-top:6px">إجابتك: ' + txt(o.ans) + '</div>' : '') +
 '<div style="display:flex;gap:8px;margin-top:10px"><button class="btn' + (o.mark === 1 ? '' : ' ghost') + '" onclick="MDM.selfMark(' + dOff + ',' + oi + ',' + 1 + ')">أنا صح</button>' +
 '<button class="btn' + (o.mark === 0 ? '' : ' ghost') + '" onclick="MDM.selfMark(' + dOff + ',' + oi + ',' + 0 + ')">محتاج مراجعة</button></div></div>';
 }).join("");
 }
 if (res.wrong && res.wrong.length) {
 h += '<div class="section-title"><h2>اللي غلطت فيه</h2><span class="muted">' + cntNum(res.wrong.length) + '</span></div>';
 h += res.wrong.map(function (w) {
 return '<div class="card" style="margin-top:10px"><div class="muted" style="font-size:14px">' + txt(w.sec) + '</div>' +
 '<div class="ttl" style="margin:6px 0">' + txt(w.q) + '</div>' +
 (w.mine ? '<div class="muted">إجابتك: ' + txt(w.mine) + '</div>' : '') +
 (w.correct ? '<div style="margin-top:4px">الصح: ' + txt(w.correct) + '</div>' : '') +
 (String(w.why || '').replace(/\s/g, '').length >= 6 ? '<div class="muted" style="line-height:1.85;margin-top:6px">' + txt(w.why) + '</div>' : '') +
 (w.lid ? '<button class="btn" style="margin-top:10px" onclick="MDM.openCLesson(\'' + w.lid + '\')">افتح الدرس</button>' : '') + '</div>';
 }).join("");
 h += '<button class="btn" style="margin-top:14px;width:100%" onclick="MDM.openQuiz(' + dOff + ',' + 1 + ')">عيد الأسئلة اللي غلطت فيها</button>';
 } else if (!(res.open && res.open.length)) {
 h += '<div class="card">كل الأسئلة صح. </div>';
 }
 h += '<button class="btn ghost" style="margin-top:10px;width:100%" onclick="MDM.quizAgain(' + dOff + ')">امتحان تاني بأسئلة مختلفة</button>';
 return h;
 }
 return h + quizRenderQuestions(pool, dOff, 0);
 }
 function quizSubmit(dOff, retry) {
 dOff = dOff || 0;
 var key = planDayKey(dOff), prev = quizResMap()[key];
 var pool = retry ? ((prev && prev.retryPool) || []) : dayQuizPool(dOff);
 var wrong = [], wrongPool = [], open = [], score = 0, qres = [];
 pool.forEach(function (q, qi) {
 var el = document.querySelector('[name="qz' + qi + '"]');
 if ((!q.o || !q.o.length) && q.t !== "tf") { open.push({ q: q.q, ans: el ? String(el.value || "").trim() : "", pts: q.pts || [], model: q.model || "", mark: null, lid: q.lid }); return; }
 if ((q.t || q.type) === "write") {
 open.push({ q: q.q, ans: el ? String(el.value || "").trim() : "", pts: q.pts || [], model: q.model || "", mark: null, lid: q.lid });
 return;
 }
 if ((q.t || q.type) === "fill") {
 var val = el ? String(el.value || "") : "";
 if (!q.correct && !(q.accept || []).length) { open.push({ q: q.q, ans: String(val).trim(), pts: q.pts || [], model: q.model || "", mark: null, lid: q.lid }); return; }
 var alts = [].concat([q.correct], q.accept || []);
 var ok = false;
 alts.forEach(function (a) { if (!ok && qNorm(a) && qNorm(a) === qNorm(val)) ok = true; });
 if (ok) score++;
 else { wrong.push({ q: q.q, mine: val, correct: q.correct, why: q.why, sec: q.sec, lid: q.lid }); wrongPool.push(q); }
 qres.push({ sec: q.sec || "", lid: q.lid || "", ok: ok ? 1 : 0 });
 return;
 }
 var pick = -1, mineTxt = "";
 if ((q.t || q.type) === "tf") {
 var tsel = document.querySelector('input[name="qz' + qi + '"]:checked');
 pick = tsel ? (parseInt(tsel.value, 10) === 1 ? 1 : 0) : -1;
 mineTxt = pick === 1 ? "صح" : pick === 0 ? "غلط" : "—";
 } else {
 var sel = document.querySelector('input[name="qz' + qi + '"]:checked');
 pick = sel ? parseInt(sel.value, 10) : -1;
 mineTxt = pick >= 0 ? (q.o[pick] || "") : "—";
 }
 if (pick >= 0 && pick === q.aIdx) score++;
 else { wrong.push({ q: q.q, mine: mineTxt, correct: q.correct, why: q.why, sec: q.sec, lid: q.lid }); wrongPool.push(q); }
 qres.push({ sec: q.sec || "", lid: q.lid || "", ok: (pick >= 0 && pick === q.aIdx) ? 1 : 0 });
 });
 var all = quizResMap();
 all[key] = { score: score, total: pool.length, wrong: wrong, retryPool: wrongPool, open: open, qres: qres, at: Date.now() };
 /* نتيجة كل قسم بتتسجل في محرك الإتقان، والمراجعة المتباعدة بتتظبط على الدرس اللي جواه غلط */
 try {
  if (window.MDM_MASTERY && MDM_MASTERY.record) {
   var _bySec = {};
   qres.forEach(function (q) {
    var sn = String(q.sec || "").trim(); if (!sn) return;
    try { if (window.MDM_PATH && MDM_PATH.secCanon) sn = MDM_PATH.secCanon(sn) || sn; } catch (eC) {}
    var o = _bySec[sn] || (_bySec[sn] = { c: 0, t: 0, lid: "" });
    o.t++; if (q.ok) o.c++; if (!q.ok && q.lid && !o.lid) o.lid = q.lid;
   });
   Object.keys(_bySec).forEach(function (sn) {
    var o = _bySec[sn];
    MDM_MASTERY.record(sn, o.c, o.t, o.lid || null, sn);
   });
  }
 } catch (eM) {}
 state.quizRes = all; ss("quizRes", all);
 go({ n: "dayquiz", d: dOff });
 }
 /* ===== نقاط الضعف والمراجعات: مصدرها الوحيد محرك الإتقان (data/mastery.js) ===== */
 function masteryWeakAreas() {
  var out = [];
  try {
   (MDM_MASTERY.areaIds() || []).forEach(function (id) {
    var a = MDM_MASTERY.getArea(id);
    if (a && a.samples && (a.score || 0) < 70) out.push({ id: id, label: a.label || id, score: a.score || 0, samples: a.samples });
   });
  } catch (e) {}
  return out.sort(function (x, y) { return x.score - y.score; });
 }
 function masteryDue() { try { return MDM_MASTERY.dueList() || []; } catch (e) { return []; } }
 function selfMark(dOff, oi, ok) {
 var all = quizResMap(), k = planDayKey(dOff || 0), r = all[k];
 if (!r || !r.open || !r.open[oi]) return;
 var prev = r.open[oi].mark;
 r.open[oi].mark = ok ? 1 : 0;
 if (prev === 1 && !ok) r.score--;
 if (prev !== 1 && ok) r.score++;
 state.quizRes = all; ss("quizRes", all);
 go({ n: "dayquiz", d: dOff || 0 });
 }
 function quizAgain(dOff) {
 var all = state.quizTry || {}, k = planDayKey(dOff || 0);
 all[k] = (all[k] || 0) + 1;
 state.quizTry = all; ss("quizTry", all);
 var res = quizResMap(); delete res[k]; state.quizRes = res; ss("quizRes", res);
 go({ n: "dayquiz", d: dOff || 0 });
 }
 function quizReset(dOff) {
 var all = quizResMap();
 delete all[planDayKey(dOff || 0)];
 state.quizRes = all; ss("quizRes", all);
 go({ n: "dayquiz", d: dOff || 0 });
 }
 function srcEntries(L) {
 /* مصادر متحققة بلينك من ملف lesson-sources-v2: عنوان المرجع + المؤلف/الجهة + السنة + لينك */
 var V2 = (window.MIDMAR_LESSON_SOURCES_V2 || {})[L && L.id];
 if (V2 && !V2.noSource && V2.refs && V2.refs.length) {
  return V2.refs.map(function (r) {
   var meta = [String(r.a || '').trim(), String(r.y || '').trim()].filter(Boolean).join(' · ');
   var t = String(r.t || '').trim();
   if (meta) t = t + (t ? ' — ' : '') + meta;
   return { text: t, url: String(r.u || '').trim() };
  });
 }
 var out = [], seen = {};
 var raw = String(L.srcLine || "").trim();
 if (raw) {
 raw.split(/\s+\+\s+|\n+/).forEach(function (part) {
 part = part.trim(); if (!part) return;
 var m = part.match(/https?:\/\/[^\s،)»"<]+/);
 var url = m ? m[0] : "";
 var text = url ? part.replace(url, "").replace(/[·—\-\s]+$/, "").trim() : part;
 var k = (text + "|" + url).slice(0, 120);
 if (seen[k]) return; seen[k] = 1;
 out.push({ text: text, url: url });
 });
 }
 if (!out.length) {
 urlsOf(L).forEach(function (u) { if (!seen[u]) { seen[u] = 1; out.push({ text: "", url: u }); } });
 }
 return out;
 }
 function srcRowHTML(text, url) {
 var out = '<div class="srcrow">';
 var t = String(text || '').trim(), u = String(url || '').trim();
 var head = '', body = t;
 var m = t.match(/^(المرجع\s*[٠-٩0-9]+)\s*[—\-–]\s*([\s\S]*)$/);
 if (m) { head = m[1]; body = m[2]; }
 if (head) out += '<div class="srch" dir="rtl" style="text-align:right">' + head + '</div>';
 if (body) {
 var bodyUrls = [];
 body = body.replace(/https?:\/\/[^\s،)»"<]+/g, function (u) { bodyUrls.push(u); return " "; }).replace(/\s{2,}/g, " ").trim();
 function escHtml(x) {
  return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
 }
 /* سطر المصدر: URL بيبقى زرار «افتح المصدر ↗»، والـDOI والدومين بيتعزلوا بأرقامهم اللاتينية،
    والعربي بيفضل عربي. كله في مروور واحد على النص الخام عشان مفيش HTML جوه HTML. */
 function linkify(seg) {
  var t = String(seg == null ? "" : seg);
  var re = /(https?:\/\/[^\s،)»"<]+)|(10\.[0-9]{4,9}\/[^\s،)»"]+)|((?:[A-Za-z0-9-]+\.)+(?:com|org|net|gov|edu|io|ac|co|uk|int|info)(?:\/[^\s،)»"]*)?)|([A-Za-z][A-Za-z0-9§'’.,\-–&\/() ]*[A-Za-z0-9.)])/g;
  var out = "", last = 0, m;
  while ((m = re.exec(t))) {
   out += escHtml(t.slice(last, m.index));
   if (m[1]) {
    out += '<a class="srcl" href="' + escHtml(m[1]) + '" target="_blank" rel="noopener" title="' + escHtml(m[1]) + '" dir="rtl" style="white-space:nowrap">افتح المصدر ↗</a>';
   } else if (m[2] || m[3]) {
    out += '<span dir="ltr" class="ltr-safe" style="unicode-bidi:isolate">' + escHtml(m[2] || m[3]) + '</span>';
   } else {
    out += '<bdi dir="ltr" style="unicode-bidi:isolate">' + escHtml(m[4]) + '</bdi>';
   }
   last = m.index + m[0].length;
  }
  out += escHtml(t.slice(last));
  return out;
 }
 /* كل جزء من المصدر في سطر لوحده، والجزء اللاتيني في سطر مستقل اتجاهه شمال */
 var segs = body.split(/\s+·\s+|\s+\|\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
 if (!segs.length) segs = [body];
 out += '<div class="srct">' + segs.map(function (seg) {
 /* لو الجزء بيبدأ بوسم عربي زي «مصدر خارجي،» نفصله في سطر لوحده والباقي يبقى سطر شمال */
 var tag = '';
 var mt = seg.match(/^(مصدر\s*(?:خارجي|داخلي|أساسي|ثانوي|محكّم)?)\s*[،,]\s*([\s\S]+)$/);
 if (mt) { tag = mt[1]; seg = mt[2]; }
 var hasLatin = /[A-Za-z]{2,}/.test(seg);
 var out2 = '';
 if (tag) out2 += '<div class="srcseg" dir="rtl" style="text-align:right">' + tag + '</div>';
 return out2 + '<div class="srcseg' + (hasLatin ? ' ltr' : '') + '"' + (hasLatin ? ' dir="ltr"' : '') + '>' + linkify(seg) + '</div>';
 }).join('') + '</div>';
 }
 (bodyUrls || []).forEach(function (bu) {
 out += '<div class="srcseg" style="margin-top:4px"><a class="srcl" href="' + bu + '" target="_blank" rel="noopener" title="' + bu.replace(/"/g, "%22") + '" dir="rtl" style="white-space:nowrap">افتح المصدر ↗</a></div>';
 });
  if (u) out += '<div class="srcseg" style="margin-top:4px"><a class="srcl" href="' + u + '" target="_blank" rel="noopener" title="' + u.replace(/"/g, "%22") + '" dir="rtl" style="white-space:nowrap">افتح المصدر ↗</a></div>';
 out += '</div>';
 return out;
}
function srcDetails(L) {
 var V2 = (window.MIDMAR_LESSON_SOURCES_V2 || {})[L && L.id];
 if (V2 && V2.noSource) {
  return '<details class="srcd" open style="margin-top:16px"><summary>' + mi("book", 18) + '<span>المصادر</span></summary>' +
   '<div class="srcb" dir="rtl" style="text-align:right;font-size:13px;color:var(--muted);line-height:1.8">محتوى تدريبي — مش محتاج مصدر</div></details>';
 }
 var list = srcEntries(L);
 if (V2 && !V2.noSource && V2.refs && V2.refs.length) {
  var esc2 = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  return '<details class="srcd" open style="margin-top:16px"><summary>' + mi("book", 18) + '<span>المصادر</span><span class="srcc">' + cntNum(V2.refs.length) + '</span></summary>' +
   '<div class="srcb" dir="rtl" style="text-align:right">' + V2.refs.map(function (r, i) {
    var t = String(r.t || '').trim();
    var meta = [String(r.a || '').trim(), String(r.y || '').trim()].filter(Boolean).join(' · ');
    var j = String(r.j || '').trim();
    var h = '<div class="srcrow" style="margin:0 0 12px"><div class="srch" style="text-align:right">المرجع ' + toAr(i + 1) + '</div>';
    if (t) h += '<div style="font-size:13.5px;line-height:1.8">' + esc2(t) + '</div>';
    if (meta || j) h += '<div style="font-size:12.5px;color:var(--muted);line-height:1.7">' + esc2(meta + (j ? (meta ? ' · ' : '') + j : '')) + '</div>';
    if (r.u) h += '<div style="margin-top:4px"><a class="srcl" href="' + esc2(r.u) + '" target="_blank" rel="noopener" dir="rtl" style="white-space:nowrap">افتح المصدر ↗</a></div>';
    return h + '</div>';
   }).join('') + '</div></details>';
 }
 if (!list.length) return "";
 return '<details class="srcd" open style="margin-top:16px"><summary>' + mi("book", 18) + '<span>المصادر</span><span class="srcc">' + cntNum(list.length) + '</span></summary>' +
  '<div class="srcb" dir="ltr" style="text-align:left">' + list.map(function (x) {
   return srcRowHTML(x.text, x.url);
  }).join("") + '</div></details>';
 }
 function lessonLoc(id) {
 var out = null;
 Object.keys(LIB.centers || {}).forEach(function (cid) {
 ((LIB.centers[cid] || {}).lessons || []).forEach(function (x) { if (x.id === id) out = { cid: cid, name: x.subjAr }; });
 });
 return out;
 }
 function csec(cid, i) {
 var _sl = secList(cid), sec = _sl[i];
 if (!sec) {
  var _all = centerLessonsAll(cid);
  var _hh = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>دروس المركز</h1>';
  if (!_all.length) return _hh + '<div class="card muted">مفيش دروس في المركز ده لسه.</div>';
  return _hh + _all.slice(0, 40).map(function (l) {
   return '<div class="row" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl">' + escT(l.ar || l.title || l.id) + '</div><div class="sub">' + (l.subjAr || '') + '</div></div><span>‹</span></div>';
  }).join('');
 }
 var _isDrill = !!sec.drill;
 var ls_ = secLessons(cid, sec.name), done = ls_.filter(function (x) { return state.doneL[x.id]; }).length;
 var key = cid + "|" + sec.name, last = state.lastSec[key];
 var lastL = ls_.filter(function (x) { return x.id === last; })[0];
 var nextL = (lastL && !state.doneL[lastL.id]) ? lastL : ls_.filter(function (x) { return !state.doneL[x.id]; })[0];
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + sec.name + '</h1>';
 /* فيديو القسم جوه صفحة القسم نفسها، عند الدرس اللي بيتكلم عن نفس موضوعه.
    لو الدرس مش محدد في البيانات (at) أو مش موجود هنا، الفيديو بيقف أول القسم. */
 var _pst = null; try { _pst = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { _pst = null; }
 var _pready = !!(_pst && _pst.pack && _pst.state === "ready");
 var _pshort = !!(_pready && _pst.secTotal && Number(_pst.sec || 0) < Number(_pst.secTotal));
 var _pvid = (window.MDM_sectionVideo ? ((window.MDM_sectionVideo(sec.name) || [])[0] || null) : null);
 var _pvidHtml = "";
 if (_pvid) {
  if (!_pready || _pshort) {
   var _pub = false;
   try { _pub = !!(window.MidmarNative && MidmarNative.sectionVideoPublished && MidmarNative.sectionVideoPublished(_pvid.id)); } catch (e) { _pub = false; }
   /* مفيش وعد: الأصل مش منشور = مفيش حاجة تظهر */
   _pvidHtml = _pub ? ('<div class="mpCard"><div class="mpT">فيديو القسم</div><div class="mpS">بينزل لوحده ويفضل على جهازك.</div><button class="mpBtn" onclick="MDM.openSectionVideo(\'' + _pvid.id + '\')">نزّل فيديو القسم</button></div>') : "";
  } else {
   _pvidHtml = '<div class="secVid"><div class="secVidH">فيديو القسم' + (_pvid.dur ? ' · ' + toAr(Math.round(_pvid.dur)) + ' ثانية' : '') + '</div><video controls playsinline preload="metadata" src="' + _pvid.src + '"></video></div>';
  }
 }
 if (!_pvidHtml) { try { _pvidHtml = sectionVideoBlock(sec.name); } catch (e) { console.warn("secVid csec", e && e.message); } }
 var _pvidAt = (_pvid && _pvid.at) ? String(_pvid.at) : "";
 if (done) {
 h += '<div class="card secprog"><div class="muted">خلصت</div><div class="pbig">' + cntNum(done) + ' من ' + cntNum(ls_.length) + ' ' + (_isDrill ? cntWord(ls_.length, 'تمرين', 'تمرينين', 'تمارين', 'تمرين') : cntWord(ls_.length, 'درس', 'درسين', 'دروس', 'درس')) + '</div>' +
 '<div class="pbar"><i style="width:' + (ls_.length ? Math.round(done * 100 / ls_.length) : 0) + '%"></i></div>';
 } else {
 h += '<div class="card secprog"><div class="pbig">' + (_isDrill ? nDrill(ls_.length) : nLess(ls_.length)) + '</div></div>';
 }
 if (nextL) h += '<div class="muted" style="margin-top:8px">' + (lastL ? "وقفت عند" : "ابدأ من") + '</div><div class="ttl" style="margin-bottom:10px">' + fixDigits(nextL.ar) + '</div><button class="btn" onclick="MDM.openCLesson(\'' + nextL.id + '\')">كمّل من هنا</button>';
 else if (ls_.length) h += '<div class="ttl" style="margin-top:8px">' + (_isDrill ? "خلصت كل تمارين القسم" : "خلصت كل دروس القسم") + '</div>';
 h += '</div>';
 var _pvDone = false;
 h += ls_.map(function (l, k) {
 var d = state.doneL[l.id];
 var pre = "";
 if (_pvidHtml && _pvidAt && String(l.id) === _pvidAt) { pre = _pvidHtml; _pvDone = true; }
 return pre + '<div class="row secrow" onclick="MDM.openCLesson(\'' + l.id + '\')"><span class="lno' + (d ? ' ok' : '') + '">' + (d ? mi("check",14) : (k + 1)) + '</span><div style="flex:1"><div class="ttl">' + fixDigits(l.ar) + '</div></div><span>‹</span></div>';
 }).join("");
 if (_pvidHtml && !_pvDone) h = h.replace('<div class="row" onclick="MDM.openCLesson', _pvidHtml + '<div class="row" onclick="MDM.openCLesson');
 if (_pvidHtml && !_pvDone) h += _pvidHtml;
 return h;
 }
 /* صندوق ملاحظة بعد الحصة: سطرين — إيه اللي اشتغل، وإيه اللي يتغيّر. بيتسجل مع اليوم. */
 function askNote(id, cont) {
  try {
   var old = document.getElementById('noteOv'); if (old && old.parentNode) old.parentNode.removeChild(old);
   var ov = document.createElement('div');
   ov.id = 'noteOv';
   ov.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:16px');
   ov.innerHTML = '<div style="background:#1E1E20;border:1px solid #3A3630;border-radius:16px;padding:14px;width:100%;max-width:420px;color:#F4F1EA">' +
    '<div style="font-family:var(--fh);font-size:18px;margin-bottom:8px">قبل ما تقفل</div>' +
    '<div style="font-size:14px;color:#D8D2C6;margin-bottom:4px">إيه اللي اشتغل؟</div>' +
    '<textarea id="noteA" rows="3" style="width:100%;box-sizing:border-box;margin-bottom:10px;padding:9px;border-radius:10px;border:1px solid #3A3630;background:#151517;color:#F4F1EA;font-size:15px;line-height:1.6"></textarea>' +
    '<div style="font-size:14px;color:#D8D2C6;margin-bottom:4px">إيه اللي تغيّره المرة الجاية؟</div>' +
    '<textarea id="noteB" rows="3" style="width:100%;box-sizing:border-box;margin-bottom:12px;padding:9px;border-radius:10px;border:1px solid #3A3630;background:#151517;color:#F4F1EA;font-size:15px;line-height:1.6"></textarea>' +
    '<div style="display:flex;gap:8px"><button class="btn" style="flex:1;color:#1B1F24;background:#F07827;border:0;border-radius:12px;padding:12px;font-weight:800" id="noteSave">حفظ</button><button class="btn ghost" style="flex:1;color:#F4F1EA;background:transparent;border:1px solid #6B6152;border-radius:12px;padding:12px;font-weight:700" id="noteSkip">تخطي</button></div></div>';
   document.body.appendChild(ov);
   var close = function () { try { document.body.removeChild(ov); } catch (e) {} };
   ov.querySelector('#noteSkip').onclick = function () { close(); cont(); };
   ov.querySelector('#noteSave').onclick = function () {
    var a = ov.querySelector('#noteA').value.trim(), b = ov.querySelector('#noteB').value.trim();
    if (a || b) {
     var all = ls('notes', {}) || {};
     all[Date.now()] = { id: id, worked: a, change: b, day: planDayKey(0) };
     ss('notes', all);
     try { toast('اتسجلت الملاحظة'); } catch (e) {}
    }
    close(); cont();
   };
   return true;
  } catch (e) { return false; }
 }
 /* بوابة الدرس: «خلصت» بيتقفل بعد اجتياز اختبار الدرس، مش بضغطة.
    الدرس اللي مالوش أسئلة بيفضل زي ما هو (مفيش بوابة بلا اختبار). */
 function lessonQuizPool(id) {
  var l = null;
  try { l = planLessonById(id) || null; } catch (e) {}
  if (!l) { try { (LIB.lessonIndex || []).forEach(function (x) { if (x && x.id === id) l = x; }); } catch (e) {} }
  if (!l) return [];
  /* شرح الإجابة: باتش الداتا بيتحط هنا بالفهرس، ومش بيغيّر أي شرح موجود */
  try {
    [window.MDM_QUIZ_WHY_PATCH, window.MDM_QUIZ_WHY_PATCH_2].forEach(function (PP) {
      var _P = (PP || {})[id] || {};
      if (Array.isArray(l.quiz)) l.quiz.forEach(function (q, i) { if (_P[i]) q.why = _P[i]; });
    });
  } catch (e) {}
  var out = [];
  /* أسئلة إضافية مربوطة بالدرس من data/lib-quiz-extra.js — بتتضاف للاختبار نفسه مش للعرض بس */
  var _extra = [];
  try { _extra = ((window.MIDMAR_LIB_QUIZ || {})[id]) || []; } catch (e) { _extra = []; }
  var _seenQ = {};
  function _qkey(x) { return String((x && x.q) || '').replace(/\s+/g, ' ').trim(); }
  var _all = (Array.isArray(l.quiz) ? l.quiz.slice() : []);
  (_extra || []).forEach(function (x) { if (x && _qkey(x) && !_seenQ[_qkey(x)]) _seenQ[_qkey(x)] = 1; });
  _all.forEach(function (x) { if (x && _qkey(x)) _seenQ[_qkey(x)] = 1; });
  (_extra || []).forEach(function (x) { if (x && _qkey(x) && _all.indexOf(x) < 0 && !(_all.some(function (y) { return _qkey(y) === _qkey(x); }))) _all.push(x); });
  if (_all.length) {
   _all.forEach(function (q) {
    if (q && String(q.q || "").trim() && Array.isArray(q.o)) {
     /* o فاضي = صح/غلط أو إجابة مكتوبة — لازم يتحوّل لخيارات وإلا السؤال يبقى مش قابل للإجابة */
     var _raw = q.a, _kind = "mcq", _o = q.o, _a = (typeof q.a === "number" ? q.a : q.o.indexOf(q.a));
     if (!q.o.length) {
       if (/^(صح|غلط)$/.test(String(_raw || "").trim())) { _kind = "tf"; _o = ["صح", "غلط"]; _a = (String(_raw).trim() === "صح" ? 0 : 1); }
       else { _kind = "fill"; _a = -1; }
     }
     out.push({ q: q.q, o: _o, a: _a, raw: _raw, kind: _kind, t: _kind, why: q.why || "", correct: q.correct, accept: q.accept || [], pts: q.pts || [], model: q.model || "", sec: q.sec || "", lid: id });
    }
   });
  }
  return out;
 }
 function finishLesson(id) {
 if (!state.quizPass[id]) {
  var pool = lessonQuizPool(id);
  if (pool.length) { state.route = { n: "lquiz", id: id }; render(); window.scrollTo(0, 0); return; }
 }
 state.doneL = state.doneL || {}; setDoneK("lesson", id, null, true);
 /* أي درس بيتعلّم بيحرّك بند اليوم لو موجود بنفس المعرّف */
 try {
  var _dp = planDay(0), _dits = (_dp && _dp.items) || [];
  for (var _di = 0; _di < _dits.length; _di++) {
   if (planIsDone(0, _di)) continue;
   var _dit = _dits[_di] || {};
   var _dlid = _dit.ref_id || _dit.lesson_id || _dit.id;
   if (String(_dlid) === String(id)) { try { MDM.planToggle(0, _di); } catch (e) { console.warn('dayToggle', e && e.message); } break; }
  }
 } catch (e) { console.warn('dayCounter', e && e.message); }
 /* الدرس اللي اتخلص بيتعلّم «تم» في بند اليوم كمان — العدّاد على الشاشة لازم يتغيّر */
 try { MDM.markDayDoneForLesson(id); } catch (e) {}
 var cont = function () {
  var loc = lessonLoc(id); if (!loc) { render(); return; }
  var all = secLessons(loc.cid, loc.name), i = all.map(function (x) { return x.id; }).indexOf(id);
  var nxt = all.slice(i + 1).concat(all.slice(0, i)).filter(function (x) { return !state.doneL[x.id]; })[0];
  if (nxt) { state.route = { n: "clesson", id: nxt.id }; render(); window.scrollTo(0, 0); }
  else { state.stack.pop(); render(); window.scrollTo(0, 0); }
 };
 /* التقدّم بيتسجّل ويتنقل فورًا — الملاحظة اختيارية وبعد كده، مش شرط */
 cont();
 try { askNote(id, function () {}); } catch (e) {}
 }
 /* فيديو القسم بيتعرض جوه صفحة الدرس نفسه لما الدرس ده هو اللي الفيديو بيشرحه (at) */
 /* كارت فيديو يوتيوب جوه الدرس: عنوان + قناة + «الفيديو ده بيقول إيه» + «الفايدة» + لابل اللغة */
 function lessonGenVid(id) {
 var d = (window.MDM_LESSON_VIDEOS || {})[id] || {};
 return String(d.video_generated || ((window.MDM_LESSON_GEN || {})[id]) || "").trim();
}
/* كارت فيديو الدرس: الفيديو بقى مربوط بمعرّف الدرس نفسه (زي اسم الملف في الإصدار).
   مش بيظهر غير لما الأصل يكون منشور فعلًا — واللي مش منشور مفيش له كارت ولا وعد. */
function lessonVideoCard(id) {
  var key = String(id || "").split(":").pop();
  if (!key) return "";
  var N = window.MidmarNative || {}, pub = false, local = false, sz = 0;
  try { pub = !!(N.lessonVideoPublished && N.lessonVideoPublished(key)); } catch (e) { pub = false; }
  if (!pub) return "";
  try { local = !!(N.lessonVideoExists && N.lessonVideoExists(key)); } catch (e) { local = false; }
  try { sz = Number(N.lessonVideoBytes && N.lessonVideoBytes(key)) || 0; } catch (e) { sz = 0; }
  var label = local ? 'شغّل فيديو الدرس' : ('نزّل فيديو الدرس' + (sz ? ' · ' + cntNum(Math.round(sz / 1048576)) + ' ميجا' : ''));
  return '<div class="mpCard vidCard"><div class="vidThumb">' + mi('play', 26, '#F07827') + '</div>' +
    '<div class="vidCardTx"><div class="mpT">فيديو الدرس</div>' +
    '<div class="mpS">' + (local ? 'الفيديو على جهازك، بيفتح من غير نت.' : 'بينزل لوحده ويفضل على جهازك.') + '</div></div>' +
    '<button class="mpBtn" onclick="MDM.openLessonVideo(\'' + key + '\')">' + label + '</button></div>';
}
function lessonOwnVideo(id) {
 var card = lessonVideoCard(id);
 if (card) return card;
 var file = lessonGenVid(id);
 if (file && videoFileAvailable(file)) return '<div class="secVid"><div class="secVidH">فيديو الدرس</div><video controls playsinline preload="metadata" src="' + escT(file) + '"></video></div>';
 return '';
}
/* فيديو القسم من يوتيوب: كارت تحت الدرس. القناتان التحليليتان بياخدوا سطر توضيحي إنها مش مرجع أكاديمي. */
var SECTION_YT_ANALYSIS = { 'The Tactics Guy': 1, 'Football Made Simple': 1 };
/* كارت فيديو يوتيوب مربوط بالدرس نفسه (data/lesson-videos-data.js)
   بيظهر لما يكون فيديو حقيقي مسجّل لنفس معرّف الدرس، وبيقول صريح إنه بيفتح على يوتيوب. */
/* آي دي فيديو صالح: من الحقل، أو من اللينك نفسه لو الحقل فاضي */
function ytIdOf(V) {
  V = V || {};
  var v = String(V.video_id || "").trim();
  if (/^[A-Za-z0-9_-]{6,}$/.test(v)) return v;
  var u = String(V.url || V.link || "");
  var m = u.match(/(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : "";
}
function lessonYtCard(id) {
  var key = String(id || "").split(":").pop();
  if (!key) return "";
  var _V = window.MDM_LESSON_VIDEOS || {};
  var V = _V[key] || _V[key.toLowerCase()] || _V[key.toUpperCase()] || {};
  /* القاعدة: أي درس عنده فيديو يوتيوب صالح بيتعرض كارتة — مهما كانت حالة الداتا،
     إلا اللي متسجل إنه مالوش فيديو. */
  if (String(V.status || "") === "no_video") return "";
  /* «مغطّى بفيديو قسم» بياخد كارتة بس لو الداتا قالت آي دي صريح، مش آي دي مستخرج من لينك */
  var _explicit = String(V.video_id || "").trim();
  if (String(V.status || "") === "already_covered" && !_explicit) return "";
  var vid = ytIdOf(V);
  if (!vid) return "";
  var esc2 = function (x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ch = dclean(String(V.channel || ""));
  var dur = String(V.duration || "");
  var ttl = dclean(String(V.title || V.summary_ar || ""));
  var what = String(V.summary_ar || "");
  var note = '<div class="ytSecNote">بيتشغّل جوه التطبيق، ومحتاج نت</div>';
  if (SECTION_YT_ANALYSIS[ch]) note += '<div class="ytSecNote">قناة تحليل متخصصة — مش مرجع أكاديمي</div>';
  return '<div class="mpCard ytSecCard">' +
    '<div class="ytSecH">فيديو الدرس' + (ch ? ' · <span class="ytSecCh" dir="ltr">' + esc2(ch) + '</span>' : '') +
      (dur ? ' <span class="ytSecDur">' + esc2(fixDigits(dur)) + '</span>' : '') + '</div>' +
    (ttl ? '<div class="ytSecT">' + esc2(ttl) + '</div>' : '') +
    (what && what !== ttl ? '<div class="ytSecS">' + esc2(what) + '</div>' : '') +
    note +
    '<a class="mpBtn" href="https://www.youtube.com/watch?v=' + encodeURIComponent(String(vid)) + '" target="_blank" rel="noopener" data-vid="' + esc2(vid) + '" style="display:inline-block;text-decoration:none">اتفرج على يوتيوب</a></div>';
}
MDM.lessonYtCard = lessonYtCard;
function sectionYtCard(secName, center) {
  var M = window.MDM_SECTION_YT || {};
  var n = String(secName || '').trim();
  if (!n) return '';
  var e = M[String(center || '') + '|' + n] || null;
  if (!e || !e.video_id) return '';
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var ch = String(e.channel || '');
  var isAnalysis = !!e.analysis || !!SECTION_YT_ANALYSIS[ch];
  var note = isAnalysis ? '<div class="ytSecNote">قناة تحليل متخصصة — مش مرجع أكاديمي</div>' : '';
  var part = String(e.partial || '').trim();
  if (part) note += '<div class="ytSecPart">بيغطي جزء من القسم: ' + esc(part) + '</div>';
  var vid = esc(e.video_id);
  return '<div class="mpCard ytSecCard">' +
    '<div class="ytSecH">فيديو القسم · <span class="ytSecCh" dir="ltr">' + esc(ch) + '</span>' +
      (e.dur ? ' <span class="ytSecDur">' + esc(fixDigits(String(e.dur))) + '</span>' : '') + '</div>' +
    '<div class="ytSecT" dir="ltr">' + esc(e.title || '') + '</div>' +
    (e.ar_what ? '<div class="ytSecS"><b>الفيديو ده بيقول إيه:</b> ' + esc(e.ar_what) + '</div>' : '') +
    (e.ar_benefit ? '<div class="ytSecS"><b>الفايدة:</b> ' + esc(e.ar_benefit) + '</div>' : '') +
    note +
    '<a class="mpBtn" href="https://www.youtube.com/watch?v=' + encodeURIComponent(String(vid)) + '" target="_blank" rel="noopener" data-vid="' + vid + '" style="display:inline-block;text-decoration:none">اتفرج على يوتيوب</a></div>';
}
MDM.sectionYtCard = sectionYtCard;
MDM.openSectionYt = function (id) {
  var u = 'https://www.youtube.com/watch?v=' + encodeURIComponent(String(id || ''));
  try { if (window.MidmarNative && MidmarNative.openExternal) { MidmarNative.openExternal(u); return; } } catch (e) {}
  try { window.open(u, '_blank'); } catch (e) {}
};
/* اسم القسم من معرّف الدرس نفسه لو الصفحة مبتحملوش */
function sectionNameOf(lessonId) {
  var P = window.MIDMAR_LIBRARY_PACK || {};
  var lid = String(lessonId || '').split(':').pop();
  var cs = P.centers || {};
  for (var c in cs) {
    var les = (cs[c] || {}).lessons || [];
    for (var i = 0; i < les.length; i++) {
      if (String(les[i].id) === lid) return { center: String(c), name: String(les[i].subjAr || les[i].subj || '') };
    }
  }
  var ex = window.MDM_EXTRA_LESSONS || [];
  for (var g = 0; g < ex.length; g++) {
    var gl = ex[g].lessons || [];
    for (var j = 0; j < gl.length; j++) {
      if (String(gl[j].id) === lid) return { center: String(ex[g].center || ''), name: String(gl[j].subjAr || gl[j].subj || '') };
    }
  }
  return { center: '', name: '' };
}
/* مفيش وعد بفيديو مش موجود: أي مكان كان بيكتب «الفيديو مش متاح» بقى مايعرضش حاجة */
function unavailableVideo() { return ''; }
/* ملف محلي موجود فعلاً في الحزمة أو على الجهاز؟ (المانيفست بيتولد وقت البناء من الملفات اللي في الـAPK) */
function mediaPresent(src) {
  var s = String(src == null ? '' : src).replace(/^\.?\//, '').trim();
  if (!s) return false;
  if (/^(https?:)?\/\//i.test(s) || /^(intent|market|mailto|tel):/i.test(s)) return true;   /* أونلاين/خارجي: مش ملف محلي */
  var L = window.MDM_MEDIA_FILES || [];
  for (var i = 0; i < L.length; i++) if (L[i] === s) return true;
  try { if (window.MidmarNative && MidmarNative.localVideoAvailable && MidmarNative.localVideoAvailable(s)) return true; } catch (e) {}
  return false;
}
try { window.mediaPresent = mediaPresent; } catch (e) {}
function videoFileAvailable(file) { return !window.MDM_videoAvailable || MDM_videoAvailable(file); }
 function secVidForLesson(id) {
  var C = window.MDM_CHAPTERS || {};
  var by = C.byLesson || {};
  var key = String(id);
  /* مفاتيح الفصول بمعرّف الدرس لوحده، والدرس بيتنادى بـ"مركز:معرّف" — نجرب الاتنين */
  var ch = by[key] || by[key.split(':').pop()];
  if (!ch || !ch.s) return null;
  var sid = String(ch.s);
  var dur = Number((C.secDur || {})[sid] || 0);
  var reg = (window.MDM_SECTION_VIDEOS || {})[String((C.secName || {})[sid] || "")];
  if (reg) { var e = (Object.prototype.toString.call(reg) === "[object Array]") ? reg[0] : reg; if (!dur) dur = Number((e && e.dur) || 0); }
  return { src: "media/sections/" + sid + ".mp4", dur: dur, a: Number(ch.a) || 0, b: Number(ch.b) || 0, sec: String((C.secName || {})[sid] || "") };
 }
 function secVidTime(x) {
  /* دالة واحدة لكل الأوقات: ثواني كاملة، ترحيل للدقايق، وخانتين لكل جزء */
  var t = Math.max(0, Math.round(Number(x) || 0)), m = Math.floor(t / 60), r = t % 60;
  var mm = toAr(m), ss = toAr(r);
  if (mm.length < 2) mm = "٠" + mm;
  if (ss.length < 2) ss = "٠" + ss;
  return mm + ":" + ss;
 }
 function secVidBlock(v) {
  if (!v) return "";
  var st = null; try { st = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { st = null; }
  var ready = !!(st && st.pack && st.state === "ready");
  if (ready && st.secTotal && Number(st.sec || 0) < Number(st.secTotal)) ready = false;
  if (!ready) {
    /* مفيش وعد: الأصل مش منشور = مفيش حاجة تظهر؛ منشور ومش على الجهاز = كارت تنزيل للفيديو ده لوحده */
    var _pub = false;
    try { _pub = !!(window.MidmarNative && MidmarNative.sectionVideoPublished && MidmarNative.sectionVideoPublished(v.id)); } catch (e) { _pub = false; }
    if (!_pub) return "";
    var _has = false;
    try { _has = !!MidmarNative.sectionVideoExists(v.id); } catch (e) { _has = false; }
    var _sz = 0;
    try { _sz = Number(MidmarNative.sectionVideoBytes(v.id)) || 0; } catch (e) { _sz = 0; }
    var _mb = _sz ? Math.round(_sz / 1048576) : 0;
    return '<div class="mpCard"><div class="mpT">فيديو القسم</div><div class="mpS">' +
      (_has ? 'الفيديو على جهازك، بيفتح من غير نت.' : 'بينزل لوحده' + (_mb ? '، حجمه ' + cntNum(_mb) + ' ميجا' : '') + '، وبيفضل على جهازك.') +
      '</div><button class="mpBtn" onclick="MDM.openSectionVideo(\'' + v.id + '\')">' + (_has ? 'شغّل فيديو القسم' : 'نزّل فيديو القسم') + '</button></div>';
  }
  if (!mediaPresent(v.src)) return '';   /* مش في الحزمة ومش على الجهاز: الكارت مايتعرضش */
  var head = (v.b > v.a)
    ? ('مقتطف من ملخص القسم · من ' + secVidTime(v.a) + ' لـ' + secVidTime(v.b))
    : ('مقتطف من ملخص القسم · من ' + secVidTime(v.a));
  return '<div class="secVid"><div class="secVidH">' + head + '</div>' +
   '<video controls playsinline preload="metadata" src="' + v.src + '" data-a="' + v.a + '" data-b="' + v.b + '"' +
   ' onloadedmetadata="try{this.currentTime=' + v.a + ';}catch(e){}"></video></div>';
 }

 /* ---------- «حلّل ماتش»: تمرين مش درس ---------- */
 function mlabData() { return window.MDM_MATCH_LAB || { matches: [] }; }
 function mlabKey(id) { return 'mdm_mlab_' + id; }
 function mlabLoad(id) {
  try { return JSON.parse(localStorage.getItem(mlabKey(id)) || '{}') || {}; } catch (e) { return {}; }
 }
 function mlabSave(id, obj) { try { localStorage.setItem(mlabKey(id), JSON.stringify(obj)); } catch (e) {} }
 function mlabSet(id, kind, idx, val) {
  var d = mlabLoad(id); d[kind] = d[kind] || []; d[kind][idx] = val; mlabSave(id, d);
 }
 function mlabToggle(id, idx, on) {
  var d = mlabLoad(id); d.done = d.done || {}; d.done[idx] = !!on; mlabSave(id, d);
 }
 function matchLab(id) {
  /* موديول «حلّل ماتش» الجديد لو موجود */
  try { if (window.MDM_MATCH_ANALYSIS && MDM_MATCH_ANALYSIS.matchLab) return MDM_MATCH_ANALYSIS.matchLab(id); } catch (e) { }
  var M = mlabData().matches || [], m = null;
  for (var i = 0; i < M.length; i++) if (M[i].id === id) m = M[i];
  if (!m) {
   var _list = (mlabData().matches || []);
   if (!_list.length) {
    return emptyBox("content", "مفيش ماتشات متسجلة", "الماتش لاب بيفتح من نقط التحليل: تختار النقطة اللي هتبص عليها، وبعدها تختار الماتش.") +
     '<button class="btn wide" style="margin-top:10px" onclick="MDM.openFocus24()">افتح نقط التحليل</button>';
   }
   return '<div class="xd-card">الماتش ده مش موجود.</div>' +
    '<button class="btn wide" style="margin-top:10px" onclick="MDM.openMatchLab(\'' + String(_list[0].id).replace(/'/g, "") + '\')">افتح ماتش جاهز: ' + txt(_list[0].ar || _list[0].id) + '</button>';
  }
  var d = mlabLoad(id) || {};
  var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>';
  h += '<div class="xd-title">' + txt(m.ar) + '</div>';
  h += '<div class="xd-src">' + txt(m.channel) + ' · المستوى: ' + txt(m.level) + '</div>';
  h += '<div class="xd-card" style="padding:12px 14px"><div style="font-weight:700;margin-bottom:6px">ليه الماتش ده؟</div><div class="muted">' + txt(m.why) + '</div></div>';
  h += '<div class="xd-card" style="padding:12px 14px">' + unavailableVideo() + '</div>';
  function block(title, kind, items, hint) {
   var out = '<div class="xd-card" style="padding:12px 14px"><div style="font-weight:700;margin-bottom:4px">' + title + '</div>'
        + '<div class="muted" style="margin-bottom:8px">' + hint + '</div>';
   for (var k = 0; k < items.length; k++) {
    var v = (d[kind] || [])[k] || '';
    var done = !!(d.done || {})[k];
    out += '<div style="margin-bottom:10px">'
        + '<div style="display:flex;gap:8px;align-items:flex-start">'
        + '<input type="checkbox" ' + (done ? 'checked' : '') + ' onchange="MDM.mlabTick(\'' + id + '\',' + k + ',this.checked)" style="margin-top:6px">'
        + '<div style="flex:1"><div style="font-size:14px;margin-bottom:4px">' + (k + 1) + '. ' + txt(items[k]) + '</div>'
        + '<textarea rows="2" oninput="MDM.mlabSet(\'' + id + '\',\'' + kind + '\',' + k + ',this.value)" '
        + 'style="width:100%;box-sizing:border-box;border:1px solid #D8C3A5;border-radius:10px;padding:10px;font:inherit;font-size:15px;line-height:1.7;background:#FFFFFF !important;color:#2B1D10 !important;caret-color:#2B1D10">'
        + txt(v) + '</textarea></div></div></div>';
   }
   return out + '</div>';
  }
  h += block('قبل الماتش · ٣ أسئلة', 'before', m.before, 'اكتب توقعك قبل ما تشغّل الفيديو. ده اللي هتقارن بيه بعدين.');
  h += block('وانت بتتفرج · ٥ حاجات تراقبها', 'during', m.during, 'علّم على اللي خلصته، واكتب اللي شفته في سطر.');
  h += block('بعد الماتش · ٣ استنتاجات', 'after', m.after, 'اكتب استنتاجك، وبعدها اضغط قارن.');
  var filled = ((d.after || []).filter(function (x) { return x && x.trim(); })).length >= 3;
  h += '<button class="btn wide" style="margin:10px" onclick="MDM.mlabReveal()">قارن اللي كتبته باللي الماتش قاله</button>';
  h += '<div id="mlab-rev" style="display:none">';
  if (m.reveal) {
   h += '<div class="xd-card" style="padding:12px 14px"><div class="muted" style="margin-bottom:6px">' + txt(m.reveal.label || '') + '</div>';
   ['before', 'during', 'after'].forEach(function (k) {
    var yours = (d[k] || []).filter(function (x) { return x && x.trim(); });
    var theirs = (m.reveal[k] || []);
    if (!theirs.length) return;
    h += '<div style="margin:10px 0 4px;font-weight:700">' + (k === 'before' ? 'قبل الماتش' : k === 'during' ? 'أثناء الماتش' : 'بعد الماتش') + '</div>';
    h += '<div style="font-size:14px">اللي كتبته: ' + (yours.length ? txt(yours.join(' · ')) : 'ما كتبتش') + '</div>';
    for (var q = 0; q < theirs.length; q++) h += '<div style="font-size:14px;margin-top:4px">• ' + txt(theirs[q]) + '</div>';
   });
   h += '</div>';
  }
  if (m.sources) h += '<div class="xd-src" style="margin-top:8px">' + m.sources.map(txt).join('<br>') + '</div>';
  h += '</div>';
  if (!filled) h += '<div class="muted" style="margin:6px 0 18px">اكتب التلات استنتاجات الأول عشان المقارنة تبان.</div>';
  return h;
 }
 function sciFindId(lid) {
  var want = idnorm(lid), hit = null;
  var S = sciAll() || {};
  Object.keys(S).forEach(function (sid) {
    (((S[sid] || {}).modules) || []).forEach(function (m) {
      (m.lessons || []).forEach(function (l) { if (l && idnorm(l.id) === want) hit = { sid: sid, lid: l.id }; });
    });
  });
  return hit;
}
/* بلوك السلامة: بيتعرض تحت كل درس إصابة، مش جوه المتن، عشان يبان من غير ما اللاعب يدوّر عليه */
function safetyBlock(L) {
 var t = (window.MDM_SAFETY || {})[L && L.id];
 if (!t) return '';
 return '<div class="card" style="margin-top:14px;border:2px solid #B3261E;background:rgba(179,38,30,.07);border-radius:14px;padding:12px 14px">' +
 '<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">' + ti('injury', 20) +
 '<b style="font-family:var(--fh);color:#B3261E;font-size:calc(var(--base)*1.05)">سلامة اللاعب — اقرا ده قبل أي قرار</b></div>' +
 '<div style="line-height:1.95">' + txt(t) + '</div></div>';
}
function clesson(id) {
 if (libDrill(id)) return exerciseView(id);
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
 var L = (LIB.lessonIndex || []).filter(function (x) { return x.id === id; })[0];
 /* دروس العلوم (data/science/*) مش في المكتبة: نفتحها من مصدرها بدل صفحة فاضية */
 if (!L) { var _sf = sciFindId(id); if (_sf) { try { return sciLesson(_sf.sid, _sf.lid); } catch (e) {} } return h; }
 var _loc = lessonLoc(id); if (_loc) { state.lastSec[_loc.cid + "|" + _loc.name] = id; ss("lastSec", state.lastSec); }
 /* شبكة أمان: أي حقل في الدرس مش في اللستة دي بيطبع تحذير في الكونسول بدل ما يضيع في صمت */
 try {
  var _KNOWN_L = { ar:1,body:1,case:1,ch:1,drill:1,en:1,ex:1,field:1,figs:1,goal:1,goals:1,id:1,intro:1,minutes:1,mistakes:1,order:1,progress:1,quiz:1,review:1,reviewDate:1,reviewNotes:1,reviewStatus:1,reviewer:1,reviewerSpecialty:1,sourceVerified:1,srcCount:1,srcLine:1,subj:1,subjAr:1,sum:1,terms:1,terms_note:1,use:1,placeholder:1,center:1,libLesson:1,why:1,src:1,source:1,en_terms:1,steps:1,images:1,see_it:1,session_use:1,common_errors:1,example:1,progression:1,title:1 };
  var _unkL = Object.keys(L).filter(function (k) { return !_KNOWN_L[k]; });
  if (_unkL.length) console.warn('clesson: حقل مش معروف → ' + _unkL.join(', '));
 } catch (e) { console.warn('clesson knownKeys: ' + (e && e.message)); }
 function txt(x) { if (x === undefined || x === null) return ""; var v = String(x); if (/^(undefined|null|NaN)$/.test(v.trim()) || /\bundefined\b|\bNaN\b/.test(v)) return ""; return fixDigits(v); }
 function isA(x) { return Object.prototype.toString.call(x) === "[object Array]"; }
 function normPr(x) { return String(x === undefined || x === null ? '' : x).replace(/[()\s]+/g, ' ').trim().toLowerCase(); }
 h += '<h1 class="lesH1">' + txt(L.ar) + '</h1>';
 try {
  var _LA = (window.MDM_LESSON_AGES || {})[id];
  if (_LA && _LA.l) {
   var _spec = String(_LA.l || '').indexOf('للمدرب') !== 0;
   var _ageLbl = (_spec ? 'مناسب لـ: ' : '') + _LA.l;
   h += '<div style="margin:12px 0 0"><span style="display:inline-block;padding:7px 12px;border-radius:10px;font-size:13.5px;font-weight:700;background:' +
     (_spec ? '#F07827' : '#E8E1D3') + ';color:' + (_spec ? '#14161A' : '#6B6255') + '">' + txt(_ageLbl) + '</span></div>';
  }
 } catch (e) { console.warn('lesson age: ' + (e && e.message)); }

 var _chAr = /[\u0600-\u06FF]/.test(String(L.ch || ''));
 h += '<div class="chips"><span class="chip on">' + txt(L.subjAr) + '</span>' + ((L.ch && !sameName(L.ch, L.subjAr)) ? '<span class="chip' + (_chAr ? '' : ' chip-en') + '"' + (_chAr ? '' : ' dir="ltr"') + '>' + txt(L.ch) + '</span>' : '') + rvChip(id) + '</div>';
 h += rvNote(id);
 h += lessonOwnVideo(id);
 var _sn = sectionNameOf(id);
 var _cid = String(id || '').indexOf(':') >= 0 ? String(id).split(':')[0] : _sn.center;
 var _ytB = (window.MDM_ytBlock ? window.MDM_ytBlock(id) : '');
 if (!_ytB) h += sectionYtCard(L.subjAr || _sn.name, _cid);
 h += lessonYtCard(id);
 h += lessonImgsHtml(id);
 h += secVidBlock(secVidForLesson(id));
 h += _ytB;
 /* رسم توضيحي للدرس لو موجود */
 try {
  var _IM = (window.MDM_LESSON_IMG || {})[id];
  var _src = _IM ? (Array.isArray(_IM) ? _IM[0] : _IM) : '';
  if (_src) h += '<div style="margin:14px 0"><img src="' + _src + '" alt="" style="width:100%;border-radius:14px;border:1px solid #E2D9C7" loading="lazy"></div>';
 } catch (e) { }
 h += '<div class="lesActs">' +
 '<button class="lesAct" onclick="MDM.shareLesson(\'' + id + '\')">' + ti('share', 20) + '<span>مشاركة</span></button>' +
 '<button class="lesAct" onclick="MDM.saveLesson(\'' + id + '\')">' + ti('download', 20) + '<span>ملف جاهز للطباعة</span></button>' +
 '</div>';
try { if (window.MIDMAR_MINDMAP && window.MIDMAR_MINDMAP.sectionHTML) { var _mm = window.MIDMAR_MINDMAP.sectionHTML(id); if (_mm) h += _mm; } } catch (e) { console.warn('mindmap: ' + id + ' ' + (e && e.message)); }
 if (L.sum) h += '<div class="card"><div style="font-family:var(--fh);font-size:19px;margin-bottom:6px">الخلاصة</div><p style="margin:0;line-height:1.95">' + txt(L.sum) + '</p></div>';
  try { if (window.MIDMAR_LESSON_ART && MIDMAR_LESSON_ART.sectionHTML) { var _la = MIDMAR_LESSON_ART.sectionHTML(id); if (_la) h += _la; } else { console.warn('lesson art: not loaded for ' + id); } } catch (e) { console.warn('lesson art failed ' + id + ': ' + (e && e.message)); }
 if (isA(L.goals) && L.goals.length) {
 h += '<div class="card"><h2 class="cardh">هتعرف إيه</h2><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
 L.goals.map(function (g) { return '<li>' + txt(g) + '</li>'; }).join("") + '</ul></div>';
 }
 if (L.intro) h += '<div class="card"><div style="line-height:1.95;opacity:.94">' + txt(L.intro) + '</div></div>';
 if (isA(L.body) && L.body.length) {
 var _chipDone = false;
 h += '<div class="section-title"><h2>الشرح</h2></div>';
 h += L.body.map(function (b) {
 var hh = isA(b) ? b[0] : "", tt = isA(b) ? b[1] : b;
 return '<div class="card">' + (hh ? '<div style="font-family:var(--fh);font-size:18px;margin-bottom:6px">' + txt(hh) + '</div>' : '') +
 '<div style="opacity:.92;line-height:1.95">' + paras(txt(tt)) + '</div>' + ((!_chipDone && window.__mdmHasNum && window.__mdmHasNum(tt) && window.srcChipOf) ? ((_chipDone = true), window.srcChipOf(L)) : '') + '</div>';
 }).join("");
 }
 if (L.case) h += '<div class="card"><h2 class="cardh">حالة من الملعب</h2><div style="line-height:1.95">' + txt(L.case) + '</div></div>';
 if (L.use) h += '<div class="card"><h2 class="cardh">تستخدمه إزاي</h2><div style="line-height:1.95">' + txt(L.use) + '</div></div>';
 if (isA(L.field) && L.field.length) {
 h += '<div class="card"><h2 class="cardh">تطبيق على الملعب</h2><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
 L.field.map(function (f) { return '<li>' + txt(f) + '</li>'; }).join("") + '</ul></div>';
 }
 if (isA(L.ex) && L.ex.length) {
 h += '<div class="section-title"><h2>أمثلة من فئاته</h2></div>';
 h += L.ex.map(function (x) { return '<div class="card"><div style="opacity:.9;line-height:1.95">' + txt(x) + '</div></div>'; }).join("");
 }
 if (isA(L.mistakes) && L.mistakes.length) {
 h += '<div class="card"><h2 class="cardh">أخطاء شائعة</h2><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
 L.mistakes.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join("") + '</ul></div>';
 }
 if (isA(L.progress) && L.progress.length) {
 h += '<div class="card"><h2 class="cardh">التقدم والتراجع</h2><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
 L.progress.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join("") + '</ul></div>';
 }
 /* شرح الإجابة من باتش الداتا (قبل بناء القايمة) */
 try {
   var _pw = [window.MDM_QUIZ_WHY_PATCH, window.MDM_QUIZ_WHY_PATCH_2, window.MDM_QUIZ_WHY_PATCH_3];
   _pw.forEach(function (PP) { var m = PP && PP[L.id]; if (!m) return; (isA(L.quiz) ? L.quiz : []).forEach(function (q, i) { if (m[i]) q.why = m[i]; }); });
 } catch (e) {}
 var LQZ = (isA(L.quiz) ? L.quiz : []).concat(((window.MIDMAR_LIB_QUIZ || {})[L.id]) || []).filter(function (q) { return q && String(q.q || '').trim(); }).slice(0, 14);
 if (LQZ.length) {
 window.__LQZ = LQZ;
 h += '<div class="section-title"><h2>اختبر نفسك</h2><span class="muted">' + cntNum(LQZ.length) + " سؤال</span></div>";
 h += LQZ.map(function (q, qi) { return quizItemHTML(q, qi); }).join("");
 }
 if (isA(L.figs) && L.figs.length) {
 var svgs = L.figs.filter(function (f) { return isA(f) && typeof f[0] === "string" && f[0].indexOf("<svg") === 0; });
 if (svgs.length) {
 window.__MDM_FIGS = window.__MDM_FIGS || {};
 h += '<div class="section-title"><h2>الرسم</h2><span class="muted">اضغط على الرسمة تكبّرها</span></div>';
 h += svgs.map(function (f, fi) {
 var _k = String(L.id) + '_' + fi;
 window.__MDM_FIGS[_k] = f[0];
 return '<div class="card" style="padding:8px;cursor:zoom-in" onclick="MDM.figZoom(\'' + _k + '\')"><div style="direction:ltr">' + f[0] + '</div>' + (f[1] ? '<div class="muted" style="margin-top:6px">' + leadMk(f[1]) + '</div>' : '') + '</div>';
 }).join("");
 }
 }
 if (L.drill && L.drill.title) {
 var d = L.drill;
 h += '<div class="card"><h2 class="cardh">التمرين</h2>' +
 '<div style="font-family:var(--fh);font-size:18px;margin-bottom:8px">' + txt(d.title) + '</div>';
 var meta = [];
 if (d.area) meta.push("المساحة: " + txt(d.area));
 if (d.n) meta.push("العدد: " + txt(d.n));
 if (d.time) meta.push("الوقت: " + txt(d.time));
 if (d.int) meta.push("الشدة: " + txt(d.int));
 if (d.rest) meta.push("الراحة: " + txt(d.rest));
 if (meta.length) h += '<div class="muted" style="line-height:1.9;margin-bottom:8px">' + meta.join(" · ") + '</div>';
 if (isA(d.how) && d.how.length) h += '<ol style="margin:0;padding-inline-start:20px;line-height:2">' + d.how.map(function (x) { return '<li>' + txt(x) + '</li>'; }).join("") + '</ol>';
 if (d.up) h += '<div style="margin-top:8px"><b>تصعيب:</b> ' + txt(d.up) + '</div>';
 if (d.down) h += '<div style="margin-top:4px"><b>تسهيل:</b> ' + txt(d.down) + '</div>';
 if (isA(d.err) && d.err.length) h += '<div style="margin-top:8px"><b>أخطاء:</b> ' + d.err.map(txt).join(" · ") + '</div>';
 if (d.note) h += '<div class="muted" style="margin-top:8px;line-height:1.9">' + txt(d.note) + '</div>';
 h += '</div>';
 }
 h += safetyBlock(L);
 var _srcs = srcEntries(L);
 var _v2 = (window.MIDMAR_LESSON_SOURCES_V2 || {})[L && L.id];
 if (_v2) {
 h += srcDetails(L);
 } else if (_srcs.length) {
 h += '<details class="srcd" open><summary>' + mi("book", 18) + '<span>المصادر</span><span class="srcc">' + cntNum(_srcs.length) + '</span></summary>' +
 '<div class="srcb" dir="ltr" style="text-align:left">' + _srcs.map(function (x) {
 return srcRowHTML(x.text, x.url);
 }).join("") + '</div></details>';
 }
 if (L.id === "d-s18-ad1") {
 h += '<div class="card" style="margin-top:14px"><div class="muted" style="line-height:1.9">الدرس تعليمي · مش بديل عن استشارة الطبيب ولا عن الجهة الوطنية لمكافحة المنشطات. القائمة المحظورة بتتحدّث كل سنة، فراجع النسخة الرسمية قبل أي قرار. </div></div>';
 }
 if (isA(L.terms) && L.terms.length) {
 h += '<div class="section-title" id="lesTermsSec"><h2>مصطلحات الدرس</h2><span class="muted">' + termCount(L.terms.length) + "</span></div>";
 h += '<div class="card"><div style="line-height:1.95">' + L.terms.map(function (t) {
 var ar = isA(t) ? t[0] : (t.ar || ""), en = isA(t) ? t[1] : (t.en || ""), def = isA(t) ? t[2] : (t.def || ""), pr = isA(t) ? t[3] : (t.pron || "");
 return '<div style="padding:7px 0;border-bottom:1px solid var(--line,#e6e8ee)"><b>' + txt(ar) + '</b>' + (en ? ' <span class="muted">— ' + txt(en) + '</span>' : '') + (pr && normPr(pr) !== normPr(en) ? '<div class="muted" style="margin-top:2px">النطق: ' + txt(pr) + '</div>' : '') + (en && window.mdmEnChips ? mdmEnChips(en) : '') + (window.mdmArBtn ? mdmArBtn(def || ar) : '') + (def ? '<div style="opacity:.92">' + txt(def) + '</div>' : '') + '</div>';
 }).join("") + '</div></div>';
 }
 h += (window.mdmLinksBlock ? mdmLinksBlock(id) : '');
 h += state.doneL[id] ? '<button class="btn donebtn locked" disabled>' + ti('done', 18) + ' خلصت الدرس</button>' : '<button class="btn donebtn" onclick="MDM.finish(\'' + id + '\')">' + ti('done', 18) + ' خلصت الدرس</button>';
 return h;
 }
 /* شاشة اختبار الدرس — بتفتح من بوابة «خلصت» */
 function lessonQuizView(id) {
  var pool = lessonQuizPool(id), l = null;
  try { l = planLessonById(id); } catch (e) {}
  var t = (l && (l.t || l.title || l.ar)) || "";
  if (!pool.length) return "<h1>اختبار الدرس</h1><div class='card'>الدرس ده مالوش أسئلة، تقدر تعلّمه خلصت.</div>" +
   "<button class='btn' onclick=\"MDM.quizForce('" + id + "')\">علّمه خلصت</button>";
  var h = "<h1>اختبار الدرس</h1><div class='muted' style='line-height:1.9;margin-bottom:10px'>لازم تجتاز الاختبار عشان الدرس يتعلّم خلصت. النجاح من ٦٠٪.</div>";
  if (t) h += "<div class='card' style='margin-bottom:10px'><div class='ttl'>" + txt(t) + "</div></div>";
  h += "<div id='lqwrap'>" + pool.map(function (q, i) {
   var _opts = (q.kind === "fill")
     ? "<input class='srch' id='lqf" + i + "' placeholder='اكتب الإجابة' style='margin-top:6px'>"
     : q.o.map(function (op, oi) { return "<label class='opt'><input type='radio' name='lq" + i + "' value='" + oi + "'><span>" + txt(op) + "</span></label>"; }).join("");
   return "<div class='card' style='margin-top:10px'><div class='ttl' style='margin-bottom:8px'>" + cntNum(i + 1) + " " + txt(q.q) + "</div>" +
    _opts +
    "</div>";
  }).join("") + "</div>";
  h += "<button class='btn' style='margin-top:14px;width:100%' onclick=\"MDM.lqSubmit('" + id + "')\">سلّم الاختبار</button>";
  h += "<div id='lqres'></div>";
  return h;
 }
 function isNativeApp() {
 try { return !!(window.MidmarNative && (MidmarNative.mediaStatus || MidmarNative.downloadMedia)); } catch (e) { return false; }
}
function notAvailCard(what) {
 var w = what || 'المحتوى';
 var msg = isNativeApp()
  ? 'اللي اتفتح ده مش موجود في النسخة اللي على جهازك. ارجع وافتح حاجة تانية، أو نزّل المحتوى من «حسابي».'
  : 'اللي اتفتح ده مش موجود في النسخة الحالية. ارجع وجرّب حاجة تانية.';
 return '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>' +
  '<div class="card" style="margin-top:12px"><div class="xd-et">' + w + ' مش متاح</div>' +
  '<div class="muted" style="margin-top:6px;line-height:1.9">' + msg + '</div>' +
  '<button class="btn" style="margin-top:12px;width:100%" onclick="MDM.back()">رجوع</button></div>';
}
function lesson(id) {
 if (libDrill(id)) return exerciseView(id);
 // دروس المكتبة محتواها الكامل في حزمة المكتبة: نفس مسار المركز (clesson) عشان الرابط المباشر يفتح الدرس كامل
 if (libLesson(id)) return clesson(id);
 var e = lessonEntry(id);
 if (!e) return notAvailCard('الدرس');
 findLesson(id).then(function (l) {
 if (!l) { var _a0 = document.getElementById("app"); if (_a0) { _a0.innerHTML = notAvailCard('الدرس'); _a0.className = "fade"; } return; }
 var fav = state.favs.indexOf(id) >= 0;
 var cn = e.centers.map(function (c) { var x = centerById(c); return x ? '<span class="chip" style="display:inline-flex;align-items:center;gap:6px">' + ico(x.key, 16) + x.name + "</span>" : ""; }).join("");
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>' +
 "<h1>" + txt(l.title || l.name_ar || l.ar || l.name || e.title || id) + (l.placeholder ? '<span class="badge">بنية</span>' : "") + "</h1>" +
 lessonImgsHtml(id) + '<div class="lesson-body">' + String(Object.prototype.toString.call(l.body)==="[object Array]" ? l.body.join("\n") : (l.body && typeof l.body === "object" ? (l.body.text || "") : (l.body || ""))).split("\n").map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +
 '<div class="section-title"><h2>بيتعرض في</h2></div><div class="chips">' + cn + "</div>" +
 '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">' +
 '<button class="btn ' + (fav ? "amber" : "ghost") + '" onclick="MDM.fav(\'' + id + '\')">' + (fav ? " في المفضلة" : " ضيف للمفضلة") + "</button>" +
 (l.terms && l.terms.length ? '<button class="btn ghost" onclick="MDM.openCard(\'' + id + '\')">كارت التمرين</button>' : "") +
 "</div>";
 var app = document.getElementById("app"); app.innerHTML = h; app.className = "fade";
 pushHist(id);
 });
 return '<div class="muted">بيحمّل…</div>';
 }
/* صور الدرس في مسار الخطة: بتظهر بالحجم الكامل، ولو مفيش صورة الشاشة بتقول كده صريح */
/* صور الدرس: القيمة في data/lesson-img.js ممكن تكون ملف واحد أو قائمة ملفات. */
/* حالة صورة الدرس: موجودة على الجهاز؟ أصلها منشور؟ (اللي مش منشور مبيتعرضش ولا بيتوعد بيه) */
function lessonImgId(path) {
  return String(path || "").replace(/^img\/lessons\//, "").replace(/\.[A-Za-z0-9]+$/, "");
}
var _imgStateCache = {};
function lessonImgState(path) {
  var id = lessonImgId(path);
  if (_imgStateCache[id]) return _imgStateCache[id];
  var N = window.MidmarNative || {}, local = false, pub = false;
  try { local = !!(N.lessonImageExists && N.lessonImageExists(id)); } catch (e) { local = false; }
  try { pub = !!(N.lessonImagePublished && N.lessonImagePublished(id)); } catch (e) { pub = false; }
  var out = { id: id, local: local, pub: pub };
  _imgStateCache[id] = out;
  return out;
}
MDM.lessonImgCacheClear = function () { _imgStateCache = {}; };
window.MDM_lessonImgs = function (id) {
  var v = (window.MDM_LESSON_IMG || {})[String(id)];
  if (!v) return [];
  var paths = Array.isArray(v) ? v.slice() : [v];
  return paths.filter(function (path) { return !/^img\/lessons\//.test(path) || lessonImgState(path).local; });
};
function lessonImgTag(path, label) {
 return '<img class="xd-lesson-img" src="' + (window.MDM_mediaUrl ? escT(MDM_mediaUrl(path)) : escT(path)) + '" alt="' + escT(label || '') + '" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><div class="xd-img-miss" hidden>الصورة مش ظاهرة على الشاشة</div>';
}
function lessonImgsHtml(id) {
 var v = (window.MDM_LESSON_IMG || {})[String(id)];
 if (!v) return "";
 var paths = Array.isArray(v) ? v : [v];
 var out = [], waiting = [];
 paths.forEach(function (p) {
  var st = lessonImgState(p);
  if (st.local) { out.push(lessonImgTag(p, "")); return; }
  if (!st.pub) return;                       /* مش منشور: مفيش صورة ومفيش وعد */
  waiting.push(st.id);
  out.push('<div class="xd-img-wait">الصورة هتتنزّل أول ما تفتح الدرس</div>');
 });
 if (waiting.length && window.MidmarNative && MidmarNative.lessonImageFetch) {
  waiting.forEach(function (k) { try { MidmarNative.lessonImageFetch(k); } catch (e) {} });
 }
 return out.join("");
}
window.MDM_imageReady = function (id, ok) { if (ok) { try { render(); } catch (e) {} } };
 function card(id) {
 findLesson(id).then(function (l) {
 if (!l) { var _a0 = document.getElementById("app"); if (_a0) { _a0.innerHTML = notAvailCard('الدرس'); _a0.className = "fade"; } return; }
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>كارت التمرين</h1>';
 h += '<div class="muted" style="margin-bottom:14px">الكارت ده هو المكان الوحيد اللي بيظهر فيه المصطلح بالإنجليزي. </div>';
 (l.terms || []).forEach(function (t) {
 var en = (t.en && t.en.trim()) ? t.en : "—";
 h += '<div class="term"><div class="lab">المصطلح بالإنجليزي</div><div class="en">' + en + '</div>' +
 '<div class="lab" style="margin-top:10px">بالعربي</div><div class="ar">' + t.ar + "</div></div>";
 });

 document.getElementById("app").innerHTML = h;
 });
 return '<div class="muted">بيحمّل…</div>';
 }
 function goalLine(d) { var g = [].concat(d.goal || []).filter(Boolean); return g.length ? escT(g.join(" · ")) : ""; }
 function groupByCenter(list, rowFn) {
 var order = [], by = {};
 list.forEach(function (x) {
  var c = centerById(x.center), cn = c ? c.name : "";
  if (!by[cn]) { by[cn] = []; order.push(cn); }
  by[cn].push(x);
 });
 return order.map(function (cn) {
  var head = cn ? '<div class="muted" style="margin:12px 4px 2px;font-family:var(--fh);font-size:14px">' + cn + '</div>' : '';
  return head + by[cn].map(rowFn).join("");
 }).join("");
 }
 function arCount(n, one, two, few, many) {
 n = Number(n) || 0;
 if (n === 1) return one;
 if (n === 2) return two;
 if (n >= 3 && n <= 10) return cntNum(n) + " " + few;
 return cntNum(n) + " " + many;
 }

/* ===== بحث واحد بيغطي الدروس العلمية والتمارين ودروس المكتبة =====
   المجموعة بتتبني من sciAll() — نفس الدالة اللي الشاشات بترسم بيها — مش من MDM_SCI الخام،
   عشان أي درس بيتضاف وقت التشغيل يدخل البحث. المنطق كله في data/search_core.js. */
function mdmFlat(v) {
 if (v == null) return "";
 if (Object.prototype.toString.call(v) === "[object Array]") return v.map(mdmFlat).join(" ");
 if (typeof v === "object") { var o = []; Object.keys(v).forEach(function (k) { o.push(mdmFlat(v[k])); }); return o.join(" "); }
 return String(v);
}
/* نص الوحدة للبحث: كل حقل بيتفصل بفاصل، والأرقام بتتقري بوحدتها — عشان «٦٠» ما تلزقش
   في العنوان ولا في اسم المرحلة على الشاشة. */
function mdmFlatUnit(u) {
 var out = [];
 Object.keys(u || {}).forEach(function (k) {
  var v = u[k];
  if (v == null || v === "") return;
  if (typeof v === "number") {
   if (k === "total" || k === "minutes" || k === "total_minutes") out.push(v + " دقيقة");
   else if (k === "week") out.push("أسبوع " + v);
   else out.push(String(v));
   return;
  }
  var s = mdmFlat(v).trim();
  if (s) out.push(s);
 });
 return out.join(" · ");
}
/* نص العرض للمقطع: حقول المحتوى بس — مفيش بيانات رسم ولا كابشن صورة ولا معرّفات.
   الفهرس نفسه بيفضل كامل (text) عشان البحث ما يخسرش تغطية. */
var _CT_STR = { t: 1, ar: 1, title: 1, name: 1, name_ar: 1, text: 1, h: 1, s: 1, p: 1, step: 1, q: 1, sum: 1, intro: 1, body: 1, use: 1, case: 1, ex: 1, mistakes: 1, goals: 1, terms: 1, goal: 1, equipment: 1, duration_text: 1, steps: 1, coaching_points: 1, progression: 1, regression: 1, intensity: 1 };
function _ctext(o, keys) {
 var out = [];
 function push(v) {
  if (v == null) return;
  if (typeof v === "string") { if (v.trim()) out.push(v); return; }
  if (typeof v === "number") { out.push(String(v)); return; }
  if (Array.isArray(v)) { v.forEach(push); return; }
  if (typeof v === "object") { Object.keys(v).forEach(function (k) { if (_CT_STR[k]) push(v[k]); }); }
 }
 (keys || Object.keys(_CT_STR)).forEach(function (k) { push(o[k]); });
 return out.join(" · ");
}
function searchCorpus() {
 if (window.__mdmSearchCorpus) return window.__mdmSearchCorpus;
 var S = window.MDM_SEARCH; if (!S) return null;
 var sci = [], all = sciAll();
 Object.keys(all).forEach(function (sid) {
  var sec = all[sid] || {};
  (sec.modules || []).forEach(function (m) {
   (m.lessons || []).forEach(function (l) {
    sci.push({ ref: "sci:" + sid + "/" + l.id, title: l.t || l.id, text: mdmFlat(l.b || []), meta: { sid: sid, id: l.id, mod: m.t || "", ct: _ctext(l, ["t", "body", "goals", "terms"]) } });
   });
  });
 });
 var dr = [], lb = [];
 Object.keys(LIB.centers || {}).forEach(function (cid) {
  var c = LIB.centers[cid] || {};
  (c.drills || []).forEach(function (d) { dr.push({ ref: "drill:" + cid + "/" + d.id, title: d.name_ar || d.name || d.id, text: mdmFlat(d), meta: { center: cid, id: d.id, ct: _ctext(d, ["name_ar", "goal", "equipment", "duration_text", "steps", "coaching_points", "progression", "regression", "intensity"]) , raw: d} }); });
  (c.lessons || []).forEach(function (l) { lb.push({ ref: "lib:" + cid + "/" + l.id, title: l.ar || l.t || l.title || l.name_ar || l.name || l.id, text: mdmFlat(l), meta: { center: cid, id: l.id, ct: _ctext(l, ["ar", "t", "title", "sum", "intro", "body", "use", "case", "ex", "mistakes", "goals", "terms"]) } }); });
 });
 var un = [], fa = [];
 (LIB.unitIndex || []).forEach(function (u) {
  un.push({ ref: "unit:" + u.id, title: u.title || ("وحدة " + u.id), text: mdmFlatUnit(u), meta: { id: u.id, ct: _ctext(u, ["title", "goal", "age_group", "phase"]), raw: u } });
 });
 ((window.MIDMAR_FACTS || {}).facts || []).forEach(function (f) {
  fa.push({ ref: "fact:" + f.id, title: f.title || ("معلومة " + f.id), text: mdmFlat({ title: f.title, text: f.text, era: f.era }), meta: { id: f.id, day: +f.day || 0, ct: _ctext(f, ["title", "text", "era"]), raw: f } });
 });
 S.addCorpus({ key: "unit", label: "وحدات", boost: 3, docs: un });
 S.addCorpus({ key: "fact", label: "معلومات كورة", boost: 3, docs: fa });
 S.addCorpus({ key: "sci", label: "دروس علمية", boost: 6, docs: sci });
 S.addCorpus({ key: "drill", label: "تمارين", boost: 4, docs: dr });
 S.addCorpus({ key: "lib", label: "دروس المكتبة", boost: 2, docs: lb });
 S.ensureAll();
 window.__mdmSearchCorpus = S;
 return S;
}
function uiClean(t, keepEdges) {
 /* أي معرّف خام زي sp-24-هـ-د أو ssu-L91 ممنوع يظهر للمستخدم */
 var o = String(t || "");
 /* معرّفات زي d-s٩-an٧ · ssu-L١٢٠ · sp-24-هـ-د — أي حاجة فيها شرطة بين لاتيني وأرقام */
 o = o.replace(/[A-Za-z][A-Za-z0-9]*[-–](?=[A-Za-z0-9٠-٩\-]*[0-9٠-٩])[A-Za-z0-9٠-٩\-]{1,20}/g, " ");
 o = o.replace(/[A-Za-z]{1,4}-[0-9٠-٩][^\s]{0,14}/g, " ");
 /* معرّفات بشرطتين أو أكتر (م-٢٤-م-١) — من غير ما نلمس مدى زي ٤-٦ */
 o = o.replace(/(^|\s)([\u0621-\u064Aa-zA-Z0-9٠-٩]{1,5}[-–]){2,4}[\u0621-\u064Aa-zA-Z0-9٠-٩]{1,5}(\s|$)/g, " ");
 o = o.replace(/\s+/g, " ");
 return keepEdges ? o : o.trim();
}
/* النتيجة الموسّعة: بنحسب الباقي وقت الضغط على الزر، مش وقت البحث */
/* نص من الداتا بيدخل HTML — لازم escape، وإلا < واحدة بتبلع النص اللي بعدها.
   بنسمح بالوسوم اللي الداتا بتستخدمها فعلًا (b, strong, em, i, u, br) وبس. */
var _TAGOK = /<\/?(b|strong|em|i|u|br|small|span|fig|figure|figcaption|svg|g|path|circle|rect|line|polyline|polygon|ellipse|text|tspan|title|desc|defs|use|mark|sup|sub|code|a|div|table|tr|td|th|ul|ol|li|p|details|summary|section|blockquote|hr)\b[^<>]*>/gi;
function _escRaw(x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
/* نص من الداتا بيدخل HTML: الوسوم اللي الداتا بتستخدمها فعلًا بتفضل شغالة، وأي «<» حرف بيتحوّل لنص ظاهر.
   كده «(0.015<p<0.049)» بيتعرض زي ما هو، و«<span class='en'>» بيفضل وسم. */
function escT(t) {
 var s = String(t == null ? "" : t), out = "", last = 0, m;
 _TAGOK.lastIndex = 0;
 while ((m = _TAGOK.exec(s))) {
  out += _escRaw(s.slice(last, m.index)) + m[0];
  last = m.index + m[0].length;
 }
 return out + _escRaw(s.slice(last));
}
function escH(t) { return escT(t); }
/* الكود الداخلي (معرّف تمرين زي d-s1-m3 · أو كود قسم زي c٢s١١ · s١٣ · l٣) ممنوع يظهر في مقطع النتيجة.
   الأرقام بتتحول عربي قبل العرض، فالنمط بيغطي العربي واللاتيني. حروف صغيرة بس، عشان «U17» يفضل زي ما هو. */
var _SNIPCODE = /(^|[\s،.:؛()\[\]…·])(-?(?:[cdsultp][-_ ]?[0-9٠-٩]+(?:[-_][a-z0-9٠-٩]+)*|[cdsultp][0-9٠-٩]+(?:[a-z][0-9٠-٩]+)+|[a-z]{1,3}-[a-z0-9٠-٩]+(?:-[a-z0-9٠-٩]+)+))(?=$|[\s،.:؛()\[\]…·])/g;
function snipClean(t) {
 /* العلامة تتشال هي والمسافة اللي بعدها بس؛ لو مفيش بعدها تتشال اللي قبلها. مفيش ضغط مسافات. */
 return String(t == null ? "" : t).replace(_SNIPCODE, "$1")
  .replace(/(^|[\s…])[bhmps]\s/g, "$1")
  .replace(/([\s…])[bhmps]$/g, "$1");
}
/* الاسم اللاتيني وسط مقطع عربي بيترسم مقطّع لأن السطر RTL — بنلفّ كل مقطع لاتيني في span dir="ltr"
   كوحدة واحدة، والإبراز (mark) بيتحط بعد اللفّ عشان ما يتقطعش الجملة اللاتينية نصّين. */
var _LATRUN = /[A-Za-z][A-Za-z0-9\u2019'\u2019.:+\-&()\/ \u0003\u0004]*[A-Za-z0-9\u0004]|[A-Za-z]/g;
function latIso(t) {
 var s = String(t == null ? "" : t), hold = [];
 s = s.replace(/&[a-z]+;|&#\d+;/g, function (m) { hold.push(m); return "\u0001" + (hold.length - 1) + "\u0002"; });
 s = s.replace(_LATRUN, function (m) { return '<span dir="ltr">' + m + '</span>'; });
 return s.replace(/\u0001(\d+)\u0002/g, function (_, i) { return hold[+i]; });
}
/* عرض المقطع: دالة مخصصة للمقطع وبس. مسموح فيها ٣ حاجات:
   ١) شيل نمط الكود  ٢) شيل علامة CSV هي والمسافة اللي بعدها (وإلا اللي قبلها)  ٣) escape للـHTML.
   ممنوع: trim · replace على المسافات · شيل معرّفات · أي لمسة لحرف عربي. */
function snipDisplay(t) {
 var o = uiClean(String(t == null ? "" : t), true);
 o = o.replace(_SNIPCODE, "$1");
 o = o.replace(/(^|[\s…])[bhmps]\s/g, "$1").replace(/([\s…])[bhmps]$/g, "$1");
 /* تطبيع مسموح: أرقام عربية-هندية ونقطة عشرية عربية. ممنوع أي لمسة لمسافة. */
 o = o.replace(/[0-9]/g, function (d) { return "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[+d]; });
 o = o.replace(/([\u0660-\u0669])\.(?=[\u0660-\u0669])/g, "$1\u066b");
 return escH(o);
}
/* البوابة بتقارن المعروض بدالة العرض نفسها (عشان تقيس أي تعديل بعد الرسم بس)، وفحص ٤ مستقل بيقيس التسريب */
window.__mdmSnip = snipDisplay;
function hitsFull(q) {
 if (window.__mdmFull && window.__mdmFull.q === q) return window.__mdmFull.g;
 var S = searchCorpus(); if (!S) return null;
 var r = S.query(q, { limit: 9999 });
 window.__mdmFull = { q: q, g: r.groups };
 return r.groups;
}
function searchHitsHtml(q) {
 if (!window.__mdmSearchCorpus) {
  /* البحث لازم يرجّع من أول مرة: بنبني الفهرس دلوقتي بدل ما نرسم «بيفهرس…» ونستنى إعادة رسم */
  try { searchCorpus(); } catch (e) { }
  if (!window.__mdmSearchCorpus) {
   setTimeout(function () { if (state.route && state.route.n === "search") render(); }, 30);
   return '<div class="muted" style="margin:12px 6px 6px">بيفهرس…</div>';
  }
 }
 var S = searchCorpus(); if (!S) return "";
 var r = S.query(q, { limit: 24 });
 if (!r.groups.length) return "";
 var BASE = { sci: 6, drill: 4, lib: 4, unit: 4, fact: 4 }, STEP = 50, h = "";
 var cap = state.hitCap || (state.hitCap = {});
 window.__mdmHits = r.total;
 window.__mdmLastQ = q;
 r.groups.forEach(function (gr) {
  var want = cap[gr.key] || BASE[gr.key] || 4, items = gr.items;
  if (want > items.length) {
   var g2 = (hitsFull(q) || []).filter(function (x) { return x.key === gr.key; })[0];
   if (g2) items = g2.items;
  }
  /* العدد في العنوان والزر من نفس المصدر: gr.count = كل الصفوف المتاحة في القسم.
     والزر بيعرض الباقي كله مرة واحدة، فالنمبر اللي على الزر = الصفوف اللي بتظهر بعد الضغط. */
  var total = (typeof gr.count === 'number' && gr.count > 0) ? gr.count : items.length;
  var take = items.slice(0, want), rest = Math.max(0, total - take.length);
  h += '<div class="section-title"><h2>' + gr.label + '</h2><span class="muted">' + cntNum(total) + ' نتيجة</span></div>';
  take.forEach(function (it) {
   var d = it.doc, _ct = (d.meta && d.meta.ct) || "", _tx = d.text || "";
   /* المقطع من حقول المحتوى (ct). لو الكلمة المطابقة مش موجودة فيها، بنرجع لنص الفهرس الكامل (text)
      بنفس التنظيف — مش بنعرض اسم الوحدة، لأن ده كان بيخلي كل صفوف الوحدة نسخة من بعضها
      والمستخدم يشوف صف مفيهوش الكلمة اللي دوّر عليها. */
   var sn = S.snippet(_ct || _tx, r.tokens, 45);
   if (!sn.found && _tx && _tx !== _ct) sn = S.snippet(_tx, r.tokens, 45);
   /* فواصل الحقول اللي بنحطها احنا (·) مش نص من الدرس: بنشيل اللي على الطرفين وبنضغط المكرر،
      عشان المقطع يبدأ بكلمة مش بفاصل. */
   var _sepEdge = function (t, side) {
    var x = String(t == null ? "" : t).replace(/(\s*·\s*)+/g, " · ");
    if (side === "start") x = x.replace(/^[\s·]+/, ""); else x = x.replace(/[\s·]+$/, "");
    return x;
   };
   sn.before = _sepEdge(sn.before, "start"); sn.after = _sepEdge(sn.after, "end");
   sn.before = snipDisplay(sn.before); sn.hit = snipDisplay(sn.hit); sn.after = snipDisplay(sn.after);
   if (sn.found && !String(sn.hit).replace(/\s/g, "")) sn.found = false;
   var _raw = String(_tx || _ct || "");
   var sub = sn.found ? ((/^…/.test(sn.before) ? '' : '…') + sn.before + '<mark>' + sn.hit + '</mark>' + sn.after + (/…$/.test(sn.after) ? '' : '…'))
    : snipDisplay(cutAt(_raw, 110)).replace(/^[\s·]+/, "").replace(/[\s·]+$/, "");
   /* الصف اللي بيظهر من حقل مش ظاهر في المقطع: بنقول سبب ظهوره بدل ما يظهر بلا كلمة مبرزة */
   var why = "";
   if (!sn.found) {
    var WHY = [["block", "جزء الحصة"], ["goal", "الهدف"], ["topic", "الموضوع"], ["age", "السن"], ["equipment", "الأدوات"], ["players", "عدد اللاعبين"], ["phase", "المرحلة"], ["intensity", "الشدة"]];
    var _rw = (d.meta && d.meta.raw) || null;
    if (_rw) for (var wi = 0; wi < WHY.length; wi++) {
     var fv = _rw[WHY[wi][0]]; if (fv == null) continue;
     var fvs = String(fv);
     var hitF = norm(fvs).indexOf(norm(q)) >= 0 ||
      (r.tokens || []).some(function (t) { return t && norm(fvs).indexOf(norm(t)) >= 0; });
     if (hitF) { why = WHY[wi][1] + ': ' + snipDisplay(cutAt(fvs, 60)); break; }
    }
    if (!why && norm(d.title || "").indexOf(norm(q)) >= 0) why = "العنوان: " + uiClean(d.title);
    if (!why && d.meta && d.meta.mod && norm(d.meta.mod).indexOf(norm(q)) >= 0) why = "القسم: " + uiClean(d.meta.mod);
    if (!why) {
     /* مطابقة في نص الصف نفسه: بنجرب الاستعلام كامل وبعدين كل كلمة من كلماته،
        في النص المعروض وفي نص الفهرس الكامل — عشان مفيش صف يظهر من غير سبب. */
     var _cand = [q].concat(r.tokens || []), _hsrc = "", _hp = -1, _htk = "";
     for (var ci = 0; ci < _cand.length && !_hsrc; ci++) {
      var cc = _cand[ci]; if (!cc) continue;
      var _al = function (x) { return String(x || "").replace(/^ال/, ""); };
      var p1 = norm(_ct).indexOf(norm(cc));
      if (p1 < 0) p1 = norm(_al(_ct)).indexOf(norm(_al(cc)));
      if (p1 >= 0) { _hsrc = _ct; _hp = p1; _htk = cc; break; }
      var p2 = norm(_raw).indexOf(norm(cc));
      if (p2 < 0) p2 = norm(_al(_raw)).indexOf(norm(_al(cc)));
      if (p2 >= 0) { _hsrc = _raw; _hp = p2; _htk = cc; break; }
     }
     if (_hsrc) {
      /* قص على حدود الكلمة، ومن غير أسماء حقول داخلية على الشاشة */
      var _st = String(_hsrc);
      var _a = Math.max(0, _hp - 20), _b = Math.min(_st.length, _hp + 40);
      var _x = _st.slice(_a, _b);
      if (_a > 0) { var _i1 = _x.indexOf(' '); if (_i1 > 0) _x = '…' + _x.slice(_i1 + 1); }
      if (_b < _st.length) { var _i2 = _x.lastIndexOf(' '); if (_i2 > 0) _x = _x.slice(0, _i2) + '…'; }
      var _sl = snipDisplay(_x);
      _sl = String(_sl || "").replace(/(\s*·\s*)+/g, " · ").replace(/^[\s·]+/, "").replace(/[\s·]+$/, "");
      why = (_sl && _sl.trim() ? _sl : _htk);
     }
    }
    if (!why) why = "مطابقة في نص الدرس";
   }
   var click = gr.key === "sci" ? ('MDM.openSciLes(\'' + d.meta.sid + '\',\'' + d.meta.id + '\')')
    : gr.key === "drill" ? ('MDM.openExercise(\'' + d.meta.id + '\')')
    : gr.key === "unit" ? ('MDM.openSession(\'' + d.meta.id + '\')')
    : gr.key === "fact" ? ('MDM.openFactsDay(' + (d.meta.day || 0) + ')')
    : ('MDM.openLesson(\'' + d.meta.id + '\')');
   h += '<div class="xd-item" data-ref="' + escH(String(d.ref || "")) + '" onclick="' + click + '"><div><div class="xd-itt">' + escH(uiClean(d.title)) + '</div>' +
    '<div class="xd-its xd-snip" style="line-height:1.9">' + sub + '</div>' +
    (why ? '<div class="xd-why" style="font-size:12px;margin-top:3px;color:#6F665C">سبب الظهور · ' + escH(why) + '</div>' : '') +
    '</div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  });
  if (rest > 0) {
   /* الرقم على الزر = الصفوف اللي بتظهر بعد الضغط بالظبط */
   var lbl = rest === 1 ? 'شوف النتيجة التانية' : ('شوف باقي النتايج (' + cntNum(rest) + ')');
   h += '<button class="btn ghost wide" style="margin:6px 0 12px" onclick="MDM.hitMore(\'' + gr.key + '\')">' + lbl + '</button>';
  }
 });
 try { h += lessonRefsBlock(id); } catch (eRefs) {}
 return h;
}

/* بلوك المراجع في شاشة الدرس: من MDM_LESSON_REFS. اللينك بيتفتح بالـopenExt، والدرس اللي مرجعه مش موثق بيقول كده صريح. */
/* إبراز الكلمة المطابقة جوه نص عربي/لاتيني بتطبيع حرف-بحرف (نفس mapChar اللي البحث بيستخدمه).
   بيرجّع HTML متهرّب وفيه <mark> حوالين المطابقة، أو النص المتهرّب زي ما هو لو مفيش مطابقة. */
function markNorm(orig, q) {
 var s = String(orig == null ? "" : orig), N = window.MDM_NORM;
 if (!N || !s) return escH(s);
 var nq = N.norm(q || ""); if (!nq) return escH(s);
 var nm = "", map = [], i, j, m, prevSp = false;
 for (i = 0; i < s.length; i++) {
  m = N.mapChar(s.charAt(i));
  for (j = 0; j < m.length; j++) {
   var c = m.charAt(j);
   if (/\s/.test(c)) { if (prevSp) continue; prevSp = true; } else prevSp = false;
   nm += c; map.push(i);
  }
 }
 nm = nm.toLowerCase();
 var pos = nm.indexOf(nq);
 if (pos < 0) return escH(s);
 var a = map[pos], b = map[pos + nq.length - 1] + 1;
 if (a == null || b == null || b <= a) return escH(s);
 return escH(s.slice(0, a)) + '<mark>' + escH(s.slice(a, b)) + '</mark>' + escH(s.slice(b));
}

function termLessons(ar) {
 var S = window.MDM_SEARCH, list = [];
 if (S && S.groupTerms) {
  S.groupTerms(LIB.lessonIndex).forEach(function (t) { if (t.ar === ar) list = t.lessons; });
 }
 var h = '<div class="xd-hd"><button class="back" onclick="MDM.back()">رجوع</button>' +
  '<div class="xd-hd-t">' + ar + '</div><span class="xd-hd-b">' + arCount(list.length, "درس واحد", "درسان", "دروس", "درس") + '</span></div>';
 if (!list.length) return h + emptyBox("search", "مفيش دروس", "المصطلح ده مش مربوط بدروس.");
 h += list.map(function (l) {
  var c = centerById(l.center), cn = c ? c.name : "";
  return '<div class="xd-item" onclick="MDM.openLesson(\'' + l.id + '\')"><div><div class="xd-itt">' + (l.title || l.id) + '</div><div class="xd-its">' + cn + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 return h;
}
 function searchResults(q) {
 var h = "";
 if (!q || !q.trim()) {
 var ord = ((window.MIDMAR_PATHS || {}).c1 || {}).order || [];
 var picks = [];
 ord.forEach(function (id) {
 if (picks.length >= 6) return;
 var d = (LIB.drillIndex || []).filter(function (x) { return x.id === id; })[0];
 if (d) picks.push(d);
 });
 if (picks.length) {
 h += '<div class="section-title"><h2>ابدأ من المسار</h2><span class="muted">' + arCount(picks.length, "تمرين واحد", "تمرينان", "تمارين", "تمرين") + '</span></div>';
 h += picks.map(function (d) {
 var c = centerById(d.center), cn = c ? c.name : "";
 return '<div class="xd-item" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="xd-itt">' + (d.name_ar || d.id) + '</div><div class="xd-its">' + cn + (goalLine(d) ? " · " + goalLine(d) : "") + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }
 var du = (LIB.units || []).slice(0, 3);
 if (du.length) {
 h += '<div class="section-title"><h2>وحدات جاهزة</h2><span class="muted">' + arCount(du.length, "وحدة واحدة", "وحدتان", "وحدات", "وحدة") + '</span></div>';
 h += du.map(function (u) {
 return '<div class="xd-item" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="xd-itt">' + (u.title || u.id) + '</div><div class="xd-its">' + [unitMinTxt(u), (u.age_group || "")].filter(Boolean).join(" · ") + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }
 h += '<div class="section-title"><h2>تصفح من هنا</h2></div>';
 h += visibleCenters().filter(function (c) { return libCount(c.id) > 0; }).slice(0, 4).map(function (c) {
 return '<div class="xd-item" onclick="MDM.openCenter(\'' + c.id + '\')"><div><div class="xd-itt">' + c.name + '</div><div class="xd-its">' + cntNum(libCount(c.id)) + ' عنصر</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 h += '<div class="xd-item" onclick="MDM.openLibrary()"><div><div class="xd-itt">مكتبة التمارين</div><div class="xd-its">' + toAr((LIB.drillIndex || []).length) + ' تمرين</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 var firstD = (LIB.drillIndex || []).slice(0, 8);
 if (firstD.length) {
 h += '<div class="section-title"><h2>من المكتبة</h2><span class="muted">' + arCount(firstD.length, "تمرين واحد", "تمرينان", "تمارين", "تمرين") + '</span></div>';
 h += firstD.map(function (d) {
 return '<div class="xd-item" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="xd-itt">' + (d.name_ar || d.id) + '</div><div class="xd-its">' + (goalLine(d) || "") + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }
 return h;
 }
 if (q && q.trim()) {
 var nq = norm(q);
 window.__mdmHits = 0;
 h += searchHitsHtml(q);
 function hit(v) {
 if (v == null) return false;
 var tag = Object.prototype.toString.call(v);
 if (tag === "[object Array]") { for (var i2 = 0; i2 < v.length; i2++) { if (hit(v[i2])) return true; } return false; }
 if (tag === "[object Object]") { for (var k2 in v) { if (Object.prototype.hasOwnProperty.call(v, k2) && hit(v[k2])) return true; } return false; }
 return norm(String(v)).indexOf(nq) >= 0;
 }
 var res = IDX.lessonIndex.filter(function (l) { return hit(l.title) || hit(l.sum) || hit(l.body) || hit(l.terms); });
 var dTxt = window.__mdmDrillTxt;
 if (!dTxt) {
 dTxt = {};
 var cs0 = LIB.centers || {};
 Object.keys(cs0).forEach(function (cid) {
 ((cs0[cid] || {}).drills || []).forEach(function (d0) {
 function flat1(v) { if (v == null) return ""; if (Object.prototype.toString.call(v) === "[object Array]") return v.map(flat1).join(" "); if (typeof v === "object") return Object.keys(v).map(function (k) { return flat1(v[k]); }).join(" "); return String(v); }
 dTxt[d0.id] = norm([d0.name_ar, d0.name_en, d0.goal, d0.steps, d0.coaching_points, d0.equipment, d0.progression, d0.regression].map(flat1).join(" "));
 });
 });
 window.__mdmDrillTxt = dTxt;
 }
 var dres = (LIB.drillIndex || []).filter(function (d) {
 return hit(d.name_ar) || hit(d.name_en) || hit(d.goal) || (dTxt[d.id] || "").indexOf(nq) >= 0;
 });
 var ures = (LIB.unitIndex || []).filter(function (u) {
 return norm(u.id || "").indexOf(nq) >= 0 || norm(u.title || "").indexOf(nq) >= 0 || norm(u.goal || "").indexOf(nq) >= 0;
 });
 var cres = visibleCenters().filter(function (c) { return norm(c.name || "").indexOf(nq) >= 0; });
 /* المصطلحات: صف واحد لكل اسم عربي — التجميع في data/search_core.js (نفس اللي البوابة بتفحصه) */
 var tres = [];
 if (window.MDM_SEARCH && window.MDM_SEARCH.groupTerms) {
 /* التجميع مرة واحدة بس — ٢٩٩١ مصطلح كل ضغطة مفتاح كان بيكلف ~١٠ مللي */
 if (!window.__mdmTermRows) window.__mdmTermRows = window.MDM_SEARCH.groupTerms(LIB.lessonIndex);
 tres = window.MDM_SEARCH.termMatches(window.__mdmTermRows, q).slice(0, 20);
 }
 /* البحث الجديد (search_core) بقى مصدر واحد للدروس والتمارين والوحدات — منعرضهومش تاني */
 if (window.__mdmHits > 0) { res = []; dres = []; ures = []; cres = []; }
 if (!res.length && !dres.length && !ures.length && !cres.length && !tres.length && !(window.__mdmHits > 0)) {
 h += emptyBox("search", "دوّر بكلمة تانية", "جرّب اسم تمرين أو هدف أو خطوة، أو اسم درس أو مصطلح · بالعربي أو بالإنجليزي. ");
 } else {
 var cvis = cres.filter(function (c) { return libCount(c.id) > 0; });
 if (cvis.length) {
 h += '<div class="section-title"><h2>المراكز</h2><span class="muted">' + arCount(cvis.length, "مركز واحد", "مركزان", "مراكز", "مركز") + '</span></div>';
 h += cvis.map(function (c) {
 return '<div class="xd-item" onclick="MDM.openCenter(\'' + c.id + '\')"><div><div class="xd-itt">' + c.name + '</div><div class="xd-its">' + cntNum(libCount(c.id)) + ' عنصر</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }
 if (dres.length) {
 h += '<div class="section-title"><h2>التمارين</h2><span class="muted">' + arCount(dres.length, "تمرين واحد", "تمرينان", "تمارين", "تمرين") + '</span></div>';
 var cap = state.srCap || 30;
 var dview = dres.slice(0, cap);
 h += groupByCenter(dview, function (d) {
 return '<div class="xd-item" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="xd-itt">' + (d.name_ar || d.name_en || "تمرين") + '</div><div class="xd-its">' + (goalLine(d) || "") + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 });
 if (dres.length > dview.length) {
 h += '<button class="btn ghost wide" style="margin:6px 0 12px" onclick="MDM.srMore()">شوف ' + cntNum(Math.min(30, dres.length - dview.length)) + ' كمان</button>';
 }
 }
 if (res.length) {
 h += '<div class="section-title"><h2>الدروس</h2><span class="muted">' + arCount(res.length, "درس واحد", "درسان", "دروس", "درس") + '</span></div>';
 h += res.map(function (l) {
 var cn = l.centers.map(function (c) { var x = centerById(c); return x ? x.name : ""; }).filter(Boolean).join(" · ");
 return '<div class="xd-item" onclick="MDM.openLesson(\'' + l.id + '\')"><div><div class="xd-itt">' + l.title + '</div><div class="xd-its">' + cn + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }

 if (tres.length) {
 h += '<div class="section-title"><h2>المصطلحات</h2><span class="muted">' + arCount(tres.length, "مصطلح واحد", "مصطلحان", "مصطلحات", "مصطلح") + '</span></div>';
 h += tres.map(function (t) {
 var sub = (t.en && t.en.length ? t.en[0] : "");
 var nl = t.lessons.length;
 /* صف المصطلح لازم يقول ليه ظهر: بنبرّز الكلمة جوه اسم المصطلح؛ ولو المطابقة في الاسم الإنجليزي
    بنكتبها كسبب ظهور. صف بلا إبراز وبلا سبب ممنوع. */
 var _th = markNorm(t.ar, q), _why = "";
 if (_th === escH(t.ar || "")) {
  var _nq = window.MDM_NORM ? window.MDM_NORM.norm(q || "") : "";
  var _en = (t.en || []).filter(function (e) { return _nq && window.MDM_NORM.norm(e).indexOf(_nq) >= 0; })[0] || "";
  if (_en) _why = "الاسم الإنجليزي: " + _en;
 }
 return '<div class="xd-item" onclick="MDM.termLessons(\'' + String(t.ar).replace(/'/g, "\\'") + '\')"><div><div class="xd-itt">' + _th + '</div>' +
 '<div class="xd-its">' + (sub ? sub + ' · ' : '') + arCount(nl, "درس واحد", "درسان", "دروس", "درس") + '</div>' +
 (_why ? '<div class="xd-why" style="font-size:12px;margin-top:3px;color:#6F665C">سبب الظهور · ' + escH(_why) + '</div>' : '') +
 '</div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 }).join("");
 }
 if (ures.length) {
 h += '<div class="section-title"><h2>الوحدات</h2><span class="muted">' + arCount(ures.length, "وحدة واحدة", "وحدتان", "وحدات", "وحدة") + '</span></div>';
 h += groupByCenter(ures, function (u) {
 var bits = [];
 if (u.phase) bits.push(u.phase);
 if (u.age_group) bits.push(ageAr(u.age_group));
 var _mt = unitMinTxt(u); if (_mt) bits.push(_mt);
 return '<div class="xd-item" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="xd-itt">' + (u.title || "وحدة " + (u.phase || "")) + '</div><div class="xd-its">' + bits.join(" · ") + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
 });
 }
 }
 } else {
 h += '<div class="muted">اكتب كلمة وابحث في كل المراكز مرة واحدة. البحث بيتجاهل التشكيل ويوحّد الألف والتاء المربوطة والياء. </div>';
 }
 return h;
 }
 function search(q) {
 var v = String(q || "").replace(/"/g, "&quot;");
 var h = '<div class="xd">';
 h += '<div class="xd-hd"><button class="xd-back" onclick="MDM.back()">' + ti('back', 22) + '</button>' +
 '<div class="xd-hd-t">البحث</div><span class="xd-hd-b"></span></div>';
 h += '<div class="xd-search"><span class="xd-si">' + ti('search', 18) + '</span>' +
 '<input id="q" autofocus onfocus="window.__mdmWarmSearch&&__mdmWarmSearch()" placeholder="ابحث باسم تمرين أو هدف أو درس أو مصطلح" value="' + v + '" ' +
 'oninput="MDM.liveSearch(this.value)" onkeydown="if(event.key===\'Enter\'){MDM.search(this.value)}"></div>';
 h += '<div class="xd-hint">دوّر بالعربي أو بالإنجليزي</div>';
 h += '<div id="sres">' + searchResults(q) + '</div>';
 h += '</div>';
 return h;
 }
 function nativeSnapshot() {
 var last = null, hid = state.hist[0];
 if (hid) {
 var f = favItem(hid);
 if (f) {
 var e = lessonEntry(hid), cn = "";
 if (e) cn = e.centers.map(function (c) { var x = centerById(c); return x ? x.name : ""; }).filter(Boolean).join(" · ");
 last = { id: hid, title: f.t, centers: cn };
 }
 }
 var counts = { drills: (LIB.drillIndex || []).length, units: (LIB.unitIndex || []).length, curriculums: (LIB.curriculumIndex || []).length, centers: {} };
 IDX.centers.forEach(function (c) {
 var b = LIB.byCenter && LIB.byCenter[c.id];
 counts.centers[c.id] = countIn(c.id) + (b ? (b.drills || 0) : 0);
 });
 var favs = state.favs.slice(0, 8).map(function (id) {
 var f = favItem(id);
 if (!f) return null;
 var kind = "lesson";
 if (!lessonEntry(id)) kind = indexHit(LIB.drillIndex, id) ? "drill" : "unit";
 return { id: id, title: f.t, kind: kind };
 }).filter(function (x) { return !!x; });
 return { v: 1, last: last, favs: favs, counts: counts };
 }
 function syncNative() {
 try {
 if (window.MidmarNative && window.MidmarNative.syncState) {
 window.MidmarNative.syncState(JSON.stringify(nativeSnapshot()));
 }
 } catch (e) {}
 }
 function favItem(id) {
 var e = lessonEntry(id);
 if (e) {
  var t0 = String(e.title || e.ar || e.name_ar || "");
  if (/[\u0600-\u06FF]/.test(t0)) return { t: t0, act: "MDM.openLesson" };
  return null;
 }
 var di = indexHit(LIB.drillIndex, id);
 if (di) return { t: di.name_ar || id, act: "MDM.openExercise" };
 var ui = indexHit(LIB.unitIndex, id);
 if (ui) return { t: ui.title || "وحدة " + (ui.phase || ""), act: "MDM.openSession" };
 return null;
 }
 function favRow(id) {
 var f = favItem(id);
 if (!f) return "";
 return '<div class="xd-item" onclick="' + f.act + '(\'' + id + '\')"><div><div class="xd-itt">' + f.t + '</div></div><span style="color:var(--accent2)">' + ico("star", 18) + '</span></div>';
 }
 function favorites() {
 var h = "<h1>المفضلة</h1>";
 var rows = state.favs.map(favRow).filter(function (x) { return !!x; }).join("");
 if (!rows) return h + '<div class="card" style="text-align:center;padding:26px 18px"><div style="display:flex;justify-content:center;margin-bottom:10px;color:var(--accent2)">' + ico("star", 34) + '</div><div style="font-family:var(--fh);margin-bottom:6px">مفيش حاجة محفوظة</div><div class="muted" style="line-height:1.95;margin-bottom:14px">افتح أي درس أو تمرين ودوس على النجمة، وهتلاقيه هنا. </div><button class="btn" onclick="MDM.openLibrary()">افتح المكتبة</button></div>';

 if (!state.favs.length) return h + '<div class="card" style="text-align:center;padding:26px 18px"><div style="display:flex;justify-content:center;margin-bottom:10px;color:var(--accent2)">' + ico("star", 34) + '</div><div style="font-family:var(--fh);margin-bottom:6px">اجمع دروسك وتمارينك هنا</div><div class="muted" style="line-height:1.95">افتح أي درس أو تمرين واضغط «ضيف للمفضلة» وهيظهر في الصفحة دي. </div></div>';
 return h + state.favs.map(favRow).join("");
 }
 function backupJson(players) {
 var out = { app: "midmar", schema: 2, exportedAt: new Date().toISOString(), data: {}, players: players || [] };
 var skip = { mdm_auth: 1, mdm_owner: 1, mdm_sync_meta: 1, mdm_device_id: 1 };
 try {
 for (var i = 0; i < localStorage.length; i++) {
 var k = localStorage.key(i);
 if (!k || skip[k]) continue;
 out.data[k] = localStorage.getItem(k);
 }
 } catch (e) {}
 return JSON.stringify(out);
 }
 function restoreJson(str) {
 var o = null;
 try { o = JSON.parse(str); } catch (e) { return "الملف مش JSON صالح"; }
 if (!o || o.app !== "midmar" || !o.data) return "الملف ده مش نسخة مِضمار";
 var skip = { mdm_auth: 1, mdm_owner: 1, mdm_sync_meta: 1, mdm_device_id: 1 }, n = 0;
 for (var k in o.data) {
 if (!Object.prototype.hasOwnProperty.call(o.data, k) || skip[k]) continue;
 try { localStorage.setItem(k, o.data[k]); n++; } catch (e) {}
 }
 return n ? "" : "النسخة فاضية";
 }
 function profile() {
 var p = state.profile || {};
 var P8 = window.MDM_PROFILE8 || {};
 var exp = ["مبتدئ", "متوسط", "متقدم"];
 var days = ["السبت", "الأحد", "الاتنين", "التلات", "الأربع", "الجمعة"];
 var pref = ["صباح", "ظهر", "مسائي"];
 var chip = function (arr, cur, fn) { return arr.map(function (v) { return '<span class="chip' + (cur === v ? " on" : "") + '" onclick="' + fn.replace(/__V__/g, "'" + v + "'") + '">' + v + '</span>'; }).join(""); };
 var pdays = Array.isArray(p.studyDays) ? p.studyDays : [];
 return "<h1>ملف المتعلم</h1>" +
 '<div class="muted" style="line-height:1.9;margin-bottom:12px">الحقول دي بتتخزن على جهازك وبتتعدل من هنا في أي وقت. الخطة بتتظبط على أساسها.</div>' +
 mediaPackCard() + dayDiagnostics() +
 '<div class="field"><label>اسم العرض</label><input id="p_name" placeholder="الاسم اللي تحب يظهر" value="' + txt(p.name || "") + '"></div>' +
 '<div class="field"><label>الهدف التعليمي</label><input id="p_goal" placeholder="إيه اللي عايز توصله؟" value="' + txt(p.goal || "") + '"></div>' +
 '<div class="section-title"><h2>التخصص</h2></div>' +
 '<div class="chips" style="flex-wrap:wrap">' + (window.MDM_SP ? MDM_SP.tracks().map(function (t) {
   var on = MDM_SP.specialization() === t.id;
   return '<span class="chip' + (on ? ' on' : '') + '" onclick="MDM.spec(\'' + t.id + '\')">' + txt(t.title_ar) + '</span>';
 }).join('') : '') + '</div>' +
 '<div class="section-title"><h2>مستوى الخبرة</h2></div>' +
 '<div class="chips">' + chip(exp, p.experience || "", "MDM.profSet('experience',__V__)") + '</div>' +
 '<div class="section-title"><h2>الوقت اليومي</h2></div>' +
 '<div class="chips">' + [60,90,120,150,180].map(function (v) {
   var on = (window.MDM_PATH && MDM_PATH.dayTarget && MDM_PATH.dayTarget() === v);
   return '<span class="chip' + (on ? ' on' : '') + '" onclick="MDM.dayTarget(' + v + ')">' + cntNum(v) + ' ' + cntWord(v, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') + '</span>';
 }).join('') + '</div>' +
 '<div class="section-title"><h2>أيام الدراسة</h2></div>' +
 '<div class="chips" style="flex-wrap:wrap">' + days.map(function (d) {
   var on = pdays.indexOf(d) >= 0;
   return '<span class="chip' + (on ? ' on' : '') + '" onclick="MDM.profDay(\'' + d + '\')">' + d + '</span>';
 }).join('') + '</div>' +
 '<div class="section-title"><h2>الوقت المفضل</h2></div>' +
 '<div class="chips">' + chip(pref, p.prefTime || "", "MDM.profSet('prefTime',__V__)") + '</div>' +
 '<div class="field"><label>موضوعات درستها قبل كده</label><textarea id="p_prev" rows="3" placeholder="اكتب اللي درسته قبل كده، مفصول بفاصلة">' + txt(p.previous || "") + '</textarea></div>' +
 '<button class="btn" onclick="MDM.saveProfile()">حفظ الملف</button>' +
  '<div class="section-title"><h2>متابعتي</h2></div>' +
 '<div class="rowsC">' +
 '<div class="row" onclick="MDM_PLAYERS.openList()"><div><div class="ttl">اللاعبين</div><div class="sub">سجل كل لاعب: القياسات والاختبارات والحضور والماتشات</div></div></div>' +
 '<div class="row" onclick="MDM.openTalent()"><div><div class="ttl">اكتشاف المواهب</div><div class="sub">' + cntNum((window.MDM_TALENT && MDM_TALENT.domains || []).length) + ' مجالات و' + cntNum((window.MDM_TALENT && MDM_TALENT.age_bands || []).length) + ' فئة عمرية</div></div></div>' +
 '<div class="row" onclick="MDM.mastery()"><div><div class="ttl">التقدم والإتقان</div><div class="sub">مستوى إتقانك في كل مجال والمراجعات المستحقة</div></div></div>' +
 '<div class="row" onclick="MDM.openTeamReport()"><div><div class="ttl">تقرير الفريق</div><div class="sub">تحليلاتك المحفوظة ومقارنة اللاعبين في شاشة واحدة</div></div></div>' +
 '<div class="row" onclick="MDM.tab(\'favorites\')"><div><div class="ttl">المفضلة</div><div class="sub">' + (state.favs.length ? cntNum(state.favs.length) + ' عنصر محفوظ' : 'اللي حفظته من التمارين والدروس') + '</div></div></div>' +
 '</div>' +
 '<div class="section-title"><h2>أدواتي</h2></div>' +
 '<div class="rowsC">' +
 '<div class="row" onclick="MDM.notes()"><div><div class="ttl">دفتر الملاحظات</div><div class="sub">ملاحظاتك على اللاعبين والحصص</div></div></div>' +
 '<div class="row" onclick="MDM.reminders()"><div><div class="ttl">التنبيهات</div><div class="sub">تذكيرات بتظهر جوه التطبيق</div></div></div>' +
 '<div class="row" onclick="MDM.offline()"><div><div class="ttl">المحتوى أوفلاين</div><div class="sub">اللي على جهازك، وتنزيل خطة المسار كملف</div></div></div>' +
 '<div class="row" onclick="MDM.printDay(0)"><div><div class="ttl">طباعة خطة النهارده</div><div class="sub">ورقة كريمي جاهزة للطباعة أو PDF</div></div></div>' +
 '</div>' +
 '<div class="section-title"><h2>الإعدادات والبيانات</h2></div>' +
 '<div class="rowsC">' +
 '<div class="row" onclick="MDM.tab(\'settings\')"><div><div class="ttl">الإعدادات</div><div class="sub">الشكل وحجم الخط والمرحلة والحساب</div></div></div>' +
 '</div>' +
 '<div class="section-title"><h2>نسخة احتياطية</h2></div>' +
 '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
 '<button class="btn" onclick="MDM.exportData()">صدّر بياناتي</button>' +
 '<button class="btn ghost" onclick="MDM.importDataPick()">استورد نسخة</button></div>' +
 '<div class="muted" style="margin-top:12px;line-height:1.8">الإصدار: <span class="nov" dir="ltr" style="unicode-bidi:isolate;display:inline-block">__MDM_VN__</span> · بناء <span class="nov" dir="ltr" style="unicode-bidi:isolate;display:inline-block">__MDM_VC__</span></div>' +
 '';
 }
 function settings() {
 var sc = [1, 1.12, 1.25];
 return "<h1>الإعدادات</h1>" +
 '<div class="section-title"><h2>المظهر</h2></div>' +
 '<div class="chips">' +
 '<span class="chip ' + (!document.documentElement.classList.contains("sun") ? "on" : "") + '" onclick="MDM.setDark()">ليلي</span>' +
 '<span class="chip ' + (document.documentElement.classList.contains("sun") ? "on" : "") + '" onclick="MDM.setLight()">نهاري</span></div>' +
 '<div class="section-title"><h2>حجم الخط</h2></div><div class="chips">' +
 sc.map(function (v, i) { return '<span class="chip ' + (state.scale === v ? "on" : "") + '" onclick="MDM.scale(' + i + ')">' + ["عادي", "كبير", "أكبر"][i] + "</span>"; }).join("") + "</div>" +
 '<div class="section-title"><h2>الأداء</h2></div>' +
 '<button class="btn ghost" onclick="MDM.openDiag()">قياس السرعة</button>' +
 '<div class="section-title"><h2>مرحلة المدرب</h2></div>' +
 '<div class="chips">' + stagesList().map(function (b) {
 var on = !!(state.stage && state.stage.name === b.name);
 return '<span class="chip ' + (on ? "on" : "") + '" onclick="MDM.pickStage(' + b.max + ',\'' + b.name + '\')">' + b.name + '</span>';
 }).join("") + '</div>' +
 '<div class="section-title"><h2>الحساب والمزامنة</h2></div>' +
 '<div class="chips" style="flex-wrap:wrap;gap:8px"><button class="btn ghost" onclick="MDM.openAccount()">' +
 (window.MIDMAR_SYNC && MIDMAR_SYNC.isEnabled() ? (MIDMAR_SYNC.currentUser() ? "الحساب: " + (MIDMAR_SYNC.currentUser().email || "") : "سجّل دخول للمزامنة") : "المزامنة مقفولة") +
 '</button></div>' +
 '<div class="section-title"><h2>ملف المتعلم</h2></div>' +
 '<button class="btn ghost" onclick="MDM.tab(\'profile\')">افتح ملف المتعلم وعدّله</button>' +
 '<div class="section-title"><h2>البيانات</h2></div>' +
 '<div class="chips" style="flex-wrap:wrap;gap:8px">' +
 '<button class="btn ghost" onclick="MDM.exportData()">صدّر بياناتي</button>' +
 '<button class="btn ghost" onclick="MDM.importDataPick()">استورد نسخة</button></div>' +
 '<button class="btn ghost" style="margin-top:10px" onclick="MDM.clear()">مسح البيانات المحلية</button>' +
 '<div class="muted" style="margin-top:16px">مِضمار · الهيكل · إصدار <span class="nov" dir="ltr" style="unicode-bidi:isolate;display:inline-block">__MDM_VN__</span> · بناء <span class="nov" dir="ltr" style="unicode-bidi:isolate;display:inline-block">__MDM_VC__</span><br>التطبيق أوفلاين بالكامل: كل حاجة على الجهاز. </div>';
 }
 /* الصفر بيتكتب كلمة عشان مايبانش نقطة ترقيم */
 function zword(n) { var v = Number(n) || 0; return v === 0 ? "صفر" : cntNum(v); }
 function acctEsc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
 function account() {
 var S = window.MIDMAR_SYNC;
 var h = "<h1>حسابي</h1>";
 /* بطاقة المدرب: اسمه وإحصائيات شغله على الجهاز */
 try {
  var _done = 0; Object.keys(state.doneL || {}).forEach(function (k) { if (state.doneL[k]) _done++; });
  var _day = (typeof planDayNo === 'function') ? planDayNo(0) : 0;
  var _sess = 0; try { _sess = (JSON.parse(localStorage.getItem('mdm_sessions') || '[]') || []).length; } catch (e2) { _sess = 0; }
  var _ply = 0; try { var _P = window.MDM_DB_PLAYERS; _ply = (_P && Array.isArray(_P.players)) ? _P.players.length : 0; } catch (e3) { _ply = 0; }
  var _nm = ''; try { _nm = (JSON.parse(localStorage.getItem('mdm_profile') || '{}') || {}).name || ''; } catch (e4) { _nm = ''; }
  h += '<div class="card">' +
   '<div class="kv"><span>الاسم</span><b>' + (_nm ? histAr(_nm) : 'لسه ما كتبتهوش') + '</b></div>' +
   '<div class="kv"><span>الدروس اللي خلصتها</span><b>' + zword(_done) + '</b></div>' +
   '<div class="kv"><span>أنت في يوم</span><b>' + zword(_day || 1) + '</b></div>' +
   '<div class="kv"><span>حصص مسجلة</span><b>' + zword(_sess) + '</b></div>' +
   '<div class="kv"><span>لاعبين في السجل</span><b>' + zword(_ply) + '</b></div>' +
   '</div>';
  h += '<div class="card"><div class="muted" style="line-height:1.9">شغلك كله محفوظ على الجهاز. النسخة الاحتياطية تحت بتطلع ملف تقدر تحفظه أو تنقله لجهاز تاني.</div></div>';
 } catch (e1) { }
 h += '<h2 style="margin-top:16px">المزامنة</h2>';
 if (!S) return h + '<div class="card"><div class="muted">المزامنة مش متاحة في النسخة دي.</div></div>';
 var msg = state.acctMsg || "";
 if (msg) h += '<div class="card" style="border-color:var(--accent)"><div>' + acctEsc(msg) + '</div></div>';
 var pingBtn = '<button class="btn ghost" style="margin-top:8px" onclick="MDM.acctPing()">اختبر الاتصال بالسيرفر</button>';
 if (!S.isEnabled()) return h + '<div class="card"><div class="muted">المزامنة مقفولة دلوقتي ومش شغالة. كل شغلك محفوظ على الجهاز، ومفيش حاجة محتاجة نت.</div>' + pingBtn + '</div>';
 var u = S.currentUser();
 if (u) {
 return h + '<div class="card">' +
 '<div class="kv"><span>الإيميل</span><b dir="ltr" style="unicode-bidi:isolate;display:inline-block">' + acctEsc(u.email || "") + '</b></div>' +
 '<div class="kv"><span>الحالة</span><b>متزامن</b></div>' +
 '<button class="btn" style="margin-top:10px" onclick="MDM.acctSync()">زامن دلوقتي</button>' +
 '<button class="btn ghost" style="margin-top:8px" onclick="MDM.acctSignOut()">خروج</button></div>' +
 '<div class="muted" style="margin-top:12px">لو خرجت، شغلك على الجهاز ده هيفضل زي ما هو.</div>';
 }
 var up = !!state.acctSignup;
 return h + '<div class="card">' +
 '<div class="field"><label>الإيميل</label><input id="acct_email" dir="ltr" inputmode="email" autocomplete="email" placeholder="name@example.com"></div>' +
 '<div class="field"><label>الباسورد</label><input id="acct_pass" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••••"></div>' +
 '<button class="btn" onclick="MDM.acctGo(' + (up ? '1' : '0') + ')">' + (up ? "أنشئ الحساب" : "دخول") + '</button>' +
 '<button class="btn ghost" style="margin-top:8px" onclick="MDM.acctToggle()">' + (up ? "عندي حساب بالفعل" : "معنديش حساب، أنشئ واحد") + '</button>' +
 '<button class="btn ghost" style="margin-top:8px" onclick="MDM.acctRecover()">نسيت الباسورد</button>' +
 pingBtn + '</div>' +
 '<div class="muted" style="margin-top:12px">لو حسابك اتعمل من لوحة التحكم، سجّل دخول عادي بنفس الإيميل والباسورد.</div>';
 }
 function kv(k, v) {
 return '<div class="kv"><span>' + k + '</span><b>' + v + '</b></div>';
 }
 function isArr(v) { return Object.prototype.toString.call(v) === "[object Array]"; }
 function drillIssues(d) {
 var out = [], F = LIB.schema.drill.fields;
 for (var i = 0; i < F.length; i++) {
 var f = F[i], v = d[f.key];
 var empty = (v === undefined || v === null || v === "" || (isArr(v) && !v.length));
 if (f.req && empty) { out.push("ناقص: " + f.ar); continue; }
 if (empty) continue;
 if (f.min && isArr(v) && v.length < f.min) out.push(f.ar + ": لازم " + toAr(f.min) + " على الأقل (فيه " + toAr(v.length) + ")");
 if (f.enum && isArr(f.enum) && f.enum.indexOf(String(v)) < 0) out.push(f.ar + ": قيمة مش من القائمة المعتمدة");
 }
 return out;
 }
 function sessionCfg() {
 // بنية الوحدة (إحماء/رئيسي/تقسيمة/تهدئة) من ملف إعداد واحد: data/config/session.js
 return window.MIDMAR_SESSION_CONFIG || window.MIDMAR_LIB_PHASES || (PACK && PACK.session) || { phases: [], default: "" };
 }
 function partsFor(phase) {
 var P = sessionCfg();
 var hit = null, i;
 for (i = 0; i < (P.phases || []).length; i++) if (P.phases[i].id === phase) hit = P.phases[i];
 if (!hit) for (i = 0; i < (P.phases || []).length; i++) if (P.phases[i].id === P.default) hit = P.phases[i];
 return (hit || { parts: [] }).parts;
 }
 function libLesson(id) {
 var k, i, cs = (LIB && LIB.centers) || {};
 for (k in cs) {
 var ls = (cs[k] && cs[k].lessons) || [];
 for (i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i];
 }
 return null;
 }
 function drillById(id) {
 if (!id) return null;
 var d = libDrill(id);
 if (d) return d;
 var cs = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {};
 for (var k in cs) {
 var dr = (cs[k] && cs[k].drills) || [];
 for (var i = 0; i < dr.length; i++) if (dr[i].id === id) return dr[i];
 }
 return null;
 }
 /* محوّل محتوى: التمارين الجديدة بتيجي بمفاتيح مختلفة عن القديمة، والاتنين لازم يترندروا بنفس الشكل */
 function drillAdapt(e) {
 if (!e || typeof e !== "object") return e;
 try {
 if (Object.prototype.toString.call(e.coaching_points) === "[object Array]") {
 e.coaching_points = e.coaching_points.filter(function (x) { return x && String(x).trim(); }).join(" · ");
 }
 if (e.common_errors && !(e.errPairs && e.errPairs.length)) {
 var ce = Object.prototype.toString.call(e.common_errors) === "[object Array]" ? e.common_errors : [];
 e.errPairs = ce.map(function (m) { return [m && (m.error || m.wrong), m && (m.fix || m.right)]; }).filter(function (x) { return x && x[0] && x[1]; });
 }
 if (e.coach_points && !e.coaching_points) {
 e.coaching_points = Object.prototype.toString.call(e.coach_points) === "[object Array]" ? e.coach_points.join(" · ") : String(e.coach_points);
 }
 if (e.mistakes && !(e.errPairs && e.errPairs.length)) {
 var mk = Object.prototype.toString.call(e.mistakes) === "[object Array]" ? e.mistakes : [];
 e.errPairs = mk.map(function (m) {
 if (Object.prototype.toString.call(m) === "[object Array]") return [m[0], m[1]];
 return [m && (m.wrong || m.err), m && (m.right || m.fix)];
 }).filter(function (x) { return x && x[0] && x[1]; });
 }
 if (e.progression && typeof e.progression === "object" && Object.prototype.toString.call(e.progression) !== "[object Array]") {
 var pg = e.progression;
 var hard = (pg.harder || []).filter(Boolean), easy = (pg.easier || []).filter(Boolean);
 if (hard.length) e.progression = hard.join(" · ");
 else delete e.progression;
 if (easy.length) e.regression = easy.join(" · ");
 }
 if (typeof e.duration === "number") e.duration = cntNum(e.duration) + " " + cntWord(e.duration, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة');
 if (Object.prototype.toString.call(e.equipment) === "[object Array]") {
 var eq = e.equipment.filter(function (x) { return x && String(x).trim(); });
 e.equipment = eq.length ? eq.join(" · ") : undefined;
 }
 } catch (err) {}
 return e;
 }
 function libDrill(id) {
 var k, i;
 for (k in state.libCenters) {
 var c = state.libCenters[k];
 if (c && c.drills) for (i = 0; i < c.drills.length; i++) if (c.drills[i].id === id) return drillAdapt(c.drills[i]);
 }
 // ملفات data/centers فاضية، فمصدر التمارين هو حزمة المكتبة نفسها
 var cs = (LIB && LIB.centers) || {};
 for (k in cs) {
 var dr = (cs[k] && cs[k].drills) || [];
 for (i = 0; i < dr.length; i++) if (dr[i].id === id) return drillAdapt(dr[i]);
 }
 return null;
 }
 function libSession(id) {
 var k, i;
 for (k in state.libCenters) {
 var c = state.libCenters[k];
 if (c && c.units) for (i = 0; i < c.units.length; i++) if (c.units[i].id === id) return c.units[i];
 }
 {
 var cs2 = (LIB && LIB.centers) || {};
 for (k in cs2) {
 var un = (cs2[k] && cs2[k].units) || [];
 for (i = 0; i < un.length; i++) if (un[i].id === id) return un[i];
 }
 }
 return null;
 }
 function loadLibVideos(cid) {
 if (state.libVideos[cid]) return Promise.resolve(state.libVideos[cid]);
 var v = (PACK && PACK.videos && PACK.videos[cid]) || { items: [] };
 state.libVideos[cid] = v;
 return Promise.resolve(v);
 }
 function libVideosFor(drillId) {
 var out = [], k, i;
 for (k in state.libVideos) {
 var c = state.libVideos[k];
 if (c && c.items) for (i = 0; i < c.items.length; i++) if (c.items[i].drill_id === drillId) out.push(c.items[i]);
 }
 return out;
 }
 function fmtBytes(b) {
 if (!b) return "—";
 if (b < 1024 * 1024) return toAr(Math.round(b / 1024)) + " كيلو";
 return toAr((Math.round(b / 1024 / 102.4) / 10).toString().replace(".", "٫")) + " ميجا";
 }
 function fmtSecs(x) {
 if (!x) return "—";
 return toAr(x) + " ثانية";
 }
 function indexHit(list, id) {
 for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i];
 return null;
 }
 function loadLibCenter(cid) {
 if (state.libCenters[cid]) return Promise.resolve(state.libCenters[cid]);
 var c = LIB.centers[cid] || { drills: [], units: [] };
 state.libCenters[cid] = c;
 return Promise.resolve(c);
 }
 function ensureLoaded(id, kind, after) {
 var hit = indexHit(kind === "unit" ? LIB.unitIndex : LIB.drillIndex, id);
 if (!hit) return "missing";
 if (state.libCenters[hit.center]) return "loaded";
 loadLibCenter(hit.center).then(function () { after(); }, function () { after(); });
 return "loading";
 }
 function chipx(t) { return '<span class="tagx">' + t + '</span>'; }
 // عرض عام: أي حقل بييجي في المكتبة بيتعرض زي ما هو، حتى لو مش معرّف في المخطط.
 function labelFor(key) {
 var EXTRA_LABELS = { principle: "الفكرة", cues: "إشارات المدرب", space_setup: "تجهيز المساحة", player_type: "اللاعب المستهدف", age_note: "السن والمستوى", common_errors: "أخطاء شائعة", all_ids: "" };
 if (EXTRA_LABELS[key] !== undefined) return EXTRA_LABELS[key];
 var F = (LIB.schema.drill && LIB.schema.drill.fields) || [], i;
 for (i = 0; i < F.length; i++) if (F[i].key === key) return F[i].ar;
 if (LIB.labels && LIB.labels[key]) return LIB.labels[key];
 return "";
 }
 function isPlain(v) { return v === null || typeof v !== "object"; }
 function bidiSafe(x) {
 var s = String(x).replace(/\(([^)]*)\)/g, function (m, inner) {
 return /[0-9\u0660-\u0669]/.test(inner) ? '(<bdi>' + inner + '</bdi>)' : m;
 });
 /* مجموعات أرقام متصلة برمز (50×46 · 1-4-3 · 4v4 · 7:30) لازم تتعزل وإلا بتتقلب. */
 return s.replace(/(^|[^\d])(\d+(?:[×xX:/\-–]\d+)+)(?![\d])/g, function (m, pre, tok) {
 return pre + '<bdi>' + tok + '</bdi>';
 });
 }
 function fmtScalar(v) {
 if (Object.prototype.toString.call(v) === "[object Array]") return v.map(function (x) { return fmtScalar(x); }).join("، ");
 if (v === true) return "نعم";
 if (v === false) return "لا";
 if (v === undefined || v === null || v === "") return "—";
 var s = String(v);
 return lat(s);
 }
 function renderDeep(v) {
 if (isArr(v)) {
 if (!v.length) return '<div class="val">—</div>';
 if (v.every(isPlain)) return '<div class="val">' + v.map(fmtScalar).join(" · ") + '</div>';
 return v.map(function (x) { return '<div class="card" style="margin:0 0 8px">' + renderDeep(x) + '</div>'; }).join("");
 }
 if (!isPlain(v)) {
 var ks = Object.keys(v).filter(function (k) { return !/(_kind|_mode|_state)$/.test(k) && k !== "quality" && k !== "equip_unknown"; });
 if (!ks.length) return '<div class="val">—</div>';
 return ks.map(function (k) {
 var x = v[k];
 return '<div class="kv"><span>' + labelFor(k) + '</span>' + (isPlain(x) ? '<b>' + fmtScalar(x) + '</b>' : '<div>' + renderDeep(x) + '</div>') + '</div>';
 }).join("");
 }
 return '<div class="val">' + fmtScalar(v) + '</div>';
 }
 // السن المعروض لمرحلة تطوير الشباب = ١٢–١٦ زي المنهج الرسمي. بيانات المصدر في الملف ما بتتغيرش.
 function displayAge(e) {
 /* مصدر واحد للسن: حزمة المكتبة أولًا، وبعدها بيانات الفهرس القديمة */
 if (e && e.id) { var _a = mdlLibAge(e.id); if (_a) return _a; }
 if (String(e.phase || "").indexOf("الشباب") >= 0) return "١٢ إلى ١٦ سنة";
 return e.age;
 }
 function fieldRow(f, v) {
 var key = f.key, type = f.type || "";
 /* أي قيمة تقنية خام (stated_yd · per_pair · total · none · derived · mapped) متتعرضش */
 if (mdmRawEnum(v)) return "";
 if (isArr(v) && v.length && v.every(function (x) { return mdmRawEnum(x); })) return "";
 /* صندوق فاضي أو شرطة أو قيمة تقنية = مش بيتعرض خالص */
 if (v === undefined || v === null) return "";
 if (isArr(v) && !v.length) return "";
 if (typeof v === "string" && /^[\s\u2010-\u2015\u2212\u00B7\-—–]*$/.test(v)) return "";
 var plain = isArr(v) ? v.join(" ") : (isPlain(v) ? String(v === undefined || v === null ? "" : v) : "");
 var flags = "";
 if (/تصميم مقترح/.test(plain)) flags += chipx("مقترح · محتاج مراجعة");
 if (/إعادة رسم/.test(plain)) flags += chipx("الرسم: إعادة رسم إلزامية");
 if (type === "source" && typeof v === "string") {
 var segs = lat(v).replace(/في درايفه/g, "في درايفك").replace(/اجنبية/g, "أجنبية").split(/\s+—\s+/), lines = [], ltr = [];
 function flush() { if (ltr.length) { lines.push('<div class="srcl en" dir="ltr">' + ltr.join(" · ") + '</div>'); ltr = []; } }
 var pg = segs.filter(function (x) { return /صفحة/.test(x); }); segs = segs.filter(function (x) { return !/صفحة/.test(x); }).concat(pg);
 segs.forEach(function (sg) {
 if (/[\u0600-\u06FF]/.test(sg)) { flush(); lines.push('<div class="srcl ar" dir="rtl">' + sg.replace(/[A-Za-z][A-Za-z0-9 ,.&\/'\-]*[A-Za-z0-9]/g, function (m) { return '<bdi dir="ltr">' + m + '</bdi>'; }) + '</div>'); }
 else ltr.push(sg);
 });
 flush();
 return '<div class="field"><label>' + (f.ar || labelFor(key)) + '</label><div class="val srcbox">' + lines.join("") + '</div></div>';
 }
 var body = (type === "steps" && isArr(v))
 ? '<ol class="steps">' + v.map(function (x) { return "<li>" + fmtScalar(x) + "</li>"; }).join("") + '</ol>'
 : renderDeep(v);
 return '<div class="field"><label>' + (f.ar || labelFor(key)) + flags + '</label>' + body +
 (f.note ? '<div class="fnote">' + f.note + '</div>' : "") + '</div>';
 }
 function libIcon(c) {
 var n = (c && c.name) || "";
 if (/قدم/.test(n)) return "sports_soccer";
 if (/علوم/.test(n)) return "science";
 if (/إصاب|تأهيل/.test(n)) return "medical_services";
 if (/بدني/.test(n)) return "fitness_center";
 if (/تحليل|أداء/.test(n)) return "trending_up";
 if (/إدارة/.test(n)) return "business_center";
 if (/مدرب/.test(n)) return "school";
 if (/محتوى/.test(n)) return "newspaper";
 return "folder";
 }
 function xdCenterIcon(c) {
  var n = String((c && c.name) || "") + " " + String((c && c.id) || "");
  if (/قدم/.test(n)) return "ball";
  if (/بدني|لياقة|إعداد/.test(n)) return "bolt";
  if (/إصاب|تأهيل|علاج/.test(n)) return "plus";
  if (/تحليل|أداء|إحصا/.test(n)) return "chart";
  if (/إدارة|أكاديمي/.test(n)) return "building";
  if (/مدرب/.test(n)) return "clipboard";
  if (/محتوى/.test(n)) return "book";
  if (/دروس/.test(n)) return "open";
  if (/علوم|علم|فسيولوج/.test(n)) return "flask";
  if (/مركز/.test(n)) return "globe";
  return "book";
}
var BAND_IC = { b1: 'level1', b2: 'level2', b3: 'level3', b4: 'level3' };
function enNum(v) { return String(v === null || v === undefined ? "" : v).replace(/[\u0660-\u0669]/g, function (c) { return String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(c)); }).replace(/[^0-9.\-]/g, ""); }
function library() {
  var n = (LIB.drillIndex || []).length;
  var LF = state.libFilter || 'all';
  var h = '<div class="xd">';
  h += '<div class="xd-hd"><button class="xd-back" onclick="MDM.tab(\'home\')">' + ti('back', 22) + '</button>' +
    '<div class="xd-hd-t">التمارين</div>' +
    '<button class="xd-hd-b" onclick="MDM.search(\'\')">' + ti('search', 20) + '</button></div>';
  h += '<div class="xd-search" onclick="MDM.search(\'\')"><span class="xd-si">' + ti('search', 18) + '</span><span>ابحث عن تمرين…</span></div>';
  h += '<div class="xd-sect">وصول سريع</div>';
  h += '<div class="xd-item" onclick="MDM.openAges()"><div class="xd-it"><div class="xd-itt">وحدات بالمواليد</div><div class="xd-its">اختار مواليد اللاعبين وتلاقي وحدة كاملة ٦٠ دقيقة</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  h += '<div class="xd-item" onclick="MDM.openTopics()"><div class="xd-it"><div class="xd-itt">وحدات بالموضوع</div><div class="xd-its">سرعة · رشاقة · بدني · استحواذ · ضغط · تحولات</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  h += '<div class="xd-item" onclick="MDM.openUnits()"><div class="xd-it"><div class="xd-itt">الوحدات التدريبية</div><div class="xd-its">' + cntNum((LIB.unitIndex || []).length) + ' وحدة كاملة جاهزة</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  h += '<div class="xd-item" onclick="MDM.openVideos()"><div class="xd-it"><div class="xd-itt">الفيديوهات</div><div class="xd-its">فيديوهات التمارين والأيام</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  h += '<div class="xd-lf">' + ['all', 'drills'].map(function (k) {
    var lbl = k === 'all' ? 'الكل' : 'تمارين';
    return '<button class="xd-lfc' + (LF === k ? ' on' : '') + '" onclick="MDM.libFilter(\'' + k + '\')">' + lbl + '</button>';
  }).join("") + '</div>';

  try {
    var _lb = localStorage.getItem('mdm_last_band');
    if (_lb && LF !== 'lessons') {
      var _b = bandById(_lb), _ls = bandDrills(_lb);
      var _fo = _ls.filter(function (d) { return !drillIsDone(d.id); })[0];
      var _dn = _ls.filter(function (d) { return drillIsDone(d.id); }).length;
      if (_b && _ls.length) {
        h += '<div class="card" style="margin:10px 0;border:2px solid #C98B3E;padding:14px">' +
          '<div style="font-weight:600;font-size:1.05em;margin-bottom:6px">كمّل من آخر مكان: ' + _b.name + '</div>' +
          '<div class="muted" style="margin-bottom:10px">خلصت ' + cntNum(_dn) + ' من ' + cntNum(_ls.length) +
          (_fo ? ' · اللي بعده: ' + esc(_fo.name_ar || _fo.name || '') : ' · خلصت الفئة دي كلها') + '</div>' +
          '<button class="btn" onclick="MDM.openDrillBand(\'' + _lb + '\')">افتح الفئة</button></div>';
      }
    }
  } catch (e) {}

  if (LF !== 'lessons') {
    h += '<div class="xd-sect">التمارين بالفئات العمرية</div>';
    h += shownBands().map(function (b) {
      var list = bandDrills(b.id);
      if (!list.length && !(state.stage && state.stage.id === b.id)) return '';
      var done = list.filter(function (d) { return drillIsDone(d.id); }).length;
      var prog = done ? 'خلصت ' + toAr(done) + ' من ' + toAr(list.length) : '';
      return '<div class="xd-item" onclick="MDM.openDrillBand(\'' + b.id + '\')">' +
        '<span class="xd-thumb xd-ic">' + ti(BAND_IC[b.id] || 'layers', 56) + '</span>' +
        '<div class="xd-it"><div class="xd-itt">' + b.name + '</div>' +
        '<div class="xd-its">' + nDrill(list.length) + (prog ? ' · ' + prog : '') + '</div></div>' +
        '<span class="xd-chev">' + ti('back', 18) + '</span></div>';
    }).join("");
  }
  if (LF !== 'drills') {
    h += '<div class="xd-sect">المكتبة حسب المركز</div>';
    h += IDX.centers.filter(function (c) { return libCount(c.id) > 0; }).map(function (c) {
      var cnt = libCount(c.id), les = libLessons(c.id), un = libUnits(c.id), sub = [];
      if (cnt) sub.push(nDrill(cnt));
      if (un) sub.push(cntNum(un) + ' ' + cntWord(un, 'وحدة', 'وحدتين', 'وحدات', 'وحدة'));
      var ico = '<span class="xd-thumb xd-ic">' + ti(xdCenterIcon(c), 56) + '</span>';
      return '<div class="xd-item" onclick="MDM.openLibCenter(\'' + c.id + '\')">' + ico +
        '<div class="xd-it"><div class="xd-itt">' + c.name + '</div><div class="xd-its">' + sub.join(' · ') + '</div></div>' +
        '<span class="xd-chev">' + ti('back', 18) + '</span></div>';
    }).join("");
  }
  h += '</div>';
  return h;
}
function tiForCenter(k) {
 var m = { sports_soccer: "ball", science: "flask", healing: "plus", fitness_center: "bolt", psychology: "flask", school: "book", groups: "layers", sports: "ball" };
 return m[k] || "book";
 }
 function kindOf(e) { return e.kind || e.entry_type || "تمرين"; }
 /* الجزء اللي التمرين ينفع فيه — لو التمرين فيه حقل part مكتوب بالإيد هو اللي بياخد الأولوية.
    غير كده القاعدة من بيانات التمرين نفسه: شدة منخفضة أو مدة قصيرة = إحماء،
    لعبة بعدد لاعبين كبير = تقسيمة، كلمات تكتيكية = تكتيكي، والباقي رئيسي. */
 function drillPart(e) {
 if (e.part) return e.part;
 var d = Number(e.duration || 0) || 0;
 var txt = String(e.name_ar || '') + ' ' + String(e.name || '') + ' ' + String(e.goal || '') + ' ' + (Array.isArray(e.steps) ? e.steps.join(' ') : String(e.steps || ''));
 if (String(e.intensity || '') === 'منخفض') return 'إحماء';
 if (d && d <= 8) return 'إحماء';
 if (/\d+\s*ضد\s*\d+/.test(txt) && Number(e.players || 0) >= 8) return 'تقسيمة';
 if (/ضغط|تغطية|تحويل|بناء الهجمة|تكتيك|خطة/.test(txt)) return 'تكتيكي';
 return 'رئيسي';
 }
 /* جزء التمرين زي ما بيتعرض للمستخدم: الحقل block لو من الأربعة المعروفة، وإلا drillPart */
var DRILL_PARTS = ["إحماء", "رئيسي", "تكتيكي", "تقسيمة", "تهدئة"];
/* اسم الجزء اللي بيتعرض للمدرب. القيمة الداخلية بتفضل زي ما هي عشان الفلترة */
function partLabel(p) { return String(p) === "إحماء" ? "تسخين" : String(p); }
function drillPartFull(e) {
 var b = String((e && e.block) || "").trim();
 if (DRILL_PARTS.indexOf(b) >= 0) return b;
 var p = drillPart(e);
 return DRILL_PARTS.indexOf(p) >= 0 ? p : "رئيسي";
}
function leadNum(v) {
 var m = String(v === undefined || v === null ? '' : v).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); }).match(/[0-9]+/);
 return m ? parseInt(m[0], 10) : null;
 }
 function bandAgeTxt(bid) {
 var b = bandById(bid);
 if (!b) return "";
 var hi = Math.min(Number(b.hi) || 14, 14), lo = Number(b.lo) || 2;
 return toAr(lo) + " \u0625\u0644\u0649 " + toAr(hi) + " \u0633\u0646\u0629";
 }
 function drillSub(e) {
 var bits = [], pn = leadNum(e.players), dn = leadNum(e.duration);
 var _la = mdlLibAge(e.id);
 if (e.age || _la) bits.push(escT((state.route && state.route.n === "drillband" && state.route.id) ? bandAgeTxt(state.route.id) : ageAr(_la || e.age)));
 if (pn) bits.push(toAr(pn) + ' لاعب');
 if (dn) bits.push(toAr(dn) + ' دقيقة');
 bits.push(drillPart(e));
 /* المصدر من النظرة الأولى: تمرين من إعدادنا ولا من كتاب */
 var _src = String(e.source || '').replace(/[\u064B-\u0652\u0670]/g, '');
 var _tag = /مضمار/.test(_src) ? 'من إعداد مِضمار' : (e.source_tag || (e.srcTag || ''));
 if (_tag) bits.push(txt(_tag));
 return bits.join(' · ');
 }
 function filmsBlock(cid) {
 /* مخفي بقرار: قسم «الأفلام الكاملة بالصوت» بلا صوت. الكود محفوظ — يترجع بسطر واحد لما الصوت يتوفر. */
 if (!window.MDM_SHOW_FILMS) return "";
 var items = ((LIB.films && LIB.films[cid]) || { items: [] }).items || [];
 if (!items.length) return "";
 var h = '<div class="section-title"><h2>الأفلام الكاملة بالصوت</h2></div>';
 return h + items.map(function (it) {
 var size = it.bytes ? fmtBytes(it.bytes) : (it.size || "");
 var ready = !!it.file;
 return '<div class="card"><div>' + (it.title || it.id || "فيلم كامل") + '</div>' +
 '<div class="inkv"><span>الحجم قبل التنزيل</span><b>' + size + '</b></div>' +
 (ready ? '' : '') + '</div>';
 }).join("");
 }
 /* مصدر واحد لأسماء المراحل: التطبيق والمكتبة والفلتر والـpicker كلهم بيقروا من هنا */
 var STAGE_NAMES = [{"name": "الحركة واللعب", "age": "٢ إلى ٣ سنين", "hi": 3, "lo": 2, "id": "b2024"}, {"name": "التأسيس", "age": "٤ إلى ٥ سنين", "hi": 5, "lo": 4, "id": "b2022"}, {"name": "بداية الكورة", "age": "٦ سنين", "hi": 6, "lo": 6, "id": "b2020"}, {"name": "تثبيت الأساس", "age": "٧ إلى ٨ سنين", "hi": 8, "lo": 7, "id": "b2019"}, {"name": "البراعم", "age": "٩ إلى ١٠ سنين", "hi": 10, "lo": 9, "id": "b2017"}, {"name": "الناشئون", "age": "١١ إلى ١٢ سنة", "hi": 12, "lo": 11, "id": "b2015"}, {"name": "الشباب", "age": "١٣ إلى ١٤ سنة", "hi": 99, "lo": 13, "id": "b2013"}];
 var AGE_BANDS = STAGE_NAMES.map(function (s) { return { id: s.id, name: s.name + " · " + s.age, lo: s.lo, hi: s.hi }; });
 try {
 var _fx = document.createElement("style");
 _fx.textContent = "#enh-filters .btn.ghost{color:#F5EFE3;border-color:rgba(245,239,227,.55)}#enh-filters .btn.ghost *{color:#F5EFE3}";
 (document.head || document.documentElement).appendChild(_fx);
} catch (e) {}
 function stageNameForAge(a) {
 var x = Number(a);
 for (var i = 0; i < STAGE_NAMES.length; i++) { if (x >= STAGE_NAMES[i].lo && x <= STAGE_NAMES[i].hi) return STAGE_NAMES[i].name; }
 return x > 16 ? STAGE_NAMES[STAGE_NAMES.length - 1].name : STAGE_NAMES[0].name;
 }
 function normalizeStagePhases() {
 var cs = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {};
 for (var k in cs) {
 ((cs[k] || {}).drills || []).forEach(function (d) {
  var a = Number(d.age_min);
  if (isFinite(a) && a > 0) d.phase = stageNameForAge(a);
 });
 }
 }
 var _phasesDone = false;
 function allDrills() {
 if (!_phasesDone) { _phasesDone = true; try { normalizeStagePhases(); } catch (e) {} }
 var out = [], cs = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {};
 for (var k in cs) {
 ((cs[k] || {}).drills || []).forEach(function (d) { if (!d.center) d.center = k; out.push(d); });
 }
 return out;
 }
 function arToInt(s) {
 var t = String(s || ""), out = "", i, c;
 for (i = 0; i < t.length; i++) {
 c = t.charCodeAt(i);
 if (c >= 0x660 && c <= 0x669) out += String(c - 0x660);
 else if (c >= 48 && c <= 57) out += t.charAt(i);
 }
 return out ? parseInt(out, 10) : null;
 }
 function drillAges(e) {
 var _lo = e.age_min, _hi = e.age_max;
 if (_lo != null && _hi != null && isFinite(Number(_lo)) && isFinite(Number(_hi))) return [Number(_lo), Number(_hi)];
 var t = String(e.age || ""), m = t.match(/[\u0660-\u06690-9]+/g);
 if (m && m.length >= 2) return [arToInt(m[0]), arToInt(m[1])];
 if (m && m.length === 1) return [arToInt(m[0]), arToInt(m[0])];
 var ph = String(e.phase || "");
 for (var si = 0; si < STAGE_NAMES.length; si++) { if (ph.indexOf(STAGE_NAMES[si].name) >= 0) return [STAGE_NAMES[si].lo, STAGE_NAMES[si].hi]; }
 return [0, 99];
 }
 function drillBandIds(e) {
 if (e && e.age_bands && e.age_bands.length) return e.age_bands.slice();
 var r = drillAges(e), mid = (r[0] + r[1]) / 2, out = [], i, b, best, bd;
 for (i = 0; i < AGE_BANDS.length; i++) { b = AGE_BANDS[i]; if (mid >= b.lo && mid <= b.hi) out.push(b.id); }
 if (!out.length) {
  best = AGE_BANDS[0]; bd = Math.abs((best.lo + best.hi) / 2 - mid);
  for (i = 1; i < AGE_BANDS.length; i++) {
   b = AGE_BANDS[i]; var d2 = Math.abs((b.lo + b.hi) / 2 - mid);
   if (d2 < bd) { bd = d2; best = b; }
  }
  out = [best.id];
 }
 return out;
 }
 /* فلترة السن الحقيقية: age_min/age_max بس. التمرين اللي مالوش مدى مسجل مابيدخلش في فلتر سن. */
 function drillFitsAge(e, age) {
 var lo = e && e.age_min, hi = e && e.age_max;
 if (lo != null && hi != null) return age >= Number(lo) && age <= Number(hi);
 var r = drillAges(e);
 if (!r) return true;
 return age >= r[0] && age <= r[1];
 }
 var PART_ORDER = { "إحماء": 0, "رئيسي": 1, "تكتيكي": 2, "تقسيمة": 3 };
 function drillOrder(a, b) {
 var pa = PART_ORDER[drillPart(a)], pb = PART_ORDER[drillPart(b)];
 if (pa === undefined) pa = 9;
 if (pb === undefined) pb = 9;
 if (pa !== pb) return pa - pb;
 var da = Number(a.duration || 0), db = Number(b.duration || 0);
 if (da !== db) return da - db;
 return String(a.name_ar || a.name || "").localeCompare(String(b.name_ar || b.name || ""), "ar");
 }
 function unitById(id) {
 var cs = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {};
 for (var k in cs) {
 var us = (cs[k] || {}).units || [];
 for (var i = 0; i < us.length; i++) if (us[i] && us[i].id === id) return us[i];
 }
 return null;
 }
 function shownBands() {
 return AGE_BANDS.filter(function (b) { return !b.hidden; }).sort(function (x, y) { return x.lo - y.lo; });
 }
 function bandById(id) {
 for (var i = 0; i < AGE_BANDS.length; i++) if (AGE_BANDS[i].id === id) return AGE_BANDS[i];
 return AGE_BANDS[0];
 }
 function bandDrills(id) {
 return allDrills().filter(function (d) { return drillBandIds(d).indexOf(id) >= 0; }).sort(drillOrder);
 }
 function drillDoneMap() { var o = {}, a = state.drillDone || {}, b = state.doneL || {}, k; for (k in b) if (b[k]) o[k] = 1; for (k in a) if (a[k]) o[k] = 1; return o; }
 function drillIsDone(id) { return !!drillDoneMap()[id]; }
 
/* قائمة الفئة بتترسم على دفعات: عدد العناصر في الصفحة يفضل ثابت مهما نزلت */
function bandRow(d) {
 var st = state._band, list = st ? st.list : [];
 var n = list.indexOf(d) + 1;
 var isDone = drillIsDone(d.id);
 var isFirst = st && st.firstOpen && st.firstOpen.id === d.id;
 return '<div class="row" id="' + (isFirst ? 'drillfirst' : '') + '" onclick="MDM.openExercise(\'' + d.id + '\')" style="' + (isDone ? 'opacity:.6' : '') + '">' +
  '<div><div class="ttl">' + toAr(n) + '. ' + escT(comma(d.name_ar || d.name || d.id)) + (isDone ? ' <span class="badge" style="background:var(--accent);color:#fff">خلصت</span>' : '') + '</div>' +
  '<div class="sub">' + escT(drillSub(d)) + '</div>' +
  '<div class="sub" style="margin-top:2px">' + (txt(d.goal || "") ? 'الهدف: ' + escT(txt(d.goal || "")) : '') + '</div></div>' +
  '<button class="btn ghost" style="padding:6px 12px;flex:none;white-space:nowrap;font-size:calc(var(--base)*.82)" onclick="event.stopPropagation();MDM.drillDone(\'' + d.id + '\')">' + (isDone ? 'شيل' : 'خلصت') + '</button></div>';
}
function bandWin(force) {
 var st = state._band; if (!st) return;
 var box = document.getElementById("bandlist"); if (!box) return;
 var H = st.H || 118;
 if (st.boxTop == null) { st.boxTop = box.getBoundingClientRect().top + window.pageYOffset; }
 var y = window.pageYOffset - st.boxTop;
 var first = Math.max(0, Math.floor(y / H) - 3);
 try {
   var _pg = document.getElementById('bandprog');
   if (_pg && st.list) {
     var _b2 = document.getElementById('bandlist');
     var _win = _b2 ? _b2.querySelectorAll('.row').length : 0;
     st.maxSeen = Math.max(st.maxSeen || 0, first + _win, _win);
     var _rendered = st.maxSeen;
     var _tot = st.list.length;
     /* cntNum بيرجّع span — لازم innerHTML، وإلا الوسم بيتطبع كنص خام على الشاشة */
    _pg.innerHTML = !_tot ? 'مفيش تمارين مطابقة' : (_rendered >= _tot ? ('القايمة كاملة · ' + nDrill(_tot)) : ('بتشوف ' + cntNum(_rendered) + ' من ' + cntNum(_tot) + ' · كمّل نزول للباقي'));
   }
 } catch (e) {}
 var per = 30;
 var end = Math.min(st.list.length, first + per);
 if (!force && st.win && Math.abs(first - st.win.start) < 12) return;
 var html = "";
 for (var i = first; i < end; i++) html += bandRow(st.list[i]);
 box.innerHTML = '<div style="height:' + (first * H) + 'px"></div>' + html +
  '<div style="height:' + ((st.list.length - end) * H) + 'px"></div>';
 st.win = { start: first, end: end };
 if (!st.H) { var r0 = box.querySelector(".row"); if (r0) st.H = Math.max(80, Math.round(r0.getBoundingClientRect().height) + 10); }
}
window.addEventListener("scroll", function () {
 if (window.__bandRaf) return;
 window.__bandRaf = requestAnimationFrame(function () { window.__bandRaf = 0; try { bandWin(); } catch (e) {} });
}, { passive: true });
function bandBoot() {
 if (!window.__bandPending) return;
 window.__bandPending = false;
 setTimeout(function () { bandWin(true); }, 0);
}

function drillBand(bid) {
 /* فئة مش موجودة: بنقولها صريح بدل ما نعرض فئة تانية بـ٠ تمرين */
 if (!AGE_BANDS.some(function (x) { return x.id === bid; })) {
   return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>' +
     '<h1>الفئة مش موجودة</h1>' +
     '<div class="card"><div style="line-height:1.95">فئات التمارين المتاحة: ' + AGE_BANDS.map(function (x) { return x.name; }).join(' · ') + '.</div>' +
     '<button class="btn wide" style="margin-top:10px" onclick="MDM.openLibrary()">افتح المكتبة</button></div>';
 }
 var b = bandById(bid), list = bandDrills(bid);
 if (!list.length) {
  /* فئة ٢٠٢٤ (٢–٣ سنين): مفيش تمارين بنك بالسن ده — بنقول السبب والمصدر بدل كارت فاضي */
  var _why = (bid === "b2024")
   ? '<div class="muted">شغل السن ده حركي ولعب حر مع الأهل، مش تمارين منظمة. إرشادات منظمة الصحة العالمية للأطفال تحت ٥ سنين (٢٠١٩): ١٨٠ دقيقة نشاط حركي في اليوم، منهم لعب حر نشيط. تمارين خطة ٢٠٢٤ (٤٠) موجودة جوه الوحدات.</div>'
   : '<div class="muted">شوف تمارين خطة ' + toAr(String(bid || "").replace(/^b/, "")) + ' (٤٠) جوه الوحدات.</div>';
  return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + b.name + '</h1>' +
   '<div class="card" style="padding:16px;line-height:1.95">' +
   '<div style="font-weight:700;margin-bottom:6px">الفئة دي مفيهاش تمارين في البنك</div>' + _why +
   '<button class="btn wide" style="margin-top:10px" onclick="MDM.openUnits()">افتح وحدات الفئة</button></div>';
 }
 var done = list.filter(function (d) { return drillIsDone(d.id); }).length;
 var q = String(state.drillQ || "").trim();
 var pf = state.drillPart || "all";
 var shown = list.filter(function (d) {
 if (pf !== "all" && drillPartFull(d) !== pf) return false;
 if (!q) return true;
 var t = String(d.name_ar || d.name || "") + " " + String(d.goal || "") + " " + String(d.steps || "");
 return t.indexOf(q) >= 0;
 });
 var firstOpen = list.filter(function (d) { return !drillIsDone(d.id); })[0];
 try { localStorage.setItem("mdm_last_band", bid); } catch (e) {}
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + b.name + '</h1>';
 if (done) {
 h += '<div class="muted" style="margin-bottom:10px">خلصت ' + cntNum(done) + ' من ' + cntNum(list.length) + ' تمرين في الفئة دي</div>';
 h += '<div class="pbar" style="margin:6px 0 12px"><i style="width:' + (list.length ? Math.round(done * 100 / list.length) : 0) + '%"></i></div>';
 } else {
 h += '<div class="muted" style="margin-bottom:10px">' + cntNum(list.length) + ' تمرين في الفئة دي</div>';
 }
 h += '<div class="card" style="padding:10px 12px"><input id="drillq" value="' + (q || "") + '" oninput="MDM.drillQ(this.value)" placeholder="ابحث باسم التمرين أو الهدف" style="width:100%;border:0;background:transparent;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95);outline:none"></div>';
 /* الشرائح من الأجزاء اللي drillPartFull بيرجّعها فعلًا، بعدّها من نفس القائمة — مفيش شريحة فاضية ولا جزء بلا شريحة */
 var _pc = {}; list.forEach(function (d) { var k = drillPartFull(d); _pc[k] = (_pc[k] || 0) + 1; });
 var _chips = ["all"].concat(DRILL_PARTS.filter(function (p) { return _pc[p] > 0; }));
 h += '<div class="chips chips-row">' + _chips.map(function (p) {
 return '<span class="chip ' + (pf === p ? "on" : "") + '" onclick="MDM.drillF(\'' + p + '\')">' + (p === "all" ? "الكل" : partLabel(p)) + (p === "all" ? "" : " " + cntNum(_pc[p])) + '</span>';
 }).join("") + '</div>';
 h += '<div class="muted" id="bandprog" style="margin:6px 0 2px;font-size:.92em"></div>';
 if (!shown.length) {
 h += '';
 }
 try { window.__bandAll = list.map(function (d) { return d.id; }); } catch (e) {}
 state._band = { list: shown, n: 0, firstOpen: firstOpen, full: shown.slice() };
 window.__bandPending = true;
 setTimeout(function () { try { bandWin(); } catch (e) {} }, 80);
 h += '<div id="bandlist"></div><div id="bandsent" style="height:1px"></div>';
 return h;
 }
 /* الفلتر بيحدد القايمة نفسها مش بيخفي صفوف: القايمة بتترسم من نتايج الفلتر */
 window.MDM_bandSetList = function (ids) {
  var st = state._band; if (!st) return;
  if (!st.full) st.full = st.list.slice();
  var byId = {}; st.full.forEach(function (d) { byId[d.id] = d; });
  var next = [];
  (ids || []).forEach(function (id) { if (byId[id]) next.push(byId[id]); });
  st.list = next; st.win = null; st.maxSeen = 0; st.boxTop = null;
  var box = document.getElementById("bandlist"); if (box) box.innerHTML = "";
  try { window.scrollTo(0, 0); } catch (e) {}
  bandWin(true);
  try {
    var _pg = document.getElementById("bandprog");
    if (_pg) {
      if (!next.length) _pg.innerHTML = 'مفيش تمارين مطابقة';
      else if (next.length <= 30) _pg.innerHTML = 'القايمة كاملة · ' + nDrill(next.length);
      else _pg.innerHTML = 'بتشوف ' + cntNum(30) + ' من ' + cntNum(next.length) + ' · كمّل نزول للباقي';
    }
  } catch (e) {}
  if (window.MDM_ENH_REFRESH) window.MDM_ENH_REFRESH(false);
 };
 function unitPlayers(u) {
 var pts = partsFor(u.phase || "");
 for (var i = 0; i < pts.length; i++) {
 var part = u[pts[i].key];
 if (part && part.drill_id) {
 var d = drillById(part.drill_id);
 var n = d ? leadNum(d.players) : null;
 if (n) return n;
 }
 }
 return null;
 }
function notInLib(uid, slot) { var n = (window.MIDMAR_UNIT_LINKS && window.MIDMAR_UNIT_LINKS.notInLibrary) || {}; return (n[uid] || []).indexOf(slot) >= 0; }
/* وقت الوحدة من أجزائها: الحصة A (إحماء/رئيسي/تقسيمة) + الحصة B (session_b). الإجمالي = A + B، مش u.total. */
function unitAB(u) {
 /* مصدر الحقيقة لمدد الحصص هو data/sessions.js (MIDMAR_SESSIONS): كل حصة بمدتها.
    الوحدة نفسها بتحتفظ بأجزاء حصة واحدة، فلو حسبنا منها الاتنين بنكرر نفس الدقايق.
    لو الوحدة ملهاش حصص مسجّلة، بنرجع لأجزاء الوحدة زي الأول. */
 var S = (window.MIDMAR_SESSIONS || []).filter(function (s) { return s && s.unit_id === (u && u.id); });
 if (S.length) {
  var sa = 0, sb = 0, hb = false;
  S.forEach(function (s) {
   var m = +s.total_minutes || 0;
   if (String(s.variant || '').toUpperCase() === 'B') { sb += m; hb = true; } else { sa += m; }
  });
  return { a: sa, b: sb, hasB: hb, t: sa + sb };
 }
 var a = 0, b = 0, hasB = false;
 Object.keys(u || {}).forEach(function (k) { if (k !== 'session_b' && u[k] && typeof u[k] === 'object' && u[k].minutes) a += u[k].minutes; });
 ((u && u.session_b) || []).forEach(function (x) { hasB = true; b += (x && x.minutes) || 0; });
 return { a: a, b: b, hasB: hasB, t: a + b };
}
function unitMinTxt(u) {
 var x = unitAB(u);
 if (!x.hasB) { var v = x.a || u.total || 0; return v ? toAr(v) + ' دقيقة' : ''; }
 if (!x.t) return '';
 return toAr(x.t) + ' دقيقة (A ' + toAr(x.a) + ' + B ' + toAr(x.b) + ')';
}
 function unitMeta(u) {
 var pts = partsFor(u.phase || "");
 var parts = pts.filter(function (pt) { return !!u[pt.key]; }).length;
 var tot = u.total || pts.reduce(function (a, pt) { var p = u[pt.key] || {}; return a + (p.minutes === undefined ? 0 : p.minutes); }, 0);
 var bits = [];
 if (unitAB(u).hasB) bits.push(unitMinTxt(u)); else if (tot) bits.push(toAr(tot) + ' دقيقة');
 if (parts) bits.push(toAr(parts) + ' أجزاء');
 var pl = unitPlayers(u);
 if (pl) bits.push(toAr(pl) + ' لاعب');
 if (u.age_group) bits.push(ageAr(u.age_group));
 return bits.join(' · ');
 }
 function unitRow(u) {
 var full = unitById(u.id) || u;
 var title = full.title || full.name_ar || full.id;
 var sub = full.goal || "";
 return '<div class="row" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="ttl">' + txt(title) + '</div>' +
 (sub ? '<div class="sub">' + txt(sub) + '</div>' : '') +
 '<div class="sub" style="margin-top:2px">' + unitMeta(full) + '</div></div><span>‹</span></div>';
 }
 /* أقل سن في الفئة: الترتيب بيتقرا من السن نفسه مش من ترتيب المرحلة في مصفوفة. */
 function unitMinAge(u) {
 var t = String((u && (u.age_group || "")) || "");
 var m = t.match(/(\d+)/);
 if (m) return parseInt(m[1], 10);
 var PH = { "التأسيس": 5, "البراعم": 9, "تطوير الشباب": 12 };
 var v = PH[u && u.phase];
 return v === undefined ? 99 : v;
 }
 function unitWeekNum(u) {
 var w = (u && u.week);
 if (typeof w === "number") return w;
 var m = String(w === undefined || w === null ? "" : w).match(/(\d+)/);
 return m ? parseInt(m[1], 10) : 9999;
 }
 var UNIT_PH_ORDER = { "التأسيس": 0, "البراعم": 1, "تطوير الشباب": 2 };
function unitPhaseOrder(u) {
 var v = UNIT_PH_ORDER[String((u && u.phase) || "").trim()];
 return v === undefined ? 9 : v;
}
function unitSort(list) {
 return list.slice().sort(function (a, b) {
 var pa = unitPhaseOrder(a), pb = unitPhaseOrder(b);
 if (pa !== pb) return pa - pb;
 var aa = unitMinAge(a), bb = unitMinAge(b);
 if (aa !== bb) return aa - bb;
 var wa = unitWeekNum(a), wb = unitWeekNum(b);
 if (wa !== wb) return wa - wb;
 return String(a.id || "").localeCompare(String(b.id || ""));
 });
 }
 function centerLessonsList(cid, band) {
 var L = (window.MIDMAR_CENTER_LESSONS && window.MIDMAR_CENTER_LESSONS.lessons) || [];
 return L.filter(function (x) {
 if (cid && x.center && x.center !== cid) return false;
 if (band && (x.bands || []).indexOf(band) < 0) return false;
 return true;
 }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
 }
 function centerLessonsBlock(cid) {
 var all = centerLessonsList(cid);
 if (!all.length) return "";
 var core = all.filter(function (x) { return !!x.theme; });
 var f = state.clFilter || "all";
 if (f === "core" && !core.length) f = "all";
 var h = '<div class="section-title"><h2>دروس المركز النظرية</h2><span class="muted">' + nLess(all.length) + '</span></div>';
 h += '<div class="clchips" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">' + clChip("all", "الكل", all.length, f);
 if (core.length) h += clChip("core", "المحاور الأربعة", core.length, f);
 shownBands().forEach(function (b) { var n = centerLessonsList(cid, b.id).length; if (n) h += clChip(b.id, b.name, n, f); });
 h += '</div>';
 if (f === "core") {
 h += themesList().map(function (t) {
 var list = all.filter(function (x) { return x.theme === t.id; });
 if (!list.length) return "";
 var done = list.filter(function (x) { return state.doneL[x.id]; }).length;
 return '<div class="row" onclick="MDM.openCTheme(\'' + cid + '\',\'' + t.id + '\')"><div><div class="ttl">' + txt(t.name) + ' · ' + nLess(list.length) + '</div>' +
 '<div class="sub">' + (done ? 'خلصت ' + cntNum(done) + ' من ' + cntNum(list.length) : nLess(list.length)) + '</div></div><span>‹</span></div>';
 }).join("");
 return h;
 }
 if (f !== "all") {
 h += centerLessonsList(cid, f).map(function (x, i) { return clessRow(x, i); }).join("");
 return h;
 }
 if (core.length) {
 h += '<div class="row" onclick="MDM.clFilter(\'core\')"><div><div class="ttl">المحاور الأربعة · ' + nLess(core.length) + '</div>' +
 '<div class="sub">مبادئ اللعب واللحظات الأربعة · المساحات والأعداد · الأدوار · التحميل التدريجي وتصميم الحصة</div></div><span>‹</span></div>';
 }
 h += shownBands().map(function (b) {
 var list = centerLessonsList(cid, b.id);
 if (!list.length) return "";
 var done = list.filter(function (x) { return state.doneL[x.id]; }).length;
 return '<div class="row" onclick="MDM.openCLessBand(\'' + cid + '\',\'' + b.id + '\')"><div><div class="ttl">' + b.name + ' · ' + nLess(list.length) + '</div>' +
 '<div class="sub">' + (done ? 'خلصت ' + cntNum(done) + ' من ' + cntNum(list.length) : nLess(list.length)) + '</div></div><span>‹</span></div>';
 }).join("");
 return h;
 }
 function clChip(id, label, n, cur) {
 return '<span class="chip' + (id === cur ? ' on' : '') + '" onclick="MDM.clFilter(\'' + id + '\')">' + label + ' · ' + toAr(n) + '</span>';
 }
 function themesList() { return (window.MIDMAR_CENTER_LESSONS && window.MIDMAR_CENTER_LESSONS.themes) || []; }
 function themeById(id) { var t = themesList(); for (var i = 0; i < t.length; i++) if (t[i].id === id) return t[i]; return null; }
 function clessRow(x, i, hideChip) {
 var th = x.theme ? themeById(x.theme) : null;
 var chip = (th && !hideChip) ? '<span class="chip on" style="margin-inline-start:6px">' + txt(th.name || "") + '</span>' : "";
 return '<div class="row" onclick="MDM.openCLess(\'' + x.id + '\')"><div><div class="ttl">' + toAr(x.core_order || x.order || i + 1) + '. ' + txt(x.title || "") + chip + '</div>' +
 '<div class="sub">' + (x.minutes ? toAr(x.minutes) + ' دقيقة · ' : '') + txt(x.summary || "") + '</div></div><span>‹</span></div>';
 }
 function clessTheme(cid, tid) {
 var t = themeById(tid) || { name: "" };
 var list = centerLessonsList(cid).filter(function (x) { return x.theme === tid; }).sort(function (a, b) { return (a.core_order || 0) - (b.core_order || 0); });
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + txt(t.name || "") + '</h1>';
 h += '<div class="muted" style="margin-bottom:10px">' + nLess(list.length) + '</div>';
 h += list.map(function (x, i) { return clessRow(x, i, 1); }).join("");
 return h;
 }
 function clessBand(cid, bandId) {
 var b = bandById(bandId), list = centerLessonsList(cid, bandId);
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>دروس ' + (b ? b.name : '') + '</h1>';
 if (!list.length) {
  h += '<div class="card"><div class="xd-et">مفيش دروس متصنّفة بالفئة العمرية دي في المركز ده</div>' +
   '<div class="muted" style="margin-top:6px">كل دروس المركز متاحة من غير فلتر السن.</div>' +
   '<button class="btn" style="margin-top:10px;width:100%" onclick="MDM.openCenter(\'' + cid + '\')">كل دروس المركز</button></div>';
  return h;
 }
 h += '<div class="muted" style="margin-bottom:10px">' + nLess(list.length) + '</div>';
 h += list.map(function (x, i) { return clessRow(x, i); }).join("");
 return h;
 }
 function isoLat(x) {
 return String(x).replace(/[A-Za-z][A-Za-z0-9 .:_\-\/]*/g, function (m) { return '<bdi>' + m + '</bdi>'; });
 }
 function clessTxt(x) { return isoLat(txt(x)); }

/* سطر مصدر لاتيني بالكامل: يتعرض LTR عشان الأقواس والأرقام تفضل في ترتيبها. */
function latLine(t) {
 var s = String(t || "");
 if (/[\u0600-\u06FF]/.test(s)) return bidiSafe(s);
 return '<span dir="ltr" style="display:block;text-align:left">' + s + '</span>';
}

/* المصدر: فقعة صغيرة مطوية، والتفاصيل بخط صغير رمادي جواها. */
function srcChip(src) {
 var note = String((src && src.note) || "").trim();
 var url = String((src && src.url) || "").trim() || (note.match(/https?:\/\/[^\s)]+/) || [""])[0];
 var book = String((src && src.book) || "").trim();
 var page = String((src && src.page) || "").trim();
 var head = clessTxt(book) + (book && page ? ' — ' : '') + (page ? '<span style="font-size:14px;opacity:.85">' + clessTxt(page) + '</span>' : '');
 if (!head && !note && !url) return "";
 var body = (head ? latLine(head) : '') + (note ? '<div style="margin-top:4px">' + latLine(clessTxt(note)) + '</div>' : '') +
 (url ? '<div style="margin-top:6px"><a href="' + url + '" target="_blank" rel="noopener" style="color:#8a7a63">افتح المصدر</a></div>' : '');
 return '<details style="margin-top:16px">' +
 '<summary style="list-style:none;display:inline-block;cursor:pointer;font-size:14px;color:#8a7a63;' +
 'border:1px solid rgba(138,122,99,.35);border-radius:999px;padding:3px 10px;line-height:1.6">المصدر ›</summary>' +
 '<div style="font-size:14px;color:#8a7a63;line-height:1.8;margin-top:6px;opacity:.9">' + body + '</div>' +
 '</details>';
}
/* أسئلة الدرس: كل سؤال من نص الدرس نفسه، والمصدر مكتوب تحتها. */
function clessQuiz(id) {
 var EX = (window.MIDMAR_CENTER_QUIZ || { items: [] }).items || [], item = null, i;
 for (i = 0; i < EX.length; i++) if (EX[i].ref_id === id) item = EX[i];
 if (!item || !(item.questions || []).length) return "";
 var h = '<div class="section-title"><h2>أسئلة الدرس</h2><span class="muted">' + toAr(item.questions.length) + ' أسئلة</span></div>';
 item.questions.forEach(function (q, qi) {
 h += '<div class="card"><div style="font-family:var(--fh);line-height:1.95;margin-bottom:10px">' + qNum(qi + 1) + ' ' + latLine(q.q || "") + '</div>';
 (q.o || []).forEach(function (opt, oi) {
 h += '<div class="row" style="cursor:pointer" onclick="MDM.answerCQ(\'' + id + '\',' + qi + ',' + oi + ')"><div><div class="ttl" style="font-weight:400;line-height:1.95">' + latLine(opt) + '</div></div><span style="opacity:.45">‹</span></div>';
 });
 h += '<div id="cqa' + qi + '" style="margin-top:8px;line-height:1.9"></div></div>';
 });
 if (item.source) h += '<div class="muted" style="line-height:1.9;margin-top:4px">المصدر: ' + latLine(item.source) + '</div>';
 return h;
}
 function clessView(id) {
 try { console.log('CLESS in ' + id); } catch (e) {}
 var L = (window.MIDMAR_CENTER_LESSONS && window.MIDMAR_CENTER_LESSONS.lessons) || [];
 var x = null;
 for (var i = 0; i < L.length; i++) if (L[i].id === id) x = L[i];
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
 if (!x) return h;
 var _th = x.theme ? themeById(x.theme) : null;
 var _bl = (x.bands || []).map(function (bid) { return bandById(bid).name; });
 var b = (x.band === "core") ? { name: (_th && _th.name) || "محور" } : { name: (_bl[0] || "") };
 h += '<h1>' + clessTxt(x.title || "") + '</h1>';
 h += '<div class="chips">' + (_bl.length ? _bl.map(function (nm) { return '<span class="chip on">' + clessTxt(nm) + '</span>'; }).join("") : '<span class="chip on">' + clessTxt(b.name) + '</span>') +
 (_th && x.band !== "core" ? '<span class="chip on">محور: ' + clessTxt(_th.name) + '</span>' : '') +
 (x.order ? '<span class="chip">درس ' + toAr(x.order) + '</span>' : '') +
 (x.minutes ? '<span class="chip">' + toAr(x.minutes) + ' دقيقة</span>' : '') + '</div>';
 if (x.goal) h += '<div class="card"><div style="font-family:var(--fh);margin-bottom:4px">الهدف</div><p style="margin:0;line-height:1.95">' + clessTxt(x.goal) + '</p></div>';
 var _s1 = (x.sections && x.sections[0] && String(x.sections[0].body || '')) || '';
 if (x.summary && _s1.indexOf(String(x.summary)) !== 0) h += '<div class="card"><p style="margin:0;line-height:1.95">' + clessTxt(x.summary) + '</p></div>';
 (x.sections || []).forEach(function (sec) {
 h += '<div class="card"><div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin-bottom:6px">' + clessTxt(sec.h || "") + '</div>' +
 '<p style="margin:0;line-height:2">' + clessTxt(sec.body || "") + '</p></div>';
 });
 if ((x.key_points || []).length) {
 h += '<div class="card"><div style="font-family:var(--fh);margin-bottom:6px">نقط الخروج</div><ul style="margin:0;padding-inline-start:18px;line-height:2">' +
 x.key_points.map(function (k) { return '<li>' + clessTxt(k) + '</li>'; }).join("") + '</ul></div>';
 }
 if ((x.terms || []).length) {
 h += '<div class="card"><div style="font-family:var(--fh);margin-bottom:8px">مصطلحات الدرس</div>' +
 x.terms.map(function (t) {
 return '<div style="padding:8px 0;border-bottom:1px solid var(--line,#E8D9C0)">' +
 '<div style="font-family:var(--fh)">' + clessTxt(t.ar || "") + (t.en ? ' · <span style="opacity:.8">' + clessTxt(t.en) + '</span>' : '') + (t.en && window.mdmEnChips ? mdmEnChips(t.en) : '') + (window.mdmArBtn ? mdmArBtn(t.def || t.ar || '') : '') + '</div>' +
 '<div class="muted" style="line-height:1.9;margin-top:2px">' + clessTxt(t.def || "") + '</div></div>';
 }).join("") + '</div>';
 }
 if ((x.units || []).length) {
 h += '<div class="section-title"><h2>الوحدات اللي الدرس ده بيخدمها</h2></div>';
 h += x.units.map(function (uid) {
 var u = unitById(uid);
 var t = u ? (u.title || uid) : (x.unit_title || uid);
 return '<div class="row" onclick="MDM.openSession(\'' + uid + '\')"><div><div class="ttl">' + clessTxt(t) + '</div><div class="sub">الوحدة التدريبية · تفتح كاملة</div></div><span>‹</span></div>';
 }).join("");
 }
 h += (window.mdmLinksBlock ? mdmLinksBlock(x.id) : '');
 h += clessQuiz(x.id);
 /* زرار إنهاء الدرس: من غيره مفيش طريقة تسجّل إن الدرس خلص */
 try {
  var _dn = false;
  try { _dn = isDoneK('lesson', x.id); } catch (e) { _dn = !!state.doneL[x.id]; }
  h += '<div style="margin:18px 0 6px">' + (_dn
   ? '<div class="card" style="text-align:center"><div class="ttl">الدرس ده متعلّم «تم»</div></div>'
   : '<button class="btn wide" onclick="MDM.finish(\'' + x.id + '\')">خلصت الدرس</button>') + '</div>';
 } catch (e) {}
 var src = x.source || {};
 var _sd = srcDetails(x); if (_sd) h += _sd; else if (src.book || src.page || src.note) h += srcChip(src);
 (x.extra_sources || []).forEach(function (s) { if (s && (s.book || s.url || s.note)) h += srcChip(s); });
 return h;
 }
 function libCenter(id) {
 var c = centerById(id);
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (c ? c.name : "") + '</h1>';
 if (!c) return h;
 var data = state.libCenters[id];
 if (!data) {
 loadLibCenter(id).then(function () { if (state.route.n === "libCenter" && state.route.id === id) render(); });
 return h + '<div class="muted">بيحمّل…</div>';
 }
 if (!data.drills.length && !data.units.length) {
 if (libLessons(id)) {
 var rows = (LIB.lessonIndex || []).filter(function (l) { return l.center === id; });
 h += '<div class="section-title"><h2>الدروس</h2><span class="muted">' + nLess(libLessons(id)) + '</span></div>';
 h += rows.map(function (l, i) {
 var sub = [];
 sub.push('درس ' + toAr(i + 1));
 if (l.minutes) sub.push(toAr(l.minutes) + ' دقيقة');
 return '<div class="row" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl">' + (l.ar || l.title || l.id) + '</div><div class="sub">' + sub.join(' · ') + '</div></div><span class="rowchev">‹</span></div>';
 }).join("");
 return h + filmsBlock(id);
 }
 return h + filmsBlock(id);
 }
 if (data.drills.length) {
 h += '<div class="section-title"><h2>المكتبة بالفئات العمرية</h2><span class="muted">' + cntNum(data.drills.length) + ' تمرين</span></div>';
 h += shownBands().map(function (b) {
 var list = bandDrills(b.id);
 var done = list.filter(function (d) { return drillIsDone(d.id); }).length;
 if (!list.length && !(state.stage && state.stage.id === b.id)) return '';
 var next = list.filter(function (d) { return !drillIsDone(d.id); })[0];
 return '<div class="row" onclick="MDM.openDrillBand(\'' + b.id + '\')"><div><div class="ttl">' + b.name + ' · ' + toAr(list.length) + ' تمرين</div>' +
 '<div class="sub">' + (done ? 'خلصت ' + toAr(done) + ' من ' + toAr(list.length) : nDrill(list.length)) + '</div></div><span>‹</span></div>';
 }).join("");
 }
 if (data.units.length) {
 h += '<div class="section-title"><h2>الوحدات</h2><span class="muted">' + cntNum(data.units.length) + '</span></div>';
 h += data.units.map(function (u) {
 var parts = partsFor(u.phase).filter(function (pt) { return !!u[pt.key]; }).length;
 var tot = partsFor(u.phase).reduce(function (a, pt) { var p = u[pt.key] || {}; return a + (p.minutes === undefined ? 0 : p.minutes); }, 0);
 return '<div class="row" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="ttl">' + (u.title || u.phase || u.id) + ' · ' + (u.phase || "") + (u.week === undefined ? '' : ' أسبوع ' + toAr(u.week)) + '</div><div class="sub">' + (u.goal || "") + ' · ' + toAr(parts) + ' أجزاء · ' + (unitAB(u).hasB ? unitMinTxt(u) : toAr(tot) + ' دقيقة') + '</div></div><span>‹</span></div>';
 }).join("");
 }
 return h + filmsBlock(id);
 }
 var MI = {"favorite": "M458-144q-11-4-19-12l-53-49Q262-320 171-424.5T80-643q0-90 60.5-150.5T290-854q51 0 101 24.5t89 80.5q44-56 91-80.5t99-24.5q89 0 149.5 60.5T880-643q0 114-91 218.5T574-205l-53 49q-8 8-19 12t-22 4q-11 0-22-4Z", "shield": "M467-85q-6-1-12-3-135-45-215-166.5T160-516v-189q0-25 14.5-45t37.5-29l240-90q14-5 28-5t28 5l240 90q23 9 37.5 29t14.5 45v189q0 140-80 261.5T505-88q-6 2-12 3t-13 1q-7 0-13-1Z", "strategy": "m200-531-100-57q-9-5-14.5-14.5T80-623v-114q0-11 5.5-20.5T100-772l100-57q9-5 20-5t20 5l100 57q9 5 14.5 14.5T360-737v114q0 11-5.5 20.5T340-588l-100 57q-9 5-20 5t-20-5Zm460 91v-142l100 59q19 11 29.5 29t10.5 40v188q0 22-10.5 40T760-197l-160 93q-19 11-40 11t-40-11l-160-93q-19-11-29.5-29T320-266v-188q0-22 10.5-40t29.5-29l100-59v142q0 42 29 71t71 29q42 0 71-29t29-71Zm-60-200v200q0 17-11.5 28.5T560-400q-17 0-28.5-11.5T520-440v-400q0-17 11.5-28.5T560-880h245q24 0 36 21t-2 41l-24 36q-7 10-7 22t7 22l24 36q14 20 2 41t-36 21H600Z", "route": "M245-165.5Q200-211 200-275v-349q-35-13-57.5-41.5T120-730q0-46 32.5-78t77.5-32q46 0 78 32t32 78q0 36-22.5 64.5T260-624v349q0 39 27.5 67t67.5 28q41 0 68-28t27-67v-410q0-65 45-110t110-45q65 0 110 45t45 110v349q35 13 57.5 41.5T840-230q0 45-32 77.5T730-120q-45 0-77.5-32.5T620-230q0-36 22.5-65t57.5-41v-349q0-40-27.5-67.5T605-780q-40 0-67.5 27.5T510-685v410q0 64-45 109.5T355-120q-65 0-110-45.5Z", "sports": "M440-200q-101 0-170.5-69.5T200-440q0-11 1-23t3-21q-5 2-12 3t-12 1q-44 0-72-28t-28-72q0-44 28-72t72-28q31 0 57 18.5t37 46.5q31-28 74.5-46.5T441-680h409q13 0 21.5 8.5T880-650v60q0 13-8.5 21.5T850-560H680v120q0 101-69.5 170.5T440-200ZM209-551q11-11 11-29t-11-29q-11-11-29-11t-29 11q-11 11-11 29t11 29q11 11 29 11t29-11Zm287.5 167.5Q520-407 520-440t-23.5-56.5Q473-520 440-520t-56.5 23.5Q360-473 360-440t23.5 56.5Q407-360 440-360t56.5-23.5Z", "account_balance": "M200-320v-200q0-17 11.5-28.5T240-560q17 0 28.5 11.5T280-520v200q0 17-11.5 28.5T240-280q-17 0-28.5-11.5T200-320Zm240 0v-200q0-17 11.5-28.5T480-560q17 0 28.5 11.5T520-520v200q0 17-11.5 28.5T480-280q-17 0-28.5-11.5T440-320ZM120-120q-17 0-28.5-11.5T80-160q0-17 11.5-28.5T120-200h720q17 0 28.5 11.5T880-160q0 17-11.5 28.5T840-120H120Zm560-200v-200q0-17 11.5-28.5T720-560q17 0 28.5 11.5T760-520v200q0 17-11.5 28.5T720-280q-17 0-28.5-11.5T680-320Zm160-320H116q-15 0-25.5-10.5T80-676v-22q0-11 5.5-19t14.5-13l344-172q17-8 36-8t36 8l342 171q11 5 16.5 15t5.5 21v15q0 17-11.5 28.5T840-640Z", "calendar_month": "M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm300-260q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-188.5-11.5Q280-423 280-440t11.5-28.5Q303-480 320-480t28.5 11.5Q360-457 360-440t-11.5 28.5Q337-400 320-400t-28.5-11.5ZM640-400q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-188.5-11.5Q280-263 280-280t11.5-28.5Q303-320 320-320t28.5 11.5Q360-297 360-280t-11.5 28.5Q337-240 320-240t-28.5-11.5ZM640-240q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z", "restaurant": "M280-600v-240q0-17 11.5-28.5T320-880q17 0 28.5 11.5T360-840v240h40v-240q0-17 11.5-28.5T440-880q17 0 28.5 11.5T480-840v240q0 56-34.5 98T360-446v326q0 17-11.5 28.5T320-80q-17 0-28.5-11.5T280-120v-326q-51-14-85.5-56T160-600v-240q0-17 11.5-28.5T200-880q17 0 28.5 11.5T240-840v240h40Zm400 200h-80q-17 0-28.5-11.5T560-440v-240q0-70 51.5-135T718-880q18 0 30 14t12 33v713q0 17-11.5 28.5T720-80q-17 0-28.5-11.5T680-120v-280Z", "self_improvement": "M272-160q-30 0-51-21t-21-51q0-21 12-39.5t32-26.5l156-62v-90q-48 55-108 87.5T162-322q-17 2-29.5-9.5T120-360q0-17 11-29t28-14q55-8 101-34t84-71l54-64q12-14 28-21t34-7h40q18 0 34 7t28 21l54 64q38 45 84 71t101 34q17 2 28 14t11 29q0 17-12.5 28.5T798-322q-70-8-130-40.5T560-450v90l156 62q20 8 32 26.5t12 39.5q0 30-21 51t-51 21H400v-20q0-26 17-43t43-17h120q9 0 14.5-5.5T600-260q0-9-5.5-14.5T580-280H460q-42 0-71 29t-29 71v20h-88Zm151.5-503.5Q400-687 400-720t23.5-56.5Q447-800 480-800t56.5 23.5Q560-753 560-720t-23.5 56.5Q513-640 480-640t-56.5-23.5Z", "model_training": "M206-206q-41-48-63.5-107.5T120-440q0-150 105-255t255-105h8l-64-64 56-56 160 160-160 160-57-57 63-63h-6q-116 0-198 82t-82 198q0 51 16.5 96t46.5 81l-57 57Zm234-14q0-23-15.5-45.5t-34.5-47q-19-24.5-34.5-51T340-420q0-58 41-99t99-41q58 0 99 41t41 99q0 30-15.5 56.5t-34.5 51q-19 24.5-34.5 47T520-220h-80Zm0 100v-60h80v60h-80Zm314-86-57-57q30-36 46.5-81t16.5-96q0-66-27.5-122.5T657-657l57-57q58 50 92 120.5T840-440q0 67-22.5 126.5T754-206Z", "speed": "M418-340q25 25 63 23.5t55-27.5l180-271q7-11-1.5-19.5T695-636L424-456q-26 18-28.5 54.5T418-340ZM192-160q-18 0-34-8.5T134-193q-26-48-40-100T80-399q0-83 31.5-156T197-682.5q54-54.5 126.5-86T478-800q83 0 156.5 31.5t128 86Q817-628 848.5-555T880-399q0 54-13 106.5T827-193q-9 16-25 24.5t-34 8.5H192Z", "rule": "m680-264-76 76q-11 11-28 11t-28-11q-11-11-11-28t11-28l76-76-76-76q-11-11-11-28t11-28q11-11 28-11t28 11l76 76 76-76q11-11 28-11t28 11q11 11 11 28t-11 28l-76 76 76 76q11 11 11 28t-11 28q-11 11-28 11t-28-11l-76-76Zm-26-369 142-142q12-12 28-11.5t28 12.5q11 12 11 28t-11 28L683-548q-12 12-28 12t-28-12l-86-86q-11-11-11-28t11-28q11-11 28-11t28 11l57 57ZM120-360h280q17 0 28.5 11.5T440-320q0 17-11.5 28.5T400-280H120q-17 0-28.5-11.5T80-320q0-17 11.5-28.5T120-360Zm0-320h280q17 0 28.5 11.5T440-640q0 17-11.5 28.5T400-600H120q-17 0-28.5-11.5T80-640q0-17 11.5-28.5T120-680Z", "search": "M378-329q-108.16 0-183.08-75Q120-479 120-585t75-181q75-75 181.5-75t181 75Q632-691 632-584.85 632-542 618-502q-14 40-42 75l242 240q9 8.56 9 21.78T818-143q-9 9-22.22 9-13.22 0-21.78-9L533-384q-30 26-69.96 40.5Q423.08-329 378-329Zm-1-60q81.25 0 138.13-57.5Q572-504 572-585t-56.87-138.5Q458.25-781 377-781q-82.08 0-139.54 57.5Q180-666 180-585t57.46 138.5Q294.92-389 377-389Z", "sprint": "M482-425 245-188q-12 12-28.5 12T188-188q-12-12-12-28.5t12-28.5l356-355H440v40q0 17-11.5 28.5T400-520q-17 0-28.5-11.5T360-560v-80q0-17 11.5-28.5T400-680h194q16 0 30.5 6t25.5 17l120 119q20 20 46.5 33.5T874-485q17 3 29.5 15.5T916-440q0 17-14 28t-31 9q-45-6-83-24t-70-49l-40-42-88 88 53 53q14 14 11.5 33.5T635-314L453-209q-14 8-30.5 4T398-223q-8-14-3.5-30.5T413-278l137-79-68-68Zm-322-15q-17 0-28.5-11.5T120-480q0-17 11.5-28.5T160-520h120q17 0 28.5 11.5T320-480q0 17-11.5 28.5T280-440H160ZM80-560q-17 0-28.5-11.5T40-600q0-17 11.5-28.5T80-640h120q17 0 28.5 11.5T240-600q0 17-11.5 28.5T200-560H80Zm699-80q-33 0-57-23.5T698-720q0-33 24-56.5t57-23.5q33 0 57 23.5t24 56.5q0 33-24 56.5T779-640Zm-619-40q-17 0-28.5-11.5T120-720q0-17 11.5-28.5T160-760h120q17 0 28.5 11.5T320-720q0 17-11.5 28.5T280-680H160Z", "timeline": "M109.91-240Q81-240 60.5-260.59 40-281.18 40-310.09t20.49-49.41q20.5-20.5 49.28-20.5 5.23 0 10.23.5t13 2.5l200-200q-2-8-2.5-13t-.5-10.23q0-28.78 20.59-49.28Q371.18-670 400.09-670t49.41 20.63q20.5 20.64 20.5 49.61 0 1.76-3 22.76l110 110q8-2 13-2.5t10-.5q5 0 10 .5t13 2.5l160-160q-2-8-2.5-13t-.5-10.23q0-28.78 20.59-49.28Q821.18-720 850.09-720t49.41 20.59q20.5 20.59 20.5 49.5t-20.49 49.41q-20.5 20.5-49.28 20.5-5.23 0-10.23-.5t-13-2.5L667-423q2 8 2.5 13t.5 10.23q0 28.78-20.59 49.28Q628.82-330 599.91-330t-49.41-20.49q-20.5-20.5-20.5-49.28 0-5.23.5-10.23t2.5-13L423-533q-8 2-13 2.5t-10.25.5q-1.75 0-22.75-3L177-333q2 8 2.5 13t.5 10.23q0 28.78-20.59 49.28Q138.82-240 109.91-240Z", "fitness_center": "M268-650 147-529q-9 9-21 9t-21-9q-8-8-8.5-20.5T104-571l36-37-35-35q-9-9-9-21t9-21l64-64-21-21q-9-9-9-21t9-21q8-8 20.5-8.5T190-813l22 21 63-63q9-9 21-9t21 9l35 35 37-36q9-8 21-8t21 9q9 9 9 21t-9 21L310-692l382 382 121-121q9-9 21-9t21 9q8 8 8.5 20.5T856-389l-36 37 35 35q9 9 9 21t-9 21l-65 65 21 21q9 9 9 21t-9 21q-9 9-21 9t-21-9l-21-21-63 63q-9 9-21 9t-21-9l-35-35-37 36q-9 8-21 8t-21-9q-9-9-9-21t9-21l121-121-382-382Z", "accessibility_new": "M423.5-743.5Q400-767 400-800t23.5-56.5Q447-880 480-880t56.5 23.5Q560-833 560-800t-23.5 56.5Q513-720 480-720t-56.5-23.5ZM360-120v-480q-49-4-99-11t-98-18q-17-4-27.5-19t-5.5-32q5-17 21-25t34-4q70 15 145.5 22t149.5 7q74 0 149.5-7T775-709q18-4 34 4t21 25q5 17-5.5 32T797-629q-48 11-98 18t-99 11v480q0 17-11.5 28.5T560-80q-17 0-28.5-11.5T520-120v-200h-80v200q0 17-11.5 28.5T400-80q-17 0-28.5-11.5T360-120Z", "animation": "M360-80q-58 0-109-22t-89-60q-38-38-60-89T80-360q0-81 42-148t110-102q20-39 49.5-68.5T350-728q33-68 101-110t149-42q58 0 109 22t89 60q38 38 60 89t22 109q0 85-42 150T728-350q-20 39-49.5 68.5T610-232q-35 68-102 110T360-80Zm0-80q33 0 63.5-10t56.5-30q-58 0-109-22t-89-60q-38-38-60-89t-22-109q-20 26-30 56.5T160-360q0 42 16 78t43 63q27 27 63 43t78 16Zm120-120q33 0 64.5-10t57.5-30q-59 0-110-22.5T403-403q-38-38-60.5-89T320-602q-20 26-30 57.5T280-480q0 42 15.5 78t43.5 63q27 28 63 43.5t78 15.5Z", "healing": "M218-104 104-218q-23-23-23-56t23-56l526-526q23-23 56-23t56 23l114 114q23 23 23 56t-23 56L330-104q-23 23-56 23t-56-23Zm290-122 226-226 122 122q23 23 23 56t-23 56L742-104q-23 23-56 23t-56-23L508-226Zm.5-145.5Q520-383 520-400t-11.5-28.5Q497-440 480-440t-28.5 11.5Q440-417 440-400t11.5 28.5Q463-360 480-360t28.5-11.5ZM400-440q17 0 28.5-11.5T440-480q0-17-11.5-28.5T400-520q-17 0-28.5 11.5T360-480q0 17 11.5 28.5T400-440Zm160 0q17 0 28.5-11.5T600-480q0-17-11.5-28.5T560-520q-17 0-28.5 11.5T520-480q0 17 11.5 28.5T560-440Zm-335-69L104-630q-23-23-23-56t23-56l114-114q23-23 56-23t56 23l122 122-227 225Zm283.5-22.5Q520-543 520-560t-11.5-28.5Q497-600 480-600t-28.5 11.5Q440-577 440-560t11.5 28.5Q463-520 480-520t28.5-11.5Z", "health_and_safety": "M420-440v60q0 17 11.5 28.5T460-340h40q17 0 28.5-11.5T540-380v-60h60q17 0 28.5-11.5T640-480v-40q0-17-11.5-28.5T600-560h-60v-60q0-17-11.5-28.5T500-660h-40q-17 0-28.5 11.5T420-620v60h-60q-17 0-28.5 11.5T320-520v40q0 17 11.5 28.5T360-440h60Zm47 355q-6-1-12-3-135-45-215-166.5T160-516v-189q0-25 14.5-45t37.5-29l240-90q14-5 28-5t28 5l240 90q23 9 37.5 29t14.5 45v189q0 140-80 261.5T505-88q-6 2-12 3t-13 1q-7 0-13-1Z", "trending_up": "M102-252q-9-9-9-21.5t9-21.5l228-227q16.93-17 41.97-17Q397-539 414-522l125 125 241-241h-97q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h167q12.75 0 21.38 8.62Q880-680.75 880-668v167q0 12-8.27 21t-20.5 9Q839-471 830-480t-9-21v-93L580-354q-16.93 17-41.97 17Q513-337 496-354L371-478 145-252q-9 9-21.5 9t-21.5-9Z", "apartment": "M200-120q-33 0-56.5-23.5T120-200v-400q0-33 23.5-56.5T200-680h80v-80q0-33 23.5-56.5T360-840h240q33 0 56.5 23.5T680-760v240h80q33 0 56.5 23.5T840-440v240q0 33-23.5 56.5T760-120H520v-160h-80v160H200Zm0-80h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 320h80v-80h-80v80Zm0-160h80v-80h-80v80Zm0-160h80v-80h-80v80Zm160 480h80v-80h-80v80Zm0-160h80v-80h-80v80Z", "local_library": "M120-274v-286q0-32 23.5-54t55.5-20q79 12 150.5 46.5T480-498q59-55 130.5-89.5T761-634q32-2 55.5 20t23.5 54v286q0 32-21 54.5T766-195q-64 10-124 33t-112 61q-11 9-23.5 13.5T480-83q-14 0-26.5-4.5T430-101q-52-38-112-61t-124-33q-32-2-53-24.5T120-274Zm247-373q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47Z", "verified": "m438-452-58-57q-11-11-27.5-11T324-508q-11 11-11 28t11 28l86 86q12 12 28 12t28-12l170-170q12-12 11.5-28T636-592q-12-12-28.5-12.5T579-593L438-452ZM326-90l-58-98-110-24q-15-3-24-15.5t-7-27.5l11-113-75-86q-10-11-10-26t10-26l75-86-11-113q-2-15 7-27.5t24-15.5l110-24 58-98q8-13 22-17.5t28 1.5l104 44 104-44q14-6 28-1.5t22 17.5l58 98 110 24q15 3 24 15.5t7 27.5l-11 113 75 86q10 11 10 26t-10 26l-75 86 11 113q2 15-7 27.5T802-212l-110 24-58 98q-8 13-22 17.5T584-74l-104-44-104 44q-14 6-28 1.5T326-90Z", "psychology": "m434-410 4 32q1 8 6.5 13t13.5 5h44q8 0 13.5-5t6.5-13l4-32q8-3 14.5-7t11.5-9l30 13q7 3 14 1t11-9l22-38q4-7 2.5-14t-7.5-12l-26-19q2-8 2-16t-2-16l26-19q6-5 7.5-12t-2.5-14l-22-38q-4-7-11-9t-14 1l-30 13q-5-5-11.5-9t-14.5-7l-4-32q-1-8-6.5-13t-13.5-5h-44q-8 0-13.5 5t-6.5 13l-4 32q-8 3-14.5 7t-11.5 9l-30-13q-7-3-14-1t-11 9l-22 38q-4 7-2.5 14t7.5 12l26 19q-2 8-2 16t2 16l-26 19q-6 5-7.5 12t2.5 14l22 38q4 7 11 9t14-1l30-13q5 5 11.5 9t14.5 7Zm3.5-67.5Q420-495 420-520t17.5-42.5Q455-580 480-580t42.5 17.5Q540-545 540-520t-17.5 42.5Q505-460 480-460t-42.5-17.5ZM280-80q-17 0-28.5-11.5T240-120v-132q-57-52-88.5-121.5T120-520q0-150 105-255t255-105q125 0 221.5 73.5T827-615l52 205q5 19-7 34.5T840-360h-80v120q0 33-23.5 56.5T680-160h-80v40q0 17-11.5 28.5T560-80H280Z", "insights": "M120-160q-33 0-56.5-23.5T40-240q0-33 23.5-56.5T120-320h10.5q4.5 0 9.5 2l182-182q-2-5-2-9.5V-520q0-33 23.5-56.5T400-600q33 0 56.5 23.5T480-520q0 2-2 20l102 102q5-2 9.5-2h21q4.5 0 9.5 2l142-142q-2-5-2-9.5V-560q0-33 23.5-56.5T840-640q33 0 56.5 23.5T920-560q0 33-23.5 56.5T840-480h-10.5q-4.5 0-9.5-2L678-340q2 5 2 9.5v10.5q0 33-23.5 56.5T600-240q-33 0-56.5-23.5T520-320v-10.5q0-4.5 2-9.5L420-442q-5 2-9.5 2H400q-2 0-20-2L198-260q2 5 2 9.5v10.5q0 33-23.5 56.5T120-160Zm40-401-25-54-54-25 54-25 25-54 25 54 54 25-54 25-25 54Zm440-39-38-82-82-38 82-38 38-82 38 82 82 38-82 38-38 82Z", "energy_savings_leaf": "m433-307 184-164q9-8 5-19t-16-13l-144-14 86-119q3-5 3.5-9.5T548-654q-4-5-10-4.5t-11 4.5L344-490q-9 8-5 19t16 13l144 14-87 119q-3 5-3 9.5t4 8.5q4 4 9.5 4t10.5-4Zm47 147q-56 0-105.5-17.5T284-227l-55 55q-6 6-13.5 9t-15.5 3q-17 0-28.5-11.5T160-200q0-8 3-15.5t9-13.5l55-55q-32-41-49.5-90.5T160-480q0-134 93-227t227-93h240q33 0 56.5 23.5T800-720v240q0 134-93 227t-227 93Z", "balance": "M120-120q-17 0-28.5-11.5T80-160q0-17 11.5-28.5T120-200h320v-447q-26-9-45-28t-28-45H240l110 258q5 11 6 22.5t-1 23.5q-9 46-49.5 71T220-320q-45 0-85.5-25T85-416q-2-12-1-23.5t6-22.5l110-258h-40q-17 0-28.5-11.5T120-760q0-17 11.5-28.5T160-800h207q12-35 43-57.5t70-22.5q39 0 70 22.5t43 57.5h207q17 0 28.5 11.5T840-760q0 17-11.5 28.5T800-720h-40l110 258q5 11 6 22.5t-1 23.5q-9 46-49.5 71T740-320q-45 0-85.5-25T605-416q-2-12-1-23.5t6-22.5l110-258H593q-9 26-28 45t-45 28v447h320q17 0 28.5 11.5T880-160q0 17-11.5 28.5T840-120H120Zm545-320h150l-75-174-75 174Zm-520 0h150l-75-174-75 174Zm335-280q17 0 28.5-11.5T520-760q0-17-11.5-28.5T480-800q-17 0-28.5 11.5T440-760q0 17 11.5 28.5T480-720Z", "layers": "M151-386q-12-8.94-11.5-23.47T152.08-433q8.3-6 18.11-6 9.81 0 17.81 6l292 227 292-227q8.32-6 18.16-6t18.09 5.97q12 8.95 12.38 23.49Q821-395 809-386L517-159q-16.5 13-36.75 13T443-159L151-386Zm292 75L181-515q-23-17.88-23-46.94T181-609l262-204q16.5-13 36.75-13T517-813l262 204q23 17.88 23 46.94T779-515L517-311q-16.5 13-36.75 13T443-311Z", "star": "M480-269 314-169q-11 7-23 6t-21-8q-9-7-14-17.5t-2-23.5l44-189-147-127q-10-9-12.5-20.5T140-571q4-11 12-18t22-9l194-17 75-178q5-12 15.5-18t21.5-6q11 0 21.5 6t15.5 18l75 178 194 17q14 2 22 9t12 18q4 11 1.5 22.5T809-528L662-401l44 189q3 13-2 23.5T690-171q-9 7-21 8t-23-6L480-269Z", "my_location": "M450-72v-45q-137-14-228-105T117-450H72q-13 0-21.5-8.5T42-480q0-13 8.5-21.5T72-510h45q14-137 105-228t228-105v-45q0-13 8.5-21.5T480-918q13 0 21.5 8.5T510-888v45q137 14 228 105t105 228h45q13 0 21.5 8.5T918-480q0 13-8.5 21.5T888-450h-45q-14 137-105 228T510-117v45q0 13-8.5 21.5T480-42q-13 0-21.5-8.5T450-72Zm244.5-193.5Q784-355 784-480t-89.5-214.5Q605-784 480-784t-214.5 89.5Q176-605 176-480t89.5 214.5Q355-176 480-176t214.5-89.5Zm-321-108Q330-417 330-480t43.5-106.5Q417-630 480-630t106.5 43.5Q630-543 630-480t-43.5 106.5Q543-330 480-330t-106.5-43.5Z", "science": "M172-120q-41.78 0-59.39-39T124-230l248-280v-270h-52q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h320q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-52v270l248 280q29 32 11.39 71T788-120H172Z", "view_module": "M681-495q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Zm-250 0q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Zm-251 0q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Zm0 295q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Zm251 0q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Zm250 0q-24 0-42-18t-18-42v-145q0-24 18-42t42-18h99q24 0 42 18t18 42v145q0 24-18 42t-42 18h-99Z", "fact_check": "M132-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h696q24 0 42 18t18 42v600q0 24-18 42t-42 18H132Zm228-160q17 0 28.5-11.5T400-320q0-17-11.5-28.5T360-360H240q-17 0-28.5 11.5T200-320q0 17 11.5 28.5T240-280h120Zm222-193-29-29q-12-12-28-11.5T497-501q-11 12-11.5 28t11.5 28l64 64q9 9 21 9t21-9l149-149q12-12 12-28t-12-28q-12-12-28.5-12T695-586L582-473Zm-222 33q17 0 28.5-11.5T400-480q0-17-11.5-28.5T360-520H240q-17 0-28.5 11.5T200-480q0 17 11.5 28.5T240-440h120Zm0-160q17 0 28.5-11.5T400-640q0-17-11.5-28.5T360-680H240q-17 0-28.5 11.5T200-640q0 17 11.5 28.5T240-600h120Z", "analytics": "M291.5-468.5Q280-457 280-440v120q0 17 11.5 28.5T320-280q17 0 28.5-11.5T360-320v-120q0-17-11.5-28.5T320-480q-17 0-28.5 11.5Zm320-200Q600-657 600-640v320q0 17 11.5 28.5T640-280q17 0 28.5-11.5T680-320v-320q0-17-11.5-28.5T640-680q-17 0-28.5 11.5Zm-160 280Q440-377 440-360v40q0 17 11.5 28.5T480-280q17 0 28.5-11.5T520-320v-40q0-17-11.5-28.5T480-400q-17 0-28.5 11.5ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm308.5-371.5Q520-503 520-520t-11.5-28.5Q497-560 480-560t-28.5 11.5Q440-537 440-520t11.5 28.5Q463-480 480-480t28.5-11.5Z", "workspace_premium": "m480-483-68 52q-6 5-12 .5t-4-11.5l26-84-70-56q-5-5-3-11.5t9-6.5h86l26-82q2-7 10-7t10 7l26 82h85q7 0 9.5 6.5T608-582l-71 56 26 84q2 7-4 11.5t-12-.5l-67-52Zm0 363L293-58q-20 7-36.5-5T240-95v-254q-38-42-59-96t-21-115q0-134 93-227t227-93q134 0 227 93t93 227q0 61-21 115t-59 96v254q0 20-16.5 32T667-58l-187-62Zm170-270q70-70 70-170t-70-170q-70-70-170-70t-170 70q-70 70-70 170t70 170q70 70 170 70t170-70Z", "monitor_weight": "M480-480q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Zm-74-106q-6-6-6-14t6-14q6-6 14-6t14 6q6 6 6 14t-6 14q-6 6-14 6t-14-6Zm60 0q-6-6-6-14t6-14q6-6 14-6t14 6q6 6 6 14t-6 14q-6 6-14 6t-14-6Zm60 0q-6-6-6-14t6-14q6-6 14-6t14 6q6 6 6 14t-6 14q-6 6-14 6t-14-6ZM200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Z", "badge": "M232-247h239v-14q0-18-9-32t-23-19q-32-11-50-14.5t-35-3.5q-19 0-40.5 4.5T265-312q-15 5-24 19t-9 32v14Zm361-67h120q11 0 18-7t7-18q0-11-7-18t-18-7H593q-11 0-18 7t-7 18q0 11 7 18t18 7Zm-200.5-65.5Q408-395 408-418t-15.5-38.5Q377-472 354-472t-38.5 15.5Q300-441 300-418t15.5 38.5Q331-364 354-364t38.5-15.5ZM593-427h120q11 0 18-7t7-18q0-11-7-18t-18-7H593q-11 0-18 7t-7 18q0 11 7 18t18 7ZM140-80q-24 0-42-18t-18-42v-480q0-24 18-42t42-18h250v-140q0-24 18-42t42-18h60q24 0 42 18t18 42v140h250q24 0 42 18t18 42v480q0 24-18 42t-42 18H140Zm310-510h60v-230h-60v230Z", "translate": "m603-202-34 97q-4 11-14 18t-22 7q-20 0-32.5-16.5T496-133l152-402q5-11 15-18t22-7h30q12 0 22 7t15 18l152 403q8 19-4 35.5T868-80q-13 0-22.5-7T831-106l-34-96H603ZM362-401 188-228q-11 11-27.5 11.5T132-228q-11-11-11-28t11-28l174-174q-35-35-63.5-80T190-640h84q20 39 40 68t48 58q33-33 68.5-92.5T484-720H80q-17 0-28.5-11.5T40-760q0-17 11.5-28.5T80-800h240v-40q0-17 11.5-28.5T360-880q17 0 28.5 11.5T400-840v40h240q17 0 28.5 11.5T680-760q0 17-11.5 28.5T640-720h-76q-21 72-63 148t-83 116l96 98-30 82-122-125Zm266 129h144l-72-204-72 204Z", "medical_services": "M140-80q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h180v-100q0-24 18-42t42-18h200q24 0 42 18t18 42v100h180q24 0 42 18t18 42v520q0 24-18 42t-42 18H140Zm240-640h200v-100H380v100Zm70 350v90q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-90h90q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5h-90v-90q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v90h-90q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5h90Z", "movie": "m140-800 58 119q8 15 22 24t31 9q32 0 49-27.5t3-56.5l-33-68h89l58 119q8 15 22 24t31 9q32 0 49-27.5t3-56.5l-33-68h89l58 119q8 15 22 24t31 9q32 0 49-27.5t3-56.5l-33-68h112q24 0 42 18t18 42v520q0 24-18 42t-42 18H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18Z", "event_note": "M180-80q-24 0-42-18t-18-42v-620q0-24 18-42t42-18h65v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q310-861.6 310-848v28h340v-28q0-13.6 9-22.8 9-9.2 23.02-9.2t23.5 9.2Q715-861.6 715-848v28h65q24 0 42 18t18 42v620q0 24-18 42t-42 18H180Zm0-60h600v-430H180v430Zm130-280q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h340q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H310Zm0 180q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h219q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H310Z", "ecg_heart": "M645-840q100 0 167.5 74T880-590q0 18-2 35.5t-7 34.5H621l-68-102q-5-8-14-13t-19-5q-13 0-23.5 8T482-612l-54 162-35-52q-5-8-14-13t-19-5H89q-5-17-7-34.5T80-589q0-103 67-177t167-74q48 0 90.5 19t75.5 53q32-34 74.5-53t90.5-19ZM480-120q-18 0-34.5-6.5T416-146L148-415q-6-6-11-12t-10-13h211l68 102q5 8 14 13t19 5q13 0 24-8t15-20l54-162 34 52q6 8 15 13t19 5h232l-10 12-10 12-269 270q-13 13-29 19.5t-34 6.5Z", "monitor_heart": "M160-160q-33 0-56.5-23.5T80-240v-160q0-17 11.5-28.5T120-440h175l69 138q5 11 15 16.5t21 5.5q11 0 21-5.5t15-16.5l124-248 44 88q5 11 15 16.5t21 5.5h200q17 0 28.5 11.5T880-400v160q0 33-23.5 56.5T800-160H160ZM80-720q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v160q0 17-11.5 28.5T840-520H665l-69-138q-5-11-15-15.5t-21-4.5q-11 0-21 4.5T524-658L400-410l-44-88q-5-11-15-16.5t-21-5.5H120q-17 0-28.5-11.5T80-560v-160Z", "sports_gymnastics": "m478-118-18-362-140-40H80q-17 0-28.5-11.5T40-560q0-17 11.5-28.5T80-600h200l250-179q13-9 28-7t26 14q11 14 9 30.5T577-714l-131 94h114l286-165q11-7 24.5-4t24.5 16q11 12 9 27.5T889-720L580-480l-18 362q-1 16-13 27t-31 11q-16 0-27.5-11T478-118ZM240-640q-33 0-56.5-23.5T160-720q0-33 23.5-56.5T240-800q33 0 56.5 23.5T320-720q0 33-23.5 56.5T240-640Z", "person_search": "M440-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM856-48 756-148q-21 12-45 20t-51 8q-75 0-127.5-52.5T480-300q0-75 52.5-127.5T660-480q75 0 127.5 52.5T840-300q0 27-8 51t-20 45l100 100q11 11 11 28t-11 28q-11 11-28 11t-28-11ZM731-229q29-29 29-71t-29-71q-29-29-71-29t-71 29q-29 29-29 71t29 71q29 29 71 29t71-29Zm-531 69q-33 0-56.5-23.5T120-240v-31q0-34 17-63t47-44q45-23 99.5-39.5T403-439q12-1 18 10t1 23q-11 25-16.5 51.5T400-301q0 26 4.5 52.5T420-198q6 14-1 26t-21 12H200Z", "settings": "M421-80q-14 0-25-9t-13-23l-15-94q-19-7-40-19t-37-25l-86 40q-14 6-28 1.5T155-226L97-330q-8-13-4.5-27t15.5-23l80-59q-2-9-2.5-20.5T185-480q0-9 .5-20.5T188-521l-80-59q-12-9-15.5-23t4.5-27l58-104q8-13 22-17.5t28 1.5l86 40q16-13 37-25t40-18l15-95q2-14 13-23t25-9h118q14 0 25 9t13 23l15 94q19 7 40.5 18.5T669-710l86-40q14-6 27.5-1.5T804-734l59 104q8 13 4.5 27.5T852-580l-80 57q2 10 2.5 21.5t.5 21.5q0 10-.5 21t-2.5 21l80 58q12 8 15.5 22.5T863-330l-58 104q-8 13-22 17.5t-28-1.5l-86-40q-16 13-36.5 25.5T592-206l-15 94q-2 14-13 23t-25 9H421Zm59-270q54 0 92-38t38-92q0-54-38-92t-92-38q-54 0-92 38t-38 92q0 54 38 92t92 38Z", "person": "M372-523q-42-42-42-108t42-108q42-42 108-42t108 42q42 42 42 108t-42 108q-42 42-108 42t-108-42ZM160-220v-34q0-38 19-65t49-41q67-30 128.5-45T480-420q62 0 123 15.5T731-360q31 14 50 41t19 65v34q0 25-17.5 42.5T740-160H220q-25 0-42.5-17.5T160-220Z", "sports_soccer": "M480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480.5q0-82.5 31.5-155t86-127Q252-817 325-848.5T480-880q83 0 155.5 31.5t127 86q54.5 54.5 86 127t31.5 155q0 82.5-31.5 155.5t-86 127.5q-54.5 54.5-127 86T480-80Zm205-493 69-24 18-64q-34-53-84-90.5T575-809l-65 43v70l175 123Zm-409 0 174-123v-70l-64-43q-63 20-113 57.5T189-661l22 64 65 24Zm-54 320 60-7 39-65-62-191-71-24-48 39q0 72 16 131.5T222-253Zm312.5 108q27.5-5 57.5-13l33-72-32-55H368l-32 55 33 72q26 8 55 13t56 5q27 0 54.5-5ZM374-345h208l61-183-163-117-166 117 60 183Zm365 92q49-57 65-116.5T820-501l-48-33-70 18-62 191 38 65 61 7Z", "3d_rotation": "M620-360H520q-8 0-14-6t-6-14v-200q0-8 6-14t14-6h100q17 0 28.5 11.5T660-560v160q0 17-11.5 28.5T620-360Zm-200 0h-90q-13 0-21.5-8.5T300-390q0-13 8.5-21.5T330-420h70v-40h-40q-8 0-14-6t-6-14q0-8 6-14t14-6h40v-40h-70q-13 0-21.5-8.5T300-570q0-13 8.5-21.5T330-600h90q17 0 28.5 11.5T460-560v160q0 17-11.5 28.5T420-360Zm140-60h40v-120h-40v120Zm251.5-31.5Q800-463 800-480q0-115-72.5-203T542-794l30 30q11 11 11 28t-11 28q-11 11-28 11t-28-11L387-837q-8-8-4.5-20t14.5-15q20-5 41-6.5t42-1.5q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 17-11.5 28.5T840-440q-17 0-28.5-11.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-17 11.5-28.5T120-520q17 0 28.5 11.5T160-480q0 115 72.5 203T418-166l-30-30q-11-11-11-28t11-28q11-11 28-11t28 11l129 129q8 8 4.5 20T563-88q-20 5-41 6.5T480-80Z", "autorenew": "M240-478q0 16 2 31.5t7 30.5q5 17-1 32.5T227-361q-16 8-31.5 1.5T175-383q-8-23-11.5-47t-3.5-48q0-134 93-228t227-94h7l-36-36q-11-11-11-28t11-28q11-11 28-11t28 11l104 104q12 12 12 28t-12 28L507-628q-11 11-28 11t-28-11q-11-11-11-28t11-28l36-36h-7q-100 0-170 70.5T240-478Zm480-4q0-16-2-31.5t-7-30.5q-5-17 1-32.5t21-22.5q16-8 31.5-1.5T785-577q8 23 11.5 47t3.5 48q0 134-93 228t-227 94h-7l36 36q11 11 11 28t-11 28q-11 11-28 11t-28-11L349-172q-12-12-12-28t12-28l104-104q11-11 28-11t28 11q11 11 11 28t-11 28l-36 36h7q100 0 170-70.5T720-482Z", "directions_run": "M535-70v-209l-108-99-36 159q-3 12-13 18.5t-22 4.5l-208-43q-11-2-18-12t-5-22q2-12 12.5-18t21.5-4l171 34 73-369-100 47v104q0 13-8.5 21.5T273-449q-13 0-21.5-8.5T243-479v-125q0-9 5-16.5t13-11.5l146-61q32-14 45.5-17.5T480-714q20 0 35.5 8.5T542-680l42 67q23 37 60 65.5t86 36.5q13 2 21.5 10.5T760-479q0 12-8.5 21t-20.5 7q-57-6-102.5-36.5T543-573l-39 158 81 75q5 5 7.5 10.5T595-318v248q0 13-8.5 21.5T565-40q-13 0-21.5-8.5T535-70Zm-46.5-705.5Q467-797 467-827t21.5-51.5Q510-900 540-900t51.5 21.5Q613-857 613-827t-21.5 51.5Q570-754 540-754t-51.5-21.5Z", "groups": "M30-240q-12.75 0-21.37-8.63Q0-257.25 0-270v-23q0-38.57 41.5-62.78Q83-380 150.38-380q12.16 0 23.39.5t22.23 2.15q-8 17.35-12 35.17-4 17.81-4 37.18v65H30Zm240 0q-12.75 0-21.37-8.63Q240-257.25 240-270v-35q0-32 17.5-58.5T307-410q32-20 76.5-30t96.5-10q53 0 97.5 10t76.5 30q32 20 49 46.5t17 58.5v35q0 12.75-8.62 21.37Q702.75-240 690-240H270Zm510 0v-65q0-19.86-3.5-37.43T765-377.27q11-1.73 22.17-2.23 11.17-.5 22.83-.5 67.5 0 108.75 23.77T960-293v23q0 12.75-8.62 21.37Q942.75-240 930-240H780ZM149.57-410q-28.57 0-49.07-20.56Q80-451.13 80-480q0-29 20.56-49.5Q121.13-550 150-550q29 0 49.5 20.5t20.5 49.93q0 28.57-20.5 49.07T149.57-410Zm660 0q-28.57 0-49.07-20.56Q740-451.13 740-480q0-29 20.56-49.5Q781.13-550 810-550q29 0 49.5 20.5t20.5 49.93q0 28.57-20.5 49.07T809.57-410ZM480-480q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-600q0 50-34.5 85T480-480Z", "forum": "M840-136q-8 0-15-3t-13-9l-92-92H320q-33 0-56.5-23.5T240-320v-40h440q33 0 56.5-23.5T760-440v-280h40q33 0 56.5 23.5T880-640v463q0 18-12 29.5T840-136ZM120-336q-16 0-28-11.5T80-377v-423q0-33 23.5-56.5T160-880h440q33 0 56.5 23.5T680-800v280q0 33-23.5 56.5T600-440H240l-92 92q-6 6-13 9t-15 3Z", "emoji_events": "M280-528v-152h-80v40q0 38 22 68.5t58 43.5Zm400 0q36-13 58-43.5t22-68.5v-40h-80v152ZM440-200v-124q-49-11-87.5-41.5T296-442q-75-9-125.5-65.5T120-640v-40q0-33 23.5-56.5T200-760h80q0-33 23.5-56.5T360-840h240q33 0 56.5 23.5T680-760h80q33 0 56.5 23.5T840-680v40q0 76-50.5 132.5T664-442q-18 46-56.5 76.5T520-324v124h120q17 0 28.5 11.5T680-160q0 17-11.5 28.5T640-120H320q-17 0-28.5-11.5T280-160q0-17 11.5-28.5T320-200h120Z", "checklist": "m221-313 142-142q12-12 28-11.5t28 12.5q11 12 11 28t-11 28L250-228q-12 12-28 12t-28-12l-86-86q-11-11-11-28t11-28q11-11 28-11t28 11l57 57Zm0-320 142-142q12-12 28-11.5t28 12.5q11 12 11 28t-11 28L250-548q-12 12-28 12t-28-12l-86-86q-11-11-11-28t11-28q11-11 28-11t28 11l57 57Zm339 353q-17 0-28.5-11.5T520-320q0-17 11.5-28.5T560-360h280q17 0 28.5 11.5T880-320q0 17-11.5 28.5T840-280H560Zm0-320q-17 0-28.5-11.5T520-640q0-17 11.5-28.5T560-680h280q17 0 28.5 11.5T880-640q0 17-11.5 28.5T840-600H560Z", "leaderboard": "M120-120q-17 0-28.5-11.5T80-160v-400q0-17 11.5-28.5T120-600h140q17 0 28.5 11.5T300-560v400q0 17-11.5 28.5T260-120H120Zm290 0q-17 0-28.5-11.5T370-160v-640q0-17 11.5-28.5T410-840h140q17 0 28.5 11.5T590-800v640q0 17-11.5 28.5T550-120H410Zm290 0q-17 0-28.5-11.5T660-160v-320q0-17 11.5-28.5T700-520h140q17 0 28.5 11.5T880-480v320q0 17-11.5 28.5T840-120H700Z", "school": "M860-313v-252L508-375q-14 8-29 7.5t-29-8.5L88-574q-8-5-11.5-11.5T73-600q0-8 3.5-14.5T88-626l362-198q7-4 14-6t15-2q8 0 15 2t14 6l396 215q8 4 12 11.5t4 15.5v269q0 13-8.5 21.5T890-283q-13 0-21.5-8.5T860-313ZM450-136 220-262q-14-8-22.5-22t-8.5-31v-174l261 143q14 8 29 8t29-8l261-143v174q0 17-8.5 31T738-262L508-136q-7 4-14 6t-15 2q-8 0-15-2t-14-6Z", "menu_book": "M512-250q50-25 98-37.5T712-300q38 0 78.5 6t69.5 16v-429q-34-17-72-25t-76-8q-54 0-104.5 16.5T512-677v427Zm-44.5 77.5Q461-174 456-178q-47-29-100-45t-108-16q-37 0-72 9t-70 22q-23 11-44.5-3T40-251v-463q0-15 7-27.5T68-761q42-20 87.5-29.5T248-800q63 0 122.5 17T482-731q51-35 109.5-52T712-800q47 0 92 9.5t87 29.5q14 7 21.5 19.5T920-714v463q0 28-22.5 42.5t-44.5.5q-34-14-69-22.5t-72-8.5q-54 0-106 16t-98 45q-5 4-11.5 5.5T482-171q-8 0-14.5-1.5ZM560-608q0-6 4-11.5t9-7.5q30-11 61.5-17t65.5-6q22 0 43 2.5t41 7.5q6 2 11 7.5t5 12.5q0 11-7.5 17t-18.5 3q-17-5-35.5-7.5T700-610q-29 0-56 5.5T591-588q-14 5-22.5-.5T560-608Zm0 220q0-6 4-12t9-8q30-11 61.5-16.5T700-430q22 0 43 2.5t41 7.5q6 2 11 7.5t5 12.5q0 11-7.5 17t-18.5 3q-17-5-35.5-7.5T700-390q-29 0-56 5t-53 16q-14 5-22.5 0t-8.5-19Zm0-110q0-6 4-11.5t9-7.5q30-11 61.5-17t65.5-6q22 0 43 2.5t41 7.5q6 2 11 7.5t5 12.5q0 11-7.5 17t-18.5 3q-17-5-35.5-7.5T700-500q-29 0-56 5.5T591-478q-14 5-22.5-.5T560-498Z", "home": "M160-180v-390q0-14.25 6.38-27 6.37-12.75 17.62-21l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.63 21 6.37 12.75 6.37 27v390q0 24.75-17.62 42.37Q764.75-120 740-120H590q-12.75 0-21.37-8.63Q560-137.25 560-150v-220q0-12.75-8.62-21.38Q542.75-400 530-400H430q-12.75 0-21.37 8.62Q400-382.75 400-370v220q0 12.75-8.62 21.37Q382.75-120 370-120H220q-24.75 0-42.37-17.63Q160-155.25 160-180Z", "open_with": "M440-234v-126q0-17 11.5-28.5T480-400q17 0 28.5 11.5T520-360v125l43-44q12-12 29-12t29 12q12 12 12 29t-12 29L508-108q-6 6-13 8.5T480-97q-8 0-15-2.5t-13-8.5L338-222q-12-12-11.5-28.5T339-279q12-12 28.5-12t28.5 12l44 45ZM235-440l44 43q12 12 12 29t-12 29q-12 12-29 12t-29-12L108-452q-6-6-8.5-13T97-480q0-8 2.5-15t8.5-13l113-113q12-12 28.5-12t28.5 12q12 12 12 28.5T278-564l-44 44h126q17 0 28.5 11.5T400-480q0 17-11.5 28.5T360-440H235Zm491 0H600q-17 0-28.5-11.5T560-480q0-17 11.5-28.5T600-520h125l-44-43q-12-12-12-29t12-29q12-12 29-12t29 12l113 113q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L738-338q-12 12-28 11.5T682-339q-12-12-12-28.5t12-28.5l44-44ZM440-726l-45 45q-12 12-28 12t-28-12q-12-12-12-28.5t12-28.5l113-114q6-6 13-8.5t15-2.5q8 0 15 2.5t13 8.5l114 114q12 12 12 28t-12 28q-12 12-28.5 12T565-682l-45-44v126q0 17-11.5 28.5T480-560q-17 0-28.5-11.5T440-600v-126Z", "radar": "M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM480-160q56 0 105.5-17.5T676-227l-57-57q-29 21-64.5 32.5T480-240q-100 0-170-70t-70-170q0-100 70-170t170-70q100 0 170 70t70 170q0 39-12 75t-33 65l57 57q32-41 50-91t18-106q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-160q22 0 42.5-5.5T561-342l-61-61q-5 2-10 2.5t-10 .5q-33 0-56.5-23.5T400-480q0-33 23.5-56.5T480-560q33 0 56.5 23.5T560-480q0 6-.5 11.5T557-458l60 60q11-18 17-38.5t6-43.5q0-66-47-113t-113-47q-66 0-113 47t-47 113q0 66 47 113t113 47Z", "skeleton": "M480-80q-45 0-78.5-9.5T326-125l-109-70q-29-18-43-46.5T160-301q0-69 48-104t104-35q29 0 56.5 9.5T418-402q5 5 10.5 8t11.5 6v-72q-51-3-95-12t-76-24q-32-15-50.5-35.5T200-579q0-20 14-37.5t39-32.5q-6-9-9.5-19.5T240-691q0-21 16.5-40.5T302-766q-2-5-2-9v-9q0-23 22.5-41.5T382-855q12-4 22.5 1.5T419-836q4 12-1.5 22.5T400-799q-14 5-23.5 9.5T362-780q5 5 22.5 11.5T440-759v-81q0-17 11.5-28.5T480-880q17 0 28.5 11.5T520-840v81q38-3 55.5-9.5T598-780q-5-4-14-8.5t-23-9.5q-12-4-18-15t-2-23q4-12 15-17.5t23-1.5q23 8 52 25t29 46l-2 18q29 15 45.5 34t16.5 41q0 12-3.5 22.5T707-649q25 15 39 32.5t14 37.5q0 27-18.5 47.5T691-496q-32 15-76 24t-95 12v72q6-3 11.5-6t10.5-8q22-19 49.5-28.5T648-440q56 0 104 35.5T800-300q0 31-14 59.5T743-194l-109 69q-42 26-75.5 35.5T480-80Zm-40-440v-60q-39-2-73.5-9T306-608q-23 10-33.5 18.5T260-577q2 11 43.5 31.5T440-520Zm-89 251q9-9 9-21t-9-21q-9-9-21-9t-21 9q-9 9-9 21t9 21q9 9 21 9t21-9Zm89-371v-59q-27-2-51-7.5T347-720q-23 9-34 17.5T300-690q1 14 36 29.5T440-640Zm80 120q95-5 136.5-25.5T700-577q-2-4-12-12.5T655-608q-26 12-60.5 19t-74.5 9v60Zm0-120q69-5 104-20.5t36-29.5q-2-3-11.5-11.5T614-720q-18 9-42 14t-52 7v59Zm131 371q9-9 9-21t-9-21q-9-9-21-9t-21 9q-9 9-9 21t9 21q9 9 21 9t21-9Z", "folder": "M140-160q-24 0-42-18.5T80-220v-520q0-23 18-41.5t42-18.5h256q12 0 23.5 5t19.5 13l42 42h339q23 0 41.5 18.5T880-680v460q0 23-18.5 41.5T820-160H140Z", "play_circle": "m418-332 202-129q11-7 11-19t-11-19L418-628q-11-8-23-1.5T383-609v258q0 14 12 20.5t23-1.5Zm62 252q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-83 31.5-156t86-127Q252-817 325-848.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 82-31.5 155T763-197.5q-54 54.5-127 86T480-80Z", "quiz": "M572-352q12-12 12-29t-12-29q-12-12-29-12t-29 12q-12 12-12 29t12 29q12 12 29 12t29-12Zm-30-114q10 0 16.5-6.5T567-489q2-14 11-27.5t28-31.5q28-27 38-46t10-45q0-46-31.5-75T540-743q-32 0-59 15t-43 42q-5 8-1 17t14 14q9 4 18 .5t15-11.5q11-16 25-23.5t31-7.5q29 0 48 17t19 43q0 19-9 33.5T566-570q-22 18-33.5 38.5T519-489q-1 9 6 16t17 7ZM260-200q-24 0-42-18t-18-42v-560q0-24 18-42t42-18h560q24 0 42 18t18 42v560q0 24-18 42t-42 18H260ZM140-80q-24 0-42-18t-18-42v-590q0-13 8.5-21.5T110-760q13 0 21.5 8.5T140-730v590h590q13 0 21.5 8.5T760-110q0 13-8.5 21.5T730-80H140Z", "construction": "M740-149 517-371l57-57 223 223q12 12 12 28t-12 28q-12 12-28.5 12T740-149Zm-593-28.5q0-16.5 12-28.5l261-261-107-107-2 2q-9 9-21 9t-21-9l-23-23v97q0 10-9.5 13.5T220-488L102-606q-7-7-3.5-16.5T112-632h98l-27-27q-9-9-9-21t9-21l110-110q17-17 37-23t44-6q21 0 36 5.5t32 18.5q5 5 5.5 11t-4.5 11l-95 95 27 27q9 9 9 21t-9 21l-3 3 104 104 122-122q-8-13-12.5-30t-4.5-36q0-53 38.5-91.5T711-841q8 0 14.5.5T737-838q6 3 7.5 9.5T741-817l-61 61q-5 5-5 11t5 11l53 53q5 5 11 5t11-5l59-59q5-5 13-4t11 8q2 6 2.5 12.5t.5 14.5q0 53-38.5 91.5T711-579q-18 0-31-2.5t-24-7.5L215-148q-12 12-28 11.5T159-149q-12-12-12-28.5Z", "square_foot": "M200-120q-33 0-56.5-23.5T120-200v-539q0-37 34.5-51t61.5 13l45 45-42 42 27 27 42-42 117 117-42 42 27 27 42-42 118 118-42 42 27 27 42-42 117 117-42 42 27 27 42-42 45 45q30 30 15 68.5T726-120H200Zm0-80h463L200-663v463Z", "tune": "M435.5-128.63Q427-137.25 427-150v-165q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v53h323q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H487v52q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM150-202q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h187q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Zm165.5-174.63Q307-385.25 307-398v-52H150q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h157v-54q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v166q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM457-450q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h353q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H457Zm144.5-173.63Q593-632.25 593-645v-165q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v52h157q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H653v53q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM150-698q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h353q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150Z", "info": "M504.5-288.63q8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm-1-314.57q9.5-9.2 9.5-22.8 0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2t23.52-9.2ZM480.27-80q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Z", "warning": "M92-120q-9 0-15.5-4T66-135q-4-7-4.5-14.5T66-165l388-670q5-8 11.5-11.5T480-850q8 0 14.5 3.5T506-835l388 670q5 8 4.5 15.5T894-135q-4 7-10.5 11t-15.5 4H92Zm413.5-125.5Q514-254 514-267t-8.5-21.5Q497-297 484-297t-21.5 8.5Q454-280 454-267t8.5 21.5Q471-237 484-237t21.5-8.5Zm0-111Q514-365 514-378v-164q0-13-8.5-21.5T484-572q-13 0-21.5 8.5T454-542v164q0 13 8.5 21.5T484-348q13 0 21.5-8.5Z", "check": "m378-332 363-363q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L399-267q-9 9-21 9t-21-9L175-449q-9-9-8.5-21.5T176-492q9-9 21.5-9t21.5 9l159 160Z", "business_center": "M451-371v-60h60v60h-60Zm-71-349h200v-100H380v100ZM140-120q-24 0-42-18t-18-42v-191h311v30q0 12.75 8.64 21.37 8.64 8.63 21.41 8.63h120.18q12.77 0 21.27-8.63 8.5-8.62 8.5-21.37v-30h309v191q0 24-18 42t-42 18H140ZM80-431v-229q0-24 18-42t42-18h180v-100q0-24 18-42t42-18h200q24 0 42 18t18 42v100h180q24 0 42 18t18 42v229H571v-30q0-12.75-8.64-21.38-8.64-8.62-21.41-8.62H420.77q-12.77 0-21.27 8.62-8.5 8.63-8.5 21.38v30H80Z", "cleaning_services": "M180-40q-24.75 0-42.37-17.63Q120-75.25 120-100v-230q0-78.85 55.57-134.42Q231.15-520 310-520h60v-340q0-24.75 17.63-42.38Q405.25-920 430-920h100q24.75 0 42.38 17.62Q590-884.75 590-860v340h60q78.85 0 134.42 55.58Q840-408.85 840-330v230q0 24.75-17.62 42.37Q804.75-40 780-40H180Zm0-60h105v-130q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v130h105v-130q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v130h105v-130q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v130h105v-230q0-54.17-37.92-92.08Q704.17-460 650-460H310q-54.17 0-92.08 37.92Q180-384.17 180-330v230Z", "change_history": "M134-160q-18 0-26.5-15.5T109-206l347-553q9-14 25-14t25 14l345 553q9 15 1 30.5T826-160H134Z", "handyman": "M753-82q-5-2-10-7L501-331q-5-5-7-10t-2-11q0-6 2-11t7-10l85-85q5-5 10-7t11-2q6 0 11 2t10 7l242 242q5 5 7 10t2 11q0 6-2 11t-7 10l-85 85q-5 5-10 7t-11 2q-6 0-11-2Zm-569.5 0q-5.5-2-10.5-7l-84-84q-5-5-7-10.5T80-195q0-6 2-11t7-10l225-225h85l38-38-175-175h-57L80-779l99-99 125 125v57l175 175 130-130-67-67 56-56H485l-18-18 128-128 18 18v113l56-56 169 169q15 15 23.5 34.5T870-600q0 20-6.5 38.5T845-528l-85-85-56 56-52-52-211 211v84L216-89q-5 5-10 7t-11 2q-6 0-11.5-2Z", "chevron_left": "m406-481 177 177q9 9 8.5 21t-9.5 21q-9 9-21.5 9t-21.5-9L341-460q-5-5-7-10t-2-11q0-6 2-11t7-10l199-199q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L406-481Z", "timer": "M390-860q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h180q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H390Zm111.5 438.37q8.5-8.62 8.5-21.37v-170q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v170q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63 12.82 0 21.32-8.63Zm-161 312.13Q275-138 226-187t-77.5-114.5Q120-367 120-441t28.5-139.5Q177-646 226-695t114.5-77.5Q406-801 480-801q67 0 125.5 22T710-717l30-30q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5l-30 30q36 40 61.5 97T840-441q0 74-28.5 139.5T734-187q-49 49-114.5 77.5T480-81q-74 0-139.5-28.5Z", "flag": "M260-429v279q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-620q0-12.75 8.63-21.38Q217.25-800 230-800h289q10.5 0 18.75 6.5T548-776l14 62h208q12.75 0 21.38 8.62Q800-696.75 800-684v310q0 12.75-8.62 21.37Q782.75-344 770-344H568q-10.5 0-18.75-6T539-367l-14-62H260Z", "stadium": "M158-723v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5Zm540 0v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5Zm-252-36v-96q0-8 7-12.5t15-.5l95 48q8 5 8 13t-8 13l-95 48q-8 4-15-.5t-7-12.5ZM345-86q-102-10-183.5-40T80-200v-360q0-25 31.5-46.5t85.5-38q54-16.5 127-26t156-9.5q83 0 156 9.5t127 26q54 16.5 85.5 38T880-560v360q0 45-82 74.5T614-86q-10 1-17-5.5t-7-16.5v-62q0-46-32-78t-78-32q-46 0-78 32t-32 78v61q0 10-7.5 17T345-86Zm135-414q97 0 172.5-14.5T800-558q-23-24-107.5-43T480-620q-128 0-212.5 19T160-558q72 29 147.5 43.5T480-500Z", "target": "M324-111.5Q251-143 197-197t-85.5-127Q80-397 80-480t31.5-156Q143-709 197-763t127-85.5Q397-880 480-880t156 31.5Q709-817 763-763t85.5 127Q880-563 880-480t-31.5 156Q817-251 763-197t-127 85.5Q563-80 480-80t-156-31.5ZM721-239q99-99 99-241t-99-241q-99-99-241-99t-241 99q-99 99-99 241t99 241q99 99 241 99t241-99Zm-411-71q-70-70-70-170t70-170q70-70 170-70t170 70q70 70 70 170t-70 170q-70 70-170 70t-170-70Zm297.5-42.5Q660-405 660-480t-52.5-127.5Q555-660 480-660t-127.5 52.5Q300-555 300-480t52.5 127.5Q405-300 480-300t127.5-52.5Zm-184-71Q400-447 400-480t23.5-56.5Q447-560 480-560t56.5 23.5Q560-513 560-480t-23.5 56.5Q513-400 480-400t-56.5-23.5Z", "newspaper": "M140-120q-24.75 0-42.37-17.63Q80-155.25 80-180v-642q0-5.25 4.5-7.13Q89-831 93-827l54 54 55-56q4.64-5 10.82-5 6.18 0 11.18 5l56 56 56-56q4.64-5 10.82-5 6.18 0 11.18 5l55 56 56-56q4.64-5 10.82-5 6.18 0 11.18 5l56 56 55-56q4.64-5 10.82-5 6.18 0 11.18 5l56 56 56-56q4.64-5 10.82-5 6.18 0 11.18 5l55 56 54-54q4-4 8.5-2.13 4.5 1.88 4.5 7.13v642q0 24.75-17.62 42.37Q844.75-120 820-120H140Zm0-60h310v-280H140v280Zm370 0h310v-110H510v110Zm0-170h310v-110H510v110ZM140-520h680v-120H140v120Z", "inventory_2": "M180-80q-24.75 0-42.37-17.63Q120-115.25 120-140v-483q-17-6-28.5-21.39T80-680v-140q0-24.75 17.63-42.38Q115.25-880 140-880h680q24.75 0 42.38 17.62Q880-844.75 880-820v140q0 20.22-11.5 35.61T840-623v483q0 24.75-17.62 42.37Q804.75-80 780-80H180Zm-40-600h680v-140H140v140Zm250 260h180q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H390q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Z", "checkroom": "M200-220h560L480-443 200-220Zm206-472q-3 8-10 13.5t-17 5.5q-13 0-21.5-8.5T349-703v-6q0-3 2-6 17-38 52-61.5t77-23.5q58 0 99 40.5t41 98.5q0 49-31 86.5T510-523v28l358 281q6 5 9 11t3 13q0 13-8.5 21.5T850-160H110q-13 0-21.5-8.5T80-190q0-7 3-13t9-11l358-281v-55q0-12 8.5-21t20.5-9q34 0 57.5-23.5T560-661q0-33-23.5-56T480-740q-24 0-44 13t-30 35Z", "schedule": "M513-492v-171q0-13-8.5-21.5T483-693q-13 0-21.5 8.5T453-663v183q0 6 2 11t6 10l144 149q9 10 22.5 9.5T650-310q9-9 9-22t-9-22L513-492ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Z", "sports_score": "M390-740h60v-60h-60v60Zm120 0v-60h60v60h-60ZM390-500v-60h60v60h-60Zm240-120v-60h60v60h-60Zm0 120v-60h60v60h-60Zm-120 0v-60h60v60h-60Zm120-240v-60h60v60h-60Zm-180 60v-60h60v60h-60ZM278.5-168.63Q270-177.25 270-190v-580q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.42 8.62 8.59 8.63 8.59 21.38v30H390v60h-60v60h60v60h-60v370q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63ZM570-560v-60h60v60h-60Zm-120 0v-60h60v60h-60Zm-60-60v-60h60v60h-60Zm120 0v-60h60v60h-60Zm60-60v-60h60v60h-60Z", "lightbulb": "M422.5-103.5Q399-127 399-161h162q0 34-23.5 57.5T480-80q-34 0-57.5-23.5ZM348-223q-13 0-21.5-8.5T318-253q0-13 8.5-21.5T348-283h264q13 0 21.5 8.5T642-253q0 13-8.5 21.5T612-223H348Zm-25-121q-66-43-104.5-107.5T180-597q0-122 89-211t211-89q122 0 211 89t89 211q0 81-38 145.5T637-344H323Z"};
 function mi(n, s, c) { var d = MI[n] || MI.info; return '<svg class="mi" width="' + (s || 24) + '" height="' + (s || 24) + '" viewBox="0 -960 960 960" fill="' + (c || "currentColor") + '" aria-hidden="true"><path d="' + d + '"/></svg>'; }
 window.MDM_MI = mi;
 window.MDM_LIB = { drill: libDrill, all: libDrillsAll, toast: toast, empty: emptyBox, back: backLabel, state: state };
 function nextDrill(id) {
 var P = window.MIDMAR_PATHS || {}, out = null, DM = drillDoneMap();
 Object.keys(P).forEach(function (c) {
 var o = P[c].order || [], i = o.indexOf(id);
 if (i < 0 || out) return;
 for (var k = 1; k < o.length; k++) {
 var n = o[(i + k) % o.length];
 if (!DM[n] && (LIB.drillIndex || []).some(function (x) { return x.id === n; })) { out = n; return; }
 }
 });
 return out;
 }
 function exSec(cls, title, icon, inner) { return '<div class="xsec ' + cls + '"><div class="xhead">' + mi(icon, 22) + '<h2>' + title + '</h2></div><div class="xbody">' + inner + '</div></div>'; }
 window.MDM_SEC = exSec;
 function eqIcon(t) {
 t = String(t);
 if (/كور/.test(t)) return "sports_soccer";
 if (/قمع|أقماع|اقماع|شاخص/.test(t)) return "change_history";
 if (/شار|سترة|ستر|بيب/.test(t)) return "checkroom";
 if (/مرمى|هدف|جول/.test(t)) return "sports_score";
 return "inventory_2";
 }
 function exSections(e, shownK, SKIP, pitchHtml, mmHtml) {
 var used = {}, h = "";
 function L(x) { return lat(x).replace(/\s+([0-9]+[.،؟!:]?)(?=\s|$)/g, '\u00A0$1'); }
 function list(v) { return Array.isArray(v) ? v : (v ? [v] : []); }
 var sec = exSec;
 ["id", "name_en", "phase", "source_tag"].forEach(function (k) { used[k] = 1; });
 var T4 = (window.MDM_T4 && window.MDM_T4(e.id)) || "رئيسي";
 if (pitchHtml === "auto") pitchHtml = pitchDiagram(e, T4);
 var BAD = /تحديد|غير محدد|مش محدد|محتاج|المصدر مش|استكمال/;
 function okv(v) { if (v === undefined || v === null) return false; var t = String(v).trim(); return !!t && !/^[—–\-]+$/.test(t) && !BAD.test(t); }
 function cell(lab, val, tag) { return '<div class="xc"><span>' + lab + '</span><b>' + val + (tag ? '<em class="est">تقديري</em>' : '') + '</b></div>'; }
 function est(lab, v, guess) {
 var val = list(v).join("، ");
 if (val && !BAD.test(val)) return cell(lab, L(val));
 return cell(lab, L(guess), 1);
 }
 var G = { "إحماء": ["منخفضة", "١٠ دقائق"], "رئيسي": ["متوسطة إلى عالية", "١٥ دقيقة"], "موقف لعب": ["متوسطة", "٢٠ دقيقة"], "ألعاب مصغرة": ["عالية", "١٥ دقيقة"] }[T4] || ["متوسطة", "١٥ دقيقة"];
 var LV = { "التأسيس": "مبتدئ", "البراعم": "متوسط", "تطوير الشباب": "متقدم" }[e.phase] || "";
 var age = displayAge(e) || e.phase;
 var short = function (t) { return L(String(t || "").split("—")[0].split("(")[0].trim()); };
 ["age", "players", "duration", "intensity"].forEach(function (k) { used[k] = 1; });
 h += '<div class="xstrip" id="xstrip">' + (age ? cell("السن", L(age)) : "") + (e.players ? cell("اللاعبون", short(e.players)) : "") + est("المدة", e.duration ? short(e.duration) : "", G[1]) + (LV ? cell("الصعوبة", LV) : "") + (e.area ? cell("المساحة", short(e.area)) : "") + '</div>';
 if (okv(e.goal)) { used.goal = 1; h += sec("goal", "الهدف", "my_location", '<ul class="xlist">' + list(e.goal).map(function (g) { return '<li>' + L(g) + '</li>'; }).join("") + '</ul>'); }
 var setup = "";
 if (okv(e.area)) setup += '<div class="xk">' + mi("square_foot", 20) + '<b>المساحة</b></div><div class="xpill block">' + L(e.area) + '</div>';
 try { var _shp = shapeWH(e); if (_shp && _shp.w && _shp.h) setup += '<div class="xk">' + mi("square_foot", 20) + '<b>المقاس</b></div><div class="xpill block">' + cntNum(_shp.w) + ' في ' + cntNum(_shp.h) + ' ' + (_shp.unit || 'ياردة') + (_shp.est ? '<em class="est">تقديري</em>' : '') + '</div>'; } catch (err) {}
 if (okv(e.players)) setup += '<div class="xk">' + mi("groups", 20) + '<b>اللاعبون والتوزيع</b></div><div class="xpill block">' + L(e.players) + '</div>';
 if (okv(e.duration)) setup += '<div class="xk">' + mi("timer", 20) + '<b>الوقت</b></div><div class="xpill block">' + L(e.duration) + '</div>';
 var _inten = okv(e.intensity) ? L(e.intensity) : L(G[0]) + '<em class="est">تقديري</em>';
 setup += '<div class="xk">' + mi("speed", 20) + '<b>الشدة</b></div><div class="xpill block">' + _inten + '</div>';
 if (okv(e.equipment)) setup += '<div class="xk">' + mi("handyman", 20) + '<b>الأدوات</b></div><div class="xchips">' + list(e.equipment).map(function (g) { return '<span class="xpill">' + mi(eqIcon(g), 20) + '<span>' + L(g) + '</span></span>'; }).join("") + '</div>';
 if (pitchHtml) setup += '<div class="xk">' + mi("stadium", 20) + '<b>رسم تخطيطي للمساحة</b></div><div class="xpitch">' + pitchHtml + '</div>';
 used.area = 1; used.equipment = 1;
 if (setup) h += sec("setup", "الإعداد", "tune", setup);
 if (okv(e.steps)) { used.steps = 1; h += sec("steps", "التنفيذ", "directions_run", '<ol class="xsteps">' + list(e.steps).map(function (g, i) { return '<li><span class="xn">' + (i + 1) + '</span><span class="xt">' + L(g) + '</span></li>'; }).join("") + '</ol>'); }
 if (e.progression || e.regression) {
 used.progression = 1; used.regression = 1;
 var lv = [];
 if (e.regression) lv.push(["أسهل", "تبسيط", L(e.regression)]);
 lv.push(["الأساسي", "زي ما اتشرح في التنفيذ", ""]);
 if (e.progression) lv.push(["أصعب", "تصعيب", L(e.progression)]);
 h += sec("dev", "التطويرات", "trending_up", lv.map(function (x, i) {
 return '<div class="xlv"><span class="xn">' + (i + 1) + '</span><div><div class="xlvh">المستوى ' + (i + 1) + ' · ' + x[0] + '</div>' + (x[2] ? '<p>' + x[2] + '</p>' : '<p class="m">' + x[1] + '</p>') + '</div></div>';
 }).join(""));
 }
 used.coaching_points = 1; used.source = 1;
 var rest = [];
 ((LIB.schema.drill || {}).fields || []).forEach(function (f) {
 if (SKIP[f.key] || used[f.key]) return;
 if (e[f.key] === undefined) return;
 rest.push(fieldRow(f, f.key === "age" ? displayAge(e) : e[f.key]));
 });
 Object.keys(e).forEach(function (k) {
 if (SKIP[k] || used[k]) return;
 if (((LIB.schema.drill || {}).fields || []).some(function (f) { return f.key === k; })) return;
 rest.push(fieldRow({ key: k, ar: labelFor(k), type: "" }, e[k]));
 });
 h += '<div class="xerrs-slot"></div>';
 if (e.coaching_points) { h += sec("tips", "نقاط المدرب", "lightbulb", '<ul class="xlist">' + String(e.coaching_points).split(/\s*[·•]\s*/).filter(Boolean).map(function (g) { return '<li>' + L(g) + '</li>'; }).join("") + '</ul>'); }
 if (e.source) h += sec("src", "المصدر", "menu_book", fieldRow({ key: "source", ar: "المصدر", type: "source" }, e.source));
 if (mmHtml) h += sec("mm", "الخريطة الذهنية", "layers", '<div style="margin:-6px">' + mmHtml + '</div>');
 var Q = {
 "إحماء": ["جسمك سخن وجاهز للتمرين الأساسي؟", "نفّذت كل الحركات بالترتيب؟", "اللاعبين كانوا منتبهين ومركزين؟"],
 "رئيسي": ["اللاعبين فهموا الهدف من أول مرة؟", "الأخطاء الشائعة قلّت بعد التصحيح؟", "الإعداد والمساحة كانوا مناسبين؟"],
 "موقف لعب": ["اللاعبين اتخذوا قرارات صح تحت الضغط؟", "المساحة والأعداد خلّت الموقف واقعي؟", "وقفت اللعب وصحّحت في اللحظة المناسبة؟"],
 "ألعاب مصغرة": ["اللاعبين لعبوا بحماس وكثافة؟", "القواعد كانت واضحة من غير شرح كتير؟", "كل اللاعبين لمسوا الكورة كفاية؟"]
 }[T4] || [];
 var ev = state.selfEval[e.id] || [], yes = ev.filter(function (x) { return x === 1; }).length, all = ev.filter(function (x) { return x === 1 || x === 0; }).length;
 var qh = Q.map(function (q, i) {
 return '<div class="xq"><div>' + q + '</div><div class="xyn"><button class="' + (ev[i] === 1 ? "on" : "") + '" onclick="MDM.rate(\'' + e.id + '\',' + i + ',1)">نعم</button><button class="' + (ev[i] === 0 ? "on" : "") + '" onclick="MDM.rate(\'' + e.id + '\',' + i + ',0)">لا</button></div></div>';
 }).join("");
 if (all === Q.length && Q.length) qh += '<div class="xverd">' + (yes === 3 ? "تمرين ناجح، كمّل بنفس الشكل. " : yes === 2 ? "كويس. راجع النقطة اللي اتجاوبت بـ«لا»." : "محتاج تعديل: جرّب التبسيط أو غيّر الإعداد. ") + '</div>';
 if (Q.length) h += sec("rate", "قيّم نفسك بعد التمرين", "fact_check", qh);
 if (rest.length) h += '<div class="xsec rest"><div class="xbody">' + rest.join("") + '</div></div>';
 var isDone = drillIsDone(e.id), nx = nextDrill(e.id), nxName = "";
 if (nx) { var ni = (LIB.drillIndex || []).filter(function (x) { return x.id === nx; })[0]; nxName = ni ? (ni.name_ar || ni.name || nx) : nx; }
 h += isDone ? '<button class="btn donebtn locked" disabled>خلصت الدرس</button>' : '<button class="btn donebtn" onclick="MDM.finishDrill(\'' + e.id + '\')">خلصت الدرس</button>';
 if (nx) h += '<div class="xnext" onclick="MDM.openExercise(\'' + nx + '\')"><span>الخطوة اللي بعدها</span><div>' + nxName + '</div></div>';
 return h;
 }

 /* ===== صفحة التمرين — أربع تابات (هوية الشيت) ===== */
function xdNoSrc(t) {
  var v = String(t == null ? "" : t).trim();
  return v.replace(/^(?:من\s+(?:الكتاب|المصدر|المرجع|الدليل|البنك|بنك\s+التمارين))\s*[:\uFF1A\-\u2013\u2014]\s*/, "").trim();
}
function xdSplit(t) {
  var s = String(t == null ? "" : t).trim(), ti = s, rest = "";
  var w = s.split(/\s+/), h6 = w.slice(0, 6).join(" "), h8 = w.slice(0, 8).join(" ");
  var i = -1, m, rx = /[،.؛:\u00b7]/g;
  while ((m = rx.exec(s))) {
    if (s.charAt(m.index) === "\u00b7") {
      var a = s.slice(0, m.index).trim().split(/\s+/).pop() || "";
      var b = s.slice(m.index + 1).trim().split(/\s+/)[0] || "";
      if (/^[\u0660-\u0669\d]+$/.test(a) && /^[\u0660-\u0669\d]+$/.test(b)) continue;
    }
    i = m.index; break;
  }
  if (i > 0 && i < h8.length) { ti = s.slice(0, i).trim(); rest = s.slice(i + 1).trim(); }
  else if (w.length > 6) { ti = h6; rest = w.slice(6).join(" "); }
  if (ti.length > 70) { var w2 = ti.split(/\s+/); ti = w2.slice(0, 6).join(" "); rest = (w2.slice(6).join(" ") + " " + rest).trim(); }
  return [ti, rest];
}
function xdHas(v) { return v !== undefined && v !== null && String(v).trim() !== "" && !(Object.prototype.toString.call(v) === "[object Array]" && !v.length); }
function xdSvg(n, sz, cls) {
  var P = {
    doc: '<rect x="4.5" y="3.5" width="15" height="17" rx="3"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
    heart: '<path d="M12 20.2s-7.4-4.6-7.4-9.4A4.2 4.2 0 0 1 12 8.2a4.2 4.2 0 0 1 7.4 2.6c0 4.8-7.4 9.4-7.4 9.4z"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    minus: '<path d="M5.5 12h13"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    down: '<path d="M3.5 7.5l6 6 3.5-3.5 7.5 7.5"/><path d="M20.5 17.5h-4.5M20.5 17.5v-4.5"/>'
  };
  return '<svg width="' + (sz || 18) + '" height="' + (sz || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true">' + (P[n] || "") + '</svg>';
}
/* دالة واحدة للفواصل: أي شرطة في عنوان أو كابشن تتحول لنقطة وسط — مش تمرين تمرين */
/* القايمة البيضاء لحقول التمرين اللي مسموح تظهر للمدرب — أي مفتاح مش هنا مايتعرضش */
var XD_REST_ALLOW = [];
var XD_REST_LABELS = {};
var MDM_DASH = /[\u002D\u2010-\u2015\u2212\u2E3A\u2E3B\uFE58\uFE63\uFF0D]/g;
function mdmSep(v) {
 var s = String(v == null ? "" : v);
 /* علامة الناقص (−) علامة حساب مش فاصل: بتتحمي وترجع «−» زي ما هي */
 var __minus = 0;
 s = s.replace(/\u2212/g, function () { __minus++; return "\u0002"; });
 /* التشكيلات (١-٢-١ · ٤-٣-٣) مش مدى: بنحميها قبل قواعد المدى ونرجّعها في الآخر */
 var __forms = [];
 s = s.replace(/[\u0660-\u0669]+(?:-[\u0660-\u0669]+){2,3}/g, function (m) {
  if (!/^[\u0660-\u0669](?:-[\u0660-\u0669]){2,3}$/.test(m)) return m;
  __forms.push(m); return "\u0001" + (__forms.length - 1) + "\u0001";
 });
 /* مدى بين رقمين عربيين: بيتكتب «إلى» — مفيش شرطة ولا نقطة بين رقمين */
 s = s.replace(/([\u0660-\u0669]+)\s*[\u002D\u2010-\u2015\u2212]\s*([\u0660-\u0669]+)/g, function (m, a, b) {
  if (/^[\u0660-\u0669]{4}$/.test(a) && /^\u0660[\u0660-\u0669]{0,1}$/.test(b)) return m;
  if (/^(\u0661\u0669|\u0662\u0660)[\u0660-\u0669]{2}$/.test(a) && b.length <= 3) return m; /* سنة · رقم: مش مدى */
  return a + " إلى " + b;
 });
 s = s.replace(/([\u0660-\u0669])\s*إلى\s*([\u0660-\u0669]+)\s*سنين/g, "$1 إلى $2 سنة");
 /* أشكال المدى التانية: فاصلة، و«من ٥ لـ٨»، و«بين ٥ و٨» */
 s = s.replace(/([\u0660-\u0669]+)\s*[,\u060C]\s*([\u0660-\u0669]+)(?![\s]*[,\u060C]\s*[\u0660-\u0669])/g, function (m, a, b) {
  if (/^(\u0661\u0669|\u0662\u0660)[\u0660-\u0669]{2}$/.test(a) && b.length <= 3) return m; /* سنة، رقم: مش مدى */
  return a + " إلى " + b;
 });
 s = s.replace(/من\s+([\u0660-\u0669]+)\s*لـ?\s*([\u0660-\u0669]+)/g, "$1 إلى $2");
 s = s.replace(/بين\s+([\u0660-\u0669]+)\s*و\s*([\u0660-\u0669]+)/g, "$1 إلى $2");
 /* فاصل القايمة لازم فاصلة عربية */
 s = s.replace(/([\u0660-\u0669])\s*,\s*(?=[\u0660-\u0669])/g, "$1\u060C ");
 s = s.replace(/[\s\u00A0\u200e\u200f]*[\u2010-\u2015\u2212\u2E3A\u2E3B\uFE58\uFE63\uFF0D][\s\u00A0\u200e\u200f]*/g, " \u00B7 ").replace(/\s{2,}/g, " ").trim();
 s = s.replace(/\u0001(\d+)\u0001/g, function (_m, i) { return __forms[+i] || _m; });
 if (__minus) s = s.replace(/\u0002/g, " \u2212 ").replace(/\s{2,}/g, " ").trim();
 return s;
}
function mdmNumRows(v) {
 /* صف أرقام: أي «·» وأجزاؤه كلها فيها رقم، الفاصل بيتحول فاصلة عربية — «٥٨٨ تمرين · ٣٥ وحدة» */
 var s = String(v == null ? "" : v);
 if (s.indexOf("\u00B7") < 0) return s;
 var parts = s.split(/\s*\u00B7\s*/);
 if (parts.length < 2) return s;
 for (var i = 0; i < parts.length; i++) if (!/[0-9\u0660-\u0669]/.test(parts[i])) return s;
 return parts.join("\u060C ");
}
window.mdmNumRows = mdmNumRows;
var __mdmDashKey = "";
function mdmDashPass() {
 /* نفس الشجرة بنفس الحجم = المرور اتعمل خلاص (كان بيتكرر ٥ مرات في الفتحة) */
 try {
   var _r0 = document.getElementById("app") || document.body;
   if (_r0) {
     var _k0 = (state.route && state.route.n ? state.route.n : "") + "|" + (state.route && state.route.id ? state.route.id : "") + "|" + _r0.getElementsByTagName("*").length + "|" + (_r0.textContent || "").length;
     if (_k0 === __mdmDashKey) return;
     __mdmDashKey = _k0;
   }
 } catch (e0) {}
 /* المرور على عُقد النص نفسها — مش على العناصر — عشان أي شرطة مولّدة وقت الرسم تتصلح */
 var root = document.getElementById("app") || document.body;
 if (!root || !document.createTreeWalker) return;
 var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
 var n, seen = [];
 /* مجموعة العناصر المستثناة مرة واحدة، وذاكرة للأب — بدل closest لكل عقدة نص */
 var _skipSet = new Set();
 try { root.querySelectorAll('[dir="ltr"],.xd-snip').forEach(function (el) { _skipSet.add(el); }); } catch (e) {}
 var _pMemo = new Map();
 function _pSkip(p) {
  if (_pMemo.has(p)) return _pMemo.get(p);
  var hit = false, cur = p, guard = 0;
  while (cur && guard++ < 200) {
   if (_skipSet.has(cur)) { hit = true; break; }
   if (cur === root) break;
   cur = cur.parentNode;
  }
  _pMemo.set(p, hit);
  return hit;
 }
 while ((n = w.nextNode())) {
  var p = n.parentNode;
  if (!p || !p.nodeName) continue;
  var tag = p.nodeName.toUpperCase();
  if (tag === "SCRIPT" || tag === "STYLE") continue;
  if (_pSkip(p)) continue;
  var t = n.nodeValue;
  if (!t) continue;
  MDM_DASH.lastIndex = 0;
  if (!MDM_DASH.test(t) && !/[٠-٩]\s*[·,،]\s*[٠-٩]/.test(t) && !/من\s+[٠-٩]+\s*لـ?\s*[٠-٩]+/.test(t) && !/بين\s+[٠-٩]+\s*و\s*[٠-٩]+/.test(t) && !/[٠-٩]\s*,\s*[٠-٩]/.test(t)) continue;
  var nt = mdmSep(t);
  if (nt && nt !== t) seen.push(n, nt);
 }
 for (var i = 0; i < seen.length; i += 2) seen[i].nodeValue = seen[i + 1];
 /* صف أرقام قصير: «·» بتبقى «،» — لو أي جزء فيه رقم ومفيش جزء طويل (جملة) */
 function sideText(node, dir) {
  var n = node;
  for (var k = 0; k < 40; k++) {
   n = dir < 0 ? n.previousSibling : n.nextSibling;
   if (!n) return "";
   var st = n.nodeType === 3 ? n.nodeValue : (n.textContent || "");
   if (st && st.trim()) return st.trim();
  }
  return "";
 }
 function wc(x) { return String(x).replace(/\s+/g, " ").trim() ? String(x).replace(/\s+/g, " ").trim().split(" ").length : 0; }
 var w2 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n2;
 while ((n2 = w2.nextNode())) {
  if (!n2.nodeValue || n2.nodeValue.indexOf("\u00B7") < 0) continue;
  var p2 = n2.parentNode;
  if (p2 && p2.closest && (p2.closest("[dir=\"ltr\"]") || p2.closest(".xd-snip"))) continue;
  var segs = n2.nodeValue.split("\u00B7"), k2, any = false, long = false;
  for (k2 = 0; k2 < segs.length; k2++) {
   var g = segs[k2].trim() || (k2 === 0 ? sideText(n2, -1) : (k2 === segs.length - 1 ? sideText(n2, 1) : ""));
   if (/[0-9\u0660-\u0669]/.test(g)) any = true;
   if (wc(segs[k2]) > 12) long = true;
  }
  if (!any || long) continue;
  var lead = (n2.nodeValue.match(/^\s*/) || [""])[0], trail = (n2.nodeValue.match(/\s*$/) || [""])[0];
  var out2 = segs.map(function (x) { return x.trim(); }).join("\u060C ");
  if (/^[\u060C\u061B]/.test(out2)) lead = "";   /* فاصلة عربية مالهاش مسافة قبلها */
  n2.nodeValue = lead + out2 + trail;
 }
}
window.mdmSep = mdmSep; window.mdmDashPass = mdmDashPass;
var __mdmDashObs = false;
function mdmDashSoon() {
 if (!__mdmDashObs && window.MutationObserver) {
 try {
 var host = document.getElementById("app");
 if (host) {
 __mdmDashObs = true;
 var t0 = 0;
 new MutationObserver(function () {
 clearTimeout(t0);
 t0 = setTimeout(function () { try { mdmDashPass(); } catch (e) {} }, 60);
 }).observe(host, { childList: true, subtree: true });
 }
 } catch (e) {}
 }
 mdmDashPass();
 setTimeout(function () { try { mdmDashPass(); } catch (e) {} }, 120);
 setTimeout(function () { try { mdmDashPass(); } catch (e) {} }, 420);
}
function xdTidyTabs() {
 var map = [["err", "xd-p-err"], ["dev", "xd-p-dev"]];
 var hidden = [];
 map.forEach(function (m) {
 var panel = document.getElementById(m[1]);
 if (!panel) return;
 var secs = panel.querySelectorAll(".xd-sect");
 for (var i = 0; i < secs.length; i++) secs[i].style.display = "none";
 var clone = panel.cloneNode(true);
 var cs = clone.querySelectorAll(".xd-sect");
 for (var j = 0; j < cs.length; j++) cs[j].parentNode.removeChild(cs[j]);
 var txt = String(clone.textContent || "").replace(/\s+/g, "");
 var btn = document.querySelector('.xd-tab[data-p="' + m[0] + '"]');
 if (!txt) {
 panel.setAttribute("hidden", "hidden");
 if (btn) { btn.style.display = "none"; hidden.push(m[0]); }
 } else if (btn) { btn.style.display = ""; }
 });
 var on = document.querySelector(".xd-tab.on");
 if (on && hidden.indexOf(on.getAttribute("data-p")) >= 0) {
 var first = document.querySelector(".xd-tab");
 if (first) first.click();
 }
}
function xdTabs(p) {
  var T = [["det", "التفاصيل", "doc"], ["exe", "التنفيذ", "run"], ["err", "الأخطاء", "warn"], ["dev", "التطور", "trend"]];
  return '<div class="xd-tabs">' + T.map(function (t) {
    return '<button class="xd-tab' + (t[0] === p ? " on" : "") + '" data-p="' + t[0] + '" onclick="MDM.xdTab(\'' + t[0] + '\')">' +
      '<span class="xd-ti">' + (t[2] === "run" ? mi("directions_run", 20) : t[2] === "warn" ? mi("warning", 20) : t[2] === "trend" ? ti("chart", 20) : xdSvg("doc", 20)) + '</span><span class="xd-tl">' + t[1] + '</span></button>';
  }).join("") + '</div>';
}
function xdFact(lab, val, ic) {
  if (!xdHas(val)) return "";
  var v = fmtScalar(val);
  return '<div class="xd-fr"><span class="xd-fi">' + mi(ic, 18) + '</span><span class="xd-fk">' + lab + '</span><span class="xd-fv">' + v + '</span></div>';
}
function xdErrs(e) {
  var P = (e.errPairs || []).filter(function (p) { return p && p[0] && p[1]; });
  var h = "";
  if (!P.length) {
    if (xdHas(e.err)) h += '<div class="xd-card"><div class="xd-et">' + fmtScalar(e.err) + '</div></div>';
    return h;
  }
  P.forEach(function (p) {
    h += '<div class="xd-card xd-err">' +
      '<div class="xd-err-h"><span class="xd-x">' + xdSvg("x", 14) + '</span><b>' + fmtScalar(p[0]) + '</b></div>' +
      '<div class="xd-ok"><span class="xd-ok-h"><span class="xd-chk">' + mi("check", 16) + '</span>التصحيح</span>' +
      '<div class="xd-ok-t">' + fmtScalar(p[1]) + '</div></div>' +
      '</div>';
  });
  return h;
}
function xdRate(e) {
  var T4 = (window.MDM_T4 && window.MDM_T4(e.id)) || "رئيسي";
  var Q = {
    "إحماء": ["جسمك سخن وجاهز للتمرين الأساسي؟", "نفّذت كل الحركات بالترتيب؟", "اللاعبين كانوا منتبهين ومركزين؟"],
    "رئيسي": ["اللاعبين فهموا الهدف من أول مرة؟", "الأخطاء الشائعة قلّت بعد التصحيح؟", "الإعداد والمساحة كانوا مناسبين؟"],
    "موقف لعب": ["اللاعبين اتخذوا قرارات صح تحت الضغط؟", "المساحة والأعداد خلّت الموقف واقعي؟", "وقفت اللعب وصحّحت في اللحظة المناسبة؟"],
    "ألعاب مصغرة": ["اللاعبين لعبوا بحماس وكثافة؟", "القواعد كانت واضحة من غير شرح كتير؟", "كل اللاعبين لمسوا الكورة كفاية؟"]
  }[T4] || [];
  if (!Q.length) return "";
  var ev = state.selfEval[e.id] || [], yes = ev.filter(function (x) { return x === 1; }).length, all = ev.filter(function (x) { return x === 1 || x === 0; }).length;
  var qh = Q.map(function (q, i) {
    return '<div class="xd-q"><div class="xd-qt">' + q + '</div><div class="xd-yn">' +
      '<button class="' + (ev[i] === 1 ? "on" : "") + '" onclick="MDM.rate(\'' + e.id + '\',' + i + ',1)">نعم</button>' +
      '<button class="' + (ev[i] === 0 ? "on" : "") + '" onclick="MDM.rate(\'' + e.id + '\',' + i + ',0)">لا</button></div></div>';
  }).join("");
  if (all === Q.length) qh += '<div class="xd-verd">' + (yes === 3 ? "تمرين ناجح، كمّل بنفس الشكل. " : yes === 2 ? "كويس. راجع النقطة اللي اتجاوبت بـ«لا»." : "محتاج تعديل: جرّب التبسيط أو غيّر الإعداد. ") + '</div>';
  return '<div class="xd-sect">قيّم نفسك بعد التمرين</div><div class="xd-card">' + qh + '</div>';
}


/* ===== الأقسام العلمية — الشكل الجديد (بيقرأ نفس بيانات الأقسام) ===== */
function sciAll() {
  try { srMergeSoora(); } catch (e) {} return window.MDM_SCI || {}; }
function sciGet(id) { return sciAll()[id] || null; }
function sciCounts(sec) {
  var u = (sec.modules || []).length, l = 0;
  (sec.modules || []).forEach(function (m) { l += (m.lessons || []).length; });
  return { units: u, lessons: l };
}
function m2tBlurb() {
  var d = window.MDM_M2T_DATA || {}, ps = d.problems || [];
  if (!ps.length) return "اربط مشكلة شفتها في الماتش بحصة بكرة";
  var per = (ps[0].drills || []).length;
  return cntNum(ps.length) + " مشاكل بتتشاف في ماتش البراعم" + (per ? " · " + cntNum(per) + " تمارين لكل واحدة" : "") + " وحصة بكرة";
}
function sciTotals() {
  var S = sciAll(), out = { units: 0, lessons: 0 };
  Object.keys(S).forEach(function (k) {
    var c = sciCounts(S[k]);
    out.units += c.units; out.lessons += c.lessons;
  });
  return out;
}
function sciShell(title, body, sub) {
  var h = '<div class="xd">';
  h += '<div class="xd-hd"><button class="xd-back" onclick="MDM.back()">' + ti('back', 22) + '</button>' +
    '<div class="xd-hd-t">' + title + '</div><span class="xd-hd-b"></span></div>';
  if (sub) h += sub;
  return h + body + '</div>';
}
var SCI_IC = { prin: 'layers', setpiece: 'flag', build: 'layers', phys: 'pulse', biomech: 'axis', injury: 'bandage', strength: 'dumbbell', nutrition: 'apple', anatomy: 'body' };

/* ===== ٣ أسئلة النهارده: مراجعة متباعدة على الجهاز ===== */
var SR_N = 3;                        /* عدد الأسئلة اليومية — الرقم الوحيد */
var SR_GAP_FIRST = 3, SR_GAP_OK = 10, SR_GAP_BAD = 2;
var SR_KEY = "mdm_srq", SR_READ = "mdm_srread";
function srDay(d) { var x = d ? new Date(d) : new Date(); return x.getFullYear() + "-" + ("0" + (x.getMonth() + 1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
function srShift(day, n) { var p = String(day).split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return srDay(d); }
function srDaysTo(day) { var p = String(day).split("-"), t = srDay().split("-"); return Math.round((new Date(+t[0], +t[1] - 1, +t[2]) - new Date(+p[0], +p[1] - 1, +p[2])) / 86400000); }
function srLoad(k) { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } }
function srSave(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} }
function srReadKey(sid, lid) { return sid + "/" + idnorm(lid); }
function srQKey(sid, lid, qi) { return srReadKey(sid, lid) + "/" + qi; }
function srMarkRead(sid, lid) {
  var r = srLoad(SR_READ), k = srReadKey(sid, lid);
  if (!r[k]) { r[k] = srDay(); srSave(SR_READ, r); }
}
function srPool() {
  var st = srLoad(SR_KEY), rd = srLoad(SR_READ), out = [];
  Object.keys(window.MDM_SCI || {}).forEach(function (sid) {
    var sec = window.MDM_SCI[sid];
    (sec.modules || []).forEach(function (m) {
      (m.lessons || []).forEach(function (l) {
        if (!l.q || !l.q.length) return;
        var rk = srReadKey(sid, l.id), rday = rd[rk];
        l.q.forEach(function (q, i) {
          var s = st[srQKey(sid, l.id, i)], due = "";
          if (s && s.due) due = s.due;
          else if (rday) due = srShift(rday, SR_GAP_FIRST);
          if (!due) return;
          if (srDaysTo(due) >= 0) out.push({ sid: sid, lid: l.id, qi: i, q: q, les: l, due: due });
        });
      });
    });
  });
  out.sort(function (a, b) { return a.due < b.due ? -1 : (a.due > b.due ? 1 : 0); });
  return out;
}
function srDueList() {
  var pool = srPool(), out = [], seen = {}, i, k;
  for (i = 0; i < pool.length && out.length < SR_N; i++) {
    k = srReadKey(pool[i].sid, pool[i].lid);
    if (seen[k]) continue;
    seen[k] = 1; out.push(pool[i]);
  }
  for (i = 0; i < pool.length && out.length < SR_N; i++) { if (out.indexOf(pool[i]) < 0) out.push(pool[i]); }
  return out;
}
function srWord(n) {
  if (n === 1) return "سؤال واحد";
  if (n === 2) return "سؤالين";
  if (n <= 10) return cntNum(n) + " أسئلة";
  return cntNum(n) + " سؤالًا";
}
function srLine(les) {
  var b = (les && les.b) || [], i, t = "";
  for (i = 0; i < b.length; i++) { if (b[i] && b[i].t === "p" && b[i].x) { t = String(b[i].x).replace(/<[^>]+>/g, ""); break; } }
  t = t.replace(/\s+/g, " ").trim();
  if (t.length > 110) { var sp = t.lastIndexOf(" ", 110); t = t.slice(0, sp > 60 ? sp : 110) + "…"; }
  return t;
}
function srCard() {
  var n = srDueList().length;
  if (!n) return "";
  var lbl = srWord(n) + ' النهارده';
  return '<div class="xd-card" style="margin-bottom:12px;border-color:rgba(224,118,47,.45)" onclick="MDM.srStart()">' +
    '<div class="xd-et" style="font-weight:700">' + lbl + '</div>' +
    '<div class="xd-its" style="margin-top:6px">مراجعة قصيرة من دروس قرأتها قبل كده، أقل من دقيقة.</div>' +
    '<div class="xd-chips" style="margin-top:10px"><span class="xd-chip" style="border-color:var(--accent)"><span>ابدأ</span></span></div></div>';
}
function srView() {
  var st = window.__sr;
  if (!st || !st.list || !st.list.length) return sciShell("٣ أسئلة النهارده", '<div class="xd-card"><div class="xd-et">مفيش أسئلة مستحقة النهارده. </div></div>');
  var h = '<button class="back" onclick="MDM.back()">رجوع</button>';
  if (st.done) {
    var total = st.list.length, right = st.right;
    h += '<h1 class="xd-title">نتيجة النهارده</h1>';
    var rl = right === 1 ? 'صح في سؤال واحد من ' + cntNum(total) : cntNum(right) + ' صح من ' + cntNum(total);
    h += '<div class="xd-card"><div class="xd-et" style="font-weight:700">' + rl + '</div>' +
      '<div class="xd-its" style="margin-top:8px">اللي غلطت فيه هيرجع بعد ' + cntNum(SR_GAP_BAD) + ' ' + cntWord(SR_GAP_BAD, 'يوم', 'يومين', 'أيام', 'يوم') + '، واللي جبت فيه صح بعد ' + cntNum(SR_GAP_OK) + ' ' + cntWord(SR_GAP_OK, 'يوم', 'يومين', 'أيام', 'يوم') + '.</div></div>';
    st.list.forEach(function (it, i) {
      var a = st.ans[i] || {};
      h += '<div class="xd-card" style="margin-top:10px"><div class="xd-its">' + (a.ok ? 'صح' : 'غلط') + ' · ' + it.les.t + '</div>' +
        '<div style="margin-top:6px;line-height:1.9">' + srLine(it.les) + '</div></div>';
    });
    if (st.wrongCount) h += '<div class="xd-card" style="margin-top:12px" onclick="MDM.srRetry()"><div class="xd-et" style="font-weight:700">رجّع اللي غلطت</div><div class="xd-its" style="margin-top:6px">' + cntNum(st.wrongCount) + ' سؤال</div></div>';
    return sciShell("نتيجة النهارده", h);
  }
  var it = st.list[st.i], a = st.ans[st.i], q = it.q;
  h += '<h1 class="xd-title">' + cntNum(st.i + 1) + ' من ' + cntNum(st.list.length) + '</h1>';
  h += '<div class="xd-card">' + (q.t === "soora" && q.draw ? srDraw(q.draw) + '<div class="xd-its" style="margin:8px 0 2px;line-height:1.8">' + (q.draw.legend || "") + '</div>' : '') + '<div style="line-height:1.95">' + (q.q || "") + '</div>';
  (q.o || []).forEach(function (o, j) {
    var bd = "rgba(255,255,255,.14)", bg = "transparent", col = "";
    if (a) {
      if (j === q.a) { bd = "#F07827"; bg = "rgba(224,118,47,.10)"; col = "#F07827"; }
      else if (j === a.pick) { bd = "rgba(179,38,30,.55)"; bg = "rgba(179,38,30,.06)"; }
    }
    h += '<div onclick="MDM.srPick(' + j + ')" style="cursor:pointer;direction:rtl;text-align:right;border:1px solid ' + bd + ';background:' + bg + ';color:' + (col || "inherit") + ';border-radius:12px;padding:10px 12px;margin-top:8px;line-height:1.8"><span style="unicode-bidi:isolate">' + o + '</span></div>';
  });
  if (a) {
    var tx = a.ok ? "" : tafsirOf(it.sid, it.lid, it.qi, a.pick);
    h += '<div style="margin-top:10px;padding:11px 13px;border-radius:12px;background:#171717;border:1px solid #303030;line-height:1.9">';
    if (tx) h += '<div style="margin-bottom:8px"><b style="color:#A34E0E">ليه إجابتك غلط: </b>' + tx + '</div>';
    h += (a.ok ? '<b style="color:#A34E0E">إجابة صح. </b>' : '<b style="color:#A34E0E">الإجابة الصح: </b>' + q.o[q.a] + '. ') + escH(whyShow(q)) + '</div>';
  }
  h += '</div>';
  if (a) h += '<div class="xd-card" style="margin-top:12px" onclick="MDM.srNext()"><div class="xd-et" style="font-weight:700">' + (st.i + 1 >= st.list.length ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</div></div>';
  return sciShell("٣ أسئلة النهارده", h);
}
window.MDM.srStart = function () {
  var list = window.__SR.due();
  if (!list.length) return;
  window.__sr = { list: list, i: 0, ans: {}, right: 0, wrongCount: 0, done: false };
  go({ n: "srq" });
};
window.MDM.srPick = function (j) {
  var st = window.__sr;
  if (!st || st.done) return;
  if (st.ans[st.i]) return;
  var it = st.list[st.i], ok = (j === it.q.a);
  st.ans[st.i] = { pick: j, ok: ok };
  if (ok) st.right++; else st.wrongCount++;
  var X = window.__SR, stt = X.load("mdm_srq"), k = X.qkey(it.sid, it.lid, it.qi), old = stt[k] || { n: 0, ok: 0, bad: 0 };
  stt[k] = { due: X.shift(X.day(), ok ? X.ok : X.bad), n: (old.n || 0) + 1, ok: (old.ok || 0) + (ok ? 1 : 0), bad: (old.bad || 0) + (ok ? 0 : 1), seen: X.day() };
  X.save("mdm_srq", stt);
  render();
};
window.MDM.srNext = function () {
  var st = window.__sr;
  if (!st) return;
  if (st.i + 1 >= st.list.length) { st.done = true; render(); return; }
  st.i++; render();
};
window.MDM.srRetry = function () {
  var st = window.__sr;
  if (!st) return;
  var list = [];
  st.list.forEach(function (it, i) { if (st.ans[i] && !st.ans[i].ok) list.push(it); });
  if (!list.length) return;
  window.__sr = { list: list, i: 0, ans: {}, right: 0, wrongCount: 0, done: false };
  render();
};
/* قاعدة صريحة لمفاتيح التفسير: القسم والدرس بيتطبعوا lowercase بـidnorm، والسؤال برقمه.
   الدروس في الداتا بأشكال مختلفة (L1 · l1 · hd1)، فالمطابقة بتتم بالتطبيع ده مش بالصدفة.
   أي مفتاح في MDM_TAFSIR لازم يكون lowercase بنفس الشكل، وبوابة التفسير بترفض غيره. */
function tafsirKey(sid, lid, qi) { return idnorm(sid) + ":" + idnorm(lid) + ":" + qi; }
function tafsirOf(sid, lid, qi, oi) {
  var m = (window.MDM_TAFSIR || {})[tafsirKey(sid, lid, qi)];
  if (!m) return "";
  var t = m[oi];
  return typeof t === "string" ? t : "";
}
/* نقطة واحدة للتفسير يشوفها كل مكان: الدرس و«أسئلة النهارده» بينادوا MDM.tafsirOf */
window.MDM.tafsirOf = tafsirOf;
function srMergeSoora() {
  var S = window.MDM_SOORA || {}, done = {};
  Object.keys(S).forEach(function (key) {
    var i = key.indexOf(":"), sid = key.slice(0, i), lid = idnorm(key.slice(i + 1));
    var sec = (window.MDM_SCI || {})[sid];
    if (!sec) return;
    (sec.modules || []).forEach(function (m) {
      (m.lessons || []).forEach(function (l) {
        if (idnorm(l.id) !== lid || done[key]) return;
        done[key] = 1;
        l.q = l.q || [];
        S[key].forEach(function (q) { if (l.q.indexOf(q) < 0) l.q.push(q); });
      });
    });
  });
}
function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
function srDraw(d) {
  var L = "", i;
  L += '<rect x="0.6" y="0.6" width="118.8" height="78.8" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<line x1="60" y1="0.6" x2="60" y2="79.4" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<circle cx="60" cy="40" r="9.2" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<rect x="0.6" y="13.6" width="17.4" height="52.8" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<rect x="102" y="13.6" width="17.4" height="52.8" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<rect x="114" y="24.8" width="5.4" height="30.4" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  L += '<rect x="0.6" y="24.8" width="5.4" height="30.4" fill="none" stroke="#5C5445" stroke-width="0.6"/>';
  (d.arrows || []).forEach(function (a) {
    var ang = Math.atan2(a.y2 - a.y1, a.x2 - a.x1), len = 3.0, w = 1.7;
    var b1x = (a.x2 - len * Math.cos(ang) + w * Math.sin(ang)).toFixed(2), b1y = (a.y2 - len * Math.sin(ang) - w * Math.cos(ang)).toFixed(2);
    var b2x = (a.x2 - len * Math.cos(ang) - w * Math.sin(ang)).toFixed(2), b2y = (a.y2 - len * Math.sin(ang) + w * Math.cos(ang)).toFixed(2);
    L += '<line x1="' + a.x1 + '" y1="' + a.y1 + '" x2="' + (a.x2 - 1.6 * Math.cos(ang)).toFixed(2) + '" y2="' + (a.y2 - 1.6 * Math.sin(ang)).toFixed(2) + '" stroke="#B3261E" stroke-width="0.9" stroke-dasharray="3 1.6" stroke-linecap="round"/>';
    L += '<polygon points="' + a.x2 + ',' + a.y2 + ' ' + b1x + ',' + b1y + ' ' + b2x + ',' + b2y + '" fill="#B3261E"/>';
  });
  if (d.ball) L += '<circle cx="' + d.ball.x + '" cy="' + d.ball.y + '" r="1.8" fill="#F6F2E9" stroke="#14130F" stroke-width="0.5"/>';
  (d.dots || []).forEach(function (p) {
    var col = p.k === "a" ? "#F07827" : "#D9D2C4";
    L += '<circle cx="' + p.x + '" cy="' + p.y + '" r="3.9" fill="' + col + '" stroke="#14130F" stroke-width="0.7"/>';
    L += '<text x="' + p.x + '" y="' + (p.y + 1.5) + '" font-size="3.2" text-anchor="middle" fill="#1A1000">' + arNum(p.n) + '</text>';
  });
  return '<svg viewBox="-2 -2 124 84" width="100%" style="display:block;background:#14130F;border-radius:14px;margin:10px 0">' + L + '</svg>';
}
window.__SR = { due: srDueList, view: srView, card: srCard, mark: srMarkRead, load: srLoad, save: srSave, qkey: srQKey, day: srDay, shift: srShift, ok: SR_GAP_OK, bad: SR_GAP_BAD };
function sciList() {
  var S = sciAll(), ks = Object.keys(S), h = srCard();
  h += '<div class="xd-goal">الأقسام العلمية: مراجع مكتوبة بلغة عربية واضحة، كل قسم مقسّم وحدات ودروس، وكل درس بمصادره. </div>';
  ks.forEach(function (k) {
    var sec = S[k], c = sciCounts(sec);
    h += '<div class="xd-item" onclick="MDM.openSciSec(\'' + k + '\')">' +
      '<span class="xd-thumb xd-ic">' + ti(SCI_IC[k] || 'flask', 56) + '</span>' +
      '<div class="xd-it"><div class="xd-itt">' + sec.t + '</div>' +
      '<div class="xd-its">' + cntNum(c.units) + ' ' + cntWord(c.units, 'وحدة', 'وحدتين', 'وحدات', 'وحدة') + ' · ' + cntNum(c.lessons) + ' ' + cntWord(c.lessons, 'درس', 'درسين', 'دروس', 'درس') + '</div></div>' +
      '<span class="xd-chev">' + ti('back', 18) + '</span></div>';
  });
  return sciShell('الأقسام العلمية', h);
}
function sciQuizScreen(sid, lid) {
  var les = sciLessonById(sid, lid);
  if (!les || !(les.q || []).length) return sciShell('اختبر نفسك', '<div class="xd-card"><div class="xd-et">مفيش أسئلة للدرس ده. </div></div>');
  return sciShell('اختبر نفسك', '<h1 class="xd-title">' + les.t + '</h1>' + sciQuizHTML(sid, les));
}
function sciLesRow(sid, l) {
  var sub = [];
  if (l.lv) sub.push(l.lv);
  if (l.en) sub.push(l.en);
  return '<div class="xd-item" onclick="MDM.openSciLes(\'' + sid + '\',\'' + l.id + '\')">' +
    '<div class="xd-it"><div class="xd-itt">' + l.t + '</div>' +
    '<div class="xd-its">' + sub.join(' · ') + '</div></div>' +
    '<span class="xd-chev">' + ti('back', 18) + '</span></div>';
}
var SCI_BANDS = [["5-8", 5, 8], ["9-11", 9, 11], ["12-14", 12, 14], ["15", 15, 99]];
function sciBandOf(b) {
  for (var i = 0; i < SCI_BANDS.length; i++) if (SCI_BANDS[i][0] === b) return SCI_BANDS[i];
  return null;
}
function sciLessonInBand(l) {
  var b = window.__sciBand;
  if (!b) return true;
  var band = sciBandOf(b);
  if (!band) return true;
  var s = (window.MDM_SAN || {})[l.id];
  /* درس ملهوش سن مسجل مايتخفيش من الفلتر — بيظهر وعليه علامة */
  if (!s || typeof s.min !== "number") return true;
  var mx = typeof s.max === "number" ? s.max : 99;
  return s.min <= band[2] && mx >= band[1];
}
function sciBandCount(sec, b) {
  var band = sciBandOf(b), n = 0;
  (sec.modules || []).forEach(function (m) {
    (m.lessons || []).forEach(function (l) {
      var s = (window.MDM_SAN || {})[l.id];
      /* نفس منطق الفلتر: اللي ملهوش سن مسجل بيظهر، فبيتعدّ */
      if (!s || typeof s.min !== "number") { n++; return; }
      var mx = typeof s.max === "number" ? s.max : 99;
      if (s.min <= band[2] && mx >= band[1]) n++;
    });
  });
  return n;
}
function sciModHtml(sid, m) {
  var ls = (m.lessons || []).filter(sciLessonInBand);
  if (!ls.length) return '';
  var h = '<div class="xd-sect">' + m.t + '</div>';
  if (m.d) h += '<div class="xd-its" style="margin:-4px 0 10px">' + m.d + '</div>';
  h += ls.map(function (l) { return sciLesRow(sid, l); }).join('');
  return h;
}
function sciSection(id) {
  var sec = sciGet(id);
  if (!sec) return sciShell('الأقسام العلمية', '<div class="xd-card"><div class="xd-et">القسم ده مش محمّل. </div></div>');
  var c = sciCounts(sec), h = '';
  /* كارت فيديو القسم أول عنصر — ومعه سطر تشخيص مؤقت */
  try {
    var _sv0 = sectionVideoBlock(sec.t || sec.name || id);
    if (_sv0) h = '<div id="secVidTop">' + _sv0 + '</div>' + h;
  } catch (e) { console.warn("secVid top", e && e.message); }
  h += '<h1 class="xd-title">' + sec.t + '</h1>';
  if (sec.d) h += '<div class="xd-goal">' + sec.d + '</div>';
  h += '<div class="xd-chips"><span class="xd-chip">' + mi('layers', 15) + '<span>' + cntNum(c.units) + ' وحدة</span></span>' +
    '<span class="xd-chip">' + mi('book', 15) + '<span>' + cntNum(c.lessons) + ' درس</span></span></div>';
  /* شرايح السن اتشالت: الداتا مش مكمّلة، والفلتر كان بيعرض نفس الدروس في كل شريحة.
     العلامة «مالوش سن مسجل» على الدرس نفسه بتفضل. */
  var _mods = sec.modules || [];
  var _first = Math.min(3, _mods.length), _inl = '';
  for (var _i0 = 0; _i0 < _first; _i0++) { try { _inl += sciModHtml(id, _mods[_i0]); } catch (e) {} }
  window.__sciMore = { mods: _mods, mi: _first, sid: id };
  window.__sciPending = _first < _mods.length;
  h += '<div id="scimore">' + _inl + '</div>';
  try { var _sv = sectionVideoBlock(sec.t || sec.name || id); if (_sv) h += _sv; } catch (e) { console.warn("secVid sci", e && e.message); }
  return sciShell(sec.t, h);
}
function sciFill(k) {
  var st = window.__sciMore, box = document.getElementById("scimore");
  if (!st || !box) return;
  var html = "";
  for (var n = 0; n < k && st.mi < st.mods.length; n++) { html += sciModHtml(st.sid, st.mods[st.mi]); st.mi++; }
  box.insertAdjacentHTML("beforeend", html);
  if (st.mi >= st.mods.length && window.__sciIO) { try { window.__sciIO.disconnect(); } catch (e) {} }
}
function sciSentinel() {
  var box = document.getElementById("scimore");
  if (!box) return null;
  var s = document.getElementById("scisent");
  if (!s) { s = document.createElement("div"); s.id = "scisent"; s.style.height = "1px"; }
  box.appendChild(s);            /* لازم يفضل آخر عنصر جوه الحاوية */
  return s;
}
function sciObserve() {
  if (!window.IntersectionObserver) { sciFill(999); return; }
  if (window.__sciIO) { try { window.__sciIO.disconnect(); } catch (e) {} }
  var s = sciSentinel();
  if (!s) return;
  window.__sciIO = new IntersectionObserver(function (es) {
    for (var i = 0; i < es.length; i++) {
      if (!es[i].isIntersecting) continue;
      sciFill(3);
      var t = sciSentinel();
      if (t && window.__sciIO) window.__sciIO.observe(t);
    }
  }, { rootMargin: "900px 0px" });
  window.__sciIO.observe(s);
}
function sciBoot() {
  if (!window.__sciPending) return;
  window.__sciPending = false;
  setTimeout(function () { sciFill(3); sciObserve(); }, 0);
}
  function nextLessonOf(sid2, lid2) {
    var sec2 = sciGet(sid2); if (!sec2) return null;
    var flat = [];
    (sec2.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { flat.push(l); }); });
    for (var i = 0; i < flat.length; i++) { if (flat[i].id === lid2) return flat[i + 1] || null; }
    return null;
  }
function bdiLat(s) {
  return String(s == null ? '' : s).replace(/[A-Za-z][A-Za-z0-9@._'’+\-\/&:]*/g, function (m) {
    return '<bdi dir="ltr" style="unicode-bidi:isolate">' + m + '</bdi>';
  });
}
function srcCardLine(t, cls, first) {
  var v = String(t == null ? '' : t).trim();
  if (!v) return '';
  var st = (first ? '' : 'margin-top:6px;') + 'line-height:1.95';
  var hasAr = /[\u0621-\u064A]/.test(v), hasLat = /[A-Za-z]/.test(v);
  if (!hasAr) return '<div class="' + cls + '" dir="ltr" style="' + st + ';text-align:left">' + v + '</div>';
  if (!hasLat) return '<div class="' + cls + '" dir="rtl" style="' + st + ';text-align:right">' + v + '</div>';
  var rx = /[A-Za-z][A-Za-z0-9@._'\u2019+\-\/&:\u00A7]*/g;
  var ar = v.replace(rx, ' ').replace(/\s{2,}/g, ' ').trim().replace(/^[\u060C\u00B7:.\s]+/, '').replace(/[\u060C\u00B7:.\s]+$/, '');
  var la = (v.match(/[A-Za-z][A-Za-z0-9@._'\u2019+\-\/&:\u00A7]*(?:\s+[A-Za-z0-9][A-Za-z0-9@._'\u2019+\-\/&:\u00A7]*)*/g) || []).join(' · ').trim();
  var o = '';
  if (ar) o += '<div class="' + cls + '" dir="rtl" style="' + st + ';text-align:right">' + ar + '</div>';
  if (la) o += '<div class="' + cls + '" dir="ltr" style="' + st + ';text-align:left">' + la + '</div>';
  return o || ('<div class="' + cls + '" dir="rtl" style="' + st + ';text-align:right">' + v + '</div>');
}
function nwLat(s) {
  return bdiLat(s).replace(/\(([^()]{1,160})\)/g, function (m, inner) {
    if (/[A-Za-z]/.test(inner)) return '<span dir="ltr" style="white-space:nowrap;unicode-bidi:isolate">(' + inner + ')</span>';
    return '<span dir="rtl" style="unicode-bidi:isolate">(' + inner + ')</span>';
  });
}
function sciQuizHTML(sid, les) {
  var qs = (les && les.q) || [];
  if (!qs.length) return '';
  var h = '<div class="xd-sect">أسئلة تتأكد بيها إنك فهمت</div><div class="xd-card">';
  qs.forEach(function (q, i) {
    h += '<div style="margin-bottom:18px">';
    if (q.t === "soora" && q.draw) h += srDraw(q.draw) + '<div class="xd-its" style="margin:8px 0 2px;line-height:1.8">' + (q.draw.legend || "") + '</div>';
    h += '<div class="xd-et" dir="rtl" style="line-height:1.9;unicode-bidi:isolate">' + qNum(i + 1) + ' ' + q.q + '</div>';
    (q.o || []).forEach(function (o, j) {
      h += '<div id="sq_' + les.id + '_' + i + '_' + j + '" onclick="MDM.sciAns(\'' + sid + '\',\'' + les.id + '\',' + i + ',' + j + ')" style="cursor:pointer;direction:rtl;text-align:right;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:10px 12px;margin-top:8px;line-height:1.8">' + o + '</div>';
    });
    h += '<div id="sqa_' + les.id + '_' + i + '" style="margin-top:8px;line-height:1.9"></div></div>';
  });
  return h + '</div>';
}
/* ---------- المقارنة: أربع معايير، جوه نفس القسم، والزرار مخفي لو الحقول ناقصة ---------- */
function cmpKey(sid, lid) { return String(sid) + ":" + idnorm(lid); }
function cmpOf(sid, lid) {
  var c = (window.MDM_CMP || {})[cmpKey(sid, lid)];
  if (!c) return null;
  if (!c.idea || !c.use || !c.harm || !c.strength) return null;
  return c;
}
function cmpCandidates(sid, lid) {
  var sec = sciGet(sid), out = [];
  if (!sec) return out;
  (sec.modules || []).forEach(function (m) {
    (m.lessons || []).forEach(function (l) { if (idnorm(l.id) !== idnorm(lid) && cmpOf(sid, l.id)) out.push(l); });
  });
  return out;
}
/* قاعدة المفاتيح الواحدة: كل معرّفات الدروس والأقسام بتتطبع بالتصغير بـidnorm قبل أي مطابقة.
   ممنوع معرّفين درسين في نفس القسم يتفقوا بعد التصغير، وبوابة السكيما بتوقف البناء لو حصل. */
function idnorm(v) { return String(v == null ? "" : v).toLowerCase(); }
function sciLessonById(sid, lid) {
  var want = idnorm(lid);
  var sec = sciGet(sid), hit = null;
  if (sec) (sec.modules || []).forEach(function (m) {
    (m.lessons || []).forEach(function (l) { if (idnorm(l.id) === want) hit = l; });
  });
  return hit;
}
function cmpBadge(st) {
  var gold = st === "قوي";
  var bg = gold ? "#8A4A12" : "#6F665C", fg = gold ? "#1A1000" : "#F3ECE1";
  return '<span style="display:inline-block;background:' + bg + ';color:' + fg + ';font-size:12px;font-weight:700;border-radius:999px;padding:2px 10px">' + st + '</span>';
}
function cmpPick(sid, lid) {
  var les = sciLessonById(sid, lid), list = cmpCandidates(sid, lid);
  var h = '<button class="back" onclick="MDM.back()">رجوع</button>';
  h += '<h1 class="xd-title">قارن مع إيه؟</h1>';
  h += '<div class="xd-goal">' + (les ? les.t : "") + ' . اختار درس تاني من نفس القسم عنده الأربع حقول.</div>';
  if (!list.length) return h + '<div class="xd-card"><div class="xd-et">مفيش درس تاني في القسم ده متسجل للمقارنة.</div></div>';
  h += list.map(function (l) {
    return '<div class="xd-item" onclick="MDM.cmpShow(\'' + sid + '\',\'' + lid + '\',\'' + l.id + '\')">' +
      '<div class="xd-it"><div class="xd-itt">' + l.t + '</div></div><span class="xd-chev">' + ti('back', 18) + '</span></div>';
  }).join("");
  return sciShell("قارن", h);
}
function cmpShort(t) {
  t = String(t || "");
  var cut = -1, i;
  for (i = 0; i < t.length; i++) { if (t[i] === "،" || t[i] === ":" || t[i] === "؛") { cut = i; break; } }
  if (cut >= 6) t = t.slice(0, cut);
  if (t.length > 44) {
    var sp = t.lastIndexOf(" ", 44);
    t = t.slice(0, sp > 20 ? sp : 44);
  }
  return t;
}
function cmpView(sid, a, b) {
  var la = sciLessonById(sid, a), lb = sciLessonById(sid, b);
  var ca = cmpOf(sid, a), cb = cmpOf(sid, b);
  var h = '<button class="back" onclick="MDM.back()">رجوع</button>';
  if (!la || !lb || !ca || !cb) return sciShell("المقارنة", '<div class="xd-card"><div class="xd-et">المقارنة دي مش متاحة.</div></div>');
  h += '<h1 class="xd-title">مقارنة</h1>';
  var ROWS = [["الفكرة الأساسية", "idea"], ["إمتى تستخدم", "use"], ["إمتى تضر", "harm"]];
  h += '<div class="xd-card" style="padding:0;overflow:hidden">';
  h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0">' +
    '<div style="padding:12px;border-bottom:1px solid rgba(255,255,255,.1);font-weight:700">' + (ca.short || cmpShort(la.t)) + '</div>' +
    '<div style="padding:12px;border-bottom:1px solid rgba(255,255,255,.1);border-right:1px solid rgba(255,255,255,.1);font-weight:700">' + (cb.short || cmpShort(lb.t)) + '</div>' +
    '</div>';
  ROWS.forEach(function (r) {
    h += '<div style="display:grid;grid-template-columns:1fr 1fr">' +
      '<div style="padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08)"><div class="xd-its" style="margin-bottom:4px">' + r[0] + '</div><div style="line-height:1.85">' + ca[r[1]] + '</div></div>' +
      '<div style="padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.08);border-right:1px solid rgba(255,255,255,.08)"><div class="xd-its" style="margin-bottom:4px">' + r[0] + '</div><div style="line-height:1.85">' + cb[r[1]] + '</div></div>' +
      '</div>';
  });
  h += '<div style="display:grid;grid-template-columns:1fr 1fr">' +
    '<div style="padding:10px 12px"><div class="xd-its" style="margin-bottom:6px">قوة الدليل</div>' + cmpBadge(ca.strength) + '</div>' +
    '<div style="padding:10px 12px;border-right:1px solid rgba(255,255,255,.08)"><div class="xd-its" style="margin-bottom:6px">قوة الدليل</div>' + cmpBadge(cb.strength) + '</div>' +
    '</div>';
  h += '</div>';
  h += '<div class="xd-card" style="margin-top:12px"><div class="xd-its" style="line-height:1.9">مصادر الدرسين</div>' +
    '<div class="xd-its" style="margin-top:6px;line-height:1.9">' + ca.src + '</div>' +
    '<div class="xd-its" style="margin-top:4px;line-height:1.9">' + cb.src + '</div></div>';
  return sciShell("المقارنة", h);
}

/* المصطلح: أول ظهور في الدرس بيتفتح بكلمة عربي + شرحها بين قوسين، والباقي نص عادي.
   المصدر واحد لكل الأقسام (science/terms.json → data/terms.js). مفيش كارت ولا تفاعل. */
function termPrepare(les, sid) {
  var T = window.MDM_GLOSS || {}, order = window.MDM_GLOSS_ORDER || [], used = {};
  var blocks = (les.b || []).map(function (b) { var c = {}, k; for (k in b) c[k] = b[k]; return c; });
  function repExplicit(s) {
    return String(s).replace(/\[\[term:([a-z0-9_-]+)\]\]/gi, function (m, id) {
      var e = T[id]; if (!e) return m;
      if (!used[id]) { used[id] = 1; return e.ar + ' (' + e.ar_explain + ')'; }
      return e.ar;
    });
  }
  blocks.forEach(function (b) {
    if (typeof b.x === 'string') b.x = repExplicit(b.x);
    else if (Object.prototype.toString.call(b.x) === '[object Array]') b.x = b.x.map(function (x) { return typeof x === 'string' ? repExplicit(x) : (Object.prototype.toString.call(x) === '[object Array]' ? x.map(function (y) { return typeof y === 'string' ? repExplicit(y) : y; }) : x); });
  });
  function esc(s) { return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  /* البلوكات اللي جواها مصفوفة جواها مصفوفة (زي جداول وقوايم [عنوان، شرح]) كانت بتتفوت */
  function tryReplace(node, re, rep) {
    if (typeof node === 'string') return re.test(node) ? { v: node.replace(re, rep) } : null;
    if (Object.prototype.toString.call(node) === '[object Array]') {
      for (var i = 0; i < node.length; i++) {
        var r = tryReplace(node[i], re, rep);
        if (r) { var copy = node.slice(); copy[i] = r.v; return { v: copy }; }
      }
    }
    return null;
  }
  /* كلمة متوبعة بصفة أو إضافة (الحمل الأسبوعي الحاد · البروتين الكافي) القوس بيقطعها.
     فالمسار التلقائي بيدور على ظهور الكلمة واقفة لوحدها (فاصلة أو نقطة) الأول، وبعدها
     ظهور متوبع بفعل، ولو مفيش ولا ظهور نضيف: الدرس يبقى بلا شرح تلقائي. */
  /* درجة نظافة الموضع: ١ = الكلمة واقفة لوحدها (فاصلة/نقطة/شرطة أو ضمير وصل)،
     ٢ = بعدها فعل، ٠ = بعدها صفة أو إضافة فالقوس بيقطع الجملة.
     وسوم HTML بتتشال قبل ما نبص على اللي بعد الكلمة: <b>الحمل</b>: الحرف اللي بعدها < مش فاصلة. */
  var WASL = /^(الذي|التي|الذين|اللذان|اللذين|اللتان|اللتين|اللاتي|اللواتي|اللائي)$/;
  function slotTier(s, end) {
    var rest = s.slice(end).replace(/<[^>]*>/g, '').replace(/^\s+/, '');
    var c = rest.charAt(0);
    if (c === '') return 1;
    if (/[.,،:؛!?)»"\-—–]/.test(c)) return 1;
    var w = /^([\u0621-\u064A][\u0621-\u064A\u064B-\u0652]*)/.exec(rest);
    if (!w) return 0;
    if (WASL.test(w[1])) return 1;
    if (/^ال/.test(w[1]) || /^غير/.test(w[1])) return 0;
    return 2;
  }
  function autoSlots(node, ar) {
    var res = [], holder = { x: node };
    function scan(s, set) {
      var re = new RegExp('(^|[^\\u0621-\\u064A])(' + esc(ar) + ')(?![\\u0621-\\u064A])', 'g'), m;
      while ((m = re.exec(s))) {
        var end = m.index + m[0].length, d = 0, k;
        for (k = 0; k < m.index; k++) { if (s.charAt(k) === '(') d++; else if (s.charAt(k) === ')') d--; }
        if (d > 0) continue;
        var tier = slotTier(s, end);
        if (tier) res.push({ set: set, s: s, at: m.index + m[1].length, tier: tier });
      }
    }
    function walk(n, parent, key) {
      if (typeof n === 'string') scan(n, function (v) { parent[key] = v; });
      else if (Object.prototype.toString.call(n) === '[object Array]') for (var i = 0; i < n.length; i++) walk(n[i], n, i);
    }
    walk(holder.x, holder, 'x');
    return { cands: res, flush: function () { return holder.x; } };
  }
  order.forEach(function (id) {
    var g = T[id]; if (!g || used[id]) return;
    /* الغياب = منع: لازم auto=true وقايمة أقسام مكتوبة، وإلا المصطلح مايتشرحش تلقائيًا */
    if (!g.auto || !g.where || !g.where.length) return;
    if (!sid || g.where.indexOf(sid) < 0) return;
    /* استثناء درس بعينه: الكلمة فيه معناها غير المعنى العلمي (protein في nutrition/l17 = هيموغلوبين) */
    if (g.not_lessons && les.id && g.not_lessons.indexOf(String(les.id).toLowerCase()) >= 0) return;
    var best = null, bestTier = 9, bestFlush = null, bestBlock = -1, i, j;
    for (i = 0; i < blocks.length && bestTier > 1; i++) {
      if (blocks[i].t === 'h') continue;
      var r0 = autoSlots(blocks[i].x, g.ar);
      for (j = 0; j < r0.cands.length; j++) {
        if (r0.cands[j].tier < bestTier) { best = r0.cands[j]; bestTier = r0.cands[j].tier; bestFlush = r0.flush; bestBlock = i; }
      }
    }
    if (!best || bestBlock < 0) return;
    best.set(best.s.slice(0, best.at) + g.ar + ' (' + g.ar_explain + ')' + best.s.slice(best.at + g.ar.length));
    blocks[bestBlock].x = bestFlush();
    used[id] = 1;
  });
  var out = {}, k2; for (k2 in les) out[k2] = les[k2];
  out.b = blocks;
  return out;
}
/* ===== قراءة مريحة: مفتاح واحد جوه شاشة الدرس، والحالة بتتحفظ على الجهاز ===== */
var RELAX_KEY = "mdm_relax";
function relaxOn() { try { return localStorage.getItem(RELAX_KEY) === "1"; } catch (e) { return false; } }
function relaxToggle() {
  var on = !relaxOn();
  try { localStorage.setItem(RELAX_KEY, on ? "1" : "0"); } catch (e) {}
  try { document.body.classList.toggle("relax", on); } catch (e) {}
  var b = document.getElementById("relaxTog");
  if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }
  var st = document.getElementById("relaxState");
  if (st) st.textContent = on ? "مفتوحة" : "مقفولة";
}
/* ===== ورقة الدرس PDF: الزر بياخد نفس اللي الشاشة عرضاه، والباقي بيتعمل في القالب ===== */
function exportLessonPdf(sid, lid) {
  var st = document.getElementById("pdfState");
  function say(t) { if (st) st.textContent = t; }
  if (!window.MDM_PRINT || !window.MDM_PRINT.build) { say("مش متاح"); return; }
  var sec = sciGet(sid), mod = null, les = null, want = idnorm(lid);
  if (sec) (sec.modules || []).forEach(function (m) {
    (m.lessons || []).forEach(function (l) { if (idnorm(l.id) === want) { mod = m; les = l; } });
  });
  if (!les) { say("الدرس مش محمّل"); return; }
  les = termPrepare(les, sid);
  var built = window.MDM_PRINT.build({
    id: les.id,
    title: les.t,
    section: (mod && mod.t) || (sec && sec.t) || "",
    level: les.lv || "",
    blocks: les.b || [],
    sources: les.src_list || null,
    srcLine: les.srcLine || "",
    name: "محمد علي",
    date: window.MDM_PRINT.arDate(new Date())
  });
  if (!built || !built.ok) { say("مقدرتش أصدّر"); return; }
  var nat = window.MidmarNative;
  if (!nat || !nat.exportPdf) { say("جوه التطبيق بس"); return; }
  say("بيتصدّر…");
  try { nat.exportPdf(built.html, built.name, built.blocks); }
  catch (e) { say("مقدرتش أصدّر"); }
}
window.__mdmPdfDone = function (ok) {
  var st = document.getElementById("pdfState");
  if (st) st.textContent = ok ? "اتصدّرت" : "مقدرتش أصدّر";
};
function sciLesson(sid, lid) {
  var sec = sciGet(sid), mod = null, les = null, want = idnorm(lid);
  if (sec) (sec.modules || []).forEach(function (m) {
    (m.lessons || []).forEach(function (l) { if (idnorm(l.id) === want) { mod = m; les = l; } });
  });
  if (!les) return sciShell('الدرس', '<div class="xd-card"><div class="xd-et">الدرس ده مش محمّل. </div></div>');
  les = termPrepare(les, sid);
  var h = '';
  h += '<h1 class="xd-title">' + les.t + '</h1>';
  var chips = '';
  if (mod) chips += '<span class="xd-chip">' + mi('layers', 15) + '<span>' + mod.t + '</span></span>';
  if (les.lv && (!mod || les.lv !== mod.t)) chips += '<span class="xd-chip">' + mi('flag', 15) + '<span>' + les.lv + '</span></span>';
  if (les.evidence) chips += '<span class="xd-chip">' + mi('flag', 15) + '<span>قوة الدليل</span></span>' + cmpBadge(les.evidence);
  if (chips) h += '<div class="xd-chips">' + chips + '</div>';
 try { if (window.MIDMAR_MINDMAP && window.MIDMAR_MINDMAP.sectionHTML) { var _mm2 = window.MIDMAR_MINDMAP.sectionHTML(String(les.id)); if (_mm2) h += _mm2; } } catch (e) { console.warn('mindmap: ' + String(les && les.id) + ' ' + (e && e.message)); }
  try { if (window.MIDMAR_LESSON_ART && MIDMAR_LESSON_ART.sectionHTML) { var _la2 = MIDMAR_LESSON_ART.sectionHTML(String(les.id)); if (_la2) h += _la2; } } catch (e) { }
  /* صورة الدرس: صور حقيقية مربوطة بمعرّف الدرس، أو سطر صريح إنها لسه ما اتعملتش */
  h += lessonImgsHtml(sid + ':' + les.id);
  h += lessonOwnVideo(sid + ':' + les.id);
  var _sn2 = sectionNameOf(sid + ':' + les.id);
  var _ytB2 = (window.MDM_ytBlock ? window.MDM_ytBlock(sid + ':' + les.id) : '');
  if (!_ytB2) h += sectionYtCard(les.subjAr || _sn2.name, sid || _sn2.center); else h += _ytB2;
  h += lessonYtCard(sid + ':' + les.id);
  if ((les.q || []).length) h += '<button class="btn" style="margin:8px 0" onclick="MDM.openSciQuiz(\''+sid+'\',\''+les.id+'\')">اختبر نفسك ('+cntNum(les.q.length)+' '+cntWord(les.q.length,'سؤال','سؤالين','أسئلة','سؤال')+')</button>';
  h += '<button id="relaxTog" class="relax-tog' + (relaxOn() ? ' on' : '') + '" onclick="MDM.relaxToggle()" aria-pressed="' + (relaxOn() ? 'true' : 'false') + '">' +
    '<span class="rt-t">قراءة مريحة</span><span class="rt-s" id="relaxState">' + (relaxOn() ? 'مفتوحة' : 'مقفولة') + '</span>' +
    '<span class="sw"><i></i></span></button>';
  h += '<button id="pdfTog" class="pdf-tog" onclick="MDM.exportLessonPdf(\'' + sid + '\',\'' + les.id + '\')">' +
    '<span class="pt-t">ورقة الدرس</span><span class="pt-s" id="pdfState">PDF</span></button>';
  try { srMarkRead(sid, les.id); } catch (e) {}
  /* موضوع السن اتشال من الشاشة بالكامل: الداتا (MDM_SAN) سايبة في الملفات لحد ما تكمّل بمصادر.
     الدرس بيعرض مستواه وبس. */
  if (cmpOf(sid, les.id)) {
    var cands = cmpCandidates(sid, les.id);
    if (cands.length) h += '<button class="btn ghost" style="margin-top:12px" onclick="MDM.cmpPick(\'' + sid + '\',\'' + les.id + '\')">قارن مع درس تاني</button>';
  }
  function para(x) { return '<div class="xd-card"><div class="xd-et">' + escT(x) + '</div></div>'; }
  (les.b || []).forEach(function (b) {
    var t = b.t, x = b.x;
    if (t === 'h') { h += '<div class="xd-sect">' + escT(x) + '</div>'; return; }
    if (t === 'ul') {
      var arr = Object.prototype.toString.call(x) === '[object Array]' ? x : [x];
      h += '<div class="xd-card"><div class="xd-et"><ul class="xd-ul">' +
        arr.map(function (li) {
          var _isA = Object.prototype.toString.call(li) === '[object Array]';
          if (_isA && li.length === 2) {
            return '<li><div class="xd-pair"><span class="xd-pk">الخطأ:</span><span>' + escT(li[0]) + '</span></div>' +
              '<div class="xd-pair ok"><span class="xd-pk">✓ الصح:</span><span>' + escT(li[1]) + '</span></div></li>';
          }
          return '<li>' + escT(_isA ? li.join(' · ') : li) + '</li>';
        }).join('') + '</ul></div></div>';
      return;
    }
    if (t === 'warn') { h += '<div class="xd-card xd-warn"><div class="xd-et">' + escT(x) + '</div></div>'; return; }
    if (t === 'table') {
      var rows = Object.prototype.toString.call(x) === '[object Array]' ? x : [];
      h += '<div class="xd-card"><div class="xd-et"><table class="xd-tb">' + rows.map(function (r) {
        var cells = Object.prototype.toString.call(r) === '[object Array]' ? r : [r];
        return '<tr>' + cells.map(function (c2) { return '<td>' + escT(c2) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</table></div></div>';
      return;
    }
    if (x === undefined || x === null || x === '') return;
    h += para(Object.prototype.toString.call(x) === '[object Array]' ? x.join(' · ') : x);
  });
  var _sl = String(les.srcLine || '').trim();
  var _hasSrcList = !!(les.src_list && les.src_list.length);
  var _list = (_sl && !_hasSrcList) ? _sl.split(/\s+\+\s+|\n+/).map(function (x) { return x.trim(); }).filter(Boolean) : [];
  if (_list.length) {
    var _cnt = String(_list.length).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
    h += '<details class="srcd" style="margin-top:16px"><summary><span>المصادر</span><span class="srcc">' + _cnt + '</span></summary><div class="srcb" dir="ltr" style="text-align:left">' +
      _list.map(function (x) {
        return srcRowHTML(x, '');
      }).join('') + '</div></details>';
  }
  try {
    if (les.src_list && les.src_list.length) {
      /* المصادر في بلوك واحد ظاهر (srcd) — عشان كل مصدر يبقى <a href> جوه البلوك القياسي،
         وواحد يقدر يعدّ اللينكات بـ .srcd a[href] زي باقي الدروس */
      h += '<details class="srcd" open style="margin-top:16px"><summary>' + mi("book", 18) + '<span>المصادر</span><span class="srcc">' + cntNum(les.src_list.length) + '</span></summary><div class="srcb">';
      les.src_list.forEach(function (x, i) {
        var conf = String(x.confidence || '').trim();
        h += '<div class="xd-card" style="margin-bottom:10px">';
        var _nm = String(x.name || ''), _ti = String(x.title || ''), _se = String(x.section || '');
        var _urls = [];
        _se = String(_se).replace(/https?:\/\/\S+/g, function (uu) { _urls.push(uu.replace(/[·،,]+$/, '')); return ' '; });
        _se = _se.replace(/\s*·\s*$/, '').replace(/\s{2,}/g, ' ').trim();
        if (x.url && _urls.indexOf(String(x.url)) < 0) _urls.push(String(x.url));
        var _l2 = (_ti && _ti !== _nm) ? _ti : '';
        if (_se) _l2 += (_l2 ? ' · ' : '') + _se;
        h += srcCardLine(_nm, 'xd-et', true) + ((x.as_cited && _nm && _nm.indexOf(String(x.as_cited)) < 0 && String(x.as_cited).indexOf(_nm) < 0) ? srcCardLine('زي ما مكتوب في الدرس: ' + x.as_cited, 'xd-its', false) : '');
        if (_l2) h += srcCardLine(_l2, 'xd-its', false);
        if (conf === 'مش متأكد') {
          h += '<div class="xd-its" style="margin-top:6px">تمرين من إعداد مِضمار · مفيش مصدر متحقق للاسم ده.</div>';
        } else {
                    if (x.doi) h += '<div class="xd-its" style="margin-top:6px"><a class="srcl" href="https://doi.org/' + x.doi + '" target="_blank" rel="noopener" title="https://doi.org/' + x.doi + '" dir="rtl" style="white-space:nowrap">DOI <span dir="ltr" class="ltr-safe" style="unicode-bidi:isolate">' + x.doi + '</span> ↗</a></div>';
          (_urls || []).forEach(function (uu) {
            h += '<div class="xd-its" style="margin-top:6px"><a class="srcl" href="' + uu + '" target="_blank" rel="noopener" title="' + uu.replace(/"/g, "%22") + '" dir="rtl" style="white-space:nowrap;color:#C98B3E;text-decoration:underline">افتح المصدر ↗</a></div>';
          });
          if (conf !== 'محتمل' && x.quote_ar) h += '<div class="xd-its" dir="auto" style="margin-top:10px;line-height:1.9;unicode-bidi:plaintext;text-align:start">' + escT(nwLat(x.quote_ar)) + '</div>';
          if (conf !== 'محتمل' && x.quote) h += '<div class="xd-its" dir="ltr" style="margin-top:6px;line-height:1.7;font-size:13px;opacity:.68;text-align:left">«' + escT(x.quote) + '»</div>';
          if (x.access) {
            var _acc = String(x.access).split(/\s+—\s+/);
            h += '<div class="xd-its" style="margin-top:6px" dir="rtl">الوصول:</div>' + srcCardLine(_acc[0], 'xd-its', false);
            if (_acc.length > 1) h += srcCardLine(_acc.slice(1).join(' · '), 'xd-its', false);
          }
          if (x.license) h += '<div class="xd-its" style="margin-top:6px" dir="rtl">الترخيص:</div>' + srcCardLine(x.license, 'xd-its', false);
          if (conf === 'محتمل') h += '<div class="xd-its" style="margin-top:6px">المصدر محتمل: العنوان والـDOI بس، من غير اقتباس.</div>';
        }
        h += '</div>';
      });
      h += '</div></details>';
      try {
    h += sciQuizHTML(sid, les);
    var _nx = nextLessonOf(sid, lid);
    if (_nx) h += '<div class="xd-sect">اللي بعده</div><div class="xd-card" onclick="MDM.openSciLes(\'' + sid + '\',\'' + _nx.id + '\')" style="cursor:pointer"><div class="xd-et">' + _nx.t + '</div><div class="xd-its" style="margin-top:6px">الدرس اللي بعده في نفس القسم</div></div>';
  } catch (e) {}
  return sciShell(sec ? sec.t : 'الدرس', h);
    }
    var _st = String(les.src_source_type || '').trim();
    var _q = String(les.src_quote || '').trim();
    if (_st && _st === 'مش متأكد') {
      h += '<div class="xd-sect">المصدر</div><div class="xd-card"><div class="xd-et">تمرين من إعداد مِضمار</div>' +
           '<div class="xd-its" style="margin-top:6px">الدرس ده مبني على خبرة التدريب في مِضمار، مش على دراسة محددة.</div></div>';
    } else if (_st) {
      h += '<div class="xd-sect">المصدر</div><div class="xd-card">';
      h += '<div class="xd-et" style="line-height:1.95">' + escT(les.src_source) + '</div>';
      if (les.src_quote) h += '<div class="xd-its" style="margin-top:8px;line-height:1.95">«' + escT(les.src_quote) + '»</div>';
      if (les.src_page_or_doi) h += '<div class="xd-its" style="margin-top:6px">' + escT(les.src_page_or_doi) + '</div>';
      if (les.src_access) h += '<div class="xd-its" style="margin-top:6px">الوصول: ' + escT(les.src_access) + '</div>';
      if (les.src_license) h += '<div class="xd-its" style="margin-top:6px">الترخيص: ' + escT(les.src_license) + '</div>';
      h += '</div>';
    }
  } catch (e) {}
  try {
    h += sciQuizHTML(sid, les);
    var _nx = nextLessonOf(sid, lid);
    if (_nx) h += '<div class="xd-sect">اللي بعده</div><div class="xd-card" onclick="MDM.openSciLes(\'' + sid + '\',\'' + _nx.id + '\')" style="cursor:pointer"><div class="xd-et">' + _nx.t + '</div><div class="xd-its" style="margin-top:6px">الدرس اللي بعده في نفس القسم</div></div>';
  } catch (e) {}
  return sciShell(sec ? sec.t : 'الدرس', h);
}


/* الطبقة المرجعية: نقاط التدريب والأخطاء والكلمة والمبدأ لتمارين مختارة، مربوطة بالاسم */
function drillRefKey(x) {
 return String(x == null ? "" : x)
 .replace(/[\u200e\u200f\u061c\u0640\u064B-\u0652]/g, "")
 .replace(/[٠-٩]/g, function (c) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(c)); })
 .replace(/تلاتة|تلات/g, "ثلاث")
 .replace(/\s+/g, " ").trim();
}
var DRILL_REF_IDX = null;
function drillRef(e) {
 if (!window.MIDMAR_DRILL_REF) return null;
 if (!DRILL_REF_IDX) {
 DRILL_REF_IDX = {};
 (window.MIDMAR_DRILL_REF || []).forEach(function (r) { if (r && r.name) DRILL_REF_IDX[drillRefKey(r.name)] = r; });
 }
 return DRILL_REF_IDX[drillRefKey(e && (e.name_ar || e.name))] || null;
}
function drillPrincipleFromFields(e) {
 try {
  var F = window.MIDMAR_DRILL_FIELDS || {};
  var f = F[e && e.id];
  if (!f) return "";
  var names = (f.principle || []).map(function (x) { return x && x.name; }).filter(function (n) { return n && n !== 'غير محدد'; });
  if (!names.length) return "";
  return '<div class="xd-sect">المبدأ</div><div class="xd-card"><div class="xd-et">' + txt(names.join(' · ')) + '</div></div>';
 } catch (err) { return ""; }
}
function drillRefExe(e) {
 var r = drillRef(e);
 if (!r) return drillPrincipleFromFields(e);
 var h = "";
 if ((r.coaching_points || []).length) {
 h += '<div class="xd-sect">نقاط التدريب</div><div class="xd-card xd-tips">' +
 r.coaching_points.map(function (c) { return '<div class="xd-tip">' + mi("lightbulb", 17) + '<span>' + txt(c) + '</span></div>'; }).join("") + '</div>';
 }
 if ((r.cues || []).length) {
 h += '<div class="xd-sect">الكلمة اللي تقولها</div><div class="chips">' +
 r.cues.map(function (c) { return '<span class="chip">' + txt(c) + '</span>'; }).join("") + '</div>';
 }
 if (!r.principle) h += drillPrincipleFromFields(e);
 if (r.principle) h += '<div class="xd-sect">المبدأ</div><div class="xd-card"><div class="xd-et">' + txt(typeof r.principle === 'object' ? (Array.isArray(r.principle) ? r.principle.map(function (x) { return (x && (x.name || x.title_ar || x.id)) || ''; }).filter(Boolean).join(' · ') : (r.principle.name || r.principle.title_ar || '')) : r.principle) + '</div></div>';
 if (r.player_type) h += '<div class="xd-sect">اللاعب اللي يناسبه</div><div class="xd-card"><div class="xd-et">' + txt(r.player_type) + '</div></div>';
 if (r.age_note) h += '<div class="xd-sect">السن</div><div class="xd-card"><div class="xd-et">' + txt(r.age_note) + '</div></div>';
 if (r.equipment) h += '<div class="xd-sect">الأدوات</div><div class="xd-card"><div class="xd-et">' + txt(r.equipment) + '</div></div>';
 if (r.space_setup) h += '<div class="xd-sect">رسم الملعب</div><div class="xd-card"><div class="xd-et">' + txt(r.space_setup) + '</div></div>';
 return h;
}
function drillRefErr(e) {
 var r = drillRef(e);
 if (!r || !(r.common_errors || []).length) return "";
 return r.common_errors.map(function (x) {
 return '<div class="xd-card xd-lv"><div class="xd-lvh"><span class="xd-lvb dn">' + xdSvg("down", 16) + '</span>' + txt(x.error) + '</div>' +
 '<div class="xd-et">' + txt(x.fix) + '</div></div>';
 }).join("");
}
/* بصمة للمصدر: بتشيل التشكيل والعلامات والفواصل و«—» و«·» فروق الشكل ما تبقاش مصدرين */
function srcFingerprint(x) {
 return String(x == null ? "" : x)
 .replace(/[\u200e\u200f\u061c\u0640\u064B-\u0652]/g, "")
 .replace(/[\u0660-\u0669]/g, function (c) { return String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(c)); })
 .replace(/[^0-9A-Za-z\u0621-\u064A]+/g, "")
 .toLowerCase();
}
/* سطر المصدر: النص بيتعرض عربي بالحرف (أرقام عربية-هندية)، وكل مقطع لاتيني معزول
   في <bdi> عشان الـbidi. الرابط مايتكسرش وبينزل زرار لوحده تحت النص. */
function srcTextHtml(t) {
 var segs = t.split(/(\s*[\u00B7\u2014\u2013]\s*)/);
 var out = "";
 segs.forEach(function (x) {
  if (!x) return;
  if (/^\s*[\u00B7\u2014\u2013]\s*$/.test(x)) { out += " · "; return; }
  if (/[A-Za-z]/.test(x) && !/[\u0600-\u06FF]/.test(x)) {
   out += '<bdi dir="ltr" style="unicode-bidi:isolate">' + txt(x.replace(/^\s+|\s+$/g, "")) + '</bdi>';
   return;
  }
  /* المقطع العربي بيفضل زي ما هو من غير عزل: العزل كان بيقلب ترتيب «٥٣ و٥٤ و٥٥» */
  out += txt(x);
 });
 return out.replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
}
function srcLines(x) {
 var s = String(x == null ? "" : x);
 if (!s) return "";
 var urls = s.match(/https?:\/\/[^\s]+/g) || [];
 var text = s.replace(/https?:\/\/[^\s]+/g, "").replace(/\s*[\u00B7\u2014\u2013]\s*$/,"").replace(/\s{2,}/g," ").trim();
 text = arNum(text);
 var h = '<span class="xd-sv" style="flex:1 1 auto;min-width:0;display:block">' + (text ? srcTextHtml(text) : "");
 urls.forEach(function (u) {
  h += '<a class="srcUrl" dir="rtl" href="' + u.replace(/"/g, "%22") + '" target="_blank" rel="noopener" title="' + u.replace(/"/g, "%22") + '" ' +
   'style="display:block;margin-top:8px;white-space:nowrap;color:var(--accent);text-decoration:underline;font-size:13px">' +
   'افتح المصدر ↗</a>';
 });
 return h + '</span>';
}
function drillRefSrc(e) {
 var r = drillRef(e);
 if (r && r.source && e && e.source && srcFingerprint(r.source) === srcFingerprint(e.source)) return "";
 return (r && r.source) ? '<div class="xd-src"><span class="xd-sk">المرجع</span>' + srcLines(r.source) + '</div>' : "";
}
/* ---------- وضع تشغيل التمرين: مؤقت حقيقي على مدة التمرين + خطواته ----------
   المؤقت بيتحسب من مدة التمرين في المكتبة، مفيش رقم ثابت هنا. */
var RUN = { id: "", left: 0, total: 0, on: false, tick: null, iv: 0, ivLeft: 0 };
function runClear() { if (RUN.tick) { clearInterval(RUN.tick); RUN.tick = null; } }
function runMinOf(v) {
  var t = String(v == null ? "" : v).replace(/<[^>]*>/g, " ").replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x660); });
  var m = t.match(/[0-9]+/);
  var n = m ? parseInt(m[0], 10) : 0;
  return n > 0 ? n : 0;
}
function runFmt(sec) {
  var s = Math.max(0, Math.round(sec)), m = Math.floor(s / 60), r = s % 60;
  return toAr(m) + ':' + (r < 10 ? '٠' : '') + toAr(r);
}
function runPaint() {
  var c = document.getElementById('runClock'); if (c) c.textContent = runFmt(RUN.left);
  var p = document.getElementById('runPlay');
  if (p) p.textContent = RUN.on ? 'وقّف المؤقت' : ((RUN.left > 0 && RUN.left < RUN.total) ? 'كمّل المؤقت' : 'ابدأ المؤقت');
  var b = document.getElementById('runBar');
  if (b) b.style.width = (RUN.total ? Math.max(0, Math.min(100, 100 - (RUN.left * 100 / RUN.total))) : 0) + '%';
  var iv = document.getElementById('runIv');
  if (iv) iv.textContent = RUN.iv ? ('التبديل الجاي بعد ' + runFmt(RUN.ivLeft)) : '';
}
function runStop() { runClear(); RUN.on = false; runPaint(); }
function runToggle() {
  if (RUN.on) { runStop(); return; }
  if (!(RUN.total > 0)) { to('التمرين ده مالوش مدة مسجّلة، فالمؤقت مش هيشتغل'); return; }
  if (RUN.left <= 0) RUN.left = RUN.total;
  RUN.on = true; runClear();
  RUN.tick = setInterval(function () {
    RUN.left -= 1;
    if (RUN.iv > 0) {
      RUN.ivLeft -= 1;
      if (RUN.ivLeft <= 0) { RUN.ivLeft = RUN.iv; to('بدّل! ' + cntNum(RUN.iv) + ' ثانية خلصت'); }
    }
    if (RUN.left <= 0) { RUN.left = 0; runClear(); RUN.on = false; to('خلص وقت التمرين'); }
    runPaint();
  }, 1000);
  runPaint();
}
function runReset() { runClear(); RUN.on = false; RUN.left = RUN.total; runPaint(); }
function runView(id) {
  var e = libDrill(id);
  var hd = '<div class="xd-hd"><button class="xd-back" onclick="MDM.back()">' + ti('back', 22) + '</button><div class="xd-hd-t">وضع التشغيل</div><span class="xd-hd-b"></span></div>';
  if (!e) return '<div class="xd">' + hd + emptyBox("content", "التمرين مش موجود", "التمرين ده مش في المكتبة، فمفيش حاجة تتشغّل.") + '</div>';
  if (RUN.id !== id) { runClear(); RUN.id = id; RUN.total = runMinOf(e.duration) * 60; RUN.left = RUN.total; RUN.on = false; }
  var mins = runMinOf(e.duration);
  var steps = (e.steps || []).filter(function (x) { return x !== undefined && x !== null && String(x).trim() !== ""; });
  var h = '<div class="xd runV">' + hd;
  h += '<h1 class="xd-title">' + txt(e.name_ar || e.id) + '</h1>';
  h += '<div class="runClockBox"><span class="runClock" id="runClock">' + runFmt(RUN.left) + '</span>' +
    '<div class="runTrack"><span class="runFill" id="runBar" style="width:' + (RUN.total ? Math.max(0, Math.min(100, 100 - (RUN.left * 100 / RUN.total))) : 0) + '%"></span></div>' +
    '<div class="runBtns"><button class="btn" id="runPlay" onclick="MDM.runToggle()">' + (RUN.on ? 'وقّف المؤقت' : ((RUN.left > 0 && RUN.left < RUN.total) ? 'كمّل المؤقت' : 'ابدأ المؤقت')) + '</button>' +
    '<button class="btn ghost" onclick="MDM.runReset()">صفّر</button></div>' +
    '<div class="runNote">' + (mins ? ('المؤقت على ' + cntNum(mins) + ' دقيقة، وده وقت التمرين المسجّل في المكتبة. شغال من غير نت.') : 'التمرين ده مالوش مدة مسجّلة في المكتبة.') + '</div>' +
    '<div class="runBtns" style="margin-top:10px"><button class="btn ghost" id="runIvBtn" onclick="MDM.runIv(60)">' + (RUN.iv ? 'اقفل مؤقت التبديل' : 'مؤقت تبديل · ٦٠ ثانية') + '</button>' +
    '<span class="runNote" id="runIv" style="margin:0;align-self:center">' + (RUN.iv ? ('التبديل الجاي بعد ' + runFmt(RUN.ivLeft)) : '') + '</span></div></div>';
  if (steps.length) {
    h += '<div class="xd-sect">خطوات التنفيذ</div>';
    h += steps.map(function (s, i) {
      var sp = xdSplit(s);
      return '<div class="xd-step"><span class="xd-num">' + toAr(i + 1) + '</span>' +
        '<div class="xd-sb"><div class="xd-sh">' + sp[0] + '</div>' + (sp[1] ? '<div class="xd-sd">' + sp[1] + '</div>' : '') + '</div></div>';
    }).join("");
  }
  h += '<button class="btn wide ghost" style="margin-top:14px" onclick="MDM.back()">رجوع للتمرين</button>';
  return h + '</div>';
}
/* ---------- رسم التمرين المتحرك (موديول الأنيميشن) ---------- */
function animPlanDrill(e) {
  var L = window.PLAN_LIB || [], nm = String((e && (e.name_ar || e.name)) || '').trim();
  if (!nm) return null;
  for (var i = 0; i < L.length; i++) {
    var d = L[i];
    if (!d) continue;
    if (String(d.name || '').trim() === nm) return d;
    if (d.nameEn && e.name_en && String(d.nameEn).toLowerCase() === String(e.name_en).toLowerCase()) return d;
  }
  return null;
}
/* لوحات التمرين: معرّف التمرين → SVG جاهزة. الداتا في ملف لوحده (drill-boards-data.js)
   عن طريق drill-boards.js. لو مفيش داتا خالص، الرسمة القديمة بتفضل زي ما هي. */
function mdmBoardEsc(t) {
 return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function mdlBoardsReady() {
 try {
  if (window.MDM_BOARDS && typeof window.MDM_BOARDS.ready === "function" && window.MDM_BOARDS.ready()) return true;
  return !!(window.MIDMAR_DRILL_BOARDS && typeof window.MIDMAR_DRILL_BOARDS === "object");
 } catch (e) { return false; }
}
function mdlBoardFor(id) {
 try {
  if (window.MDM_BOARDS && typeof window.MDM_BOARDS.get === "function") {
   var _h = window.MDM_BOARDS.get(id);
   if (_h) return _h;
  }
 } catch (e) {}
 var B = window.MIDMAR_DRILL_BOARDS || {};
 var b = B[id];
 if (!b) return "";
 var svg = typeof b === "string" ? b : String(b.svg || "");
 if (!svg) return "";
 var cap = (typeof b === "object" && b && b.caption) ? String(b.caption) : "";
 return '<div class="figpanel mdl-board">' + svg + (cap ? '<div class="figcap">' + mdmBoardEsc(cap) + '</div>' : '') + '</div>';
}
try {
 if (!window.MDM_BOARDS && !window.MIDMAR_DRILL_BOARDS && !window.__mdmBoardsAsked) {
  window.__mdmBoardsAsked = 1;
  var _bs = document.createElement('script');
  _bs.src = 'data/library/drill-boards.js';
  _bs.async = true;
  document.head.appendChild(_bs);
 }
} catch (e) {}
function animHostFor(id, e) {
  if (!window.MIDMAR_ANIM) return '';
  var pl = animPlanDrill(e);
  /* كارت الموديول بيظهر بس لما يكون عنده sp بيرسم منه؛ غير كده الرسمة القديمة أو سطر الحقيقة */
  if (!pl || !(pl.sp && pl.sp.length)) return '';
  return '<div class="danim" data-id="' + String(id).replace(/"/g, '') + '"></div>';
}
function animBoot() {
  if (!window.MIDMAR_ANIM) return;
  var hosts = document.querySelectorAll('.danim[data-id]');
  for (var i = 0; i < hosts.length; i++) {
    var host = hosts[i];
    if (host.getAttribute('data-done')) continue;
    var e = libDrill(host.getAttribute('data-id'));
    var pl = e ? animPlanDrill(e) : null;
    if (!pl) continue;
    var _libA = mdlLibAge(host.getAttribute('data-id'));
    if (_libA) { try { var _cp = {}, _q; for (_q in pl) _cp[_q] = pl[_q]; _cp.ages = _libA; pl = _cp; } catch (_e1) {} }
    host.setAttribute('data-done', '1');
    try {
      window.MIDMAR_ANIM.mount(host, pl);
      /* لو الموديول مردش رسم (مفيش sp كفاية) نرجّع رسمة التطبيق الكريمي بدل ما نسيب كارت فاضي */
      if (!host.querySelector('svg') && e && typeof window.MIDMAR_DRILL_FIG === 'function') {
        host.remove();
        var med = document.getElementById('xd-media');
        if (med) med.insertAdjacentHTML('afterbegin', window.MIDMAR_DRILL_FIG(e));
      }
    } catch (err) { host.removeAttribute('data-done'); }
  }
}

/* حقول التمرين الإضافية (المكتبة): القدرة · الفئة العمرية · الإعداد · الحمل · المفتاح · المبدأ */

/* تمارين الدرس من مكتبة التمارين (MIDMAR_LESSON_DRILLS) */
function dclean(x) {
  var t = String(x == null ? '' : x);
  t = t.replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ');
  return t.replace(/\s+/g, ' ').trim();
}
function dplain(x) {
  if (x == null) return '';
  if (typeof x === 'string') return dclean(x);
  if (typeof x === 'number') return String(x).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[+c]; });
  if (Array.isArray(x)) return x.map(dplain).filter(Boolean).join(' · ');
  if (typeof x === 'object') return Object.keys(x).map(function (k) { var v = x[k]; return (typeof v === 'object' ? dplain(v) : dclean(v)); }).filter(Boolean).join(' · ');
  return dclean(String(x));
}
function lesc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" })[c]; }); }

/* ---------- فيديوهات (أقسام · دروس) ودروس الوحدة ---------- */
function mdmYtEmbed(vid) {
  if (!vid) return '';
  return '<div class="secVidWrap" style="position:relative;width:100%;height:220px;min-height:220px;border-radius:12px;overflow:hidden;background:#000;margin-top:8px">' +
    '<iframe data-mdm-yt="1" src="https://www.youtube-nocookie.com/embed/' + lesc(vid) + '?rel=0" ' +
    'style="position:absolute;top:0;left:0;width:100%;height:220px;min-height:220px;border:0;display:block" ' +
    'allow="accelerometer;autoplay;encrypted-media;gyroscope;picture-in-picture" allowfullscreen></iframe></div>';
}
function lessonDoneBlock(id) {
  var dn = false;
  try { dn = isDoneK('lesson', id); } catch (e) { dn = !!state.doneL[id]; }
  if (dn) return '<div class="card" style="margin-top:14px;text-align:center"><div class="ttl">الدرس ده متعلّم «تم»</div></div>';
  return '';
}
function lessonVideoBlock(id) {
  var V = (window.MIDMAR_LESSON_VIDEOS || {})[id];
  if (!V || !V.v) return '';
  var h = '<div class="card" style="margin-top:12px"><div class="ttl">فيديو الدرس</div>';
  var meta = [lesc(dclean(V.t)), lesc(dclean(V.ch)), (V.min ? cntNum(Math.round(V.min)) + ' دقيقة' : '')].filter(Boolean).join(' · ');
  if (meta) h += '<div class="muted" style="margin:6px 0;line-height:1.8">' + meta + '</div>';
  h += mdmYtEmbed(V.v) + '</div>';
  return h;
}
function sectionVideoBlock(name) {
  var _n = String(name || '').trim();
  var MAP = {};
  try {
    [window.MIDMAR_SECTION_VIDEOS, window.MDM_SECTION_VIDEOS, window.MDM_SECTION_YT].forEach(function (src) {
      if (!src) return;
      Object.keys(src).forEach(function (k) {
        var v = src[k];
        if (!v) return;
        if (Object.prototype.toString.call(v) !== "[object Array]") v = [v];
        v = v.map(function (x) {
          return { videoId: x.videoId || x.video_id || x.id || "", title: x.title || x.t || "", channel: x.channel || x.ch || "", duration: x.duration || x.dur || "", why: x.why || x.ar_what || "", url: x.url || "" };
        }).filter(function (x) { return !!x.videoId; });
        if (!v.length) return;
        var kk = String(k).indexOf("|") >= 0 ? String(k).split("|").pop() : String(k);
        if (!MAP[kk]) MAP[kk] = v;
      });
    });
  } catch (e) { console.warn("secVid maps", e && e.message); }
  var AL = window.MIDMAR_SECTION_VIDEO_ALIAS || {};
  function _k(x) {
    return String(x == null ? '' : x).replace(/[\u064B-\u0652\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/\s+/g, '').trim();
  }
  var A = MAP[_n];
  if ((!A || !A.length) && AL[_n]) A = MAP[AL[_n]];
  if (!A || !A.length) {
    var kn = _k(_n), hit = null;
    Object.keys(MAP).forEach(function (k) { if (!hit && _k(k) === kn) hit = k; });
    if (!hit) Object.keys(AL).forEach(function (k) { if (!hit && _k(k) === kn && MAP[AL[k]]) hit = AL[k]; });
    if (!hit) Object.keys(MAP).forEach(function (k) { if (!hit && kn && (_k(k).indexOf(kn) >= 0 || kn.indexOf(_k(k)) >= 0)) hit = k; });
    if (hit) A = MAP[hit];
  }
  if (!A || !A.length) return '';
  var v = A[0];
  var h = '<div class="secVid"><div class="secVidH">فيديو القسم' + (v.duration ? ' · ' + lesc(dplain(v.duration)) : '') + '</div>';
  var meta = [dclean(v.title), dclean(v.channel)].filter(Boolean).join(' · ');
  if (meta) h += '<div class="muted" style="margin:6px 0;line-height:1.8">' + lesc(meta) + '</div>';
  if (v.why) h += '<div class="muted" style="margin:6px 0;line-height:1.8">' + lesc(dclean(v.why)) + '</div>';
  h += mdmYtEmbed(v.videoId) + '</div>';
  return h;
}
function unitLessonsBlock(uid) {
  var U = (window.MIDMAR_UNIT_LESSONS || {})[uid];
  if (!U || !(U.lessons || []).length) return '';
  var h = '<div class="card" style="margin-top:12px"><div class="ttl">دروس الوحدة · ' + cntNum(U.lessons.length) + '</div>';
  if (U.why) h += '<div class="muted" style="margin:6px 0;line-height:1.8">' + lesc(U.why) + '</div>';
  h += U.lessons.map(function (lid) {
    var t = '';
    try { t = lessonTitle(lid) || ''; } catch (e) { t = ''; }
    return '<div class="row" onclick="MDM.openCLesson(\'' + String(lid).replace(/'/g, '') + '\')"><div><div class="ttl">' + lesc(dplain(t || lid)) + '</div>' +
      '<div class="sub" dir="ltr">' + lesc(lid) + '</div></div><span>‹</span></div>';
  }).join('');
  return h + '</div>';
}


/* ---------- قوانين اللعبة (IFAB 2026/27) ---------- */
function lawsData() {
  var D = window.MIDMAR_LAWS || null;
  if (!D) return [];
  return (D.laws || []).slice().sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
}
function lawsView() {
  var L = lawsData();
  var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>قوانين اللعبة</h1>';
  var meta = (window.MIDMAR_LAWS || {}).meta || {};
  h += '<div class="muted" style="margin-bottom:10px;line-height:1.8">' + cntNum(L.filter(function (x) { return x.kind !== 'annex'; }).length) + ' قانون + ملحق · مصدر: ' + lesc(meta.source || 'IFAB 2026/27') + '</div>';
  h += L.map(function (x) {
    var t = (x.kind === 'annex' ? 'ملحق · ' : 'قانون ' + toAr(x.number) + ' · ') + (x.title || '');
    var sub = (x.tagline || '') + (x.changed_2627 ? ' · فيه تعديل ٢٠٢٦/٢٧' : '');
    return '<div class="row" onclick="MDM.openLaw(\'' + x.id + '\')"><div><div class="ttl">' + lesc(dplain(t)) + '</div>' +
      (sub ? '<div class="sub">' + lesc(dplain(sub)) + '</div>' : '') + '</div><span>‹</span></div>';
  }).join('');
  return h;
}
function lawView(id) {
  var x = null;
  lawsData().forEach(function (y) { if (y.id === id) x = y; });
  var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>';
  if (!x) return h + '<h1>القانون مش موجود</h1>';
  h += '<h1>' + lesc(dplain((x.kind === 'annex' ? 'ملحق · ' : 'قانون ' + toAr(x.number) + ' · ') + (x.title || ''))) + '</h1>';
  if (x.tagline) h += '<div class="muted" style="margin-bottom:8px">' + lesc(dplain(x.tagline)) + '</div>';
  if (x.changed_2627 && x.change_note) h += '<div class="fnote" style="margin-top:6px">تعديل ٢٠٢٦/٢٧</div><div class="inbox">' + lesc(dplain(x.change_note)) + '</div>';
  (x.sections || []).forEach(function (sec) {
    h += '<div class="card" style="margin-top:12px"><div class="ttl">' + lesc(dplain(sec.title || '')) + '</div>';
    (sec.body || []).forEach(function (t) { h += '<div style="line-height:1.9;margin-top:8px">' + lesc(dplain(t)) + '</div>'; });
    var v = sec.verdicts || null;
    if (v) {
      (v.right || []).forEach(function (t) { h += '<div style="line-height:1.9;margin-top:8px">✓ ' + lesc(dplain(t)) + '</div>'; });
      (v.wrong || []).forEach(function (t) { h += '<div style="line-height:1.9;margin-top:8px;color:var(--muted)">✗ ' + lesc(dplain(t)) + '</div>'; });
    }
    h += '</div>';
  });
  var q = x.quiz || null;
  if (q && (q.options || []).length) {
    h += '<div class="card" style="margin-top:12px"><div class="ttl">' + lesc(dplain(q.question || '')) + '</div>';
    h += (q.options || []).map(function (o, i) {
      var ok = (i === q.correct);
      return '<div style="line-height:1.9;margin-top:8px">' + (ok ? '✓ ' : '· ') + lesc(dplain(o)) + '</div>';
    }).join('');
    if (q.why) h += '<div class="muted" style="margin-top:10px;line-height:1.8">' + lesc(dplain(q.why)) + '</div>';
    h += '</div>';
  }
  return h;
}

function lessonExtras(id) {
  var h = "";
  try { h += lessonRefsBlock(id); } catch (e) {}
  try { h += lessonDrillsBlock(id); } catch (e) {}
  try { h += lessonVideoBlock(id); } catch (e) {}
  try { h += lessonDoneBlock(id); } catch (e) { console.warn('lessonDone', e && e.message); }
  return h;
}
function lessonDrillsBlock(id) {
  var L = window.MIDMAR_LESSON_DRILLS || {};
  var e = L[id];
  if (!e || !(e.drills || []).length) return '';
  var nm = e.title || e.subj || '';
  var h = '<div class="card" style="margin-top:12px"><div class="ttl">تمارين درس: ' + lesc(dplain(nm)) + ' · ' + cntNum(e.drills.length) + '</div>';
  e.drills.forEach(function (d) {
    h += '<div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:10px">' +
      '<div style="line-height:1.9">' + lesc(dplain(d.name)) + ' <span class="muted" dir="ltr">' + lesc(dplain(d.id)) + '</span></div>' +
      '<button class="mpBtn" style="flex:0 0 auto" onclick="MDM.openExercise(\'' + String(d.id || '').replace(/'/g, '') + '\')">افتح</button></div>';
  });
  h += '</div>';
  return h;
}
try { window.sectionVideoBlock = sectionVideoBlock; window.mdmYtEmbed = mdmYtEmbed; window.lessonVideoBlock = lessonVideoBlock; window.unitLessonsBlock = unitLessonsBlock; } catch (e) {}
try { window.__dbg_ldb = lessonDrillsBlock; window.__dbg_dfc = dayFocusCard; window.__dbg_dre = drillRefExe; } catch (e) {}

/* صوت التمرين المسجّل: ٥٩٤ ملف في audio/drill — الترقيم على ترتيب الفهرس */
function drillVoiceSlug(id) {
  var idx = (window.LIB && LIB.drillIndex) || [];
  for (var i = 0; i < idx.length; i++) if (idx[i] && idx[i].id === id) return 'd' + ('0000' + (i + 1)).slice(-4);
  return '';
}
function mdlLibAge(id) {
 var cs = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {};
 for (var k in cs) {
  var dr = (cs[k] && cs[k].drills) || [];
  for (var i = 0; i < dr.length; i++) if (dr[i] && dr[i].id === id) return String(dr[i].age || "");
 }
 return "";
}
function drillFieldsCard(id) {
  var F = window.MIDMAR_DRILL_FIELDS || {};
  var f = F[id];
  if (!f) return '';
  var h = '';
  function row(t, v) { return v ? '<div style="line-height:1.9;margin-top:6px"><b>' + t + ':</b> ' + v + '</div>' : ''; }
  var ab = f.ability || {};
  var abTxt = '';
  if (ab.primary) {
    abTxt = lesc(dplain(ab.primary)) + (ab.focus != null ? ' ' + dplain(ab.focus) + '٪' : '');
    (ab.also || []).forEach(function (x) { abTxt += ' · ' + lesc(dplain(x.ability)) + (x.weight != null ? ' ' + dplain(x.weight) + '٪' : ''); });
  }
  var ap = f.age_phase || {}, su = f.setup || {}, lo = f.load || {};
  h += '<div class="card" style="margin-top:12px"><div class="ttl">تفاصيل التمرين</div>';
  h += row('القدرة', abTxt ? lesc(abTxt) : '');
  if (ab.why) {
    var _why = String(ab.why).replace(/^هدف التمرين في الداتا:\s*/, 'الهدف من التمرين: ').replace(/^مفيش دليل على قدرة في نص التمرين$/, 'مفيش قدرة محددة موثقة في نص التمرين');
    h += '<div class="muted" style="line-height:1.9;margin-top:4px">' + lesc(_why) + '</div>';
  }
  var _band = String(ap.band || '').trim(), _ages = String(ap.ages || '').trim();
  /* مصدر واحد للسن: حزمة المكتبة (midmar-library.js). MIDMAR_DRILL_FIELDS سجل قديم ومش مصدر سن. */
  var _libAge = "";
  try {
   var _cs2 = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.centers) || {}, _kk, _dd, _ii;
   for (_kk in _cs2) {
    _dd = (_cs2[_kk] || {}).drills || [];
    for (_ii = 0; _ii < _dd.length; _ii++) { if (_dd[_ii] && _dd[_ii].id === id) { _libAge = String(_dd[_ii].age || ""); break; } }
    if (_libAge) break;
   }
  } catch (e) {}
  var _nz = function (s) { return String(s).replace(/\s+/g, '').replace(/سنة/g, ''); };
  var _ageTxt = '';
  if (_band && _ages) {
    if (_nz(_ages).indexOf(_nz(_band)) === 0 || _nz(_band).indexOf(_nz(_ages)) === 0) _ageTxt = (_nz(_ages).length >= _nz(_band).length ? _ages : _band);
    else _ageTxt = _band + ' · ' + _ages;
  } else _ageTxt = _band || _ages;
  if (_libAge) _ageTxt = _libAge;
  var _am = ((String(_ageTxt).match(/إلى/g) || []).length > 1 || /[·\/]/.test(String(_ageTxt))) ? null : String(_ageTxt).match(/([٠-٩0-9]+)\s*(?:إلى|–|-)\s*([٠-٩0-9]+)/);
  if (_am) _ageTxt = _am[1] + ' إلى ' + _am[2] + ' سنة';
  h += row('الفئة العمرية', lesc(_ageTxt));
  if (ap.note) h += '<div class="muted" style="line-height:1.9;margin-top:4px">' + lesc(String(ap.note)) + '</div>';
  h += row('عدد اللاعبين', su.players ? lesc(String(su.players)) : '');
  h += row('المساحة', su.area ? lesc(String(su.area)) : '');
  h += row('الأدوات', (su.equipment && su.equipment.length) ? lesc(su.equipment.join(' · ')) : '');
  var _basis = String(lo.basis || '').replace(/^تقدير تقريبي من المساحة والمدة:\s*/, 'تقدير تقريبي من المساحة والمدة: ').replace(/\bمدة\b/, 'المدة');
  h += row('الحمل', lo.level ? lesc(String(lo.level)) + (_basis ? ' — ' + lesc(_basis) : '') : '');
  if (lo.progression) h += '<div class="muted" style="line-height:1.9;margin-top:4px">التصعيد: ' + lesc(String(lo.progression)) + '</div>';
  if (f.key) h += row('المفتاح', lesc(String(f.key)));
  if (f.key_src) h += '<div class="muted" style="line-height:1.9;margin-top:2px">' + lesc(String(f.key_src)) + '</div>';
  var _pnames = (f.principle || []).map(function (x) { return x && x.name; }).filter(function (n) { return n && n !== 'غير محدد'; });
  if (_pnames.length) h += row('المبدأ', lesc(_pnames.join(' · ')));
  h += '</div>';
  return h;
}
function exerciseView(id) {
  var D = LIB.schema.drill;
  var e = libDrill(id);
  if (!e) {
    var st = ensureLoaded(id, "drill", function () { if (state.route.n === "exercise" && state.route.id === id) render(); });
    var hh = '<div class="xd"><div class="xd-hd"><button class="xd-back" onclick="MDM.back()">' + ti('back', 22) + '</button><div class="xd-hd-t"></div><span class="xd-hd-b"></span></div>';
    if (st === "missing") return hh + emptyBox("content", "التمرين مش في الفهرس", "الفهرس هو اللي بيقول كل تمرين تابع لأنهي مركز. التمرين ده مش مسجّل فيه. ") + '</div>';
    if (st === "loaded") return hh + '</div>';
    return hh + '<div class="xd-mut">بيحمّل…</div></div>';
  }
  /* مصدر واحد للسن: حزمة المكتبة. بنشتغل على نسخة عشان الداتا الأصلية متتلمسش */
  var _libAge0 = mdlLibAge(id);
  if (_libAge0) { try { var _cp0 = {}, _q0; for (_q0 in e) _cp0[_q0] = e[_q0]; _cp0.ages = _libAge0; _cp0.age = _libAge0; e = _cp0; } catch (_e0) {} }
  var fav = state.favs.indexOf(id) >= 0;
  var nm = e.name_ar || e.id;
  /* رسمة واحدة بس لكل تمرين: لو الموديول بيرسم (عنده sp) الرسمة القديمة متظهرش */
  var _pl = animPlanDrill(e);
  var _hasSp = !!(_pl && _pl.sp && _pl.sp.length);
  var fig = (_hasSp ? "" : (typeof window.MIDMAR_DRILL_FIG === "function" ? window.MIDMAR_DRILL_FIG(e) : "")).replace(/[\s\u00A0\u200e\u200f]*—[\s\u00A0\u200e\u200f]*/g, " · ");

  var h = '<div class="xd">';
  h += '<div class="xd-hd"><button class="xd-back" onclick="MDM.back()">' + ti('back', 22) + '</button>' +
    '<div class="xd-hd-t"></div>' +
    '<button class="xd-hd-b' + (fav ? " on" : "") + '" onclick="MDM.fav(\'' + id + '\')">' + xdSvg("heart", 21) + '</button></div>';

  h += xdTabs("det");

  var _board = mdlBoardFor(id);
  var _med = _board ? _board : (mdlBoardsReady() ? "" : (animHostFor(id, e) + (fig || '')));
  if (_med) h += '<div class="xd-media" id="xd-media">' + _med + '</div>';
  h += '<h1 class="xd-title">' + nm + (window.MDM_STATUS && e ? MDM_STATUS.badge(e) : '') + '</h1>';
  h += drillFieldsCard(id);
  (function () { try {
    var _slug = drillVoiceSlug(id);
    if (_slug && window.MDM_VOICE && MDM_VOICE.has && MDM_VOICE.has('drill', _slug)) {
      h += '<div style="margin-top:10px"><button class="mpBtn" onclick="MDM.drillVoice(\'' + id + '\')">اسمّع شرح التمرين</button></div>';
    }
  } catch (e) {} })();
  var _terms = e.term_en ? (Array.isArray(e.term_en) ? e.term_en : [e.term_en]) : [];
  var _pron = e.pron_ar ? (Array.isArray(e.pron_ar) ? e.pron_ar : [e.pron_ar]) : [];
  if (_terms.length) {
    var _extra = _terms.length > 3 ? _terms.length - 3 : 0;
    if (_extra) _terms = _terms.slice(0, 3);
    var _parts = _terms.map(function (t, i) {
      var pr = _pron[i] || '';
      return '<span class="xd-term-en" dir="ltr" style="unicode-bidi:isolate">' + txt(t) + '</span>' + (pr ? ' · تُنطق: <span class="xd-term-pr">' + txt(pr) + '</span>' : '');
    });
    h += '<div class="xd-term">' + _parts.join(' · ') + (_extra ? ' <span class="xd-term-more">+' + _extra + '</span>' : '') + '</div>';
  }
  if (e.src_line) {
    var _sl = fmtScalar(e.src_line), _lbl = "", _body = _sl;
    var _mm = _sl.match(/^(المصدر:|مصدر محتمل:)\s*(.+)$/);
    if (_mm) { _lbl = _mm[1]; _body = _mm[2]; }
    var _ar = /^[\u0600-\u06FF\s0-9\u0660-\u0669().،:\-—]+$/.test(_body);
    if (_ar) {
      h += '<div class="muted" style="font-size:14px;line-height:1.9;margin:-2px 0 10px;text-align:right">' + _lbl + (_lbl ? ' ' : '') + _body + '</div>';
    } else {
      if (_lbl) h += '<div class="muted" style="font-size:13px;line-height:1.7;margin:-2px 0 2px;text-align:right">' + _lbl + '</div>';
      var _cite = '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block;text-align:left">' + _body + '</span>';
      if (e.src_url) _cite = '<a href="' + e.src_url + '" target="_blank" rel="noopener" style="color:#C98B3E;text-decoration:underline">' + _cite + '</a>';
      h += '<div class="muted" style="font-size:14px;line-height:1.9;margin:0 0 4px;text-align:left;direction:ltr">' + _cite + '</div>';
      if (e.src_license) h += '<div class="muted" style="font-size:13px;line-height:1.7;margin:0 0 10px;text-align:right">' + fmtScalar(e.src_license) + '</div>';
    }
  }
  h += '<div id="xd-det">';
  /* الهدف بيظهر مرة واحدة جوه كارت «الفايدة» (بيحسّن) — مفيش سطر هدف مجرّد فوقه */

  var _imp = drillImprove(e), _rsn = drillReason(e);
  if (_imp || _rsn) h += '<div class="xd-card" style="margin-top:8px;padding:12px"><div class="muted" style="font-weight:700;margin-bottom:4px">الفايدة</div>' +
   (_imp ? '<div class="xd-et">' + escT(_imp) + '</div>' : '') +
   (_rsn ? '<div class="xd-et" style="margin-top:6px;color:#8A4A12">الموقف اللي بينفعه: ' + escT(_rsn) + '</div>' : '') + '</div>';
  var chips = "";
  if (xdHas(e.duration)) chips += '<span class="xd-chip">' + mi("timer", 15) + '<span>' + fmtScalar(e.duration) + '</span></span>';
  if (xdHas(e.phase)) chips += '<span class="xd-chip">' + mi("flag", 15) + '<span>' + fmtScalar(e.phase) + '</span></span>';
  if (xdHas(e.age)) chips += '<span class="xd-chip">' + mi("groups", 15) + '<span>' + fmtScalar(e.age) + '</span></span>';
  if (chips) h += '<div class="xd-chips">' + chips + '</div>';
  h += '<button class="xd-primary" onclick="MDM.runDrill(\'' + id + '\')"><span class="xd-pi">' + ti("play", 17) + '</span><span>ابدأ التمرين</span></button>';
  h += '<button class="xd-act" style="width:100%;min-height:56px;margin-top:8px;font-size:19px;justify-content:center" onclick="MDM.pitch()">' + (state.pitch ? 'رجوع للوضع العادي' : 'وضع الملعب') + '</button>';
  var _ak = planDayKey(0) + '|' + id;
  var _att = Number((state.att || {})[_ak]);
  if (!(_att > 0)) _att = leadNum(e.players) || 0;
  h += '<div class="xd-act" style="width:100%;min-height:56px;margin-top:8px;justify-content:space-between;gap:10px">' +
    '<button class="btn ghost" style="min-width:56px;min-height:48px;line-height:1" onclick="MDM.att(\'' + id + '\',\'dec\')" aria-label="أقل">' + xdSvg("minus", 20) + '</button>' +
    '<span style="font-size:16px">اللاعبين الحاضرين: <b style="font-size:19px">' + toAr(_att) + '</b></span>' +
    '<button class="btn ghost" style="min-width:56px;min-height:48px;line-height:1" onclick="MDM.att(\'' + id + '\',\'inc\')" aria-label="أكتر">' + xdSvg("plus", 20) + '</button></div>';
  h += '<div class="xd-acts">' +
    '<button class="xd-act' + (fav ? " on" : "") + '" onclick="MDM.fav(\'' + id + '\')">' + xdSvg("heart", 18) + '<span>' + (fav ? "محفوظ" : "حفظ") + '</span></button>' +
    '<button class="xd-act" onclick="MDM.sbAdd(\'' + id + '\')">' + xdSvg("plus", 18) + '<span>إضافة للخطة</span></button></div>';
  h += '</div>';

  h += '<div class="xd-panel" id="xd-p-det">';
  var _absent = function (v) { return xdHas(v) ? v : ""; };
  var facts = xdFact("اللاعبون", _absent(e.players), "groups") + xdFact("المساحة", _absent(e.area), "square_foot") +
    xdFact("الأدوات", _absent(e.equipment), "handyman") + xdFact("الشدة", e.intensity, "speed") +
    xdFact("المقاس", (function () { var sh = shapeWH(e); if (sh && sh.w && sh.h) return (cntNum(sh.w) + " في " + cntNum(sh.h) + " " + (sh.unit || "ياردة")); var st = e.size_text ? String(e.size_text) : ""; if (!st || /مش محدد|غير محدد|مش متاح/.test(st)) return ""; return st; })(), "stadium");
  if (facts) h += '<div class="xd-card xd-facts">' + facts + '</div>';
  if (xdHas(e.source) && String(e.source).indexOf("\u0000") < 0) h += '<div class="xd-src"><span class="xd-sk">المصدر</span>' + srcLines(e.source) + '</div>';
  h += drillRefSrc(e);
  h += '</div>';

  h += '<div class="xd-panel" id="xd-p-exe" hidden>';
  var steps = (e.steps || []).filter(function (x) { return x !== undefined && x !== null && String(x).trim() !== ""; });
  if (steps.length) {
    h += '<div class="xd-sect">خطوات التنفيذ</div>';
    h += steps.map(function (s, i) {
      var sp = xdSplit(s);
      return '<div class="xd-step"><span class="xd-num">' + toAr(i + 1) + '</span>' +
        '<div class="xd-sb"><div class="xd-sh">' + sp[0] + '</div>' + (sp[1] ? '<div class="xd-sd">' + sp[1] + '</div>' : '') + '</div></div>';
    }).join("");
  }
  if (xdHas(e.coaching_points)) {
    var cps = String(e.coaching_points).split(/\s*[·•]\s*/).filter(Boolean);
    h += '<div class="xd-sect">نقاط المدرب</div><div class="xd-card xd-tips">' +
      cps.map(function (c) { return '<div class="xd-tip">' + mi("lightbulb", 17) + '<span>' + fmtScalar(c) + '</span></div>'; }).join("") + '</div>';
  }
  h += drillRefExe(e);
  if (xdHas(e.start_position)) h += '<div class="xd-sect">وضع البداية</div><div class="xd-card"><div class="xd-et">' + fmtScalar(e.start_position) + '</div></div>';
  h += '</div>';

  h += '<div class="xd-panel" id="xd-p-err" hidden>';
  var errH = xdErrs(e);
  var _refErr = (errH ? "" : drillRefErr(e)); if (_refErr) errH = _refErr;
  h += '<div class="xd-sect">الأخطاء الشائعة والتصحيح</div>';
  h += errH || '<div class="xd-card"><div class="xd-et">التمرين ده لسه من غير أخطاء مسجّلة. سجّل أول ملاحظة بعد أول تنفيذ. </div></div>';
  h += '</div>';

  h += '<div class="xd-panel" id="xd-p-dev" hidden>';
  h += '<div class="xd-sect">التطور والتدرج</div>';
  if (xdHas(e.progression)) h += '<div class="xd-card xd-lv"><div class="xd-lvh"><span class="xd-lvb up">' + mi("trending_up", 17) + '</span>أصعب</div><div class="xd-et">' + fmtScalar(xdNoSrc(e.progression)) + '</div></div>';
  if (xdHas(e.regression)) h += '<div class="xd-card xd-lv"><div class="xd-lvh"><span class="xd-lvb dn">' + xdSvg("down", 16) + '</span>أسهل</div><div class="xd-et">' + fmtScalar(xdNoSrc(e.regression)) + '</div></div>';
  if (xdHas(e.success)) h += '<div class="xd-card xd-lv"><div class="xd-lvh"><span class="xd-lvb ok">' + mi("verified", 17) + '</span>معايير النجاح</div><div class="xd-et">' + fmtScalar(e.success) + '</div></div>';
  h += '</div>';

  h += xdRate(e);
  var shown = { pitch_shape_m: 1, topics: 1, stage: 1, unit_topic: 1, topic: 1, id: 1, name_ar: 1, name: 1, name_en: 1, birth_years: 1, pitch: 1, blocks: 1, block: 1, minutes: 1, players_n: 1, unit_topic: 1, goal: 1, phase: 1, age: 1, duration: 1, players: 1, area: 1, equipment: 1, intensity: 1, steps: 1, coaching_points: 1, progression: 1, regression: 1, success: 1, start_position: 1, errPairs: 1, err: 1, video: 1, pitch_shape: 1, rect: 1, gate: 1, type: 1, kind: 1, entry_type: 1, source_tag: 1, source: 1 };
  /* قايمة بيضاء: مفيش حقل بيتعرض غير اللي مكتوب هنا بالاسم. أي مفتاح جديد = مش بيتعرض. */
  var rest = [];
  XD_REST_ALLOW.forEach(function (k) {
    if (e[k] === undefined || e[k] === null || e[k] === "") return;
    if (mdmRawEnum(e[k])) return;
    var lab = XD_REST_LABELS[k] || "";
    if (!lab) return;
    rest.push(fieldRow({ key: k, ar: lab, type: "" }, k === "age" ? displayAge(e) : e[k]));
  });
  if (rest.length) h += '<div class="xd-card xd-rest">' + rest.join("") + '</div>';
  h += (typeof drillExtras === "function" ? drillExtras(e.id) : "");
  h += (typeof drillVideos === "function" ? drillVideos(e.id) : "");
  var isDone = drillIsDone(e.id), nx = nextDrill(e.id), nxName = "";
  if (nx) { var ni = (LIB.drillIndex || []).filter(function (x) { return x.id === nx; })[0]; nxName = ni ? (ni.name_ar || ni.name || nx) : nx; }
  h += isDone ? '<button class="xd-done locked" disabled>خلصت الدرس</button>' : '<button class="xd-done" onclick="MDM.finishDrill(\'' + id + '\')">خلصت الدرس</button>';
  if (nx) h += '<div class="xd-next" onclick="MDM.openExercise(\'' + nx + '\')"><span>الخطوة اللي بعدها</span><div>' + nxName + '</div></div>';
  h += '</div>';
  return h;
}

/* نقاط التدريب بتيجي أحيانًا نص بسطر جديد، مش مصفوفة. */
function cpList(v) {
 if (Object.prototype.toString.call(v) === "[object Array]") return v;
 var t = String(v === undefined || v === null ? "" : v);
 return t.split(/\n+/).map(function (x) { return x.replace(/^[-•*\s]+/, "").trim(); }).filter(Boolean);
}
 function drillSteps(e) {
 var miss = '<span class="chip">يحتاج استكمالًا</span>';
 var rows = [];
 function line(label, val) {
 var has = val !== undefined && val !== null && String(val).trim() !== "" && !(Object.prototype.toString.call(val) === "[object Array]" && !val.length);
 if (!has) return;
 rows.push('<div class="dl"><div class="k">' + label + '</div><div class="v">' + bidiSafe(fmtScalar(val)) + '</div></div>');
 }
 function list(label, arr) {
 var ok = Object.prototype.toString.call(arr) === "[object Array]" && arr.length;
 if (!ok) return;
 rows.push('<div class="dl"><div class="k">' + label + ' · ' + cntNum(arr.length) + (arr.length <= 10 ? ' خطوات' : ' خطوة') + '</div>' +
 '<ol class="v steps">' + arr.map(function (x) { return "<li>" + fmtScalar(x) + "</li>"; }).join("") + '</ol></div>');
 }
 var _boardR = mdlBoardFor(id);
 var _fig = _boardR ? _boardR : (mdlBoardsReady() ? "" : (window.MIDMAR_DRILL_FIG ? MIDMAR_DRILL_FIG(e) : "").replace(/[\s\u00A0\u200e\u200f]*—[\s\u00A0\u200e\u200f]*/g, " · "));
 var h = (_fig ? '<div class="figwrap">' + _fig + '</div>' : "") + secHead("plan", "خطوات التنفيذ");
 line('تنظيم اللاعبين', e.players);
 line('المساحة', e.area);
 line('الأدوات', e.equipment);
 list('طريقة التنفيذ خطوة بخطوة', e.steps);
 var _errs = e.err;
 if (!_errs && Array.isArray(e.errPairs) && e.errPairs.length) _errs = e.errPairs.map(function (p) { return p[0] + ' ← ' + p[1]; });
 var _prog = e.progressions;
 if (!_prog) {
 var _pp = [];
 if (e.progression) _pp.push('أصعب: ' + e.progression);
 if (e.regression) _pp.push('أسهل: ' + e.regression);
 if (_pp.length) _prog = _pp;
 }
 line('الأخطاء الشائعة', _errs);
 line('نقاط التدريب والتصحيح', e.coaching_points);
 line('وضع البداية', e.start_position);
 line('التطويرات والتدرج', _prog);
 line('معايير نجاح التمرين', e.success);
 return h + rows.join("");
 }
 var PTYPE = { warmup: "إحماء", main: "رئيسي", ssg: "تقسيمة", cooldown: "تهدئة" };
 function curriculumsNew() {
 var list = window.MIDMAR_CURRICULA || [];
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>المناهج</h1>';
 h += '<div class="muted" style="margin-bottom:12px">كل منهج مرتّب على أسابيع، وكل وحدة فيها جلستين: الأولى والتانية، بأجزائها ومصادرها. </div>';
 h += list.map(function (c) {
 return '<div class="row" onclick="MDM.openCurriculum(\'' + c.id + '\')"><div><div class="ttl">' + c.name +
 '</div><div class="sub">' + c.phase + ' · ' + ageAr(c.age_group) + ' · ' + toAr(c.duration_weeks) + ' أسبوع</div><div class="sub" style="opacity:.9">' + toAr((c.units || []).length) + ' وحدة</div></div><span>‹</span></div>';
 }).join("");
 return h;
 }
 function curriculumNew(id) {
 var list = window.MIDMAR_CURRICULA || [], c = null;
 for (var i = 0; i < list.length; i++) if (list[i].id === id) c = list[i];
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (c ? c.name : "") + '</h1>';
 if (!c) return h;
 h += kv("المرحلة", c.phase) + kv("السن", ageAr(c.age_group)) + kv("المدة", toAr(c.duration_weeks) + " أسبوع") + kv("الوحدات", toAr((c.units || []).length) + " وحدة");
 if (c.audience) h += '<div class="field"><label>لمين</label><div class="muted" style="line-height:1.9">' + c.audience + '</div></div>';
 if (c.objective) h += '<div class="field"><label>الهدف</label><div class="muted" style="line-height:1.9">' + c.objective + '</div></div>';
 h += '<div class="section-title"><h2>الوحدات بالترتيب</h2><span class="muted">' + toAr((c.units || []).length) + ' وحدة</span></div>';
 h += (c.units || []).map(function (u) {
 var ss = (u.sessions || []).map(function (sid) {
 var v = sid.slice(-1).toUpperCase();
 var _sl = v === 'A' ? 'الجلسة الأولى' : (v === 'B' ? 'الجلسة التانية' : 'الجلسة ' + v);
 return '<button class="btn ghost" style="margin:6px 6px 0 0" onclick="MDM.openSession(\'' + sid + '\')">' + _sl + '</button>';
 }).join("");
 return '<div class="card"><div class="muted">الأسبوع ' + toAr(u.week) + ' · ' + ((u.minutes || u.total) ? toAr(u.minutes || u.total) + ' دقيقة' : '') + '</div>' +
 '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin:4px 0">' + u.title + '</div>' +
 '<div class="muted" style="line-height:1.8">' + (u.goal || "") + '</div>' +
 (ss ? '<div style="display:flex;flex-wrap:wrap">' + ss + '</div>' : '') + '</div>';
 }).join("");
 return h;
 }
 function sessionNew(id) {
 var list = window.MIDMAR_SESSIONS || [], s = null;
 for (var i = 0; i < list.length; i++) if (list[i].id === id) s = list[i];
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (s ? s.title : "") + '</h1>';
 if (!s) return h;
 var _ut = s.unit_id, _cl = window.MIDMAR_CURRICULA || [];
 for (var _i = 0; _i < _cl.length; _i++) { var _us = _cl[_i].units || []; for (var _j = 0; _j < _us.length; _j++) if (_us[_j].unit_id === s.unit_id) { _ut = _us[_j].title + " · الأسبوع " + toAr(_us[_j].week); break; } }
 h += kv("الوحدة", _ut) + kv("الأسبوع", toAr(s.week)) + kv("المرحلة", s.phase + " · " + ageAr(s.age_group)) + kv("المجموع", s.total_minutes ? toAr(s.total_minutes) + " دقيقة" : "—");
 if (s.objective) h += '<div class="muted" style="line-height:1.9;margin:8px 0">' + s.objective + '</div>';
 var _pn = (s.parts || []).length;
 var _plabel = _pn === 1 ? 'جزء واحد' : (_pn === 2 ? 'جزآن' : toAr(_pn) + ' أجزاء');
 h += '<div class="section-title"><h2>أجزاء الجلسة</h2><span class="muted">' + _plabel + '</span></div>';
 h += (s.parts || []).map(function (p) {
 var t = PTYPE[p.type] || p.type;
 var btn = p.drill_id ? '<button class="btn" style="margin-top:10px" onclick="MDM.openExercise(\'' + p.drill_id + '\')">افتح التمرين</button>' : "";
 return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="chip">' + t + '</span>' + (p.minutes ? '<span class="muted">' + toAr(p.minutes) + ' دقيقة</span>' : '') + '</div>' +
 '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin:6px 0">' + p.name + '</div>' +
 '<div class="muted" style="line-height:1.8">' + (p.desc || "") + '</div>' +
 (p.source ? '<div class="muted" style="margin-top:6px;font-size:14px">المصدر: ' + p.source + '</div>' : '') + btn + '</div>';
 }).join("");
 return h;
 }
 function curriculums() {
 if ((window.MIDMAR_CURRICULA || []).length) return curriculumsNew();
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>المناهج</h1>';
 h += '<div class="muted" style="margin-bottom:12px">المنهج بيرتّب الوحدات على أسابيع، وفيه أسبوع تخفيف. الوحدات نفسها بتتحمّل مع مركزها. </div>';
 var us = [];
 Object.keys(LIB.centers || {}).forEach(function (k) { us = us.concat((LIB.centers[k] || {}).units || []); });
 if (!us.length && LIB.units && LIB.units.length) us = LIB.units.slice();
 us = us.filter(function (u) { return u && u.id && u.week !== undefined; });
 if (us.length) {
 var byPhase = {};
 us.forEach(function (u) { var p = u.phase || "وحدات"; (byPhase[p] = byPhase[p] || []).push(u); });
 var order = Object.keys(byPhase).sort(function (x, y) { return byPhase[x].length - byPhase[y].length; });
 order.forEach(function (p) {
 var arr = byPhase[p].slice().sort(function (a, b) { return (a.week || 0) - (b.week || 0); });
 var wk = arr.length ? arr[arr.length - 1].week : 0;
 h += '<div class="section-title"><h2>' + p + '</h2><span class="muted">' + cntNum(arr.length) + ' وحدة · ' + cntNum(wk) + ' أسبوع</span></div>';
 h += arr.map(function (u) {
 return '<div class="row" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="ttl">الأسبوع ' + toAr(u.week || 0) + ' — ' + (u.title || u.id) + '</div><div class="sub">' +
 unitMinTxt(u) + ' · ' + (u.age_group || "") + ' · ' + (u.goal || "") + '</div></div><span>‹</span></div>';
 }).join("");
 });
 return h;
 }
 var list = LIB.curriculumIndex || [];
 if (!list.length) return h;
 var byC = {};
 list.forEach(function (c) { var k = c.center || "?"; (byC[k] = byC[k] || []).push(c); });
 Object.keys(byC).forEach(function (k) {
 var cn = centerById(k);
 h += '<div class="section-title"><h2>' + (cn ? cn.name : k) + '</h2><span class="muted">' + cntNum(byC[k].length) + '</span></div>';
 h += byC[k].map(function (c) {
 return '<div class="row" onclick="MDM.openCurriculum(\'' + c.id + '\')"><div><div class="ttl">' + (c.type || c.id) +
 '</div><div class="sub">' + toAr(c.weeks || 0) + ' أسبوع</div><div class="sub" style="opacity:.9">' + toAr((c.units || []).length) + ' وحدة</div></div><span>‹</span></div>';
 }).join("");
 });
 return h;
 }
 function curriculumView(id) {
 var c = indexHit(LIB.curriculumIndex, id);
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (c ? (c.type || c.id) : "") + '</h1>';
 if (!c) return h;
 h += kv("عدد الأسابيع", toAr(c.weeks || 0)) + (c.deload_week ? kv("أسبوع التخفيف", toAr(c.deload_week)) : "");
 h += '<div class="section-title"><h2>ترتيب الوحدات</h2></div>';
 var us = c.units || [];
 if (!us.length) h += '<div class="muted">الوحدات هتظهر هنا لما توصل. </div>';
 else h += us.map(function (uid, i) {
 return '<div class="row" onclick="MDM.openSession(\'' + uid + '\')"><div><div class="ttl">' + toAr(i + 1) + '. ' + uid + '</div></div><span>‹</span></div>';
 }).join("");
 return h;
 }
 function centersList() {
  var cs = visibleCenters();
  var h = '<div class="hdA"><h1>المراكز</h1><div class="muted">' + cntNum(cs.length) + ' مراكز بتمارينها ودروسها</div></div>';
  h += cs.map(function (c) {
   var nd = libCount(c.id), nl = libLessons(c.id), nu = ((LIB.centers[c.id] || {}).units || []).length;
   var bits = [nd ? nDrill(nd) : '', nu ? cntNum(nu) + ' وحدة' : '', nl ? nLess(nl) : ''].filter(Boolean).join(' · ');
   return '<div class="rowC" onclick="MDM.openCenter(\'' + c.id + '\')"><span class="ric">' + ti("building", 20) + '</span><span class="rt">' + txt(c.name || '') + '</span><span class="rn">' + bits + '</span><span class="rchev">‹</span></div>';
  }).join("");
  return h;
 }
 function units() {
 var S = LIB.schema, n = (LIB.unitIndex || []).length;
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الوحدات التدريبية</h1>';
 h += '<div class="muted" style="margin-bottom:12px">الوحدة بتمشي بالترتيب: إحماء → رئيسي → موقف لعب → تقسيمة → تهدئة (حسب المرحلة)، وكل جزء بيشاور على تمرين من المكتبة. </div>';
 if (!n) {
 
 }
 h += '<div class="card" style="padding:10px 12px"><input id="unitsq" value="' + txt(state.unitsQ || "") + '" oninput="MDM.unitsQ(this.value)" placeholder="ابحث باسم الوحدة أو الهدف" style="width:100%;border:0;background:transparent;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95);outline:none"></div>';
 h += '<div class="chips">' + ["all", "التأسيس", "البراعم", "تطوير الشباب"].map(function (p) {
 return '<span class="chip ' + ((state.unitsPhase || "all") === p ? "on" : "") + '" onclick="MDM.unitsF(\'' + p + '\')">' + (p === "all" ? "الكل" : p) + '</span>';
 }).join("") + '</div>';
 (function () {
 var q = String(state.unitsQ || "").trim(), ph = state.unitsPhase || "all";
 var PH_ORDER = { "التأسيس": 0, "البراعم": 1, "تطوير الشباب": 2 };
 var list = (LIB.unitIndex || []).filter(function (u) {
 if (ph !== "all" && String(u.phase || "") !== ph) return false;
 if (!q) return true;
 var full0 = unitById(u.id) || {};
 return (String(u.goal || "") + " " + String(full0.title || "") + " " + String(u.id || "")).indexOf(q) >= 0;
 });
 list = unitSort(list);
 if (!list.length) return;
 h += '<div class="section-title"><h2>الوحدات' + (ph === "all" ? "" : " · " + ph) + '</h2><span class="muted">' + cntNum(list.length) + ' وحدة</span></div>';
 h += list.map(function (u) {
 var full = unitById(u.id) || u;
 var head = txt(full.title || u.id) + ' · ' + txt(u.phase || "") + (u.week ? ' · أسبوع ' + toAr(u.week) : '');
 return '<div class="row" onclick="MDM.openSession(\'' + u.id + '\')"><div><div class="ttl">' + head + '</div>' +
 '<div class="sub">' + txt(u.goal || "") + '</div>' +
 '<div class="sub" style="margin-top:2px">' + unitMeta(full) + '</div></div><span>‹</span></div>';
 }).join("");
 })();
 if (n) {
 h += '<div class="section-title"><h2>المنهج حسب الفئة السنية</h2></div>';
 var byAge = {};
 (LIB.unitIndex || []).forEach(function (u) {
 var k = ageAr(u.age_group);
 (byAge[k] = byAge[k] || []).push(u);
 });
 h += Object.keys(byAge).map(function (k) {
 var list = byAge[k];
 var weeks = list.filter(function (u) { return u.week !== undefined && u.week !== null; }).length;
 return '<div class="kv kvv"><span>' + k + '</span><b>' + toAr(list.length) + ' وحدة' + (weeks ? " · كل وحدة أسبوع" : "") + '</b></div>';
 }).join("");
 }
 if ((LIB.curriculumIndex || []).length) {
 if (LIB.curriculumIndex.length) {
 h += '<div class="section-title"><h2>المناهج</h2></div>';
 h += '<div class="row" onclick="MDM.openCurriculums()"><div><div class="ttl">المناهج التدريبية</div><div class="sub">' + cntNum(LIB.curriculumIndex.length) + ' منهج</div></div><span>‹</span></div>';
 }
 }
 h += '<div class="section-title"><h2>أجزاء الوحدة لكل مرحلة</h2></div>';
 h += ((sessionCfg().phases) || []).map(function (ph) {
 var total = ph.parts.reduce(function (a, b) { return a + (b.minutes || 0); }, 0);
 return '<div class="field"><label>' + ph.ar + '<span class="tagx">' + toAr(total) + ' دقيقة</span></label>' +
 ph.parts.map(function (pt) { return '<div class="kv"><span>' + pt.ar + '</span><b>' + (pt.minutes ? toAr(pt.minutes) + ' دقيقة' : 'مفيش رصد') + '</b></div>'; }).join("") + '</div>';
 }).join("");
 return h;
 }


 function arDigits(str) {
 var m = String(str || '').match(/[٠-٩\d]+/g);
 if (!m) return [];
 var map = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9 };
 return m.map(function (x) {
 return parseInt(String(x).replace(/[٠-٩]/g, function (d) { return map[d]; }).replace(/\D/g, ''), 10);
 }).filter(function (n) { return !isNaN(n); });
 }
 function cutWords(str, max) {
 return String(str || '').replace(/\s+/g, ' ').trim();
 }
 function asList(v) {
 if (!v) return [];
 if (Object.prototype.toString.call(v) === '[object Array]') return v.filter(Boolean);
 return String(v).split(/[·\n]/).map(function (x) { return x.trim(); }).filter(Boolean);
 }
 // مخطط ملعب بيتولّد من حقول التمرين نفسها: شكل الملعب، المساحة، عدد اللاعبين، الأدوات
 function pvDigits(t) {
 return String(t == null ? '' : t)
 .replace(/[\u200e\u200f\u061c\u202a-\u202e]/g, '')
 .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
 .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); });
 }
 function pvPlayers(t) {
 var s = pvDigits(t);
 if (!s) return null;
 var m;
 m = s.match(/(\d+)\s*(?:فرق|مجموعات|أزواج|صفوف|مجموعة)\s*[×xX*في]\s*(\d+)/);
 if (m) return { n: parseInt(m[1], 10) * parseInt(m[2], 10), exact: true };
 m = s.match(/(\d+)\s*(?:ضد|ضدّ|vs|VS)\s*(\d+)/);
 if (m) return { n: parseInt(m[1], 10) + parseInt(m[2], 10), exact: true };
 m = s.match(/(\d+)\s*(?:إلى|إلى|حتى|–|-)\s*(\d+)/);
 if (m) return { n: parseInt(m[2], 10), exact: true };
 m = s.match(/(\d+)/);
 if (m) return { n: parseInt(m[1], 10), exact: true };
 var words = { 'زوجي': 2, 'ثنائي': 2, 'فردي': 1, 'ثلاثي': 3, 'رباعي': 4, 'خماسي': 5, 'سداسي': 6, 'سباعي': 7, 'ثماني': 8 };
 for (var k in words) { if (s.indexOf(k) >= 0) return { n: words[k], exact: true }; }
 return null;
 }
 function pvConeCount(t) {
 var s = pvDigits(t);
 if (!/أقماع|اقماع|قمع/.test(s)) return 0;
 var m = s.match(/(\d+)\s*(?:أقماع|اقماع|قمع)/);
 return m ? parseInt(m[1], 10) : 4;
 }

 // ===== مخطط تدريبي بيتولّد من بيانات التمرين (نوع + مساحة + لاعبين + أدوات) =====
 var PV_WORDS = { "طفل": 1, "طفلين": 2, "طفلان": 2, "لاعبين": 2, "لاعبان": 2, "ثلاثة": 3, "ثلاث": 3, "أربعة": 4, "أربع": 4, "خمسة": 5, "خمس": 5, "ستة": 6, "ست": 6, "سبعة": 7, "سبع": 7, "ثمانية": 8, "ثمان": 8 };
 function pvAreaDims(t) {
 var s = pvDigits(t);
 var m = s.match(/(\d+)\s*(?:في|×|x|X|\*)\s*(\d+)/);
 var w = m ? parseInt(m[1], 10) : 0, h = m ? parseInt(m[2], 10) : 0;
 var tail = m ? s.slice(m.index + m[0].length, m.index + m[0].length + 12) : s;
 var unit = /ياردة|يارد/.test(tail) ? "ياردة" : (/متر/.test(tail) ? "متر" : (/^\s*م(?:\s|،|$)/.test(tail) ? "متر" : ""));
 return { w: w, h: h, unit: unit, square: /مربع/.test(s) };
 }
 function pvBallEach(e) {
 var t = [].concat(e.equipment || []).join(" ") + " " + String(e.players || "");
 return /كرة لكل|كورة لكل|بكورة|بكورته|بكورتها|لكل طفل كرة|لكل لاعب كرة|لكل لاعب كورة/.test(t);
 }
 function pvShadows(e) {
 var t = String(e.players || "") + " " + [].concat(e.equipment || []).join(" ");
 if (!/أشباح|شبح|غازي|مدافع/.test(t)) return 0;
 var m = pvDigits(t).match(/(\d+)\s*(?:طفل|لاعب|أشباح|شبح)?\s*(?:أشباح|شبح|غازي|مدافع)/);
 if (m) return Math.min(4, parseInt(m[1], 10));
 var w = t.match(/([\u0621-\u064A]+)\s+(?:أشباح|شبح|غازي|مدافع)/);
 if (w && PV_WORDS[w[1]]) return Math.min(4, PV_WORDS[w[1]]);
 return /أشباح/.test(t) ? 2 : 1;
 }
 function pvCone(e) {
 var t = pvDigits([].concat(e.equipment || []).join(" ") + " " + String(e.area || ""));
 if (!/أقماع|اقماع|قمع/.test(t)) return 0;
 var m = t.match(/(\d+)\s*(?:أقماع|اقماع|قمع)/);
 return m ? parseInt(m[1], 10) : 0;
 }
 function pvLegend(items) {
 return '<div class="pvcap">' + items.filter(Boolean).map(function (x) { return '<span>' + x + '</span>'; }).join("") + '</div>';
 }
 function pvDot(x, y, r, fill, stroke) {
 return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
 }
 function pvBall(x, y) {
 return '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="#2F2A24"/><circle cx="' + x + '" cy="' + y + '" r="3.4" fill="none" stroke="#FFFDF7" stroke-width="1.1"/>';
 }
 function pvConeMark(x, y) {
 return '<path d="M' + x + ' ' + (y - 5) + ' L' + (x + 5) + ' ' + (y + 4) + ' L' + (x - 5) + ' ' + (y + 4) + ' Z" fill="#C4691B"/>';
 }
 function pitchDiagram(e, T4) {
 var W = 360;
 var ar = pvAreaDims(e.area);
 var ptxt = String(e.players || "");
 var gm = pvDigits(ptxt).match(/مجموعات من\s*(\d+)/);
 var groupNote = "";
 var n = 0;
 if (gm) { n = parseInt(gm[1], 10); groupNote = "مجموعة من " + n; }
 else {
 var tm = pvDigits(ptxt).match(/^\s*(\d+)\s*لاعب/);
 if (tm) n = parseInt(tm[1], 10);
 else { var pinfo = pvPlayers(ptxt); n = pinfo && pinfo.n ? pinfo.n : 0; }
 }
 n = Math.min(n, 24);
 var ballEach = pvBallEach(e);
 var shadows = pvShadows(e);
 var cones = pvCone(e);
 var coneDraw = Math.max(4, cones);
 var eqTxt = [].concat(e.equipment || []).join(" ") + " " + String(e.area || "");
 var goals = /مرمى|مرميين|هدفين|جولتين|جول/.test(eqTxt) && !/قمعين على/.test(eqTxt);
 var areaTxt = String(e.area || "");
 var perGroup = /لكل زوج|زوج في كل/.test(areaTxt) ? 2 : (/لكل ثلاثة|ثلاثي/.test(areaTxt) ? 3 : 0);
 var stations = perGroup && n >= perGroup * 2;
 var game = (T4 === "ألعاب مصغرة" || T4 === "موقف لعب") && goals && !ballEach && n >= 4;
 var out = "", cap = [], H = 214;
 var dims = (ar.w && ar.h) ? ((ar.square ? "مربع " : "") + ar.w + " × " + ar.h + " " + (ar.unit || "")).trim() : "";
 if (dims) cap.push(dims);
 if (groupNote) cap.push(groupNote); else if (n) cap.push(n + " لاعب");
 if (ballEach) cap.push("كرة لكل طفل");
 if (shadows) cap.push(shadows + (shadows === 1 ? " شبح" : " أشباح"));
 if (stations) cap.push((n / perGroup) + " ملعب صغير");
 if (cones) cap.push(cones + " قمع");
 if (game) cap.push("مرميان");
 if (stations) {
 var cnt = Math.min(6, Math.floor(n / perGroup)), cols = Math.min(3, cnt), rows = Math.ceil(cnt / cols);
 var bw = 96, bh = 62, gapX = 12, gapY = 12;
 var tw = cols * bw + (cols - 1) * gapX, th = rows * bh + (rows - 1) * gapY;
 var bx0 = Math.round((W - tw) / 2), by0 = Math.round((200 - th) / 2) + 8;
 H = by0 + th + 18;
 for (var st = 0; st < cnt; st++) {
 var cc2 = st % cols, rr2 = Math.floor(st / cols);
 var x = bx0 + cc2 * (bw + gapX), y = by0 + rr2 * (bh + gapY);
 out += '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" fill="#f6f2e9" stroke="#b49f7f" stroke-width="1.6"/>';
 out += '<line x1="' + (x + bw / 2) + '" y1="' + (y + 6) + '" x2="' + (x + bw / 2) + '" y2="' + (y + bh - 6) + '" stroke="#b49f7f" stroke-width="1.4"/>';
 for (var q = 0; q < perGroup; q++) {
 var qx = x + bw / 2 + (q === 0 ? -16 : 16), qy = y + bh / 2 + (q === 0 ? 8 : -8);
 out += pvDot(qx, qy, 5.6, q === 0 ? "#F07827" : "#2F2A24");
 }
 out += pvBall(x + bw / 2, y + bh / 2);
 }
 } else if (game) {
 var pw = 300, ph = 176, px3 = Math.round((W - pw) / 2), py3 = 20;
 out += '<rect x="' + px3 + '" y="' + py3 + '" width="' + pw + '" height="' + ph + '" rx="6" fill="#f6f2e9" stroke="#b49f7f" stroke-width="2"/>';
 out += '<line x1="' + px3 + '" y1="' + (py3 + ph / 2) + '" x2="' + (px3 + pw) + '" y2="' + (py3 + ph / 2) + '" stroke="#b49f7f" stroke-width="2"/>';
 out += '<circle cx="' + (px3 + pw / 2) + '" cy="' + (py3 + ph / 2) + '" r="30" fill="none" stroke="#b49f7f" stroke-width="2"/>';
 out += '<rect x="' + (px3 + pw / 2 - 40) + '" y="' + (py3 - 9) + '" width="80" height="11" fill="#b49f7f"/>';
 out += '<rect x="' + (px3 + pw / 2 - 40) + '" y="' + (py3 + ph - 2) + '" width="80" height="11" fill="#b49f7f"/>';
 var per = Math.max(1, Math.round(n / 2));
 for (var a1 = 0; a1 < per; a1++) {
 var cx1 = px3 + 36 + (per === 1 ? (pw - 72) / 2 : a1 * (pw - 72) / (per - 1));
 out += pvDot(cx1, py3 + ph - 34, 6, "#F07827");
 out += pvDot(cx1, py3 + 34, 6, "#2F2A24");
 }
 out += pvBall(px3 + pw / 2, py3 + ph / 2);
 } else {
 var aw = 190, ah = 190;
 if (ar.w && ar.h) { var rt = ar.w / ar.h; if (rt >= 1) ah = Math.round(aw / rt); else aw = Math.round(ah * rt); }
 aw = Math.max(120, Math.min(240, aw)); ah = Math.max(110, Math.min(210, ah));
 var x0 = Math.round((W - aw) / 2), y0 = 20, x1 = x0 + aw, y1 = y0 + ah;
 H = y1 + 26;
 out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + aw + '" height="' + ah + '" rx="4" fill="#f6f2e9" stroke="#b49f7f" stroke-width="2" stroke-dasharray="7 5"/>';
 var cc = coneDraw;
 var corners = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]];
 for (var i = 0; i < Math.min(cc, 4); i++) out += pvConeMark(corners[i][0], corners[i][1]);
 for (var j = 4; j < cc; j++) {
 var tt = (j - 3) / Math.max(1, cc - 4);
 var pxx = x0 + 22 + tt * (aw - 44), pyy = (j % 2 === 0) ? y0 : y1;
 out += pvConeMark(pxx, pyy);
 }
 var inside = Math.max(0, n - shadows);
 var cxx = x0 + aw / 2, cyy = y0 + ah / 2;
 var cols = Math.max(1, Math.ceil(Math.sqrt(Math.max(inside, 1) * (aw / ah))));
 var rows = Math.max(1, Math.ceil(inside / cols));
 if (cols > 1 && (cols * rows - inside) > cols * 0.5) {
 var c2 = cols - 1, r2 = Math.ceil(inside / c2);
 if (c2 * r2 - inside < cols * rows - inside) { cols = c2; rows = r2; }
 }
 var padX = 26, padY = 26;
 var spots = [];
 for (var r3 = 0; r3 < rows; r3++) for (var c3 = 0; c3 < cols; c3++) {
 var sx2 = x0 + padX + (cols === 1 ? (aw - 2 * padX) / 2 : c3 * (aw - 2 * padX) / (cols - 1));
 var sy2 = y0 + padY + (rows === 1 ? (ah - 2 * padY) / 2 : r3 * (ah - 2 * padY) / (rows - 1));
 if (shadows && Math.hypot(sx2 - cxx, sy2 - cyy) < 34) continue;
 spots.push([sx2, sy2]);
 }
 for (var k = 0; k < inside && k < spots.length; k++) {
 var pt = spots[k];
 out += pvDot(pt[0], pt[1], 6, "#F07827");
 if (ballEach) out += pvBall(pt[0] + 8.5, pt[1] + 7);
 }
 if (!ballEach && inside >= 2) out += pvBall(cxx, cyy);
 for (var s2 = 0; s2 < shadows; s2++) {
 var ang = -Math.PI / 2 + s2 * (2 * Math.PI / Math.max(1, shadows));
 out += pvDot(cxx + (shadows === 1 ? 0 : 16 * Math.cos(ang)), cyy + (shadows === 1 ? 0 : 16 * Math.sin(ang)), 6.6, "#2F2A24", "#FFFDF7");
 }
 }
 var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block"><rect width="' + W + '" height="' + H + '" rx="12" fill="#FBF4E6"/>' + out + '</svg>';
 return svg + pvLegend(cap);
 }

/* أبعاد المخطط: لو مش موجودة في pitch_shape، تتقرا من حقل المساحة نفسه. */
function shapeWH(e) {
 var _rawsh = e.pitch_shape;
 var sh = (_rawsh && typeof _rawsh === 'object') ? _rawsh : {};
 if (sh.w && sh.h) return sh;
 var t = String(e.area || '');
 t = t.replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); });
 var m = t.match(/(\d{1,3})\s*(?:متر|م\b|m\b|ياردة|يارده|ياردات|yd)?\s*(?:في|x|×|\*)\s*(\d{1,3})/i);
 if (m) {
 var a = parseInt(m[1], 10), b = parseInt(m[2], 10);
 var tail = t.slice(m.index + m[0].length, m.index + m[0].length + 24);
 var bad = /ثانية|ثواني|دقيقة|دقايق|دقائق|جولة|جولات/.test(tail);
 if (!bad && a >= 5 && b >= 5 && a < 200 && b < 200) { sh.w = Math.max(a, b); sh.h = Math.min(a, b); sh.unit = sh.unit || 'متر'; }
 }
 return sh;
}
 function drillPitchSVG(e) {
 var sh = shapeWH(e);
 var type = sh ? (sh.type || 'rect') : 'rect';
 if (type === 'ship') { sh = null; type = 'rect'; }
 var W = 360;
 var w = sh && sh.w ? sh.w : 0, h = sh && sh.h ? sh.h : 0;
 var ratio = (w && h) ? Math.min(2.4, Math.max(0.55, w / h)) : 1.45;
 var pw = 288, ph = Math.round(pw / ratio);
 if (ph > 176) { ph = 176; pw = Math.round(ph * ratio); }
 if (pw > 300) { pw = 300; ph = Math.round(pw / ratio); }
 var px = Math.round((W - pw) / 2), py = 52;
 var cy = py + ph / 2, ix = px + 12, iy = py + 12, iw = pw - 24, ih = ph - 24;
 var goals = !!(sh && sh.goals);
 var cones = pvConeCount(e.equipment);
 var pinfo = pvPlayers(e.players);
 var n = pinfo && pinfo.n ? pinfo.n : 0;
 var exact = !!(pinfo && pinfo.exact);
 if (n > 24) n = 24;
 if (!n || n < 2) { n = 4; exact = false; }
 var withBalls = /بكورة|بكورته|بكورتها|كرة لكل|لكل لاعب كرة|كورة لكل/.test(String(e.players || ''));
 var A = '#F07827', B = '#2F2A24', TC = '#4A4038', CONE = '#C4691B';
 var R = n > 16 ? 5 : 6.5;
 var s = '';
 s += '<svg viewBox="0 0 ' + W + ' ' + (py + ph + 96) + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">';
 s += '<rect width="' + W + '" height="' + (py + ph + 96) + '" rx="14" fill="#FBF4E6"/>';
 function dot(x, y, c) {
 var t = '<circle cx="' + Math.round(x) + '" cy="' + Math.round(y) + '" r="' + R + '" fill="' + c + '" stroke="#4A4038" stroke-width="1.2"/>';
 if (withBalls) t += '<circle cx="' + Math.round(x - 8) + '" cy="' + Math.round(y - 8) + '" r="2.6" fill="#FFFFFF" stroke="#4A4038" stroke-width="1"/>';
 return t;
 }
 function cone(x, y) {
 return '<path d="M' + Math.round(x) + ' ' + Math.round(y - 6) + ' L' + Math.round(x + 5) + ' ' + Math.round(y + 5) + ' L' + Math.round(x - 5) + ' ' + Math.round(y + 5) + ' Z" fill="' + CONE + '"/>';
 }
 function goal(x, y) {
 var t = '<rect x="' + x + '" y="' + Math.round(y - 17) + '" width="7" height="34" rx="2" fill="none" stroke="' + B + '" stroke-width="2"/>';
 t += '<line x1="' + (x + 3) + '" y1="' + Math.round(y - 15) + '" x2="' + (x + 3) + '" y2="' + Math.round(y + 15) + '" stroke="' + B + '" stroke-width="1" opacity="0.6"/>';
 return t;
 }
 function coneRow(nC, cx0, cy0, vertical, span) {
 var t = '', i, k = Math.max(2, Math.min(nC || 4, 6));
 for (i = 0; i < k; i++) {
 var f = k === 1 ? 0.5 : i / (k - 1);
 t += vertical ? cone(cx0, cy0 - span / 2 + span * f) : cone(cx0 - span / 2 + span * f, cy0);
 }
 return t;
 }
 if (type === 'grid') {
 var m = sh.n || 4, cols = m <= 2 ? 2 : (m <= 4 ? 2 : (m <= 6 ? 3 : 4));
 var rows = Math.ceil(m / cols), gap = 10;
 var cw = Math.round((pw - gap * (cols + 1)) / cols), chh = Math.round((ph - gap * (rows + 1)) / rows);
 var perCell = Math.max(2, Math.min(4, Math.round(n / m)));
 for (var k2 = 0; k2 < m; k2++) {
 var cx0 = px + gap + (k2 % cols) * (cw + gap), cy0 = py + gap + Math.floor(k2 / cols) * (chh + gap);
 s += '<rect x="' + cx0 + '" y="' + cy0 + '" width="' + cw + '" height="' + chh + '" rx="5" fill="#EFE4CE" stroke="#B49F7F" stroke-width="2"/>';
 var midY = cy0 + chh / 2;
 if (sh.goals) {
 s += '<rect x="' + cx0 + '" y="' + (midY - 11) + '" width="4" height="22" fill="' + B + '"/>';
 s += '<rect x="' + (cx0 + cw - 4) + '" y="' + (midY - 11) + '" width="4" height="22" fill="' + B + '"/>';
 }
 var half = Math.ceil(perCell / 2), half2 = perCell - half;
 for (var q = 0; q < half; q++) s += dot(cx0 + cw * 0.30, midY - 8 + q * 16, A);
 for (var q2 = 0; q2 < half2; q2++) s += dot(cx0 + cw * 0.70, midY - 8 + q2 * 16, B);
 }
 } else if (type === 'circle') {
 var rr = Math.round(Math.min(iw, ih) / 2) - 6;
 var ccx = px + pw / 2;
 s += '<circle cx="' + Math.round(ccx) + '" cy="' + Math.round(cy) + '" r="' + rr + '" fill="#EFE4CE" stroke="#B49F7F" stroke-width="2"/>';
 for (var i3 = 0; i3 < n; i3++) {
 var ang = -Math.PI / 2 + (2 * Math.PI * i3) / n;
 s += dot(ccx + rr * Math.cos(ang), cy + rr * Math.sin(ang), i3 % 2 ? B : A);
 }
 s += '<circle cx="' + Math.round(ccx) + '" cy="' + Math.round(cy) + '" r="3.4" fill="' + CONE + '"/>';
 if (cones) {
 for (var i4 = 0; i4 < 4; i4++) {
 var a2 = Math.PI / 4 + i4 * Math.PI / 2;
 s += cone(ccx + rr * 0.55 * Math.cos(a2), cy + rr * 0.55 * Math.sin(a2));
 }
 }
 } else if (type === 'lines') {
 s += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" rx="8" fill="#EFE4CE" stroke="#B49F7F" stroke-width="2"/>';
 for (var li = 1; li <= 2; li++) {
 var ly = py + (ph / 3) * li;
 s += '<line x1="' + px + '" y1="' + Math.round(ly) + '" x2="' + (px + pw) + '" y2="' + Math.round(ly) + '" stroke="' + CONE + '" stroke-width="2" stroke-dasharray="7 6"/>';
 }
 var perLane = Math.ceil(n / 3);
 for (var lane = 0; lane < 3; lane++) {
 var lyc = py + (ph / 3) * (lane + 0.5), cnt = Math.min(perLane, n - lane * perLane);
 for (var p2 = 0; p2 < cnt; p2++) {
 var x2 = ix + 14 + (iw - 28) * (cnt === 1 ? 0.5 : p2 / (cnt - 1));
 s += dot(x2, lyc, (lane + p2) % 2 ? B : A);
 }
 if (cones) { s += cone(px + 6, lyc); s += cone(px + pw - 6, lyc); }
 }
 } else if (type === 'zones') {
 s += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" rx="8" fill="#EFE4CE" stroke="#B49F7F" stroke-width="2"/>';
 var zn = sh.n || 3;
 for (var zi = 1; zi < zn; zi++) {
 var zx = px + (pw / zn) * zi;
 s += '<line x1="' + Math.round(zx) + '" y1="' + py + '" x2="' + Math.round(zx) + '" y2="' + (py + ph) + '" stroke="' + CONE + '" stroke-width="2" stroke-dasharray="6 5"/>';
 }
 if (goals) { s += goal(px + 2, cy); s += goal(px + pw - 9, cy); }
 var zw = pw / zn, perZ = Math.ceil(n / zn);
 for (var z2 = 0; z2 < zn; z2++) {
 var cnt2 = Math.min(perZ, n - z2 * perZ), zcx = px + zw * (z2 + 0.5);
 for (var p3 = 0; p3 < cnt2; p3++) {
 var yy3 = cy - ((cnt2 - 1) * 20) / 2 + p3 * 20;
 s += dot(zcx, yy3, (z2 + p3) % 2 ? B : A);
 }
 }
 } else {
 s += '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + ph + '" rx="8" fill="#EFE4CE" stroke="#B49F7F" stroke-width="2"/>';
 s += '<line x1="' + Math.round(px + pw / 2) + '" y1="' + py + '" x2="' + Math.round(px + pw / 2) + '" y2="' + (py + ph) + '" stroke="#B49F7F" stroke-width="2"/>';
 s += '<circle cx="' + Math.round(px + pw / 2) + '" cy="' + Math.round(cy) + '" r="' + Math.round(ph / 5) + '" fill="none" stroke="#B49F7F" stroke-width="2"/>';
 if (goals) { s += goal(px + 2, cy); s += goal(px + pw - 9, cy); }
 var halfA = Math.ceil(n / 2), halfB = n - halfA;
 function col(x0, k, color) {
 var out = '';
 if (!k) return out;
 var colsN = k <= 6 ? 1 : 2, per = Math.ceil(k / colsN);
 for (var i5 = 0; i5 < k; i5++) {
 var c5 = Math.floor(i5 / per), idx = i5 % per, inCol = Math.min(per, k - c5 * per);
 var step = Math.min(24, ih / (inCol + 0.4));
 var yS = cy - ((inCol - 1) * step) / 2;
 out += dot(x0 - c5 * 18, yS + idx * step, color);
 }
 return out;
 }
 s += col(ix + iw * 0.26, halfA, A);
 s += col(ix + iw * 0.74, halfB, B);
 var cn = cones || (sh ? 0 : 4);
 if (cn) s += coneRow(cn, px + pw / 2, py + ph - 12, false, Math.min(iw * 0.55, 120));
 }
 var label = (sh && sh.w) ? (toAr(sh.w) + ' في ' + toAr(sh.h) + ' ياردة') : 'مساحة التمرين';
 s += '<text x="180" y="32" fill="' + CONE + '" font-size="17" text-anchor="middle" font-family="Alexandria,IBM Plex Sans Arabic,sans-serif">' + label + '</text>';
 var sub;
 if (!sh) sub = '';
 else if (type === 'grid') sub = toAr(sh.n || 4) + ' ملاعب صغيرة' + (goals ? ' بأهداف' : '');
 else if (type === 'zones') sub = 'ملعب مقسّم ' + toAr(sh.n || 3) + ' مناطق' + (goals ? ' بمرمى' : '');
 else if (type === 'circle') sub = 'دايرة';
 else if (type === 'lines') sub = 'ملعب مقسّم بخطوط';
 else sub = goals ? 'ملعب بمرمى' : 'ملعب';
 if (sub) s += '<text x="180" y="' + (py + ph + 26) + '" fill="' + TC + '" font-size="17" text-anchor="middle" font-family="Alexandria,IBM Plex Sans Arabic,sans-serif">' + sub + '</text>';
 var cntTxt;
 if (exact) cntTxt = toAr(n) + ' لاعب' + (withBalls ? ' · كرة لكل لاعب' : ' · فريقين');
 else cntTxt = '';
 if (cntTxt) s += '<text x="180" y="' + (py + ph + 56) + '" fill="' + CONE + '" font-size="17" text-anchor="middle" font-family="Alexandria,IBM Plex Sans Arabic,sans-serif">' + cntTxt + '</text>';
 s += '</svg>';
 return s;
 }
 // خريطة ذهنية بتتولّد من حقول التمرين: الهدف · الخطوات · نقاط التدريب · الأدوات
 function drillMindMap(e) {
 var goal = asList(e.goal)[0] || '';
 var steps = asList(e.steps).slice(0, 2);
 var points = asList(e.coaching_points).slice(0, 2);
 var tools = asList(e.equipment).slice(0, 2);
 var branches = [];
 if (goal) branches.push({ label: 'الهدف', kids: [cutWords(goal, 16)] });
 if (steps.length) branches.push({ label: 'الخطوات', kids: steps.map(function (x) { return cutWords(x, 19); }) });
 if (points.length) branches.push({ label: 'التدريب', kids: points.map(function (x) { return cutWords(x, 19); }) });
 if (tools.length) branches.push({ label: 'الأدوات', kids: tools.map(function (x) { return cutWords(x, 19); }) });
 if (!branches.length) return '';
 return mindMapSVG({ root: cutWords(e.name_ar || e.id, 12), branches: branches });
 }

 /* كاش نص الخريطة: نفس المدخل = نفس الـSVG، مش يتولّد من الأول في كل رسمة */
 var _mindMapCache = {};
 function mindMapSVG(m) {
 var _mk = '';
 try { _mk = JSON.stringify(m); } catch (e) { _mk = ''; }
 if (_mk && _mindMapCache[_mk] != null) return _mindMapCache[_mk];
 var _out = _mindMapSVGcalc(m);
 if (_mk) _mindMapCache[_mk] = _out;
 return _out;
 }
 function _mindMapSVGcalc(m) {
 var W = 360, rowH = 96, H = 30 + m.branches.length * rowH;
 var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">';
 s += '<rect width="' + W + '" height="' + H + '" rx="14" fill="#FBF4E6"/>';
 var cy = H / 2;
 s += '<rect x="244" y="' + (cy - 30) + '" width="106" height="60" rx="13" fill="#F07827"/>';
 s += '<text x="297" y="' + (cy + 6) + '" fill="#F2E7D3" font-size="15" text-anchor="middle" font-family="Alexandria,IBM Plex Sans Arabic,sans-serif">' + m.root + '</text>';
 m.branches.forEach(function (b, i) {
 var y = 30 + i * rowH + 26;
 s += '<path d="M244 ' + cy + ' C208 ' + cy + ', 208 ' + y + ', 190 ' + y + '" stroke="#E8802A" stroke-width="2" fill="none"/>';
 s += '<rect x="152" y="' + (y - 24) + '" width="94" height="48" rx="11" fill="#F2E7D3"/>';
 s += '<text x="199" y="' + (y + 6) + '" fill="#231F1C" font-size="15" text-anchor="middle" font-family="Alexandria,IBM Plex Sans Arabic,sans-serif">' + b.label + '</text>';
 b.kids.forEach(function (k, j) {
 var ky = y - 20 + j * 20;
 s += '<line x1="152" y1="' + y + '" x2="128" y2="' + ky + '" stroke="#7A6A56" stroke-width="1.5"/>';
 s += '<circle cx="124" cy="' + ky + '" r="4" fill="#E8802A"/>';
 s += '<text x="66" y="' + (ky + 5) + '" fill="#F2E7D3" font-size="14" text-anchor="middle" font-family="IBM Plex Sans Arabic,sans-serif">' + k + '</text>';
 });
 });
 s += '</svg>';
 return s;
 }
 function visualView(id) {
 var L = ((window.MIDMAR_VISUALS || {}).lessons || []).filter(function (v) { return v.id === id; })[0];
 var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
 if (!L) return h;
 h += '<h1>' + L.title + '</h1>';
 h += '<div class="chips"><span class="chip on">' + L.sub + '</span><span class="chip">' + L.source + '</span></div>';
 h += '<div class="card"><div style="font-family:var(--fh);font-size:19px;margin-bottom:6px">الفكرة</div><p style="margin:0">' + L.lead + '</p></div>';
 var LF = (window.MIDMAR_LIBRARY_PACK && window.MIDMAR_LIBRARY_PACK.artLessons) || {};
 if (LF[id]) h += '<div class="section-title"><h2>الصورة</h2></div><div class="card" style="padding:8px"><img src="library/' + LF[id] + '" alt="" style="width:100%;max-height:260px;object-fit:contain;display:block;border-radius:10px"></div>';
 h += '<div class="section-title"><h2>الرسم</h2></div><div class="card" style="padding:8px">' + L.art + '</div>';
 h += '<div class="section-title"><h2>الخريطة الذهنية</h2></div><div class="card" style="padding:6px;margin-left:-6px;margin-right:-6px">' + mindMapSVG(L.map) + '</div>';
 h += '<div class="section-title"><h2>النقاط</h2></div>';
 h += L.facts.map(function (f) {
 return '<div class="card"><div style="font-family:var(--fh);font-size:18px;margin-bottom:4px">' + f.h + '</div><div style="opacity:.85">' + f.t + '</div></div>';
 }).join("");
 return h;
 }

/* ربط أجزاء الوحدة بتمارين المكتبة (اسم مطابق أو احتواء). */
function applyUnitLinks(id) {
 var L = (window.MIDMAR_UNIT_LINKS && window.MIDMAR_UNIT_LINKS.links) || {};
 var m = L[id];
 if (!m) return;
 var u = unitById(id);
 if (!u) return;
 ['warmup', 'main', 'ssg'].forEach(function (k) {
 if (u[k] && m[k] && !u[k].drill_id) u[k].drill_id = m[k];
 });
 (u.session_b || []).forEach(function (b, i) {
 var key = 'session_b:' + i;
 if (m[key] && !b.drill_id) b.drill_id = m[key];
 });
}
 function sessionView(id) {
 applyUnitLinks(id);
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الوحدة التدريبية</h1>';
 var u = libSession(id);
 if (!u) {
 var st2 = ensureLoaded(id, "unit", function () { if (state.route.n === "session" && state.route.id === id) render(); });
 if (st2 === "missing") return h + emptyBox("content", "الوحدة مش في الفهرس", "الفهرس هو اللي بيقول كل وحدة تابعة لأنهي مركز. الوحدة دي مش مسجّلة فيه. ");
 if (st2 === "loaded") return h;
 return h + '<div class="muted">بيحمّل…</div>';
 }
 loadLibCenter(u.center);
 var cfg = sessionCfg(), parts = partsFor(u.phase);
 var total = 0;
 parts.forEach(function (pt) { var p = u[pt.key] || {}; total += (p.minutes === undefined ? (pt.minutes || 0) : p.minutes); });
 h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + (u.phase || "") + ' · وحدة ' + (u.week === undefined ? "" : toAr(u.week)) + '</h1>';
 h += '<div class="chips">' + (ageAr(u.age_group) ? '<span class="chip on">' + ageAr(u.age_group) + '</span>' : '') +
 (u.goal ? '<span class="chip">' + u.goal + '</span>' : '') +
 /* الشيب لازم يقول نفس اللي الأجزاء اللي تحته بتقوله: مدته = مجموع الأجزاء المعروضة */
(total ? '<span class="chip">' + toAr(total) + ' دقيقة · الأجزاء المعروضة</span>' : '') +
(unitAB(u).hasB ? '<span class="chip">حصة A · ' + toAr(unitAB(u).a) + ' دقيقة</span><span class="chip">حصة B · ' + toAr(unitAB(u).b) + ' دقيقة</span>' : '') +
 '<span class="chip">' + toAr(parts.length) + ' أجزاء</span></div>';
 if (unitAB(u).hasB) h += '<div class="muted" style="margin-top:8px;line-height:1.8">الوحدة دي فيها حصتين، وكل حصة بتتنفّذ لوحدها في يوم. اختار الحصة اللي هتلعبها النهارده.' +
 (unitAB(u).a && unitAB(u).b ? '<br>الاتنين في الأسبوع = ' + toAr(unitAB(u).a + unitAB(u).b) + ' دقيقة.' : '') + '</div>';
 if (u.measurable) h += '<div class="fnote" style="margin-top:10px">القياس</div><div class="inbox">' + u.measurable + '</div>';
 h += unitPageVideo(u);
 try { h += unitLessonsBlock(id); } catch (e) {}
 var clock = 0;
 parts.forEach(function (pt, i) {
 var p = u[pt.key] || {};
 var mins = p.minutes === undefined ? (pt.minutes || 0) : p.minutes;
 var from = clock; clock += mins;
 var dn = p.drill_id ? (drillById(p.drill_id) || {}) : {};
 h += '<div class="card" style="margin-top:12px">';
 h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-family:var(--fh);font-size:calc(var(--base)*1.05)">' +
 toAr(i + 1) + '. ' + pt.ar + '</b><span class="muted">' + cntNum(mins) + ' دقيقة · الدقايق ' + toAr(from + 1) + ' إلى ' + toAr(clock) + '</span></div>';
 if (dn.id) {
 h += '<div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="ttl" style="cursor:pointer;text-decoration:underline" onclick="MDM.openExercise(\'' + dn.id + '\')">' + (dn.name_ar || dn.name || dn.id) + '</span>' +
 (dn.source_tag ? '<span class="chip' + (dn.source_tag === "مصدر خارجي متحقق" ? " on" : "") + '">' + dn.source_tag + '</span>' : "") + '</div>';
 if (dn.steps && dn.steps.length) h += '<ol class="steps" style="margin-top:8px">' + dn.steps.map(function (x) { return "<li>" + fmtScalar(x) + "</li>"; }).join("") + '</ol>';
 if (dn.coaching_points && dn.coaching_points.length) h += '<div class="fnote" style="margin-top:8px">نقاط التدريب</div><div class="inbox">' + cpList(dn.coaching_points).map(fmtScalar).join(" · ") + '</div>';
 } else if (p.name) {
 h += '<div style="margin-top:6px"><span class="ttl">' + p.name + '</span>' + (notInLib(u.id, pt.key) ? ' <span class="muted">(مش في المكتبة)</span>' : '') + '</div>';
 } else if (p.drill_id) {
 h += '<div class="muted">التمرين ' + p.drill_id + ' مش في المكتبة الحالية. </div>';
 } else {
 h += '';
 }
 if (p.desc) h += '<div class="muted" style="margin-top:6px">' + p.desc + '</div>';

 if (pt.shapes) {
 var chosen = state.sessionShape[u.id] || p.shapes || [];
 var all = cfg.shapes || [];
 h += '<div class="fnote" style="margin-top:10px">أشكال موقف اللعب · اختار الشكل:</div><div class="chips">' + all.map(function (s) {
 var allowed = (pt.shapes || []).indexOf(s.key) >= 0;
 var on = allowed && chosen.indexOf(s.key) >= 0;
 return '<span class="chip ' + (on ? "on" : "") + '" style="' + (allowed ? "" : "opacity:.4") + '"' +
 (allowed ? ' onclick="MDM.pickShape(\'' + u.id + '\',\'' + s.key + '\')"' : "") + '>' + s.ar + '</span>';
 }).join("") + '</div>';
 if (pt.note) h += '<div class="muted" style="margin-top:6px">' + pt.note + '</div>';
 }
 h += '</div>';
 });
 if ((u.session_b || []).length) {
 h += '<div class="section-title"><h2>حصة B · تطبيق</h2><span class="muted">' + cntNum(u.session_b.length) + ' أجزاء</span></div>';
 var cb = 0;
 u.session_b.forEach(function (b, i) {
 var bfrom = cb; cb += (b.minutes || 0);
 h += '<div class="card" style="margin-top:12px">';
 h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-family:var(--fh);font-size:calc(var(--base)*1.05)">' + toAr(i + 1) + '. ' + (b.label || "") + '</b><span class="muted">' + (b.minutes ? cntNum(b.minutes) + ' دقيقة · الدقايق ' + toAr(bfrom + 1) + ' إلى ' + toAr(cb) : '') + '</span></div>';
 var bn = b.drill_id ? (drillById(b.drill_id) || {}) : {};
 if (bn.id) {
 h += '<div style="margin-top:6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="ttl" style="cursor:pointer;text-decoration:underline" onclick="MDM.openExercise(\'' + bn.id + '\')">' + (bn.name_ar || bn.name || bn.id) + '</span>' +
 (bn.source_tag ? '<span class="chip' + (bn.source_tag === "مصدر خارجي متحقق" ? " on" : "") + '">' + bn.source_tag + '</span>' : "") + '</div>';
 if (bn.steps && bn.steps.length) h += '<ol class="steps" style="margin-top:8px">' + bn.steps.map(function (x) { return "<li>" + fmtScalar(x) + "</li>"; }).join('') + '</ol>';
 if (bn.coaching_points && bn.coaching_points.length) h += '<div class="fnote" style="margin-top:8px">نقاط التدريب</div><div class="inbox">' + cpList(bn.coaching_points).map(fmtScalar).join(" · ") + '</div>';
 } else if (b.name) h += '<div style="margin-top:6px"><span class="ttl">' + b.name + '</span>' + (notInLib(u.id, 'session_b:' + i) ? ' <span class="muted">(مش في المكتبة)</span>' : '') + '</div>';
 else if (b.drill_id) h += '<div class="muted">التمرين ' + b.drill_id + ' مش في المكتبة الحالية. </div>';
 if (b.desc) h += '<div class="muted" style="margin-top:6px">' + b.desc + '</div>';

 h += '</div>';
 });
 }

 h += unitVideoBlock(id);

 return h;
 }
/* ===== التنقل بالمواليد والموضوع ووحدة كاملة ٦٠ دقيقة ===== */
var SEASON_YEAR = 2026;
function libDrillsAll() {
 var out = [], cs = LIB.centers || {};
 Object.keys(cs).forEach(function (cid) { (cs[cid].drills || []).forEach(function (d) { out.push(d); }); });
 return out;
}
function birthKeyOf(d) {
 var b = d.birth_years;
 if (!b || b.length !== 2) return "";
 return String(b[0]) + "–" + String(b[1]);
}
/* باندات المواليد: ممنوع تتداخل. أي باندين بيتقاطعوا بيتجمعوا في باند واحد */
function birthRange(k) {
 var p = String(k || "").split(/[\u2013\-]/).map(function (x) { return parseInt(String(x).replace(/[^0-9]/g, ""), 10); });
 if (!p.length || !p[0]) return null;
 return { a: p[0], b: (p[1] || p[0]) };
}
function birthGroupsList() {
 /* مجموعة واحدة لكل سنة ميلاد: مفيش تداخل ومفيش تناقض بين باند واسع وباند جواه */
 var all = libDrillsAll(), years = {}, out = [];
 all.forEach(function (d) { var r = birthRange(birthKeyOf(d)); if (!r) return; for (var y = r.a; y <= r.b; y++) years[y] = 1; });
 Object.keys(years).map(Number).sort(function (a, b) { return b - a; }).forEach(function (y) {
  var drills = all.filter(function (d) { var r = birthRange(birthKeyOf(d)); return r && y >= r.a && y <= r.b; });
  if (drills.length) out.push({ key: String(y), from: y, to: y, drills: drills });
 });
 return out;
}
/* التمرين ينتمي للمجموعة لو سنّه جوه مداها */
function birthInGroup(d, key) {
 var g = birthRange(key), r = birthRange(birthKeyOf(d));
 if (!g || !r) return false;
 return r.a <= g.a && g.a <= r.b;
}
function pitchMatch(d, pitch) { var p = d.pitch || []; return !p.length || p.indexOf(pitch) >= 0; }
function topicDrills(topic, birthKey, pitch) {
 return libDrillsAll().filter(function (d) {
 if (topic && d.topic !== topic) return false;
 if (birthKey && !birthInGroup(d, birthKey)) return false;
 if (pitch && !pitchMatch(d, pitch)) return false;
 return true;
 });
}
function pitchChips() {
 var cur = state.pitch || "خماسي";
 return '<div class="chips">' + ["خماسي", "سباعي", "١١"].map(function (p) {
 return '<span class="chip ' + (cur === p ? "on" : "") + '" onclick="MDM.setPitch(\'' + p + '\')">ملعب ' + p + '</span>';
 }).join("") + '</div>';
}
function bandPitches(birthKey) {
 var m = {};
 libDrillsAll().forEach(function (d) { if (!birthInGroup(d, birthKey)) return; (d.pitch || []).forEach(function (x) { m[x] = 1; }); });
 return Object.keys(m);
}
/* اختيار الملعب محترم زي ما هو. لو مفيش محتوى للملعب المختار، الشاشة بتقولها بصراحة —
   ممنوع الرجوع الصامت لخماسي. */
function effPitch(birthKey) {
 if (state.pitch) return state.pitch;
 var bp = bandPitches(birthKey);
 return bp[0] || "خماسي";
}
function arbDur(x) { return String(x).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; }); }
function durAr(dur) {
 var m = String(dur || "").match(/^(\d{1,2}):(\d{2})$/);
 if (!m) return String(dur || "");
 var mi = parseInt(m[1], 10), se = parseInt(m[2], 10);
 var out = mi ? arbDur(mi) + " " + cntWord(mi, "دقيقة", "دقيقتين", "دقايق", "دقيقة") : "";
 if (se) out = (out ? out + " و" : "") + arbDur(se) + " " + cntWord(se, "ثانية", "ثانيتين", "ثواني", "ثانية");
 return out;
}
function cleanVid(t) {
 var s = String(t == null ? "" : t)
 .replace(/[\uFE00-\uFE0F\u200D\u20E3]/g, "")
 .replace(/[\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF]/g, " ")
 .replace(/[\u{1F000}-\u{1FAFF}]/gu, " ")
 .replace(/[\uD800-\uDFFF]/g, " ")
 .replace(/\s{2,}/g, " ")
 .replace(/\s+([،.!؟])/g, "$1")
 .trim();
 return s;
}
var UNIT_VIDEO_ALIAS = {
 "حراسة المرمى · التقاط الكورة والغطس": "حراس المرمى الأساسية",
 "الهجمة المرتدة": "التحولات",
 "العرضيات والإنهاء": "اللعب على الأطراف والعرضيات",
 "الاستدارة والحركات الجانبية": "الدوران",
 "اللمسة الأولى": "الاستلام",
 "الإنهاء من زوايا مختلفة": "التسديد"
};
function unitVideoForTitle(title) {
 var V = window.MIDMAR_UNIT_VIDEOS || [];
 var t = String(title || "").replace(/\s+/g, " ").trim();
 if (!t) return null;
 var alias = UNIT_VIDEO_ALIAS[t];
 if (alias) {
 for (var a = 0; a < V.length; a++) { if (String(V[a].unit || "").trim() === alias) return V[a]; }
 }
 var i, v, u;
 for (i = 0; i < V.length; i++) {
 v = V[i]; u = String(v.unit || "").trim();
 if (!u) continue;
 if (u === t || t.indexOf(u) >= 0 || u.indexOf(t) >= 0) return v;
 }
 var tw = t.split(" ").filter(function (x) { return x.length > 2; });
 var best = null, bestScore = 0;
 for (i = 0; i < V.length; i++) {
 v = V[i]; u = String(v.unit || "").trim();
 if (!u) continue;
 var uw = u.split(" ").filter(function (x) { return x.length > 2; });
 var sc = 0;
 tw.forEach(function (a) { if (uw.indexOf(a) >= 0) sc++; });
 if (sc > bestScore) { bestScore = sc; best = v; }
 }
 return bestScore >= 2 ? best : null;
}
function unitPageVideo(u) {
 /* الأولوية للفيديو المتحقق من data/unit-videos-en.js: عنوان إنجليزي + قناة + مدة + سطر عربي */
 var _UV = (window.MDM_UNIT_VID_EN && window.MDM_UNIT_VID_EN.list) || [];
 var _uv = null;
 for (var _i = 0; _i < _UV.length; _i++) if (_UV[_i] && _UV[_i].id === u.id) { _uv = _UV[_i]; break; }
 if (_uv) {
 var _h = '<div class="section-title"><h2>فيديو الوحدة</h2></div>';
 _h += '<div class="ytRowCard"">' +
 '<div class="ytRowBody"><div class="ttl">' + txt(_uv.title || '') + '</div>' +
 (_uv.summary ? '<div class="ytS" style="display:block;line-height:1.85;opacity:.92">' + txt(_uv.summary) + '</div>' : '') +
 '<div class="ytS">' + txt([_uv.channel, durAr(_uv.dur || '')].filter(Boolean).join(' · ')) + '</div></div>' +
 (_uv.url ? '<button class="mpBtn" data-url="' + String(_uv.url).replace(/"/g,'&quot;') + '" onclick="MDM.openExt(this.getAttribute(\'data-url\'))">اتفرج على يوتيوب</button>' : '') + '</div>';
 return _h;
 }
 var v = unitVideoForTitle(u.title || "");
 if (!v) return "";
 if (!v.url) return '';
 var h = '<div class="section-title"><h2>فيديو الوحدة</h2></div>';
 h += '<div class="ytRowCard"">';
 if (v.thumb) h += '<img class="ytRowThumb" src="' + v.thumb + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">';
 h += '<div class="ytRowBody"><div class="ttl">' + txt(cleanVid(v.title) || v.unit) + '</div>' + (v.dur ? '<div class="sub">' + txt(durAr(v.dur)) + '</div>' : '') + '</div>';
 if (!v.url) return '';
 h += '<button class="mpBtn" data-url="' + String(v.url).replace(/"/g,'&quot;') + '" onclick="MDM.openExt(this.getAttribute(\'data-url\'))">اتفرج على يوتيوب</button></div>';
 return h;
}
function unbirthView() {
 var list = libDrillsAll().filter(function (d) { return !birthKeyOf(d); });
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>غير مصنّف بالمواليد</h1>';
 h += '<div class="muted" style="line-height:1.9;margin-bottom:12px">' + cntNum(list.length) + ' تمرين في المكتبة مالهاش مواليد مسجّلة في بياناتها، عشان كده مش بتظهر في أي مجموعة مواليد. التمارين دي موجودة وبتفتح عادي.</div>';
 var byAge = {}, order = [];
 list.forEach(function (d) {
 var a = String(d.age || "").trim() || "بلا سن مسجّل";
 if (!byAge[a]) { byAge[a] = []; order.push(a); }
 byAge[a].push(d);
 });
 order.forEach(function (a) {
 h += '<div class="section-title"><h2>' + txt(a) + ' · ' + cntNum(byAge[a].length) + '</h2></div>';
 h += byAge[a].map(function (d) {
 var g = d.goal; g = (g && g.join) ? g.join(" · ") : String(g || d.topic || "");
 return '<div class="row" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="ttl">' + txt(d.name_ar || d.name || d.id) + '</div><div class="sub">' + txt(g) + '</div></div><span>‹</span></div>';
 }).join("");
 });
 h += '<div style="height:70px"></div>';
 return h;
}
function agesView() {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الوحدات بالمواليد</h1>';
 h += '<div class="muted" style="line-height:1.95;margin-bottom:8px">اختار مواليد اللاعبين، وبعدها القسم اللي عايز تشتغل عليه، وتلاقي وحدة كاملة ٦٠ دقيقة جاهزة.</div>';
 h += pitchChips();
 h += birthGroupsList().map(function (x) {
 var ep = effPitch(x.key);
 var n = topicDrills(null, x.key, ep).length;
 if (!n) {
 var bp = bandPitches(x.key);
 var tgt = bp[0] || "";
 var _cl = [];
 if (bp.length) _cl.push('التمارين المتاحة للمواليد دول على ملعب ' + txt(bp.join(" أو ")));
 if (ep) _cl.push('ومفيش تمارين على ملعب ' + txt(ep));
 if (!_cl.length) _cl.push('مفيش تمارين مسجّلة للمواليد دول');
 return '<div class="card" style="padding:12px 14px;margin-bottom:10px">' +
 '<div class="ttl">مواليد ' + toAr(x.key) + '</div>' +
 '<div class="muted" style="line-height:1.85;margin:6px 0 10px">' + _cl.join("، ") + '.</div>' +
 (tgt ? '<button class="btn" onclick="MDM.setPitch(\'' + tgt + '\')">حوّل على ملعب ' + txt(tgt) + '</button>' : '') +
 '</div>';
 }
 return '<div class="row" onclick="MDM.openAgeGroup(\'' + x.key + '\')"><div><div class="ttl">مواليد ' + toAr(x.key) + '</div><div class="sub">' + cntNum(n) + ' تمرين ينفع على ملعب ' + ep + '</div></div><span>‹</span></div>';
 }).join("");
 var _unb = libDrillsAll().filter(function (d) { return !birthKeyOf(d); });
 if (_unb.length) {
 h += '<div class="row" style="margin-top:14px" onclick="MDM.openUnbirth()"><div><div class="ttl">غير مصنّف بالمواليد</div><div class="sub">' + cntNum(_unb.length) + ' تمرين بلا مواليد مسجّلة، فمش ظاهر في المجموعات</div></div><span>‹</span></div>';
 }
 h += '<div style="height:80px"></div>';
 return h;
}
var AGE_SECTIONS = [
 { key: "بدني", topics: ["سرعة", "رشاقة", "تحمل", "بدني"] },
 { key: "مهاري", topics: ["مراوغة", "تمرير", "استلام", "تسديد"] },
 { key: "تكتيكي", topics: ["ضغط", "تحولات", "استحواذ", "بناء اللعب", "تحويل اللعب", "عرضيات", "ضربات رأسية", "كرات ثابتة", "دفاع"] },
 { key: "حراس", topics: ["حراس"] }
];
/* أقرب فئة سنّية فيها تمارين للموضوع ده (عشان الموضوع يفضل ظاهر بدل ما يختفي) */
function bandStartYear(k) {
 /* «٢٠١٥–٢٠١٧» مش رقم: لازم ناخد أول سنة جوه الباند قبل أي مقارنة */
 var m = String(k || "").match(/(\d{4})/);
 return m ? +m[1] : 0;
}
function nearestBirthForTopic(topic, key, pitch) {
 var best = null, bd = 1e9, keys = {};
 var base = bandStartYear(key);
 libDrillsAll().forEach(function (d) { var bk = birthKeyOf(d); if (bk) keys[bk] = 1; });
 Object.keys(keys).forEach(function (bk) {
  if (bk === key) return;
  var n = topicDrills(topic, bk, pitch).length;
  if (!n) return;
  var dd = Math.abs(bandStartYear(bk) - base);
  if (dd < bd) { bd = dd; best = bk; }
 });
 return best;
}
function ageGroupView(key) {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>مواليد ' + toAr(key) + '</h1>';
 h += pitchChips();
 AGE_SECTIONS.forEach(function (s) {
 var rows = s.topics.map(function (t) {
 var n = topicDrills(t, key, effPitch(key)).length;
 var _lbl = n >= 6 ? "وحدة كاملة ٦٠ دقيقة" : (n >= 3 ? "٦٠ دقيقة مع مواضيع قريبة" : "٦٠ دقيقة من مواضيع قريبة");
 if (n) return '<div class="row" onclick="MDM.openTopicUnit(\'' + t + '\',\'' + key + '\')"><div><div class="ttl">' + t + '</div><div class="sub">' + cntNum(n) + ' تمرين · ' + _lbl + '</div></div><span>‹</span></div>';
 /* الموضوع بيظهر دايمًا: الاختفاء أسوأ من الفراغ — اللي مش موجود مش بيتسأل عنه */
 var near = nearestBirthForTopic(t, key, effPitch(key));
 if (near) return '<div class="row" onclick="MDM.openTopicUnit(\'' + t + '\',\'' + near + '\')"><div><div class="ttl">' + t + '</div><div class="sub">مفيش تمارين ' + t + ' لمواليد ' + toAr(key) + ' — أقرب فئة ' + toAr(near) + '</div></div><span>‹</span></div>';
 return '<div class="row"><div><div class="ttl">' + t + '</div><div class="sub">مفيش تمارين ' + t + ' لمواليد ' + toAr(key) + ' ولا لفئة تانية</div></div></div>';
 }).join("");
 if (!rows) return;
 h += '<div class="section-title"><h2>' + s.key + '</h2></div>' + rows;
 });
 return h;
}
function topicsView() {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الوحدات بالموضوع</h1>';
 h += '<div class="muted" style="line-height:1.95;margin-bottom:8px">اكتب الموضوع اللي عايز تشتغل عليه، أو اختار من اللي تحت.</div>';
 h += pitchChips();
 var m = {};
 libDrillsAll().forEach(function (d) { if (!d.topic) return; if (!pitchMatch(d, state.pitch || "خماسي")) return; m[d.topic] = (m[d.topic] || 0) + 1; });
 h += '<div class="chips">' + Object.keys(m).sort(function (a, b) { return m[b] - m[a]; }).map(function (t) {
 return '<span class="chip" onclick="MDM.openTopicPick(\'' + t + '\')">' + t + ' · ' + cntNum(m[t]) + '</span>';
 }).join("") + '</div>';
 return h;
}
function topicPickView(topic) {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + topic + '</h1>';
 h += pitchChips();
 h += '<div class="section-title"><h2>اختار المواليد</h2></div>';
 h += birthGroupsList().map(function (x) {
 var n = topicDrills(topic, x.key, effPitch(x.key)).length;
 if (!n) return "";
 var _lbl2 = n >= 6 ? "وحدة كاملة ٦٠ دقيقة" : (n >= 3 ? "٦٠ دقيقة مع مواضيع قريبة" : "٦٠ دقيقة من مواضيع قريبة");
 return '<div class="row" onclick="MDM.openTopicUnit(\'' + topic + '\',\'' + x.key + '\')"><div><div class="ttl">مواليد ' + toAr(x.key) + '</div><div class="sub">' + cntNum(n) + ' تمرين · ' + _lbl2 + '</div></div><span>‹</span></div>';
 }).join("");
 return h;
}
function unitVideoFor(topic) {
 var V = window.MIDMAR_UNIT_VIDEOS || [];
 for (var i = 0; i < V.length; i++) {
 var v = V[i];
 if (!v || !v.unit) continue;
 if (v.unit === topic || v.unit.indexOf(topic) >= 0 || topic.indexOf(v.unit) >= 0) return v;
 }
 return null;
}
function unitVideoCard(topic) {
 var v = unitVideoFor(topic);
 if (!v) return "";
 var h = '<div class="section-title"><h2>فيديو الموضوع</h2></div>';
 h += '<div class="ytRowCard"">';
 if (v.thumb) h += '<img class="ytRowThumb" src="' + v.thumb + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">';
 h += '<div class="ytRowBody"><div class="ttl">' + txt(cleanVid(v.title) || v.unit) + '</div>' + (v.dur ? '<div class="sub">' + txt(durAr(v.dur)) + '</div>' : '') + '</div>';
 /* كارت بلا زرار = وعد بفيديو مفيش طريقة تتفرج عليه: لو فيه لينك بنعرض الزرار، ولو مفيش الكارت مايتعرضش */
 if (!v.url) return '';
 h += '<button class="mpBtn" data-url="' + String(v.url).replace(/"/g,'&quot;') + '" onclick="MDM.openExt(this.getAttribute(\'data-url\'))">اتفرج على يوتيوب</button></div>';
 return h;
}
function drillRowMini(d, mins, blockLabel) {
 return '<div class="row" onclick="MDM.openExercise(\'' + d.id + '\')"><div><div class="ttl">' + txt(d.name_ar || d.id) + '</div>' +
 '<div class="sub">' + blockLabel + ' · ' + cntNum(mins) + ' دقيقة · ' + txt(d.topic || "") + '</div></div><span>‹</span></div>';
}

/* وحدات مكتوبة بالإيد: بتتعرض من الملف زي ما هي، مش بتتجمّع آليًا. */
var WRITTEN_STAGE = { "2018–2021": "البراعم ٥ إلى ٨", "2015–2017": "التأسيس ٩ إلى ١١", "2010–2014": "الشباب ١٢ إلى ١٦" };
var WRITTEN_TOPIC = { "سرعة": "السرعة", "رشاقة": "الرشاقة", "بدني": "بدني (عام)", "تحمل": "التحمل", "مراوغة": "المراوغة", "استحواذ": "تيك تاكا" };
var TOPIC_TITLE = { "استحواذ": "الاستحواذ واللعب القصير (تيك تاكا)" };
/* مفتاح مرحلة واحد للاتنين: الداتا بتكتب «التأسيس ٩–١١» والخريطة «التأسيس ٩ إلى ١١».
   بنشيل الشرطات و«إلى» والمسافات، عشان الاختلاف في الشكل ميسقّطش وحدة كاملة. */
function stageKey(s) {
 return String(s == null ? "" : s).replace(/[–—−\-]/g, " ").replace(/إلى|الى|الي/g, " ").replace(/\s+/g, " ").trim();
}
 /* فلتر السنة: التمرين بيدخل لو وسم birth_years بيغطي السنة المختارة.
    التمرين اللي بلا وسم سنة مبيتحسبش في الفلتر، وبنقول عددهم على الشاشة — مفيش فلتر بيكدب. */
 function yearMatch(d, y) {
 if (!y) return true;
 var by = d.birth_years;
 if (!by || !by.length) return false;
 var a = +by[0], b = +by[by.length - 1];
 if (!(a > 0)) return false;
 return y >= a && y <= b;
 }
 function bandYears(birthKey) {
 var m = String(birthKey || "").match(/(\d{4})\D+(\d{4})/);
 if (!m) return [];
 var out = [];
 for (var y = +m[1]; y <= +m[2]; y++) out.push(y);
 return out;
 }
 function yearChips(birthKey) {
 var ys = bandYears(birthKey);
 if (!ys.length) return "";
 var cur = state.year;
 var items = ['<span class="chip ' + (!cur ? "on" : "") + '" onclick="MDM.setYear(0)">كل السنين</span>'];
 ys.forEach(function (y) {
 items.push('<span class="chip ' + (cur === y ? "on" : "") + '" onclick="MDM.setYear(' + y + ')">' + toAr(y) + '</span>');
 });
 return '<div class="chips">' + items.join("") + '</div>';
 }
 function yearNote(birthKey) {
 if (!state.year) return "";
 var band = libDrillsAll().filter(function (d) { return birthInGroup(d, birthKey); });
 var untag = band.filter(function (d) { return !(d.birth_years || []).length; }).length;
 if (!untag) return "";
 return '<div class="muted" style="line-height:1.8;margin:6px 0">' + cntNum(untag) + ' تمرين في المجموعة دي مش موسوم بسنة، فمش داخلين في فلتر السنة.</div>';
 }
function writtenUnitFor(topic, birthKey) {
 var W = window.MIDMAR_WRITTEN_UNITS || [];
 var st = WRITTEN_STAGE[birthKey], wt = WRITTEN_TOPIC[topic];
 if (!st || !wt) return null;
 var ks = stageKey(st);
 for (var i = 0; i < W.length; i++) {
 if (W[i] && W[i].topic === wt && stageKey(W[i].stage) === ks) return W[i];
 }
 return null;
}
function writtenUnitView(u, topic, birthKey, pitch) {
 var name = TOPIC_TITLE[topic] || topic;
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>وحدة ' + txt(name) + ' · مواليد ' + toAr(birthKey) + '</h1>' + yearChips(birthKey) +
 (state.year ? '<div class="muted" style="line-height:1.8;margin:6px 0">' + 'الوحدة المكتوبة دي بتغطي المرحلة كلها، فلتر السنة بيأثر على الوحدات المتجمّعة.</div>' : '');
 h += '<div class="chips"><span class="chip on">ملعب ' + pitch + '</span><span class="chip">' + ((u.minutes || u.total) ? cntNum(u.minutes || u.total) + ' دقيقة' : '') + '</span><span class="chip">' + arCount(u.blocks.length, "بلوك واحد", "بلوكان", "بلوكات", "بلوك") + '</span></div>';
 h += '<div class="muted" style="line-height:1.9;margin:8px 0">' + txt(u.stage) + ' · الوحدة مكتوبة بلوكات جاهزة: إحماء ورئيسي ولعب وتهدئة، وكل بلوك فيه اللاعبين والمساحة والخطوات.</div>';
 h += unitVideoCard(topic);
 var clock = 0;
 u.blocks.forEach(function (b, i) {
 var from = clock; clock += (b.minutes || 0);
 var isCool = String(b.block || "").indexOf("تهدئة") >= 0;
 h += '<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center">' +
 '<b style="font-family:var(--fh)">' + toAr(i + 1) + '. ' + txt(b.block) + '</b><span class="muted">' + (b.minutes ? cntNum(b.minutes) + ' دقيقة · الدقايق ' + toAr(from + 1) + ' إلى ' + toAr(clock) : '') + '</span></div>';
 if (b.library_id) {
 h += '<div style="margin-top:8px;display:flex;justify-content:space-between;gap:8px;align-items:center" onclick="MDM.openExercise(\'' + b.library_id + '\')"><span class="ttl">' + txt(b.drill) + '</span><span style="opacity:.6">‹</span></div>';
 } else {
 h += '<div style="margin-top:8px"><b style="font-family:var(--fh)">' + txt(b.drill) + '</b></div>';
 }
 if (b.players) h += '<div class="fnote" style="margin-top:8px">اللاعبين</div><div style="line-height:1.9">' + txt(b.players) + '</div>';
 if (b.space) h += '<div class="fnote" style="margin-top:6px">المساحة</div><div style="line-height:1.9">' + txt(b.space) + '</div>';
 if (b.goal) h += '<div class="muted" style="margin-top:6px;line-height:1.9">' + txt(b.goal) + '</div>';
 if (b.how) h += '<div style="margin-top:8px;line-height:1.95">' + txt(b.how) + '</div>';
 if (b.progress && !isCool) h += '<div style="margin-top:8px"><span class="chip">تصعيب</span> <span style="line-height:1.9">' + txt(b.progress) + '</span></div>';
 if (b.regress && !isCool) h += '<div style="margin-top:6px"><span class="chip">تبسيط</span> <span style="line-height:1.9">' + txt(b.regress) + '</span></div>';
 h += '</div>';
 });
 if (pitch === "سباعي" && u.to_7v7) {
 h += '<div class="card" style="margin-top:12px"><div class="ttl">على ملعب سباعي</div><div style="margin-top:6px;line-height:1.95">' + txt(u.to_7v7) + '</div></div>';
 }
 h += '<div style="height:70px"></div>';
 if (pitch === "١١" && u.to_11v11) {
 h += '<div class="card" style="margin-top:12px"><div class="ttl">على ملعب ١١</div><div style="margin-top:6px;line-height:1.95">' + txt(u.to_11v11) + '</div></div>';
 }
 return h;
}
function unitPlanView(topic, birthKey) {
 var pitch = effPitch(birthKey);
 var wu = writtenUnitFor(topic, birthKey);
 if (wu) return writtenUnitView(wu, topic, birthKey, pitch);
 var _pool = libDrillsAll().filter(function (d) {
 return d.topic === topic && birthInGroup(d, birthKey) && pitchMatch(d, pitch);
 });
 if (!_pool.length) {
 var _nm = TOPIC_TITLE[topic] || topic;
 return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>' +
 '<h1>وحدة ' + txt(_nm) + ' · مواليد ' + toAr(birthKey) + '</h1>' +
 '<div class="card"><div style="line-height:1.95">مفيش وحدات جاهزة للملعب ' + txt(pitch) + ' لمواليد ' + toAr(birthKey) + '.</div>' +
 ((bandPitches(birthKey) || []).length ? '<div class="muted" style="margin-top:6px;line-height:1.8">التمارين المتاحة للمواليد دول على ملعب ' + txt((bandPitches(birthKey) || []).join(" · ")) + '.</div>' : '<div class="muted" style="margin-top:6px;line-height:1.8">مفيش تمارين موسومة بملعب للمواليد دول خالص.</div>') + '</div>';
 }
 var REL = { "سرعة": ["بدني", "رشاقة", "تحمل"], "رشاقة": ["بدني", "سرعة"], "تحمل": ["بدني", "سرعة"], "بدني": ["تحمل", "سرعة", "رشاقة"],
 "مراوغة": ["استلام", "تمرير"], "استلام": ["تمرير", "مراوغة"], "تمرير": ["استلام", "استحواذ"], "تسديد": ["تمرير", "عرضيات"],
 "ضغط": ["دفاع", "تحولات"], "دفاع": ["ضغط", "تحولات"], "تحولات": ["ضغط", "استحواذ"], "استحواذ": ["تمرير", "تحويل اللعب"],
 "بناء اللعب": ["استحواذ", "تمرير"], "تحويل اللعب": ["استحواذ", "عرضيات"], "عرضيات": ["تسديد", "تحويل اللعب"],
 "ضربات رأسية": ["عرضيات", "كرات ثابتة"], "كرات ثابتة": ["عرضيات", "ضربات رأسية"], "حراس": ["تسديد", "دفاع"] };
 function bandOf(b, p, blocks) {
 return libDrillsAll().filter(function (d) { return birthInGroup(d, b) && pitchMatch(d, p) && (d.blocks || []).indexOf(blocks) >= 0; });
 }
 function anyBand(b, blocks) { return libDrillsAll().filter(function (d) { return birthInGroup(d, b) && (d.blocks || []).indexOf(blocks) >= 0; }); }
 var topics = [topic].concat(REL[topic] || []);
 function poolFor(blocks) {
 var out = [];
 if (blocks === "إحماء") {
 out = libDrillsAll().filter(function (d) {
 return d.topic === topic && birthInGroup(d, birthKey) && pitchMatch(d, pitch) && yearMatch(d, state.year) && (d.blocks || []).indexOf("إحماء") >= 0;
 });
 if (out.length) return out;
 }
 topics.forEach(function (t) {
 out = out.concat(libDrillsAll().filter(function (d) {
 return d.topic === t && birthInGroup(d, birthKey) && pitchMatch(d, pitch) && yearMatch(d, state.year) && (d.blocks || []).indexOf(blocks) >= 0;
 }));
 });
 if (!out.length) out = bandOf(birthKey, pitch, blocks);
 if (!out.length) out = anyBand(birthKey, blocks);
 if (!out.length) out = libDrillsAll().filter(function (d) { return (d.blocks || []).indexOf(blocks) >= 0; });
 return out;
 }
 var seen = {}, plan = [];
 function take(list, n, mins, label) {
 var got = 0;
 for (var i = 0; i < list.length && got < n; i++) {
 var d = list[i];
 if (seen[d.id]) continue;
 seen[d.id] = 1; plan.push({ d: d, mins: mins, b: label }); got++;
 }
 return got;
 }
 take(poolFor("إحماء"), 2, 8, "إحماء");
 take(poolFor("رئيسي"), 3, 12, "رئيسي");
 take(poolFor("تهدئة"), 1, 8, "تهدئة");
 var guard = 0;
 while (plan.length < 6 && guard++ < 8) { if (!take(poolFor("رئيسي"), 1, 12, "رئيسي")) break; }
 var total = plan.reduce(function (s2, x) { return s2 + x.mins; }, 0);
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>وحدة ' + topic + ' · مواليد ' + toAr(birthKey) + '</h1>' + yearChips(birthKey) + yearNote(birthKey);
 h += '<div class="chips"><span class="chip on">ملعب ' + pitch + '</span><span class="chip">' + cntNum(total) + ' دقيقة</span><span class="chip">من الإحماء للتهدئة</span></div>';
 h += '<div class="muted" style="line-height:1.9;margin:8px 0">' + arCount(plan.length, "بلوك واحد", "بلوكان", "بلوكات", "بلوك") + ' · ' + cntNum(total) + ' دقيقة · الوحدة متجمّعة من ' + cntNum(topicDrills(topic, birthKey, pitch).length) + ' تمرين في الموضوع ده</div>';
 h += unitVideoCard(topic);
 var clock = 0;
 plan.forEach(function (x, i) {
 var from = clock; clock += x.mins;
 h += '<div class="card" style="margin-top:12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center">' +
 '<b style="font-family:var(--fh)">' + toAr(i + 1) + '. ' + txt(x.b) + '</b><span class="muted">' + cntNum(x.mins) + ' دقيقة · الدقايق ' + toAr(from + 1) + ' إلى ' + toAr(clock) + '</span></div>';
 h += '<div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="ttl" style="cursor:pointer;text-decoration:underline" onclick="MDM.openExercise(\'' + x.d.id + '\')">' + txt(x.d.name_ar || x.d.id) + '</span>' +
 '<span class="chip">' + txt(x.d.topic || "") + '</span></div>';
 if (x.d.goal) h += '<div class="muted" style="margin-top:6px;line-height:1.9">' + txt(x.d.goal) + '</div>';
 var steps = Array.isArray(x.d.steps) ? x.d.steps : [];
 if (steps.length) h += '<ol class="steps" style="margin-top:8px">' + steps.slice(0, 4).map(function (s3) { return '<li>' + txt(s3) + '</li>'; }).join("") + '</ol>';
 h += '</div>';
 });
 return h;
}

function diag() {
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>قياس السرعة</h1>';
 h += '<div class="muted" style="margin-bottom:14px">الأرقام دي مقاسة على الجهاز اللي التطبيق شغال عليه دلوقتي، بالمللي ثانية. ابعتها زي ما هي. </div>';
 if (PERF.open !== null) h += kv("زمن فتح التطبيق", toAr(PERF.open) + " مللي ثانية");
 if (window.MidmarNative && window.MidmarNative.nativeOpenMs) {
 var nmMs = window.MidmarNative.nativeOpenMs();
 if (nmMs > 0) h += kv("فتح الشاشة الأصلية", toAr(Math.round(nmMs)) + " مللي ثانية");
 }
 if (PERF.paint !== null) h += kv("زمن أول رسم للشاشة", toAr(PERF.paint) + " مللي ثانية");
 if (PERF.firstSearch !== null) h += kv("زمن أول بحث", toAr(PERF.firstSearch) + " مللي ثانية");
 if (PERF.lastSearch !== null) h += kv("زمن آخر بحث", toAr(PERF.lastSearch) + " مللي ثانية");
 h += kv("عدد الدروس في الفهرس", toAr(libLessonsTotal()));
 h += kv("عدد التمارين في الفهرس", toAr((LIB.drillIndex || []).length));
 h += kv("عدد الوحدات في الفهرس", toAr((LIB.unitIndex || []).length));
 h += '<div class="section-title"><h2>حزمة المكتبة</h2></div>';
 h += kv("ملف الحزمة", "midmar-library.js");
 h += kv("إصدار الحزمة", toAr(LIB.version || 0));
 h += kv("أجزاء جلسة في المكتبة", toAr((LIB.drillIndex || []).filter(function (d) { return d.kind !== "تمرين"; }).length));
 var TT0 = (window.MIDMAR_T && window.MIDMAR_T.s) ? window.MIDMAR_T.s : [];
 h += kv("زمن قراءة الحزمة", TT0.length >= 2 ? toAr(Math.round(TT0[1] - TT0[0])) + " مللي ثانية" : "—");
 var loadedC = 0, loadedD = 0;
 for (var lk in state.libCenters) { loadedC++; loadedD += (state.libCenters[lk].drills || []).length; }
 h += kv("مراكز المكتبة المحمّلة", toAr(loadedC) + " من " + toAr(IDX.centers.length));
 h += kv("تمارين في الذاكرة دلوقتي", toAr(loadedD));
 var TT = window.MIDMAR_T && window.MIDMAR_T.s ? window.MIDMAR_T.s : [];
 if (TT.length >= 2) {
 h += '<div class="section-title"><h2>تفصيل الفتح</h2></div>';
 h += kv("قراءة الحزمة والواجهة", toAr(Math.round(TT[0])) + " مللي ثانية");
 h += kv("تحليل الواجهة والمنطق", PERF.beforeBoot === null ? "—" : toAr(Math.round(PERF.beforeBoot - (TT[2] || TT[0]))) + " مللي ثانية");
 h += kv("بناء أول شاشة", (PERF.render === null || PERF.beforeBoot === null) ? "—" : toAr(Math.round(PERF.render - PERF.beforeBoot)) + " مللي ثانية");
 if (PERF.fonts !== null) h += kv("الخطوط جاهزة", toAr(PERF.fonts) + " مللي ثانية");
 }
 h += '<button class="btn" style="margin-top:10px" onclick="MDM.bench()">قياس بحث جديد</button>';
 if (PERF.bench !== null) {
 h += '<div style="margin-top:12px">' + kv("قياس البحث الجديد", toAr(PERF.bench) + " مللي ثانية") +
 kv("متوسط ١٠٠ بحث", toAr(PERF.benchAvg) + " مللي ثانية") + "</div>";
 }
 h += '<div class="muted" style="margin-top:10px">قيس مرتين: أول مرة بعد التثبيت على طول، وتاني مرة بعد ما تقفل التطبيق من خلفية الجهاز وتفتحه من جديد. رقم أول تشغيل بيكون أعلى دايمًا. </div>';
 h += '<div class="muted" style="margin-top:14px">إزاي تقرا الرقم: «زمن فتح التطبيق» من لحظة ما الأيقونة تتفتح لحد ما الشاشة الرئيسية تظهر. لو الرقم أقل من ١٠٠٠ مللي ثانية يبقى الفتح سريع. </div>';
 return h;
 }

 function ytItems() {
 var Y = window.MIDMAR_YT_VIDEOS || {};
 return (Y.items || []).filter(function (v) { return v && v.id && v.yt; });
 }
 function ytLine(t) {
 var s = String(t || "").replace(/\s+/g, " ").trim();
 if (s.length <= 240) return s;
 var c = s.slice(0, 240);
 var k = Math.max(c.lastIndexOf(". "), c.lastIndexOf("؟ "), c.lastIndexOf("! "));
 if (k > 60) return c.slice(0, k + 1);
 var sp = c.lastIndexOf(" ");
 return (sp > 60 ? c.slice(0, sp) : c) + ".";
 }
 function ytRow(v) {
 var meta = [];
 if (v.lic) meta.push(v.lic);
 if (v.ch) meta.push(v.ch);
 var th = v.thumb
 ? '<img class="ytImg" src="' + v.thumb + '" alt="" loading="lazy"><span class="ytG"></span>'
 : '<span class="ytTile" aria-hidden="true"><svg width="112" height="63" viewBox="0 0 112 63" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="1" y="1" width="110" height="61" rx="10"/><path d="M48 21 64 31.5 48 42z"/></svg></span>';
 return '<div class="mvcCard" onclick="MDM.openYt(\'' + v.id + '\')">' + th +
 '<span class="mvcBody"><span class="ytT">' + txt(v.t) + '</span>' +
 '<span class="ytS" style="display:block;line-height:1.85;opacity:.92">' + txt(ytLine(v.d)) + '</span>' +
 '<span class="ytS">' + txt(meta.join(" · ")) + '</span></span>' +
 '<span class="ytPl">' + ti("play", 16) + '</span></div>';
 }

 /* فيديوهات الوحدة: أي فيديو يوتيوب مربوط بتمرين من تمارين الوحدة. مفيش فيديو = مفيش بلوك. */
 function unitVideos(id) {
 var u = unitById(id) || {};
 var L = (window.MIDMAR_UNIT_LINKS && window.MIDMAR_UNIT_LINKS.links) || {};
 var m = L[id] || {};
 var ids = [];
 ['warmup', 'main', 'ssg'].forEach(function (k) {
 var d = (u[k] && u[k].drill_id) || m[k];
 if (d) ids.push(d);
 });
 (u.session_b || []).forEach(function (b, i) {
 var d = b.drill_id || m['session_b:' + i];
 if (d) ids.push(d);
 });
 var all = ytItems(), out = [], seen = {}, i, v;
 for (i = 0; i < all.length; i++) {
 v = all[i];
 if (v.drill && ids.indexOf(v.drill) >= 0 && !seen[v.id]) { seen[v.id] = 1; out.push(v); }
 }
 return out;
 }
 function ytRowCard(v) {
 var h = '<div class="ytRowCard" onclick="MDM.playYt(\'' + v.id + '\')">';
 if (v.thumb) h += '<img class="ytRowThumb" src="' + v.thumb + '" alt="" loading="lazy">';
 h += '<div class="ytRowBody"><div class="ttl">' + txt(cleanVid(v.t)) + '</div>';
 h += '</div><span class="ytRowPl">' + ti("play", 14) + '</span></div>';
 return h;
 }
 function unitVideoBlock(id) {
 var vs = unitVideos(id);
 /* فيديو الوحدة المتحقق (إنجليزي + ملخص عربي) من data/unit-videos-en.js — يتعرض الأول */
 var UV = (window.MDM_UNIT_VID_EN && window.MDM_UNIT_VID_EN.list) || [];
 var pick = null;
 for (var _i = 0; _i < UV.length; _i++) if (UV[_i] && UV[_i].id === id) { pick = UV[_i]; break; }
 if (!pick && !vs.length) return '';
 var h = '<div class="section-title"><h2>فيديو الوحدة</h2>' +
 '<span class="muted">' + cntNum((pick ? 1 : 0) + vs.length) + ' فيديو</span></div>';
 if (pick) {
 h += '<div class="ytRowCard"">' +
 '<div class="ytRowBody"><div class="ttl">' + txt(pick.title || '') + '</div>' +
 (pick.summary ? '<div class="ytS" style="display:block;line-height:1.85;opacity:.92">' + txt(pick.summary) + '</div>' : '') +
 '<div class="ytS">' + txt([pick.channel, pick.dur].filter(Boolean).join(' · ')) + '</div></div>' +
 unavailableVideo() + '</div>';
 }
 h += vs.map(ytRowCard).join('');
 return h;
 }
 function ytView(id) {
 var v = ytItems().find(function (x) { return x.id === id; });
 return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>' + (v ? '<h1>' + txt(cleanVid(v.t)) + '</h1>' : '') + unavailableVideo();
 }
 /* الفيديوهات التعليمية: القايمة بتتولّد من الملفات الموجودة فعلاً جوه التطبيق (data/video-present.js)،
   مفيش قايمة ثابتة بإيد. أي فيديو ملفه مش موجود مش بيتعرض ولا بيتعدّ. */
function vidsPresent() {
 var D = window.MDM_VIDEOS_PRESENT || {};
 /* القاعدة: كارت الفيديو بملف مش موجود مايتعرضش ولا بيتعدّ */
 return (D.items || []).filter(function (v) { return v && v.src && mediaPresent(v.src); });
}
function videosList() {
 var V = vidsPresent();
 /* الحزمة على الجهاز ولا لأ: مفيش شارة «أوفلاين» على حاجة مش متحمّلة */
 var PK = null;
 try { PK = (window.MDM && MDM.mediaPackState) ? MDM.mediaPackState() : null; } catch (e) { PK = null; }
 var onDev = !!(PK && PK.pack && PK.state === "ready");
 var h = '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>الفيديوهات التعليمية</h1>';
 if (onDev) {
  h += '<div class="muted">' + cntNum(V.length) + ' فيديو موجود على الجهاز، بيفتح من غير نت جوه التطبيق.</div>';
 } else {
 if (!V.length) h += '<div class="muted">مفيش فيديو محلي جوه الحزمة. الفيديوهات الأونلاين اللي تحت بتفتح لما يكون فيه نت.</div>';
 else h += '<div class="muted">حزمة الفيديو لسه ما نزلتش. نزّلها مرة واحدة، وبعد كده ال' + cntNum(V.length) + ' فيديو دول بيتفرّجوا من غير نت.</div>';
  if (window.MDM && MDM.mpBlock) h += MDM.mpBlock(PK || { packBytes: 0 }, "حزمة الفيديو", "فيديوهات التمارين، تنزيل مرة واحدة.");
 }
 if (!V.length) return h + '<div class="card muted">مفيش فيديو على الجهاز.</div>';
 var groups = {};
 V.forEach(function (v) { (groups[v.center || "c2"] = groups[v.center || "c2"] || []).push(v); });
 Object.keys(groups).forEach(function (cid) {
 var c = centerById(cid);
 h += '<div class="section-title"><h2>' + (c ? c.name : "فيديوهات") + '</h2><span class="muted">' + cntNum(groups[cid].length) + "</span></div>";
 h += groups[cid].map(function (v) {
 return '<div class="row" onclick="MDM.playInline(\'' + v.id + '\',\'' + v.src + '\')"><div><div class="ttl">' + txt(v.t || v.id) + '</div><div class="sub">' + (v.kind === "lesson" ? "فيديو درس" : "فيديو قصير") + '</div></div><span style="display:flex;align-items:center;gap:8px"><span class="chip" style="font-size:14px;opacity:.85;white-space:nowrap;flex:0 0 auto;padding:3px 8px;line-height:1.5">' + (onDev ? "أوفلاين" : "محتاج تنزيل") + '</span><span style="color:var(--accent2)">▶</span></span></div>' +
 '<div id="vinl_' + v.id + '"></div>';
 }).join("");
 });
 var YV = ytItems();
 if (YV.length) {
 h += '<div class="section-title"><h2>فيديوهات أونلاين</h2><span class="muted">' + cntNum(YV.length) + ' فيديو، محتاجة نت</span></div>';
 h += YV.map(ytRow).join("");
 }
 return h;
}
function lessonTitle(id) {
 var cs = LIB.centers || {};
 for (var c in cs) { var ls = (cs[c] || {}).lessons || []; for (var i = 0; i < ls.length; i++) if (ls[i].id === id) return ls[i].ar || ls[i].title || id; }
 for (var j = 0; j < (IDX.lessonIndex || []).length; j++) if (IDX.lessonIndex[j].id === id) return IDX.lessonIndex[j].title || id;
 return id;
 }


/* وضع البداية ومعايير النجاح: بس للتمارين اللي إطار المراجع كتبها. */
/* فيديوهات التمرين الحقيقية — ملفات محلية أوفلاين، مشغل حقيقي بيفتح على أول فريم. */
function drillVideos(id) {
 var ALL = (window.MIDMAR_DRILL_VIDEOS && window.MIDMAR_DRILL_VIDEOS.items) || [];
 var mine = [], i;
 for (i = 0; i < ALL.length; i++) if ((ALL[i].drills || []).indexOf(id) >= 0) mine.push(ALL[i]);
 if (!mine.length) return "";
 var h = '<div class="card"><div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin-bottom:10px">فيديو التمرين</div>';
 for (i = 0; i < mine.length; i++) {
  var v = mine[i];
  h += '<div style="margin-bottom:' + (i === mine.length - 1 ? '0' : '16px') + '">' +
   '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span style="line-height:1.9">' + latLine(v.t || "") + '</span><span class="chip" style="font-size:14px;opacity:.85;white-space:nowrap;flex:0 0 auto;padding:3px 8px;line-height:1.5">فيديو تصوير حقيقي</span></div>' +
   '<video controls playsinline muted preload="metadata" poster="" style="width:100%;border-radius:14px;background:#0B0B0B;display:block" src="' + v.file + '"></video>' +
   '<div class="muted" style="font-size:14px;line-height:1.9;margin-top:8px">' + latLine(v.d || "") + '</div>' +
   '<div class="muted" style="font-size:14px;line-height:1.8;margin-top:6px">' + fmtSecs(Math.round(v.secs || 0)) + ' · ' + v.w + '×' + v.h + ' · أوفلاين · ' + latLine(v.lic || "") + '</div>' +
  '</div>';
 }
 h += '</div>';
 var YV = ytItems();
 if (YV.length) {
 h += '<div class="section-title"><h2>فيديوهات أونلاين</h2><span class="muted">' + cntNum(YV.length) + ' فيديو، محتاجة نت</span></div>';
 h += YV.map(ytRow).join("");
 }
 return h;
}
function drillExtras(id) {
 var X = (window.MIDMAR_DRILL_EXTRAS && window.MIDMAR_DRILL_EXTRAS.drills) || {};
 var x = X[id];
 if (!x) return "";
 var LAB = { area: "المساحة", players: "الأعداد والتوزيع", ball_start: "مكان الكرة الأولى", team_shape: "شكل كل فريق", goals: "الاتجاه والمرامي", constraints: "القيود المعلنة" };
 var h = "";
 if ((x.start_position || []).length) {
 h += '<div class="card"><div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin-bottom:8px">وضع البداية</div>' +
 x.start_position.map(function (e) {
 return '<div style="padding:7px 0;border-bottom:1px solid var(--line,#E8D9C0)">' +
 '<div class="muted" style="font-size:14px;margin-bottom:2px">' + (LAB[e.key] || e.key) + '</div>' +
 '<div style="line-height:1.9">' + latLine(e.text || "") + '</div></div>';
 }).join("") + '</div>';
 }
 var sc = x.success_criteria || {};
 var bullet = function (arr) {
 return (arr || []).map(function (t) { return '<li style="line-height:1.9">' + latLine(t) + '</li>'; }).join("");
 };
 if ((sc.execution || []).length || (sc.outcome || []).length || sc.measure || sc.attempt_unit) {
 h += '<div class="card"><div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin-bottom:8px">معايير النجاح</div>';
 if ((sc.execution || []).length) h += '<div class="muted" style="font-size:14px;margin:4px 0 2px">تنفيذ</div><ul style="margin:0;padding-inline-start:18px">' + bullet(sc.execution) + '</ul>';
 if ((sc.outcome || []).length) h += '<div class="muted" style="font-size:14px;margin:10px 0 2px">نتيجة</div><ul style="margin:0;padding-inline-start:18px">' + bullet(sc.outcome) + '</ul>';
 if (sc.attempt_unit) h += '<div class="muted" style="font-size:14px;margin:10px 0 2px">وحدة المحاولة والعدّ</div><div style="line-height:1.9">' + latLine(sc.attempt_unit) + '</div>';
 if (sc.baseline) h += '<div style="margin-top:10px;padding:8px 10px;border-radius:12px;background:rgba(138,122,99,.08);font-size:14px;color:#7a6a55;line-height:1.85">' + latLine(sc.baseline) + '</div>';
 if (sc.target) h += '<div style="margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(138,122,99,.08);font-size:14px;color:#7a6a55;line-height:1.85">' + latLine(sc.target) + '</div>';
 if (sc.measure) h += '<div class="muted" style="font-size:14px;margin:10px 0 2px">طريقة العدّ</div><div style="line-height:1.9">' + latLine(sc.measure) + '</div>';
 h += '</div>';
 }
 return h;
}
 function videoView(id) {
 var V = vidsPresent(), v = null;
 for (var i = 0; i < V.length; i++) if (V[i].id === id) v = V[i];
 if (!v) return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button>' +
  '<h1>' + txt(v.t || 'فيديو') + '</h1><div class="card muted" style="line-height:1.9">الفيديو ده مش جوه الحزمة.</div>' +
  '<button class="btn" style="margin-top:12px" onclick="MDM.openVideos()">ارجع لقايمة الفيديوهات</button>';
 return '<button class="back" onclick="MDM.back()">' + backLabel() + '</button><h1>' + v.t + '</h1>' +
 '<video controls autoplay playsinline preload="metadata" style="width:100%;border-radius:16px;background:#EADFC8;display:block" src="' + v.src + '"></video>' +
 '<p style="margin-top:10px">' + (v.d || "") + '</p>' +
 (function () {
 var ls = v.lesson || [];
 if (!ls.length) return '';
 var hh = '<div class="section-title"><h2>الدرس المرتبط</h2></div>';
 hh += ls.map(function (lid) {
 return '<div class="row" onclick="MDM.openLesson(\'' + lid + '\')"><div><div class="ttl">' + lessonTitle(lid) + '</div><div class="sub">يفتح الدرس كامل</div></div><span>‹</span></div>';
 }).join("");
 return hh;
 })() +
 '<div class="muted">أوفلاين · ' + (v.app === "phys" ? "فسيولوجيا التمرين" : "التغذية الرياضية") + '</div>';
 }

 /* معلومات الكورة: ٥ معلومات كل يوم بتتغير بالتاريخ من غير نت.
    الملف data/football-facts.js — بيتستبدل بكل دفعة جديدة، والكود ما بيتغيرش. */
 function factsList() {
  var M = window.MIDMAR_FACTS || { meta: {}, facts: [] };
  return (M.facts || []).slice().sort(function (a, b) { return (+a.day) - (+b.day) || String(a.id).localeCompare(String(b.id)); });
 }
 function factsPerDay() {
  var M = window.MIDMAR_FACTS || { meta: {} };
  var n = +(((M.meta) || {}).facts_per_day) || 0;
  if (n > 0) return n;
  return factsList().filter(function (f) { return +f.day === factsDayIndex(); }).length;
 }
 function factsMaxDay() {
  var m = 0; factsList().forEach(function (f) { if (+f.day > m) m = +f.day; });
  return m;
 }
 function factsDayRaw() {
  var M = window.MIDMAR_FACTS || { meta: {} };
  var sd = "";
  try { if (window.MDM_PATH && MDM_PATH.startDate) sd = String(MDM_PATH.startDate() || ""); } catch (e) { sd = ""; }
  if (!sd) sd = String((M.meta || {}).start_date || "");
  var m = sd.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  var d = 1;
  if (m) {
   var t0 = new Date(+m[1], +m[2] - 1, +m[3]).getTime();
   d = Math.floor((today - t0) / 86400000) + 1;
  }
  return d >= 1 ? d : 1;
 }
 /* مفيش لفّ صامت: بعد آخر يوم بنثبّت على maxDay، والشاشة بتقول إن الدفعة خلصت */
 function factsDayIndex() {
  var maxDay = factsMaxDay();
  if (!maxDay) return 1;
  var d = factsDayRaw();
  return d > maxDay ? maxDay : d;
 }
 function factsCycleDone() {
  var maxDay = factsMaxDay();
  return maxDay > 0 && factsDayRaw() > maxDay;
 }
 function factsScreen() {
  var F = factsList(), day = (+state.factDay > 0) ? +state.factDay : factsDayIndex();
  var todays = F.filter(function (f) { return +f.day === day; });
  var _noVid = todays.filter(function (f) { var v = f.video || {}; return !(v.url && /^https?:\/\//.test(v.url)); }).length;
  var h = '<div class="hdA"><h1>معلومات الكورة</h1><div class="muted">' + cntNum(todays.length) + ' معلومات اليوم، يوم ' + cntNum(day) + ' من ' + cntNum(factsMaxDay()) +
   (_noVid ? ' · ' + cntNum(_noVid) + ' بلا فيديو' : '') + '</div></div>';
  if (!(+state.factDay > 0) && factsCycleDone()) h += '<div class="card" style="margin-top:10px;line-height:1.95">وصلت لآخر المعلومات المتاحة دلوقتي. الدفعات الجديدة بتنزل مع تحديثات التطبيق.</div>';
  if (!todays.length) return h + '<div class="card muted" style="line-height:1.95">مفيش معلومات مرتبطة باليوم ده.</div>' +
    '<div class="gaTop"><button class="btn wide" onclick="MDM.openFactsDay(1)">ابدأ من اليوم الأول</button></div>';
  h += todays.map(function (f) {
   var vid = f.video || {}, hasVid = !!(vid.url && /^https?:\/\//.test(vid.url));
   var s = '<div class="xd-card" style="margin:10px 0;padding:14px">';
   s += '<div class="xd-itt" style="font-size:17px;line-height:1.65">' + escT(f.title || "") + '</div>';
   s += '<div class="xd-its" style="line-height:1.95;margin-top:8px">' + escT(f.text || "") + '</div>';
   if (f.era) s += '<div class="muted" style="margin-top:8px">' + escT(f.era) + '</div>';
   if (hasVid) {
    s += '<a class="srcl" href="' + escH(vid.url) + '" target="_blank" rel="noopener" style="display:block;margin-top:10px">' +
      ti("play", 16) + ' ' + escT(vid.title || "فيديو") + (vid.duration ? ' · ' + escT(vid.duration) : "") + (vid.channel ? ' · ' + escT(vid.channel) : "") + '</a>';
   } else {
    /* معلومة بلا فيديو: بتظهر بحالة واضحة إن الفيديو ناقص، ومش بتتعدّ مكتملة في عدّاد اليوم */
    var _st = String(vid.status || "");
    s += '<div class="muted" style="margin-top:10px;color:#8A4A12">' + ti("clock", 16) + ' ' + (_st === "to_be_produced_inhouse" ? "بدون فيديو" : "بدون فيديو") + '</div>';
   }
   var srcs = f.sources || [];
   if (srcs.length) {
    s += '<div class="xd-its" style="margin-top:10px;line-height:1.8">' + srcs.map(function (x) {
      var nm = escT(x.name || "");
      return x.url ? '<a class="srcl" href="' + escH(x.url) + '" target="_blank" rel="noopener">' + nm + '</a>' : nm;
    }).join(' · ') + '</div>';
   }
   s += '</div>';
   return s;
  }).join('');
  return h;
 }
 
/* ===== مسار تحليل ماتشات الولاد (MDM_YOUTH_ANALYSIS) ===== */
var YA_KEY = "mdm_youth_analysis_docs";
function yaEsc(t) {
  return String(t === undefined || t === null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function yaData() { return window.MDM_YOUTH_ANALYSIS || null; }
function yaSt() { try { var v = JSON.parse(localStorage.getItem(YA_KEY) || "{}"); return (v && typeof v === "object") ? v : {}; } catch (e) { return {}; } }
function yaSave(v) { try { localStorage.setItem(YA_KEY, JSON.stringify(v)); } catch (e) { } }
function yaYearFromBand(b) {
  var lab = String((b && b.label) || "").replace(/[\u0660-\u0669]/g, function (d) { return "0123456789"["\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(d)]; });
  var m = lab.match(/(\d{4})\s*[^\d]{1,4}\s*(\d{4})/);
  if (m) return { from: parseInt(m[1], 10), to: parseInt(m[2], 10) };
  var one = lab.match(/(\d{4})/);
  if (one) return { from: parseInt(one[1], 10), to: parseInt(one[1], 10) };
  return null;
}
function yaBandFor(year) {
  var D = yaData(); if (!D) return null;
  var hit = null;
  (D.bands || []).forEach(function (b) { var r = yaYearFromBand(b); if (r && year >= r.from && year <= r.to) hit = b; });
  return hit;
}
function yaState() {
  var s = yaSt();
  if (!s.year) s.year = 2016;
  if (!s.fields) s.fields = {};
  return s;
}
function yaSetYear(y) { var s = yaState(); s.year = y; yaSave(s); if (window.MDM && MDM.render) MDM.render(); }
function yaSetField(k, v) { var s = yaState(); s.fields[k] = v; yaSave(s); }
function yaScreen() {
  var D = yaData();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!D) return h + '<h1>تحليل ماتش الولاد</h1><div class="card">البيانات مش محمّلة.</div>';
  var st = yaState();
  h += '<h1>' + yaEsc(String((D.meta || {}).name_ar || 'تحليل ماتش الولاد')) + '</h1>';
  h += '<div class="yaRule">' + yaEsc(String((D.meta || {}).rule || "")) + '</div>';
  if ((D.meta || {}).note) h += '<div class="muted" style="line-height:1.9;margin:8px 0 4px">' + yaEsc(String(D.meta.note)) + '</div>';

  /* الدروس التمهيدية الأول */
  var intro = D.intro || {};
  var les = intro.lessons || [];
  if (les.length) {
    h += '<div class="section-title"><h2>' + yaEsc(String(intro.title || 'التحليل من الصفر')) + '</h2><span class="muted">' + nLess(les.length) + '</span></div>';
    if (intro.note) h += '<div class="muted" style="line-height:1.9;margin-bottom:8px">' + yaEsc(String(intro.note)) + '</div>';
    h += les.map(function (l) {
      return '<div class="row" onclick="MDM.openYALesson(\'' + yaEsc(String(l.id)) + '\')"><div><div class="ttl">' + toAr(l.n || 0) + '. ' + yaEsc(String(l.title || "")) + '</div>' +
        '<div class="sub">' + yaEsc(String(l.hook || "")) + '</div></div><span>‹</span></div>';
    }).join("");
  }

  /* اختيار المواليد */
  h += '<div class="section-title"><h2>اختار المواليد</h2><span class="muted">' + toAr(st.year) + '</span></div>';
  var years = [];
  (D.bands || []).forEach(function (b) { var r = yaYearFromBand(b); if (r) for (var y = r.from; y <= r.to; y++) years.push(y); });
  years.sort(function (a, b) { return a - b; });
  h += '<div class="yaChips">' + years.map(function (y) {
    return '<button class="yaChip' + (y === st.year ? ' on' : '') + '" onclick="MDM.yaYear(' + y + ')">' + toAr(y) + '</button>';
  }).join("") + '</div>';

  var band = yaBandFor(st.year);
  if (!band) return h + '<div class="card">مفيش نطاق للمواليد دي.</div>';
  h += '<div class="card yaBand"><div class="ttl">' + yaEsc(String(band.label || "")) + '</div>' +
    '<div class="muted" style="line-height:1.9">' + yaEsc(String(band.ages || "")) + ' · ' + yaEsc(String(band.format || "")) + '</div>' +
    ((band.periods || []).length ? '<div class="muted" style="line-height:1.9">' + (band.periods || []).map(function (p) { return yaEsc(String(p.name || "")) + ' ' + toAr(p.minutes || 0) + ' دقيقة'; }).join(' · ') + '</div>' : '') +
    (band.note ? '<div class="yaNote">' + yaEsc(String(band.note)) + '</div>' : '') + '</div>';

  h += '<div class="row" onclick="MDM.openFocus24()"><div><div class="ttl">تحليل ماتش كامل</div><div class="sub">' + cntNum(fpAll().length) + ' نقطة تغطي ماتش كامل: تبص على إيه، تكتب إيه، وتعمل إيه</div></div><span>‹</span></div>';

  if (band.hasMatch === false) {
    h += '<div class="card"><div class="ttl">مفيش تحليل هنا</div><div class="muted" style="line-height:1.9">' + yaEsc(String(band.note || "")) + '</div></div>';
    if ((band.watch || []).length) h += '<div class="card"><div class="ttl">تبص على إيه</div>' + (band.watch || []).map(function (x) { return '<div class="muted" style="line-height:1.9">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';
    if ((band.numbers || []).length) h += '<div class="card"><div class="ttl">تعدّ إيه</div>' + (band.numbers || []).map(function (x) { return '<div class="muted" style="line-height:1.9">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';
    if ((band.banned || []).length) h += '<div class="card"><div class="ttl">ممنوع</div>' + (band.banned || []).map(function (x) { return '<div class="muted" style="line-height:1.9">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';
    return h;
  }

  /* الخطوات */
  h += '<div class="section-title"><h2>الخطوات</h2><span class="muted">' + cntNum((D.steps || []).length) + ' خطوة</span></div>';
  h += (D.steps || []).map(function (stp, i) {
    return '<div class="yaStep"><div class="yaStepH"><span class="yaNum">' + toAr(i + 1) + '</span><span>' + yaEsc(String(stp.title || "")) + '</span>' +
      (stp.minutes ? '<span class="yaMin">' + toAr(stp.minutes) + ' دقيقة</span>' : '') + '</div>' +
      '<div class="muted" style="line-height:1.9">' + yaEsc(String(stp.text || "")) + '</div></div>';
  }).join("");

  /* النقاط */
  var pts = (D.points || []).filter(function (p) { return p.band === band.id; });
  if (pts.length) {
    h += '<div class="section-title"><h2>نقط نطاقك</h2><span class="muted">' + cntNum(pts.length) + ' ' + cntWord(pts.length, 'نقطة', 'نقطتين', 'نقاط', 'نقطة') + '</span></div>';
    h += pts.map(function (p) {
      return '<div class="yaPoint"><div class="yaLook">' + yaEsc(String(p.look || "")) + '</div>' +
        '<div class="muted" style="line-height:1.9"><b>اكتب:</b> ' + yaEsc(String(p.write || "")) + '</div>' +
        '<div class="muted" style="line-height:1.9"><b>اعمل:</b> ' + yaEsc(String(p.act || "")) + '</div>' +
        (p.topic ? '<button class="btn ghost" style="margin-top:8px" onclick="MDM.openTopicUnit(\'' + yaEsc(String(p.topic)) + '\',\'' + st.year + '\')">هات تمرين للحصة الجاية</button>' : '') +
        '</div>';
    }).join("");
  }

  if ((D.banned || []).length) h += '<div class="card yaBan"><div class="ttl">ممنوع في السن ده</div>' + (D.banned || []).map(function (x) { return '<div class="muted" style="line-height:1.9">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';
  if ((D.mistakes || []).length) h += '<div class="card"><div class="ttl">أخطاء شائعة</div>' + (D.mistakes || []).map(function (x) { return '<div class="muted" style="line-height:1.9">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';

  /* قراري */
  var dec = D.decision || {};
  h += '<div class="section-title"><h2>' + yaEsc(String(dec.title || 'قراري')) + '</h2></div>';
  h += '<div class="card">' + (dec.fields || []).map(function (f) {
    if (String(f.id) === "drill") return yaDrillBox(st, f.id, f.label, f.hint);
    return '<div class="yaFieldLbl">' + yaEsc(String(f.label || "")) + '</div>' +
      '<textarea class="yaTa" rows="2" placeholder="' + yaEsc(String(f.hint || "")) + '" oninput="MDM.yaField(\'' + yaEsc(String(f.id)) + '\',this.value)">' + yaEsc(String(st.fields[f.id] || "")) + '</textarea>';
  }).join('') + (dec.rule ? '<div class="muted" style="line-height:1.9;margin-top:8px">' + yaEsc(String(dec.rule)) + '</div>' : '') + '</div>';
  h += '<button class="btn" style="width:100%;margin-top:12px" onclick="MDM.openYASheet()">افتح ورقة تحليل A4</button>';
  return h;
}
function yaLesson(id) {
  var D = yaData();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!D) return h;
  var les = ((D.intro || {}).lessons || []).filter(function (x) { return x.id === id; })[0];
  if (!les) return h + '<h1>درس مش موجود</h1>';
  h += '<h1>' + yaEsc(String(les.title || "")) + '</h1>';
  if (les.hook) h += '<div class="yaHook">' + yaEsc(String(les.hook)) + '</div>';
  (les.body || []).forEach(function (b) {
    if (b.h) h += '<div class="yaH">' + yaEsc(String(b.h)) + '</div>';
    if (b.p) h += '<div class="muted" style="line-height:1.95">' + yaEsc(String(b.p)) + '</div>';
    if (b.ul) h += '<div class="card" style="margin:8px 0">' + b.ul.map(function (x) { return '<div class="muted" style="line-height:1.95">• ' + yaEsc(String(x)) + '</div>'; }).join('') + '</div>';
  });
  if (les.example) h += '<div class="card yaEx"><div class="ttl">' + yaEsc(String(les.example.title || 'مثال')) + '</div><div class="muted" style="line-height:1.95">' + yaEsc(String(les.example.p || "")) + '</div></div>';
  return h;
}
function yaSheet() {
  var D = yaData();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!D) return h;
  var sh = D.sheet || {}, st = yaState(), band = yaBandFor(st.year);
  var rows = (band && (band.periods || []).length) ? Math.max(3, (band.periods || []).length) : 4;
  h += '<h1>' + yaEsc(String(sh.title || 'ورقة تحليل ماتش')) + '</h1>';
  h += '<div class="yaSheet" id="yaSheet">';
  h += '<div class="yaSheetH">' + (sh.header || []).map(function (lbl, i) {
    return '<div class="yaHCell"><span>' + yaEsc(String(lbl)) + '</span><input class="yaIn" value="' + yaEsc(String(st.fields['h' + i] || "")) + '" oninput="MDM.yaField(\'h' + i + '\',this.value)"></div>';
  }).join('') + '</div>';
  h += '<div class="yaSBlock"><div class="yaSLbl">' + yaEsc(String((((sh.blocks || [])[0] || {}).label) || 'سؤالي النهاردة')) + '</div>' +
    '<input id="yaQ" class="yaIn yaInWide" value="' + yaEsc(String(st.fields['question'] || "")) + '" oninput="MDM.yaField(\'question\',this.value)">' +
    yaQBankHtml('question') + '</div>';
  h += '<div class="yaSBlock"><div class="yaSLbl">الفترات</div><table class="yaT"><thead><tr><th>الدقايق</th><th>ملاحظة</th><th>العدّادات</th><th>تبديلات</th></tr></thead><tbody>' +
    Array.apply(null, Array(rows)).map(function (_, i) {
      return '<tr>' + [0, 1, 2, 3].map(function (c) {
        return '<td><input class="yaIn" value="' + yaEsc(String(st.fields['p' + i + '_' + c] || "")) + '" oninput="MDM.yaField(\'p' + i + '_' + c + '\',this.value)"></td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  h += '<div class="yaSBlock"><div class="yaSLbl">٣ لقطات</div>' +
    [0, 1, 2].map(function (i) {
      return '<div class="yaMom"><input class="yaIn yaInMin" placeholder="الدقيقة" value="' + yaEsc(String(st.fields['m' + i + '_0'] || "")) + '" oninput="MDM.yaField(\'m' + i + '_0\',this.value)">' +
        '<input class="yaIn" placeholder="إيه اللي حصل" value="' + yaEsc(String(st.fields['m' + i + '_1'] || "")) + '" oninput="MDM.yaField(\'m' + i + '_1\',this.value)">' +
        '<input class="yaIn" placeholder="القرار" value="' + yaEsc(String(st.fields['m' + i + '_2'] || "")) + '" oninput="MDM.yaField(\'m' + i + '_2\',this.value)"></div>';
    }).join('') + '</div>';
  h += '<div class="yaSBlock"><div class="yaSLbl">قراري</div>' +
    ((D.decision || {}).fields || []).map(function (f) {
      if (String(f.id) === "drill") return yaDrillBox(st, 'd_' + f.id, f.label, f.hint);
      return '<div class="yaRow2"><span>' + yaEsc(String(f.label)) + '</span><input class="yaIn" value="' + yaEsc(String(st.fields['d_' + f.id] || "")) + '" oninput="MDM.yaField(\'d_' + f.id + '\',this.value)"></div>';
    }).join('') + '</div>';
  h += '<div class="yaSBlock"><div class="yaSLbl">الرقم المستهدف في الماتش الجاي</div><input class="yaIn yaInWide" value="' + yaEsc(String(st.fields['target'] || "")) + '" oninput="MDM.yaField(\'target\',this.value)"></div>';
  h += '</div>';
  h += '<button class="btn" style="width:100%;margin-top:12px" onclick="window.print()">طباعة · PDF</button>';
  return h;
}

/* ===== تحليل ماتش كامل: ٢٤ نقطة من data/analysis-points.js ===== */
function fpAll() { var D = window.MIDMAR_FOCUS_POINTS || {}; return D.focus_points || []; }
/* ===== التحليل الموجّه: تختار ماتش، تمشي على النقط، تكتب اللي شفته، ويتحفظ على الجهاز ===== */
var GA_KEY = "midmar_guided_analysis_v1";
var gaDraft = null, gaDraftId = "";
function gaAll() {
  try { var o = JSON.parse(localStorage.getItem(GA_KEY) || "{}"); return (o && typeof o === "object") ? o : {}; } catch (e) { return {}; }
}
function gaPersist(all) { try { localStorage.setItem(GA_KEY, JSON.stringify(all)); return true; } catch (e) { return false; } }
function gaPoints() { return ((window.MIDMAR_FOCUS_POINTS || {}).focus_points || []); }
function gaCurrent() {
  if (!gaDraft) gaDraft = { match: "", notes: {}, at: 0 };
  return gaDraft;
}
function gaFilled() {
  var d = gaCurrent(), n = 0;
  gaPoints().forEach(function (f) { if (String((d.notes || {})[f.id] || "").trim()) n++; });
  return n;
}
function gaSet(id, val) { gaCurrent().notes[id] = String(val || ""); }
function gaSaveNow() {
  var d = gaCurrent(), all = gaAll();
  d.at = Date.now();
  all[gaDraftId || ("a" + d.at)] = { match: d.match || "", notes: d.notes || {}, at: d.at };
  gaDraftId = gaDraftId || ("a" + d.at);
  if (!gaPersist(all)) return "fail";
  render();
  return "ok";
}
function gaNew() { gaDraft = { match: "", notes: {}, at: 0 }; gaDraftId = ""; render(); }
function gaFilledIn(o) {
  var n = 0, notes = (o && o.notes) || {};
  gaPoints().forEach(function (f) { if (String(notes[f.id] || "").trim()) n++; });
  return n;
}
function gaDate(ms) {
  try {
    var d = new Date(ms || 0), p = function (x) { return (x < 10 ? "٠" : "") + String(x).replace(/[0-9]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c]; }); };
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  } catch (e) { return ""; }
}
function gaListHtml() {
  var all = gaAll(), keys = Object.keys(all);
  if (!keys.length) return '';
  keys.sort(function (a, b) { return (all[b].at || 0) - (all[a].at || 0); });
  var h = '<div class="section-title"><h2>تحليلات محفوظة</h2><span class="muted">' + cntNum(keys.length) + '</span></div>';
  h += keys.slice(0, 12).map(function (k) {
    var o = all[k] || {}, name = String(o.match || "").trim();
    var label = name || 'تحليل بدون اسم';
    return '<div class="row"><div style="flex:1"><div class="ttl">' + txt(label) + '</div>' +
      '<div class="sub">' + gaDate(o.at) + ' · كتبت في ' + cntNum(gaFilledIn(o)) + ' من ' + cntNum(gaPoints().length) + '</div></div>' +
      '<button class="btn ghost" onclick="MDM.gaOpen(\'' + k + '\')">افتح</button>' +
      '<button class="btn ghost" onclick="MDM.gaDel(\'' + k + '\')">امسح</button></div>';
  }).join('');
  return h;
}
function gaOpenKey(k) {
  var all = gaAll(), o = all[k];
  if (!o) return;
  gaDraft = { match: o.match || "", notes: o.notes || {}, at: o.at || 0 };
  gaDraftId = k;
  render();
}
function gaDelKey(k) {
  var all = gaAll();
  delete all[k];
  gaPersist(all);
  if (gaDraftId === k) { gaDraft = { match: "", notes: {}, at: 0 }; gaDraftId = ""; }
  render();
}
function gaDrillRow(id) {
  var d = null, L = (window.LIB && LIB.drillIndex) || [];
  for (var i = 0; i < L.length; i++) if (L[i].id === id) { d = L[i]; break; }
  if (!d) return '';
  return '<div class="row" onclick="MDM.openExercise(\'' + d.id + '\')"><div style="flex:1"><div class="ttl">' + txt(d.name_ar || d.id) + '</div>' +
    '<div class="sub">تمرين من المكتبة</div></div><span>‹</span></div>';
}
function gaDrillsHtml(id) {
  var m = (window.MDM_POINT_DRILLS || {})[id];
  if (!m || !m.d || !m.d.length) return '';
  var rows = m.d.map(gaDrillRow).filter(Boolean).join('');
  if (!rows) return '';
  return '<div class="section-title" style="margin-top:10px"><h2>تمارين للنقطة دي</h2><span class="muted">' + txt(m.p || "") + '</span></div>' + rows;
}
function gaScreen() {
  var pts = gaPoints(), d = gaCurrent(), filled = gaFilled(), saved = Object.keys(gaAll()).length;
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  h += '<h1>التحليل الموجّه</h1>';
  if (!pts.length) return h + '<div class="card">نقط التحليل مش محمّلة.</div>';
  h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">اتفرج على ماتش ورقة في إيدك. امشي على النقط واحدة واحدة، واكتب اللي شفته فعلًا. اللي تكتبه بيتحفظ على جهازك.</div>';
  h += '<div class="field"><label>الماتش أو الحصة</label><input id="ga_match" placeholder="مثال: فريق ٢٠١٤ ضد أكاديمية النصر" value="' + txt(d.match || "") + '" oninput="MDM.gaMatch(this.value)"></div>';
  h += '<div class="row"><div><div class="ttl">كتبت في ' + cntNum(filled) + ' من ' + cntNum(pts.length) + ' ' + cntWord(pts.length, 'نقطة', 'نقطتين', 'نقاط', 'نقطة') + '</div><div class="sub">' + (saved ? cntNum(saved) + ' تحليل محفوظ على الجهاز' : 'مفيش تحليل محفوظ لسه') + '</div></div></div>';
  h += '<div class="gaBar"><button class="btn" style="flex:1" onclick="MDM.gaSave()">حفظ التحليل على الجهاز</button><button class="btn ghost" style="flex:0 0 auto" onclick="MDM.gaNew()">تحليل جديد</button></div>'
  h += gaListHtml();;
  h += pts.map(function (f, i) {
    var v = (d.notes || {})[f.id] || "";
    return '<div class="card" style="margin-top:12px">' +
      '<div class="fnote">نقطة ' + toAr(i + 1) + ' من ' + cntNum(pts.length) + '</div>' +
      '<div style="font-family:var(--fh);font-size:calc(var(--base)*1.05);margin:6px 0">' + txt(f.title || "") + '</div>' +
      '<div class="fnote">شوف</div><div style="line-height:1.95">' + txt(f.look || "") + '</div>' +
      '<div class="fnote" style="margin-top:8px">اكتب</div><div class="muted" style="line-height:1.9">' + txt(f.write || "") + '</div>' +
      '<textarea class="gaNote" placeholder="اكتب اللي شفته في النقطة دي" oninput="MDM.gaNote(\'' + f.id + '\', this.value)">' + txt(v) + '</textarea>' +
      gaDrillsHtml(f.id) +
      '</div>';
  }).join('');
  h += '<button class="btn wide gaTop" onclick="MDM.gaSave()">حفظ التحليل على الجهاز</button>';
  return h;
}

function fpScreen() {
  var D = window.MIDMAR_FOCUS_POINTS || {}, pts = D.focus_points || [];
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  h += '<h1>تحليل ماتش كامل</h1>';
  if (!pts.length) return h + '<div class="card">نقط التحليل مش محمّلة.</div>';
  if ((D.meta || {}).how_to_use) h += '<div class="yaRule">' + yaEsc(String(D.meta.how_to_use)) + '</div>';
  h += '<div class="gaTop"><button class="btn wide" onclick="MDM.openGuided()">ابدأ تحليل موجّه واكتب ملاحظاتك</button></div>';
  h += '<div class="muted" style="line-height:1.9;margin:8px 0 4px">' + cntNum(pts.length) + ' ' + cntWord(pts.length, 'نقطة', 'نقطتين', 'نقاط', 'نقطة') + '، زي ما هي في البيانات بالترتيب. كل نقطة فيها: تبص على إيه، تكتب إيه، وتعمل إيه.</div>';
  h += pts.map(function (f, i) {
    return '<div class="fnote" style="margin-top:16px">نقطة ' + toAr(i + 1) + ' من ' + cntNum(pts.length) + '</div>' + fpCard(f);
  }).join('');
  return h;
}

/* ===== بنك أسئلة «سؤالي النهاردة» ===== */
function yaQBanks() { var D = window.MDM_MATCH_QUESTIONS || {}; return D.problems || []; }
function yaQBankHtml(fieldKey) {
  var ps = yaQBanks();
  if (!ps.length) return "";
  return '<div class="yaQBank">' +
    '<div class="yaQHint">' + yaEsc(String((window.MDM_MATCH_QUESTIONS.meta || {}).how_to_use || "دوس على سؤال يتملا في الخانة.")) + '</div>' +
    ps.map(function (p) {
      return '<div class="yaQGrp"><div class="yaQProb">' + yaEsc(String(p.title || "")) + '</div>' +
        (p.questions || []).map(function (q) {
          return '<button class="yaQ" data-q="' + yaEsc(String(q)) + '" onclick="MDM.yaPickQ(this,\'' + yaEsc(fieldKey) + '\')">' + yaEsc(String(q)) + '</button>';
        }).join('') + '</div>';
    }).join('') + '</div>';
}

/* ===== اختيار تمرين بالمعرّف من المكتبة ===== */
function yaDrillName(id) {
  var d = (window.MDM_LIB && MDM_LIB.drill) ? MDM_LIB.drill(id) : null;
  return d ? String(d.name_ar || d.id) : "";
}
function yaDrillBox(st, key, label, hint) {
  var id = String((st.fields || {})[key] || "").trim();
  var nm = id ? yaDrillName(id) : "";
  var h = '<div class="yaFieldLbl">' + yaEsc(String(label || "")) + '</div>';
  if (id) {
    h += '<div class="yaDrillPick"><div class="yaDrillNm">' + yaEsc(nm || id) + '</div>' +
      '<div class="yaDrillId">' + yaEsc(id) + '</div>' +
      '<button class="btn ghost" style="margin-top:8px" onclick="MDM.openExercise(\'' + yaEsc(id) + '\')">افتح التمرين</button></div>';
  } else if (hint) {
    h += '<div class="muted" style="line-height:1.8;margin-bottom:6px">' + yaEsc(String(hint)) + '</div>';
  }
  h += '<button class="btn ghost" style="width:100%;margin-top:6px" onclick="MDM.openYaDrill(\'' + yaEsc(key) + '\')">' +
    (id ? 'غيّر التمرين' : 'اختار تمرين من المكتبة') + '</button>';
  return h;
}
function yaDrillRows(q, key) {
  var all = (window.MDM_LIB && MDM_LIB.all) ? MDM_LIB.all() : [];
  var t = String(q || "").trim();
  var list = all.filter(function (d) {
    if (!t) return true;
    return String(d.name_ar || "").indexOf(t) >= 0 || String(d.id || "").indexOf(t) >= 0;
  });
  if (!list.length) return '<div class="card muted">مفيش تمرين بالاسم ده. جرّب كلمة أقصر.</div>';
  return '<div class="muted" style="margin:8px 2px">' + nDrill(list.length) + (t ? ' فيه «' + yaEsc(t) + '»' : '') + '</div>' +
    '<div class="card" style="padding:0">' + list.slice(0, 300).map(function (d) {
      return '<div class="row" style="border-radius:0" onclick="MDM.yaSetDrill(\'' + yaEsc(key) + '\',\'' + yaEsc(String(d.id)) + '\')">' +
        '<div><div class="ttl">' + yaEsc(String(d.name_ar || d.id)) + '</div>' +
        '<div class="sub">' + yaEsc(String(d.id)) + (d.age ? ' · السن ' + yaEsc(String(d.age)) : '') + '</div></div><span>‹</span></div>';
    }).join("") + '</div>';
}
function yaDrillPickScreen(r) {
  var key = String((r && r.k) || "drill");
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  h += '<h1>اختار تمرين</h1>';
  h += '<div class="card"><input id="yaDq" placeholder="دوّر باسم التمرين أو المعرّف" oninput="MDM.yaDrillQ(this.value,\'' + yaEsc(key) + '\')" style="width:100%;padding:11px 13px;border-radius:12px;border:1px solid #DED6C4;background:#fff;color:#1B1F24;font-family:inherit;font-size:15px"></div>';
  h += '<div id="yaDList">' + yaDrillRows("", key) + '</div>';
  return h;
}

/* ===== الموسوعة: مسيرة اللاعبين وتاريخ الكورة (كل مدخل بمرجع متحقق) ===== */
function histData() { return window.MDM_HISTORY || null; }
function histAr(x) { return fixDigits(String(x === undefined || x === null ? "" : x)); }
function histKind(k) { return String(k || "") === "video" ? "فيديو" : "مقال"; }
/* اسم المصدر بيتاخد من الـURL نفسه، عشان حقل المصدر ميتغلطش */
function refHost(u) {
  var s = String(u || "").trim();
  if (!s) return "";
  var h = "";
  try { h = new URL(s).hostname.toLowerCase(); }
  catch (e) { var m = /^[a-z]+:\/\/([^\/?#]+)/i.exec(s); h = m ? m[1].toLowerCase() : ""; }
  return h.replace(/^(www|m|mobile|amp)\./, "");
}
function refSource(r) {
  r = r || {};
  var host = refHost(r.url), outlet = String(r.outlet || "").trim();
  if (!host) return outlet;
  if (String(r.kind || "") === "page") return host;
  /* فيديو: اسم القناة هو المصدر، إلا لو الحقل فيه دومين مش دومين الرابط */
  if (/\.[a-z]{2,}$/i.test(outlet) && outlet.toLowerCase().replace(/^www\./, "") !== host) return host;
  return outlet || host;
}
function histRefsHtml(refs) {
  if (!refs || !refs.length) return "";
  return '<div class="hsRefs">' + refs.map(function (r) {
    var url = String(r.url || "");
    var note = escH(String(r.note_ar || ""));
    return '<div class="hsRef"><div class="hsRefT" dir="auto">' + histAr(r.source_title || "") + '</div>' +
      '<div class="hsRefO">' + histAr(refSource(r)) + ' · ' + histKind(r.kind) + (r.official === false ? ' · قناة مستقلة' : '') + '</div>' +
      (note ? '<div class="hsRefN nov">' + note + '</div>' : '') +
      (url ? '<button class="btn ghost" onclick="MDM.openExt(\'' + url.replace(/'/g, "%27") + '\')">شوف</button>' : '') + '</div>';
  }).join("") + '</div>';
}
function histCard(t, c, click) {
  return '<div class="hsCard" onclick="' + click + '"><div class="hsCardT">' + histAr(t) + '</div><div class="hsCardC">' + histAr(c) + '</div></div>';
}
function histEntry() {
  var H = histData();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!H) return h + '<h1>الموسوعة</h1>';
  var t = (H.timeline || []).length, c = (H.competitions || []).length, p = (H.players || []).length, k = (H.coaches || []).length;
  h += '<h1>' + histAr(H.title || 'مسيرة اللاعبين') + '</h1>';
  if (H.subtitle) h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">' + histAr(H.subtitle) + '</div>';
  h += '<div class="hsGrid">';
  h += histCard('محطات في تاريخ الكورة', cntNum(t) + ' ' + cntWord(t, 'محطة', 'محطتين', 'محطات', 'محطة'), "MDM.openHist('timeline')");
  h += histCard('أندية وبطولات', cntNum(c) + ' مدخل', "MDM.openHist('clubs')");
  h += histCard('تاريخ اللاعبين', cntNum(p) + ' ' + cntWord(p, 'لاعب', 'لاعبين', 'لاعبين', 'لاعب'), "MDM.openHistPlayers('')");
  h += histCard('تاريخ المدربين', cntNum(k) + ' مدرب', "MDM.openHist('coaches')");
  h += histCard('مسار التاريخ', cntNum(Object.keys(window.MDM_HISTORY_VIDEOS || {}).length + Object.keys(window.MDM_HISTORY_GEN || {}).filter(function (k) { return !(window.MDM_HISTORY_GEN[k] || {}).hidden; }).length) + ' مدخل', "MDM.openHist('path')");
  h += '</div>';
  var R = H.rules || {};
  if (R.verification) h += '<details class="srcd" style="margin-top:14px"><summary><span>إزاي بنتحقق من المراجع</span></summary><div class="srcb">' +
    '<div class="muted" style="line-height:1.9">' + histAr(R.verification) + '</div>' +
    (R.verified_at ? '<div class="muted" style="margin-top:6px">آخر تحقق: ' + histAr(R.verified_at) + '</div>' : '') + '</div></details>';
  return h;
}
function histTimeline(dec) {
  var H = histData(), list = (H.timeline || []).slice();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button><h1>محطات في تاريخ الكورة</h1>';
  var decs = [];
  list.forEach(function (x) { var d = Math.floor(Number(x.year) / 10) * 10; if (decs.indexOf(d) < 0) decs.push(d); });
  decs.sort(function (a, b) { return a - b; });
  h += '<div class="hsChips"><button class="hsChip' + (!dec ? ' on' : '') + '" onclick="MDM.openHist(\'timeline\')">الكل</button>' +
    decs.map(function (d) { return '<button class="hsChip' + (String(dec) === String(d) ? ' on' : '') + '" onclick="MDM.openHist(\'timeline\',\'' + d + '\')">' + histAr(d) + '</button>'; }).join('') + '</div>';
  var show = list.filter(function (x) { return !dec || Math.floor(Number(x.year) / 10) * 10 === Number(dec); });
  h += '<div class="hsTL">' + show.map(function (x) {
    var kind = ((x.refs || [])[0] || {}).kind;
    return '<div class="hsTLi" onclick="MDM.openHist(\'station\',\'' + x.id + '\')">' +
      '<div class="hsYr">' + histAr(x.year) + '</div>' +
      '<div class="hsTLb"><div class="hsTLt">' + histAr(x.title) + '</div>' +
      (kind ? '<span class="hsBadge">' + histKind(kind) + '</span>' : '') + '</div></div>';
  }).join('') + '</div>';
  return h;
}
function histStation(id) {
  var H = histData(), x = null;
  (H.timeline || []).forEach(function (y) { if (String(y.id) === String(id)) x = y; });
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!x) return h + '<h1>المحطة مش موجودة</h1>';
  h += '<h1>' + histAr(x.title) + '</h1><div class="hsYrLine">' + histAr(x.year) + (x.era ? ' · ' + histAr(x.era) : '') + '</div>';
  if (x.body) h += '<div class="hsSect">إيه اللي حصل</div><div class="muted" style="line-height:1.95">' + histAr(x.body) + '</div>';
  if (x.why) h += '<div class="hsSect">ليه مهمة</div><div class="muted" style="line-height:1.95">' + histAr(x.why) + '</div>';
  h += '<div class="hsSect">المراجع</div>' + histRefsHtml(x.refs);
  return h;
}
function histClubs() {
  var H = histData(), list = H.competitions || [];
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button><h1>أندية وبطولات</h1>';
  h += list.map(function (x) {
    return '<div class="row" onclick="MDM.openHist(\'club\',\'' + x.id + '\')"><div><div class="ttl">' + histAr(x.title) + '</div>' +
      '<div class="sub">' + histAr(x.year) + ' · ' + histAr(String(x.kind) === 'club' ? 'نادي' : 'بطولة') + '</div></div><span>‹</span></div>';
  }).join('');
  return h;
}
function histClub(id) {
  var H = histData(), x = null;
  (H.competitions || []).forEach(function (y) { if (String(y.id) === String(id)) x = y; });
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!x) return h + '<h1>المدخل مش موجود</h1>';
  h += '<h1>' + histAr(x.title) + '</h1><div class="hsYrLine">' + histAr(x.year) + '</div>';
  if (x.body) h += '<div class="muted" style="line-height:1.95">' + histAr(x.body) + '</div>';
  h += '<div class="hsSect">المراجع</div>' + histRefsHtml(x.refs);
  return h;
}
function histCoaches(f) {
  var H = histData(), list = H.coaches || [];
  var local = list.filter(function (c) { return String(c.nation || '').indexOf('مصر') > -1; });
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button><h1>تاريخ المدربين</h1>';
  h += '<div class="hsChips"><button class="hsChip' + (!f ? ' on' : '') + '" onclick="MDM.openHist(\'coaches\')">الكل (' + cntNum(list.length) + ')</button>' +
    '<button class="hsChip' + (f === 'local' ? ' on' : '') + '" onclick="MDM.openHist(\'coaches\',\'local\')">مصري وعربي (' + cntNum(local.length) + ')</button>' +
    '<button class="hsChip' + (f === 'world' ? ' on' : '') + '" onclick="MDM.openHist(\'coaches\',\'world\')">عالمي (' + cntNum(list.length - local.length) + ')</button></div>';
  var show = list.filter(function (c) {
    var isLocal = String(c.nation || '').indexOf('مصر') > -1;
    return !f || (f === 'local' ? isLocal : !isLocal);
  });
  h += show.map(function (c) {
    return '<div class="row" onclick="MDM.openHist(\'coach\',\'' + c.id + '\')"><div><div class="ttl">' + histAr(c.name) + '</div>' +
      '<div class="sub">' + histAr(c.nation || '') + (c.tag ? ' · ' + histAr(c.tag) : '') + '</div></div><span>‹</span></div>';
  }).join('');
  return h;
}
function histCoach(id) {
  var H = histData(), c = null;
  (H.coaches || []).forEach(function (y) { if (String(y.id) === String(id)) c = y; });
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!c) return h + '<h1>المدرب مش موجود</h1>';
  h += '<h1>' + histAr(c.name) + '</h1>';
  h += '<div class="hsYrLine">' + histAr(c.nation || '') + (c.tag ? ' · ' + histAr(c.tag) : '') + (c.era ? ' · ' + histAr(c.era) : '') + '</div>';
  [['start', 'بدايته'], ['first', 'أول فرصة'], ['turn', 'المحطة اللي غيّرته'], ['idea', 'فكرته في اللعب'], ['fail', 'إيه اللي اتعلمه من الفشل'], ['lesson', 'الدرس العملي لمحمد']].forEach(function (p) {
    if (!c[p[0]]) return;
    h += '<div class="hsSect">' + p[1] + '</div><div class="muted" style="line-height:1.95">' + histAr(c[p[0]]) + '</div>';
    if (p[0] === 'lesson') h += '<div class="hsNote">استنتاج من المسار، مش كلام المدرب</div>';
  });
  h += '<div class="hsSect">المراجع</div>' + histRefsHtml(c.refs);
  return h;
}
function histPlayers(q) {
  var H = histData(), list = (H.players || []).slice();
  q = String(q || "").trim();
  var show = q ? list.filter(function (p) {
    var n = String(p.name || ""), e = String(p.en || "");
    return n.indexOf(q) > -1 || e.toLowerCase().indexOf(q.toLowerCase()) > -1;
  }) : list;
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button><h1>تاريخ اللاعبين</h1>';
  h += '<div class="hsSearchRow"><input id="hsQ" class="hsSearch" placeholder="اكتب اسم لاعب" value="' + histAr(q) + '">' +
    '<button class="btn" onclick="MDM.histSearch()">دوّر</button></div>';
  h += '<div class="muted" style="margin-bottom:8px">' + (q ? cntNum(show.length) + ' نتيجة' : cntNum(show.length) + ' ' + cntWord(show.length, 'لاعب', 'لاعبين', 'لاعبين', 'لاعب') + '، كل واحد بمرجع') + '</div>';
  var LIM = 60, cut = show.length > LIM ? show.slice(0, LIM) : show;
  h += cut.map(function (p) {
    var doc = histDocFields(p);
    var by = (doc.birth && p.birth_year) ? 'مواليد ' + histAr(p.birth_year) + ' · ' : '';
    return '<div class="row" onclick="MDM.openHist(\'player\',\'' + p.id + '\')"><div><div class="ttl">' + histAr(p.name) + '</div>' +
      '<div class="sub">' + by + cntNum((p.refs || []).length) + ' مرجع</div></div><span>‹</span></div>';
  }).join('');
  if (show.length > LIM) h += '<div class="muted" style="margin-top:10px">بيبان أول ' + cntNum(LIM) + ' من ' + cntNum(show.length) + '. اكتب حروف من الاسم عشان توصل للباقي.</div>';
  return h;
}
/* الحقول اللي بتتعرض للاعب: الميلاد والمركز والجنسية، وكل واحد لازم مرجع صفحة يوثّقه */
function histDocFields(p) {
  var out = {};
  ((p && p.refs) || []).forEach(function (r) {
    if (String(r.kind || "") !== "page") return;
    (r.fields_documented || []).forEach(function (f) { if (!out[f]) out[f] = r; });
  });
  return out;
}
function histField(label, val, ref) {
  var url = String((ref || {}).url || "");
  var h = '<div class="hsField"><div class="hsFieldL">' + label + '</div><div class="hsFieldV">' + histAr(val) + '</div>';
  if (ref) h += '<div class="hsFieldS">' + histAr(refSource(ref)) +
    (url ? ' · <button class="hsLink" onclick="MDM.openExt(\'' + url.replace(/'/g, "%27") + '\')">المرجع</button>' : '') + '</div>';
  return h + '</div>';
}
function histPlayer(id) {
  var H = histData(), p = null;
  (H.players || []).forEach(function (y) { if (String(y.id) === String(id)) p = y; });
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!p) return h + '<h1>اللاعب مش موجود</h1>';
  h += '<h1>' + histAr(p.name) + '</h1>';
  var doc = histDocFields(p), facts = "";
  if (doc.birth && p.birth_year) facts += histField('الميلاد', 'مواليد ' + String(p.birth_year), doc.birth);
  if (doc.position && p.pos) facts += histField('المركز', p.pos, doc.position);
  if (doc.nationality && p.nat) facts += histField('الجنسية', p.nat, doc.nationality);
  h += facts ? '<div class="hsFacts">' + facts + '</div>' : '';
  var vids = (p.refs || []).filter(function (r) { return String(r.kind || "") === "video"; });
  var pages = (p.refs || []).filter(function (r) { return String(r.kind || "") === "page"; });
  if (vids.length) h += '<div class="hsSect">فيديو عن اللاعب</div>' + histRefsHtml(vids);
  if (pages.length) h += '<div class="hsSect">مراجع الصفحة</div>' + histRefsHtml(pages);
  return h;
}
/* ===== الخطة اليومية: عدد الأيام من الداتا × ٦ بنود (١٢٠ دقيقة) =====
   البنية من data/daily-plan-50.js (مولّدة بـmidmar-plan-build.js)، وكل حالة بتتحسب من الداتا وقت الرسم. */
function d50Doc() { return window.MIDMAR_DAILY50 || { days: [] }; }
function d50Name(t) { return String(t || '').replace(/_/g, ' '); }
var _d50LesStateCache = {};
/* كاش: حالة الدرس مبتتغيرش غير لما صورة تتنزّل — كانت بتتحسب آلاف المرات في الرسمة */
function d50LessonState(id) {
 var _k = String(id);
 if (_d50LesStateCache[_k]) return _d50LesStateCache[_k];
 var _r = _d50LessonStateCalc(id);
 _d50LesStateCache[_k] = _r;
 return _r;
}
MDM.d50LesStateCacheClear = function () { _d50LesStateCache = {}; };
function _d50LessonStateCalc(id) {
  var k = String(id), V = (window.MDM_LESSON_VIDEOS || {})[k] || {};
  var GEN = (window.MDM_LESSON_GEN || {})[k] || "";
  var hasV = !!V.url || !!(V.video_generated || GEN);
  var hasI = window.MDM_lessonImgs(k).length > 0;
  /* قاعدة القفل: الكارت مايقولش للمستخدم إن حاجة «ناقصة». الصورة بتتحمّل عند فتح الدرس،
     والفيديو لو مش موجود بيبقى مكتوب في مكانه جوه الدرس نفسه. */
  if (hasV && hasI) return { s: 'جاهز', why: d50VideoTxt(V.url && !(V.video_generated || GEN) ? 'yt' : 'local') + ' + صورة على الجهاز' };
  if (hasV) return { s: 'جاهز', why: d50VideoTxt(V.url && !(V.video_generated || GEN) ? 'yt' : 'local') };
  var _L = null; try { _L = lessonEntry(id); } catch (e) { _L = null; }
  if (_L && (_L.ref === true || String(_L.id) === 'ssu-glossary' || /^معجم/.test(String(_L.ar || '')))) {
    return { s: 'جاهز', why: 'درس مرجعي: ' + (_L.terms && _L.terms.length ? cntNum(_L.terms.length) + ' مصطلح بتتعريفهم' : 'بيتقرا ويتبحث فيه') };
  }
  return { s: 'جاهز', why: 'الشرح جاهز' };
}
function d50BlockState(b, day) {
  var t = String(b.type || '');
  if (b.lesson_id) return d50LessonState(b.lesson_id);
  var need = +(b.count || 0);
  if (b.questions) {
    var qn = (b.questions || []).length;
    return { s: qn ? 'تم' : 'جاهز', why: qn ? (cntNum(qn) + ' ' + cntWord(qn, 'سؤال جاهز', 'سؤالين جاهزين', 'أسئلة جاهزة', 'سؤال جاهز')) : 'الأسئلة مع الدرس' };
  }
  if (t === 'مصطلحات') {
    var n = (b.terms || []).filter(function (x) { return x && x.ar; }).length;
    return { s: n >= (need || 1) ? 'تم' : 'جاهز', why: cntNum(n) + ' ' + cntWord(n, 'مصطلح، كل واحد بتعريفه', 'مصطلحين، كل واحد بتعريفه', 'مصطلحات، كل واحد بتعريفه', 'مصطلح، كل واحد بتعريفه') };
  }
  if (t === 'أسئلة_مراجعة' || t === 'اختبار_سريع') {
    var q = (b.questions || []).length;
    return { s: q >= (need || 1) ? 'تم' : 'جاهز', why: cntNum(q) + ' ' + cntWord(q, 'سؤال جاهز', 'سؤالين جاهزين', 'أسئلة جاهزة', 'سؤال جاهز') };
  }
  if (b.links && b.links.length) return { s: 'تم', why: cntNum(b.links.length) + ' ' + cntWord(b.links.length, 'درس مرتبط بالدرس الرئيسي', 'درسين مرتبطين بالدرس الرئيسي', 'دروس مرتبطة بالدرس الرئيسي', 'درس مرتبط بالدرس الرئيسي') };
  if (b.note) return { s: 'تم', why: 'خطوات التطبيق على الملعب' };
  if (t === 'مراجعة_اللي_فات') {
    var ls = (b.lessons || []).length;
    if (ls) return { s: 'تم', why: cntNum(ls) + ' ' + cntWord(ls, 'درس', 'درسين', 'دروس', 'درس') + ' من الأيام اللي فاتت' };
    return { s: 'تم', why: 'أول يوم، مفيش دروس سابقة' };
  }
  return { s: 'تم', why: '' };
}
function d50DayState(d) {
  var done = 0, tot = 0, lessons = 0, lessonsOk = 0;
  (d.blocks || []).forEach(function (b) {
    tot++;
    var ok = d50BlockState(b, d).s === 'تم';
    if (ok) done++;
    if (b && b.lesson_id) { lessons++; if (ok) lessonsOk++; }
  });
  /* اليوم كامل: بندَي الدرس بس، كل واحد بفيديو (يوتيوب أو مولّد) وصورة ملفها موجود على الجهاز */
  return { done: done, total: tot, lessons: lessons, lessonsOk: lessonsOk, complete: lessons > 0 && lessonsOk === lessons };
}
/* علامة محمد على البند نفسه: «تم» معناها إنه عمله، مش إن المحتوى موجود */
/* بنود اليوم في المخزن الوحيد: مفاتيح d:<يوم>:<بند> */
function d50DoneMap() {
  var m = doneStore(), out = {};
  Object.keys(m).forEach(function (k) { if (k.indexOf("d:") === 0) out[k.slice(2)] = 1; });
  return out;
}
function d50DoneKey(dayNo, ord) { return String(+dayNo) + ':' + String(+ord); }
function d50IsDone(dayNo, ord) { return d50DoneMap()[d50DoneKey(dayNo, ord)] === 1; }
function d50MarkDone(dayNo, ord, on) { setDoneK("day", dayNo, ord, on); }
function d50MyDone(day) {
  var n = 0;
  ((day && day.blocks) || []).forEach(function (b) { if (d50IsDone(day.day, b.order)) n++; });
  return n;
}
/* الشيب بتقول حالة الحاجة: «تم» لما محمد يعلّم البند، «جاهز» لما المحتوى كامل، «ناقص» غير كده */
function d50Chip(st, done) {
  var ready = String(st || '') === 'تم';
  var label = done ? 'تم' : 'جاهز';
  var bg = done ? '#3E3A34' : '#F7E7D8';
  var fg = done ? '#FBF7EE' : '#A34E0E';
  return '<span style="display:inline-block;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700;background:' + bg + ';color:' + fg + '">' + label + '</span>';
}
/* زرار العلامة: بند واحد، ضغطة واحدة، وبيتخزن على الجهاز */
function d50MarkBtn(dayNo, ord) {
  var on = d50IsDone(dayNo, ord);
  return '<button class="btn ghost" style="margin-top:10px" onclick="MDM.d50Mark(' + (+dayNo) + ',' + (+ord) + ',' + (on ? 'false' : 'true') + ')">' +
    (on ? 'شيل علامة «تم»' : 'خلصت البند ده') + '</button>';
}
function d50BlockBody(b, dayNo) {
  /* اسم البند بيتطبع مرة واحدة فوق في عنوان الكارت — أي سطر تحته بيكرر نفس الاسم بيتشال */
  var _nm = String((typeof d50Name === 'function' ? d50Name(b.type) : '') || '').trim();
  function _dup(x) { var _n2 = function (v) { return String(v || '').replace(/[\s\u0640\u064B-\u0652\u200f\u200e:·،.]+/g, ''); }; return _n2(x) === _n2(_nm) && !!_n2(x); }
  if (b.lesson_id) {
    return (_dup(b.section) ? '' : '<div class="mvcSub">' + histAr(b.section || '') + '</div>') + (_dup(b.title) ? '' : '<div class="mvcBody">' + histAr(b.title || '') + '</div>') +
      '<button class="btn ghost" style="margin-top:8px" onclick=\'MDM.openCLesson("' + String(lesOpenRef(b)).replace(/"/g, '') + '")\'>افتح الدرس</button>';
  }
  if (b.terms && b.terms.length) {
    return b.terms.map(function (t) {
      var _ar = String(t.ar || '');
      return '<div class="row" style="padding:10px 0" onclick="MDM.termLessons(\'' + _ar.replace(/'/g, "\\'") + '\')"><div style="flex:1"><span style="font-weight:700">' + histAr(_ar) + '</span>' +
        (t.en ? ' <span class="mvcCh" style="display:inline">' + fixDigits(String(t.en)) + '</span>' : '') +
        (t.def ? '<div class="mvcBody">' + histAr(t.def) + '</div>' : '') +
        '<div class="mvcNote">الدروس اللي فيها المصطلح ده</div></div><span>\u2039</span></div>';
    }).join('') +
      '<button class="btn ghost" style="margin-top:10px" onclick="MDM.openTerms()">المصطلحات والمراجع</button>';
  }
  if (b.questions && b.questions.length) {
    return (b.sub && !_dup(b.sub) ? '<div class="mvcSub">' + histAr(b.sub) + '</div>' : '') + b.questions.slice(0, 3).map(function (q) {
      return '<div class="mvcBody" style="margin-top:6px">' + histAr(q.q || '') + '</div>';
    }).join('') + (b.questions.length > 3 ? '<div class="mvcNote">و' + cntNum(b.questions.length - 3) + ' ' + cntWord(b.questions.length - 3, 'سؤال كمان', 'سؤالين كمان', 'أسئلة كمان', 'سؤال كمان') + '</div>' : '') +
      '<button class="btn" style="margin-top:10px" onclick="MDM.d50Quiz(' + (dayNo || 0) + ',' + (b.order || 0) + ')">ابدأ الأسئلة</button>';
  }
  if (b.links && b.links.length) {
    return b.links.map(function (l) {
      return '<div class="row" style="padding:8px 0" onclick="MDM.openCLesson(\'' + l.id + '\')"><div><div class="ttl" style="font-size:15px">' + histAr(l.title || '') + '</div></div><span>‹</span></div>';
    }).join('');
  }
  if (b.note) {
    return '<div class="mvcBody">' + histAr(b.note) + '</div>' +
      '<button class="btn" style="margin-top:10px" onclick="MDM.openD50Field(' + (+dayNo || 0) + ',' + (+(b.order || 0)) + ')">افتح التطبيق على الملعب</button>';
  }
  if (b.lessons && b.lessons.length) {
    return b.lessons.map(function (x) {
      /* الدروس جاية ككائنات فيها from_day؛ لو جت معرّف نصي بنجيب يومها من الخطة */
      var o = (typeof x === 'string') ? { id: x } : (x || {});
      var dn = o.from_day;
      if (dn === undefined) dn = o.day;
      if (dn === undefined || dn === null) {
        var lid = o.lesson_id || o.id;
        (d50Doc().days || []).forEach(function (pd) {
          if (dn !== undefined) return;
          (pd.blocks || []).forEach(function (pb) { if (pb && pb.lesson_id === lid && dn === undefined) dn = pd.day; });
        });
      }
      var tt = o.title || (o.id ? ((lessonEntry(o.id) || {}).ar || '') : '');
      var lid2 = o.lesson_id || o.id || '';
      var line = '<div class="mvcBody" style="margin-top:6px">' + (dn ? ('يوم ' + cntNum(dn) + ': ') : '') + histAr(tt || '') + '</div>';
      if (!lid2) return line;
      return '<div class="row" style="padding:8px 0" onclick="MDM.openCLesson(\'' + String(lid2).replace(/'/g, "\\'") + '\')"><div>' + line + '</div><span>\u2039</span></div>';
    }).join('');
  }
  return '';
}
/* أسئلة بند من بنود خطة النهارده: نفس شاشة الإجابة بتاعة الدرس، وفيها الشرح */
function d50QuizScreen(dayNo, ord) {
 var D = d50Doc(), days = D.days || [], day = null;
 days.forEach(function (d) { if (+d.day === +dayNo) day = d; });
 var back = '<button class="back" onclick="MDM.openD50Day(' + (+dayNo || 1) + ')">' + ti('back', 18) + ' رجوع لليوم</button>';
 if (!day) return back + '<h1>اليوم مش موجود</h1>';
 var blk = null;
 (day.blocks || []).forEach(function (b) { if (+b.order === +ord) blk = b; });
 /* «اختبر نفسك»: أسئلة المراجعة + الاختبار السريع في شاشة واحدة */
 if (blk && String(blk.type || '') === 'أسئلة مراجعة قصيرة') {
  var _extra = [];
  (day.blocks || []).forEach(function (b) { if (String(b.type || '') === 'اختبار سريع') _extra = _extra.concat(b.questions || []); });
  if (_extra.length) blk = { order: blk.order, type: 'أسئلة اليوم', questions: (blk.questions || []).concat(_extra) };
 }
 if (!blk || !(blk.questions || []).length) return back + '<h1>مفيش أسئلة في البند ده</h1>';
 var QS = blk.questions.map(function (q) {
  var o = (Array.isArray(q.o) && q.o.length) ? q.o.slice() : (q.type === 'tf' ? ['صح', 'غلط'] : []);
  var a = q.a;
  if (o.length && typeof a !== 'number') { var ix = o.indexOf(a); a = ix >= 0 ? ix : 0; }
  return { q: q.q, o: o, a: a, why: q.why || '', ref_id: q.ref_id || '', type: (o.length ? 'mcq' : (q.type === 'fill' ? 'fill' : 'write')) };
 });
 window.__LQZ = QS;
 var h = back + '<h1>' + histAr(blk.type ? String(blk.type).replace(/_/g, ' ') : 'أسئلة') + ' · يوم ' + cntNum(day.day) + '</h1>' +
  '<div class="muted" style="line-height:1.9;margin-bottom:10px">' + cntNum(QS.length) + ' ' + cntWord(QS.length, 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + ' على اللي اتقال النهاردة</div>';
 h += QS.map(function (q, qi) { return quizItemHTML(q, qi); }).join('');
 /* مسافة تحت بقدر شريط التنقل، عشان آخر اختيار ما يتخبّاش وراه */
 h += '<div style="height:104px"></div>';
 return h;
}
/* المنهج: ٤٠ موديول في ٧٠ أسبوع — من data/db/curriculum.js (MDM_CURRICULUM) */
function currDoc() { return window.MDM_CURRICULUM || null; }
function currScreen(moduleId) {
 var C = currDoc();
 var back = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + ' رجوع</button>';
 if (!C || !(C.modules || []).length) return back + '<h1>المنهج</h1><div class="card muted">ملف المنهج مش محمّل.</div>';
 var mods = C.modules || [], plan = C.track_plan || [];
 var byId = {}; mods.forEach(function (m) { byId[m.id] = m; });
 if (moduleId) {
  var m = byId[moduleId];
  if (!m) return back + '<h1>الموديول مش موجود</h1>';
  var ls = (m.lesson_ids || []);
  var h = back + '<h1>' + txt(m.title_ar || m.id) + '</h1>' +
   '<div class="muted" style="line-height:1.9;margin-bottom:10px">المستوى ' + cntNum(m.level || 1) + ' · ' + cntNum(ls.length) + ' ' + cntWord(ls.length, 'درس', 'درسين', 'دروس', 'درس') + ' · ' + cntNum((function(){var k=0;plan.forEach(function(r){if(r.module_id===m.id)k++;});return k||m.estimated_weeks||1;})()) + ' ' + cntWord((function(){var k=0;plan.forEach(function(r){if(r.module_id===m.id)k++;});return k||m.estimated_weeks||1;})(), 'أسبوع', 'أسبوعين', 'أسابيع', 'أسبوع') + (m.gap ? ' · محتواه مكمّل من دروس إضافية' : '') + '</div>';
  if (!ls.length) h += '<div class="card muted">الموديول ده لسه من غير دروس.</div>';
  h += ls.map(function (id) {
   var L = null; try { L = lessonEntry(id); } catch (e) { L = null; }
   var t = lessonTitle(id) || id;
   return '<div class="row" onclick="MDM.openCLesson(\'' + id + '\')"><div><div class="ttl">' + txt(t) + '</div><div class="sub">' + txt(L ? (L.subjAr || '') : 'درس مش موجود في المكتبة') + '</div></div><span>‹</span></div>';
  }).join('');
  return h;
 }
 var weeks = plan.length;
 var h = back + '<h1>المنهج</h1>' +
  '<div class="muted" style="line-height:1.9;margin-bottom:10px">' + cntNum(mods.length) + ' موديول · ' + cntNum(weeks) + ' أسبوع · ' + cntNum(mods.reduce(function (a, m) { return a + (m.lesson_ids || []).length; }, 0)) + ' درس</div>';
 h += plan.map(function (w) {
  var m = byId[w.module_id] || {};
  var n = (m.lesson_ids || []).length;
  return '<div class="row" onclick="MDM.openCurrModule(\'' + w.module_id + '\')"><div><div class="ttl">أسبوع ' + cntNum(w.week) + ' · ' + txt(w.title_ar || m.title_ar || '') + '</div><div class="sub">' + nLess(n) + (m.level ? ' · مستوى ' + cntNum(m.level) : '') + '</div></div><span>‹</span></div>';
 }).join('');
 return h;
}

/* ---------- شاشة اليوم المبسّطة: ٣ كروت، وكل عنوان بيفتح ---------- */
function dayMajorSection(d) {
  /* القسم الغالب في اليوم: أكتر بنود اليوم من نفس القسم، ولو تعادل ناخد الأول */
  var counts = {}, order = [];
  (d.blocks || []).forEach(function (b) {
    var nm = '';
    if (b.lesson_id) { var L = (typeof planLessonById === 'function') ? planLessonById(b.lesson_id) : null; if (L && L.subjAr) nm = String(L.subjAr).trim(); }
    if (!nm && b.section) nm = String(b.section).trim();
    if (!nm) return;
    if (!(nm in counts)) { counts[nm] = 0; order.push(nm); }
    counts[nm]++;
  });
  if (!order.length) return '';
  var best = order[0], bn = counts[best];
  order.forEach(function (nm) { if (counts[nm] > bn) { best = nm; bn = counts[nm]; } });
  return best;
}
function d50DayCardStats(day) {
  var bs = day.blocks || [];
  function pick(t) { for (var i = 0; i < bs.length; i++) if (String(bs[i].type || '') === t) return bs[i]; return null; }
  var les = pick('الدرس الرئيسي'), fld = pick('تطبيق على الملعب'), trm = pick('مصطلحات'),
      q1 = pick('أسئلة مراجعة قصيرة'), q2 = pick('اختبار سريع'), lnk = pick('روابط الدرس');
  var total = 0, done = 0;
  function mark(orders) { if (!orders.length) return; total++; if (orders.every(function (o) { return d50IsDone(day.day, o); })) done++; }
  if (les) { var o = [les.order]; if (fld) o.push(fld.order); if (trm) o.push(trm.order); mark(o); }
  if (q1 || q2) { var o2 = []; if (q1) o2.push(q1.order); if (q2) o2.push(q2.order); mark(o2); }
  bs.forEach(function (b) { if (b === les || b === fld || b === trm || b === q1 || b === q2 || b === lnk) return; mark([b.order]); });
  /* فيديو اليوم بالتنزيل اتشال من العدّ */
  return { total: total, done: done };
}
function d50LesDesc(id) {
  try {
    var L = (typeof d50LibLesson === 'function' ? d50LibLesson(id) : null) || {};
    var t = String(L.sum || L.why || L.intro || '').replace(/\s+/g, ' ').trim();
    if (!t && typeof sciFindId === 'function') {
      var _f = sciFindId(id);
      if (_f) {
        var _S = (sciAll() || {})[_f.sid] || {}, _les = null;
        (_S.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { if (l && l.id === _f.lid) _les = l; }); });
        if (_les) { var _bl = _les.b || []; for (var _i = 0; _i < _bl.length; _i++) { var _x = _bl[_i] && _bl[_i].x; if (_x) { t = String(_x).replace(/\s+/g, ' ').trim(); break; } } }
      }
    }
    if (!t) return '';
    var i = t.indexOf('. ');
    t = i > 0 ? t.slice(0, i + 1) : t;
    return t.length > 150 ? t.slice(0, 150) + '…' : t;
  } catch (e) { return ''; }
}
/* كارت فيديو اليوم من الحزمة نفسها: بيظهر بس لو الملف معلن في مانيفست الملفات الموجود فعلًا */
function d50LocalVideoCard(no) {
  var src = '';
  try { src = (window.MDM_DAY_VIDEOS || {})[String(+no)] || ''; } catch (e) { src = ''; }
  if (!src) return '';
  var p = String(src).replace(/^https?:\/\/[^/]+\//, '');
  var L = window.MDM_MEDIA_FILES || [], has = false;
  for (var i = 0; i < L.length; i++) { if (L[i] === p) { has = true; break; } }
  if (!has) return '';
  return '<div class="card" id="d50vid" data-src="' + src + '" style="margin:12px 0">' +
    '<div class="ttl" style="margin-bottom:6px">فيديو اليوم</div>' +
    '<div class="muted" style="margin-top:8px;line-height:1.85">الفيديو جوه التطبيق، بيشتغل من غير نت.</div></div>';
}
/* المشغّل بيتعمل بالكود بعد الرسم — عشان حارس الوسائط ميشيلوش من نص HTML */
function d50VidMount() {
  try {
    var box = document.getElementById('d50vid');
    if (!box) return;
    if (box.querySelector('video')) return;
    var src = box.getAttribute('data-src');
    if (!src) return;
    var v = document.createElement('video');
    v.setAttribute('controls', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('preload', 'metadata');
    v.setAttribute('src', src);
    v.style.cssText = 'width:100%;border-radius:14px;display:block;background:#000';
    var ttl = box.firstChild;
    if (ttl && ttl.nextSibling) box.insertBefore(v, ttl.nextSibling); else box.appendChild(v);
  } catch (e) {}
}
try { window.MDM_d50VidMount = d50VidMount; } catch (e) {}
if (window.MutationObserver) {
  var _av = document.getElementById('app');
  if (_av) new MutationObserver(function () { setTimeout(d50VidMount, 20); }).observe(_av, { childList: true, subtree: true });
}
/* كارت فيديو يوتيوب لليوم اللي مالوش ملف محلي — بيتشغل جوه التطبيق، وبيقبل أكتر من فيديو للدرس */
window.MDM_YT_PH = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#2b2b2b"/><circle cx="320" cy="180" r="52" fill="#F07827"/><polygon points="305,152 305,208 352,180" fill="#fff"/></svg>');
function ytEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
function d50YtList(no) {
  var L = [];
  try { L = (window.MDM && MDM.dayVideos) ? (MDM.dayVideos(+no) || []) : []; } catch (e) { L = []; }
  if (!L || !L.length) {
    var V = null; try { V = (window.MDM && MDM.dayVideo) ? MDM.dayVideo(+no) : null; } catch (e) { V = null; }
    if (V && V.video_id) L = [V];
  }
  return L || [];
}
function d50YtCard(no) {
  var src = ''; try { src = (window.MDM_DAY_VIDEOS || {})[String(+no)] || ''; } catch (e) { src = ''; }
  var hasLocal = false;
  if (src) {
    var p = String(src).replace(/^https?:\/\/[^/]+\//, ''), L0 = window.MDM_MEDIA_FILES || [];
    for (var i = 0; i < L0.length; i++) { if (L0[i] === p) { hasLocal = true; break; } }
  }
  /* كارت يوتيوب بيظهر في كل يوم، حتى اللي عنده فيديو محلي جوه التطبيق */
  var list = d50YtList(+no), h = '', k = 0;
  for (var j = 0; j < list.length; j++) {
    var it = list[j] || {}, vid = String(it.video_id || '').trim();
    if (!vid) continue;
    var th = 'https://i.ytimg.com/vi/' + encodeURIComponent(vid) + '/hqdefault.jpg';
    var part = (list.length > 1 && it.lesson_part) ? '<div class="muted" style="margin-bottom:4px">' + ytEsc(it.lesson_part) + '</div>' : '';
    h += '<div class="card d50yt" id="d50yt' + k + '" data-vid="' + vid + '" style="margin:12px 0">' +
      '<div class="ttl" style="margin-bottom:6px">فيديو يشرح المعلومة</div>' + part +
      '<div id="d50ytBox' + k + '" style="position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:16/9">' +
      '<img src="' + th + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=window.MDM_YT_PH" style="width:100%;height:100%;object-fit:cover;display:block">' +
      '<div onclick="MDM.d50YtPlay(' + k + ')" style="position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.18);cursor:pointer">' +
      '<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;background:#F07827;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px">\u25B6</div></div>' +
      '</div>' +
      (it.title_ar ? '<div style="font-weight:700;margin-top:8px;line-height:1.7">' + ytEsc(it.title_ar) + '</div>' : '') +
      (it.summary_ar ? '<div class="muted" style="margin-top:4px;line-height:1.85">' + ytEsc(it.summary_ar) + '</div>' : '') +
      (window.MidmarNative ? '<div class="muted" style="margin-top:6px">بيتشغل جوه التطبيق، ومحتاج نت. دوس على الصورة عشان تشغّله.</div>' : '') +
      '<a href="https://www.youtube.com/watch?v=' + encodeURIComponent(String(vid)) + '" target="_blank" rel="noopener" style="display:block;margin-top:8px;font-weight:700;color:#B4551E;cursor:pointer;text-decoration:none">افتحه على يوتيوب ‹</a>' +
      '</div>';
    k++;
  }
  return h;
}
try { window.MDM_d50YtCard = d50YtCard; } catch (e) {}
function d50DayCards(day) {
  var bs = (day.blocks || []).slice();
  /* فيديو اليوم بند في نفس المصفوفة اللي الشاشة بتلف عليها، مش HTML بيتحقن بعد الرسم */
  var _dvid = null;
  try { _dvid = (window.MDM && MDM.dayVideo) ? MDM.dayVideo(+day.day) : null; } catch (e0) { _dvid = null; }
  /* لو كارت يوتيوب الداخلي هيظهر، مش بنكرر كارت تاني بيفتح بره التطبيق */
  if (_dvid && _dvid.video_id && !d50YtCard(+day.day)) bs.push({ type: 'فيديو الدرس', order: 0, minutes: 0, video: _dvid });
  function pick(t) { for (var i = 0; i < bs.length; i++) if (String(bs[i].type || '') === t) return bs[i]; return null; }
  var les = pick('الدرس الرئيسي'), fld = pick('تطبيق على الملعب'), trm = pick('مصطلحات'),
      q1 = pick('أسئلة مراجعة قصيرة'), q2 = pick('اختبار سريع'), lnk = pick('روابط الدرس');
  function chk(orders, on) {
    if (!orders.length) return '';
    return '<button class="d50chk' + (on ? ' on' : '') + '" onclick="event.stopPropagation();MDM.d50MarkMany(' + (+day.day) + ',[' + orders.join(',') + '],' + (on ? 'false' : 'true') + ')">✓</button>';
  }
  var h = '';
  if (les) {
    var o1 = [les.order];
    if (trm) o1.push(trm.order);
    if (fld) o1.push(fld.order);
    /* الدروس المرتبطة اختيارية */
    var doneAll = o1.every(function (o) { return d50IsDone(day.day, o); });
    var inner = '';
    var _secNm = '';
    try { var _Lx = d50LibLesson(les.lesson_id) || {}; _secNm = String(_Lx.subjAr || ''); } catch (eS) { console.warn('day label section: ' + (eS && eS.message)); }
    /* اليوم والقسم كاملين من غير قص، وعنوان الدرس هو اللي ينزل سطر تاني لو المساحة ضاقت */
    if (les.title) inner += '<div class="mvcBody" style="font-weight:700;line-height:1.7">' + 'يوم ' + cntNum(day.day) + ' · ' +
      (_secNm ? histAr(_secNm) + ' — ' : '') + histAr(les.title) + '</div>';
    var _desc = d50LesDesc(les.lesson_id);
    if (_desc) inner += '<div class="mvcSub">' + histAr(_desc) + '</div>';

    var _Lt = d50LibLesson(les.lesson_id) || {};
    var _tms = (Array.isArray(_Lt.terms) ? _Lt.terms : []).filter(function (x) { return x && (Array.isArray(x) ? String(x[0] || '').trim() : String(x.ar || x.t || '').trim()); });
    if (_tms.length) inner += '<div class="row d50in" onclick="event.stopPropagation();MDM.openLesTerms(\'' + String(les.lesson_id || '').replace(/'/g, "\\'") + '\')"><div class="ttl">' + cntNum(_tms.length) + ' ' + cntWord(_tms.length, 'مصطلح', 'مصطلحين', 'مصطلحات', 'مصطلح') + ' من الدرس</div><span>\u2039</span></div>';
    var _rl = ((lnk && lnk.links) || []).filter(function (l) { return l && l.id && String(l.title || '').trim(); });
    if (_rl.length) {
      inner += '<div class="mvcNote" style="margin-top:10px">دروس مرتبطة <span style="opacity:.75;font-weight:400">· اختياري</span></div>' + _rl.map(function (l) {
        return '<div class="row d50in" onclick="event.stopPropagation();MDM.openCLesson(\'' + String(l.id || '').replace(/'/g, "\\'") + '\')"><div class="ttl" style="font-size:15px">' + histAr(l.title || '') + '</div><span>\u2039</span></div>';
      }).join('');
    }
    if (fld) inner += '<div class="row d50in" onclick="event.stopPropagation();MDM.openD50Field(' + (+day.day) + ',' + (+fld.order) + ')"><div class="ttl">تطبيق على الملعب</div><span>\u2039</span></div>';
    h += '<div class="mvcCard"><div class="mvcHead" style="display:flex;align-items:center;gap:8px" onclick="MDM.openCLesson(\'' + String(lesOpenRef(les)).replace(/'/g, "\\'") + '\')">' +
      chk(o1, doneAll) + '<span style="flex:1">درس اليوم (' + cntNum(les.minutes || 40) + ' دقيقة)</span><span>\u2039</span></div>' + inner + '</div>';
  }
  if (q1 || q2) {
    var qs = ((q1 && q1.questions) || []).concat((q2 && q2.questions) || []);
    var o2 = []; if (q1) o2.push(q1.order); if (q2) o2.push(q2.order);
    var doneQ = o2.length > 0 && o2.every(function (o) { return d50IsDone(day.day, o); });
    h += '<div class="mvcCard"><div class="mvcHead" style="display:flex;align-items:center;gap:8px" onclick="MDM.d50Quiz(' + (+day.day) + ',' + (+(q1 ? q1.order : q2.order)) + ')">' +
      chk(o2, doneQ) + '<span style="flex:1">اختبر نفسك (' + cntNum(qs.length) + ' ' + cntWord(qs.length, 'سؤال', 'سؤالين', 'أسئلة', 'سؤال') + ')</span><span>\u2039</span></div>' +
      '<div class="mvcBody">أسئلة على اللي اتقال النهاردة</div></div>';
  }
  bs.forEach(function (b) {
    if (b === les || b === fld || b === trm || b === q1 || b === q2 || b === lnk) return;
    if (b.type === 'فيديو الدرس' && b.video) {
      var _V = b.video, _vid = String(_V.video_id || '').replace(/'/g, '');
      var _dur = '';
      try {
        var _e = (window.MDM_LESSON_VIDEO_SRC && MDM_LESSON_VIDEO_SRC.entryFor) ? MDM_LESSON_VIDEO_SRC.entryFor(_V.lesson_id) : null;
        if (_e && _e.title) _dur = _e.title;
      } catch (e1) {}
      if (!_dur && _V.duration) _dur = 'المدة ' + String(_V.duration).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
      var _sum = String(_V.summary_ar || '').split('\n')[0];
      h += '<div class="mvcCard" data-dayvid="' + _vid + '">' +
        '<a class="mvcHead" href="https://www.youtube.com/watch?v=' + encodeURIComponent(String(_vid)) + '" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit">' +
        '<span style="flex:1">فيديو الدرس' + (_dur ? ' (' + histAr(_dur) + ')' : '') + '</span><span>\u2039</span></a>' +
        (_sum ? '<div class="mvcSub">' + histAr(_sum) + '</div>' : '') +
        '<a class="row d50in" href="https://www.youtube.com/watch?v=' + encodeURIComponent(String(_vid)) + '" target="_blank" rel="noopener" style="text-decoration:none"><div class="ttl">اتفرج على يوتيوب</div><span>\u2039</span></a></div>';
      return;
    }
    var bsx = d50BlockState(b, day), mine = d50IsDone(day.day, b.order);
    h += '<div class="mvcCard"><div class="mvcHead" style="display:flex;align-items:center;gap:8px">' + chk([b.order], mine) +
      '<span style="flex:1">' + d50Name(b.type) + ' (' + cntNum(b.minutes || 0) + ' دقيقة)</span></div>' +
      d50BlockBody(b, day.day) + '</div>';
  });
  return h;
}
/* ===== برنامج الفئة: حصص الوحدة بتاعة الفئة المختارة (١٠ أسابيع × جلستين) =====
   المحتوى ده جاي من age_band_drills في حزمة المكتبة: كل تمرين فيه اسمه وخطواته ووقته،
   فبيتعرض كامل جوه الشاشة من غير أي رابط خارجي — مفيش أي معرّف ممكن يطلع صفحة فاضية. */
function bandYearOf(id) {
 var m = String(id || "").match(/^b(\d{4})$/);
 return m ? parseInt(m[1], 10) : 0;
}
function bandStageId() {
 var st = state.stage || {};
 if (st.id) return st.id;
 var list = stagesList();
 for (var i = 0; i < list.length; i++) { if (list[i].name === st.name) return (STAGE_NAMES[i] && STAGE_NAMES[i].id) || ""; }
 return "";
}
function bandDrillsAll() {
 var P = window.MIDMAR_LIBRARY_PACK || {};
 return P.age_band_drills || [];
}
function bandSessions() {
 var y = bandYearOf(bandStageId());
 if (!y) return [];
 var out = [], map = {};
 bandDrillsAll().forEach(function (d) {
  if (Number(d.birth_year) !== y) return;
  var key = "w" + d.week + "-s" + d.session;
  if (!map[key]) { map[key] = { key: key, week: Number(d.week) || 0, session: String(d.session || ""), drills: [], minutes: 0 }; out.push(map[key]); }
  map[key].drills.push(d);
  map[key].minutes += Number(d.minutes) || 0;
 });
 out.forEach(function (x) { x.drills.sort(function (a, b) { return (Number(a.slot) || 0) - (Number(b.slot) || 0); }); });
 out.sort(function (a, b) { return a.week - b.week || String(a.session).localeCompare(String(b.session)); });
 return out;
}
function bandSessionDone(key) { try { return !!(state.doneL && state.doneL["band:" + bandStageId() + ":" + key]); } catch (e) { return false; } }
function bandProgramBlock() {
 var sid = bandStageId();
 if (!sid) return "";
 var list = bandSessions();
 if (!list.length) return "";
 var done = list.filter(function (x) { return bandSessionDone(x.key); }).length;
 var st = state.stage || {};
 var h = '<div class="card" style="margin-top:10px">' +
  '<div class="ttl">برنامج ' + txt(st.name || "") + ' · ' + cntNum(list.length) + ' حصة</div>' +
  '<div class="muted" style="margin-top:4px;line-height:1.9">' + cntNum(10) + ' أسابيع · جلستين في الأسبوع · ' + cntNum(done) + ' من ' + cntNum(list.length) + ' خلصت</div></div>';
 if (done >= list.length) {
  h += '<div class="card" style="margin-top:10px"><div class="xd-et">خلصت برنامج الفئة — ١٠ أسابيع</div>' +
   '<div class="muted" style="margin-top:6px;line-height:1.9">كل حصص الفئة دي خلصت. اللي بعده: المنهج العلمي تحت، أو غيّر الفئة من الشريحة اللي فوق.</div></div>';
 }
 h += list.map(function (x) {
  var isDone = bandSessionDone(x.key);
  return '<details class="bandSess" style="margin-top:8px"><summary style="cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:8px;padding:10px 12px;border:1px solid rgba(0,0,0,.08);border-radius:12px">' +
   '<span style="display:flex;gap:10px"><span>الأسبوع <bdi>' + toAr(x.week) + '</bdi></span><span>الجلسة ' + (x.session === 'A' ? 'الأولى' : 'التانية') + '</span></span>' +
   '<span class="muted">' + toAr(x.minutes) + ' دقيقة' + (isDone ? ' · خلصت' : '') + '</span></summary>' +
   x.drills.map(function (d) {
    return '<div class="card" style="margin-top:8px"><div class="ttl">' + txt(d.name_ar || "") + '</div>' +
     '<div class="muted" style="margin-top:4px">' + toAr(d.minutes) + ' دقيقة' + (d.setup ? ' · ' + txt(d.setup) : '') + '</div>' +
     ((d.steps || []).length ? '<ol style="margin:8px 0 0;padding-inline-start:20px;line-height:1.9">' + d.steps.map(function (st2) { return '<li>' + txt(st2) + '</li>'; }).join('') + '</ol>' : '') +
     (d.coach_point ? '<div class="muted" style="margin-top:6px">نقطة المدرب: ' + txt(d.coach_point) + '</div>' : '') +
     '</div>';
   }).join('') +
   '<button class="btn ' + (isDone ? 'ghost' : '') + '" style="margin-top:10px;width:100%" onclick="MDM.bandDone(\'' + x.key + '\')">' + (isDone ? 'شيل علامة الخلاص' : 'خلصت الجلسة') + '</button>' +
   '</details>';
 }).join('');
 return h;
}
function d50Screen(dayNo) {
  var D = d50Doc(), days = D.days || [];
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button>';
  if (!days.length) return h + '<h1>الخطة اليومية</h1><div class="card muted">ملف الخطة مش محمّل.</div>';
  if (!(state.stage && state.stage.name)) {
    h += '<h1>الخطة اليومية</h1><div class="card" style="margin-top:10px"><div style="font-weight:700;margin-bottom:6px">اختار فئتك الأول</div>' +
      '<div class="muted" style="line-height:1.9;margin-bottom:10px">الخطة اليومية بتتبني على سن لاعبيك، فاختار الفئة عشان نعرض لك الخطة المناسبة.</div>' +
      stagesList().map(function (b) {
        return '<div class="row" onclick="MDM.pickStage(' + b.max + ',\'' + b.name + '\')"><div><div class="ttl">' + b.name + '</div><div class="sub">' + b.age + '</div></div><span>\u2039</span></div>';
      }).join('') + '</div>';
    return h;
  }
  var _stBand = stagesList().filter(function (x) { return x.name === state.stage.name; })[0] || {};
  h += '<div class="muted" style="margin:6px 0 2px"><span class="chip" style="cursor:pointer" onclick="MDM.stageChip()">الفئة: ' + state.stage.name + (_stBand.age ? ' · ' + _stBand.age : '') + ' · تغيير</span></div>';
  if (!dayNo) {
    h += bandProgramBlock();
    var full = 0;
    days.forEach(function (d) { if (d50DayState(d).complete) full++; });
    var _pd = planDoneDaysCount();
    h += '<div class="section-title" style="margin-top:18px"><h2>المنهج العلمي</h2><span class="muted">' + cntNum(days.length) + ' يوم</span></div>';
    h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">' +
      cntNum(days.length) + ' يوم · ' + (function () {
        /* الأرقام دي بتتحسب من كل الأيام، مش من أول يوم: أيام الخطة مش كلها بنفس عدد البنود */
        var bs = days.map(function (d) { var st0 = d50DayCardStats(d); return (st0 && st0.total) ? st0.total : 0; });
        var ms = days.map(function (d) { return +(d.minutes || 0); });
        var bmin = Math.min.apply(null, bs), bmax = Math.max.apply(null, bs);
        var mmin = Math.min.apply(null, ms), mmax = Math.max.apply(null, ms);
        return (bmin === bmax ? taskTxt(bmax) : 'من ' + cntNum(bmin) + ' لـ' + cntNum(bmax) + ' مهام') +
          ' · ' + (mmin === mmax ? cntNum(mmax) + ' ' + cntWord(mmax, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة') : 'من ' + cntNum(mmin) + ' لـ' + cntNum(mmax) + ' ' + cntWord(mmax, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة')) + ' في اليوم';
      })() + '.</div>' +
      '<div class="muted" style="line-height:1.9;margin-bottom:10px">الأيام اللي خلصتها: ' + cntNum(full) + ' من ' + cntNum(days.length) +
      '. خلصت ' + cntNum(_pd) + ' ' + cntWord(_pd, 'يوم', 'يومين', 'أيام', 'يوم') + '.</div>';
    h += '<button class="btn wide" style="margin-bottom:10px" onclick="MDM.openCurr()">المنهج الكامل · ' + cntNum((currDoc().modules || []).length) + ' موديول في ' + cntNum((currDoc().track_plan || []).length) + ' أسبوع</button>';
    h += days.map(function (d) {
      var st = d50DayState(d), cs = d50DayCardStats(d);
      var _msec = dayMajorSection(d);
      return '<div class="row" onclick="MDM.openD50Day(' + d.day + ')"><div><div class="ttl">يوم ' + cntNum(d.day) + (_msec ? ' <span style="font-size:11px;font-weight:700;padding:1px 8px;border-radius:999px;background:rgba(232,66,47,.10);color:var(--org2,#C9520A);border:1px solid rgba(232,66,47,.25);vertical-align:middle">' + histAr(_msec) + '</span>' : '') + '</div>' +
        '<div class="sub">' + histAr(d.focus || '') + ' · خلّصت ' + cntNum(cs.done) + ' من ' + cntNum(cs.total) + ' مهام</div></div>' +
        '<span>' + d50Chip('جاهز', st.total > 0 && d50MyDone(d) === st.total) + '</span></div>';
    }).join('');
    return h;
  }
  var day = null;
  days.forEach(function (d) { if (+d.day === +dayNo) day = d; });
  if (!day) return h + '<h1>اليوم مش موجود</h1>';
  var st = d50DayState(day);
  var _cs = d50DayCardStats(day);
  try {
  if (window.MIDMAR_MINDMAP && window.MIDMAR_MINDMAP.dayHTML) {
   var _dm = window.MIDMAR_MINDMAP.dayHTML(day.day);
   if (_dm) { h += _dm; }
   else {
    h += '<div class="card" style="text-align:center;color:var(--muted)">خريطة اليوم بتتحمّل…</div>';
    window.MIDMAR_MINDMAP.ensureDay(day.day, function () { try { render(); } catch (e) { console.warn('mm day render: ' + e.message); } });
   }
  }
 } catch (e) { console.warn('mindmap day ' + day.day + ': ' + (e && e.message)); }
 h += '<h1>يوم ' + cntNum(day.day) + '</h1><div class="muted" style="line-height:1.9;margin-bottom:10px">' +
    histAr(day.focus || '') + ' · ' + cntNum(day.minutes || 120) + ' دقيقة · خلّصت ' + cntNum(_cs.done) + ' من ' + cntNum(_cs.total) + ' مهام</div>';
  h += (function(){ try { return dayImgHtml(day.day); } catch (e) { return ''; } })();
  h += d50DayCards(day);
  h += d50LocalVideoCard(day.day);
  h += d50YtCard(day.day);

  if (day.bonus) {
    var bn = day.bonus;
    h += '<div class="mvcCard"><div class="mvcHead"><span>زيادة · معلومات الكورة · بره الـ' + cntNum(day.minutes || 120) + ' دقيقة</span></div>' +
      '<div class="mvcBody">' + histAr((bn.title || bn.q || '') + '') + '</div>' +
      '<div class="mvcNote">' + histAr('مش محسوبة في وقت اليوم') + '</div></div>';
  }
    if (dayNo) { try { h += dayFocusCard(dayNo); } catch (e) {} }
  return h;
}
/* شاشة التطبيق على الملعب: نص الدرس نفسه (حقل field) مش كلام من عندنا */
/* الدرس الكامل من المكتبة: سطر الفهرس مفيهوش نص الجزء الميداني */
function d50LibLesson(id) {
  try {
    if (!window._mdmLibFull || !Object.keys(window._mdmLibFull).length) {
      var m = {}, C = ((window.LIB || window.MIDMAR_LIBRARY_PACK || {}).centers) || {};
      Object.keys(C).forEach(function (k) {
        ((C[k] || {}).lessons || []).forEach(function (l) { if (l && l.id && !m[l.id]) m[l.id] = l; });
      });
      window._mdmLibFull = m;
    }
    var _hit = window._mdmLibFull[id] || null;
    /* دروس العلوم مش في المكتبة: نقراها من مصدرها عشان المصطلحات والوصف */
    if (!_hit && typeof sciFindId === 'function') {
      var _f = sciFindId(id);
      if (_f) {
        var _S = (sciAll() || {})[_f.sid] || {};
        ((_S.modules) || []).forEach(function (m) { ((m.lessons) || []).forEach(function (l) { if (l && l.id === _f.lid) _hit = l; }); });
      }
    }
    /* المعرّف ممكن يتكرر في أكتر من مادة علمية: نفضّل النسخة اللي عندها مصطلحات */
    if (!_hit || !(Array.isArray(_hit.terms) && _hit.terms.length)) {
      var _want = idnorm(id), _S2 = (sciAll() || {}), _best = _hit || null;
      Object.keys(_S2).forEach(function (sid) {
        (((_S2[sid] || {}).modules) || []).forEach(function (m) {
          ((m.lessons) || []).forEach(function (l) {
            if (!l || idnorm(l.id) !== _want) return;
            var _n = Array.isArray(l.terms) ? l.terms.length : 0;
            var _bn = _best && Array.isArray(_best.terms) ? _best.terms.length : 0;
            if (_n > _bn) _best = l;
          });
        });
      });
      if (_best) _hit = _best;
    }
    return _hit || null;
  } catch (e) { return null; }
}
function d50FieldScreen(dayNo, ord) {
  var D = d50Doc(), day = null;
  (D.days || []).forEach(function (d) { if (+d.day === +dayNo) day = d; });
  var back = '<button class="back" onclick="MDM.openD50Day(' + (+dayNo || 1) + ')">' + ti('back', 18) + ' رجوع لليوم</button>';
  if (!day) return back + '<h1>اليوم مش موجود</h1>';
  var blk = null, main = null;
  (day.blocks || []).forEach(function (b) {
    if (+b.order === +ord) blk = b;
    if (!main && b.lesson_id) main = b;
  });
  var h = back + '<h1>التطبيق على الملعب · يوم ' + cntNum(day.day) + '</h1>';
  /* بلوك ميداني مبني من الدرس نفسه: عنوان وخطوات ومدد ولاعبين ومعيار نجاح */
  if (blk && blk.field && typeof blk.field === 'object') {
    var F = blk.field;
    var chips = [];
    if (F.players) chips.push('اللاعبين: ' + F.players);
    if (F.area) chips.push('المساحة: ' + F.area);
    if (F.time) chips.push('المدد: ' + F.time);
    if (F.rest) chips.push('الراحة: ' + F.rest);
    h += '<div class="xd-card" style="padding:12px 14px">' +
      '<div style="font-weight:800;font-size:17px;margin-bottom:6px">' + histAr(F.title || '') + '</div>' +
      '<div class="muted" style="line-height:1.9;margin-bottom:8px">' + chips.map(function (c) { return histAr(c); }).join(' · ') + '</div>';
    (F.steps || []).forEach(function (s2, ix) {
      h += '<div class="mvcBody" style="margin-top:8px">' + cntNum(ix + 1) + '. ' + histAr(s2) + '</div>';
    });
    (F.extra || []).forEach(function (s2) { h += '<div class="mvcBody" style="margin-top:8px">· ' + histAr(s2) + '</div>'; });
    if ((F.success || []).length) {
      h += '<div style="margin-top:12px;font-weight:800">إزاي تعرف إنه نجح</div>' +
        (F.success || []).map(function (s2) { return '<div class="mvcBody" style="margin-top:6px">· ' + histAr(s2) + '</div>'; }).join('');
    }
    if ((F.watch || []).length) {
      h += '<div style="margin-top:12px;font-weight:800">خد بالك من</div>' +
        (F.watch || []).map(function (s2) { return '<div class="mvcBody" style="margin-top:6px">· ' + histAr(s2) + '</div>'; }).join('');
    }
    if (F.why) h += '<div class="muted" style="margin-top:12px;line-height:1.9">' + histAr(F.why) + '</div>';
    h += '<button class="btn" style="margin-top:12px" onclick="MDM.openCLesson(\'' + String(lesOpenRef(main)) + '\')">افتح الدرس كامل</button></div>';
    return h;
  }
  if (blk && blk.note) h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">' + histAr(blk.note) + '</div>';
  if (!main) return h + '<div class="xd-card">مفيش درس رئيسي في اليوم ده.</div>';
  var L = d50LibLesson(main.lesson_id) || lessonEntry(main.lesson_id) || {};
  h += '<div class="xd-card" style="padding:12px 14px"><div style="font-weight:700;margin-bottom:4px">' + histAr(L.ar || main.title || '') + '</div>' +
    '<div class="muted" style="margin-bottom:8px">من الدرس نفسه، الجزء الميداني</div>';
  /* الجزء الميداني، ولو الدرس مكتوب من غيره نعرض تمارين الدرس نفسها، مش كلام من عندنا */
  var srcTxt = String(L.field || '').trim() ? String(L.field) : String(L.ex || '');
  var srcLbl = String(L.field || '').trim() ? 'من الدرس نفسه، الجزء الميداني' : 'من الدرس نفسه، تمارين على الفكرة';
  var fld = srcTxt.split('.').map(function (x) { return x.trim(); }).filter(function (x) { return x.length > 3; });
  h = h.replace('من الدرس نفسه، الجزء الميداني', srcLbl);
  if (fld.length) {
    h += fld.map(function (x) { return '<div class="mvcBody" style="margin-top:8px">· ' + histAr(x) + '</div>'; }).join('');
  } else {
    h += '<div class="muted">الدرس ده مكتوب من غير جزء ميداني منفصل، افتح الدرس كامل وطبّق الفكرة في تمرين من قسمك.</div>';
  }
  h += '<button class="btn" style="margin-top:12px" onclick="MDM.openCLesson(\'' + String(lesOpenRef(main)) + '\')">افتح الدرس كامل</button></div>';
  h += '<div style="height:104px"></div>';
  return h;
}
function histPathGroupName(s) {
  var t = String(s || "").trim();
  if (!t) return 'المنافسات والكلاسيكو';
  t = t.replace(/^التاريخ\/الموسوعة\s*[—–-]\s*مسار\s*/,'').replace(/^مسار\s*/,'');
  t = t.replace(/[«»]/g,'').replace(/\([^)]*\)\s*$/,'').trim();
  return t || 'المنافسات والكلاسيكو';
}
function histPathItems() {
  var V = window.MDM_HISTORY_VIDEOS || {}, G = window.MDM_HISTORY_GEN || {}, out = [];
  Object.keys(V).forEach(function (k) {
    var v = V[k] || {};
    out.push({ id: k, g: histPathGroupName(v.section), url: v.url || "", title: v.title || "", channel: v.channel || "",
      lang: v.lang || "en", subs_ar: v.subs_ar, sum: v.summary_ar || "", gen: "" });
  });
  Object.keys(G).forEach(function (k) {
    if (G[k] && G[k].hidden) return;
    if (V[k]) { out.forEach(function (x) { if (x.id === k) x.gen = G[k].src; }); return; }
    out.push({ id: k, g: G[k].g || "المنافسات والكلاسيكو", url: "", title: G[k].title || "", channel: "", lang: "ar", subs_ar: true, sum: G[k].sum || "", gen: G[k].src });
  });
  return out;
}
function histPathCard(it) {
  var isAr = String(it.lang || "").toLowerCase().indexOf("ar") === 0;
  var s = String(it.sum || ""), a = s, b = "", i = s.indexOf("الفايدة:");
  if (i > -1) { a = s.slice(0, i).trim(); b = s.slice(i + 8).trim(); }
  var h = '<div class="mvcCard"><div class="mvcHead"><span>' + (it.gen ? 'فيديو مولّد' : 'على يوتيوب') + '</span>' +
    (it.gen ? '' : (isAr ? '' : '<span class="mvcLang">إنجليزي</span>')) + '</div>';
  if (it.title) h += '<div class="mvcTitle" dir="' + (isAr ? 'rtl' : 'ltr') + '">' + fixDigits(String(it.title)) + '</div>';
  if (it.channel) h += '<div class="mvcCh">' + fixDigits(String(it.channel)) + '</div>';
  if (a) h += '<div class="mvcSub">الفيديو ده بيقول إيه</div><div class="mvcBody">' + fixDigits(a) + '</div>';
  if (b) h += '<div class="mvcSub">الفايدة</div><div class="mvcBody">' + fixDigits(b) + '</div>';
  if (it.gen && mediaPresent(it.gen)) h += '<video controls playsinline preload="metadata" src="' + it.gen + '" style="width:100%;border-radius:10px;margin-top:8px"></video>';
  else if (it.url) h += unavailableVideo();
  return h + '</div>';
}
function histPath() {
  var all = histPathItems();
  var h = '<button class="back" onclick="MDM.back()">' + ti('back', 18) + backLabel() + '</button><h1>مسار التاريخ</h1>';
  h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">محطات تاريخ الكورة بفيديوهاتها، ' + cntNum(all.length) + ' مدخل، والمراجع المتحققة جنب كل واحد.</div>';
  var order = [], map = {};
  all.forEach(function (it) { if (!map[it.g]) { map[it.g] = []; order.push(it.g); } map[it.g].push(it); });
  order.forEach(function (g) {
    h += '<div class="section-title"><h2>' + histAr(g) + '</h2><span class="muted">' + cntNum(map[g].length) + ' مدخل</span></div>';
    h += map[g].map(histPathCard).join('');
  });
  return h;
}
function histScreen(r) {
  var v = String((r && r.v) || "");
  if (v === "timeline") return histTimeline(r.dec);
  if (v === "station") return histStation(r.id);
  if (v === "clubs") return histClubs();
  if (v === "club") return histClub(r.id);
  if (v === "coaches") return histCoaches(r.f);
  if (v === "coach") return histCoach(r.id);
  if (v === "players") return histPlayers(r.q);
  if (v === "player") return histPlayer(r.id);
  if (v === "path") return histPath();
  return histEntry();
}
function render() {
 try { window.__mdmRenders = (window.__mdmRenders || 0) + 1; } catch (e) {}
 var r = state.route, html;
 if (!(r && r.n === "run")) { try { runClear(); RUN.on = false; RUN.id = ""; } catch (e) {} }
 try { console.log('NAV ' + (r && r.n) + ' ' + (r && r.id ? r.id : '')); } catch (e) {}
 try { var _cv0 = state.homeV || localStorage.getItem("homeV") || "C3"; window.MDM_C = /^C/.test(_cv0); } catch (e) { window.MDM_C = false; }
 window.MDM_ROUTE = r;
 var _gTabs = { home: 1, library: 1, plans: 1, sciencetab: 1, profile: 1 };
 try {
 if (r.n === "lquiz") html = lessonQuizView(r.id);
 else if (r.n === "home") html = ((state.welcome && !state.stage) ? welcomeView() : home());
 else if (r.n === "center") html = center(r.id, r.kind);
 else if (r.n === "lesson") html = lesson(r.id) + lessonExtras(r.id);
 else if (r.n === "card") html = card(r.id);
 else if (r.n === "search") html = search(r.q);
 else if (r.n === "termlessons") html = termLessons(r.ar); else if (r.n === "d50field") html = d50FieldScreen(r.day, r.ord);
 else if (r.n === "favorites") html = favorites();
 else if (r.n === "profile") html = profile();
 else if (r.n === "settings") html = settings();
 else if (r.n === "account") html = account();
 else if (r.n === "spath") html = MDM_SP.screen();
 else if (r.n === "spmodule") html = MDM_SP.moduleScreen(r.id);
 else if (r.n === "splesson") html = (MDM_SP.lessonScreen(r.id) || (function () { MDM_SP.mark && 0; return ""; })());
 else if (r.n === "spweeks") html = MDM_SP.weeksScreen();
 else if (r.n === "spthread") html = MDM_SP.threadScreen(r.id);
 else if (r.n === "shadow") html = MDM_SHADOW.screen();
 else if (r.n === "shadowrun") html = MDM_SHADOW.runScreen();
 else if (r.n === "shadowpost") html = MDM_SHADOW.postScreen();
 else if (r.n === "notes") html = MDM_NOTES.screen();
 else if (r.n === "mastery") html = MDM_MASTERY.screen();
 else if (r.n === "reminders") html = MDM_REMINDERS.screen();
 else if (r.n === "offline") html = MDM_OFFLINE.screen();
 else if (r.n === "laws") html = lawsView();
 else if (r.n === "law") html = lawView(r.id); else if (r.n === "library") html = library();
 else if (r.n === "exercise") html = exerciseView(r.id);
 else if (r.n === "run") html = runView(r.id);
 else if (r.n === "sci") html = sciList();
 else if (r.n === "sciSec") html = sciSection(r.id);
 else if (r.n === "sciLes") html = sciLesson(r.id, r.lid);
 else if (r.n === "sciQuiz") html = sciQuizScreen(r.id, r.lid);
 else if (r.n === "srq") html = srView();
 else if (r.n === "cmpPick") html = cmpPick(r.sid, r.lid);
 else if (r.n === "cmp") html = cmpView(r.sid, r.a, r.b);
 else if (r.n === "units") html = units();
 else if (r.n === "centers") html = centersList();
 else if (r.n === "today") html = todayPlan(r.d || 0);
 else if (r.n === "talent") html = (window.MDM_TALENT_UI ? MDM_TALENT_UI.view() : ""); else if (r.n === "talentInd") html = (window.MDM_TALENT_UI ? MDM_TALENT_UI.detail(r.id) : ""); else if (r.n === "psych") html = (window.MDM_PSYCH_UI ? MDM_PSYCH_UI.view() : ""); else if (r.n === "psychTech") html = (window.MDM_PSYCH_UI ? MDM_PSYCH_UI.techDetail(r.id) : ""); else if (r.n === "psychSess") html = (window.MDM_PSYCH_UI ? MDM_PSYCH_UI.sessDetail(r.id) : ""); else if (r.n === "shadowlib") html = (window.MDM_SHADOWLIB ? MDM_SHADOWLIB.view() : ""); else if (r.n === "shadowlibSess") html = (window.MDM_SHADOWLIB ? MDM_SHADOWLIB.detail(r.id) : ""); else if (r.n === "talentCard") html = (window.MDM_TALENT_UI ? MDM_TALENT_UI.cardView() : ""); else if (r.n === "talentFile") html = (window.MDM_TALENT_UI ? MDM_TALENT_UI.fileView(r.id) : ""); else if (r.n === "tests") html = (window.MDM_TESTS_UI ? MDM_TESTS_UI.view() : ""); else if (r.n === "test") html = (window.MDM_TESTS_UI ? MDM_TESTS_UI.detail(r.id) : ""); else if (r.n === "plans") html = plansTab();
 else if (r.n === "session" && !r.id) html = sessionTab();
 else if (r.n === "progress") html = progressTab();
 else if (r.n === "sciencetab") html = scienceTab();
 else if (r.n === "facts") html = factsScreen();
 else if (r.n === "d50") html = d50Screen(r.d || 0);
 else if (r.n === "writtenlist") html = (window.MDM_WRITTEN_VIEW ? window.MDM_WRITTEN_VIEW() : "");
 else if (r.n === "d50quiz") html = d50QuizScreen(r.d || 0, r.ord || 0);
 else if (r.n === "curr") html = currScreen(r.mid || "");
 else if (r.n === "cal") html = calView(r.m || "");
 else if (r.n === "calday") html = calDayView(r.id);
 else if (r.n === "coverage") html = (window.MDM_PATH_UI ? MDM_PATH_UI.coverage() : todayPlan(0));
 else if (r.n === "path") html = (window.MDM_PATH_UI ? MDM_PATH_UI.stages() : todayPlan(0));
 else if (r.n === "log") html = (window.MDM_PATH_UI ? MDM_PATH_UI.log() : todayPlan(0));
 else if (r.n === "analysis") html = analysisView(r.d || 0, r.i || 0);
 else if (r.n === "ya") html = yaScreen();
 else if (r.n === "fpoints") html = fpScreen();
 else if (r.n === "guided") html = gaScreen();
 else if (r.n === "yadrill") html = yaDrillPickScreen(r);
 else if (r.n === "hist") html = histScreen(r);
 else if (r.n === "yaL") html = yaLesson(r.id);
 else if (r.n === "yaSheet") html = yaSheet();
 else if (r.n === "m2t") html = (window.MDM_M2T ? MDM_M2T.view() : "");
 else if (r.n === "m2tp") html = (window.MDM_M2T ? MDM_M2T.problemView(r.pid, r.m) : "");
 else if (r.n === "board") html = (window.MDM_BOARD ? MDM_BOARD.view() : "");
 else if (r.n === "boardimg") html = (window.__boardImgHTML || "");
 else if (r.n === "timeline") html = (window.MDM_TIMELINE ? MDM_TIMELINE.view() : "");
 else if (r.n === "encyc") html = (window.MDM_DBUI ? MDM_DBUI._view.encyc() : "");
 else if (r.n === "encycSec") html = (window.MDM_DBUI ? MDM_DBUI._view.sec(r) : "");
 else if (r.n === "encycItem") html = (window.MDM_DBUI ? MDM_DBUI._view.item(r) : "");
 else if (r.n === "matches") html = (window.MDM_DBUI ? MDM_DBUI._view.matches() : "");
 else if (r.n === "league") html = (window.MDM_DBUI ? MDM_DBUI._view.league(r) : "");
 else if (r.n === "match") html = (window.MDM_DBUI ? MDM_DBUI._view.match(r) : "");
 else if (r.n === "quizbank") html = (window.MDM_DBUI ? MDM_DBUI._view.bank() : "");
 else if (r.n === "quizplay") html = (window.MDM_DBUI ? MDM_DBUI._view.play(r) : "");
 else if (r.n === "sb") html = (window.MDM_DBUI ? MDM_DBUI._view.sb() : "");
 else if (r.n === "sbm") html = (window.MDM_DBUI ? MDM_DBUI._view.sbm(r) : "");
 else if (r.n === "sources") html = (window.MDM_DBUI ? MDM_DBUI._view.sources() : "");
 else if (r.n === "ages") html = agesView();
 else if (r.n === "agegroup") html = ageGroupView(r.id);
 else if (r.n === "topics") html = topicsView();
 else if (r.n === "topicpick") html = topicPickView(r.id);
 else if (r.n === "unitplan") html = unitPlanView(r.id, r.k);
 else if (r.n === "dayquiz") html = dayQuiz(r.d || 0, r.retry || 0);
 else if (r.n === "videos") html = videosList(); else if (r.n === "mlab") html = matchLab(r.id);
 else if (r.n === "video") html = videoView(r.id);
 else if (r.n === "yt") html = ytView(r.id);
 else if (r.n === "dayyt") html = dayYtView(r.id, r.d);
 else if (r.n === "noconn") html = noConnView();
 else if (r.n === "more") html = moreView();
 else if (r.n === "players") html = (window.MDM_PLAYERS ? MDM_PLAYERS.listView() : "");
 else if (r.n === "playeradd") html = (window.MDM_PLAYERS ? MDM_PLAYERS.addView() : "");
 else if (r.n === "player") html = (window.MDM_PLAYERS ? MDM_PLAYERS.profileView(r.id) : "");
 else if (r.n === "loadcalc") html = (window.MDM_GATE && !MDM_GATE.isOpen("loadcalc")) ? MDM_GATE.screen("loadcalc") : (window.MDM_LOADCALC ? MDM_LOADCALC.view() : ""); else if (r.n === "sheet") html = (window.MDM_GATE && !MDM_GATE.isOpen("sheet")) ? MDM_GATE.screen("sheet") : (window.MDM_SHEETCALC ? MDM_SHEETCALC.view() : ""); else if (r.n === "season") html = (window.MDM_GATE && !MDM_GATE.isOpen("season")) ? MDM_GATE.screen("season") : (window.MDM_SEASONPLAN ? MDM_SEASONPLAN.view() : ""); else if (r.n === "terms") html = (window.MDM_TERMSC ? MDM_TERMSC.view() : ""); else if (r.n === "mysessions") html = MIDMAR_SB.listView(); else if (r.n === "sbpick") html = (window.MIDMAR_SB ? MIDMAR_SB.pickView() : "");
 else if (r.n === "acwr") html = (window.MDM_ACWR ? MDM_ACWR.view() : "");
 else if (r.n === "seasonlong") html = (window.MDM_GATE && !MDM_GATE.isOpen("season")) ? MDM_GATE.screen("season") : (window.MDM_SEASONLONG ? MDM_SEASONLONG.view() : "");
 else if (r.n === "pro") html = (window.MDM_PRO ? MDM_PRO.view() : "");
 else if (r.n === "proReason") html = (window.MDM_PRO ? MDM_PRO.reasonView() : "");
 else if (r.n === "proReasonNew") html = (window.MDM_PRO ? MDM_PRO.reasonNew() : "");
 else if (r.n === "proReview") html = (window.MDM_PRO ? MDM_PRO.reviewView() : "");
 else if (r.n === "proParents") html = (window.MDM_PRO ? MDM_PRO.parentsList() : "");
 else if (r.n === "proParent") html = (window.MDM_PRO ? MDM_PRO.parentsOne(r.id) : "");
 else if (r.n === "mysession") html = MIDMAR_SB.editorView(r.id) + sessionNoteCard(r.id);
 else if (r.n === "curriculums") html = curriculums();
 else if (r.n === "curriculum") html = (window.MIDMAR_CURRICULA || []).length ? curriculumNew(r.id) : curriculumView(r.id);
 else if (r.n === "session") {
 var _hasSess = (window.MIDMAR_SESSIONS || []).some(function (x) { return x && x.id === r.id; });
 html = _hasSess ? sessionNew(r.id) : sessionView(r.id);
 }
 else if (r.n === "visual") html = visualView(r.id);
 else if (r.n === "clesson") html = clesson(r.id) + lessonExtras(r.id);
 else if (r.n === "csec") html = csec(r.id, r.i);
 else if (r.n === "libCenter") html = libCenter(r.id);
 else if (r.n === "drillband") html = drillBand(r.id);
 else if (r.n === "unbirth") html = unbirthView();
 else if (r.n === "clessband") html = clessBand(r.id, r.band);
 else if (r.n === "clessTheme") html = clessTheme(r.id, r.theme);
 else if (r.n === "cless") html = clessView(r.id);
 else if (r.n === "diag") html = diag();
 else if (r.n === "notfound") html = notFound(r.what);
 else html = home();
 } catch (err) {
 html = '<div class="statusline bad"><div>حصل خطأ في عرض الشاشة دي</div><div class="muted">' + (err && err.message ? err.message : "") + '</div></div>';
 }
 if (_gTabs[r.n] && window.MDM_C !== undefined) { try { html = globalSearch() + html; } catch (e) {} }
 var tStart = nowMs();
 window.__mdmNavAt = Date.now();
 try { console.log('NAVHTML ' + (r && r.n) + ' len=' + String(html || '').length); } catch (e) {}
 var app = document.getElementById("app"); app.innerHTML = html;
 try { xdTidyTabs(); } catch (e) {}
 try { mdmDashSoon(); } catch (e) {}
 try { bandBoot(); } catch (e) {}
 try { animBoot(); } catch (e) {}

 try { sciBoot(); } catch (e) {} try { if (window.MDM_BOOT) MDM_BOOT(r); } catch (e) {} app.className = "fade"; try { document.body.classList.toggle("home-mode", r.n === "home"); } catch (e) {}
 try { document.body.classList.toggle("relax", r.n === "sciLes" && relaxOn()); if (r.n !== "sciLes") document.body.classList.remove("navhide"); } catch (e) {}
 try { var _cv = state.homeV || localStorage.getItem("homeV") || "C3"; document.body.classList.toggle("vC", /^C/.test(_cv)); } catch (e) {}
 if (state._drillJump) { state._drillJump = false; var _df = document.getElementById("drillfirst"); if (_df) requestAnimationFrame(function () { _df.scrollIntoView({ block: "center" }); }); }
 try { readSetup(r); } catch (e) {}
 PERF.render = Math.round(nowMs());
 tabbar();
 try { console.log('PERF render ' + (r && r.n) + ' ' + Math.round(nowMs() - tStart) + 'ms html=' + String(html || '').length); } catch (e) {}
 if (r.n === "search" && r.q && r.q.trim()) {
 var sms = Math.round(nowMs() - tStart);
 PERF.lastSearch = sms;
 if (PERF.firstSearch === null) PERF.firstSearch = sms;
 }
 syncNative();
 if (PERF.open === null) {
 PERF.open = Math.round(nowMs());
 var setPaint = function () {
 if (PERF.paint !== null) return;
 PERF.paint = Math.round(nowMs());
 if (state.route && state.route.n === "diag") render();
 };
 if (window.requestAnimationFrame) {
 requestAnimationFrame(function () { requestAnimationFrame(setPaint); });
 }
 setTimeout(setPaint, 60);
 if (document.fonts && document.fonts.ready) {
 document.fonts.ready.then(function () {
 if (PERF.fonts === null) {
 PERF.fonts = Math.round(nowMs());
 if (state.route && state.route.n === "diag") render();
 }
 });
 }
 }
 }
 window.MDM = Object.assign(window.MDM || {}, {
 answerCQ: function (lid, qi, oi) {
 var EX = (window.MIDMAR_CENTER_QUIZ || { items: [] }).items || [], item = null, i;
 for (i = 0; i < EX.length; i++) if (EX[i].ref_id === lid) item = EX[i];
 if (!item) return;
 var q = (item.questions || [])[qi];
 if (!q) return;
 var box = document.getElementById('cqa' + qi);
 if (!box) return;
 var ok = oi === q.a;
 box.innerHTML = '<div style="line-height:1.95;padding:8px 10px;border-radius:12px;background:' + (ok ? 'rgba(224,118,47,.12)' : 'rgba(179,38,30,.08)') + ';color:' + (ok ? '#F07827' : '#b3261e') + '">' +
 (ok ? 'إجابة صح. ' : 'الإجابة الصح: ' + latLine(q.o[q.a]) + '. ') + latLine(whyShow(q)) + '</div>';
 },
 backLabel: backLabel,
 hideIntro: function () { state.intro = 1; ss("intro", 1); render(); },
 clearSearch: function () {
 var q = document.getElementById("q"); if (q) q.value = "";
 var el = document.getElementById("sres"); if (el) el.innerHTML = searchResults("");
 },
 liveSearch: function (v) {
 state.srCap = 30;
 state.hitCap = {};
 /* مش على شاشة البحث؟ انقلها بعد ما الكتابة تهدى — البحث الحي من الرئيسية */
 if (!state.route || state.route.n !== "search") {
  if (window.__mdmNav) clearTimeout(window.__mdmNav);
  if (String(v || "").trim()) window.__mdmNav = setTimeout(function () { try { MDM.search(v); } catch (e) {} }, 320);
  return;
 }
 /* الاستعلام اللي على الشاشة هو اللي بيتحسب: أي إعادة رسم بعد كده (زرار «شوف الباقي» مثلًا)
    لازم ترسم نفس الاستعلام، مش الاستعلام القديم اللي الرابط جاب منه الصفحة. */
 if (state.route && state.route.n === "search") state.route.q = v;
 if (window.__mdmST) clearTimeout(window.__mdmST);
 var box0 = document.getElementById("sres");
 if (box0 && (v || "").trim()) box0.innerHTML = '<div class="muted" style="padding:14px 2px">بندور…</div>';
 window.__mdmST = setTimeout(function () {
 var el = document.getElementById("sres");
 if (!el) return;
 var hh = "";
 try { hh = searchResults(v); } catch (e) { if (window.console) console.warn("[search]", e); }
 if (!hh || !String(hh).trim() || String(hh).indexOf('xd-item') < 0) hh = '<div style="min-height:46vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px">' +
 emptyBox("search", "مفيش نتايج", "مفيش تمارين مطابقة. جرّب اسم تمرين أو هدف أو خطوة، أو اسم درس أو مصطلح · بالعربي أو بالإنجليزي.") +
 '<button class="btn ghost" onclick="MDM.clearSearch()">شيل الفلتر</button></div>';
 el.innerHTML = hh;
 }, 180);
 },
 tab: function (n) { state.stack = []; state.route = { n: n }; render(); window.scrollTo(0, 0); },
 openCenterBlock: function (id, k) { go({ n: "center", id: id, kind: k }); },
 openCenter: function (id) { loadCenter(id).then(function () { go({ n: "center", id: id }); }); },
 openLesson: function (id) { go({ n: "lesson", id: id }); },
 openD50: function () { go({ n: "d50" }); },
 openCurr: function () { go({ n: "curr" }); },
 openCurrModule: function (id) { go({ n: "curr", mid: id }); },
 d50Quiz: function (d, ord) { go({ n: "d50quiz", d: +d || 0, ord: +ord || 0 }); },
 openD50Day: function (n) { go({ n: "d50", d: +n || 1 }); },
 openTests: function () { try { state.route = { n: "tests" }; render(); window.scrollTo(0, 0); } catch (e) {} },
 drillVoice: function (id) {
  try { var sl = drillVoiceSlug(id); if (sl && window.MDM_VOICE) MDM_VOICE.play('drill', sl, ''); } catch (e) {}
 },
 openPsych: function () { try { state.route = { n: "psych" }; render(); window.scrollTo(0, 0); } catch (e) {} },
 openShadowLib: function () { try { state.route = { n: "shadowlib" }; render(); window.scrollTo(0, 0); } catch (e) {} },
 openTalent: function () { try { state.route = { n: "talent" }; render(); window.scrollTo(0, 0); } catch (e) {} },
 d50YtPlay: function (j) {
   try {
     var i0 = (j === undefined || j === null || j === '') ? 0 : (+j || 0);
     var card = document.getElementById('d50yt' + i0) || document.getElementById('d50yt');
     var box = document.getElementById('d50ytBox' + i0) || document.getElementById('d50ytBox');
     if (!card || !box) return;
     var vid = card.getAttribute('data-vid') || '';
     if (!vid) return;
     box.innerHTML = '<iframe data-mdm-yt="1" src="https://www.youtube.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&playsinline=1&rel=0" style="position:absolute;top:0;left:0;right:0;bottom:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
   } catch (e) {}
 },
 openCard: function (id) { go({ n: "card", id: id }); },
 ageFilter: function (a) { state.ageF = a ? Number(a) : null; render(); },
 openLibrary: function () { go({ n: "library" }); },
 openFacts: function () { state.factDay = 0; go({ n: "facts" }); },
 openFactsDay: function (day) { state.factDay = +day || 0; go({ n: "facts" }); },
 srMore: function () { state.srCap = (state.srCap || 30) + 30; render(); },
 /* زر «شوف الـN» تحت نتائج البحث: أول ضغطة بتفتح ٥٠ (أو الكل لو أقل)، وبعدها ٥٠ كل ضغطة */
 hitMore: function (key) {
  var q = window.__mdmLastQ || "";
  var g = (hitsFull(q) || []).filter(function (x) { return x.key === key; })[0];
  var count = g ? g.count : 0;
  var c = state.hitCap || (state.hitCap = {});
  /* ضغطة واحدة = كل صفوف القسم، عشان الرقم اللي على الزر يساوي الصفوف اللي بتظهر */
  c[key] = count;
  /* بنرسم صندوق النتايج بس، بالاستعلام اللي على الشاشة — إعادة رسم الصفحة كلها كانت بترجع
     استعلام أقدم (اللي في الرابط) فتمسح النتايج اللي المستخدم شايفها. */
  var box = document.getElementById("sres");
  var inp = document.getElementById("q");
  if (box && q) {
   if (inp && inp.value !== q) inp.value = q;
   box.innerHTML = searchResults(q);
   return;
  }
  render();
 },
 openSci: function () { go({ n: "sci" }); },
 openSciSec: function (id) { go({ n: "sciSec", id: id }); },
 openSciLes: function (sid, lid) { go({ n: "sciLes", id: sid, lid: lid }); },
 openSciQuiz: function (sid, lid) { go({ n: "sciQuiz", id: sid, lid: lid }); },
 relaxToggle: relaxToggle,
 exportLessonPdf: exportLessonPdf,
 termLessons: function (ar) { state.route = { n: "termlessons", ar: ar }; render(); },
 d50Mark: function (dayNo, ord, on) { d50MarkDone(dayNo, ord, !!on); },
 d50MarkMany: function (dayNo, ords, on) { (ords || []).forEach(function (o) { setDoneK("day", dayNo, o, on); }); render(); },
 /* خلصت درس النهاردة؟ بند «درس اليوم» كله يتعلّم تم (الدرس + المصطلحات + التطبيق) — نفس تجميعة العدّاد */
 markDayDoneForLesson: function (id) {
   try {
     var no = planDayNo(0);
     var d = (d50Doc().days || []).filter(function (x) { return +x.day === +no; })[0];
     if (!d) return 0;
     var bs = d.blocks || [];
     function pick(t) { for (var i = 0; i < bs.length; i++) if (String(bs[i].type || '') === t) return bs[i]; return null; }
     var les = pick('الدرس الرئيسي');
     if (les && String(les.lesson_id || '') === String(id)) {
      var _o1 = [les.order], _f1 = pick('تطبيق على الملعب'), _t1 = pick('مصطلحات');
      if (_f1) _o1.push(_f1.order);
      if (_t1) _o1.push(_t1.order);
      try { MDM.d50MarkMany(no, _o1, true); } catch (e) {}
      return 1;
     }
     /* درس مش من خطة اليوم: بنعلّم بند مطابق لو موجود، وإلا بنسجّل درس خلصته في سجل مستقل */
     var _m = null;
     for (var _bi = 0; _bi < bs.length; _bi++) { if (String(bs[_bi].lesson_id || '') === String(id)) { _m = bs[_bi]; break; } }
     if (_m) { try { MDM.d50MarkMany(no, [_m.order], true); } catch (e) {} return 1; }
     return 0;
   } catch (e) { return 0; }
 },
 openD50Field: function (dayNo, ord) { go({ n: "d50field", day: +dayNo, ord: +ord }); },
 cmpPick: function (sid, lid) { go({ n: "cmpPick", sid: sid, lid: lid }); },
 cmpShow: function (sid, a, b) { go({ n: "cmp", sid: sid, a: a, b: b }); },
 sciBand: function (b) {
   window.__sciBand = b || "";
   var st = window.__sciMore;
   if (st && st.sid) go({ n: "sciSec", id: st.sid });
   else if (window.MDM_REFRESH) window.MDM_REFRESH();
 },
 xdTab: function (p) {
  var ids = ["det", "exe", "err", "dev"], i, el;
  for (i = 0; i < ids.length; i++) { el = document.getElementById("xd-p-" + ids[i]); if (el) { if (ids[i] === p) el.removeAttribute("hidden"); else el.setAttribute("hidden", ""); } }
  ["xd-media", "xd-det"].forEach(function (k) { var q = document.getElementById(k); if (q) q.style.display = (p === "det" ? "" : "none"); });
  var tb = document.querySelectorAll(".xd-tab");
  for (i = 0; i < tb.length; i++) tb[i].classList.toggle("on", tb[i].getAttribute("data-p") === p);
  var st = document.querySelector(".xd-tabs"); if (st) { var y = st.offsetTop; window.scrollTo(0, y < 0 ? 0 : y); }
  try { mdmDashSoon(); } catch (e) {}
 },
 openExercise: function (id) { state.lastDrill = id; ss("lastDrill", id); go({ n: "exercise", id: id }); },
 att: function (id, d) {
  var dd = d === 'dec' ? -1 : (d === 'inc' ? 1 : (Number(d) || 0));
  var k = planDayKey(0) + '|' + id;
  var e = libDrill(id) || {};
  var base = Number((state.att || {})[k]);
  if (!(base > 0)) base = leadNum(e.players) || 0;
  var v = Math.max(0, Math.min(40, base + dd));
  state.att = state.att || {};
  state.att[k] = v;
  ss('att', state.att);
  render();
 },
 pitch: function () {
  state.pitch = !state.pitch;
  try { document.body.classList.toggle('pitchmode', !!state.pitch); } catch (e) {}
  render();
 },
 runIv: function (sec) {
  var n = Number(sec) || 0;
  if (RUN.iv) { RUN.iv = 0; RUN.ivLeft = 0; }
  else { RUN.iv = n > 0 ? n : 60; RUN.ivLeft = RUN.iv; }
  render();
 },
 runDrill: function (id) { RUN.id = ""; runClear(); RUN.on = false; go({ n: "run", id: id }); },
 runToggle: runToggle, runReset: runReset,
 openUnits: function () { go({ n: "units" }); },
 openWrittenList: function () { go({ n: "writtenlist" }); },
 openCenters: function () { go({ n: "centers" }); },
 openVideos: function () { go({ n: "videos" }); },
 openVideo: function (id) { go({ n: "video", id: id }); }, openMatchLab: function (id) { try { if (window.MDM_MATCH_ANALYSIS && MDM_MATCH_ANALYSIS.matchLab) MDM_MATCH_ANALYSIS.matchLab(id); } catch (e) { } go({ n: "mlab", id: id }); },
 openYt: function (id) { go({ n: "yt", id: id }); },
 quizPick: function (qi, oi) {
 var q = (window.__LQZ || [])[qi]; if (!q) return;
 var ok = (q.a === oi), o = q.o || [], k;
 for (k = 0; k < o.length; k++) {
 var b = document.getElementById("lqo" + qi + "_" + k);
 if (!b) continue;
 b.disabled = true;
 b.classList.remove('pick', 'good', 'bad', 'dim');
 /* الصح برتقالي، اختياره الغلط أحمر، والباقي باهت. مفيش أخضر. */
 if (k === q.a) b.classList.add('good');
 else if (k === oi && !ok) b.classList.add('bad');
 else b.classList.add('dim');
 }
 var r = document.getElementById("lqr" + qi);
 if (r) r.innerHTML = '<div class="muted qz" style="margin-top:10px;line-height:2">' +
 (ok ? "إجابة صح. " : (String(txt(o[q.a]) || '').trim() ? ("الإجابة الصح: " + txt(o[q.a]) + ". ") : '')) + txt(whyShow(q)) + '</div>';
 },
 quizCheck: function (qi, kind) {
 var q = (window.__LQZ || [])[qi]; if (!q) return;
 var el = document.getElementById("lqi" + qi);
 var v = el ? el.value : "";
 var want = q.a, acc = Array.isArray(q.accept) ? q.accept : [], nv = arNormQ(v), nw = arNormQ(want);
 var ok = !!nv && (nv === nw || acc.some(function (x) { return arNormQ(x) === nv; }) || (nw && nv.indexOf(nw) >= 0));
 var r = document.getElementById("lqr" + qi);
 if (!r) return;
 if (kind === "write") {
 r.innerHTML = '<div class="qz" style="margin-top:10px"><b>الإجابة النموذجية:</b> ' + txt(want) + '</div>' +
 '<div class="muted qz" style="margin-top:6px;line-height:2">' + txt(whyShow(q)) + '</div>';
 } else {
 r.innerHTML = '<div class="muted qz" style="margin-top:10px;line-height:2">' +
 (ok ? "إجابة صح. " : (String(txt(want) || '').trim() ? ("الإجابة الصح: " + txt(want) + ". ") : '')) + txt(whyShow(q)) + '</div>';
 }
 },
 playYt: function (id) { go({ n: "yt", id: id }); },
 openCless: function (id) { go({ n: "cless", id: id }); },
 openCoverage: function () { go({ n: "coverage" }); },
 openStages: function () { go({ n: "path" }); },
 openLog: function () { go({ n: "log" }); },
 pathMark: function (dno, key) { var v = window.MDM_PATH.stateOf(dno, key); window.MDM_PATH.mark(dno, key, v === 2 ? 0 : 2); render(); },
 pathDefer: function (dno, key) { var v = window.MDM_PATH.stateOf(dno, key); window.MDM_PATH.mark(dno, key, v === 1 ? 0 : 1); render(); },
 startDay: function (dno) {
  var P = window.MDM_PATH, d = P.days()[(dno || P.todayNo()) - 1];
  if (!d) return;
  var items = P.itemsOf(d), pick = null;
  for (var i = 0; i < items.length; i++) { if (P.stateOf(d.no, items[i].key) !== 2) { pick = items[i]; break; } }
  if (!pick) { toast("اليوم ده كامل، كل بنوده متعلّمة"); return; }
  window.MDM_PATH_UI.startItem(d.no, pick.key);
 },
 nextDay: function (dno) {
  var P = window.MDM_PATH, tot = P.days().length, nx = Math.min(tot, (dno || P.todayNo()) + 1);
  MDM.openToday(nx);
 },
 openMySessions: function () { go({ n: "mysessions" }); },
 saveSessionNote: function (sid) {
  var el = document.getElementById('snote'); if (!el) return;
  try { localStorage.setItem('mdm_snote_' + String(sid || ''), String(el.value || '')); } catch (e) {}
  el.blur();
  var b = el.parentNode && el.parentNode.querySelector('.btn');
  if (b) { b.textContent = 'اتحفظت'; setTimeout(function () { b.textContent = 'حفظ الملاحظة'; }, 1600); }
 },
 bandDone: function (key) {
  var k = "band:" + bandStageId() + ":" + key;
  try { state.doneL = state.doneL || {}; if (state.doneL[k]) delete state.doneL[k]; else state.doneL[k] = 1; } catch (e) { console.warn("bandDone: " + (e && e.message)); }
  try { ss("doneL", state.doneL); } catch (e) { console.warn("bandDone save: " + (e && e.message)); }
  render();
 },
 stageChip: function () { state.welcome = true; render(); window.scrollTo(0, 0); },
 pickStage: function (max, name) {
 var _pk = null; for (var _pi = 0; _pi < STAGE_NAMES.length; _pi++) { if (STAGE_NAMES[_pi].hi === max) { _pk = STAGE_NAMES[_pi]; break; } }
 state.stage = { max: max, name: name, id: (_pk ? _pk.id : "") }; ss("stage", state.stage);
 state.welcome = false; ss("welcomed", true);
 if (state.needProfile) { state.needProfile = false; state.route = { n: "profile" }; }
 render(); window.scrollTo(0, 0);
 },
 setHomeV: function (v) { state.homeV = (/^(B|C|C1|C2|C3)$/.test(v) ? v : "C3"); try { localStorage.setItem("homeV", state.homeV); } catch (e) {} try { applyTheme(); } catch (e) {} render(); window.scrollTo(0, 0); },
 sbOpen: function (id) { go({ n: "mysession", id: id }); },
 sbNewAsk: function () { try { localStorage.setItem("mdm_sbNewAsk", "true"); } catch (e) {} go({ n: "mysessions" }); },
 sbNewYes: function () { try { localStorage.removeItem("mdm_sbNewAsk"); } catch (e) {} go({ n: "proReasonNew" }); },
 sbNewNo: function () { try { localStorage.removeItem("mdm_sbNewAsk"); } catch (e) {} go({ n: "mysessions" }); },
 sbPick: function () { try { localStorage.setItem("mdm_sbPick", "[]"); } catch (e) {} go({ n: "sbpick" }); },
 sbPickQ: function (v) { try { localStorage.setItem("mdm_sbPickQ", JSON.stringify(String(v || ""))); } catch (e) {} },
 sbPickScope: function (sc) {
  try { localStorage.setItem("mdm_sbPickScope", JSON.stringify(String(sc || "mine"))); } catch (e) {}
  state.route = { n: "sbpick" }; render();
 },
 sbPickT: function (el) {
 var id = el && el.getAttribute ? el.getAttribute("data-id") : "";
 if (!id) return;
 var a = MIDMAR_SB.pickToggle(id), on = a.indexOf(id) >= 0;
 var box = el.querySelector(".sbp-box");
 el.style.background = on ? "rgba(240,120,39,.10)" : "";
 if (box) { box.style.border = "1.5px solid " + (on ? "#F07827" : "#6F665C"); box.className = "sbp-box" + (on ? " on" : ""); box.style.background = on ? "#F07827" : "transparent"; box.innerHTML = on ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A1000" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l4.5 4.5L19.5 6.5"/></svg>' : ''; }
 var c = document.getElementById("sbp-count"); if (c) c.textContent = MIDMAR_SB.pickBarText();
  var sm = document.getElementById("sbp-sum"); if (sm) sm.textContent = MIDMAR_SB.pickSumText();
 },
 sbPickAdd: function () {
 var a = MIDMAR_SB.pickSel(); if (!a.length) { toast("اختار تمرين واحد على الأقل"); return; }
 var s = MIDMAR_SB.ensureActive();
 MIDMAR_SB.addMany(a);
 try { localStorage.setItem("mdm_sbPick", "[]"); } catch (e) {}
 go({ n: "mysession", id: s.id });
 },
 sbAdd: function (id) { MIDMAR_SB.add(id); render(); },
 sbMove: function (sid, i, dir) {
 MIDMAR_SB.mutate(sid, function (s) {
 var it = s.items || [], j = i + dir;
 if (j < 0 || j >= it.length) return;
 var t = it[i]; it[i] = it[j]; it[j] = t;
 });
 render();
 },
 sbDone: function (sid) {
   var el = document.getElementById('sb-actual');
   var d = document.getElementById('sb-done-d'), m = document.getElementById('sb-done-m'), y = document.getElementById('sb-done-y');
   var iso = '';
   if (d && m && y) {
     /* أرقام عربية أو لاتينية، وبادّة لرقمين في اليوم والشهر */
     var num = function (v, w) {
       var t = String(v == null ? '' : v).replace(/[٠-٩]/g, function (c) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)); }).replace(/[^0-9]/g, '');
       if (!t) return '';
       return t.length > w ? t.slice(0, w) : t.padStart(w, '0');
     };
     var dd = num(d.value, 2), mm = num(m.value, 2), yy = num(y.value, 4);
     var okD = dd && +dd >= 1 && +dd <= 31, okM = mm && +mm >= 1 && +mm <= 12, okY = yy && +yy >= 1900 && +yy <= 2200;
     if (!okD || !okM || !okY) {
       toast('التاريخ مش صحيح، راجع اليوم والشهر والسنة');
       return;
     }
     iso = yy + '-' + mm + '-' + dd;
     /* تاريخ مش موجود فعلًا (٣١ فبراير مثلًا) — مرفوض بدل ما يتخزن غلط */
     var chk = new Date(iso + 'T00:00:00');
     if (isNaN(chk.getTime()) || chk.getFullYear() !== +yy || (chk.getMonth() + 1) !== +mm || chk.getDate() !== +dd) {
       toast('اليوم مش موجود في هذا الشهر، راجع التاريخ');
       return;
     }
   }
   MIDMAR_SB.markDone(sid, el ? el.value : '', iso); render();
 },
 sbUndone: function (sid) { MIDMAR_SB.unmarkDone(sid); render(); },
 sbDel: function (sid, i) { MIDMAR_SB.mutate(sid, function (s) { (s.items || []).splice(i, 1); }); render(); },
 sbTarget: function (sid, v) { MIDMAR_SB.mutate(sid, function (s) { s.target = Math.max(10, Math.min(240, parseInt(enNum(v), 10) || 60)); }); render(); },
 sbDelAsk: function (el, sid, i) {
 if (!el) return;
 if (el.getAttribute('data-armed') === '1') { MIDMAR_SB.mutate(sid, function (s) { (s.items || []).splice(i, 1); }); render(); return; }
 el.setAttribute('data-armed', '1');
 el.textContent = 'متأكد؟ امسح';
 el.style.background = '#D9503F';
 el.style.color = '#1A1000';
 el.style.borderColor = '#D9503F';
 setTimeout(function () { try { if (el.getAttribute('data-armed') === '1') { el.removeAttribute('data-armed'); el.textContent = 'حذف'; el.style.background = ''; el.style.color = ''; el.style.borderColor = ''; } } catch (e) {} }, 4000);
 },
 sbMin: function (sid, i, v) { MIDMAR_SB.mutate(sid, function (s) { var it = (s.items || [])[i]; if (it) it.m = Math.max(1, Math.min(180, parseInt(enNum(v), 10) || 10)); }); render(); },
 sbNote: function (sid, i, v) { MIDMAR_SB.mutate(sid, function (s) { var it = (s.items || [])[i]; if (it) it.n = String(v || ""); }); },
 sbRest: function (sid, v) { MIDMAR_SB.mutate(sid, function (s) { s.rest = Math.max(0, Math.min(30, parseInt(enNum(v), 10) || 0)); }); render(); },
 sbRename: function (sid) {
 var s = MIDMAR_SB.byId(sid); if (!s) return;
 var v = window.prompt("اسم الحصة", s.name || "");
 if (v && v.trim()) { MIDMAR_SB.mutate(sid, function (x) { x.name = v.trim(); }); render(); }
 },
 sbDeleteSession: function (sid) {
 if (!window.confirm("تمسح الحصة؟")) return;
 var a = MIDMAR_SB.all().filter(function (x) { return x.id !== sid; });
 try { localStorage.setItem("mdm_sessions", JSON.stringify(a)); } catch (e) {}
 go({ n: "mysessions" });
 },
 sbPrint: function (sid) { MIDMAR_SB.print(sid); },
 openTeamReport: function () { if (window.MDM_TEAM_REPORT) window.MDM_TEAM_REPORT.open(); else console.warn('team-report module missing'); },
 sbCopy: function (sid) {
  var s = MIDMAR_SB.copySession(sid);
  if (!s) { toast("الحصة مش موجودة"); return; }
  toast("اتعملت نسخة: " + s.name);
  go({ n: "mysessions", id: s.id });
 },
 sbCopyLastWeek: function () {
  var src = MIDMAR_SB.lastWeekSession();
  if (!src) { toast("مفيش حصة من الأسبوع اللي فات"); return; }
  var s = MIDMAR_SB.copySession(src.id);
  if (!s) { toast("مش قدرت أنسخ"); return; }
  toast("نسخة من حصة " + src.date);
  go({ n: "mysessions", id: s.id });
 },
 openCurriculums: function () { go({ n: "curriculums" }); },
 openCurriculum: function (id) { go({ n: "curriculum", id: id }); },
 openSession: function (id) { go({ n: "session", id: id }); },
 openToday: function (d) { go({ n: "today", d: d || 0 }); },
 openCal: function (m) { go({ n: "cal", m: m || "" }); },
 openCalDay: function (k) { go({ n: "calday", id: k }); },
 planToggle: planToggle,
 openAnalysis: function (d, i) { go({ n: "analysis", d: d || 0, i: i || 0 }); },
 openM2T: function (m) { if (window.MDM_M2T) MDM_M2T.setMatch(m || ""); go({ n: "m2t" }); },
 openSectionVideo: function (id) { if (window.MidmarNative && MidmarNative.openSectionVideo) MidmarNative.openSectionVideo(id); },
 openLessonVideo: function (id) { if (window.MidmarNative && MidmarNative.openLessonVideo) MidmarNative.openLessonVideo(id); },
 toast: function (m) { try { toast(String(m || "")); } catch (e) {} },
 openGuided: function () { gaDraft = gaDraft || { match: "", notes: {}, at: 0 }; go({ n: "guided" }); },
 gaNote: function (id, v) { gaSet(id, v); },
 gaMatch: function (v) { gaCurrent().match = String(v || ""); },
 gaSave: function () { var r = gaSaveNow(); if (r === "ok") { try { toast("اتحفظ التحليل على جهازك"); } catch (e) {} } },
 gaNew: function () { gaNew(); },
 gaOpen: function (k) { gaOpenKey(k); },
 gaDel: function (k) { gaDelKey(k); },
 openBoard: function () { go({ n: "board" }); },
 openTimeline: function () { go({ n: "timeline" }); },
 openAges: function () { go({ n: "ages" }); },
 openAgeGroup: function (k) { go({ n: "agegroup", id: k }); },
 openUnbirth: function () { go({ n: "unbirth" }); },
 openTopics: function () { go({ n: "topics" }); },
 openTopicPick: function (t) { go({ n: "topicpick", id: t }); },
 openTopicUnit: function (t, k) { go({ n: "unitplan", id: t, k: k }); },
 setPitch: function (p) { state.pitch = p; render(); window.scrollTo(0, 0); },
 setYear: function (y) { state.year = (y && +y) || null; render(); window.scrollTo(0, 0); },
 openExt: function (u) { openExternal(u); },
 openYA: function () { go({ n: "ya" }); },
 openHist: function (v, id) { go({ n: "hist", v: v || "", id: id || "", dec: id || "", f: id || "" }); },
 openHistPlayers: function (q) { go({ n: "hist", v: "players", q: q || "" }); },
 histSearch: function () { var el = document.getElementById("hsQ"); MDM.openHistPlayers(el ? el.value : ""); },
 openYALesson: function (id) { go({ n: "yaL", id: id }); },
 openYASheet: function () { go({ n: "yaSheet" }); },
 yaYear: function (y) { yaSetYear(y); },
 yaField: function (k, v) { yaSetField(k, v); },
 openFocus24: function () { go({ n: "fpoints" }); },
 openYaDrill: function (k) { go({ n: "yadrill", k: k || "drill", q: "" }); },
 yaDrillQ: function (v, k) { var b = document.getElementById("yaDList"); if (b) b.innerHTML = yaDrillRows(v, k); },
 yaSetDrill: function (k, id) { var s2 = yaState(); s2.fields[k] = id; yaSave(s2); MDM.back(); },
 yaPickQ: function (el, k) { var q = String(el.getAttribute("data-q") || ""); var inp = document.getElementById("yaQ"); if (inp) inp.value = q; yaSetField(k || "question", q); toast("السؤال اتحط في الخانة"); },
 quizSubmit: quizSubmit,
 openLaws: function () { go({ n: "laws" }); },
 openLaw: function (id) { go({ n: "law", id: id }); },
 openQuiz: function (d, r) { go({ n: "dayquiz", d: d || 0, retry: r ? 1 : 0 }); },
 quizAgain: quizAgain,
 selfMark: selfMark,
 quizReset: quizReset,
 openDayQuiz: function (d) { go({ n: "dayquiz", d: d || 0 }); },
 openApp: function (id) { try { location.href = "apps/" + id + "/index.html"; } catch (e) {} },
 openVisual: function (id) { go({ n: "visual", id: id }); },
 rate: function (id, i, v) { var a = (state.selfEval[id] || []).slice(); a[i] = v; state.selfEval[id] = a; ss("selfEval", state.selfEval); var y = window.scrollY; render(); window.scrollTo(0, y); },
 finishDrill: function (id) { var nx = nextDrill(id); setDoneK("drill", id, null, true); render(); if (nx) go({ n: "drill", id: nx }); },
 openSec: function (id, i) { go({ n: "csec", id: id, i: i }); },
 openSecOrLesson: function (id, i) {
  var sl = secList(id), sec = sl[i];
  if (!sec) { try { toast('القسم ده مش متاح'); } catch (e) {} return; }
  var ls = secLessons(id, sec.name);
  if (ls && ls.length) { go({ n: "clesson", id: ls[0].id }); return; }
  go({ n: "csec", id: id, i: i });
 },
 finish: function (id) { var _fid = id || (state.route && state.route.id) || ""; try { state.quizPass[_fid] = state.quizPass[_fid] || Date.now(); } catch (e) {} finishLesson(_fid); },
 quizForce: function (id) { state.quizPass[id] = Date.now(); ss("quizPass", state.quizPass); finishLesson(id); },
 lqSubmit: function (id) {
  var pool = lessonQuizPool(id), ok = 0, out = "";
  pool.forEach(function (q, i) {
   var right = false, _ansTxt = "";
   function _n(x) {
     return String(x == null ? "" : x)
       .replace(/[٠-٩]/g, function (c) { return String("٠١٢٣٤٥٦٧٨٩".indexOf(c)); })
       .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
       .replace(/[أإآٱ]/g, "ا")
       .replace(/ى/g, "ي").replace(/ة/g, "ه")
       .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
       .replace(/[^0-9A-Za-z\u0621-\u064A\s]/g, " ")
       .replace(/\s+/g, " ").trim();
   }
   function _n2(x) { return _n(x).replace(/(^|\s)ال/g, "$1"); }
   if (q.kind === "fill") {
     var _f = document.getElementById("lqf" + i);
     var _got = _n(_f ? _f.value : ""), _want = _n(q.raw);
     right = !!_got && (_got === _want || _n2(_f ? _f.value : "") === _n2(q.raw));
     _ansTxt = String(q.raw == null ? "" : q.raw);
   } else {
     var el = document.querySelector('input[name="lq' + i + '"]:checked');
     var v = el ? Number(el.value) : -1;
     right = (v === q.a);
     _ansTxt = txt(q.o[q.a] || "");
   }
   if (right) ok++;
   out += "<p class='" + (right ? "okt" : "bad") + "'>" + cntNum(i + 1) + ": " + (right ? "صح" : "الصح: " + _ansTxt) + "</p>" +
    (!right && q.why ? "<div class='muted' style='font-size:13px;margin:-6px 0 10px'>" + txt(q.why) + "</div>" : "");
  });
  var pct = pool.length ? Math.round(ok * 100 / pool.length) : 0;
  var pass = pct >= 60;
  if (pass) { state.quizPass[id] = Date.now(); ss("quizPass", state.quizPass); }
  var box = document.getElementById("lqres");
  if (box) box.innerHTML = "<div class='card' style='margin-top:12px'><div class='ttl'>" + cntNum(ok) + " من " + cntNum(pool.length) + " · " + pctNum(pct) + "</div>" + out +
   (pass ? "<button class='btn' style='margin-top:10px;width:100%' onclick=\"MDM.finish('" + id + "')\">علّم الدرس خلصت</button>"
         : "<div class='muted' style='margin-top:8px;line-height:1.9'>محتاج ٦٠٪ على الأقل. راجع الدرس تاني وبعدها جرّب الاختبار.</div><button class='btn ghost' style='margin-top:10px;width:100%' onclick=\"MDM.openLesson('" + id + "')\">رجّعني للدرس</button>") + "</div>";
  return pass;
 },
 openCLesson: function (id) {
  var _lid = String(id || '');
  var _inLib = (LIB.lessonIndex || []).some(function (x) { return x && x.id === _lid; });
  if (!_inLib) { var _f = sciFindId(_lid); if (_f) { go({ n: "sciLes", id: _f.sid, lid: _f.lid }); return; } }
  go({ n: "clesson", id: _lid });
 },
 openLibCenter: function (id) { go({ n: "libCenter", id: id }); },
 openDrillBand: function (id) { state.drillQ = ""; state.drillPart = "all"; state._drillJump = true; go({ n: "drillband", id: id }); },
 drillDone: function (id) { setDoneK("drill", id, null, !isDoneK("drill", id)); render(); },
 drillQ: function (v) { state.drillQ = v; state._drillJump = false; render(); var el = document.getElementById("drillq"); if (el) { el.focus(); el.setSelectionRange(v.length, v.length); } },
 drillF: function (p) { state.drillPart = p; state._drillJump = false; render(); },
 openCLessBand: function (cid, band) { go({ n: "clessband", id: cid, band: band }); },
 openCTheme: function (cid, th) { go({ n: "clessTheme", id: cid, theme: th }); },
 openCLess: function (id) { go({ n: "cless", id: id }); },
 unitsQ: function (v) { state.unitsQ = v; render(); var el = document.getElementById("unitsq"); if (el) { el.focus(); el.setSelectionRange(v.length, v.length); } },
 unitsF: function (p) { state.unitsPhase = p; render(); },
 libFilter: function (id, f) { state.libFilter[id] = f; render(); },
 pickShape: function (uid, key) {
 var u = libSession(uid) || {};
 var cur = (state.sessionShape[uid] || []).slice();
 var i = cur.indexOf(key);
 if (i >= 0) cur.splice(i, 1); else cur.push(key);
 state.sessionShape[uid] = cur;
 render();
 },
 playInline: function (vid, src) {
 var box = document.getElementById("vinl_" + vid);
 if (!box) return;
 if (box.dataset.on === "1") { box.innerHTML = ""; box.dataset.on = "0"; return; }
 box.dataset.on = "1";
 box.innerHTML = "";
 var v = document.createElement("video");
 v.controls = true; v.playsInline = true; v.preload = "metadata"; v.src = src;
 v.style.cssText = "width:100%;border-radius:14px;background:#EADFC8;display:block;margin:6px 0";
 var meta = document.createElement("div");
 meta.className = "vmeta muted";
 meta.style.cssText = "margin:6px 0;line-height:1.8";
 meta.textContent = "المدة: بتتحدد بعد التشغيل";
 v.addEventListener("loadedmetadata", function () {
 var dur = isFinite(v.duration) ? fmtSecs(Math.round(v.duration)) : "—";
 var dim = (v.videoWidth && v.videoHeight) ? " · " + v.videoWidth + "×" + v.videoHeight : "";
 meta.textContent = "المدة: " + dur + dim + " · أوفلاين";
 });
 v.addEventListener("error", function () {
 box.innerHTML = '';   /* الفيديو مش متاح: الشاشة تفضل نضيفة بدل وعد مكسور */
 });
 box.appendChild(v);
 box.appendChild(meta);
 var more = document.createElement("button");
 more.className = "btn ghost";
 more.style.margin = "0 0 12px";
 more.textContent = "افتح الصفحة الكاملة";
 more.onclick = function () { MDM.openVideo(vid); };
 box.appendChild(more);
 },
 playVideo: function (boxId, file) {
 var el = document.getElementById(boxId);
 if (!el) return;
 if (el.getAttribute("data-on") === "1") { el.innerHTML = ""; el.setAttribute("data-on", "0"); return; }
 el.innerHTML = '<video controls autoplay playsinline preload="metadata" style="width:100%;border-radius:14px;margin:6px 0 12px;background:#000" src="' + file + '"></video>';
 el.setAttribute("data-on", "1");
 },
 // نقطة دخول للشاشة الأصلية: بتفتح أي شاشة جوه الويب بمسار واحد
 route: function (n, id) {
 state.stack = [];
 if (n === "center" && id) { loadCenter(id).then(function () { state.route = { n: "center", id: id }; render(); }); return; }
 if (n === "lesson" && id) { state.route = { n: "lesson", id: id }; render(); return; }
 if (n === "cless" && id) { state.route = { n: "cless", id: id }; state.stack = []; render(); return; }
 if (n === "card" && id) { state.route = { n: "card", id: id }; render(); return; }
 if (n === "exercise" && id) { state.route = { n: "exercise", id: id }; render(); return; }
 if (n === "session" && id) { state.route = { n: "session", id: id }; render(); return; }
 if (n === "visual" && id) { state.route = { n: "visual", id: id }; render(); return; }
 if (n === "libCenter" && id) { state.route = { n: "libCenter", id: id }; render(); return; }
 if (n === "search") { state.route = { n: "search", q: id || "" }; render(); return; }
 if (n === "curriculum" && id) { state.route = { n: "curriculum", id: id }; render(); return; }
 if (n === "sci" || n === "terms" || n === "season" || n === "acwr" || n === "seasonlong" || n === "loadcalc" || n === "sheet" || n === "more" || n === "library" || n === "units" || n === "curriculums" || n === "diag" || n === "settings" || n === "profile" || n === "favorites" || n === "home") {
 state.route = { n: n }; render(); return;
 }
 state.route = { n: "home" }; render();
 },
 openMastery: function () { go({ n: "mastery" }); },
 openDiag: function () { go({ n: "diag" }); },
 openAccount: function () { state.acctMsg = ""; go({ n: "account" }); },
 printDay: function (off) {
 var r = MDM_PRINTPLAN.printDay(off || 0);
 if (r === 'none') toast("الطباعة مش متاحة هنا");
 },
 printLesson: function (id) {
 var r = MDM_PRINTPLAN.printLesson(id);
 if (r === 'none') toast("الطباعة مش متاحة هنا");
 },
 offline: function () { go({ n: "offline" }); },
 offlinePlan: function () { var r = MDM_OFFLINE.download(); if (r === 'none') toast("التنزيل مش متاح هنا"); else toast("نزلت الملف"); },
 reminders: function () { go({ n: "reminders" }); },
 remAdd: function () { if (MDM_REMINDERS.addFromScreen()) { toast("اتضاف"); render(); } else toast("اكتب التنبيه والتاريخ"); },
 remDone: function (id) { MDM_REMINDERS.toggle(id); render(); },
 remDel: function (id) { MDM_REMINDERS.del(id); render(); },
 spec: function (id) {
 try { localStorage.setItem('mdm_spec', String(id)); } catch (e) {}
 if (window.MDM_PATH && MDM_PATH.reset) MDM_PATH.reset();
 render();
 var t = window.MDM_SP ? MDM_SP.trackOf(id) : null;
 toast(t ? ('تخصصك بقى ' + t.title_ar) : 'اتغير التخصص');
 },
 dayTarget: function (v) {
 var t = parseInt(v, 10) || 0;
 try { if (t > 0) localStorage.setItem('mdm_day_target', String(t)); } catch (e) {}
 if (window.MDM_PATH && MDM_PATH.reset) MDM_PATH.reset();
 render();
 toast(t > 0 ? ('الوقت اليومي بقى ' + cntNum(t) + ' ' + cntWord(t, 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة')) : 'رجعت للافتراضي');
 },
 mastery: function () { go({ n: "mastery" }); },
 masteryReview: function (id, ok) { MDM_MASTERY.reviewDone(id, ok); toast("اتسجلت المراجعة"); render(); },
 notes: function () { go({ n: "notes" }); },
 noteAdd: function () { if (MDM_NOTES.add()) { toast("اتحفظت"); render(); } else toast("اكتب الملاحظة الأول"); },
 noteDel: function (id) { MDM_NOTES.del(id); render(); },
 shadow: function () { MDM_SHADOW.keep(true); go({ n: "shadow" }); },
 shadowRun: function () { MDM_SHADOW.keep(true); go({ n: "shadowrun" }); },
 shadowPost: function () { MDM_SHADOW.keep(true); go({ n: "shadowpost" }); setTimeout(function () { MDM_SHADOW.fillPickers(); }, 60); },
 shadowStart: function () { MDM_SHADOW.startRun(); },
 shadowStopRun: function () { MDM_SHADOW.stopRun(); go({ n: "shadow" }); },
 shadowNext: function () { MDM_SHADOW.next(); },
 shadowPrev: function () { MDM_SHADOW.prev(); },
 shadowPick: function (which, nm) { MDM_SHADOW.pick(which, nm); },
 shadowSavePost: function () { if (MDM_SHADOW.savePostFromScreen()) toast("اتحفظت مع خطة النهارده"); else toast("اكتب أو اختار حاجة الأول"); },
 shadowExit: function () { MDM_SHADOW.stop(); MDM_SHADOW.keep(false); go({ n: "home" }); },
 shadowPlay: function () { var s = MDM_SHADOW.script(); if (!MDM_SHADOW.speak(s.text)) toast("الصوت العربي مش متاح على الجهاز"); },
 shadowStop: function () { MDM_SHADOW.stop(); },
 shadowRate: function (v) { MDM_SHADOW.setRate(v); render(); },
 spath: function () { go({ n: "spath" }); },
 spModule: function (id) { go({ n: "spmodule", id: id }); },
 spLesson: function (id) {
 var g = MDM_SP.gapLesson(id);
 if (g) { go({ n: "splesson", id: id }); return; }
 go({ n: "lesson", id: id });
 },
 spMark: function (id) { MDM_SP.mark(id); render(); },
 spWeeks: function () { go({ n: "spweeks" }); },
 spThread: function (id) { go({ n: "spthread", id: id }); },
 spBackMod: function (id) { var m = MDM_SP.moduleOf(id); if (m) { go({ n: "spmodule", id: m.id }); } else { go({ n: "spath" }); } },
 acctToggle: function () { state.acctSignup = !state.acctSignup; state.acctMsg = ""; render(); },
 acctVal: function (id) { var e = document.getElementById(id); return e ? String(e.value || "") : ""; },
 acctSay: function (m) { state.acctMsg = m || ""; render(); },
 acctPing: function () {
  var S = window.MIDMAR_SYNC;
  if (!S || !S.ping) { this.acctSay("المزامنة مش متاحة في النسخة دي."); return; }
  var self = this;
  self.acctSay("بجرّب الاتصال بالسيرفر...");
  S.ping().then(function (r) {
   if (r && r.ok) {
    self.acctSay("السيرفر بيرد في " + toAr(r.ms) + " مللي ثانية · المزامنة على السيرفر: " + (r.flag === true ? "مفتوحة" : (r.flag === false ? "مقفولة" : "مش متحددة")));
   } else {
    self.acctSay("مش قادر أوصل للسيرفر دلوقتي. جرّب تاني لما يكون في نت.");
   }
  }).catch(function () { self.acctSay("مش قادر أوصل للسيرفر دلوقتي. جرّب تاني لما يكون في نت."); });
 },
 acctSync: function () {
 var S = window.MIDMAR_SYNC; if (!S) return;
 toast("بزامن...");
 S.syncNow().then(function (r) { toast(r && r.error ? "المزامنة مش ناجحة دلوقتي، هنجرب لوحدها لما النت يرجع" : "تمت المزامنة"); render(); });
 },
 acctSignOut: function () { window.MIDMAR_SYNC.signOut(); state.acctMsg = ""; render(); toast("خرجت. شغلك على الجهاز زي ما هو"); },
 acctRecover: function () {
 var S = window.MIDMAR_SYNC, em = this.acctVal("acct_email").trim();
 if (!em) { this.acctSay("اكتب الإيميل الأول"); return; }
 S.requestRecovery(em).then(function () { state.acctMsg = "هيوصلك لينك على الإيميل، غيّر الباسورد من المتصفح وبعدها سجّل دخول هنا."; render(); }).catch(function (e) { state.acctMsg = S.errorText(e); render(); });
 },
 acctGo: function (isUp) {
 var S = window.MIDMAR_SYNC; if (!S) return;
 var em = this.acctVal("acct_email").trim(), pw = this.acctVal("acct_pass");
 if (!em || !pw) { this.acctSay("اكتب الإيميل والباسورد"); return; }
 this.acctSay("بنجرب...");
 var self = this;
 if (isUp) {
 S.signUp(em, pw).then(function (r) {
 if (r && r.signedIn) { S.markOwner(); return S.syncNow().then(function () { self.acctSay("الحساب اتعمل، وشغلك بيترفع دلوقتي."); }); }
 self.acctSay("الحساب اتعمل. سجّل دخول.");
 }).catch(function (e) { self.acctSay(S.errorText(e)); });
 return;
 }
 S.signIn(em, pw).then(function () {
 var own = S.claimLocalData();
 if (own === "other") { S.signOut(); self.acctSay("الجهاز ده عليه شغل حساب تاني. امسحه أو استخدم الحساب بتاعه."); return; }
 if (own === "unclaimed" && !window.confirm("الجهاز ده فيه شغل مش مربوط بحساب. أرفعه على الحساب ده؟")) { S.signOut(); self.acctSay("تمام، سجلت خروج."); return; }
 S.markOwner();
 return S.syncNow().then(function () { self.acctSay("داخل ومتزامن."); });
 }).catch(function (e) { self.acctSay(S.errorText(e)); });
 },
 bench: function () {
 var q = "الضغط", nq = norm(q);
 var t0 = nowMs();
 IDX.lessonIndex.filter(function (l) { return norm(l.title).indexOf(nq) >= 0; });
 PERF.bench = Math.round(nowMs() - t0);
 var t1 = nowMs(), N = 100;
 for (var i = 0; i < N; i++) IDX.lessonIndex.filter(function (l) { return norm(l.title).indexOf(nq) >= 0; });
 PERF.benchAvg = Math.round((nowMs() - t1) / N * 100) / 100;
 render();
 },
 back: function () { back(); },
 backToBand: function (cid) {
  var prev = state.stack.length ? state.stack[state.stack.length - 1] : null;
  if (prev && prev.n === "drillband") { back(); if (window.MDM_ENH_REFRESH) window.MDM_ENH_REFRESH(true); return; }
  if (cid) { MDM.openCenter(cid); return; }
  back();
 },
 search: function (q) { state.hitCap = {}; state.route = { n: "search", q: q }; render(); },
 fav: function (id) {
 var i = state.favs.indexOf(id);
 if (i >= 0) { state.favs.splice(i, 1); toast("اتشال من المفضلة"); } else { state.favs.push(id); toast("اتضاف للمفضلة"); }
 ss("favs", state.favs); render();
 },
 exportData: function () {
 var send = function (pl) {
  var json = backupJson(pl);
  if (window.MidmarNative && window.MidmarNative.exportData) { window.MidmarNative.exportData(json); return; }
  toast("التصدير بيشتغل جوه التطبيق بس");
 };
 if (window.MDM_PLAYERS && window.MDM_PLAYERS.dumpAll) {
  window.MDM_PLAYERS.dumpAll().then(send).catch(function () { send([]); });
 } else send([]);
 },
 importDataPick: function () {
 if (window.MidmarNative && window.MidmarNative.pickBackup) { window.MidmarNative.pickBackup(); return; }
 toast("الاستيراد بيشتغل جوه التطبيق بس");
 },
 importData: function (str) {
 var err = restoreJson(str);
 if (err) { toast(err); return; }
 var pl = [];
 try { var o = JSON.parse(str); pl = (o && o.players) || []; } catch (e) {}
 var fin = function () { toast("اترجعت النسخة"); setTimeout(function () { location.reload(); }, 700); };
 if (pl.length && window.MDM_PLAYERS && window.MDM_PLAYERS.restoreAll) {
  window.MDM_PLAYERS.restoreAll(pl).then(fin).catch(fin);
 } else fin();
 },
 /* الحقول التمانية: اسم العرض · الهدف التعليمي · التخصص · مستوى الخبرة · الوقت اليومي ·
    أيام الدراسة · الوقت المفضل · موضوعات سابقة. التخصص والوقت اليومي بيتحفظوا في أدواتهم. */
 /* بيقرا اللي مكتوب في الحقول الأول قبل أي إعادة رسم، عشان الكتابة ما تضيعش لما تضغط شيب */
 profRead: function () {
 var g = function (x) { var e = document.getElementById(x); return e ? e.value : null; };
 var p = state.profile = state.profile || {};
 var n = g("p_name"); if (n !== null) p.name = n;
 var go = g("p_goal"); if (go !== null) p.goal = go;
 var pr = g("p_prev"); if (pr !== null) p.previous = pr;
 return p;
 },
 profSet: function (k, v) {
 MDM.profRead();
 state.profile[k] = v;
 ss("profile", state.profile); render();
 },
 profDay: function (d) {
 MDM.profRead();
 var a = Array.isArray(state.profile.studyDays) ? state.profile.studyDays.slice() : [];
 var i = a.indexOf(d);
 if (i >= 0) a.splice(i, 1); else a.push(d);
 state.profile.studyDays = a;
 ss("profile", state.profile); render();
 },
 profileComplete: function () {
 var p = state.profile || {};
 return !!(p.name && p.goal && p.experience && (p.studyDays && p.studyDays.length) && p.prefTime);
 },
 saveProfile: function () {
 var g = function (x) { var e = document.getElementById(x); return e ? e.value : ""; };
 var p = state.profile || {};
 state.profile = { name: g("p_name"), goal: g("p_goal"), previous: g("p_prev"),
  experience: p.experience || "", studyDays: p.studyDays || [], prefTime: p.prefTime || "",
  age: p.age || "", team: p.team || "" };
 ss("profile", state.profile); render();
 },
 theme: function (t) { state.theme = t; ss("theme", t); applyTheme(); render(); },
 scale: function (i) { state.scale = [1, 1.12, 1.25][i]; ss("scale", state.scale); applyTheme(); render(); },
 clear: function () {
 if (window.MIDMAR_SYNC && MIDMAR_SYNC.isEnabled() && MIDMAR_SYNC.currentUser()) { toast("سجّل خروج الأول قبل المسح"); return; }
 var nS = 0, nD = 0;
 try { nS = (JSON.parse(localStorage.getItem("mdm_sessions") || "[]") || []).length; } catch (e) {}
 try { var pm = planDoneMap(); for (var k in pm) { if (pm[k] && pm[k].length) nD++; } } catch (e) {}
 var doIt = function (nP) {
  var msg = "هيتمسح كل حاجة محفوظة على الجهاز:\nالحصص (" + nS + ") · تقدّم الخطة (" + nD + " يوم) · سجل اللاعبين (" + nP + ")";
  if (!window.confirm(msg)) return;
  var ks = [];
  try { for (var i = 0; i < localStorage.length; i++) { var kk = localStorage.key(i); if (kk && kk.indexOf("mdm_") === 0) ks.push(kk); } } catch (e) {}
  ks.forEach(function (x) { try { localStorage.removeItem(x); } catch (e) {} });
  try { if (window.MDM_PLAYERS && window.MDM_PLAYERS.wipeAll) window.MDM_PLAYERS.wipeAll(); } catch (e) {}
  try { if (window.indexedDB) indexedDB.deleteDatabase("midmar_players"); } catch (e) {}
  state.favs = []; state.hist = []; state.profile = {}; state.stage = null;
  setTimeout(function () { location.reload(); }, 500);
 };
 if (window.MDM_PLAYERS && window.MDM_PLAYERS.count) { window.MDM_PLAYERS.count().then(doIt).catch(function () { doIt(0); }); } else doIt(0);
 }
 });
 /* زر الرجوع في الجهاز: بيرجع «1» لو الشاشة اتصرفت، و«0» معناها إحنا في الرئيسية فيقفل التطبيق.
     كان بيرجع «1» دايمًا، فالتطبيق ماكانش بيقفل من الرئيسية، وكان بيقفل من جوه الشاشات لو الجافا مالقاش الدالة. */
 window.__back = function () {
  try {
   if (!state.stack || !state.stack.length) return 0;
   back();
   return 1;
  } catch (e) { return 0; }
 };
 window.midmarBack = window.__back;
 function dec(s) { try { return decodeURIComponent(s || ""); } catch (e) { return s || ""; } }
 function parseHash() {
 var h = (location.hash || "").replace(/^#\/?/, "");
 if (!h) return;
 var parts = h.split("/");
 var n = parts[0], id = parts[1];
 var D = dec(id);
 if (n === "center" && id) {
 if (!centerById(id)) { state.route = { n: "notfound", what: "center", id: id }; render(); return; }
 loadCenter(id).then(function () { state.route = { n: "center", id: id }; render(); })
 .catch(function () { state.route = { n: "notfound", what: "center", id: id }; render(); });
 return;
 }
 if (n === "loadcalc") { state.route = { n: "loadcalc" }; render(); return; }
 if (n === "acwr") { state.route = { n: "acwr" }; render(); return; }
 if (n === "seasonlong") { state.route = { n: "seasonlong" }; render(); return; }
 
 if (n === "sheet") { state.route = { n: "sheet" }; render(); return; }
 if (n === "season") { state.route = { n: "season" }; render(); return; }
 if (n === "terms") { state.route = { n: "terms" }; render(); return; }
 if (n === "sci") { state.route = { n: "sci" }; render(); return; }
 if (n === "sciSec" && id) { state.route = { n: "sciSec", id: D }; render(); return; }
 if (n === "sciLes" && id && parts[2]) { state.route = { n: "sciLes", id: D, lid: parts[2] }; render(); return; }
 if (n === "lesson" && id) { state.route = { n: "lesson", id: D }; render(); return; }
 if (n === "card" && id) { state.route = { n: "card", id: D }; render(); return; }
 if (n === "search") { state.route = { n: "search", q: D }; render(); return; }
 if (n === "exercise" && id) { state.route = { n: "exercise", id: D }; render(); return; }
 if (n === "run" && id) { state.route = { n: "run", id: D }; render(); return; }
 if (n === "session" && id) { state.route = { n: "session", id: D }; render(); return; }
 if (n === "visual" && id) { state.route = { n: "visual", id: D }; render(); return; }
 if (n === "libcenter" && id) { state.route = { n: "libCenter", id: id }; render(); return; }
 if (n === "cless" && id) { state.route = { n: "cless", id: D }; render(); return; }
 if (n === "clessband" && id) { state.route = { n: "clessband", id: id, band: dec(parts[2] || "") }; render(); return; }
 if (n === "unbirth") { state.route = { n: "unbirth" }; render(); return; }
 if (n === "ages") { state.route = { n: "ages" }; render(); return; }
 if (n === "agegroup" && id) { state.route = { n: "agegroup", id: D }; render(); return; }
 if (n === "topics") { state.route = { n: "topics" }; render(); return; }
 if (n === "topicpick" && id) { state.route = { n: "topicpick", id: D }; render(); return; }
 if (n === "unitplan" && id && parts[2]) { state.route = { n: "unitplan", id: D, k: dec(parts[2]) }; render(); return; }

 if (n === "drillband" && id) { state.route = { n: "drillband", id: id }; render(); return; }
 if (n === "clesson" && id) { state.route = { n: "clesson", id: D }; render(); return; }
 if (n === "curriculum" && id) { state.route = { n: "curriculum", id: D }; render(); return; }
 if (n === "today") { state.route = { n: "today", d: parseInt(parts[1] || "0", 10) || 0 }; render(); return; }
 if (n === "cal") { state.route = { n: "cal", m: parts[1] || "" }; render(); return; }
 if (n === "calday" && id) { state.route = { n: "calday", id: id }; render(); return; }
 if (n === "analysis") { state.route = { n: "analysis", d: parseInt(parts[1] || "0", 10) || 0, i: parseInt(parts[2] || "0", 10) || 0 }; render(); return; }
 if (n === "dayquiz") { state.route = { n: "dayquiz", d: parseInt(parts[1] || "0", 10) || 0 }; render(); return; }
 if (n === "library" || n === "units" || n === "curriculums" || n === "diag" || n === "videos" || n === "plans") { state.route = { n: n }; render(); return; }
 if (n === "video" && id) { state.route = { n: "video", id: D }; render(); return; }
 if (n === "settings" || n === "profile" || n === "favorites") { state.route = { n: n }; render(); return; }
 if (n === "lesson") { state.route = { n: "notfound", what: "lesson", id: "" }; render(); return; }
 state.route = { n: "notfound", what: "route", id: n };
 render();
 }
 window.openExternal = function () {};
 PERF.beforeBoot = Math.round(nowMs());
 window.render = render; window.toast = toast; window.state = state; window.LIB = LIB;
 /* المكتبة بتوصل بعد أول رسم (سكربت مؤجل): نعيد بناء الفهرس ونرسم الشاشة الحالية تاني */
 window.MDM = window.MDM || {};
 window.MDM.reloadLib = function () {
   try {
     try { normalizeStagePhases(); } catch (e) {}
    LIB = buildLib(window.MIDMAR_LIBRARY_PACK || null);
     window.LIB = LIB;
     /* نفس تسلسل الإقلاع: الدروس السميكة والتعديلات بتتطبق على الفهرس الجديد كمان،
        وإلا الدروس اللي جاية من data/content-thick.js تختفي بعد التحميل المؤجل. */
     try { registerExtras(); } catch (e) {}
     try { applyThick(); } catch (e) {}
     try { applyFixes(); } catch (e) {}
     try { applySrcLinePatch(); } catch (e) {}
     try { applyEmptySrcPatch(); } catch (e) {}
     try { shuffleQuizOptions(); } catch (e) { console.warn("shuffleQuizOptions: " + (e && e.message)); }
     try {
       if (IDX) {
         var _libLes = (LIB.lessonIndex || []).map(function (l) {
           return { id: l.id, title: l.ar || l.title || l.name_ar || l.name || l.id, owner: l.center || "",
             centers: [l.center || ""], goal: (((window.MDM_LESSON_GOALS || {})[l.id]) || l.goal || ""), libLesson: true };
         });
         var _libDr = (LIB.drillIndex || []).map(function (d) {
           return { id: d.id, title: d.name_ar, owner: d.center, centers: [d.center], goal: d.goal, drill: true };
         });
         IDX.lessonIndex = _libLes.concat(_libDr);
       }
     } catch (e) {}
     try { if (window.MDM_LIB) window.MDM_LIB.state = state; } catch (e) {}
     render();
     return (LIB.lessonIndex || []).length;
   } catch (e) { return -1; }
 };
 boot(); render(); parseHash();
 /* كاش البحث بيتجهّز أول ما المستخدم يلمس خانة البحث — مش وقت الإقلاع.
    قبل كده كان بيتبني في الخمول بعد الرسم وبيجمّد الشاشة ثانيتين على الموبايل. */
 window.__mdmWarmSearch = (function () {
  var done = false;
  return function () {
   if (done) return;
   done = true;
   /* على مرحلتين: كل مرحلة في تاك منفصل عشان مايحصلش جمود واحد طويل */
   setTimeout(function () {
    try { if (!window.__mdmSearchCorpus && window.MDM_SEARCH) searchCorpus(); } catch (e) { }
    setTimeout(function () {
     try {
      if (!window.__mdmTermRows && window.MDM_SEARCH && window.MDM_SEARCH.groupTerms) window.__mdmTermRows = window.MDM_SEARCH.groupTerms(LIB.lessonIndex);
     } catch (e) { }
    }, 40);
   }, 0);
  };
 })();
 window.addEventListener("hashchange", function () { state.stack = []; parseHash(); });
})();

/* card-tap: أي كارت جواه لينك تمرين يبقى الكارت كله قابل للدوس — بشرطين:
   (١) الدوسة مش على عنصر تفاعلي جوه الكارت، (٢) مش الدوسة اللي لسه فتحت الشاشة (ghost click). */
/* احتياطي للدوس: لو الـWebView ما ولّدش click بعد اللمس، نفتح العنصر اللي عليه data-go بنفسه */
document.addEventListener('click', function () { window.__mdmClickAt = Date.now(); }, true);
var __pd = null, __scrAt = 0;
document.addEventListener('pointerdown', function (ev) { __pd = { x: ev.clientX, y: ev.clientY, t: Date.now() }; }, true);
window.addEventListener('scroll', function () { __scrAt = Date.now(); }, true);
document.addEventListener('pointerup', function (ev) {
 var t = ev.target;
 if (!t || !t.closest) return;
 var el = t.closest('[onclick],[data-go]');
 if (!el) return;
 var d0 = __pd; __pd = null;
 if (!d0 || Math.abs(ev.clientX - d0.x) > 10 || Math.abs(ev.clientY - d0.y) > 10 || Date.now() - d0.t > 600 || Date.now() - __scrAt < 200) return;
 var stamp = Date.now();
 setTimeout(function () {
  if ((window.__mdmClickAt || 0) >= stamp || __scrAt >= stamp - 200) return;
  var g = el.getAttribute('data-go');
  try {
   if (g === 'library') { MDM.openLibrary(); return; }
   el.click();
  } catch (e) {}
 }, 400);
}, true);

document.addEventListener('click', function (ev) {
 var t = ev.target;
 if (!t || !t.closest) return;
 if (Date.now() - (window.__mdmNavAt || 0) < 400) return;
 if (t.closest('[onclick],button,a,input,select,textarea,label')) return;
 var c = t.closest('.card');
 if (!c) return;
 var link = c.querySelector('[onclick*="openExercise"]');
 if (link) link.click();
});

/* ——— أدوات الدرس: صوت · مشاركة · تحميل PDF · فلتر المكتبة ——— */
(function () {
 var M = window.MDM; if (!M) return;
 function findL(id) { for (var i = 0; i < LIB.lessonIndex.length; i++) if (LIB.lessonIndex[i].id === id) return LIB.lessonIndex[i]; return null; }
 function plain(L) {
 var t = [L.ar || '', L.sum || ''];
 if (L.goals && L.goals.length) t.push('هتعرف إيه: ' + L.goals.join('، '));
 if (L.intro) t.push(L.intro);
 (L.body || []).forEach(function (b) { if (Object.prototype.toString.call(b) === '[object Array]') { if (b[0]) t.push(b[0] + ':'); t.push(b[1] || ''); } else t.push(b || ''); });
 if (L.use) t.push('تستخدمه إزاي: ' + L.use);
 if (L.field && L.field.length) t.push('تطبيق على الملعب: ' + L.field.join('، '));
 if (L.mistakes && L.mistakes.length) t.push('أخطاء شائعة: ' + L.mistakes.join('، '));
 return t.filter(function (x) { return x && String(x).trim(); }).join('\n\n');
 }
 M.libFilter = function (k) { state.libFilter = k; render(); };
 M.openTerms = function () { location.hash = "#/terms"; };
M.figZoom = function (k) { if (window.__mdmFigZoomOpen) window.__mdmFigZoomOpen(k); else console.warn('fig zoom: opener missing'); };
 /* مصطلحات الدرس نفسه: يفتح شاشة الدرس وينزل على قسم المصطلحات. مش الصفحة العامة. */
 M.openLesTerms = function (id) {
  var lid = String(id || '');
  if (!lid) return;
  M.openCLesson(lid);
  setTimeout(function () {
   try { var e = document.getElementById('lesTermsSec'); if (e && e.scrollIntoView) e.scrollIntoView({ block: 'start' }); } catch (x) {}
  }, 260);
 };
 M.openSeason = function () { location.hash = "#/season"; };
 M.openSheet = function () { location.hash = "#/sheet"; };
 M.openLoadCalc = function () { location.hash = "#/loadcalc"; };
 M.render = (typeof render === 'function') ? render : window.render;
 M.shareLesson = function (id) {
 var L = findL(id); if (!L) return;
 var body = L.ar + '\n\n' + plain(L) + '\n\n · من مِضمار';
 try { if (navigator.share) { navigator.share({ title: L.ar, text: body }).catch(function () {}); return; } } catch (e) {}
 try {
 var ta = document.createElement('textarea'); ta.value = body; ta.setAttribute('readonly', 'readonly');
 ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta);
 ta.select(); ta.setSelectionRange(0, body.length); document.execCommand('copy'); document.body.removeChild(ta);
 toast('اتنسخ · الصقه في أي مكان');
 } catch (e) {}
 };
 M.saveLesson = function (id) {
 var L = findL(id); if (!L) return;
 var ps = plain(L).split('\n\n').map(function (p) { return '<p>' + p.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>'; }).join('');
 var html = '<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><title>' + (L.ar || '') + '</title>' +
 '<style>body{font-family:serif;line-height:1.9;padding:24px}h1{font-size:22px}p{margin:0 0 10px}</style></head><body><h1>' + (L.ar || '') + '</h1>' + ps +
 '<hr><div style="font-size:14px;opacity:.6">مِضمار</div></body></html>';
 try {
 if (window.MidmarNative && window.MidmarNative.printHtml) { window.MidmarNative.printHtml(html, L.ar || 'درس'); toast('اختر «حفظ الملف»'); return; }
 var bl = new Blob([html], { type: 'text/html;charset=utf-8' });
 var a2 = document.createElement('a'); a2.href = URL.createObjectURL(bl); a2.download = (L.id || 'lesson') + '.html';
 document.body.appendChild(a2); a2.click(); document.body.removeChild(a2); toast('اتنزل الملف');
 } catch (e) {}
 };
})();


/* حماية: أي صورة مش موجودة تتشال بدل ما تظهر مكسورة */
document.addEventListener('error', function (e) { try { var t = e.target; if (t && t.tagName === 'IMG') { t.style.visibility = 'hidden'; t.setAttribute('data-missing', '1'); } } catch (x) {} }, true);
/* ===== وضع الشمس: تبديل سريع + حفظ + زرار في النص السفلي ===== */
(function () {
  var KEY = "mdm_sunMode";
  function isOn() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function setOn(v) {
    try { if (v) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) {}
    document.documentElement.classList.toggle("sun", !!v);
    try { var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", v ? "#FFFCF2" : "#0E0D0C"); } catch (e) {}
    paint();
  }
  function paint() {
    var b = document.getElementById("sunBtn"); if (!b) return;
    var on = document.documentElement.classList.contains("sun");
    b.setAttribute("aria-label", on ? "الوضع الغامق" : "وضع الشمس");
    b.innerHTML = '<span class="sunIco">' + (on ? "\u263D" : "\u2600") + '</span>' +
      '<span class="sunTxt">' + (on ? "غامق" : "شمس") + '</span>';
  }
  function mount() {
    if (!document.getElementById("sunBtn")) {
      var b = document.createElement("button");
      b.id = "sunBtn"; b.type = "button";
      b.onclick = function () { setOn(!document.documentElement.classList.contains("sun")); };
      /* zarr moved to settings */
    }
    document.documentElement.classList.toggle("sun", isOn());
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
  window.MDM = window.MDM || {};
  window.MDM.toggleSun = function () { setOn(!document.documentElement.classList.contains("sun")); };
 window.MDM.setDark = function () { setOn(false); };
 window.MDM.setLight = function () { setOn(true); };
window.MDM.sciAns = function (sid, lid, qi, oi) {
  var sec = (window.MDM_SCI || {})[sid], les = null;
  if (sec) (sec.modules || []).forEach(function (m) { (m.lessons || []).forEach(function (l) { if (l.id === lid) les = l; }); });
  if (!les) return;
  var q = (les.q || [])[qi];
  if (!q) return;
  var ok = oi === q.a;
  try { if (window.MDM_MASTERY) MDM_MASTERY.record(sid, ok ? 1 : 0, 1, lid, ((window.MDM_SCI || {})[sid] || {}).t || sid); } catch (e) {}
  (q.o || []).forEach(function (o, j) {
    var el = document.getElementById('sq_' + lid + '_' + qi + '_' + j);
    if (!el) return;
    var isRight = (j === q.a), isPicked = (j === oi);
    el.style.borderColor = isRight ? '#F07827' : (isPicked ? 'rgba(179,38,30,.55)' : 'rgba(255,255,255,.14)');
    el.style.background = isRight ? 'rgba(224,118,47,.10)' : (isPicked ? 'rgba(179,38,30,.06)' : 'transparent');
    var mark = isRight ? '\u2713' : (isPicked ? '\u2717' : '');
    el.style.direction = 'rtl';
    el.style.textAlign = 'right';
    el.innerHTML = '<span style="unicode-bidi:isolate">' + o + '</span>' + (mark ? '<span style="margin:0 6px;unicode-bidi:isolate">' + mark + '</span>' : '');
    if (isRight) el.style.color = '#F07827';
  });
  var box = document.getElementById('sqa_' + lid + '_' + qi);
  if (box) {
    var tx2 = ok ? "" : ((window.MDM && window.MDM.tafsirOf) ? window.MDM.tafsirOf(sid, lid, qi, oi) : "");
    var head = ok ? '<b style="color:#A34E0E">إجابة صح. </b>' : '<b style="color:#A34E0E">الإجابة الصح: </b>' + q.o[q.a] + '. ';
    if (tx2) head = '<b style="color:#A34E0E">ليه إجابتك غلط: </b>' + tx2 + '<br>' + head;
    box.innerHTML = '<div style="padding:11px 13px;border-radius:12px;background:#171717;border:1px solid #303030;color:#f6f2e9;line-height:1.9">' + head + escH(whyShow(q)) + '</div>';
  }
};
})();

window.MDM = window.MDM || {};
window.MDM.refTog = function (b) {
 var box = b.closest ? b.closest('.refrow') : null;
 var nt = box ? box.querySelector('.refnote') : null;
 if (!nt) return;
 nt.hidden = !nt.hidden;
 b.textContent = nt.hidden ? 'تفاصيل' : 'إخفاء';
};
window.MDM.refOpen = function (el) {
 var box = el.nextElementSibling;
 if (!box) return;
 box.hidden = !box.hidden;
 el.classList.toggle('open', !box.hidden);
};
window.MDM.refMore = function (b) {
 var card = b.parentNode, rows = card.querySelectorAll('.refhide');
 for (var i = 0; i < rows.length; i++) rows[i].hidden = false;
 b.style.display = 'none';
};

/* درس المكتبة من الحزمة نفسها: مصدر واحد للنص وللمصادر */
function libLessonRec(id) {
 var P = window.MIDMAR_LIBRARY_PACK || {}, C = P.centers || {};
 for (var k in C) {
  var ls = (C[k] || {}).lessons || [];
  for (var i = 0; i < ls.length; i++) if (ls[i] && ls[i].id === id) return ls[i];
 }
 return null;
}
function lessonRefsBlock(id) {
 function _escR(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
   return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
 }
 var R = window.MDM_LESSON_REFS || {}, arr = (R[id] || []).slice();
 /* مفيش مدخل في ملف المراجع؟ نكمّل من مصادر الدرس نفسه (src_list وبعدها srcLine)
    عشان «المراجع (٠)» ما تظهرش على درس عنده مصدر مكتوب فوق في الصفحة. */
 if (!arr.length) {
  var _rec = libLessonRec(id) || {};
  var _sl = _rec.src_list;
  if (_sl && _sl.length) {
   _sl.forEach(function (x) {
    var nm = String((x && (x.name || x.title)) || '').trim();
    var url = String((x && x.url) || '').trim();
    var note = String((x && (x.section || x.as_cited)) || '').trim();
    if (nm || url) arr.push({ ref: nm || url, url: url, note: note });
   });
  }
  var _line = String(_rec.srcLine || '').trim();
  if (!arr.length && _line) {
   _line.split(/\s+\+\s+|\n+/).forEach(function (part) {
    part = String(part || '').trim();
    if (!part) return;
    var mu = part.match(/https?:\/\/[^\s،)»"<]+/);
    var u2 = mu ? mu[0] : '';
    var txt2 = u2 ? part.replace(u2, '').replace(/[·—\-\s]+$/, '').trim() : part;
    arr.push({ ref: txt2 || u2, url: u2, note: '' });
   });
  }
 }
 var _ard = '٠١٢٣٤٥٦٧٨٩';
 var cnt = String(arr.length).replace(/[0-9]/g, function (c) { return _ard.charAt(+c); });
 var h = '<div class="refsLine" onclick="MDM.refOpen(this)" role="button" tabindex="0">' +
  '<span>المراجع' + (arr.length ? ' (' + _escR(cnt) + ')' : '') + '</span><span class="refCaret">›</span></div>' +
  '<div class="refsBox" hidden>';
 if (!arr.length) {
  return h + '<div class="reftitle">المرجع الأصلي مش موثق، ويحتاج توثيقًا</div></div>';
 }
 arr.forEach(function (r) {
  var dom = r.url ? String(r.url).replace(/^https?:\/\//, '').split('/')[0] : '';
  var _raw = String(r.ref || '');
  var _mm = _raw.match(/^(المرجع\s*[٠-٩0-9]+)\s*[،,·:—-]?\s*([\s\S]*)$/);
  var _no = _mm ? _mm[1] : '';
  var _body = _mm ? _mm[2] : _raw;
  /* المرجع بيتعرض بأرقامه اللاتينية زي المصدر الأصلي: التحويل العربي بيتلغي هنا بس */
  var _bodyLt = String(_body).replace(/[٠-٩]/g, function (d) { return String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)); })
    .replace(/\s*[،,]\s*[0-9]{1,3}\s*$/, '')
    .replace(/[،]/g, ',')
    .replace(/[,]\s*$/, '');
  var _ltr = '<span class="refltr" dir="ltr" style="direction:ltr;unicode-bidi:isolate;text-align:left;display:block">' + _escR(_bodyLt) + '</span>';
  h += '<div class="refrow">' +
   '<div class="reftitle">' + (_no ? '<span class="refno" style="display:block;font-weight:700;margin-bottom:2px">' + _escR(_no) + '</span>' : '') + _ltr + '</div>' +
   (dom ? '<div class="refdom">' + _escR(dom) + '</div>' : '') +
   '<div class="refacts">' +
   (r.url ? '<button class="refopen" onclick="MDM.openExt(' + JSON.stringify(String(r.url)).replace(/"/g, '&quot;') + ')">افتح المرجع</button>' : '') +
   (r.note ? '<button class="refdet" onclick="MDM.refTog(this)">تفاصيل</button>' : '') +
   '</div>' +
   (r.note ? '<div class="refnote" hidden>' + _escR(r.note) + '</div>' : '') +
   '</div>';
 });
 return h + '</div>';
}


/* بوابة التفريغ: نفس قاعدة الأدوات — الدروس الأول، وبعدها الأداة */
(function () {
  try {
    if (!window.MDM_DELOAD || !MDM_DELOAD.open) return;
    var _do = MDM_DELOAD.open;
    MDM_DELOAD.open = function (id) {
      try {
        if (window.MDM_GATE && !MDM_GATE.isOpen("deload")) {
          var el = document.getElementById("mdm-deload-root");
          if (!el) {
            el = document.createElement("div");
            el.id = "mdm-deload-root";
            el.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;background:#F4F1EA;z-index:9998;overflow:auto;padding:14px 16px 80px";
            document.body.appendChild(el);
          }
          el.style.display = "block";
          el.innerHTML = MDM_GATE.screen("deload");
          var _bk = el.querySelector(".back");
          if (_bk) _bk.onclick = function () { el.style.display = "none"; el.innerHTML = ""; };
          return;
        }
      } catch (e) { }
      return _do.call(MDM_DELOAD, id);
    };
  } catch (e) { }
})();

;(function () {
  function hasNum(t) { return /[0-9\u0660-\u0669]/.test(String(t || "")); }
  function esc(x) { return String(x == null ? "" : x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chipOf(L) {
    try {
      var line = String((L && (L.srcLine || L.src_line)) || "").trim();
      if (!line) return "";
      var url = "", name = "";
      var mu = line.match(/https?:\/\/\S+/);
      if (mu) url = mu[0].replace(/[).،]+$/, "");
      var m = line.match(/\u2014\s*([^\u00b7\u2014]+)/);
      if (m) name = m[1];
      if (!name) return "";
      name = name.replace(/^[\s،,]*(مصدر خارجي|المصدر)[،,]?\s*/, "").replace(/https?:\/\/\S+/g, "").trim();
      if (!name) return "";
      var yrAr = (line.match(/[٠-٩]{4}/) || [""])[0];
      var yrLat = (line.match(/\b(19|20)\d{2}\b/) || [""])[0];
      var yr = yrLat || (yrAr ? yrAr.replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); }) : "");
      var L2 = line;
      var seg = L2.replace(/^[\s\S]*?(?:مصدر خارجي|المصدر)[،,]\s*/, "");
      var words = "";
      var m1 = seg.match(/[^.]{3,80}?\.\s*([^.]{6,90})\./);
      if (m1) words = m1[1].trim();
      if (!words) { var dm = seg.match(/\u2014\s*([^\u2014+(]{4,70})/); if (dm) words = dm[1].trim(); }
      if (!words) words = seg.split(/\s+/).slice(0, 5).join(" ");
      words = words.split(/[:؛]/)[0];
      words = words.replace(/[٠-٩]{4}|\b(19|20)\d{2}\b/g, " ").replace(/\s+/g, " ").trim();
      words = words.split(/\s+/).filter(Boolean).slice(0, 4).join(" ");
      if (yr) words += " " + yr;
      words = words.replace(/[\s\u00b7,،]+$/, "");
      if (!words) return "";
      if (!url) { try { var R = (window.MDM_LESSON_REFS || {})[L.id]; if (R && R[0] && R[0].url) url = R[0].url; } catch (e) {} }
      var lat = /[A-Za-z]/.test(words);
      var inner = '<span' + (lat ? ' dir="ltr" style="unicode-bidi:isolate"' : '') + '>' + esc(words) + '</span>' + (url ? ' <span class="srcchipa" dir="ltr">↗</span>' : "");
      var ST = 'display:inline-block;margin:8px 0 0;padding:3px 11px;border:1px solid rgba(140,120,90,.55);border-radius:999px;font-size:12px;line-height:1.8;opacity:.9;text-decoration:none;color:inherit;white-space:nowrap;background:rgba(140,120,90,.07)';
      return url ? '<a class="srcchip" style="' + ST + '" href="' + esc(url) + '" target="_blank" rel="noopener">' + inner + '</a>'
                 : '<span class="srcchip" style="' + ST + '">' + inner + '</span>';
    } catch (e) { return ""; }
  }
  window.srcChipOf = chipOf;
  window.__mdmHasNum = hasNum;
})();

/* ================= الدروس المكتوبة: اختيار القسم ================= */
window.MDM_WRITTEN_VIEW = function () {
  var SEC = [["prin","المبادئ"],["phys","فسيولوجيا الرياضة"],["biomech","الميكانيكا الحيوية"],["injury","الإصابات والتأهيل"],["strength","القوة والتدريب"],["nutrition","التغذية"],["anatomy","التشريح"],["setpiece","الكرات الثابتة"],["build","بناء اللاعب"]];
  var h = '<button class="back" onclick="MDM.back()">رجوع</button><h1>الدروس المكتوبة</h1>';
  h += '<div class="muted" style="line-height:1.9;margin-bottom:10px">اختار القسم، وتلاقي دروسه المكتوبة كاملة بالنص والمصادر.</div>';
  h += SEC.map(function (s) {
    var n = 0;
    try { var all = (typeof sciAll === 'function') ? sciAll() : {}; var sec = all[s[0]] || {}; n = (sec.lessons || []).length; } catch (e) {}
    return '<div class="xd-item" onclick="MDM.openSciSec(\'' + s[0] + '\')"><div class="xd-it"><div class="xd-itt">' + s[1] + '</div>' +
      (n ? '<div class="xd-its">' + cntNum(n) + ' درس</div>' : '') + '</div><span class="xd-chev">‹</span></div>';
  }).join('');
  return h;
}; try {
  if (window.MIDMAR_MINDMAP && window.MIDMAR_MINDMAP.sectionHTML) {
   var _mm = window.MIDMAR_MINDMAP.sectionHTML(id);
   if (_mm) h += _mm;
  }
 } catch (e) { console.warn('mindmap: ' + id + ' ' + (e && e.message)); }
