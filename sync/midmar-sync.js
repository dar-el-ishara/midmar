// midmar-sync.js — Supabase sync layer for MIDMAR (branch feat/supabase-sync)
// Status: reference implementation, NOT yet wired into the app build and NOT yet run inside the Android WebView.
// It has been exercised in Node against the live project (see tests/module-test.js).
// Design rules it follows:
//   1. localStorage stays the source of truth. Every network call is wrapped; nothing here throws into the app.
//   2. Values are stored verbatim as raw strings (a JSON string in the DB). Unknown keys are never interpreted, converted or dropped.
//   3. No row is ever deleted from the server by the client. Removal is a tombstone (deleted = true) so an old device cannot resurrect data.
//   4. Everything is behind a flag that defaults to off, and the server flag can turn it off remotely without a new build.
//
// Wire-up (see docs/integration.md):
//   window.MDM_SYNC_CONFIG = { url: 'https://<project>.supabase.co', key: '<publishable key>', enabled: false };
//   <script src="js/midmar-sync.js"></script>
(function () {
  'use strict';

  var CFG = window.MDM_SYNC_CONFIG || {};
  var BASE = (CFG.url || '').replace(/\/+$/, '');
  var API_KEY = CFG.key || '';

  var K_AUTH = 'mdm_auth';          // device-local: session tokens
  var K_OWNER = 'mdm_owner';        // device-local: auth uid that owns the local data
  var K_META = 'mdm_sync_meta';     // device-local: per-key baseline + last pull
  var K_DEVICE = 'mdm_device_id';   // device-local: server device row id
  var K_ENABLED = 'mdm_sync_on';    // device-local mirror of the server flag

  // Never synced: device preferences, navigation state, in-progress UI state, and this module's own keys.
  var LOCAL_ONLY = {
    'theme': 1, 'lang': 1, 'homeV': 1, 'ha3d': 1,
    'welcomed': 1, 'intro1': 1, 'fpt_intro': 1, 'fcp_intro': 1, 'bml_intro': 1, 'sirl_intro_seen': 1,
    'mdm_lastDrill': 1, 'mdm_lastSec': 1, 'mdm_last_band': 1,
    'mdm_plan_demo_off': 1, 'mdm_sbPick': 1, 'mdm_sbPickQ': 1, 'mdm_sbPickScope': 1, 'mdm_sbNewAsk': 1,
    'mdm_auth': 1, 'mdm_owner': 1, 'mdm_sync_meta': 1, 'mdm_device_id': 1, 'mdm_sync_on': 1
  };

  // Keys that hold user work but carry no mdm_ prefix. They are synced as "ext:<key>".
  var EXT_SYNC = { 'fcp_db': 1, 'scpro_db': 1, 'tu_last': 1, 'fcp_merged': 1 };
  var EXT_PREFIX = ['bio_', 'lq_', 'sirl_', 'coach-'];

  var PLAYERS_KEY = 'ext:players';  // whole player set, one row, via the app's own dumpAll/restoreAll
  var playersAdapter = null;
  var deviceId = null;

  function enabled() {
    try { return localStorage.getItem(K_ENABLED) === '1'; } catch (e) { return false; }
  }
  function setEnabled(on) {
    try { localStorage.setItem(K_ENABLED, on ? '1' : '0'); } catch (e) {}
  }

  function eligible(key) {
    if (!key || LOCAL_ONLY[key]) return false;
    if (key === PLAYERS_KEY) return false;          // handled separately, never through localStorage
    if (key.indexOf('mdm_') === 0) return true;
    if (EXT_SYNC[key]) return true;
    for (var i = 0; i < EXT_PREFIX.length; i++) {
      if (key.indexOf(EXT_PREFIX[i]) === 0) return true;
    }
    return false;
  }

  function mapKey(key) { return key.indexOf('mdm_') === 0 ? key : 'ext:' + key; }
  function unmapKey(k) { return k.indexOf('ext:') === 0 ? k.slice(4) : k; }

  function hash(s) {
    var h = 2166136261, i;
    s = String(s);
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
    return h.toString(16);
  }

  function meta() {
    try { return JSON.parse(localStorage.getItem(K_META) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveMeta(m) { try { localStorage.setItem(K_META, JSON.stringify(m)); } catch (e) {} }

  function session() {
    try { return JSON.parse(localStorage.getItem(K_AUTH) || 'null'); } catch (e) { return null; }
  }
  function saveSession(s) {
    try { if (s) localStorage.setItem(K_AUTH, JSON.stringify(s)); else localStorage.removeItem(K_AUTH); } catch (e) {}
  }
  function uid() { var s = session(); return s && s.user && s.user.id ? s.user.id : null; }

  function api(path, opts, retry) {
    opts = opts || {};
    var s = session();
    var headers = { apikey: API_KEY, 'Content-Type': 'application/json' };
    if (opts.auth !== false) {
      if (!s || !s.access_token) return Promise.reject(new Error('not_signed_in'));
      headers.Authorization = 'Bearer ' + s.access_token;
    }
    if (opts.headers) { for (var h in opts.headers) { headers[h] = opts.headers[h]; } }
    return fetch(BASE + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body === undefined ? undefined : opts.body
    }).then(function (r) {
      if (r.status === 401 && opts.auth !== false && retry !== false) {
        return refresh().then(function () { return api(path, opts, false); });
      }
      return r.text().then(function (t) {
        var body = null;
        try { body = t ? JSON.parse(t) : null; } catch (e) { body = t; }
        if (!r.ok) {
          var err = new Error('http_' + r.status);
          err.status = r.status;
          err.body = body;
          throw err;
        }
        return body;
      });
    });
  }

  // ---- auth ----

  function storeAuth(j) {
    if (!j || !j.access_token) return null;
    var s = {
      access_token: j.access_token,
      refresh_token: j.refresh_token,
      expires_at: Date.now() + ((j.expires_in || 3600) * 1000) - 60000,
      user: j.user || null
    };
    saveSession(s);
    return s;
  }

  function signIn(email, password) {
    return api('/auth/v1/token?grant_type=password', {
      method: 'POST', auth: false,
      body: JSON.stringify({ email: email, password: password })
    }).then(storeAuth);
  }

  var AUTH_ERRORS = {
    invalid_credentials: 'الإيميل أو الباسورد غلط',
    email_not_confirmed: 'لازم تفعّل إيميلك الأول من اللينك اللي بعتناه، وبعدها سجّل دخول',
    otp_expired: 'الكود غلط أو انتهت صلاحيته، اطلب كود جديد',
    user_already_exists: 'الإيميل ده متسجل قبل كده، جرّب تسجيل الدخول',
    email_exists: 'الإيميل ده متسجل قبل كده، جرّب تسجيل الدخول',
    weak_password: 'الباسورد ضعيف، خليه ٨ حروف على الأقل',
    email_address_invalid: 'الإيميل ده مش صحيح',
    same_password: 'الباسورد الجديد لازم يختلف عن القديم',
    signup_disabled: 'التسجيل مقفول دلوقتي',
    over_email_send_rate_limit: 'بعتنالك إيميلات كتير في وقت قصير، استنى ساعة وجرّب تاني',
    over_request_rate_limit: 'طلبات كتير في وقت قصير، استنى شوية وجرّب تاني',
    validation_failed: 'البيانات مش مكتملة',
    session_not_found: 'الجلسة انتهت، سجّل دخول تاني',
    user_not_found: 'مفيش حساب بالإيميل ده'
  };

  function errorText(e) {
    if (!e) { return 'حصلت مشكلة، جرّب تاني'; }
    if (e.status === 429) { return AUTH_ERRORS.over_email_send_rate_limit; }
    var code = null, msg = '';
    if (e.body && typeof e.body === 'object') {
      code = e.body.error_code || e.body.code || null;
      msg = e.body.msg || e.body.message || e.body.error_description || '';
    } else if (typeof e.body === 'string') {
      msg = e.body;
    }
    if (code && AUTH_ERRORS[code]) { return AUTH_ERRORS[code]; }
    if (/is invalid/i.test(msg) && /email/i.test(msg)) { return AUTH_ERRORS.email_address_invalid; }
    if (/already registered|already exists|already been registered/i.test(msg)) { return AUTH_ERRORS.user_already_exists; }
    if (/email not confirmed/i.test(msg)) { return AUTH_ERRORS.email_not_confirmed; }
    if (/invalid login credentials/i.test(msg)) { return AUTH_ERRORS.invalid_credentials; }
    if (/token has expired|invalid token/i.test(msg)) { return AUTH_ERRORS.otp_expired; }
    if (/password.*(weak|short)|weak password/i.test(msg)) { return AUTH_ERRORS.weak_password; }
    if (e.message === 'not_signed_in') { return 'سجّل دخول الأول'; }
    return 'حصلت مشكلة، جرّب تاني';
  }

  function signUp(email, password) {
    // Two possible outcomes depending on the project's email-confirmation setting:
    //   autoconfirm on  -> a session comes back, the user is signed in immediately
    //   autoconfirm off -> no session; the user must open the emailed link, then sign in
    return api('/auth/v1/signup', {
      method: 'POST', auth: false,
      body: JSON.stringify({ email: email, password: password })
    }).then(function (j) {
      var s = storeAuth(j);
      return { needsConfirm: !s, email: email, signedIn: !!s };
    });
  }

  function resendConfirm(email) {
    return api('/auth/v1/resend', {
      method: 'POST', auth: false,
      body: JSON.stringify({ type: 'signup', email: email })
    });
  }

  function requestRecovery(email) {
    // The default template sends a link, not a code. The user resets in the browser,
    // then signs in here with the new password.
    return api('/auth/v1/recover', {
      method: 'POST', auth: false,
      body: JSON.stringify({ email: email })
    });
  }

  function verifyCode(email, token) {
    return api('/auth/v1/verify', {
      method: 'POST', auth: false,
      body: JSON.stringify({ type: 'signup', email: email, token: token })
    }).then(storeAuth);
  }

  function refresh() {
    var s = session();
    if (!s || !s.refresh_token) return Promise.reject(new Error('no_refresh_token'));
    return api('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', auth: false,
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function (j) {
      var fresh = storeAuth(j);
      if (fresh && s.user) { fresh.user = s.user; saveSession(fresh); }
      return fresh;
    });
  }

  function signOut() { saveSession(null); }

  // ---- ownership ----

  function claimLocalData() {
    // 'mine' | 'unclaimed' | 'other'. Never uploads when the local data belongs to another account.
    var owner = null;
    try { owner = localStorage.getItem(K_OWNER); } catch (e) {}
    if (!owner) return 'unclaimed';
    return owner === uid() ? 'mine' : 'other';
  }
  function markOwner() { try { localStorage.setItem(K_OWNER, uid() || ''); } catch (e) {} }

  // ---- device ----

  function ensureDevice() {
    var id = null;
    try { id = localStorage.getItem(K_DEVICE); } catch (e) {}
    if (id) { deviceId = id; return Promise.resolve(id); }
    return api('/rest/v1/devices', {
      method: 'POST',
      headers: { Prefer: 'return=representation' },
      body: JSON.stringify([{ user_id: uid(), label: 'android', platform: 'android', app_version: (window.MDM_VERSION || '') }])
    }).then(function (rows) {
      var got = rows && rows[0] && rows[0].id;
      if (got) { try { localStorage.setItem(K_DEVICE, got); } catch (e) {} }
      deviceId = got || null;
      return deviceId;
    }).catch(function () { return null; });
  }

  // ---- sync ----

  function collect() {
    var out = [], m = meta(), i, k, v, base;
    try {
      for (i = 0; i < localStorage.length; i++) {
        k = localStorage.key(i);
        if (!eligible(k)) { continue; }
        v = localStorage.getItem(k);
        if (v === null) { continue; }
        base = (m.base || {})[mapKey(k)];
        out.push({ local: k, key: mapKey(k), value: v, changed: !base || base.h !== hash(v) });
      }
    } catch (e) {}
    return out;
  }

  function playersRow() {
    if (!playersAdapter || !playersAdapter.dump) { return Promise.resolve(null); }
    return Promise.resolve(playersAdapter.dump()).then(function (arr) {
      var value = JSON.stringify(arr || []);
      var m = meta();
      var base = (m.base || {})[PLAYERS_KEY];
      // A device that has never synced and holds no players has nothing to contribute:
      // it must not push an empty list over the account's players.
      if (!base && !m.lastPush && value === '[]') { return null; }
      return { local: PLAYERS_KEY, key: PLAYERS_KEY, value: value, changed: !base || base.h !== hash(value) };
    }).catch(function () { return null; });
  }

  function fetchServerRows(keys) {
    // The key list goes in the URL, so it has to be batched: a few hundred keys in one
    // filter overflows the request line and the whole push fails.
    var CHUNK = 80, out = [], i = 0;
    function step() {
      if (i >= keys.length) { return Promise.resolve(out); }
      var slice = keys.slice(i, i + CHUNK);
      i += CHUNK;
      var filter = 'in.(' + slice.map(function (k) { return '"' + k.replace(/"/g, '') + '"'; }).join(',') + ')';
      return api('/rest/v1/user_state?select=key,value,updated_at,deleted&key=' + encodeURIComponent(filter))
        .then(function (rows) { out = out.concat(rows || []); return step(); });
    }
    return step();
  }

  function mergePlayers(serverRaw, localRaw) {
    // Union by id, local wins on the same id. Players added on another device are kept,
    // so two devices working offline can never delete each other's players.
    var srvArr = [], locArr = [], byId = {}, order = [];
    try { srvArr = JSON.parse(serverRaw || '[]') || []; } catch (e) { srvArr = []; }
    try { locArr = JSON.parse(localRaw || '[]') || []; } catch (e) { locArr = []; }
    srvArr.forEach(function (p) { if (p && p.id != null) { if (!byId[p.id]) { order.push(p.id); } byId[p.id] = p; } });
    locArr.forEach(function (p) { if (p && p.id != null) { if (!byId[p.id]) { order.push(p.id); } byId[p.id] = p; } });
    return JSON.stringify(order.map(function (id) { return byId[id]; }));
  }

  function push() {
    return playersRow().then(function (pRow) {
      var items = collect().filter(function (x) { return x.changed; });
      if (pRow && pRow.changed) { items.push(pRow); }
      if (!items.length) { return { pushed: 0, conflicts: 0 }; }
      var keys = items.map(function (x) { return x.key; });
      return fetchServerRows(keys)
        .then(function (serverRows) {
          var m = meta(), byKey = {}, conflicts = [], mergedPlayers = null;
          (serverRows || []).forEach(function (r) { byKey[r.key] = r; });
          items.forEach(function (it) {
            if (it.key === PLAYERS_KEY) {
              var srvP = byKey[PLAYERS_KEY];
              if (srvP && typeof srvP.value === 'string') {
                var merged = mergePlayers(srvP.value, it.value);
                if (merged !== it.value) { it.value = merged; mergedPlayers = merged; }
              }
            }
          });
          var toPush = [];
          items.forEach(function (it) {
            var srv = byKey[it.key];
            var base = (m.base || {})[it.key];
            if (srv && base && srv.updated_at !== base.updated_at) {
              conflicts.push({ key: it.key, lost_value: srv.value });
            }
            toPush.push({
              user_id: uid(),
              key: it.key,
              value: it.value,
              deleted: false,
              client_ts: new Date().toISOString(),
              updated_by_device: deviceId || null
            });
          });
          var logRows = conflicts.map(function (c) {
            return { user_id: uid(), device_id: deviceId || null, key: c.key, op: 'conflict', lost_value: c.lost_value, note: 'client push won; previous server value kept here' };
          });
          var logP = logRows.length
            ? api('/rest/v1/sync_log', { method: 'POST', body: JSON.stringify(logRows) }).catch(function () {})
            : Promise.resolve();
          return logP.then(function () {
            return api('/rest/v1/user_state', {
              method: 'POST',
              headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
              body: JSON.stringify(toPush)
            });
          }).then(function (rows) {
            var mm = meta();
            mm.base = mm.base || {};
            (rows || []).forEach(function (r) { mm.base[r.key] = { h: hash(String(r.value)), updated_at: r.updated_at }; });
            mm.lastPush = new Date().toISOString();
            saveMeta(mm);
            if (mergedPlayers && playersAdapter && playersAdapter.restore) {
              try { playersAdapter.restore(JSON.parse(mergedPlayers)); } catch (e) {}
            }
            return { pushed: (rows || []).length, conflicts: conflicts.length, playersMerged: !!mergedPlayers };
          });
        });
    });
  }

  function pull() {
    var m = meta();
    var since = m.lastPull || '1970-01-01T00:00:00Z';
    return api('/rest/v1/user_state?select=key,value,updated_at,deleted&updated_at=gt.' + encodeURIComponent(since) + '&order=updated_at.asc')
      .then(function (rows) {
        var mm = meta(), applied = 0, kept = 0, i, r, localKey, localVal, base, pending = [];
        mm.base = mm.base || {};
        for (i = 0; i < (rows || []).length; i++) {
          r = rows[i];
          if (r.key === PLAYERS_KEY) { pending.push(r); continue; }
          localKey = unmapKey(r.key);
          if (!eligible(localKey)) { continue; }
          localVal = null;
          try { localVal = localStorage.getItem(localKey); } catch (e) {}
          base = mm.base[r.key];
          if (localVal !== null && (!base || base.h !== hash(localVal))) { kept++; continue; }
          if (r.deleted) {
            try { localStorage.removeItem(localKey); } catch (e) {}
          } else if (typeof r.value === 'string') {
            try { localStorage.setItem(localKey, r.value); } catch (e) {}
            applied++;
          }
          mm.base[r.key] = { h: typeof r.value === 'string' ? hash(r.value) : null, updated_at: r.updated_at };
        }
        if ((rows || []).length) { mm.lastPull = rows[rows.length - 1].updated_at; }
        mm.lastPullAt = new Date().toISOString();
        saveMeta(mm);
        return pending.reduce(function (chain, row) {
          return chain.then(function () { return applyPlayers(row); });
        }, Promise.resolve()).then(function () {
          return { pulled: (rows || []).length, applied: applied, keptLocal: kept };
        });
      });
  }

  function applyPlayers(row) {
    if (!playersAdapter || !playersAdapter.restore || typeof row.value !== 'string') { return Promise.resolve(); }
    return playersRow().then(function (local) {
      var mm = meta();
      mm.base = mm.base || {};
      var base = mm.base[PLAYERS_KEY];
      var localVal = local ? local.value : '[]';
      var localEmpty = (localVal === '[]' || localVal === '' || localVal === 'null');
      var dirty = !localEmpty && (!base || base.h !== hash(localVal));
      if (dirty) { return; }   // local wins; the next push carries it up and logs the conflict
      if (localVal === row.value) {
        mm.base[PLAYERS_KEY] = { h: hash(row.value), updated_at: row.updated_at };
        saveMeta(mm);
        return;
      }
      return Promise.resolve(playersAdapter.restore(JSON.parse(row.value))).then(function () {
        var m2 = meta();
        m2.base = m2.base || {};
        m2.base[PLAYERS_KEY] = { h: hash(row.value), updated_at: row.updated_at };
        saveMeta(m2);
      });
    }).catch(function () {});
  }

  function syncNow() {
    if (!enabled() || !uid()) { return Promise.resolve({ skipped: true }); }
    return ensureDevice().then(function () {
      var m = meta();
      var firstSync = !m.base || !m.lastPull;
      // A device that has never synced must pull before it pushes. Otherwise an empty
      // second device would overwrite the account with its own empty state.
      if (firstSync) {
        return pull().then(function (q) {
          return push().then(function (p) { return { firstSync: true, pull: q, push: p }; });
        });
      }
      return push().then(function (p) {
        return pull().then(function (q) { return { push: p, pull: q }; });
      });
    }).catch(function (e) {
      // Offline or server problem: the app keeps running on local data.
      return { error: (e && e.message) ? e.message : 'sync_failed' };
    });
  }

  // ---- local wipe ----

  function tombstoneAll() {
    // Call before a local wipe so other devices learn about the removal instead of re-uploading it.
    if (!enabled() || !uid()) { return Promise.resolve({ skipped: true }); }
    var items = collect();
    if (!items.length) { return Promise.resolve({ tombstoned: 0 }); }
    var rows = items.map(function (it) {
      return { user_id: uid(), key: it.key, value: '""', deleted: true, client_ts: new Date().toISOString() };
    });
    return api('/rest/v1/user_state', {
      method: 'POST',
      headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(rows)
    }).then(function (r) { return { tombstoned: (r || []).length }; }).catch(function () { return { tombstoned: 0 }; });
  }

  // ---- health check (no account needed) ----

  function ping() {
    var t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    function nowMs() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
    if (!BASE || !API_KEY) { return Promise.resolve({ ok: false, error: 'missing_config' }); }
    return api('/rest/v1/app_config?select=key,value', { auth: false }).then(function (rows) {
      var flag = null;
      (rows || []).forEach(function (r) {
        if (r.key === 'sync_enabled') { flag = (r.value === true || r.value === 'true'); }
        if (r.key === 'min_app_version') { /* read only */ }
      });
      return { ok: true, ms: Math.max(1, Math.round(nowMs() - t0)), flag: flag, rows: (rows || []).length };
    }).catch(function (e) {
      return { ok: false, error: (e && e.message) ? e.message : 'failed' };
    });
  }

  // ---- init ----

  function init() {
    if (!BASE || !API_KEY) { return Promise.resolve({ error: 'missing_config' }); }
    return api('/rest/v1/app_config?select=key,value', { auth: false })
      .then(function (rows) {
        var flag = null;
        (rows || []).forEach(function (r) {
          if (r.key === 'sync_enabled') { flag = (r.value === true || r.value === 'true'); }
        });
        if (flag === null) { flag = !!CFG.enabled; }
        setEnabled(flag);
        return { enabled: enabled(), owner: claimLocalData(), source: 'server' };
      })
      .catch(function () {
        setEnabled(!!CFG.enabled);
        return { enabled: enabled(), owner: claimLocalData(), offline: true, source: 'config' };
      });
  }

  window.MIDMAR_SYNC = {
    init: init,
    signIn: signIn,
    signUp: signUp,
    verifyCode: verifyCode,
    resendConfirm: resendConfirm,
    requestRecovery: requestRecovery,
    errorText: errorText,
    signOut: signOut,
    currentUser: function () { var s = session(); return (s && s.user) ? { id: s.user.id, email: s.user.email } : null; },
    claimLocalData: claimLocalData,
    markOwner: markOwner,
    setPlayersAdapter: function (a) { playersAdapter = a || null; },
    syncNow: syncNow,
    ping: ping,
    push: push,
    pull: pull,
    tombstoneAll: tombstoneAll,
    setEnabled: setEnabled,
    isEnabled: enabled,
    status: function () {
      var m = meta();
      return {
        enabled: enabled(), signedIn: !!uid(), owner: claimLocalData(),
        lastPush: m.lastPush || null, lastPull: m.lastPullAt || null,
        baseKeys: m.base ? Object.keys(m.base).length : 0,
        players: !!playersAdapter
      };
    }
  };
})();
