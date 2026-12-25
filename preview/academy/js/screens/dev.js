/* شاشة الاختبارات — مش من ضمن الـ٧٠ (أداة تحقق داخل التطبيق) */
import { defineRoutes } from '../router.js';
import { h, fmt, downloadText } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { runAll, coverage } from '../tests.js';
import { page, section } from './common.js';

export const devRoutes = defineRoutes([
  {
    id: 'DEV-TESTS', path: '/dev/tests', title: 'اختبارات النظام', section: 'settings', roles: ['admin', 'coach', 'player'], wide: true,
    async render({ query }) {
      const host = h('div', { class: 'stack' });
      const summaryBox = h('div', { class: 'stack' });
      let last = null;
      const run = async () => {
        host.replaceChildren(ui.loadingState({ text: 'جاري تشغيل الاختبارات على قاعدة بيانات منفصلة…' }));
        const t0 = performance.now();
        const res = await runAll({ onProgress: p => { /* تقدم */ } });
        last = res;
        window.__testResult = res;
        const secs = Math.round((performance.now() - t0) / 100) / 10;
        summaryBox.replaceChildren(
          ui.statRow({ items: [
            { value: fmt.n(res.total), label: 'اختبار' },
            { value: fmt.n(res.pass), label: 'ناجح' },
            { value: fmt.n(res.fail), label: 'فاشل', alert: res.fail > 0 },
            { value: `${fmt.n(secs)} ث`, label: 'المدة' }
          ] }),
          ui.btn({ label: 'تصدير النتائج JSON', variant: 'ghost', onClick: () => downloadText('midmar-tests.json', JSON.stringify(res, null, 2)) }),
          ui.btn({ label: 'إعادة التشغيل', variant: 'ghost', onClick: run })
        );
        const a11yTable = res.a11y ? section('قياس الوصول (من الواجهة المرسومة)', [ui.table({
          columns: [
            { key: 'id', label: 'الشاشة' }, { key: 'path', label: 'المسار' },
            { key: 'touchFail', label: 'لمس', render: r => r.error ? '—' : ui.badge({ text: r.touchFail ? `${r.touch.length} عنصر` : 'سليم', kind: r.touchFail ? 'bad' : 'ok' }) },
            { key: 'contrastFail', label: 'تباين', render: r => r.error ? '—' : ui.badge({ text: r.contrastFail ? `${r.contrast.length} نص` : 'سليم', kind: r.contrastFail ? 'bad' : 'ok' }) },
            { key: 'overflowFail', label: 'قص', render: r => r.error ? '—' : ui.badge({ text: r.overflowFail ? 'فيه قص' : 'سليم', kind: r.overflowFail ? 'bad' : 'ok' }) },
            { key: 'rtlFail', label: 'RTL', render: r => r.error ? '—' : ui.badge({ text: r.rtlFail ? 'خطأ' : 'صح', kind: r.rtlFail ? 'bad' : 'ok' }) }
          ], rows: res.a11y
        })]) : null;
        const resultsTable = ui.table({
          columns: [
            { key: 'id', label: 'المعرّف' },
            { key: 'name', label: 'الاختبار' },
            { key: 'status', label: 'النتيجة', render: r => ui.badge({ text: r.status === 'pass' ? 'ناجح' : 'فاشل', kind: r.status === 'pass' ? 'ok' : 'bad' }) },
            { key: 'ms', label: 'مدة (ms)', num: true, render: r => fmt.n(r.ms) },
            { key: 'detail', label: 'التفاصيل' }
          ], rows: res.results
        });
        host.replaceChildren(...[resultsTable, a11yTable].filter(Boolean));
      };
      if (query.auto) setTimeout(run, 80);
      const cov = await coverage();
      return page(
        h('div', { class: 'card' }, [
          h('h2', { text: 'اختبارات النظام' }),
          h('p', { class: 'small muted', text: 'بتشتغل على قاعدة بيانات اختبار منفصلة (midmar_academy_test) وما بتلمسش بياناتك. القياس بيتم على الواجهة المرسومة فعليًا.' }),
          ui.alert({ kind: 'warn', text: 'متاحة للأداة الداخلية بس — مش جزء من شاشات المنتج.' }),
          ui.btn({ label: 'شغّل الاختبارات', onClick: run })
        ]),
        summaryBox,
        host,
        section('تغطية الشاشات', [ui.table({ columns: [{ key: 'id', label: 'المعرّف' }, { key: 'title', label: 'الشاشة' }, { key: 'path', label: 'المسار' }, { key: 'roles', label: 'الأدوار' }], rows: cov })]),
        section('تغطية المكونات', [ui.table({ columns: [{ key: 'name', label: 'المكوّن' }, { key: 'uses', label: 'استخدام', num: true, render: r => fmt.n(r.uses) }], rows: ui.USAGE_REPORT() })])
      );
    }
  }
]);
