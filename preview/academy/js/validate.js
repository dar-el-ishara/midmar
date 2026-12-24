/* مِضمار · إدارة الأكاديمية — التحقق من المدخلات (يُستخدم قبل أي حفظ) */
import { normalizeAr } from './util.js';

export class ValidationError extends Error {
  constructor(fields) { super('تحقق من البيانات'); this.name = 'ValidationError'; this.code = 'VALIDATION'; this.fields = fields || {}; }
}

export function required(v) { return v != null && String(v).trim().length > 0; }

export const v = {
  name(val, label = 'الاسم') {
    const s = String(val || '').trim();
    if (!s) return `${label} مطلوب`;
    if (s.length < 3) return `${label} قصير جدًا (٣ حروف على الأقل)`;
    if (s.length > 60) return `${label} طويل جدًا (٦٠ حرف أقصى)`;
    if (!/[\p{L}]/u.test(s)) return `${label} لازم يحتوي حروف`;
    return null;
  },
  username(val) {
    const s = String(val || '').trim();
    if (!s) return 'اسم المستخدم مطلوب';
    if (!/^[a-zA-Z0-9._-]{3,32}$/.test(s)) return 'اسم المستخدم: ٣–٣٢ حرف إنجليزي/رقم فقط (بدون مسافات)';
    return null;
  },
  password(val) {
    const s = String(val || '');
    if (s.length < 6) return 'كلمة المرور لازم ٦ حروف على الأقل';
    if (s.length > 128) return 'كلمة المرور طويلة جدًا';
    if (/^\s|\s$/.test(s)) return 'كلمة المرور ما تبدأش ولا تنتهي بمسافة';
    return null;
  },
  phone(val) {
    const s = String(val || '').trim();
    if (!s) return null;
    const digits = s.replace(/[^\d+]/g, '');
    if (!/^\+?\d{8,15}$/.test(digits)) return 'رقم الهاتف غير صحيح (٨–١٥ رقم)';
    return null;
  },
  birthYear(val, minYear = 2000, maxYear = new Date().getFullYear()) {
    const y = Number(val);
    if (!y) return 'سنة الميلاد مطلوبة';
    if (!Number.isInteger(y)) return 'سنة الميلاد لازم تكون رقم صحيح';
    if (y < minYear - 12) return `سنة الميلاد غير منطقية (${minYear - 12} كحد أدنى)`;
    if (y > maxYear) return 'سنة الميلاد في المستقبل';
    return null;
  },
  date(val, label = 'التاريخ') {
    if (!val) return `${label} مطلوب`;
    const d = new Date(val);
    if (Number.isNaN(+d)) return `${label} غير صحيح`;
    if (d.getFullYear() < 2000 || d.getFullYear() > new Date().getFullYear() + 1) return `${label} خارج المدى المسموح`;
    return null;
  },
  number(val, { min = -Infinity, max = Infinity, label = 'القيمة', integer = false } = {}) {
    if (val === '' || val == null) return `${label} مطلوب`;
    const n = Number(val);
    if (Number.isNaN(n)) return `${label} لازم يكون رقم`;
    if (integer && !Number.isInteger(n)) return `${label} لازم يكون عدد صحيح`;
    if (n < min) return `${label} لازم ${min} أو أكثر`;
    if (n > max) return `${label} لازم ${max} أو أقل`;
    return null;
  },
  oneOf(val, list, label = 'الاختيار') {
    if (!list.includes(val)) return `${label} غير صحيح`;
    return null;
  }
};

/** يتحقق من كائن كامل: rules = {field: (val, data) => error|null} */
export function check(data, rules) {
  const errs = {};
  for (const [field, fn] of Object.entries(rules)) {
    const e = fn(data[field], data);
    if (e) errs[field] = e;
  }
  if (Object.keys(errs).length) throw new ValidationError(errs);
  return true;
}

export function nameKey(name) { return normalizeAr(name); }
