# 万字级正文保护与回归审计报告

- **审计时间**：2026-12-04
- **保护宗旨**：全站内链专项绝不因插链、组件抽取或规范化修改导致任何前序三阶段（一级 Pillar、二级 Priority S、三级 Batch S-1）万字长文有效正文缩水或知识退化。

## 三阶段全回归验证结果（均以退出码 0 通过）

1. **一级核心专题（`node scripts/audit-pillar-content.mjs`）**：**10 / 10 PASS**（0 重复段落）
   - `/recommend/`：`11,280 -> 11,340` 有效汉字（**+60**，增补了 `/recommend/beginners` 与 `/recommend/compare` 上下游语义入口）
   - `/free/`：`10,537 -> 10,570` 有效汉字（**+33**，增补了 `/free/free-airports` 衔接入口）
   - 其余 8 篇一级专题（`/brands/` `10,226`、`/pricing/` `10,107`、`/nodes/` `10,026`、`/clients/` `10,068`、`/benchmarks/` `10,011`、`/troubleshooting/` `11,071`、`/risk/` `12,686`、`/protocols/` `11,147`）全部精确保持 0 减少。
2. **二级 Priority S 专题（`node scripts/audit-secondary-content.mjs --priority S`）**：**10 / 10 PASS**（0 重复段落，区间 `10,138 – 10,902` 汉字，零退化）。
3. **三级 Batch S-1 评测/对比/长尾文章（`node scripts/audit-third-level-content.mjs --batch S-1`）**：**9 / 9 PASS**（0 重复段落，区间 `10,001 – 10,531` 汉字，零退化）。
4. **联合正文容器与组件隔离说明**：新增 `<RelatedKnowledgeHub />` 置于 `#doc-after` 插槽的 `.gy-related-hub` 容器内，独立于各文体 Markdown 正文标识容器且已被统计脚本排除，彻底杜绝将关联卡片误算作文章正文汉字。
5. **历史欠账诚实隔离**：全站另余 `64` 个尚未开展万字扩写的 Priority A/B 历史二级专题与 `L3-05`–`L3-10` 规划项，已独立登记于 `reports/content-repair-queue.json`，未冒充达标。
