/* المدربون والإسناد — S16–S21 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

export const coachRoutes = defineRoutes([
  {
    id: 'S16', path: '/coaches', title: 'المدربون', section: 'coaches', roles: ['admin'],
    async render() {
      const [coaches, groups, players] = await Promise.all([repo.listCoaches({ includeArchived: true }), repo.listGroups(), repo.listPlayers({ includeArchived: true })]);
      const rows = coaches.map(c => ({
        ...c,
        groups: groups.filter(g => g.coachId === c.id).length,
        players: players.filter(p => p.coachId === c.id || (p._group && p._group.coachId === c.id)).length,
        statusText: c.status === 'archived' ? 'مؤرشف' : 'نشط'
      }));
      return page(
        ui.toolbar({ children: [h('span', { class: 'spacer' }), ui.btn({ label: '＋ مدرب جديد', onClick: () => navigate('/coaches/new') })] }),
        ui.table({
          columns: [
            { key: 'name', label: 'المدرب', render: r => h('a', { attrs: { href: hrefOf('/coaches/' + r.id) }, text: r.name }) },
            { key: 'phone', label: 'الهاتف', render: r => r.phone || '—' },
            { key: 'groups', label: 'مجموعات', num: true, render: r => fmt.n(r.groups) },
            { key: 'players', label: 'لاعبون', num: true, render: r => fmt.n(r.players) },
            { key: 'statusText', label: 'الحالة', render: r => ui.badge({ text: r.statusText, kind: r.status === 'archived' ? '' : 'ok' }) }
          ], rows, emptyText: 'مفيش مدربين — ابدأ بإضافة مدرب'
        })
      );
    }
  },
  {
    id: 'S17', path: '/coaches/:id', title: 'ملف المدرب', section: 'coaches', roles: ['admin', 'coach'],
    async render({ params }) {
      let c;
      try { c = await repo.getCoach(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المدرب'); }
      const [groups, players, act] = await Promise.all([repo.listGroups(), repo.listPlayers(), stats.coachActivity(c.id, { days: 30 })]);
      const myGroups = groups.filter(g => g.coachId === c.id);
      const myPlayers = players.filter(p => p.coachId === c.id || (p._group && p._group.coachId === c.id));
      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
          h('div', {}, [h('h2', { text: c.name }), h('div', { class: 'small muted', text: [c.phone, c.email].filter(Boolean).join(' · ') || 'بدون بيانات تواصل' })]),
          ui.avatar({ name: c.name, size: 'lg' })
        ])]),
        ui.statRow({ items: [
          { value: fmt.n(myGroups.length), label: 'مجموعة' }, { value: fmt.n(myPlayers.length), label: 'لاعب' },
          { value: fmt.n(act.sessions.length), label: 'حصة (30 يوم)' }, { value: fmt.n(act.assessments), label: 'تقييم (30 يوم)' }
        ] }),
        section('التخصصات', [c.specialties && c.specialties.length ? h('div', { class: 'chips' }, c.specialties.map(s => h('span', { class: 'chip', text: s }))) : h('p', { class: 'small muted', text: 'مفيش تخصصات مسجلة' })]),
        section('مجموعاته', [myGroups.length ? h('div', { class: 'list' }, myGroups.map(g => ui.listRow({ title: g.name, sub: g.ageGroup || '', href: hrefOf('/groups/' + g.id) }))) : ui.emptyState({ title: 'مفيش مجموعات مسندة' })]),
        section('لاعبوه', [myPlayers.length ? h('div', { class: 'list' }, myPlayers.slice(0, 20).map(p => ui.listRow({ title: p.name, sub: `${p.birthYear} · ${p._group ? p._group.name : 'بدون مجموعة'}`, href: hrefOf('/players/' + p.id) }))) : ui.emptyState({ title: 'مفيش لاعبين' })]),
        section('إجراءات', [h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'تعديل', onClick: () => navigate('/coaches/' + c.id + '/edit') }),
          ui.btn({ label: 'نشاطه', variant: 'ghost', onClick: () => navigate('/coaches/' + c.id + '/activity') }),
          ui.btn({ label: 'إعادة تعيين كلمة المرور', variant: 'ghost', onClick: () => navigate('/password?userId=' + c.userId) })
        ])])
      );
    }
  },
  {
    id: 'S18', path: '/coaches/new', title: 'مدرب جديد', section: 'coaches', roles: ['admin'],
    async render() {
      const f = buildForm({
        submitLabel: 'إضافة المدرب',
        intro: ui.alert({ kind: 'info', title: 'بيتعمل معاه حساب دخول', text: 'المدرب بيدخل بحسابه ويشوف لاعبيه ومجموعاته فقط. كلمة المرور بتتخزن مشفّرة.' }),
        fields: [
          { name: 'name', label: 'اسم المدرب', required: true },
          { name: 'phone', label: 'الهاتف', placeholder: '01xxxxxxxxx' },
          { name: 'email', label: 'البريد', type: 'email' },
          { name: 'specialties', label: 'التخصصات (بفاصلة)', placeholder: 'تأسيس, حراس, إعداد بدني' },
          { name: 'username', label: 'اسم المستخدم', required: true, placeholder: 'ahmed.coach' },
          { name: 'password', label: 'كلمة المرور', type: 'password', required: true },
          { name: 'note', label: 'ملاحظات', type: 'textarea', rows: 3 }
        ],
        onSubmit: async v => {
          const c = await repo.createCoach({ name: v.name, phone: v.phone, email: v.email, specialties: String(v.specialties || '').split(',').map(s => s.trim()).filter(Boolean), username: v.username, password: v.password, note: v.note });
          clearDirty(); saveToast('اتضاف المدرب وحسابه');
          navigate('/coaches/' + c.id);
        },
        onCancel: () => navigate('/coaches')
      });
      return page(f.form);
    }
  },
  {
    id: 'S19', path: '/coaches/:id/edit', title: 'تعديل مدرب', section: 'coaches', roles: ['admin', 'coach'],
    async render({ params }) {
      let c;
      try { c = await repo.getCoach(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المدرب'); }
      const isAdmin = repo.currentUser().role === 'admin';
      const f = buildForm({
        submitLabel: 'حفظ',
        fields: [
          ...(isAdmin ? [{ name: 'name', label: 'الاسم', required: true, value: c.name }] : []),
          { name: 'phone', label: 'الهاتف', value: c.phone || '' },
          { name: 'email', label: 'البريد', value: c.email || '', type: 'email' },
          { name: 'specialties', label: 'التخصصات (بفاصلة)', value: (c.specialties || []).join(', ') },
          { name: 'note', label: 'ملاحظات', type: 'textarea', value: c.note || '', rows: 3 }
        ],
        onSubmit: async v => {
          await repo.updateCoach(c.id, { name: v.name, phone: v.phone, email: v.email, specialties: String(v.specialties || '').split(',').map(s => s.trim()).filter(Boolean), note: v.note });
          clearDirty(); saveToast(); navigate('/coaches/' + c.id);
        },
        onCancel: () => navigate('/coaches/' + c.id)
      });
      return page(f.form, isAdmin ? h('div', { class: 'card' }, [
        h('h3', { text: 'أرشفة' }),
        h('p', { class: 'small muted', text: 'الأرشفة بتقفل الحساب. لازم تنقل مجموعاته ولاعبيه الأول.' }),
        ui.btn({ label: 'أرشفة المدرب', variant: 'danger', onClick: async () => {
          const ok = await ui.confirmDialog({ title: 'أرشفة المدرب', text: `تحب تأرشف ${c.name}؟`, confirmLabel: 'أرشف', danger: true });
          if (!ok) return;
          try { await repo.archiveCoach(c.id); saveToast('اتأرشف'); navigate('/coaches'); } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
        } })
      ]) : null);
    }
  },
  {
    id: 'S20', path: '/assignments', title: 'الإسناد', section: 'coaches', roles: ['admin'],
    async render() {
      const [coaches, groups, players] = await Promise.all([repo.listCoaches(), repo.listGroups(), repo.listPlayers()]);
      const rows = groups.map(g => ({
        id: g.id, name: g.name, ageGroup: g.ageGroup || '',
        coachId: g.coachId || '', coachName: (coaches.find(c => c.id === g.coachId) || {}).name || '— بدون مدرب —',
        players: players.filter(p => p.groupId === g.id).length
      }));
      return page(
        ui.alert({ kind: 'info', title: 'الإسناد بيحكم الصلاحيات', text: 'المدرب بيشوف بس المجموعات واللاعبين المسندين له. تغيير المدرب على مجموعة بينقل لاعبينها معاها تلقائيًا.' }),
        ui.table({
          columns: [
            { key: 'name', label: 'المجموعة' }, { key: 'ageGroup', label: 'الفئة' },
            { key: 'players', label: 'لاعبون', num: true, render: r => fmt.n(r.players) },
            { key: 'coachName', label: 'المدرب' },
            { key: 'act', label: '', render: r => h('select', { class: 'select', style: { minHeight: '40px', maxWidth: '190px' }, on: { change: async ev => {
              try { await repo.assignGroupCoach(r.id, ev.target.value); saveToast('اتغيّر الإسناد'); navigate('/assignments'); } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
            } } }, [{ value: '', label: '— بدون مدرب —' }, ...coaches.map(c => ({ value: c.id, label: c.name }))].map(o => { const el = h('option', { text: o.label, attrs: { value: o.value } }); if (o.value === r.coachId) el.selected = true; return el; })) }
          ], rows, emptyText: 'مفيش مجموعات'
        })
      );
    }
  },
  {
    id: 'S21', path: '/coaches/:id/activity', title: 'نشاط المدرب', section: 'coaches', roles: ['admin', 'coach'],
    async render({ params }) {
      let c;
      try { c = await repo.getCoach(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('المدرب'); }
      const act = await stats.coachActivity(c.id, { days: 30 });
      return page(
        ui.statRow({ items: [{ value: fmt.n(act.sessions.length), label: 'حصة (30 يوم)' }, { value: fmt.n(act.attendanceEntries), label: 'سجل حضور' }, { value: fmt.n(act.assessments), label: 'تقييم' }] }),
        section('الحصص', [act.sessions.length ? ui.table({ columns: [{ key: 'date', label: 'التاريخ', render: r => fmt.date(r.date) }, { key: 'group', label: 'المجموعة', render: r => r._group ? r._group.name : '—' }, { key: 'status', label: 'الحالة', render: r => ui.badge({ text: r.status === 'planned' ? 'مخططة' : 'منفذة', kind: r.status === 'planned' ? 'warn' : 'ok' }) }], rows: act.sessions }) : ui.emptyState({ title: 'مفيش حصص في آخر 30 يوم' })])
      );
    }
  }
]);
