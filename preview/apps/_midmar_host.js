/* هيدر مِضمار فوق أي تطبيق جوه مِضمار + شيل التاب السفلي وتحويله لتنقّل داخلي فوق */
(function () {
  function run() {
    try {
      if (document.getElementById('mdm-host-bar')) return;
      var appName = (document.body.getAttribute('data-mdm-app-name') || document.title || '').replace(/^مِضمار\s*[·\-]\s*/, '').trim();
      var bar = document.createElement('div');
      bar.id = 'mdm-host-bar';
      bar.setAttribute('style', [
        'position:fixed', 'top:0', 'left:0', 'right:0', 'z-index:99999',
        'display:flex', 'align-items:center', 'gap:10px',
        'background:#1F1D1B', 'color:#F3EDE4',
        'padding:10px 12px', 'border-bottom:1px solid rgba(201,139,62,.45)',
        'font-family:inherit', 'direction:rtl'
      ].join(';'));
      bar.innerHTML =
        '<button id="mdm-host-back" aria-label="رجوع" style="background:none;border:1px solid rgba(201,139,62,.55);color:#C98B3E;border-radius:10px;min-width:44px;min-height:44px;font-size:20px;line-height:1;cursor:pointer">›</button>' +
        '<div style="flex:1 1 auto;min-width:0">' +
          '<div style="font-size:13px;color:#C98B3E;line-height:1.4">مِضمار</div>' +
          '<div id="mdm-host-title" style="font-size:15px;font-weight:700;line-height:1.5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></div>' +
        '</div>';
      document.body.insertBefore(bar, document.body.firstChild);
      document.body.style.paddingTop = '62px';
      document.getElementById('mdm-host-title').textContent = appName || 'تطبيق';
      document.getElementById('mdm-host-back').addEventListener('click', function () {
        if (history.length > 1) history.back(); else location.href = '../../index.html';
      });
      /* التاب السفلي بتاع التطبيق → تنقّل داخلي فوق، مش تاب تاني تحت */
      var nav = document.getElementById('nav') || document.querySelector('nav.tabbar, .tabbar, #tabbar');
      if (nav) {
        var cs = window.getComputedStyle(nav);
        if (cs.position === 'fixed' || cs.position === 'sticky') {
          nav.setAttribute('data-mdm-moved', '1');
          nav.style.position = 'sticky';
          nav.style.top = '0';
          nav.style.bottom = 'auto';
          nav.style.zIndex = '9999';
          nav.style.borderTop = 'none';
          nav.style.borderBottom = '1px solid rgba(201,139,62,.35)';
          bar.parentNode.insertBefore(nav, bar.nextSibling);
          var pad = parseInt(cs.paddingBottom || '0', 10) || 0;
          if (pad) document.body.style.paddingBottom = '0';
        }
      }
      try {
        var els = document.querySelectorAll('header, .hd, #hd, .topbar, #topbar, .appbar, #appbar, .head, #head');
        Array.prototype.forEach.call(els, function (el) {
          if (el === bar || el === nav) return;
          var r = el.getBoundingClientRect(), cs2 = window.getComputedStyle(el);
          if ((cs2.position === 'fixed' || cs2.position === 'sticky') && r.top <= 4) el.style.display = 'none';
        });
      } catch (e2) {}
      /* مساحة تحت مش سودة فاضية: أقل ارتفاع للصفحة */
      var main = document.querySelector('main') || document.body;
      if (main && main.scrollHeight < window.innerHeight) {
        main.style.minHeight = 'calc(100vh - ' + (bar.offsetHeight + 60) + 'px)';
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 500);
})();

/* الشريط السفلي: مايقصّش الكلام مهما كان عدد العناصر */
(function () {
  var CSS = 'nav a,nav button,.tabbar a,.tabbar button,#tabs a,#tabs button{min-width:0!important;overflow:visible!important}' +
    'nav a span,nav a b,nav a small,nav a em,nav button span,.tabbar a span,#tabs a span,#tabs a b{white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important;max-width:none!important;display:block;line-height:1.25}' +
    'nav.many a,nav.many button,#tabs.many a,#tabs.many button,.tabbar.many a{font-size:11px!important;padding:5px 0 3px!important;letter-spacing:-.2px}' +
    'nav.dense a,nav.dense button,#tabs.dense a,.tabbar.dense a{font-size:10px!important;padding:4px 0 2px!important;letter-spacing:-.3px}' +
    'nav.many a span,nav.many button span,#tabs.many a span,.tabbar.many a span{font-size:11px!important}';
  function fit() {
    try {
      var bars = document.querySelectorAll('nav, #tabs, .tabbar, .tabs');
      Array.prototype.forEach.call(bars, function (bar) {
        var kids = bar.querySelectorAll(':scope > a, :scope > button');
        if (!kids.length) return;
        bar.classList.remove('many', 'dense');
        if (kids.length >= 6) bar.classList.add('many');
        if (kids.length >= 7) bar.classList.add('dense');
        /* لو لسه فيه قص بعد التصغير، صغّر أكتر */
        Array.prototype.forEach.call(kids, function (k) {
          var label = k.querySelector('span, b, small') || k;
          if (label && label.scrollWidth > label.clientWidth + 1) bar.classList.add('dense');
        });
      });
    } catch (e) {}
  }
  function boot() {
    try {
      var st = document.getElementById('mdm-navfit');
      if (!st) { st = document.createElement('style'); st.id = 'mdm-navfit'; st.textContent = CSS; document.head.appendChild(st); }
    } catch (e) {}
    fit(); setTimeout(fit, 400); setTimeout(fit, 1200); setTimeout(fit, 2200); setTimeout(fit, 3500);
    window.addEventListener('resize', fit);
    var pend = null;
    function soon() { if (pend) return; pend = setTimeout(function () { pend = null; fit(); }, 250); }
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
