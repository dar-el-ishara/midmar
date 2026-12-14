/* نواة البحث — منطق خالص، مفيش DOM ومفيش واجهة.
   التطبيق بيستخدمها في الشاشة، والبوابة بتستخدمها في الفحص، فاللي بيتفحص هو اللي بيشتغل.
   التطبيع من data/norm.js بس (MDM_NORM) — ممنوع نسخة تانية هنا. */
(function (g) {
  var N = g.MDM_NORM;
  if (!N) throw new Error("search_core: MDM_NORM مش محمّل — لازم data/norm.js قبله");

  var corpora = [];        /* [{key,label,boost,order,load,docs}] */
  var byKey = {};
  var built = {};

  function reset() { corpora = []; byKey = {}; built = {}; }

  /* corpus: {key, label, boost, docs:[{ref,title,text,meta}]} — docs ممكن تكون دالة بترجع المصفوفة (تحميل كسول) */
  function addCorpus(c) {
    if (!c || !c.key) throw new Error("search_core: corpus من غير key");
    if (byKey[c.key]) throw new Error("search_core: corpus مكرر " + c.key);
    var e = { key: c.key, label: c.label || c.key, boost: c.boost || 0, docs: c.docs || [], _built: false, _norm: null };
    corpora.push(e); byKey[c.key] = e;
    return e;
  }

  function ensure(e) {
    if (e._built) return e;
    var raw = (typeof e.docs === "function") ? e.docs() : e.docs;
    var out = [], i, d, nt, nb;
    for (i = 0; i < raw.length; i++) {
      d = raw[i];
      nt = N.norm(d.title || "");
      nb = N.norm(d.text || "");
      out.push({ ref: d.ref, title: d.title || "", text: d.text || "", meta: d.meta || null, nt: nt, nb: nb, ntit: nt + " " + nb });
    }
    e._norm = out; e._built = true; e.count = out.length;
    return e;
  }

  /* كل المجموعات: بتتحمّل كلها وقت أول بحث، وكل مجموعة بتتحمل مرة واحدة بس */
  function ensureAll() { var i; for (i = 0; i < corpora.length; i++) ensure(corpora[i]); }

  function countOf(tok, hay) {
    var c = 0, i = 0;
    while ((i = hay.indexOf(tok, i)) >= 0) { c++; i += tok.length; if (c >= 6) break; }
    return c;
  }

  /* الكلمة واقفة لوحدها؟ «ال» التعريف و«و/ف/ب/ل/ك» قبلها جزء من الكلمة نفسها،
     مش مطابقة جزئية: «الانفجارية» = «انفجاريه». */
  var PRE = ["", "ال", "وال", "فال", "بال", "كال", "لل", "و", "ف", "ب", "ل", "ك"];
  function isWord(hay, t, from) {
    var L = hay.length, i = hay.indexOf(t, from);
    while (i >= 0) {
      var a = i - 1, b = i + t.length, word = t, ok = true;
      while (a >= 0 && /[\p{L}\p{N}]/u.test(hay.charAt(a))) { word = hay.charAt(a) + word; a--; }
      if (b < L && /[\p{L}\p{N}]/u.test(hay.charAt(b))) ok = false;
      if (ok && PRE.indexOf(word.slice(0, word.length - t.length)) >= 0) return true;
      i = hay.indexOf(t, i + 1);
    }
    return false;
  }

  /* الكلمة اللاتينية القصيرة (٢–٤ حروف) لازم تبدأ كلمة: «ACL» مش جوّه «Intraclass».
     العربية مستثناة — «الانفجارية» = «انفجاريه» لازم تتطابق. */
  function shortLat(t) { return t.length >= 2 && t.length <= 4 && /^[a-z0-9]+$/.test(t); }
  function atStart(hay, t) {
    var i = hay.indexOf(t);
    while (i >= 0) {
      if (i === 0 || !/[\p{L}\p{N}]/u.test(hay.charAt(i - 1))) return true;
      i = hay.indexOf(t, i + 1);
    }
    return false;
  }

  function scoreDoc(doc, toks, full, e) {
    /* الترتيب: الكلمة الكاملة (بعد التطبيع) بتاخد زيادة نقاط كبيرة فوق أي مطابقة جزئية،
       ومفيش خصم على المطابقة الجزئية — العربية محتاجة «ال» و«و/ب/ل/ك» تتطابق. */
    var s = e.boost, i2, t, inT, c;
    for (i2 = 0; i2 < toks.length; i2++) {
      t = toks[i2];
      if (!t) continue;
      var sl = shortLat(t), inB;
      /* مطابقة كلمة كاملة: «التمرير» ما تجيبش «…ويتم…» ولا «…يستقبل…»
         «ال» التعريف و«و/ف/ب/ل/ك» قبل الكلمة مقبولين (isWord)، مش أي جزء من كلمة أطول. */
      inT = sl ? atStart(doc.nt, t) : isWord(doc.nt, t, 0);
      inB = sl ? atStart(doc.nb, t) : isWord(doc.nb, t, 0);
      if (!inT && !inB) return -1;
      if (inT) { c = countOf(t, doc.nt); s += 12 + (c > 1 ? 2 : 0); }
      else { c = countOf(t, doc.nb); s += 1 + (c > 2 ? 1 : 0); }
      if (isWord(doc.ntit, t, 0)) s += 60;   /* الكلمة كاملة — زيادة بس، مفيش خصم للجزئية */
    }
    if (full && full.length > 3 && doc.ntit.indexOf(full) >= 0) s += 20;
    return s;
  }

  /* استعلام: {q, limit, keys} → {q, tokens, groups:[{key,label,count,items}], total, searched}
     كل توكينز الاستعلام لازم توجد (AND). آخر توكين بيتطابق كبادئة عشان الكتابة أثناء البحث. */
  function query(q, opt) {
    opt = opt || {};
    var limit = opt.limit || 30;
    var keys = opt.keys || null;
    var nq = N.norm(q || "");
    if (!nq) return { q: q || "", tokens: [], groups: [], total: 0, searched: {} };
    var toks = N.tokens(nq), alt = [], i;
    /* بديل «ال»: بنجرب من غير «ال» لو الاستعلام بدأ بيها */
    if (toks.length && N.stripAl(toks[0]) !== toks[0]) { alt = toks.slice(); alt[0] = N.stripAl(alt[0]); }
    ensureAll();
    var groups = [], total = 0, searched = {};
    corpora.forEach(function (e) {
      if (keys && keys.indexOf(e.key) < 0) return;
      searched[e.key] = e.count;
      var items = [], list = e._norm;
      for (var k = 0; k < list.length; k++) {
        var s1 = scoreDoc(list[k], toks, nq, e);
        var s2 = alt.length ? scoreDoc(list[k], alt, nq, e) - 2 : -1;
        var s = Math.max(s1, s2);
        if (s >= 0) items.push({ doc: list[k], score: s });
      }
      items.sort(function (a, b) { return b.score - a.score; });
      total += items.length;
      if (items.length) groups.push({ key: e.key, label: e.label, count: items.length, items: items.slice(0, limit) });
    });
    /* نأخذ من كل مجموعة لحد الحد الكلي، بالتبادل، عشان مجموعة كبيرة متبلعش الباقي */
    var picked = 0, outGroups = [];
    for (var round = 0; picked < limit; round++) {
      var added = 0;
      for (var gi = 0; gi < groups.length && picked < limit; gi++) {
        var it = groups[gi].items[round];
        if (!it) continue;
        if (!outGroups[gi]) outGroups[gi] = { key: groups[gi].key, label: groups[gi].label, count: groups[gi].count, items: [] };
        outGroups[gi].items.push(it);
        picked++; added++;
      }
      if (!added) break;
    }
    return { q: q || "", tokens: toks, groups: outGroups.filter(Boolean), total: total, searched: searched };
  }

  /* خريطة مواضع: نص مطبَّع + لكل حرف في المطبع موضعه في الأصل.
     النص اللي بيتعرض للمستخدم هو الأصل دايمًا؛ التطبيع في الخريطة بس. */
  function align(orig) {
    var s = String(orig || ""), norm = "", map = [], prevSpace = true, i, c, m, j;
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      m = N.mapChar(c);
      if (!m) continue;
      m = m.toLowerCase();
      if (/\s/.test(m)) m = " ";
      if (m === " ") { if (prevSpace) continue; prevSpace = true; }
      else prevSpace = false;
      for (j = 0; j < m.length; j++) { norm += m.charAt(j); map.push(i); }
    }
    /* trim لازم يقصّ map معاه — وإلا كل المؤشرات بتزحف والمسافات بتضيع من المقطع (كلمات بتلزق) */
    var lead = 0, tail = norm.length;
    while (lead < tail && norm.charAt(lead) === " ") lead++;
    while (tail > lead && norm.charAt(tail - 1) === " ") tail--;
    return { norm: norm.slice(lead, tail), map: map.slice(lead, tail), orig: s };
  }

  /* مقطع حوالين أول تطابق + مدى الكلمة عشان الواجهة تلفّها.
     بيرجع {before, hit, after, found} — الواجهة هي اللي بتحوّلهم لـHTML (مفيش HTML من هنا). */
  function firstWordStart(hay, t) {
    var i = hay.indexOf(t);
    while (i >= 0) {
      if (i === 0 || !/[\p{L}\p{N}]/u.test(hay.charAt(i - 1))) return i;
      i = hay.indexOf(t, i + 1);
    }
    return -1;
  }
  function snippet(docText, toks, span) {
    span = span || 70;
    var a = align(docText), at = -1, i, t;
    for (i = 0; i < toks.length; i++) {
      t = toks[i]; if (!t) continue;
      var k = shortLat(t) ? firstWordStart(a.norm, t) : a.norm.indexOf(t);
      if (k >= 0 && (at < 0 || k < at)) at = k;
    }
    if (at < 0) return { before: String(docText || "").slice(0, span * 2), hit: "", after: "", found: false };
    var from = Math.max(0, at - span), to = Math.min(a.norm.length, at + toks[0].length + span);
    var oFrom = a.map[from], oTo = a.map[to - 1] + 1;
    var oHitFrom = a.map[at], oHitTo = a.map[Math.min(to - 1, at + toks[0].length - 1)] + 1;
    /* القطع عند حدود الكلمة: ممنوع «…ويتم…» أو «…بعد ا…» */
    function edge(x, side) {
      var t = String(x || '');
      if (!t) return t;
      if (side === 'start') {
        var i = t.indexOf(' ');
        if (i > 0) t = '…' + t.slice(i + 1);
      } else {
        var j = t.lastIndexOf(' ');
        if (j > 0) t = t.slice(0, j) + '…';
      }
      return t;
    }
    return {
      before: from > 0 ? edge(a.orig.slice(oFrom, oHitFrom), 'start') : a.orig.slice(oFrom, oHitFrom),
      hit: a.orig.slice(oHitFrom, oHitTo),
      after: to < a.norm.length ? edge(a.orig.slice(oHitTo, oTo), 'end') : a.orig.slice(oHitTo, oTo),
      found: true
    };
  }


  /* تجميع المصطلحات بالاسم العربي: صف واحد لكل اسم، وكل الدروس اللي فيه.
     الداتا متتلمسش — ده عرض بس. التطبيق والبوابة بيستخدموا نفس الدالة. */
  function groupTerms(lessonIndex) {
    var byAr = {}, order = [], i, j, L, arr, t, ar, en, e;
    for (i = 0; i < (lessonIndex || []).length; i++) {
      L = lessonIndex[i]; if (!L) continue;
      arr = L.terms || [];
      if (Object.prototype.toString.call(arr) !== "[object Array]") continue;
      for (j = 0; j < arr.length; j++) {
        t = arr[j]; if (!t) continue;
        ar = Object.prototype.toString.call(t) === "[object Array]" ? (t[0] || "") : (t.ar || t[0] || "");
        en = Object.prototype.toString.call(t) === "[object Array]" ? (t[1] || "") : (t.en || t[1] || "");
        ar = String(ar).trim(); if (!ar) continue;
        e = byAr[ar];
        if (!e) { e = byAr[ar] = { ar: ar, en: [], lessons: [] }; order.push(ar); }
        en = String(en || "").trim();
        if (en && e.en.indexOf(en) < 0) e.en.push(en);
        var key = (L.center || "") + "/" + L.id;
        if (!e._k) e._k = {};
        if (!e._k[key]) { e._k[key] = 1; e.lessons.push({ id: L.id, title: L.title || L.ar || L.id, center: L.center || "" }); }
      }
    }
    return order.map(function (k) { return byAr[k]; });
  }

  /* فلترة مجموعة مصطلحات بالاستعلام (عربي أو إنجليزي) */
  function termMatches(terms, q) {
    var nq = N.norm(q || "");
    if (!nq) return [];
    return (terms || []).filter(function (t) {
      if (N.norm(t.ar).indexOf(nq) >= 0) return true;
      for (var i = 0; i < t.en.length; i++) {
        var ne = N.norm(t.en[i]);
        /* كلمة كاملة في الإنجليزي: «ACL» مش جوّه «intraclass» */
        if (ne === nq) return true;
        if (new RegExp("(^|[^a-z0-9])" + nq.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(ne)) return true;
      }
      return false;
    });
  }

  var API = {
    reset: reset, addCorpus: addCorpus, query: query, snippet: snippet, align: align,
    groupTerms: groupTerms, termMatches: termMatches,
    corpora: function () { return corpora.map(function (e) { return { key: e.key, label: e.label, count: e._built ? e.count : null }; }); },
    ensureAll: ensureAll,
    /* كل المستندات المبنيّة لمجموعة — للقياس والبوابات: نفس المصفوفة اللي الواجهة بترسم منها */
    docs: function (key) { var e = byKey[key]; if (!e) return []; ensure(e); return e._norm; },
    ver: 1
  };
  g.MDM_SEARCH = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : globalThis);
