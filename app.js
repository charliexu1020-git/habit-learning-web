/* 页面逻辑。所有可变文字用 textContent / DOM 构造,不用 innerHTML 拼接用户输入。
   预览参数(只影响当前页面,不写入真实数据):
     ?today=2026-12-22  假装今天是这一天
     ?mem=1             用内存数据层(刷新即清空)
     ?seed=gap1|gap3|gap7|w1  内置模拟记录(需配合 mem=1) */
(function () {
  var L = window.Logic, C = window.CONTENT, CFG = window.APP_CONFIG || {};
  var qs = new URLSearchParams(location.search);
  var TODAY = (/^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : L.localToday());
  var app = document.getElementById('app');
  var units = {}; C.units.forEach(function (u) { units[u.day] = u; });
  var store, state = { start: null, events: [] }, view = null;

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'class') e.className = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else if (k === 'style') { String(attrs[k]).split(';').forEach(function (d) { var i = d.indexOf(':'); if (i > 0) e.style.setProperty(d.slice(0, i).trim(), d.slice(i + 1).trim()); }); }
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]); else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return e;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function toast(msg) { var t = el('div', { class: 'toast', role: 'status', text: msg }); document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600); }
  function arrow() { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '20'); s.setAttribute('height', '18'); s.setAttribute('viewBox', '0 0 20 18'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', 'M10 2v11M5 9l5 6 5-6'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '2'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); s.appendChild(p); return s; }
  function linkify(text) {
    var out = [], re = /(https?:\/\/[^\s)〕]+)/g, last = 0, m;
    while ((m = re.exec(text))) { out.push(text.slice(last, m.index)); out.push(el('a', { href: m[1], target: '_blank', rel: 'noopener noreferrer', text: m[1] })); last = m.index + m[1].length; }
    out.push(text.slice(last)); return out;
  }

  /* ---------- 图表(SVG/DOM,无外链) ---------- */
  function diagram(d) {
    var box = el('div', { class: 'card', role: 'group', 'aria-label': d.title }, [el('h2', { text: d.title })]);
    if (d.type === 'compare') {
      box.appendChild(el('div', { class: 'cmp' }, [d.a, d.b].map(function (s, i) {
        return el('div', { class: 'box' + (i ? ' b' : '') }, [el('div', { class: 'head', text: s.head }), el('ul', {}, s.lines.map(function (x) { return el('li', { text: x }); }))]);
      })));
    } else if (d.type === 'flow') {
      var f = el('div', { class: 'flow' });
      d.steps.forEach(function (t, i) { if (i) f.appendChild(arrow()); f.appendChild(el('div', { class: 'step' }, [el('span', { class: 'n', text: String(i + 1) }), el('span', { text: t })])); });
      box.appendChild(f);
    } else if (d.type === 'list') {
      box.appendChild(el('div', { class: 'items' }, d.items.map(function (it) { return el('div', { class: 'item' }, [el('span', { class: 'tg', text: it.tag }), el('span', { text: it.text })]); })));
    }
    if (d.note) box.appendChild(el('p', { class: 'note', text: d.note }));
    return box;
  }

  /* ---------- 头部进度 ---------- */
  function renderTop() {
    var top = document.getElementById('top'); top.hidden = !state.start;
    if (!state.start) return;
    var cal = Math.max(0, Math.min(L.diff(state.start, TODAY) + 1, 99));
    document.getElementById('dayLabel').textContent = cal < 1 ? '还没开始' : '第 ' + Math.min(cal, 14) + ' / 14 天';
    var bar = document.getElementById('bar'); clear(bar);
    var act = {}; L.activeDates(state.events).forEach(function (d) { act[d] = 1; });
    for (var i = 0; i < 14; i++) {
      var d = L.addDays(state.start, i);
      bar.appendChild(el('div', { class: 'cell' + (act[d] ? ' done' : '') + (d === TODAY ? ' today' : '') + (d > TODAY ? ' future' : '') }));
    }
    bar.setAttribute('aria-label', '14 天里有 ' + L.activeDates(state.events).filter(function (d) { return d >= state.start && d <= L.addDays(state.start, 13); }).length + ' 天来过');
    var w1 = L.windowCount(state.events, state.start, 1), w2 = L.windowCount(state.events, state.start, 2);
    document.getElementById('weekLabel').textContent = '本周来过 ' + L.weekCount(state.events, TODAY) + ' 天 · 第 1 个 7 天:' + w1 + '/7' + (cal > 7 ? ' · 第 2 个 7 天:' + w2 + '/7' : '');
  }


  /* ---------- 导航:今天 / 统计 / 图谱 / 设置(手机底部栏,宽屏在顶栏)---------- */
  var SVGNS = 'http://www.w3.org/2000/svg';
  function svgIcon(paths) {
    var s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    paths.forEach(function (d) { var p = document.createElementNS(SVGNS, 'path'); p.setAttribute('d', d); s.appendChild(p); }); return s;
  }
  var ICONS = {
    today: ['M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1z', 'M8 9h8M8 13h8M8 17h5'],
    stats: ['M4 20V10M10 20V4M16 20v-7M22 20H2'],
    graph: ['M6 7a2 2 0 100-4 2 2 0 000 4zM18 9a2 2 0 100-4 2 2 0 000 4zM12 21a2 2 0 100-4 2 2 0 000 4z', 'M7.6 6.2l8.8 1.6M7 7l4 10M17 10l-4 7'],
    settings: ['M4 7h10M18 7h2M4 17h2M10 17h10', 'M16 5v4M8 15v4']
  };
  var NAV = [['today', '今天', null], ['stats', '统计', 'stats'], ['graph', '图谱', 'graph'], ['settings', '设置', 'settings']];
  function currentTab() { return view === 'stats' ? 'stats' : view === 'graph' ? 'graph' : view === 'settings' ? 'settings' : 'today'; }
  function renderNav() {
    var show = !!state.start, tab = document.getElementById('tabbar');
    tab.hidden = !show; document.body.classList.toggle('has-tab', show);
    ['tabnav', 'topnav'].forEach(function (id) {
      var box = document.getElementById(id); clear(box);
      if (!show) return;
      NAV.forEach(function (n) {
        var b = el('button', { type: 'button', 'aria-label': n[1], onclick: function () { view = n[2]; render(); window.scrollTo(0, 0); } }, [svgIcon(ICONS[n[0]]), el('span', { text: n[1] })]);
        if (currentTab() === n[0]) b.setAttribute('aria-current', 'page');
        box.appendChild(b);
      });
    });
    app.classList.toggle('pad-tab', show); app.classList.toggle('wide', view === 'stats' || view === 'graph');
  }

  /* ---------- 统计:全部由 events 现算,不伪造,不催促 ---------- */
  function statsInput() {
    return C.units.map(function (u) { return { day: u.day, topic: u.topic, review: !!u.review }; });
  }
  function emptyBlock(title, text, btn) {
    var kids = [el('p', { class: 'explain', text: text })];
    if (btn) kids.push(el('div', { class: 'row', style: 'justify-content:center' }, [btn]));
    return el('section', { class: 'card empty' }, [svgIcon(['M12 3a9 9 0 100 18 9 9 0 000-18z', 'M12 8v5M12 16.5v.01']), el('h2', { text: title })].concat(kids));
  }
  function ringEl(done, total) {
    var R = 46, CIR = 2 * Math.PI * R, pct = total ? done / total : 0;
    var s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('viewBox', '0 0 112 112'); s.setAttribute('aria-hidden', 'true');
    [['trk', CIR, CIR], ['val', CIR, CIR * (1 - pct)]].forEach(function (a) {
      var c = document.createElementNS(SVGNS, 'circle'); c.setAttribute('class', a[0]); c.setAttribute('cx', '56'); c.setAttribute('cy', '56'); c.setAttribute('r', String(R));
      c.setAttribute('fill', 'none'); c.setAttribute('stroke-width', '10'); c.setAttribute('stroke-linecap', 'round'); c.setAttribute('stroke-dasharray', String(a[1])); c.setAttribute('stroke-dashoffset', String(a[2])); s.appendChild(c);
    });
    return el('div', { class: 'ring' }, [s, el('div', { class: 'c' }, [el('b', { text: done + '/' + total }), el('span', { text: '看过' })])]);
  }
  function renderStats() {
    clear(app);
    var st = L.learningStats(state.events, statsInput(), state.start, TODAY, C.meta.totalDays);
    app.appendChild(el('div', { class: 'vhead' }, [el('h1', { text: '学习统计' })]));
    app.appendChild(el('p', { class: 'lede', text: '这些数字只来自你在这里的记录,只给你自己看。没有排名,也不需要连续。漏了的天不会被扣分。' }));
    if (!st.learned && !st.answered) {
      app.appendChild(emptyBlock('还没有数据', '从今天的内容开始,这里会慢慢长出你的学习轨迹。', el('button', { type: 'button', class: 'btn', text: '去看今天的', onclick: function () { view = null; render(); } })));
      return;
    }
    var pct = function (x) { return x == null ? '—' : Math.round(x * 100) + '%'; };
    var kp = function (v, k, sub) { return el('div', { class: 'card kpi' }, [el('div', { class: 'v' }, [String(v)].concat(sub ? [el('small', { text: ' ' + sub })] : [])), el('div', { class: 'k', text: k })]); };
    app.appendChild(el('div', { class: 'kpis' }, [kp(st.learned, '已看过的单元', '/ ' + st.total), kp(st.activeDays, '来过的天数'), kp(st.answered, '已答题'), kp(pct(st.accuracy), '选择题答对率', st.chosen ? '(' + st.correct + '/' + st.chosen + ')' : '')]));
    var g = el('div', { class: 'grid stats-grid', style: 'margin-top:14px' }); app.appendChild(g);

    // 旅程:进度环 + 当前状态
    var calDay = st.calendarDay, curLabel = state.start && state.start > TODAY ? '还没到第 1 天' : '今天是第 ' + calDay + ' 天';
    g.appendChild(el('section', { class: 'card' }, [el('h2', { text: '14 天旅程' }), el('div', { class: 'ringwrap' }, [ringEl(st.learned, st.total), el('div', {}, [el('p', { class: 'explain', style: 'margin:0', text: curLabel }), el('p', { class: 'note', text: st.learned >= st.total ? '14 天的内容都看过了。' : '看过 ' + st.learned + ' 个,还有 ' + (st.total - st.learned) + ' 个。慢一点没关系。' })])])]));

    // 日历:14 天,7 列
    var cal = el('div', { class: 'cal', role: 'img', 'aria-label': '14 天里有 ' + st.activeDays + ' 天来过' });
    st.days.forEach(function (d) {
      cal.appendChild(el('div', { class: 'd' + (d.active ? ' done' : '') + (d.today ? ' today' : '') + (d.future ? ' future' : '') }, [String(d.i), el('small', { text: d.date ? d.date.slice(5).replace('-', '/') : '' })]));
    });
    g.appendChild(el('section', { class: 'card span2' }, [el('h2', { text: '哪几天来过' }), cal, el('p', { class: 'note', text: '实心 = 那天打开或作答过。空的 = 没来,不用补。' })]));

    // 每日答题柱状
    var maxA = Math.max.apply(null, st.days.map(function (d) { return d.answered; }).concat([1]));
    var bars = el('div', { class: 'bars', role: 'img', 'aria-label': '每日已答题数' });
    st.days.forEach(function (d) { bars.appendChild(el('div', { class: 'b' + (d.answered ? '' : ' none') + (d.future ? ' future' : '') }, [el('i', { style: 'height:' + (d.answered ? Math.max(6, Math.round(d.answered / maxA * 100)) : 3) + '%' }), el('span', { text: String(d.i) })])); });
    g.appendChild(el('section', { class: 'card span2' }, [el('h2', { text: '每天答了几题' }), bars]));

    // 主题分布
    var row = function (cls, name, n, tot) { return el('div', { class: 'r' }, [el('span', {}, [el('i', { class: 'dot ' + cls }), name]), el('div', { class: 't', role: 'img', 'aria-label': name + ' ' + n + '/' + tot }, [el('i', { class: cls, style: 'width:' + (tot ? Math.round(n / tot * 100) : 0) + '%' })]), el('span', { class: 'muted', text: n + '/' + tot })]); };
    g.appendChild(el('section', { class: 'card' }, [el('h2', { text: '两个主题各学了多少' }), el('div', { class: 'hbar' }, [row('S', '社会心理学', st.topics.S, st.topicTotals.S), row('A', '人工智能心理学', st.topics.A, st.topicTotals.A), row('R', '回顾日', st.topics.review, st.topicTotals.review)])]));

    // 作答情况
    g.appendChild(el('section', { class: 'card' }, [el('h2', { text: '作答情况' }), el('ul', { class: 'flat' }, [
      el('li', {}, [el('span', { class: 'tg', text: String(st.chosen) }), '选了选项的题']),
      el('li', {}, [el('span', { class: 'tg', text: String(st.notes) }), '写过想法的题']),
      el('li', {}, [el('span', { class: 'tg', text: String(st.skipped) }), '先跳过的题'])]),
      el('p', { class: 'note', text: '“看过”指打开过那一天的内容。答错没有惩罚,跳过不影响任何东西。' })]));
  }

  /* ---------- 知识图谱:SVG 本地绘制,点节点看概念卡 ---------- */
  var gstate = { lane: 'all', sel: null };
  function learnedSet() { return L.openedUnits(state.events); }
  function nodeStatus(day, learned) {
    var cal = state.start ? L.diff(state.start, TODAY) + 1 : 0, t = state.start ? L.todayUnit(state.events, TODAY, state.start, C.meta.totalDays) : null;
    if (learned[day]) return 'learned';
    if (t && t.state === 'unit' && t.unit === day) return 'today';
    return 'future';
  }
  function renderGraph() {
    clear(app);
    var G = C.graph, learned = learnedSet();
    app.appendChild(el('div', { class: 'vhead' }, [el('h1', { text: '知识图谱' })]));
    app.appendChild(el('p', { class: 'lede', text: '这是学习地图,不是考核。每个圆是一天的核心概念,线是内容里的前后呼应和对比。点一个看看它和谁有关。' }));
    var tools = el('div', { class: 'gtools', role: 'group', 'aria-label': '按主题筛选' });
    [['all', '全部'], ['S', '社会心理学'], ['H', 'AI · 人'], ['M', 'AI · 机']].forEach(function (x) {
      tools.appendChild(el('button', { type: 'button', class: 'fchip', 'aria-pressed': String(gstate.lane === x[0]), text: x[1], onclick: function () { gstate.lane = x[0]; if (gstate.sel && gstate.lane !== 'all' && laneOf(gstate.sel) !== gstate.lane) gstate.sel = null; renderGraph(); } }));
    });
    app.appendChild(tools);
    if (!state.start) { app.appendChild(emptyBlock('还没开始', '选好开始日期后,图谱会随着你学过的概念亮起来。')); return; }
    var wrap = el('div', { class: 'gwrap' }), mapCard = el('section', { class: 'card gmap' }), side = el('aside', { class: 'card gcard', 'aria-live': 'polite' });
    wrap.appendChild(mapCard); wrap.appendChild(side); app.appendChild(wrap);
    mapCard.appendChild(buildMap(G, learned, side, Math.max(280, mapCard.clientWidth - 16)));
    mapCard.appendChild(el('div', { class: 'legend' }, [
      el('span', { class: 'k' }, [el('i', { class: 'l' }), '已学']), el('span', { class: 'k' }, [el('i', { class: 't' }), '今天']), el('span', { class: 'k' }, [el('i', { class: 'f' }), '还没学']),
      el('span', { class: 'k' }, [el('s'), '前后呼应']), el('span', { class: 'k' }, [el('s', { class: 'c' }), '对比'])]));
    showConcept(side, G, learned);
  }
  function laneOf(day) { var n = C.graph.nodes.filter(function (x) { return x.day === day; })[0]; return n ? n.lane : null; }
  function buildMap(G, learned, side, W) {
    /* 布局:三条泳道,节点按天序排。圆只放「天」的数字,概念名放在圆下方(不会溢出圆)。
       手机:每条泳道 3 列、可换行;宽屏:每条泳道一行,按天序横排。viewBox 随布局算,SVG 按宽度缩放,字号不会小于 11px 视觉大小。 */
    var narrow = W < 460, R = narrow ? 26 : 28, top = 8, padL = 8;
    var cols = Math.max(3, Math.floor((W - 2 * padL - 16) / 120)), cellW = (W - 2 * padL - 16) / cols, rowH = 100, laneHead = 30;
    var lanes = G.lanes.map(function (ln) { return { id: ln.id, name: ln.name, nodes: G.nodes.filter(function (n) { return n.lane === ln.id; }).sort(function (a, b) { return a.day - b.day; }) }; });
    var pos = {}, y = top, laneBoxes = [];
    lanes.forEach(function (ln) {
      var rows = Math.max(1, Math.ceil(ln.nodes.length / cols)), h = laneHead + rows * rowH + 6;
      laneBoxes.push({ y: y, h: h, name: ln.name });
      ln.nodes.forEach(function (n, i) { var r = Math.floor(i / cols), c = i % cols; pos[n.day] = { x: padL + 8 + cellW * (c + .5), y: y + laneHead + r * rowH + R + 4 }; });
      y += h + 8;
    });
    var H = y;
    var svg = document.createElementNS(SVGNS, 'svg'); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', '知识图谱:12 个概念');
    var mk = function (tag, attrs) { var e = document.createElementNS(SVGNS, tag); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); return e; };
    laneBoxes.forEach(function (lb) {
      svg.appendChild(mk('rect', { class: 'lane-bg', x: padL, y: lb.y, width: W - 2 * padL, height: lb.h, rx: 12 }));
      var t = mk('text', { class: 'lane-t', x: padL + 12, y: lb.y + 20 }); t.textContent = lb.name; svg.appendChild(t);
    });
    var edgeEls = [];
    G.edges.forEach(function (e) {
      var a = pos[e.a], b = pos[e.b]; if (!a || !b) return;
      var dx = b.x - a.x, dy = b.y - a.y, dist = Math.sqrt(dx * dx + dy * dy) || 1, sx = a.x + dx / dist * R, sy = a.y + dy / dist * R, ex = b.x - dx / dist * R, ey = b.y - dy / dist * R;
      var bend = Math.abs(dy) < 4 ? -30 : 0, mx = (sx + ex) / 2 + (bend ? 0 : -dy * 0.12), my = (sy + ey) / 2 + bend + (bend ? 0 : dx * 0.12);
      var p = mk('path', { class: 'edge ' + e.kind, d: 'M' + sx + ',' + sy + ' Q' + mx + ',' + my + ' ' + ex + ',' + ey, 'data-a': e.a, 'data-b': e.b });
      svg.appendChild(p); edgeEls.push(p);
    });
    G.nodes.forEach(function (n) {
      var p = pos[n.day], st = nodeStatus(n.day, learned), dim = gstate.lane !== 'all' && n.lane !== gstate.lane;
      var g = mk('g', { class: 'node ' + n.lane + ' ' + st + (dim ? ' dim' : '') + (gstate.sel === n.day ? ' sel' : ''), tabindex: '0', role: 'button', 'aria-label': n.label + ',第 ' + n.day + ' 天,' + (st === 'learned' ? '已学' : st === 'today' ? '今天' : '还没学'), 'data-day': n.day, transform: 'translate(' + p.x + ',' + p.y + ')' });
      g.appendChild(mk('rect', { class: 'hit', x: -cellW / 2 + 2, y: -R - 4, width: cellW - 4, height: rowH - 6, fill: 'transparent' }));
      g.appendChild(mk('circle', { class: 'nb', r: R }));
      var num = mk('text', { class: 'nnum', y: 6 }); num.textContent = String(n.day); g.appendChild(num);
      var lab = mk('text', { class: 'nlabel', y: R + 19 }), l = n.label, br = cellW >= 118 ? 8 : 5;
      if (l.length > br) { var h = Math.ceil(l.length / 2); var t1 = mk('tspan', { x: 0 }); t1.textContent = l.slice(0, h); var t2 = mk('tspan', { x: 0, dy: 17 }); t2.textContent = l.slice(h); lab.appendChild(t1); lab.appendChild(t2); }
      else lab.textContent = l;
      g.appendChild(lab);
      var pick = function () { gstate.sel = n.day; document.querySelectorAll('.gmap .node').forEach(function (x) { x.classList.toggle('sel', Number(x.getAttribute('data-day')) === n.day); }); highlight(edgeEls, n.day); showConcept(side, C.graph, learnedSet()); if (side.scrollIntoView && window.innerWidth < 1000) side.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
      g.addEventListener('click', pick); g.addEventListener('keydown', function (ev2) { if (ev2.key === 'Enter' || ev2.key === ' ') { ev2.preventDefault(); pick(); } });
      svg.appendChild(g);
    });
    if (gstate.sel) highlight(edgeEls, gstate.sel);
    return svg;
  }
  function highlight(edgeEls, day) {
    edgeEls.forEach(function (p) { var on = Number(p.getAttribute('data-a')) === day || Number(p.getAttribute('data-b')) === day; p.classList.toggle('hot', on); p.classList.toggle('dim', !on); });
  }
  function showConcept(side, G, learned) {
    clear(side);
    var n = G.nodes.filter(function (x) { return x.day === gstate.sel; })[0];
    if (!n) { side.appendChild(el('h2', { text: '概念卡片' })); side.appendChild(el('p', { class: 'explain', text: '点图里的一个圆,这里会显示它的一句话、所属那一天,和它连着的概念。' })); side.appendChild(el('p', { class: 'note', text: G.note })); return; }
    var u = units[n.day], st = nodeStatus(n.day, learned), lane = G.lanes.filter(function (x) { return x.id === n.lane; })[0];
    side.appendChild(el('h2', {}, [el('i', { class: 'dot ' + n.lane }), lane.name]));
    side.appendChild(el('p', { class: 'gt', text: n.label }));
    side.appendChild(el('p', { class: 'state', text: '第 ' + n.day + ' 天 · ' + (st === 'learned' ? '已学' : st === 'today' ? '今天的内容' : '还没学') }));
    side.appendChild(el('p', { class: 'explain', text: n.hint }));
    var rel = G.edges.filter(function (e) { return e.a === n.day || e.b === n.day; });
    if (rel.length) {
      side.appendChild(el('h2', { text: '相关的概念', style: 'margin-top:12px' }));
      var ul = el('ul', { class: 'rel' });
      rel.forEach(function (e) {
        var o = G.nodes.filter(function (x) { return x.day === (e.a === n.day ? e.b : e.a); })[0];
        ul.appendChild(el('li', {}, [el('button', { type: 'button', onclick: function () { gstate.sel = o.day; renderGraph(); } }, [el('b', { text: (e.kind === 'contrast' ? '对比 · ' : '呼应 · ') + o.label }), el('small', { text: e.why })])]));
      });
      side.appendChild(ul);
    }
    side.appendChild(el('p', { class: 'note', text: G.note }));
    if (st === 'learned') side.appendChild(el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn ghost', text: '回到今天', onclick: function () { view = null; render(); window.scrollTo(0, 0); } })]));
  }

  /* ---------- 记录 ---------- */
  function ev(e) { e.ts = new Date().toISOString(); state.events.push(e); return store.addEvent(e).then(function (r) { if (r && r.ok === false) toast('已记在本机待同步,联网后会补发'); renderTop(); return r; }); }
  function answeredToday(qkey) { return state.events.filter(function (e) { return e.type === 'answer' && e.date === TODAY && e.qkey === qkey; }).pop(); }

  /* ---------- 提问组件:点选项即作答,文字补充可选 ---------- */
  function icon(kind) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 20 20'); s.setAttribute('width', '20'); s.setAttribute('height', '20'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'currentColor'); p.setAttribute('stroke-width', '2'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
    p.setAttribute('d', kind === 'check' ? 'M4 10.5l4 4 8-9' : 'M5 5l10 10M15 5L5 15'); s.appendChild(p); return s;
  }
  function question(q, unit, opts) {
    opts = opts || {};
    var wrap = el('section', { class: 'card qcard' });
    var done = answeredToday(q.qkey), locked = !!done, sel = done ? done.choice : null;
    var label = q.kind === 'predict' ? '预测题,没有对错,先猜一下' : '先想一下,答错不记分';
    wrap.appendChild(el('h2', { class: 'qlabel', text: opts.title || label }));
    wrap.appendChild(el('div', { class: 'q', text: q.q }));
    var list = el('div', { class: 'opts', role: 'radiogroup', 'aria-label': '选项' });
    var btns = q.options.map(function (t, i) {
      var b = el('button', { type: 'button', class: 'opt', role: 'radio', 'aria-checked': 'false', onclick: function () { if (locked) return; sel = i; submit(); } }, [el('span', { class: 'mark' }), el('span', { class: 't', text: t })]);
      list.appendChild(b); return b;
    });
    wrap.appendChild(list);
    var out = el('div', { class: 'out', 'aria-live': 'polite' }); wrap.appendChild(out);
    var ta = el('textarea', { id: 'ta-' + q.qkey, placeholder: '想到什么写什么,可以不写', maxlength: '1000', 'aria-label': '文字补充' });
    var save = el('button', { type: 'button', class: 'btn small', text: '保存这句话', onclick: saveNote });
    var more = el('details', { class: 'fold more' }, [el('summary', { text: '补一句想法(可选)' }), el('div', { class: 'foldbody' }, [ta, el('div', { class: 'row' }, [save])])]);
    var skip = el('button', { type: 'button', class: 'linkbtn', text: '这题先跳过', onclick: function () { locked = true; reveal(null, true); } });
    wrap.appendChild(more); wrap.appendChild(el('div', { class: 'skiprow' }, [skip]));
    function record() { return ev({ type: 'answer', date: TODAY, unit: unit, qkey: q.qkey, kind: q.kind, choice: sel, correct: sel == null ? null : sel === q.answer, text: ta.value.trim() || null }); }
    function submit() { record(); locked = true; reveal(sel, false, true); }
    function saveNote() {
      if (!ta.value.trim() && sel == null) return;
      if (locked) { record(); toast('已保存'); } else { record(); locked = true; reveal(sel, false, true); }
    }
    function reveal(choice, skipped, fresh) {
      btns.forEach(function (b, i) {
        var right = i === q.answer, mine = choice === i;
        b.className = 'opt' + (right ? ' right' : '') + (mine ? ' mine' : ''); b.disabled = true; b.setAttribute('aria-checked', mine ? 'true' : 'false');
        var m = b.firstChild; clear(m); if (right) m.appendChild(icon('check')); else if (mine) m.appendChild(icon('x'));
      });
      skip.hidden = true;
      var verdict = (skipped || choice == null || q.kind === 'predict') ? '参考答案' : (choice === q.answer ? '和参考答案一致' : '和参考答案不一样');
      clear(out);
      out.appendChild(el('div', { class: 'reveal' }, [el('b', { text: verdict }), el('p', { class: 'ans', text: q.answerText }),
        el('span', { class: 'small muted', text: (q.kind === 'predict' ? '预测题不计对错。' : '答错没有任何惩罚,只是帮你记住。') })]));
      if (fresh && out.scrollIntoView) out.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (opts.onDone) opts.onDone();
    }
    if (done) { ta.value = done.text || ''; if (ta.value) more.open = true; reveal(done.choice, false, false); }
    return wrap;
  }

  /* ---------- 单元 ---------- */
  function header(u) {
    var chips = el('div', { class: 'chips' }, [el('span', { class: 'chip ' + (u.topic || ''), text: u.topicName || '回顾' })]);
    if (u.block) chips.appendChild(el('span', { class: 'chip', text: u.block === '人' ? '人如何看待和依赖 AI' : 'AI 自身的行为倾向' }));
    return [chips, el('h1', { text: '第 ' + u.day + ' 天 · ' + u.title })];
  }
  function openOnce(u, mode, partial) {
    var prev = state.events.filter(function (e) { return e.type === 'open' && e.date === TODAY && e.unit === u.day; }).pop();
    if (prev && (prev.partial === !!partial || !partial)) { if (prev.partial && !partial) { prev.partial = false; return ev({ type: 'open', date: TODAY, unit: u.day, mode: mode, partial: false }); } return Promise.resolve(); }
    return ev({ type: 'open', date: TODAY, unit: u.day, mode: mode, partial: !!partial });
  }

  function renderUnit(u, mode) {
    clear(app); header(u).forEach(function (n) { app.appendChild(n); });
    if (mode === 'short') app.appendChild(el('div', { class: 'banner', text: '今天是缩短版:题、讲解、来源。场景和微行动先略过。' }));
    if (u.review) return renderReview(u);
    if (u.v2) return renderUnit2(u, mode);
    var q = u.recall, tail = el('div');
    openOnce(u, mode, false);
    app.appendChild(question(q, u.day, { onDone: function () { showRest(); } }));
    app.appendChild(tail);
    function showRest() {
      clear(tail);
      var c = el('section', { class: 'card' }, [el('h2', { text: '30 秒讲解' }), el('p', { class: 'explain', text: u.explain })]);
      if (u.caveat) c.appendChild(el('p', { class: 'caveat', text: u.caveat }));
      tail.appendChild(c); tail.appendChild(diagram(u.diagram));
      if (mode !== 'short') {
        tail.appendChild(el('div', { class: 'card' }, [el('h2', { text: '工作场景' }), el('p', { class: 'explain', text: u.scene }), el('h2', { text: '微行动(可选,不做也不影响任何记录)' }), el('p', { class: 'explain', text: u.action })]));
        tail.appendChild(el('div', { class: 'card warm' }, [el('h2', { text: '明天' }), el('p', { class: 'explain', text: u.next.replace(/^明天[:：]?/, '') })]));
      }
      var EV = { '🟢': ['ok', '证据:有元分析或多次重复支持'], '🟡': ['warn', '证据:有保留(综述、单项研究或预印本)'], '⚪': ['mute', '证据:仅元数据'] }[u.evidence];
      var body = [];
      if (EV) body.push(el('p', { class: 'ev', text: EV[1] }));
      body.push(el('div', { class: 'src' }, linkify(u.source)), el('p', { class: 'note', text: '摘要已核对,未读全文;“未逐条核对”的标注保留。' }));
      tail.appendChild(el('details', { class: 'fold srcfold' }, [el('summary', {}, [el('span', { class: 'evdot ' + (EV ? EV[0] : 'mute'), 'aria-hidden': 'true' }), el('span', { text: '证据与来源' })]), el('div', { class: 'foldbody' }, body)]));
    }
    if (answeredToday(q.qkey)) showRest();
  }

  /* 新结构(v2):一句话 → 昨天回顾 → 定义+场景 → 应用题 → 用起来 → 折叠证据 → 明天 */
  function para(t, cls) { return el('p', { class: cls || 'explain', text: t }); }
  function defCard(u) { var kids = [el('h2', { text: '一句话定义' }), para(u.define), el('h2', { text: '一个场景' })]; u.scene.forEach(function (t) { kids.push(para(t)); }); if (u.sceneNote) kids.push(para(u.sceneNote, 'caveat')); return el('section', { class: 'card' }, kids); }
  function renderUnit2(u, mode) {
    var short = mode === 'short';
    if (short) app.appendChild(el('div', { class: 'banner', text: '今天是缩短版:一句话、定义、1 道题、来源。昨天回顾和“用起来”先略过。' }));
    openOnce(u, mode, false);
    app.appendChild(el('section', { class: 'card warm' }, [el('h2', { text: '今天一句话' }), para(u.oneLine)]));
    var mid = el('div'), tail = el('div'), q = u.recall;
    app.appendChild(mid); app.appendChild(tail);
    function showDefine() {
      clear(mid); mid.appendChild(defCard(u));
      mid.appendChild(question(q, u.day, { title: '应用题(点一个就行,不计分)', onDone: showTail }));
    }
    function showTail() {
      clear(tail);
      if (!short) {
        var kids = [el('h2', { text: '用起来(可选,不做也不影响任何记录)' }), para(u.action)];
        if (u.actionNote) kids.push(para(u.actionNote, 'caveat'));
        tail.appendChild(el('section', { class: 'card' }, kids));
      }
      var EV = { '🟢': ['ok', '证据:有元分析或多次重复支持'], '🟡': ['warn', '证据:有保留(综述、单项研究或预印本)'], '⚪': ['mute', '证据:仅元数据'] }[u.evidence];
      var body = u.evidenceText.map(function (t) { return para(t, 'small'); });
      body.push(diagram(u.diagram));
      body.push(el('div', { class: 'src' }, linkify(u.source)), el('p', { class: 'note', text: '摘要已核对,未读全文;“未逐条核对”的标注保留。' }));
      tail.appendChild(el('details', { class: 'fold srcfold' }, [el('summary', {}, [el('span', { class: 'evdot ' + (EV ? EV[0] : 'mute'), 'aria-hidden': 'true' }), el('span', { text: '证据与来源(论文只做证据,不考)' })]), el('div', { class: 'foldbody' }, body)]));
      if (!short) tail.appendChild(el('div', { class: 'card warm' }, [el('h2', { text: '明天' }), para(u.next.replace(/^明天[:：]?/, ''))]));
    }
    if (u.prev && !short) {
      app.insertBefore(question(u.prev, u.day, { title: '昨天回顾(1 题,先想一下,不计分)', onDone: showDefine }), mid);
    } else showDefine();
  }

  function renderOneQuestion(u, why) {
    clear(app); header(u).forEach(function (n) { app.appendChild(n); });
    app.appendChild(el('div', { class: 'banner', text: why }));
    var q = u.review ? u.qs[0] : u.recall, tail = el('div');
    openOnce(u, 'one_question', true);
    if (u.v2 && !u.review) { app.appendChild(el('section', { class: 'card warm' }, [el('h2', { text: '今天一句话' }), para(u.oneLine)])); app.appendChild(defCard(u)); }
    app.appendChild(question(q, u.day, { onDone: function () {
      clear(tail); tail.appendChild(el('div', { class: 'card' }, [el('p', { class: 'explain', text: '今天到这里就够了。想看今天的完整内容,随时可以点下面的按钮。' }),
        el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn ghost', text: '看完整内容', onclick: function () { view = 'full'; render(); } })])]));
    } }));
    app.appendChild(tail);
  }

  function renderReview(u) {
    var idx = 0, wrap = el('div'); app.appendChild(wrap);
    openOnce(u, 'normal', false);
    u.qs.forEach(function (q, i) { wrap.appendChild(question(q, u.day, { title: '回顾 ' + (i + 1) + ' / ' + u.qs.length + '(不计分,答不出可跳过)' })); });
    app.appendChild(diagram(u.diagram));
    if (u.selfAssess) renderSelf(u);
    else app.appendChild(el('div', { class: 'card warm' }, [el('p', { class: 'explain', text: '一周结束,不统计成绩。上面的进度条是这周你哪几天来过。' })]));
  }
  function renderSelf(u) {
    var saved = state.events.filter(function (e) { return e.type === 'self_assess'; }).pop();
    var f = el('div', { class: 'card' }, [el('h2', { text: '自我评估(只给你自己看,不评分)' })]);
    var fields = [['start', '开始难不难?', ['很容易', '还行', '有点难', '很难']], ['slot', '哪个时段最容易开始?', ['09:00', '12:45', '23:30', '都差不多']], ['noisy', '每天 3 次通知,觉得?', ['刚好', '有点多', '太多']], ['go', '想继续吗?', ['想', '再看看', '不想']]];
    var vals = (saved && saved.data) || {}, sels = {};
    fields.forEach(function (fd) {
      var id = 'sa-' + fd[0]; f.appendChild(el('label', { class: 'l', for: id, text: fd[1] }));
      var s = el('select', { id: id }, [el('option', { value: '', text: '请选择' })].concat(fd[2].map(function (o) { return el('option', { value: o, text: o }); })));
      s.value = vals[fd[0]] || ''; sels[fd[0]] = s; f.appendChild(s);
    });
    f.appendChild(el('label', { class: 'l', for: 'sa-note', text: '哪天最想关掉?那天发生了什么?(可选)' }));
    var note = el('textarea', { id: 'sa-note', maxlength: '1000' }); note.value = vals.note || ''; f.appendChild(note);
    f.appendChild(el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '保存', onclick: function () {
      var data = { note: note.value.trim() }; Object.keys(sels).forEach(function (k) { data[k] = sels[k].value; });
      ev({ type: 'self_assess', date: TODAY, unit: u.day, data: data }); toast('已保存');
    } })]));
    app.appendChild(f);
  }

  function renderRestart() {
    clear(app);
    app.appendChild(el('h1', { text: '想重新开始吗?' }));
    app.appendChild(el('div', { class: 'card' }, [el('p', { class: 'explain', text: '有一阵没来了。想重新开始的话,今天只需要答 1 道题,用时不到 1 分钟。没有欠账,也不用补之前的。' }),
      el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '好,答 1 题', onclick: function () { view = 'oneq'; render(); } }),
        el('button', { type: 'button', class: 'btn ghost', text: '今天先不', onclick: function () { view = 'rest'; render(); } })])]));
  }
  function renderQuiet() {
    clear(app);
    app.appendChild(el('h1', { text: '今天不用做什么' }));
    app.appendChild(el('div', { class: 'card' }, [el('p', { class: 'explain', text: '有一阵没来了。这里不会催你。下个周一或下个月 1 号,会有一个重新开始的邀请。想现在就答 1 题,也可以。' }),
      el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '现在答 1 题', onclick: function () { view = 'oneq'; render(); } })])]));
  }

  /* ---------- 设置与数据 ---------- */
  function renderSettings() {
    clear(app); app.appendChild(el('h1', { text: '设置与数据' }));
    var d = store.describe();
    app.appendChild(el('div', { class: 'card' }, [el('h2', { text: '你的数据存在哪' }), el('p', { class: 'explain', text: d.where }),
      el('p', { class: 'note', text: '存的内容:开始日期、每天看过哪个单元、你选的选项、你写的文字、自我评估。作答原话也会存。不存位置、通讯录、设备标识。' })]));
    var st = el('div', { class: 'card' }, [el('h2', { text: '开始日期' }), el('p', { class: 'note', text: '改开始日期会改变“第几天”。已有记录不会被删除。' })]);
    var di = el('input', { type: 'date', value: state.start || TODAY, 'aria-label': '开始日期' });
    st.appendChild(di); st.appendChild(el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '保存开始日期', onclick: function () { store.setStart(di.value).then(function () { state.start = di.value; renderTop(); toast('已保存'); }); } })]));
    app.appendChild(st);
    var ex = el('div', { class: 'card' }, [el('h2', { text: '导出和删除' })]);
    ex.appendChild(el('div', { class: 'row' }, [
      el('button', { type: 'button', class: 'btn ghost', text: '导出全部数据(JSON)', onclick: function () { store.exportAll().then(function (o) { var a = el('a', { href: 'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(o, null, 1)), download: 'habit-data-' + TODAY + '.json' }); document.body.appendChild(a); a.click(); a.remove(); }); } }),
      el('button', { type: 'button', class: 'btn ghost', text: '删除我的全部数据', onclick: function () { if (confirm('这会删除你在这里的全部记录和开始日期,不能恢复。确定吗?')) store.deleteAll().then(function () { state = { start: null, events: [] }; toast('已删除'); boot(); }, function (e) { toast('删除失败:' + e.message); }); } })]));
    app.appendChild(ex);
    if (store.kind === 'supabase') app.appendChild(el('div', { class: 'card' }, [el('p', { class: 'small', text: '已登录:' + (store.email() || '') + ';待同步 ' + store.pendingCount() + ' 条。' }), el('div', { class: 'row' }, [
      el('button', { type: 'button', class: 'btn ghost', text: '立即同步', onclick: function () { store.retry().then(function (n) { toast(n ? '还有 ' + n + ' 条没同步' : '已同步'); }); } }),
      el('button', { type: 'button', class: 'btn ghost', text: '退出登录', onclick: function () { store.logout().then(boot); } })])]));
    app.appendChild(el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '返回今天', onclick: function () { view = null; render(); } })]));
  }

  function renderStart() {
    clear(app); app.appendChild(el('h1', { text: '每日学习' }));
    app.appendChild(el('div', { class: 'card' }, [el('p', { class: 'explain', text: '每天 2~5 分钟:社会心理学和人工智能心理学。先答一题,再看讲解。答错没有惩罚,漏了一天也不扣分。' }),
      el('p', { class: 'note', text: '先答后看:每天先自己想一下再看答案,通常比直接看更容易记住(一般性说法,本工具未逐条核对)。' }),
      el('label', { class: 'l', for: 'startDate', text: '从哪天开始算第 1 天?' }), el('input', { id: 'startDate', type: 'date', value: TODAY }),
      el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '开始', onclick: function () { var v = document.getElementById('startDate').value; if (!v) return; store.setStart(v).then(function () { state.start = v; boot(); }); } })])]));
  }

  function renderLogin() {
    clear(app); app.appendChild(el('h1', { text: '登录' }));
    var email = el('input', { type: 'email', id: 'em', autocomplete: 'username', 'aria-label': '邮箱' }), pw = el('input', { type: 'password', id: 'pw', autocomplete: 'current-password', 'aria-label': '密码' }), err = el('p', { class: 'err small', role: 'alert' });
    app.appendChild(el('div', { class: 'card' }, [el('label', { class: 'l', for: 'em', text: '邮箱' }), email, el('label', { class: 'l', for: 'pw', text: '密码' }), pw, err,
      el('div', { class: 'row' }, [el('button', { type: 'button', class: 'btn', text: '登录', onclick: function () { err.textContent = ''; store.login(email.value.trim(), pw.value).then(boot, function (e) { err.textContent = e.message; }); } })])]));
  }

  /* ---------- 路由 ---------- */
  function render() {
    renderTop(); renderNav();
    if (view === 'settings') return renderSettings();
    if (!state.start) return renderStart();
    if (view === 'stats') return renderStats();
    if (view === 'graph') return renderGraph();
    var missed = L.missedDays(state.events, TODAY, state.start), mode = L.modeFor(missed), t = L.todayUnit(state.events, TODAY, state.start, C.meta.totalDays);
    if (t.state === 'notyet') { clear(app); return app.appendChild(el('div', { class: 'card' }, [el('h1', { text: '还没到第 1 天' }), el('p', { class: 'explain', text: '开始日期是 ' + state.start + '。' })])); }
    if (t.state === 'finished') { clear(app); return app.appendChild(el('div', { class: 'card' }, [el('h1', { text: '14 天内容已走完' }), el('p', { class: 'explain', text: '可以在“设置”里导出数据,去做两周复盘。' })])); }
    if (t.state === 'caughtup') { clear(app); return app.appendChild(el('div', { class: 'card' }, [el('h1', { text: '今天的已经看完了' }), el('p', { class: 'explain', text: '明天见。不用提前学。' })])); }
    var u = units[t.unit], openedToday = state.events.some(function (e) { return e.type === 'open' && e.date === TODAY; });
    if (view === 'rest') { clear(app); return app.appendChild(el('div', { class: 'card' }, [el('h1', { text: '好的' }), el('p', { class: 'explain', text: '今天不用做什么。想来的时候再来。' })])); }
    if (view === 'oneq') return renderOneQuestion(u, '今天只问 1 题。');
    if (view === 'full') return renderUnit(u, 'normal');
    if (openedToday) { var po = state.events.filter(function (e) { return e.type === 'open' && e.date === TODAY; }).pop(); return po.partial ? renderOneQuestion(u, '今天只问 1 题。') : renderUnit(u, po.mode || 'normal'); }
    if (mode === 'restart') return L.isInviteDay(TODAY) ? renderRestart() : renderQuiet();
    if (mode === 'one_question') return renderOneQuestion(u, '有几天没来了,今天只问 1 题,不补之前的。');
    return renderUnit(u, mode);
  }

  /* ---------- 启动 ---------- */
  function seed(kind) {
    var s = '2026-12-18', ev = [];
    var o = function (d, n) { ev.push({ type: 'open', date: d, unit: n, mode: 'normal', partial: false }); };
    if (kind === 'w1') { for (var i = 1; i <= 6; i++) o(L.addDays(s, i - 1), i); }
    if (kind === 'gap1') { o('2026-12-18', 1); }
    if (kind === 'gap3') { o('2026-12-18', 1); o('2026-12-19', 2); }
    if (kind === 'gap7') { o('2026-12-18', 1); }
    return { start: s, events: ev };
  }
  function boot() {
    view = (view === 'settings' || view === 'stats' || view === 'graph') ? view : null;
    Promise.resolve(store.init()).then(function (r) {
      if (r && r.needsLogin) { document.getElementById('top').hidden = true; return renderLogin(); }
      return Promise.all([store.getStart(), store.getEvents()]).then(function (x) { state.start = x[0]; state.events = x[1] || []; render(); });
    }).catch(function (e) { clear(app); app.appendChild(el('div', { class: 'card' }, [el('p', { class: 'err', text: '加载失败:' + e.message }), el('button', { class: 'btn', type: 'button', text: '重试', onclick: boot })])); });
  }
  try {
    if (qs.get('mem') === '1') store = Store.createMemory(qs.get('seed') ? seed(qs.get('seed')) : null);
    else if (CFG.backend === 'supabase') store = Store.createSupabase(CFG, window.fetch.bind(window), window.localStorage);
    else store = Store.createLocal(window.localStorage);
  } catch (e) { clear(app); app.appendChild(el('p', { class: 'err center', text: '配置错误:' + e.message })); return; }
  var rz; window.addEventListener('resize', function () { if (view !== 'graph') return; clearTimeout(rz); rz = setTimeout(function () { if (view === 'graph') renderGraph(); }, 180); });
  boot();
})();
