/* المكتبة التعليمية — S34–S41 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, debounce } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { content } from '../content.js';
import { page, section } from './common.js';

const PER = 24;

function stepText(s) {
  if (s == null) return '';
  if (typeof s === 'string') return s;
  if (typeof s === 'object') return s.text || s.x || s.t || s.step || JSON.stringify(s);
  return String(s);
}

export const libraryRoutes = defineRoutes([
  {
    id: 'S34', path: '/library', title: 'المكتبة', section: 'library', roles: ['admin', 'coach', 'player'],
    async render() {
      await content.plan().catch(() => null);
      const [specs, lib, units, courses] = await Promise.all([content.planDrills().catch(() => new Map()), content.library().catch(() => ({ drills: [] })), content.units().catch(() => []), content.courses().catch(() => [])]);
      const sources = content.sources();
      return page(
        ui.statRow({ items: [
          { value: fmt.n(specs.size), label: 'تمرين بمواصفات كاملة' },
          { value: fmt.n((lib.drills || []).length), label: 'تمرين في مكتبة الدروس' },
          { value: fmt.n(units.length), label: 'وحدة عمرية' },
          { value: fmt.n(courses.reduce((n, g) => n + (g.courses || []).length, 0)), label: 'كورس فيديو' }
        ] }),
        section('أقسام المكتبة', [h('div', { class: 'list' }, [
          ui.listRow({ title: 'التمارين', sub: 'بحث بالاسم والمهارة والهدف والفئة العمرية', href: '#/library/drills', avatarName: 'تمرين' }),
          ui.listRow({ title: 'الدروس', sub: 'دروس مِضمار العلمية بمواضيعها', href: '#/library/lessons', avatarName: 'درس' }),
          ui.listRow({ title: 'الوحدات العمرية', sub: '70 وحدة من 2 لـ18 سنة', href: '#/library/units', avatarName: 'وحدة' }),
          ui.listRow({ title: 'الكورسات', sub: 'كورسات فيديو مرتبطة بالمحتوى', href: '#/library/courses', avatarName: 'كورس' }),
          ui.listRow({ title: 'بحث شامل', sub: 'بحث في التمارين والدروس مع بعض', href: '#/library/search', avatarName: 'بحث' })
        ])]),
        section('مصادر المحتوى', [ui.table({
          columns: [{ key: 'label', label: 'المصدر' }, { key: 'url', label: 'الملف' }, { key: 'ok', label: 'الحالة', render: r => ui.badge({ text: r.ok ? 'محمّل' : 'فشل', kind: r.ok ? 'ok' : 'bad' }) }],
          rows: sources, emptyText: 'مفيش مصادر'
        })], null, 'المحتوى بيتحمّل من ملفات المشروع الأصلية'),
        ui.alert({ kind: 'info', title: 'حالة الاعتماد', text: 'كل بند محتوى بيظهر بحالته: معتمد (مكتبة/دروس) · معتمد تصميميًا · معلّق مكانيًا · يحتاج تجربة ميدانية. التطبيق ما بيرقّيش حالة أي بند من نفسه.' })
      );
    }
  },
  {
    id: 'S35', path: '/library/drills', title: 'التمارين', section: 'library', roles: ['admin', 'coach'],
    async render({ query }) {
      const st = { q: query.q || '', skill: query.skill || '', goal: query.goal || '', block: query.block || '', sourceKind: query.source || '', page: 1, showAllSkills: false, showAllGoals: false, showFilters: false };
      const host = h('div', { class: 'stack' });
      const count = h('p', { class: 'count-line' });
      let all = [];
      const topics = new Set(), goals = new Set();
      async function refresh() {
        const res = await content.searchDrills({ q: st.q, skill: st.skill, goal: st.goal, block: st.block, sourceKind: st.sourceKind, limit: 10000 });
        all = res.all;
        for (const r of all) { if (r.topic) topics.add(r.topic); if (r.goal) goals.add(r.goal); }
        const pages = Math.max(1, Math.ceil(all.length / PER));
        if (st.page > pages) st.page = pages;
        const slice = all.slice((st.page - 1) * PER, st.page * PER);
        count.textContent = `${fmt.n(all.length)} تمرين${st.q ? ` · بحث «${st.q}»` : ''}`;
        host.replaceChildren(
          h('div', { class: 'grid g2' }, slice.map(r => ui.drillCard({
            id: r.id, name: r.name, topic: r.topic, minutes: r.minutes,
            badges: [r.goal ? ui.badge({ text: r.goal, kind: 'design' }) : null, r.hasSpec ? ui.badge({ text: 'مواصفات', kind: 'ok' }) : null, r.hasLibrary ? ui.badge({ text: 'مكتبة', kind: 'info' }) : null, r.hasBoard ? ui.badge({ text: 'رسمة' }) : null].filter(Boolean),
            sub: r.ageFrom != null ? `سن ${fmt.n(r.ageFrom)}–${fmt.n(r.ageTo)} · مستوى ${fmt.n(r.level)}` : '',
            onClick: () => navigate('/library/drills/' + r.id)
          }))),
          ...[all.length > PER ? ui.pager({ page: st.page, pageSize: PER, total: all.length, onChange: p => { st.page = p; refresh(); } }) : null].filter(Boolean)
        );
        // شرائح المهارات بتتبني من النتائج الحقيقية
        const skills = Array.from(topics).sort();
        const shownSkills = st.showAllSkills ? skills : skills.slice(0, 8);
        chipsHost.replaceChildren(ui.chips({
          items: [{ label: 'كل المهارات', on: !st.skill, value: '' }, ...shownSkills.map(t => ({ label: t, on: st.skill === t, value: t })),
            ...(skills.length > 8 ? [{ label: st.showAllSkills ? 'أقل' : `+${skills.length - 8} مهارة`, on: false, value: '__more_skills' }] : [])],
          onToggle: it => {
            if (it.value === '__more_skills') { st.showAllSkills = !st.showAllSkills; refresh(); return; }
            st.skill = it.value; st.page = 1; refresh();
          }
        }));
        const goalList = Array.from(goals).sort();
        const shownGoals = st.showAllGoals ? goalList : goalList.slice(0, 10);
        goalsHost.replaceChildren(ui.chips({
          items: [{ label: 'كل الأهداف', on: !st.goal, value: '' }, ...shownGoals.map(g => ({ label: g, on: st.goal === g, value: g })),
            ...(goalList.length > 10 ? [{ label: st.showAllGoals ? 'أقل' : `+${goalList.length - 10} هدف`, on: false, value: '__more_goals' }] : [])],
          onToggle: it => {
            if (it.value === '__more_goals') { st.showAllGoals = !st.showAllGoals; refresh(); return; }
            st.goal = it.value; st.page = 1; refresh();
          }
        }));
      }
      const chipsHost = h('div');
      const goalsHost = h('div');
      const filtersBox = h('div', { class: 'stack', attrs: { id: 'drill-filters' }, style: { display: st.showFilters ? 'flex' : 'none' } }, [chipsHost, goalsHost]);
      const filtersBtn = ui.btn({
        label: 'تصفية', variant: 'ghost', size: 'sm',
        onClick: () => { st.showFilters = !st.showFilters; filtersBox.style.display = st.showFilters ? 'flex' : 'none'; filtersBtn.textContent = st.showFilters ? 'إخفاء التصفية' : 'تصفية'; }
      });
      const search = ui.searchBar({ placeholder: 'ابحث باسم التمرين أو المعرّف', value: st.q, onInput: debounce(e => { st.q = e.target.value; st.page = 1; refresh(); }, 260) });
      await refresh();
      return page(search, h('div', { class: 'row-between' }, [filtersBtn, h('span', { class: 'small muted', text: 'بحث وتصفية' })]), filtersBox, count, host);
    }
  },
  {
    id: 'S36', path: '/library/drills/:id', title: 'تفاصيل التمرين', section: 'library', roles: ['admin', 'coach'],
    async render({ params }) {
      const d = await content.drillDetail(params.id);
      if (!d.spec && !d.libDrill) return ui.emptyState({ title: 'التمرين مش موجود في بيانات المشروع', text: `المعرّف ${params.id} مش موجود في مواصفات التمارين ولا مكتبة الدروس.`, action: ui.btn({ label: 'رجوع للتمارين', onClick: () => navigate('/library/drills') }) });
      const { plan } = await content.plan().catch(() => ({ plan: null }));
      const occurrences = (plan && plan.items ? plan.items : []).filter(i => i.drillId === params.id);
      const s = d.spec, l = d.libDrill, f = d.facet;
      const boardBox = h('div', { class: 'stack' });
      const loadBoard = async () => {
        boardBox.replaceChildren(ui.loadingState({ text: 'جاري تحميل الرسمة…' }));
        try {
          const b = await content.boardSvg(params.id);
          boardBox.replaceChildren(b ? ui.photoFrame({ svg: b.svg, caption: b.caption || '' }) : ui.alert({ kind: 'warn', text: 'مفيش رسمة محفوظة للتمرين ده.' }));
        } catch (e) { boardBox.replaceChildren(ui.alert({ kind: 'bad', text: 'الرسمة مش اتحمّلت: ' + e.message })); }
      };
      return page(
        h('div', { class: 'card' }, [
          h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: (s && s.name) || (l && l.n) || params.id }), h('div', { class: 'mono tiny muted', text: params.id })]),
            h('div', { class: 'chips' }, [
              s ? ui.badge({ text: s.topic || '—', kind: 'info' }) : null,
              (s && s.minutes) || (l && l.minutes) ? ui.badge({ text: fmt.min((s && s.minutes) || (l && l.minutes)) }) : null,
              f && f.g ? ui.badge({ text: 'هدف ' + f.g, kind: 'design' }) : null,
              d.hasBoard ? ui.badge({ text: 'فيه رسمة', kind: 'ok' }) : null
            ].filter(Boolean))
          ])
        ]),
        s && s.goalText ? section('الهدف', [h('p', { text: s.goalText })]) : null,
        s && s.area ? section('المساحة', [ui.kv({ rows: [['الشكل', s.area.shape || '—'], ['المقاس', s.area.l && s.area.w ? `${fmt.n(s.area.l)}×${fmt.n(s.area.w)} م` : '—'], ['الوصف', s.area.label || '—']] })]) : null,
        s && s.players ? section('اللاعبون', [ui.kv({ rows: [['فريق أ', fmt.n(s.players.a)], ['فريق ب', fmt.n(s.players.b)], ['الإجمالي', fmt.n(s.players.total)]] })]) : null,
        s && s.coaching && s.coaching.length ? section('نقاط التدريب', [h('ul', { class: 'mini-list' }, s.coaching.map(c => h('li', { text: stepText(c) })))]) : null,
        s && s.steps && s.steps.length ? section('خطوات التنفيذ', [h('ol', { class: 'mini-list' }, s.steps.map(x => h('li', { text: stepText(x) })))]) : null,
        s && s.warnings && s.warnings.length ? section('تحذيرات', [ui.alert({ kind: 'warn', text: s.warnings.map(stepText).join(' · ') })]) : null,
        l ? section('من مكتبة الدروس', [h('div', { class: 'card' }, [
          l.goal ? h('p', { text: l.goal }) : null,
          ui.kv({ rows: [['اللاعبون', l.players || '—'], ['التجهيزات', l.equipment || '—'], ['الشدة', l.intensity || '—'], ['المدة', l.minutes ? fmt.min(l.minutes) : '—']] }),
          l.coaching_points ? h('p', { class: 'small', text: l.coaching_points }) : null,
          l.setup ? ui.prose({ blocks: [{ t: 'p', x: l.setup }] }) : null,
          (l.progress && l.progress.length) ? h('div', {}, [h('h3', { text: 'تقدّم' }), h('ul', { class: 'mini-list' }, l.progress.map(x => h('li', { text: x })))]) : null,
          (l.regress && l.regress.length) ? h('div', {}, [h('h3', { text: 'تبسيط' }), h('ul', { class: 'mini-list' }, l.regress.map(x => h('li', { text: x })))]) : null
        ])]) : null,
        d.hasBoard ? section('الرسمة', [ui.btn({ label: 'تحميل الرسمة الأصلية', variant: 'ghost', onClick: loadBoard }), boardBox]) : null,
        occurrences.length ? section('مواضعه في خطة 2015', [h('div', { class: 'list' }, occurrences.map(o => ui.listRow({
          title: `أسبوع ${fmt.n(o.week)} · حصة ${o.session} · ${o.blockLabel}`,
          sub: `${o.approvalLabel} · ${o.skill}`,
          href: hrefOf('/plans/2015/session/W' + String(o.week).padStart(2, '0') + '-' + o.session)
        })))]) : null,
        d.lessonIds && d.lessonIds.length ? section('دروس مرتبطة', [h('div', { class: 'chips' }, d.lessonIds.slice(0, 20).map(id => h('span', { class: 'chip', text: id })))]) : null,
        section('المصدر', [ui.kv({ rows: [
          ['مواصفات', s ? 'specs/drill-specs-all-clean.json' : 'مش موجود'],
          ['مكتبة', l ? 'app/data/lesson-drills.js' : 'مش موجود'],
          ['حالة الاعتماد', f && f.s ? f.s : 'مش محددة في بيانات المصدر']
        ] })])
      );
    }
  },
  {
    id: 'S37', path: '/library/lessons', title: 'الدروس', section: 'library', roles: ['admin', 'coach', 'player'],
    async render() {
      const topics = await content.lessonTopics();
      const map = await content.lessonMap();
      const rows = topics.map(t => ({ topic: t, files: Array.from(new Set(map[t] || [])).join(', ') }));
      return page(
        ui.alert({ kind: 'info', text: 'الدروس بتتحمّل من ملفات الدروس الأصلية عند فتح الموضوع. العدد الظاهر هو عدد ملفات الموضوع.' }),
        h('div', { class: 'list' }, rows.map(r => ui.listRow({ title: r.topic, sub: r.files, href: hrefOf('/library/lessons/' + encodeURIComponent(r.topic)), avatarName: r.topic })))
      );
    }
  },
  {
    id: 'S38', path: '/library/lessons/:topic', title: 'موضوع', section: 'library', roles: ['admin', 'coach', 'player'],
    async render({ params, query }) {
      const topic = decodeURIComponent(params.topic);
      const lessons = await content.lessons(topic);
      if (!lessons.length) return ui.emptyState({ title: 'مفيش دروس محمّلة للموضوع ده', text: 'الملفات ممكن تكون مش موجودة في نسخة المشروع.', action: ui.btn({ label: 'رجوع', onClick: () => navigate('/library/lessons') }) });
      const selected = query.id ? lessons.find(l => l.id === query.id) : null;
      if (selected) {
        return page(
          h('div', { class: 'card' }, [h('h2', { text: selected.title }), h('div', { class: 'mono tiny muted', text: selected.id }), selected.source ? h('div', { class: 'small muted', text: 'المصدر: ' + selected.source }) : null]),
          selected.objectives && selected.objectives.length ? section('أهداف الدرس', [h('ul', { class: 'mini-list' }, selected.objectives.map(o => h('li', { text: stepText(o) })))]) : null,
          section('الدرس', [ui.prose({ blocks: selected.blocks })]),
          selected.terms && selected.terms.length ? section('مصطلحات', [h('div', { class: 'list' }, selected.terms.map(t => h('div', { class: 'card tight' }, [h('strong', { text: t.term || '' }), t.en ? h('div', { class: 'mono tiny muted', text: t.en }) : null, h('p', { class: 'small', text: t.def || '' })])))]) : null,
          ui.btn({ label: '→ كل دروس الموضوع', variant: 'ghost', onClick: () => navigate('/library/lessons/' + encodeURIComponent(topic)) })
        );
      }
      return page(
        h('p', { class: 'count-line', text: `${fmt.n(lessons.length)} درس · ${fmt.n(lessons.reduce((n, l) => n + l.words, 0))} كلمة` }),
        h('div', { class: 'list' }, lessons.map(l => ui.listRow({ title: l.title, sub: `${l.id} · ${fmt.n(l.words)} كلمة`, href: hrefOf('/library/lessons/' + encodeURIComponent(topic) + '?id=' + l.id) })))
      );
    }
  },
  {
    id: 'S39', path: '/library/units', title: 'الوحدات العمرية', section: 'library', roles: ['admin', 'coach'],
    async render({ query }) {
      const units = await content.units();
      if (!units.length) return ui.emptyState({ title: 'الوحدات مش محمّلة', text: 'ملف app/data/lib-units.js مش متاح في النسخة دي.' });
      const q = (query.q || '').toLowerCase();
      const rows = units.filter(u => !q || (u.title || '').toLowerCase().includes(q) || (u.stage || '').includes(q));
      return page(
        h('p', { class: 'count-line', text: `${fmt.n(units.length)} وحدة عمرية` }),
        h('div', { class: 'list' }, rows.slice(0, 40).map(u => ui.listRow({ title: `${fmt.n(u.week)} · ${u.title}`, sub: `${u.stage || ''} · ${u.goal ? u.goal.slice(0, 70) : ''}`, href: hrefOf('/library/units?q=' + encodeURIComponent(u.title)) })))
      );
    }
  },
  {
    id: 'S40', path: '/library/courses', title: 'الكورسات', section: 'library', roles: ['admin', 'coach', 'player'],
    async render() {
      const groups = await content.courses();
      if (!groups.length) return ui.emptyState({ title: 'الكورسات مش محمّلة' });
      return page(...groups.map(g => section(g.n, [h('div', { class: 'list' }, (g.courses || []).map(c => ui.listRow({ title: c.n, sub: `${c.eps || ''} · ${c.dur || ''}` })))])));
    }
  },
  {
    id: 'S41', path: '/library/search', title: 'بحث شامل', section: 'library', roles: ['admin', 'coach'],
    async render() {
      const host = h('div', { class: 'stack' }, [ui.emptyState({ title: 'ابحث في التمارين والدروس', text: 'اكتب حرفين على الأقل للبحث في التمارين والمواضيع.', icon: '⌕' })]);
      const run = debounce(async e => {
        const q = e.target.value.trim();
        if (q.length < 2) { host.replaceChildren(ui.emptyState({ title: 'اكتب حرفين على الأقل' })); return; }
        host.replaceChildren(ui.loadingState({}));
        const [drills, topics] = await Promise.all([content.searchDrills({ q, limit: 12 }), content.lessonTopics()]);
        const tHits = topics.filter(t => t.includes(q));
        host.replaceChildren(
          section(`تمارين (${fmt.n(drills.total)})`, drills.rows.length ? h('div', { class: 'grid g2' }, drills.rows.map(r => ui.drillCard({ id: r.id, name: r.name, topic: r.topic, minutes: r.minutes, onClick: () => navigate('/library/drills/' + r.id) }))) : ui.emptyState({ title: 'مفيش تمارين' })),
          section(`مواضيع دروس (${fmt.n(tHits.length)})`, tHits.length ? h('div', { class: 'chips' }, tHits.map(t => h('a', { class: 'chip', attrs: { href: hrefOf('/library/lessons/' + encodeURIComponent(t)) }, text: t }))) : ui.emptyState({ title: 'مفيش دروس' }))
        );
      }, 300);
      return page(ui.searchBar({ placeholder: 'ابحث في التمارين والدروس', onInput: run }), host);
    }
  }
]);
