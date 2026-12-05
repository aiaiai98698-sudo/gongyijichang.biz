# 三级内容内链架构与无孤岛验证报告

- **审计时间**：2026-12-04
- **断链审计**：`scripts/seo-audit.mjs` 检查全站 **0 个报错或断链**

## 1. 全站索引清单入口

- [docs/about/sitemap.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/about/sitemap.md)：新增 `## 10. 三级专题深度教程与进阶文章`，统一收录 4 篇新建长尾深度文章直达链接。

## 2. 上下游主题集群双向内链映射

| 目标三级文章 / 对比页 | 入链上级专题 / 入口页 | 回链上级专题与工具 |
| --- | --- | --- |
| `/articles/how-to-verify-iepl` | [docs/nodes/iepl.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/nodes/iepl.md)、`about/sitemap` | `/nodes/iepl`、`/nodes/iplc`、`/benchmarks/latency-bandwidth` |
| `/articles/billing-reset-cycle` | [docs/pricing/monthly.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/pricing/monthly.md)、`about/sitemap` | `/pricing/monthly`、`/pricing/annual`、`/tools/price-compare` |
| `/articles/reset-subscription-token` | [docs/clients/subscription-guide.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/clients/subscription-guide.md)、`about/sitemap` | `/clients/subscription-guide`、`/troubleshooting/subscription-failed` |
| `/articles/hk-node-chatgpt-limit` | [docs/nodes/recommend.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/nodes/recommend.md)、`about/sitemap` | `/nodes/recommend`、`/benchmarks/ai-availability` |
| `/brands/guangsuyun-vs-competitors` | [docs/reviews/index.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/reviews/index.md)、4 大评测页互链 | `/reviews/guangsuyun`、`/reviews/muguang`、`/reviews/feimaoyun`、`/reviews/weifeng`、`/tools/brand-compare` |
