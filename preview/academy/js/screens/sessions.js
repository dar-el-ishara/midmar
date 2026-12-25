/* التدريب: الحصص وسجل الحضور — S49–S52 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, todayISO, addDays } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { content } from '../content.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

const STATUS = [['present', 'حاضر'], ['absent', 'غائب'], ['late', 'متأخر'], ['excused', 'بعذر']];

async function attendanceSheet(session) {
  const players = await repo.listPlayers({ groupId: session.groupId });
  const existing = await repo.listAttendance({ sessionId: session.id });
  const state = new Map();
  for (const p of players) {
    const prior = existing.find(a => a.playerId === p.id);
    state.set(p.id, { status: prior ? prior.status : 'present', minutes: prior ? prior.minutes : '', note: prior ? prior.note : '' });
  }
  const host = h('div', { class: 'stack' });
  const render = () => {
    host.replaceChildren(
      players.length ? h('div', { class: 'stack' }, players.map(p => {
        const st = state.get(p.id);
        const seg = ui.segmented({ items: STATUS.map(([id, label]) => ({ id, label })), current: st.status, onChange: v => { st.status = v; render(); } });
        const minutes = ui.input({ name: 'min_' + p.id, type: 'number', value: st.minutes ?? '', placeholder: 'دقايق', min: 0, max: 240, inputmode: 'numeric' });
        minutes.addEventListener('input', () => { st.minutes = minutes.value; });
        const note = ui.input({ name: 'note_' + p.id, value: st.note || '', placeholder: 'ملاحظة' });
        note.addEventListener('input', () => { st.note = note.value; });
        return h('div', { class: 'card tight' }, [
          h('div', { class: 'row-between' }, [h('div', {}, [h('strong', { text: p.name }), h('div', { class: 'small muted', text: `${p.birthYear} · ${p.position || '—'}` })]), ui.avatar({ name: p.name, sm: true })]),
          h('div', { style: { marginTop: '8px' } }, [seg]),
          h('div', { class: 'grid g2', style: { marginTop: '8px' } }, [minutes, note])
        ]);
      })) : ui.emptyState({ title: 'المجموعة ملهاش لاعبين', text: 'ضيف لاعبين للمجموعة الأول.' }),
      ui.btn({
        label: 'حفظ الحضور', onClick: async () => {
          try {
            const entries = players.map(p => ({ playerId: p.id, ...state.get(p.id) }));
            await repo.recordAttendance({ sessionId: session.id, groupId: session.groupId, date: session.date, entries });
            await repo.updateSession(session.id, { status: 'done' });
            saveToast(`اتسجل حضور ${entries.length} لاعب`);
            navigate('/sessions/' + session.id);
          } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
        }
      })
    );
  };
  render();
  return host;
}

export const sessionRoutes = defineRoutes([
  {
    id: 'S49', path: '/sessions', title: 'الحصص', section: 'sessions', roles: ['admin', 'coach'],
    async render({ query }) {
      const groups = await repo.listGroups();
      const from = query.from || addDays(todayISO(), -60);
      const to = query.to || todayISO();
      const rows = await repo.listSessions({ groupId: query.groupId || undefined, from, to });
      const attendance = await repo.listAttendance({ from, to });
      const openNew = async () => {
        if (!groups.length) { ui.toast({ text: 'مفيش مجموعات', kind: 'bad' }); return; }
        const gsel = ui.select({ name: 'groupId', options: groups.map(g => ({ value: g.id, label: g.name })) });
        const dsel = ui.input({ name: 'date', type: 'date', value: todayISO() });
        ui.modal({
          title: 'حصة جديدة', body: [ui.field({ label: 'المجموعة', control: gsel }), ui.field({ label: 'التاريخ', control: dsel })],
          actions: [ui.btn({ label: 'فتح', onClick: async () => {
            try { const s = await repo.createSession({ groupId: gsel.value, date: dsel.value }); ui.closeModal(); navigate('/sessions/' + s.id); }
            catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
          } }), ui.btn({ label: 'إلغاء', variant: 'ghost', onClick: () => ui.closeModal() })]
        });
      };
      if (query.new) setTimeout(openNew, 100);
      return page(
        ui.toolbar({ children: [ui.btn({ label: '＋ حصة جديدة', onClick: openNew }), h('span', { class: 'spacer' }), ui.chips({ items: [{ label: 'كل المجموعات', on: !query.groupId, value: '' }, ...groups.map(g => ({ label: g.name, on: query.groupId === g.id, value: g.id }))], onToggle: it => navigate('/sessions' + (it.value ? '?groupId=' + it.value : '')) })] }),
        h('p', { class: 'count-line', text: `${fmt.n(rows.length)} حصة من ${fmt.date(from)} لـ${fmt.date(to)}` }),
        ui.table({
          columns: [
            { key: 'date', label: 'التاريخ', render: r => fmt.date(r.date) },
            { key: 'group', label: 'المجموعة', render: r => r._group ? r._group.name : '—' },
            { key: 'plan', label: 'من الخطة', render: r => r.planSession ? r.planSession.id : '—' },
            { key: 'att', label: 'الحضور', num: true, render: r => fmt.n(attendance.filter(a => a.sessionId === r.id).length) },
            { key: 'status', label: 'الحالة', render: r => ui.badge({ text: r.status === 'planned' ? 'مخططة' : 'منفذة', kind: r.status === 'planned' ? 'warn' : 'ok' }) }
          ], rows, emptyText: 'مفيش حصص في الفترة دي'
        })
      );
    }
  },
  {
    id: 'S50', path: '/sessions/:id', title: 'حصة تدريبية', section: 'sessions', roles: ['admin', 'coach'],
    async render({ params }) {
      let s;
      try { s = await repo.getSession(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('الحصة'); }
      const players = await repo.listPlayers({ groupId: s.groupId });
      const att = await repo.listAttendance({ sessionId: s.id });
      const { plan } = await content.plan().catch(() => ({ plan: null }));
      const planSession = s.planSession && plan ? plan.sessions.find(x => x.id === s.planSession.id) : null;
      const items = planSession ? planSession.blocks : null;
      const noteForm = buildForm({
        submitLabel: 'حفظ الملاحظات',
        fields: [{ name: 'notes', label: 'ملاحظات الحصة', type: 'textarea', value: s.notes || '', rows: 3 }, { name: 'focus', label: 'محور الحصة', value: s.focus || '' }],
        onSubmit: async v => { await repo.updateSession(s.id, { notes: v.notes, focus: v.focus }); clearDirty(); saveToast('اتحفظت الملاحظات'); navigate('/sessions/' + s.id); }
      });
      return page(
        h('div', { class: 'card' }, [
          h('h2', { text: `${s._group ? s._group.name : 'مجموعة'} · ${fmt.date(s.date)}` }),
          h('div', { class: 'small muted', text: `${s.planSession ? 'من خطة 2015 · ' + s.planSession.id : 'حصة حرة'} · ${s.status === 'planned' ? 'مخططة' : 'منفذة'}` }),
          ui.statRow({ items: [
            { value: fmt.n(players.length), label: 'لاعب' },
            { value: fmt.n(att.length), label: 'سجل حضور' },
            { value: fmt.n(att.filter(a => a.status === 'present' || a.status === 'late').length), label: 'حاضر' },
            { value: att.length ? fmt.pct(att.filter(a => a.status === 'present' || a.status === 'late').length / att.length) : '—', label: 'النسبة' }
          ] })
        ]),
        planSession ? section('محتوى الحصة من الخطة', [h('div', { class: 'stack' }, ['warm', 'unit', 'game', 'قياس'].filter(k => (planSession.blocks[k] || []).length).map(k => h('div', { class: 'card tight' }, [
          h('strong', { text: { warm: 'إحماء', unit: 'وحدة', game: 'موقف لعب', 'قياس': 'قياس' }[k] }),
          h('div', { class: 'mini-list' }, (planSession.blocks[k] || []).map(i => { const it = plan.items[i]; return h('a', { attrs: { href: hrefOf('/plans/2015/item/' + it.i) } }, [`· ${it.name} (`, ui.code({ text: it.drillId }), ')']); }))
        ])))]) : null,
        section('الحضور', [att.length ? ui.table({ columns: [
          { key: 'player', label: 'اللاعب', render: r => (players.find(p => p.id === r.playerId) || {}).name || r.playerId },
          { key: 'status', label: 'الحالة', render: r => ui.badge({ text: (STATUS.find(x => x[0] === r.status) || [])[1] || r.status, kind: r.status === 'present' ? 'ok' : r.status === 'absent' ? 'bad' : 'warn' }) },
          { key: 'minutes', label: 'دقايق', num: true, render: r => r.minutes != null ? fmt.n(r.minutes) : '—' }
        ], rows: att }) : ui.emptyState({ title: 'الحضور لسه ما اتسجلش', action: ui.btn({ label: 'تسجيل الحضور', onClick: () => navigate('/sessions/' + s.id + '/attendance') }) })]),
        section('ملاحظات الحصة', [noteForm.form])
      );
    }
  },
  {
    id: 'S51', path: '/attendance', title: 'الحضور', section: 'sessions', roles: ['admin', 'coach'],
    async render({ query }) {
      const from = query.from || addDays(todayISO(), -30);
      const to = query.to || todayISO();
      const [rows, groups, players] = await Promise.all([repo.listAttendance({ from, to }), repo.listGroups(), repo.listPlayers()]);
      const perGroup = groups.map(g => {
        const r = rows.filter(a => a.groupId === g.id);
        return { name: g.name, rows: r.length, rate: stats.attendanceRate(r), absent: r.filter(x => x.status === 'absent').length };
      });
      return page(
        h('p', { class: 'count-line', text: `${fmt.n(rows.length)} سجل حضور · ${fmt.date(from)} ← ${fmt.date(to)}` }),
        section('نسب الحضور', [ui.table({
          columns: [
            { key: 'name', label: 'المجموعة' }, { key: 'rows', label: 'سجلات', num: true, render: r => fmt.n(r.rows) },
            { key: 'absent', label: 'غياب', num: true, render: r => fmt.n(r.absent) },
            { key: 'rate', label: 'النسبة', num: true, render: r => r.rate == null ? '—' : fmt.pct(r.rate) }
          ], rows: perGroup
        })]),
        section('آخر السجلات', [ui.table({
          columns: [
            { key: 'date', label: 'التاريخ', render: r => fmt.date(r.date) },
            { key: 'player', label: 'اللاعب', render: r => (players.find(p => p.id === r.playerId) || {}).name || '—' },
            { key: 'group', label: 'المجموعة', render: r => (groups.find(g => g.id === r.groupId) || {}).name || '—' },
            { key: 'status', label: 'الحالة', render: r => ui.badge({ text: (STATUS.find(x => x[0] === r.status) || [])[1] || r.status, kind: r.status === 'present' ? 'ok' : r.status === 'absent' ? 'bad' : 'warn' }) }
          ], rows: rows.slice(0, 40), emptyText: 'مفيش سجلات'
        })])
      );
    }
  },
  {
    id: 'S52', path: '/sessions/:id/attendance', title: 'تسجيل الحضور', section: 'sessions', roles: ['admin', 'coach'],
    async render({ params }) {
      let s;
      try { s = await repo.getSession(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('الحصة'); }
      return page(
        h('div', { class: 'card' }, [h('h2', { text: 'تسجيل الحضور' }), h('div', { class: 'small muted', text: `${s._group ? s._group.name : ''} · ${fmt.date(s.date)}` })]),
        ui.alert({ kind: 'info', text: 'الحفظ بيعمل سجل لكل لاعب في الحصة. التسجيل تاني بيحدّث نفس السجل مش بيكرر.' }),
        await attendanceSheet(s)
      );
    }
  }
]);
