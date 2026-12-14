/* مِضمار | حلّل ماتش — match-analysis.core.js
 * منطق خالص بدون DOM: الحسبة، القراءة، القرار، الفيديو، العداد، المخزن.
 * يعمل في المتصفح (window.MDM_MATCH_ANALYSIS_CORE) وفي Node (module.exports) للاختبارات.
 * المصدر: implementation.md (عقد البيانات) + match-analysis.json (المحتوى).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.MDM_MATCH_ANALYSIS_CORE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  var STORE_KEY = 'mdm_match_analysis_v1';
  var LEGACY_PREFIX = 'mdm_mlab_';
  var SCHEMA_VERSION = 1;

  /* ---------- أرقام ونصوص ---------- */

  function toAr(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[0-9]/g, function (d) { return AR_DIGITS[+d]; });
  }

  function toEn(value) {
    return String(value === null || value === undefined ? '' : value)
      .replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
  }

  function pad2(n) {
    n = Math.max(0, Math.floor(n));
    return (n < 10 ? '0' : '') + n;
  }

  // ثانية من بداية الشوط -> «١٢:١٧»
  function clockLabel(sec) {
    if (sec === null || sec === undefined || !isFinite(sec)) return '';
    sec = Math.max(0, Math.floor(sec));
    return toAr(pad2(Math.floor(sec / 60)) + ':' + pad2(sec % 60));
  }

  // دقيقة الماتش = بداية العرض المتفق عليها للشوط + ثانية الشوط
  function matchMinute(period, elapsedSec) {
    if (elapsedSec === null || elapsedSec === undefined) return null;
    var base = period && period.displayBaseSec ? Number(period.displayBaseSec) : 0;
    return Math.floor((base + Math.max(0, elapsedSec)) / 60);
  }

  function minuteText(period, elapsedSec) {
    var m = matchMinute(period, elapsedSec);
    return m === null ? '' : toAr(m);
  }

  function uuid() {
    try {
      if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
    } catch (e) {}
    var s = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
    return s;
  }

  function nowMs() { return Date.now(); }

  /* ---------- المخزن ---------- */

  function blankStore(contentVersion) {
    return {
      schemaVersion: SCHEMA_VERSION,
      contentVersion: contentVersion || '1.0.0',
      matches: [],
      events: [],
      observations: [],
      coverageByIndicator: [],
      videoSources: [],
      decisions: [],
      playerReports: []
    };
  }

  function normalizeStore(raw, contentVersion) {
    var s = raw;
    if (typeof raw === 'string') {
      try { s = JSON.parse(raw); } catch (e) { s = null; }
    }
    if (!s || typeof s !== 'object' || !Array.isArray(s.matches)) return blankStore(contentVersion);
    ['events', 'observations', 'coverageByIndicator', 'videoSources', 'decisions', 'playerReports'].forEach(function (k) {
      if (!Array.isArray(s[k])) s[k] = [];
    });
    if (!s.schemaVersion) s.schemaVersion = SCHEMA_VERSION;
    if (!s.contentVersion) s.contentVersion = contentVersion || '1.0.0';
    return s;
  }

  function parseStore(raw, contentVersion) { return normalizeStore(raw, contentVersion); }
  function serializeStore(store) { return JSON.stringify(store); }
  function legacyKey(id) { return LEGACY_PREFIX + String(id); }

  /* ---------- الماتش والفترات ---------- */

  function newMatch(input) {
    input = input || {};
    var t = nowMs();
    var periods = (input.periods || []).map(function (p, i) {
      return {
        id: p.id || uuid(),
        order: i + 1,
        name: p.name || ('الشوط ' + (i + 1)),
        scheduledSec: p.scheduledSec == null ? null : Number(p.scheduledSec),
        displayBaseSec: p.displayBaseSec == null ? null : Number(p.displayBaseSec),
        status: 'pending',
        timerSegments: []
      };
    });
    if (!periods.length) {
      periods = [{
        id: uuid(), order: 1, name: 'الشوط الأول', scheduledSec: null,
        displayBaseSec: 0, status: 'pending', timerSegments: []
      }];
    }
    return {
      id: input.id || uuid(),
      schemaVersion: SCHEMA_VERSION,
      contentVersion: input.contentVersion || '1.0.0',
      title: input.title || '',
      catalogMatchId: input.catalogMatchId || null,
      age: input.age == null ? null : input.age,
      pitchFormat: input.pitchFormat || null,
      focusIds: (input.focusIds || []).slice(0, 3),
      expectedRole: input.expectedRole || '',
      expectedNote: input.expectedNote || '',
      coveragePlan: input.coveragePlan || { mode: 'touchline', ranges: [] },
      periods: periods,
      status: 'draft',
      createdAt: t,
      updatedAt: t
    };
  }

  function periodElapsedSec(period, atMs) {
    if (!period || !Array.isArray(period.timerSegments)) return 0;
    var now = atMs == null ? nowMs() : atMs;
    var total = 0;
    period.timerSegments.forEach(function (seg) {
      var start = Number(seg.elapsedAtStartSec) || 0;
      var from = Number(seg.startedAtMs);
      var to = seg.endedAtMs == null ? now : Number(seg.endedAtMs);
      if (!isFinite(from)) return;
      total = start + Math.max(0, (to - from) / 1000);
    });
    return Math.floor(total);
  }

  function runningSegment(period) {
    if (!period || !Array.isArray(period.timerSegments)) return null;
    var seg = period.timerSegments[period.timerSegments.length - 1];
    return seg && seg.endedAtMs == null ? seg : null;
  }

  function startPeriod(period, atMs) {
    if (!period) return period;
    var now = atMs == null ? nowMs() : atMs;
    var open = runningSegment(period);
    if (open) return period; // شغال بالفعل
    period.status = 'running';
    period.timerSegments.push({ elapsedAtStartSec: periodElapsedSec(period, now), startedAtMs: now });
    return period;
  }

  function pausePeriod(period, atMs) {
    if (!period) return period;
    var now = atMs == null ? nowMs() : atMs;
    var open = runningSegment(period);
    if (!open) return period;
    if (now < Number(open.startedAtMs)) now = Number(open.startedAtMs); // ساعة الجهاز رجعت لورا
    open.endedAtMs = now;
    period.status = 'paused';
    return period;
  }

  function resumePeriod(period, atMs) {
    if (!period) return period;
    var now = atMs == null ? nowMs() : atMs;
    if (runningSegment(period)) return period;
    period.status = 'running';
    period.timerSegments.push({ elapsedAtStartSec: periodElapsedSec(period, now), startedAtMs: now });
    return period;
  }

  function closePeriod(period, atMs) {
    pausePeriod(period, atMs);
    if (period) period.status = 'closed';
    return period;
  }

  function currentPeriod(match, atMs) {
    if (!match || !match.periods || !match.periods.length) return null;
    var running = match.periods.filter(function (p) { return p.status === 'running'; })[0];
    if (running) return running;
    var open = match.periods.filter(function (p) { return p.status !== 'closed'; })[0];
    return open || match.periods[match.periods.length - 1];
  }

  function activePeriodId(match, atMs) {
    var p = currentPeriod(match, atMs);
    return p ? p.id : null;
  }

  /* ---------- الفترة المرصودة ---------- */

  function rangeFor(match, periodId) {
    var plan = match && match.coveragePlan;
    if (!plan || !Array.isArray(plan.ranges) || !plan.ranges.length) return null;
    var hit = plan.ranges.filter(function (r) { return r.periodId === periodId; });
    return hit.length ? hit[0] : null;
  }

  function isInCoverage(match, event, observation) {
    if (observation && observation.inRangeConfirmed === true) return true;
    if (!event) return false;
    var range = rangeFor(match, event.periodId);
    if (!range) return true; // مفيش فترة محددة = الماتش كله
    if (event.elapsedSec == null) return false;
    return event.elapsedSec >= range.fromSec && event.elapsedSec < range.toSec;
  }

  /* ---------- الأحداث ---------- */

  function makeEvent(input) {
    input = input || {};
    return {
      id: input.id || uuid(),
      matchId: input.matchId,
      type: input.type,
      periodId: input.periodId || null,
      elapsedSec: input.elapsedSec == null ? null : Math.max(0, Math.floor(input.elapsedSec)),
      clockNote: input.clockNote || null,
      capturedAtMs: input.capturedAtMs == null ? nowMs() : input.capturedAtMs,
      timerMode: input.timerMode || (input.elapsedSec == null ? 'manual' : 'live'),
      team: input.team || 'unknown',
      focusHintId: input.focusHintId || null,
      sequenceId: input.sequenceId || null,
      videoMark: input.videoMark || null,
      note: input.note || null,
      deletedAt: null
    };
  }

  function undoEvent(store, eventId, atMs) {
    var ev = null;
    (store.events || []).forEach(function (e) {
      if (e.id === eventId) ev = e;
    });
    if (!ev || ev.deletedAt) return { ok: false, reason: 'not_found' };
    ev.deletedAt = atMs == null ? nowMs() : atMs;
    (store.observations || []).forEach(function (o) {
      if (o.eventId === eventId) o.deletedAt = ev.deletedAt;
    });
    return { ok: true, eventId: eventId };
  }

  function liveEvents(store, matchId) {
    return (store.events || []).filter(function (e) { return e.matchId === matchId && !e.deletedAt; });
  }

  /* ---------- الحسبة ---------- */

  function compareObs(a, b) {
    var pa = a.periodOrder == null ? 0 : a.periodOrder;
    var pb = b.periodOrder == null ? 0 : b.periodOrder;
    if (pa !== pb) return pa - pb;
    var ea = a.elapsedSec == null ? Number.MAX_SAFE_INTEGER : a.elapsedSec;
    var eb = b.elapsedSec == null ? Number.MAX_SAFE_INTEGER : b.elapsedSec;
    if (ea !== eb) return ea - eb;
    var oa = a.observedOrder == null ? Number.MAX_SAFE_INTEGER : a.observedOrder;
    var ob = b.observedOrder == null ? Number.MAX_SAFE_INTEGER : b.observedOrder;
    return oa - ob;
  }

  // ملاحظات مؤشر واحد جوه الماتش، غير محذوفة، مع ترتيب الحسبة
  function indicatorObservations(store, match, indicatorId) {
    var events = {};
    (store.events || []).forEach(function (e) { events[e.id] = e; });
    var out = [];
    (store.observations || []).forEach(function (o) {
      if (o.indicatorId !== indicatorId || o.deletedAt) return;
      var ev = events[o.eventId];
      if (!ev || ev.deletedAt || ev.matchId !== match.id) return;
      if (!isInCoverage(match, ev, o)) return;
      var period = (match.periods || []).filter(function (p) { return p.id === ev.periodId; })[0];
      out.push({
        id: o.id,
        eventId: o.eventId,
        indicatorId: o.indicatorId,
        sequenceId: o.sequenceId || o.eventId,
        result: o.result,
        reason: o.reason || '',
        observedOrder: o.observedOrder,
        periodId: ev.periodId,
        periodOrder: period ? period.order : 0,
        elapsedSec: ev.elapsedSec,
        team: ev.team,
        videoMark: ev.videoMark || null,
        note: o.evidenceText || ev.note || '',
        scoreState: o.scoreState || 'unknown',
        relativeNumbers: o.relativeNumbers || 'unknown',
        role: o.role || '',
        playerId: o.playerId || null
      });
    });
    return out.sort(compareObs);
  }

  /**
   * scoreIndicator:
   *  - أول ٤ فرص صالحة بالترتيب فيها success/failure.
   *  - unknown/excluded ظاهرين للمراجعة لكن مش في الكسر.
   *  - تكرار (indicatorId, sequenceId) = حالة دمج، مش عينة زيادة.
   *  - grade = successes + 1 لما k = 4، وإلا null.
   */
  function scoreIndicator(observations, indicatorId, options) {
    options = options || {};
    var rows = (observations || []).filter(function (o) {
      return o.indicatorId === indicatorId && !o.deletedAt;
    });

    var bySeq = {};
    rows.forEach(function (o) {
      var key = o.sequenceId || o.id;
      if (!bySeq[key]) bySeq[key] = [];
      bySeq[key].push(o);
    });
    var mergedSequences = Object.keys(bySeq).filter(function (k) { return bySeq[k].length > 1; });

    var unknownCount = 0, excludedCount = 0;
    rows.forEach(function (o) {
      if (o.result === 'unknown') unknownCount++;
      else if (o.result === 'excluded') excludedCount++;
    });

    var usable = [];
    rows.forEach(function (o) {
      var key = o.sequenceId || o.id;
      if (mergedSequences.indexOf(key) >= 0) return; // ادمج الأول
      if (o.result !== 'success' && o.result !== 'failure') return;
      usable.push(o);
    });
    usable.sort(compareObs);

    var max = options.maxSample || 4;
    var sample = usable.slice(0, max);
    var successes = sample.filter(function (o) { return o.result === 'success'; }).length;
    var observed = sample.length;
    var grade = observed >= max ? successes + 1 : null;

    return {
      indicatorId: indicatorId,
      successes: successes,
      observed: observed,
      grade: grade,
      low: grade !== null && grade <= 2,
      unknownCount: unknownCount,
      excludedCount: excludedCount,
      mergedSequences: mergedSequences,
      mergeNeeded: mergedSequences.length > 0,
      ignoredAfterSample: Math.max(0, usable.length - max),
      sampleEventIds: sample.map(function (o) { return o.eventId; }),
      observations: rows
    };
  }

  function scoreMatch(store, match, indicatorIds) {
    var out = {};
    (indicatorIds || []).forEach(function (id) {
      out[id] = scoreIndicator(indicatorObservations(store, match, id), id);
    });
    return out;
  }

  function coverageState(store, matchId, indicatorId) {
    var hit = (store.coverageByIndicator || []).filter(function (c) {
      return c.matchId === matchId && c.indicatorId === indicatorId;
    })[0];
    return hit || { indicatorId: indicatorId, matchId: matchId, state: 'none', actualRanges: [], note: '' };
  }

  /* ---------- القراءة ---------- */

  function pickPriority(focusIds, primaryId, scores) {
    var ids = (focusIds || []).slice();
    for (var i = 0; i < ids.length; i++) {
      var s = scores[ids[i]];
      if (s && s.grade !== null && s.grade <= 2) return ids[i];
    }
    if (primaryId) {
      var p = scores[primaryId];
      if (p && p.grade !== null) return primaryId;
    }
    return null;
  }

  function readingKind(score, coverage, options) {
    options = options || {};
    if (!score || score.grade === null || score.grade === undefined) return 'insufficient';
    if (score.grade <= 2) {
      var reviewed = coverage && coverage.state === 'reviewed';
      var clips = options.evidenceClipCount || 0;
      if (reviewed && !options.ambiguousBeforeFourth && clips >= 2) return 'confirmed_low';
      return 'partial_low';
    }
    if (score.grade === 3) return 'mixed';
    return 'positive';
  }

  function fill(template, map) {
    return String(template || '').replace(/\{(\w+)\}/g, function (m, key) {
      return map[key] === undefined || map[key] === null ? m : map[key];
    });
  }

  function readingSentence(kind, content, indicatorTitle, successes, observed) {
    var R = content.reading || {};
    var text = '';
    if (kind === 'confirmed_low') text = fill(R.confirmed_low_ar, { indicator: indicatorTitle, successes: toAr(successes) });
    else if (kind === 'partial_low') text = fill(R.partial_low_ar, { indicator: indicatorTitle, successes: toAr(successes) });
    else if (kind === 'mixed') text = fill(R.mixed_ar, { indicator: indicatorTitle, successes: toAr(successes) });
    else if (kind === 'positive') text = fill(R.positive_ar, { indicator: indicatorTitle, successes: toAr(successes) });
    else text = R.insufficient_ar || '';
    return text;
  }

  function buildReading(content, match, scores, store, options) {
    options = options || {};
    var focusIds = match.focusIds || [];
    var primaryId = focusIds[0] || null;
    var priorityId = pickPriority(focusIds, primaryId, scores);
    var score = priorityId ? scores[priorityId] : null;
    var cov = priorityId ? coverageState(store, match.id, priorityId) : null;
    var kind = readingKind(score, cov, options);
    var title = options.titleFor ? options.titleFor(priorityId) : priorityId;
    return {
      kind: kind,
      indicatorId: priorityId,
      text: priorityId ? readingSentence(kind, content, title, score ? score.successes : 0, score ? score.observed : 0)
        : (content.reading.insufficient_ar || ''),
      coverage: cov ? cov.state : 'none',
      score: score,
      priorityId: priorityId
    };
  }

  /* ---------- ورقة المدير ---------- */

  function teamSlots(match, scores, maxSlots) {
    var ids = (match.focusIds || []).slice(0, maxSlots || 3);
    var slots = ids.map(function (id) {
      var s = scores[id] || { successes: 0, observed: 0, grade: null };
      var has = s.observed > 0;
      return {
        indicatorId: id,
        successes: has ? s.successes : null,
        observed: has ? s.observed : null,
        grade: s.grade,
        hasSample: has
      };
    });
    while (slots.length < (maxSlots || 3)) slots.push({ indicatorId: null, successes: null, observed: null, grade: null, hasSample: false });
    return slots;
  }

  function sampleLabel(successes, observed, uiCopy) {
    var copy = uiCopy || {};
    if (observed === null || observed === undefined || observed <= 0) return copy.missing_value_ar || 'مفيش رصد';
    return fill(copy.sample_ar || '{successes} من {observed}', { successes: toAr(successes), observed: toAr(observed) });
  }

  function gradeEntry(content, indicatorId, grade) {
    var phases = (content && content.phases) || [];
    for (var i = 0; i < phases.length; i++) {
      var list = phases[i].indicators || [];
      for (var j = 0; j < list.length; j++) {
        if (list[j].id === indicatorId) {
          var hit = (list[j].scale || []).filter(function (s) { return s.grade === grade; })[0];
          return hit || null;
        }
      }
    }
    return null;
  }

  function indicatorDef(content, indicatorId) {
    var phases = (content && content.phases) || [];
    for (var i = 0; i < phases.length; i++) {
      var list = phases[i].indicators || [];
      for (var j = 0; j < list.length; j++) if (list[j].id === indicatorId) return list[j];
    }
    return null;
  }

  function phaseOf(content, indicatorId) {
    var phases = (content && content.phases) || [];
    for (var i = 0; i < phases.length; i++) {
      if ((phases[i].indicator_ids || []).indexOf(indicatorId) >= 0) return phases[i];
    }
    return null;
  }

  /* ---------- القرار ---------- */

  function defaultDecision(reading) {
    var kind = 'review';
    var taskText = (reading && reading.text) || '';
    if (reading && reading.kind === 'positive') kind = 'maintain';
    return {
      indicatorId: reading ? reading.indicatorId : null,
      evidenceEventIds: [],
      kind: kind,
      drillId: null,
      taskText: '',
      successCheckText: '',
      hypothesis: 'unknown'
    };
  }

  function decisionKindFor(score, hasDrill) {
    if (!score || score.grade === null) return 'review';
    if (score.grade <= 2) return hasDrill ? 'practice' : 'review';
    if (score.grade === 3) return 'review';
    return 'maintain';
  }

  /* ---------- الفيديو ---------- */

  function estimateVideoSec(anchor, elapsedSec) {
    if (!anchor || elapsedSec === null || elapsedSec === undefined) return null;
    var m0 = Number(anchor.matchElapsedSec);
    var v0 = Number(anchor.videoSec);
    if (!isFinite(m0) || !isFinite(v0)) return null;
    if (elapsedSec < m0) return null;
    if (anchor.continuousUntilSec !== null && anchor.continuousUntilSec !== undefined && elapsedSec > Number(anchor.continuousUntilSec)) return null;
    var v = v0 + (elapsedSec - m0);
    return v < 0 ? null : v;
  }

  function previewStartSec(videoSec) { return Math.max(0, Number(videoSec) - 5); }

  function videoStatusLabel(content, status) {
    var map = (content && content.video && content.video.status_ar) || {};
    return map[status] || '';
  }

  /* ---------- تقرير اللاعب ---------- */

  function playerSentences(templates, parts) {
    var t = templates || [];
    return [
      fill(t[0], { minute_or_situation: parts.strengthSituation || '', observed_strength: parts.strength || '' }),
      fill(t[1], { minute_or_situation: parts.improveSituation || '', one_improvement: parts.improvement || '' }),
      fill(t[2], { exercise_situation: parts.exerciseSituation || '', observable_task: parts.task || '' })
    ];
  }

  function playerReportReady(report) {
    return !!(report && report.playerId && report.strengthObservationId && report.improveObservationId && report.taskText);
  }

  /* ---------- التمارين ---------- */

  // resolver(id) -> true | false | null (مش معروف). null يعني مفيش فهرس متاح.
  function validateDrillId(id, resolver) {
    if (!id) return 'empty';
    if (typeof resolver !== 'function') return 'unknown';
    var r = resolver(id);
    if (r === true) return 'ok';
    if (r === false) return 'missing';
    return 'unknown';
  }

  return {
    STORE_KEY: STORE_KEY,
    LEGACY_PREFIX: LEGACY_PREFIX,
    SCHEMA_VERSION: SCHEMA_VERSION,
    AR_DIGITS: AR_DIGITS,
    toAr: toAr,
    toEn: toEn,
    pad2: pad2,
    clockLabel: clockLabel,
    matchMinute: matchMinute,
    minuteText: minuteText,
    uuid: uuid,
    nowMs: nowMs,
    blankStore: blankStore,
    normalizeStore: normalizeStore,
    parseStore: parseStore,
    serializeStore: serializeStore,
    legacyKey: legacyKey,
    newMatch: newMatch,
    periodElapsedSec: periodElapsedSec,
    runningSegment: runningSegment,
    startPeriod: startPeriod,
    pausePeriod: pausePeriod,
    resumePeriod: resumePeriod,
    closePeriod: closePeriod,
    currentPeriod: currentPeriod,
    activePeriodId: activePeriodId,
    rangeFor: rangeFor,
    isInCoverage: isInCoverage,
    makeEvent: makeEvent,
    undoEvent: undoEvent,
    liveEvents: liveEvents,
    compareObs: compareObs,
    indicatorObservations: indicatorObservations,
    scoreIndicator: scoreIndicator,
    scoreMatch: scoreMatch,
    coverageState: coverageState,
    pickPriority: pickPriority,
    readingKind: readingKind,
    readingSentence: readingSentence,
    buildReading: buildReading,
    teamSlots: teamSlots,
    sampleLabel: sampleLabel,
    gradeEntry: gradeEntry,
    indicatorDef: indicatorDef,
    phaseOf: phaseOf,
    defaultDecision: defaultDecision,
    decisionKindFor: decisionKindFor,
    estimateVideoSec: estimateVideoSec,
    previewStartSec: previewStartSec,
    videoStatusLabel: videoStatusLabel,
    playerSentences: playerSentences,
    playerReportReady: playerReportReady,
    validateDrillId: validateDrillId,
    fill: fill
  };
});
