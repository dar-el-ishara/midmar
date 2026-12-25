/* مِضمار · إدارة الأكاديمية — مساعد النماذج: تحقق + حالات خطأ + حماية من فقدان البيانات */
import { h } from './util.js';
import * as ui from './ui.js';
import { ValidationError } from './validate.js';

let dirty = false;
export function isDirty() { return dirty; }
export function clearDirty() { dirty = false; }
export function markDirty() { dirty = true; }
window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

/**
 * form = { fields:[{name,label,type,value,required,options,hint,min,max,rows,validate}],
 *          submitLabel, onSubmit(values, helpers), onCancel, intro }
 */
export function buildForm({ fields = [], submitLabel = 'حفظ', onSubmit, onCancel = null, intro = null, extra = [], twoCol = false }) {
  const values = {};
  const controls = new Map();
  const errors = new Map();
  const form = h('form', { class: 'stack', attrs: { novalidate: true } });

  if (intro) form.append(intro);

  const grid = h('div', { class: twoCol ? 'grid g2' : 'stack' });
  for (const f of fields) {
    let control;
    const common = { name: f.name, id: 'f_' + f.name };
    if (f.type === 'select') control = ui.select({ ...common, value: f.value ?? '', options: f.options || [], onChange: () => { values[f.name] = control.value; markDirty(); } });
    else if (f.type === 'textarea') control = ui.textarea({ ...common, value: f.value ?? '', rows: f.rows || 4, placeholder: f.placeholder || '' });
    else if (f.type === 'checkbox') control = ui.checkbox({ ...common, label: f.label, checked: !!f.value, onChange: () => { values[f.name] = control.querySelector('input').checked; markDirty(); } });
    else if (f.type === 'switch') control = ui.switchToggle({ ...common, label: f.label, checked: !!f.value, onChange: () => { values[f.name] = control.querySelector('input').checked; markDirty(); } });
    else control = ui.input({ ...common, type: f.type || 'text', value: f.value ?? '', placeholder: f.placeholder || '', min: f.min, max: f.max, step: f.step, inputmode: f.inputmode, required: f.required });
    values[f.name] = f.type === 'checkbox' || f.type === 'switch' ? !!f.value : (f.value ?? '');
    if (control.tagName === 'INPUT' || control.tagName === 'TEXTAREA' || control.tagName === 'SELECT') {
      const clearErr = () => {
        const holder = control.closest('[data-field]') || control.parentElement;
        if (holder) { holder.querySelector('.msg')?.remove(); holder.querySelector('.field')?.classList.remove('err'); }
      };
      control.addEventListener('input', () => { values[f.name] = control.value; markDirty(); clearErr(); });
      control.addEventListener('change', () => { values[f.name] = control.value; markDirty(); clearErr(); });
    }
    controls.set(f.name, control);
    const holder = h('div', { dataset: { field: f.name } });
    const rendered = f.type === 'checkbox' || f.type === 'switch'
      ? control
      : ui.field({ label: f.label, control, hint: f.hint || '', required: !!f.required, id: common.id });
    holder.append(rendered);
    grid.append(holder);
  }
  form.append(grid);
  for (const e of extra) form.append(e);

  const actions = h('div', { class: 'btn-row' }, []);
  const submitBtn = ui.btn({ label: submitLabel, type: 'submit' });
  actions.append(submitBtn);
  if (onCancel) actions.append(ui.btn({ label: 'إلغاء', variant: 'ghost', onClick: onCancel }));
  form.append(actions);

  function showErrors(errs) {
    for (const holder of form.querySelectorAll('[data-field]')) {
      const name = holder.dataset.field;
      const old = holder.querySelector('.msg');
      if (old) old.remove();
      holder.querySelector('.field')?.classList.remove('err');
      if (errs[name]) {
        const fld = holder.querySelector('.field');
        if (fld) { fld.classList.add('err'); fld.append(h('div', { class: 'msg', attrs: { role: 'alert' }, text: errs[name] })); }
      }
    }
    const firstBad = Object.keys(errs)[0];
    if (firstBad && controls.get(firstBad)) {
      const c = controls.get(firstBad);
      (c.querySelector ? (c.querySelector('input,select,textarea') || c) : c).focus?.();
    }
  }

  async function run(e) {
    if (e) e.preventDefault();
    submitBtn.disabled = true;
    const errs = {};
    for (const f of fields) {
      if (f.required && (values[f.name] === '' || values[f.name] == null)) errs[f.name] = `${f.label} مطلوب`;
      else if (f.validate) { const m = f.validate(values[f.name], values); if (m) errs[f.name] = m; }
    }
    if (Object.keys(errs).length) { showErrors(errs); submitBtn.disabled = false; ui.toast({ text: 'فيه بيانات ناقصة أو غير صحيحة', kind: 'bad' }); return; }
    try {
      const res = await onSubmit(values, { showErrors, reset: () => { form.reset(); clearDirty(); } });
      if (res !== false) clearDirty();
    } catch (err) {
      if (err instanceof ValidationError && err.fields) showErrors(err.fields);
      else ui.toast({ text: err.message || 'فشل الحفظ', kind: 'bad' });
    } finally { submitBtn.disabled = false; }
  }
  form.addEventListener('submit', run);
  form.addEventListener('input', markDirty);
  return { form, values, controls, submit: () => run(null), showErrors };
}
