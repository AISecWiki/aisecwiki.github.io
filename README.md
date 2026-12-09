# AI 安全百科

[aisecpedia.github.io](https://aisecpedia.github.io/) 的源码：纯静态的中英双语 AI 安全知识库，收录评测基准、攻击实现与数据集，按问题域整理。

没有前端框架，也没有运行时渲染。条目列表、主题页、书籍章节、JSON-LD 和 sitemap 全部由 `scripts/gen-static.js` 预渲染成 HTML；浏览器只加载样式和 `assets/page.js` 一个小脚本，负责主题/语言切换、首页搜索过滤和 GitHub star 数。

## 目录

```
index.html            首页（列表区域由 PRERENDER 标记填充）
data/entries.js       数据集构建产物，勿手改
data/topics.json      主题定义：tags 驱动条目归属
data/site-extra.json  站点自有位（赞助位、友链）
scripts/pull-data.js  从 AISecDB 同步数据
scripts/gen-static.js 预渲染页面 / JSON-LD / sitemap
submit.html           提交收录表单（拼出预填好的 GitHub issue 链接）
assets/               样式、图标、浏览器脚本
topics/               生成的主题页，勿手改
```

## 数据流

数据真源是 [AISecDB](https://github.com/AISecWiki/AISecDB) 的 `entries.json`。站点在发布前同步一份到 `data/entries.js`，运行时不跨域取数（raw.githubusercontent.com 国内常被阻断，而且静态快照和预渲染内容会分叉）。同步时只保留「标准与数据集」板块，数据集里其余板块默认不上站。

```bash
node scripts/pull-data.js --local ../AISecDB/entries.json   # 从本地副本拉（不带 --local 则从线上拉）
node scripts/gen-static.js                                  # 预渲染
```

改完数据或主题后依次跑这两步，把生成结果一起提交。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000/
```

改了 `assets/` 下的 CSS/JS 记得同步抬高引用处的 `?v=` 版本号：SimpleHTTP 不带 Cache-Control，浏览器会缓存旧脚本。

## 主题页

`data/topics.json` 里一个对象就是一个主题页：`tags` 决定哪些条目归入该主题。带 `chapters` 数组的主题会生成「一本小书」——`topics/<key>/` 目录页加每章独立页面，共用侧栏目录和上下章翻页，章节正文直接写在 `topics.json` 里。

## 发布

GitHub Pages：推送 `main` 即发布，`robots.txt` 与 `sitemap.xml` 已就位（sitemap 由生成脚本维护 URL 列表）。
