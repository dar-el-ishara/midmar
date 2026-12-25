/* مِضمار · إدارة الأكاديمية — مكتبة المكونات المشتركة (٤٢ مكوّنًا)
   كل مكوّن مسجّل في USAGE، والاختبارات بتتحقق إنه مستخدم فعليًا في الشاشات. */
import { h, fmt, arDigits, initials, esc, normDigits } from './util.js';

export const USAGE = new Map();
function reg(name, fn) {
  REGISTRY.push(name);
  const wrapped = (...args) => { USAGE.set(name, (USAGE.get(name) || 0) + 1); return fn(...args); };
  wrapped.componentName = name;
  return wrapped;
}
const REGISTRY = [];
export const COMPONENTS = REGISTRY;
export const componentNames = () => REGISTRY.slice();

/* ---------- ١·٢·٣ التنقل ---------- */
export const appBar = reg('appBar', ({ title, crumb = '', onBack = null, actions = [], onMenu = null }) => {
  const bar = h('header', { class: 'appbar', attrs: { role: 'banner' } });
  if (onMenu) bar.append(h('button', { class: 'iconbtn menu-btn', attrs: { type: 'button', 'aria-label': 'القائمة' }, text: '☰', on: { click: onMenu } }));
  if (onBack) bar.append(h('button', { class: 'iconbtn', attrs: { type: 'button', 'aria-label': 'رجوع' }, text: '→', on: { click: onBack } }));
  const titles = h('div', { class: 'titles' }, [h('h1', { text: title }), crumb ? h('div', { class: 'crumb', text: crumb }) : null]);
  bar.append(titles);
  for (const a of actions) {
    bar.append(h('button', { class: 'iconbtn', attrs: { type: 'button', 'aria-label': a.label, title: a.label }, text: a.icon || '⋯', on: { click: a.on } }));
  }
  return bar;
});

export const brand = reg('brand', ({ sub = 'إدارة الأكاديمية' } = {}) =>
  h('div', { class: 'brand' }, [h('div', { class: 'logo', text: 'مِضمار' }), h('div', { class: 'sub', text: sub })]));

export const navItem = reg('navItem', ({ label, icon = '•', href = '#', count = null, on = false }) => {
  const a = h('a', { class: 'nav-item' + (on ? ' on' : ''), attrs: { href, 'aria-current': on ? 'page' : null } }, [
    h('span', { class: 'ic', text: icon }), h('span', { text: label })
  ]);
  if (count != null) a.append(h('span', { class: 'count', text: count }));
  return a;
});

export const drawer = reg('drawer', ({ children, onClose }) => {
  const scrim = h('button', { class: 'drawer-scrim', attrs: { 'aria-label': 'إغلاق القائمة' }, on: { click: onClose } });
  const panel = h('nav', { class: 'drawer', attrs: { 'aria-label': 'التنقل الرئيسي' } }, children);
  return h('div', { class: 'drawer-wrap' }, [scrim, panel]);
});

/* ---------- ٤·٥·٦ الحاويات ---------- */
export const card = reg('card', ({ title = '', hint = '', children = [], actions = null, className = '' }) => {
  const c = h('section', { class: 'card ' + className });
  if (title) c.append(h('div', { class: 'row-between' }, [h('h3', { text: title }), actions]));
  if (hint) c.append(h('p', { class: 'hint', text: hint }));
  for (const ch of children) if (ch) c.append(ch);
  return c;
});

export const kpi = reg('kpi', ({ value, label, detail = '', alert = false, href = null }) => {
  const el = h(href ? 'a' : 'div', { class: 'kpi' + (alert ? ' alert' : ''), attrs: href ? { href } : {} }, [
    h('div', { class: 'v', text: value }), h('div', { class: 'k', text: label }), detail ? h('div', { class: 'd', text: detail }) : null
  ]);
  return el;
});

export const sectionHead = reg('sectionHead', ({ title, action = null, sub = '' }) =>
  h('div', { class: 'section-head' }, [h('div', {}, [h('h2', { text: title }), sub ? h('div', { class: 'small muted', text: sub }) : null]), action]));

/* ---------- ٧·٨·٩ عناصر قائمة ---------- */
export const listRow = reg('listRow', ({ title, sub = '', href = null, onClick = null, leading = null, trailing = null, avatarName = null }) => {
  const body = h('div', { class: 'body' }, [h('div', { class: 'ttl', text: title }), sub ? h('div', { class: 'sub', text: sub }) : null]);
  const kids = [];
  if (leading) kids.push(leading);
  else if (avatarName) kids.push(avatar({ name: avatarName }));
  kids.push(body);
  if (trailing) kids.push(trailing);
  else if (href || onClick) kids.push(h('span', { class: 'go', text: '‹' }));
  const attrs = href ? { href } : { role: 'button', tabindex: '0' };
  const row = h(href ? 'a' : 'div', { class: 'list-row', attrs }, kids);
  if (onClick) {
    row.addEventListener('click', onClick);
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } });
  }
  return row;
});

export const avatar = reg('avatar', ({ name = '', size = '' }) => h('div', { class: 'avatar ' + size, attrs: { 'aria-hidden': 'true' }, text: initials(name) }));

export const badge = reg('badge', ({ text, kind = '' }) => h('span', { class: 'badge ' + kind, text }));

/* ---------- ١٠·١١·١٢ أزرار ---------- */
export const btn = reg('btn', ({ label, onClick = null, variant = '', size = '', type = 'button', icon = '', disabled = false, attrs = {} }) => {
  const b = h('button', { class: 'btn ' + variant + ' ' + size, attrs: { type, disabled: disabled ? true : null, ...attrs }, on: onClick ? { click: onClick } : {} }, [
    icon ? h('span', { text: icon, attrs: { 'aria-hidden': 'true' } }) : null, h('span', { text: label })
  ]);
  return b;
});
export const iconBtn = reg('iconBtn', ({ icon, label, onClick, attrs = {} }) =>
  h('button', { class: 'iconbtn', attrs: { type: 'button', 'aria-label': label, title: label, ...attrs }, text: icon, on: { click: onClick } }));
export const fab = reg('fab', ({ label, icon = '＋', onClick }) =>
  h('button', { class: 'fab', attrs: { type: 'button' }, on: { click: onClick } }, [h('span', { text: icon, attrs: { 'aria-hidden': 'true' } }), h('span', { text: label })]));

/* ---------- ١٣–١٩ نماذج ---------- */
export const field = reg('field', ({ label, control, hint = '', error = '', required = false, id = '' }) => {
  const wrap = h('div', { class: 'field' + (error ? ' err' : '') });
  if (label) wrap.append(h('label', { text: label, attrs: { for: id || null } }, required ? [h('span', { class: 'req', text: ' *' })] : []));
  wrap.append(control);
  if (error) wrap.append(h('div', { class: 'msg', attrs: { role: 'alert' }, text: error }));
  else if (hint) wrap.append(h('div', { class: 'hint', text: hint }));
  return wrap;
});
export const input = reg('input', ({ name, value = '', type = 'text', placeholder = '', id = '', required = false, min = null, max = null, step = null, inputmode = null, onInput = null, autocomplete = null }) => {
  const el = h('input', { class: 'input', attrs: { name, id: id || name, type, placeholder, required: required ? true : null, min, max, step, inputmode, autocomplete } });
  el.value = value == null ? '' : value;
  if (onInput) el.addEventListener('input', onInput);
  return el;
});
export const select = reg('select', ({ name, value = '', options = [], id = '', onChange = null }) => {
  const el = h('select', { class: 'select', attrs: { name, id: id || name } });
  for (const o of options) {
    const opt = h('option', { text: o.label, attrs: { value: o.value } });
    if (String(o.value) === String(value)) opt.selected = true;
    el.append(opt);
  }
  if (onChange) el.addEventListener('change', onChange);
  return el;
});
export const textarea = reg('textarea', ({ name, value = '', rows = 4, placeholder = '', id = '' }) => {
  const el = h('textarea', { class: 'textarea', attrs: { name, id: id || name, rows, placeholder } });
  el.value = value || '';
  return el;
});
export const checkbox = reg('checkbox', ({ name, label, checked = false, onChange = null }) => {
  const inp = h('input', { attrs: { type: 'checkbox', name } });
  inp.checked = !!checked;
  if (onChange) inp.addEventListener('change', onChange);
  return h('label', { class: 'check' }, [inp, h('span', { text: label })]);
});
export const switchToggle = reg('switchToggle', ({ name, label, checked = false, onChange = null }) => {
  const inp = h('input', { attrs: { type: 'checkbox', name, role: 'switch' } });
  inp.checked = !!checked;
  if (onChange) inp.addEventListener('change', onChange);
  return h('label', { class: 'switch' }, [h('span', { text: label }), inp, h('span', { class: 'track', attrs: { 'aria-hidden': 'true' } })]);
});
export const searchBar = reg('searchBar', ({ value = '', placeholder = 'ابحث…', onInput = null, label = 'بحث' }) => {
  const inp = h('input', { attrs: { type: 'search', placeholder, 'aria-label': label, enterkeyhint: 'search' } });
  inp.value = value || '';
  if (onInput) inp.addEventListener('input', onInput);
  return h('div', { class: 'searchbar' }, [h('span', { class: 'ic', text: '⌕', attrs: { 'aria-hidden': 'true' } }), inp]);
});

/* ---------- ٢٠·٢١·٢٢ شرائح وتبويبات ---------- */
export const chips = reg('chips', ({ items = [], onToggle = null }) =>
  h('div', { class: 'chips' }, items.map(it => h('button', {
    class: 'chip' + (it.on ? ' on' : ''), attrs: { type: 'button', 'aria-pressed': it.on ? 'true' : 'false' },
    on: { click: () => onToggle && onToggle(it) }
  }, [h('span', { text: it.label }), it.on ? h('span', { class: 'x', text: '×', attrs: { 'aria-hidden': 'true' } }) : null]))));

export const tabs = reg('tabs', ({ items = [], current = null, onChange = null }) =>
  h('div', { class: 'tabs', attrs: { role: 'tablist' } }, items.map(it => h('button', {
    class: it.id === current ? 'on' : '', attrs: { type: 'button', role: 'tab', 'aria-selected': it.id === current ? 'true' : 'false' },
    text: it.label, on: { click: () => onChange && onChange(it.id) }
  }))));

export const segmented = reg('segmented', ({ items = [], current = null, onChange = null }) =>
  h('div', { class: 'segmented', attrs: { role: 'group' } }, items.map(it => h('button', {
    class: it.id === current ? 'on' : '', attrs: { type: 'button', 'aria-pressed': it.id === current ? 'true' : 'false' },
    text: it.label, on: { click: () => onChange && onChange(it.id) }
  }))));

/* ---------- ٢٣–٢٩ حالات ---------- */
export const alert = reg('alert', ({ text, kind = 'info', title = '' }) => h('div', { class: 'alert ' + kind, attrs: { role: kind === 'bad' ? 'alert' : 'status' } }, [
  h('span', { class: 'ic', text: kind === 'bad' ? '⚠' : kind === 'ok' ? '✓' : kind === 'warn' ? '!' : 'ⓘ', attrs: { 'aria-hidden': 'true' } }),
  h('div', {}, [title ? h('strong', { text: title }) : null, h('div', { text })
  ])
]));

export const emptyState = reg('emptyState', ({ title, text = '', action = null, icon = '◌' }) =>
  h('div', { class: 'empty' }, [h('span', { class: 'big', text: icon, attrs: { 'aria-hidden': 'true' } }), h('h3', { text: title }), text ? h('p', { class: 'small', text }) : null, action]));

export const skeleton = reg('skeleton', ({ lines = 3 }) => h('div', { attrs: { 'aria-hidden': 'true' } }, Array.from({ length: lines }, (_, i) => h('div', { class: 'skel', style: { width: (i % 3 === 2 ? 60 : 100) + '%' } }))));

export const loadingState = reg('loadingState', ({ text = 'جاري التحميل…' }) => h('div', { class: 'stack', attrs: { role: 'status', 'aria-live': 'polite' } }, [
  h('p', { class: 'small muted', text }), skeleton({ lines: 3 })
]));

export const errorState = reg('errorState', ({ title = 'حصل خطأ', error = '', retry = null }) => h('div', { class: 'card', attrs: { role: 'alert' } }, [
  alert({ text: error ? String(error.message || error) : 'حاول تاني', kind: 'bad', title }),
  retry ? btn({ label: 'إعادة المحاولة', onClick: retry, variant: 'ghost' }) : null
]));

export const deniedState = reg('deniedState', ({ text = 'مالكش صلاحية تشوف الصفحة دي' }) => h('div', { class: 'empty' }, [
  h('span', { class: 'big', text: '⛔', attrs: { 'aria-hidden': 'true' } }), h('h3', { text: 'ممنوع الوصول' }), h('p', { class: 'small', text }),
  btn({ label: 'رجوع لصفحتك الرئيسية', onClick: () => { location.hash = '#' + (({ admin: '/dashboard', coach: '/dashboard/coach', player: '/dashboard/player' })[(window.__role || 'admin')] || '/dashboard'); } })
]));

/* ---------- ٣٠·٣١ مؤشرات ---------- */
export const progressBar = reg('progressBar', ({ value = 0, max = 100, label = '' }) => {
  const pct = max ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return h('div', {}, [
    label ? h('div', { class: 'row-between small muted' }, [h('span', { text: label }), h('span', { text: fmt.pct(pct / 100) })]) : null,
    h('div', { class: 'progress', attrs: { role: 'progressbar', 'aria-valuenow': Math.round(pct), 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-label': label || 'نسبة' } }, [h('span', { style: { width: pct + '%' } })])
  ]);
});

export const kv = reg('kv', ({ rows = [] }) => h('dl', { class: 'kv' }, rows.flatMap(([k, v]) => [h('dt', { text: k }), h('dd', {}, [v instanceof Node ? v : document.createTextNode(normDigits(String(v)))])])));

/* ---------- ٣٢–٣٦ جداول وقوائم ---------- */
export const table = reg('table', ({ columns = [], rows = [], responsive = true, emptyText = 'مفيش بيانات' }) => {
  if (!rows.length) return emptyState({ title: emptyText, icon: '▤' });
  const thead = h('thead', {}, [h('tr', {}, columns.map(c => h('th', { class: c.num ? 'num' : '', attrs: { scope: 'col' }, text: c.label })))]);
  const tbody = h('tbody', {}, rows.map(r => h('tr', {}, columns.map(c => {
    const cell = h('td', { class: c.num ? 'num' : '', attrs: { 'data-label': c.label } });
    const v = c.render ? c.render(r) : r[c.key];
    if (v instanceof Node) cell.append(v); else cell.textContent = v == null ? '—' : normDigits(String(v));
    return cell;
  }))));
  return h('div', { class: 'table-wrap' + (responsive ? ' responsive' : '') }, [h('table', {}, [thead, tbody])]);
});

export const toolbar = reg('toolbar', ({ children = [] }) => h('div', { class: 'toolbar' }, children.filter(Boolean)));

export const pager = reg('pager', ({ page, pageSize, total, onChange }) => {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return h('div', { class: 'pager' }, [
    btn({ label: 'السابق', variant: 'ghost', size: 'sm', disabled: page <= 1, onClick: () => onChange(page - 1) }),
    h('span', { class: 'info', text: `صفحة ${page} من ${pages} · ${total} نتيجة` }),
    btn({ label: 'التالي', variant: 'ghost', size: 'sm', disabled: page >= pages, onClick: () => onChange(page + 1) })
  ]);
});

export const timeline = reg('timeline', ({ items = [] }) => h('div', { class: 'timeline' }, items.map(it => h('div', { class: 'tl-item' }, [
  h('div', { class: 'when', text: it.when || '' }),
  h('div', {}, [h('strong', { text: it.title || '' }), it.text ? h('div', { class: 'small muted', text: it.text }) : null])
]))));

/* ---------- ٣٧–٤٠ رسوم ---------- */
export const lineChart = reg('lineChart', ({ series = [], labels = [], height = 160, yLabel = '' }) => {
  const w = 320, pad = 26;
  const allVals = series.flatMap(s => s.values.filter(v => v != null));
  const max = allVals.length ? Math.max(...allVals) : 1;
  const min = allVals.length ? Math.min(...allVals, 0) : 0;
  const span = max - min || 1;
  const x = i => pad + (i * (w - pad * 2)) / Math.max(1, labels.length - 1);
  const y = v => height - pad - ((v - min) / span) * (height - pad * 2);
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${height}`);
  svg.setAttribute('class', 'chart');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', yLabel || 'رسم بياني');
  const axis = document.createElementNS(svgNS, 'line');
  axis.setAttribute('x1', pad); axis.setAttribute('x2', w - pad); axis.setAttribute('y1', height - pad); axis.setAttribute('y2', height - pad);
  axis.setAttribute('stroke', '#D5CBB8');
  svg.append(axis);
  const colors = ['#B4231F', '#1F7A4C', '#1D5C8F', '#8A6400'];
  series.forEach((s, si) => {
    const pts = s.values.map((v, i) => (v == null ? null : `${x(i)},${y(v)}`)).filter(Boolean).join(' ');
    if (pts) {
      const poly = document.createElementNS(svgNS, 'polyline');
      poly.setAttribute('points', pts); poly.setAttribute('fill', 'none');
      poly.setAttribute('stroke', colors[si % colors.length]); poly.setAttribute('stroke-width', '2.5');
      poly.setAttribute('stroke-linejoin', 'round'); poly.setAttribute('stroke-linecap', 'round');
      svg.append(poly);
      s.values.forEach((v, i) => {
        if (v == null) return;
        const c = document.createElementNS(svgNS, 'circle');
        c.setAttribute('cx', x(i)); c.setAttribute('cy', y(v)); c.setAttribute('r', '3');
        c.setAttribute('fill', colors[si % colors.length]);
        svg.append(c);
      });
    }
  });
  labels.forEach((l, i) => {
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', x(i)); t.setAttribute('y', height - 8); t.setAttribute('text-anchor', 'middle');
    t.setAttribute('font-size', '9'); t.setAttribute('fill', '#6E665A'); t.textContent = normDigits(l);
    svg.append(t);
  });
  const wrap = h('div', {}, [svg]);
  if (series.length) wrap.append(h('div', { class: 'legend' }, series.map((s, i) => h('span', {}, [h('i', { style: { background: colors[i % colors.length] } }), s.name]))));
  return wrap;
});

export const barChart = reg('barChart', ({ items = [], height = 150, label = 'رسم أعمدة' }) => {
  const w = 320, pad = 22;
  const max = Math.max(1, ...items.map(i => i.value));
  const bw = (w - pad * 2) / Math.max(1, items.length) - 6;
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${w} ${height}`); svg.setAttribute('class', 'chart');
  svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', label);
  items.forEach((it, i) => {
    const bh = ((it.value / max) * (height - pad * 2)) || 0;
    const r = document.createElementNS(svgNS, 'rect');
    r.setAttribute('x', pad + i * ((w - pad * 2) / Math.max(1, items.length)) + 3);
    r.setAttribute('y', height - pad - bh); r.setAttribute('width', bw); r.setAttribute('height', Math.max(1, bh));
    r.setAttribute('rx', '3'); r.setAttribute('fill', it.color || '#B4231F');
    svg.append(r);
    const t = document.createElementNS(svgNS, 'text');
    t.setAttribute('x', pad + i * ((w - pad * 2) / Math.max(1, items.length)) + 3 + bw / 2);
    t.setAttribute('y', height - 6); t.setAttribute('text-anchor', 'middle'); t.setAttribute('font-size', '9'); t.setAttribute('fill', '#6E665A');
    t.textContent = normDigits(it.label); svg.append(t);
  });
  return h('div', {}, [svg]);
});

export const statRow = reg('statRow', ({ items = [] }) => h('div', { class: 'grid g4' }, items.map(i => kpi({ value: i.value, label: i.label, detail: i.detail || '', alert: i.alert }))));

/* ---------- ٤١–٤٤ نوافذ ورسائل ---------- */
export const toast = reg('toast', ({ text, kind = '' }) => {
  const root = document.getElementById('toasts');
  const el = h('div', { class: 'toast ' + kind, attrs: { role: 'status' } }, [h('span', { text: kind === 'ok' ? '✓' : kind === 'bad' ? '⚠' : 'ⓘ', attrs: { 'aria-hidden': 'true' } }), h('span', { text })]);
  root.append(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .25s'; setTimeout(() => el.remove(), 260); }, kind === 'bad' ? 6000 : 3600);
  return el;
});

export function closeModal() { const r = document.getElementById('modal-root'); if (r) r.replaceChildren(); }
export const modal = reg('modal', ({ title, body, actions = [], onClose = null, dismissable = true }) => {
  const root = document.getElementById('modal-root');
  const scrim = h('div', { class: 'modal-scrim', attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title } });
  const close = () => { closeModal(); if (onClose) onClose(); };
  const panel = h('div', { class: 'modal' }, [
    h('div', { class: 'sheet-handle', attrs: { 'aria-hidden': 'true' } }),
    h('h2', { text: title }),
    h('div', { class: 'modal-body' }, Array.isArray(body) ? body : [body]),
    h('div', { class: 'modal-actions' }, actions.map(a => a))
  ]);
  scrim.append(panel);
  if (dismissable) scrim.addEventListener('click', e => { if (e.target === scrim) close(); });
  document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  root.replaceChildren(scrim);
  const first = panel.querySelector('input,select,textarea,button');
  if (first) setTimeout(() => first.focus(), 60);
  return { panel, close };
});
export const confirmDialog = reg('confirmDialog', ({ title = 'تأكيد', text = '', confirmLabel = 'تأكيد', danger = false }) => new Promise(resolve => {
  let settled = false;
  const done = v => { if (!settled) { settled = true; closeModal(); resolve(v); } };
  modal({
    title,
    body: [h('p', { text })],
    onClose: () => done(false),
    actions: [
      btn({ label: confirmLabel, variant: danger ? 'danger' : '', onClick: () => done(true) }),
      btn({ label: 'إلغاء', variant: 'ghost', onClick: () => done(false) })
    ]
  });
}));

export const offlineBar = reg('offlineBar', ({ text = 'مفيش اتصال بالإنترنت — الشغل بيتم على الجهاز والبيانات محفوظة محليًا' }) =>
  h('div', { class: 'offline-bar', attrs: { role: 'status' } }, [h('span', { text: '⏻', attrs: { 'aria-hidden': 'true' } }), h('span', { text })]));

/* ---------- ٤٥–٤٧ عناصر محتوى ---------- */
export const drillCard = reg('drillCard', ({ id, name, topic = '', minutes = null, badges = [], onClick = null, sub = '' }) => {
  const card = h('div', { class: 'drill-card', attrs: onClick ? { role: 'button', tabindex: '0' } : {} }, [
    h('div', { class: 'row-between' }, [h('strong', { text: name }), h('span', { class: 'mono tiny muted', text: id })]),
    h('div', { class: 'meta' }, [
      topic ? badge({ text: topic, kind: 'info' }) : null,
      minutes != null ? badge({ text: fmt.min(minutes) }) : null,
      ...badges
    ]),
    sub ? h('div', { class: 'small muted', text: sub }) : null
  ]);
  if (onClick) {
    card.addEventListener('click', onClick);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } });
  }
  return card;
});

export const planRow = reg('planRow', ({ index, name, meta = [], badges = [], onClick = null }) => {
  const row = h('div', { class: 'plan-row', attrs: onClick ? { role: 'button', tabindex: '0' } : {} }, [
    h('div', { class: 'idx', text: index }),
    h('div', { class: 'body' }, [
      h('div', { class: 'name', text: name }),
      h('div', { class: 'meta' }, meta.map(m => h('span', { class: /[0-9]/.test(String(m)) ? 'mono' : '', text: m }))),
      badges.length ? h('div', { class: 'meta' }, badges) : null
    ])
  ]);
  if (onClick) {
    row.addEventListener('click', onClick);
    row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } });
  }
  return row;
});

export const prose = reg('prose', ({ blocks = [] }) => {
  const wrap = h('div', { class: 'prose' });
  for (const b of blocks) {
    if (b.t === 'h') wrap.append(h('h3', { text: b.x }));
    else if (b.t === 'p') wrap.append(h('p', { text: b.x }));
    else if (b.t === 'ul' || b.t === 'ol') wrap.append(h(b.t, {}, (b.items || []).map(i => h('li', { text: i }))));
    else wrap.append(h('p', { text: b.x || '' }));
  }
  return wrap;
});

export const photoFrame = reg('photoFrame', ({ svg = '', caption = '' }) => {
  const wrap = h('div', { class: 'card tight' });
  if (svg) {
    const box = h('div', { class: 'board-box' });
    box.innerHTML = svg; // SVG أصلي من ملفات المشروع
    wrap.append(box);
  }
  if (caption) wrap.append(h('p', { class: 'small muted', text: caption }));
  return wrap;
});

/* أي كود/معرّف/بصمة/تاريخ لاتيني: عزل اتجاه كامل */
export const code = reg('code', ({ text, cls = '' }) => h('span', { class: 'mono ' + cls, attrs: { dir: 'ltr' }, text: String(text == null ? '' : text) }));

export const USAGE_REPORT = () => Array.from(USAGE.entries()).sort((a, b) => a[0].localeCompare(b[0])).map(([name, n]) => ({ name, uses: n }));
