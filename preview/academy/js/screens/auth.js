/* شاشات الحساب: الدخول · التهيئة · إنشاء حساب · كلمة المرور · الجلسة — S01–S05 */
import { defineRoutes, navigate } from '../router.js';
import { h, fmt } from '../util.js';
import * as ui from '../ui.js';
import * as repo from '../data.js';
import { session } from '../auth.js';
import { buildForm, clearDirty } from '../forms.js';
import { ValidationError } from '../validate.js';
import { page, section } from './common.js';

export const authRoutes = defineRoutes([
  {
    id: 'S01', path: '/login', title: 'تسجيل الدخول', section: 'auth', roles: null, back: false,
    async render() {
      const ac = repo.currentAcademy();
      if (!ac) return page(ui.emptyState({ title: 'الأكاديمية مش متظبطة', text: 'قبل الدخول لازم يتعمل حساب الأكاديمية ومديرها.', action: ui.btn({ label: 'إعداد الأكاديمية', onClick: () => navigate('/setup') }) }));
      const f = buildForm({
        submitLabel: 'دخول',
        intro: h('div', { class: 'card' }, [h('h2', { text: ac.name }), h('p', { class: 'small muted', text: 'ادخل باسم المستخدم وكلمة المرور اللي اتعملوا ليك.' })]),
        fields: [
          { name: 'username', label: 'اسم المستخدم', required: true, placeholder: 'مثال: ahmed.coach' },
          { name: 'password', label: 'كلمة المرور', required: true, type: 'password' }
        ],
        onSubmit: async v => {
          const user = await repo.login(v.username, v.password);
          session.set(user.id);
          clearDirty();
          ui.toast({ text: `أهلًا ${user.name}`, kind: 'ok' });
          navigate(({ admin: '/dashboard', coach: '/dashboard/coach', player: '/dashboard/player' })[user.role] || '/dashboard', { replace: true });
        }
      });
      return page(f.form, ui.alert({ kind: 'info', title: 'البيانات على الجهاز', text: 'التطبيق شغّال من غير سيرفر: الحسابات والبيانات محفوظة محليًا على نفس الجهاز.' }));
    }
  },
  {
    id: 'S02', path: '/setup', title: 'إعداد الأكاديمية', section: 'auth', roles: null, back: false,
    async render() {
      if (repo.currentAcademy()) {
        return page(ui.alert({ kind: 'warn', title: 'الأكاديمية متظبطة بالفعل', text: 'مينفعش تعيد التهيئة من هنا. سجّل الدخول بحساب المدير.' }),
          ui.btn({ label: 'تسجيل الدخول', onClick: () => navigate('/login') }));
      }
      const f = buildForm({
        submitLabel: 'إنشاء الأكاديمية وحساب المدير',
        intro: h('div', { class: 'card' }, [h('h2', { text: 'أول تشغيل' }), h('p', { class: 'small muted', text: 'هيتعمل ملف الأكاديمية وحساب المدير الأول. كلمة المرور بتتخزن مشفّرة (PBKDF2) وما تتخزنش نص صريح.' })]),
        fields: [
          { name: 'academyName', label: 'اسم الأكاديمية', required: true, placeholder: 'مثال: أكاديمية مضمار' },
          { name: 'city', label: 'المدينة', placeholder: 'القاهرة' },
          { name: 'season', label: 'الموسم', placeholder: '2026' },
          { name: 'ageGroups', label: 'الفئات العمرية (بفاصلة)', value: '2015, 2016, 2017' },
          { name: 'adminName', label: 'اسم مدير الأكاديمية', required: true },
          { name: 'username', label: 'اسم المستخدم', required: true, placeholder: 'admin', hint: 'حروف إنجليزي وأرقام، 3–32 حرف' },
          { name: 'password', label: 'كلمة المرور', required: true, type: 'password', hint: '6 حروف على الأقل' },
          { name: 'password2', label: 'تأكيد كلمة المرور', required: true, type: 'password' }
        ],
        onSubmit: async v => {
          if (v.password !== v.password2) throw new ValidationError({ password2: 'كلمتا المرور مش متطابقتين' });
          await repo.createAcademy({ name: v.academyName, city: v.city, season: v.season, ageGroups: String(v.ageGroups || '').split(',').map(s => s.trim()).filter(Boolean) });
          const user = await repo.bootstrapAdmin({ name: v.adminName, username: v.username, password: v.password });
          session.set(user.id);
          clearDirty();
          ui.toast({ text: 'الأكاديمية اتظبطت — أهلًا بيك', kind: 'ok' });
          navigate('/dashboard', { replace: true });
        }
      });
      return page(f.form);
    }
  },
  {
    id: 'S03', path: '/accounts/new', title: 'إنشاء حساب', section: 'auth', roles: ['admin'],
    async render() {
      const [coaches, players, users] = await Promise.all([repo.listCoaches({ includeArchived: true }), repo.listPlayers({ includeArchived: true }), repo.listUsers()]);
      const linked = new Set(users.map(u => u.coachId || u.playerId).filter(Boolean));
      const freeCoaches = coaches.filter(c => !linked.has(c.id));
      const freePlayers = players.filter(p => !linked.has(p.id));
      const f = buildForm({
        submitLabel: 'إنشاء الحساب',
        intro: ui.alert({ kind: 'info', title: 'الصلاحيات بتتحدد بالدور', text: 'المدير: كل الأكاديمية · المدرب: لاعبيه ومجموعاته فقط · اللاعب: ملفه فقط. الصلاحيات متنفّذة في البيانات مش بإخفاء أزرار.' }),
        fields: [
          { name: 'role', label: 'الدور', type: 'select', required: true, value: 'coach', options: [{ value: 'coach', label: 'مدرب' }, { value: 'admin', label: 'مدير أكاديمية' }, { value: 'player', label: 'لاعب' }] },
          { name: 'name', label: 'الاسم الظاهر', required: true },
          { name: 'username', label: 'اسم المستخدم', required: true, placeholder: 'ahmed.coach' },
          { name: 'password', label: 'كلمة المرور', required: true, type: 'password' },
          { name: 'coachId', label: 'ربط بملف مدرب (للمدربين)', type: 'select', options: [{ value: '', label: '— بدون ربط —' }, ...freeCoaches.map(c => ({ value: c.id, label: c.name }))] },
          { name: 'playerId', label: 'ربط بملف لاعب (للاعبين)', type: 'select', options: [{ value: '', label: '— بدون ربط —' }, ...freePlayers.map(p => ({ value: p.id, label: `${p.name} · ${p.birthYear}` }))] }
        ],
        onSubmit: async v => {
          const u = await repo.createUser({ username: v.username, password: v.password, role: v.role, name: v.name, coachId: v.coachId || null, playerId: v.playerId || null });
          ui.toast({ text: `اتعمل حساب ${u.username}`, kind: 'ok' });
          navigate('/settings/users');
        }
      });
      return page(f.form);
    }
  },
  {
    id: 'S04', path: '/password', title: 'كلمة المرور', section: 'auth', roles: ['admin', 'coach', 'player'],
    async render({ query, user }) {
      const targetId = query.userId || user.id;
      const target = await repo.getUser(targetId);
      if (!target) return ui.emptyState({ title: 'الحساب مش موجود' });
      const isSelf = targetId === user.id;
      if (!isSelf && user.role !== 'admin') return ui.deniedState({ text: 'إعادة تعيين كلمة مرور حد تاني للمدير بس' });
      const f = buildForm({
        submitLabel: isSelf ? 'تغيير كلمة المرور' : 'إعادة تعيين كلمة المرور',
        intro: h('div', { class: 'card' }, [h('h3', { text: isSelf ? 'تغيير كلمة مرورك' : `إعادة تعيين كلمة مرور ${target.name}` }), h('p', { class: 'small muted', text: isSelf ? 'لازم تدخل كلمة المرور الحالية.' : 'الحساب هيتطلب تغيير كلمة المرور عند أول دخول.' })]),
        fields: [
          ...(isSelf ? [{ name: 'oldPassword', label: 'كلمة المرور الحالية', type: 'password', required: true }] : []),
          { name: 'newPassword', label: 'كلمة المرور الجديدة', type: 'password', required: true, hint: '6 حروف على الأقل' },
          { name: 'confirm', label: 'تأكيد كلمة المرور', type: 'password', required: true }
        ],
        onSubmit: async v => {
          if (v.newPassword !== v.confirm) throw new ValidationError({ confirm: 'كلمتا المرور مش متطابقتين' });
          if (isSelf) await repo.changeOwnPassword(v.oldPassword, v.newPassword);
          else await repo.resetPassword(targetId, v.newPassword);
          clearDirty();
          ui.toast({ text: 'اتغيّرت كلمة المرور', kind: 'ok' });
          navigate(isSelf ? '/account' : '/settings/users');
        }
      });
      return page(f.form);
    }
  },
  {
    id: 'S05', path: '/account', title: 'الحساب والمساعدة', section: 'auth', roles: ['admin', 'coach', 'player'],
    async render({ user }) {
      const ac = repo.currentAcademy();
      const dbStats = await repo.db().stats();
      const logout = async () => {
        const ok = await ui.confirmDialog({ title: 'تسجيل الخروج', text: 'البيانات محفوظة على الجهاز. تحب تخرج؟', confirmLabel: 'خروج' });
        if (!ok) return;
        session.clear(); repo.logout(); navigate('/login', { replace: true });
      };
      return page(
        h('div', { class: 'card' }, [h('div', { class: 'row-between' }, [h('div', {}, [h('h2', { text: user.name }), h('div', { class: 'small muted', text: `${repo.ROLE_LABEL[user.role]} · ${user.username}` })]), ui.avatar({ name: user.name, size: 'lg' })])]),
        section('الحساب', [
          ui.kv({ rows: [['الأكاديمية', ac ? ac.name : '—'], ['الموسم', ac ? ac.season : '—'], ['آخر دخول', user.lastLoginAt ? fmt.dateTime(user.lastLoginAt) : '—'], ['الحساب اتعمل', fmt.date(user.createdAt)]] }),
          h('div', { class: 'btn-row' }, [
            ui.btn({ label: 'تغيير كلمة المرور', variant: 'ghost', onClick: () => navigate('/password') }),
            ui.btn({ label: 'تسجيل الخروج', variant: 'danger', onClick: logout })
          ])
        ]),
        section('عن التطبيق', [
          h('div', { class: 'card' }, [
            h('p', { class: 'small', text: 'مِضمار — إدارة الأكاديمية. تطبيق يعمل على الجهاز بدون سيرفر: كل البيانات في قاعدة بيانات المتصفح (IndexedDB) على نفس الجهاز.' }),
            ui.kv({ rows: [['بصمة البناء', (window.MDM_BUILD && window.MDM_BUILD.build) ? ui.code({ text: window.MDM_BUILD.build }) : '—'], ['إصدار قاعدة البيانات', fmt.n(dbStats._schemaVersion)], ['لاعبون', fmt.n(dbStats.players || 0)], ['مجموعات', fmt.n(dbStats.groups || 0)], ['مدربون', fmt.n(dbStats.coaches || 0)], ['سجلات حضور', fmt.n(dbStats.attendance || 0)], ['تقييمات', fmt.n(dbStats.assessments || 0)], ['حصص', fmt.n(dbStats.trainingSessions || 0)], ['سجل تدقيق', fmt.n(dbStats.audit || 0)]] })
          ])
        ]),
        section('مساعدة سريعة', [
          h('div', { class: 'card' }, [h('ol', { class: 'small' }, [
            h('li', { text: 'المدربون: اعمل حساب مدرب.' }),
            h('li', { text: 'المجموعات: اعمل مجموعة وأسندها لمدرب.' }),
            h('li', { text: 'اللاعبون: ضيف اللاعبين وأسندهم لمجموعة.' }),
            h('li', { text: 'الحصص: افتح حصة من خطة 2015 وسجّل الحضور.' }),
            h('li', { text: 'التقييمات: سجّل نتائج القياس، وشوف تطور اللاعب في ملفه.' }),
            h('li', { text: 'الإعدادات ← النسخ الاحتياطي: نزّل نسخة من كل البيانات.' })
          ])])
        ])
      );
    }
  }
]);
