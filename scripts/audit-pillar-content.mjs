import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')

export const PILLAR_PAGES = [
  { slug: 'recommend', priority: 'S', title: '机场推荐与机场VPN综合选型指南', url: '/recommend/', threshold: 10000 },
  { slug: 'free', priority: 'S', title: '公益机场指南与免费资源百科', url: '/free/', threshold: 10000 },
  { slug: 'brands', priority: 'S', title: '33家机场品牌资料数据库与评估体系', url: '/brands/', threshold: 10000 },
  { slug: 'pricing', priority: 'S', title: '机场价格体系、计费周期与单位成本核算', url: '/pricing/', threshold: 10000 },
  { slug: 'nodes', priority: 'A', title: '机场节点知识百科与地区专线架构', url: '/nodes/', threshold: 10000 },
  { slug: 'clients', priority: 'A', title: '全平台第三方代理客户端与订阅指南', url: '/clients/', threshold: 10000 },
  { slug: 'benchmarks', priority: 'A', title: '机场测评方法论、历史数据与证据标准', url: '/benchmarks/', threshold: 10000 },
  { slug: 'troubleshooting', priority: 'B', title: '机场连接故障分层诊断中心', url: '/troubleshooting/', threshold: 10000 },
  { slug: 'risk', priority: 'B', title: '机场风险情报与安全消费指南', url: '/risk/', threshold: 10000 },
  { slug: 'protocols', priority: 'B', title: '主流代理协议深度百科 (VLESS/Trojan/SS/Hy2)', url: '/protocols/', threshold: 10000 }
]

export const EXEMPT_PAGES = [
  { url: '/tools/', reason: '纯交互工具集合枢纽页（§07.1 允许按真实用途建设）' },
  { url: '/about/', reason: '网站独立声明与机构说明页（§07.1 法律政策功能页豁免）' },
  { url: '/reviews/', reason: '单品牌深评聚合索引页（深度正文由各独立评测子页承担）' }
]

function extractBalancedElement(html, markerRegex) {
  const match = markerRegex.exec(html)
  if (!match) return null
  const startIdx = match.index
  const tagNameMatch = html.slice(startIdx).match(/^<([a-z0-9]+)/i)
  const tagName = tagNameMatch ? tagNameMatch[1].toLowerCase() : 'div'
  const openTagRe = new RegExp(`<${tagName}\\b[^>]*>`, 'gi')
  const closeTagRe = new RegExp(`</${tagName}>`, 'gi')

  let depth = 0
  let pos = startIdx
  const tagScanRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi')
  tagScanRe.lastIndex = startIdx
  let m
  while ((m = tagScanRe.exec(html)) !== null) {
    const token = m[0]
    if (token.startsWith('</')) {
      depth--
      if (depth === 0) {
        return html.slice(startIdx, m.index + token.length)
      }
    } else if (!token.endsWith('/>')) {
      depth++
    }
    pos = m.index + token.length
  }
  return html.slice(startIdx)
}

function stripBalancedTagByClass(html, className) {
  let out = html
  const re = new RegExp(`<div\\b[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, 'i')
  let guard = 0
  while (guard++ < 50) {
    const m = re.exec(out)
    if (!m) break
    const sub = extractBalancedElement(out.slice(m.index), /^<div\b[^>]*>/i)
    if (!sub) break
    out = out.slice(0, m.index) + out.slice(m.index + sub.length)
  }
  return out
}

function stripNonProse(html) {
  let clean = html
  clean = clean.replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
  clean = clean.replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
  clean = clean.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
  clean = clean.replace(/<table\b[\s\S]*?<\/table>/gi, ' ')
  clean = clean.replace(/<pre\b[\s\S]*?<\/pre>/gi, ' ')
  clean = clean.replace(/<code\b[\s\S]*?<\/code>/gi, ' ')
  clean = clean.replace(/<button\b[\s\S]*?<\/button>/gi, ' ')
  clean = clean.replace(/<h[1-6]\b[\s\S]*?<\/h[1-6]>/gi, ' ')

  for (const cls of [
    'gy-cta-box',
    'gy-observatory',
    'gy-tool-card',
    'gy-dir-wrap',
    'gy-doc-footer-notice',
    'gy-meta-strip',
    'gy-breadcrumbs',
    'gy-search-wrap',
    'table-of-contents'
  ]) {
    clean = stripBalancedTagByClass(clean, cls)
  }

  return clean
}

function countHan(text) {
  const m = text.match(/\p{Script=Han}/gu)
  return m ? m.length : 0
}

function analyzePage(pillar, globalParagraphSet) {
  const htmlPath = path.join(distDir, pillar.slug, 'index.html')
  if (!fs.existsSync(htmlPath)) {
    return { ...pillar, exists: false, hasMarker: false, hanCount: 0, h2Count: 0, duplicateParas: 0, passed: false }
  }
  const fullHtml = fs.readFileSync(htmlPath, 'utf8')
  const markerBlocks = []
  let scanFrom = 0
  const markerScanRe = /<div\b[^>]*\bdata-pillar-body\b[^>]*>/gi
  let mm
  while ((mm = markerScanRe.exec(fullHtml)) !== null) {
    if (mm.index < scanFrom) continue
    const block = extractBalancedElement(fullHtml.slice(mm.index), /^<div\b[^>]*>/i)
    if (block) {
      markerBlocks.push(block)
      scanFrom = mm.index + block.length
    }
  }
  const hasMarker = markerBlocks.length > 0
  const targetHtml = hasMarker
    ? markerBlocks.join('\n')
    : extractBalancedElement(fullHtml, /<div\b[^>]*class="[^"]*\bvp-doc\b[^"]*"[^>]*>/i) || ''

  const h2Matches = targetHtml.match(/<h2\b[\s\S]*?<\/h2>/gi) || []
  const cleanedHtml = stripNonProse(targetHtml)

  // Extract paragraph/list blocks to detect exact duplicate prose across/within pillars
  const blockMatches = [...cleanedHtml.matchAll(/<(p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
  const localSeen = new Set()
  let duplicateParas = 0
  let effectiveHan = 0

  if (blockMatches.length > 0) {
    for (const bm of blockMatches) {
      const plain = bm[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim()
      const h = countHan(plain)
      if (h >= 15) {
        if (localSeen.has(plain) || globalParagraphSet.has(plain)) {
          duplicateParas++
          continue
        }
        localSeen.add(plain)
        globalParagraphSet.add(plain)
      }
      effectiveHan += h
    }
  } else {
    const plain = cleanedHtml.replace(/<[^>]+>/g, ' ')
    effectiveHan = countHan(plain)
  }

  const passed = hasMarker && effectiveHan >= pillar.threshold && duplicateParas === 0
  return {
    ...pillar,
    exists: true,
    hasMarker,
    hanCount: effectiveHan,
    deficit: Math.max(0, pillar.threshold - effectiveHan),
    h2Count: h2Matches.length,
    duplicateParas,
    passed
  }
}

const args = process.argv.slice(2)
const filterSlug = args.find((a) => !a.startsWith('-'))
const asJson = args.includes('--json')

const globalSeen = new Set()
const targets = filterSlug ? PILLAR_PAGES.filter((p) => p.slug === filterSlug) : PILLAR_PAGES

if (targets.length === 0) {
  console.error(`Unknown pillar slug: ${filterSlug}`)
  process.exit(1)
}

const results = targets.map((p) => analyzePage(p, globalSeen))

if (asJson) {
  console.log(JSON.stringify(results, null, 2))
} else {
  console.log('\n=== gongyijichang.biz 一级专题有效正文汉字数审计 (SSR HTML) ===\n')
  console.log('优先级 | 专题URL           | 标记 | H2数 | 有效汉字 | 差额   | 重复段 | 状态')
  console.log('-------|-------------------|------|------|----------|--------|--------|--------')
  for (const r of results) {
    const status = r.passed ? 'PASS' : r.hasMarker ? 'NEED_MORE' : 'BASELINE'
    console.log(
      `${r.priority.padEnd(6)} | ${r.url.padEnd(17)} | ${(r.hasMarker ? 'YES ' : 'NO  ')} | ${String(r.h2Count).padStart(4)} | ${String(r.hanCount).padStart(8)} | ${String(r.deficit).padStart(6)} | ${String(r.duplicateParas).padStart(6)} | ${status}`
    )
  }
  const passCount = results.filter((r) => r.passed).length
  console.log(`\n通过万字门槛：${passCount} / ${results.length}\n`)
}

if (filterSlug && !results[0].passed) {
  process.exit(2)
}
