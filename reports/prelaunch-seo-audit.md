# 上线前搜索引擎 SEO 基础设施基线与改造前后对照报告

- **目标站点**：`https://gongyijichang.biz`
- **审计与改造日期**：`2026-12-05`
- **站点当前生命周期判定**：**本地构建已完备、尚未确认正式上线与搜索引擎收录（awaiting-deployment）**。域名历史搜索资产在未接通 Google Search Console / Bing / 百度站长权限前均记录为 `unknown`，采用保守增量方案，不迁移任何已有规范 URL。

---

## 一、初始化前基线与发现风险（Pre-Fix Baseline）

在继承 L1 `10/10`、L2 `78/78`、L3 `15/15` 及全站内链 V5.0 成果后，对预渲染产物 `docs/.vitepress/dist` 进行逐页 DOM 与 Schema 深度审计时发现以下问题：

| 级别 | 问题编号 | 基线实测证据 | 算法影响 |
|---|---|---|---|
| **A 级阻塞** | `FAQ_EMPTY_FIELD` | `39` 个页面（如 `/clients/windows`、`/articles/campus-network-tuning`）共 `195` 条 `FAQPage` 仅输出空 `{"@type":"Question","acceptedAnswer":{"@type":"Answer"}}`，因 `config.ts` 只读取 `f.q`/`f.a` 而未兼容 `question`/`answer` | 搜索富结果解析错误，拉低结构化数据可信度 |
| **A 级阻塞** | `FAQ_HIDDEN_SCHEMA` | `19` 个页面（如 `/brands/`、`/free/free-nodes`）共 `56` 条 `FAQPage` 问答仅写入 `<head>` JSON-LD，页面正文不可见 | Hidden Schema 违例风险，触发结构化数据处罚 |
| **C 级警告** | `IMG_MISSING_ALT` | 全站 `147` 个正式页面导航 Logo `<img class="VPImage logo" src="/avatar.webp" alt>` 缺少 `alt` 文本 | 无障碍评分与品牌图片识别受限 |
| **C 级短板** | `GEO_DETAILS_ZERO` | 全站 `<details>/<summary>` 折叠问答覆盖率为 `0 / 147` | 降低 AI/GEO 引擎抽取独立问答效率 |
| **B 级提醒** | `THIN_TRUST_TOOLS` | 4 个核心信任与工具页静态汉字仅 `215–259` 字（`/tools/traffic-calculator` 215 字、`/tools/region-guide` 257 字、`/about/contact` 259 字、`/about/editorial-policy` 259 字） | 工具与核实口径可读文本不足 |
| **B 级上线待办** | `HTACCESS_HTTPS_COMMENTED` | 根目录 `.htaccess` 第 15–17 行强制 HTTPS 与 `www` 301 重定向仍处于注释状态 | 部署 Apache 未启用时易出现多协议版本分散收录 |

---

## 二、本轮实施与前后对照结果（Post-Fix Verified）

| 检验维度 | 改造前基线 | 改造后实测 | 证据路径 |
|---|---|---|---|
| `FAQPage` 必填字段完整性 | `195` 条缺失 `name`/`text` | **`0` 条缺失（373/373 全部合法）** | [config.ts](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/.vitepress/config.ts) |
| `FAQPage` 正文可见性 | `56` 条隐藏 Schema | **`0` 条隐藏（101/101 页均由 `<FaqSection />` 明文渲染）** | [FaqSection.vue](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/.vitepress/components/FaqSection.vue) |
| 原生 `<details>/<summary>` 覆盖页数 | `0 / 147` | **`101 / 147`（所有含 FAQ 页面 100% 覆盖）** | [prelaunch-seo-validation.json](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/reports/prelaunch-seo-validation.json) |
| 导航图片 `alt` 缺失数 | `147` | **`0`** | [config.ts](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/.vitepress/config.ts) |
| 4 个工具与信任页正文汉字 | `215–259` 汉字 | **`569–794` 汉字（补充口径、分流误区与勘误规范）** | [editorial-policy.md](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/about/editorial-policy.md) |
| 站长平台验证 Meta 接入 | 未预留 | 支持环境变量按需注入 Google/Bing/百度/神马验证标签（未设变量时不输出空占位符） | [config.ts](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/.vitepress/config.ts) |
| 自动化风控卡点 | 仅检查 Title/Desc/Canonical/JSON 语法 | 新增 `audit:prelaunch` 全量检查，并升级 `seo-audit.mjs` 阻断空 FAQ、隐藏 FAQ 与空 `alt` | [audit-prelaunch-seo.mjs](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/scripts/audit-prelaunch-seo.mjs) |
