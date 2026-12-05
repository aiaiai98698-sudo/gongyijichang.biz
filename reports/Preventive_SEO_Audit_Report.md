# 高级预防性 SEO 与 GEO 全站审计报告（Preventive_SEO_Audit_Report）

- **目标站点**：`https://gongyijichang.biz`
- **审计时间**：`2026-12-05T13:18:47+08:00`
- **审计范围**：预渲染静态产物 `docs/.vitepress/dist` 全量 `148` 个 HTML 文件（`147` 个正式索引页面 + `1` 个 `404.html`）、`sitemap.xml`、`robots.txt`、`.htaccess` 及本地预览服务 `http://localhost:4173` HTTP 响应状态实测
- **执行准则**：只读审计，不修改任何源码或构建配置；仅基于实测 HTML/DOM、JSON-LD、HTTP 响应头与静态产物出具诊断结论

---

## 一、核心健康评分表 (0–100 分)

| 审计维度 | 权重占比 | 得分 | 加权分 | 核心诊断说明 |
| :--- | :--- | :--- | :--- | :--- |
| **索引与抓取机制** | 25% | **95** | 23.75 | `robots.txt`、`sitemap.xml`（147 条规范网址）、全站 147 页自引用 HTTPS Canonical、SSR 正文输出、0 Soft 404 / 空锚点 / 死链均 **PASS**；仅生产 `.htaccess` HTTPS/www 301 重定向仍待上线启用，且 22 页 `<title>` 偏长（>65 字符）。 |
| **站群风控与合规** | 25% | **96** | 24.00 | 单站静态架构（无多站矩阵互链）、**0 第三方统计/广告代码**、全部商业推广/联盟外链 100% 携带 `rel="nofollow sponsored noopener"`（异常数为 `0`）、**0 服务器内网/本地物理路径泄露**；仅使用标准 VitePress 模板指纹且 21 个非商业参考外链仅带 `rel="noreferrer"`。 |
| **内容深度与 GEO** | 20% | **86** | 17.20 | 98+ 篇核心文章突破万字（L1 `10/10`、L2 `78/78`、L3 `15/15`）、H2 结构零批量模板指纹（`repeatedH2SkeletonsCount=0`）、`128/147` 页含首屏 Answer-First 结论、`112/147` 页含 `<table>` 对比表；扣分项为 `0/147` 页使用 `<details>/<summary>` 问答结构，以及 `46/147` 页正文汉字低于 2,000（主要集中在工具页、关于页与品牌档案卡片）。 |
| **E-E-A-T 与信任** | 15% | **92** | 13.80 | 完整具备 `/about/`、`/about/editorial-policy`、`/about/disclaimer`、`/about/contact` 信任页面；所有测速/价格均标注采集时间与非晚高峰边界；**0 虚假星级或虚假 `AggregateRating`**；仅 `/about/editorial-policy`（259 汉字）与 `/about/contact`（259 汉字）篇幅偏精简，且作者署名为机构实体无具名编辑档案。 |
| **Schema 与 SERP** | 15% | **40** | 6.00 | 397 个 JSON-LD 语法合法（`0` 解析报错），`title` 与 `description` 全站 147 页唯一（`0` 重复）；但存在两项高风险缺陷：**1) 39 页（195 条问答）`FAQPage` 输出空 `Question.name` 与空 `Answer.text`**；**2) 19 页（56 条问答）存在正文不可见的 Hidden Schema**；另全站 147 页导航 Logo `<img>` 缺失 `alt` 文本。 |
| **综合总分** | **100%** | **84.75** | **84.75** | **整体处于“爬虫抓取健康、外链与风控合规、但 Schema/FAQ 实现存在显著阻断风险”的状态（四舍五入 `85/100`）。** |

---

## 二、分项审计明细（PASS 项与证据核验）

### A. 爬虫抓取与索引预算审计 (Crawl & Index)
1. **Robots 与 XML Sitemap — PASS**
   - `docs/.vitepress/dist/robots.txt` 内容为 `User-agent: * / Allow: / / Sitemap: https://gongyijichang.biz/sitemap.xml`，未屏蔽 CSS/JS/assets。
   - `sitemap.xml` 收录 `147` 条 `https://gongyijichang.biz/...` 规范网址，与正式 HTML 页面（不含 `404.html`）数量 `147` 完全 `1:1` 对应；`noindex` 页面出现在 Sitemap 数量为 `0`。
2. **规范化 (Canonical) 矩阵 — PASS（含部署项提醒）**
   - 对全站 `147` 个正式渲染 HTML（非抽样 30 页，而是 100% 全量校验）检查 `<link rel="canonical" href="...">`，**147/147 全部指向自身 `https://gongyijichang.biz/...` 绝对地址（Clean URL，无尾部 `.html`、无首页劫持、无测试域名）**，异常数为 `0`。
   - 提醒：根目录 `.htaccess` 第 `15–17` 行 `HTTPS` 与 `www -> 非 www` 301 重定向规则目前处于注释状态，部署到生产环境前须启用（见 P1-1）。
3. **JS 渲染与 DOM 结构 — PASS**
   - 全站核心正文全部通过 VitePress SSR 预渲染直接输出在 `<div data-pagefind-body ... class="vp-doc ...">` 内，非客户端空壳 CSR。
   - 全站 `148` 个 HTML 中空 `<a>` 标签（无 `href`、空 `href=""`、`#`、`javascript:`）数量为 `0`；导航链接均为标准 `<a href="...">`。
4. **状态码异常 (Soft 404) 与死链 — PASS**
   - 全站 `147` 个正式页面正文可见文本均 `>= 200` 字符，Soft 404 候选数为 `0`。
   - 全站 `21,036` 条链接边断链数为 `0`，无效锚点为 `0`。
   - 本地预览服务实测：`GET http://localhost:4173/` → `200`；`/robots.txt` → `200`；`/sitemap.xml` → `200`；`/this-page-does-not-exist-404-audit` → 真实 **`404`**。

### B. 站群风控与架构隔离审计 (Risk Control)
1. **代码/模板指纹 — PASS（注意标准模板特征）**
   - 本站为单一独立站点（`gongyijichang.biz`），不存在多域名站群互相交叉导出链接网络。页面带有标准 VitePress 编译哈希特征（如 `data-v-*` 与 `assets/*.js`），单一主站场景下不构成多站群同构处罚风险。
2. **统计与追踪代码隔离 — PASS**
   - 全量扫描 `148` 个 HTML 文件中的 `googletagmanager`、`google-analytics`、`gtag(`、`hm.baidu.com`、`adsbygoogle`、`ca-pub-`、`clarity.ms`、`umami`、`plausible`、`matomo` 等追踪标识，**命中数为 `0`**，无共享统计/广告 ID 连坐风险。
3. **外链连坐防范 — PASS（商业/推广链接 0 违规）**
   - 全站提取到 `295` 处外部链接：其中所有商业品牌注册/推广链接（含 `code=` 或品牌联盟域名）**100% 严格包裹 `rel="nofollow sponsored noopener"`**，`extMissingSponsoredOnAffCount = 0`。
   - 另有 `21` 个唯一非推广类参考外链（如 `https://github.com/...`、`https://sing-box.sagernet.org/`、`https://stash.ws/`、`https://nssurge.com/`、`https://t.me/XXFF555333`）携带 `rel="noreferrer"` 而未加 `nofollow`（开源项目引用属正常白帽做法，不构成商业引流连坐）。
4. **基础设施暴露审计 — PASS**
   - 扫描中 `35` 个页面匹配 `127.0.0.1` 或 `192.168.` 字样（如 `/articles/campus-network-tuning` 中的 `set http_proxy=http://127.0.0.1:7890`、`/clients/windows` 中的 `127.0.0.1:7897`），全部为客户端本地代理端口或路由器局域网配置教程示例，**不存在任何真实服务器内网 IP、物理磁盘路径（`C:\Users` 等）或测试占位文本（`Lorem ipsum` / `TODO:`）泄露**。

### C. 内容质量与语义权威审计 (E-E-A-T & GEO)
1. **内容厚度与模板化识别 — PARTIAL PASS**
   - 核心长文柱石页与专题页（`L1 10/10`、`L2 78/78`、`L3 15/15`）均在 `10,000–12,686` 有效汉字。
   - **H2 结构模板指纹校验：`repeatedH2SkeletonsCount = 0`**，没有任何一组 3 个及以上页面共享完全一致的 H2 结构骨架，未发现高度雷同的“内容农场”批量拼接模板。
   - **薄内容边界**：共有 `46` 个页面正文 SSR 汉字数低于 `2,000`（`32` 个品牌卡片页主要由 Vue 客户端组件 `<BrandProfileView />` 渲染参数看板与测速图表；`7` 个 `/tools/*` 交互工具页；`5` 个 `/about/*` 页面；`2` 个列表索引页），见 P1-2。
2. **GEO/AEO 结构化布局 — PARTIAL PASS**
   - **`128 / 147`** 页面首屏 600 字内包含明确 `核心结论` / Answer-First 段落。
   - **`112 / 147`** 页面包含机器友好型 `<table>` 对比数据。
   - 实体名称均使用明确品牌名（如光速云、暮光加速、VLESS、IEPL 等），未发现高频模糊代词指代核心主体的问题。
   - 短板：**`0 / 147`** 页面在正文中使用原生 `<details>/<summary>` 包裹 FAQ 问答对（见 P2-2）。
3. **数据溯源与可信度 — PASS**
   - 品牌测速表显式标注采集日期（`2026-10-19`）与非晚高峰/历史文字记录边界；无原始截图数据明确标为非独立实测。
   - 全站扫描到 `6` 处提及 `AggregateRating` 或 `★★★★★` 的页面（如 `/about/editorial-policy`、`/recommend/rankings`、`/benchmarks/methodology`），经逐条上下文核查均为**“禁止编造虚假五星评分与虚假 AggregateRating”**的编辑政策声明，站点本身 **0 虚假评分/评价**。

### D. 结构化数据与社交展现审计 (Schema & SERP)
1. **JSON-LD 真伪与语法校验 — FAIL（触发 P0 阻塞项）**
   - 语法校验：`397` 块 JSON-LD 全部可被标准 `JSON.parse` 解析（`schemaErrors = 0`）。
   - **重大隐患 1（残缺字段）**：在 `/clients/windows`、`/articles/campus-network-tuning` 等 `39` 个页面，共 `195` 条 `FAQPage.mainEntity` 生成了空对象 `{"@type":"Question","acceptedAnswer":{"@type":"Answer"}}`。
   - **重大隐患 2（Hidden Schema）**：在 `/brands/`、`/free/free-nodes` 等 `19` 个页面，共 `56` 条 `FAQPage` 问答存在于 `<head>` JSON-LD 中，但正文中完全没有对应可见文本。
   - 另 `/about/editorial-policy` 中 `Article.headline` 含 `&` 而 `H1` 实体的 DOM 转义为 `&amp;`，属正常 HTML 实体编码差异。
2. **Open Graph & Meta 标签 — PASS（含长度优化空间）**
   - 全站 `147` 个页面 `title` 唯一（`dupTitlesCount = 0`），`description` 唯一（`dupDescsCount = 0`），无关键词堆砌；`22` 个页面因叠加 `｜公益机场 gongyijichang.biz` 后缀导致 `<title>` 超过 65 字符（见 P2-3）。

---

## 三、漏洞与降权风险清单

### 🚨 P0（致命红线 — 立即修复）

1. **P0-1：19 个页面存在正文不可见的 `FAQPage`（Hidden Schema 欺骗风险）**
   - **证据与位置**：
     - 涉及 URL 示例：`/brands/`、`/free/free-nodes`、`/free/free-vpn-guide`、`/free/free-vs-paid`、`/free/`、`/free/risks`、`/nodes/bgp`、`/nodes/hong-kong`、`/nodes/iepl`、`/nodes/iplc`、`/nodes/japan`、`/nodes/relay-vs-direct`、`/pricing/annual`、`/recommend/budget`、`/recommend/cheap`、`/recommend/compare`、`/recommend/`、`/recommend/rankings`、`/risk/exit-scam`（共 `19` 页、`56` 条问答）。
     - 实测比对：例如 `/brands/` 的 `<script type="application/ld+json">` 输出 `"name":"为什么 33 家品牌库里有 4 家品牌被标为“历史档案 (historical)”？"`，`/free/free-nodes` 输出 `"name":"为什么刚从频道或博客复制来的免费节点，导入客户端不到半天就全部显示红字超时？"`，但两页 `<div data-pagefind-body class="vp-doc">` 正文可见 DOM 均检索不到对应问答文本（`Present in visible body? false`）。
   - **影响算法机制**：直接违反 Google《结构化数据通用指南》中“结构化数据必须准确反映页面可见主要内容”的规定，可能触发 **Structured Data Manual Action（Spammy Structured Data / Hidden Schema 处罚）**，导致全站富摘要展示资格被清零并连带影响质量评估。
   - **修复建议**：编写一个全局 `<FaqSection />` 组件（建议内置 `<details>/<summary>`），在 `Layout.vue` 或正文模板末尾自动读取 `frontmatter.faqs` 并将其明文渲染到页面可见区域；若部分旧页面正文已有同义问答，则对齐表述后统一由组件渲染或删除冗余 `frontmatter.faqs`。

2. **P0-2：39 个页面共 195 条 `FAQPage` 结构化数据缺失 `Question.name` 与 `Answer.text`**
   - **证据与位置**：
     - 涉及 URL 示例：`/clients/windows`、`/clients/linux`、`/clients/macos`、`/clients/flclash`、`/clients/hiddify`、`/clients/karing`、`/clients/openwrt`、`/clients/setup-guide`、`/clients/sing-box`、`/articles/campus-network-tuning`、`/articles/first-purchase-7day-check`、`/articles/guangsuyun-plan-comparison`、`/articles/low-budget-usage-math`、`/articles/spot-fake-gongyi-nodes`、`/articles/yaml-vs-base64-sub`、`/protocols/vless`、`/protocols/trojan`、`/protocols/hysteria2`、`/protocols/shadowsocks`、`/nodes/singapore`、`/nodes/taiwan`、`/nodes/usa`、`/troubleshooting/*`、`/risk/alternatives`、`/brands/guangsuyun-{ai-streaming,clients,nodes,pricing}`（共 `39` 页、`195` 条残缺问答）。
     - HTML 实测证据（`/clients/windows`）：
       `<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","acceptedAnswer":{"@type":"Answer"}}, ...]}</script>`
     - 根因定位：`docs/.vitepress/config.ts` 第 `161–168` 行写死了 `f.q` 与 `f.a`，而上述 39 篇 Markdown frontmatter 使用了 `question:` 与 `answer:` 键名，导致编译时序列化出 `undefined` 并被 `JSON.stringify` 静默丢弃。
   - **影响算法机制**：`Question` 缺少必填字段 `name`、`Answer` 缺少必填字段 `text`，触发 Google Search Console **FAQ 富结果解析错误（Missing field "name" / "text"）** 并拉低全站 Schema 可信度。
   - **修复建议**：在 `docs/.vitepress/config.ts` 中兼容两种键名：`const q = f.q || f.question; const a = f.a || f.answer`，并过滤空项；同时在 `scripts/seo-audit.mjs` 增加 `FAQPage` 必填字段非空校验与可见正文匹配校验。

---

### ⚠️ P1（高危隐患 — 本周修复）

1. **P1-1：Apache `.htaccess` 生产环境强制 HTTPS 与 `www` 规范化 301 重定向未开启**
   - **证据与位置**：项目根目录 `.htaccess` 第 `15–17` 行仍处于 `#` 注释状态。
   - **影响算法机制**：若站点直接部署至 Apache 且未在边缘 CDN（如 Cloudflare）配置强制跳转，搜索引擎可能同时抓取 `http://`、`https://` 与 `https://www.` 三个版本，稀释权重并浪费抓取预算。
   - **修复建议**：上线到生产环境时确认在 Cloudflare 规则或 Apache `.htaccess` 启用强制 HTTPS 与 `www` → `https://gongyijichang.biz` 的 `301` 永久重定向。

2. **P1-2：部分交互工具页与核心信任页静态文本偏薄（Thin Content 边界）**
   - **证据与位置**：
     - 全站共 `46` 页低于 `2,000` 汉字，其中纯组件/说明页最低 5 页为：`/tools/traffic-calculator`（`215` 汉字）、`/tools/region-guide`（`257` 汉字）、`/about/contact`（`259` 汉字）、`/about/editorial-policy`（`259` 汉字）、`/tools/`（`325` 汉字）。另 32 个 `/brands/<slug>` 档案页静态段落约 `400–800` 字（其余规格由 `<BrandProfileView />` SSR 渲染表格呈现，其中前 16 家已补充深度分析，剩余 16 家仍偏卡片化）。
   - **影响算法机制**：对以文本语义抽取为主的 GEO/AI 引擎及低算力爬虫，仅靠客户端交互控件或短介绍的工具页难以被判定为高权威专题，容易限制长尾问答引用率。
   - **修复建议**：优先为 `/tools/traffic-calculator`、`/tools/region-guide`、`/tools/` 补充计算方法、常见误区与场景对照表（扩充至 `800–1,500` 汉字）；同时扩充 `/about/editorial-policy` 至 `1,000+` 汉字。

---

### 🟡 P2（优化机会 — 规划修复）

1. **P2-1：全站 147 页导航 Logo `<img>` 缺失 `alt` 属性文本**
   - **证据与位置**：所有页面头部渲染为 `<img class="VPImage logo" src="/avatar.webp" alt data-v-8426fc1a>`（`imgNoAltCount = 147`）。
   - **影响算法机制**：影响无障碍访问评分（Accessibility / Lighthouse）及品牌主图实体识别。
   - **修复建议**：将 `docs/.vitepress/config.ts` 中 `themeConfig.logo` 从字符串 `'/avatar.webp'` 改为 `{ src: '/avatar.webp', alt: '公益机场 gongyijichang.biz' }`。

2. **P2-2：正文缺少 `<details>/<summary>` 原生折叠问答标签（`0 / 147` 页）**
   - **证据与位置**：全站静态 HTML 扫描 `<details` 标签命中数为 `0`。
   - **影响算法机制**：`<details>/<summary>` 搭配 `FAQPage` JSON-LD 是目前对 AI 搜索引擎（ChatGPT Search / Perplexity / Google AI Overviews）与长文读者最友好的问答抽取容器。
   - **修复建议**：结合 P0-1，让 `<FaqSection />` 使用 `<details><summary>问题</summary><p>回答</p></details>` 输出全站可见 FAQ。

3. **P2-3：22 个页面 `<title>` 超过 65 字符，存在移动端 SERP 截断风险**
   - **证据与位置**：例如 `/clients/clash-verge-rev`（`79` 字符）、`/clients/flclash`（`78` 字符）、`/brands/guangsuyun-ai-streaming`（`75` 字符）、`/brands/bianyuanjiedian`（`72` 字符）、`/brands/yifanyun`（`72` 字符）、`/benchmarks/streaming`（`71` 字符）。
   - **影响算法机制**：超出 Google 桌面/移动端标题显示像素宽度后会被截断，核心关键词与品牌名曝光变差。
   - **修复建议**：将超过 `55` 字符的页面 `title` 进行前置关键词浓缩，或将 `titleTemplate` 缩短为 `:title｜公益机场`。

4. **P2-4：E-E-A-T 编辑团队实体深度与非推广外链语义区分**
   - **证据与位置**：所有 `Article` JSON-LD 的 `author` 均指向组织名 `公益机场开放观察站`；`/about/editorial-policy` 仅 `259` 汉字。
   - **影响算法机制**：Google 医疗/技术/安全类灰色高敏主题（YMYL 相邻领域）更看重可追溯的审校流程与更新记录证明。
   - **修复建议**：在 `/about/editorial-policy` 详细披露“信息源分级标准、月度复核周期、误报下线机制”及编辑角色说明，并补充到对应 Schema 中。

---

## 四、终极改造行动 SOP (按 ROI 排序 Top 5)

| 优先级 | 行动项 | 预期收益 (ROI) | 核心修改对象与验证方式 |
| :--- | :--- | :--- | :--- |
| **Top 1** | **修复 `config.ts` 中 `FAQPage` 的 `q/question` 字段兼容，并用 `<details>/<summary>` 可见组件渲染全站 `frontmatter.faqs`** | **极高**：一次性消除 39 页空字段报错 + 19 页 Hidden Schema 惩罚红线，同时补齐全站 `<details>` GEO 结构 | 修改 `docs/.vitepress/config.ts` 与 Theme 组件；在 `scripts/seo-audit.mjs` 增加 FAQ 必填字段 + 正文可见性门禁 |
| **Top 2** | **在 `config.ts` 补齐 `themeConfig.logo.alt`** | **高（1 分钟改 1 行消除全站 147 处警告）**：立刻清零 `imgNoAltCount = 147` | 修改 `docs/.vitepress/config.ts`：`logo: { src: '/avatar.webp', alt: '公益机场 Logo' }` |
| **Top 3** | **强化 `scripts/seo-audit.mjs` 预防性风控卡点** | **高**：把本次发现的 FAQ 空字段、Hidden Schema、图片 `alt` 缺失、超长 Title 固化进 `npm run build:all`，防止后续回退 | 更新 `scripts/seo-audit.mjs`，新增 JSON-LD `FAQPage` 强校验与可见文本断言 |
| **Top 4** | **扩充 5 个偏薄工具/信任页正文并缩短 22 个超长 `<title>`** | **中高**：消除 `500` 汉字以下薄页面风险，提升 SERP 点击率与 AI 摘要完整度 | 编辑 `/tools/{traffic-calculator,region-guide,index}` 与 `/about/{editorial-policy,contact}`；微调 `22` 篇超长 `title` |
| **Top 5** | **部署阶段开启强制 HTTPS / 非 www 301 重定向并提交 GSC 验证** | **上线必选**：确保线上只有单一规范协议域名，通过 Search Console 富结果测试验证 FAQ/Article/Breadcrumb 全绿 | 生产环境启用 `.htaccess` 15–17 行或 Cloudflare Always Use HTTPS，提交 `https://gongyijichang.biz/sitemap.xml` |
