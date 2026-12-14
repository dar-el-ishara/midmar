/* مِضمار — التنبيهات: تذكيرات محلية على الجهاز، بتظهر جوه التطبيق لما تكون مستحقة. أوفلاين بالكامل. */
(function () {
  var KEY = 'mdm_reminders';
  function n(x) { return (window.cntNum ? window.cntNum(x) : String(x)); }
  function esc(s) { return (window.txt ? window.txt(s) : String(s == null ? '' : s)); }
  function all() { try { var a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function save(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }

  function today() {
    try {
      var p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
      if (/^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    } catch (e) {}
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function nowHM() {
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
      return p;
    } catch (e) { return '00:00'; }
  }
  function dtAr(d) {
    if (!d) return '';
    var p = String(d).split('-');
    return n(+p[2]) + '/' + n(+p[1]) + '/' + n(p[0]);
  }
  /* المستحق: التاريخ فات، أو النهارده والوقت عدّى */
  function dueNow() {
    var t = today(), hm = nowHM();
    return all().filter(function (x) {
      if (!x || x.done) return false;
      if (x.date < t) return true;
      if (x.date === t && (!x.time || x.time <= hm)) return true;
      return false;
    });
  }

  function add(title, date, time) {
    var t = String(title || '').trim();
    if (!t || !date) return false;
    var a = all();
    a.push({ id: 'r' + Date.now(), title: t, date: date, time: time || '', done: false });
    a.sort(function (x, y) { return (x.date + (x.time || '')) < (y.date + (y.time || '')) ? -1 : 1; });
    save(a);
    return true;
  }
  function toggle(id) { var a = all(); a.forEach(function (x) { if (x.id === id) x.done = !x.done; }); save(a); }
  function del(id) { save(all().filter(function (x) { return x.id !== id; })); }

  function screen() {
    var a = all(), due = dueNow(), t = today();
    var h = '<button class="back" onclick="MDM.tab(\'profile\')">→ حسابي</button><h1>التنبيهات</h1>';
    h += '<div class="card">' +
      '<div class="field"><label>التنبيه</label><input id="rm-t" placeholder="مثال: راجع اختبار التشريح"></div>' +
      '<div class="field"><label>التاريخ</label><input id="rm-d" type="date" value="' + esc(t) + '"></div>' +
      '<div class="field"><label>الوقت (اختياري)</label><input id="rm-h" type="time"></div>' +
      '<button class="btn wide" style="margin-top:8px" onclick="MDM.remAdd()">ضيف التنبيه</button>' +
      '<div class="muted" style="margin-top:8px">التنبيهات بتظهر جوه التطبيق أول ما تفتحه، ومفيش حاجة محتاجة نت.</div></div>';
    if (due.length) {
      h += '<div class="section-title"><h2>مستحق دلوقتي</h2></div>';
      due.forEach(function (x) {
        h += '<div class="card" style="border-color:var(--accent)"><div style="font-family:var(--fh)">' + esc(x.title) + '</div>' +
          '<div class="muted">' + esc(dtAr(x.date)) + (x.time ? ' · ' + esc(x.time) : '') + '</div>' +
          '<button class="chip" style="margin-top:8px" onclick="MDM.remDone(\'' + x.id + '\')">خلص</button></div>';
      });
    }
    h += '<div class="section-title"><h2>كل التنبيهات</h2></div>';
    if (!a.length) return h + '<div class="card"><div class="muted">مفيش تنبيهات لسه.</div></div>';
    a.forEach(function (x) {
      h += '<div class="row"><div style="flex:1;min-width:0"><div class="ttl"' + (x.done ? ' style="text-decoration:line-through;opacity:.6"' : '') + '>' + esc(x.title) + '</div>' +
        '<div class="sub">' + esc(dtAr(x.date)) + (x.time ? ' · ' + esc(x.time) : '') + (x.done ? ' · خلص' : '') + '</div></div>' +
        '<button class="chip" onclick="MDM.remDone(\'' + x.id + '\')">' + (x.done ? 'رجّعه' : 'خلص') + '</button>' +
        '<button class="chip" onclick="MDM.remDel(\'' + x.id + '\')">امسح</button></div>';
    });
    return h;
  }

  function addFromScreen() {
    var t = document.getElementById('rm-t'), d = document.getElementById('rm-d'), h = document.getElementById('rm-h');
    return add(t ? t.value : '', d ? d.value : '', h ? h.value : '');
  }

  window.MDM_REMINDERS = {
    screen: screen, add: add, addFromScreen: addFromScreen, toggle: toggle, del: del,
    all: all, dueNow: dueNow, count: function () { return all().length; }
  };
})();
