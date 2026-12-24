/* أدوات مشتركة بين الشاشات */
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { navigate, goBack, hrefOf } from '../router.js';

export { h, fmt, ui, repo, navigate, goBack, hrefOf };

export function page(...children) { return h('div', { class: 'stack' }, children.filter(Boolean)); }
export function grid(children, cols = 2) { return h('div', { class: 'grid g' + cols }, children.filter(Boolean)); }
export function section(title, children, action = null, sub = '') {
  return h('section', { class: 'section' }, [ui.sectionHead({ title, action, sub }), ...(Array.isArray(children) ? children : [children])]);
}
export function notFound(name = 'العنصر') {
  return ui.emptyState({ title: `${name} مش موجود`, text: 'يمكن اتحذف أو الرابط قديم.', action: ui.btn({ label: 'رجوع', onClick: () => goBack() }) });
}
export function saveToast(text = 'اتحفظ') { ui.toast({ text, kind: 'ok' }); }
export function errorToast(e) { ui.toast({ text: e.message || 'فشلت العملية', kind: 'bad' }); }
export function backBtn(label = 'رجوع') { return ui.btn({ label: '→ ' + label, variant: 'ghost', size: 'sm', onClick: () => goBack() }); }
