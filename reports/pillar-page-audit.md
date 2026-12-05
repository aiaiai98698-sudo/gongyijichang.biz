# 全站一级专题升级前基线审计报告（Pillar Page Audit）

- **审计日期**：2026-12-04
- **适用域名**：`https://gongyijichang.biz`（公益机场｜Gongyi Airport）
- **审计脚本**：`scripts/audit-pillar-content.mjs`（直接提取 `docs/.vitepress/dist/<slug>/index.html` 中 `[data-pillar-body]` 或 `.vp-doc`，排除脚本、样式、代码、表格单元格、H1-H6 标题、组件卡片、按钮、推广披露及重复段落后统计 Unicode Han 字符数）

## 一、10 个核心一级专题升级前基线与优先级

| 优先级 | 专题 URL | 源文件 | 核心关键词 | 升级前有效汉字 | 门槛要求 | 缺口 | 升级规划方向 |
|---|---|---|---|---:|---:|---:|---|
| **S** | `/recommend/` | `docs/recommend/index.md` | 机场推荐 / 机场VPN | 753 | 10,000 | 9,247 | 14章万字选型框架、VPN技术对照、33品牌分层与决策方法 |
| **S** | `/free/` | `docs/free/index.md` | 公益机场 / 免费机场 | 232 | 10,000 | 9,768 | 13章公益概念界定、跨境带宽账本、免费变现模式与安全替代 |
| **S** | `/brands/` | `docs/brands/index.md` | 机场品牌库 / 33家机场 | 99 | 10,000 | 9,901 | 13章品牌数据库审计方法论、商业序vs档案序、同质组与历史隔离 |
| **S** | `/pricing/` | `docs/pricing/index.md` | 机场价格 / 机场套餐 | 139 | 10,000 | 9,861 | 13章月付/年付/一次性机制、折算防坑、倍率数学模型与预算规划 |
| **A** | `/nodes/` | `docs/nodes/index.md` | 机场节点 / IEPL / IPLC | 315 | 10,000 | 9,685 | 13章三段链路拓扑、五大地区地理与合规政策、专线架构深析 |
| **A** | `/clients/` | `docs/clients/index.md` | 代理客户端 / 机场订阅 | 267 | 10,000 | 9,733 | 13章六大系统生态、内核演进、订阅协议与安全风险鉴别 |
| **A** | `/benchmarks/` | `docs/benchmarks/index.md` | 机场测评 / 机场测速 | 360 | 10,000 | 9,640 | 12章测试方法论、晚高峰拥塞原理、2026-10-19历史口径与AI/流媒体验证 |
| **B** | `/troubleshooting/` | `docs/troubleshooting/index.md` | 订阅失败 / 节点超时 | 219 | 10,000 | 9,781 | 12章分层故障树（物理网络/DNS/Fake-IP/TUN/TLS时间/订阅拉取） |
| **B** | `/risk/` | `docs/risk/index.md` | 机场跑路风险 / 隐私安全 | 247 | 10,000 | 9,753 | 12章跑路资金预警、退款规则现实、HTTPS与元数据边界、容灾组合 |
| **B** | `/protocols/` | `docs/protocols/index.md` | VLESS / Trojan / Hy2 | 117 | 10,000 | 9,883 | 12章现代代理协议密码学与传输层演进、DPI对抗与协议选型 |

## 二、豁免清单（依据《一级专题升级.txt》第 07.1 节）

| URL | 豁免理由 |
|---|---|
| `/tools/` | 纯交互计算与筛选工具枢纽页（核心计算逻辑由 7 个独立交互组件承担） |
| `/about/` | 站点定位、独立性声明与联系信息页（法律政策与机构介绍性质） |
| `/reviews/` | 单品牌长篇评测文章聚合索引页（万字级别评测正文分别承载于各品牌独立深评页） |
