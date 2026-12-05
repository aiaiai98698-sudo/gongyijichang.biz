import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')
const progressPath = path.join(root, 'reports/third-level-upgrade-progress.json')
const auditJsonOut = path.join(root, 'reports/third-level-content-audit.json')
const csvOut = path.join(root, 'reports/third-level-content-length.csv')

const PILLAR_SLUGS = ['recommend', 'free', 'brands', 'pricing', 'nodes', 'clients', 'benchmarks', 'troubleshooting', 'risk', 'protocols']
const PRIORITY_S_L2_URLS = [
  '/recommend/best',
  '/recommend/stable',
  '/recommend/beginners',
  '/free/what-is-gongyi',
  '/free/free-airports',
  '/pricing/monthly',
  '/pricing/cheap',
  '/nodes/recommend',
  '/clients/subscription-guide'
]

function extractBalancedElement(html, markerRegex) {
  const match = markerRegex.exec(html)
  if (!match) return null
  const startIdx = match.index
  const tagNameMatch = html.slice(startIdx).match(/^<([a-z0-9]+)/i)
  const tagName = tagNameMatch ? tagNameMatch[1].toLowerCase() : 'div'
  let depth = 0
  const tagScanRe = new RegExp(`<\\/?${tagName}\\b[^>]*>`, 'gi')
  tagScanRe.lastIndex = startIdx
  let m
  while ((m = tagScanRe.exec(html)) !== null) {
    const token = m[0]
    if (token.startsWith('</')) {
      depth--
      if (depth === 0) return html.slice(startIdx, m.index + token.length)
    } else if (!token.endsWith('/>')) {
      depth++
    }
  }
  return html.slice(startIdx)
}

function stripBalancedTagByClass(html, className) {
  let out = html
  const re = new RegExp(`<div\\b[^>]*class="[^"]*\\b${className}\\b[^"]*"[^>]*>`, 'i')
  let guard = 0
  while (guard++ < 60) {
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
    'gy-doc-header',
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

function resolveDistPath(urlPath) {
  const trimmed = urlPath.replace(/^\/+/, '').replace(/\/+$/, '')
  const candidate1 = path.join(distDir, `${trimmed}.html`)
  if (fs.existsSync(candidate1)) return candidate1
  const candidate2 = path.join(distDir, trimmed, 'index.html')
  if (fs.existsSync(candidate2)) return candidate2
  return candidate1
}

function collectMarkerBlocks(fullHtml, attrRegex) {
  const blocks = []
  let scanFrom = 0
  let mm
  while ((mm = attrRegex.exec(fullHtml)) !== null) {
    if (mm.index < scanFrom) continue
    const block = extractBalancedElement(fullHtml.slice(mm.index), /^<div\b[^>]*>/i)
    if (block) {
      blocks.push(block)
      scanFrom = mm.index + block.length
    }
  }
  return blocks
}

function loadUpstreamParagraphs() {
  const set = new Set()
  const sources = [
    ...PILLAR_SLUGS.map((s) => ({ htmlPath: path.join(distDir, s, 'index.html'), re: /<div\b[^>]*\bdata-pillar-body\b[^>]*>/gi })),
    ...PRIORITY_S_L2_URLS.map((u) => ({ htmlPath: resolveDistPath(u), re: /<div\b[^>]*\bdata-topic-content\b[^>]*>/gi }))
  ]
  for (const src of sources) {
    if (!fs.existsSync(src.htmlPath)) continue
    const fullHtml = fs.readFileSync(src.htmlPath, 'utf8')
    const blocks = collectMarkerBlocks(fullHtml, src.re)
    if (blocks.length === 0) continue
    const clean = stripNonProse(blocks.join('\n'))
    const paraRe = /<(p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi
    let pm
    while ((pm = paraRe.exec(clean)) !== null) {
      const text = pm[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      if (countHan(text) >= 20) set.add(text)
    }
  }
  return set
}

function analyzeItem(item, globalParaSet) {
  const htmlPath = resolveDistPath(item.url)
  if (!fs.existsSync(htmlPath)) {
    return {
      articleId: item.articleId,
      contentType: item.contentType,
      url: item.url,
      priority: item.priority,
      exists: false,
      hasMarker: false,
      h2Count: 0,
      rawHan: 0,
      effectiveHan: 0,
      minHanChars: item.minHanChars,
      deficit: item.minHanChars,
      duplicateParas: 0,
      status: 'MISSING_HTML',
      passed: false,
      artifactPath: path.relative(root, htmlPath).replace(/\\/g, '/')
    }
  }

  const fullHtml = fs.readFileSync(htmlPath, 'utf8')
  let markerBlocks = collectMarkerBlocks(fullHtml, /<div\b[^>]*\bdata-content-body\b[^>]*>/gi)
  if (markerBlocks.length === 0) {
    markerBlocks = collectMarkerBlocks(fullHtml, /<div\b[^>]*\bdata-topic-content\b[^>]*>/gi)
  }

  const hasMarker = markerBlocks.length > 0
  let containerHtml = hasMarker
    ? markerBlocks.join('\n')
    : (extractBalancedElement(fullHtml, /<div\b[^>]*class="[^"]*\bvp-doc\b[^"]*"[^>]*>/i) || fullHtml)

  const h2Matches = containerHtml.match(/<h2\b[^>]*>/gi)
  const h2Count = h2Matches ? h2Matches.length : 0

  const clean = stripNonProse(containerHtml)
  const rawPlain = clean.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const rawHan = countHan(rawPlain)

  const paraRe = /<(p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi
  const localSeen = new Set()
  let duplicateParas = 0
  const dedupText = []
  let pm
  let matchedAny = false

  while ((pm = paraRe.exec(clean)) !== null) {
    matchedAny = true
    const text = pm[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    if (!text) continue
    const hLen = countHan(text)
    if (hLen >= 20) {
      if (localSeen.has(text) || globalParaSet.has(text)) {
        duplicateParas++
        continue
      }
      localSeen.add(text)
      globalParaSet.add(text)
    }
    dedupText.push(text)
  }

  const effectivePlain = matchedAny ? dedupText.join(' ') : rawPlain
  const effectiveHan = countHan(effectivePlain)
  const deficit = Math.max(0, item.minHanChars - effectiveHan)
  const passed = hasMarker && deficit === 0 && duplicateParas === 0

  let status = 'NEED_MORE'
  if (!hasMarker) status = 'NO_MARKER'
  else if (duplicateParas > 0 && deficit === 0) status = 'DUP_WARN'
  else if (passed) status = 'PASS'

  return {
    articleId: item.articleId,
    contentType: item.contentType,
    url: item.url,
    priority: item.priority,
    exists: true,
    hasMarker,
    h2Count,
    rawHan,
    effectiveHan,
    minHanChars: item.minHanChars,
    deficit,
    duplicateParas,
    status,
    passed,
    artifactPath: path.relative(root, htmlPath).replace(/\\/g, '/')
  }
}

const progress = JSON.parse(fs.readFileSync(progressPath, 'utf8'))
const args = process.argv.slice(2)
const batchIdx = args.indexOf('--batch')
const batchFilter = batchIdx >= 0 ? args[batchIdx + 1] : null
const prioIdx = args.indexOf('--priority')
const prioFilter = prioIdx >= 0 ? args[prioIdx + 1] : null
const idArgs = args.filter((a) => !a.startsWith('--') && (batchIdx < 0 || a !== args[batchIdx + 1]) && (prioIdx < 0 || a !== args[prioIdx + 1]))

const allItems = Object.values(progress.items || {}).filter((i) => i.depthApplicable)
let targets = allItems
if (idArgs.length > 0) {
  targets = allItems.filter((i) =>
    idArgs.some((a) => {
      const norm = '/' + a.replace(/^\/+|\/+$/g, '')
      return i.url === norm || i.articleId === a
    })
  )
} else if (batchFilter) {
  targets = allItems.filter((i) => i.batch === batchFilter)
} else if (prioFilter) {
  targets = allItems.filter((i) => i.priority === prioFilter)
}

const globalParaSet = loadUpstreamParagraphs()
const results = targets.map((t) => analyzeItem(t, globalParaSet))

console.log('\n=== gongyijichang.biz 三级正文/品牌评测/比较对比审计 (SSR HTML) ===\n')
console.log('优先级 | 类型       | URL                                   | 标记 | H2数 | 有效汉字 | 差额   | 重复 | 状态')
console.log('-------|------------|---------------------------------------|------|------|----------|--------|------|--------')
for (const r of results) {
  console.log(
    `${r.priority.padEnd(6)} | ${r.contentType.padEnd(10)} | ${r.url.padEnd(37)} | ${(r.hasMarker ? 'YES' : 'NO ').padEnd(4)} | ${String(r.h2Count).padStart(4)} | ${String(r.effectiveHan).padStart(8)} | ${String(r.deficit).padStart(6)} | ${String(r.duplicateParas).padStart(4)} | ${r.status}`
  )
}

const passedCount = results.filter((r) => r.passed).length
console.log(`\n通过万字门槛：${passedCount} / ${results.length}\n`)

fs.writeFileSync(
  auditJsonOut,
  JSON.stringify(
    {
      auditedAt: new Date().toISOString(),
      thresholdHan: 10000,
      checkedCount: results.length,
      passedCount,
      results
    },
    null,
    2
  ) + '\n',
  'utf8'
)

const csvRows = ['article_id,content_type,priority,url,min_han,raw_han,effective_han,deficit,h2_count,duplicates,status,artifact_path']
for (const r of results) {
  csvRows.push([
    r.articleId,
    r.contentType,
    r.priority,
    r.url,
    r.minHanChars,
    r.rawHan,
    r.effectiveHan,
    r.deficit,
    r.h2Count,
    r.duplicateParas,
    r.status,
    `"${r.artifactPath}"`
  ].join(','))
}
fs.writeFileSync(csvOut, csvRows.join('\n') + '\n', 'utf8')

if (results.some((r) => !r.passed)) {
  process.exitCode = 1
}
