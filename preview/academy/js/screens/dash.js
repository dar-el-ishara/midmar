/* لوحات التحكم ومهام اليوم والالتزام — S06–S10 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { todayISO } from '../util.js';
import { content } from '../content.js';
import { page, section } from './common.js';

function quickActions(items) {
  return h('div', { class: 'grid g2' }, items.map(i => ui.card({ children: [
    h('a', { class: 'list-row', attrs: { href: i.href } }, [h('span', { class: 'avatar', text: i.icon, attrs: { 'aria-hidden': 'true' } }), h('div', { class: 'body' }, [h('div', { class: 'ttl', text: i.label }), h('div', { class: 'sub', text: i.sub })])])
  ], className: 'tight' })));
}

export const dashRoutes = defineRoutes([
  {
    id: 'S06', path: '/dashboard', title: 'لوحة التحكم', section: 'dashboard', roles: ['admin'],
    async render({ user }) {
      const o = await stats.adminOverview({ days: 30 });
      const audit = await repo.auditList({ limit: 8 });
      const planInfo = await content.plan().then(r => r.plan ? r.plan.meta : null).catch(() => null);
      return page(
        h('div', { class: 'card' }, [h('h2', { text: `أهلًا ${user.name}` }), h('p', { class: 'small muted', text: `${repo.currentAcademy().name} · آخر ٣٠ يوم` })]),
        ui.statRow({ items: [
          { value: fmt.n(o.players), label: 'لاعب', detail: o.players === 0 ? 'مفيش لاعبين مسجلين' : (o.playersNoGroup.length ? `${fmt.n(o.playersNoGroup.length)} بدون مجموعة` : 'كلهم مسندين لمجموعات'), alert: o.playersNoGroup.length > 0 },
          { value: fmt.n(o.groups), label: 'مجموعة', detail: o.groups === 0 ? 'مفيش مجموعات' : (o.groupsNoCoach.length ? `${fmt.n(o.groupsNoCoach.length)} بدون مدرب` : 'كلها مسندة لمدربين'), alert: o.groupsNoCoach.length > 0 },
          { value: fmt.n(o.coaches), label: 'مدرب', detail: '' },
          { value: o.attendanceRate == null ? '—' : fmt.pct(o.attendanceRate), label: 'نسبة الحضور (30 يوم)', detail: o.attendanceRowsRecent ? `من ${fmt.n(o.attendanceRowsRecent)} سجل حضور` : 'مفيش سجلات في الفترة' }
        ] }),
        o.noSessionsGroups.length ? ui.alert({ kind: 'warn', title: 'مجموعات بدون حصص في آخر 30 يوم', text: o.noSessionsGroups.map(g => g.name).join(' · ') }) : null,
        o.playersNoGroup.length ? ui.alert({ kind: 'warn', title: 'لاعبون بدون مجموعة', text: `${o.playersNoGroup.length} لاعب — من الشاشة: اللاعبون ← تعديل.` }) : null,
        section('اختصارات', [quickActions([
          { label: 'إضافة لاعب', sub: 'تسجيل لاعب جديد', href: '#/players/new', icon: '☺' },
          { label: 'حصة اليوم', sub: 'فتح الحصة وتسجيل الحضور', href: '#/sessions', icon: '◷' },
          { label: 'خطة 2015', sub: planInfo ? `${fmt.n(planInfo.sessions)} حصة · ${fmt.n(planInfo.phases.length)} مراحل · ${fmt.n(planInfo.drillSlots)} خانة` : 'بيانات الخطة مش محمّلة', href: '#/plans/2015', icon: '▥' },
          { label: 'تقرير الالتزام', sub: 'حضور المجموعات', href: '#/reports/attendance', icon: '▣' }
        ])]),
        section('آخر العمليات', [h('div', { class: 'card' }, audit.length ? [ui.timeline({ items: audit.map(a => ({ when: fmt.dateTime(a.ts), title: `${a.actorName} · ${a.action}`, text: `${a.entity}${a.detail ? ' · ' + a.detail : ''}` })) })] : [ui.emptyState({ title: 'مفيش عمليات مسجلة بعد' })])], ui.btn({ label: 'السجل الكامل', size: 'sm', variant: 'ghost', onClick: () => navigate('/audit') }))
      );
    }
  },
  {
    id: 'S07', path: '/dashboard/coach', title: 'لوحة المدرب', section: 'dashboard', crumb: '', roles: ['coach'],
    async render({ user }) {
      const o = await stats.coachOverview(user.coachId, { days: 30 });
      return page(
        h('div', { class: 'card' }, [h('h2', { text: `أهلًا ${user.name}` }), h('p', { class: 'small muted', text: 'شغلك: مجموعاتك ولاعبيك المسندين بس.' })]),
        ui.statRow({ items: [
          { value: fmt.n(o.players), label: 'لاعب مسند ليك' },
          { value: fmt.n(o.groups), label: 'مجموعة' },
          { value: fmt.n(o.sessionsRecent), label: 'حصة آخر 30 يوم' },
          { value: o.attendanceRate == null ? '—' : fmt.pct(o.attendanceRate), label: 'نسبة الحضور' }
        ] }),
        section('اختصارات', [quickActions([
          { label: 'لاعبيني', sub: 'قائمة اللاعبين المسندين', href: '#/players', icon: '☺' },
          { label: 'حصصي', sub: 'تسجيل الحضور والملاحظات', href: '#/sessions', icon: '◷' },
          { label: 'التقييمات', sub: 'تسجيل نتائج القياس', href: '#/assessments', icon: '◉' },
          { label: 'المكتبة', sub: 'تمارين ودروس', href: '#/library', icon: '▤' }
        ])]),
        section('مجموعاتي', [o.myGroups.length ? h('div', { class: 'list' }, o.myGroups.map(g => ui.listRow({ title: g.name, sub: `${g.ageGroup || '—'} · ${fmt.n(g.days ? g.days.length : 0)} أيام`, href: hrefOf('/groups/' + g.id), avatarName: g.name }))) : ui.emptyState({ title: 'مفيش مجموعات مسندة ليك', text: 'كلّم مدير الأكاديمية يسندلك مجموعة.' })])
      );
    }
  },
  {
    id: 'S08', path: '/dashboard/player', title: 'لوحتي', section: 'dashboard', crumb: '', roles: ['player'],
    async render({ user }) {
      if (!user.playerId) return ui.emptyState({ title: 'حسابك مش مربوط بملف لاعب', text: 'كلّم مدير الأكاديمية يربط حسابك بملفك.' });
      const p = await repo.getPlayer(user.playerId);
      const s = await stats.playerSummary(p.id, { days: 90 });
      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: p.name }), h('div', { class: 'small muted', text: `${p.birthYear} · ${p._group ? p._group.name : 'بدون مجموعة'} · ${p._coach ? p._coach.name : 'بدون مدرب'}` })]), ui.avatar({ name: p.name, size: 'lg' })])]),
        ui.statRow({ items: [
          { value: fmt.n(s.attendanceRows.length), label: 'سجل حضور' },
          { value: s.attendanceRate == null ? '—' : fmt.pct(s.attendanceRate), label: 'نسبة الحضور' },
          { value: fmt.n(s.assessments.length), label: 'تقييم' },
          { value: fmt.n(s.itemSeries.length), label: 'بند قياس' }
        ] }),
        section('آخر التقييمات', [s.assessments.length ? h('div', { class: 'list' }, s.assessments.slice(0, 5).map(a => ui.listRow({ title: a.protocol || 'تقييم', sub: `${fmt.date(a.date)} · ${fmt.n(a.items.length)} بند`, href: hrefOf('/assessments/' + a.id) }))) : ui.emptyState({ title: 'مفيش تقييمات بعد' })]),
        section('ملفي', [ui.btn({ label: 'ملف التطور', onClick: () => navigate('/development/' + p.id) })])
      );
    }
  },
  {
    id: 'S09', path: '/today', title: 'مهام اليوم', section: 'dashboard', roles: ['admin', 'coach'],
    async render({ user }) {
      const today = todayISO();
      const sessions = await repo.listSessions({ from: today, to: today });
      const attendanceToday = await repo.listAttendance({ from: today, to: today });
      const groups = await repo.listGroups();
      const players = await repo.listPlayers();
      const missing = groups.filter(g => !attendanceToday.some(a => a.groupId === g.id));
      return page(
        h('div', { class: 'card' }, [h('h2', { text: fmt.date(today) }), h('p', { class: 'small muted', text: 'كل الأرقام من السجلات الفعلية لليوم.' })]),
        section('حصص النهارده', [
          sessions.length ? h('div', { class: 'list' }, sessions.map(s => ui.listRow({
            title: (s._group ? s._group.name : 'مجموعة') + (s.planSession ? ` · ${s.planSession.id}` : ''),
            sub: `${s.planSession ? s.planSession.title || s.planSession.id : s.focus || 'حصة'} · ${s.status === 'planned' ? 'مخططة' : 'منفذة'}`,
            href: hrefOf('/sessions/' + s.id)
          }))) : ui.emptyState({ title: 'مفيش حصص مسجلة النهارده', text: 'افتح حصة من الخطة وسجّلها.', action: ui.btn({ label: 'من خطة 2015', onClick: () => navigate('/plans/2015') }) })
        ]),
        section('مجموعات لسه ما اتسجلش حضورها', [
          missing.length ? h('div', { class: 'list' }, missing.map(g => ui.listRow({ title: g.name, sub: `${players.filter(p => p.groupId === g.id).length} لاعب`, href: hrefOf('/sessions/new?groupId=' + g.id) }))) : ui.alert({ kind: 'ok', text: 'كل المجموعات اتسجل حضورها النهارده.' })
        ]),
        section('لاعبون بدون مجموعة', [
          players.filter(p => !p.groupId).length ? h('div', { class: 'list' }, players.filter(p => !p.groupId).map(p => ui.listRow({ title: p.name, sub: `${p.birthYear}`, href: hrefOf('/players/' + p.id) }))) : ui.alert({ kind: 'ok', text: 'كل اللاعبين مسندين لمجموعات.' })
        ])
      );
    }
  },
  {
    id: 'S10', path: '/compliance', title: 'الالتزام', section: 'dashboard', roles: ['admin', 'coach'],
    async render() {
      const o = await stats.adminOverview({ days: 30 });
      const rows = o.attendanceByGroup.map(g => ({ ...g, rateText: g.rate == null ? '—' : fmt.pct(g.rate) }));
      return page(
        ui.alert({ kind: 'info', text: 'النسبة محسوبة من سجلات الحضور المسجلة في آخر 30 يوم. المجموعة اللي ملهاش سجلات بتظهر «—» مش صفر.' }),
        section('حضور المجموعات', [ui.table({
          columns: [
            { key: 'name', label: 'المجموعة' },
            { key: 'rateText', label: 'نسبة الحضور', num: true },
            { key: 'rows', label: 'سجلات', num: true, render: r => fmt.n(r.rows) }
          ], rows, emptyText: 'مفيش مجموعات'
        })]),
        section('جودة البيانات', [ui.table({
          columns: [{ key: 'issue', label: 'المشكلة' }, { key: 'count', label: 'العدد', num: true }, { key: 'fix', label: 'الإصلاح' }],
          rows: [
            { issue: 'لاعبون بدون مجموعة', count: fmt.n(o.playersNoGroup.length), fix: 'اللاعبون ← تعديل ← المجموعة' },
            { issue: 'مجموعات بدون مدرب', count: fmt.n(o.groupsNoCoach.length), fix: 'المجموعات ← إسناد مدرب' },
            { issue: 'مجموعات بدون حصص (30 يوم)', count: fmt.n(o.noSessionsGroups.length), fix: 'الحصص ← فتح حصة' }
          ]
        })])
      );
    }
  }
]);
