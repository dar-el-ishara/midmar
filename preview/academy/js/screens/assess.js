/* التقييمات والقياس — S53–S58 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, todayISO, addDays, sum } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

export const assessRoutes = defineRoutes([
  {
    id: 'S53', path: '/assessments', title: 'التقييمات', section: 'assess', roles: ['admin', 'coach'],
    async render({ query }) {
      const [rows, players] = await Promise.all([repo.listAssessments({ playerId: query.playerId || undefined }), repo.listPlayers()]);
      const nameOf = id => (players.find(p => p.id === id) || {}).name || '—';
      return page(
        ui.toolbar({ children: [ui.btn({ label: '＋ تقييم جديد', onClick: () => navigate('/assessments/new') }), h('span', { class: 'spacer' }), ui.btn({ label: 'البروتوكولات', variant: 'ghost', onClick: () => navigate('/assessments/protocols') }), ui.btn({ label: 'مقارنة', variant: 'ghost', onClick: () => navigate('/assessments/compare') })] }),
        ui.table({
          columns: [
            { key: 'date', label: 'التاريخ', render: r => fmt.date(r.date) },
            { key: 'player', label: 'اللاعب', render: r => nameOf(r.playerId) },
            { key: 'protocol', label: 'البروتوكول' },
            { key: 'items', label: 'بنود', num: true, render: r => fmt.n(r.items.length) },
            { key: 'open', label: '', render: r => h('a', { attrs: { href: hrefOf('/assessments/' + r.id) }, text: 'تفاصيل' }) }
          ], rows, emptyText: 'مفيش تقييمات مسجلة'
        }),
        ui.alert({ kind: 'info', title: 'السجل تراكمي', text: 'كل تقييم بيتحفظ لوحده وما بيتحذفش ولا بيتستبدل لما تضيف تقييم جديد.' })
      );
    }
  },
  {
    id: 'S54', path: '/assessments/new', title: 'تقييم جديد', section: 'assess', roles: ['admin', 'coach'],
    async render({ query }) {
      const [players, all] = await Promise.all([repo.listPlayers(), repo.listAssessments({})]);
      if (!players.length) return ui.emptyState({ title: 'مفيش لاعبين', text: 'ضيف لاعب الأول.', action: ui.btn({ label: 'إضافة لاعب', onClick: () => navigate('/players/new') }) });
      const known = Array.from(new Set(all.flatMap(a => a.items.map(i => i.label))));
      const items = [{ label: '', value: '', unit: '' }];
      const itemsHost = h('div', { class: 'stack' });
      const renderItems = () => {
        itemsHost.replaceChildren(...items.map((it, idx) => {
          const lab = ui.input({ name: 'label' + idx, value: it.label, placeholder: 'اسم البند (مثال: زمن 20 م)', id: 'lbl' + idx });
          lab.setAttribute('list', 'known-items');
          lab.setAttribute('aria-label', 'اسم بند القياس ' + (idx + 1));
          lab.addEventListener('input', () => { it.label = lab.value; });
          const val = ui.input({ name: 'value' + idx, value: it.value, type: 'number', step: 'any', placeholder: 'القيمة', id: 'val' + idx });
          val.addEventListener('input', () => { it.value = val.value; });
          const unit = ui.input({ name: 'unit' + idx, value: it.unit, placeholder: 'الوحدة (ث · م · عدد)', id: 'un' + idx });
          unit.addEventListener('input', () => { it.unit = unit.value; });
          return h('div', { class: 'card tight' }, [
            h('div', { class: 'grid g3' }, [ui.field({ label: 'البند', control: lab, required: true }), ui.field({ label: 'القيمة', control: val, required: true }), ui.field({ label: 'الوحدة', control: unit })]),
            idx === items.length - 1 ? ui.btn({ label: '＋ بند تاني', size: 'sm', variant: 'ghost', onClick: () => { items.push({ label: '', value: '', unit: '' }); renderItems(); } }) : null
          ]);
        }));
      };
      renderItems();
      const datalist = h('datalist', { attrs: { id: 'known-items' } }, known.map(k => h('option', { attrs: { value: k } })));
      const f = buildForm({
        submitLabel: 'حفظ التقييم',
        fields: [
          { name: 'playerId', label: 'اللاعب', type: 'select', required: true, value: query.playerId || (players[0] && players[0].id), options: players.map(p => ({ value: p.id, label: `${p.name} · ${p.birthYear}` })) },
          { name: 'date', label: 'التاريخ', type: 'date', required: true, value: todayISO() },
          { name: 'protocol', label: 'البروتوكول', type: 'select', value: 'P-134', options: Object.values(repo.PROTOCOLS).map(p => ({ value: p.id, label: p.name })) },
          { name: 'notes', label: 'ملاحظات', type: 'textarea', rows: 2 }
        ],
        extra: [datalist, h('div', { class: 'card' }, [h('h3', { text: 'بنود القياس' }), h('p', { class: 'small muted', text: 'اكتب البند والقيمة والوحدة. التعريفات المرجعية لبروتوكولات القياس في دروس القياس بالمكتبة.' }), itemsHost])],
        onSubmit: async v => {
          const clean = items.filter(i => String(i.label).trim() && i.value !== '');
          await repo.createAssessment({ playerId: v.playerId, date: v.date, protocol: v.protocol, items: clean, notes: v.notes });
          clearDirty(); saveToast('اتحفظ التقييم');
          navigate('/assessments');
        },
        onCancel: () => navigate('/assessments')
      });
      return page(f.form);
    }
  },
  {
    id: 'S55', path: '/assessments/protocols', title: 'بروتوكولات القياس', section: 'assess', roles: ['admin', 'coach'],
    async render() {
      const rows = await repo.listAssessments({});
      const counts = new Map();
      for (const r of rows) counts.set(r.protocol, (counts.get(r.protocol) || 0) + 1);
      return page(
        ui.alert({ kind: 'info', title: 'من خطة 2015', text: 'البروتوكولان من أسبوع 0 في الخطة: حصة أ (24 دقيقة قياس) وحصة ب (29 دقيقة قياس). التطبيق بيسجل نتائج القياس وما بيخترعش تعريفات بنود.' }),
        ...Object.values(repo.PROTOCOLS).map(p => h('div', { class: 'card' }, [
          h('h3', { text: p.name }),
          h('div', { class: 'small muted', text: p.source }),
          h('div', { class: 'chips', style: { marginTop: '8px' } }, [ui.badge({ text: `${fmt.n(counts.get(p.id) || 0)} تقييم مسجل` })])
        ])),
        ui.alert({ kind: 'warn', title: 'بنود القياس', text: 'بنود كل بروتوكول بتتسجل زي ما المدرب بيدخلها. لو محتاج تعريف ثابت لكل بند، ده محتاج قرار محتوى (يحدده محمد) قبل ما يتثبّت في التطبيق.' })
      );
    }
  },
  {
    id: 'S56', path: '/assessments/:id', title: 'نتيجة تقييم', section: 'assess', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      const a = await repo.db().get('assessments', params.id);
      if (!a) return notFound('التقييم');
      try { await repo.getPlayer(a.playerId); } catch (e) { return ui.deniedState({ text: e.message }); }
      const p = await repo.getPlayer(a.playerId);
      return page(
        h('div', { class: 'card' }, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: `${a.protocol} · ${fmt.date(a.date)}` })]),
        ui.table({ columns: [{ key: 'label', label: 'البند' }, { key: 'value', label: 'القيمة', num: true, render: r => fmt.n(r.value) }, { key: 'unit', label: 'الوحدة', render: r => r.unit || '—' }], rows: a.items }),
        a.notes ? ui.alert({ kind: 'info', title: 'ملاحظات', text: a.notes }) : null,
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'ملف التطور', onClick: () => navigate('/development/' + p.id) }),
          ui.btn({ label: 'مقارنة', variant: 'ghost', onClick: () => navigate('/assessments/compare?playerId=' + p.id) })
        ])
      );
    }
  },
  {
    id: 'S57', path: '/assessments/compare', title: 'مقارنة نتائج', section: 'assess', roles: ['admin', 'coach'],
    async render({ query }) {
      const players = await repo.listPlayers();
      if (!players.length) return ui.emptyState({ title: 'مفيش لاعبين' });
      const pid = query.playerId || players[0].id;
      const rows = await repo.listAssessments({ playerId: pid });
      const s = await stats.playerSummary(pid, { days: 3650 });
      const p = players.find(x => x.id === pid);
      return page(
        ui.chips({ items: players.slice(0, 12).map(x => ({ label: x.name, on: x.id === pid, value: x.id })), onToggle: it => navigate('/assessments/compare?playerId=' + it.value) }),
        h('div', { class: 'card' }, [h('h2', { text: p ? p.name : '' }), h('div', { class: 'small muted', text: `${fmt.n(rows.length)} تقييم مسجل` })]),
        s.itemSeries.length ? h('div', { class: 'stack' }, s.itemSeries.slice(0, 4).map(ser => h('div', { class: 'card' }, [
          h('h3', { text: ser.label + (ser.points[0] && ser.points[0].unit ? ` (${ser.points[0].unit})` : '') }),
          ui.lineChart({ series: [{ name: ser.label, values: ser.points.map(x => x.value) }], labels: ser.points.map(x => x.date.slice(5)), yLabel: ser.label }),
          h('div', { class: 'small muted', text: ser.points.map(x => `${x.date.slice(5)}: ${fmt.n(x.value)}`).join(' · ') })
        ]))) : ui.emptyState({ title: 'مفيش بنود قياس متكررة للمقارنة', text: 'لازم بند واحد على الأقل يتسجل مرتين.' }),
        ui.alert({ kind: 'info', text: 'الرسم بيعرض القيم المسجلة فعلًا بس. مفيش استنتاج تحسّن أو تراجع من غير بيانات.' })
      );
    }
  },
  {
    id: 'S58', path: '/assessments/pending', title: 'قياس ناقص', section: 'assess', roles: ['admin', 'coach'],
    async render() {
      const [players, rows] = await Promise.all([repo.listPlayers(), repo.listAssessments({})]);
      const withAssess = new Set(rows.map(r => r.playerId));
      const missing = players.filter(p => !withAssess.has(p.id));
      const stale = players.filter(p => { const last = rows.filter(r => r.playerId === p.id).sort((a, b) => a.date < b.date ? 1 : -1)[0]; return last && last.date < addDays(todayISO(), -90); });
      return page(
        ui.statRow({ items: [{ value: fmt.n(missing.length), label: 'لاعب بدون تقييم', alert: missing.length > 0 }, { value: fmt.n(stale.length), label: 'تقييم أقدم من 90 يوم' }, { value: fmt.n(rows.length), label: 'تقييم مسجل' }] }),
        section('لاعبون بدون أي تقييم', [missing.length ? h('div', { class: 'list' }, missing.map(p => ui.listRow({ title: p.name, sub: `${p.birthYear}`, href: hrefOf('/assessments/new?playerId=' + p.id) }))) : ui.alert({ kind: 'ok', text: 'كل اللاعبين عندهم تقييم.' })]),
        section('تقييمات قديمة', [stale.length ? h('div', { class: 'list' }, stale.map(p => ui.listRow({ title: p.name, sub: 'محتاج قياس جديد', href: hrefOf('/assessments/new?playerId=' + p.id) }))) : ui.alert({ kind: 'ok', text: 'مفيش تقييمات قديمة.' })])
      );
    }
  }
]);
