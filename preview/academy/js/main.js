/* مِضمار · إدارة الأكاديمية — نقطة التشغيل: الإقلاع، الهيكل، التنقل، حُرّاس الأدوار */
import { h, $ } from './util.js';
import * as ui from './ui.js';
import * as repo from './repo.js';
import * as R from './router.js';
import { session } from './auth.js';
import { registerScreens, DEV } from './screens/index.js';
import { clearDirty, isDirty } from './forms.js';

const app = document.getElementById('app');
const state = { ready: false, drawerOpen: false, lastPath: null, navCounts: {} };

const NAV = [
  { group: 'الرئيسية', items: [
    { label: 'لوحة التحكم', path: '/dashboard', icon: '⌂', roles: ['admin', 'coach', 'player'] },
    { label: 'مهام اليوم', path: '/today', icon: '☑', roles: ['admin', 'coach'] }
  ]},
  { group: 'الأكاديمية', items: [
    { label: 'الأكاديمية', path: '/academy', icon: '◈', roles: ['admin'] },
    { label: 'المدربون', path: '/coaches', icon: '⚑', roles: ['admin'], count: 'coaches' },
    { label: 'المجموعات', path: '/groups', icon: '▦', roles: ['admin', 'coach'], count: 'groups' },
    { label: 'اللاعبون', path: '/players', icon: '☺', roles: ['admin', 'coach'], count: 'players' },
    { label: 'الإسناد', path: '/assignments', icon: '⇄', roles: ['admin'] }
  ]},
  { group: 'المحتوى', items: [
    { label: 'المكتبة', path: '/library', icon: '▤', roles: ['admin', 'coach', 'player'] },
    { label: 'التمارين', path: '/library/drills', icon: '◎', roles: ['admin', 'coach'] },
    { label: 'الدروس', path: '/library/lessons', icon: '✎', roles: ['admin', 'coach', 'player'] }
  ]},
  { group: 'التدريب', items: [
    { label: 'خطة 2015', path: '/plans/2015', icon: '▥', roles: ['admin', 'coach'] },
    { label: 'الخطط', path: '/plans', icon: '≡', roles: ['admin', 'coach'] },
    { label: 'الحصص', path: '/sessions', icon: '◷', roles: ['admin', 'coach'] },
    { label: 'الحضور', path: '/attendance', icon: '✓', roles: ['admin', 'coach'] },
    { label: 'التقييمات', path: '/assessments', icon: '◉', roles: ['admin', 'coach'] }
  ]},
  { group: 'المتابعة', items: [
    { label: 'التقارير', path: '/reports', icon: '▣', roles: ['admin', 'coach'] },
    { label: 'سجل التدقيق', path: '/audit', icon: '⌘', roles: ['admin'] }
  ]},
  { group: 'النظام', items: [
    { label: 'الإعدادات', path: '/settings', icon: '⚙', roles: ['admin'] },
    { label: 'الحساب والمساعدة', path: '/account', icon: '☰', roles: ['admin', 'coach', 'player'] }
  ]}
];

function navLinks(currentPath, onNavigate) {
  const role = repo.currentUser()?.role;
  const out = [];
  const flat = [];
  for (const g of NAV) for (const i of g.items) if (i.roles.includes(role)) flat.push(i.path === '/dashboard' ? R.homeFor(role) : i.path);
  const activeIdx = R.activeNavIndex(currentPath, flat);
  let idx = -1;
  for (const g of NAV) {
    const items = g.items.filter(i => i.roles.includes(role));
    if (!items.length) continue;
    out.push(h('div', { class: 'nav-group' }, [
      h('span', { text: g.group }),
      ...items.map(i => {
        const target = i.path === '/dashboard' ? R.homeFor(role) : i.path;
        idx++;
        const on = idx === activeIdx;
        const count = i.count ? state.navCounts[i.count] : null;
        const link = ui.navItem({ label: i.label, icon: i.icon, href: R.hrefOf(target), count, on });
        link.addEventListener('click', () => onNavigate && onNavigate());
        return link;
      })
    ]));
  }
  return out;
}

async function refreshNavCounts() {
  try {
    const role = repo.currentUser()?.role;
    if (!role) return;
    if (role === 'admin') {
      state.navCounts = {
        coaches: (await repo.listCoaches()).length,
        groups: (await repo.listGroups()).length,
        players: (await repo.listPlayers()).length
      };
    } else if (role === 'coach') {
      state.navCounts = { groups: (await repo.listGroups()).length, players: (await repo.listPlayers()).length };
    }
  } catch (_) { }
}

function closeDrawer() { state.drawerOpen = false; render(); }
function openDrawer() { state.drawerOpen = true; render(); }

async function render() {
  const { def, params, query, path } = R.parseHash();
  const user = repo.currentUser();
  window.__role = user ? user.role : null;
  const academy = repo.currentAcademy();

  const publicRoutes = ['S01', 'S02'];
  if (!academy) {
    if (!def || !publicRoutes.includes(def.id)) { location.replace('#/setup'); return; }
  } else if (!user && !publicRoutes.includes(def?.id)) { location.replace('#/login'); return; }

  await refreshNavCounts();

  let content;
  let title = def ? def.title : 'مش موجودة';
  let crumb = def ? (def.crumb !== undefined ? def.crumb : (R.SECTION_LABEL[def.section] || '')) : '';

  if (!def) {
    content = ui.emptyState({ title: 'الشاشة مش موجودة', text: 'المسار اللي فتحته مش موجود في التطبيق.', action: ui.btn({ label: 'لوحة التحكم', onClick: () => R.navigate('/dashboard') }) });
    title = 'صفحة غير موجودة';
  } else if (def.roles && user && !def.roles.includes(user.role)) {
    content = ui.deniedState({ text: `شاشة «${def.title}» متاحة لـ${def.roles.map(r => repo.ROLE_LABEL[r]).join(' و')} بس، وأنت داخل كـ${repo.ROLE_LABEL[user.role]}.` });
    title = def.title;
    crumb = 'ممنوع الوصول';
  } else {
    try {
      content = await def.render({ params, query, path, user, academy });
      if (!content) content = ui.emptyState({ title: 'مفيش محتوى' });
    } catch (e) {
      console.error(e);
      content = ui.errorState({ title: 'حصل خطأ في الشاشة', error: e, retry: () => render() });
    }
  }

  const page = h('main', { class: 'page' + (def?.wide ? ' wide' : ''), attrs: { id: 'main', tabindex: '-1' } }, [content]);
  const bar = ui.appBar({
    title,
    crumb,
    onBack: def?.back === false ? null : (history.length > 1 ? () => { if (isDirty()) { ui.confirmDialog({ title: 'تغييرات غير محفوظة', text: 'فيه بيانات كتبتها وما اتحفظتش. تحب تسيب الشاشة؟', confirmLabel: 'اسيبها', danger: true }).then(ok => { if (ok) { clearDirty(); R.goBack(); } }); } else R.goBack(); } : null),
    onMenu: () => openDrawer(),
    actions: def?.actions ? def.actions({ params, query }) : []
  });

  const shell = h('div', { class: 'shell' }, [
    h('aside', { class: 'sidebar' }, [ui.brand({ sub: academy ? academy.name : 'تهيئة' }), ...navLinks(path, null), h('div', { class: 'foot' }, [
      h('div', { text: `${user ? user.name : ''}` }),
      h('div', { text: user ? repo.ROLE_LABEL[user.role] : '' })
    ])]),
    h('div', { class: 'main' }, [bar, page])
  ]);

  const frag = [shell];
  if (state.drawerOpen) {
    frag.push(ui.drawer({ children: [ui.brand({ sub: academy ? academy.name : 'تهيئة' }), ...navLinks(path, closeDrawer), h('div', { class: 'foot' }, [h('div', { text: user ? user.name : '' })])], onClose: closeDrawer }));
  }
  if (!navigator.onLine) frag.unshift(ui.offlineBar({}));

  app.replaceChildren(...frag);
  app.setAttribute('aria-busy', 'false');
  if (state.lastPath !== path) { window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); state.lastPath = path; }
  document.title = `${title} · مِضمار`;
}

function renderBoot(kind) {
  if (kind === 'setup') {
    const route = R.ROUTES.get('S02');
    if (!route) { location.replace('#/setup'); return; }
  }
  const boot = h('div', { class: 'boot' }, [h('div', { class: 'boot-logo', text: 'مِضمار' }), h('div', { class: 'boot-bar' }, [h('span')]), h('p', { class: 'boot-note', text: 'جاري التحميل…' })]);
  app.replaceChildren(boot);
}

async function boot() {
  registerScreens();
  DEV.forEach(r => R.defineRoute(r));
  try {
    await repo.boot();
  } catch (e) {
    app.replaceChildren(h('main', { class: 'page' }, [ui.alert({ text: e.message, kind: 'bad', title: 'قاعدة البيانات مش فتحت' }), ui.btn({ label: 'إعادة المحاولة', onClick: () => location.reload() })]));
    return;
  }
  await repo.getAcademy();
  const s = session.get();
  if (s && s.userId) {
    const u = await repo.reloadUser(s.userId);
    if (!u || !u.active) { session.clear(); repo.logout(); }
  }
  state.ready = true;
  if (!location.hash) location.replace('#/dashboard');
  if (!repo.currentAcademy() && location.hash !== '#/setup') { location.replace('#/setup'); }
  window.addEventListener('hashchange', render);
  window.addEventListener('online', render);
  window.addEventListener('offline', render);
  await render();
}

window.addEventListener('error', e => { console.error('خطأ غير متوقع', e.error || e.message); });
window.addEventListener('unhandledrejection', e => { console.error('وعد مرفوض', e.reason); });

boot();

export { render as rerender };
