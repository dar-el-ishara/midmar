/* التقارير والإحصاءات — S62–S66 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, todayISO, addDays, downloadText } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { page, section, saveToast, notFound } from './common.js';

export const reportRoutes = defineRoutes([
  {
    id: 'S62', path: '/reports', title: 'التقارير', section: 'reports', roles: ['admin', 'coach'],
    async render() {
      const saved = await repo.listReports();
      return page(
        section('تقارير جديدة', [h('div', { class: 'list' }, [
          ui.listRow({ title: 'تقرير الالتزام', sub: 'حضور المجموعات واللاعبين في فترة', href: '#/reports/attendance', avatarName: 'التزام' }),
          ui.listRow({ title: 'تقرير التقدم', sub: 'حضور وتقييمات لاعب في فترة', href: '#/reports/progress', avatarName: 'تقدم' }),
          ui.listRow({ title: 'تقرير مجموعة', sub: 'ملخص مجموعة كاملة', href: '#/reports/group', avatarName: 'مجموعة' })
        ])]),
        section('تقارير محفوظة', [saved.length ? h('div', { class: 'list' }, saved.map(r => ui.listRow({ title: r.title, sub: `${fmt.dateTime(r.createdAt)} · ${r.createdByName}`, href: hrefOf('/reports/view/' + r.id) }))) : ui.emptyState({ title: 'مفيش تقارير محفوظة', text: 'التقارير بتتحفظ لما تختار «حفظ التقرير».' })])
      );
    }
  },
  {
    id: 'S63', path: '/reports/attendance', title: 'تقرير الالتزام', section: 'reports', roles: ['admin', 'coach'],
    async render({ query }) {
      const groups = await repo.listGroups();
      const from = query.from || addDays(todayISO(), -30), to = query.to || todayISO();
      const gid = query.groupId || '';
      const rows = await repo.listAttendance({ groupId: gid || undefined, from, to });
      const players = await repo.listPlayers(gid ? { groupId: gid } : {});
      const perPlayer = players.map(p => {
        const r = rows.filter(a => a.playerId === p.id);
        return { name: p.name, total: r.length, present: r.filter(x => x.status === 'present' || x.status === 'late').length, absent: r.filter(x => x.status === 'absent').length, rate: stats.attendanceRate(r) };
      }).filter(x => x.total > 0);
      const payload = { kind: 'attendance', params: { from, to, groupId: gid }, rows: perPlayer, rate: stats.attendanceRate(rows), generatedAt: new Date().toISOString() };
      return page(
        ui.toolbar({ children: [
          ui.chips({ items: [{ label: 'كل المجموعات', on: !gid, value: '' }, ...groups.map(g => ({ label: g.name, on: gid === g.id, value: g.id }))], onToggle: it => navigate('/reports/attendance' + (it.value ? '?groupId=' + it.value : '')) })
        ]}),
        h('p', { class: 'count-line', text: `${fmt.date(from)} ← ${fmt.date(to)} · نسبة الحضور العامة ${payload.rate == null ? '—' : fmt.pct(payload.rate)}` }),
        ui.table({ columns: [
          { key: 'name', label: 'اللاعب' }, { key: 'total', label: 'سجلات', num: true, render: r => fmt.n(r.total) },
          { key: 'present', label: 'حضور', num: true, render: r => fmt.n(r.present) }, { key: 'absent', label: 'غياب', num: true, render: r => fmt.n(r.absent) },
          { key: 'rate', label: 'النسبة', num: true, render: r => r.rate == null ? '—' : fmt.pct(r.rate) }
        ], rows: perPlayer, emptyText: 'مفيش سجلات في الفترة دي' }),
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'حفظ التقرير', onClick: async () => { await repo.createReport({ kind: 'attendance', title: `تقرير التزام ${fmt.date(from)} — ${fmt.date(to)}`, params: payload.params, payload }); saveToast('اتحفظ التقرير'); navigate('/reports'); } }),
          ui.btn({ label: 'تصدير JSON', variant: 'ghost', onClick: () => downloadText('attendance-report.json', JSON.stringify(payload, null, 2)) }),
          ui.btn({ label: 'طباعة', variant: 'ghost', onClick: () => window.print() })
        ])
      );
    }
  },
  {
    id: 'S64', path: '/reports/progress', title: 'تقرير التقدم', section: 'reports', roles: ['admin', 'coach'],
    async render({ query }) {
      const players = await repo.listPlayers();
      if (!players.length) return ui.emptyState({ title: 'مفيش لاعبين' });
      const pid = query.playerId || players[0].id;
      const p = players.find(x => x.id === pid);
      const s = await stats.playerSummary(pid, { days: 365 });
      return page(
        ui.chips({ items: players.slice(0, 12).map(x => ({ label: x.name, on: x.id === pid, value: x.id })), onToggle: it => navigate('/reports/progress?playerId=' + it.value) }),
        h('div', { class: 'card' }, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: `${p.birthYear} · ${p._group ? p._group.name : 'بدون مجموعة'}` })]),
        ui.statRow({ items: [
          { value: s.attendanceRate == null ? '—' : fmt.pct(s.attendanceRate), label: 'حضور' },
          { value: fmt.n(s.attendanceRows.length), label: 'سجلات' },
          { value: fmt.n(s.assessments.length), label: 'تقييمات' },
          { value: fmt.n(s.itemSeries.length), label: 'بنود' }
        ] }),
        s.itemSeries.length ? ui.table({ columns: [{ key: 'label', label: 'البند' }, { key: 'first', label: 'أول قيمة', num: true }, { key: 'last', label: 'آخر قيمة', num: true }, { key: 'n', label: 'عدد', num: true }],
          rows: s.itemSeries.map(x => ({ label: x.label, first: fmt.n(x.points[0].value), last: fmt.n(x.points[x.points.length - 1].value), n: fmt.n(x.points.length) })) }) : ui.emptyState({ title: 'مفيش بنود قياس' }),
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'حفظ التقرير', onClick: async () => { await repo.createReport({ kind: 'progress', title: `تقرير تقدم ${p.name}`, params: { playerId: pid }, payload: { attendanceRate: s.attendanceRate, assessments: s.assessments.length, items: s.itemSeries } }); saveToast('اتحفظ'); navigate('/reports'); } }),
          ui.btn({ label: 'ملف التطور', variant: 'ghost', onClick: () => navigate('/development/' + pid) })
        ])
      );
    }
  },
  {
    id: 'S65', path: '/reports/group', title: 'تقرير مجموعة', section: 'reports', roles: ['admin', 'coach'],
    async render({ query }) {
      const groups = await repo.listGroups();
      if (!groups.length) return ui.emptyState({ title: 'مفيش مجموعات' });
      const gid = query.groupId || groups[0].id;
      const g = groups.find(x => x.id === gid);
      const st = await stats.groupStats(gid, { days: 30 });
      return page(
        ui.chips({ items: groups.map(x => ({ label: x.name, on: x.id === gid, value: x.id })), onToggle: it => navigate('/reports/group?groupId=' + it.value) }),
        h('div', { class: 'card' }, [h('h2', { text: g.name }), h('div', { class: 'small muted', text: `${fmt.n(st.players.length)} لاعب · ${fmt.n(st.sessions.length)} حصة (٣٠ يوم) · حضور ${st.attendanceRate == null ? '—' : fmt.pct(st.attendanceRate)}` })]),
        ui.table({ columns: [
          { key: 'name', label: 'اللاعب', render: r => r.player.name },
          { key: 'present', label: 'حضور', num: true, render: r => fmt.n(r.present) },
          { key: 'total', label: 'سجلات', num: true, render: r => fmt.n(r.total) },
          { key: 'rate', label: 'النسبة', num: true, render: r => r.rate == null ? '—' : fmt.pct(r.rate) },
          { key: 'assessments', label: 'تقييمات', num: true, render: r => fmt.n(r.assessments) }
        ], rows: st.players }),
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'حفظ التقرير', onClick: async () => { await repo.createReport({ kind: 'group', title: `تقرير مجموعة ${g.name}`, params: { groupId: gid }, payload: { players: st.players.map(x => ({ name: x.player.name, rate: x.rate, assessments: x.assessments })) } }); saveToast('اتحفظ'); navigate('/reports'); } }),
          ui.btn({ label: 'ملف المجموعة', variant: 'ghost', onClick: () => navigate('/groups/' + gid) })
        ])
      );
    }
  },
  {
    id: 'S66', path: '/reports/view/:id', title: 'تقرير محفوظ', section: 'reports', roles: ['admin', 'coach'],
    async render({ params }) {
      let r;
      try { r = await repo.getReport(params.id); } catch (e) { return notFound('التقرير'); }
      const rows = Array.isArray(r.payload?.rows) ? r.payload.rows : Array.isArray(r.payload?.players) ? r.payload.players : [];
      return page(
        h('div', { class: 'card' }, [h('h2', { text: r.title }), h('div', { class: 'small muted', text: `${fmt.dateTime(r.createdAt)} · ${r.createdByName} · ${r.kind}` })]),
        rows.length ? ui.table({ columns: Object.keys(rows[0]).slice(0, 6).map(k => ({ key: k, label: k, render: x => typeof x[k] === 'number' ? fmt.n(x[k]) : String(x[k] ?? '—') })), rows }) : ui.kv({ rows: Object.entries(r.payload || {}).map(([k, v]) => [k, typeof v === 'object' ? JSON.stringify(v).slice(0, 80) : String(v)]) }),
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'تصدير JSON', variant: 'ghost', onClick: () => downloadText('report-' + r.id + '.json', JSON.stringify(r, null, 2)) }),
          ui.btn({ label: 'طباعة', variant: 'ghost', onClick: () => window.print() })
        ])
      );
    }
  }
]);
