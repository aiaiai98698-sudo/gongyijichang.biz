# gongyijichang.biz 网站建设实施计划（Implementation Plan）

- **版本**：V1.0
- **制定日期**：2026-12-04
- **正式域名**：`https://gongyijichang.biz`

---

## 一、站点核心定位与设计哲学

- **品牌定位**：面向中文用户的机场服务开放资料库、免费资源知识中心与品牌消费决策平台（不等于服务商，不直接提供代理节点）。
- **Site DNA**：**Open Network Knowledge Observatory（开放网络知识观察站）**。
  - 站点主体：简白科技编辑风（柔和灰白底 `#f8fafc` + 纯白卡片 `#ffffff` + 深石墨正文 `#1e293b` + 深海军蓝品牌色 `#0f2942` + 低饱和青绿 `#0d9488`）。
  - 数据可视化面板：**Dark Network Observatory**（深海军蓝 `#0b1622` 仪表盘、等宽数字、状态圆点、低饱和描边）。

---

## 二、八阶段落地架构

1. **Phase 01 资料审计**：完成 `docs/project-audit/` 五份文档及 `docs/seo/` 五份关键词规划文档。
2. **Phase 02 数据层建设**：构建 `data/types.ts`、`data/brands.ts`（33 家完整录入）、`data/clients.ts`（6 大平台 20+ 客户端）、`data/keywords.ts`，并运行 `scripts/validate-brands.mjs` 自动校验。
3. **Phase 03 视觉与组件**：创作原创 SVG Logo / Favicon / OG 图；实现 `custom.css`、`Layout.vue`（阅读进度条、面包屑、核实日期条、页脚声明）及 14 个统一数据源交互组件（含 Pagefind 搜索、33 家品牌筛选器、套餐比较器、流量/预算计算器、客户端兼容性查询、测速观察站、AI/流媒体矩阵、SVG 线路拓扑图）。
4. **Phase 04 VitePress 与 SEO 工程**：配置 `docs/.vitepress/config.ts`，通过 `transformHead` 自动注入唯一 Canonical、OG/Twitter 标签及动态 JSON-LD（`Organization`、`WebSite`、`BreadcrumbList`、`Article`/`WebPage`、`ItemList`、真实 `FAQPage`）。
5. **Phase 05 九大栏目与内容矩阵**：建设机场推荐、公益与免费、33 家机场品牌档案 + 光速云 6 篇深度集群 + 4 篇重点品牌深评、价格与套餐、节点与协议、测评与数据、客户端与教程、故障与风险、工具中心、关于与网站地图。
6. **Phase 06 Apache 与静态索引**：配置 `.htaccess`、`robots.txt`，编写 `scripts/generate-sitemap.mjs`，集成 Pagefind 全文索引。
7. **Phase 07 自动化 SEO/QA 审计**：编写 `scripts/seo-audit.mjs` 检查全站唯一 Title/Description、H1、Canonical、JSON-LD 合法性、站内零断链与静态 HTML 可读性。
8. **Phase 08 本地构建与预览验收**：执行 `npm run build:all` 与 `npm run preview`，输出 QA 报告与最终 18 项交付说明。
