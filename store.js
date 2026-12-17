/* 数据层。三个适配器共用同一组异步接口:
   init() getStart() setStart(d) getEvents() addEvent(ev) exportAll() deleteAll() describe()
   事件:
     {type:'open', date, unit, mode, partial, ts}
     {type:'answer', date, unit, qkey, kind, choice, correct, text, ts}
     {type:'self_assess', date, unit, data, ts}
   local    : 浏览器 localStorage(真实使用,云端未接入时的默认)
   memory   : 预览用,不落盘
   supabase : 用 fetch 直接调 Supabase REST/Auth,不依赖 SDK。骨架,未连接真实项目,只在 tests/ 里用模拟 fetch 验证过请求形状。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Store = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function clone(x) { return JSON.parse(JSON.stringify(x)); }

  function createMemory(seed) {
    var st = seed ? clone(seed) : { start: null, events: [] };
    return {
      kind: 'memory',
      init: function () { return Promise.resolve({ needsLogin: false }); },
      getStart: function () { return Promise.resolve(st.start); },
      setStart: function (d) { st.start = d; return Promise.resolve(); },
      getEvents: function () { return Promise.resolve(clone(st.events)); },
      addEvent: function (ev) { st.events.push(clone(ev)); return Promise.resolve({ ok: true }); },
      exportAll: function () { return Promise.resolve(clone(st)); },
      deleteAll: function () { st = { start: null, events: [] }; return Promise.resolve(); },
      describe: function () { return { where: '预览模式:只在这个页面的内存里,不会保存。', cloud: false }; }
    };
  }

  function createLocal(storage, key) {
    key = key || 'habit.v1';
    function load() { try { return JSON.parse(storage.getItem(key)) || { start: null, events: [] }; } catch (e) { return { start: null, events: [] }; } }
    function save(o) { storage.setItem(key, JSON.stringify(o)); }
    return {
      kind: 'local',
      init: function () { return Promise.resolve({ needsLogin: false }); },
      getStart: function () { return Promise.resolve(load().start); },
      setStart: function (d) { var o = load(); o.start = d; save(o); return Promise.resolve(); },
      getEvents: function () { return Promise.resolve(load().events); },
      addEvent: function (ev) { var o = load(); o.events.push(ev); save(o); return Promise.resolve({ ok: true }); },
      exportAll: function () { return Promise.resolve(load()); },
      deleteAll: function () { storage.removeItem(key); return Promise.resolve(); },
      describe: function () { return { where: '只存在这台设备的这个浏览器里(localStorage)。换设备、清除网站数据或换浏览器都会看不到。', cloud: false }; }
    };
  }

  function jwtRole(k) {
    try { var p = k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(atob(p)).role; } catch (e) { return null; }
  }

  function createSupabase(cfg, fetchImpl, storage, nowFn) {
    var url = (cfg.supabaseUrl || '').replace(/\/+$/, ''), key = cfg.supabaseAnonKey || '';
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) throw new Error('supabaseUrl 格式不对(应为 https://<项目>.supabase.co)');
    if (!key) throw new Error('缺少 supabaseAnonKey');
    if (/^sb_secret_/.test(key) || jwtRole(key) === 'service_role' || /service_role/i.test(key)) throw new Error('拒绝使用 service_role / secret key。页面里只能放 anon(publishable)key。');
    var SK = 'habit.sb.session', PK = 'habit.sb.pending';
    var now = nowFn || function () { return Date.now(); };
    function sess() { try { return JSON.parse(storage.getItem(SK)); } catch (e) { return null; } }
    function setSess(s) { if (s) storage.setItem(SK, JSON.stringify(s)); else storage.removeItem(SK); }
    function pend() { try { return JSON.parse(storage.getItem(PK)) || []; } catch (e) { return []; } }
    function setPend(a) { storage.setItem(PK, JSON.stringify(a)); }

    function authCall(grant, body) {
      return fetchImpl(url + '/auth/v1/token?grant_type=' + grant, { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.msg || ('登录失败 ' + r.status)); return j; }); })
        .then(function (j) { var s = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: now() + (j.expires_in || 3600) * 1000, email: j.user && j.user.email }; setSess(s); return s; });
    }
    function token() {
      var s = sess(); if (!s) return Promise.reject(new Error('NOT_SIGNED_IN'));
      if (s.expires_at - now() > 60000) return Promise.resolve(s.access_token);
      return authCall('refresh_token', { refresh_token: s.refresh_token }).then(function (n) { return n.access_token; });
    }
    function rest(path, opts) {
      opts = opts || {};
      return token().then(function (t) {
        var h = { apikey: key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' };
        Object.keys(opts.headers || {}).forEach(function (k) { h[k] = opts.headers[k]; });
        return fetchImpl(url + '/rest/v1/' + path, { method: opts.method || 'GET', headers: h, body: opts.body ? JSON.stringify(opts.body) : undefined });
      }).then(function (r) {
        if (!r.ok) return r.text().then(function (t) { throw new Error('云端 ' + r.status + ' ' + t.slice(0, 120)); });
        return r.status === 204 ? null : r.text().then(function (t) { return t ? JSON.parse(t) : null; });
      });
    }
    var UP = { 'Prefer': 'resolution=merge-duplicates,return=minimal' };
    function send(ev) {
      if (ev.type === 'open') return rest('daily_records?on_conflict=user_id,date,unit', { method: 'POST', headers: UP, body: { date: ev.date, unit: ev.unit, mode: ev.mode || 'normal', partial: !!ev.partial } });
      if (ev.type === 'answer') return rest('answers?on_conflict=user_id,date,qkey', { method: 'POST', headers: UP, body: { date: ev.date, unit: ev.unit, qkey: ev.qkey, kind: ev.kind || 'recall', choice: ev.choice, correct: ev.correct, text: ev.text || null } });
      if (ev.type === 'self_assess') return rest('daily_records?on_conflict=user_id,date,unit', { method: 'POST', headers: UP, body: { date: ev.date, unit: ev.unit, extra: ev.data } });
      return Promise.resolve();
    }
    function flush() {
      var q = pend(); if (!q.length) return Promise.resolve(0);
      var chain = Promise.resolve(), left = q.slice();
      q.forEach(function (ev) { chain = chain.then(function () { return send(ev).then(function () { left.shift(); setPend(left); }); }); });
      return chain.then(function () { return 0; }, function () { return left.length; });
    }
    function rows(t, q) { return rest(t + '?' + q); }
    return {
      kind: 'supabase',
      init: function () { if (!sess()) return Promise.resolve({ needsLogin: true }); return token().then(function () { return flush(); }).then(function () { return { needsLogin: false }; }, function () { return { needsLogin: true }; }); },
      login: function (email, pw) { return authCall('password', { email: email, password: pw }); },
      logout: function () { setSess(null); return Promise.resolve(); },
      email: function () { var s = sess(); return s && s.email; },
      pendingCount: function () { return pend().length; },
      retry: flush,
      getStart: function () { return rows('profiles', 'select=start_date').then(function (r) { return r && r[0] ? r[0].start_date : null; }); },
      setStart: function (d) { return rest('profiles?on_conflict=user_id', { method: 'POST', headers: UP, body: { start_date: d } }); },
      getEvents: function () {
        return Promise.all([rows('daily_records', 'select=date,unit,mode,partial,extra&order=date'), rows('answers', 'select=date,unit,qkey,kind,choice,correct,text,created_at&order=date')]).then(function (x) {
          var ev = [];
          (x[0] || []).forEach(function (r) {
            ev.push({ type: 'open', date: r.date, unit: r.unit, mode: r.mode, partial: r.partial });
            if (r.extra) ev.push({ type: 'self_assess', date: r.date, unit: r.unit, data: r.extra });
          });
          (x[1] || []).forEach(function (r) { ev.push({ type: 'answer', date: r.date, unit: r.unit, qkey: r.qkey, kind: r.kind, choice: r.choice, correct: r.correct, text: r.text, ts: r.created_at }); });
          return ev.concat(pend());
        });
      },
      addEvent: function (ev) {
        return send(ev).then(function () { return { ok: true }; }, function (e) { var q = pend(); q.push(ev); setPend(q); return { ok: false, error: String(e && e.message || e) }; });
      },
      exportAll: function () {
        return Promise.all([rows('profiles', 'select=*'), rows('daily_records', 'select=*&order=date'), rows('answers', 'select=*&order=date')]).then(function (x) { return { profiles: x[0], daily_records: x[1], answers: x[2], exported_at: new Date(now()).toISOString() }; });
      },
      deleteAll: function () {
        return rest('answers?date=gte.1900-01-01', { method: 'DELETE' }).then(function () { return rest('daily_records?date=gte.1900-01-01', { method: 'DELETE' }); })
          .then(function () { return rest('profiles?user_id=not.is.null', { method: 'DELETE' }); }).then(function () { setPend([]); });
      },
      describe: function () { return { where: '存在你自己的 Supabase 项目(云端数据库)里,多台设备同步。', cloud: true }; }
    };
  }
  return { createMemory: createMemory, createLocal: createLocal, createSupabase: createSupabase };
});
