import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')
const progressPath = path.join(root, 'reports/secondary-upgrade-progress.json')
const countOutPath = path.join(root, 'reports/secondary-content-count.json')

const PILLAR_SLUGS = ['recommend', 'free', 'brands', 'pricing', 'nodes', 'clients', 'benchmarks', 'troubleshooting', 'risk', 'protocols']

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
      if (depth === 0) {
        return html.slice(startIdx, m.index + token.length)
      }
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

function loadPillarParagraphs() {
  const set = new Set()
  for (const slug of PILLAR_SLUGS) {
    const htmlPath = path.join(distDir, slug, 'index.html')
    if (!fs.existsSync(htmlPath)) continue
    const fullHtml = fs.readFileSync(htmlPath, 'utf8')
    const blocks = []
    let scanFrom = 0
    const re = /<div\b[^>]*\bdata-pillar-body\b[^>]*>/gi
    let mm
    while ((mm = re.exec(fullHtml)) !== null) {
      if (mm.index < scanFrom) continue
      const block = extractBalancedElement(fullHtml.slice(mm.index), /^<div\b[^>]*>/i)
      if (block) {
        blocks.push(block)
        scanFrom = mm.index + block.length
      }
    }
    const clean = stripNonProse(blocks.join('\n'))
    const paraRe = /<(p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi
    let pm
    while ((pm = paraRe.exec(clean)) !== null) {
      const text = pm[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
      if (countHan(text) >= 20) set.add(text)
    }
  }
  return set
}

function resolveDistPath(urlPath) {
  const trimmed = urlPath.replace(/^\/+/, '').replace(/\/+$/, '')
  const candidate1 = path.join(distDir, `${trimmed}.html`)
  if (fs.existsSync(candidate1)) return candidate1
  const candidate2 = path.join(distDir, trimmed, 'index.html')
  if (fs.existsSync(candidate2)) return candidate2
  return candidate1
}

function analyzeSecondary(topic, globalParaSet) {
  const htmlPath = resolveDistPath(topic.url)
  if (!fs.existsSync(htmlPath)) {
    return {
      url: topic.url,
      priority: topic.priority,
      exists: false,
      hasMarker: false,
      h2Count: 0,
      rawHan: 0,
      effectiveHan: 0,
      deficit: topic.targetMinHan,
      duplicateParas: 0,
      status: 'MISSING_HTML',
      passed: false,
      artifactPath: path.relative(root, htmlPath).replace(/\\/g, '/')
    }
  }

  const fullHtml = fs.readFileSync(htmlPath, 'utf8')
  const markerBlocks = []
  let scanFrom = 0
  const markerRe = /<div\b[^>]*\bdata-topic-content\b[^>]*>/gi
  let mm
  while ((mm = markerRe.exec(fullHtml)) !== null) {
    if (mm.index < scanFrom) continue
    const block = extractBalancedElement(fullHtml.slice(mm.index), /^<div\b[^>]*>/i)
    if (block) {
      markerBlocks.push(block)
      scanFrom = mm.index + block.length
    }
  }

  const hasMarker = markerBlocks.length > 0
  let containerHtml = ''
  if (hasMarker) {
    containerHtml = markerBlocks.join('\n')
  } else {
    const vpDoc = extractBalancedElement(fullHtml, /<div\b[^>]*class="[^"]*\bvp-doc\b[^"]*"[^>]*>/i)
    containerHtml = vpDoc || fullHtml
  }

  const h2Matches = containerHtml.match(/<h2\b[^>]*>/gi)
  const h2Count = h2Matches ? h2Matches.length : 0

  const clean = stripNonProse(containerHtml)
  const rawPlain = clean.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
  const rawHan = countHan(rawPlain)

  const paraRe = /<(p|li|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi
  const localSeen = new Set()
  let duplicateParas = 0
  let dedupText = []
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
  const deficit = Math.max(0, topic.targetMinHan - effectiveHan)
  const passed = hasMarker && deficit === 0 && duplicateParas === 0

  let status = 'NEED_MORE'
  if (!hasMarker) status = 'NO_MARKER'
  else if (duplicateParas > 0 && deficit === 0) status = 'DUP_WARN'
  else if (passed) status = 'PASS'

  return {
    url: topic.url,
    priority: topic.priority,
    exists: true,
    hasMarker,
    h2Count,
    rawHan,
    effectiveHan,
    deficit,
    duplicateParas,
    status,
    passed,
    artifactPath: path.relative(root, htmlPath).replace(/\\/g, '/')
  }
}

const progress = JSON.parse(fs.readFileSync(progressPath, 'utf8'))
const args = process.argv.slice(2)
const onlyMarked = args.includes('--upgraded')
const prioFlagIdx = args.indexOf('--priority')
const prioFilter = prioFlagIdx >= 0 ? args[prioFlagIdx + 1] : null
const slugArgs = args.filter((a) => !a.startsWith('--') && (prioFlagIdx < 0 || a !== args[prioFlagIdx + 1]))

const allTopics = Object.values(progress.topics || {})
let targets = allTopics
if (slugArgs.length > 0) {
  targets = allTopics.filter((t) =>
    slugArgs.some((a) => {
      const norm = '/' + a.replace(/^\/+|\/+$/g, '')
      return t.url === norm || t.id === a
    })
  )
} else if (prioFilter) {
  targets = allTopics.filter((t) => t.priority === prioFilter)
} else if (onlyMarked) {
  targets = allTopics.filter((t) => t.status === '已通过验收' || t.status === '待渲染验证' || t.status === '内容验收通过')
}

const globalParaSet = loadPillarParagraphs()
const results = targets.map((t) => analyzeSecondary(t, globalParaSet))

console.log('\n=== gongyijichang.biz 二级专题有效正文汉字数审计 (SSR HTML) ===\n')
console.log('优先级 | 专题URL                              | 标记 | H2数 | 有效汉字 | 差额   | 重复段 | 状态')
console.log('-------|--------------------------------------|------|------|----------|--------|--------|--------')
for (const r of results) {
  const u = r.url.padEnd(36)
  const m = (r.hasMarker ? 'YES' : 'NO ').padEnd(4)
  const h2 = String(r.h2Count).padStart(4)
  const han = String(r.effectiveHan).padStart(8)
  const def = String(r.deficit).padStart(6)
  const dup = String(r.duplicateParas).padStart(6)
  console.log(`${r.priority.padEnd(6)} | ${u} | ${m} | ${h2} | ${han} | ${def} | ${dup} | ${r.status}`)
}

const passedCount = results.filter((r) => r.passed).length
console.log(`\n通过万字门槛：${passedCount} / ${results.length}\n`)

fs.writeFileSync(
  countOutPath,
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

const hasFail = results.some((r) => !r.passed)
if (hasFail) {
  process.exitCode = 1
}
