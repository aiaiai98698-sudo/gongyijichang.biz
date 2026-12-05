# QA 工程与内容验收报告（gongyijichang.biz）

- **验收日期**：2026-12-04
- **构建产物目录**：`docs/.vitepress/dist`
- **本地预览地址**：`http://localhost:4173/`

---

## 一、工程构建与产物检验

| 检查项 | 实测结果 |
|---|---|
| `node scripts/validate-brands.mjs` | 通过：确认 33 家品牌、33 个唯一 slug、1–14 商业顺位与光速云精确推广链接及 `AMM` 优惠码 |
| `vitepress build docs` | 通过（5.05s）：无报错、无死链 |
| `npx pagefind --site docs/.vitepress/dist` | 通过（1.283s）：索引 136 页、17,513 词（`zh-cn`） |
| `node scripts/generate-sitemap.mjs` | 通过：生成 136 条正式规范 URL（与 `canonical` 一致，不含 `404.html` 与内部审计草稿） |
| `node scripts/seo-audit.mjs` | 通过：136 个唯一 Title、136 个唯一 Description、296 个合法 JSON-LD 块、0 断链、0 `AggregateRating` |
| 静态产物体积 | 共 601 个文件，总计 `11.02 MB`；`assets/` JS+CSS 共 `1458.9 KB`；`pagefind/` 共 `1338.3 KB` |

## 二、内容与数据真实性核查

- 全部 33 家品牌档案建立完整，商业展示顺位（1–14 位）与档案号分离存储。
- 4 家 `historical` 历史档案（宇宙云、灵动云、浪网、边缘节点）明确隔离于现行价格排行榜与预算匹配器之外。
- 2026-10-19 测速数据全部标注“用户提供的非晚高峰历史文字记录，无原始截图”，未与“本站独立实测”混同。
- 图表样式参考中的飞猫云 `86.5 MB/s` 等示例数值已严格隔离，未入库发布。
- 光速云推广链接 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` 与优惠码 `AMM` 完整保留大小写与 Hash，全部外链配备 `target="_blank" rel="nofollow sponsored noopener"`。

## 三、UI/UX、无障碍与环境边界检查

- 简白编辑风（`#f8fafc` / `#ffffff` / `#0f2942` / `#0d9488`）与 Dark Network Observatory 深色图表模块结合；尊重 `prefers-reduced-motion`。
- 所有数据表格均启用横向滚动包裹与移动端自适应栅格，避免窄屏横向溢出。
- 仅运行本地开发/预览；未修改 DNS、未部署生产服务器、未提交 Git 变更、未提交搜索引擎收录请求。
