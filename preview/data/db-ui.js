/* ===== الموسوعة والماتشات وبنك الأسئلة — شاشات بتقرا الداتا المفتوحة وقت الحاجة ===== */
(function () {
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function ar(v) { return String(v == null ? "" : v).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function go(r) { if (window.MDM_GO) window.MDM_GO(r); }
  function refresh() { if (window.MDM_REFRESH) window.MDM_REFRESH(); }
  function back() { return '<button class="back" onclick="MDM.back()"><span style="font-size:20px">›</span> </button>'; }
  function h1(t) { return '<h1>' + t + '</h1>'; }
  function card(html) { return '<div class="card" style="margin-top:12px;line-height:1.95">' + html + '</div>'; }
  function secTitle(t, sub) { return '<div class="section-title"><h2>' + t + '</h2>' + (sub ? '<span class="muted">' + sub + '</span>' : '') + '</div>'; }

  /* ---------- تحميل الداتا وقت الحاجة ---------- */
  var FILES = {
    players: "encyclopedia_players", clubs: "encyclopedia_clubs",
    coaches: "encyclopedia_coaches", nations: "encyclopedia_national_teams",
    questions: "question_bank", fixtures: "fixtures_results",
    teams: "teams_ar", sb: "statsbomb", exclude: "question_exclude"
  };
  var GLOB = {
    players: "MDM_DB_PLAYERS", clubs: "MDM_DB_CLUBS", coaches: "MDM_DB_COACHES",
    nations: "MDM_DB_NATIONS", questions: "MDM_DB_QUESTIONS",
    fixtures: "MDM_DB_FIXTURES", teams: "MDM_DB_TEAMS", sb: "MDM_DB_SB",
    exclude: "MDM_DB_QUESTION_EXCLUDE"
  };
  var pending = {};
  function db(k) {
    if (window[GLOB[k]] !== undefined) return Promise.resolve(window[GLOB[k]]);
    if (pending[k]) return pending[k];
    pending[k] = new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = "data/db/" + FILES[k] + ".js";
      s.onload = function () { res(window[GLOB[k]]); };
      s.onerror = function () { rej(new Error("load")); };
      document.head.appendChild(s);
    });
    return pending[k];
  }
  function rows(k, fn) { return db(k).then(function (d) { return fn(d); }).catch(function () { return ""; }); }
  function loading(label) { return card('<span class="muted">بيحمّل ' + label + '…</span>'); }

  /* ---------- أدوات عرض ---------- */
  function yr(v) { return v ? ar(v) : ""; }
  function ymd(s) {
    if (!s) return "";
    var p = String(s).split("-");
    if (p.length < 3) return ar(s);
    return ar(p[2]) + "/" + ar(p[1]) + "/" + ar(p[0]);
  }
  function span(a, b) {
    if (!a && !b) return "";
    var y1 = a ? String(a).slice(0, 4) : "", y2 = b ? String(b).slice(0, 4) : "";
    if (!y1) return "لحد " + ar(y2);
    if (!y2) return "من " + ar(y1);
    return ar(y1) + " إلى " + ar(y2);
  }
  function numLine(parts) {
    var out = [];
    parts.forEach(function (p) {
      if (p && p[1] !== null && p[1] !== undefined && String(p[1]) !== "" && Number(p[1]) !== 0) out.push(ar(p[1]) + " " + p[0]);
    });
    return out.join(" · ");
  }
  function pl(k, one, few, many) {
    if (k === 1) return one;
    if (k === 2) return few;
    if (k >= 3 && k <= 10) return many;
    return one;
  }
  function isReserve(name) {
    var t = String(name == null ? "" : name);
    if (!t) return false;
    if (/تحت\s*[٠-٩0-9]+\s*سنة|أكاديمية|reserves/i.test(t)) return true;
    if (/\sب$|\sج$|\sII$/i.test(t)) return true;
    if (/أتلتيك/.test(t) && !/أتلتيكو|بيلباو/.test(t)) return true;
    return false;
  }
  function evLine(e) {
    var s = String(e == null ? "" : e);
    s = s.replace(/ويكي[‑-]داتا/g, "ويكي بيانات").replace(/Q\d+/g, "").replace(/\s{2,}/g, " ").trim();
    s = s.replace(/ويكي بيانات\s*:?\s*/, "ويكي بيانات: ");
    return s;
  }
  function rowItem(title, sub, cmd) {
    return '<div class="row" onclick="' + cmd + '"><div><div class="ttl">' + title + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div><span>‹</span></div>';
  }
  function chip(label, on, cmd) {
    return '<button class="' + (on ? 'btn' : 'btn ghost') + '" onclick="' + cmd + '">' + label + '</button>';
  }

  /* ---------- الموسوعة ---------- */
  var SECS = [
    { k: "players", t: "لاعبين", s: "بطاقة كل لاعب ومسيرته" },
    { k: "clubs", t: "أندية", s: "البلد والدوري والملعب" },
    { k: "coaches", t: "مدربين", s: "البلد والفرق اللي دربها" },
    { k: "nations", t: "منتخبات", s: "المنتخبات الوطنية" }
  ];
  function secList(k, d) {
    if (k === "players") return d.players || [];
    if (k === "clubs") return d.clubs || [];
    if (k === "coaches") return d.coaches || [];
    return d.national_teams || d.nations || d.teams || [];
  }
  function encyc() {
    var h = back() + h1("الموسوعة");
    h += card('داتا مفتوحة عن اللاعيبة والأندية والمدربين والمنتخبات. كلها جوه التطبيق وشغالة من غير إنترنت.');
    var loaded = window.MDM_DB_PLAYERS && window.MDM_DB_CLUBS && window.MDM_DB_COACHES && window.MDM_DB_NATIONS;
    if (!loaded) {
      Promise.all([db("players"), db("clubs"), db("coaches"), db("nations")]).then(function () { refresh(); }).catch(function () {});
      h += loading("الموسوعة");
      return h;
    }
    var counts = {
      players: (window.MDM_DB_PLAYERS.players || []).length,
      clubs: (window.MDM_DB_CLUBS.clubs || []).length,
      coaches: (window.MDM_DB_COACHES.coaches || []).length,
      nations: (window.MDM_DB_NATIONS.nations || window.MDM_DB_NATIONS.teams || []).length
    };
    h += secTitle("الأقسام", "");
    h += SECS.map(function (s) {
      return rowItem(s.t, ar(counts[s.k]) + " · " + s.s, "MDM_DBUI.openSec('" + s.k + "')");
    }).join("");
    return h;
  }

  var q = "", cap = 40, secKind = "players";
  function secRows(k, d, query) {
    var list = secList(k, d);
    var needle = String(query || "").trim();
    if (needle) {
      list = list.filter(function (o) {
        var t = (o.name_ar || o.ar || "") + " " + (o.country_ar || "") + " " + (o.league_ar || "");
        return t.indexOf(needle) >= 0;
      });
    }
    return list;
  }
  function secView(k, query) {
    secKind = k; q = query || ""; cap = 40;
    var h = back() + h1("الموسوعة");
    var need = ["players", "clubs", "coaches", "nations"].filter(function (x) { return window[GLOB[x]] === undefined; });
    if (need.length) {
      Promise.all(need.map(db)).then(function () { refresh(); }).catch(function () {});
      if (!window[GLOB[k]]) return h + loading("الداتا");
    }
    var counts = {
      players: (window.MDM_DB_PLAYERS || { players: [] }).players.length,
      clubs: (window.MDM_DB_CLUBS || { clubs: [] }).clubs.length,
      coaches: (window.MDM_DB_COACHES || { coaches: [] }).coaches.length,
      nations: ((window.MDM_DB_NATIONS || {}).national_teams || (window.MDM_DB_NATIONS || {}).nations || (window.MDM_DB_NATIONS || {}).teams || []).length
    };
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 10px">' + SECS.map(function (sc) {
      return chip(sc.t + " (" + ar(counts[sc.k] || 0) + ")", sc.k === k, "MDM_DBUI.openSec('" + sc.k + "')");
    }).join("") + '</div>';
    h += '<input id="dbq" value="' + String(q).replace(/"/g, "") + '" placeholder="دور بالاسم" oninput="MDM_DBUI.q(this.value)" style="width:100%;box-sizing:border-box;padding:12px 14px;border-radius:12px;border:1px solid rgba(246,242,233,.18);background:rgba(255,255,255,.05);color:inherit;font:inherit">';
    h += '<div id="db-list">' + listHTML(k, window[GLOB[k]]) + '</div>';
    return h;
  }
  function listHTML(k, d) {
    var list = secRows(k, d, q);
    if (!list.length) {
      return card(q ? ('مفيش حاجة اسمها «' + q + '». جرّب اسم تاني.') : 'دور باسم لاعب أو نادي أو مدرب.');
    }
    var out = '<div class="muted" style="margin:10px 0">' + ar(list.length) + ' نتيجة</div>';
    var shown = list.slice(0, cap);
    out += shown.map(function (o) {
      var sub = "";
      if (k === "players") {
        var pos = (o.positions || []).map(function (p) { return p.ar; }).join(" · ");
        sub = [pos, o.birth_year ? ar(o.birth_year) : "", (o.current_club && o.current_club.ar) || ""].filter(Boolean).join(" · ");
      } else if (k === "clubs") sub = [o.country_ar, o.league_ar, o.inception_year ? ar(o.inception_year) : ""].filter(Boolean).join(" · ");
      else if (k === "coaches") sub = [(o.nationalities || []).join(" · "), o.birth_year ? ar(o.birth_year) : ""].filter(Boolean).join(" · ");
      else sub = [o.country_ar].filter(Boolean).join(" · ");
      return rowItem(o.name_ar || o.ar || "", sub, "MDM_DBUI.openItem('" + k + "','" + o.id + "')");
    }).join("");
    if (list.length > cap) out += '<button class="btn ghost wide" style="margin-top:10px" onclick="MDM_DBUI.more()">شوف المزيد</button>';
    return out;
  }

  function escN(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function itemView(k, id) {
    var h = back();
    if (!window[GLOB[k]]) {
      db(k).then(function () { refresh(); }).catch(function () {});
      return h + h1("…") + loading("الداتا");
    }
    var list = secList(k, window[GLOB[k]]), o = null;
    list.forEach(function (x) { if (String(x.id) === String(id)) o = x; });
    if (!o) return h + h1("مش موجود") + card("الحاجة دي مش في الداتا.");
    h += h1(o.name_ar || o.ar || "");
    /* زر «المصدر» في صفحة العنصر بس، ومخفي لو مفيش معرّف ويكي بيانات */
    if (/^Q[0-9]+$/.test(String(o.id || ""))) {
      h += '<div style="margin:-4px 0 6px">' + srcLink("https://www.wikidata.org/wiki/" + o.id, "المصدر") + '</div>';
    }
    if (k === "nations") {
      /* أفضل إنجاز بيظهر بس لما يكون موجود؛ الخانة بتختفي بدل ما تبان فاضية */
      var rn = [];
      if (o.country_ar) rn.push(["الدولة", o.country_ar]);
      if (o.federation_ar) rn.push(["الاتحاد", o.federation_ar]);
      if (o.years_active) rn.push(["سنوات النشاط", o.years_active]);
      if (o.best_achievement) rn.push(["أفضل إنجاز", o.best_achievement]);
      if (rn.length) {
        h += secTitle("البيانات", "");
        h += card(rn.map(function (r) {
          return '<div class="kv"><span>' + r[0] + '</span><b>' + escN(r[1]) + '</b></div>';
        }).join(""));
      }
      if (o.honours && o.honours.length) {
        h += secTitle("الألقاب", "");
        h += card(o.honours.map(function (t) {
          return '<div class="kv"><span>' + escN(t.label_ar || "") + '</span><b>' + ar(t.count || 0) + '</b></div>';
        }).join(""));
      }
    }
    if (k === "players") {
      var head = [];
      if (o.birth_year) head.push("اتولد " + ar(o.birth_year));
      var pos = (o.positions || []).map(function (p) { return p.ar; }).join(" · ");
      if (pos) head.push(pos);
      var nat = (o.nationalities || []).map(function (x) { return x.ar; }).join(" · ");
      if (nat) head.push(nat);
      if (head.length) h += card(head.join(" · "));

      /* المسيرة كلها: مجموع من نفس الداتا، كل نادي مرة واحدة بعد الدمج، والناقص مبيتحسبش بصفر */
      var seenC = {}, clAll = [];
      (o.clubs || []).forEach(function (c) {
        if (!c || isReserve(c.ar) || seenC[c.id]) return;
        seenC[c.id] = 1; clAll.push(c);
      });
      if (o.current_club && o.current_club.id && !seenC[o.current_club.id] && !isReserve(o.current_club.ar)) {
        seenC[o.current_club.id] = 1; clAll.push(o.current_club);
      }
      var cm = 0, cg = 0, cHave = 0;
      clAll.forEach(function (c) {
        var hasM = typeof c.matches === "number", hasG = typeof c.goals === "number";
        if (hasM || hasG) cHave++;
        if (hasM) cm += c.matches;
        if (hasG) cg += c.goals;
      });
      var ntm = 0, ntg = 0, ntHave = 0;
      (o.national_team || []).forEach(function (t) {
        var hasM = typeof t.caps === "number", hasG = typeof t.goals === "number";
        if (hasM || hasG) ntHave++;
        if (hasM) ntm += t.caps;
        if (hasG) ntg += t.goals;
      });
      var career = [];
      if (cm > 0) career.push(["ماتشات الأندية", cm]);
      if (cg > 0) career.push(["أهداف الأندية", cg]);
      if (ntm > 0) career.push(["ماتشات المنتخب", ntm]);
      if (ntg > 0) career.push(["أهداف المنتخب", ntg]);
      var totM = cm + ntm, totG = cg + ntg;
      if (career.length && (totM > 0 || totG > 0)) {
        h += secTitle("مجموع المسجّل", "");
        var rowsC = career.map(function (r) {
          return '<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0"><span class="muted">' + r[0] + '</span><span>' + ar(r[1]) + '</span></div>';
        }).join("");
        var totLine = '<div style="display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid var(--line);margin-top:4px">' +
          '<span>الإجمالي</span><span>' +
          (totM > 0 ? '<span>' + ar(totM) + ' ماتش</span>' : '') +
          (totM > 0 && totG > 0 ? '<span class="muted"> و</span>' : '') +
          (totG > 0 ? '<span>' + ar(totG) + ' هدف</span>' : '') +
          '</span></div>';
        var partial = "";
        if (clAll.length && cHave < clAll.length) partial += "أرقام الأندية من " + ar(cHave) + " من " + ar(clAll.length) + ". ";
        if ((o.national_team || []).length && ntHave < (o.national_team || []).length) partial += "أرقام المنتخب من " + ar(ntHave) + " من " + ar((o.national_team || []).length) + ". ";
        h += card('<div class="muted" style="margin-bottom:6px">من الأندية والمنتخب في قاعدة بيانات التطبيق</div>' + rowsC + totLine + (partial ? '<div class="muted" style="margin-top:6px">' + partial.trim() + '</div>' : ''));
      }

      if (o.current_club && o.current_club.ar) {
        h += secTitle("النادي الحالي", "");
        var ccMeta = numLine([["ماتش", o.current_club.matches], ["هدف", o.current_club.goals]]);
        h += card('<b>' + o.current_club.ar + '</b>' +
          (span(o.current_club.from, o.current_club.to) ? '<div class="muted">' + span(o.current_club.from, o.current_club.to) + '</div>' : '') +
          (ccMeta ? '<div class="muted">' + ccMeta + '</div>' : ''));
      }
      var cl = (o.clubs || []).filter(function (c) { return !isReserve(c.ar); });
      if (cl.length) {
        h += secTitle("مسيرته مع الأندية", ar(cl.length) + " " + pl(cl.length, "نادي", "ناديين", "أندية"));
        h += cl.slice().reverse().map(function (c) {
          var meta = numLine([["ماتش", c.matches], ["هدف", c.goals]]);
          return '<div class="row"><div><div class="ttl">' + c.ar + '</div>' +
            (span(c.from, c.to) ? '<div class="sub">' + span(c.from, c.to) + '</div>' : '') +
            (meta ? '<div class="sub">' + meta + '</div>' : '') + '</div></div>';
        }).join("");
      }
      var nt = o.national_team || [];
      if (nt.length) {
        h += secTitle("المنتخب", "");
        h += nt.slice().reverse().map(function (t) {
          var meta = numLine([["مباراة", t.caps], ["هدف", t.goals]]);
          return '<div class="row"><div><div class="ttl">' + t.ar + '</div>' +
            (span(t.from, t.to) ? '<div class="sub">' + span(t.from, t.to) + '</div>' : '') +
            (meta ? '<div class="sub">' + meta + '</div>' : '') + '</div></div>';
        }).join("");
      }
    } else if (k === "clubs") {
      var rows2 = [];
      if (o.country_ar) rows2.push(["البلد", o.country_ar]);
      if (o.league_ar) rows2.push(["الدوري", o.league_ar]);
      if (o.stadium_ar) rows2.push(["الملعب", o.stadium_ar]);
      if (o.inception_year) rows2.push(["اتأسس", ar(o.inception_year)]);
      h += card(rows2.map(function (r) { return '<div style="display:flex;justify-content:space-between;gap:10px"><span class="muted">' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join(""));
    } else if (k === "coaches") {
      /* المدربين اللي لسه مش مؤكدين بيتعلم عليهم صريح، مش بيتشالوا ومش بيتعرضوا كأنهم مؤكدين */
      if (o.status === 'unverified') {
        h += card('<div style="line-height:1.9;color:var(--accent)">' + (o.status_note || 'بيانات غير مؤكدة — قيد الاستبدال') + '</div>');
      }
      var rows3 = [];
      if (o.birth_year) rows3.push(["اتولد", ar(o.birth_year)]);
      if ((o.nationalities || []).length) rows3.push(["البلد", o.nationalities.join(" · ")]);
      if (rows3.length) h += card(rows3.map(function (r) { return '<div style="display:flex;justify-content:space-between;gap:10px"><span class="muted">' + r[0] + '</span><span>' + r[1] + '</span></div>'; }).join(""));
      /* تاريخ التدريب: الأندية والمنتخبات من الحقلين مع بعض، مرتبين بالسنين */
      var hist = [];
      (o.clubs || []).forEach(function (c) {
        var nm0 = String((c && (c.name_ar || c.name_en)) || "").trim();
        if (nm0) hist.push({ name: nm0, years: String((c && c.years) || ""), type: String((c && c.type) || "") });
      });
      (o.teams_coached || []).forEach(function (t) {
        var nm1 = String((t && (t.ar || t.name_ar)) || "").trim();
        if (!nm1) return;
        var dup = false;
        hist.forEach(function (x) { if (x.name === nm1) dup = true; });
        if (!dup) hist.push({ name: nm1, years: String((t && t.years) || ""), type: String((t && t.type) || "") });
      });
      var yr = function (y) { var mm = String(y || "").match(/(\d{4})/); return mm ? parseInt(mm[1], 10) : 9999; };
      hist.sort(function (a, b) { return yr(a.years) - yr(b.years); });
      if (!hist.length) h += card('<span class="muted">تاريخ التدريب غير متوفر.</span>');
      else {
        h += secTitle("تاريخ التدريب", ar(hist.length) + " " + pl(hist.length, "فريق", "فريقين", "فرق"));
        h += hist.map(function (t) {
          var sub = [];
          if (t.years) sub.push(t.years);
          if (t.type === "national") sub.push("منتخب");
          else if (t.type === "club") sub.push("نادي");
          return '<div class="row"><div><div class="ttl">' + escN(t.name) + '</div>' +
            (sub.length ? '<div class="sub">' + sub.join(" · ") + '</div>' : '') + '</div></div>';
        }).join("");
      }
    } else {
      h += card(o.country_ar ? '<div style="display:flex;justify-content:space-between;gap:10px"><span class="muted">البلد</span><span>' + o.country_ar + '</span></div>' : '');
    }
    return h;
  }

  /* ---------- الماتشات ---------- */
  var lgCap = 40;
  function matchesView() {
    var h = back() + h1("الماتشات");
    if (!window.MDM_DB_FIXTURES || !window.MDM_DB_TEAMS) {
      Promise.all([db("fixtures"), db("teams")]).then(function () { refresh(); }).catch(function () {});
      return h + loading("الماتشات");
    }
    var L = window.MDM_DB_FIXTURES.leagues || [];
    var total = 0;
    L.forEach(function (l) { total += fixMatches(l).length; });
    var FA = fixAll();
    h += card('نتايج ومواعيد ' + ar(L.length) + ' دوري · ' + ar(FA.fileTotal) + ' ماتش في الملف · ' + ar(FA.fileFin) + ' بنتيجة. الداتا جوه التطبيق، مفيش تحديث من الإنترنت.');
    var byS = {};
    L.forEach(function (l) { (byS[l.season_ar || ""] = byS[l.season_ar || ""] || []).push(l); });
    Object.keys(byS).sort().reverse().forEach(function (s) {
      h += secTitle("موسم " + (s || "—"), ar(byS[s].length) + " " + pl(byS[s].length, "دوري", "دوريين", "دوريات"));
      h += byS[s].map(function (l) {
        var ms = fixMatches(l), fin = ms.filter(function (m) { return m.status === "finished"; }).length;
        return rowItem(l.name_ar || l.id, ar(ms.length) + " " + pl(ms.length, "ماتش", "ماتشين", "ماتشات"), "MDM_DBUI.openLeague(" + L.indexOf(l) + ")");
      }).join("");
    });
    return h;
  }
  function teamName(id) {
    var T = (window.MDM_DB_TEAMS && window.MDM_DB_TEAMS.teams) || [];
    for (var i = 0; i < T.length; i++) if (String(T[i].id) === String(id)) return T[i].ar;
    return "";
  }
  /* مصدر واحد للأرقام: كل شاشة بتعرض الماتشات بتاخد أرقامها من هنا، مفيش عدّاد محلي */
  function fixAll() {
    var L = (window.MDM_DB_FIXTURES || {}).leagues || [], fileTotal = 0, shown = 0, shownFin = 0, fileFin = 0;
    /* أسماء الفرق لازم تكون محمّلة قبل ما نحسب المستبعد، وإلا الرقم بيتغير حسب ترتيب التحميل */
    var teamsReady = !!window.MDM_DB_TEAMS;
    if (!teamsReady) { try { db("teams").then(function () { try { refresh(); } catch (e) {} }).catch(function () {}); } catch (e) {} }
    L.forEach(function (l) {
      var all = l.matches || [];
      fileTotal += all.length;
      all.forEach(function (m) { if (m && m.status === "finished") fileFin++; });
      var ms = fixMatches(l);
      shown += ms.length;
      ms.forEach(function (m) { if (m && m.status === "finished") shownFin++; });
    });
    return { leagues: L.length, fileTotal: fileTotal, fileFin: fileFin, shown: teamsReady ? shown : null, shownFin: teamsReady ? shownFin : null, ready: teamsReady };
  }
  function fixMatches(l) {
    /* مفيش استبعاد بالتخمين من نص عربي: كل ماتشات الملف بتظهر.
       لو ظهر فريق احتياطي حقيقي بعدين، يتشال بقايمة Q-id صريحة هنا. */
    return (l.matches || []);
  }
  function leagueView(idx) {
    var h = back();
    if (!window.MDM_DB_FIXTURES) {
      db("fixtures").then(function () { refresh(); }).catch(function () {});
      return h + h1("…") + loading("الماتشات");
    }
    var L = (window.MDM_DB_FIXTURES.leagues || [])[idx];
    if (!L) return h + h1("مش موجود") + card("الدوري ده مش في الداتا.");
    if (!window.MDM_DB_TEAMS) {
      db("teams").then(function () { refresh(); }).catch(function () {});
      return h + h1(L.name_ar || L.id) + loading("أسماء الفرق");
    }
    var nameOf = {};
    (window.MDM_DB_TEAMS.teams || []).forEach(function (t) { nameOf[t.id] = t.ar; });
    var ms = fixMatches(L);
    ms.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
    h += h1(L.name_ar || L.id);
    h += '<div class="muted" style="margin:6px 0 2px">موسم ' + (L.season_ar || "") + '</div>';
    h += '<div class="muted" style="margin:0 0 10px">' + ar(ms.length) + ' ' + pl(ms.length, "ماتش", "ماتشين", "ماتشات") + '</div>';
    var shown = ms.slice(0, lgCap);
    h += shown.map(function (m, i) {
      var home = nameOf[m.home] || m.home, away = nameOf[m.away] || m.away;
      var score = (m.ft && m.ft.length === 2) ? (ar(m.ft[0]) + " : " + ar(m.ft[1])) : "لسه";
      var sub = ymd(m.date) + (m.time ? " الساعة " + ar(m.time) : "") + " · الجولة " + ar(m.round || 0);
      return '<div class="row" onclick="MDM_DBUI.openMatch(' + idx + ',' + ms.indexOf(m) + ')"><div><div class="ttl">' + home + ' × ' + away + '</div><div class="sub">' + sub + '</div></div><span style="font-family:var(--fh)">' + score + '</span></div>';
    }).join("");
    if (ms.length > lgCap) h += '<button class="btn ghost wide" style="margin-top:10px" onclick="MDM_DBUI.moreLeague()">شوف المزيد</button>';
    return h;
  }
  function matchView(lgIdx, idx) {
    var h = back();
    if (!window.MDM_DB_FIXTURES) {
      db("fixtures").then(function () { refresh(); }).catch(function () {});
      return h + h1("…") + loading("الماتش");
    }
    var L = (window.MDM_DB_FIXTURES.leagues || [])[lgIdx];
    if (!L) return h + h1("مش موجود") + card("الماتش ده مش في الداتا.");
    var ms = (L.matches || []).slice();
    ms.sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); });
    var m = ms[idx];
    if (!m) return h + h1("مش موجود") + card("الماتش ده مش في الداتا.");
    var nameOf = {};
    if (window.MDM_DB_TEAMS) (window.MDM_DB_TEAMS.teams || []).forEach(function (t) { nameOf[t.id] = t.ar; });
    h += h1((nameOf[m.home] || m.home) + ' × ' + (nameOf[m.away] || m.away));
    var rows2 = [["الدوري", L.name_ar || L.id], ["الموسم", L.season_ar || ""], ["التاريخ", ymd(m.date)], ["الجولة", ar(m.round || 0)]];
    if (m.time) rows2.push(["الوقت", ar(m.time)]);
    if (m.ft && m.ft.length === 2) rows2.push(["النتيجة", ar(m.ft[0]) + " : " + ar(m.ft[1])]);
    if (m.ht && m.ht.length === 2) rows2.push(["الشوط الأول", ar(m.ht[0]) + " : " + ar(m.ht[1])]);
    rows2.push(["الحالة", m.status === "finished" ? "خلص" : "لسه ماتلعبش"]);
    h += card(rows2.filter(function (r) { return r[1] !== ""; }).map(function (r) {
      return '<div style="display:flex;justify-content:space-between;gap:10px"><span class="muted">' + r[0] + '</span><span>' + r[1] + '</span></div>';
    }).join(""));
    return h;
  }

  /* ---------- بنك الأسئلة ---------- */
  var LV = [{ v: 1, t: "مبتدئ" }, { v: 2, t: "متوسط" }, { v: 3, t: "متقدم" }, { v: 4, t: "خبير" }];
  var TYPE_AR = {
    player_position: "مركز لاعب", player_nationality: "جنسية لاعب", player_birth_year: "سنة ميلاد لاعب",
    player_last_club: "آخر نادي للاعب", which_player_club: "لاعب من نادي", cross_year_pos: "سنة ومركز",
    player_goals_club: "أهداف لاعب في نادي", coach_nationality: "جنسية مدرب", player_caps_national: "مباريات دولية",
    coach_birth_year: "سنة ميلاد مدرب", club_country: "بلد نادي", club_inception: "سنة تأسيس نادي",
    club_league: "دوري نادي", club_stadium: "ملعب نادي"
  };
  var selType = "", selLevel = 0;
  function qPool() {
    var ex = window.MDM_DB_QUESTION_EXCLUDE || [];
    return (window.MDM_DB_QUESTIONS.questions || []).filter(function (x) { return ex.indexOf(x.id) < 0; });
  }
  function bankView() {
    var h = back() + h1("بنك الأسئلة");
    if (!window.MDM_DB_QUESTIONS || window.MDM_DB_QUESTION_EXCLUDE === undefined) {
      Promise.all([db("questions"), db("exclude")]).then(function () { refresh(); }).catch(function () {});
      return h + loading("بنك الأسئلة");
    }
    var Q = qPool();
    var byLv = {}, byTp = {};
    Q.forEach(function (x) {
      byLv[x.difficulty] = (byLv[x.difficulty] || 0) + 1;
      byTp[x.type] = (byTp[x.type] || 0) + 1;
    });
    h += card('أسئلة جاهزة من ويكي بيانات، كل سؤال معاه دليله. اختار المستوى والنوع وابدأ. البنك فيه ' + ar(Q.length) + ' سؤال.');
    var _exN = (window.MDM_DB_QUESTION_EXCLUDE || []).length;
    if (_exN) {
      var _why = window.MDM_DB_QUESTION_EXCLUDE_WHY || {}, _parts = [];
      Object.keys(_why).forEach(function (k) { _parts.push(ar(_why[k]) + ' ' + k); });
      h += card('<div class="muted" style="line-height:1.9">مش معروض ' + ar(_exN) + ' سؤال: ' + _parts.join('، ') + '.</div>');
    }
    h += secTitle("المستوى", selLevel ? (LV.filter(function (l) { return l.v === selLevel; })[0] || {}).t : "كل المستويات");
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px">';
    h += chip("الكل", selLevel === 0, "MDM_DBUI.pickLevel(0)");
    LV.forEach(function (l) { h += chip(l.t + " (" + ar(byLv[l.v] || 0) + ")", selLevel === l.v, "MDM_DBUI.pickLevel(" + l.v + ")"); });
    h += '</div>';
    h += secTitle("النوع", selType ? (TYPE_AR[selType] || "") : "كل الأنواع");
    h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px">';
    h += chip("الكل", selType === "", "MDM_DBUI.pickType('')");
    Object.keys(byTp).sort(function (a, b) { return byTp[b] - byTp[a]; }).forEach(function (k) {
      h += chip((TYPE_AR[k] || "نوع") + " (" + ar(byTp[k]) + ")", selType === k, "MDM_DBUI.pickType('" + k + "')");
    });
    h += '</div>';
    var cnt = Q.filter(function (x) { return (!selLevel || x.difficulty === selLevel) && (!selType || x.type === selType); }).length;
    h += card('<div class="muted">الاختيار الحالي فيه ' + ar(cnt) + ' سؤال.</div>');
    if (cnt) h += '<button class="btn wide" style="margin-top:12px" onclick="MDM_DBUI.start()">ابدأ ' + ar(Math.min(10, cnt)) + ' أسئلة</button>';
    return h;
  }

  var play = null, answers = {};
  function pick(arr, k) {
    var a = arr.slice(), out = [];
    k = Math.min(k, a.length);
    while (out.length < k && a.length) out.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]);
    return out;
  }
  function playView(type, level) {
    var h = back() + h1("أسئلة");
    if (!window.MDM_DB_QUESTIONS || window.MDM_DB_QUESTION_EXCLUDE === undefined) {
      Promise.all([db("questions"), db("exclude")]).then(function () { refresh(); }).catch(function () {});
      return h + loading("الأسئلة");
    }
    if (!play) {
      var Q = qPool();
      var pool = Q.filter(function (x) { return (!level || x.difficulty === level) && (!type || x.type === type); });
      play = pick(pool, 10);
      answers = {};
    }
    if (!play.length) return h + card('مفيش أسئلة بالاختيار ده.');
    var done = Object.keys(answers).length, right = 0;
    Object.keys(answers).forEach(function (k) { if (answers[k] === 1) right++; });
    h += '<div class="muted" style="margin:6px 0 12px">جاوبت ' + ar(done) + ' من ' + ar(play.length) + ' · صح ' + ar(right) + '</div>';
    h += play.map(function (x, i) {
      var ans = answers[i];
      var opts = (x.options_ar || []).map(function (o, j) {
        var isRight = (j === x.answer_index);
        var bg = "rgba(255,255,255,.04)", bd = "rgba(246,242,233,.16)";
        if (ans !== undefined) {
          if (isRight) { bg = "rgba(240,120,39,.14)"; bd = "#F07827"; }
          else if (j === ans) { bg = "rgba(179,38,30,.10)"; bd = "#B3261E"; }
        }
        return '<button onclick="MDM_DBUI.answer(' + i + ',' + j + ')" ' + (ans !== undefined ? "disabled" : "") + ' style="display:block;width:100%;text-align:right;margin:6px 0;padding:11px 13px;border-radius:12px;border:1px solid ' + bd + ';background:' + bg + ';color:inherit;font:inherit">' + o + '</button>';
      }).join("");
      var res = "";
      if (ans !== undefined) {
        res = '<div style="margin-top:8px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.05);line-height:1.85">' +
          (ans === x.answer_index ? 'إجابة صح. ' : 'الإجابة الصح: ' + (x.options_ar || [])[x.answer_index] + '. ') +
          '<span class="muted">' + evLine(x.evidence_ar) + '</span></div>';
      }
      return '<div class="card" style="margin-top:12px">' +
        '<div style="font-family:var(--fh);line-height:1.9;margin-bottom:6px">' + ar(i + 1) + '. ' + x.question_ar + '</div>' + opts + res + '</div>';
    }).join("");
    if (done === play.length) {
      h += '<button class="btn wide" style="margin-top:12px" onclick="MDM_DBUI.again()">أسئلة تانية</button>';
    }
    return h;
  }

  /* ---------- ماتشات بالتحليل (ستاتسبومب) ---------- */
  var SB_ATTRIB = "StatsBomb Data: The data used in this publication is provided by StatsBomb (https://statsbomb.com).";
  var sbId = "", sbTab = "shots", sbTeam = "home";

  function sbAttrib() {
    return '<div class="card" style="margin-top:12px;display:flex;align-items:center;gap:10px;justify-content:space-between">' +
      '<img src="img/sb_logo.png" alt="" style="height:24px;width:auto;flex:0 0 auto">' +
      '<span dir="ltr" style="font-size:11px;line-height:1.55;color:#C9C2B4;text-align:left">' + SB_ATTRIB + '</span></div>';
  }
  function sbNote(m) {
    /* النص ده مراجَع بالعين: الداتا فيها شرطة بين رقمين، والواجهة بتستخدم نقطتين للنتايج */
    if (Number(m.match_id) === 3869685) return "(٤ : ٢ بضربات الترجيح)";
    return m.note_ar ? ar(m.note_ar) : "";
  }
  function sbMatches() {
    var h = back() + h1("ماتشات بالتحليل");
    if (!window.MDM_DB_SB) {
      db("sb").then(function () { refresh(); }).catch(function () {});
      return h + loading("الداتا");
    }
    var SB = window.MDM_DB_SB;
    var ids = Object.keys(SB).filter(function (k) { return SB[k] && SB[k].shots; });
    h += sbAttrib();
    h += card('<div class="muted">تلات ماتشات مفتوحة بالتفصيل: التسديدات على الملعب، شبكة التمرير بين اللاعيبة، وبناء الهجمة خطوة خطوة.</div>');
    ids.forEach(function (k) {
      var m = SB[k].shots.match;
      var nt = sbNote(m);
      h += '<div class="card" style="margin-top:12px">' +
        '<div class="ttl" style="font-size:calc(var(--base)*1.05)">' + m.home_ar + ' × ' + m.away_ar + '</div>' +
        '<div class="muted">' + m.competition_ar + '</div>' +
        '<div class="muted">' + m.stage_ar + '</div>' +
        '<div class="muted">' + ymd(m.date) + '</div>' +
        '<div style="font-size:24px;margin:8px 0 2px">' + ar(m.score[0]) + ' : ' + ar(m.score[1]) + '</div>' +
        (nt ? '<div class="muted" style="line-height:1.7">' + nt + '</div>' : '') +
        '<div class="chips" style="margin-top:12px">' +
        chip("التسديدات", false, "MDM_DBUI.sbOpen('" + k + "','shots')") +
        chip("شبكة التمرير", false, "MDM_DBUI.sbOpen('" + k + "','passnet')") +
        chip("بناء الهجمة", false, "MDM_DBUI.sbOpen('" + k + "','attack')") +
        '</div></div>';
    });
    return h;
  }

  function cl(v, lo, hi) { return Math.max(lo, Math.min(hi, Number(v) || 0)); }
  function pitch(inner, x0) {
    var X = Number(x0) || 0;
    var L = "";
    L += '<rect x="0.6" y="0.6" width="118.8" height="78.8" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<line x1="60" y1="0.6" x2="60" y2="79.4" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<circle cx="60" cy="40" r="9.15" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<rect x="0.6" y="13.6" width="17.4" height="52.8" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<rect x="102" y="13.6" width="17.4" height="52.8" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<rect x="0.6" y="24.8" width="5.4" height="30.4" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<rect x="114" y="24.8" width="5.4" height="30.4" fill="none" stroke="#5C5445" stroke-width="0.5"/>';
    L += '<rect x="0" y="34" width="0.9" height="12" fill="#5C5445"/>';
    L += '<rect x="119.1" y="34" width="0.9" height="12" fill="#5C5445"/>';
    return '<svg viewBox="' + (X - 2) + ' -2 ' + (124 - X) + ' 84" width="100%" style="display:block;background:#14130F;border-radius:14px">' + L + inner + '</svg>';
  }
  function shotsSVG(d) {
    var inner = "";
    d.shots.forEach(function (s) {
      if (sbTeam && s.team !== sbTeam) return;
      var goal = s.outcome_ar === "هدف";
      var r = 1.0 + 3.6 * Math.min(1, (s.xg || 0) / 0.8);
      var col = s.team === "home" ? "#F07827" : "#E6DFD1";
      inner += '<circle cx="' + cl(s.x, 2, 118).toFixed(1) + '" cy="' + cl(s.y, 2, 78).toFixed(1) + '" r="' + r.toFixed(1) +
        '" fill="' + col + '" fill-opacity="' + (goal ? "0.95" : "0.16") + '" stroke="' + col +
        '" stroke-width="' + (goal ? "0.7" : "0.4") + '"/>';
    });
    return pitch(inner, 68);
  }
  function passSVG(d) {
    var byId = {}, inner = "";
    d.players.forEach(function (p) { byId[p.id] = p; });
    d.passes.forEach(function (p) {
      var a = byId[p.from], b = byId[p.to];
      if (!a || !b) return;
      if (sbTeam && (a.team !== sbTeam || b.team !== sbTeam)) return;
      var col = p.team === "home" ? "#F07827" : "#9E9484";
      var w = (0.45 + Math.min(8, p.count) * 0.2).toFixed(2);
      inner += '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + col +
        '" stroke-width="' + w + '" stroke-opacity="0.45" stroke-linecap="round"/>';
    });
    d.players.forEach(function (p) {
      if (sbTeam && p.team !== sbTeam) return;
      var col = p.team === "home" ? "#F07827" : "#D9D2C4";
      inner += '<circle cx="' + p.x + '" cy="' + p.y + '" r="4.3" fill="' + col + '" stroke="#14130F" stroke-width="0.7"/>';
      inner += '<text x="' + p.x + '" y="' + (Number(p.y) + 1.4) + '" font-size="3.4" text-anchor="middle" fill="#1A1000">' + ar(p.shirt) + '</text>';
    });
    return pitch(inner);
  }
  function attackSVG(d) {
    var inner = "";
    var pts = d.steps.map(function (s) { return cl(s.x, 3, 117).toFixed(1) + "," + cl(s.y, 3, 77).toFixed(1); }).join(" ");
    inner += '<polyline points="' + pts + '" fill="none" stroke="#F07827" stroke-width="0.7" stroke-opacity="0.75" stroke-dasharray="2 1.4"/>';
    var used = {};
    d.steps.forEach(function (s, i) {
      var cx = cl(s.x, 3, 117), cy = cl(s.y, 3, 77);
      var key = cx + ":" + cy;
      if (used[key]) { cx = cl(cx + (used[key] % 2 ? -2.4 : 2.4), 3, 117); cy = cl(cy + (used[key] % 3 ? 2.2 : -2.2), 3, 77); }
      used[key] = (used[key] || 0) + 1;
      inner += '<circle cx="' + cx + '" cy="' + cy + '" r="2.7" fill="' + (i === 0 ? "#E6DFD1" : "#F07827") + '" stroke="#14130F" stroke-width="0.6"/>';
      inner += '<text x="' + cx + '" y="' + (cy + 1.1) + '" font-size="2.3" text-anchor="middle" fill="#1A1000">' + ar(i + 1) + '</text>';
    });
    return pitch(inner);
  }

  function sbmView(id, t) {
    if (id) sbId = String(id);
    if (t) sbTab = String(t);
    var h = back() + h1("ماتش بالتحليل");
    if (!window.MDM_DB_SB) {
      db("sb").then(function () { refresh(); }).catch(function () {});
      return h + loading("الداتا");
    }
    var SB = window.MDM_DB_SB, M = SB[sbId];
    if (!M) return h + card('<span class="muted">الماتش مش موجود.</span>');
    var m = (M.shots || M.passnet || M.attack).match;
    var nt = sbNote(m);
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">' + m.home_ar + ' × ' + m.away_ar + '</div>' +
      '<div class="muted">' + m.competition_ar + '</div>' +
      '<div class="muted">' + m.stage_ar + '</div>' +
      '<div class="muted">' + ymd(m.date) + '</div>' +
      '<div style="font-size:22px;margin:6px 0 2px">' + ar(m.score[0]) + ' : ' + ar(m.score[1]) + '</div>' +
      (nt ? '<div class="muted" style="line-height:1.7">' + nt + '</div>' : '') +
      '</div>';
    h += '<div class="chips" style="margin-top:12px">' +
      chip("التسديدات", sbTab === "shots", "MDM_DBUI.sbOpen('" + sbId + "','shots')") +
      chip("شبكة التمرير", sbTab === "passnet", "MDM_DBUI.sbOpen('" + sbId + "','passnet')") +
      chip("بناء الهجمة", sbTab === "attack", "MDM_DBUI.sbOpen('" + sbId + "','attack')") +
      '</div>';
    h += sbAttrib();

    if (sbTab === "shots" && M.shots) {
      var d = M.shots, goals = 0, mine = 0;
      d.shots.forEach(function (s) { if (s.outcome_ar === "هدف") goals++; if (s.team === sbTeam) mine++; });
      var byT = {};
      d.shots.forEach(function (s) { if (s.team === sbTeam) byT[s.outcome_ar] = (byT[s.outcome_ar] || 0) + 1; });
      h += '<div class="card" style="margin-top:12px">' +
        '<div class="ttl">التسديدات</div>' +
        '<div class="muted">' + ar(mine) + ' تسديدة للفريق اللي مختار، والماتش كله ' + ar(d.shot_count) + ' تسديدة منهم ' + ar(goals) + ' هدف. الدايره الكبيرة معناها احتمال تسجيل أعلى، والمليان = تسديدة بقت هدف، والفاضي = مش هدف.</div>' +
        '</div>';
      h += '<div class="chips" style="margin-top:12px">' +
        chip(m.home_ar, sbTeam === "home", "MDM_DBUI.sbTeam('home')") +
        chip(m.away_ar, sbTeam === "away", "MDM_DBUI.sbTeam('away')") +
        '</div>';
      h += '<div style="margin-top:4px">' + shotsSVG(d) + '</div>';
      h += card('<div class="muted">الرسم لنص الملعب الهجومي، واتجاه الهجوم واحد للفريقين، من الشمال لليمين.</div>');
      if (M.shootout) {
        var so = M.shootout;
        h += '<div class="section-title"><h2>ركلات الترجيح</h2><span class="muted">مش محسوبة في إحصاء الماتش</span></div>';
        h += card('<div style="display:flex;justify-content:space-between;gap:10px;padding:4px 0"><span class="muted">النتيجة</span><span style="font-size:20px">' + ar(so.score[0]) + ' : ' + ar(so.score[1]) + '</span></div>');
        h += so.kicks.map(function (k) {
          return '<div class="kv"><span>' + k.player + '</span><b>' + k.outcome_ar + '</b></div>';
        }).join("");
      }
      var rowsT = Object.keys(byT).map(function (k) {
        return '<div class="kv"><span>' + k + '</span><b>' + ar(byT[k]) + '</b></div>';
      }).join("");
      h += '<div class="section-title"><h2>حصيلة تسديدات الفريق المختار</h2></div>' + rowsT;

    }

    if (sbTab === "passnet" && M.passnet) {
      var p = M.passnet;
      h += '<div class="card" style="margin-top:12px">' +
        '<div class="ttl">شبكة التمرير</div>' +
        '<div class="muted">' + ar(p.method_ar) + '</div>' +
        '<div class="muted">الخط التخين = تمريرات أكتر بين اللاعبين. الرقم جوه الدايره = رقم القميص.</div>' +
        '</div>';
      h += '<div class="chips" style="margin-top:12px">' +
        chip(m.home_ar, sbTeam === "home", "MDM_DBUI.sbTeam('home')") +
        chip(m.away_ar, sbTeam === "away", "MDM_DBUI.sbTeam('away')") +
        '</div>';
      h += '<div style="margin-top:4px">' + passSVG(p) + '</div>';
      var pl = p.players.filter(function (x) { return x.team === sbTeam; });
      var byP = {};
      p.passes.forEach(function (x) { if (x.team === sbTeam) { byP[x.from] = (byP[x.from] || 0) + x.count; byP[x.to] = (byP[x.to] || 0) + x.count; } });
      var lst = pl.filter(function (x) { return (byP[x.id] || 0) > 0; }).sort(function (a, b) { return (byP[b.id] || 0) - (byP[a.id] || 0); }).slice(0, 11).map(function (x) {
        return '<div class="kv"><span>' + x.name + '</span><b>' + ar(byP[x.id] || 0) + ' تمريرة</b></div>';
      }).join("");
      h += '<div class="section-title"><h2>أكتر لاعبين بيمرروا</h2><span class="muted">التمريرات اللي فوق الحد</span></div>' + lst;
    }

    if (sbTab === "attack" && M.attack) {
      var a = M.attack;
      h += '<div class="card" style="margin-top:12px">' +
        '<div class="ttl">بناء الهجمة</div>' +
        '<div class="muted">هجمة واحدة من أول استعادة الكرة لحد التسديدة، ومقسّمة ' + ar(a.steps_count) + (a.steps_count >= 11 && a.steps_count <= 99 ? ' خطوة' : ' خطوات') + '. الرقم على الملعب هو ترتيب الخطوة.</div>' +
        '</div>';
      h += '<div style="margin-top:12px">' + attackSVG(a) + '</div>';
      var st = a.steps.map(function (s, i) {
        return '<div class="kv"><span>' + ar(i + 1) + '. ' + s.type_ar + '</span><span class="muted">' + s.player + '</span><b>' + ar(s.time_ar) + '</b></div>';
      }).join("");
      h += '<div class="section-title"><h2>خطوة خطوة</h2><span class="muted">الوقت بالدقيقة والثانية</span></div>' + st;
    }
    return h;
  }

  var _srcAsked = {};
  function srcLink(u, label) {
    if (!u) return "";
    return '<button onclick="MDM.openExt(\'' + u + '\')" style="margin-top:8px;background:transparent;border:1px solid rgba(240,120,39,.55);color:#F07827;border-radius:10px;padding:6px 12px;font-size:13px">' + label + '</button>';
  }
  var SRC_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  /* التاريخ بالاسم مش بالأرقام: أوضح في القراءة ومفيهوش لبس اتجاه */
  function srcDate(iso) {
    if (!iso) return "مش مسجل في الداتا";
    var p = String(iso).split("-");
    if (p.length !== 3) return ar(iso);
    var mi = Number(p[1]) - 1;
    if (!(mi >= 0 && mi < 12)) return ar(iso);
    return ar(String(Number(p[2]))) + " " + SRC_MONTHS[mi] + " " + ar(p[0]);
  }
  /* ملخص تاريخ التحقق من MDM_VERIFIED: يوم واحد للكل، وعدد اللي بيفتح وعدد اللي بيمنع الفحص */
  function srcVerify(urls) {
    var V = window.MDM_VERIFIED || {}, ok = 0, block = 0, dates = {};
    (urls || []).forEach(function (u) {
      var v = V[u];
      if (!v) return;
      if (v.s >= 200 && v.s < 400) ok++; else block++;
      dates[v.d] = 1;
    });
    var ds = Object.keys(dates).sort();
    return { ok: ok, block: block, date: ds.length ? ds[ds.length - 1] : "" };
  }
  /* اسم الرخصة زي ما هو في المصدر: CC0 1.0 بالحرف اللاتيني — مفيش تعريب أرقام ولا شرطة مكان المسافة */
  function licName(v) {
    var t = String(v == null ? "" : v).trim() || "CC0 1.0";
    t = t.replace(/^CC0[-\s]*1\.0$/i, "CC0 1.0");
    return t;
  }
  function srcMeta(rows) {
    var o = "";
    rows.forEach(function (r) {
      if (!r[1]) return;
      o += '<div style="margin-top:6px;color:#C9C2B4;font-size:13px;line-height:1.8">' + r[0] + ": " + r[1] + '</div>';
    });
    return o;
  }
  function sourcesView() {
    var h = back() + h1("المصادر والتراخيص");
    /* كل رقم على الشاشة بيتحسب من الداتا وقت الرسم. مفيش رقم ثابت. */
    var sci = window.MDM_SCI || {}, lessons = 0, withRef = 0, urls = {};
    Object.keys(sci).forEach(function (sid) {
      (sci[sid].modules || []).forEach(function (m) {
        (m.lessons || []).forEach(function (l) {
          lessons++;
          var L = l.src_list || [];
          if (L.length) withRef++;
          L.forEach(function (x) { if (x && x.url) urls[x.url] = 1; });
        });
      });
    });

    var refUrls = Object.keys(urls);
    var nUrl = refUrls.length;
    var VR = srcVerify(refUrls);
    /* الموسوعة: الأعداد وتاريخ السحب من meta بتاع الداتا نفسها */
    var kinds = [["players", "players", "لاعب"], ["clubs", "clubs", "نادي"], ["coaches", "coaches", "مدرب"], ["nations", "national_teams", "منتخب"]];
    var encParts = [], encPending = false, encMeta = null;
    kinds.forEach(function (k) {
      var o = window[GLOB[k[0]]];
      if (!o || !o[k[1]]) {
        encPending = true;
        if (!_srcAsked[k[0]]) { _srcAsked[k[0]] = 1; db(k[0]).then(function () { refresh(); }).catch(function () { }); }
      } else {
        encParts.push(ar(o[k[1]].length) + " " + k[2]);
        if (!encMeta && o.meta) encMeta = o.meta;
      }
    });
    if (!window[GLOB.fixtures] && !_srcAsked.fixtures) { _srcAsked.fixtures = 1; db("fixtures").then(function () { refresh(); }).catch(function () { }); }
    if (!window[GLOB.sb] && !_srcAsked.sb) { _srcAsked.sb = 1; db("sb").then(function () { refresh(); }).catch(function () { }); }

    /* ستاتسبومب */
    var SB = window[GLOB.sb], sbN = 0, sbShots = 0;
    if (SB) {
      Object.keys(SB).forEach(function (id) {
        sbN++;
        var sh = SB[id].shots || {};
        if (typeof sh.shot_count === "number") sbShots += sh.shot_count;
        else if (Array.isArray(sh.shots)) sbShots += sh.shots.length;
      });
    }
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">بيانات الماتشات</div>' +
      '<img src="img/sb_logo.png" alt="" style="height:26px;width:auto;margin:10px 0">' +
      '<div dir="ltr" style="font-size:12px;line-height:1.6;color:#C9C2B4;text-align:left">' + SB_ATTRIB + '</div>' +
      srcMeta([
        ["عدد الماتشات", SB ? ar(sbN) : "…"],
        ["عدد التسديدات المسجلة", SB ? ar(sbShots) : "…"],
        ["الرخصة", "بيانات ستاتسبومب، وممنوع استخدامها في أي نسخة مدفوعة من التطبيق"],
        ["تاريخ السحب", "مش مسجل في الداتا"],
        ["تاريخ التحقق", srcDate(srcVerify(["https://statsbomb.com"]).date)]
      ]) +
      srcLink("https://statsbomb.com", "صفحة ستاتسبومب") +
      '</div>';

    /* الموسوعة */
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">الموسوعة</div>' +
      '<div class="muted" style="line-height:1.9">لاعيبة وأندية ومدربين ومنتخبات من ويكي بيانات. الرخصة ملك عام، ومفيش شرط إسناد.</div>' +
      srcMeta([
        ["المحتوى", encPending ? "…" : encParts.join(" · ")],
        ["المصدر", encMeta ? (encMeta.source || "Wikidata") : "Wikidata"],
        ["الرخصة", '<span dir="ltr">' + ("Wikidata, " + licName(encMeta && encMeta.license)) + '</span>'],
        ["تاريخ السحب", srcDate(encMeta && encMeta.retrieved)],
        ["تاريخ التحقق", srcDate(srcVerify(["https://www.wikidata.org"]).date)]
      ]) +
      srcLink("https://www.wikidata.org", "صفحة ويكي بيانات") +
      '</div>';

    /* نتايج ومواعيد الماتشات */
    var F = window[GLOB.fixtures], snap = "", FA = null;
    if (F) { snap = (F.meta || {}).snapshot_date || ""; FA = fixAll(); }
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">نتايج ومواعيد الماتشات</div>' +
      '<div class="muted" style="line-height:1.9">جداول الدوريات من مشروع مفتوح تحت رخصة ملك عام.</div>' +
      srcMeta([
        ["الدوريات", FA ? ar(FA.leagues) : "…"],
        ["الماتشات في الملف", FA ? ar(FA.fileTotal) : "…"],
        ["ماتشات بنتيجة في الملف", FA ? ar(FA.fileFin) : "…"],
        ["الرخصة", '<span dir="ltr">openfootball/football.json, CC0 1.0</span>'],
        ["تاريخ السحب", srcDate(snap)],
        ["تاريخ التحقق", srcDate(srcVerify(["https://github.com/openfootball/football.json"]).date)]
      ]) +
      srcLink("https://github.com/openfootball/football.json", "صفحة المصدر") +
      '</div>';

    /* المراجع العلمية */
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">المراجع العلمية للدروس</div>' +
      '<div class="muted" style="line-height:1.9">كل درس بيذكر مصدره في آخره، والمراجع زي ما هي من المصدر من غير تغيير.</div>' +
      srcMeta([
        ["عدد الدروس", ar(lessons)],
        ["دروس ليها مراجع", ar(withRef)],
        ["مراجع مختلفة", ar(nUrl)],
        ["تاريخ التحقق", srcDate(VR.date)],
        ["لينكات فتحت في الفحص", ar(VR.ok)],
        ["لينكات بتمنع الفحص الآلي", ar(VR.block)],
        [nUrl - VR.ok - VR.block > 0 ? "لينكات من غير فحص" : "", nUrl - VR.ok - VR.block > 0 ? ar(nUrl - VR.ok - VR.block) : ""]
      ]) +
      '</div>';

    /* التطبيق */
    h += '<div class="card" style="margin-top:12px">' +
      '<div class="ttl">التطبيق</div>' +
      '<div class="muted" style="line-height:1.9">مِضمار بيعمل أوفلاين. كل الداتا جوه التطبيق، ومفيش أي حاجة بتتبعت لسيرفر.</div>' +
      '</div>';
    return h;
  }

  window.MDM_DBUI = {
    encyc: encyc, sec: secView, item: itemView,
    matches: matchesView, league: leagueView, match: matchView,
    bank: bankView, play: playView,
    openSec: function (k) { q = ""; cap = 40; go({ n: "encycSec", k: k }); },
    openItem: function (k, id) { go({ n: "encycItem", k: k, id: id }); },
    openLeague: function (idx) { lgCap = 40; go({ n: "league", i: Number(idx) || 0 }); },
    openMatch: function (lgIdx, i) { go({ n: "match", id: Number(lgIdx) || 0, i: i }); },
    openMatches: function () { go({ n: "matches" }); },
    openBank: function () { selType = ""; selLevel = 0; play = null; go({ n: "quizbank" }); },
    openSB: function () { go({ n: "sb" }); },
    sbOpen: function (id, t) { go({ n: "sbm", id: String(id), t: t || "shots" }); },
    sbTeam: function (t) { sbTeam = (t === "away" ? "away" : "home"); refresh(); },
    openSources: function () { go({ n: "sources" }); },
    moreLeague: function () { lgCap += 40; refresh(); },
    more: function () { cap += 40; refresh(); },
    q: function (v) {
      q = v || "";
      var box = document.getElementById("db-list");
      if (box && window[GLOB[secKind]]) box.innerHTML = listHTML(secKind, window[GLOB[secKind]]);
    },
    pickLevel: function (v) { selLevel = Number(v) || 0; refresh(); },
    pickType: function (t) { selType = t || ""; refresh(); },
    start: function () { play = null; go({ n: "quizplay", k: selType || "", d: selLevel || 0 }); },
    again: function () { play = null; answers = {}; refresh(); },
    answer: function (i, j) {
      if (!play || !play[i] || answers[i] !== undefined) return;
      answers[i] = j;
      refresh();
    }
  };
  window.MDM_DBUI._view = {
    encyc: function () { return secView("players", ""); },
    sec: function (r) { return secView(r.k, r.q); },
    item: function (r) { return itemView(r.k, r.id); },
    matches: function () { return matchesView(); },
    league: function (r) { return leagueView(r.i || 0); },
    match: function (r) { return matchView(r.id || 0, r.i || 0); },
    bank: function () { return bankView(); },
    play: function (r) { return playView(r.k || "", r.d || 0); },
    sb: function () { return sbMatches(); },
    sbm: function (r) { return sbmView(r.id || "", r.t || ""); },
    sources: function () { return sourcesView(); }
  };
})();
