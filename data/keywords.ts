import type { KeywordImpression } from './types'

export const initialKeywordImpressions: KeywordImpression[] = [
  { keyword: '机场VPN', impression: '14.5K', targetUrl: '/recommend/', cluster: '01.机场推荐', intent: '信息与概念对比' },
  { keyword: '机场节点', impression: '12.3K', targetUrl: '/nodes/', cluster: '05.节点与线路', intent: '百科知识与地区解析' },
  { keyword: 'VPN机场', impression: '7.9K', targetUrl: '/recommend/stable', cluster: '01.机场推荐', intent: '稳定性与专线对比' },
  { keyword: '机场订阅', impression: '7.3K', targetUrl: '/clients/subscription-guide', cluster: '07.客户端与教程', intent: '导入教程与客户端配置' },
  { keyword: '机场测评', impression: '6.9K', targetUrl: '/benchmarks/', cluster: '06.测评与数据', intent: '评测方法与数据观察' },
  { keyword: '好用的机场', impression: '3.9K', targetUrl: '/recommend/best', cluster: '01.机场推荐', intent: '可用性筛选与横向参考' },
  { keyword: '机场节点推荐', impression: '1.9K', targetUrl: '/nodes/recommend', cluster: '05.节点与线路', intent: '按场景挑选地区节点' },
  { keyword: '机场推荐', impression: '1.6K', targetUrl: '/recommend/', cluster: '01.机场推荐', intent: '综合选型枢纽' },
  { keyword: '公益机场', impression: '1.1K', targetUrl: '/free/what-is-gongyi', cluster: '02.公益与免费', intent: '公益性质澄清与避坑' },
  { keyword: '免费机场', impression: '362', targetUrl: '/free/free-airports', cluster: '02.公益与免费', intent: '免费机制拆解与替代方案' }
]
