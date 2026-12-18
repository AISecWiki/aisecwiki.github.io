#!/usr/bin/env node
/* 把 data/entries.js 和 data/topics.json 预渲染成静态 HTML。
 *
 * 主站是纯静态文档：浏览器里只加载 data/entries.js 和 assets/page.js（切主题/语言、
 * 挂 logo、填日期），没有 SPA 状态，也没有运行时重绘。所有内容在构建期由本脚本写入：
 *
 *   1. #list 的卡片与「全部收录」目录头 —— 中英两版由 assets/render.js 各渲一次，
 *      同在 DOM 里，CSS 按 html[data-lang] 二选一。
 *   2. 条目级 JSON-LD —— ItemList + 每条实体，tags 声明成 knowsAbout、
 *      post 声明成 subjectOf、github 声明成 sameAs / codeRepository。
 *      爬虫不执行 JS，静态 <head> 里必须有结构化数据。
 *   3. 首页的「目录」—— data/topics.json 里的问题域索引（PRERENDER:TOPICS），
 *      排在 hero 与收录目录之间。
 *   4. topics/<key>.html 主题页 —— 独立的静态文档，不放任何 SPA 代码：
 *      zh/en 两版卡片都在 DOM 里（CSS 按 data-lang 二选一），自带 assets/page.js
 *      处理主题/语言切换和 logo 挂载；JSON-LD 是 CollectionPage + BreadcrumbList
 *      + ItemList；sitemap.xml 里的 PRERENDER:TOPICS 块同步收录。
 *
 * topics.json 是站点侧的策展层，AISecDB 保持纯数据：条目按 tags 自动归入主题，
 * 也可以用 sections 限定板块；新增条目只要带上对应标签就会出现在主题页里，
 * 不需要手工维护成员列表。
 *
 * 用法：改完 data/entries.js 或 data/topics.json 后跑一次
 *   node scripts/gen-static.js
 * 零依赖、不进构建流程，和 scripts/fetch-logos.sh 一个性质。
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const INDEX = path.join(ROOT, 'index.html');
const OPEN_DATA = path.join(ROOT, 'open-data.html');
const SITEMAP = path.join(ROOT, 'sitemap.xml');
const TOPICS_SRC = path.join(ROOT, 'data', 'topics.json');
const CATALOG_SRC = path.join(ROOT, 'data', 'site-catalog.js');
const TOPICS_DIR = path.join(ROOT, 'topics');
const SITE = 'https://aisecwiki.github.io/';

/* GitHub 仓库入口：org 已从 AISecpedia 改名为 AISecWiki（旧链接会被 301 到新址）。
   star 数由 page.js 从 api.github.com 拉取并本地缓存，构建期不写死。 */
const GH_REPOS = { site: 'AISecWiki/aisecwiki.github.io', data: 'AISecWiki/AISecDB' };
/* 首页每个分类固定展示的卡片数；完整列表进入对应主题页，顶栏搜索仍覆盖全部条目。 */
const HOME_SECTION_LIMIT = 12;
const OSS_EXT = '<svg class="oss-ext" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

/* 页脚「开源项目」强调卡：整块做成浮起的面板，比其余发丝线栏目明显一档。
   星标仍由 assets/page.js 按 data-gh-stars 拉 api.github.com，拉不到时只是
   少一枚角标，行高与布局不变。P 是页面到站点根的相对前缀。 */
function ossCardHtml(P) {
  const rows = [
    [GH_REPOS.site, 'aisecwiki.github.io',
      '本站源码与全部收录数据：纯静态、零构建依赖，可以直接 fork 出一份自己的百科。',
      'The site itself and every curated entry: fully static with no build step, ready to fork into your own wiki.'],
    [GH_REPOS.data, 'AISecDB',
      '站点背后的结构化数据集，覆盖标准、评测集、网络安全专用模型、工具、学者、期刊与会议，以 MIT 许可开放复用。',
      'The structured dataset behind the site — standards, benchmarks, cyber security models, tools, scholars, journals and conferences, open under MIT.'],
    ['We5ter/Scanners-Box', 'Scanners-Box',
      '本站作者维护的另一份开源安全工具矩阵，收录渗透、审计与 AI 智能体可调用的安全工具。',
      'Another arsenal by this site’s author: a curated matrix of security tooling for testers, enterprises and AI agents.']
  ];
  return '    <div class="footer-col footer-oss">\n' +
    '      <div class="oss-card">\n' +
    '        <div class="oss-head">\n' +
    '          <span class="oss-mark" aria-hidden="true">' + GH_ICON + '</span>\n' +
    '          <span class="oss-title"><span class="i18n-zh">开源项目</span><span class="i18n-en">Open source</span></span>\n' +
    '          <span class="oss-badge"><span class="i18n-zh">3 个仓库</span><span class="i18n-en">3 repos</span></span>\n' +
    '        </div>\n' +
    '        <div class="oss-list">\n' +
    rows.map(function (r) {
      return '          <a class="oss-item" href="https://github.com/' + r[0] + '" target="_blank" rel="noopener noreferrer">\n' +
        '            <span class="oss-name">' + r[1] + OSS_EXT + '</span>\n' +
        '            <span class="gh-stars oss-stars" data-gh-stars="' + r[0] + '" hidden></span>\n' +
        '            <span class="oss-desc"><span class="i18n-zh">' + r[2] + '</span><span class="i18n-en">' + r[3] + '</span></span>\n' +
        '          </a>\n';
    }).join('') +
    '        </div>\n' +
    '        <p class="oss-foot"><span class="i18n-zh">数据与页面全部公开，欢迎提 Issue 与 PR。</span><span class="i18n-en">Data and pages are public — issues and pull requests welcome.</span> <a href="' + P + 'open-data.html"><span class="i18n-zh">查看开放数据 →</span><span class="i18n-en">Open data →</span></a></p>\n' +
    '      </div>\n' +
    '    </div>\n';
}

const GH_ICON = '<svg class="gh-mark" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.66 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path></svg>';

const SITEMAP_ICON = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 1.8v3.4M3 6.2h10M3 6.2v2.4M8 5.2v3.4M13 6.2v2.4M1.5 9.2h3v3.6h-3zM6.5 9.2h3v3.6h-3zM11.5 9.2h3v3.6h-3z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const LINK_ICON = '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2.1-2.1a2.6 2.6 0 1 0-3.7-3.7l-1 1M9.4 6.6a2.6 2.6 0 0 0-3.7 0L3.6 8.7a2.6 2.6 0 1 0 3.7 3.7l1-1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const FOOT_ARROW = '<svg class="foot-arrow" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
const FOOT_EXT = '<svg class="foot-arrow foot-ext" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>';

/* 页脚次级栏目卡（站点地图 / 友情链接）：与「开源项目」卡同一套圆角与玻璃渐变，
   但描边中性、只用弱金点缀，层级低于开源卡。生成页用 .i18n-zh/.i18n-en 切语言。 */
function footerSitemapHtml(P) {
  return '    <nav class="footer-col footer-mod" aria-label="Sitemap / 站点地图">\n' +
    '      <div class="foot-card">\n' +
    '        <div class="foot-head">\n' +
    '          <span class="foot-mark" aria-hidden="true">' + SITEMAP_ICON + '</span>\n' +
    '          <span class="foot-title"><span class="i18n-zh">站点地图</span><span class="i18n-en">Sitemap</span></span>\n' +
    '        </div>\n' +
    '        <div class="foot-links">\n' +
    '          <a class="foot-link" href="' + P + '#topics"><span class="i18n-zh">目录</span><span class="i18n-en">Directory</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'topics/security-for-ai/"><span class="i18n-zh">AI 安全白皮书</span><span class="i18n-en">AI security whitepaper</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'open-data.html"><span class="i18n-zh">开放数据</span><span class="i18n-en">Open data</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'open-data.html#download"><span class="i18n-zh">开放数据下载</span><span class="i18n-en">Download data</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'submit.html"><span class="i18n-zh">提交收录</span><span class="i18n-en">Submit an entry</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'about.html"><span class="i18n-zh">关于我们</span><span class="i18n-en">About us</span>' + FOOT_ARROW + '</a>\n' +
    '          <a class="foot-link" href="' + P + 'contact.html"><span class="i18n-zh">联系我们</span><span class="i18n-en">Contact us</span>' + FOOT_ARROW + '</a>\n' +
    '        </div>\n' +
    '      </div>\n' +
    '    </nav>\n';
}

function footerFriendsHtml() {
  return '    <div class="footer-col footer-mod">\n' +
    '      <div class="foot-card">\n' +
    '        <div class="foot-head">\n' +
    '          <span class="foot-mark" aria-hidden="true">' + LINK_ICON + '</span>\n' +
    '          <span class="foot-title"><span class="i18n-zh">友情链接</span><span class="i18n-en">Friends</span></span>\n' +
    '        </div>\n' +
    '        <div class="foot-links">\n' +
    '          <a class="foot-link" href="https://we5ter.github.io/" target="_blank" rel="noopener noreferrer"><span>西风微雨 · Wester\'s blog</span>' + FOOT_EXT + '</a>\n' +
    '        </div>\n' +
    '      </div>\n' +
    '    </div>\n';
}

/* entries.js 是 <script> 而不是 JSON（为了让 file:// 双击也能跑，见该文件头注释），
   所以这里 shim 一个 window 再执行，而不是自己写一套 JS 字面量解析器。 */
function loadData() {
  const src = fs.readFileSync(path.join(ROOT, 'data', 'entries.js'), 'utf8');
  const win = {};
  new Function('window', src)(win);
  if (!win.AISECPEDIA) throw new Error('data/entries.js 没有设置 window.AISECPEDIA');
  return win.AISECPEDIA;
}

/* 站点侧补充目录：标准/框架与 AI 安全工具。与 AISecDB 快照分开维护，
   每次构建时合并，pull-data.js 覆盖 entries.js 不会冲掉这里的内容。 */
function loadCatalog() {
  if (!fs.existsSync(CATALOG_SRC)) return { updated: '', sections: [], entries: [] };
  const src = fs.readFileSync(CATALOG_SRC, 'utf8');
  const win = {};
  new Function('window', src)(win);
  const C = win.AISECWIKI_CATALOG;
  if (!C) throw new Error('data/site-catalog.js 没有设置 window.AISECWIKI_CATALOG');
  return {
    updated: C.updated || '',
    sections: Array.isArray(C.sections) ? C.sections : [],
    entries: Array.isArray(C.entries) ? C.entries : []
  };
}

function mergeCatalog(D, C) {
  const byKey = new Map(D.sections.map(function (s) { return [s.key, s]; }));
  C.sections.forEach(function (s) {
    if (byKey.has(s.key)) Object.assign(byKey.get(s.key), s);
    else { D.sections.push(s); byKey.set(s.key, s); }
  });
  const names = new Set(D.entries.map(function (e) { return e.name; }));
  C.entries.forEach(function (e) {
    if (names.has(e.name)) {
      console.warn('  warn: site-catalog 条目与 AISecDB 重名，已跳过: ' + e.name);
      return;
    }
    D.entries.push(e);
    names.add(e.name);
  });
  if (C.updated && (!D.updated || C.updated > D.updated)) D.updated = C.updated;
  return D;
}

/* AISecDB 的 resources 把标准与数据集混在一个板块里；站点展示层按「标准」
   标签把它拆成 standards / datasets 两个板块。data/entries.js 是 pull-data.js
   的只读快照，保持原样，这里只改本次构建内存中的 section 与板块表。 */
function splitResources(D) {
  const standards = D.sections.find(function (s) { return s.key === 'standards'; });
  const datasets = D.sections.find(function (s) { return s.key === 'datasets'; });
  if (!standards || !datasets) throw new Error('data/site-catalog.js 缺少 standards / datasets 板块定义');
  const idx = D.sections.findIndex(function (s) { return s.key === 'resources'; });
  D.entries.forEach(function (e) {
    if (e.section !== 'resources') return;
    e.section = (e.tags || []).indexOf('标准') >= 0 ? 'standards' : 'datasets';
  });
  const rest = D.sections.filter(function (s) {
    return s.key !== 'resources' && s.key !== 'standards' && s.key !== 'datasets';
  });
  const at = idx < 0 ? 0 : idx;
  D.sections = rest.slice(0, at).concat([standards, datasets], rest.slice(at));
  return D;
}

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

/* 板块 → schema.org 类型 */
const SCHEMA_TYPE = {
  standards: 'CreativeWork',
  datasets: 'Dataset',
  'cyber-models': 'SoftwareApplication',
  scholars: 'Person',
  journals: 'Periodical',
  conferences: 'Event',
  redteam: 'SoftwareApplication'
};

function entryType(e) {
  return SCHEMA_TYPE[e.section] || 'CreativeWork';
}

function slug(name, used) {
  const base = String(name).toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'entry';
  let id = base;
  for (let n = 2; used.has(id); n++) id = base + '-' + n;
  used.add(id);
  return id;
}

function buildLd(ALL) {
  const used = new Set();
  const items = [];
  const entities = ALL.map(function (e, i) {
    const id = '#' + slug(e.name, used);
    items.push({ '@type': 'ListItem', position: i + 1, item: { '@id': id } });

    const type = entryType(e);
    const node = { '@type': type, '@id': id, name: e.name, url: e.url };
    if (e.name_en) node.alternateName = e.name_en;
    const d = e.kind === 'product' ? (e.intro || e.desc) : (e.desc || e.desc_en);
    if (d) node.description = d;
    if (e.publisher) node.publisher = { '@type': 'Organization', name: e.publisher };
    if (e.vendor) node.brand = { '@type': 'Brand', name: e.vendor };
    if (e.section === 'redteam' || e.section === 'cyber-models') node.applicationCategory = 'SecurityApplication';
    /* tags 是图谱里的边：同一标签下的文章、标准、数据集因此互相关联 */
    if (e.tags && e.tags.length) node.knowsAbout = e.tags.slice();
    if (e.github) {
      if (type === 'SoftwareSourceCode') node.codeRepository = e.github;
      else node.sameAs = [e.github];
    }
    /* post 是「关于这个条目的深度长文」，不是条目本身，所以是 subjectOf 而不是 url */
    if (e.post) node.subjectOf = { '@type': 'Article', url: e.post };
    return node;
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'ItemList',
      name: 'AI 安全百科',
      description: '收录的 AI 安全行业标准与规范、LLM评测数据集（评测基准、评测数据、攻击实现）、网络安全专用模型、学者、期刊、会议与 AI 安全工具。',
      url: SITE,
      numberOfItems: items.length,
      itemListElement: items
    }].concat(entities)
  };
}

/* 卡片之间插换行纯粹为了 diff 可读：#list 和 .grid 的子元素都是块级 / flex item，
   中间只含空白的文本节点不参与布局。 */
function readable(html) {
  return html
    .replace(/<section class="block"/g, '\n        <section class="block"')
    .replace(/<article class="card"/g, '\n          <article class="card"');
}

function inject(file, name, content, indent) {
  const re = new RegExp(
    '(<!-- PRERENDER:' + name + ':START[\\s\\S]*?-->)([\\s\\S]*?)(<!-- PRERENDER:' + name + ':END -->)'
  );
  if (!re.test(file)) throw new Error('找不到 PRERENDER:' + name + ' 标记');
  return file.replace(re, function (_, start, _old, end) {
    return start + '\n' + content + '\n' + (indent == null ? '      ' : indent) + end;
  });
}

/* 开放数据页（open-data.html）的概览：按站点实际构建后的板块统计，
   与首页目录保持一致（含站点补充目录合并、resources 拆分后的结果）。 */
function openDataOverview(D) {
  const counts = {};
  D.entries.forEach(function (e) { counts[e.section] = (counts[e.section] || 0) + 1; });
  const updated = D.updated || '';
  const stat = function (v, zh, en) {
    return '    <div class="open-stat"><b>' + esc(String(v)) + '</b>' +
      '<span data-zh="' + esc(zh) + '" data-en="' + esc(en) + '">' + esc(zh) + '</span></div>';
  };
  const secs = D.sections.map(function (x) {
    const zh = x.zh || x.key;
    const en = x.en || zh;
    return '    <div class="open-sec"><span data-zh="' + esc(zh) + '" data-en="' + esc(en) + '">' + esc(zh) + '</span>' +
      '<span class="open-sec-n">' + (counts[x.key] || 0) + '</span></div>';
  }).join('\n');
  const introZh = '本站收录的板块与条目数，与首页目录一致；完整 AISecDB 数据集与 Schema 可从下方下载。';
  const introEn = 'Sections and entry counts across the site, matching the homepage directory; the full AISecDB dataset and schema are available for download below.';
  return [
    '  <section class="open-section" aria-label="开放数据概览 / Open data overview">',
    '    <div class="open-stats">',
    stat(D.entries.length, '条目总数', 'entries'),
    stat(D.sections.length, '板块', 'sections'),
    stat('MIT', '许可', 'license'),
    stat(updated, '更新日期', 'updated'),
    '    </div>',
    '    <h2 class="open-section-title"><span data-zh="板块构成" data-en="Sections">板块构成</span></h2>',
    '    <p class="open-section-intro"><span data-zh="' + esc(introZh) + '" data-en="' + esc(introEn) + '">' + esc(introZh) + '</span></p>',
    '    <div class="open-sections">',
    secs,
    '    </div>',
    '  </section>'
  ].join('\n');
}

function openDataMeta(D) {
  const updated = D.updated || '';
  const zh = [D.entries.length + ' 个条目', D.sections.length + ' 个板块', 'MIT 许可'];
  const en = [D.entries.length + ' entries', D.sections.length + (D.sections.length === 1 ? ' section' : ' sections'), 'MIT license'];
  if (updated) {
    zh.push('更新于 ' + updated);
    en.push('Updated ' + updated);
  }
  return '<span data-zh="' + esc(zh.join(' · ')) + '" data-en="' + esc(en.join(' · ')) + '">' + esc(zh.join(' · ')) + '</span>';
}

/* ── 目录（data/topics.json） ───────────────────────────── */

function loadTopics() {
  if (!fs.existsSync(TOPICS_SRC)) return { updated: '', topics: [], redirects: [] };
  const x = JSON.parse(fs.readFileSync(TOPICS_SRC, 'utf8'));
  return {
    updated: x.updated || '',
    topics: Array.isArray(x.topics) ? x.topics : [],
    redirects: Array.isArray(x.redirects) ? x.redirects : []
  };
}

/* 主题成员由板块与标签共同决定：sections 可选，用来把主题限定在特定板块；
   和主题任一标签相交即收录，命中 exclude_tags 的条目则排除。策展意图落在
   板块与标签上，不在成员名单里 —— 这样数据集加了新条目，主题页自动跟进。 */
function memberOf(T, ALL) {
  const exclude = T.exclude_tags || [];
  return ALL.filter(function (e) {
    if (T.sections && T.sections.indexOf(e.section) < 0) return false;
    const tags = e.tags || [];
    if (exclude.length && tags.some(function (g) { return exclude.indexOf(g) >= 0; })) return false;
    return tags.some(function (g) { return T.tags.indexOf(g) >= 0; });
  });
}

function validateTopics(topics, ALL) {
  const errs = [];
  const warns = [];
  const keys = new Set();
  const tagsInData = new Set();
  ALL.forEach(function (e) { (e.tags || []).forEach(function (t) { tagsInData.add(t); }); });
  const sectionsInData = new Set(ALL.map(function (e) { return e.section; }));
  const names = new Set(ALL.map(function (e) { return e.name; }));

  topics.forEach(function (T, i) {
    const at = 'topics[' + i + ']';
    if (!T || !T.key) { errs.push(at + ' 缺 key'); return; }
    if (!/^[a-z][a-z0-9-]*$/.test(T.key)) errs.push(at + ' key 不符合 ^[a-z][a-z0-9-]*$: ' + T.key);
    if (keys.has(T.key)) errs.push('主题 key 重复: ' + T.key);
    else keys.add(T.key);
    if (!T.zh) errs.push(at + ' 缺 zh');
    if (!Array.isArray(T.tags) || !T.tags.length) {
      errs.push(T.key + ': tags 必须是非空数组');
    } else {
      T.tags.forEach(function (t) {
        if (!tagsInData.has(t)) warns.push(T.key + ': 标签「' + t + '」在当前数据集里没有条目使用');
      });
    }
    if (T.sections !== undefined) {
      if (!Array.isArray(T.sections) || !T.sections.length) {
        errs.push(T.key + ': sections 必须是非空数组');
      } else {
        T.sections.forEach(function (s) {
          if (!sectionsInData.has(s)) errs.push(T.key + ': 板块「' + s + '」在当前数据集里不存在');
        });
      }
    }
    if (T.exclude_tags !== undefined) {
      if (!Array.isArray(T.exclude_tags)) errs.push(T.key + ': exclude_tags 必须是数组');
      else T.exclude_tags.forEach(function (t) {
        if (!tagsInData.has(t)) warns.push(T.key + ': exclude_tags 标签「' + t + '」在当前数据集里没有条目使用');
      });
    }
    if (T.chapters !== undefined) {
      if (!Array.isArray(T.chapters) || !T.chapters.length) {
        errs.push(T.key + ': chapters 必须是非空数组');
      } else {
        const chIds = new Set();
        T.chapters.forEach(function (ch, j) {
          const at2 = T.key + '.chapters[' + j + ']';
          if (!ch || !ch.title_zh) { errs.push(at2 + ' 缺 title_zh'); return; }
          if (ch.id && !/^[a-z][a-z0-9-]*$/.test(ch.id)) errs.push(at2 + ' id 不符合 ^[a-z][a-z0-9-]*$: ' + ch.id);
          if (ch.id && chIds.has(ch.id)) errs.push(T.key + ': chapter id 重复: ' + ch.id);
          else if (ch.id) chIds.add(ch.id);
          (ch.entries || []).forEach(function (n) {
            if (!names.has(n)) warns.push(at2 + ': 条目「' + n + '」不在数据集里，已跳过');
          });
        });
      }
    }
    if (T.subgroups !== undefined) {
      if (!Array.isArray(T.subgroups) || !T.subgroups.length) {
        errs.push(T.key + ': subgroups 必须是非空数组');
      } else {
        const gIds = new Set();
        (T.chapters || []).forEach(function (ch) { if (ch && ch.id) gIds.add(ch.id); });
        T.subgroups.forEach(function (g, j) {
          const at2 = T.key + '.subgroups[' + j + ']';
          if (!g || !g.id || !g.zh) { errs.push(at2 + ' 缺 id 或 zh'); return; }
          if (!/^[a-z][a-z0-9-]*$/.test(g.id)) errs.push(at2 + ' id 不符合 ^[a-z][a-z0-9-]*$: ' + g.id);
          if (gIds.has(g.id)) errs.push(T.key + ': subgroup id 重复: ' + g.id);
          else gIds.add(g.id);
          if (!Array.isArray(g.tags) || !g.tags.length) {
            errs.push(at2 + ': tags 必须是非空数组');
          } else {
            g.tags.forEach(function (t) {
              if (!tagsInData.has(t)) warns.push(at2 + ': 标签「' + t + '」在当前数据集里没有条目使用');
            });
          }
          if (g.sections !== undefined) {
            if (!Array.isArray(g.sections) || !g.sections.length) {
              errs.push(at2 + ': sections 必须是非空数组');
            } else {
              g.sections.forEach(function (s) {
                if (!sectionsInData.has(s)) errs.push(at2 + ': 板块「' + s + '」在当前数据集里不存在');
              });
            }
          }
          if (g.exclude_tags !== undefined) {
            if (!Array.isArray(g.exclude_tags)) errs.push(at2 + ': exclude_tags 必须是数组');
            else g.exclude_tags.forEach(function (t) {
              if (!tagsInData.has(t)) warns.push(at2 + ': exclude_tags 标签「' + t + '」在当前数据集里没有条目使用');
            });
          }
        });
      }
    }
  });
  return { errs: errs, warns: warns };
}

function validateRedirects(redirects, topics) {
  const errs = [];
  const keys = new Set(topics.map(function (T) { return T.key; }));
  const seen = new Set();
  redirects.forEach(function (r, i) {
    const at = 'redirects[' + i + ']';
    if (!r || !r.from) { errs.push(at + ' 缺 from'); return; }
    if (!/^[a-z][a-z0-9-]*$/.test(r.from)) errs.push(at + ' from 不符合 ^[a-z][a-z0-9-]*$: ' + r.from);
    if (keys.has(r.from)) errs.push(at + ' from 与主题 key 冲突: ' + r.from);
    if (seen.has(r.from)) errs.push(at + ' from 重复: ' + r.from);
    else seen.add(r.from);
    if (!r.to || typeof r.to !== 'string') { errs.push(at + ' 缺 to'); return; }
    if (/["'<>\\\s]/.test(r.to) || /^[a-z]+:/.test(r.to) || r.to.charAt(0) === '/') {
      errs.push(at + ' to 必须是站内相对路径: ' + r.to);
      return;
    }
    const targetKey = r.to.split('#')[0].replace(/\/$/, '').split('/')[0].replace(/\.html$/, '');
    if (!keys.has(targetKey)) errs.push(at + ' to 指向的主题不存在: ' + r.to);
  });
  return { errs: errs, warns: [] };
}

/* 详情弹窗：首页、主题页的产品简介与学者详情共用同一套 DOM，脚本在 assets/page.js。
   内容由卡片上的 data-detail 填充；学者扩展字段的行先留在这里，值为空时由
   page.js 整行隐藏。这里只保留空壳与可访问性属性。 */
function modalHtml() {
  return '<div class="modal" id="detail-modal" hidden>\n' +
'  <div class="modal-backdrop" data-modal-close></div>\n' +
'  <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="detail-modal-title" aria-describedby="detail-modal-intro">\n' +
'    <button class="modal-close" id="detail-modal-close" type="button" aria-label="关闭 / Close">\n' +
'      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></svg>\n' +
'    </button>\n' +
'    <p class="modal-kicker" id="detail-modal-kicker"></p>\n' +
'    <h2 class="modal-title" id="detail-modal-title"></h2>\n' +
'    <p class="modal-vendor" id="detail-modal-sub"></p>\n' +
'    <div class="modal-tags" id="detail-modal-tags"></div>\n' +
'    <p class="modal-intro" id="detail-modal-intro"></p>\n' +
'    <dl class="modal-fields" id="detail-modal-fields">\n' +
'      <div class="modal-field" id="detail-modal-affiliation-row" hidden>\n' +
'        <dt><span class="i18n-zh">单位</span><span class="i18n-en">Affiliation</span></dt>\n' +
'        <dd id="detail-modal-affiliation"></dd>\n' +
'      </div>\n' +
'      <div class="modal-field" id="detail-modal-role-row" hidden>\n' +
'        <dt><span class="i18n-zh">职位</span><span class="i18n-en">Role</span></dt>\n' +
'        <dd id="detail-modal-role"></dd>\n' +
'      </div>\n' +
'      <div class="modal-field" id="detail-modal-research-row" hidden>\n' +
'        <dt><span class="i18n-zh">研究方向</span><span class="i18n-en">Research areas</span></dt>\n' +
'        <dd id="detail-modal-research"></dd>\n' +
'      </div>\n' +
'      <div class="modal-field" id="detail-modal-highlights-row" hidden>\n' +
'        <dt><span class="i18n-zh">代表性信息</span><span class="i18n-en">Highlights</span></dt>\n' +
'        <dd id="detail-modal-highlights"></dd>\n' +
'      </div>\n' +
'      <div class="modal-field" id="detail-modal-region-row" hidden>\n' +
'        <dt><span class="i18n-zh">地区</span><span class="i18n-en">Region</span></dt>\n' +
'        <dd id="detail-modal-region"></dd>\n' +
'      </div>\n' +
'    </dl>\n' +
'    <a class="modal-link" id="detail-modal-link" href="#" target="_blank" rel="noopener noreferrer">\n' +
'      <span id="detail-modal-link-label"></span>\n' +
'      <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
'    </a>\n' +
'  </div>\n' +
'</div>';
}

/* 首页左侧的目录：每个问题域一条索引，放进 aside；
   窄屏时同一块内容变成抽屉，不另生成一份 DOM。
   topics.json 里标了 nav 的主题改挂在顶栏，这里只列剩下的。 */
function topicBand(info) {
  const shown = info.filter(function (x) { return !x.T.nav; });
  const items = shown.map(function (x, i) {
    const T = x.T;
    const num = String(i + 1).padStart(2, '0');
    /* 书本式主题按章节计数，其余按收录条目数 */
    const cnt = T.chapters && T.chapters.length
      ? { zh: T.chapters.length + ' 章', en: T.chapters.length + (T.chapters.length === 1 ? ' chapter' : ' chapters') }
      : { zh: x.members.length + ' 条', en: String(x.members.length) };
    /* 单一板块的主题在首页充当分区切换器：点一下切到对应板块，hash 可直达；
       多板块/书本式主题仍跳到独立的主题页。 */
    const sec = (!T.chapters || !T.chapters.length) &&
      Array.isArray(T.sections) && T.sections.length === 1 ? T.sections[0] : '';
    const href = sec ? '#' + sec
      : (T.chapters && T.chapters.length ? 'topics/' + T.key + '/' : 'topics/' + T.key + '.html');
    return '    <a class="topic-item" href="' + esc(href) + '"' +
        (sec ? ' data-section="' + esc(sec) + '"' : '') + '>\n' +
      '      <span class="topic-item-top">' +
        '<span class="topic-item-num">' + num + '</span>' +
        '<span class="topic-item-name" data-zh="' + esc(T.zh) + '" data-en="' + esc(T.en || T.zh) + '">' + esc(T.zh) + '</span>' +
        '<span class="topic-item-cnt" data-zh="' + esc(cnt.zh) + '" data-en="' + esc(cnt.en) + '">' + esc(cnt.zh) + '</span>' +
      '</span>\n' +
    '    </a>';
  }).join('\n');

  const hintZh = shown.length + ' 个主题 · 点击切换分区';
  const hintEn = shown.length + (shown.length === 1 ? ' topic' : ' topics') + ' · click to switch section';
  return '  <div class="topics">\n' +
    '    <p class="topics-hint" data-zh="' + esc(hintZh) + '" data-en="' + esc(hintEn) + '">' + esc(hintZh) + '</p>\n' +
    '    <div class="topics-grid">\n' +
    items + '\n' +
    '    </div>\n' +
    '  </div>';
}

/* 顶栏与窄屏菜单里的主题入口：topics.json 标了 nav 的主题按顺序生成，
   两处共用同一份配置，不手写链接。 */
function navTopicLinks(info) {
  return info.filter(function (x) { return x.T.nav; }).map(function (x) {
    const T = x.T;
    const href = T.chapters && T.chapters.length ? 'topics/' + T.key + '/' : 'topics/' + T.key + '.html';
    return '      <a class="nav-link nav-link-topic" href="' + esc(href) + '">\n' +
      '        <span data-zh="' + esc(T.zh) + '" data-en="' + esc(T.nav_en || T.en || T.zh) + '">' + esc(T.zh) + '</span>\n' +
      '      </a>';
  }).join('\n');
}

function navMenuLinks(info) {
  return info.filter(function (x) { return x.T.nav; }).map(function (x) {
    const T = x.T;
    const href = T.chapters && T.chapters.length ? 'topics/' + T.key + '/' : 'topics/' + T.key + '.html';
    return '        <a class="nav-menu-link" href="' + esc(href) + '">\n' +
      '          <span data-zh="' + esc(T.zh) + '" data-en="' + esc(T.nav_en || T.en || T.zh) + '">' + esc(T.zh) + '</span>\n' +
      '          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
      '        </a>';
  }).join('\n');
}

/* 主题页之间按「共享条目数」算相关度：主题的标签集基本互不重叠，
   但同一条目（如 Operant AI）会同时出现在多个主题里，这比标签更真实。 */
function relatedOf(info, i, n) {
  const mine = new Set(info[i].members.map(function (e) { return e.name; }));
  return info.map(function (o, j) {
    return { o: o, j: j, shared: o.members.filter(function (e) { return mine.has(e.name); }).length };
  }).filter(function (r) { return r.j !== i; })
    .sort(function (a, b) {
      return b.shared - a.shared || Math.abs(a.j - i) - Math.abs(b.j - i) || a.j - b.j;
    })
    .slice(0, n);
}

/* 主题页 hero 的强调色与自绘线稿插画：全部内联 SVG（currentColor），不加载外链图片 */
const TOPIC_ACCENTS = {
  'eval-redteam': '#2c5f8a',
  'standards': '#8c6520',
  'redteam-products': '#a8443a',
  'cyber-models': '#7b4b94',
  'scholars': '#5154a0',
  'journals': '#1f6b7d',
  'conferences': '#8a3f70',
  'security-for-ai': '#1c4e8a'
};

const TOPIC_ART = {
  'eval-redteam': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2">
            <circle cx="122" cy="100" r="72" opacity=".16"/>
            <circle cx="122" cy="100" r="48" opacity=".34"/>
            <circle cx="122" cy="100" r="24" opacity=".68"/>
            <circle cx="122" cy="100" r="6" fill="currentColor" stroke="none"/>
            <path d="M122 16v28M122 156v28M38 100h28M178 100h28" opacity=".45"/>
            <path d="M150 72l82-52" opacity=".6" stroke-linecap="round"/>
            <path d="M206 20l26-2-4 26" opacity=".6" stroke-linejoin="round"/>
          </g>
          <g stroke="currentColor" stroke-width="2" opacity=".55">
            <rect x="212" y="116" width="12" height="48" rx="3"/>
            <rect x="230" y="98" width="12" height="66" rx="3"/>
            <rect x="248" y="132" width="12" height="32" rx="3"/>
            <path d="M206 182h62" opacity=".5"/>
          </g>
          <g fill="currentColor" opacity=".7">
            <circle cx="56" cy="44" r="3"/>
            <circle cx="236" cy="48" r="3"/>
            <circle cx="52" cy="154" r="2.5"/>
          </g>
        </svg>`,
  'standards': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2">
            <path d="M74 24h88l40 40v112H74z" opacity=".55" stroke-linejoin="round"/>
            <path d="M162 24v40h40" opacity=".5" stroke-linejoin="round"/>
            <path d="M100 92h72M100 114h72M100 136h44" opacity=".32" stroke-linecap="round"/>
            <circle cx="206" cy="138" r="30" opacity=".7"/>
            <circle cx="206" cy="138" r="20" stroke-dasharray="3 5" opacity=".5"/>
            <path d="M194 138l8 8 16-18" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M196 166l-6 20 16-8 16 8-6-20" opacity=".55" stroke-linejoin="round"/>
          </g>
          <g fill="currentColor" opacity=".6">
            <circle cx="46" cy="56" r="3"/>
            <circle cx="234" cy="44" r="3"/>
            <circle cx="42" cy="164" r="2.5"/>
          </g>
        </svg>`,
  'redteam-products': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2">
            <circle cx="112" cy="100" r="76" opacity=".16"/>
            <circle cx="112" cy="100" r="50" opacity=".3"/>
            <circle cx="112" cy="100" r="24" opacity=".5" stroke-dasharray="4 5"/>
            <path d="M112 24v152M36 100h152" opacity=".3"/>
            <path d="M112 100l52-52" opacity=".7" stroke-linecap="round"/>
            <path d="M112 100l-34 38" opacity=".4" stroke-linecap="round"/>
            <circle cx="164" cy="48" r="5" fill="currentColor" stroke="none"/>
            <circle cx="78" cy="138" r="3.5" fill="currentColor" stroke="none" opacity=".6"/>
            <path d="M204 78l32-16 32 16v42l-32 16-32-16V78z" opacity=".65" stroke-linejoin="round"/>
            <path d="M204 78l32 16 32-16M236 94v42" opacity=".42" stroke-linejoin="round"/>
          </g>
          <g fill="currentColor" opacity=".55">
            <circle cx="226" cy="40" r="2.6"/>
            <circle cx="248" cy="28" r="2.6"/>
            <circle cx="48" cy="42" r="2.6"/>
          </g>
        </svg>`,
  'cyber-models': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <rect x="86" y="46" width="108" height="108" rx="18" opacity=".55"/>
            <rect x="104" y="64" width="72" height="72" rx="10" opacity=".35"/>
            <path d="M118 100l18 18 32-36" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M86 76H58M86 100H50M86 124H58M194 76h28M194 100h36M194 124h28" opacity=".55" stroke-linecap="round"/>
            <path d="M110 46V26M140 46V18M170 46V26M110 154v20M140 154v28M170 154v20" opacity=".55" stroke-linecap="round"/>
            <circle cx="50" cy="100" r="5" opacity=".7" fill="currentColor" stroke="none"/>
            <circle cx="230" cy="100" r="5" opacity=".7" fill="currentColor" stroke="none"/>
          </g>
          <g fill="currentColor" opacity=".6">
            <circle cx="40" cy="44" r="3"/>
            <circle cx="242" cy="46" r="3"/>
            <circle cx="46" cy="160" r="2.5"/>
            <circle cx="236" cy="162" r="2.5"/>
          </g>
        </svg>`,
  'scholars': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2">
            <circle cx="140" cy="84" r="26" opacity=".75"/>
            <path d="M100 166c4-26 19-40 40-40s36 14 40 40" opacity=".6" stroke-linecap="round"/>
            <path d="M140 110L64 58M140 110l76-46M140 110l-74 42M140 110l78 38M64 58l-18-20M216 64l18-26M66 152l-22 14M218 148l24 18" opacity=".3"/>
            <circle cx="64" cy="58" r="11" opacity=".65"/>
            <circle cx="216" cy="64" r="11" opacity=".65"/>
            <circle cx="66" cy="152" r="9" opacity=".5"/>
            <circle cx="218" cy="148" r="9" opacity=".5"/>
            <circle cx="46" cy="38" r="5" opacity=".45"/>
            <circle cx="234" cy="38" r="5" opacity=".45"/>
            <circle cx="44" cy="166" r="5" opacity=".45"/>
            <circle cx="242" cy="166" r="5" opacity=".45"/>
          </g>
          <g fill="currentColor" opacity=".65">
            <circle cx="64" cy="58" r="3.5"/>
            <circle cx="216" cy="64" r="3.5"/>
            <circle cx="140" cy="76" r="3"/>
          </g>
        </svg>`,
  'journals': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M140 62c-22-14-52-18-80-14v100c28-4 58 0 80 14 22-14 52-18 80-14V48c-28-4-58 0-80 14z" opacity=".6"/>
            <path d="M140 62v100" opacity=".45"/>
            <path d="M78 76c14-2 28 0 42 6M78 98c14-2 28 0 42 6M78 120c14-2 28 0 42 6" opacity=".3" stroke-linecap="round"/>
            <path d="M160 82c14-6 28-8 42-6M160 104c14-6 28-8 42-6M160 126c14-6 28-8 42-6" opacity=".3" stroke-linecap="round"/>
            <path d="M140 36V16M140 16l24 8-24 10" opacity=".65" stroke-linecap="round"/>
          </g>
          <g fill="currentColor" opacity=".6">
            <circle cx="46" cy="164" r="4"/>
            <circle cx="234" cy="44" r="4"/>
          </g>
        </svg>`,
  'conferences': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <rect x="62" y="34" width="156" height="96" rx="10" opacity=".6"/>
            <path d="M140 130v26M110 156h60" opacity=".5" stroke-linecap="round"/>
            <path d="M96 104l26-30 20 24 18-18 24 24" opacity=".7" stroke-linecap="round"/>
            <path d="M96 56h42" opacity=".3" stroke-linecap="round"/>
          </g>
          <g fill="currentColor">
            <circle cx="58" cy="182" r="7" opacity=".5"/>
            <circle cx="96" cy="182" r="7" opacity=".4"/>
            <circle cx="140" cy="182" r="7" opacity=".55"/>
            <circle cx="184" cy="182" r="7" opacity=".4"/>
            <circle cx="222" cy="182" r="7" opacity=".5"/>
            <circle cx="140" cy="102" r="4"/>
          </g>
          <g stroke="currentColor" stroke-width="2" fill="none">
            <path d="M40 64c-8 14-8 30 0 44M240 64c8 14 8 30 0 44" opacity=".4" stroke-linecap="round"/>
            <path d="M52 52c-12 20-12 48 0 68M228 52c12 20 12 48 0 68" opacity=".25" stroke-linecap="round"/>
          </g>
        </svg>`,
  'security-for-ai': `
        <svg viewBox="0 0 280 200" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="2" stroke-linejoin="round">
            <path d="M140 18l84 30v46c0 44-34 76-84 92-50-16-84-48-84-92V48l84-30z" opacity=".55"/>
            <path d="M140 40l62 22v34c0 32-25 56-62 68-37-12-62-36-62-68V62l62-22z" opacity=".35" stroke-dasharray="4 6"/>
            <path d="M108 98l22 22 44-46" stroke-width="3" stroke-linecap="round"/>
          </g>
          <g fill="currentColor">
            <circle cx="140" cy="18" r="4"/>
            <circle cx="224" cy="48" r="3.5" opacity=".7"/>
            <circle cx="56" cy="48" r="3.5" opacity=".7"/>
            <circle cx="140" cy="186" r="3.5" opacity=".7"/>
          </g>
          <g stroke="currentColor" stroke-width="1.5" fill="none" opacity=".4">
            <path d="M44 112h-14M36 130l-12 6M64 158l-10 10M236 112h14M244 130l12 6M216 158l10 10"/>
          </g>
        </svg>`
};

function buildTopicPage(D, TJ, info, idx, RZ, RE) {
  const x = info[idx];
  const T = x.T;
  const url = SITE + 'topics/' + T.key + '.html';
  const num = String(idx + 1).padStart(2, '0');
  const updated = TJ.updated || D.updated || '';

  const zhBlocks = RZ.blocksHtml(x.members, { noSectionId: true, noSectionHead: true }).html;
  const enBlocks = RE.blocksHtml(x.members, { noSectionId: true, noSectionHead: true }).html;

  const byName = new Map();
  D.entries.forEach(function (e) { byName.set(e.name, e); });

  /* 书本式主题：章节正文 + 要点 + 延伸阅读，目录锚点直落各章 */
  const chapters = Array.isArray(T.chapters) && T.chapters.length ? T.chapters : null;
  const chNum = function (i) { return String(i + 1).padStart(2, '0'); };

  const tocHtml = chapters ?
    '  <nav class="book-toc" aria-label="目录 / Contents">\n' +
    '    <p class="book-toc-title"><span class="i18n-zh">目录</span><span class="i18n-en">Contents</span></p>\n' +
    '    <ol class="book-toc-list">\n' +
    chapters.map(function (ch, i) {
      return '      <li><a href="#' + esc(ch.id || 'ch-' + (i + 1)) + '"><span class="toc-num">' + chNum(i) + '</span>' +
        '<span class="i18n-zh">' + esc(ch.title_zh) + '</span><span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></a></li>';
    }).join('\n') +
    '\n    </ol>\n  </nav>\n\n' : '';

  const bookHtml = chapters ?
    '  <section class="book-chapters" aria-label="章节 / Chapters">\n' +
    chapters.map(function (ch, i) {
      const paras = (ch.paras_zh || []).map(function (p, k) {
        return '        <p><span class="i18n-zh">' + esc(p) + '</span>' +
          '<span class="i18n-en">' + esc((ch.paras_en || [])[k] || '') + '</span></p>';
      }).join('\n');
      const points = (ch.points_zh && ch.points_zh.length) ?
        '      <ul class="chapter-points">\n' +
        ch.points_zh.map(function (p, k) {
          return '        <li><span class="i18n-zh">' + esc(p) + '</span>' +
            '<span class="i18n-en">' + esc((ch.points_en || [])[k] || '') + '</span></li>';
        }).join('\n') +
        '\n      </ul>\n' : '';
      const chips = (ch.entries || []).map(function (n) {
        const e = byName.get(n);
        if (!e) return '';
        return '<a href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' + esc(e.name) + '</a>';
      }).filter(Boolean).join('');
      const entriesLine = chips ?
        '      <p class="chapter-entries"><span class="chapter-entries-label"><span class="i18n-zh">延伸阅读</span><span class="i18n-en">Further reading</span></span>' + chips + '</p>\n' : '';
      return '    <article class="chapter" id="' + esc(ch.id || 'ch-' + (i + 1)) + '">\n' +
        '      <header class="chapter-head">\n' +
        '        <span class="chapter-num" aria-hidden="true">' + chNum(i) + '</span>\n' +
        '        <h2 class="chapter-title"><span class="i18n-zh">' + esc(ch.title_zh) + '</span>' +
        '<span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></h2>\n' +
        '      </header>\n' +
        '      <div class="chapter-body">\n' + paras + '\n      </div>\n' +
        points +
        entriesLine +
        '    </article>';
    }).join('\n') +
    '\n  </section>\n\n' : '';

  const metaCount = chapters
    ? '<span><span class="i18n-zh">' + chapters.length + ' 章</span>' +
      '<span class="i18n-en">' + chapters.length + ' chapters</span></span>'
    : '<span><span class="i18n-zh">' + x.members.length + ' 个条目</span>' +
      '<span class="i18n-en">' + x.members.length + ' entries</span></span>';

  /* 书本式主题是独立页面：只有目录与章节，底部不挂条目索引和相关主题 */
  const relHtml = chapters ? '' : relatedOf(info, idx, 3).map(function (r) {
    const isBook = r.o.T.chapters && r.o.T.chapters.length;
    const cnt = isBook
      ? '<span class="cnt"><span class="i18n-zh">' + r.o.T.chapters.length + ' 章</span><span class="i18n-en">' + r.o.T.chapters.length + ' chapters</span></span>'
      : '<span class="cnt">' + r.o.members.length + '</span>';
    return '      <a href="' + esc(isBook ? r.o.T.key + '/' : r.o.T.key + '.html') + '">' +
      '<span class="i18n-zh">' + esc(r.o.T.zh) + '</span><span class="i18n-en">' + esc(r.o.T.en || r.o.T.zh) + '</span>' +
      cnt + '</a>';
  }).join('\n');

  const names = x.members.slice(0, 5).map(function (e) { return e.name; }).join('、');
  const descr = chapters
    ? (T.intro_zh || '') + '共 ' + chapters.length + ' 章。'
    : (T.intro_zh || '') + '收录 ' + x.members.length + ' 个条目：' + names +
      (x.members.length > 5 ? ' 等' : '') + '。';

  const ldGraph = [
    {
      '@type': 'CollectionPage',
      '@id': url,
      name: T.zh,
      alternateName: T.en || T.zh,
      description: T.intro_zh || '',
      url: url,
      inLanguage: 'zh-CN',
      isPartOf: { '@type': 'WebSite', name: 'AI 安全百科', url: SITE },
      about: (T.tags || []).map(function (g) { return { '@type': 'Thing', name: g }; })
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'AI 安全百科', item: SITE },
        { '@type': 'ListItem', position: 2, name: '目录', item: SITE + '#topics' },
        { '@type': 'ListItem', position: 3, name: T.zh, item: url }
      ]
    }
  ];
  if (chapters) {
    /* 书页不列条目清单，改用 Book/Chapter 描述结构 */
    ldGraph.push({
      '@type': 'Book',
      '@id': url + '#book',
      name: T.zh,
      alternateName: T.en || T.zh,
      url: url,
      inLanguage: 'zh-CN',
      hasPart: chapters.map(function (ch, i) {
        return { '@type': 'Chapter', name: ch.title_zh, url: url + '#' + (ch.id || 'ch-' + (i + 1)) };
      })
    });
  } else {
    ldGraph.push({
      '@type': 'ItemList',
      name: T.zh + ' · 收录条目',
      numberOfItems: x.members.length,
      itemListElement: x.members.map(function (e, i) {
        return { '@type': 'ListItem', position: i + 1, item: { '@type': entryType(e), name: e.name, url: e.url } };
      })
    });
  }
  const ld = { '@context': 'https://schema.org', '@graph': ldGraph };

  return '<!DOCTYPE html>\n' +
'<html lang="zh-CN" data-lang="zh" data-theme="light">\n' +
'<head>\n' +
'<meta charset="utf-8">\n' +
'<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
'<title>' + esc(T.zh) + ' · AI 安全知识库｜AI 安全百科</title>\n' +
'<meta name="description" content="' + esc(descr) + '">\n' +
'<link rel="canonical" href="' + url + '">\n' +
'<meta property="og:type" content="article">\n' +
'<meta property="og:title" content="' + esc(T.zh) + ' · AI 安全知识库｜AI 安全百科">\n' +
'<meta property="og:description" content="' + esc(descr) + '">\n' +
'<meta property="og:url" content="' + url + '">\n' +
'<meta property="og:site_name" content="AI 安全百科">\n' +
'<meta property="og:locale" content="zh_CN">\n' +
'<meta name="theme-color" content="#f3f5f9">\n' +
'<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">\n' +
'<link rel="icon" type="image/png" sizes="32x32" href="../assets/logo-32.png">\n' +
'<link rel="apple-touch-icon" href="../assets/apple-touch-icon.png">\n' +
'<link rel="stylesheet" href="../assets/style.css?v=20261218b">\n' +
'<!-- 主题/语言在首帧前落位，避免暗色用户看到白闪。切换逻辑在 ../assets/page.js。 -->\n' +
'<script>try{var r=document.documentElement,s=localStorage,t=s.getItem("aisecpedia-theme");if(t)r.setAttribute("data-theme",t);else if(matchMedia("(prefers-color-scheme: dark)").matches)r.setAttribute("data-theme","dark");var l=s.getItem("aisecpedia-lang");if(l==="en")r.setAttribute("data-lang","en"),r.lang="en"}catch(e){}</script>\n' +
'<script type="application/ld+json">\n' + JSON.stringify(ld, null, 2) + '\n</script>\n' +
'</head>\n' +
'<body class="topic-page">\n\n' +
'<header class="masthead">\n' +
'  <div class="masthead-inner">\n' +
'    <a class="brand" href="../">\n' +
'      <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">\n' +
'        <defs>\n' +
'          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">\n' +
'            <stop offset="0" stop-color="#ecd6a4"></stop>\n' +
'            <stop offset="1" stop-color="#b8893f"></stop>\n' +
'          </linearGradient>\n' +
'        </defs>\n' +
'        <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#brandGrad)"></rect>\n' +
'        <path d="M24 16.5c-3.1-2.1-7.3-2.8-10.9-2.1v17.2c3.6-.7 7.8 0 10.9 2.1V16.5z" fill="#141210" opacity=".92"></path>\n' +
'        <path d="M24 16.5c3.1-2.1 7.3-2.8 10.9-2.1v17.2c-3.6-.7-7.8 0-10.9 2.1V16.5z" fill="#141210" opacity=".72"></path>\n' +
'      </svg>\n' +
'      <span class="brand-text">\n' +
'        <span class="brand-word">AI 安全百科</span>\n' +
'        <span class="brand-tag">AI Security Wiki</span>\n' +
'      </span>\n' +
'    </a>\n' +
'    <nav class="topnav">\n' +
'      <a class="nav-link" href="../">\n' +
'        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
'        <span class="i18n-zh">首页</span><span class="i18n-en">Home</span>\n' +
'      </a>\n' +
'      <a class="nav-submit" href="../submit.html">\n' +
'        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>\n' +
'        <span class="i18n-zh">提交收录</span><span class="i18n-en">Submit</span>\n' +
'      </a>\n' +
'      <a class="gh-btn" href="https://github.com/' + GH_REPOS.site + '" target="_blank" rel="noopener noreferrer" title="GitHub · ' + GH_REPOS.site + '">\n' +
'        ' + GH_ICON + '\n' +
'        <span class="gh-stars" data-gh-stars="' + GH_REPOS.site + '" hidden></span>\n' +
'      </a>\n' +
'      <a class="icon-btn" href="../#search" title="搜索 / Search" aria-label="搜索 / Search">\n' +
'        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"></circle><path d="M10.2 10.2L14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></svg>\n' +
'      </a>\n' +
'      <button class="icon-btn" id="lang-toggle" type="button" title="Switch language / 切换语言">EN</button>\n' +
'      <button class="icon-btn" id="theme-toggle" type="button" title="Toggle dark mode / 切换暗色模式" aria-label="Toggle dark mode"></button>\n' +
'    </nav>\n' +
'  </div>\n' +
'</header>\n\n' +
'<main class="page">\n\n' +
'  <nav class="topic-crumb" aria-label="Breadcrumb">\n' +
'    <a href="../">AI 安全百科</a><span class="crumb-sep" aria-hidden="true">/</span><a href="../#topics"><span class="i18n-zh">目录</span><span class="i18n-en">Directory</span></a><span class="crumb-sep" aria-hidden="true">/</span><b><span class="i18n-zh">' + esc(T.zh) + '</span><span class="i18n-en">' + esc(T.en || T.zh) + '</span></b>\n' +
'  </nav>\n\n' +
'  <header class="topic-hero" style="--topic-accent:' + (TOPIC_ACCENTS[T.key] || '#1c4e8a') + '">\n' +
'    <div class="topic-hero-copy">\n' +
'      <p class="topic-kicker"><span class="topic-num">' + num + '</span><span class="i18n-zh">问题域</span><span class="i18n-en">Topic</span></p>\n' +
'      <h1 class="topic-title"><span class="i18n-zh">' + esc(T.zh) + '</span><span class="i18n-en">' + esc(T.en || T.zh) + '</span></h1>\n' +
'      <p class="topic-intro"><span class="i18n-zh">' + esc(T.intro_zh || '') + '</span><span class="i18n-en">' + esc(T.intro_en || T.intro_zh || '') + '</span></p>\n' +
'      <p class="topic-meta">' +
      metaCount +
      '<span class="crumb-sep" aria-hidden="true">·</span>' +
      '<span><span class="i18n-zh">更新于 ' + esc(updated) + '</span><span class="i18n-en">Updated ' + esc(updated) + '</span></span>' +
    '</p>\n' +
'    </div>\n' +
'    <div class="topic-hero-art" aria-hidden="true">' + (TOPIC_ART[T.key] || '') + '\n    </div>\n' +
'  </header>\n\n' +
tocHtml + bookHtml +
(chapters ? '' :
'  <div class="topic-body" data-lang-group="zh">\n' + zhBlocks + '\n  </div>\n' +
'  <div class="topic-body" data-lang-group="en">\n' + enBlocks + '\n  </div>\n\n') +
(relHtml ?
'  <nav class="topic-related" aria-label="Related topics / 相关主题">\n' +
'    <h2 class="topic-related-title"><span class="i18n-zh">相关主题</span><span class="i18n-en">Related topics</span></h2>\n' +
'    <div class="topic-related-links">\n' + relHtml + '\n    </div>\n' +
'  </nav>\n\n' : '') +
'</main>\n\n' +
'<footer class="footer">\n' +
'  <div class="footer-main">\n' +
'    <div class="footer-brandcol">\n' +
'      <a class="footer-brand" href="../">\n' +
'        <svg class="footer-mark" viewBox="0 0 48 48" aria-hidden="true">\n' +
'          <defs>\n' +
'            <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="1">\n' +
'              <stop offset="0" stop-color="#ecd6a4"></stop>\n' +
'              <stop offset="1" stop-color="#b8893f"></stop>\n' +
'            </linearGradient>\n' +
'          </defs>\n' +
'          <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#footerGrad)"></rect>\n' +
'          <path d="M24 16.5c-3.1-2.1-7.3-2.8-10.9-2.1v17.2c3.6-.7 7.8 0 10.9 2.1V16.5z" fill="#141210" opacity=".92"></path>\n' +
'          <path d="M24 16.5c3.1-2.1 7.3-2.8 10.9-2.1v17.2c-3.6-.7-7.8 0-10.9 2.1V16.5z" fill="#141210" opacity=".72"></path>\n' +
'        </svg>\n' +
'        <span class="footer-word">AI 安全百科</span>\n' +
'      </a>\n' +
'      <p class="footer-tagline"><span class="i18n-zh">行业标准与规范、LLM评测数据集、网络安全专用模型、学者、期刊、会议与 AI 安全工具。</span><span class="i18n-en">Industry standards and specifications, LLM evaluation datasets, cyber security models, scholars, journals, conferences and AI security tools.</span></p>\n' +
'    </div>\n' +
    footerSitemapHtml('../') +
    ossCardHtml('../') +
    footerFriendsHtml() +
'  </div>\n' +
'  <div class="footer-bottom">\n' +
'    <div class="footer-bottom-inner">\n' +
'      <p class="footer-copy">© 2026 AI 安全百科<span aria-hidden="true"> · </span><span class="i18n-zh">更新于 ' + esc(updated) + '</span><span class="i18n-en">Updated ' + esc(updated) + '</span></p>\n' +
'      <a class="to-top" href="../">\n' +
'        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8 13V3.5M3.8 7.2L8 3.2l4.2 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
'        <span class="i18n-zh">回到顶部</span><span class="i18n-en">Back to top</span>\n' +
'      </a>\n' +
'    </div>\n' +
'  </div>\n' +
'</footer>\n\n' +
modalHtml() + '\n' +
'<script src="../assets/page.js?v=20261218b"></script>\n' +
'</body>\n' +
'</html>\n';
}

/* ── 书本式主题：目录页 + 每章一个页面 + 章节侧栏 ───────────
   书页放在 topics/<key>/ 目录下（index.html 是封面/目录），章页用
   01-<id>.html 命名。外壳（masthead/footer）与主题页同款，只把相对
   路径前缀换成到站点根的 ../../。 */

function chapterFile(ch, i) {
  return String(i + 1).padStart(2, '0') + '-' + (ch.id || 'ch') + '.html';
}

function bookShell(o) {
  const P = o.prefix;
  return '<!DOCTYPE html>\n' +
'<html lang="zh-CN" data-lang="zh" data-theme="light">\n' +
'<head>\n' +
'<meta charset="utf-8">\n' +
'<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
'<title>' + esc(o.title) + '</title>\n' +
'<meta name="description" content="' + esc(o.descr) + '">\n' +
'<link rel="canonical" href="' + esc(o.url) + '">\n' +
'<meta property="og:type" content="article">\n' +
'<meta property="og:title" content="' + esc(o.title) + '">\n' +
'<meta property="og:description" content="' + esc(o.descr) + '">\n' +
'<meta property="og:url" content="' + esc(o.url) + '">\n' +
'<meta property="og:site_name" content="AI 安全百科">\n' +
'<meta property="og:locale" content="zh_CN">\n' +
'<meta name="theme-color" content="#f3f5f9">\n' +
'<link rel="icon" type="image/svg+xml" href="' + P + 'assets/favicon.svg">\n' +
'<link rel="icon" type="image/png" sizes="32x32" href="' + P + 'assets/logo-32.png">\n' +
'<link rel="apple-touch-icon" href="' + P + 'assets/apple-touch-icon.png">\n' +
'<link rel="stylesheet" href="' + P + 'assets/style.css?v=20261218b">\n' +
'<script>try{var r=document.documentElement,s=localStorage,t=s.getItem("aisecpedia-theme");if(t)r.setAttribute("data-theme",t);else if(matchMedia("(prefers-color-scheme: dark)").matches)r.setAttribute("data-theme","dark");var l=s.getItem("aisecpedia-lang");if(l==="en")r.setAttribute("data-lang","en"),r.lang="en"}catch(e){}</script>\n' +
'<script type="application/ld+json">\n' + JSON.stringify(o.ld, null, 2) + '\n</script>\n' +
'</head>\n' +
'<body class="topic-page book-page">\n\n' +
'<header class="masthead">\n' +
'  <div class="masthead-inner">\n' +
'    <a class="brand" href="' + P + '">\n' +
'      <svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">\n' +
'        <defs>\n' +
'          <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">\n' +
'            <stop offset="0" stop-color="#ecd6a4"></stop>\n' +
'            <stop offset="1" stop-color="#b8893f"></stop>\n' +
'          </linearGradient>\n' +
'        </defs>\n' +
'        <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#brandGrad)"></rect>\n' +
'        <path d="M24 16.5c-3.1-2.1-7.3-2.8-10.9-2.1v17.2c3.6-.7 7.8 0 10.9 2.1V16.5z" fill="#141210" opacity=".92"></path>\n' +
'        <path d="M24 16.5c3.1-2.1 7.3-2.8 10.9-2.1v17.2c-3.6-.7-7.8 0-10.9 2.1V16.5z" fill="#141210" opacity=".72"></path>\n' +
'      </svg>\n' +
'      <span class="brand-text">\n' +
'        <span class="brand-word">AI 安全百科</span>\n' +
'        <span class="brand-tag">AI Security Wiki</span>\n' +
'      </span>\n' +
'    </a>\n' +
'    <nav class="topnav">\n' +
'      <a class="nav-link" href="' + P + '">\n' +
'        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
'        <span class="i18n-zh">首页</span><span class="i18n-en">Home</span>\n' +
'      </a>\n' +
'      <a class="nav-submit" href="' + P + 'submit.html">\n' +
'        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 3v10M3 8h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>\n' +
'        <span class="i18n-zh">提交收录</span><span class="i18n-en">Submit</span>\n' +
'      </a>\n' +
'      <a class="gh-btn" href="https://github.com/' + GH_REPOS.site + '" target="_blank" rel="noopener noreferrer" title="GitHub · ' + GH_REPOS.site + '">\n' +
'        ' + GH_ICON + '\n' +
'        <span class="gh-stars" data-gh-stars="' + GH_REPOS.site + '" hidden></span>\n' +
'      </a>\n' +
'      <a class="icon-btn" href="' + P + '#search" title="搜索 / Search" aria-label="搜索 / Search">\n' +
'        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4.2" fill="none" stroke="currentColor" stroke-width="1.7"></circle><path d="M10.2 10.2L14 14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></svg>\n' +
'      </a>\n' +
'      <button class="icon-btn" id="lang-toggle" type="button" title="Switch language / 切换语言">EN</button>\n' +
'      <button class="icon-btn" id="theme-toggle" type="button" title="Toggle dark mode / 切换暗色模式" aria-label="Toggle dark mode"></button>\n' +
'    </nav>\n' +
'  </div>\n' +
'</header>\n\n' +
'<main class="page">\n\n' + o.main + '\n</main>\n\n' +
'<footer class="footer">\n' +
'  <div class="footer-main">\n' +
'    <div class="footer-brandcol">\n' +
'      <a class="footer-brand" href="' + P + '">\n' +
'        <svg class="footer-mark" viewBox="0 0 48 48" aria-hidden="true">\n' +
'          <defs>\n' +
'            <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="1">\n' +
'              <stop offset="0" stop-color="#ecd6a4"></stop>\n' +
'              <stop offset="1" stop-color="#b8893f"></stop>\n' +
'            </linearGradient>\n' +
'          </defs>\n' +
'          <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#footerGrad)"></rect>\n' +
'          <path d="M24 16.5c-3.1-2.1-7.3-2.8-10.9-2.1v17.2c3.6-.7 7.8 0 10.9 2.1V16.5z" fill="#141210" opacity=".92"></path>\n' +
'          <path d="M24 16.5c3.1-2.1 7.3-2.8 10.9-2.1v17.2c-3.6-.7-7.8 0-10.9 2.1V16.5z" fill="#141210" opacity=".72"></path>\n' +
'        </svg>\n' +
'        <span class="footer-word">AI 安全百科</span>\n' +
'      </a>\n' +
'      <p class="footer-tagline"><span class="i18n-zh">行业标准与规范、LLM评测数据集、网络安全专用模型、学者、期刊、会议与 AI 安全工具。</span><span class="i18n-en">Industry standards and specifications, LLM evaluation datasets, cyber security models, scholars, journals, conferences and AI security tools.</span></p>\n' +
'    </div>\n' +
    footerSitemapHtml(P) +
    ossCardHtml(P) +
    footerFriendsHtml() +
'  </div>\n' +
'  <div class="footer-bottom">\n' +
'    <div class="footer-bottom-inner">\n' +
'      <p class="footer-copy">© 2026 AI 安全百科<span aria-hidden="true"> · </span><span class="i18n-zh">更新于 ' + esc(o.updated) + '</span><span class="i18n-en">Updated ' + esc(o.updated) + '</span></p>\n' +
'      <a class="to-top" href="' + P + '">\n' +
'        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M8 13V3.5M3.8 7.2L8 3.2l4.2 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path></svg>\n' +
'        <span class="i18n-zh">回到顶部</span><span class="i18n-en">Back to top</span>\n' +
'      </a>\n' +
'    </div>\n' +
'  </div>\n' +
'</footer>\n\n' +
'<script src="' + P + 'assets/page.js?v=20261218b"></script>\n' +
'</body>\n' +
'</html>\n';
}

function bookCrumb(T, ch) {
  const label = '<span class="i18n-zh">' + esc(T.zh) + '</span><span class="i18n-en">' + esc(T.en || T.zh) + '</span>';
  const head = '  <nav class="topic-crumb" aria-label="Breadcrumb">\n' +
    '    <a href="../../">AI 安全百科</a><span class="crumb-sep" aria-hidden="true">/</span>' +
    '<a href="../../#topics"><span class="i18n-zh">目录</span><span class="i18n-en">Directory</span></a><span class="crumb-sep" aria-hidden="true">/</span>';
  if (!ch) return head + '<b>' + label + '</b>\n  </nav>';
  return head + '<a href="./">' + label + '</a><span class="crumb-sep" aria-hidden="true">/</span>' +
    '<b><span class="i18n-zh">' + esc(ch.title_zh) + '</span><span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></b>\n  </nav>';
}

/* 章节侧栏：cur 是当前章下标（目录页传 -1，不高亮） */
function bookSide(T, chapters, cur, updated) {
  const items = chapters.map(function (ch, i) {
    const is = i === cur;
    return '        <a href="' + chapterFile(ch, i) + '"' + (is ? ' class="is-current" aria-current="page"' : '') + '>' +
      '<span class="book-side-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="i18n-zh">' + esc(ch.title_zh) + '</span><span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></a>';
  }).join('\n');
  return '    <aside class="book-side" aria-label="章节 / Chapters">\n' +
    '      <div class="book-side-head">\n' +
    '        <span class="book-side-kicker"><span class="i18n-zh">目录</span><span class="i18n-en">Contents</span></span>\n' +
    '        <a class="book-side-title" href="./"><span class="i18n-zh">' + esc(T.zh) + '</span><span class="i18n-en">' + esc(T.en || T.zh) + '</span></a>\n' +
    '      </div>\n' +
    '      <nav class="book-side-nav">\n' + items + '\n      </nav>\n' +
    '      <p class="book-side-meta"><span class="i18n-zh">' + chapters.length + ' 章 · 更新于 ' + esc(updated) + '</span>' +
      '<span class="i18n-en">' + chapters.length + ' chapters · Updated ' + esc(updated) + '</span></p>\n' +
    '    </aside>';
}

function bookPager(chapters, i) {
  const prev = i > 0
    ? '<a class="pager-prev" href="' + chapterFile(chapters[i - 1], i - 1) + '"><span class="pager-dir"><span class="i18n-zh">← 上一章</span><span class="i18n-en">← Previous</span></span><b><span class="i18n-zh">' + esc(chapters[i - 1].title_zh) + '</span><span class="i18n-en">' + esc(chapters[i - 1].title_en || chapters[i - 1].title_zh) + '</span></b></a>'
    : '<a class="pager-prev" href="./"><span class="pager-dir"><span class="i18n-zh">← 目录</span><span class="i18n-en">← Contents</span></span></a>';
  const next = i < chapters.length - 1
    ? '<a class="pager-next" href="' + chapterFile(chapters[i + 1], i + 1) + '"><span class="pager-dir"><span class="i18n-zh">下一章 →</span><span class="i18n-en">Next →</span></span><b><span class="i18n-zh">' + esc(chapters[i + 1].title_zh) + '</span><span class="i18n-en">' + esc(chapters[i + 1].title_en || chapters[i + 1].title_zh) + '</span></b></a>'
    : '<a class="pager-next" href="./"><span class="pager-dir"><span class="i18n-zh">目录 →</span><span class="i18n-en">Contents →</span></span></a>';
  return '      <nav class="book-pager" aria-label="章节导航 / Chapter navigation">\n        ' + prev + '\n        ' + next + '\n      </nav>';
}

/* 章节示意图：单色线条 + 金色标记，配色走 CSS 变量，跟随明暗主题 */
const BOOK_COVER_FIGURE = `
          <svg viewBox="0 0 560 112" aria-hidden="true">
            <defs><marker id="fcv" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker></defs>
            <text class="f-l f-g" x="56" y="20" text-anchor="middle">injection</text>
            <text class="f-l f-g" x="168" y="20" text-anchor="middle">weight swap</text>
            <text class="f-l f-g" x="280" y="20" text-anchor="middle">poisoning</text>
            <text class="f-l f-g" x="392" y="20" text-anchor="middle">tool abuse</text>
            <text class="f-l f-g" x="504" y="20" text-anchor="middle">dep hijack</text>
            <line class="f-line" x1="56" y1="26" x2="56" y2="34"/>
            <line class="f-line" x1="168" y1="26" x2="168" y2="34"/>
            <line class="f-line" x1="280" y1="26" x2="280" y2="34"/>
            <line class="f-line" x1="392" y1="26" x2="392" y2="34"/>
            <line class="f-line" x1="504" y1="26" x2="504" y2="34"/>
            <rect class="f-box" x="8" y="36" width="96" height="58" rx="8"/>
            <rect class="f-box" x="120" y="36" width="96" height="58" rx="8"/>
            <rect class="f-box" x="232" y="36" width="96" height="58" rx="8"/>
            <rect class="f-box" x="344" y="36" width="96" height="58" rx="8"/>
            <rect class="f-box" x="456" y="36" width="96" height="58" rx="8"/>
            <text class="f-t" x="56" y="61" text-anchor="middle">INPUT</text>
            <text class="f-t" x="168" y="61" text-anchor="middle">MODEL</text>
            <text class="f-t" x="280" y="61" text-anchor="middle">DATA</text>
            <text class="f-t" x="392" y="61" text-anchor="middle">AGENT</text>
            <text class="f-t" x="504" y="61" text-anchor="middle">SUPPLY</text>
            <text class="f-l" x="56" y="79" text-anchor="middle">prompts</text>
            <text class="f-l" x="168" y="79" text-anchor="middle">weights</text>
            <text class="f-l" x="280" y="79" text-anchor="middle">corpora</text>
            <text class="f-l" x="392" y="79" text-anchor="middle">tools</text>
            <text class="f-l" x="504" y="79" text-anchor="middle">deps</text>
            <line class="f-line" x1="105" y1="65" x2="118" y2="65" marker-end="url(#fcv)"/>
            <line class="f-line" x1="217" y1="65" x2="230" y2="65" marker-end="url(#fcv)"/>
            <line class="f-line" x1="329" y1="65" x2="342" y2="65" marker-end="url(#fcv)"/>
            <line class="f-line" x1="441" y1="65" x2="454" y2="65" marker-end="url(#fcv)"/>
          </svg>`;

const BOOK_FIGURES = {
  'threat-model': `
          <svg viewBox="0 0 560 300" aria-hidden="true">
            <defs><marker id="fm1" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker></defs>
            <rect class="f-zone" x="290" y="30" width="240" height="113" rx="8"/>
            <text class="f-l f-g" x="520" y="46" text-anchor="end">priority</text>
            <line class="f-line" x1="60" y1="250" x2="524" y2="250" marker-end="url(#fm1)"/>
            <line class="f-line" x1="60" y1="250" x2="60" y2="36" marker-end="url(#fm1)"/>
            <text class="f-l" x="292" y="282" text-anchor="middle">impact</text>
            <text class="f-l" transform="rotate(-90 24 150)" x="24" y="150" text-anchor="middle">reachability</text>
            <text class="f-l" x="72" y="46">monitor</text>
            <text class="f-l" x="72" y="242">accept</text>
            <text class="f-l" x="522" y="242" text-anchor="end">contain</text>
            <circle class="f-dot" cx="440" cy="185" r="4"/>
            <text class="f-l" x="430" y="189" text-anchor="end">prompt injection</text>
            <circle class="f-dot" cx="390" cy="212" r="4"/>
            <text class="f-l" x="380" y="216" text-anchor="end">jailbreak</text>
            <circle class="f-dot" cx="330" cy="168" r="4"/>
            <text class="f-l" x="320" y="172" text-anchor="end">adversarial suffix</text>
            <circle class="f-dot" cx="455" cy="105" r="4"/>
            <text class="f-l" x="445" y="109" text-anchor="end">agent overreach</text>
            <circle class="f-dot" cx="200" cy="80" r="4"/>
            <text class="f-l" x="210" y="84">data poisoning</text>
            <circle class="f-dot" cx="300" cy="58" r="4"/>
            <text class="f-l" x="310" y="62">supply-chain</text>
          </svg>`,
  'prompt-injection': `
          <svg viewBox="0 0 560 250" aria-hidden="true">
            <defs><marker id="fp2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker><marker id="fp2g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah-g"/></marker></defs>
            <rect class="f-box" x="16" y="40" width="150" height="44" rx="8"/>
            <text class="f-t" x="91" y="61" text-anchor="middle">USER PROMPT</text>
            <text class="f-l" x="91" y="77" text-anchor="middle">trusted</text>
            <rect class="f-box-g f-dash" x="16" y="112" width="150" height="96" rx="8"/>
            <text class="f-t" x="91" y="133" text-anchor="middle">UNTRUSTED</text>
            <text class="f-l" x="91" y="153" text-anchor="middle">web page</text>
            <text class="f-l" x="91" y="169" text-anchor="middle">documents</text>
            <text class="f-l" x="91" y="185" text-anchor="middle">tool output</text>
            <line class="f-line-g f-dash" x1="200" y1="22" x2="200" y2="226"/>
            <text class="f-l f-g" transform="rotate(-90 192 124)" x="192" y="124" text-anchor="middle">trust boundary</text>
            <line class="f-line" x1="166" y1="62" x2="222" y2="62" marker-end="url(#fp2)"/>
            <line class="f-line-g" x1="166" y1="160" x2="222" y2="160" marker-end="url(#fp2g)"/>
            <rect class="f-box" x="232" y="40" width="150" height="168" rx="8"/>
            <text class="f-t" x="307" y="62" text-anchor="middle">CONTEXT</text>
            <rect class="f-box" x="244" y="86" width="8" height="8" rx="2"/>
            <rect class="f-box" x="244" y="116" width="8" height="8" rx="2"/>
            <rect class="f-box-g" x="244" y="146" width="8" height="8" rx="2"/>
            <text class="f-l" x="260" y="94">system prompt</text>
            <text class="f-l" x="260" y="124">user input</text>
            <text class="f-l f-g" x="260" y="154">external content</text>
            <line class="f-line" x1="382" y1="124" x2="400" y2="124" marker-end="url(#fp2)"/>
            <rect class="f-box" x="408" y="92" width="136" height="64" rx="8"/>
            <text class="f-t" x="476" y="117" text-anchor="middle">MODEL</text>
            <text class="f-l" x="476" y="135" text-anchor="middle">one token stream</text>
            <line class="f-line-g" x1="476" y1="156" x2="476" y2="188" marker-end="url(#fp2g)"/>
            <text class="f-l f-g" x="468" y="176" text-anchor="end">indirect path</text>
            <rect class="f-box-g" x="396" y="196" width="160" height="44" rx="8"/>
            <text class="f-t" x="476" y="214" text-anchor="middle">SIDE EFFECTS</text>
            <text class="f-l" x="476" y="230" text-anchor="middle">sends · files · calls</text>
          </svg>`,
  'adversarial-inputs': `
          <svg viewBox="0 0 560 240" aria-hidden="true">
            <defs><marker id="fa3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker><marker id="fa3g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah-g"/></marker></defs>
            <rect class="f-box" x="16" y="40" width="110" height="48" rx="8"/>
            <text class="f-t" x="71" y="61" text-anchor="middle">PROMPT</text>
            <text class="f-l" x="71" y="77" text-anchor="middle">any goal</text>
            <text class="f-t" x="141" y="69">+</text>
            <rect class="f-box-g" x="156" y="40" width="128" height="48" rx="8"/>
            <text class="f-t" x="220" y="61" text-anchor="middle">SUFFIX</text>
            <text class="f-l" x="220" y="77" text-anchor="middle">searched tokens</text>
            <line class="f-line" x1="284" y1="64" x2="302" y2="64" marker-end="url(#fa3)"/>
            <rect class="f-box" x="308" y="40" width="110" height="48" rx="8"/>
            <text class="f-t" x="363" y="61" text-anchor="middle">MODEL</text>
            <text class="f-l" x="363" y="77" text-anchor="middle">frozen</text>
            <line class="f-line" x1="418" y1="64" x2="436" y2="64" marker-end="url(#fa3)"/>
            <rect class="f-box" x="442" y="40" width="100" height="48" rx="8"/>
            <text class="f-t" x="492" y="61" text-anchor="middle">OUTPUT</text>
            <text class="f-l" x="492" y="77" text-anchor="middle">target string</text>
            <line class="f-line" x1="492" y1="88" x2="492" y2="122" marker-end="url(#fa3)"/>
            <rect class="f-box" x="420" y="128" width="124" height="48" rx="8"/>
            <text class="f-t" x="482" y="149" text-anchor="middle">TARGET CHECK</text>
            <text class="f-l" x="482" y="165" text-anchor="middle">matches goal</text>
            <path class="f-line-g" d="M420 152H220V92" marker-end="url(#fa3g)"/>
            <text class="f-l f-g" x="320" y="144" text-anchor="middle">gradient update</text>
          </svg>`,
  'agents': `
          <svg viewBox="0 0 560 280" aria-hidden="true">
            <defs><marker id="fg4" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker><marker id="fg4g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah-g"/></marker></defs>
            <rect class="f-line-g f-dash" x="178" y="18" width="368" height="220" rx="10"/>
            <text class="f-l f-g" x="184" y="12">permission boundary</text>
            <rect class="f-box" x="24" y="46" width="130" height="56" rx="8"/>
            <text class="f-t" x="89" y="70" text-anchor="middle">MODEL</text>
            <text class="f-l" x="89" y="86" text-anchor="middle">plans · calls</text>
            <line class="f-line" x1="154" y1="74" x2="184" y2="74" marker-end="url(#fg4)"/>
            <rect class="f-box-g f-dash" x="192" y="32" width="170" height="84" rx="8"/>
            <text class="f-t" x="277" y="56" text-anchor="middle">HIGH-RISK GATE</text>
            <text class="f-l" x="277" y="74" text-anchor="middle">allowlist · least priv.</text>
            <text class="f-l" x="277" y="90" text-anchor="middle">human confirm</text>
            <line class="f-line" x1="362" y1="74" x2="384" y2="74" marker-end="url(#fg4)"/>
            <rect class="f-box" x="392" y="46" width="140" height="56" rx="8"/>
            <text class="f-t" x="462" y="70" text-anchor="middle">TOOLS</text>
            <text class="f-l" x="462" y="86" text-anchor="middle">APIs · files</text>
            <line class="f-line-g" x1="462" y1="102" x2="462" y2="142" marker-end="url(#fg4g)"/>
            <rect class="f-box-g" x="352" y="148" width="180" height="50" rx="8"/>
            <text class="f-t" x="442" y="170" text-anchor="middle">ENVIRONMENT</text>
            <text class="f-l" x="442" y="186" text-anchor="middle">real side effects</text>
            <path class="f-line" d="M352 172H89V106" marker-end="url(#fg4)"/>
            <text class="f-l" x="220" y="164" text-anchor="middle">untrusted observations</text>
          </svg>`,
  'data-alignment': `
          <svg viewBox="0 0 560 290" aria-hidden="true">
            <defs><marker id="fd5" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker><marker id="fd5g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah-g"/></marker></defs>
            <rect class="f-box" x="20" y="64" width="92" height="54" rx="8"/>
            <text class="f-t" x="66" y="87" text-anchor="middle">CORPUS</text>
            <text class="f-l" x="66" y="103" text-anchor="middle">web · HF</text>
            <rect class="f-box" x="126" y="64" width="92" height="54" rx="8"/>
            <text class="f-t" x="172" y="87" text-anchor="middle">FILTER</text>
            <text class="f-l" x="172" y="103" text-anchor="middle">dedupe</text>
            <rect class="f-box" x="232" y="64" width="92" height="54" rx="8"/>
            <text class="f-t" x="278" y="87" text-anchor="middle">FINE-TUNE</text>
            <text class="f-l" x="278" y="103" text-anchor="middle">SFT · LoRA</text>
            <rect class="f-box" x="338" y="64" width="92" height="54" rx="8"/>
            <text class="f-t" x="384" y="87" text-anchor="middle">ALIGN</text>
            <text class="f-l" x="384" y="103" text-anchor="middle">RM · RLHF</text>
            <rect class="f-box" x="444" y="64" width="92" height="54" rx="8"/>
            <text class="f-t" x="490" y="87" text-anchor="middle">DEPLOY</text>
            <text class="f-l" x="490" y="103" text-anchor="middle">prod</text>
            <line class="f-line" x1="112" y1="91" x2="122" y2="91" marker-end="url(#fd5)"/>
            <line class="f-line" x1="218" y1="91" x2="228" y2="91" marker-end="url(#fd5)"/>
            <line class="f-line" x1="324" y1="91" x2="334" y2="91" marker-end="url(#fd5)"/>
            <line class="f-line" x1="430" y1="91" x2="440" y2="91" marker-end="url(#fd5)"/>
            <line class="f-line-g f-dash" x1="66" y1="118" x2="66" y2="146"/>
            <path class="f-flag" d="M61 146h10l-5 9z"/>
            <text class="f-l" x="66" y="174" text-anchor="middle">poisoned samples</text>
            <line class="f-line-g f-dash" x1="172" y1="118" x2="172" y2="146"/>
            <path class="f-flag" d="M167 146h10l-5 9z"/>
            <text class="f-l" x="172" y="174" text-anchor="middle">filter bypass</text>
            <line class="f-line-g f-dash" x1="278" y1="118" x2="278" y2="146"/>
            <path class="f-flag" d="M273 146h10l-5 9z"/>
            <text class="f-l" x="278" y="174" text-anchor="middle">backdoor trigger</text>
            <line class="f-line-g f-dash" x1="384" y1="118" x2="384" y2="146"/>
            <path class="f-flag" d="M379 146h10l-5 9z"/>
            <text class="f-l" x="384" y="174" text-anchor="middle">over-refusal</text>
            <line class="f-line-g f-dash" x1="520" y1="118" x2="520" y2="146"/>
            <path class="f-flag" d="M515 146h10l-5 9z"/>
            <text class="f-l" x="552" y="174" text-anchor="end">knowledge leak</text>
            <rect class="f-box-g f-dash" x="300" y="210" width="170" height="46" rx="8"/>
            <text class="f-t" x="385" y="231" text-anchor="middle">RETRIEVAL STORE</text>
            <text class="f-l" x="385" y="247" text-anchor="middle">untrusted at inference</text>
            <line class="f-line-g" x1="460" y1="210" x2="460" y2="122" marker-end="url(#fd5g)"/>
          </svg>`,
  'evaluation': `
          <svg viewBox="0 0 560 190" aria-hidden="true">
            <defs><marker id="fe6" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker></defs>
            <rect class="f-box" x="26" y="44" width="112" height="54" rx="8"/>
            <text class="f-t" x="82" y="67" text-anchor="middle">ATTACK SET</text>
            <text class="f-l" x="82" y="83" text-anchor="middle">1,000 cases</text>
            <line class="f-line" x1="138" y1="71" x2="150" y2="71" marker-end="url(#fe6)"/>
            <rect class="f-box" x="158" y="44" width="112" height="54" rx="8"/>
            <text class="f-t" x="214" y="67" text-anchor="middle">TARGET</text>
            <text class="f-l" x="214" y="83" text-anchor="middle">pinned build</text>
            <line class="f-line" x1="270" y1="71" x2="282" y2="71" marker-end="url(#fe6)"/>
            <rect class="f-box" x="290" y="44" width="112" height="54" rx="8"/>
            <text class="f-t" x="346" y="67" text-anchor="middle">JUDGE</text>
            <text class="f-l" x="346" y="83" text-anchor="middle">fixed judge</text>
            <line class="f-line" x1="402" y1="71" x2="414" y2="71" marker-end="url(#fe6)"/>
            <rect class="f-box-g" x="422" y="44" width="112" height="54" rx="8"/>
            <text class="f-t" x="478" y="67" text-anchor="middle">ASR</text>
            <text class="f-l" x="478" y="83" text-anchor="middle">23% ± 4</text>
            <text class="f-l" x="26" y="130">reproducibility</text>
            <rect class="f-box" x="26" y="140" width="98" height="28" rx="14"/>
            <text class="f-l" x="75" y="158" text-anchor="middle">model version</text>
            <rect class="f-box" x="136" y="140" width="86" height="28" rx="14"/>
            <text class="f-l" x="179" y="158" text-anchor="middle">attack code</text>
            <rect class="f-box" x="234" y="140" width="98" height="28" rx="14"/>
            <text class="f-l" x="283" y="158" text-anchor="middle">judge version</text>
            <rect class="f-box" x="344" y="140" width="52" height="28" rx="14"/>
            <text class="f-l" x="370" y="158" text-anchor="middle">seed</text>
          </svg>`,
  'checklist': `
          <svg viewBox="0 0 560 300" aria-hidden="true">
            <defs><marker id="fk7" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah"/></marker><marker id="fk7g" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8Z" class="f-ah-g"/></marker></defs>
            <rect class="f-box" x="16" y="102" width="118" height="62" rx="8"/>
            <text class="f-t" x="75" y="127" text-anchor="middle">CANDIDATE</text>
            <text class="f-l" x="75" y="143" text-anchor="middle">build · config</text>
            <path class="f-line" d="M134 133H166M166 62V204"/>
            <line class="f-line" x1="166" y1="62" x2="200" y2="62" marker-end="url(#fk7)"/>
            <line class="f-line" x1="166" y1="133" x2="200" y2="133" marker-end="url(#fk7)"/>
            <line class="f-line" x1="166" y1="204" x2="200" y2="204" marker-end="url(#fk7)"/>
            <rect class="f-box" x="208" y="37" width="176" height="50" rx="8"/>
            <rect class="f-box-g" x="220" y="54" width="15" height="15" rx="3"/>
            <path class="f-line-g" d="M224 61l3 3l6-7" stroke-width="1.5"/>
            <text class="f-t" x="244" y="66">EVAL SUITE PASSED</text>
            <text class="f-l" x="244" y="80">smoke + full</text>
            <rect class="f-box" x="208" y="108" width="176" height="50" rx="8"/>
            <rect class="f-box-g" x="220" y="125" width="15" height="15" rx="3"/>
            <path class="f-line-g" d="M224 132l3 3l6-7" stroke-width="1.5"/>
            <text class="f-t" x="244" y="137">SHIP CHECKS GREEN</text>
            <text class="f-l" x="244" y="151">dashboards · alerts</text>
            <rect class="f-box" x="208" y="179" width="176" height="50" rx="8"/>
            <rect class="f-box-g" x="220" y="196" width="15" height="15" rx="3"/>
            <path class="f-line-g" d="M224 203l3 3l6-7" stroke-width="1.5"/>
            <text class="f-t" x="244" y="208">ROLLBACK READY</text>
            <text class="f-l" x="244" y="222">last-known-good</text>
            <path class="f-line" d="M384 62H410M410 62V204M410 133H444" marker-end="url(#fk7)"/>
            <rect class="f-box-g" x="452" y="102" width="92" height="62" rx="8"/>
            <text class="f-t" x="498" y="127" text-anchor="middle">RELEASE</text>
            <text class="f-l" x="498" y="143" text-anchor="middle">prod</text>
            <line class="f-line-g f-dash" x1="296" y1="229" x2="296" y2="248" marker-end="url(#fk7g)"/>
            <text class="f-l f-g" x="304" y="244">gate fails</text>
            <rect class="f-box-g f-dash" x="208" y="252" width="176" height="40" rx="8"/>
            <text class="f-t" x="296" y="277" text-anchor="middle">RISK REGISTER</text>
          </svg>`
};

function buildBookPages(D, TJ, info, idx, RZ, RE) {
  const x = info[idx];
  const T = x.T;
  const chapters = T.chapters;
  const updated = TJ.updated || D.updated || '';
  const coverUrl = SITE + 'topics/' + T.key + '/';
  const num = String(idx + 1).padStart(2, '0');

  const byName = new Map();
  D.entries.forEach(function (e) { byName.set(e.name, e); });

  const subgroups = Array.isArray(T.subgroups) ? T.subgroups : [];
  const subHtml = subgroups.map(function (g) {
    const gMembers = memberOf(g, D.entries);
    const zhHtml = RZ.blocksHtml(gMembers, { noSectionId: true, noSectionHead: true }).html;
    const enHtml = RE.blocksHtml(gMembers, { noSectionId: true, noSectionHead: true }).html;
    return '      <section class="book-group" id="' + esc(g.id) + '">\n' +
      '        <header class="book-group-head">\n' +
      '          <h2 class="book-group-title"><span class="i18n-zh">' + esc(g.zh) + '</span><span class="i18n-en">' + esc(g.en || g.zh) + '</span></h2>\n' +
      '          <span class="book-group-n"><span class="i18n-zh">' + gMembers.length + ' 个条目</span><span class="i18n-en">' + gMembers.length + (gMembers.length === 1 ? ' entry' : ' entries') + '</span></span>\n' +
      '        </header>\n' +
      (g.line_zh ? '        <p class="book-group-line"><span class="i18n-zh">' + esc(g.line_zh) + '</span><span class="i18n-en">' + esc(g.line_en || g.line_zh) + '</span></p>\n' : '') +
      (g.intro_zh ? '        <p class="book-group-intro"><span class="i18n-zh">' + esc(g.intro_zh) + '</span><span class="i18n-en">' + esc(g.intro_en || g.intro_zh) + '</span></p>\n' : '') +
      '        <div class="book-group-body" data-lang-group="zh">' + zhHtml + '</div>\n' +
      '        <div class="book-group-body" data-lang-group="en">' + enHtml + '</div>\n' +
      '      </section>\n';
  }).join('\n');

  const pages = [];

  /* 封面 / 目录页 */
  const coverList = chapters.map(function (ch, i) {
    return '        <li><a href="' + chapterFile(ch, i) + '">' +
      '<span class="bcl-num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<span class="bcl-title"><span class="i18n-zh">' + esc(ch.title_zh) + '</span><span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></span>' +
      '<span class="bcl-arrow" aria-hidden="true">→</span></a></li>';
  }).join('\n');

  const coverMain =
    bookCrumb(T) + '\n\n' +
    '  <div class="book-layout">\n' +
    bookSide(T, chapters, -1, updated) + '\n' +
    '    <div class="book-main">\n' +
    '      <header class="topic-hero" style="--topic-accent:' + (TOPIC_ACCENTS[T.key] || '#1c4e8a') + '">\n' +
    '        <div class="topic-hero-copy">\n' +
    '        <p class="topic-kicker"><span class="topic-num">' + num + '</span><span class="i18n-zh">问题域</span><span class="i18n-en">Topic</span></p>\n' +
    '        <h1 class="topic-title"><span class="i18n-zh">' + esc(T.zh) + '</span><span class="i18n-en">' + esc(T.en || T.zh) + '</span></h1>\n' +
    '        <p class="topic-intro"><span class="i18n-zh">' + esc(T.intro_zh || '') + '</span><span class="i18n-en">' + esc(T.intro_en || T.intro_zh || '') + '</span></p>\n' +
    '        <p class="topic-meta"><span><span class="i18n-zh">' + chapters.length + ' 章</span><span class="i18n-en">' + chapters.length + ' chapters</span></span>' +
      '<span class="crumb-sep" aria-hidden="true">·</span>' +
      '<span><span class="i18n-zh">更新于 ' + esc(updated) + '</span><span class="i18n-en">Updated ' + esc(updated) + '</span></span></p>\n' +
    '        </div>\n' +
    '        <div class="topic-hero-art" aria-hidden="true">' + (TOPIC_ART[T.key] || '') + '\n        </div>\n' +
    '      </header>\n' +
    '      <ol class="book-cover-list">\n' + coverList + '\n      </ol>\n' +
    '      <figure class="chapter-figure book-cover-figure">' + BOOK_COVER_FIGURE + '\n' +
    '        <figcaption><span class="i18n-zh">全书骨架：五层攻击面，七章沿这条线展开。</span><span class="i18n-en">The book\'s skeleton: five attack-surface layers the seven chapters follow.</span></figcaption>\n' +
    '      </figure>\n' +
    (subHtml ? '\n' + subHtml : '') +
    '    </div>\n' +
    '  </div>';

  pages.push({
    file: 'index.html',
    html: bookShell({
      prefix: '../../',
      title: T.zh + ' · AI 安全知识库｜AI 安全百科',
      descr: (T.intro_zh || '') + '共 ' + chapters.length + ' 章。',
      url: coverUrl,
      updated: updated,
      main: coverMain,
      ld: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': coverUrl,
            name: T.zh,
            alternateName: T.en || T.zh,
            description: T.intro_zh || '',
            url: coverUrl,
            inLanguage: 'zh-CN',
            isPartOf: { '@type': 'WebSite', name: 'AI 安全百科', url: SITE },
            about: (T.tags || []).map(function (g) { return { '@type': 'Thing', name: g }; })
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'AI 安全百科', item: SITE },
              { '@type': 'ListItem', position: 2, name: '目录', item: SITE + '#topics' },
              { '@type': 'ListItem', position: 3, name: T.zh, item: coverUrl }
            ]
          },
          {
            '@type': 'Book',
            '@id': coverUrl + '#book',
            name: T.zh,
            alternateName: T.en || T.zh,
            url: coverUrl,
            inLanguage: 'zh-CN',
            hasPart: chapters.map(function (ch, i) {
              return { '@type': 'Chapter', name: ch.title_zh, url: coverUrl + chapterFile(ch, i) };
            })
          }
        ]
      }
    })
  });

  /* 每章一个页面 */
  chapters.forEach(function (ch, i) {
    const file = chapterFile(ch, i);
    const url = coverUrl + file;
    const cnum = String(i + 1).padStart(2, '0');
    const paras = (ch.paras_zh || []).map(function (p, k) {
      return '        <p><span class="i18n-zh">' + esc(p) + '</span>' +
        '<span class="i18n-en">' + esc((ch.paras_en || [])[k] || '') + '</span></p>';
    }).join('\n');
    const points = (ch.points_zh && ch.points_zh.length) ?
      '        <ul class="chapter-points">\n' +
      ch.points_zh.map(function (p, k) {
        return '          <li><span class="i18n-zh">' + esc(p) + '</span>' +
          '<span class="i18n-en">' + esc((ch.points_en || [])[k] || '') + '</span></li>';
      }).join('\n') +
      '\n        </ul>\n' : '';
    const chips = (ch.entries || []).map(function (n) {
      const e = byName.get(n);
      if (!e) return '';
      return '<a href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' + esc(e.name) + '</a>';
    }).filter(Boolean).join('');
    const entriesLine = chips ?
      '        <p class="chapter-entries"><span class="chapter-entries-label"><span class="i18n-zh">延伸阅读</span><span class="i18n-en">Further reading</span></span>' + chips + '</p>\n' : '';
    const figSvg = BOOK_FIGURES[ch.id] || '';
    const fig = figSvg ?
      '        <figure class="chapter-figure">' + figSvg + '\n' +
      '          <figcaption><span class="i18n-zh">图 ' + cnum + ' · ' + esc(ch.fig_zh || '') + '</span><span class="i18n-en">Figure ' + cnum + ' · ' + esc(ch.fig_en || '') + '</span></figcaption>\n' +
      '        </figure>\n' : '';

    const main =
      bookCrumb(T, ch) + '\n\n' +
      '  <div class="book-layout">\n' +
      bookSide(T, chapters, i, updated) + '\n' +
      '    <div class="book-main">\n' +
      '      <article class="chapter" id="' + esc(ch.id || 'ch-' + (i + 1)) + '">\n' +
      '        <header class="chapter-head chapter-head-page">\n' +
      '          <span class="chapter-num" aria-hidden="true">' + cnum + '</span>\n' +
      '          <h1 class="chapter-title"><span class="i18n-zh">' + esc(ch.title_zh) + '</span><span class="i18n-en">' + esc(ch.title_en || ch.title_zh) + '</span></h1>\n' +
      '        </header>\n' +
      '        <div class="chapter-body">\n' + paras + '\n        </div>\n' +
      fig + points + entriesLine +
      '      </article>\n\n' +
      bookPager(chapters, i) + '\n' +
      '    </div>\n' +
      '  </div>';

    pages.push({
      file: file,
      html: bookShell({
        prefix: '../../',
        title: cnum + ' ' + ch.title_zh + ' · ' + T.zh + '｜AI 安全百科',
        descr: (ch.paras_zh || [])[0] || T.intro_zh || '',
        url: url,
        updated: updated,
        main: main,
        ld: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'AI 安全百科', item: SITE },
                { '@type': 'ListItem', position: 2, name: '目录', item: SITE + '#topics' },
                { '@type': 'ListItem', position: 3, name: T.zh, item: coverUrl },
                { '@type': 'ListItem', position: 4, name: ch.title_zh, item: url }
              ]
            },
            {
              '@type': 'Chapter',
              name: ch.title_zh,
              url: url,
              position: i + 1,
              isPartOf: { '@type': 'Book', name: T.zh, url: coverUrl }
            }
          ]
        }
      })
    });
  });

  return pages;
}

function buildRedirectPage(r, topics) {
  const targetKey = r.to.split('#')[0].replace(/\/$/, '').split('/')[0].replace(/\.html$/, '');
  const target = topics.find(function (T) { return T.key === targetKey; });
  const zh = r.zh || r.from;
  const en = r.en || zh;
  const tzh = target ? target.zh : targetKey;
  const ten = target ? (target.en || target.zh) : targetKey;
  const href = r.to;
  return '<!DOCTYPE html>\n' +
    '<html lang="zh-CN">\n' +
    '<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(zh) + ' · 已并入 ' + esc(tzh) + '｜AI 安全百科</title>\n' +
    '<meta name="robots" content="noindex, follow">\n' +
    '<link rel="canonical" href="' + esc(SITE + 'topics/' + href) + '">\n' +
    '<meta http-equiv="refresh" content="0; url=' + esc(href) + '">\n' +
    '<script>location.replace(' + JSON.stringify(href) + ');</script>\n' +
    '</head>\n' +
    '<body>\n' +
    '<p>「' + esc(zh) + '」已并入「<a href="' + esc(href) + '">' + esc(tzh) + '</a>」，正在前往新位置。</p>\n' +
    '<p lang="en">“' + esc(en) + '” is now part of the <a href="' + esc(href) + '">' + esc(ten) + '</a>. Redirecting…</p>\n' +
    '</body>\n' +
    '</html>\n';
}

function buildTopicUrls(info, lastmod) {
  const rows = [];
  info.forEach(function (x) {
    const T = x.T;
    if (T.chapters && T.chapters.length) {
      const base = SITE + 'topics/' + T.key + '/';
      rows.push(base);
      T.chapters.forEach(function (ch, i) { rows.push(base + chapterFile(ch, i)); });
    } else {
      rows.push(SITE + 'topics/' + T.key + '.html');
    }
  });
  return rows.map(function (u) {
    return '  <url>\n' +
      '    <loc>' + esc(u) + '</loc>\n' +
      '    <lastmod>' + esc(lastmod) + '</lastmod>\n' +
      '    <changefreq>monthly</changefreq>\n' +
      '    <priority>0.8</priority>\n' +
      '  </url>';
  }).join('\n');
}

/* 删掉配置里已不存在的主题页：topics/ 是构建产物目录，只清理符合 key 命名的
   .html，别的文件不碰。 */
function pruneTopicPages(keep) {
  fs.readdirSync(TOPICS_DIR).forEach(function (f) {
    if (/^[a-z][a-z0-9-]*\.html$/.test(f) && !keep.has(f)) {
      fs.unlinkSync(path.join(TOPICS_DIR, f));
      console.log('  已删除过期主题页: topics/' + f);
    }
  });
}

function main() {
  /* AISecDB 快照 + 站点补充目录（标准/框架、AI 安全工具），合并后再预渲染。
     补充目录独立于 entries.js，pull-data.js 更新快照不会丢站点侧条目。 */
  const D = splitResources(mergeCatalog(loadData(), loadCatalog()));
  const render = require(path.join(ROOT, 'assets', 'render.js'));

  /* 预渲染状态：中文 / 全部板块 / 推荐排序。首页没有搜索和筛选，这就是唯一的一版。 */
  const state = function () {
    return { lang: 'zh', q: '', sec: 'all', tag: '', sort: 'default' };
  };
  const R = render.create(D, state);
  const RE = render.create(D, function () {
    return { lang: 'en', q: '', sec: 'all', tag: '', sort: 'default' };
  });

  const TJ = loadTopics();
  const topicLinks = {};
  TJ.topics.forEach(function (T) {
    if (T.chapters && T.chapters.length) return;
    if (Array.isArray(T.sections) && T.sections.length === 1) {
      topicLinks[T.sections[0]] = 'topics/' + T.key + '.html';
    }
  });

  /* 首页窄幅赞助位：放在列表底部、末条内容之后，不再贴着 hero。
     静态 SVG 占位，970×90 / 728×90 两版由 <picture> 按视口选，不挂第三方脚本。 */
  const AD_STRIP =
    '\n        <aside class="ad-slot" aria-label="赞助位招租 / Sponsored placement">\n' +
    '          <p class="ad-eyebrow"><span data-zh="SPONSOR · 合作位" data-en="SPONSOR · Partner slot">SPONSOR · 合作位</span></p>\n' +
    '          <a class="ad-slot-link" href="#" aria-label="赞助位招租 / Sponsored placement">\n' +
    '            <picture>\n' +
    '              <source media="(max-width: 1023px)" srcset="assets/ads/ad-leaderboard-728x90.svg">\n' +
    '              <img src="assets/ads/ad-leaderboard-970x90.svg" width="970" height="90" alt="AD SLOT · 赞助位招租" loading="lazy" decoding="async">\n' +
    '            </picture>\n' +
    '          </a>\n' +
    '        </aside>\n' +
    '        ';

  const out = R.blocksHtml(R.ALL, { noSectionId: true, topicLinks: topicLinks, limit: HOME_SECTION_LIMIT });
  const outEn = RE.blocksHtml(RE.ALL, { noSectionId: true, topicLinks: topicLinks, limit: HOME_SECTION_LIMIT });
  if (!out.shown) throw new Error('渲染出 0 个条目，检查 data/entries.js');

  /* 「全部收录」目录头带着条目数、板块数和更新日期一起预渲染：没有 app.js 了，
     这几个数字只能来自构建期。data-zh/data-en 由 assets/page.js 做语言切换。

     卡片区不走 data-zh：中英两版整块都在 DOM 里，按 html[data-lang] 由 CSS
     二选一（和主题页同一个机制）。两份都省略板块 id，避免重复。 */
  const updated = D.updated || '';
  const countZh = out.shown + ' 个条目 · ' + R.SECS.length + ' 个板块' + (updated ? ' · 更新于 ' + updated : '');
  const countEn = out.shown + ' entries · ' + R.SECS.length + (R.SECS.length === 1 ? ' section' : ' sections') + (updated ? ' · Updated ' + updated : '');
  const dirHead =
    '      <div class="directory-head">\n' +
    '        <div class="directory-title-wrap">\n' +
    '          <p class="directory-kicker">CURATED DIRECTORY</p>\n' +
    '          <h2 class="directory-title"><span data-zh="全部收录" data-en="All entries">全部收录</span></h2>\n' +
    '        </div>\n' +
    '        <p class="directory-meta"><span data-zh="' + esc(countZh) + '" data-en="' + esc(countEn) + '">' + esc(countZh) + '</span></p>\n' +
    '      </div>\n' +
    '      <!-- 首帧分区：在 #list 解析前按 hash 或侧栏首项给 <html> 设 data-home-sec，\n' +
    '           配合 assets/style.css 的显式规则先隐藏其它板块，避免整页列表闪一下。 -->\n' +
    '      <script>\n' +
    '        (function () {\n' +
    '          var tabs = document.querySelectorAll(\'#topics .topic-item[data-section]\');\n' +
    '          var m = /^#(?:sec-)?([a-z0-9-]+)$/i.exec(location.hash || \'\');\n' +
    '          var k = m ? m[1].toLowerCase() : \'\';\n' +
    '          var ok = false;\n' +
    '          for (var i = 0; i < tabs.length; i++) {\n' +
    '            if (tabs[i].getAttribute(\'data-section\') === k) { ok = true; break; }\n' +
    '          }\n' +
    '          if (!ok) k = tabs.length ? (tabs[0].getAttribute(\'data-section\') || \'\') : \'\';\n' +
    '          if (k) document.documentElement.setAttribute(\'data-home-sec\', k);\n' +
    '        })();\n' +
    '      </script>\n';

  let html = fs.readFileSync(INDEX, 'utf8');
  html = inject(html, 'LIST', dirHead +
    '      <div id="list">\n' +
    '        <div class="search-results" id="search-results" hidden></div>\n' +
    '        <div data-lang-group="zh">' + readable(out.html) + AD_STRIP + '</div>\n' +
    '        <div data-lang-group="en">' + readable(outEn.html) + AD_STRIP + '</div>\n' +
    '        <p class="list-empty" id="list-empty" hidden data-zh="没有匹配的条目，换个关键词试试。" data-en="No matching entries — try another keyword.">没有匹配的条目，换个关键词试试。</p>\n' +
    '      </div>');
  html = inject(html, 'LD',
    '<script type="application/ld+json">\n' +
    JSON.stringify(buildLd(R.ALL), null, 2) +
    '\n</script>');

  /* ── 目录与主题页 ── */
  let info = [];
  if (TJ.topics.length) {
    const v = validateTopics(TJ.topics, R.ALL);
    v.warns.forEach(function (w) { console.warn('  warn: ' + w); });
    if (v.errs.length) {
      v.errs.forEach(function (e) { console.error('  error: ' + e); });
      throw new Error('topics.json 校验未通过，共 ' + v.errs.length + ' 处错误。没有写入任何文件。');
    }
    const rv = validateRedirects(TJ.redirects || [], TJ.topics);
    rv.errs.forEach(function (e) { console.error('  error: ' + e); });
    if (rv.errs.length) {
      throw new Error('topics.json redirects 校验未通过，共 ' + rv.errs.length + ' 处错误。没有写入任何文件。');
    }

    info = TJ.topics.map(function (T) { return { T: T, members: memberOf(T, R.ALL) }; });

    const covered = new Set();
    info.forEach(function (x) { x.members.forEach(function (e) { covered.add(e.name); }); });
    const uncovered = R.ALL.filter(function (e) { return !covered.has(e.name); }).map(function (e) { return e.name; });
    if (uncovered.length) console.warn('  warn: 不属于任何主题的条目：' + uncovered.join('、'));
    info.filter(function (x) { return !x.members.length; }).forEach(function (x) {
      console.warn('  warn: 主题「' + x.T.key + '」没有任何条目');
    });

    html = inject(html, 'TOPICS', topicBand(info), '  ');
    html = inject(html, 'NAVTOPICS', navTopicLinks(info), '      ');
    html = inject(html, 'NAVMENU', navMenuLinks(info), '    ');

    /* Hero 右侧的收录概览：数字全部来自本次构建，不手写。
       七个板块各一张配色卡，不再单列总数；data-sec 对应板块主题色。 */
    const heroStandards = R.ALL.filter(function (e) { return e.section === 'standards'; }).length;
    const heroDatasets = R.ALL.filter(function (e) { return e.section === 'datasets'; }).length;
    const heroCyberModels = R.ALL.filter(function (e) { return e.section === 'cyber-models'; }).length;
    const heroScholars = R.ALL.filter(function (e) { return e.section === 'scholars'; }).length;
    const heroJournals = R.ALL.filter(function (e) { return e.section === 'journals'; }).length;
    const heroConferences = R.ALL.filter(function (e) { return e.section === 'conferences'; }).length;
    const heroProducts = R.ALL.filter(function (e) { return e.kind === 'product'; }).length;
    const heroTopics = TJ.topics.length;
    const heroFootZh = heroTopics + ' 个主题' + (updated ? ' · 更新于 ' + updated : '');
    const heroFootEn = heroTopics + (heroTopics === 1 ? ' topic' : ' topics') + (updated ? ' · Updated ' + updated : '');
    const heroStat = function (n, sec, zh, en) {
      return '          <div class="hero-stat" data-sec="' + sec + '">' +
        '<span class="hero-stat-n" data-count="' + n + '">' + n + '</span>' +
        '<span class="hero-stat-l" data-zh="' + zh + '" data-en="' + en + '">' + zh + '</span></div>';
    };
    const heroStats = [
      heroStat(heroStandards, 'standards', '行业标准与规范', 'industry standards & specifications'),
      heroStat(heroDatasets, 'datasets', 'LLM评测数据集', 'LLM evaluation datasets'),
      heroStat(heroCyberModels, 'cyber-models', '网络安全专用模型', 'cyber security models'),
      heroStat(heroScholars, 'scholars', '学者', 'scholars'),
      heroStat(heroJournals, 'journals', '期刊', 'journals'),
      heroStat(heroConferences, 'conferences', '会议', 'conferences'),
      heroStat(heroProducts, 'redteam', 'AI 安全工具', 'AI security tools')
    ].join('\n');
    html = inject(html, 'HEROSTATS', heroStats, '          ');
    html = inject(html, 'HEROFOOT',
      '            <span data-zh="' + esc(heroFootZh) + '" data-en="' + esc(heroFootEn) + '">' + esc(heroFootZh) + '</span>',
      '          ');

    fs.mkdirSync(TOPICS_DIR, { recursive: true });
    const keep = new Set();
    info.forEach(function (x, i) {
      if (x.T.chapters && x.T.chapters.length) {
        /* 书页：topics/<key>/ 下写目录页与各章，顺手清掉已改名/删除的旧章页 */
        const dir = path.join(TOPICS_DIR, x.T.key);
        fs.mkdirSync(dir, { recursive: true });
        const keepCh = new Set();
        buildBookPages(D, TJ, info, i, R, RE).forEach(function (p) {
          fs.writeFileSync(path.join(dir, p.file), p.html);
          keepCh.add(p.file);
        });
        fs.readdirSync(dir).forEach(function (f) {
          if (/\.html$/.test(f) && !keepCh.has(f)) {
            fs.unlinkSync(path.join(dir, f));
            console.log('  已删除过期章节页: topics/' + x.T.key + '/' + f);
          }
        });
      } else {
        fs.writeFileSync(path.join(TOPICS_DIR, x.T.key + '.html'), buildTopicPage(D, TJ, info, i, R, RE));
        keep.add(x.T.key + '.html');
      }
    });
    (TJ.redirects || []).forEach(function (r) {
      fs.writeFileSync(path.join(TOPICS_DIR, r.from + '.html'), buildRedirectPage(r, TJ.topics));
      keep.add(r.from + '.html');
    });
    pruneTopicPages(keep);
  } else if (html.indexOf('PRERENDER:TOPICS:START') >= 0) {
    html = inject(html, 'TOPICS', '', '  ');
  }

  fs.writeFileSync(INDEX, html);

  if (fs.existsSync(OPEN_DATA)) {
    let od = fs.readFileSync(OPEN_DATA, 'utf8');
    od = inject(od, 'OPENMETA', openDataMeta(D), '      ');
    od = inject(od, 'OPENDATA', openDataOverview(D), '  ');
    const odUpdated = updated || '';
    od = inject(od, 'OPENUPDATED',
      '<span data-zh="更新于 ' + esc(odUpdated) + '" data-en="Updated ' + esc(odUpdated) + '">更新于 ' + esc(odUpdated) + '</span>',
      '      ');
    fs.writeFileSync(OPEN_DATA, od);
  }

  /* lastmod 跟着数据走，只前进不后退：日期往回走会让搜索引擎以为页面变旧了。
     第一个 <lastmod> 是首页的；主题页的 lastmod 在 PRERENDER:TOPICS 块里，
     取数据与主题配置两者较新的日期。 */
  let lastmod = '(未设置)';
  if (fs.existsSync(SITEMAP)) {
    const sm = fs.readFileSync(SITEMAP, 'utf8');
    const cur = (sm.match(/<lastmod>([\d-]+)<\/lastmod>/) || [])[1] || '';
    lastmod = D.updated && D.updated > cur ? D.updated : cur;
    if (lastmod) {
      let next = sm;
      if (next.indexOf('PRERENDER:TOPICS:START') >= 0) {
        const tUpdated = [D.updated || '', TJ.updated || ''].sort().pop() || lastmod;
        next = inject(next, 'TOPICS', info.length ? buildTopicUrls(info, tUpdated) : '', '  ');
      }
      next = next.replace(/<lastmod>[\d-]+<\/lastmod>/, '<lastmod>' + lastmod + '</lastmod>');
      if (next !== sm) fs.writeFileSync(SITEMAP, next);
    }
  }

  const topicMsg = info.length ? '，' + info.length + ' 个主题页' : '';
  console.log('预渲染完成：%d 个条目 / %d 个板块%s，sitemap lastmod=%s',
    out.shown, R.SECS.length, topicMsg, lastmod);
  console.log('记得 git diff 看一眼再提交。');
}

main();
