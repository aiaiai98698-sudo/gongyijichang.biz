# 三级内容深度质量与去重审计报告

- **审计脚本**：`scripts/audit-third-level-content.mjs --batch S-1`
- **数据源**：`docs/.vitepress/dist/` SSR HTML（抽取 `[data-content-body]` / `[data-topic-content]` 正文容器）
- **去重对比库**：全站 10 篇 L1 Pillar `[data-pillar-body]` + 9 篇 L2 Priority S `[data-topic-content]` + 同批次 L3 篇目内部段间去重
- **实测结论**：9 / 9 全部 `PASS`，有效汉字区间 `10,001` – `10,531`，重复段落全部为 `0`

## 质量与真实性核查点

1. **第一主推与品牌边界**：光速云评测页（`/reviews/guangsuyun`）准确区分不同套餐线（`IEPL/IPLC` 与 `企业级内网专线`）口径，显式列出官网直达链接 `https://sahude.gsyvipaff.com/#/?code=keqgvT5Y` 与优惠码 `AMM`。
2. **数据冲突隔离**：
   - `/reviews/feimaoyun` 与 `/brands/guangsuyun-vs-competitors` 明确披露并剔除早期设计文档《机场品牌图表样式》中的 `45ms / 86.5 MB/s` 排版样例占位数字。
   - `/reviews/weifeng` 采用最新详细表格价格（`乘风 ¥27/200GB`、`清风 ¥137/年`），并显式交代旧版 `7元/月 50GB` 摘要差异来源。
3. **历史测速披露规范**：文中引用的 `2026-10-19` 节点延迟与带宽数字均标注“非晚高峰单次用户历史文字记录，无原图截证”，未充当现时稳定实测或包票。
4. **商业推广链接属性规范**：全部外链推广链接使用 `target="_blank" rel="nofollow sponsored noopener"`，与站内客观技术指南区分呈现。
