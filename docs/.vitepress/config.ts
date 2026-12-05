import { defineConfig, type HeadConfig } from 'vitepress'
import { brands } from '../../data/brands'

const SITE_URL = 'https://gongyijichang.biz'
const SITE_NAME = '公益机场｜Gongyi Airport'

const verificationMetas: HeadConfig[] = [
  process.env.GOOGLE_SITE_VERIFICATION
    ? ['meta', { name: 'google-site-verification', content: process.env.GOOGLE_SITE_VERIFICATION.trim() }]
    : null,
  process.env.BING_SITE_VERIFICATION
    ? ['meta', { name: 'msvalidate.01', content: process.env.BING_SITE_VERIFICATION.trim() }]
    : null,
  process.env.BAIDU_SITE_VERIFICATION
    ? ['meta', { name: 'baidu-site-verification', content: process.env.BAIDU_SITE_VERIFICATION.trim() }]
    : null,
  process.env.SHENMA_SITE_VERIFICATION
    ? ['meta', { name: 'shenma-site-verification', content: process.env.SHENMA_SITE_VERIFICATION.trim() }]
    : null
].filter((x): x is HeadConfig => Boolean(x))

const sectionLabels: Record<string, string> = {
  recommend: '机场推荐',
  free: '公益与免费',
  brands: '机场品牌库',
  reviews: '深度评测',
  pricing: '价格与套餐',
  nodes: '节点与线路',
  protocols: '代理协议',
  benchmarks: '测评与数据',
  clients: '客户端与教程',
  troubleshooting: '故障排查',
  risk: '风险情报',
  tools: '工具中心',
  articles: '深度实战文章',
  about: '关于与声明'
}

function toCanonicalPath(relativePath: string): string {
  let p = '/' + relativePath.replace(/\\/g, '/')
  p = p.replace(/(^|\/)index\.md$/, '$1')
  p = p.replace(/\.md$/, '')
  return p || '/'
}

export default defineConfig({
  lang: 'zh-CN',
  title: '公益机场',
  titleTemplate: ':title｜公益机场 gongyijichang.biz',
  description: '公益机场（gongyijichang.biz）是面向中文用户的机场服务公开资料库、免费资源知识中心、33家品牌档案评测与消费决策平台。',
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: ['project-audit/**', 'seo/**'],

  head: [
    ['link', { rel: 'icon', type: 'image/webp', href: '/avatar.webp' }],
    ['meta', { name: 'theme-color', content: '#0f2942' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/og-cover.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ...verificationMetas
  ],

  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    if (pageData.relativePath === '404.md') {
      heads.push(['meta', { name: 'robots', content: 'noindex, nofollow' }])
      return heads
    }

    const canonPath = toCanonicalPath(pageData.relativePath)
    const canonicalUrl = `${SITE_URL}${canonPath}`
    const fm = pageData.frontmatter || {}
    const title = fm.title || pageData.title || '公益机场'
    const desc = fm.description || pageData.description || '中文机场服务公开资料与消费决策平台。'
    const pubDate = fm.datePublished || '2026-12-04'
    const modDate = fm.updatedDate || '2026-12-04'

    heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
    heads.push(['meta', { property: 'og:title', content: title }])
    heads.push(['meta', { property: 'og:description', content: desc }])
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    heads.push(['meta', { property: 'og:type', content: canonPath === '/' ? 'website' : 'article' }])
    heads.push(['meta', { name: 'twitter:title', content: title }])
    heads.push(['meta', { name: 'twitter:description', content: desc }])

    const schemas: Record<string, any>[] = []

    if (canonPath === '/') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: '公益机场 (Gongyi Airport)',
        url: SITE_URL,
        logo: `${SITE_URL}/avatar.webp`,
        sameAs: ['https://t.me/XXFF555333']
      })
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: 'zh-CN',
        description: desc
      })
    } else {
      const segments = canonPath.split('/').filter(Boolean)
      const crumbItems: any[] = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ]
      if (segments.length >= 1) {
        const first = segments[0]
        crumbItems.push({
          '@type': 'ListItem',
          position: 2,
          name: sectionLabels[first] || first,
          item: `${SITE_URL}/${first}/`
        })
      }
      if (segments.length >= 2) {
        crumbItems.push({
          '@type': 'ListItem',
          position: 3,
          name: fm.shortTitle || title,
          item: canonicalUrl
        })
      }

      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbItems
      })

      const schemaType = fm.schemaType || 'Article'
      schemas.push({
        '@context': 'https://schema.org',
        '@type': schemaType,
        headline: title,
        name: title,
        description: desc,
        url: canonicalUrl,
        inLanguage: 'zh-CN',
        datePublished: pubDate,
        dateModified: modDate,
        author: {
          '@type': 'Organization',
          name: '公益机场开放观察站'
        },
        publisher: {
          '@type': 'Organization',
          name: '公益机场',
          url: SITE_URL
        }
      })
    }

    if (canonPath === '/brands/' || canonPath === '/recommend/rankings') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: canonPath === '/brands/' ? '33家机场品牌档案库' : '机场商业推荐与资料参考清单',
        numberOfItems: brands.length,
        itemListElement: brands.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          url: `${SITE_URL}/brands/${b.slug}`
        }))
      })
    }

    if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
      const validFaqs = fm.faqs
        .map((f: { q?: string; question?: string; a?: string; answer?: string }) => ({
          q: String(f?.q || f?.question || '').trim(),
          a: String(f?.a || f?.answer || '').trim()
        }))
        .filter((f) => Boolean(f.q && f.a))

      if (validFaqs.length > 0) {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: validFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a
            }
          }))
        })
      }
    }

    for (const s of schemas) {
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)])
    }

    return heads
  },

  transformHtml(code, id) {
    if (/[\\/]404\.html$/.test(id)) {
      return code
    }
    if (/<div(?=\s[^>]*\bclass="[^"]*\bvp-doc\b)/.test(code)) {
      return code.replace(/<div(?=\s[^>]*\bclass="[^"]*\bvp-doc\b)/, '<div data-pagefind-body')
    }
    if (/<div(?=\s[^>]*\bclass="[^"]*\bVPPage\b)/.test(code)) {
      return code.replace(/<div(?=\s[^>]*\bclass="[^"]*\bVPPage\b)/, '<div data-pagefind-body')
    }
    return code
  },

  themeConfig: {
    logo: { src: '/avatar.webp', alt: '公益机场 gongyijichang.biz' },
    siteTitle: '公益机场',
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '栏目目录',
    darkModeSwitchLabel: '外观切换',

    nav: [
      {
        text: '机场推荐',
        items: [
          { text: '机场推荐总览', link: '/recommend/' },
          { text: '好用的机场', link: '/recommend/best' },
          { text: '机场排行榜与口径', link: '/recommend/rankings' },
          { text: '性价比机场', link: '/recommend/budget' },
          { text: '稳定机场', link: '/recommend/stable' },
          { text: '便宜机场', link: '/recommend/cheap' },
          { text: '新手机场选择', link: '/recommend/beginners' },
          { text: '机场品牌对比', link: '/recommend/compare' }
        ]
      },
      {
        text: '公益与免费',
        items: [
          { text: '公益机场指南', link: '/free/' },
          { text: '公益机场是什么', link: '/free/what-is-gongyi' },
          { text: '免费机场与试用机制', link: '/free/free-airports' },
          { text: '免费节点生命周期', link: '/free/free-nodes' },
          { text: '免费 vs 付费机场', link: '/free/free-vs-paid' },
          { text: '免费机场风险', link: '/free/risks' },
          { text: '免费 VPN 知识', link: '/free/free-vpn-guide' }
        ]
      },
      {
        text: '品牌库 (33)',
        items: [
          { text: '全部 33 家机场品牌库', link: '/brands/' },
          { text: '第一主推：光速云档案', link: '/brands/guangsuyun' },
          { text: '光速云深度评测', link: '/reviews/guangsuyun' },
          { text: '重点品牌深度评测', link: '/reviews/' },
          { text: '价格与套餐专题', link: '/pricing/' }
        ]
      },
      {
        text: '节点与测评',
        items: [
          { text: '机场节点百科', link: '/nodes/' },
          { text: '机场节点推荐', link: '/nodes/recommend' },
          { text: 'IEPL / IPLC / BGP 线路', link: '/nodes/iepl' },
          { text: 'VLESS / Trojan / Hy2 协议', link: '/protocols/' },
          { text: '测评方法与历史数据', link: '/benchmarks/' }
        ]
      },
      {
        text: '客户端',
        items: [
          { text: '全平台客户端大全', link: '/clients/' },
          { text: 'Windows 客户端', link: '/clients/windows' },
          { text: 'Android 客户端', link: '/clients/android' },
          { text: 'iPhone / iPad 客户端', link: '/clients/ios' },
          { text: 'macOS 客户端', link: '/clients/macos' },
          { text: 'Linux 与 OpenWrt', link: '/clients/openwrt' },
          { text: '机场订阅导入教程', link: '/clients/subscription-guide' }
        ]
      },
      {
        text: '故障与风控',
        items: [
          { text: '订阅与连接排错中心', link: '/troubleshooting/' },
          { text: '订阅失败排查', link: '/troubleshooting/subscription-failed' },
          { text: '机场跑路风险预防', link: '/risk/exit-scam' },
          { text: '退款售后与隐私安全', link: '/risk/refund-support' }
        ]
      },
      {
        text: '工具中心',
        items: [
          { text: '全部决策工具', link: '/tools/' },
          { text: '机场价格比较器', link: '/tools/price-compare' },
          { text: '套餐预算计算器', link: '/tools/budget-calculator' },
          { text: '流量使用计算器', link: '/tools/traffic-calculator' },
          { text: '品牌筛选器', link: '/tools/brand-filter' },
          { text: '客户端兼容性查询', link: '/tools/client-compatibility' },
          { text: '品牌横向 PK', link: '/tools/brand-compare' }
        ]
      }
    ],

    sidebar: {
      '/recommend/': [
        {
          text: '01. 机场推荐与选型',
          items: [
            { text: '机场推荐总览 (机场VPN)', link: '/recommend/' },
            { text: '好用的机场评估维度', link: '/recommend/best' },
            { text: '机场排行榜与商业口径', link: '/recommend/rankings' },
            { text: '性价比机场筛选', link: '/recommend/budget' },
            { text: '稳定机场 (VPN机场)', link: '/recommend/stable' },
            { text: '便宜机场指南', link: '/recommend/cheap' },
            { text: '新手机场选择指南', link: '/recommend/beginners' },
            { text: '机场品牌对比方法', link: '/recommend/compare' }
          ]
        }
      ],
      '/free/': [
        {
          text: '02. 公益与免费机场科普',
          items: [
            { text: '公益机场指南枢纽', link: '/free/' },
            { text: '公益机场是什么', link: '/free/what-is-gongyi' },
            { text: '免费机场推荐与试用机制', link: '/free/free-airports' },
            { text: '免费节点原理与生命周期', link: '/free/free-nodes' },
            { text: '免费机场与付费机场区别', link: '/free/free-vs-paid' },
            { text: '免费机场安全风险', link: '/free/risks' },
            { text: '免费 VPN 与代理知识', link: '/free/free-vpn-guide' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '03. 机场品牌数据库',
          items: [
            { text: '全部 33 家机场品牌库', link: '/brands/' },
            { text: '光速云｜第一主推档案', link: '/brands/guangsuyun' },
            { text: '光速云｜套餐价格与折算', link: '/brands/guangsuyun-pricing' },
            { text: '光速云｜节点与 IEPL/IPLC', link: '/brands/guangsuyun-nodes' },
            { text: '光速云｜客户端兼容性', link: '/brands/guangsuyun-clients' },
            { text: '光速云｜AI 与流媒体核对', link: '/brands/guangsuyun-ai-streaming' },
            { text: '光速云｜横向对比竞品', link: '/brands/guangsuyun-vs-competitors' }
          ]
        },
        {
          text: '重点商业推荐 (2–14)',
          collapsed: false,
          items: [
            { text: '02. 暮光加速', link: '/brands/muguang' },
            { text: '03. 飞猫云', link: '/brands/feimaoyun' },
            { text: '04. 微风网络', link: '/brands/weifeng' },
            { text: '05. 大佬云', link: '/brands/dalaoyun' },
            { text: '06. 星岛梦', link: '/brands/xingdaomeng' },
            { text: '07. 速界', link: '/brands/sujie' },
            { text: '08. 隐形人', link: '/brands/yinxingren' },
            { text: '09. U1S1', link: '/brands/u1s1' },
            { text: '10. 唯兔云', link: '/brands/weituyun' },
            { text: '11. 光年梯', link: '/brands/guangnianti' },
            { text: '12. 快狸', link: '/brands/kuaili' },
            { text: '13. 二猫云', link: '/brands/ermaoyun' },
            { text: '14. 小明 Cloud', link: '/brands/xiaoming-cloud' }
          ]
        },
        {
          text: '其他收录与历史档案 (15–33)',
          collapsed: true,
          items: [
            { text: '无忧链接', link: '/brands/wuyoulianjie' },
            { text: 'Firefly（萤火虫）', link: '/brands/firefly' },
            { text: '灵猫网络', link: '/brands/lingmao' },
            { text: '极连云', link: '/brands/jilianyun' },
            { text: '一翻云', link: '/brands/yifanyun' },
            { text: 'SOGO云', link: '/brands/sogoyun' },
            { text: '可信云', link: '/brands/kexinyun' },
            { text: '闪跃', link: '/brands/shanyue' },
            { text: '全球云', link: '/brands/quanqiuyun' },
            { text: '闪电鼠', link: '/brands/shandianshu' },
            { text: '云界线', link: '/brands/yunjiexian' },
            { text: '榴莲云', link: '/brands/liulianyun' },
            { text: '神行加速', link: '/brands/shenxing' },
            { text: '环球梯', link: '/brands/huanqiuti' },
            { text: '梯子云', link: '/brands/tiziyun' },
            { text: '宇宙云 (历史)', link: '/brands/yuzhouyun' },
            { text: '灵动云 (历史)', link: '/brands/lingdongyun' },
            { text: '浪网 (历史)', link: '/brands/langwang' },
            { text: '边缘节点 (历史)', link: '/brands/bianyuanjiedian' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '重点品牌深度评测',
          items: [
            { text: '深度评测中心', link: '/reviews/' },
            { text: '光速云深度评测', link: '/reviews/guangsuyun' },
            { text: '暮光加速深度评测', link: '/reviews/muguang' },
            { text: '飞猫云深度评测', link: '/reviews/feimaoyun' },
            { text: '微风网络深度评测', link: '/reviews/weifeng' }
          ]
        }
      ],
      '/pricing/': [
        {
          text: '04. 价格与套餐体系',
          items: [
            { text: '机场价格排行榜与比价', link: '/pricing/' },
            { text: '便宜机场套餐分析', link: '/pricing/cheap' },
            { text: '月付机场指南', link: '/pricing/monthly' },
            { text: '年付机场与折算防坑', link: '/pricing/annual' },
            { text: '一次性流量套餐', link: '/pricing/one-time' },
            { text: '不限时套餐对比', link: '/pricing/unlimited-time' },
            { text: '大流量机场套餐', link: '/pricing/high-traffic' },
            { text: '套餐性价比与流量倍率', link: '/pricing/value' },
            { text: '不同预算选择方案', link: '/pricing/budget-guide' }
          ]
        }
      ],
      '/nodes/': [
        {
          text: '05. 节点地区与线路',
          items: [
            { text: '机场节点知识百科', link: '/nodes/' },
            { text: '机场节点推荐（按场景）', link: '/nodes/recommend' },
            { text: '香港节点', link: '/nodes/hong-kong' },
            { text: '日本节点', link: '/nodes/japan' },
            { text: '台湾节点', link: '/nodes/taiwan' },
            { text: '新加坡节点', link: '/nodes/singapore' },
            { text: '美国节点', link: '/nodes/usa' },
            { text: 'IEPL 线路详解', link: '/nodes/iepl' },
            { text: 'IPLC 线路详解', link: '/nodes/iplc' },
            { text: 'BGP 线路调度', link: '/nodes/bgp' },
            { text: '中转与直连区别', link: '/nodes/relay-vs-direct' }
          ]
        },
        {
          text: '主流代理协议',
          items: [
            { text: '协议总览', link: '/protocols/' },
            { text: 'VLESS 与 Reality', link: '/protocols/vless' },
            { text: 'Trojan 协议', link: '/protocols/trojan' },
            { text: 'Shadowsocks 协议', link: '/protocols/shadowsocks' },
            { text: 'Hysteria 2 协议', link: '/protocols/hysteria2' }
          ]
        }
      ],
      '/protocols/': [
        {
          text: '主流代理协议百科',
          items: [
            { text: '代理协议总览', link: '/protocols/' },
            { text: 'VLESS / Reality', link: '/protocols/vless' },
            { text: 'Trojan', link: '/protocols/trojan' },
            { text: 'Shadowsocks', link: '/protocols/shadowsocks' },
            { text: 'Hysteria 2', link: '/protocols/hysteria2' },
            { text: '返回节点与线路', link: '/nodes/' }
          ]
        }
      ],
      '/benchmarks/': [
        {
          text: '06. 测评与数据观察',
          items: [
            { text: '机场测评方法总览', link: '/benchmarks/' },
            { text: '机场测速指标解析', link: '/benchmarks/speed-tests' },
            { text: '2026-10-19 历史测速资料', link: '/benchmarks/historical-data' },
            { text: '晚高峰测试方法', link: '/benchmarks/evening-peak-method' },
            { text: '延迟与带宽关系', link: '/benchmarks/latency-bandwidth' },
            { text: '丢包率与抖动', link: '/benchmarks/packet-loss' },
            { text: 'AI 工具可用性评估', link: '/benchmarks/ai-availability' },
            { text: '流媒体解锁逻辑', link: '/benchmarks/streaming' },
            { text: '线路拓扑观察指南', link: '/benchmarks/topology' },
            { text: '测试证据与声明标准', link: '/benchmarks/methodology' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '07. 全平台客户端与教程',
          items: [
            { text: '代理客户端总览', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows' },
            { text: 'Android 客户端', link: '/clients/android' },
            { text: 'iPhone / iPad 客户端', link: '/clients/ios' },
            { text: 'macOS 客户端', link: '/clients/macos' },
            { text: 'Linux 客户端', link: '/clients/linux' },
            { text: 'OpenWrt 软路由', link: '/clients/openwrt' }
          ]
        },
        {
          text: '核心客户端与订阅配置',
          items: [
            { text: 'Clash Verge Rev', link: '/clients/clash-verge-rev' },
            { text: 'v2rayN', link: '/clients/v2rayn' },
            { text: 'Shadowrocket (小火箭)', link: '/clients/shadowrocket' },
            { text: 'FlClash', link: '/clients/flclash' },
            { text: 'Hiddify', link: '/clients/hiddify' },
            { text: 'Karing', link: '/clients/karing' },
            { text: 'sing-box (SFA/SFI/SFM)', link: '/clients/sing-box' },
            { text: '机场订阅导入教程', link: '/clients/subscription-guide' },
            { text: '客户端安装配置流程', link: '/clients/setup-guide' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '08. 故障排查与风险情报',
          items: [
            { text: '故障排查中心', link: '/troubleshooting/' },
            { text: '订阅失败与拉取报错', link: '/troubleshooting/subscription-failed' },
            { text: '节点超时与真连接失败', link: '/troubleshooting/node-timeout' },
            { text: '客户端无法连接', link: '/troubleshooting/cannot-connect' },
            { text: 'DNS 与 Fake-IP 问题', link: '/troubleshooting/dns-issues' },
            { text: '机场连接异常总查', link: '/troubleshooting/connection-error' },
            { text: '前往风险情报中心 →', link: '/risk/' }
          ]
        }
      ],
      '/risk/': [
        {
          text: '08. 风险情报与安全知识',
          items: [
            { text: '风险情报中心', link: '/risk/' },
            { text: '机场跑路风险识别', link: '/risk/exit-scam' },
            { text: '退款与售后规则真相', link: '/risk/refund-support' },
            { text: '免费节点安全风险', link: '/risk/free-node-risks' },
            { text: '隐私与加密边界', link: '/risk/privacy-security' },
            { text: '机场失效替代方案', link: '/risk/alternatives' },
            { text: '前往故障排查 →', link: '/troubleshooting/' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '09. 消费决策工具中心',
          items: [
            { text: '工具中心首页', link: '/tools/' },
            { text: '机场价格比较器', link: '/tools/price-compare' },
            { text: '套餐预算计算器', link: '/tools/budget-calculator' },
            { text: '流量使用计算器', link: '/tools/traffic-calculator' },
            { text: '33 家品牌筛选器', link: '/tools/brand-filter' },
            { text: '客户端兼容性查询', link: '/tools/client-compatibility' },
            { text: '节点地区选择指南', link: '/tools/region-guide' },
            { text: '品牌参数横向对比', link: '/tools/brand-compare' }
          ]
        }
      ],
      '/about/': [
        {
          text: '关于公益机场观察站',
          items: [
            { text: '网站定位与使命', link: '/about/' },
            { text: '免责与推广披露声明', link: '/about/disclaimer' },
            { text: '数据核实与编辑标准', link: '/about/editorial-policy' },
            { text: '联系方式 (@XXFF555333)', link: '/about/contact' },
            { text: 'HTML 网站地图', link: '/about/sitemap' }
          ]
        }
      ],
      '/articles/': [
        {
          text: '深度专题与长尾实战文章',
          items: [
            { text: '长尾文章总索引', link: '/articles/' },
            { text: '怎么测试是不是真 IEPL 专线', link: '/articles/how-to-verify-iepl' },
            { text: '月付重置周期与倍率防坑', link: '/articles/billing-reset-cycle' },
            { text: '订阅 Token 泄露 30 秒重置', link: '/articles/reset-subscription-token' },
            { text: '香港节点 AI 地区限制分流法', link: '/articles/hk-node-chatgpt-limit' },
            { text: '校园网代理丢包排查与选线', link: '/articles/campus-network-tuning' },
            { text: 'Clash YAML与Base64订阅区别', link: '/articles/yaml-vs-base64-sub' },
            { text: '5元与百元内便宜机场核算', link: '/articles/low-budget-usage-math' },
            { text: '真假公益机场六大照妖镜', link: '/articles/spot-fake-gongyi-nodes' },
            { text: '首购机场前7天逐日验收清单', link: '/articles/first-purchase-7day-check' },
            { text: '光速云全部7档套餐决策手册', link: '/articles/guangsuyun-plan-comparison' }
          ]
        }
      ]
    }
  }
})
