/*!
 * MIDMAR Board 1.0.0 - offline tactics board with one-tap PNG share
 * ES5-safe, no external libraries, Canvas 2D only.
 * Public API: MidmarBoard.mount(el, options)
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.MidmarBoard = factory(); }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = '1.0.0';
  var STORE_PREFIX = 'midmar.board.v1.';
  var SCHEMA = 1;

  var PITCHES = {
    full: { id: 'full', w: 105, h: 68, label: 'كامل', long: 'ملعب كامل' },
    half: { id: 'half', w: 52.5, h: 68, label: 'نص', long: 'نص ملعب' },
    f9:   { id: 'f9',   w: 80, h: 50, label: 'تساعي', long: 'ملعب تساعي' },
    f7:   { id: 'f7',   w: 60, h: 40, label: 'سباعي', long: 'ملعب سباعي' },
    f5:   { id: 'f5',   w: 40, h: 20, label: 'خماسي', long: 'ملعب خماسي' }
  };
  var PITCH_ORDER = ['full', 'half', 'f9', 'f7', 'f5'];

  var C = {
    bg: '#FAF4E8',
    surface: '#F7EDD4',
    stripe: '#F1E5C6',
    line: 'rgba(43,43,43,0.55)',
    ink: '#2B2B2B',
    inkSoft: '#6B6257',
    accent: '#E87722',
    red: '#C0392B',
    teamA: '#C0392B',
    teamB: '#243B53',
    card: '#FFFDF8',
    hair: '#E3D7BE'
  };

  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
    'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var FONT_HEAD = '"Vazirmatn","Cairo","Segoe UI",system-ui,sans-serif';
  var FONT_BODY = '"Cairo","Vazirmatn","Segoe UI",system-ui,sans-serif';

  /* ---------- small utils ---------- */

  function toAr(v) {
    return String(v).replace(/[0-9]/g, function (d) { return AR_DIGITS.charAt(+d); });
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function nowMs() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : new Date().getTime(); }
  function uid(p) {
    return (p || 'i') + Math.floor(new Date().getTime() % 1e7).toString(36) +
      Math.floor(Math.random() * 1e6).toString(36);
  }
  function extend(dst) {
    for (var i = 1; i < arguments.length; i++) {
      var s = arguments[i];
      if (!s) continue;
      for (var k in s) { if (Object.prototype.hasOwnProperty.call(s, k)) dst[k] = s[k]; }
    }
    return dst;
  }
  function isoDate(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
  }
  function parseDate(s) {
    var p = String(s || '').split('-');
    if (p.length === 3) return new Date(+p[0], +p[1] - 1, +p[2]);
    return new Date();
  }
  function formatDateAr(s) {
    var d = parseDate(s);
    return toAr(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()] + ' ' + toAr(d.getFullYear());
  }
  function formatDateShort(s) {
    var d = parseDate(s);
    return toAr(d.getDate()) + ' ' + AR_MONTHS[d.getMonth()];
  }
  function raf(fn) {
    if (typeof window !== 'undefined' && window.requestAnimationFrame) return window.requestAnimationFrame(fn);
    return setTimeout(fn, 16);
  }
  function caf(id) {
    if (typeof window !== 'undefined' && window.cancelAnimationFrame) window.cancelAnimationFrame(id);
    else clearTimeout(id);
  }
  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }
  function dist(x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1;
    return Math.sqrt(dx * dx + dy * dy);
  }
  function pointSegDist(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1;
    var l2 = dx * dx + dy * dy;
    if (l2 === 0) return dist(px, py, x1, y1);
    var t = clamp(((px - x1) * dx + (py - y1) * dy) / l2, 0, 1);
    return dist(px, py, x1 + t * dx, y1 + t * dy);
  }
  var NUM_RUN = /[0-9\u0660-\u0669]+(?:[-\u2013\u2014\/][0-9\u0660-\u0669]+)+/g;
  function fixBidi(str) {
    return String(str).replace(NUM_RUN, function (m) { return '\u200E' + m + '\u200E'; });
  }
  function stripBidi(str) {
    return String(str).replace(/[\u200E\u200F]/g, '');
  }
  function wrapText(ctx, text, maxW) {
    var words = String(text).split(/\s+/);
    var lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = words[i]; }
      else { line = test; }
    }
    if (line) lines.push(line);
    return lines;
  }
  function styleOnce() {
    if (typeof document === 'undefined' || document.getElementById('mmb-css')) return;
    var st = document.createElement('style');
    st.id = 'mmb-css';
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);
  }

  /* ---------- styles ---------- */

  var CSS = [
    '.mmb{--bg:#FAF4E8;--card:#FFFDF8;--ink:#2B2B2B;--soft:#6B6257;--hair:#E3D7BE;--accent:#E87722;--red:#C0392B;',
    'box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:8px;width:100%;height:100%;padding:10px;',
    'background:var(--bg);color:var(--ink);font-family:' + FONT_BODY + ';-webkit-user-select:none;user-select:none;',
    '-webkit-tap-highlight-color:transparent;direction:rtl;}',
    '.mmb *{box-sizing:border-box;}',
    '.mmb-head{display:flex;align-items:center;gap:8px;}',
    '.mmb-title{flex:1 1 auto;min-width:0;font:700 16px/1.3 ' + FONT_HEAD + ';color:var(--ink);background:var(--card);',
    'border:1px solid var(--hair);border-radius:12px;padding:9px 12px;text-align:right;outline:none;}',
    '.mmb-title:focus{border-color:var(--accent);}',
    '.mmb-date{flex:0 0 auto;font:600 11px/1.2 ' + FONT_BODY + ';color:var(--soft);background:var(--card);',
    'border:1px solid var(--hair);border-radius:10px;padding:8px 10px;white-space:nowrap;}',
    '.mmb-row{display:flex;gap:5px;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;',
    'scrollbar-width:none;padding-bottom:1px;}',
    '.mmb-row::-webkit-scrollbar{display:none;}',
    '.mmb-chip{flex:0 0 auto;font:700 12px/1 ' + FONT_HEAD + ';color:var(--soft);background:var(--card);',
    'border:1px solid var(--hair);border-radius:999px;padding:9px 13px;cursor:pointer;}',
    '.mmb-chip.is-on{background:var(--ink);border-color:var(--ink);color:#FFFDF8;}',
    '.mmb-tool{flex:0 0 auto;width:40px;height:40px;display:flex;align-items:center;justify-content:center;',
    'background:var(--card);border:1px solid var(--hair);border-radius:12px;color:var(--ink);cursor:pointer;padding:0;}',
    '.mmb-tool svg{width:20px;height:20px;display:block;}',
    '.mmb-tool.is-on{background:var(--accent);border-color:var(--accent);color:#FFFDF8;}',
    '.mmb-stage{position:relative;flex:1 1 0;min-height:200px;border-radius:16px;background:#E7D9B8;',
    'border:1px solid var(--hair);overflow:hidden;display:flex;flex-direction:column;}',
    '.mmb-wrap{position:relative;flex:1 1 0;min-height:0;}',
    '.mmb-hint{flex:0 0 auto;font:600 10.5px/1.4 ' + FONT_BODY + ';color:#8B8071;text-align:center;padding:2px 8px 7px;}',
    '.mmb-canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block;',
    'touch-action:none;-ms-touch-action:none;}',
    '.mmb-props{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:34px;}',
    '.mmb-pspace{font:600 11px/1.4 ' + FONT_BODY + ';color:#8B8071;padding:2px 4px;}',
    '.mmb-pbtn{font:700 12px/1 ' + FONT_HEAD + ';color:var(--ink);background:var(--card);border:1px solid var(--hair);',
    'border-radius:10px;padding:8px 10px;cursor:pointer;min-width:34px;}',
    '.mmb-pbtn.is-on{background:var(--ink);border-color:var(--ink);color:#FFFDF8;}',
    '.mmb-pbtn.is-danger{color:#A02418;border-color:#E9C3BC;}',
    '.mmb-dot{width:26px;height:26px;border-radius:50%;border:2px solid var(--card);box-shadow:0 0 0 1px var(--hair);cursor:pointer;padding:0;}',
    '.mmb-dot.is-on{box-shadow:0 0 0 2px var(--ink);}',
    '.mmb-foot{display:flex;gap:6px;}',
    '.mmb-btn{flex:1 1 0;font:700 12px/1 ' + FONT_HEAD + ';color:var(--ink);background:var(--card);border:1px solid var(--hair);',
    'border-radius:12px;padding:11px 6px;cursor:pointer;white-space:nowrap;}',
    '.mmb-btn:active{transform:translateY(1px);}',
    '.mmb-btn.is-primary{background:var(--accent);border-color:var(--accent);color:#FFFDF8;flex:1.6 1 0;}',
    '.mmb-btn[disabled]{opacity:.42;}',
    '.mmb-veil{position:absolute;left:0;top:0;right:0;bottom:0;background:rgba(43,43,43,.34);display:flex;',
    'align-items:center;justify-content:center;padding:14px;z-index:9;}',
    '.mmb-sheet{width:100%;max-width:420px;max-height:100%;overflow:auto;background:var(--card);border-radius:18px;',
    'padding:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 30px rgba(43,43,43,.22);}',
    '.mmb-sheet h4{margin:0;font:700 15px/1.3 ' + FONT_HEAD + ';color:var(--ink);}',
    '.mmb-input{width:100%;font:600 15px/1.6 ' + FONT_BODY + ';color:var(--ink);background:#FFF;border:1px solid var(--hair);',
    'border-radius:12px;padding:10px;resize:none;outline:none;direction:rtl;}',
    '.mmb-list{display:flex;flex-direction:column;gap:6px;}',
    '.mmb-item{display:flex;align-items:center;gap:8px;background:#FBF6EA;border:1px solid var(--hair);border-radius:12px;padding:9px 10px;}',
    '.mmb-item b{flex:1 1 auto;font:700 13px/1.3 ' + FONT_HEAD + ';color:var(--ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    '.mmb-item span{font:600 11px/1 ' + FONT_BODY + ';color:var(--soft);white-space:nowrap;}',
    '.mmb-item button{font:700 11px/1 ' + FONT_HEAD + ';border:1px solid var(--hair);background:#fff;border-radius:9px;padding:7px 9px;color:var(--ink);}',
    '.mmb-item button.del{color:#A02418;}',
    '.mmb-empty{font:600 12px/1.5 ' + FONT_BODY + ';color:var(--soft);text-align:center;padding:14px 6px;}',
    '.mmb-toast{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(43,43,43,.92);color:#FFFDF8;',
    'font:700 12px/1 ' + FONT_HEAD + ';border-radius:999px;padding:9px 14px;z-index:12;opacity:0;transition:opacity .18s;pointer-events:none;}',
    '.mmb-toast.is-on{opacity:1;}'
  ].join('');

  var ICONS = {
    select: '<path d="M5 3l12 8-5 1.4L9.6 18 5 3z" fill="currentColor"/>',
    playerA: '<circle cx="10" cy="10" r="6.4" fill="currentColor"/><circle cx="10" cy="10" r="2.6" fill="#FFFDF8"/>',
    playerB: '<circle cx="10" cy="10" r="6.4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="10" cy="10" r="2.2" fill="currentColor"/>',
    move: '<path d="M3 16C7 16 9 6 16 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12.6 3.2L17 4.8 15 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    pass: '<path d="M3 15.5h11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 2.4" fill="none"/><path d="M12.2 12.2l3.6 3.3-3.6 3.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    zoneRect: '<rect x="3.5" y="5" width="13" height="10" rx="2" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.7"/>',
    zoneEllipse: '<ellipse cx="10" cy="10" rx="7" ry="5.4" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.7"/>',
    text: '<path d="M4 5h12M10 5v11M7.5 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/>',
    erase: '<path d="M4 14l6-8 6 4-5 7H6l-2-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 18h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'
  };

  var TOOLS = [
    { id: 'select', label: 'تحديد', icon: 'select' },
    { id: 'playerA', label: 'لاعب فريقي', icon: 'playerA' },
    { id: 'playerB', label: 'لاعب الخصم', icon: 'playerB' },
    { id: 'move', label: 'سهم تحرك', icon: 'move' },
    { id: 'pass', label: 'سهم تمرير', icon: 'pass' },
    { id: 'zoneRect', label: 'منطقة مستطيلة', icon: 'zoneRect' },
    { id: 'zoneEllipse', label: 'منطقة دائرية', icon: 'zoneEllipse' },
    { id: 'text', label: 'نص', icon: 'text' },
    { id: 'erase', label: 'مسح', icon: 'erase' }
  ];

  function svg(name) {
    return '<svg viewBox="0 0 20 20" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* ---------- storage ---------- */

  function makeStorage() {
    var ok = true;
    try {
      if (typeof localStorage === 'undefined') ok = false;
      else { localStorage.setItem(STORE_PREFIX + 'probe', '1'); localStorage.removeItem(STORE_PREFIX + 'probe'); }
    } catch (e) { ok = false; }
    var mem = {};
    if (!ok) {
      return {
        get: function (k) { return mem[k] === undefined ? null : mem[k]; },
        set: function (k, v) { mem[k] = v; },
        remove: function (k) { delete mem[k]; }
      };
    }
    return {
      get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
      remove: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
    };
  }

  function emptyDoc(pitch) {
    return {
      schema: SCHEMA,
      id: '',
      title: '',
      date: isoDate(new Date()),
      pitch: pitch || 'full',
      items: [],
      createdAt: new Date().getTime(),
      updatedAt: new Date().getTime()
    };
  }

  function normalizeDoc(raw) {
    var d = emptyDoc();
    if (!raw || typeof raw !== 'object') return d;
    d.id = typeof raw.id === 'string' ? raw.id : '';
    d.title = typeof raw.title === 'string' ? raw.title : '';
    d.date = typeof raw.date === 'string' && raw.date.length === 10 ? raw.date : d.date;
    d.pitch = PITCHES[raw.pitch] ? raw.pitch : 'full';
    d.createdAt = raw.createdAt || d.createdAt;
    d.updatedAt = raw.updatedAt || d.updatedAt;
    var items = raw.items;
    if (Object.prototype.toString.call(items) !== '[object Array]') items = [];
    for (var i = 0; i < items.length; i++) {
      var it = sanitizeItem(items[i]);
      if (it) d.items.push(it);
    }
    return d;
  }

  function num(v, def) { return typeof v === 'number' && isFinite(v) ? v : def; }

  function sanitizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var t = raw.type;
    var id = typeof raw.id === 'string' && raw.id ? raw.id : uid('it');
    if (t === 'player') {
      return { id: id, type: 'player', team: raw.team === 'B' ? 'B' : 'A',
        n: clamp(Math.round(num(raw.n, 1)), 1, 99),
        x: clamp(num(raw.x, .5), 0, 1), y: clamp(num(raw.y, .5), 0, 1),
        r: clamp(num(raw.r, .026), .008, .12) };
    }
    if (t === 'arrow') {
      return { id: id, type: 'arrow', kind: raw.kind === 'pass' ? 'pass' : 'move',
        color: raw.color === 'ink' ? 'ink' : 'accent',
        x1: clamp(num(raw.x1, .3), -0.2, 1.2), y1: clamp(num(raw.y1, .5), -0.2, 1.2),
        x2: clamp(num(raw.x2, .6), -0.2, 1.2), y2: clamp(num(raw.y2, .5), -0.2, 1.2) };
    }
    if (t === 'zone') {
      return { id: id, type: 'zone', shape: raw.shape === 'ellipse' ? 'ellipse' : 'rect',
        color: raw.color === 'red' ? 'red' : (raw.color === 'ink' ? 'ink' : 'accent'),
        x: clamp(num(raw.x, .35), 0, 1), y: clamp(num(raw.y, .35), 0, 1),
        w: clamp(num(raw.w, .3), .02, 1), h: clamp(num(raw.h, .3), .02, 1),
        rot: num(raw.rot, 0) };
    }
    if (t === 'text') {
      return { id: id, type: 'text',
        x: clamp(num(raw.x, .5), 0, 1), y: clamp(num(raw.y, .5), 0, 1),
        text: typeof raw.text === 'string' ? raw.text.slice(0, 140) : '',
        size: clamp(num(raw.size, .038), .014, .14),
        rot: num(raw.rot, 0),
        color: raw.color === 'red' ? 'red' : (raw.color === 'accent' ? 'accent' : 'ink') };
    }
    return null;
  }

  /* ---------- painting ---------- */

  function colorOf(name) {
    if (name === 'red') return C.red;
    if (name === 'ink') return C.ink;
    return C.accent;
  }

  function paintPitch(ctx, view, pitchId) {
    var p = PITCHES[pitchId] || PITCHES.full;
    var x = view.x, y = view.y, w = view.w, h = view.h;
    var lw = Math.max(1, w / 260);
    var spotR = Math.max(1.4, w * 0.0035);
    var R = { penD: 0.157, penW: 0.593, sixD: 0.052, sixW: 0.269,
      goal: 0.108, circle: 0.135, spot: 0.105, corner: 0.02 };
    if (pitchId === 'f5' || pitchId === 'f7' || pitchId === 'f9') {
      R.penD = 0.155; R.penW = 0.60; R.sixD = 0.06; R.sixW = 0.30;
      R.goal = 0.15; R.circle = 0.15; R.spot = 0.11;
    }

    ctx.save();
    roundRect(ctx, x, y, w, h, Math.max(2, w * 0.012));
    ctx.shadowColor = 'rgba(43,43,43,0.16)';
    ctx.shadowBlur = Math.max(6, w * 0.018);
    ctx.shadowOffsetY = Math.max(1, w * 0.005);
    ctx.fillStyle = C.surface;
    ctx.fill();
    ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.clip();

    var stripes = pitchId === 'half' ? 6 : 9;
    ctx.fillStyle = C.stripe;
    for (var s = 0; s < stripes; s += 2) {
      ctx.fillRect(x + (w / stripes) * s, y, w / stripes, h);
    }

    ctx.strokeStyle = C.line;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';
    ctx.strokeRect(x + lw / 2, y + lw / 2, w - lw, h - lw);

    var cornerR = Math.min(w, h) * R.corner;
    var i;
    function corner(cx, cy, a0) {
      ctx.beginPath();
      ctx.arc(cx, cy, cornerR, a0, a0 + Math.PI / 2);
      ctx.stroke();
    }

    if (pitchId === 'half') {
      /* the view box follows 52.5 x 68: goal line on the left, halfway line on the right */
      var pd = w * 0.314, pw = h * 0.593, sd = w * 0.105, sw = h * 0.269;
      var syp = y + h / 2, sxp = x + w * 0.21;
      ctx.strokeRect(x, y + (h - pw) / 2, pd, pw);
      ctx.strokeRect(x, y + (h - sw) / 2, sd, sw);
      ctx.beginPath();
      ctx.arc(sxp, syp, spotR, 0, Math.PI * 2);
      ctx.fillStyle = C.line;
      ctx.fill();
      var arcR = h * 0.135;
      var dSpot = pd - w * 0.21;
      if (arcR > dSpot) {
        var aa = Math.acos(Math.min(1, dSpot / arcR));
        ctx.beginPath();
        ctx.arc(sxp, syp, arcR, -aa, aa);
        ctx.stroke();
      }
      /* halfway circle on the right edge */
      ctx.beginPath();
      ctx.arc(x + w, syp, arcR, Math.PI / 2, Math.PI * 1.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + w - lw / 2, syp, spotR, 0, Math.PI * 2);
      ctx.fillStyle = C.line;
      ctx.fill();
      /* goal on the left edge */
      var gw = h * 0.108;
      ctx.lineWidth = Math.max(2, lw * 1.8);
      ctx.beginPath();
      ctx.moveTo(x, syp - gw / 2);
      ctx.lineTo(x, syp + gw / 2);
      ctx.stroke();
      ctx.lineWidth = lw;
      corner(x, y, 0);
      corner(x, y + h, -Math.PI / 2);
      ctx.restore();
      return;
    }

    /* full pitch family: goals left and right */
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y);
    ctx.lineTo(x + w / 2, y + h);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, h * R.circle, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + w / 2, y + h / 2, spotR, 0, Math.PI * 2);
    ctx.fillStyle = C.line;
    ctx.fill();

    var pd2 = w * R.penD, pw2 = h * R.penW, sd2 = w * R.sixD, sw2 = h * R.sixW;
    ctx.strokeRect(x, y + (h - pw2) / 2, pd2, pw2);
    ctx.strokeRect(x + w - pd2, y + (h - pw2) / 2, pd2, pw2);
    ctx.strokeRect(x, y + (h - sw2) / 2, sd2, sw2);
    ctx.strokeRect(x + w - sd2, y + (h - sw2) / 2, sd2, sw2);

    var arcR2 = h * R.circle;
    var d2 = pd2 - w * R.spot;
    var a2 = Math.acos(Math.min(1, d2 / arcR2));
    var lx = x + w * R.spot, rx = x + w - w * R.spot, cy2 = y + h / 2;
    ctx.beginPath();
    ctx.arc(lx, cy2, spotR, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(rx, cy2, spotR, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lx, cy2, arcR2, -a2, a2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, cy2, arcR2, Math.PI - a2, Math.PI + a2);
    ctx.stroke();

    var gw2 = h * R.goal;
    ctx.lineWidth = Math.max(2, lw * 1.8);
    ctx.beginPath();
    ctx.moveTo(x, cy2 - gw2 / 2);
    ctx.lineTo(x, cy2 + gw2 / 2);
    ctx.moveTo(x + w, cy2 - gw2 / 2);
    ctx.lineTo(x + w, cy2 + gw2 / 2);
    ctx.stroke();
    ctx.lineWidth = lw;

    corner(x, y, 0);
    corner(x + w, y, Math.PI / 2);
    corner(x, y + h, -Math.PI / 2);
    corner(x + w, y + h, Math.PI);
    ctx.restore();
  }

  function toPx(view, u, v) {
    return { x: view.x + u * view.w, y: view.y + v * view.h };
  }

  function playerRadiusPx(view, it) { return it.r * view.w; }

  function drawPlayer(ctx, view, it) {
    var p = toPx(view, it.x, it.y);
    var r = playerRadiusPx(view, it);
    ctx.save();
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    ctx.shadowColor = 'rgba(43,43,43,0.22)';
    ctx.shadowBlur = r * 0.6;
    ctx.shadowOffsetY = r * 0.14;
    ctx.fillStyle = it.team === 'B' ? C.teamB : C.teamA;
    ctx.fill();
    ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.lineWidth = Math.max(1, r * 0.13);
    ctx.strokeStyle = 'rgba(255,253,248,0.9)';
    ctx.stroke();
    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 ' + Math.round(r * 1.02) + 'px ' + FONT_HEAD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(toAr(it.n), p.x, p.y + r * 0.05);
    ctx.restore();
  }

  function drawArrow(ctx, view, it) {
    var a = toPx(view, it.x1, it.y1), b = toPx(view, it.x2, it.y2);
    var ang = Math.atan2(b.y - a.y, b.x - a.x);
    var head = Math.max(6, view.w * 0.026);
    var lw = Math.max(1.6, view.w * 0.0062);
    var col = colorOf(it.color);
    var ex = b.x - Math.cos(ang) * head * 0.88, ey = b.y - Math.sin(ang) * head * 0.88;
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    if (it.kind === 'pass') ctx.setLineDash([lw * 2.4, lw * 2.2]);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - Math.cos(ang - 0.44) * head, b.y - Math.sin(ang - 0.44) * head);
    ctx.lineTo(b.x - Math.cos(ang + 0.44) * head, b.y - Math.sin(ang + 0.44) * head);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();
  }

  function drawZone(ctx, view, it) {
    var p = toPx(view, it.x, it.y);
    var w = it.w * view.w, h = it.h * view.h;
    var col = colorOf(it.color);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(it.rot || 0);
    ctx.beginPath();
    if (it.shape === 'ellipse') ctx.ellipse(0, 0, Math.abs(w) / 2, Math.abs(h) / 2, 0, 0, Math.PI * 2);
    else ctx.rect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.16;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(1.4, view.w * 0.0045);
    ctx.setLineDash([Math.max(3, view.w * 0.012), Math.max(2.4, view.w * 0.009)]);
    ctx.stroke();
    ctx.restore();
  }

  function textMetrics(ctx, view, it) {
    var fs = it.size * view.w;
    ctx.font = '700 ' + Math.round(fs) + 'px ' + FONT_HEAD;
    var lines = String(it.text || '').split('\n');
    for (var li = 0; li < lines.length; li++) lines[li] = fixBidi(lines[li]);
    var maxW = 0;
    for (var i = 0; i < lines.length; i++) {
      var m = ctx.measureText(lines[i]).width;
      if (m > maxW) maxW = m;
    }
    return { fs: fs, lines: lines, w: maxW, h: lines.length * fs * 1.25 };
  }

  function fitLabel(ctx, view, it) {
    if (!it || it.type !== 'text' || !it.text) return;
    var tm = textMetrics(ctx, view, it);
    var ew = tm.w / 2 + tm.fs * 0.36, eh = tm.h / 2 + tm.fs * 0.24;
    var eu = view.vert ? eh : ew, ev = view.vert ? ew : eh;
    var lu = (eu - view.m) / view.w, lv = (ev - view.m) / view.h;
    it.x = lu >= 0.5 ? 0.5 : clamp(it.x, lu, 1 - lu);
    it.y = lv >= 0.5 ? 0.5 : clamp(it.y, lv, 1 - lv);
  }

  function drawTextItem(ctx, view, it) {
    if (!it.text) return;
    var p = toPx(view, it.x, it.y);
    var m = textMetrics(ctx, view, it);
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(effRot(view, it));
    ctx.font = '700 ' + Math.round(m.fs) + 'px ' + FONT_HEAD;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = C.card;
    ctx.globalAlpha = 0.82;
    roundRect(ctx, -m.w / 2 - m.fs * 0.34, -m.h / 2 - m.fs * 0.22,
      m.w + m.fs * 0.68, m.h + m.fs * 0.44, m.fs * 0.3);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = colorOf(it.color);
    var lh = m.fs * 1.25;
    for (var i = 0; i < m.lines.length; i++) {
      ctx.fillText(m.lines[i], 0, -m.h / 2 + lh * (i + 0.5));
    }
    ctx.restore();
  }

  var RANK = { zone: 0, arrow: 1, player: 2, text: 3 };

  function ordered(items) {
    var out = [];
    for (var r = 0; r <= 3; r++) {
      for (var i = 0; i < items.length; i++) {
        if (RANK[items[i].type] === r) out.push(items[i]);
      }
    }
    return out;
  }

  function paintItems(ctx, view, items) {
    var list = ordered(items);
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      if (it.type === 'player') drawPlayer(ctx, view, it);
      else if (it.type === 'arrow') drawArrow(ctx, view, it);
      else if (it.type === 'zone') drawZone(ctx, view, it);
      else if (it.type === 'text') drawTextItem(ctx, view, it);
    }
  }

  function paintScene(ctx, view, doc) {
    paintPitch(ctx, view, doc.pitch);
    paintItems(ctx, view, doc.items);
  }

  /* ---------- geometry helpers ---------- */

  function rotPoint(cx, cy, rot, lx, ly) {
    var s = Math.sin(rot || 0), c = Math.cos(rot || 0);
    return { x: cx + lx * c - ly * s, y: cy + lx * s + ly * c };
  }
  function rotOffset(view, it) {
    return (view && view.vert && it && it.type === 'text') ? -Math.PI / 2 : 0;
  }
  function effRot(view, it) {
    return (it.rot || 0) + rotOffset(view, it);
  }
  function invRot(px, py, cx, cy, rot) {
    var s = Math.sin(-(rot || 0)), c = Math.cos(-(rot || 0));
    var dx = px - cx, dy = py - cy;
    return { x: dx * c - dy * s, y: dx * s + dy * c };
  }

  function itemBox(ctx, view, it) {
    /* axis-aligned box in px, used for text and zone handles */
    if (it.type === 'text') {
      var m = textMetrics(ctx, view, it);
      return { w: m.w + m.fs * 0.68, h: m.h + m.fs * 0.44, cx: 0, cy: 0 };
    }
    if (it.type === 'zone') return { w: it.w * view.w, h: it.h * view.h, cx: 0, cy: 0 };
    if (it.type === 'player') {
      var r = playerRadiusPx(view, it);
      return { w: r * 2, h: r * 2, cx: 0, cy: 0 };
    }
    return { w: 0, h: 0, cx: 0, cy: 0 };
  }

  function handlesFor(ctx, view, it) {
    var out = [];
    if (!it) return out;
    var p = toPx(view, it.x, it.y);
    if (it.type === 'player') {
      var r = playerRadiusPx(view, it);
      out.push({ id: 'size', x: p.x + r * 1.5, y: p.y });
      return out;
    }
    if (it.type === 'arrow') {
      var a = toPx(view, it.x1, it.y1), b = toPx(view, it.x2, it.y2);
      out.push({ id: 'p1', x: a.x, y: a.y });
      out.push({ id: 'p2', x: b.x, y: b.y });
      return out;
    }
    var box = itemBox(ctx, view, it);
    var rot = effRot(view, it);
    var hw = box.w / 2, hh = box.h / 2;
    out.push({ id: 'c-tl', x: rotPoint(p.x, p.y, rot, -hw, -hh).x, y: rotPoint(p.x, p.y, rot, -hw, -hh).y });
    out.push({ id: 'c-tr', x: rotPoint(p.x, p.y, rot, hw, -hh).x, y: rotPoint(p.x, p.y, rot, hw, -hh).y });
    out.push({ id: 'c-br', x: rotPoint(p.x, p.y, rot, hw, hh).x, y: rotPoint(p.x, p.y, rot, hw, hh).y });
    out.push({ id: 'c-bl', x: rotPoint(p.x, p.y, rot, -hw, hh).x, y: rotPoint(p.x, p.y, rot, -hw, hh).y });
    var rp = rotPoint(p.x, p.y, rot, 0, -hh - 26);
    out.push({ id: 'rot', x: rp.x, y: rp.y });
    return out;
  }

  function paintSelection(ctx, view, it) {
    if (!it) return;
    ctx.save();
    ctx.strokeStyle = C.accent;
    ctx.lineWidth = 1.5;
    var hs = handlesFor(ctx, view, it);
    var i;
    if (it.type === 'player') {
      var p = toPx(view, it.x, it.y), r = playerRadiusPx(view, it);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(p.x + r + 2, p.y);
      ctx.lineTo(p.x + r * 1.5 - 6, p.y);
      ctx.stroke();
    } else if (it.type === 'arrow') {
      var a = toPx(view, it.x1, it.y1), b = toPx(view, it.x2, it.y2);
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      var box = itemBox(ctx, view, it);
      var pc = toPx(view, it.x, it.y);
      var rot = effRot(view, it);
      var corners = [rotPoint(pc.x, pc.y, rot, -box.w / 2, -box.h / 2),
        rotPoint(pc.x, pc.y, rot, box.w / 2, -box.h / 2),
        rotPoint(pc.x, pc.y, rot, box.w / 2, box.h / 2),
        rotPoint(pc.x, pc.y, rot, -box.w / 2, box.h / 2)];
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(corners[0].x, corners[0].y);
      for (i = 1; i < 4; i++) ctx.lineTo(corners[i].x, corners[i].y);
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      var rh = hs[hs.length - 1];
      ctx.beginPath();
      ctx.moveTo(rotPoint(pc.x, pc.y, rot, 0, -box.h / 2).x, rotPoint(pc.x, pc.y, rot, 0, -box.h / 2).y);
      ctx.lineTo(rh.x, rh.y);
      ctx.stroke();
    }
    for (i = 0; i < hs.length; i++) {
      ctx.beginPath();
      ctx.arc(hs[i].x, hs[i].y, 7, 0, Math.PI * 2);
      ctx.fillStyle = C.card;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = C.accent;
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- the board ---------- */

  function Board(container, options) {
    if (!container) throw new Error('MidmarBoard.mount: container required');
    this.opts = extend({
      storage: null,
      onSave: null,
      onShare: null,
      autosave: true,
      initialDoc: null,
      toast: true
    }, options || {});
    this.store = this.opts.storage || makeStorage();
    this.doc = normalizeDoc(this.opts.initialDoc || this._readDraft());
    this.tool = 'select';
    this.sel = null;
    this.drag = null;
    this.undoStack = [];
    this.redoStack = [];
    this._raf = 0;
    this._saveTimer = 0;
    this._destroyed = false;
    this._modalEl = null;
    styleOnce();
    this._build(container);
    this._layout();
    this._invalidate();
  }

  Board.prototype._build = function (container) {
    var self = this;
    var el = document.createElement('div');
    el.className = 'mmb';
    el.setAttribute('dir', 'rtl');
    el.innerHTML =
      '<div class="mmb-head">' +
        '<input class="mmb-title" type="text" placeholder="اسم التمرين أو الفكرة" maxlength="70">' +
        '<div class="mmb-date"></div>' +
      '</div>' +
      '<div class="mmb-row mmb-pitches"></div>' +
      '<div class="mmb-row mmb-tools"></div>' +
      '<div class="mmb-stage">' +
        '<div class="mmb-wrap"><canvas class="mmb-canvas"></canvas></div>' +
        '<div class="mmb-hint">اختار أداة من فوق · المس الملعب للرسم · اسحب أي عنصر لتحريكه · اسحب المقبض لتغيير الحجم أو الدوران</div>' +
        '<div class="mmb-toast"></div></div>' +
      '<div class="mmb-props"></div>' +
      '<div class="mmb-foot">' +
        '<button class="mmb-btn is-primary" data-act="share">مشاركة الصورة</button>' +
        '<button class="mmb-btn" data-act="save">حفظ</button>' +
        '<button class="mmb-btn" data-act="list">اللوحات</button>' +
        '<button class="mmb-btn" data-act="undo">تراجع</button>' +
        '<button class="mmb-btn" data-act="redo">إعادة</button>' +
      '</div>';

    container.appendChild(el);
    this.el = el;
    this.stage = el.querySelector('.mmb-stage');
    this.wrap = el.querySelector('.mmb-wrap');
    this.canvas = el.querySelector('.mmb-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.titleInput = el.querySelector('.mmb-title');
    this.dateEl = el.querySelector('.mmb-date');
    this.pitchRow = el.querySelector('.mmb-pitches');
    this.toolRow = el.querySelector('.mmb-tools');
    this.propsEl = el.querySelector('.mmb-props');
    this.toastEl = el.querySelector('.mmb-toast');

    this.titleInput.value = fixBidi(this.doc.title);
    this.dateEl.textContent = formatDateAr(this.doc.date);

    this.titleInput.addEventListener('input', function () {
      self.doc.title = stripBidi(self.titleInput.value);
      self._touch();
    }, false);
    this.titleInput.addEventListener('blur', function () {
      self.titleInput.value = fixBidi(self.doc.title);
    }, false);

    var i;
    for (i = 0; i < PITCH_ORDER.length; i++) {
      (function (id) {
        var b = document.createElement('button');
        b.className = 'mmb-chip';
        b.setAttribute('data-pitch', id);
        b.textContent = PITCHES[id].label;
        b.addEventListener('click', function () { self.setPitch(id); }, false);
        self.pitchRow.appendChild(b);
      }(PITCH_ORDER[i]));
    }
    for (i = 0; i < TOOLS.length; i++) {
      (function (t) {
        var b = document.createElement('button');
        b.className = 'mmb-tool';
        b.setAttribute('data-tool', t.id);
        b.setAttribute('title', t.label);
        b.setAttribute('aria-label', t.label);
        b.innerHTML = svg(t.icon);
        b.addEventListener('click', function () { self.setTool(t.id); }, false);
        self.toolRow.appendChild(b);
      }(TOOLS[i]));
    }

    var acts = el.querySelectorAll('[data-act]');
    for (i = 0; i < acts.length; i++) {
      acts[i].addEventListener('click', function () {
        var a = this.getAttribute('data-act');
        if (a === 'share') self.share();
        else if (a === 'save') self.save();
        else if (a === 'list') self.openList();
        else if (a === 'undo') self.undo();
        else if (a === 'redo') self.redo();
      }, false);
    }

    this._bindPointer();
    this._syncChrome();

    if (typeof ResizeObserver !== 'undefined') {
      this._ro = new ResizeObserver(function () { self._layout(); self._invalidate(); });
      this._ro.observe(this.stage);
    } else {
      this._onResize = function () { self._layout(); self._invalidate(); };
      window.addEventListener('resize', this._onResize, false);
    }
  };

  Board.prototype._syncChrome = function () {
    var i, els;
    els = this.pitchRow.querySelectorAll('[data-pitch]');
    for (i = 0; i < els.length; i++) {
      els[i].className = 'mmb-chip' + (els[i].getAttribute('data-pitch') === this.doc.pitch ? ' is-on' : '');
    }
    els = this.toolRow.querySelectorAll('[data-tool]');
    for (i = 0; i < els.length; i++) {
      els[i].className = 'mmb-tool' + (els[i].getAttribute('data-tool') === this.tool ? ' is-on' : '');
    }
    var undoBtn = this.el.querySelector('[data-act="undo"]');
    var redoBtn = this.el.querySelector('[data-act="redo"]');
    if (undoBtn) undoBtn.disabled = this.undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = this.redoStack.length === 0;
    this.dateEl.textContent = formatDateAr(this.doc.date);
  };

  Board.prototype._layout = function () {
    var stage = this.wrap || this.stage;
    if (!stage) return;
    var cw = stage.clientWidth, ch = stage.clientHeight;
    if (cw < 20 || ch < 20) return;
    var pad = 6;
    var p = PITCHES[this.doc.pitch] || PITCHES.full;
    var boxW = cw - pad * 2, boxH = ch - pad * 2;
    var m = Math.max(6, Math.round(Math.min(boxW, boxH) * 0.035));
    boxW -= 2 * m;
    boxH -= 2 * m;
    var wantVert = Math.abs(Math.log((boxW / boxH) / (p.w / p.h))) >
      Math.abs(Math.log((boxW / boxH) / (p.h / p.w)));
    var vert = this.orient === 'v' ? true : (this.orient === 'h' ? false : wantVert);
    var longPx, shortPx;
    if (vert) { longPx = Math.min(boxH, boxW * (p.w / p.h)); shortPx = longPx * (p.h / p.w); }
    else { longPx = Math.min(boxW, boxH * (p.w / p.h)); shortPx = longPx * (p.h / p.w); }
    var cssW = Math.round((vert ? shortPx : longPx) + 2 * m);
    var cssH = Math.round((vert ? longPx : shortPx) + 2 * m);
    var dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 3);
    this.canvas.style.width = cssW + 'px';
    this.canvas.style.height = cssH + 'px';
    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);
    this.view = { x: 0, y: 0, w: longPx, h: shortPx, vert: vert, m: m, cssW: cssW, cssH: cssH };
    this.dpr = dpr;
    this._clampLabels();
    this._invalidate();
  };

  /* labels must stay readable: pull any text box back inside the pitch */
  Board.prototype._clampLabels = function () {
    if (!this.view || !this.ctx) return;
    for (var i = 0; i < this.doc.items.length; i++) {
      if (this.doc.items[i].type === 'text') fitLabel(this.ctx, this.view, this.doc.items[i]);
    }
  };

  Board.prototype._invalidate = function () {
    var self = this;
    if (this._raf || this._destroyed) return;
    this._raf = raf(function () { self._raf = 0; self._render(); });
  };

  Board.prototype._render = function () {
    if (!this.view) return;
    var ctx = this.ctx, v = this.view;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, v.cssW, v.cssH);
    ctx.save();
    if (v.vert) { ctx.translate(v.m + v.h, v.m); ctx.rotate(Math.PI / 2); }
    else { ctx.translate(v.m, v.m); }
    paintScene(ctx, v, this.doc);
    paintSelection(ctx, v, this.sel ? this._find(this.sel) : null);
    ctx.restore();
  };

  Board.prototype.toScreen = function (x, y) {
    var r = this.canvas.getBoundingClientRect();
    var v = this.view;
    if (v.vert) return { x: r.left + v.m + (v.h - y), y: r.top + v.m + x };
    return { x: r.left + v.m + x, y: r.top + v.m + y };
  };

  Board.prototype.selectedHandles = function () {
    var it = this.sel ? this._find(this.sel) : null;
    return it ? handlesFor(this.ctx, this.view, it) : [];
  };

  Board.prototype._find = function (id) {
    for (var i = 0; i < this.doc.items.length; i++) {
      if (this.doc.items[i].id === id) return this.doc.items[i];
    }
    return null;
  };

  /* ---------- input ---------- */

  Board.prototype._pt = function (e) {
    var r = this.canvas.getBoundingClientRect();
    var v = this.view;
    var sx = e.clientX - r.left, sy = e.clientY - r.top;
    if (v && v.vert) return { x: sy - v.m, y: v.h - (sx - v.m) };
    return { x: sx - (v ? v.m : 0), y: sy - (v ? v.m : 0) };
  };

  Board.prototype._bindPointer = function () {
    var self = this;
    var canvas = this.canvas;
    var active = false;

    function down(e) {
      if (self._modalEl) return;
      var p = self._pt(e);
      self._onDown(p);
      active = true;
    }
    function move(e) {
      if (!active) return;
      var p = self._pt(e);
      self._onMove(p);
    }
    function up(e) {
      if (!active) return;
      active = false;
      self._onUp();
    }

    if (typeof window !== 'undefined' && window.PointerEvent) {
      canvas.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button > 0) return;
        if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (err) {} }
        e.preventDefault();
        down(e);
      }, false);
      canvas.addEventListener('pointermove', function (e) { if (active) { e.preventDefault(); move(e); } }, false);
      canvas.addEventListener('pointerup', function (e) { up(e); }, false);
      canvas.addEventListener('pointercancel', function (e) { up(e); }, false);
      this._unbind = function () {};
      return;
    }

    var touchId = null;
    canvas.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      touchId = e.touches[0].identifier;
      e.preventDefault();
      down(e.touches[0]);
    }, false);
    canvas.addEventListener('touchmove', function (e) {
      if (!active) return;
      for (var i = 0; i < e.touches.length; i++) {
        if (e.touches[i].identifier === touchId) { e.preventDefault(); move(e.touches[i]); return; }
      }
    }, false);
    canvas.addEventListener('touchend', function (e) {
      for (var i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === touchId) { up(e); touchId = null; return; }
      }
    }, false);
    canvas.addEventListener('touchcancel', function (e) { up(e); touchId = null; }, false);

    canvas.addEventListener('mousedown', function (e) { e.preventDefault(); down(e); }, false);
    document.addEventListener('mousemove', function (e) { if (active) move(e); }, false);
    document.addEventListener('mouseup', function () { up(); }, false);
  };

  Board.prototype._hitHandle = function (pt) {
    var it = this.sel ? this._find(this.sel) : null;
    if (!it) return null;
    var hs = handlesFor(this.ctx, this.view, it);
    for (var i = 0; i < hs.length; i++) {
      if (dist(pt.x, pt.y, hs[i].x, hs[i].y) <= 16) return { handle: hs[i].id, item: it };
    }
    return null;
  };

  Board.prototype._hitItem = function (pt) {
    var list = ordered(this.doc.items);
    for (var i = list.length - 1; i >= 0; i--) {
      var it = list[i];
      if (it.type === 'player') {
        var p = toPx(this.view, it.x, it.y);
        if (dist(pt.x, pt.y, p.x, p.y) <= playerRadiusPx(this.view, it) + 8) return it;
      } else if (it.type === 'arrow') {
        var a = toPx(this.view, it.x1, it.y1), b = toPx(this.view, it.x2, it.y2);
        if (pointSegDist(pt.x, pt.y, a.x, a.y, b.x, b.y) <= 13) return it;
      } else if (it.type === 'zone') {
        var c = toPx(this.view, it.x, it.y);
        var l = invRot(pt.x, pt.y, c.x, c.y, it.rot);
        var hw = Math.abs(it.w * this.view.w) / 2, hh = Math.abs(it.h * this.view.h) / 2;
        if (it.shape === 'ellipse') {
          if ((l.x * l.x) / (hw * hw) + (l.y * l.y) / (hh * hh) <= 1) return it;
        } else if (Math.abs(l.x) <= hw && Math.abs(l.y) <= hh) return it;
      } else if (it.type === 'text') {
        var tc = toPx(this.view, it.x, it.y);
        var m = textMetrics(this.ctx, this.view, it);
        var tl = invRot(pt.x, pt.y, tc.x, tc.y, effRot(this.view, it));
        if (Math.abs(tl.x) <= m.w / 2 + m.fs * 0.4 && Math.abs(tl.y) <= m.h / 2 + m.fs * 0.3) return it;
      }
    }
    return null;
  };

  Board.prototype._onDown = function (pt) {
    var h = this._hitHandle(pt);
    if (h) {
      this._snapshot();
      this.drag = { mode: 'handle', handle: h.handle, item: h.item, start: pt };
      if (h.handle === 'rot') {
        var c = toPx(this.view, h.item.x, h.item.y);
        this.drag.baseAngle = Math.atan2(pt.y - c.y, pt.x - c.x) - effRot(this.view, h.item);
      }
      if (h.handle === 'c-br' || h.handle === 'c-tl' || h.handle === 'c-tr' || h.handle === 'c-bl') {
        var cc = toPx(this.view, h.item.x, h.item.y);
        this.drag.startLocal = invRot(pt.x, pt.y, cc.x, cc.y, effRot(this.view, h.item));
        this.drag.startW = h.item.w;
        this.drag.startH = h.item.h;
        if (h.item.type === 'text') {
          this.drag.startSize = h.item.size;
          this.drag.startDist = Math.max(6, dist(pt.x, pt.y, cc.x, cc.y));
        }
      }
      return;
    }

    var t = this.tool;

    if (t === 'select') {
      var it = this._hitItem(pt);
      this.sel = it ? it.id : null;
      this._renderProps();
      this._invalidate();
      if (it) {
        this._snapshot();
        this.drag = { mode: 'move', item: it, start: pt, ox: it.x, oy: it.y };
      }
      return;
    }

    if (t === 'erase') {
      var del = this._hitItem(pt);
      if (del) this.removeItem(del.id);
      return;
    }

    if (t === 'playerA' || t === 'playerB') {
      this._snapshot();
      var team = t === 'playerA' ? 'A' : 'B';
      var n = 1;
      for (var i = 0; i < this.doc.items.length; i++) {
        var x = this.doc.items[i];
        if (x.type === 'player' && x.team === team && x.n >= n) n = x.n + 1;
      }
      var item = { id: uid('it'), type: 'player', team: team, n: n,
        x: clamp(pt.x / this.view.w, 0, 1), y: clamp(pt.y / this.view.h, 0, 1), r: 0.026 };
      this.doc.items.push(item);
      this.sel = item.id;
      this._afterChange();
      return;
    }

    if (t === 'move' || t === 'pass') {
      this._snapshot();
      var ar = { id: uid('it'), type: 'arrow', kind: t === 'pass' ? 'pass' : 'move', color: 'accent',
        x1: clamp(pt.x / this.view.w, 0, 1), y1: clamp(pt.y / this.view.h, 0, 1),
        x2: clamp(pt.x / this.view.w, 0, 1), y2: clamp(pt.y / this.view.h, 0, 1) };
      this.doc.items.push(ar);
      this.sel = ar.id;
      this.drag = { mode: 'new-arrow', item: ar };
      this._afterChange();
      return;
    }

    if (t === 'zoneRect' || t === 'zoneEllipse') {
      this._snapshot();
      var z = { id: uid('it'), type: 'zone', shape: t === 'zoneEllipse' ? 'ellipse' : 'rect',
        color: 'accent',
        x: clamp(pt.x / this.view.w, 0, 1), y: clamp(pt.y / this.view.h, 0, 1),
        w: 0, h: 0, rot: 0 };
      this.doc.items.push(z);
      this.sel = z.id;
      this.drag = { mode: 'new-zone', item: z, ox: pt.x, oy: pt.y };
      this._afterChange();
      return;
    }

    if (t === 'text') {
      this._openTextModal(pt);
      return;
    }
  };

  Board.prototype._onMove = function (pt) {
    var d = this.drag;
    if (!d) return;
    var it = d.item;
    var v = this.view;

    if (d.mode === 'move') {
      it.x = clamp(d.ox + (pt.x - d.start.x) / v.w, 0, 1);
      it.y = clamp(d.oy + (pt.y - d.start.y) / v.h, 0, 1);
      if (it.type === 'text') fitLabel(this.ctx, v, it);
    } else if (d.mode === 'new-arrow') {
      it.x2 = clamp(pt.x / v.w, 0, 1);
      it.y2 = clamp(pt.y / v.h, 0, 1);
    } else if (d.mode === 'new-zone') {
      var x1 = d.ox / v.w, y1 = d.oy / v.h, x2 = pt.x / v.w, y2 = pt.y / v.h;
      it.x = (x1 + x2) / 2;
      it.y = (y1 + y2) / 2;
      it.w = Math.abs(x2 - x1);
      it.h = Math.abs(y2 - y1);
    } else if (d.mode === 'handle') {
      if (d.handle === 'p1') {
        it.x1 = clamp(pt.x / v.w, -0.2, 1.2);
        it.y1 = clamp(pt.y / v.h, -0.2, 1.2);
      } else if (d.handle === 'p2') {
        it.x2 = clamp(pt.x / v.w, -0.2, 1.2);
        it.y2 = clamp(pt.y / v.h, -0.2, 1.2);
      } else if (d.handle === 'size') {
        var pc = toPx(v, it.x, it.y);
        it.r = clamp(dist(pt.x, pt.y, pc.x, pc.y) / v.w, 0.008, 0.12);
      } else if (d.handle === 'rot') {
        var c = toPx(v, it.x, it.y);
        it.rot = Math.atan2(pt.y - c.y, pt.x - c.x) - d.baseAngle - rotOffset(v, it);
      } else {
        var cen = toPx(v, it.x, it.y);
        var l = invRot(pt.x, pt.y, cen.x, cen.y, effRot(v, it));
        if (it.type === 'text') {
          var dd = Math.max(6, dist(pt.x, pt.y, cen.x, cen.y));
          it.size = clamp(d.startSize * (dd / d.startDist), 0.014, 0.14);
        } else {
          var sx = d.handle === 'c-tl' || d.handle === 'c-bl' ? -1 : 1;
          var sy = d.handle === 'c-tl' || d.handle === 'c-tr' ? -1 : 1;
          var oppX = -sx * (d.startW * v.w) / 2, oppY = -sy * (d.startH * v.h) / 2;
          var nw = Math.max(0.02 * v.w, Math.abs(l.x - oppX));
          var nh = Math.max(0.02 * v.h, Math.abs(l.y - oppY));
          var cxL = (l.x + oppX) / 2, cyL = (l.y + oppY) / 2;
          var world = rotPoint(cen.x, cen.y, effRot(v, it), cxL, cyL);
          it.w = nw / v.w;
          it.h = nh / v.h;
          it.x = clamp((world.x - v.x) / v.w, 0, 1);
          it.y = clamp((world.y - v.y) / v.h, 0, 1);
        }
      }
    }
    this._invalidate();
  };

  Board.prototype._onUp = function () {
    var d = this.drag;
    this.drag = null;
    if (!d) return;
    var it = d.item;
    if (d.mode === 'new-arrow') {
      var len = dist(it.x1 * this.view.w, it.y1 * this.view.h, it.x2 * this.view.w, it.y2 * this.view.h);
      if (len < 14) {
        it.x2 = clamp(it.x1 + 0.18, 0, 1);
        it.y2 = it.y1;
      }
    }
    if (d.mode === 'new-zone' && (it.w < 0.03 || it.h < 0.03)) {
      this.removeItem(it.id, true);
      return;
    }
    this._afterChange();
  };

  /* ---------- document ops ---------- */

  Board.prototype._snapshot = function () {
    this.undoStack.push(JSON.stringify({ pitch: this.doc.pitch, items: this.doc.items }));
    if (this.undoStack.length > 40) this.undoStack.shift();
    this.redoStack.length = 0;
    this._syncChrome();
  };

  Board.prototype._afterChange = function () {
    this.doc.updatedAt = new Date().getTime();
    this._invalidate();
    this._renderProps();
    this._syncChrome();
    this._touch();
  };

  Board.prototype._touch = function () {
    var self = this;
    if (!this.opts.autosave) return;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(function () {
      self._saveTimer = 0;
      self.store.set(STORE_PREFIX + 'draft', JSON.stringify(self.doc));
    }, 600);
  };

  Board.prototype.addItem = function (item) {
    var it = sanitizeItem(item);
    if (!it) return null;
    this._snapshot();
    this.doc.items.push(it);
    this.sel = it.id;
    this._afterChange();
    return it;
  };

  Board.prototype.removeItem = function (id, quiet) {
    var idx = -1, i;
    for (i = 0; i < this.doc.items.length; i++) {
      if (this.doc.items[i].id === id) { idx = i; break; }
    }
    if (idx < 0) return;
    if (!quiet) this._snapshot();
    this.doc.items.splice(idx, 1);
    if (this.sel === id) this.sel = null;
    this._afterChange();
  };

  Board.prototype.duplicateSelected = function () {
    var it = this.sel ? this._find(this.sel) : null;
    if (!it) return;
    var copy = extend({}, it);
    copy.id = uid('it');
    if (copy.type === 'player') { copy.x = clamp(copy.x + 0.04, 0, 1); copy.y = clamp(copy.y + 0.04, 0, 1); }
    else if (copy.type === 'arrow') { copy.x1 += 0.03; copy.x2 += 0.03; }
    else { copy.x = clamp(copy.x + 0.03, 0, 1); copy.y = clamp(copy.y + 0.03, 0, 1); }
    this._snapshot();
    this.doc.items.push(copy);
    this.sel = copy.id;
    this._afterChange();
  };

  Board.prototype.undo = function () {
    if (!this.undoStack.length) return;
    var cur = JSON.stringify({ pitch: this.doc.pitch, items: this.doc.items });
    var prev = JSON.parse(this.undoStack.pop());
    this.redoStack.push(cur);
    this.doc.pitch = prev.pitch;
    this.doc.items = prev.items;
    this.sel = null;
    this._layout();
    this._afterChange();
  };

  Board.prototype.redo = function () {
    if (!this.redoStack.length) return;
    var cur = JSON.stringify({ pitch: this.doc.pitch, items: this.doc.items });
    var next = JSON.parse(this.redoStack.pop());
    this.undoStack.push(cur);
    this.doc.pitch = next.pitch;
    this.doc.items = next.items;
    this.sel = null;
    this._layout();
    this._afterChange();
  };

  Board.prototype.clearBoard = function () {
    if (!this.doc.items.length) return;
    this._snapshot();
    this.doc.items = [];
    this.sel = null;
    this._afterChange();
  };

  Board.prototype.select = function (id) {
    this.sel = id || null;
    this._renderProps();
    this._invalidate();
    return this.sel;
  };

  Board.prototype.setTool = function (id) {
    this.tool = id;
    if (id !== 'select') { this.sel = null; this._renderProps(); }
    this._syncChrome();
    this._invalidate();
  };

  Board.prototype.setPitch = function (id) {
    if (!PITCHES[id] || id === this.doc.pitch) return;
    this._snapshot();
    this.doc.pitch = id;
    this.sel = null;
    this._layout();
    this._afterChange();
    this._renderProps();
  };

  /* ---------- selection properties ---------- */

  Board.prototype._renderProps = function () {
    var self = this;
    var el = this.propsEl;
    var it = this.sel ? this._find(this.sel) : null;
    if (!it) { el.innerHTML = '<span class="mmb-pspace">اختار عنصر من الملعب عشان تعدله أو امسحه</span>'; return; }
    var html = '';
    if (it.type === 'player') {
      html += '<button class="mmb-pbtn' + (it.team === 'A' ? ' is-on' : '') + '" data-p="teamA">فريقي</button>' +
        '<button class="mmb-pbtn' + (it.team === 'B' ? ' is-on' : '') + '" data-p="teamB">الخصم</button>' +
        '<button class="mmb-pbtn" data-p="num-">رقم −</button>' +
        '<button class="mmb-pbtn" data-p="num+">رقم +</button>' +
        '<button class="mmb-pbtn" data-p="size-">حجم −</button>' +
        '<button class="mmb-pbtn" data-p="size+">حجم +</button>';
    } else if (it.type === 'arrow') {
      html += '<button class="mmb-pbtn' + (it.kind === 'move' ? ' is-on' : '') + '" data-p="kindMove">تحرك</button>' +
        '<button class="mmb-pbtn' + (it.kind === 'pass' ? ' is-on' : '') + '" data-p="kindPass">تمرير</button>' +
        '<button class="mmb-pbtn" data-p="reverse">اعكس الاتجاه</button>';
    } else if (it.type === 'zone') {
      html += '<button class="mmb-pbtn' + (it.shape === 'rect' ? ' is-on' : '') + '" data-p="shapeRect">مستطيل</button>' +
        '<button class="mmb-pbtn' + (it.shape === 'ellipse' ? ' is-on' : '') + '" data-p="shapeEllipse">دائرة</button>';
    } else if (it.type === 'text') {
      html += '<button class="mmb-pbtn" data-p="edit">تعديل النص</button>' +
        '<button class="mmb-pbtn" data-p="size-">حجم −</button>' +
        '<button class="mmb-pbtn" data-p="size+">حجم +</button>';
    }
    var colors = it.type === 'text' ? ['ink', 'red', 'accent'] : ['accent', 'red', 'ink'];
    if (it.type === 'arrow') colors = ['accent', 'ink', 'red'];
    for (var i = 0; i < colors.length; i++) {
      html += '<button class="mmb-dot' + (it.color === colors[i] ? ' is-on' : '') + '" data-p="color-' + colors[i] +
        '" style="background:' + colorOf(colors[i]) + '"></button>';
    }
    html += '<button class="mmb-pbtn" data-p="dup">نسخ</button>' +
      '<button class="mmb-pbtn is-danger" data-p="del">حذف</button>';
    el.innerHTML = html;

    var btns = el.querySelectorAll('[data-p]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        self._propAction(this.getAttribute('data-p'));
      }, false);
    }
  };

  Board.prototype._propAction = function (a) {
    var it = this.sel ? this._find(this.sel) : null;
    if (!it) return;
    if (a === 'del') { this.removeItem(it.id); return; }
    if (a === 'dup') { this.duplicateSelected(); return; }
    if (a === 'edit') { this._openTextModal(null, it); return; }
    this._snapshot();
    if (a === 'teamA') it.team = 'A';
    else if (a === 'teamB') it.team = 'B';
    else if (a === 'num-') it.n = clamp(it.n - 1, 1, 99);
    else if (a === 'num+') it.n = clamp(it.n + 1, 1, 99);
    else if (a === 'size-') {
      if (it.type === 'player') it.r = clamp(it.r - 0.004, 0.008, 0.12);
      else it.size = clamp(it.size - 0.006, 0.014, 0.14);
    } else if (a === 'size+') {
      if (it.type === 'player') it.r = clamp(it.r + 0.004, 0.008, 0.12);
      else it.size = clamp(it.size + 0.006, 0.014, 0.14);
    } else if (a === 'kindMove') it.kind = 'move';
    else if (a === 'kindPass') it.kind = 'pass';
    else if (a === 'shapeRect') it.shape = 'rect';
    else if (a === 'shapeEllipse') it.shape = 'ellipse';
    else if (a === 'reverse') {
      var x = it.x1; it.x1 = it.x2; it.x2 = x;
      var y = it.y1; it.y1 = it.y2; it.y2 = y;
    } else if (a.indexOf('color-') === 0) it.color = a.slice(6);
    this._afterChange();
  };

  /* ---------- modals & toast ---------- */

  Board.prototype.toast = function (msg) {
    if (!this.opts.toast || !this.toastEl) return;
    var el = this.toastEl;
    el.textContent = msg;
    el.className = 'mmb-toast is-on';
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(function () { el.className = 'mmb-toast'; }, 1700);
  };

  Board.prototype._modal = function (title, bodyEl, actions) {
    var self = this;
    this._closeModal();
    var veil = document.createElement('div');
    veil.className = 'mmb-veil';
    var sheet = document.createElement('div');
    sheet.className = 'mmb-sheet';
    var h = document.createElement('h4');
    h.textContent = title;
    sheet.appendChild(h);
    sheet.appendChild(bodyEl);
    var row = document.createElement('div');
    row.className = 'mmb-foot';
    for (var i = 0; i < actions.length; i++) {
      (function (a) {
        var b = document.createElement('button');
        b.className = 'mmb-btn' + (a.primary ? ' is-primary' : '');
        b.textContent = a.label;
        b.addEventListener('click', function () { a.fn(self); }, false);
        row.appendChild(b);
      }(actions[i]));
    }
    sheet.appendChild(row);
    veil.appendChild(sheet);
    veil.addEventListener('click', function (e) { if (e.target === veil) self._closeModal(); }, false);
    this.el.appendChild(veil);
    this._modalEl = veil;
    return sheet;
  };

  Board.prototype._closeModal = function () {
    if (this._modalEl && this._modalEl.parentNode) this._modalEl.parentNode.removeChild(this._modalEl);
    this._modalEl = null;
  };

  Board.prototype._openTextModal = function (pt, existing) {
    var self = this;
    var wrap = document.createElement('div');
    var ta = document.createElement('textarea');
    ta.className = 'mmb-input';
    ta.rows = 3;
    ta.setAttribute('dir', 'rtl');
    ta.value = existing ? existing.text : '';
    ta.setAttribute('placeholder', 'اكتب الفكرة أو الملاحظة');
    wrap.appendChild(ta);
    this._modal(existing ? 'تعديل النص' : 'نص جديد', wrap, [
      { label: 'إلغاء', fn: function (b) { b._closeModal(); } },
      { label: 'تم', primary: true, fn: function (b) {
        var val = ta.value.replace(/\s+$/, '');
        b._closeModal();
        if (existing) {
          b._snapshot();
          existing.text = val.slice(0, 140);
          if (!existing.text) b.removeItem(existing.id, true);
          else { fitLabel(b.ctx, b.view, existing); b._afterChange(); }
        } else if (val) {
          b._snapshot();
          var it = { id: uid('it'), type: 'text',
            x: clamp(pt.x / b.view.w, 0, 1), y: clamp(pt.y / b.view.h, 0, 1),
            text: val.slice(0, 140), size: 0.038, rot: 0, color: 'ink' };
          fitLabel(b.ctx, b.view, it);
          b.doc.items.push(it);
          b.sel = it.id;
          b._afterChange();
        }
      } }
    ]);
    setTimeout(function () { ta.focus(); }, 60);
  };

  Board.prototype.listSaved = function () {
    var raw = this.store.get(STORE_PREFIX + 'index');
    var out = [];
    try { out = JSON.parse(raw || '[]'); } catch (e) { out = []; }
    if (Object.prototype.toString.call(out) !== '[object Array]') out = [];
    out.sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
    return out;
  };

  Board.prototype.openList = function () {
    var self = this;
    var list = this.listSaved();
    var wrap = document.createElement('div');
    wrap.className = 'mmb-list';
    if (!list.length) {
      var empty = document.createElement('div');
      empty.className = 'mmb-empty';
      empty.textContent = 'مفيش لوحات محفوظة لسه. ارسم فكرة واضغط حفظ.';
      wrap.appendChild(empty);
    }
    for (var i = 0; i < list.length; i++) {
      (function (rec) {
        var row = document.createElement('div');
        row.className = 'mmb-item';
        var b = document.createElement('b');
        b.textContent = rec.title || 'لوحة بدون اسم';
        var sp = document.createElement('span');
        sp.textContent = formatDateShort(rec.date);
        var open = document.createElement('button');
        open.textContent = 'فتح';
        open.addEventListener('click', function () { self._closeModal(); self.load(rec.id); }, false);
        var del = document.createElement('button');
        del.className = 'del';
        del.textContent = 'حذف';
        del.addEventListener('click', function () {
          self.deleteSaved(rec.id);
          self.openList();
        }, false);
        row.appendChild(b); row.appendChild(sp); row.appendChild(open); row.appendChild(del);
        wrap.appendChild(row);
      }(list[i]));
    }
    this._modal('اللوحات المحفوظة', wrap, [
      { label: 'لوحة جديدة', fn: function (b) { b._closeModal(); b.newBoard(); } },
      { label: 'إغلاق', primary: true, fn: function (b) { b._closeModal(); } }
    ]);
  };

  /* ---------- save / load ---------- */

  Board.prototype.save = function () {
    if (!this.doc.id) this.doc.id = uid('bd');
    this.doc.updatedAt = new Date().getTime();
    if (!this.doc.title) this.doc.title = 'لوحة ' + formatDateShort(this.doc.date);
    this.store.set(STORE_PREFIX + 'doc.' + this.doc.id, JSON.stringify(this.doc));
    var idx = this.listSaved(), found = false;
    for (var i = 0; i < idx.length; i++) {
      if (idx[i].id === this.doc.id) {
        idx[i].title = this.doc.title;
        idx[i].date = this.doc.date;
        idx[i].updatedAt = this.doc.updatedAt;
        idx[i].pitch = this.doc.pitch;
        found = true;
      }
    }
    if (!found) idx.push({ id: this.doc.id, title: this.doc.title, date: this.doc.date,
      updatedAt: this.doc.updatedAt, pitch: this.doc.pitch });
    this.store.set(STORE_PREFIX + 'index', JSON.stringify(idx));
    this.titleInput.value = fixBidi(this.doc.title);
    if (typeof this.opts.onSave === 'function') {
      try { this.opts.onSave(JSON.parse(JSON.stringify(this.doc))); } catch (e) {}
    }
    this.toast('اتحفظت');
    return this.doc;
  };

  Board.prototype.deleteSaved = function (id) {
    this.store.remove(STORE_PREFIX + 'doc.' + id);
    var idx = this.listSaved(), out = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].id !== id) out.push(idx[i]);
    this.store.set(STORE_PREFIX + 'index', JSON.stringify(out));
  };

  Board.prototype.load = function (id) {
    var raw = this.store.get(STORE_PREFIX + 'doc.' + id);
    if (!raw) { this.toast('اللوحة مش موجودة'); return false; }
    var doc;
    try { doc = normalizeDoc(JSON.parse(raw)); } catch (e) { return false; }
    this.setDoc(doc);
    this.toast('اتفتحت');
    return true;
  };

  Board.prototype.newBoard = function () {
    this.setDoc(emptyDoc(this.doc.pitch));
    this.toast('لوحة جديدة');
  };

  Board.prototype.getDoc = function () {
    return JSON.parse(JSON.stringify(this.doc));
  };

  Board.prototype.setDoc = function (doc) {
    this.doc = normalizeDoc(doc);
    this.sel = null;
    this.undoStack.length = 0;
    this.redoStack.length = 0;
    this.titleInput.value = fixBidi(this.doc.title);
    this._layout();
    this._afterChange();
  };

  Board.prototype._readDraft = function () {
    var raw = this.store.get(STORE_PREFIX + 'draft');
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  };

  /* ---------- PNG export ---------- */

  Board.prototype.exportPng = function (o) {
    o = o || {};
    var t0 = nowMs();
    var doc = this.doc;
    var p = PITCHES[doc.pitch] || PITCHES.full;
    var baseW = o.width || 1080;
    var pad = Math.round(baseW * 0.044);
    var mp = Math.round(baseW * 0.015);
    var vert = o.orient === 'v' ? true : (o.orient === 'h' ? false :
      (this.view ? !!this.view.vert : (p.h > p.w)));
    var ratio = vert ? (p.w / p.h) : (p.h / p.w);
    var pitchW = baseW - 2 * pad - 2 * mp;
    var pitchH = pitchW * ratio;
    var maxPitchH = vert ? 1450 : 1200;
    if (pitchH > maxPitchH) { pitchH = maxPitchH; pitchW = Math.round(pitchH / ratio); }
    var W = pitchW + 2 * mp + 2 * pad;
    var titleFont = Math.round(W * 0.040);
    var dateFont = Math.round(W * 0.026);
    var footFont = Math.round(W * 0.021);

    var cv = document.createElement('canvas');
    var ctx = cv.getContext('2d');

    var title = fixBidi((doc.title || 'لوحة تكتيك').replace(/\s+/g, ' '));
    ctx.font = '700 ' + titleFont + 'px ' + FONT_HEAD;
    var titleLines = wrapText(ctx, title, W - pad * 2).slice(0, 2);
    var headerH = Math.round(pad * 0.55 + titleLines.length * titleFont * 1.24 + dateFont * 1.9 + pad * 0.35);
    var footH = Math.round(pad * 0.6 + footFont * 1.7);
    var H = Math.round(headerH + pitchH + 2 * mp + footH);

    cv.width = W;
    cv.height = H;
    ctx = cv.getContext('2d');

    ctx.fillStyle = C.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = C.ink;
    ctx.font = '700 ' + titleFont + 'px ' + FONT_HEAD;
    var ty = Math.round(pad * 0.55 + titleFont);
    for (var i = 0; i < titleLines.length; i++) {
      ctx.fillText(titleLines[i], W - pad, ty + i * titleFont * 1.24);
    }
    ctx.fillStyle = C.inkSoft;
    ctx.font = '600 ' + dateFont + 'px ' + FONT_BODY;
    var dy = ty + (titleLines.length - 1) * titleFont * 1.24 + dateFont * 1.7;
    ctx.fillText(formatDateAr(doc.date), W - pad, dy);

    ctx.textAlign = 'left';
    ctx.fillStyle = C.accent;
    ctx.font = '700 ' + dateFont + 'px ' + FONT_HEAD;
    ctx.fillText(p.long, pad, dy);

    ctx.fillStyle = C.accent;
    ctx.fillRect(pad, headerH - Math.round(pad * 0.22), W - pad * 2, Math.max(2, Math.round(W * 0.0035)));

    ctx.save();
    var view;
    if (vert) {
      ctx.translate(pad + mp + pitchW, headerH + mp);
      ctx.rotate(Math.PI / 2);
      view = { x: 0, y: 0, w: pitchH, h: pitchW, vert: true };
    } else {
      view = { x: pad + mp, y: headerH + mp, w: pitchW, h: pitchH, vert: false };
    }
    paintScene(ctx, view, doc);
    ctx.restore();

    ctx.textAlign = 'right';
    ctx.fillStyle = C.ink;
    ctx.font = '700 ' + footFont + 'px ' + FONT_HEAD;
    ctx.fillText('مِضمار', W - pad, H - Math.round(pad * 0.42));
    ctx.textAlign = 'left';
    ctx.fillStyle = C.inkSoft;
    ctx.font = '600 ' + footFont + 'px ' + FONT_BODY;
    ctx.fillText('بورد التكتيك', pad, H - Math.round(pad * 0.42));

    var url = cv.toDataURL('image/png');
    var ms = nowMs() - t0;
    var out = {
      dataUrl: url,
      width: W,
      height: H,
      ms: Math.round(ms * 10) / 10,
      bytes: Math.round(url.length * 0.75),
      orient: vert ? 'v' : 'h',
      filename: 'midmar-board-' + (doc.id || 'draft') + '.png'
    };
    if (typeof this.opts.onExport === 'function') {
      try { this.opts.onExport(out); } catch (e) {}
    }
    return out;
  };

  Board.prototype.share = function () {
    var out = this.exportPng();
    if (typeof this.opts.onShare === 'function') {
      try { this.opts.onShare(out.dataUrl, out.filename, out); } catch (e) {}
      return out;
    }
    var a = document.createElement('a');
    a.href = out.dataUrl;
    a.download = out.filename;
    a.setAttribute('download', out.filename);
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); }, 0);
    this.toast('الصورة جاهزة · ' + toAr(out.width) + '×' + toAr(out.height));
    return out;
  };

  Board.prototype.destroy = function () {
    this._destroyed = true;
    if (this._raf) caf(this._raf);
    if (this._saveTimer) clearTimeout(this._saveTimer);
    if (this._toastTimer) clearTimeout(this._toastTimer);
    if (this._ro && this._ro.disconnect) this._ro.disconnect();
    if (this._onResize) window.removeEventListener('resize', this._onResize, false);
    if (this.el && this.el.parentNode) this.el.parentNode.removeChild(this.el);
  };

  /* ---------- public surface ---------- */

  return {
    version: VERSION,
    mount: function (el, options) { return new Board(el, options); },
    PITCHES: PITCHES,
    toArabicDigits: toAr,
    fixBidi: fixBidi,
    wrapText: wrapText,
    formatDateAr: formatDateAr,
    emptyDoc: emptyDoc,
    storageKeyPrefix: STORE_PREFIX
  };
}));
