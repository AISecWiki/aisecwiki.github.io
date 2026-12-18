/* 全站唯一的浏览器端脚本：首页和主题页共用。站点内容是预渲染的静态文档，
   这里负责挂 logo、把 localStorage 里的主题/语言应用到 <html>、接上切换按钮、
   把页脚日期填上，并在首页搜索时按需用 render.js 渲染全量命中结果。
 *
 * 两种双语文案的机制不一样：
 *   - 主题页：zh/en 两版文本都在 DOM 里，CSS 按 html[data-lang] 显隐（.i18n-*、
 *     [data-lang-group]），脚本不碰文本。
 *   - 首页：元素上带 data-zh / data-en 两个属性，由这里的 applyLang() 直接换
 *     textContent；搜索结果是动态插入的 zh/en 两组，继续沿用 data-lang-group。 */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'aisecpedia';
  function get(k, fb) { try { return localStorage.getItem(KEY + '-' + k) || fb; } catch (e) { return fb; } }
  function set(k, v) { try { localStorage.setItem(KEY + '-' + k, v); } catch (e) {} }

  var lang = get('lang', 'zh');
  var theme = get('theme', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  /* 站内相对路径的基准：topics/<key>.html 在深一层目录，统一补 ../；
     书本式主题在 topics/<key>/ 下更深一层，补 ../../；首页原样。
     file:// 打开的本地预览同样适用。 */
  var BASE = /\/topics\/[^/]+\.html$/.test(location.pathname) ? '../'
    : /\/topics\/[^/]+\//.test(location.pathname) ? '../../' : '';

  var TITLE_ZH = document.title;
  var TITLE_EN = (document.body && document.body.getAttribute('data-title-en')) ||
    'AI Security Wiki｜Industry Standards & Specifications, LLM Evaluation Datasets, Cyber Security Models, Scholars, Journals, Conferences & AI Security Tools';

  /* img 由这里逐个候选往下试。不用内联 onerror，是为了不往 HTML 里塞 JS。 */
  function mountLogos() {
    document.querySelectorAll('.logo-mount:not([data-mounted])').forEach(function (el) {
      el.setAttribute('data-mounted', '1');
      var list;
      try { list = JSON.parse(el.getAttribute('data-try')); } catch (e) { return; }
      var img = el.querySelector('img');
      if (!list || !list.length || !img) { el.classList.add('no-logo'); return; }
      list = list.map(function (p) { return /^(https?:|\/|\.\.\/)/.test(p) ? p : BASE + p; });
      var i = 0;
      img.onerror = function () {
        i += 1;
        if (i < list.length) { img.src = list[i]; return; }
        img.onerror = null;
        el.classList.add('no-logo');
      };
      img.src = list[0];
    });
  }

  /* 首页的 data-zh/data-en 文本切换。data-en 缺省时保留中文，不吞内容。 */
  function swapText() {
    if (document.body.classList.contains('topic-page')) return;
    document.querySelectorAll('[data-zh]').forEach(function (el) {
      var zh = el.getAttribute('data-zh');
      var en = el.getAttribute('data-en');
      el.textContent = lang === 'en' ? (en || zh) : zh;
    });
    document.querySelectorAll('[data-zh-placeholder]').forEach(function (el) {
      var zh = el.getAttribute('data-zh-placeholder');
      var en = el.getAttribute('data-en-placeholder');
      el.placeholder = lang === 'en' ? (en || zh) : zh;
    });
    document.title = lang === 'en' ? TITLE_EN : TITLE_ZH;
  }

  function fillUpdated() {
    var el = document.getElementById('footer-updated');
    var cat = window.AISECWIKI_CATALOG;
    var updated = (cat && cat.updated) || (window.AISECPEDIA && window.AISECPEDIA.updated);
    if (!el || !updated) return;
    el.textContent = (lang === 'en' ? 'Updated ' : '更新于 ') + updated;
  }

  function applyLang() {
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    root.setAttribute('data-lang', lang);
    var lb = document.getElementById('lang-toggle');
    if (lb) lb.textContent = lang === 'en' ? '中' : 'EN';
    swapText();
    fillUpdated();
    if (homeList) applyHome();
  }

  function applyTheme() {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a121f' : '#f3f5f9');
    var b = document.getElementById('theme-toggle');
    if (!b) return;
    b.innerHTML = theme === 'dark'
      ? '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"></circle><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="4.5"></line><line x1="12" y1="19.5" x2="12" y2="22"></line><line x1="2" y1="12" x2="4.5" y2="12"></line><line x1="19.5" y1="12" x2="22" y2="12"></line><line x1="4.9" y1="4.9" x2="6.7" y2="6.7"></line><line x1="17.3" y1="17.3" x2="19.1" y2="19.1"></line><line x1="4.9" y1="19.1" x2="6.7" y2="17.3"></line><line x1="17.3" y1="6.7" x2="19.1" y2="4.9"></line></g></svg>'
      : '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"></path></svg>';
  }

  var lb = document.getElementById('lang-toggle');
  if (lb) lb.addEventListener('click', function () {
    lang = lang === 'en' ? 'zh' : 'en';
    set('lang', lang);
    applyLang();
  });

  var tb = document.getElementById('theme-toggle');
  if (tb) tb.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    set('theme', theme);
    applyTheme();
  });

  var top = document.getElementById('to-top');
  if (top) top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── 顶栏搜索：在浏览器里合并完整数据，覆盖全部条目渲染命中结果 ──
     首页静态列表每个板块只展示前 N 张卡片，搜索不能只看 DOM；首次搜索时
     用 data/entries.js + data/site-catalog.js 按构建期同样的规则合并出完整
     AISecPedia 数据集，再用 assets/render.js 渲染命中的卡片。检索文本为
     中英双语，所以搜中文或英文都能命中同一条目，切换语言不改变结果。
     关闭时清空查询并回到当前分区；支持 /#search 直接打开、?q= 预填查询。 */
  var searchPanel = document.getElementById('search-panel');
  var searchToggle = document.getElementById('search-toggle');
  var searchInput = document.getElementById('search-input');
  var searchCount = document.getElementById('search-count');
  var searchClose = document.getElementById('search-close');
  var listEmpty = document.getElementById('list-empty');
  var searchResults = document.getElementById('search-results');

  /* ── 首页分区切换：左侧目录一次只显示一个分区 ──────────────
     首页 #list 里每个 .block 都带 data-sec，左侧 .topic-item[data-section]
     是切换器；同一分区在 zh / en 两个 data-lang-group 里各有一份，一起显隐。
     URL hash（#standards，兼容 #sec-standards）可直达；搜索时临时显示全部
     板块里命中的条目，清空或关闭搜索后回到当前分区。无 JS 时 CSS 不隐藏，
     退化为原来的整页列表。 */
  var homeList = document.getElementById('list');
  var homeGroups = [];
  if (homeList) {
    Array.prototype.forEach.call(homeList.children, function (el) {
      if (el.hasAttribute('data-lang-group')) homeGroups.push(el);
    });
  }
  var homeTabs = homeList
    ? Array.prototype.slice.call(document.querySelectorAll('#topics .topic-item[data-section]'))
    : [];
  var homeSecs = [];
  homeTabs.forEach(function (t) {
    var s = t.getAttribute('data-section');
    if (s && homeSecs.indexOf(s) < 0) homeSecs.push(s);
  });
  var homeDefault = homeSecs[0] || '';
  var homeActive = homeDefault;

  var searchEngine = null;
  var searchEngineFailed = false;

  function buildSearchEngine() {
    if (searchEngine) return searchEngine;
    if (searchEngineFailed || !homeList || !searchResults) return null;
    var api = window.AISECPEDIARender;
    var A = window.AISECPEDIA;
    var C = window.AISECWIKI_CATALOG || { sections: [], entries: [] };
    if (!api || typeof api.create !== 'function' || !A) {
      searchEngineFailed = true;
      return null;
    }
    var D = {
      updated: A.updated || '',
      sections: (A.sections || []).map(function (s) { return Object.assign({}, s); }),
      entries: (A.entries || []).map(function (e) { return Object.assign({}, e); })
    };
    if (C.updated && (!D.updated || C.updated > D.updated)) D.updated = C.updated;
    var byKey = {};
    D.sections.forEach(function (s) { if (s && s.key) byKey[s.key] = s; });
    (C.sections || []).forEach(function (s) {
      if (!s || !s.key) return;
      if (byKey[s.key]) Object.assign(byKey[s.key], s);
      else {
        var copy = Object.assign({}, s);
        D.sections.push(copy);
        byKey[s.key] = copy;
      }
    });
    var names = {};
    D.entries.forEach(function (e) { if (e && e.name) names[e.name] = 1; });
    (C.entries || []).forEach(function (e) {
      if (!e || !e.name || names[e.name]) return;
      var copy = Object.assign({}, e);
      D.entries.push(copy);
      names[e.name] = 1;
    });
    var standards = null;
    var datasets = null;
    var resIdx = -1;
    D.sections.forEach(function (s, i) {
      if (s.key === 'standards') standards = s;
      else if (s.key === 'datasets') datasets = s;
      else if (s.key === 'resources') resIdx = i;
    });
    if (!standards || !datasets) {
      searchEngineFailed = true;
      return null;
    }
    D.entries.forEach(function (e) {
      if (e.section !== 'resources') return;
      e.section = (e.tags || []).indexOf('标准') >= 0 ? 'standards' : 'datasets';
    });
    var rest = D.sections.filter(function (s) {
      return s.key !== 'resources' && s.key !== 'standards' && s.key !== 'datasets';
    });
    var at = resIdx < 0 ? 0 : resIdx;
    D.sections = rest.slice(0, at).concat([standards, datasets], rest.slice(at));
    var RZ = api.create(D, function () { return { lang: 'zh', sec: 'all', sort: 'default' }; });
    var RE = api.create(D, function () { return { lang: 'en', sec: 'all', sort: 'default' }; });
    searchEngine = {
      RZ: RZ,
      RE: RE,
      items: RZ.ALL.map(function (e) {
        return { e: e, hay: RZ.searchText(e).toLowerCase() };
      })
    };
    return searchEngine;
  }

  function clearSearchResults() {
    if (!searchResults) return;
    searchResults.hidden = true;
    searchResults.textContent = '';
  }

  function renderSearchResults(q) {
    var engine = buildSearchEngine();
    if (!engine) return 0;
    var tokens = q.split(/\s+/);
    var matches = [];
    engine.items.forEach(function (it) {
      var ok = tokens.every(function (tk) { return it.hay.indexOf(tk) >= 0; });
      if (ok) matches.push(it.e);
    });
    if (!matches.length) {
      clearSearchResults();
      return 0;
    }
    var opts = { noSectionId: true };
    searchResults.innerHTML =
      '<div data-lang-group="zh">' + engine.RZ.blocksHtml(matches, opts).html + '</div>' +
      '<div data-lang-group="en">' + engine.RE.blocksHtml(matches, opts).html + '</div>';
    searchResults.hidden = false;
    mountLogos();
    return matches.length;
  }

  function sectionFromHash(h) {
    var m = /^#(?:sec-)?([a-z0-9-]+)$/i.exec(h || '');
    if (!m) return '';
    var k = m[1].toLowerCase();
    return homeSecs.indexOf(k) >= 0 ? k : '';
  }
  if (homeList) {
    var h0 = sectionFromHash(location.hash);
    if (h0) homeActive = h0;
  }

  function homeQuery() {
    return String((searchInput && searchInput.value) || '').trim().toLowerCase();
  }

  function scrollToList() {
    var all = document.getElementById('all');
    if (!all) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    all.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  function applyHome(raw) {
    if (!homeList) return;
    var q = String(raw === undefined ? homeQuery() : raw).trim().toLowerCase();
    var n = 0;
    if (q) {
      root.setAttribute('data-home-sec', 'all');
      homeGroups.forEach(function (g) { g.hidden = true; });
      n = renderSearchResults(q);
    } else {
      clearSearchResults();
      homeGroups.forEach(function (g) { g.hidden = false; });
      homeList.querySelectorAll('.block').forEach(function (b) {
        b.hidden = b.getAttribute('data-sec') !== homeActive;
      });
      root.setAttribute('data-home-sec', homeActive || 'all');
    }
    homeTabs.forEach(function (t) {
      if (t.getAttribute('data-section') === homeActive) t.setAttribute('aria-current', 'true');
      else t.removeAttribute('aria-current');
    });
    if (listEmpty) listEmpty.hidden = !(q && !n);
    if (searchCount) {
      searchCount.textContent = q
        ? (lang === 'en' ? n + (n === 1 ? ' match' : ' matches') : n + ' 个条目')
        : '';
    }
  }

  function applySearch(raw) {
    applyHome(raw);
  }

  function writeHomeHash(sec) {
    if (!sec || location.hash === '#' + sec) return;
    try { history.pushState(null, '', '#' + sec); }
    catch (e) { location.hash = sec; }
  }

  function setHomeSection(sec, scroll, updateHash) {
    if (!homeList || homeSecs.indexOf(sec) < 0) return;
    homeActive = sec;
    if (searchInput && searchInput.value) searchInput.value = '';
    if (searchPanel && !searchPanel.hidden) closeSearch();
    else applyHome('');
    if (updateHash) writeHomeHash(sec);
    if (scroll) scrollToList();
  }

  function syncHomeHash(scroll) {
    if (!homeList) return;
    var raw = location.hash || '';
    if (!raw) {
      if (homeActive !== homeDefault) setHomeSection(homeDefault, false, false);
      return;
    }
    if (raw === '#search') { openSearch(true); return; }
    var sec = sectionFromHash(raw);
    if (!sec) return;
    if (sec === homeActive && !homeQuery()) { applyHome(); return; }
    setHomeSection(sec, scroll, false);
  }

  homeTabs.forEach(function (t) {
    t.addEventListener('click', function (e) {
      var sec = t.getAttribute('data-section');
      if (!sec || homeSecs.indexOf(sec) < 0) return;
      e.preventDefault();
      if (drawerOpen()) setDrawer(false);
      setHomeSection(sec, true, true);
    });
  });
  window.addEventListener('hashchange', function () { syncHomeHash(true); });
  window.addEventListener('popstate', function () { syncHomeHash(true); });

  function openSearch(focus) {
    if (!searchPanel) return;
    searchPanel.hidden = false;
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'true');
    if (focus && searchInput) searchInput.focus();
  }

  function closeSearch() {
    if (!searchPanel || searchPanel.hidden) return;
    searchPanel.hidden = true;
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    if (searchInput) searchInput.value = '';
    applySearch('');
  }

  /* ── 窄屏导航菜单 ─────────────────────────────────────────
     980px 以下顶栏只留图标，文字链接（目录 / 开放数据 /
     主题入口）收进这张面板；点击外部、Esc 或选中链接后关闭。 */
  var navMenu = document.getElementById('nav-menu');
  var navMore = document.getElementById('nav-more');
  var navMq = window.matchMedia ? window.matchMedia('(min-width: 981px)') : null;

  function navMenuOpen() { return !!(navMenu && !navMenu.hidden); }
  function setNavMenu(open) {
    if (!navMenu || !navMore) return;
    navMenu.hidden = !open;
    navMore.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (navMore) navMore.addEventListener('click', function () {
    var open = !navMenuOpen();
    if (open) closeSearch();
    setNavMenu(open);
  });
  if (navMenu) {
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setNavMenu(false); });
    });
  }
  document.addEventListener('click', function (e) {
    if (!navMenuOpen()) return;
    if (navMenu.contains(e.target) || (navMore && navMore.contains(e.target))) return;
    setNavMenu(false);
  });
  if (navMq && navMq.addEventListener) {
    navMq.addEventListener('change', function (e) { if (e.matches) setNavMenu(false); });
  }

  if (searchToggle) searchToggle.addEventListener('click', function () {
    if (navMenuOpen()) setNavMenu(false);
    if (searchPanel.hidden) openSearch(true);
    else closeSearch();
  });
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchInput) searchInput.addEventListener('input', function () { applySearch(searchInput.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modalOpen()) { closeDetailModal(); return; }
      if (drawerOpen()) { setDrawer(false); return; }
      if (navMenuOpen()) { setNavMenu(false); return; }
      closeSearch();
      return;
    }
    if (modalOpen()) trapFocus(e, detailModalPanel);
    else if (drawerOpen()) trapFocus(e, wikiSide);
  });
  if (searchPanel && location.hash === '#search') openSearch(true);
  if (searchPanel && typeof URLSearchParams === 'function') {
    var q0 = new URLSearchParams(location.search).get('q');
    if (q0) { openSearch(false); searchInput.value = q0; applySearch(q0); }
  }

  /* GitHub star 数：api.github.com 拉取，localStorage 缓存 6 小时；失败保持
     hidden，按钮只显示图标 / 仓库名，不显示假数字。 */
  function mountStars() {
    var els = document.querySelectorAll('[data-gh-stars]');
    if (!els.length || !window.fetch) return;
    var TTL = 6 * 3600 * 1000;
    var repos = {};
    Array.prototype.forEach.call(els, function (el) { repos[el.getAttribute('data-gh-stars')] = 1; });
    Object.keys(repos).forEach(function (repo) {
      var key = 'aisecpedia-gh-' + repo;
      var fill = function (n) {
        if (typeof n !== 'number') return;
        var txt = n >= 10000 ? Math.round(n / 1000) + 'k' : n >= 1000 ? (Math.round(n / 100) / 10) + 'k' : String(n);
        Array.prototype.forEach.call(els, function (el) {
          if (el.getAttribute('data-gh-stars') === repo) { el.textContent = txt; el.hidden = false; }
        });
      };
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      if (cached && typeof cached.n === 'number' && Date.now() - cached.t < TTL) { fill(cached.n); return; }
      fetch('https://api.github.com/repos/' + repo, { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || typeof j.stargazers_count !== 'number') return;
          fill(j.stargazers_count);
          try { localStorage.setItem(key, JSON.stringify({ n: j.stargazers_count, t: Date.now() })); } catch (e) {}
        })
        .catch(function () {});
    });
  }

  /* ── 目录抽屉（窄屏） ──────────────────────────────────
     同一份 aside 在桌面端是 sticky 侧栏，<768px 时变成 off-canvas 抽屉：
     开合按钮、遮罩、ESC、焦点回落、滚动锁定都在这里；不复制 DOM。 */
  var wikiSide = document.getElementById('topics');
  var wikiToggle = document.getElementById('wiki-toggle');
  var wikiClose = document.getElementById('wiki-side-close');
  var wikiBackdrop = document.getElementById('wiki-side-backdrop');
  var lastDrawerTrigger = null;
  var drawerMq = window.matchMedia ? window.matchMedia('(max-width: 767px)') : null;

  function isDrawerMode() { return !!(drawerMq && drawerMq.matches); }
  function drawerOpen() { return !!(wikiSide && wikiSide.classList.contains('is-open')); }
  function modalOpen() { return !!(detailModal && !detailModal.hidden); }
  function syncLock() {
    document.body.classList.toggle('is-locked', drawerOpen() || modalOpen());
  }

  function setDrawer(open) {
    if (!wikiSide) return;
    if (open && !isDrawerMode()) return;
    if (open) {
      lastDrawerTrigger = document.activeElement;
      wikiSide.classList.add('is-open');
      wikiSide.removeAttribute('inert');
      wikiSide.setAttribute('aria-hidden', 'false');
      if (wikiBackdrop) wikiBackdrop.hidden = false;
      if (wikiToggle) wikiToggle.setAttribute('aria-expanded', 'true');
      syncLock();
      if (wikiClose) wikiClose.focus();
    } else {
      wikiSide.classList.remove('is-open');
      if (wikiBackdrop) wikiBackdrop.hidden = true;
      if (isDrawerMode()) {
        wikiSide.setAttribute('inert', '');
        wikiSide.setAttribute('aria-hidden', 'true');
      }
      if (wikiToggle) wikiToggle.setAttribute('aria-expanded', 'false');
      syncLock();
      if (lastDrawerTrigger && lastDrawerTrigger.focus) lastDrawerTrigger.focus();
      lastDrawerTrigger = null;
    }
  }

  function syncDrawerA11y() {
    if (!wikiSide) return;
    if (isDrawerMode()) {
      if (!drawerOpen()) {
        wikiSide.setAttribute('inert', '');
        wikiSide.setAttribute('aria-hidden', 'true');
      }
    } else {
      wikiSide.removeAttribute('inert');
      wikiSide.removeAttribute('aria-hidden');
      if (drawerOpen()) {
        wikiSide.classList.remove('is-open');
        if (wikiBackdrop) wikiBackdrop.hidden = true;
        if (wikiToggle) wikiToggle.setAttribute('aria-expanded', 'false');
        syncLock();
      }
    }
  }

  if (wikiToggle) wikiToggle.addEventListener('click', function () {
    if (drawerOpen()) setDrawer(false);
    else setDrawer(true);
  });
  if (wikiClose) wikiClose.addEventListener('click', function () { setDrawer(false); });
  if (wikiBackdrop) wikiBackdrop.addEventListener('click', function () { setDrawer(false); });

  /* 顶栏 / 页脚的「目录」在窄屏不再跳到被藏起来的 aside，而是直接开抽屉 */
  document.querySelectorAll('a[href="#topics"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!isDrawerMode()) return;
      e.preventDefault();
      if (!drawerOpen()) setDrawer(true);
    });
  });

  if (drawerMq && drawerMq.addEventListener) drawerMq.addEventListener('change', syncDrawerA11y);
  syncDrawerA11y();

  /* ── 详情弹窗（产品简介 / 学者详情） ────────────────────────
     卡片把本地化后的字段放在 data-detail 里；弹窗只做 textContent 填充，
     不拼 HTML。打开时锁滚动、焦点进弹窗，关闭时回到触发卡片。
     扩展字段（单位 / 职位 / 研究方向 / 代表性信息）为空时整行隐藏。 */
  var detailModal = document.getElementById('detail-modal');
  var detailModalPanel = detailModal ? detailModal.querySelector('.modal-panel') : null;
  var detailModalClose = document.getElementById('detail-modal-close');
  var detailTrigger = null;

  function fillDetailRow(id, value) {
    var row = document.getElementById('detail-modal-' + id + '-row');
    var dd = document.getElementById('detail-modal-' + id);
    if (!row || !dd) return;
    dd.textContent = '';
    var has = false;
    if (Array.isArray(value)) {
      var items = value.filter(function (x) { return typeof x === 'string' && x.trim(); });
      has = items.length > 0;
      if (has && id === 'highlights') {
        var ul = document.createElement('ul');
        ul.className = 'modal-highlight-list';
        items.forEach(function (x) {
          var li = document.createElement('li');
          li.textContent = x;
          ul.appendChild(li);
        });
        dd.appendChild(ul);
      } else if (has) {
        dd.textContent = items.join(lang === 'en' ? ', ' : '、');
      }
    } else {
      var s = typeof value === 'string' ? value.trim() : '';
      has = !!s;
      dd.textContent = s;
    }
    row.hidden = !has;
  }

  function openDetailModal(card, trigger) {
    if (!detailModal) return;
    var p;
    try { p = JSON.parse(card.getAttribute('data-detail') || '{}'); } catch (e) { return; }
    if (!p || !p.name) return;
    var kicker = document.getElementById('detail-modal-kicker');
    var title = document.getElementById('detail-modal-title');
    var sub = document.getElementById('detail-modal-sub');
    var tags = document.getElementById('detail-modal-tags');
    var intro = document.getElementById('detail-modal-intro');
    var fields = document.getElementById('detail-modal-fields');
    var link = document.getElementById('detail-modal-link');
    var linkLabel = document.getElementById('detail-modal-link-label');
    if (kicker) kicker.textContent = p.kicker || '';
    if (title) title.textContent = p.name;
    if (sub) {
      sub.textContent = p.sub || '';
      sub.hidden = !p.sub;
    }
    if (tags) {
      tags.textContent = '';
      (p.tags || []).forEach(function (g) {
        var s = document.createElement('span');
        s.className = 'tag';
        s.textContent = g;
        tags.appendChild(s);
      });
      tags.hidden = !(p.tags && p.tags.length);
    }
    if (intro) {
      intro.textContent = p.intro || '';
      intro.hidden = !p.intro;
    }
    var d = p.details || {};
    fillDetailRow('affiliation', d.affiliation);
    fillDetailRow('role', d.role);
    fillDetailRow('research', d.research);
    fillDetailRow('highlights', d.highlights);
    fillDetailRow('region', d.region);
    if (fields) fields.hidden = !fields.querySelector('.modal-field:not([hidden])');
    if (link) {
      link.href = p.url || '#';
      if (linkLabel) linkLabel.textContent = p.linkLabel || (lang === 'en' ? 'Visit website' : '访问主页');
      link.setAttribute('aria-label', (p.linkLabel || (lang === 'en' ? 'Visit website' : '访问主页')) + ' · ' + p.name);
    }
    detailTrigger = trigger || card.querySelector('.card-hit');
    detailModal.hidden = false;
    syncLock();
    if (detailModalClose) detailModalClose.focus();
  }

  function closeDetailModal() {
    if (!detailModal || detailModal.hidden) return;
    detailModal.hidden = true;
    syncLock();
    if (detailTrigger && detailTrigger.focus) detailTrigger.focus();
    detailTrigger = null;
  }

  document.addEventListener('click', function (e) {
    var hit = e.target && e.target.closest ? e.target.closest('.card-hit') : null;
    if (!hit) return;
    var card = hit.closest('.card-product, .card-scholar');
    if (!card) return;
    openDetailModal(card, hit);
  });
  if (detailModalClose) detailModalClose.addEventListener('click', closeDetailModal);
  if (detailModal) {
    detailModal.querySelectorAll('[data-modal-close]').forEach(function (el) {
      el.addEventListener('click', closeDetailModal);
    });
  }

  function trapFocus(e, box) {
    if (e.key !== 'Tab' || !box) return;
    var f = Array.prototype.filter.call(
      box.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null; }
    );
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* 首页 hero 统计数字：进入视口时从 0 滚到目标值；减少动态效果时保持静态终值。
     数字本身不带 data-zh/data-en，切换语言不会改写正在滚动的数值。 */
  function animateHeroCounters() {
    var nums = Array.prototype.slice.call(document.querySelectorAll('.hero-stat-n[data-count]'));
    if (!nums.length) return;
    var targetText = nums.map(function (el) { return el.getAttribute('data-count') || el.textContent; });
    var targets = targetText.map(function (t) { var n = parseInt(t, 10); return isNaN(n) ? 0 : n; });
    var settled = false;
    function settle() {
      if (settled) return;
      settled = true;
      nums.forEach(function (el, i) { el.textContent = targetText[i]; });
    }
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.requestAnimationFrame) { settle(); return; }
    nums.forEach(function (el) { el.textContent = '0'; });
    if (root.classList) root.classList.remove('hero-count-pending');
    var started = false;
    function run() {
      if (started) return;
      started = true;
      var stagger = 70;
      var duration = 1000;
      var start = null;
      function frame(now) {
        if (settled) return;
        if (start === null) start = now;
        var elapsed = now - start;
        var pending = false;
        for (var i = 0; i < nums.length; i += 1) {
          var local = elapsed - i * stagger;
          if (local <= 0) {
            nums[i].textContent = '0';
            pending = true;
          } else if (local >= duration) {
            nums[i].textContent = targetText[i];
          } else {
            var eased = 1 - Math.pow(1 - local / duration, 3);
            nums[i].textContent = String(Math.round(targets[i] * eased));
            pending = true;
          }
        }
        if (pending) window.requestAnimationFrame(frame);
        else settle();
      }
      window.requestAnimationFrame(frame);
      window.setTimeout(settle, duration + (nums.length - 1) * stagger + 250);
    }
    var stats = document.querySelector('.hero-stats');
    if (!stats) { run(); return; }
    var rect = stats.getBoundingClientRect();
    var inView = rect.width > 0 && rect.bottom > 0 && rect.top < (window.innerHeight || document.documentElement.clientHeight);
    if (inView || !('IntersectionObserver' in window)) { run(); return; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i += 1) {
        if (entries[i].isIntersecting) {
          io.disconnect();
          run();
          break;
        }
      }
    }, { threshold: 0.2 });
    io.observe(stats);
  }

  mountStars();
  mountLogos();
  applyLang();
  applyTheme();
  animateHeroCounters();
})();
