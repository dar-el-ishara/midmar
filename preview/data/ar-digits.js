/* أرقام عربية في كل مكان */
(function () {
  var AR = '٠١٢٣٤٥٦٧٨٩';
  /* النص اللاتيني بيفضل بأرقامه اللاتينية:
     (١) نص كله لاتيني بلا حرف عربي واحد → أرقامه تتساب زي ما هي.
     (٢) جوه نص عربي: رقم ملزوق بحرف لاتيني من غير مسافة (the 6th · v0.36.2) بيفضل لاتيني،
         وأي رقم تاني بيتحوّل عربي-هندي زي الأصل. */
  var LAT = /[A-Za-z]/;
  function latSafe(seg) {
    if (!/[0-9]/.test(seg)) return seg;
    /* النص اللاتيني الكامل (فيه حروف لاتينية ومفيش حرف عربي) أرقامه تتساب لاتينية.
       عقدة فيها أرقام بس جوه واجهة عربية بتتحوّل زي الأصل — دي اللي كانت بتكسر عدّادات الحصة. */
    if (!/[\u0621-\u064A]/.test(seg) && /[A-Za-z]/.test(seg)) return seg;
    var out = "", i = 0, n = seg.length;
    while (i < n) {
      var c = seg.charAt(i);
      if (c < "0" || c > "9") { out += c; i++; continue; }
      var j = i; while (j < n && seg.charAt(j) >= "0" && seg.charAt(j) <= "9") j++;
      var run = seg.slice(i, j);
      var latin = (i > 0 && LAT.test(seg.charAt(i - 1))) || (j < n && LAT.test(seg.charAt(j)));
      out += latin ? run : run.replace(/[0-9]/g, function (x) { return AR[+x]; });
      i = j;
    }
    return out;
  }
  function cv(t) {
    if (!/[0-9]/.test(t)) return t;
    /* الأرقام بتتحوّل عربي-هندي حتى جوه النص اللاتيني (سنة زي 2018 تبقى ٢٠١٨).
       الاستثناء الوحيد هو اللينكات نفسها، وبتتفلتر تحت بـregex اللينك. */
    var out = "", last = 0, m;
    /* قاعدة اللينكات: لازم تشمل كل حروف URL عشان أي لينك يعدي زي ما هو. حرف ناقص = لينك بيتقطع وأرقامه بتتحوّل. */
    /* حزام أمان: لينك، DOI، أو دومين عريان — بيفضل لاتيني زي ما هو */
    var re = /https?:\/\/\S+|10\.\d{4,9}\/\S*|\b(?:[A-Za-z0-9-]+\.)+(?:com|org|net|gov|edu|io|ac|co|uk|int|info)\b\S*/g;
    while ((m = re.exec(t))) {
      out += latSafe(t.slice(last, m.index));
      out += m[0];
      last = m.index + m[0].length;
    }
    out += latSafe(t.slice(last));
    out = out.replace(/([\u0660-\u0669])\.(?=[\u0660-\u0669])/g, "$1\u066b");
    /* فاصل الترقيم: رقم في أول النص وبعده فاصل واسم بيبدأ برقم = ترقيم صف، مش كسر: نقطة عادية + مسافة */
    out = out.replace(/^(\s*)([\u0660-\u0669]{1,3})[\u066b.](?=[\u0660-\u0669])/, "$1$2. ");
    return sep(out);
  }
  /* ممنوع فاصل نقطي ملزوق في رقم عربي: بيشبه الصفر. بنحوّله لشرطة بمسافات */
  function sep(t) {
    return String(t)
      .replace(/([\u0660-\u0669])[\u00b7\u2022\u2219\u22c5]/g, "$1 \u2014 ")
      .replace(/[\u00b7\u2022\u2219\u22c5]([\u0660-\u0669])/g, " \u2014 $1");
  }
  /* مقطع نتيجة البحث نص من الداتا: بيتساب زي ما هو — لا تحويل أرقام ولا «·»→«—» ولا أي مسافة بتتغيّر */
  function cvHtml(h) {
    return String(h).split(/(<div[^>]*xd-snip[^>]*>[\s\S]*?<\/div>|<span[^>]*(?:ltr-safe|dir="ltr")[^>]*>[\s\S]*?<\/span>)/).map(function (part) {
      if (/^<div[^>]*xd-snip/.test(part)) return part;
      if (/^<span[^>]*(?:ltr-safe|dir="ltr")/.test(part)) {
        if (!/numIso/.test(part)) return part;
        return part.replace(/(<[^>]*>)|([^<]+)/g, function (m, tag, txt) { return tag ? tag : sep(cv(txt)); });
      }
      return part.replace(/(<[^>]*>)|([^<]+)/g, function (m, tag, txt) { return tag ? tag : sep(cv(txt)); });
    }).join("");
  }
  function skipNode(n) {
    try {
      var p = (n && n.nodeType === 1) ? n : (n && n.parentNode);
      if (!p || !p.closest) return false;
      /* numIso ملفوف LTR للاتجاه بس (مش نص لاتيني) — أرقامه بتتحوّل عربي زي أي رقم في الواجهة */
      if (p.closest('.numIso')) return false;
      /* أي عنصر رابط أو بلوك مصدر: مفيش تحويل أرقام جواه خالص */
      /* التخطي بالبنية: أي عنصر معزول بطبيعته (لينك، كود، LTR، أو بلوك مصدر) أرقامه ما تتلمسش */
      return !!p.closest('script,style,pre,code,textarea,noscript,.nov,a,[dir="ltr"],[class^="xd-sv"],[class*=" xd-sv"],[class*="ltr-safe"],[class*="doi"]');
    } catch (e) { return false; }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { root.nodeValue = sep(cv(root.nodeValue)); return; }
    if (root.nodeType !== 1) return;
    var tag = root.nodeName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return;
    var arr = [], n;
    try {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      while ((n = w.nextNode())) arr.push(n);
    } catch (e) {}
    for (var i = 0; i < arr.length; i++) {
      try {
        var t = arr[i], p = t.parentNode;
        if (!p) continue;
        var pn = p.nodeName;
        if (pn === 'SCRIPT' || pn === 'STYLE' || pn === 'TEXTAREA') continue;
        /* مقطع نتيجة البحث نص من الداتا: ممنوع أي تحويل يغيّر مسافة أو يضيفها */
        if (p.closest && p.closest('.xd-snip')) continue;
        /* عنصر معزول (LTR أو بلوك مصدر): أرقامه ما تتلمسش — نفس قاعدة skipNode */
        if (p.closest && p.closest('.numIso')) { t.nodeValue = sep(cv(t.nodeValue)); continue; }
        if (p.closest && p.closest('a,[dir="ltr"],[class*="ltr-safe"],[class*="xd-sv"],script,style,textarea')) continue;
        t.nodeValue = sep(cv(t.nodeValue));
      } catch (e) {}
    }
  }
  function run(root) { try { walk(root || document.body); } catch (e) {} }
  try {
    var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (d && d.set) {
      Object.defineProperty(Element.prototype, 'innerHTML', {
        configurable: true, enumerable: d.enumerable, get: d.get,
        set: function (v) { try { if (typeof v === 'string' && /[0-9\u00b7\u2022\u2219\u22c5]/.test(v) && !skipNode(this)) v = cvHtml(v); } catch (e) {} d.set.call(this, v); }
      });
    }
    var ih = Element.prototype.insertAdjacentHTML;
    if (ih) Element.prototype.insertAdjacentHTML = function (pos, v) { try { if (typeof v === 'string' && /[0-9\u00b7\u2022\u2219\u22c5]/.test(v) && !skipNode(this)) v = cvHtml(v); } catch (e) {} return ih.call(this, pos, v); };
  } catch (e) {}
  try {
    var td = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
    if (td && td.set) Object.defineProperty(Node.prototype, 'textContent', { configurable: true, enumerable: td.enumerable, get: td.get,
      set: function (v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cv(v); } catch (e) {} td.set.call(this, v); } });
  } catch (e) {}
  try {
    var ti = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'innerText');
    if (ti && ti.set) Object.defineProperty(HTMLElement.prototype, 'innerText', { configurable: true, enumerable: ti.enumerable, get: ti.get,
      set: function (v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cv(v); } catch (e) {} ti.set.call(this, v); } });
    var nv = Object.getOwnPropertyDescriptor(CharacterData.prototype, 'nodeValue');
    if (nv && nv.set) Object.defineProperty(CharacterData.prototype, 'nodeValue', { configurable: true, enumerable: nv.enumerable, get: nv.get,
      set: function (v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cv(v); } catch (e) {} nv.set.call(this, v); } });
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(); }); else run();
  try {
    /* دفعة واحدة: كان بيعمل TreeWalker لكل عقدة مضافة لوحدها (٩٨ مشي في فتحة درس واحدة).
       دلوقتي بنجمع الإضافات، ونشيل اللي جوّه غيره، ونمشي مرة واحدة على الأعلى بس. */
    var _arPending = [], _arT = 0;
    function _arFlush() {
      _arT = 0;
      var list = _arPending; _arPending = [];
      if (!list.length) return;
      if (list.length > 40) { try { run(document.getElementById('app') || document.body); } catch (e) {} return; }
      var top = [];
      for (var i = 0; i < list.length; i++) {
        var n = list[i], inside = false;
        for (var j = 0; j < top.length; j++) {
          if (top[j] !== n && top[j].contains && top[j].contains(n)) { inside = true; break; }
        }
        if (!inside) top.push(n);
      }
      for (var k = 0; k < top.length; k++) { try { run(top[k]); } catch (e) {} }
    }
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var m = ms[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) { var _n = m.addedNodes[j]; if (_n && _n.nodeType === 1) _arPending.push(_n); } } }
      if (_arPending.length && !_arT) _arT = setTimeout(_arFlush, 16);
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}


  try {
    var ctn = document.createTextNode.bind(document);
    document.createTextNode = function (s) { try { return ctn(cv(String(s))); } catch (e) { return ctn(s); } };
  } catch (e) {}
  try {
    var dd = Object.getOwnPropertyDescriptor(CharacterData.prototype, 'data');
    if (dd && dd.set) Object.defineProperty(CharacterData.prototype, 'data', { configurable: true, enumerable: dd.enumerable, get: dd.get,
      set: function (v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cv(v); } catch (e) {} dd.set.call(this, v); } });
  } catch (e) {}
})();
