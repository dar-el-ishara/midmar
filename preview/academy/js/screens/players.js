/* اللاعبون — S22–S28 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, debounce, todayISO, readFileText } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

const PAGE_SIZE = 25;
function ageOf(birthYear) { return new Date().getFullYear() - Number(birthYear); }

export const playerRoutes = defineRoutes([
  {
    id: 'S22', path: '/players', title: 'اللاعبون', section: 'players', roles: ['admin', 'coach'],
    async render({ query }) {
      const groups = await repo.listGroups();
      const state = { q: query.q || '', groupId: query.groupId || '', page: 1 };
      const host = h('div', { class: 'stack' });
      const count = h('p', { class: 'count-line' });

      async function refresh() {
        const rows = await repo.listPlayers({ q: state.q, groupId: state.groupId });
        const total = rows.length;
        const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
        if (state.page > pages) state.page = pages;
        const slice = rows.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
        count.textContent = `${fmt.n(total)} لاعب${state.groupId ? ' في المجموعة' : ''}${state.q ? ` · بحث «${state.q}»` : ''}`;
        host.replaceChildren(
          ui.table({
            columns: [
              { key: 'name', label: 'الاسم', render: r => h('a', { attrs: { href: hrefOf('/players/' + r.id) }, text: r.name }) },
              { key: 'birthYear', label: 'سنة الميلاد', render: r => `${fmt.n(r.birthYear)} · ${fmt.n(ageOf(r.birthYear))} سنة` },
              { key: 'group', label: 'المجموعة', render: r => r._group ? r._group.name : '—' },
              { key: 'coach', label: 'المدرب', render: r => r._coach ? r._coach.name : '—' },
              { key: 'position', label: 'المركز', render: r => r.position || '—' }
            ], rows: slice, emptyText: state.q || state.groupId ? 'مفيش نتايج مطابقة' : 'مفيش لاعبين — ابدأ بإضافة لاعب'
          }),
          ...[total > PAGE_SIZE ? ui.pager({ page: state.page, pageSize: PAGE_SIZE, total, onChange: p => { state.page = p; refresh(); } }) : null].filter(Boolean)
        );
      }
      await refresh();

      const search = ui.searchBar({ placeholder: 'ابحث بالاسم أو الهاتف أو المركز', value: state.q, onInput: debounce(e => { state.q = e.target.value; state.page = 1; refresh(); }, 250) });
      const groupChips = ui.chips({
        items: [{ label: 'كل المجموعات', on: !state.groupId, value: '' }, ...groups.map(g => ({ label: g.name, on: state.groupId === g.id, value: g.id }))],
        onToggle: it => { state.groupId = it.value; state.page = 1; refresh(); navigate('/players' + (it.value ? '?groupId=' + it.value : ''), { replace: true }); }
      });
      return page(search, groupChips, count, host, ui.fab({ label: 'لاعب جديد', onClick: () => navigate('/players/new') }));
    }
  },
  {
    id: 'S23', path: '/players/:id', title: 'ملف اللاعب', section: 'players', roles: ['admin', 'coach', 'player'],
    async render({ params, query }) {
      let p;
      try { p = await repo.getPlayer(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('اللاعب'); }
      const s = await stats.playerSummary(p.id, { days: 3650 });
      const att = await repo.listAttendance({ playerId: p.id });
      const isStaff = repo.currentUser().role !== 'player';

      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [
          h('div', {}, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: `${fmt.n(p.birthYear)} · ${fmt.n(ageOf(p.birthYear))} سنة · ${p.position || 'مركز غير محدد'}` })]),
          ui.avatar({ name: p.name, size: 'lg' })
        ])]),
        ui.statRow({ items: [
          { value: fmt.n(s.attendanceRows.length), label: 'سجل حضور' },
          { value: s.attendanceRate == null ? '—' : fmt.pct(s.attendanceRate), label: 'نسبة الحضور' },
          { value: fmt.n(s.assessments.length), label: 'تقييم' },
          { value: fmt.n(s.itemSeries.length), label: 'بنود قياس' }
        ] }),
        ui.tabs({ items: [{ id: 'overview', label: 'نظرة عامة' }, { id: 'records', label: 'السجلات' }, { id: 'actions', label: 'إجراءات' }], current: query.tab || 'overview', onChange: t => navigate('/players/' + p.id + (t === 'overview' ? '' : '?tab=' + t)) }),
        (query.tab || 'overview') === 'overview' ? section('البيانات', [ui.kv({ rows: [
          ['المجموعة', p._group ? p._group.name : '—'],
          ['المدرب', p._coach ? p._coach.name : '—'],
          ['الهاتف', p.phone || '—'],
          ['ولي الأمر', p.guardian || '—'],
          ['تاريخ الانضمام', fmt.date(p.joinedAt)],
          ['ملاحظات', p.note || '—']
        ] })]) : null,
        (query.tab || 'overview') === 'actions' ? section('إجراءات', [h('div', { class: 'btn-row' }, [
          isStaff ? ui.btn({ label: 'تعديل', onClick: () => navigate('/players/' + p.id + '/edit') }) : null,
          ui.btn({ label: 'ملف التطور', variant: 'ghost', onClick: () => navigate('/development/' + p.id) }),
          isStaff ? ui.btn({ label: 'تسجيل تقييم', variant: 'ghost', onClick: () => navigate('/assessments/new?playerId=' + p.id) }) : null,
          ui.btn({ label: 'بطاقة اللاعب', variant: 'ghost', onClick: () => navigate('/players/' + p.id + '/card') }),
          isStaff ? ui.btn({ label: 'أرشفة', variant: 'ghost', onClick: () => navigate('/players/' + p.id + '/archive') }) : null
        ].filter(Boolean))]) : null,
        (query.tab || 'overview') === 'records' ? h('div', { class: 'stack' }, [
          section('سجل الحضور', [att.length ? ui.table({
            columns: [
              { key: 'date', label: 'التاريخ', render: r => fmt.date(r.date) },
              { key: 'status', label: 'الحالة', render: r => ui.badge({ text: repo.ATT_STATUS[r.status] || r.status, kind: r.status === 'present' ? 'ok' : r.status === 'absent' ? 'bad' : 'warn' }) },
              { key: 'minutes', label: 'دقايق', num: true, render: r => r.minutes != null ? fmt.n(r.minutes) : '—' },
              { key: 'note', label: 'ملاحظة', render: r => r.note || '—' }
            ], rows: att.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 40),
            emptyText: 'مفيش سجلات حضور'
          }) : ui.emptyState({ title: 'مفيش سجلات حضور', text: 'أول ما يتسجل حضور اللاعب هيظهر هنا.' })]),
          section('قيم التقييمات', [s.assessments.length ? h('div', { class: 'stack' }, s.assessments.slice(0, 10).map(a => h('div', { class: 'card tight' }, [
            h('div', { class: 'row-between' }, [h('strong', { text: a.protocol || 'تقييم' }), h('span', { class: 'small muted', text: fmt.date(a.date) })]),
            ui.table({ columns: [
              { key: 'label', label: 'البند' },
              { key: 'value', label: 'القيمة', num: true, render: r => fmt.n(r.value) },
              { key: 'unit', label: 'الوحدة', render: r => r.unit || '—' }
            ], rows: a.items })
          ]))) : ui.emptyState({ title: 'مفيش تقييمات مسجلة' })])
        ]) : null
      );
    }
  },
  {
    id: 'S24', path: '/players/new', title: 'لاعب جديد', section: 'players', roles: ['admin', 'coach'],
    async render({ query }) {
      const groups = await repo.listGroups();
      const f = buildForm({
        submitLabel: 'إضافة اللاعب',
        fields: [
          { name: 'name', label: 'اسم اللاعب', required: true },
          { name: 'birthYear', label: 'سنة الميلاد', required: true, type: 'number', value: 2015, min: 1995, max: new Date().getFullYear(), inputmode: 'numeric' },
          { name: 'groupId', label: 'المجموعة', type: 'select', value: query.groupId || '', options: [{ value: '', label: '— بدون مجموعة —' }, ...groups.map(g => ({ value: g.id, label: `${g.name}${g.ageGroup ? ' · ' + g.ageGroup : ''}` }))] },
          { name: 'position', label: 'المركز', placeholder: 'وسط · مهاجم · مدافع · حارس' },
          { name: 'phone', label: 'هاتف ولي الأمر', inputmode: 'tel' },
          { name: 'guardian', label: 'اسم ولي الأمر' },
          { name: 'note', label: 'ملاحظات', type: 'textarea', rows: 3 }
        ],
        onSubmit: async v => {
          const p = await repo.createPlayer({ ...v, birthYear: Number(v.birthYear), joinedAt: todayISO() });
          clearDirty(); saveToast('اتضاف اللاعب');
          navigate('/players/' + p.id);
        },
        onCancel: () => navigate('/players')
      });
      return page(f.form);
    }
  },
  {
    id: 'S25', path: '/players/:id/edit', title: 'تعديل لاعب', section: 'players', roles: ['admin', 'coach'],
    async render({ params }) {
      let p;
      try { p = await repo.getPlayer(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('اللاعب'); }
      const groups = await repo.listGroups();
      const f = buildForm({
        submitLabel: 'حفظ',
        fields: [
          { name: 'name', label: 'الاسم', required: true, value: p.name },
          { name: 'birthYear', label: 'سنة الميلاد', required: true, type: 'number', value: p.birthYear, min: 1995, max: new Date().getFullYear() },
          { name: 'groupId', label: 'المجموعة', type: 'select', value: p.groupId || '', options: [{ value: '', label: '— بدون مجموعة —' }, ...groups.map(g => ({ value: g.id, label: g.name }))] },
          { name: 'position', label: 'المركز', value: p.position || '' },
          { name: 'phone', label: 'هاتف ولي الأمر', value: p.phone || '', inputmode: 'tel' },
          { name: 'guardian', label: 'ولي الأمر', value: p.guardian || '' },
          { name: 'note', label: 'ملاحظات', type: 'textarea', value: p.note || '', rows: 3 }
        ],
        onSubmit: async v => { await repo.updatePlayer(p.id, { ...v, birthYear: Number(v.birthYear) }); clearDirty(); saveToast(); navigate('/players/' + p.id); },
        onCancel: () => navigate('/players/' + p.id)
      });
      return page(f.form);
    }
  },
  {
    id: 'S26', path: '/players/import', title: 'استيراد لاعبين', section: 'players', roles: ['admin', 'coach'],
    async render() {
      const before = (await repo.listPlayers({ includeArchived: true })).length;
      const out = h('div', { class: 'stack' });
      const fileInput = h('input', { attrs: { type: 'file', accept: '.csv,text/csv', 'aria-label': 'ملف CSV' } });
      const parse = text => {
        const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).filter(l => l.trim());
        const head = lines[0].split(',').map(s => s.trim().toLowerCase());
        const idx = k => head.findIndex(x => x === k || x === k.replace('birthyear', 'birth_year'));
        const iName = idx('name'), iYear = idx('birthyear') >= 0 ? idx('birthyear') : idx('birth_year');
        const iPos = idx('position'), iPhone = idx('phone'), iGuard = idx('guardian'), iGroup = idx('group');
        return lines.slice(1).map(l => {
          const cells = l.split(',');
          return { name: cells[iName], birthYear: cells[iYear], position: iPos >= 0 ? cells[iPos] : '', phone: iPhone >= 0 ? cells[iPhone] : '', guardian: iGuard >= 0 ? cells[iGuard] : '', groupName: iGroup >= 0 ? cells[iGroup] : '' };
        }).filter(r => r.name);
      };
      const run = async () => {
        const file = fileInput.files[0];
        if (!file) { ui.toast({ text: 'اختار ملف CSV الأول', kind: 'bad' }); return; }
        const rows = parse(await readFileText(file));
        const groups = await repo.listGroups();
        for (const r of rows) { const g = groups.find(x => x.name === String(r.groupName || '').trim()); r.groupId = g ? g.id : ''; delete r.groupName; }
        const res = await repo.importPlayers(rows);
        const after = (await repo.listPlayers({ includeArchived: true })).length;
        out.replaceChildren(
          ui.alert({ kind: 'ok', title: 'نتيجة الاستيراد', text: `قبل: ${fmt.n(before)} · اتضاف: ${fmt.n(res.added.length)} · اتخطى: ${fmt.n(res.skipped.length)} · بعد: ${fmt.n(after)}` }),
          res.skipped.length ? ui.table({ columns: [{ key: 'name', label: 'الاسم', render: r => r.row.name }, { key: 'why', label: 'السبب' }], rows: res.skipped }) : null
        );
      };
      return page(
        ui.alert({ kind: 'info', title: 'صيغة الملف', text: 'CSV بعناوين: name, birthYear, position, phone, guardian, group. التكرار بيتلغي تلقائيًا بالاسم + سنة الميلاد أو برقم الهاتف.' }),
        h('div', { class: 'card' }, [ui.field({ label: 'ملف CSV', control: fileInput }), ui.btn({ label: 'استيراد', onClick: run })]),
        out,
        ui.btn({ label: 'رجوع للاعبين', variant: 'ghost', onClick: () => navigate('/players') })
      );
    }
  },
  {
    id: 'S27', path: '/players/:id/archive', title: 'أرشفة لاعب', section: 'players', roles: ['admin'],
    async render({ params }) {
      let p;
      try { p = await repo.getPlayer(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('اللاعب'); }
      const f = buildForm({
        submitLabel: 'أرشفة اللاعب',
        intro: ui.alert({ kind: 'warn', title: 'الأرشفة مش حذف', text: 'السجلات (حضور وتقييمات) بتفضل محفوظة. اللاعب بيختفي من القوايم النشطة.' }),
        fields: [{ name: 'reason', label: 'سبب الأرشفة', required: true, type: 'textarea', rows: 2 }],
        onSubmit: async v => {
          const ok = await ui.confirmDialog({ title: 'تأكيد الأرشفة', text: `أرشفة ${p.name}؟`, confirmLabel: 'أرشف', danger: true });
          if (!ok) return false;
          await repo.archivePlayer(p.id, v.reason); clearDirty(); saveToast('اتأرشف'); navigate('/players');
        },
        onCancel: () => navigate('/players/' + p.id)
      });
      return page(f.form);
    }
  },
  {
    id: 'S28', path: '/players/:id/card', title: 'بطاقة اللاعب', section: 'players', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      let p;
      try { p = await repo.getPlayer(params.id); } catch (e) { return e.code === 'PERMISSION' ? ui.deniedState({ text: e.message }) : notFound('اللاعب'); }
      const ac = repo.currentAcademy();
      return page(
        h('div', { class: 'card', style: { textAlign: 'center' } }, [
          ui.avatar({ name: p.name, size: 'lg' }),
          h('h2', { text: p.name, style: { marginTop: '10px' } }),
          h('div', { class: 'small muted', text: ac.name }),
          h('div', { class: 'divider' }),
          ui.kv({ rows: [['الفئة', String(p.birthYear)], ['المجموعة', p._group ? p._group.name : '—'], ['المدرب', p._coach ? p._coach.name : '—'], ['المعرّف', p.id]] })
        ]),
        ui.btn({ label: 'طباعة', variant: 'ghost', onClick: () => window.print() })
      );
    }
  }
]);
