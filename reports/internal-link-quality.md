# 全站内链质量与规范性审计报告

- **审计脚本**：`npm run audit:site:strict`（`scripts/audit-site-content-links.mjs --strict`）
- **生成边记录总表**：`reports/internal-link-edges.csv`（共 `14,400` 条链接边，含 `286` 条站外边与 `12,770` 条站内跨页引用）

## 关键修复与架构提升

1. **Apache 静态部署目录尾斜杠规范统一（消除 1,953 处规范化冲突）**
   - VitePress 将 `dir/index.md` 构建为 `dist/dir/index.html`，与 Apache 静态服务默认目录访问规则一致，正式入口为 `https://gongyijichang.biz/<dir>/`（带尾斜杠），具体叶子文章与档案为 `https://gongyijichang.biz/<dir>/<slug>`（无尾斜杠）。
   - 已统一 `docs/.vitepress/config.ts`（`toCanonicalPath`、`BreadcrumbList` JSON-LD、`nav` 与 `sidebar`）、`scripts/generate-sitemap.mjs`（141 条规范 Canonical URL）、`docs/.vitepress/theme/Layout.vue` 及全库 `.md`/`.vue` 内部链接，**非规范站内链接降至 0**。
2. **修复 4 处 `/articles/` 404 面包屑断链与 `seo-audit.mjs` 目录误判**
   - 补建 [docs/articles/index.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/articles/index.md) 并登记至 `Layout.vue` 与 `config.ts`；修复 `seo-audit.mjs` 使用 `.isFile()` 校验避免目录路径遮蔽真实断链。
3. **修复 1 处失效页面锚点 `#android`**
   - 在 [docs/clients/v2rayn.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/clients/v2rayn.md) 增补 `## 四、Android 同源项目 v2rayNG 的联动说明 {#android}`，与 `/clients/android` 形成有效双向精准跳转。
4. **建成数据驱动自动相关内容与层级归属组件**
   - 在 `data/topic-entity-relations.ts` 与 `docs/.vitepress/components/RelatedKnowledgeHub.vue` 实现基于主归属、品牌评测关系、实体上下文及下游工具匹配的确定性推荐引擎（输出 `<section class="gy-related-hub" data-related-links>` 至 SSR HTML，已去重且排除同页及非活跃历史误导）。
5. **联盟外链合规核验**：`286` 条站外链接中所有主推/商业推荐外链（`gsyvipaff.com`、`twilightaff.com`、`flycataff.com`、`breezenetaff.com` 等）全部正确具备 `target="_blank"` 与 `nofollow sponsored noopener`，`affiliateIssuesCount = 0`。
