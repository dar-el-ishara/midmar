/* مِضمار — رسم التمرين من خطوات التمرين نفسها.
   كل عنصر في الرسم مذكور في الخطوات: المساحة، عدد الملاعب/الساحات، المرامي أو الأهداف ونوعها،
   الأقماع والبوابات، تقسيم الفرق، وعدد اللاعبين في كل ساحة.
   الحركة المتحركة تظهر بس لو الخطوات نفسها بتقول الحركة؛ ولو وصفت الشكل بس،
   الرسم يبقى تخطيط ساكن ومكتوب تحته إن الحركة التفصيلية في الخطوات.
   ولو الخطوات مفيهاش لا شكل ولا حركة، مفيش رسم خالص. */
(function () {
  var AR_D = { "٠": 0, "١": 1, "٢": 2, "٣": 3, "٤": 4, "٥": 5, "٦": 6, "٧": 7, "٨": 8, "٩": 9 };
  var WORDN = { "واحد": 1, "اتنين": 2, "اثنين": 2, "تلاتة": 3, "ثلاثة": 3, "اربعة": 4, "أربعة": 4, "خمسة": 5, "ستة": 6, "سبعة": 7, "تمانية": 8, "ثمانية": 8, "تسعة": 9, "عشرة": 10, "حداشر": 11, "احداشر": 11, "اتناشر": 12 };

  function latin(s) { return String(s == null ? "" : s).replace(/[٠-٩]/g, function (c) { return String(AR_D[c]); }); }
  function plain(s) {
    return latin(s)
      .replace(/[٠-٩]/g, function (c) { return String(AR_D[c]); })
      .replace(/[‏‎؜‪-‮]/g, "")
      .replace(/[  \t]/g, " ")
      .replace(/(واحد|اتنين|اثنين|تلاتة|ثلاثة|اربعة|أربعة|خمسة|ستة|سبعة|تمانية|ثمانية|تسعة|عشرة|حداشر|احداشر|اتناشر)/g, function (w) { return String(WORDN[w]); })
      .replace(/\s+/g, " ")
      .trim();
  }
  function flat(v) {
    if (v == null) return "";
    if (Object.prototype.toString.call(v) === "[object Array]") return v.map(flat).join(" · ");
    if (typeof v === "object") return Object.keys(v).map(function (k) { return flat(v[k]); }).join(" · ");
    return plain(v);
  }

  /* ---------- الحركة: من فعل مذكور في الخطوات ---------- */
  var ACTION = [
    { id: "shoot", label: "تسديد على المرمى", keys: ["تسديد", "يسدد", "تسدد", "سدد", "التسديد"] },
    { id: "press", label: "ضغط واسترجاع", keys: ["ضغط", "يضغط", "استرجاع", "افتكاك"] },
    { id: "rondo", label: "استحواذ وتدوير", keys: ["استحواذ", "روندو", "تدوير"] },
    { id: "dribble", label: "مراوغة وتغيير اتجاه", keys: ["يدربج", "درِبل", "دربل", "مراوغة", "تحكم بالكرة"] },
    { id: "pass", label: "تمرير", keys: ["تمرير", "يمرر", "باص", "يمرّر"] },
    { id: "movement", label: "حركة بدون كورة", keys: ["يجروا", "جري", "رشاقة", "مطاردة"] }
  ];
  function actionOf(t) {
    for (var i = 0; i < ACTION.length; i++) {
      for (var j = 0; j < ACTION[i].keys.length; j++) {
        if (t.indexOf(ACTION[i].keys[j]) >= 0) return ACTION[i];
      }
    }
    return null;
  }

  /* ---------- الشكل: من خطوات التمرين ---------- */
  function setupOf(d) {
    var t = plain(flat(d.steps));
    var s = { pitches: 1, goals: 0, goalKind: "", teams: null, perPitch: 0, gates: 0, cones: 0, shape: "", areaText: "", dims: "" };

    var mp = t.match(/(\d+)\s*(ملاعب|ساحات|ساحة|ملعب)/);
    if (mp) s.pitchWord = mp[2] === "ساحات" || mp[2] === "ساحة" ? "ساحات" : "ملاعب";
    if (mp) s.pitches = Math.max(1, Math.min(parseInt(mp[1], 10), 6));
    else if (/ملعبين|ملعبان|ساحتين/.test(t)) s.pitches = 2;

    if (/أهداف|هدف|مرامي|مرمى|مرميين/.test(t)) {
      var big = /(?:هدف|مرمى)\S*\s*(?:كبير|قانوني)/.test(t) || /(?:كبير|قانوني)\S*\s*(?:هدف|مرمى)/.test(t);
      var small = /(هدفين|مرميين|هدف\S*\s*صغير|أهداف صغيرة|مرامي صغيرة|أهداف قمعية|مرامي قمعية|قمعين)/.test(t);
      var four = /(4|أربع)\s*(?:أهداف|مرامي)/.test(t);
      var three = /(3|تلاتة|ثلاثة)\s*(?:أهداف|مرامي)/.test(t);
      var plural = /مرميين|مرامي|أهداف|هدفين|قمعين|هدف\S*\s*صغير/.test(t);
      if (!plural && !big && !small) { s.goals = 1; s.goalKind = "big"; }
      else if (big && small) { s.goals = 3; s.goalKind = "mixed"; }
      else if (four) { s.goals = 4; s.goalKind = small ? "cone" : "big"; }
      else if (three) { s.goals = 3; s.goalKind = small ? "cone" : "big"; }
      else if (small) { s.goals = 2; s.goalKind = "cone"; }
      else { s.goals = 2; s.goalKind = "big"; }
    }
    s.fullPitch = /ملعب كامل|نصف الملعب|ملعب قانوني/.test(t);

    /* أول مصدر: عدد اللاعبين المكتوب في بيانات التمرين نفسه ("6 ضد 6") */
    var pf = plain(flat(d.players)).match(/(\d+)\s*ضد\s*(\d+)/);
    if (pf) {
      var pa1 = parseInt(pf[1], 10), pb1 = parseInt(pf[2], 10);
      if (pa1 >= 1 && pa1 <= 11 && pb1 >= 1 && pb1 <= 11) s.teams = [pa1, pb1];
    }
    /* عدد اللاعبين لكل فريق: بس لو النص بيقولها صراحة */
    if (!s.teams) {
      var tf = t.match(/فريقين\s*[×x*]\s*(\d+)/) || t.match(/كل\s*فريق\s*(\d+)\s*لاعب/) || t.match(/(\d+)\s*لاعب\w*\s*لكل\s*فريق/);
      if (tf) { var nf = parseInt(tf[1], 10); if (nf >= 2 && nf <= 11) s.teams = [nf, nf]; }
    }
    /* "6 لاعبين أخضر ... و6 لاعبين أحمر": عددين متساويين والنص بيقسّم فعلاً */
    if (!s.teams) {
      var tw = t.match(/(\d+)\s*لاعب. {0,45}?و\s*(\d+)\s*لاعب/);
      if (tw) {
        var x1 = parseInt(tw[1], 10), x2 = parseInt(tw[2], 10);
        if (x1 === x2 && x1 >= 2 && x1 <= 11 && /قسم|قسّم|نصفين|نصين|فريقين|مجموعتين/.test(t)) s.teams = [x1, x2];
      }
    }
    /* أكتر من ملعب: لازم النص يقول عدد اللاعبين في كل ملعب، وإلا منرسمش أعداد */
    if (s.teams && s.pitches > 1) {
      var ppp = plain(flat(d.players)).match(/(\d+)\s*ضد\s*(\d+)\s*على\s*كل/) || t.match(/(\d+)\s*ضد\s*(\d+)\s*على\s*كل\s*(ملعب|ساحة)/);
      if (ppp) s.teams = [parseInt(ppp[1], 10), parseInt(ppp[2], 10)];
      else s.teams = null;
    }
    /* لو ملعب واحد: مجموع الفريقين لازم يوافق عدد اللاعبين المكتوب في التمرين (± حارس لكل فريق) */
    if (s.teams && s.pitches === 1) {
      var pm = plain(flat(d.players)).match(/^(\d+)/);
      if (pm) {
        var tot = parseInt(pm[1], 10), sum = s.teams[0] + s.teams[1];
        if (tot >= 4 && Math.abs(sum - tot) > 2) s.teams = null;
      }
    }
    if (/أخضر/.test(t) && /أحمر/.test(t)) { s.teamLabels = ["البرتقالي", "الأحمر"]; s.teamColors = (typeof window !== "undefined" && window.MDM_C) ? ["#F07827", "#F6F2E9"] : ["#c4691b", "#E9E2D4"]; }

    var pp = t.match(/كل\s*(?:ساحة|ملعب)\s*(\d+)\s*لاعب/);
    if (pp) s.perPitch = parseInt(pp[1], 10);

    var gp = t.match(/(\d+)\s*بواب/); if (gp) s.gates = parseInt(gp[1], 10);
    var cp = t.match(/(\d+)\s*أقماع|أقماع\s*(\d+)/); if (cp) s.cones = parseInt(cp[1] || cp[2], 10);
    if (!s.cones && /أقماع|قمع/.test(t)) { s.cones = 4; s.conesGuessed = true; }

    if (/دايرة|دائرة/.test(t)) s.shape = "circle";
    else if (/مربع/.test(t)) s.shape = "square";
    else if (/مستطيل/.test(t)) s.shape = "rect";

    /* المساحة: أرقام من الخطوات، وإلا نص المساحة الوصفي زي ما هو */
    var sd = t.match(/مساحة\s*(\d+(?:\.\d+)?)\s*(?:في|x|×)\s*(\d+(?:\.\d+)?)/) ||
      t.match(/(\d+(?:\.\d+)?)\s*(?:في|x|×)\s*(\d+(?:\.\d+)?)\s*(?:م|متر|ياردة|يارد)/);
    if (sd) s.dims = sd[1] + "×" + sd[2];

    var areaRaw = plain(flat(d.area));
    if (!s.dims && areaRaw) {
      var ad = areaRaw.match(/(\d+(?:\.\d+)?)\s*(?:في|x|×)\s*(\d+(?:\.\d+)?)/);
      if (ad) s.dims = ad[1] + "×" + ad[2];
    }
    if (s.dims) s.areaText = "المساحة " + s.dims;
    else if (areaRaw) {
      var first = areaRaw.split(/[—–\-·]/)[0].replace(/\s+/g, " ").trim();
      if (first.length > 58) first = first.slice(0, 58).replace(/\s+\S*$/, "");
      s.areaText = "المساحة " + first;
    }
    return s;
  }

  /* ---------- الرسم ---------- */
  var W = 360, H = 230, PAD = 12;

  function dot(x, y, fill) {
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5.4" fill="' + (fill || "#20303f") + '" stroke="#fff" stroke-width="1.1"/>';
  }
  function ballGroup(path, dur) {
    return '<circle r="4.3" fill="#fff" stroke="#111" stroke-width="1.5"><animateMotion dur="' + (dur || 2.8) + 's" repeatCount="indefinite" path="' + path + '"/></circle>';
  }
  function cone(x, y, col) {
    return '<path d="M' + x.toFixed(1) + ' ' + (y - 4.6).toFixed(1) + ' L' + (x + 4.4).toFixed(1) + ' ' + (y + 3.8).toFixed(1) + ' L' + (x - 4.4).toFixed(1) + ' ' + (y + 3.8).toFixed(1) + ' z" fill="' + (col || "#b8621b") + '"/>';
  }
  function goalMark(x, y, kind) {
    if (kind === "big") {
      return '<rect x="' + (x - 1.8).toFixed(1) + '" y="' + (y - 10).toFixed(1) + '" width="3.6" height="20" fill="none" stroke="#F07827" stroke-width="2.4"/>';
    }
    return cone(x - 5, y, "#F07827") + cone(x + 5, y, "#F07827");
  }

  function pitchBox(x, y, w, h, s, animate) {
    var g = '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="5" fill="#f6f2e9" stroke="#F07827" stroke-width="1.5"/>';
    var cy = y + h / 2;

    if (s.shape === "circle") {
      g += '<circle cx="' + (x + w / 2).toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + (Math.min(w, h) * 0.33).toFixed(1) + '" fill="none" stroke="#F07827" stroke-width="1.3" stroke-dasharray="5 4"/>';
    } else if (s.shape === "rect") {
      g += '<rect x="' + (x + w * 0.30).toFixed(1) + '" y="' + (y + h * 0.30).toFixed(1) + '" width="' + (w * 0.40).toFixed(1) + '" height="' + (h * 0.40).toFixed(1) + '" fill="none" stroke="#F07827" stroke-width="1.2" stroke-dasharray="5 4"/>';
    } else if (s.fullPitch) {
      g += '<line x1="' + (x + w / 2).toFixed(1) + '" y1="' + y.toFixed(1) + '" x2="' + (x + w / 2).toFixed(1) + '" y2="' + (y + h).toFixed(1) + '" stroke="#e3d2b6" stroke-width="1.1"/>';
    }

    if (s.goals === 1) {
      g += goalMark(x + w - 3, cy, s.goalKind);
    } else if (s.goalKind === "mixed") {
      g += goalMark(x + w - 3, cy, "big");
      g += cone(x + w / 2, y + 4, "#F07827") + cone(x + w / 2 + 10, y + 4, "#F07827");
      g += cone(x + w / 2, y + h - 4, "#F07827") + cone(x + w / 2 + 10, y + h - 4, "#F07827");
    } else {
      if (s.goals >= 2) { g += goalMark(x + 3, cy, s.goalKind); g += goalMark(x + w - 3, cy, s.goalKind); }
      if (s.goals >= 3) { g += goalMark(x + w / 2, y + 3, s.goalKind); }
      if (s.goals >= 4) { g += goalMark(x + w / 2, y + h - 3, s.goalKind); }
    }

    var a = s.teams ? s.teams[0] : 0, b = s.teams ? s.teams[1] : 0;
    if (!a && !b && s.perPitch) { a = Math.max(1, Math.round(s.perPitch * 0.7)); b = Math.max(1, s.perPitch - a); }
    var i, px, py;
    if (!a && !b) {
      var tot = Math.min(s.perPitch || 4, 6);
      for (i = 0; i < tot; i++) {
        px = x + w * (0.30 + (i % 3) * 0.20);
        py = cy + (i < 3 ? -h * 0.16 : h * 0.16);
        g += dot(px, py, "#20303f");
      }
    } else {
      if (!a) a = 1;
      if (!b) b = 1;
      for (i = 0; i < Math.min(a, 6); i++) {
        px = x + w * (0.22 + (i % 2) * 0.12);
        py = cy + (i - (Math.min(a, 6) - 1) / 2) * (h * 0.26);
        g += dot(px, py, "#20303f");
      }
      for (i = 0; i < Math.min(b, 6); i++) {
        px = x + w * (0.78 - (i % 2) * 0.12);
        py = cy + (i - (Math.min(b, 6) - 1) / 2) * (h * 0.26);
        g += dot(px, py, "#8a4b12");
      }
    }

    if (s.gates > 0) {
      var k, gx, gy, cols = Math.min(s.gates, 4), rows = Math.ceil(Math.min(s.gates, 8) / cols);
      for (k = 0; k < Math.min(s.gates, 8); k++) {
        gx = x + w * (0.26 + (k % cols) * (0.48 / Math.max(cols - 1, 1)));
        gy = y + h * (0.26 + Math.floor(k / cols) * (0.48 / Math.max(rows - 1, 1)));
        g += cone(gx - 4, gy) + cone(gx + 4, gy);
      }
    } else if (s.cones > 0) {
      if (s.cones === 4) {
        g += cone(x + 6, y + 6) + cone(x + w - 6, y + 6) + cone(x + 6, y + h - 6) + cone(x + w - 6, y + h - 6);
      } else {
        for (k = 0; k < Math.min(s.cones, 6); k++) {
          gx = x + w * (0.28 + (k % 3) * 0.22);
          gy = y + h * (k < 3 ? 0.30 : 0.70);
          g += cone(gx, gy);
        }
      }
    }

    if (animate) {
      var p = "M" + (x + w * 0.24) + "," + cy + " C" + (x + w * 0.42) + "," + (y + h * 0.24) + " " + (x + w * 0.60) + "," + (y + h * 0.76) + " " + (x + w * 0.76) + "," + cy;
      g += ballGroup(p, 2.8);
    }
    return g;
  }

  function scene(s, act) {
    var g = "", i, cols, rows, cw, ch, gx, gy;
    var n = Math.max(1, Math.min(s.pitches, 6));
    cols = n === 1 ? 1 : (n <= 4 ? 2 : 3);
    rows = Math.ceil(n / cols);
    var gap = 8;
    cw = (W - PAD * 2 - gap * (cols - 1)) / cols;
    ch = (H - PAD * 2 - gap * (rows - 1)) / rows;
    for (i = 0; i < n; i++) {
      gx = PAD + (i % cols) * (cw + gap);
      gy = PAD + Math.floor(i / cols) * (ch + gap);
      g += pitchBox(gx, gy, cw, ch, s, !!act && i === 0);
    }
    return g;
  }

  window.MIDMAR_DRILL_MODEL = function (d) {
    var t = plain(flat(d.steps));
    return { setup: setupOf(d), action: actionOf(t) };
  };
  window.MIDMAR_DRILL_ANIM = function (d) {
    if (!d || !d.id) return "";
    var s = setupOf(d);
    var t = plain(flat(d.steps));
    var act = actionOf(t);
    var hasSetup = s.pitches > 1 || s.goals > 0 || s.gates > 0 || s.cones > 0 || !!s.shape || !!s.teams || !!s.perPitch;
    if (!act && !hasSetup) return "";   /* الخطوات مفيهاش شكل ولا حركة: مفيش رسم */

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" xmlns="http://www.w3.org/2000/svg" style="display:block;border-radius:14px;background:#f6f2e9">' +
      scene(s, act) + '</svg>';

    var meta = [];
    if (s.areaText) meta.push(s.areaText);
    if (s.pitches > 1) meta.push(s.pitches + " " + (s.pitchWord || "ملاعب"));
    if (s.teams) meta.push("الفرق " + s.teams[0] + " ضد " + s.teams[1]);
    else if (s.perPitch) meta.push(s.perPitch + " لاعبين في كل " + ((s.pitchWord || "ملاعب") === "ساحات" ? "ساحة" : "ملعب"));
    if (s.goals) meta.push((s.goals === 1 ? (s.goalKind === "cone" ? "هدف قمعي واحد" : "مرمى كبير واحد") : s.goals + (s.goalKind === "mixed" ? " مرامي: كبير + هدفين قمعيين" : s.goalKind === "cone" ? " أهداف قمعية" : " مرامي كبيرة")));
    if (s.gates) meta.push(s.gates + " بوابات");
    else if (s.cones) meta.push(s.cones === 4 ? "أقماع على الزوايا" : s.cones + " أقماع");
    if (!meta.length) meta.push("اللاعبون");

    var head = '<div class="section-title"><h2>' + (act ? "الرسم المتحرك" : "تخطيط التمرين") + '</h2>' +
      (act ? '<span class="muted">حركة: ' + act.label + '</span>' : '') + '</div>';
    var note = act
      ? "الرسم مبني على خطوات التمرين: المساحة واللاعبين" +
        (s.goals ? " والمرامي" : "") + ((s.gates || s.cones) ? " والأقماع" : "") + " اللي في خطواته. "
      : "تخطيط المساحة واللاعبين — الحركة التفصيلية في الخطوات. ";
    var foot = '<div class="muted" style="margin-top:6px;line-height:1.8">' +
      (meta.length ? meta.join(" · ") + " · " : "") + note + '</div>';
    return head + '<div class="card" style="padding:10px">' + svg + foot + '</div>';
  };
})();
