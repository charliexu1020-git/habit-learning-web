/* 纯逻辑:断更规则、今天显示哪个单元、活跃天数。浏览器和 node 通用,不碰 DOM、不联网。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Logic = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var DAY = 86400000;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function parse(d) { var p = d.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }
  function fmt(ms) { var d = new Date(ms); return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
  function diff(a, b) { return Math.round((parse(b) - parse(a)) / DAY); }
  function addDays(d, n) { return fmt(parse(d) + n * DAY); }
  function weekday(d) { return new Date(parse(d)).getUTCDay(); } // 0=周日
  function weekStart(d) { return addDays(d, -((weekday(d) + 6) % 7)); } // 周一为一周开始
  function localToday(now) { now = now || new Date(); return now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()); }

  var ACTIVE = { open: 1, answer: 1 };

  function activeDates(events, before) {
    var s = {};
    events.forEach(function (e) { if (ACTIVE[e.type] && (!before || e.date < before)) s[e.date] = 1; });
    return Object.keys(s).sort();
  }

  /* 断更天数:距上一个有打开或作答的日子,中间空了几天。只用今天之前的记录,所以一天之内模式不会变。 */
  function missedDays(events, today, start) {
    var act = activeDates(events, today);
    if (act.length) return Math.max(0, diff(act[act.length - 1], today) - 1);
    return start ? Math.max(0, diff(start, today)) : 0;
  }

  /* 模式: normal / short(断1天) / one_question(断3天) / restart(断7天) */
  function modeFor(missed) {
    if (missed >= 7) return 'restart';
    if (missed >= 3) return 'one_question';
    if (missed >= 1) return 'short';
    return 'normal';
  }

  function isInviteDay(today) { return weekday(today) === 1 || Number(today.slice(8, 10)) === 1; }

  function openedUnits(events) {
    var s = {};
    // 只答 1 题(partial)不算「看过这个单元」,内容之后还会再给
    events.forEach(function (e) { if (e.type === 'open' && e.unit && !e.partial) s[e.unit] = 1; });
    return s;
  }

  /* 今天显示哪个单元。
     - 今天已经打开过某单元:一整天都显示它(稳定)。
     - 否则取第一个没打开过的单元,但不超过日历天数(不能提前学明天的)。
     - 落后不追赶:漏了几天,就从没看过的那个继续,不一次补多个。 */
  function todayUnit(events, today, start, total) {
    total = total || 14;
    var cal = diff(start, today) + 1;
    if (cal < 1) return { state: 'notyet', cal: cal };
    var opened = events.filter(function (e) { return e.type === 'open' && e.date === today && e.unit; });
    if (opened.length) return { state: 'unit', unit: opened[opened.length - 1].unit, cal: cal };
    var done = openedUnits(events), cap = Math.min(cal, total), n;
    for (n = 1; n <= cap; n++) if (!done[n]) return { state: 'unit', unit: n, cal: cal };
    return { state: cap >= total ? 'finished' : 'caughtup', cal: cal };
  }

  function weekCount(events, anyDateInWeek) {
    var ws = weekStart(anyDateInWeek), we = addDays(ws, 6);
    return activeDates(events).filter(function (d) { return d >= ws && d <= we; }).length;
  }

  /* 从开始日算起的第 k 个 7 天窗口(k=1,2)里,有几天活跃 */
  function windowCount(events, start, k) {
    var a = addDays(start, 7 * (k - 1)), b = addDays(start, 7 * k - 1);
    return activeDates(events).filter(function (d) { return d >= a && d <= b; }).length;
  }

  /* ---- 学习统计:全部从 events 现算,不伪造 ----
     units: 单元元数据 [{day, topic, review, qkeys:[...]}];events: store 里的事件。
     口径:
       - 学过的天数 = 完整打开过(非 partial)的不同单元数;
       - 答题 = 每个 (date,qkey) 取最后一条 answer;选了选项算「已答」,没选且没文字算「跳过」,只写字算「只写了想法」;
       - 正确率 = 选了选项的题里 correct===true 的比例;只在有选项作答时给出(否则 null);
       - 笔记 = 有文字的答案数;
       - 按主题分布 = 已学单元按 topic(S/A)计数;回顾日 topic 为空,单独算。 */
  function learningStats(events, units, start, today, total) {
    total = total || 14;
    var opened = openedUnits(events), byUnit = {}, last = {};
    units.forEach(function (u) { byUnit[u.day] = u; });
    events.forEach(function (e) { if (e.type === 'answer' && e.qkey) last[e.date + '|' + e.qkey] = e; });
    var ans = Object.keys(last).map(function (k) { return last[k]; });
    var chosen = ans.filter(function (a) { return a.choice != null; });
    var correct = chosen.filter(function (a) { return a.correct === true; }).length;
    var skipped = ans.filter(function (a) { return a.choice == null && !(a.text && String(a.text).trim()); }).length;
    var notes = ans.filter(function (a) { return a.text && String(a.text).trim(); }).length;
    var topics = { S: 0, A: 0, review: 0 };
    Object.keys(opened).forEach(function (n) { var u = byUnit[n]; if (!u) return; if (u.review) topics.review++; else if (u.topic === 'S') topics.S++; else if (u.topic === 'A') topics.A++; });
    var topicTotals = { S: 0, A: 0, review: 0 };
    units.forEach(function (u) { if (u.review) topicTotals.review++; else if (u.topic === 'S') topicTotals.S++; else if (u.topic === 'A') topicTotals.A++; });
    var cal = start ? Math.max(0, Math.min(diff(start, today) + 1, 999)) : 0;
    var days = [], act = {};
    activeDates(events).forEach(function (d) { act[d] = 1; });
    var perDay = {};
    ans.forEach(function (a) { perDay[a.date] = (perDay[a.date] || 0) + 1; });
    for (var i = 0; i < total; i++) {
      var d = start ? addDays(start, i) : null;
      days.push({ i: i + 1, date: d, active: !!(d && act[d]), future: !!(d && d > today), today: d === today, answered: d ? (perDay[d] || 0) : 0 });
    }
    var cur = null, learned = Object.keys(opened).length;
    return { total: total, learned: learned, calendarDay: Math.min(cal, total), activeDays: days.filter(function (x) { return x.active; }).length,
      answered: ans.length, chosen: chosen.length, correct: correct, accuracy: chosen.length ? correct / chosen.length : null,
      skipped: skipped, notes: notes, topics: topics, topicTotals: topicTotals, days: days, opened: opened };
  }

  return { learningStats: learningStats, parse: parse, fmt: fmt, diff: diff, addDays: addDays, weekday: weekday, weekStart: weekStart, localToday: localToday,
    activeDates: activeDates, missedDays: missedDays, modeFor: modeFor, isInviteDay: isInviteDay, openedUnits: openedUnits,
    todayUnit: todayUnit, weekCount: weekCount, windowCount: windowCount };
});
