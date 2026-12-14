/* مِضمار — شاشة الإعداد النفسي: أدوات ملاحظة · تقنيات · جلسات · فئات · حدود · خصوصية. */
(function () {
  var P = window.MDM_PSYCH || {};
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/[0-9]/g, function (c) { return AR[+c]; }); }
  function card(i) { return '<div class="card" style="margin:10px 0">' + i + '</div>'; }
  function list(a) { return (a && a.length) ? '<ul style="margin:6px 0 0;padding-inline-start:20px;line-height:1.95">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; }
  function techById(id) { var a = P.techniques || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function sessById(id) { var a = P.session_plan || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  function view() {
    var T = P.techniques || [], S = P.session_plan || [], A = P.tools || [], B = P.bands || [];
    var h = '<button class="back" onclick="MDM.tab(\'plans\')">→ خططي</button><h1>' + esc((P.meta && P.meta.title_ar) || 'الإعداد النفسي') + '</h1>';
    h += card('<div style="line-height:1.95">' + ar(T.length) + ' تقنية · ' + ar(S.length) + ' جلسة · ' + ar(A.length) + ' أداة ملاحظة · ' + ar(B.length) + ' فئة · ' + ar((P.sources || []).length) + ' مصدر</div>' +
      (P.limits && P.limits.not_therapy_ar ? '<div class="muted" style="margin-top:6px;line-height:1.9">' + esc(P.limits.not_therapy_ar) + '</div>' : ''));
    if (B.length) {
      h += '<div class="section-title"><h2>الفئات</h2></div>';
      B.forEach(function (b) { h += card('<div style="font-weight:700">' + esc(b.band_ar || '') + '</div>' + (b.stage_ar ? '<div class="muted" style="margin-top:4px;line-height:1.9">' + esc(b.stage_ar) + '</div>' : '')); });
    }
    if (A.length) {
      h += '<div class="section-title"><h2>أدوات الملاحظة · ' + ar(A.length) + '</h2></div>';
      A.forEach(function (a) { h += card('<div style="font-weight:700">' + esc(a.name_ar) + '</div>' + (a.purpose_ar ? '<div class="muted" style="margin-top:4px;line-height:1.9">' + esc(a.purpose_ar) + '</div>' : '') + (a.minutes ? '<div class="muted" style="margin-top:2px">' + ar(a.minutes) + ' دقيقة</div>' : '')); });
    }
    if (T.length) {
      h += '<div class="section-title"><h2>التقنيات · ' + ar(T.length) + '</h2></div>';
      T.forEach(function (t) { h += '<div class="card" style="margin:8px 0;cursor:pointer" onclick="MDM_PSYCH_UI.openTech(\'' + esc(t.id) + '\')"><div style="font-weight:700">' + esc(t.name_ar) + '</div><div class="muted" style="margin-top:4px;line-height:1.85">' + esc(t.category_ar || '') + (t.minutes ? ' · ' + ar(t.minutes) + ' دقيقة' : '') + '</div></div>'; });
    }
    if (S.length) {
      h += '<div class="section-title"><h2>الجلسات · ' + ar(S.length) + '</h2></div>';
      S.forEach(function (s) { h += '<div class="card" style="margin:8px 0;cursor:pointer" onclick="MDM_PSYCH_UI.openSess(\'' + esc(s.id) + '\')"><div style="font-weight:700">' + esc(s.name_ar) + '</div><div class="muted" style="margin-top:4px">' + ar(s.minutes || 0) + ' دقيقة · ' + ar((s.blocks || []).length) + ' بلوك</div></div>'; });
    }
    if (P.myths && P.myths.length) h += '<div class="section-title"><h2>خرافات · ' + ar(P.myths.length) + '</h2></div>' + card(list(P.myths.map(function (m) { return typeof m === 'string' ? m : (m.myth_ar || m.text_ar || ''); })));
    if (P.limits) {
      var L = P.limits;
      h += '<div class="section-title"><h2>الحدود والطوارئ</h2></div>';
      if (L.intro_ar) h += card('<div style="line-height:1.95">' + esc(L.intro_ar) + '</div>');
      if (L.not_therapy_ar) h += card('<div class="ttl">مش علاج</div><div style="line-height:1.95;margin-top:6px">' + esc(L.not_therapy_ar) + '</div>');
      var RF = L.red_flags || [];
      if (RF.length) {
        h += '<div class="section-title"><h2>علامات خطر · ' + ar(RF.length) + '</h2></div>';
        RF.forEach(function (f) {
          h += card('<div style="font-weight:700;line-height:1.9">' + esc(f.sign_ar || '') + '</div>' +
            (f.urgency_ar ? '<div class="muted" style="margin-top:4px">' + esc(f.urgency_ar) + '</div>' : '') +
            (f.action_ar ? '<div style="line-height:1.95;margin-top:6px">' + esc(f.action_ar) + '</div>' : ''));
        });
      }
      var _acad = '<div class="row" style="display:flex;gap:8px;align-items:baseline"><div style="font-weight:700">جهة الحماية</div><div class="muted">حسب إجراء الأكاديمية</div></div>';
      if (L.emergency_ar) h += card('<div class="ttl">الطوارئ الطبية</div><div style="line-height:1.95;margin-top:6px">' + esc(L.emergency_ar) + '</div>' + _acad);
      else h += card(_acad);
      if (L.what_coach_may_ar && L.what_coach_may_ar.length) h += card('<div class="ttl">المدرب يعمل إيه</div>' + list(L.what_coach_may_ar));
      if (L.what_coach_must_not_ar && L.what_coach_must_not_ar.length) h += card('<div class="ttl">المدرب ما يعملش إيه</div>' + list(L.what_coach_must_not_ar));
    }
    h += '<div class="section-title"><h2>ملاحظات أسبوعية</h2></div>';
    h += card('<div class="muted" style="line-height:1.9">بكود اللاعب بس — مفيش خانة اسم. بتتخزن على الجهاز، بتتمسح آخر الموسم، ومش بتظهر في أي تقرير للاعب ولا للأهل.</div>' +
      '<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<input id="psyCode" inputmode="text" autocomplete="off" placeholder="كود اللاعب" style="flex:1;min-width:120px;padding:8px;border-radius:10px;border:1px solid #ccc" />' +
      '<select id="psyWeek" style="padding:8px;border-radius:10px;border:1px solid #ccc">' + Array.apply(null, { length: 12 }).map(function (_, i) { return '<option value="' + (i + 1) + '">أسبوع ' + ar(i + 1) + '</option>'; }).join('') + '</select>' +
      '</div>' +
      '<textarea id="psyNote" rows="3" placeholder="ملاحظة سلوكية بتاريخها، من غير تفسير" style="width:100%;margin-top:8px;padding:8px;border-radius:10px;border:1px solid #ccc;box-sizing:border-box"></textarea>' +
      '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="refopen" onclick="MDM_PSYCH_UI.saveNote()">سجّل الملاحظة</button>' +
      '<button class="refdet" onclick="MDM_PSYCH_UI.clearNotes()">امسح ملاحظات الموسم</button></div>' +
      '<div id="psyNoteMsg" class="muted" style="margin-top:6px"></div>' +
      '<div id="psyNoteList" style="margin-top:8px"></div>');
    if (P.privacy && P.privacy.rules_ar) h += '<div class="section-title"><h2>الخصوصية</h2></div>' + card(list(P.privacy.rules_ar));
    setTimeout(function () { try { window.MDM_PSYCH_UI.paintNotes(); } catch (e) {} }, 60);
    return h;
  }
  function techDetail(id) {
    var t = techById(id);
    if (!t) return '<button class="back" onclick="MDM_PSYCH_UI.back()">→ الإعداد النفسي</button><h1>التقنية مش موجودة</h1>';
    var h = '<button class="back" onclick="MDM_PSYCH_UI.back()">→ الإعداد النفسي</button><h1>' + esc(t.name_ar) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + esc(t.name_en || '') + ' · ' + esc(t.category_ar || '') + (t.minutes ? ' · ' + ar(t.minutes) + ' دقيقة' : '') + '</div>';
    if (t.when_ar) h += card('<div class="ttl">إمتى</div><div style="line-height:1.95;margin-top:6px">' + esc(t.when_ar) + '</div>');
    if (t.steps) h += card('<div class="ttl">الخطوات</div>' + list(t.steps));
    if (t.who_ar) h += card('<div class="ttl">مين ينفّذ</div><div style="line-height:1.95;margin-top:6px">' + esc(t.who_ar) + '</div>');
    if (t.evidence_ar) h += card('<div class="ttl">الدليل</div><div style="line-height:1.95;margin-top:6px">' + esc(t.evidence_ar) + '</div>');
    if (t.caution_ar) h += card('<div class="ttl">تحفظ</div><div style="line-height:1.95;margin-top:6px">' + esc(t.caution_ar) + '</div>');
    return h;
  }
  function sessDetail(id) {
    var s = sessById(id);
    if (!s) return '<button class="back" onclick="MDM_PSYCH_UI.back()">→ الإعداد النفسي</button><h1>الجلسة مش موجودة</h1>';
    var h = '<button class="back" onclick="MDM_PSYCH_UI.back()">→ الإعداد النفسي</button><h1>' + esc(s.name_ar) + '</h1>';
    h += '<div class="muted" style="line-height:1.9">' + ar(s.minutes || 0) + ' دقيقة' + (s.for_ar ? ' · ' + esc(s.for_ar) : '') + '</div>';
    (s.blocks || []).forEach(function (b, i) {
      h += card('<div style="font-weight:700">' + esc(b.title_ar || '') + ' · ' + ar(b.minutes || 0) + ' دقيقة</div>' + (b.what_ar ? '<div style="line-height:1.95;margin-top:6px">' + esc(b.what_ar) + '</div>' : ''));
    });
    return h;
  }
  window.MDM_PSYCH_UI = {
    view: view, techDetail: techDetail, sessDetail: sessDetail,
    openTech: function (id) { try { state.route = { n: 'psychTech', id: id }; render(); window.scrollTo(0, 0); } catch (e) {} },
    openSess: function (id) { try { state.route = { n: 'psychSess', id: id }; render(); window.scrollTo(0, 0); } catch (e) {} },
    back: function () { try { state.route = { n: 'psych' }; render(); window.scrollTo(0, 0); } catch (e) {} },
    counts: function () { return { tech: (P.techniques || []).length, sess: (P.session_plan || []).length, tools: (P.tools || []).length, bands: (P.bands || []).length }; },
    notesKey: 'mdm_psych_notes_v1',
    loadNotes: function () { try { return JSON.parse(localStorage.getItem('mdm_psych_notes_v1') || '[]'); } catch (e) { return []; } },
    paintNotes: function () {
      var box = document.getElementById('psyNoteList'); if (!box) return;
      var a = this.loadNotes();
      if (!a.length) { box.innerHTML = '<div class="muted">مفيش ملاحظات مسجلة.</div>'; return; }
      box.innerHTML = a.slice().reverse().map(function (n, i) {
        return '<div class="card" style="margin:6px 0"><div style="font-weight:700">كود <span dir="ltr" style="unicode-bidi:isolate">' + esc(n.code) + '</span> · أسبوع ' + ar(n.week) + '</div><div style="line-height:1.9;margin-top:4px">' + esc(n.text) + '</div><div class="muted" style="margin-top:4px">' + esc(n.at || '') + ' <a href="#" onclick="MDM_PSYCH_UI.delNote(' + (a.length - 1 - i) + ');return false">حذف</a></div></div>';
      }).join('');
    },
    saveNote: function () {
      var c = document.getElementById('psyCode'), w = document.getElementById('psyWeek'), t = document.getElementById('psyNote'), m = document.getElementById('psyNoteMsg');
      var code = String((c && c.value) || '').trim(), text = String((t && t.value) || '').trim(), week = String((w && w.value) || '1');
      if (!code) { if (m) m.textContent = 'اكتب كود اللاعب الأول.'; return; }
      if (/[\u0600-\u06FF]/.test(code)) { if (m) m.textContent = 'الكود من غير أسماء عربية — كود لاعب بس.'; return; }
      if (!text) { if (m) m.textContent = 'اكتب الملاحظة.'; return; }
      var a = this.loadNotes();
      a.push({ code: code, week: week, text: text, at: new Date().toISOString().slice(0, 10) });
      try { localStorage.setItem('mdm_psych_notes_v1', JSON.stringify(a)); } catch (e) {}
      if (c) c.value = ''; if (t) t.value = '';
      if (m) m.innerHTML = 'اتسجلت بكود <span dir="ltr" style="unicode-bidi:isolate">' + esc(code) + '</span> — على الجهاز بس.';
      this.paintNotes();
    },
    delNote: function (i) { var a = this.loadNotes(); a.splice(i, 1); try { localStorage.setItem('mdm_psych_notes_v1', JSON.stringify(a)); } catch (e) {} this.paintNotes(); },
    clearNotes: function () { try { localStorage.removeItem('mdm_psych_notes_v1'); } catch (e) {} var m = document.getElementById('psyNoteMsg'); if (m) m.textContent = 'اتمسحت ملاحظات الموسم من الجهاز.'; this.paintNotes(); }
  };
})();
