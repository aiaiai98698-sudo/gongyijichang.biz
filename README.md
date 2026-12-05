<div align="center">

<img src="docs/public/avatar.webp" alt="公益机场 gongyijichang.biz" width="88" height="88" />

# 公益机场 · gongyijichang.biz

**Open Network Knowledge Observatory（开放网络知识观察站）**
面向中文用户的机场服务公开资料库、免费资源科普、33 家品牌档案评测与消费决策平台

[![Site](https://img.shields.io/badge/Website-gongyijichang.biz-0f2942?style=flat-square&logo=googlechrome&logoColor=white)](https://gongyijichang.biz)
[![VitePress](https://img.shields.io/badge/VitePress-1.6.4-0d9488?style=flat-square&logo=vitepress&logoColor=white)](https://vitepress.dev/)
[![Pagefind](https://img.shields.io/badge/Search-Pagefind%201.6.0-1e3a5f?style=flat-square)](https://pagefind.app/)
[![Pages](https://img.shields.io/badge/Canonical%20Pages-147-0f766e?style=flat-square)](#-内容与知识矩阵)
[![Brands](https://img.shields.io/badge/Brand%20Profiles-33-0369a1?style=flat-square)](#-内容与知识矩阵)
[![Prelaunch Audit](https://img.shields.io/badge/Prelaunch%20SEO-LOCAL__PASS-16a34a?style=flat-square)](#-自动化校验与上线门禁)

[访问官网](https://gongyijichang.biz) · [HTML 网站地图](https://gongyijichang.biz/about/sitemap) · [品牌档案库](https://gongyijichang.biz/brands/) · [发布验收报告](reports/prelaunch-final-report.md) · [Telegram @XXFF555333](https://t.me/XXFF555333)

</div>

---

> [!IMPORTANT]
> **网站独立性与商业披露声明**
> - 本站是独立的中文网络知识与品牌资料整理平台，**不等于任何机场服务商**，也不代表任何政府部门或公益机构。
> - 本站**不直接提供**任何免费代理节点、机场订阅链接或代购服务。
> - 站内商业推广展示（含第一主推品牌及排序 1–14 位）与客观测试/价格计算严格区分，外部商业推广链接全部携带 `rel="nofollow sponsored noopener"`，所有历史用户测速与品牌自述均显式标注来源边界。

---

## ✨ 核心特性（Highlights）

| 能力维度 | 技术实现与验证指标 |
| :--- | :--- |
| 📚 **万字深度内容与知识矩阵** | 共构建 **`147`** 个规范静态页面：一级 Pillar 专题 **`10 / 10`**、二级 Topic Hub **`78 / 78`**、三级深度评测与长尾实战 **`15 / 15`** 均通过 SSR 万字有效汉字门槛，结构相似度候选对 **`0`**。 |
| 🏢 **33 家结构化品牌数据库** | 基于 TypeScript 强类型数据源驱动 **`33`** 家机场品牌档案（含商业推荐 `1–14` 位及 `4` 家隔离标记的历史档案 `historical`），内置价格对比器、流量/预算计算器、客户端兼容性查询等 **`7`** 个交互决策工具。 |
| 🔍 **精确隔离型全站搜索** | 集成 **Pagefind v1.6.0** 全文检索引擎（带结构化实时降级兜底），通过构建期注入 `data-pagefind-body` 并对导航、面包屑、关联推荐及页脚免责标注 `data-pagefind-ignore`，纯化正文检索权重（索引 `147` 页 / `165,988` 词，自动排除 `404`）。 |
| 🧠 **SEO / GEO / AEO 技术底座** | 全站 `147/147` 自引用 HTTPS Canonical 与唯一 Title/Description；输出 **`397`** 块合法 JSON-LD（`WebSite`、`Organization`、`BreadcrumbList`、`Article`、`ItemList`、`FAQPage`）；**`101`** 个含 FAQ 页面通过全局 `<FaqSection />` 以原生 `<details>/<summary>` 明文渲染，实现 `0` 空字段、`0` Hidden Schema、`0` 虚假 `AggregateRating`。 |
| 🛡️ **自动化审计与风控门禁** | 内置品牌校验、SEO/Schema 可见性校验、全站图谱严苛审计（`21,059` 条链接边、`0` 断链、`0` 孤立页、`0` 推广属性异常）以及 `audit:prelaunch` 发布前门禁（`LOCAL_PASS`）。 |

---

## 📂 项目目录结构（Project Structure）

```text
gongyijichang.biz/
├── .gitignore                  # 忽略 node_modules、VitePress 构建缓存与产物
├── .htaccess                   # Apache 静态托管、Clean URLs、缓存与安全响应头配置
├── package.json                # 构建、Pagefind 索引、Sitemap 生成与全套审计脚本
├── README.md                   # 项目自述文件
├── data/                       # TypeScript 结构化中心数据库
│   ├── brands-core.ts          # 核心商业品牌（1–14 位，含完整口径与边界注释）
│   ├── brands-extended.ts      # 其余在售参考品牌与 4 家 historical 历史档案
│   ├── clients.ts              # 全平台开源与专属客户端元数据
│   ├── topic-entity-relations.ts # 主题实体与上下级关联图谱
│   └── content/                # 专题写作基线与队列状态
├── docs/                       # VitePress 文档与站点源码（SSG）
│   ├── .vitepress/
│   │   ├── config.ts           # 全站导航、侧栏、Schema 注入、HTML 钩子与验证 Meta 支持
│   │   ├── components/         # 品牌看板、测速/解锁可视化、计算器、Pagefind 搜索与 FaqSection
│   │   └── theme/              # 自定义 Layout（阅读进度、预计时长、返回顶部）与样式
│   ├── recommend/ · free/ · brands/ · reviews/ · pricing/ · nodes/
│   ├── protocols/ · benchmarks/ · clients/ · troubleshooting/ · risk/
│   ├── tools/ · articles/ · about/
│   └── public/                 # robots.txt、avatar.webp、logo.svg、og-cover.svg 等公共静态资源
├── scripts/                    # 工程自动化校验与构建后处理脚本
│   ├── validate-brands.mjs     # 33 家品牌字段、唯一 slug 与商业规则校验
│   ├── generate-sitemap.mjs    # 基于 dist 自动生成 147 条规范 URL 的 sitemap.xml
│   ├── seo-audit.mjs           # Title/Desc/Canonical/Schema/FAQ/Alt 自动化拦截审计
│   ├── audit-site-content-links.mjs # 全站内链图谱、双向归属、相似度与商业外链审计
│   ├── audit-prelaunch-seo.mjs # 上线前全量 SEO/GEO/风控门禁验收脚本
│   └── audit-{pillar,secondary,third-level}-content.mjs # L1/L2/L3 万字有效汉字门槛校验
└── reports/                    # 质量门禁台账、SEO 诊断与发布验收报告
    ├── prelaunch-final-report.md     # 上线前 SEO 基础设施终验报告
    ├── Preventive_SEO_Audit_Report.md # 预防性技术 SEO & GEO 深度审计
    ├── search-platform-setup.md      # Google/Bing/百度/神马接入与提交清单
    └── site-quality-gates.json       # 四重质量门禁与可复现命令台账
```

---

## 🚀 快速开始与命令速查（Quick Start & Scripts）

> **环境要求**：Node.js `20+`（当前已在 `Node v24.19.0` 验证通过）与 `npm`

```bash
# 1. 安装项目依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行完整生产构建与静态自动化检查（品牌校验 + VitePress + Pagefind + Sitemap + SEO 审计）
npm run build:all

# 4. 运行严苛全站内链图谱与内容门禁审计
npm run audit:site:strict

# 5. 运行上线前全量 SEO/GEO/风控门禁验收
npm run audit:prelaunch

# 6. 启动本地静态产物预览服务（默认端口 4173）
npm run preview
```

<details>
<summary>查看全部 npm scripts 说明与内容深度审计命令</summary>

| 命令 | 用途说明 |
| :--- | :--- |
| `npm run validate` | 运行 `validate-brands.mjs` 校验 33 家品牌数据库 |
| `npm run build:vp` | 仅构建 VitePress 静态页面（输出至 `docs/.vitepress/dist`） |
| `npm run build:search` | 对静态产物生成 Pagefind 中文全文检索索引 |
| `npm run build:sitemap` | 根据静态输出生成 `docs/.vitepress/dist/sitemap.xml` |
| `npm run seo-audit` | 执行静态 SEO、JSON-LD 完整性、FAQ 可见性与图片 `alt` 审计 |
| `node scripts/audit-pillar-content.mjs` | 校验一级 Pillar 专题（`10 / 10` PASS） |
| `node scripts/audit-secondary-content.mjs` | 校验二级 Topic Hub 专题（`78 / 78` PASS） |
| `node scripts/audit-third-level-content.mjs` | 校验三级深度评测与长尾文章（`15 / 15` PASS） |

</details>

---

## 🌐 部署与搜索平台验证（Deployment & Search Verification）

### 静态托管构建参数
- **Build Command**：`npm run build:all`
- **Output Directory**：`docs/.vitepress/dist`
- **Node Version**：`20+`
- **重要提示**：站点为静态预渲染多页面架构，**切勿开启将未知路径重写回 `index.html` 的 SPA Fallback**，否则会导致不存在路径返回软 404 状态码。若部署至 Apache 环境，请保留项目根目录 [`.htaccess`](.htaccess) 并取消第 `15–17` 行强制 HTTPS 与 `www` 301 重定向注释（若托管在 Cloudflare Pages / Netlify / Vercel，请在平台边缘规则开启对应跳转）。

### 按需注入站长平台验证 Meta（无硬编码假占位）
构建时可通过环境变量按需注入搜索引擎所有权验证标签（未设置时不会生成空标签）：

| 环境变量名 | 对应平台与 Meta `name` |
| :--- | :--- |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console（`google-site-verification`） |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools（`msvalidate.01`） |
| `BAIDU_SITE_VERIFICATION` | 百度搜索资源平台（`baidu-site-verification`） |
| `SHENMA_SITE_VERIFICATION` | 神马站长平台（`shenma-site-verification`） |

完整线上部署检验、Sitemap 提交与各平台人工操作清单详见 [search-platform-setup.md](reports/search-platform-setup.md)。

---

## 📬 正式域名与联系方式

- **正式主域**：[https://gongyijichang.biz](https://gongyijichang.biz)
- **勘误与商务联系 Telegram**：[`@XXFF555333`](https://t.me/XXFF555333)
- **数据核实与免责声明**：[关于与编辑标准](https://gongyijichang.biz/about/editorial-policy) · [免责与推广披露声明](https://gongyijichang.biz/about/disclaimer)
