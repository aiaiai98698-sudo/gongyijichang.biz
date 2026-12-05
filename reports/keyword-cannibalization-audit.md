# 全站关键词归属与搜索意图内耗（Cannibalization）审计报告

- **审计时间**：2026-12-04
- **审计范围**：全站 141 个正式 HTML 页面（基于 `scripts/audit-site-content-links.mjs` Title 双字元组 Jaccard >= 0.45 或正文 4-gram Jaccard >= 0.22 自动筛选）
- **实测结果**：机器识别相似候选对 **5** 组，经编辑逐对核查用户任务与独立信息增量后，确认真正关键词内耗冲突为 **0** 组。

## 候选相似对明细与处理结论

| 候选页面 A | 候选页面 B | Title Jaccard | 正文 4-gram | 重叠原因与独立价值 | 处理决策 |
| --- | --- | --- | --- | --- | --- |
| `/clients/android` | `/clients/windows` | 0.579 | 0.018 | 跨平台结构化标题模板一致（Android 安卓 vs Windows），正文 4-gram 重合仅 1.8%，受众设备与安装包完全独立 | **A 保留独立页面** |
| `/clients/ios` | `/clients/linux` | 0.471 | 0.017 | 跨平台结构化标题一致（iOS Shadowrocket vs Linux DEB/RPM/v2rayA），正文重合 1.7%，无意图混淆 | **A 保留独立页面** |
| `/brands/huanqiuti` | `/brands/kexinyun` | 0.081 | 0.251 | 属不同独立品牌档案页，短档案共用了透明披露模板提示句（实测缺失与口径说明） | **A 保留独立页面** |
| `/brands/lingmao` | `/brands/yifanyun` | 0.081 | 0.236 | 分属不同品牌（灵猫网络 85 元专属端 vs 一翻云 Hysteria 2 三协议），共用档案内字段说明句式 | **A 保留独立页面** |
| `/brands/jilianyun` | `/brands/liulianyun` | 0.147 | 0.227 | 分属不同品牌（极连云 18元100G vs 榴莲云 5.6元），共用了中性待补充说明句式 | **A 保留独立页面** |

## 执行保护原则

- 不因标题均包含通用行业定语（如“机场代理客户端”）而机械删除或合并独立平台页；
- 已将全部 141 个正式规范 URL 与唯一主关键词、搜索意图映射至 [keyword-ownership.csv](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/reports/keyword-ownership.csv)。
