/* مِضمار — دفتر الملاحظات: ملاحظات المدرب على الجهاز، أوفلاين، وبتتحفظ فورًا. */
(function () {
  var KEY = 'mdm_notes';
  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }
  function all() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function dtAr(ts) {
    try {
      var d = new Date(ts), p = function (x) { return ('0' + x).slice(-2); };
      return n(d.getDate()) + '/' + n(d.getMonth() + 1) + '/' + n(d.getFullYear()) + ' · ' + n(p(d.getHours())) + ':' + n(p(d.getMinutes()));
    } catch (e) { return ''; }
  }

  function screen() {
    var a = all().slice().reverse();
    var h = '<button class="back" onclick="MDM.tab(\'profile\')">→ حسابي</button>';
    h += '<h1>دفتر الملاحظات</h1>';
    h += '<div class="card">' +
      '<textarea id="nt-new" placeholder="اكتب ملاحظة على لاعب أو تمرين أو حصة" style="width:100%;min-height:96px;padding:12px;border-radius:12px;border:1px solid var(--line);background:transparent;color:inherit;font-family:inherit;font-size:calc(var(--base)*.95);line-height:1.9"></textarea>' +
      '<button class="btn wide" style="margin-top:10px" onclick="MDM.noteAdd()">احفظ الملاحظة</button>' +
      '<div class="muted" style="margin-top:8px">بتتحفظ على الجهاز، ومفيش حاجة محتاجة نت.</div></div>';
    h += '<div class="section-title"><h2>الملاحظات</h2></div>';
    if (!a.length) return h + '<div class="card"><div class="muted">مفيش ملاحظات لسه. أول ملاحظة تكتبها هتظهر هنا.</div></div>';
    a.forEach(function (x) {
      h += '<div class="card"><div class="muted">' + esc(dtAr(x.ts)) + '</div>' +
        '<div style="line-height:1.95;white-space:pre-wrap;margin-top:6px">' + esc(x.text) + '</div>' +
        '<button class="chip" style="margin-top:10px" onclick="MDM.noteDel(\'' + x.id + '\')">امسح</button></div>';
    });
    return h;
  }

  function add() {
    var el = document.getElementById('nt-new');
    var t = el ? String(el.value || '').trim() : '';
    if (!t) return false;
    var a = all();
    a.push({ id: 'n' + Date.now(), ts: new Date().toISOString(), text: t });
    save(a);
    return true;
  }
  function del(id) { save(all().filter(function (x) { return x.id !== id; })); }

  window.MDM_NOTES = {
    screen: screen, add: add, del: del, count: function () { return all().length; },
    latest: function () { var a = all(); return a.length ? a[a.length - 1] : null; }
  };
})();
