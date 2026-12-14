/* مِضمار — أصوات الحصة في باني الحصة: صوت كل بلوك، والانتقال من بلوك للتاني،
   وتحذير «فاضل دقيقتين»، وصوت نهاية الحصة. الملفات في audio/block وaudio/system. */
(function () {
  /* أسماء البلوكات زي ما هي مكتوبة في محرك المسار (path-engine) بالحرف */
  var BLOCKS = [
    { k: 'prev', n: 'مراجعة سابقة' },
    { k: 'core', n: 'الدرس العلمي الأساسي' },
    { k: 'explain', n: 'شرح وتوضيح وتطبيق' },
    { k: 'link', n: 'ربط الموضوع بعلوم أخرى' },
    { k: 'test', n: 'اختبار واسترجاع نشط' },
    { k: 'practice', n: 'تطبيق أو مهمة عملية' },
    { k: 'wrap', n: 'تلخيص وتسجيل التقدم' }
  ];
  function nameOf(k) { for (var i = 0; i < BLOCKS.length; i++) if (BLOCKS[i].k === k) return BLOCKS[i].n; return ''; }
  function LS(k, d) { try { var v = localStorage.getItem('mdm_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function SS(k, v) { try { localStorage.setItem('mdm_' + k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cur() { var k = LS('sbv_cur', null); return nameOf(k) ? k : ''; }
  function man(kind) { var M = window.MDM_VOICE_MANIFEST || {}; return M[kind] || {}; }
  function count(kind) { var m = man(kind), n = 0; for (var k in m) if (Object.prototype.hasOwnProperty.call(m, k)) n++; return n; }
  function play(kind, slug, text) {
    if (window.MDM_VOICE) return MDM_VOICE.play(kind, slug, text || '');
    return 'none';
  }
  function chip(on, txt, fn) {
    return '<span class="chip' + (on ? ' on' : '') + '" onclick="' + fn + '">' + esc(txt) + '</span>';
  }
  function inner() {
    var c = cur();
    var h = '';
    if (!c) {
      h += '<div style="margin:6px 0 8px">اختار البلوك اللي أنت فيه، وهتلاقي صوته والانتقالات منه:</div>';
      h += '<div style="display:flex;gap:6px;flex-wrap:wrap">';
      for (var i = 0; i < BLOCKS.length; i++) h += chip(false, BLOCKS[i].n, "MDM_SBV.pick('" + BLOCKS[i].k + "')");
      h += '</div>';
      return h;
    }
    h += '<div style="margin:6px 0 8px"><b>أنت في: ' + esc(nameOf(c)) + '</b>' +
      ' <span style="opacity:.7">(<span class="lbl">اضغط تسمع صوت البلوك</span>)</span></div>';
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' +
      chip(true, 'صوت البلوك', "MDM_SBV.block()") +
      chip(false, 'فاضل دقيقتين', "MDM_SBV.two()") +
      chip(false, 'غيّر البلوك', "MDM_SBV.clear()") +
      '</div>';
    h += '<div style="margin-bottom:6px">الانتقال لـ:</div><div style="display:flex;gap:6px;flex-wrap:wrap">';
    for (var j = 0; j < BLOCKS.length; j++) {
      if (BLOCKS[j].k === c) continue;
      h += chip(false, BLOCKS[j].n, "MDM_SBV.next('" + BLOCKS[j].k + "')");
    }
    h += '</div>';
    h += '<div style="margin-top:10px">' + chip(false, 'خلصنا الحصة', 'MDM_SBV.done()') + '</div>';
    return h;
  }
  function paint() {
    var el = document.getElementById('sbv-panel');
    if (el) el.innerHTML = inner();
  }
  function header() {
    return '<div class="kv"><b>أصوات الحصة</b><span>' + esc(String(count('block'))) + ' بلوك · ' +
      esc(String(count('system'))) + ' انتقال</span></div>';
  }
  function panel(sid) {
    return '<div class="card" id="sbv-card" style="margin-top:12px">' + header() +
      '<div id="sbv-panel">' + inner() + '</div></div>';
  }
  var W = {
    pick: function (k) { SS('sbv_cur', k); play('block', k, nameOf(k)); paint(); },
    block: function () { var c = cur(); if (c) play('block', c, nameOf(c)); },
    next: function (k) {
      var c = cur(); if (!c) return;
      play('system', 'block_done__' + c + '__' + k, 'خلصنا ' + nameOf(c) + '. اللي بعده ' + nameOf(k) + '.');
      SS('sbv_cur', k); paint();
    },
    two: function () { var c = cur(); if (c) play('system', 'two_min_left__' + c, 'فاضل دقيقتين على ' + nameOf(c) + '.'); },
    done: function () { play('system', 'session_done', 'خلصت الحصة. سجّل اللي اتعلمته.'); },
    clear: function () { SS('sbv_cur', ''); paint(); }
  };
  window.MDM_SBV = W;
  function hook() {
    var S = window.MIDMAR_SB;
    if (!S || typeof S.editorView !== 'function' || S._sbv) return !!S;
    var orig = S.editorView;
    S.editorView = function (sid) { return orig(sid) + panel(sid); };
    S._sbv = 1;
    return true;
  }
  if (!hook()) { var t = 0, iv = setInterval(function () { if (hook() || ++t > 60) clearInterval(iv); }, 100); }
})();
