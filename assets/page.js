/* 全站唯一的浏览器端脚本：首页和主题页共用。站点是纯静态文档，内容全部预渲染，
   这里只做四件事：挂 logo、把 localStorage 里的主题/语言应用到 <html>、接上切换
   按钮、把页脚日期填上。不渲染任何内容。
 *
 * 两种双语文案的机制不一样：
 *   - 主题页：zh/en 两版文本都在 DOM 里，CSS 按 html[data-lang] 显隐（.i18n-*、
 *     [data-lang-group]），脚本不碰文本。
 *   - 首页：元素上带 data-zh / data-en 两个属性，由这里的 applyLang() 直接换
 *     textContent（整页静态生成，没有别的重绘途径）。 */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'aisecpedia';
  function get(k, fb) { try { return localStorage.getItem(KEY + '-' + k) || fb; } catch (e) { return fb; } }
  function set(k, v) { try { localStorage.setItem(KEY + '-' + k, v); } catch (e) {} }

  var lang = get('lang', 'zh');
  var theme = get('theme', window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  /* 站内相对路径的基准：topics/<key>.html 在深一层目录，统一补 ../；首页原样。
     file:// 打开的本地预览同样适用。 */
  var BASE = /\/topics\/[^/]*$/.test(location.pathname) ? '../' : '';

  var TITLE_ZH = document.title;
  var TITLE_EN = (document.body && document.body.getAttribute('data-title-en')) ||
    'AI Security Wiki｜Benchmarks, Attack Implementations & Datasets';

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
    if (!el || !window.AISECPEDIA || !window.AISECPEDIA.updated) return;
    el.textContent = (lang === 'en' ? 'Updated ' : '更新于 ') + window.AISECPEDIA.updated;
  }

  function applyLang() {
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    root.setAttribute('data-lang', lang);
    var lb = document.getElementById('lang-toggle');
    if (lb) lb.textContent = lang === 'en' ? '中' : 'EN';
    swapText();
    fillUpdated();
    var sp = document.getElementById('search-panel');
    var si = document.getElementById('search-input');
    if (sp && !sp.hidden && si) applySearch(si.value);
  }

  function applyTheme() {
    root.setAttribute('data-theme', theme);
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

  /* ── 顶栏搜索：只过滤已预渲染的卡片，不发请求、不渲染新内容 ──
     命中文本是卡片上的 data-search（中英双语），所以搜中文或英文都能
     命中同一条目，切换语言不改变结果。关闭时清空查询并恢复全部卡片；
     支持 /#search 直接打开、?q= 预填查询。 */
  var searchPanel = document.getElementById('search-panel');
  var searchToggle = document.getElementById('search-toggle');
  var searchInput = document.getElementById('search-input');
  var searchCount = document.getElementById('search-count');
  var searchClose = document.getElementById('search-close');
  var listEmpty = document.getElementById('list-empty');

  function applySearch(raw) {
    var list = document.getElementById('list');
    if (!list) return;
    var q = String(raw || '').trim().toLowerCase();
    var tokens = q ? q.split(/\s+/) : [];
    list.querySelectorAll('.card').forEach(function (c) {
      var hay = (c.getAttribute('data-search') || c.textContent || '').toLowerCase();
      var ok = tokens.every(function (tk) { return hay.indexOf(tk) >= 0; });
      c.hidden = !ok;
    });
    list.querySelectorAll('.block').forEach(function (b) {
      var any = Array.prototype.some.call(b.querySelectorAll('.card'), function (c) { return !c.hidden; });
      b.hidden = !any;
    });
    var group = list.querySelector('[data-lang-group="zh"]');
    var n = group ? group.querySelectorAll('.card:not([hidden])').length : 0;
    if (listEmpty) listEmpty.hidden = !(q && !n);
    if (searchCount) {
      searchCount.textContent = q
        ? (lang === 'en' ? n + (n === 1 ? ' match' : ' matches') : n + ' 个条目')
        : '';
    }
  }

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

  if (searchToggle) searchToggle.addEventListener('click', function () {
    if (searchPanel.hidden) openSearch(true);
    else closeSearch();
  });
  if (searchClose) searchClose.addEventListener('click', closeSearch);
  if (searchInput) searchInput.addEventListener('input', function () { applySearch(searchInput.value); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSearch();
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

  mountStars();
  mountLogos();
  applyLang();
  applyTheme();
})();
