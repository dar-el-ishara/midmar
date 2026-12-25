/* مِضمار · إدارة الأكاديمية — الموجّه (hash router) مع حُرّاس الأدوار */
export const ROUTES = new Map();

export function defineRoute(def) {
  if (!def.id || !def.path) throw new Error('المسار لازم id وpath');
  ROUTES.set(def.id, def);
  return def;
}
export function defineRoutes(list) { list.forEach(defineRoute); return list; }

export const SECTION_LABEL = {
  dashboard: 'لوحة التحكم', academy: 'الأكاديمية', coaches: 'المدربون', players: 'اللاعبون',
  groups: 'المجموعات', library: 'المكتبة', plans: 'الخطط والحصص', sessions: 'التدريب',
  assess: 'التقييمات', develop: 'تطور اللاعب', reports: 'التقارير', settings: 'الإعدادات', auth: 'الحساب'
};

function patternToRegex(path) {
  const parts = path.split('/').filter(Boolean);
  return new RegExp('^/' + parts.map(p => p.startsWith(':') ? '([^/]+)' : p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('/') + '/?$');
}
export function parseHash(hash = location.hash) {
  const raw = (hash || '').replace(/^#/, '') || '/dashboard';
  const [pathPart, queryPart] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(queryPart || ''));
  const path = '/' + pathPart.replace(/^\/+/, '');
  // الأولوية للمسارات الثابتة على المسارات اللي فيها متغيّر (:id)
  let best = null;
  for (const def of ROUTES.values()) {
    const m = patternToRegex(def.path).exec(path);
    if (!m) continue;
    const segs = def.path.split('/').filter(Boolean);
    const staticCount = segs.filter(x => !x.startsWith(':')).length;
    if (!best || staticCount > best.staticCount) best = { def, m, staticCount, segs };
  }
  if (best) {
    const params = {};
    best.segs.filter(p => p.startsWith(':')).forEach((k, i) => { params[k.slice(1)] = decodeURIComponent(best.m[i + 1]); });
    return { def: best.def, params, query, path };
  }
  return { def: null, params: {}, query, path };
}
export function navigate(path, { replace = false } = {}) {
  const h = path.startsWith('#') ? path : '#' + path;
  if (replace) location.replace(h); else location.hash = h;
}
export function goBack(fallback = '#/dashboard') {
  if (history.length > 1) history.back(); else navigate(fallback);
}
export function hrefOf(path, query) {
  if (!query) return '#' + path;
  const qs = new URLSearchParams(query).toString();
  return '#' + path + (qs ? '?' + qs : '');
}
export const HOME = { admin: '/dashboard', coach: '/dashboard/coach', player: '/dashboard/player' };
export const homeFor = role => HOME[role] || '/dashboard';
export const routesForRole = role => Array.from(ROUTES.values()).filter(r => !r.roles || r.roles.includes(role));

/** العنصر النشط الوحيد في القائمة: الأطول مطابقةً للمسار الحالي */
export function activeNavIndex(currentPath, targets) {
  const score = t => {
    if (!t) return -1;
    if (currentPath === t) return 100000 + t.length;
    if (t !== '/' && currentPath.startsWith(t + '/')) return t.length;
    return -1;
  };
  let best = -1, bestScore = -1;
  targets.forEach((t, i) => { const sc = score(t); if (sc > bestScore) { bestScore = sc; best = i; } });
  return bestScore >= 0 ? best : -1;
}
