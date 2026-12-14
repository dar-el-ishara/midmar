/* أرقام عربية في كل مكان */
(function () {
  var AR = '٠١٢٣٤٥٦٧٨٩';
  function cv(t) {
    if (!/[0-9]/.test(t)) return t;
    if (/[A-Za-z]/.test(t) && !/[\u0600-\u06FF]/.test(t)) return t;
    var keep = [];
    function tok(i) { return '\u0000' + String.fromCharCode(0xE000 + i) + '\u0000'; }
    var out = t.replace(/[0-9]+[A-Za-z][A-Za-z0-9]*/g, function (m) { keep.push(m); return tok(keep.length - 1); });
    out = out.replace(/[A-Za-z][A-Za-z0-9 ,.&\/'()\-]*/g, function (m) { keep.push(m); return tok(keep.length - 1); });
    out = out.replace(/[0-9]/g, function (d) { return AR[+d]; });
    out = out.replace(/([\u0660-\u0669])\s*\.\s*(?=[\u0660-\u0669])/g, '$1\u066b');
    return out.replace(/\u0000([\uE000-\uF8FF])\u0000/g, function (_, ch) { return keep[ch.charCodeAt(0) - 0xE000]; });
  }
  function cvHtml(h) { return String(h).replace(/(<[^>]*>)|([^<]+)/g, function (m, tag, txt) { return tag ? tag : cv(txt); }); }
  function skipNode(n) {
    try {
      var p = (n && n.nodeType === 1) ? n : (n && n.parentNode);
      if (!p || !p.closest) return false;
      return !!p.closest('script,style,pre,code,textarea,noscript');
    } catch (e) { return false; }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { if (/[0-9]/.test(root.nodeValue)) root.nodeValue = cv(root.nodeValue); return; }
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
        if (/[0-9]/.test(t.nodeValue)) t.nodeValue = cv(t.nodeValue);
      } catch (e) {}
    }
  }
  function run(root) { try { walk(root || document.body); } catch (e) {} }
  try {
    var d = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if (d && d.set) {
      Object.defineProperty(Element.prototype, 'innerHTML', {
        configurable: true, enumerable: d.enumerable, get: d.get,
        set: function (v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cvHtml(v); } catch (e) {} d.set.call(this, v); }
      });
    }
    var ih = Element.prototype.insertAdjacentHTML;
    if (ih) Element.prototype.insertAdjacentHTML = function (pos, v) { try { if (typeof v === 'string' && /[0-9]/.test(v) && !skipNode(this)) v = cvHtml(v); } catch (e) {} return ih.call(this, pos, v); };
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
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) { var m = ms[i];
        if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) run(m.addedNodes[j]); } }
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
