/* الإعدادات والحسابات والنسخ الاحتياطي والصلاحيات — S67–S70 */
import { defineRoutes, navigate, hrefOf } from '../router.js';
import { h, fmt, downloadText, readFileText } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import * as stats from '../stats.js';
import { buildForm, clearDirty } from '../forms.js';
import { page, section, saveToast } from './common.js';

export const settingsRoutes = defineRoutes([
  {
    id: 'S67', path: '/settings', title: 'الإعدادات', section: 'settings', roles: ['admin'],
    async render() {
      const ac = repo.currentAcademy();
      const dbStats = await repo.db().stats();
      const settings = await repo.getSettings();
      const f = buildForm({
        submitLabel: 'حفظ',
        fields: [
          { name: 'attendanceMinutes', label: 'تسجيل دقايق اللاعب في الحضور', type: 'switch', value: settings.attendanceMinutes !== false },
          { name: 'requireNoteOnAbsence', label: 'ملاحظة إلزامية عند الغياب', type: 'switch', value: !!settings.requireNoteOnAbsence }
        ],
        onSubmit: async v => {
          await repo.setSetting('attendanceMinutes', !!v.attendanceMinutes);
          await repo.setSetting('requireNoteOnAbsence', !!v.requireNoteOnAbsence);
          clearDirty(); saveToast();
        }
      });
      return page(
        h('div', { class: 'card' }, [h('h2', { text: ac.name }), h('div', { class: 'small muted', text: `موسم ${ac.season || '—'} · إصدار قاعدة البيانات ${fmt.n(dbStats._schemaVersion)}` })]),
        section('خيارات التسجيل', [f.form]),
        section('روابط', [h('div', { class: 'list' }, [
          ui.listRow({ title: 'بيانات الأكاديمية', sub: 'الاسم والموسم', href: '#/academy/edit' }),
          ui.listRow({ title: 'الحسابات', sub: 'مديرون ومدربون ولاعبون', href: '#/settings/users' }),
          ui.listRow({ title: 'الصلاحيات', sub: 'مصفوفة الأدوار والاختبار الحقيقي', href: '#/settings/permissions' }),
          ui.listRow({ title: 'النسخ الاحتياطي', sub: 'تصدير واستيراد كل البيانات', href: '#/settings/backup' }),
          ui.listRow({ title: 'صحة البيانات والمحتوى', sub: 'مصادر المحتوى وإحصاءات القاعدة', href: '#/health' })
        ])])
      );
    }
  },
  {
    id: 'S68', path: '/settings/users', title: 'الحسابات', section: 'settings', roles: ['admin'],
    async render() {
      const users = await repo.listUsers();
      const rows = users.map(u => ({
        ...u, roleLabel: repo.ROLE_LABEL[u.role],
        activeLabel: u.active ? 'نشط' : 'موقوف'
      }));
      return page(
        ui.btn({ label: '＋ حساب جديد', onClick: () => navigate('/accounts/new') }),
        ui.table({
          columns: [
            { key: 'name', label: 'الاسم' },
            { key: 'username', label: 'اسم المستخدم', render: r => h('span', { class: 'mono', text: r.username }) },
            { key: 'roleLabel', label: 'الدور' },
            { key: 'activeLabel', label: 'الحالة', render: r => ui.badge({ text: r.activeLabel, kind: r.active ? 'ok' : 'bad' }) },
            { key: 'lastLoginAt', label: 'آخر دخول', render: r => r.lastLoginAt ? fmt.dateTime(r.lastLoginAt) : '—' },
            { key: 'act', label: '', render: r => h('div', { class: 'btn-row' }, [
              h('a', { class: 'btn ghost sm', attrs: { href: hrefOf('/password?userId=' + r.id) }, text: 'كلمة المرور' }),
              ui.btn({ label: r.active ? 'إيقاف' : 'تنشيط', size: 'sm', variant: r.active ? 'ghost' : '', onClick: async () => {
                try { await repo.setUserActive(r.id, !r.active); saveToast(r.active ? 'اتوقف' : 'اتنشط'); navigate('/settings/users'); } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
              } })
            ]) }
          ], rows
        }),
        ui.alert({ kind: 'info', title: 'الحساب المربوط بالبيانات', text: 'حساب المدرب مربوط بملف مدرب، وحساب اللاعب بملف لاعب. الربط هو اللي بيحدد صلاحياته على البيانات.' })
      );
    }
  },
  {
    id: 'S69', path: '/settings/backup', title: 'النسخ الاحتياطي', section: 'settings', roles: ['admin'],
    async render() {
      const before = await repo.db().stats();
      const out = h('div', { class: 'stack' });
      const fileInput = h('input', { attrs: { type: 'file', accept: '.json,application/json', 'aria-label': 'ملف نسخة احتياطية' } });
      return page(
        section('تصدير', [
          h('div', { class: 'card' }, [
            h('p', { class: 'small', text: 'التصدير بيجيب كل الجداول في ملف JSON واحد: الحسابات والمدربين واللاعبين والمجموعات والحضور والتقييمات والحصص والملاحظات والتقارير والإعدادات وسجل التدقيق.' }),
            ui.kv({ rows: [['لاعبون', fmt.n(before.players || 0)], ['حضور', fmt.n(before.attendance || 0)], ['تقييمات', fmt.n(before.assessments || 0)], ['حصص', fmt.n(before.trainingSessions || 0)]] }),
            ui.btn({ label: 'تنزيل نسخة احتياطية', onClick: async () => {
              const data = await repo.exportAll();
              downloadText(`midmar-academy-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2));
              saveToast('اتنزلت النسخة');
            } })
          ])
        ]),
        section('استيراد', [
          h('div', { class: 'card' }, [
            ui.field({ label: 'ملف النسخة الاحتياطية', control: fileInput, hint: 'الاستيراد بيدمج السجلات (نفس المعرّف بيتحدّث). الاستبدال بيمسح الحالي — بحذر.' }),
            h('div', { class: 'btn-row' }, [
              ui.btn({ label: 'استيراد (دمج)', onClick: async () => {
                const f = fileInput.files[0]; if (!f) { ui.toast({ text: 'اختار ملف', kind: 'bad' }); return; }
                try {
                  const obj = JSON.parse(await readFileText(f));
                  const counts = await repo.importAll(obj, { mode: 'merge' });
                  const after = await repo.db().stats();
                  out.replaceChildren(ui.alert({ kind: 'ok', title: 'تم الاستيراد', text: Object.entries(counts).map(([k, v]) => `${k}: ${fmt.n(v)}`).join(' · ') }),
                    ui.kv({ rows: [['لاعبون قبل/بعد', `${fmt.n(before.players || 0)} ← ${fmt.n(after.players || 0)}`], ['حضور قبل/بعد', `${fmt.n(before.attendance || 0)} ← ${fmt.n(after.attendance || 0)}`], ['تقييمات قبل/بعد', `${fmt.n(before.assessments || 0)} ← ${fmt.n(after.assessments || 0)}`]] }));
                } catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
              } }),
              ui.btn({ label: 'استبدال كامل', variant: 'danger', onClick: async () => {
                const f = fileInput.files[0]; if (!f) { ui.toast({ text: 'اختار ملف', kind: 'bad' }); return; }
                const ok = await ui.confirmDialog({ title: 'استبدال كامل', text: 'هيتمسح كل البيانات الحالية وتتحل النسخة. متأكد؟', confirmLabel: 'استبدال', danger: true });
                if (!ok) return;
                try { const obj = JSON.parse(await readFileText(f)); const counts = await repo.importAll(obj, { mode: 'replace' }); ui.toast({ text: 'تم الاستبدال: ' + Object.keys(counts).length + ' جدول', kind: 'ok' }); location.reload(); }
                catch (e) { ui.toast({ text: e.message, kind: 'bad' }); }
              } })
            ])
          ])
        ]),
        out,
        section('منطقة الخطر', [
          h('div', { class: 'card' }, [
            ui.alert({ kind: 'bad', title: 'مسح كل البيانات', text: 'بيمسح كل الجداول من الجهاز. ما ينفعش ترجع إلا من نسخة احتياطية.' }),
            ui.btn({ label: 'مسح كل البيانات', variant: 'danger', onClick: async () => {
              const ok = await ui.confirmDialog({ title: 'مسح نهائي', text: 'كل البيانات هتتمسح من الجهاز. متأكد؟', confirmLabel: 'امسح', danger: true });
              if (!ok) return;
              await repo.db().wipe(); saveToast('اتمسحت'); location.replace('#/setup'); location.reload();
            } })
          ])
        ])
      );
    }
  },
  {
    id: 'S70', path: '/settings/permissions', title: 'الصلاحيات', section: 'settings', roles: ['admin'],
    async render() {
      const matrix = [
        ['عرض كل اللاعبين', '✓', 'لاعبوه فقط', 'ملفه فقط'],
        ['إضافة/تعديل لاعب', '✓', 'لاعبوه فقط', '—'],
        ['إنشاء مجموعات', '✓', '—', '—'],
        ['إسناد مجموعة لمدرب', '✓', '—', '—'],
        ['تسجيل حضور', '✓', 'مجموعاته فقط', '—'],
        ['تسجيل تقييم', '✓', 'لاعبوه فقط', '—'],
        ['إنشاء حسابات', '✓', '—', '—'],
        ['عرض التقارير', '✓', 'تقاريره', '—'],
        ['سجل التدقيق', '✓', '—', '—'],
        ['النسخ الاحتياطي', '✓', '—', '—'],
        ['تعديل بيانات مدرب تاني', '✓', '✗ ممنوع', '—']
      ];
      const user = repo.currentUser();
      const tests = [];
      const runTests = async () => {
        const results = [];
        // ١: قراءة كل اللاعبين
        try { const p = await repo.listPlayers(); results.push(['قراءة اللاعبين', 'نجح', `${p.length} لاعب`]); } catch (e) { results.push(['قراءة اللاعبين', 'فشل', e.message]); }
        // ٢: محاولة إنشاء حساب من غير صلاحية
        try { await repo.createUser({ username: 'x' + Date.now(), password: '123456', role: 'coach', name: 'اختبار' }); results.push(['إنشاء حساب', 'نجح', 'المستخدم الحالي مدير']); }
        catch (e) { results.push(['إنشاء حساب', e.code === 'PERMISSION' ? 'مرفوض (صح)' : 'خطأ', e.message]); }
        // ٣: محاولة قراءة سجل التدقيق
        try { const a = await repo.auditList({ limit: 1 }); results.push(['سجل التدقيق', 'نجح', `${a.length} سطر`]); }
        catch (e) { results.push(['سجل التدقيق', e.code === 'PERMISSION' ? 'مرفوض (صح)' : 'خطأ', e.message]); }
        host.replaceChildren(ui.table({ columns: [{ key: 'k', label: 'العملية' }, { key: 'r', label: 'النتيجة' }, { key: 'd', label: 'التفاصيل' }], rows: results.map(([k, r, d]) => ({ k, r, d })) }));
      };
      const host = h('div');
      return page(
        ui.alert({ kind: 'info', title: 'الصلاحيات في طبقة البيانات', text: 'الفحص متنفّذ في دوال البيانات نفسها. أي محاولة من الكونسول بتعدّي على نفس الفحص وترجع خطأ صلاحية.' }),
        ui.table({ columns: [{ key: 'cap', label: 'القدرة' }, { key: 'admin', label: 'مدير' }, { key: 'coach', label: 'مدرب' }, { key: 'player', label: 'لاعب' }], rows: matrix.map(([cap, a, c, p]) => ({ cap, admin: a, coach: c, player: p })) }),
        section(`اختبار فعلي بحسابك (${repo.ROLE_LABEL[user.role]})`, [ui.btn({ label: 'شغّل الاختبار', onClick: runTests }), host]),
        section('ملاحظة', [ui.alert({ kind: 'warn', text: 'اختبار منع المدرب من بيانات مدرب تاني بيتنفّذ في اختبارات النظام بحساب مدرب حقيقي — مش من شاشة المدير.' })])
      );
    }
  }
]);
