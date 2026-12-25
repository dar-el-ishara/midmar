/* الخطط وخطة ٢٠١٥ (٨٢ حصة) — S42–S48 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, sum } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { content } from '../content.js';
import { page, section } from './common.js';

function statusBadge(it) {
  const kind = it.approval === 'approved-library' || it.approval === 'approved-lessons' || it.approval === 'approved' ? 'ok' : it.approval === 'design' ? 'design' : 'warn';
  return ui.badge({ text: it.approvalLabel, kind });
}
function openBadge(it) { return it.open ? ui.badge({ text: 'مفتوح · محتاج قرار', kind: 'open' }) : null; }

async function planData() {
  const { plan, f2 } = await content.plan();
  const specs = await content.planDrills().catch(() => new Map());
  return { plan, f2, specs };
}

export const planRoutes = defineRoutes([
  {
    id: 'S42', path: '/plans', title: 'الخطط', section: 'plans', roles: ['admin', 'coach'],
    async render() {
      const { plan, f2 } = await planData().catch(() => ({ plan: null, f2: null }));
      if (!plan) return ui.emptyState({ title: 'خطة 2015 مش محمّلة', text: 'ملف data/plan2015.js مش موجود.' });
      return page(
        h('div', { class: 'card' }, [
          h('h2', { text: plan.meta.name }),
          h('p', { class: 'small muted', text: `المصدر: ${plan.meta.source}` }),
          ui.kv({ rows: [['حصص', fmt.n(plan.meta.sessions)], ['خانات تمارين', fmt.n(plan.meta.drillSlots)], ['تمارين مختلفة', fmt.n(plan.meta.uniqueDrills)], ['أسبوع', fmt.n(plan.meta.weeks)]] }),
          h('div', { class: 'btn-row' }, [ui.btn({ label: 'افتح الخطة', onClick: () => navigate('/plans/2015') }), ui.btn({ label: 'حالة البنود', variant: 'ghost', onClick: () => navigate('/plans/2015/status') })])
        ]),
        f2 ? h('div', { class: 'card' }, [
          h('h3', { text: 'مقترح جرعة F2' }),
          h('p', { class: 'small muted', text: f2.reason }),
          ui.badge({ text: f2.statusLabel, kind: 'warn' }),
          h('div', { class: 'btn-row', style: { marginTop: '10px' } }, [ui.btn({ label: 'افتح المقترح', variant: 'ghost', onClick: () => navigate('/plans/2015/f2') })])
        ]) : null,
        ui.alert({ kind: 'info', title: 'الخطة للقراءة والتنفيذ', text: 'بنود الخطة بتتفتح كحصص وتتسجل حضورها. تعديل الخطة نفسها مش متاح من التطبيق — الخطة نسخة معتمدة.' })
      );
    }
  },
  {
    id: 'S43', path: '/plans/2015', title: 'خطة 2015', section: 'plans', roles: ['admin', 'coach'],
    actions: () => [ui.iconBtn({ icon: '⟳', label: 'تحديث', onClick: () => location.reload() })],
    async render() {
      const { plan } = await planData();
      const phases = plan.meta.phases;
      const byPhase = p => plan.sessions.filter(s => s.phase === p.p);
      return page(
        h('div', { class: 'card' }, [
          h('h2', { text: plan.meta.name }),
          h('p', { class: 'small muted', text: `${plan.meta.sessions} حصة · ${plan.meta.drillSlots} خانة · ${plan.meta.uniqueDrills} تمرين مختلف · أقصى تكرار ${plan.meta.maxUse}` }),
          ui.progressBar({ value: plan.meta.sessions, max: plan.meta.sessions, label: 'حصص الخطة المسجلة في المصدر' })
        ]),
        section('المراحل', [h('div', { class: 'stack' }, phases.map(p => h('div', { class: 'card' }, [
          h('div', { class: 'row-between' }, [h('strong', { text: p.label }), ui.badge({ text: `${fmt.n(byPhase(p).length)} حصة` })]),
          ui.progressBar({ value: byPhase(p).length, max: plan.meta.sessions, label: 'نصيب المرحلة من الحصص' }),
          h('div', { class: 'chips', style: { marginTop: '8px' } }, byPhase(p).map(s => h('a', { class: 'chip', attrs: { href: hrefOf('/plans/2015/session/' + s.id) }, text: `أ${s.session === 'أ' ? '' : s.session} · ${fmt.n(s.week)}` })))
        ])))]),
        section('أسبوع القياس', [h('div', { class: 'list' }, plan.sessions.filter(s => s.week === 0).map(s => ui.listRow({ title: `حصة ${s.session} · قياس`, sub: `${fmt.n(s.measureSlots)} بروتوكول قياس`, href: hrefOf('/plans/2015/session/' + s.id) })))]),
        section('ملاحظات الاعتماد', [
          h('div', { class: 'list' }, plan.statusLegend.map(l => ui.listRow({ title: l.label, sub: l.note }))),
          h('div', { class: 'btn-row', style: { marginTop: '10px' } }, [
            ui.btn({ label: 'حالة كل البنود', onClick: () => navigate('/plans/2015/status') }),
            ui.btn({ label: 'مقترح F2', variant: 'ghost', onClick: () => navigate('/plans/2015/f2') })
          ])
        ])
      );
    }
  },
  {
    id: 'S44', path: '/plans/2015/week/:week', title: 'أسبوع', section: 'plans', roles: ['admin', 'coach'],
    async render({ params }) {
      const { plan } = await planData();
      const week = Number(params.week);
      const sessions = plan.sessions.filter(s => s.week === week);
      if (!sessions.length) return ui.emptyState({ title: 'الأسبوع مش موجود في الخطة' });
      return page(
        h('div', { class: 'card' }, [h('h2', { text: `الأسبوع ${fmt.n(week)}` }), h('div', { class: 'small muted', text: sessions[0].phaseLabel })]),
        h('div', { class: 'list' }, sessions.map(s => ui.listRow({
          title: `حصة ${s.session}`, sub: `${fmt.n(s.drillSlots)} تمرين · ${fmt.n(s.measureSlots)} قياس${s.openCount ? ` · ${fmt.n(s.openCount)} بند مفتوح` : ''}`,
          href: hrefOf('/plans/2015/session/' + s.id)
        })))
      );
    }
  },
  {
    id: 'S45', path: '/plans/2015/session/:sid', title: 'حصة من الخطة', section: 'plans', roles: ['admin', 'coach'],
    async render({ params }) {
      const { plan, specs } = await planData();
      const s = plan.sessions.find(x => x.id === params.sid);
      if (!s) return ui.emptyState({ title: 'الحصة مش موجودة' });
      const items = i => plan.items[i];
      const blockOrder = [['warm', 'الإحماء'], ['unit', 'الوحدة'], ['game', 'موقف اللعب'], ['قياس', 'القياس']];
      const totals = {};
      for (const [k] of blockOrder) {
        totals[k] = sum((s.blocks[k] || []).map(i => { const it = items(i); const sp = specs.get(it.drillId); return sp && sp.minutes ? sp.minutes : 0; }), x => x);
      }
      const missingMinutes = sum(blockOrder.flatMap(([k]) => (s.blocks[k] || []).map(i => { const it = items(i); return specs.get(it.drillId) ? 0 : 1; })), x => x);
      const groupPicker = h('div', { class: 'card' }, [
        h('h3', { text: 'تنفيذ الحصة' }),
        h('p', { class: 'small muted', text: 'افتح حصة تدريبية للمجموعة من الحصة دي، وبعدها سجّل الحضور.' }),
        h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'فتح حصة لمجموعة', onClick: async () => {
            const groups = await repo.listGroups();
            if (!groups.length) { ui.toast({ text: 'مفيش مجموعات — اعمل مجموعة الأول', kind: 'bad' }); return; }
            const sel = ui.select({ name: 'groupId', options: groups.map(g => ({ value: g.id, label: g.name })) });
            ui.modal({ title: 'اختر المجموعة', body: [ui.field({ label: 'المجموعة', control: sel })], actions: [ui.btn({ label: 'فتح', onClick: async () => {
              try {
                const sess = await repo.createSession({ groupId: sel.value, date: new Date().toISOString().slice(0, 10), planSession: { id: s.id, week: s.week, session: s.session, title: `حصة ${s.session} · أسبوع ${s.week}` } });
                ui.closeModal(); navigate('/sessions/' + sess.id);
              } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
            } }), ui.btn({ label: 'إلغاء', variant: 'ghost', onClick: () => ui.closeModal() })] });
          } })
        ])
      ]);
      return page(
        h('div', { class: 'card' }, [
          h('h2', { text: `حصة ${s.session} · الأسبوع ${fmt.n(s.week)}` }),
          h('div', { class: 'small muted', text: `${s.phaseLabel} · ${fmt.n(s.drillSlots)} تمرين · ${s.measureSlots ? fmt.n(s.measureSlots) + ' بروتوكول قياس' : 'مفيش قياس في الحصة دي'}` }),
          h('div', { class: 'chips', style: { marginTop: '8px' } }, blockOrder.filter(([k]) => (s.blocks[k] || []).length).map(([k, label]) => ui.badge({ text: `${label}: ${fmt.n(totals[k])} د`, kind: k === 'قياس' ? 'info' : '' }))),
          missingMinutes ? ui.alert({ kind: 'warn', text: `${fmt.n(missingMinutes)} بند من غير مدة محسوبة في بيانات المصدر — المدة الإجمالية أقل من الحقيقي.` }) : null
        ]),
        ...blockOrder.filter(([k]) => (s.blocks[k] || []).length).map(([k, label]) => section(label, [h('div', { class: 'stack' }, (s.blocks[k] || []).map(i => {
          const it = items(i);
          const sp = specs.get(it.drillId);
          return ui.planRow({
            index: (s.blocks[k] || []).indexOf(i) + 1,
            name: it.name,
            meta: [it.drillId, it.skill, it.goal !== '—' ? 'هدف ' + it.goal : '', sp && sp.minutes ? fmt.min(sp.minutes) : 'مدة غير محددة'],
            badges: [statusBadge(it), openBadge(it)].filter(Boolean),
            onClick: () => navigate('/plans/2015/item/' + it.i)
          });
        }))])),
        groupPicker
      );
    }
  },
  {
    id: 'S46', path: '/plans/2015/item/:index', title: 'بند الخطة', section: 'plans', roles: ['admin', 'coach'],
    async render({ params }) {
      const { plan, specs } = await planData();
      const it = plan.items[Number(params.index)];
      if (!it) return ui.emptyState({ title: 'البند مش موجود' });
      const sp = specs.get(it.drillId);
      return page(
        h('div', { class: 'card' }, [
          h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: it.name }), h('div', { class: 'mono tiny muted', text: it.drillId })]), h('div', { class: 'chips' }, [statusBadge(it), openBadge(it)].filter(Boolean))])
        ]),
        ui.kv({ rows: [
          ['الأسبوع', fmt.n(it.week)], ['الحصة', it.session], ['الجزء', it.blockLabel], ['المهارة', it.skill],
          ['الهدف', it.goal], ['طبقة المصدر', it.source], ['عدد الاستخدامات', fmt.n(it.uses)],
          ['المدة', sp && sp.minutes ? fmt.min(sp.minutes) : 'مش محددة في بيانات المصدر'],
          ['المرحلة', fmt.n(it.phase)]
        ] }),
        it.note ? ui.alert({ kind: 'info', title: 'ملاحظة من الخطة', text: it.note }) : null,
        it.open ? ui.alert({ kind: 'warn', title: 'بند مفتوح', text: 'البند ده مش معتمد نهائيًا (معلّق مكانيًا/ميدانيًا). ما بيتعرضش كمعتمد، وقراره لمحمد.' }) : null,
        section('إجراءات', [h('div', { class: 'btn-row' }, [
          it.drillId && it.drillId !== '—' ? ui.btn({ label: 'تفاصيل التمرين', onClick: () => navigate('/library/drills/' + it.drillId) }) : null,
          ui.btn({ label: 'الحصة', variant: 'ghost', onClick: () => navigate('/plans/2015/session/' + `W${String(it.week).padStart(2, '0')}-${it.session}`) })
        ].filter(Boolean))])
      );
    }
  },
  {
    id: 'S47', path: '/plans/2015/f2', title: 'مقترح F2', section: 'plans', roles: ['admin', 'coach'],
    async render() {
      const { plan, f2, specs } = await planData();
      const f2Items = plan.items.filter(i => i.goal === 'F2');
      const n07 = plan.items.find(i => i.drillId === 'N07');
      return page(
        ui.alert({ kind: 'warn', title: 'مقترح · غير منفّذ', text: 'المقترح ده معروض للمراجعة ومش مطبّق على الخطة. الخطة المعتمدة زي ما هي، وأي تنفيذ محتاج قرار جديد من محمد.' }),
        section('التوزيع الحالي (من الخطة المعتمدة)', [h('div', { class: 'stack' }, f2Items.map(i => ui.planRow({
          index: i.i, name: i.name, meta: [`أسبوع ${fmt.n(i.week)}`, `حصة ${i.session}`, i.blockLabel, i.drillId],
          badges: [statusBadge(i)], onClick: () => navigate('/plans/2015/item/' + i.i)
        })))]),
        section('أرقام المقترح', [ui.kv({ rows: [
          ['خانات F2 الحالية', fmt.n(f2.current.slots)], ['خانات F2 المقترحة', fmt.n(f2.proposed.slots)],
          ['إجمالي الدقايق الحالي', fmt.n(f2.current.totalMinutes) + ' د'], ['إجمالي المقترح', fmt.n(f2.proposed.totalMinutes) + ' د'],
          ['الأسابيع المقترحة', f2.proposed.weeks.map(w => fmt.n(w)).join(' · ')], ['الفجوات', f2.proposed.gaps.filter(Boolean).map(g => fmt.n(g)).join(' · ') + ' أسابيع']
        ] })]),
        section('جدول المقترح', [ui.table({
          columns: [
            { key: 'week', label: 'الأسبوع', num: true, render: r => fmt.n(r.week) },
            { key: 'session', label: 'الحصة' },
            { key: 'from', label: 'التمرين الحالي', render: r => `${r.from} · ${r.fromGoal}` },
            { key: 'to', label: 'المقترح', render: r => `${r.to} · ${r.toGoal}` },
            { key: 'minutes', label: 'دقايق', num: true, render: r => fmt.n(r.minutes) },
            { key: 'kind', label: 'نوع العملية' }
          ], rows: f2.rows
        })]),
        n07 ? section('سجل N07', [h('div', { class: 'card' }, [
          h('strong', { text: `${n07.drillId} · ${n07.name}` }),
          h('p', { class: 'small', text: n07.note || '—' }),
          ui.kv({ rows: [['الهدف بعد التصحيح', n07.goal], ['المصدر', n07.source], ['حالة الاعتماد', n07.approvalLabel], ['الموضع', `أسبوع ${fmt.n(n07.week)} · حصة ${n07.session} · ${n07.blockLabel}`]] })
        ])]) : null,
        ui.alert({ kind: 'info', text: f2.note })
      );
    }
  },
  {
    id: 'S48', path: '/plans/2015/status', title: 'حالة البنود', section: 'plans', roles: ['admin', 'coach'],
    async render() {
      const { plan } = await planData();
      const byApproval = new Map();
      const byGoal = new Map();
      for (const it of plan.items) {
        byApproval.set(it.approvalLabel, (byApproval.get(it.approvalLabel) || 0) + 1);
        const g = it.goal || '—';
        const cur = byGoal.get(g) || { goal: g, total: 0, open: 0 };
        cur.total++; if (it.open) cur.open++;
        byGoal.set(g, cur);
      }
      return page(
        ui.alert({ kind: 'info', title: 'الحالات زي ما هي في ملف الخطة', text: 'التطبيق بينقل حالة كل بند كما هي في plan_82_final_v5.csv، وما بيرقّيهاش لمعتمد.' }),
        section('التوزيع بالحالة', [ui.table({ columns: [{ key: 'k', label: 'الحالة' }, { key: 'v', label: 'العدد', num: true, render: r => fmt.n(r.v) }], rows: Array.from(byApproval.entries()).map(([k, v]) => ({ k, v })) })]),
        section('التوزيع بالهدف', [ui.table({
          columns: [
            { key: 'goal', label: 'الهدف' }, { key: 'total', label: 'خانات', num: true, render: r => fmt.n(r.total) },
            { key: 'open', label: 'مفتوح', num: true, render: r => r.open ? ui.badge({ text: fmt.n(r.open), kind: 'open' }) : '—' }
          ], rows: Array.from(byGoal.values()).sort((a, b) => b.total - a.total)
        })]),
        section('بنود مفتوحة', [h('div', { class: 'stack' }, plan.items.filter(i => i.open).map(i => ui.planRow({ index: i.i, name: i.name, meta: [`أسبوع ${fmt.n(i.week)} · حصة ${i.session}`, i.drillId, i.approvalLabel], badges: [openBadge(i)], onClick: () => navigate('/plans/2015/item/' + i.i) })))]),
        section('ملاحظات F2', [ui.alert({ kind: 'warn', text: `خانات F2 في الخطة المعتمدة: ${fmt.n(plan.items.filter(i => i.goal === 'F2').length)} — التوزيع محل نقاش ومقترح التعديل معروض في شاشة مستقلة.` })])
      );
    }
  }
]);
