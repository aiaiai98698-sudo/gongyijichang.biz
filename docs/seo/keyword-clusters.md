# 关键词主题集群规划（Keyword Clusters）

- **网站域名**：`https://gongyijichang.biz`
- **规划目标**：将 10 个初始高意图词与 100+ 扩展词精确分配至 9 大内容支柱，杜绝把全部核心词堆砌在首页。

---

## 一、九大主题集群结构

| 集群编号 | 主题集群 | 支柱页 URL | 核心覆盖关键词示例 | 主要转化 / 下游承接 |
|---|---|---|---|---|
| Cluster 01 | **机场推荐与综合选型** | `/recommend/` | 机场推荐、好用的机场、机场VPN、VPN机场、机场排行榜、性价比机场、稳定机场、新手机场选择 | `/brands/`、`/brands/guangsuyun`、`/tools/brand-compare` |
| Cluster 02 | **公益与免费机场科普** | `/free/` | 公益机场、公益机场是什么、免费机场、免费节点、免费机场与付费机场区别、免费机场风险、免费VPN知识 | `/free/free-vs-paid` → `/pricing/cheap`、`/recommend/beginners` |
| Cluster 03 | **33 家机场品牌库与评测** | `/brands/` | 全部机场品牌、光速云、光速云套餐、暮光加速、飞猫云、微风网络、大佬云、星岛梦、速界、隐形人、U1S1、唯兔云、小明 Cloud 等 | `/brands/<slug>` → `/reviews/<slug>` → 官方优惠推广入口（带披露） |
| Cluster 04 | **价格体系与付费周期** | `/pricing/` | 机场价格排行榜、便宜机场、月付机场、年付机场、一次性流量套餐、不限时套餐、大流量机场、每GB性价比 | `/tools/price-compare`、`/tools/budget-calculator` |
| Cluster 05 | **节点地区、线路与协议** | `/nodes/` & `/protocols/` | 机场节点(12.3K印象)、机场节点推荐(1.9K印象)、香港/日本/台湾/新加坡/美国节点、IEPL、IPLC、BGP、VLESS、Trojan、Shadowsocks、Hysteria 2 | `/tools/region-guide`、`/benchmarks/`、`/brands/guangsuyun-nodes` |
| Cluster 06 | **测评标准与数据观察** | `/benchmarks/` | 机场测评(6.9K印象)、机场测速、历史测速资料、晚高峰测试方法、延迟与带宽、丢包与抖动、AI可用性、流媒体解锁 | `/reviews/guangsuyun`、`/brands/` |
| Cluster 07 | **全平台客户端与订阅教程** | `/clients/` | 机场订阅(7.3K印象)、Clash Verge Rev、v2rayN、Shadowrocket、FlClash、Hiddify、Karing、sing-box、OpenWrt 软路由 | `/tools/client-compatibility`、`/troubleshooting/subscription-failed` |
| Cluster 08 | **故障排查与风险情报** | `/troubleshooting/` & `/risk/` | 订阅失败、节点超时、客户端无法连接、DNS问题、机场跑路风险、退款与售后、隐私与安全、机场替代方案 | `/pricing/monthly`、`/recommend/stable` |
| Cluster 09 | **消费决策工具中心** | `/tools/` | 机场价格比较器、套餐预算计算器、流量使用计算器、品牌筛选器、客户端兼容性查询、品牌对比工具 | `/brands/`、`/brands/guangsuyun` |

---

## 二、关键词内耗治理规则（Cannibalization Governance）

1. **`机场VPN`（14.5K 印象）vs `VPN机场`（7.9K 印象）**：
   - `机场VPN` 定位于 `/recommend/`（综述“机场与传统 VPN 概念差异 + 综合选择方法”）。
   - `VPN机场` 定位于 `/recommend/stable`（聚焦稳定专线型代理方案的横向评估），同时 `/free/free-vpn-guide` 专门承接“免费 VPN 与机场区别”。不新建两个内容完全重合的泛推荐榜单。
2. **`机场推荐`（1.6K 印象）vs `好用的机场`（3.9K 印象）**：
   - `机场推荐` 为 `/recommend/` 选型枢纽页（覆盖决策框架、标准流程与各子分类分流）。
   - `好用的机场` 为 `/recommend/best`（聚焦日常稳定体验、客户端易用性与多场景实际表现拆解）。
3. **`公益机场`（1.1K 印象）vs `免费机场`（362 印象）**：
   - `公益机场`（`/free/what-is-gongyi`）重点科普“公益性质/开源志愿节点/本站品牌名”与商业引流的界限。
   - `免费机场`（`/free/free-airports`）重点拆解“限时免费试用机场/公开节点存活周期/免费模式商业动机与安全风险”。
4. **`机场节点`（12.3K 印象）vs `机场节点推荐`（1.9K 印象）**：
   - `机场节点`（`/nodes/`）解答“节点是什么、入口/落地架构、倍率机制与地区含义”。
   - `机场节点推荐`（`/nodes/recommend`）解答“AI 办公、流媒体、低延迟游戏、跨境电商该选哪国节点”。
5. **`/brands/<slug>` vs `/reviews/<slug>`**：
   - `/brands/<slug>` 是结构化档案（基础参数、完整套餐表、优惠码、数据来源状态、原始核实日期）。
   - `/reviews/<slug>`（仅针对光速云、暮光加速、飞猫云、微风网络等高信息量品牌）是深度评测与多维对比分析文章，两者互相内链而不重复相同标题。
