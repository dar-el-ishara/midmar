/* الأكاديمية وسجل التدقيق وصحة البيانات — S11–S15 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { buildForm, clearDirty } from '../forms.js';
import { content } from '../content.js';
import { page, section, saveToast } from './common.js';

export const academyRoutes = defineRoutes([
  {
    id: 'S11', path: '/academy', title: 'الأكاديمية', section: 'academy', roles: ['admin'],
    async render() {
      const ac = repo.currentAcademy();
      const dbStats = await repo.db().stats();
      const [coaches, groups, players] = await Promise.all([repo.listCoaches(), repo.listGroups(), repo.listPlayers()]);
      return page(
        h('div', { class: 'card' }, [
          h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: ac.name }), h('div', { class: 'small muted', text: [ac.city, 'موسم ' + ac.season].filter(Boolean).join(' · ') })]), h('span', { class: 'avatar lg', text: '◈', attrs: { 'aria-hidden': 'true' } })])
        ]),
        ui.statRow({ items: [{ value: fmt.n(coaches.length), label: 'مدرب' }, { value: fmt.n(groups.length), label: 'مجموعة' }, { value: fmt.n(players.length), label: 'لاعب' }, { value: fmt.n(dbStats.audit || 0), label: 'عملية مسجلة' }] }),
        section('الفئات العمرية', [h('div', { class: 'chips' }, (ac.ageGroups || []).map(g => h('span', { class: 'chip on', text: g })))]),
        section('بيانات الأكاديمية', [ui.kv({ rows: [['الاسم', ac.name], ['المدينة', ac.city || '—'], ['الموسم', ac.season], ['تاريخ الإنشاء', fmt.date(ac.createdAt)], ['آخر تعديل', fmt.dateTime(ac.updatedAt)]] })]),
        section('إجراءات', [h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'تعديل البيانات', onClick: () => navigate('/academy/edit') }),
          ui.btn({ label: 'الفئات والمواسم', variant: 'ghost', onClick: () => navigate('/academy/seasons') }),
          ui.btn({ label: 'الإعدادات', variant: 'ghost', onClick: () => navigate('/settings') })
        ])])
      );
    }
  },
  {
    id: 'S12', path: '/academy/edit', title: 'تعديل الأكاديمية', section: 'academy', roles: ['admin'],
    async render() {
      const ac = repo.currentAcademy();
      const f = buildForm({
        submitLabel: 'حفظ التعديلات',
        fields: [
          { name: 'name', label: 'اسم الأكاديمية', required: true, value: ac.name },
          { name: 'city', label: 'المدينة', value: ac.city || '' },
          { name: 'season', label: 'الموسم', value: ac.season || '' }
        ],
        onSubmit: async v => { await repo.updateAcademy({ name: v.name, city: v.city, season: v.season }); clearDirty(); saveToast(); navigate('/academy'); },
        onCancel: () => navigate('/academy')
      });
      return page(f.form);
    }
  },
  {
    id: 'S13', path: '/academy/seasons', title: 'الفئات والمواسم', section: 'academy', roles: ['admin'],
    async render() {
      const ac = repo.currentAcademy();
      const groups = await repo.listGroups();
      const players = await repo.listPlayers();
      const rows = (ac.ageGroups || []).map(g => ({
        g, groups: groups.filter(x => x.ageGroup === g).length,
        players: players.filter(p => p._group && p._group.ageGroup === g).length
      }));
      const f = buildForm({
        submitLabel: 'حفظ',
        intro: ui.alert({ kind: 'info', text: 'الفئات بتستخدم في تصنيف المجموعات واللاعبين. تغييرها ما بيغيّرش بيانات موجودة.' }),
        fields: [{ name: 'ageGroups', label: 'الفئات (بفاصلة)', value: (ac.ageGroups || []).join(', '), hint: 'مثال: ٢٠١٥, ٢٠١٦, ٢٠١٧' }],
        onSubmit: async v => {
          const list = String(v.ageGroups || '').split(',').map(s => s.trim()).filter(Boolean);
          await repo.updateAcademy({ ageGroups: list }); clearDirty(); saveToast();
        }
      });
      return page(
        ui.table({ columns: [{ key: 'g', label: 'الفئة' }, { key: 'groups', label: 'مجموعات', num: true, render: r => fmt.n(r.groups) }, { key: 'players', label: 'لاعبون', num: true, render: r => fmt.n(r.players) }], rows, emptyText: 'مفيش فئات مسجلة' }),
        section('تعديل القائمة', [f.form])
      );
    }
  },
  {
    id: 'S14', path: '/audit', title: 'سجل التدقيق', section: 'academy', roles: ['admin'],
    async render({ query }) {
      const entity = query.entity || '';
      const rows = await repo.auditList({ limit: 300, entity: entity || undefined });
      return page(
        ui.toolbar({ children: [
          ui.chips({
            items: [{ label: 'الكل', on: !entity, value: '' }, { label: 'لاعبون', on: entity === 'player', value: 'player' }, { label: 'مدربون', on: entity === 'coach', value: 'coach' }, { label: 'مجموعات', on: entity === 'group', value: 'group' }, { label: 'حضور', on: entity === 'attendance', value: 'attendance' }, { label: 'تقييمات', on: entity === 'assessment', value: 'assessment' }, { label: 'حصص', on: entity === 'session', value: 'session' }, { label: 'تقارير', on: entity === 'report', value: 'report' }, { label: 'إعدادات', on: entity === 'settings', value: 'settings' }],
            onToggle: it => navigate('/audit' + (it.value ? '?entity=' + it.value : ''))
          })
        ]}),
        ui.alert({ kind: 'info', text: 'السجل بيتكتب تلقائيًا على كل عملية حساسة (إنشاء/تعديل/أرشفة/تسجيل حضور/تقييم/تصدير). ما ينفعش يتعدّل من الواجهة.' }),
        ui.table({
          columns: [
            { key: 'ts', label: 'الوقت', render: r => fmt.dateTime(r.ts) },
            { key: 'actorName', label: 'الفاعل' },
            { key: 'action', label: 'العملية' },
            { key: 'entity', label: 'النوع' },
            { key: 'detail', label: 'التفاصيل' }
          ], rows, emptyText: 'مفيش عمليات مسجلة'
        })
      );
    }
  },
  {
    id: 'S15', path: '/health', title: 'صحة البيانات والمحتوى', section: 'academy', roles: ['admin'],
    async render() {
      await content.plan().catch(() => null);
      const sources = content.sources();
      const dbStats = await repo.db().stats();
      const migrations = [];
      for (const k of Object.keys(dbStats)) { }
      return page(
        section('قاعدة البيانات', [ui.kv({ rows: [
          ['إصدار المخطط', fmt.n(dbStats._schemaVersion)],
          ['مخازن', fmt.n(Object.keys(dbStats).length - 1)],
          ['لاعبون', fmt.n(dbStats.players || 0)], ['مدربون', fmt.n(dbStats.coaches || 0)], ['مجموعات', fmt.n(dbStats.groups || 0)],
          ['حضور', fmt.n(dbStats.attendance || 0)], ['تقييمات', fmt.n(dbStats.assessments || 0)], ['حصص', fmt.n(dbStats.trainingSessions || 0)],
          ['ملاحظات', fmt.n(dbStats.notes || 0)], ['تقارير', fmt.n(dbStats.reports || 0)], ['سجل تدقيق', fmt.n(dbStats.audit || 0)]
        ] })]),
        section('مصادر المحتوى', [ui.table({
          columns: [
            { key: 'label', label: 'المصدر' },
            { key: 'url', label: 'الملف' },
            { key: 'ok', label: 'الحالة', render: r => ui.badge({ text: r.ok ? 'محمّل' : 'فشل', kind: r.ok ? 'ok' : 'bad' }) },
            { key: 'error', label: 'الخطأ', render: r => r.error || '—' }
          ], rows: sources, emptyText: 'لسه مفيش مصادر اتحمّلت'
        })]),
        ui.alert({ kind: 'info', title: 'المحتوى من الملفات الأصلية', text: 'التمارين والدروس والوحدات بتتحمّل من ملفات المشروع نفسها (app/data). التطبيق ما بينسخش المحتوى ولا بيعيد كتابته.' })
      );
    }
  }
]);
