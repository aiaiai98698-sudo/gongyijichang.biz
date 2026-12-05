import { brands } from './brands'

export interface RelatedLinkItem {
  url: string
  title: string
  reason: string
  hint: string
}

export interface SectionMeta {
  url: string
  title: string
  defaultTool: RelatedLinkItem
  hubLinks: RelatedLinkItem[]
}

const sectionMap: Record<string, SectionMeta> = {
  recommend: {
    url: '/recommend/',
    title: '01. 机场推荐与选型中心',
    defaultTool: {
      url: '/tools/brand-filter',
      title: '33 家品牌多维筛选器',
      reason: '决策工具联动',
      hint: '按价格区间、线路架构与客户端兼容性实时过滤匹配品牌'
    },
    hubLinks: [
      { url: '/recommend/best', title: '好用的机场评估维度', reason: '同集群细分', hint: '拆解日常可用性、晚高峰体验与售后透明度' },
      { url: '/recommend/beginners', title: '新手机场选择完整指南', reason: '同集群细分', hint: '首次购买防踩坑步骤与 7 天试水方法' },
      { url: '/recommend/stable', title: '稳定机场（VPN机场）技术条件', reason: '同集群细分', hint: '晚高峰抗拥塞机制与双线备份设计' },
      { url: '/brands/guangsuyun-vs-competitors', title: '光速云对比 5 家头部竞品横评', reason: '品牌横评对比', hint: '统一口径核对月付/年付/不限时成本与兼容边界' }
    ]
  },
  free: {
    url: '/free/',
    title: '02. 公益机场与免费科普中心',
    defaultTool: {
      url: '/tools/budget-calculator',
      title: '低预算替代方案匹配器',
      reason: '决策工具联动',
      hint: '按极低月预算筛选具备明确口径的合规入门方案'
    },
    hubLinks: [
      { url: '/free/what-is-gongyi', title: '公益机场是什么（真假边界）', reason: '同集群细分', hint: '区分真实非营利志愿共享与营销噱头引流站' },
      { url: '/free/free-airports', title: '免费机场推荐与试用机制', reason: '同集群细分', hint: '了解免费节点的实际生命周期与试用限制' },
      { url: '/free/free-vs-paid', title: '免费机场与付费机场七项对比', reason: '同集群细分', hint: '带宽冗余、IP 干净度与隐私日志风险拆解' },
      { url: '/risk/free-node-risks', title: '免费节点安全隐患与反钓鱼守则', reason: '跨集群风控', hint: '防范伪装免费软件改包与明文流量监听' }
    ]
  },
  brands: {
    url: '/brands/',
    title: '03. 33 家机场品牌数据库',
    defaultTool: {
      url: '/tools/brand-compare',
      title: '多品牌同屏 PK 工具',
      reason: '决策工具联动',
      hint: '把任意关注品牌并排放在一起核对套餐、协议与兼容字段'
    },
    hubLinks: [
      { url: '/reviews/guangsuyun', title: '光速云（第一主推）深度评测', reason: '核心主推评测', hint: '完整核验 ¥99 轻量版、147 不限时包与 IEPL/IPLC 套餐口径' },
      { url: '/brands/guangsuyun-vs-competitors', title: '头部六强横向对比报告', reason: '跨品牌对比', hint: '光速云 vs 暮光、飞猫云、微风、星岛梦、小明 Cloud' },
      { url: '/pricing/', title: '全库套餐价格排行与单位成本', reason: '跨集群比价', hint: '对比月付、年付、不限时与超低入门档真实单价' },
      { url: '/reviews/', title: '重点品牌深度评测汇集页', reason: '下游深评入口', hint: '集中查阅多款重点推荐品牌的万字独立评测与待核查清单' }
    ]
  },
  reviews: {
    url: '/reviews/',
    title: '重点品牌深度评测中心',
    defaultTool: {
      url: '/tools/brand-compare',
      title: '品牌参数同屏对比器',
      reason: '决策工具联动',
      hint: '结合深度评测结论亲自校验各品牌公开参数差异'
    },
    hubLinks: [
      { url: '/brands/', title: '全部 33 家品牌档案总库', reason: '上级品牌总库', hint: '检索全部商业推荐顺序及历史/暂停收录记录' },
      { url: '/brands/guangsuyun-vs-competitors', title: '六大头部品牌多维横评', reason: '横向比对专篇', hint: '单价拐点、专属端 vs 通用端与备份搭配策略' },
      { url: '/benchmarks/historical-data', title: '2026-10-19 历史测速口径说明', reason: '证据口径溯源', hint: '明确区分非晚高峰历史文字记录与真实实测边界' },
      { url: '/pricing/monthly', title: '月付机场避坑与周期选型指南', reason: '下游购前实操', hint: '坚持首月低成本试水，核查流量重置周期与倍率' }
    ]
  },
  pricing: {
    url: '/pricing/',
    title: '04. 价格与套餐核算体系',
    defaultTool: {
      url: '/tools/price-compare',
      title: '全站套餐同口径比价器',
      reason: '决策工具联动',
      hint: '折算月付、年付月均与不限时每 GB 实际支出成本'
    },
    hubLinks: [
      { url: '/articles/billing-reset-cycle', title: '月付按 1 号重置还是顺延 30 天？', reason: '三级深度教程', hint: '彻底搞懂自然月刷新、全年总池与续费覆盖规则' },
      { url: '/pricing/monthly', title: '月付机场选型与抗风险指南', reason: '同集群细分', hint: '降低沉没成本的首选付费节奏' },
      { url: '/pricing/cheap', title: '便宜机场筛选与底线成本核算', reason: '同集群细分', hint: '识别低价合理甜区与极端不可持续水盘' },
      { url: '/tools/traffic-calculator', title: '月度真实流量需求估算器', reason: '配套用量测算', hint: '按日均网页、代码与视频时长估算准确 GB 配额' }
    ]
  },
  nodes: {
    url: '/nodes/',
    title: '05. 节点地区与专线百科',
    defaultTool: {
      url: '/tools/region-guide',
      title: '节点地区场景交互选择指南',
      reason: '决策工具联动',
      hint: '按科研、AI、流媒体与开发需求匹配合适落地地区'
    },
    hubLinks: [
      { url: '/articles/how-to-verify-iepl', title: '买完后怎么测试是不是真 IEPL 专线？', reason: '三级验证教程', hint: '延迟方差、入口 AS 排查与晚高峰实操压测方法' },
      { url: '/articles/hk-node-chatgpt-limit', title: '为什么香港节点打不开 ChatGPT/Claude？', reason: '三级排错实战', hint: 'AI 合规限制原因与香港+新加坡双轨规则固定法' },
      { url: '/nodes/recommend', title: '全场景机场节点地区推荐', reason: '同集群细分', hint: '港/台/日/新/美五大主落地集群分工建议' },
      { url: '/protocols/', title: '主流代理协议技术百科', reason: '关联协议知识', hint: '理解 VLESS、Trojan、Shadowsocks 与 Hysteria 2' }
    ]
  },
  protocols: {
    url: '/protocols/',
    title: '05-B. 现代代理传输协议百科',
    defaultTool: {
      url: '/tools/client-compatibility',
      title: '客户端与协议兼容查询器',
      reason: '决策工具联动',
      hint: '一键核对各操作系统与开源客户端对协议的支持情况'
    },
    hubLinks: [
      { url: '/protocols/vless', title: 'VLESS 与 Reality 指纹伪装', reason: '同集群细分', hint: '现代主流轻量高速与抗探测传输架构解析' },
      { url: '/protocols/hysteria2', title: 'Hysteria 2 QUIC 弱网加速协议', reason: '同集群细分', hint: '校园网与高丢包移动网络下抗抖动原理与风控留意' },
      { url: '/nodes/', title: '节点线路与跨区传输拓扑', reason: '关联线路层', hint: '搭配 IEPL / IPLC / BGP 物理线路协同理解' },
      { url: '/clients/', title: '全平台客户端配置知识库', reason: '下游客户端', hint: '选择匹配现代协议内核（Mihomo / sing-box / Xray）的客户端' }
    ]
  },
  benchmarks: {
    url: '/benchmarks/',
    title: '06. 测评方法论与证据观察站',
    defaultTool: {
      url: '/tools/brand-compare',
      title: '33 家品牌实证字段横向对比',
      reason: '决策工具联动',
      hint: '按统一时间标注与证据分类比对各品牌表现'
    },
    hubLinks: [
      { url: '/benchmarks/historical-data', title: '2026-10-19 历史测速完整资料与声明', reason: '同集群证据库', hint: '核对全部非晚高峰历史文字记录边界与示例剔除说明' },
      { url: '/benchmarks/evening-peak-method', title: '晚高峰 20:00–23:00 测试方法', reason: '同集群方法论', hint: '科学识别日间虚高跑分与夜间实际丢包落差' },
      { url: '/benchmarks/ai-availability', title: 'AI 工具可用性真实评价准则', reason: '同集群方法论', hint: '区分原生节点与中转解锁对 OpenAI/Claude 稳定性的影响' },
      { url: '/articles/how-to-verify-iepl', title: '普通用户 IEPL 专线实测自检指南', reason: '三级实操延伸', hint: '把手头新购套餐按工程指标跑出可信结论' }
    ]
  },
  clients: {
    url: '/clients/',
    title: '07. 全平台客户端与订阅指南',
    defaultTool: {
      url: '/tools/client-compatibility',
      title: '全平台客户端兼容性查询',
      reason: '决策工具联动',
      hint: '按 Windows / macOS / iOS / Android / OpenWrt 选定安全软件'
    },
    hubLinks: [
      { url: '/clients/subscription-guide', title: '机场订阅格式与导入完整指南', reason: '核心通用教程', hint: '搞懂 Clash YAML、Base64 通用与在线转换泄密原理' },
      { url: '/articles/reset-subscription-token', title: '订阅 Token 泄露与 30 秒重置止损', reason: '三级安全实战', hint: '发现流量偷跑后的紧急止损与防钓鱼防线' },
      { url: '/troubleshooting/subscription-failed', title: '订阅拉取失败与超时报错排查', reason: '下游故障排错', hint: '客户端更新订阅报错 TLS / 403 / DNS 解析的解决清单' },
      { url: '/articles/hk-node-chatgpt-limit', title: '客户端分流规则：香港高速 + 新加坡 AI', reason: '三级规则实战', hint: 'Clash Verge Rev / Shadowrocket 规则策略锁区教程' }
    ]
  },
  troubleshooting: {
    url: '/troubleshooting/',
    title: '08. 故障排查与排错中心',
    defaultTool: {
      url: '/tools/client-compatibility',
      title: '客户端与订阅格式自查工具',
      reason: '决策工具联动',
      hint: '先排除软件版本老旧、格式不匹配引发的假断连'
    },
    hubLinks: [
      { url: '/troubleshooting/subscription-failed', title: '订阅更新失败排查清单', reason: '同集群分支', hint: 'User-Agent、本地系统代理残留与备用域名核查' },
      { url: '/troubleshooting/dns-issues', title: 'DNS 污染、泄漏与 Fake-IP 冲突修复', reason: '同集群分支', hint: '解决连上节点却打不开网页或国内网站变慢' },
      { url: '/articles/reset-subscription-token', title: '怀疑账号被盗刷？订阅链接泄露排查', reason: '三级安全延伸', hint: '确认流量异常消耗后 30 秒重置底层节点凭证' },
      { url: '/risk/exit-scam', title: '机场失联与跑路征兆前瞻判断', reason: '关联风控排查', hint: '区分临时网络维护与服务商停摆风险' }
    ]
  },
  risk: {
    url: '/risk/',
    title: '08-B. 风险情报与消费防坑中心',
    defaultTool: {
      url: '/tools/budget-calculator',
      title: '小额试水预算控制计算器',
      reason: '决策工具联动',
      hint: '以可控月付或轻量备胎分散跨年度不确定性风险'
    },
    hubLinks: [
      { url: '/risk/exit-scam', title: '机场跑路风险特征与历史停摆档案', reason: '同集群分支', hint: '避开过度年付清仓大促与盲从超高回报宣传' },
      { url: '/risk/privacy-security', title: '使用代理时的隐私边界与账号隔离', reason: '同集群分支', hint: '金融验证直连、工具专邮隔离与客户端开源验真' },
      { url: '/risk/alternatives', title: '主力波动或失效时的双保险备份架构', reason: '同集群分支', hint: '主力月付搭配独立百元不限时按量备用池' },
      { url: '/about/editorial-policy', title: '本站中立核查与状态标记规范', reason: '证据与编辑标准', hint: '查看本站如何区分活跃、待核实与历史停滞档案' }
    ]
  },
  tools: {
    url: '/tools/',
    title: '09. 消费决策交互工具中心',
    defaultTool: {
      url: '/brands/',
      title: '浏览全部 33 家品牌完整档案',
      reason: '底层数据总库',
      hint: '所有交互工具均实时读取并核对 33 家统一品牌数据库'
    },
    hubLinks: [
      { url: '/tools/brand-filter', title: '33 家品牌多条件实时筛选', reason: '工具矩阵联动', hint: '按专线标签、专属端/通用订阅、起步价快速筛出候选' },
      { url: '/tools/price-compare', title: '月付/年付/不限时比价器', reason: '工具矩阵联动', hint: '把全部不同周期流量拉平至真实每 GB 成本对比' },
      { url: '/reviews/', title: '前往深度文字评测核实详情', reason: '文字评测深化', hint: '使用工具筛出候选项后阅读长篇独立分析与限制提醒' },
      { url: '/recommend/', title: '返回选型方法论与五步购前决策', reason: '选型理论总览', hint: '从实际使用场景出发合理控制试错与备份成本' }
    ]
  },
  articles: {
    url: '/articles/',
    title: '深度专题与长尾实战文章库',
    defaultTool: {
      url: '/about/sitemap',
      title: '查看全站 140 页 HTML 网站地图',
      reason: '全站导航索引',
      hint: '一键概览全部一级支柱、二级分支与三级教程位置'
    },
    hubLinks: [
      { url: '/articles/how-to-verify-iepl', title: '怎么测试是不是真 IEPL 专线？', reason: '同批实战教程', hint: '延迟方差、ASN 归属与晚高峰连测验证方法' },
      { url: '/articles/billing-reset-cycle', title: '机场月付按 1 号重置还是顺延 30 天？', reason: '同批实战教程', hint: '计费周期算法、节点倍率与续费防覆盖坑指南' },
      { url: '/articles/reset-subscription-token', title: '订阅 Token 泄露与 30 秒重置止损教程', reason: '同批实战教程', hint: '防在线转换器泄密与异常盗刷应急清理步骤' },
      { url: '/articles/hk-node-chatgpt-limit', title: '香港节点打不开 ChatGPT 的分流解决法', reason: '同批实战教程', hint: '香港极速浏览与新加坡/日本固定 AI 策略组配置' }
    ]
  },
  about: {
    url: '/about/',
    title: '关于公益机场观察站',
    defaultTool: {
      url: '/about/sitemap',
      title: '全站完整 HTML 网站地图',
      reason: '全站总览导航',
      hint: '查看本站十三大专题板块、33 家品牌档案与工具索引'
    },
    hubLinks: [
      { url: '/about/disclaimer', title: '网站独立性与商业披露声明', reason: '同栏目透明文件', hint: '阅读“四项不等于”声明与推广链接标示规则' },
      { url: '/about/editorial-policy', title: '数据审计标准与历史记录处理规范', reason: '同栏目透明文件', hint: '了解本站如何处理价格冲突、历史测速与未确认字段' },
      { url: '/about/contact', title: '资料勘误与商务联系渠道', reason: '同栏目透明文件', hint: '通过 Telegram @XXFF555333 提交公开参数纠偏' },
      { url: '/recommend/', title: '返回本站核心选型指南首页', reason: '知识导航起点', hint: '回到机场推荐与消费决策总览' }
    ]
  }
}

const articleParentMap: Record<string, { parentTopic: RelatedLinkItem; links: RelatedLinkItem[] }> = {
  '/articles/how-to-verify-iepl': {
    parentTopic: { url: '/nodes/iepl', title: 'IEPL 国际以太网专线百科', reason: '直接母体专题', hint: '回到 IEPL 内网传输核心原理与架构定义' },
    links: [
      { url: '/nodes/iplc', title: 'IPLC 国际私用出租线路对比', reason: '关联专线类型', hint: '比较 IPLC 与 IEPL 在物理层及端口转发上的差异' },
      { url: '/benchmarks/latency-bandwidth', title: '延迟抖动、丢包与真实带宽判别', reason: '关联测评指标', hint: '理解单点 Ping 值低但晚高峰照样卡顿的根本原因' },
      { url: '/articles/hk-node-chatgpt-limit', title: '香港节点 AI 受阻的双轨分流方案', reason: '同批实战进阶', hint: '选好专线之后配置零泄漏日常与 AI 出口策略' }
    ]
  },
  '/articles/billing-reset-cycle': {
    parentTopic: { url: '/pricing/monthly', title: '月付机场指南与重置逻辑', reason: '直接母体专题', hint: '回到月付周期优势、试错边界与按月核算规则' },
    links: [
      { url: '/pricing/annual', title: '年付套餐折算与防沉没风控', reason: '同集群延伸', hint: '对比“按月重置型年付”与“365 天总量池”天壤之别' },
      { url: '/pricing/unlimited-time', title: '不限时按量流量包搭配指南', reason: '同集群延伸', hint: '用永不过期应急池对冲主卡月末清零前耗尽风险' },
      { url: '/tools/price-compare', title: '全库套餐真实单价同口径比价器', reason: '配套算账工具', hint: '自动拉平不同计费周期下的每 GB 边际支出' }
    ]
  },
  '/articles/reset-subscription-token': {
    parentTopic: { url: '/clients/subscription-guide', title: '机场订阅格式与安全导入完全指南', reason: '直接母体专题', hint: '系统了解 YAML/Base64 格式及 User-Agent 解析机制' },
    links: [
      { url: '/troubleshooting/subscription-failed', title: '重置或导入后订阅拉取失败排查', reason: '关联故障修复', hint: '更新订阅链接时遇上报错或拉取超时的分步自检' },
      { url: '/risk/privacy-security', title: '代理使用隐私隔离与账号安全准则', reason: '关联安全风控', hint: '落实副邮箱注册、本地密码清理与开源客户端溯源' },
      { url: '/clients/clash-verge-rev', title: 'Clash Verge Rev 本地覆写与规范导入', reason: '关联安全软件', hint: '改用本地规则覆写彻底取代高危在线格式转换站' }
    ]
  },
  '/articles/hk-node-chatgpt-limit': {
    parentTopic: { url: '/nodes/recommend', title: '全场景机场节点地区推荐总矩阵', reason: '直接母体专题', hint: '回到五大落地地区在研发、AI 与影音下的分工规律' },
    links: [
      { url: '/nodes/singapore', title: '新加坡节点：高可用 AI 洁净入口详解', reason: '核心替代落地地', hint: '深入了解为何新加坡兼顾相对低延迟与较高 AI 兼容' },
      { url: '/benchmarks/ai-availability', title: 'AI 工具可用性与风控盾评价准则', reason: '关联测评依据', hint: '理解解锁检测和原生住宅/机房出口风控的真实差别' },
      { url: '/clients/clash-verge-rev', title: 'Clash Verge Rev 规则与 TUN 分流配置', reason: '客户端配置落地', hint: '用桌面端 TUN 模式确保 IDE 与桌面 AI 工具零泄漏' }
    ]
  }
}

const brandReviewsSet = new Set(['guangsuyun', 'muguang', 'feimaoyun', 'weifeng'])
const reviewTitles: Record<string, string> = {
  guangsuyun: '光速云深度评测（2026）：套餐性价比、IEPL/IPLC 口径与双端支持',
  muguang: '暮光加速深度评测：BGP 调度、1500GB 大流量与不限时单价拐点',
  feimaoyun: '飞猫云深度评测：学生版 84 元年付、专属客户端与示例数字隔离',
  weifeng: '微风网络深度评测：27元200G高起步、IEPL+VLESS 与旧摘要差异澄清'
}

export function normalizeCanonical(rawPath: string): string {
  let p = (rawPath || '/').split('#')[0].split('?')[0]
  p = p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
  if (p !== '/' && !p.endsWith('/')) {
    const seg = p.split('/').filter(Boolean)
    if (seg.length === 1 && sectionMap[seg[0]]) return p + '/'
  }
  return p || '/'
}

export function getRelatedHubData(rawPath: string): {
  currentPath: string
  parents: RelatedLinkItem[]
  recommendations: RelatedLinkItem[]
} | null {
  const currentPath = normalizeCanonical(rawPath)
  if (currentPath === '/' || currentPath === '/404') return null

  const seg = currentPath.split('/').filter(Boolean)
  const first = seg[0]
  const section = sectionMap[first] || sectionMap.about

  const parents: RelatedLinkItem[] = []
  const seen = new Set<string>([currentPath])

  // Parent pillar / section hub (always if current is subpage)
  if (currentPath !== section.url) {
    parents.push({
      url: section.url,
      title: section.title,
      reason: '所属一级栏目',
      hint: '返回本专题总览与全分支导览目录'
    })
    seen.add(section.url)
  }

  const extraRecs: RelatedLinkItem[] = []

  // Special handling for L3 articles
  if (articleParentMap[currentPath]) {
    const am = articleParentMap[currentPath]
    if (!seen.has(am.parentTopic.url)) {
      parents.unshift(am.parentTopic)
      seen.add(am.parentTopic.url)
    }
    extraRecs.push(...am.links)
  }

  // Special handling for guangsuyun deep-dive pages
  if (first === 'brands' && seg[1]?.startsWith('guangsuyun-') && currentPath !== '/brands/guangsuyun-vs-competitors') {
    parents.unshift({
      url: '/brands/guangsuyun',
      title: '光速云（第一主推）品牌总档案',
      reason: '上游品牌总档',
      hint: '回到光速云综合资料概览、注册入口与优惠码 AMM'
    })
    seen.add('/brands/guangsuyun')
    extraRecs.push(
      { url: '/reviews/guangsuyun', title: reviewTitles.guangsuyun, reason: '万字深度评测', hint: '查看完整套餐折算、线路边界与优缺点评价' },
      { url: '/brands/guangsuyun-vs-competitors', title: '光速云对比暮光/飞猫/微风/星岛梦/小明横评', reason: '横向比对专篇', hint: '核对同价位竞争品牌核心差异' }
    )
  }

  // Special handling for Brand Profiles (/brands/<slug>)
  if (first === 'brands' && seg.length === 2 && !seg[1].startsWith('guangsuyun-') && seg[1] !== 'guangsuyun-vs-competitors') {
    const slug = seg[1]
    const brandObj = brands.find((b) => b.slug === slug)
    if (brandReviewsSet.has(slug)) {
      extraRecs.push({
        url: `/reviews/${slug}`,
        title: reviewTitles[slug],
        reason: '对应深度评测',
        hint: '阅读万字以上专题评测、价格单价拐点与风险核查细节'
      })
    }
    if (brandObj?.status === 'historical') {
      extraRecs.push(
        { url: '/risk/exit-scam', title: '停滞历史档案识别与防跑路风险守则', reason: '历史状态提醒', hint: '了解停更或失联迹象的识别方法及备胎方案' },
        { url: '/recommend/', title: '查看当前活跃重点品牌选型建议', reason: '活跃替代导览', hint: '优先挑选信息公开、活跃运营且支持低门槛月付试水的方案' }
      )
    } else {
      extraRecs.push({
        url: '/brands/guangsuyun-vs-competitors',
        title: '主推品牌与头部五强多维对比报告',
        reason: '同库横向参照',
        hint: '对照光速云、暮光、飞猫云、微风与星岛梦的价格及协议定位'
      })
    }
  }

  // Special handling for Brand Reviews (/reviews/<slug>)
  if (first === 'reviews' && seg.length === 2) {
    const slug = seg[1]
    extraRecs.push(
      { url: `/brands/${slug}`, title: '返回该品牌结构化基础档案页', reason: '实体档案数据', hint: '查阅紧凑型官方字段列表与跳转直达卡' },
      { url: '/brands/guangsuyun-vs-competitors', title: '跨品牌六强同口径横向PK长文', reason: '横向对照深评', hint: '直观比较价格带、专属客户端与通用订阅兼容取舍' }
    )
  }

  // Fill with section hub links + section default tool, strictly deduplicated
  const candidates = [...extraRecs, ...section.hubLinks, section.defaultTool]
  const recommendations: RelatedLinkItem[] = []
  for (const item of candidates) {
    if (seen.has(item.url)) continue
    seen.add(item.url)
    recommendations.push(item)
    if (recommendations.length >= 5) break
  }

  return { currentPath, parents, recommendations }
}
