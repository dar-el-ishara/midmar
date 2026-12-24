/* المجموعات — S29–S33 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

const DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];

export const groupRoutes = defineRoutes([
  {
    id: 'S29', path: '/groups', title: 'المجموعات', section: 'groups', roles: ['admin', 'coach'],
    async render() {
      const [groups, players, coaches] = await Promise.all([repo.listGroups(), repo.listPlayers(), repo.listCoaches()]);
      const rows = groups.map(g => ({
        ...g, players: players.filter(p => p.groupId === g.id).length,
        coachName: (coaches.find(c => c.id === g.coachId) || {}).name || '—'
      }));
      return page(
        repo.currentUser().role === 'admin' ? ui.btn({ label: '＋ مجموعة جديدة', onClick: () => navigate('/groups/new') }) : null,
        ui.table({
          columns: [
            { key: 'name', label: 'المجموعة', render: r => h('a', { attrs: { href: hrefOf('/groups/' + r.id) }, text: r.name }) },
            { key: 'ageGroup', label: 'الفئة', render: r => r.ageGroup || '—' },
            { key: 'coachName', label: 'المدرب' },
            { key: 'players', label: 'لاعبون', num: true, render: r => fmt.n(r.players) },
            { key: 'days', label: 'أيام', render: r => (r.days && r.days.length) ? r.days.join(' · ') : '—' }
          ], rows, emptyText: 'مفيش مجموعات'
        })
      );
    }
  },
  {
    id: 'S30', path: '/groups/:id', title: 'ملف المجموعة', section: 'groups', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      let g;
      try { g = await repo.getGroup(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المجموعة'); }
      const [players, coaches, st] = await Promise.all([repo.listPlayers({ groupId: g.id }), repo.listCoaches(), stats.groupStats(g.id, { days: 30 })]);
      const coach = coaches.find(c => c.id === g.coachId);
      const isAdmin = repo.currentUser().role === 'admin';
      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
          h('div', {}, [h('h2', { text: g.name }), h('div', { class: 'small muted', text: `${g.ageGroup || 'بدون فئة'} · ${g.level || 'بدون مستوى'} · المدرب: ${coach ? coach.name : '—'}` })]),
          h('span', { class: 'avatar lg', text: '▦', attrs: { 'aria-hidden': 'true' } })
        ])]),
        ui.statRow({ items: [
          { value: fmt.n(players.length), label: 'لاعب' },
          { value: fmt.n(st.sessions.length), label: 'حصة (٣٠ يوم)' },
          { value: st.attendanceRate == null ? '—' : fmt.pct(st.attendanceRate), label: 'نسبة الحضور' },
          { value: fmt.n(st.attendanceRows), label: 'سجل حضور' }
        ] }),
        section('المواعيد', [ui.kv({ rows: [['الأيام', (g.days && g.days.length) ? g.days.join(' · ') : '—'], ['الوقت', g.time || '—'], ['الملعب', g.place || '—']] })]),
        section('اللاعبون', [players.length ? h('div', { class: 'list' }, players.map(p => ui.listRow({ title: p.name, sub: `${p.birthYear} · ${p.position || '—'}`, href: hrefOf('/players/' + p.id), avatarName: p.name }))) : ui.emptyState({ title: 'مفيش لاعبين في المجموعة', action: isAdmin || repo.currentUser().role === 'coach' ? ui.btn({ label: 'إدارة الأعضاء', onClick: () => navigate('/groups/' + g.id + '/members') }) : null })]),
        section('إجراءات', [h('div', { class: 'btn-row' }, [
          isAdmin ? ui.btn({ label: 'تعديل المجموعة', onClick: () => navigate('/groups/' + g.id + '/edit') }) : null,
          ui.btn({ label: 'إدارة الأعضاء', variant: 'ghost', onClick: () => navigate('/groups/' + g.id + '/members') }),
          ui.btn({ label: 'حصص المجموعة', variant: 'ghost', onClick: () => navigate('/sessions?groupId=' + g.id) }),
          isAdmin ? ui.btn({ label: 'تقرير المجموعة', variant: 'ghost', onClick: () => navigate('/reports/group/' + g.id) }) : null
        ].filter(Boolean))])
      );
    }
  },
  {
    id: 'S31', path: '/groups/new', title: 'مجموعة جديدة', section: 'groups', roles: ['admin'],
    async render() {
      const coaches = await repo.listCoaches();
      const ac = repo.currentAcademy();
      const f = buildForm({
        submitLabel: 'إنشاء المجموعة',
        fields: [
          { name: 'name', label: 'اسم المجموعة', required: true, placeholder: 'مثال: مواليد ٢٠١٥ — أ' },
          { name: 'ageGroup', label: 'الفئة العمرية', type: 'select', value: (ac.ageGroups || [])[0] || '', options: [{ value: '', label: '— بدون —' }, ...(ac.ageGroups || []).map(g => ({ value: g, label: g }))] },
          { name: 'level', label: 'المستوى', placeholder: 'مبتدئ · متوسط · متقدم' },
          { name: 'coachId', label: 'المدرب', type: 'select', options: [{ value: '', label: '— بدون مدرب —' }, ...coaches.map(c => ({ value: c.id, label: c.name }))] },
          { name: 'time', label: 'الوقت', placeholder: '٥ م' },
          { name: 'place', label: 'الملعب', placeholder: 'ملعب ١' }
        ],
        extra: [h('div', { class: 'card' }, [h('h3', { text: 'أيام التدريب' }), h('div', { class: 'chips' }, DAYS.map(d => {
          const b = h('button', { class: 'chip', attrs: { type: 'button', 'aria-pressed': 'false' }, text: d });
          b.addEventListener('click', () => { b.classList.toggle('on'); b.setAttribute('aria-pressed', b.classList.contains('on') ? 'true' : 'false'); });
          return b;
        }))])],
        onSubmit: async v => {
          const days = Array.from(document.querySelectorAll('.chip.on')).map(b => b.textContent);
          const g = await repo.createGroup({ ...v, days });
          clearDirty(); saveToast('اتعملت المجموعة');
          navigate('/groups/' + g.id);
        },
        onCancel: () => navigate('/groups')
      });
      return page(f.form);
    }
  },
  {
    id: 'S32', path: '/groups/:id/edit', title: 'تعديل مجموعة', section: 'groups', roles: ['admin'],
    async render({ params }) {
      let g;
      try { g = await repo.getGroup(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المجموعة'); }
      const [coaches, ac] = [await repo.listCoaches(), repo.currentAcademy()];
      const f = buildForm({
        submitLabel: 'حفظ',
        fields: [
          { name: 'name', label: 'الاسم', required: true, value: g.name },
          { name: 'ageGroup', label: 'الفئة', type: 'select', value: g.ageGroup || '', options: [{ value: '', label: '— بدون —' }, ...(ac.ageGroups || []).map(x => ({ value: x, label: x }))] },
          { name: 'level', label: 'المستوى', value: g.level || '' },
          { name: 'coachId', label: 'المدرب', type: 'select', value: g.coachId || '', options: [{ value: '', label: '— بدون مدرب —' }, ...coaches.map(c => ({ value: c.id, label: c.name }))] },
          { name: 'time', label: 'الوقت', value: g.time || '' },
          { name: 'place', label: 'الملعب', value: g.place || '' },
          { name: 'days', label: 'الأيام (بفاصلة)', value: (g.days || []).join(', ') }
        ],
        onSubmit: async v => {
          const days = String(v.days || '').split(',').map(s => s.trim()).filter(Boolean);
          if (v.coachId !== g.coachId) await repo.assignGroupCoach(g.id, v.coachId);
          await repo.updateGroup(g.id, { name: v.name, ageGroup: v.ageGroup, level: v.level, time: v.time, place: v.place, days });
          clearDirty(); saveToast(); navigate('/groups/' + g.id);
        },
        onCancel: () => navigate('/groups/' + g.id)
      });
      return page(f.form);
    }
  },
  {
    id: 'S33', path: '/groups/:id/members', title: 'أعضاء المجموعة', section: 'groups', roles: ['admin', 'coach'],
    async render({ params }) {
      let g;
      try { g = await repo.getGroup(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المجموعة'); }
      const [inGroup, all] = await Promise.all([repo.listPlayers({ groupId: g.id }), repo.listPlayers()]);
      const others = all.filter(p => p.groupId !== g.id);
      const host = h('div', { class: 'stack' });
      const render = async () => {
        const [cur, rest] = [await repo.listPlayers({ groupId: g.id }), (await repo.listPlayers()).filter(p => p.groupId !== g.id)];
        host.replaceChildren(
          section('داخل المجموعة', [cur.length ? h('div', { class: 'list' }, cur.map(p => ui.listRow({
            title: p.name, sub: `${p.birthYear}`, trailing: ui.btn({
              label: 'إزالة', size: 'sm', variant: 'ghost', onClick: async () => {
                try { await repo.updatePlayer(p.id, { groupId: '' }); saveToast('اتشال من المجموعة'); render(); } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
              }
            })
          }))) : ui.emptyState({ title: 'مفيش لاعبين' })]),
          section('إضافة من اللاعبين', [rest.length ? h('div', { class: 'list' }, rest.slice(0, 30).map(p => ui.listRow({
            title: p.name, sub: `${p.birthYear} · ${p._group ? p._group.name : 'بدون مجموعة'}`,
            trailing: ui.btn({ label: 'إضافة', size: 'sm', onClick: async () => {
              try { await repo.updatePlayer(p.id, { groupId: g.id }); saveToast('اتضاف للمجموعة'); render(); } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
            } })
          }))) : ui.emptyState({ title: 'كل اللاعبين في مجموعات' })])
        );
      };
      await render();
      return page(h('div', { class: 'card' }, [h('h2', { text: g.name }), h('div', { class: 'small muted', text: 'إدارة الأعضاء — الإضافة والإزالة بتتسجل في سجل التدقيق.' })]), host);
    }
  }
]);
