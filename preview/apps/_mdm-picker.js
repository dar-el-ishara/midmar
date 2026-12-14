/* قوايم وأزرار اختيار بشكل التطبيق — بدل عناصر النظام */
(function () {
  var CSS = ''
    + '.mdm-pk{position:relative;display:block;width:100%}'
    + '.mdm-pk>select{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important;left:0!important;top:0!important;overflow:hidden!important}'
    + '.mdm-pk-btn{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;'
    + 'background:#EDE7D8;color:#1B1F24;border:1px solid #DED6C4;border-radius:12px;padding:9px 12px;font:inherit;font-size:14px;line-height:1.4;text-align:right;cursor:pointer}'
    + '.mdm-pk-btn .cv{width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #C9C2B4;flex:none}'
    + '.mdm-pk-wrap{position:absolute;top:0;left:0;z-index:99999;display:flex;align-items:flex-end;justify-content:center;background:rgba(9,18,20,.62)}'
    + '.mdm-pk-sheet{width:100%;max-width:520px;overflow:auto;background:#0d1b1e;border:1px solid #2b3b3f;border-radius:18px 18px 0 0;padding:6px 0 10px;box-shadow:0 -8px 30px rgba(0,0,0,.45)}'
    + '.mdm-pk-h{display:flex;align-items:center;justify-content:space-between;padding:10px 16px 8px;color:#f6f2e9;font-size:13px;line-height:1.3;opacity:.8}'
    + '.mdm-pk-h button{background:transparent;border:0;color:#f6f2e9;font:inherit;font-size:13px;opacity:.85;cursor:pointer;padding:4px}'
    + '.mdm-pk-o{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 16px;color:#f6f2e9;font-size:15px;line-height:1.4;border-top:1px solid #22343a;cursor:pointer}'
    + '.mdm-pk-o.on{color:#F07827;font-weight:700}'
    + '.mdm-pk-o .tick{opacity:0;color:#F07827;font-size:15px}'
    + '.mdm-pk-o.on .tick{opacity:1}'
    + 'input[type="radio"],input[type="checkbox"]{-webkit-appearance:none;appearance:none;width:20px;height:20px;border:2px solid #30343A;background:#23282E;vertical-align:-4px;position:relative;cursor:pointer;box-sizing:border-box}'
    + 'input[type="radio"]{border-radius:50%}'
    + 'input[type="checkbox"]{border-radius:6px}'
    + 'input[type="radio"]:checked{border-color:#F07827}'
    + 'input[type="radio"]:checked:after{content:"";position:absolute;inset:3px;border-radius:50%;background:#F07827}'
    + 'input[type="checkbox"]:checked{border-color:#F07827;background:#F07827}'
    + 'input[type="checkbox"]:checked:after{content:"\\2713";position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;line-height:1}'
    + 'select{accent-color:#F07827}'
    + 'select:not([data-mdm-pk=\"1\"]){-webkit-appearance:none;appearance:none;background:#23282E !important;color:#F4F1EA !important;border:1px solid #30343A !important;border-radius:12px !important;padding:9px 12px !important;font:inherit;font-size:14px !important;min-height:40px}';
  function css() {
    if (document.getElementById('mdm-pk-css')) return;
    var s = document.createElement('style'); s.id = 'mdm-pk-css'; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  var OPEN = null;
  function close() { if (OPEN) { OPEN.remove(); OPEN = null; } }
  function labelOf(sel) {
    var o = sel.options[sel.selectedIndex];
    return o ? (o.textContent || '').trim() : '';
  }
  function titleOf(sel) {
    var t = (sel.getAttribute('aria-label') || '').trim();
    if (t) return t;
    var lb = sel.closest ? sel.closest('label') : null;
    if (lb) {
      var sp = lb.querySelector('span');
      if (sp && !sp.classList.contains('cv')) { var x = (sp.textContent || '').trim(); if (x) return x; }
    }
    var th = sel.getAttribute('data-title');
    return th ? th : '';
  }
  function open(sel, btn) {
    close();
    var wrap = document.createElement('div'); wrap.className = 'mdm-pk-wrap';
    var sheet = document.createElement('div'); sheet.className = 'mdm-pk-sheet';
    var h = document.createElement('div'); h.className = 'mdm-pk-h';
    var t = document.createElement('span'); t.textContent = titleOf(sel); t.style.cssText = 'color:#f6f2e9;font-size:13px;line-height:1.3;opacity:.85';
    var x = document.createElement('button'); x.type = 'button'; x.textContent = 'إغلاق';
    x.onclick = function (e) { e.stopPropagation(); close(); };
    h.appendChild(t); h.appendChild(x); sheet.appendChild(h);
    for (var i = 0; i < sel.options.length; i++) {
      (function (i) {
        var o = sel.options[i];
        var row = document.createElement('div');
        row.className = 'mdm-pk-o' + (i === sel.selectedIndex ? ' on' : '');
        var sp = document.createElement('span'); sp.textContent = (o.textContent || '').trim();
        sp.style.cssText = 'color:' + (i === sel.selectedIndex ? '#F07827' : '#f6f2e9') + ';font-size:15px;line-height:1.4;display:inline-block';
        var tk = document.createElement('span'); tk.className = 'tick'; tk.textContent = '\u2713'; tk.style.cssText = 'color:#F07827;font-size:15px;opacity:' + (i === sel.selectedIndex ? '1' : '0');
        row.appendChild(sp); row.appendChild(tk);
        row.onclick = function (e) {
          e.stopPropagation();
          if (sel.selectedIndex !== i) {
            sel.selectedIndex = i;
            try { sel.dispatchEvent(new Event('input', { bubbles: true })); } catch (err) {}
            try { sel.dispatchEvent(new Event('change', { bubbles: true })); } catch (err) {}
          }
          sync(sel);
          close();
        };
        sheet.appendChild(row);
      })(i);
    }
    wrap.appendChild(sheet);
    wrap.onclick = function (e) { if (e.target === wrap) close(); };
    var de = document.documentElement;
    var H = window.innerHeight || de.clientHeight;
    var Wd = de.clientWidth || window.innerWidth;
    wrap.style.top = (window.pageYOffset || de.scrollTop || 0) + 'px';
    wrap.style.width = Wd + 'px';
    wrap.style.height = H + 'px';
    sheet.style.maxHeight = Math.round(H * 0.7) + 'px';
    de.appendChild(wrap);
    OPEN = wrap;
    window.addEventListener('scroll', close, { once: true, passive: true });
  }
  function sync(sel) {
    var host = sel.parentNode;
    if (!host || !host.classList || !host.classList.contains('mdm-pk')) return;
    var btn = host.querySelector('.mdm-pk-btn');
    if (btn) btn.firstChild.textContent = labelOf(sel) || '';
  }
  function enhance(sel) {
    if (!sel || sel.getAttribute('data-mdm-pk') === '1') return;
    var host = sel.parentNode;
    if (!host) return;
    sel.setAttribute('data-mdm-pk', '1');
    var box = document.createElement('div'); box.className = 'mdm-pk';
    host.insertBefore(box, sel);
    box.appendChild(sel);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'mdm-pk-btn';
    var lbl = document.createElement('span'); lbl.textContent = labelOf(sel) || '';
    var cv = document.createElement('span'); cv.className = 'cv';
    btn.appendChild(lbl); btn.appendChild(cv);
    btn.onclick = function (e) { e.preventDefault(); e.stopPropagation(); open(sel, btn); };
    box.appendChild(btn);
    try { sel.addEventListener('change', function () { sync(sel); }); } catch (e) {}
  }
  function pass() {
    var sels = document.getElementsByTagName('select');
    for (var i = 0; i < sels.length; i++) { try { enhance(sels[i]); } catch (e) {} }
  }
  function boot() { try { css(); pass(); } catch (e) {} }
  try {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || t.nodeName !== 'SELECT') return;
      if (t.getAttribute('data-mdm-pk') === '1') return;
      e.preventDefault(); e.stopPropagation();
      try {
        enhance(t);
        var box = t.parentNode, b = box && box.querySelector ? box.querySelector('.mdm-pk-btn') : null;
        if (b && b.onclick) b.onclick({ preventDefault: function () {}, stopPropagation: function () {} });
      } catch (err) {}
    }, true);
  } catch (e) {}
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  try { new MutationObserver(function () { pass(); }).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  window.MDM_PICKER = { open: open, close: close };
})();
