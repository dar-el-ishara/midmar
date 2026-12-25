/* ملف تطور اللاعب — S59–S61 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, todayISO } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast, notFound } from './common.js';

async function loadPlayer(id) {
  try { return await repo.getPlayer(id); } catch (e) { return null; }
}

export const developRoutes = defineRoutes([
  {
    id: 'S59', path: '/development/:id', title: 'ملف التطور', section: 'develop', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      const p = await loadPlayer(params.id);
      if (!p) return ui.deniedState({ text: 'اللاعب ده مش متاح ليك' });
      const s = await stats.playerSummary(p.id, { days: 180 });
      const notes = await repo.listNotes(p.id);
      const isStaff = repo.currentUser().role !== 'player';
      const timeline = [
        ...s.attendanceRows.slice(0, 12).map(a => ({ when: fmt.date(a.date), title: `حضور: ${(repo.ATT_STATUS[a.status] || a.status)}`, text: a.note || '' })),
        ...s.assessments.slice(0, 6).map(a => ({ when: fmt.date(a.date), title: `تقييم ${a.protocol}`, text: a.items.map(i => `${i.label}: ${fmt.n(i.value)}${i.unit ? ' ' + i.unit : ''}`).join(' · ') })),
        ...notes.slice(0, 6).map(n => ({ when: fmt.date(n.date), title: 'ملاحظة', text: n.text }))
      ].sort((a, b) => (a.when < b.when ? 1 : -1)).slice(0, 18);
      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: `${p.birthYear} · ${p._group ? p._group.name : 'بدون مجموعة'} · ${p._coach ? p._coach.name : 'بدون مدرب'}` })]), ui.avatar({ name: p.name, size: 'lg' })])]),
        ui.statRow({ items: [
          { value: s.attendanceRate == null ? '—' : fmt.pct(s.attendanceRate), label: 'حضور (180 يوم)' },
          { value: fmt.n(s.attendanceRows.length), label: 'سجل حضور' },
          { value: fmt.n(s.assessments.length), label: 'تقييم' },
          { value: fmt.n(notes.length), label: 'ملاحظة' }
        ] }),
        section('الخط الزمني', [timeline.length ? ui.timeline({ items: timeline }) : ui.emptyState({ title: 'مفيش سجلات بعد', text: 'السجلات بتظهر هنا أول ما يتسجل حضور أو تقييم.' })]),
        section('روابط', [h('div', { class: 'btn-row' }, [
          ui.btn({ label: 'الرسوم', variant: 'ghost', onClick: () => navigate('/development/' + p.id + '/charts') }),
          ui.btn({ label: 'الملاحظات', variant: 'ghost', onClick: () => navigate('/development/' + p.id + '/notes') }),
          ui.btn({ label: 'الملف الأساسي', variant: 'ghost', onClick: () => navigate('/players/' + p.id) }),
          isStaff ? ui.btn({ label: 'تسجيل تقييم', onClick: () => navigate('/assessments/new?playerId=' + p.id) }) : null
        ].filter(Boolean))])
      );
    }
  },
  {
    id: 'S60', path: '/development/:id/charts', title: 'رسوم التطور', section: 'develop', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      const p = await loadPlayer(params.id);
      if (!p) return ui.deniedState({ text: 'اللاعب ده مش متاح ليك' });
      const s = await stats.playerSummary(p.id, { days: 365 });
      return page(
        h('div', { class: 'card' }, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: 'الرسوم من السجلات الفعلية فقط' })]),
        s.monthlyAttendance.length ? section('الحضور شهريًا', [ui.barChart({ items: s.monthlyAttendance.map(m => ({ label: m.month.slice(5), value: m.present })), label: 'أيام الحضور شهريًا' })]) : null,
        s.itemSeries.length ? section('بنود القياس', [h('div', { class: 'stack' }, s.itemSeries.slice(0, 5).map(ser => h('div', { class: 'card' }, [
          h('h3', { text: ser.label }),
          ui.lineChart({ series: [{ name: ser.label, values: ser.points.map(x => x.value) }], labels: ser.points.map(x => x.date.slice(5)), yLabel: ser.label })
        ])))]) : null,
        !s.monthlyAttendance.length && !s.itemSeries.length ? ui.emptyState({ title: 'مفيش بيانات كافية للرسم', text: 'محتاج سجلات حضور أو تقييمات.' }) : null,
        ui.alert({ kind: 'info', text: 'مفيش استنتاج تلقائي لتحسّن أو تراجع. القرار بيد المدرب من الأرقام.' })
      );
    }
  },
  {
    id: 'S61', path: '/development/:id/notes', title: 'ملاحظات اللاعب', section: 'develop', roles: ['admin', 'coach', 'player'],
    async render({ params }) {
      const p = await loadPlayer(params.id);
      if (!p) return ui.deniedState({ text: 'اللاعب ده مش متاح ليك' });
      const notes = await repo.listNotes(p.id);
      const isStaff = repo.currentUser().role !== 'player';
      const form = isStaff ? buildForm({
        submitLabel: 'إضافة ملاحظة',
        fields: [{ name: 'text', label: 'الملاحظة', type: 'textarea', required: true, rows: 3 }],
        onSubmit: async v => { await repo.addNote({ playerId: p.id, text: v.text }); clearDirty(); saveToast('اتضافت الملاحظة'); navigate('/development/' + p.id + '/notes'); }
      }) : null;
      return page(
        h('div', { class: 'card' }, [h('h2', { text: `ملاحظات ${p.name}` }), h('div', { class: 'small muted', text: `${fmt.n(notes.length)} ملاحظة` })]),
        form ? form.form : null,
        notes.length ? h('div', { class: 'list' }, notes.map(n => h('div', { class: 'card tight' }, [h('div', { class: 'small muted', text: `${fmt.dateTime(n.createdAt)} · ${n.byName || ''}` }), h('p', { text: n.text })]))) : ui.emptyState({ title: 'مفيش ملاحظات' })
      );
    }
  }
]);
