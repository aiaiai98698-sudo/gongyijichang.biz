# 搜索意图映射表（Search Intent Map）

## 一、四阶段用户决策漏斗

| 阶段 | 典型搜索意图 | 用户核心疑问 | 承接页面类型 | 关键内容要求（Answer-First） |
|---|---|---|---|---|
| **1. 认知与概念期 (Informational)** | 机场VPN、公益机场、免费机场、机场节点、VLESS、IEPL | 这是什么？和传统 VPN 有何区别？免费的安全吗？ | `/free/*`、`/nodes/*`、`/protocols/*` | 首段直接下定义 + 原理图/拓扑图 + 边界与风险警示 |
| **2. 评估与比较期 (Commercial Investigation)** | 机场测评、好用的机场、机场推荐、光速云评测、机场价格对比 | 怎么分辨评测真假？月付/年付/不限时怎么算成本？哪家支持自研或 Clash？ | `/recommend/*`、`/benchmarks/*`、`/pricing/*`、`/reviews/*`、`/tools/*` | 展示原始口径数据表、区别真实月付 vs 年付折算、说明适用/不适用人群 |
| **3. 品牌核实与决策期 (Transactional / Branded)** | 光速云、光速云优惠码 AMM、暮光加速、飞猫云、微风网络 | 这家运营多久？有哪些套餐？有优惠码吗？有哪些限制或待核实项？ | `/brands/<slug>`、`/brands/guangsuyun-pricing` | 明确展示推广披露 + 优惠码一键复制 + 历史数据警示 + 替代方案内链 |
| **4. 安装与故障期 (Navigational / Troubleshooting)** | 机场订阅、Clash Verge Rev 下载、Shadowrocket、订阅失败、节点超时 | 订阅怎么导入？为什么连上没网或提示超时？ | `/clients/*`、`/troubleshooting/*`、`/risk/*` | 官方 GitHub/App Store 来源 + 分步检查清单 + 平台/芯片差异说明 |

---

## 二、全站内部链接流转矩阵

```text
[首页 /]
  ├──► [02. 公益与免费 /free/] ──► 认知澄清 ──► [低预算替代 /pricing/cheap]
  ├──► [05. 节点与协议 /nodes/ & /protocols/] ──► [09. 工具中心 /tools/region-guide]
  ├──► [01. 机场推荐 /recommend/] ──► [03. 机场品牌库 /brands/] ──► [品牌详情 /brands/<slug>]
  │                                          │                             │
  │                                          ▼                             ▼
  │                               [重点深度评测 /reviews/*]       [客户端适配 /clients/*]
  │                                          │                             │
  └──► [06. 测评与数据 /benchmarks/] ◄───────┘                             ▼
                                                                  [故障与风控 /troubleshooting/ & /risk/]
```
