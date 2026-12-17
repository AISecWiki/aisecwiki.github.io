/* 渲染层：数据 → HTML 字符串，全程不碰 DOM。
 *
 * 首页与主题页的静态内容由 scripts/gen-static.js 在构建期生成；首页搜索时
 * assets/page.js 也会在浏览器里合并完整数据，用这份渲染层输出命中结果。
 *
 * 状态通过 getState() 惰性读取：生成脚本传固定状态（中文 / 推荐排序），
 * 主题页再传一次 lang=en 的状态生成英文版卡片；首页搜索按中英文各建一个实例。
 *
 * 双环境导出保留：node 走 module.exports，浏览器挂 window.AISECPEDIARender。
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AISECPEDIARender = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ICON = {
    star: '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M8 1.6l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.3l-3.8 2.1.7-4.3-3.1-3 4.3-.6z" fill="currentColor"></path></svg>',
    doc: '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path><path d="M9 1.5V5h4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path></svg>'
  };

  /* 标签的英文显示名。标签本身（tags 字段）是数据里的唯一标识，
     这里只做展示层翻译，没收录的标签原样显示。 */
  var TAG_EN = {
    '模型安全': 'Model security', 'LLM 防护': 'LLM protection', 'Agent 管控': 'Agent governance',
    'Copilot': 'Copilot', '对抗攻防': 'Adversarial', '提示注入': 'Prompt injection', 'MLDR': 'MLDR',
    'AI 防火墙': 'AI firewall', '红队': 'Red team', '推理安全': 'Inference security',
    '网关': 'Gateway', '影子 AI': 'Shadow AI', '全生命周期': 'Full lifecycle', 'MCP': 'MCP',
    '运行时管控': 'Runtime controls', '可观测': 'Observability', '护栏': 'Guardrails',
    '评估': 'Evaluation', 'RAG': 'RAG', '访问控制': 'Access control',
    '自主渗透智能体': 'Autonomous pentest agents', 'LLM 漏扫': 'LLM-powered scanners',
    '智能体审计': 'Agent & app auditing', 'Skills 审计': 'Agent Skills auditing',
    '自主漏洞发现': 'Autonomous vuln discovery', 'Agent 工具箱': 'Agentic security toolkits',
    '专栏': 'Column', '工具拆解': 'Tool teardowns', '标准': 'Standards', '清单': 'Checklist',
    '威胁矩阵': 'Threat matrix', '知识库': 'Knowledge base', '博客': 'Blog', '框架': 'Framework',
    '大厂': 'Big tech', '合规': 'Compliance', '评测集': 'Eval set', '鲁棒性': 'Robustness',
    '对抗攻击': 'Adversarial attacks', '数据集': 'Dataset', '工具集': 'Tool collection',
    '索引': 'Index', '漏洞': 'Vulnerabilities', '档案': 'Case files',
    '越狱': 'Jailbreak', '可信': 'Trustworthiness', 'CTF': 'CTF',
    '安全对齐': 'Safety alignment', '生物安全': 'Biosecurity',
    '治理': 'Governance', 'AI 安全工具': 'AI security tool', 'AI 渗透': 'AI pentesting',
    '自主渗透': 'Autonomous pentesting', '多智能体': 'Multi-agent',
    'AI 安全平台': 'AI security platform', '攻击模拟': 'Attack simulation',
    '运行时防护': 'Runtime protection', '模型评测': 'Model evaluation',
    '开源': 'Open source', 'Agent 安全': 'Agent security',
    'LLM 安全': 'LLM security', '隐私': 'Privacy', '智能体安全': 'Agent security',
    '隐私计算': 'Privacy-preserving computation', '差分隐私': 'Differential privacy',
    '成员推断': 'Membership inference', '联邦学习': 'Federated learning',
    '数据安全': 'Data security', '深伪检测': 'Deepfake detection',
    '网络攻防': 'Cyber offense & defence', '后门': 'Backdoors',
    '系统安全': 'Systems security', 'AI 安全': 'AI security',
    '学者': 'Scholar', '期刊': 'Journal', '会议': 'Conference',
    '顶会': 'Top conference', '学术': 'Academic', '工业': 'Industry', '研讨会': 'Workshop',
    '代码安全': 'Code security', '供应链': 'Supply chain', '威胁情报': 'Threat intelligence',
    '日志分析': 'Log analysis', '逆向工程': 'Reverse engineering', '沙箱': 'Sandbox',
    '威胁分析': 'Threat analysis', '威胁建模': 'Threat modeling', '蜜罐': 'Honeypot',
    '模糊测试': 'Fuzzing', '榜单': 'Leaderboard', '技术报告': 'Technical report'
  };

  function create(D, getState) {
    var SECS = (D && D.sections) || [];
    var byKey = {};
    SECS.forEach(function (s) { byKey[s.key] = s; });

    var ALL = ((D && D.entries) || []).filter(function (e) {
      if (!e || !e.name || !e.url) return false;
      if (!byKey[e.section]) console.warn('[aisecpedia] 未知 section，条目已跳过:', e.name, e.section);
      return !!byKey[e.section];
    });

    function st() { return (getState && getState()) || {}; }
    function isEn() { return st().lang === 'en'; }

    /* ── 工具函数 ─────────────────────────────────────────── */
    function esc(s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    }

    function fmtStar(n) {
      if (n >= 10000) return Math.round(n / 1000) + 'k';
      if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
      return String(n);
    }

    function desc(e) { return isEn() ? (e.desc_en || e.desc || '') : (e.desc || e.desc_en || ''); }

    function t(zh, en) { return isEn() ? en : zh; }

    function tagLabel(g) { return isEn() ? (TAG_EN[g] || g) : g; }

    /* 详情弹窗用的扩展字段：中英各一版，缺省回落另一种语言 */
    function locField(e, key) {
      var primary = isEn() ? e[key + '_en'] : e[key];
      var fallback = isEn() ? e[key] : e[key + '_en'];
      if (typeof primary === 'string' && primary.trim()) return primary;
      return typeof fallback === 'string' ? fallback : '';
    }
    function locList(e, key) {
      function clean(v) {
        if (typeof v === 'string') v = [v];
        return Array.isArray(v) ? v.filter(function (x) { return typeof x === 'string' && x.trim(); }) : [];
      }
      var primary = clean(isEn() ? e[key + '_en'] : e[key]);
      return primary.length ? primary : clean(isEn() ? e[key] : e[key + '_en']);
    }

    /* 条目名与发布方：中文条目在英文界面用 name_en / publisher_en，缺省回退原文 */
    function displayName(e) { return isEn() ? (e.name_en || e.name) : e.name; }
    function pub(e) { return isEn() ? (e.publisher_en || e.publisher || '') : (e.publisher || e.publisher_en || ''); }
    function vend(e) { return isEn() ? (e.vendor_en || e.vendor || '') : (e.vendor || e.vendor_en || ''); }

    /* 品牌图标只认本地文件（scripts/fetch-logos.sh 抓的）。
       试过运行时现取 favicon.im：抓不到时它会回一张通用的 "f" 占位图，
       于是三家不同公司顶上出现同一个假 logo——比首字母更糟，所以宁可退回 monogram。 */
    function logoList(e) { return e.logo ? [e.logo] : []; }

    function markHtml(e, cls) {
      var list = logoList(e);
      var fb = esc(String(e.name).trim().charAt(0).toUpperCase());
      return '<span class="logo-mount ' + cls + (list.length ? '' : ' no-logo') + '" data-try="' +
        esc(JSON.stringify(list)) + '"><img alt="" loading="lazy" decoding="async"><i class="mark-fb">' + fb + '</i></span>';
    }

    /* ── 排序 ─────────────────────────────────────────────── */
    function sortList(list) {
      var out = list.slice();
      var mode = st().sort || 'default';
      var feat = function (e) { return e.status === 'featured' ? 0 : 1; };
      if (mode === 'star') {
        out.sort(function (a, b) { return (b.star || 0) - (a.star || 0) || feat(a) - feat(b); });
      } else if (mode === 'new') {
        out.sort(function (a, b) { return String(b.added || '').localeCompare(String(a.added || '')) || (b.star || 0) - (a.star || 0); });
      } else if (mode === 'az') {
        out.sort(function (a, b) { return a.name.localeCompare(b.name, 'en'); });
      } else {
        out.sort(function (a, b) {
          return feat(a) - feat(b) || (b.star || 0) - (a.star || 0) ||
                 String(b.added || '').localeCompare(String(a.added || ''));
        });
      }
      return out;
    }

    /* ── 渲染 ─────────────────────────────────────────────── */
    /* data-search 与首页搜索共用：中英双语的检索文本，包含所有可搜字段。 */
    function searchText(e) {
      var extraHay = [e.bio || '', e.bio_en || '', e.affiliation || '', e.affiliation_en || '',
        e.role || '', e.role_en || ''
      ].concat(e.research || [], e.research_en || [], e.highlights || [], e.highlights_en || [])
        .filter(function (x) { return typeof x === 'string' && x.trim(); });
      return [e.name, e.name_en || '', e.publisher || '', e.publisher_en || '', e.vendor || '',
        e.vendor_en || '', e.desc || '', e.desc_en || '', e.intro || '', e.intro_en || ''
      ].concat((e.tags || []).map(function (g) {
        return g + ' ' + (TAG_EN[g] || '');
      })).concat(extraHay).join(' ');
    }

    /* 全站是纯静态文档，标签只做展示，不做点击筛选。
       opts.noSectionId：主题页同一页里 zh/en 两版卡片都在 DOM 里（CSS 二选一显示），
       省略板块 id 避免重复。 */
    function card(e, opts) {
      opts = opts || {};
      var s = byKey[e.section] || {};
      var nm = displayName(e);
      var featured = e.status === 'featured' ? '<span class="badge-featured">' + esc(t('推荐', 'PICK')) + '</span>' : '';
      var tags = (e.tags || []).map(function (g) {
        return '<span class="tag">' + esc(tagLabel(g)) + '</span>';
      }).join('');
      var hay = searchText(e);

      /* 产品卡片：整卡是一个打开弹窗的按钮。官方链接放在弹窗里，
         卡片本身不再嵌套 <a>，避免点击区域与可访问名称打架。 */
      if (e.kind === 'product') {
        var payload = {
          type: 'product',
          name: nm,
          sub: vend(e),
          url: e.url,
          kicker: t('AI 安全工具', 'AI security tool'),
          tags: (e.tags || []).map(tagLabel),
          intro: isEn() ? (e.intro_en || e.intro || desc(e)) : (e.intro || e.intro_en || desc(e)),
          linkLabel: t('访问官方网站', 'Visit official site')
        };
        return '<article class="card card-product" data-search="' + esc(hay) +
          '" data-detail="' + esc(JSON.stringify(payload)) +
          '" style="--cat:' + esc(s.color || 'var(--accent)') + '">' +
          '<button class="card-hit" type="button" aria-haspopup="dialog" aria-label="' +
            esc(t('查看 ' + nm + ' 的简介', 'View the ' + nm + ' profile')) + '"></button>' +
          '<div class="card-top">' +
            markHtml(e, 'card-mark') +
            '<span class="card-id">' +
              '<span class="card-name">' + esc(nm) + featured + '</span>' +
              '<span class="card-sub">' + esc(vend(e)) + '</span>' +
              '<p class="card-desc">' + esc(desc(e)) + '</p>' +
            '</span>' +
          '</div>' +
          '<div class="card-foot">' + tags +
            '<span class="card-more">' + esc(t('查看简介', 'View profile')) +
              '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>' +
            '</span>' +
          '</div>' +
        '</article>';
      }

      /* 学者卡片：整卡打开详情弹窗，个人主页链接放在弹窗里。
         数据里缺省的扩展字段（单位 / 职位 / 研究方向 / 代表性信息）传空值，
         由弹窗按行隐藏，结构保留给后续数据扩容。 */
      if (e.section === 'scholars') {
        var aff = locField(e, 'affiliation');
        var role = locField(e, 'role');
        var sub = [aff, role].filter(Boolean).join(' · ');
        var scholarPayload = {
          type: 'scholar',
          name: nm,
          sub: sub,
          url: e.url,
          kicker: t('AI 安全学者', 'AI security scholar'),
          tags: (e.tags || []).map(tagLabel),
          intro: locField(e, 'bio') || desc(e),
          linkLabel: t('访问个人主页', 'Visit homepage'),
          details: {
            affiliation: aff,
            role: role,
            research: locList(e, 'research'),
            highlights: locList(e, 'highlights'),
            region: e.region || ''
          }
        };
        return '<article class="card card-scholar" data-search="' + esc(hay) +
          '" data-detail="' + esc(JSON.stringify(scholarPayload)) +
          '" style="--cat:' + esc(s.color || 'var(--accent)') + '">' +
          '<button class="card-hit" type="button" aria-haspopup="dialog" aria-label="' +
            esc(t('查看 ' + nm + ' 的详情', 'View details for ' + nm)) + '"></button>' +
          '<div class="card-top">' +
            markHtml(e, 'card-mark') +
            '<span class="card-id">' +
              '<span class="card-name">' + esc(nm) + featured +
                (e.region ? '<span class="card-region">' + esc(e.region) + '</span>' : '') +
              '</span>' +
              (sub ? '<span class="card-sub">' + esc(sub) + '</span>' : '') +
              '<p class="card-desc">' + esc(desc(e)) + '</p>' +
            '</span>' +
          '</div>' +
          '<div class="card-foot">' + tags +
            '<span class="card-more">' + esc(t('查看详情', 'View details')) +
              '<svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>' +
            '</span>' +
          '</div>' +
        '</article>';
      }

      var meta = [];
      if (e.star) meta.push('<span class="card-star" title="GitHub stars">' + ICON.star + ' ' + esc(fmtStar(e.star)) + '</span>');
      if (e.post) meta.push('<a class="card-post" href="' + esc(e.post) + '" target="_blank" rel="noopener noreferrer">' + ICON.doc + ' ' + esc(t('深度长文', 'Deep dive')) + '</a>');
      var by = pub(e);

      return '<article class="card" data-search="' + esc(hay) + '" style="--cat:' + esc(s.color || 'var(--accent)') + '">' +
        '<div class="card-top">' +
          markHtml(e, 'card-mark') +
          '<span class="card-id">' +
            '<span class="card-name">' +
              '<a href="' + esc(e.url) + '" target="_blank" rel="noopener noreferrer">' + esc(nm) +
                '<svg class="card-ext" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">' +
                '<path d="M6 3H3v10h10v-3M9 3h4v4M13 3L7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path></svg>' +
              '</a>' + featured +
              (e.region ? '<span class="card-region">' + esc(e.region) + '</span>' : '') +
            '</span>' +
            (by ? '<span class="card-sub">' + esc(by) + '</span>' : '') +
            '<p class="card-desc">' + esc(desc(e)) + '</p>' +
          '</span>' +
        '</div>' +
        ((tags || meta.length) ? '<div class="card-foot">' + tags + (meta.length ? '<span class="card-meta">' + meta.join('') + '</span>' : '') + '</div>' : '') +
      '</article>';
    }

    /* #list 的内容：按板块分组、组内排序。抽出来是为了让预渲染脚本能生成
       和浏览器逐字节一致的那一版（默认状态：中文 / 全部板块 / 推荐排序 / 无搜索词）。
       opts.limit 仅用于首页限条，不影响 shown 返回的总条数。 */
    function blocksHtml(hit, opts) {
      opts = opts || {};
      var html = '';
      var shown = 0;
      var limit = opts.limit > 0 ? opts.limit : 0;
      var sec = st().sec || 'all';
      var topicLinks = opts.topicLinks || {};
      SECS.forEach(function (s) {
        var full = sortList(hit.filter(function (e) { return e.section === s.key; }));
        if (!full.length) return;
        var total = full.length;
        var list = limit ? full.slice(0, limit) : full;
        shown += total;
        var blurb = isEn() ? (s.desc_en || s.desc) : (s.desc || s.desc_en);
        /* 单板块视图不重复渲染板块标题：侧栏和面包屑已经说过同一个词了；
           主题页也传 noSectionHead —— 页面 H1 就是主题名，板块标题反而是噪音 */
        var head = sec === 'all' && !opts.noSectionHead
          ? '<h2 class="block-head"><span>' + esc(isEn() ? s.en : s.zh) + '</span>' +
            '<span class="block-n">' + total + '</span></h2>'
          : '';
        var more = topicLinks[s.key]
          ? '<a class="block-more" href="' + esc(topicLinks[s.key]) + '">' +
            (isEn() ? 'View topic page' : '查看主题页') +
            ' <span aria-hidden="true">→</span></a>'
          : '';
        var intro = (!opts.noSectionHead && (blurb || more))
          ? '<div class="block-intro">' +
            (blurb ? '<p class="block-desc">' + esc(blurb) + '</p>' : '') +
            more +
            '</div>'
          : '';
        /* 板块内再分组（如 AI 安全工具的商用 / 开源）：每组一个小标题，
           卡片与排序逻辑不变，产品卡的弹窗入口也保持原样。 */
        var body = '<div class="grid">' + list.map(function (e) { return card(e, opts); }).join('') + '</div>';
        if (s.groups && s.groups.length) {
          var gh = opts.noSectionHead ? 'h2' : 'h3';
          body = s.groups.map(function (g) {
            var items = list.filter(function (e) { return (e.group || s.groups[0].key) === g.key; });
            if (!items.length) return '';
            var groupTotal = full.filter(function (e) { return (e.group || s.groups[0].key) === g.key; }).length;
            return '<div class="group" data-group="' + esc(g.key) + '">' +
              '<' + gh + ' class="group-head"><span>' + esc(isEn() ? g.en : g.zh) + '</span>' +
              '<span class="group-n">' + groupTotal + '</span></' + gh + '>' +
              '<div class="grid">' + items.map(function (e) { return card(e, opts); }).join('') + '</div>' +
            '</div>';
          }).join('');
        }
        var foot = limit && topicLinks[s.key]
          ? '<div class="block-foot"><a class="block-all" href="' + esc(topicLinks[s.key]) + '">' +
            '<span>' + esc(t('查看更多', 'View more')) + '</span>' +
            '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">' +
            '<path d="M3 8h9M8.5 4.5L12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>' +
            '</svg></a></div>'
          : '';
        html += '<section class="block" data-sec="' + esc(s.key) + '"' +
          (opts.noSectionId ? '' : ' id="sec-' + esc(s.key) + '"') +
          ' style="--cat:' + esc(s.color || '') + '">' +
          head +
          intro +
          body +
          foot +
        '</section>';
      });
      return { html: html, shown: shown };
    }

    return {
      SECS: SECS, byKey: byKey, ALL: ALL,
      esc: esc, t: t, desc: desc, fmtStar: fmtStar, tagLabel: tagLabel,
      searchText: searchText, markHtml: markHtml, sortList: sortList,
      card: card, blocksHtml: blocksHtml
    };
  }

  return { create: create, ICON: ICON, TAG_EN: TAG_EN };
});
