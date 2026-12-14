/* مِضمار — محرك رسم التمرين (0.27.0): ملعب حقيقي، لاعبين مرقّمين، أقماع، كورة، أسهم، مرمى بشبكة.
   كل عنصر مرسوم جاي من بيانات التمرين نفسه؛ والسطر تحت الرسم بيتكتب من اللي اترسم فعلًا. */
(function () {
  var W = 380, H = 248, PAD = 12, SEQ = 0;
  function dark() { return !!(typeof window !== "undefined" && window.MDM_C); }
  function colA() { return "#F07827"; }
  function colB() { return "#3E3A34"; }
  function pitch1() { return "#fbf6ea"; }
  function pitch2() { return "#efe6d2"; }

  function r1(x) { return Math.round(x * 10) / 10; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function model(d) {
    if (window.MIDMAR_DRILL_MODEL) { try { return window.MIDMAR_DRILL_MODEL(d); } catch (e) {} }
    return null;
  }

  function defs(uid) {
    return '<defs>' +
      '<linearGradient id="gr' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + pitch1() + '"/><stop offset="1" stop-color="' + pitch2() + '"/></linearGradient>' +
      '<pattern id="net' + uid + '" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0 L4 0 M0 0 L0 4" stroke="#b9ab8e" stroke-width="0.7" opacity="0.9"/></pattern>' +
      '<marker id="ar' + uid + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#F07827"/></marker>' +
      '<marker id="ad' + uid + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#F07827"/></marker>' +
      '</defs>';
  }

  function player(x, y, num, team, cols) {
    var fill = (cols && cols[team]) || (team === 0 ? colA() : colB());
    var txt = (num === "" || num === null || num === undefined) ? "" :
      '<text x="' + r1(x) + '" y="' + r1(y + 3.4) + '" text-anchor="middle" font-family="IBM Plex Sans Arabic,system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFF8EE">' + num + '</text>';
    return '<g class="pl"><circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="10.5" fill="' + fill + '" stroke="#1a1a1c" stroke-width="1.6"/>' + txt + '</g>';
  }

  function cone(x, y) {
    return '<g class="cn"><ellipse cx="' + r1(x) + '" cy="' + r1(y + 4.6) + '" rx="5.2" ry="1.6" fill="#1a1a1c" opacity="0.35"/>' +
      '<path d="M' + r1(x) + ' ' + r1(y - 6) + ' L' + r1(x + 4.8) + ' ' + r1(y + 4) + ' L' + r1(x - 4.8) + ' ' + r1(y + 4) + ' z" fill="#E8871E" stroke="#B65F0C" stroke-width="0.9"/>' +
      '<path d="M' + r1(x - 2.2) + ' ' + r1(y - 1.2) + ' L' + r1(x + 2.2) + ' ' + r1(y - 1.2) + '" stroke="#FFF3E0" stroke-width="1.1"/></g>';
  }

  function ball(x, y, path) {
    var core = '<circle r="5" fill="#FFFFFF" stroke="#1a1a1c" stroke-width="1.2"/><circle r="1.6" fill="#1a1a1c" opacity="0.85"/>';
    if (path) return '<g class="bl"><g>' + core + '<animateMotion dur="0.8s" begin="0.1s" repeatCount="1" fill="freeze" path="' + path + '"/></g></g>';
    return '<g class="bl"><g transform="translate(' + r1(x) + ',' + r1(y) + ')">' + core + '</g></g>';
  }

  function goal(x, y, dir, kind, uid) {
    if (kind === "cone") return cone(x, y - 7) + cone(x, y + 7);
    var w = 7, h = 26, gx = dir > 0 ? x : x - w;
    return '<g class="gl"><rect x="' + r1(gx) + '" y="' + r1(y - h / 2) + '" width="' + w + '" height="' + h + '" fill="url(#net' + uid + ')" stroke="#b9ab8e" stroke-width="1.6"/>' +
      '<line x1="' + r1(gx + (dir > 0 ? 0 : w)) + '" y1="' + r1(y - h / 2) + '" x2="' + r1(gx + (dir > 0 ? 0 : w)) + '" y2="' + r1(y + h / 2) + '" stroke="#FFF8EE" stroke-width="2.4"/></g>';
  }

  function arrow(d, dashed, uid) {
    return '<path class="fa" pathLength="1" d="' + d + '" fill="none" stroke="' + (dashed ? "#FFE0B2" : "#FFF6E6") + '" stroke-width="2" stroke-linecap="round"' +
      ' marker-end="url(#' + (dashed ? "ad" : "ar") + uid + ')"/>';
  }

  function pitch(x, y, w, h, s, uid, withGoals) {
    var g = '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="6" fill="url(#gr' + uid + ')" stroke="#c9bda3" stroke-width="2"/>';
    var st = w / 6, si;
    for (si = 0; si < 6; si += 2) {
      g += '<rect x="' + r1(x + si * st) + '" y="' + r1(y) + '" width="' + r1(st) + '" height="' + r1(h) + '" fill="#FFFFFF" opacity="0.045"/>';
    }
    var cy = y + h / 2, cx = x + w / 2;
    if (s.fullPitch) {
      g += '<line x1="' + r1(cx) + '" y1="' + r1(y) + '" x2="' + r1(cx) + '" y2="' + r1(y + h) + '" stroke="#c9bda3" stroke-width="1.6"/>';
      g += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(Math.min(w, h) * 0.16) + '" fill="none" stroke="#c9bda3" stroke-width="1.6"/>';
      g += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="1.8" fill="#f6f2e9"/>';
      var pw = w * 0.14, ph = h * 0.52;
      g += '<rect x="' + r1(x) + '" y="' + r1(cy - ph / 2) + '" width="' + r1(pw) + '" height="' + r1(ph) + '" fill="none" stroke="#c9bda3" stroke-width="1.6"/>';
      g += '<rect x="' + r1(x + w - pw) + '" y="' + r1(cy - ph / 2) + '" width="' + r1(pw) + '" height="' + r1(ph) + '" fill="none" stroke="#c9bda3" stroke-width="1.6"/>';
    } else if (s.shape === "circle") {
      g += '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(Math.min(w, h) * 0.33) + '" fill="none" stroke="#c9bda3" stroke-width="1.5" stroke-dasharray="6 5"/>';
    } else if (s.shape === "rect") {
      g += '<rect x="' + r1(x + w * 0.28) + '" y="' + r1(y + h * 0.28) + '" width="' + r1(w * 0.44) + '" height="' + r1(h * 0.44) + '" fill="none" stroke="#c9bda3" stroke-width="1.5" stroke-dasharray="6 5"/>';
    }
    if (withGoals) {
      if (s.goals === 1) g += goal(x + w - 8, cy, 1, s.goalKind, uid);
      else if (s.goals >= 2) {
        g += goal(x + 8, cy, -1, s.goalKind, uid);
        g += goal(x + w - 8, cy, 1, s.goalKind, uid);
        if (s.goals >= 3) g += goal(cx, y + 12, 1, s.goalKind, uid);
        if (s.goals >= 4) g += goal(cx, y + h - 12, 1, s.goalKind, uid);
      }
    }
    return g;
  }

  function colorName(hex) {
    var h = String(hex || "").replace("#", "");
    if (h.length !== 6) return "";
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    if (g >= r && g >= b) return "الأخضر";
    if (r >= g && r >= b) return "الأحمر";
    if (b >= r && b >= g) return "الأزرق";
    return "";
  }

  function coneWord(n) {
    if (n === 1) return "قمع واحد";
    if (n === 2) return "قمعان";
    if (n >= 3 && n <= 10) return n + " أقماع";
    return n + " قمع";
  }

  function build(d) {
    var M = model(d);
    if (!M) return null;
    var s = M.setup || {}, act = M.action || null;
    var uid = ++SEQ;
    var n = Math.max(1, Math.min(s.pitches || 1, 4));
    var cols = n === 1 ? 1 : 2, rows = Math.ceil(n / cols), gap = 10;
    var cw = (W - PAD * 2 - gap * (cols - 1)) / cols;
    var ch = (H - PAD * 2 - gap * (rows - 1)) / rows;
    var g = "", i, gx, gy, k, px, py;
    var drawn = { cones: 0, goals: 0, ball: false };
    var known = !!(s.teams && s.teams[0] && s.teams[1]);
    var nA = 0, nB = 0, posA = [], posB = [];

    for (i = 0; i < n; i++) {
      gx = PAD + (i % cols) * (cw + gap);
      gy = PAD + Math.floor(i / cols) * (ch + gap);
      g += pitch(gx, gy, cw, ch, s, uid, i === 0);
      if (i === 0) drawn.goals = s.goals || 0;
      var a = known ? Math.max(1, Math.min(s.teams[0], 8)) : 2;
      var b = known ? Math.max(1, Math.min(s.teams[1], 8)) : 2;
      var cy = gy + ch / 2;
      var cnt = Math.max(a, b);
      var step = cnt > 1 ? Math.min(ch * 0.20, (ch - 30) / (cnt - 1)) : 0;
      var pa = [], pb = [];
      for (k = 0; k < a; k++) pa.push([gx + cw * 0.24, cy + (k - (a - 1) / 2) * step]);
      for (k = 0; k < b; k++) pb.push([gx + cw * 0.74, cy + (k - (b - 1) / 2) * step]);
      for (k = 0; k < pa.length; k++) g += player(pa[k][0], pa[k][1], known ? k + 1 : "", 0, s.teamColors);
      for (k = 0; k < pb.length; k++) g += player(pb[k][0], pb[k][1], known ? k + 1 : "", 1, s.teamColors);
      if (i === 0) { nA = a; nB = b; posA = pa; posB = pb; }
      if (s.gates > 0) {
        var gc = Math.min(s.gates, 4);
        for (k = 0; k < gc; k++) { px = gx + cw * (0.30 + k * (0.40 / Math.max(gc - 1, 1))); py = cy; g += cone(px, py - 9) + cone(px, py + 9); drawn.cones += 2; }
      } else if (s.cones > 0) {
        var cc = Math.min(s.cones, 4);
        if (cc === 4) { g += cone(gx + 10, gy + 10) + cone(gx + cw - 10, gy + 10) + cone(gx + 10, gy + ch - 10) + cone(gx + cw - 10, gy + ch - 10); drawn.cones += 4; }
        else { for (k = 0; k < cc; k++) { g += cone(gx + cw * (0.34 + k * 0.16), gy + ch * 0.18); drawn.cones++; } }
      }
    }

    var sent = "";
    if (act && posA.length && posB.length) {
      var ia = Math.floor((posA.length - 1) / 2), ib = Math.floor((posB.length - 1) / 2);
      var A0 = posA[ia], B0 = posB[ib];
      var f0 = (s.teamColors && s.teamColors[0]) || colA(), f1 = (s.teamColors && s.teamColors[1]) || colB();
      var c0 = colorName(f0), c1 = colorName(f1);
      var L0 = c0 ? "اللاعب " + c0 : "لاعب الفريق الأول";
      var L1 = c1 ? "اللاعب " + c1 : "لاعب الفريق التاني";
      var whoA = known ? L0 + " رقم " + (ia + 1) : "الفريق الأول";
      var whoB = known ? L1 + " رقم " + (ib + 1) : "الفريق التاني";
      if (act.id === "pass") {
        var pd = "M" + r1(A0[0]) + "," + r1(A0[1]) + " Q" + r1((A0[0] + B0[0]) / 2) + "," + r1((A0[1] + B0[1]) / 2 - ch * 0.20) + " " + r1(B0[0]) + "," + r1(B0[1]);
        g += arrow(pd, false, uid); g += ball(A0[0], A0[1], pd); drawn.ball = true;
        sent = "تمريرة من " + whoA + " إلى " + whoB + " — من اليسار لليمين";
      } else if (act.id === "shoot") {
        var tx = PAD + cw - 16;
        var sd = "M" + r1(B0[0]) + "," + r1(B0[1]) + " L" + r1(tx) + "," + r1(B0[1]);
        g += arrow(sd, false, uid); g += ball(B0[0], B0[1], sd); drawn.ball = true;
        sent = "تسديد من " + whoB + " ناحية المرمى";
      } else if (act.id === "dribble") {
        var mx = A0[0] + (B0[0] - A0[0]) * 0.55, my = A0[1] + (B0[1] - A0[1]) * 0.55;
        var dd = "M" + r1(A0[0]) + "," + r1(A0[1]) + " Q" + r1((A0[0] + mx) / 2) + "," + r1((A0[1] + my) / 2 - ch * 0.14) + " " + r1(mx) + "," + r1(my);
        g += arrow(dd, true, uid); g += ball(A0[0], A0[1], dd); drawn.ball = true;
        sent = "مراوغة من " + whoA + " ناحية " + whoB;
      } else if (act.id === "press") {
        var pd2 = "M" + r1(B0[0]) + "," + r1(B0[1]) + " L" + r1(A0[0] + 18) + "," + r1(A0[1]);
        g += arrow(pd2, true, uid); g += ball(A0[0] - 14, A0[1], null); drawn.ball = true;
        sent = "ضغط من " + whoB + " على " + whoA + " اللي معاه الكورة";
      } else {
        g += ball(A0[0] - 14, A0[1], null); drawn.ball = true;
        sent = "تحرك اللاعبين بدون كورة";
      }
    }

    var cap = [];
    cap.push(n === 1 ? "ملعب واحد" : (n === 2 ? "ملعبان" : n + " ملاعب"));
    if (known) cap.push(nA + " ضد " + nB);
    if (drawn.goals) {
      var gk = s.goalKind === "cone" ? " صغير" : "";
      if (drawn.goals === 1) cap.push("مرمى واحد" + gk);
      else if (drawn.goals === 2) cap.push("مرميان" + (gk ? " صغيران" : ""));
      else cap.push(drawn.goals + " مرامي" + (gk ? " صغيرة" : ""));
    }
    if (drawn.cones) cap.push(s.conesGuessed ? "أقماع على الزوايا" : coneWord(drawn.cones));
    if (drawn.ball) cap.push("الكورة");
    if (sent) cap.push(sent);
    if (!known) { cap.push("رسم توضيحي"); cap.push("الأعداد في خطوات التمرين"); }

    cap = cap.map(function (x) { return String(x).split(/[\s\u00A0]*—[\s\u00A0]*/).join(" · "); });
    var svg = '<svg class="figsvg" viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="auto" role="img" aria-label="' + esc(cap.join(" · ")) + '">' + defs(uid) + g + '</svg>';
    return { svg: svg, caption: cap.join(" · ") };
  }

  window.MIDMAR_DRILL_FIG = function (d) {
    var r = build(d);
    if (!r) return "";
    return ('<div class="figpanel">' + r.svg + '<div class="figcap">' + esc(r.caption) + '</div></div>').replace(/[\s\u00A0\u200e\u200f]*—[\s\u00A0\u200e\u200f]*/g, " · ");
  };
  window.MIDMAR_DRILL_FIG_RAW = function (d) { var r = build(d); return r ? r.svg : ""; };
})();
