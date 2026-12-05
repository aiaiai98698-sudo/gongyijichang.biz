import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')
const docsDir = path.join(root, 'docs')
const args = process.argv.slice(2)
const saveBaseline = args.includes('--save-baseline')
const strictMode = args.includes('--strict')

const PILLAR_SLUGS = new Set([
  'recommend', 'free', 'brands', 'pricing', 'nodes',
  'clients', 'benchmarks', 'troubleshooting', 'risk', 'protocols'
])

const AFFILIATE_HOSTS = ['gsyvipaff.com', 'twilightaff.com', 'flycataff.com', 'breezenetaff.com']

function readJsonSafe(p) {
  if (!fs.existsSync(p)) return null
  return JSON.parse(fs.readFileSync(p, 'utf8'))
}

function walkFiles(dir, ext, list = []) {
  if (!fs.existsSync(dir)) return list
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (['assets', 'pagefind', '.vitepress', 'project-audit', 'seo'].includes(entry.name)) continue
      walkFiles(full, ext, list)
    } else if (entry.name.endsWith(ext)) {
      list.push(full)
    }
  }
  return list
}

const SECTION_DIRS = new Set([
  'recommend', 'free', 'brands', 'pricing', 'nodes', 'clients',
  'benchmarks', 'troubleshooting', 'risk', 'protocols', 'tools', 'reviews', 'about', 'articles'
])

function htmlRelToCanonical(rel) {
  let p = '/' + rel.replace(/\\/g, '/')
  p = p.replace(/(^|\/)index\.html$/, '$1')
  p = p.replace(/\.html$/, '')
  return p || '/'
}

function mdRelToCanonical(rel) {
  let p = '/' + rel.replace(/\\/g, '/')
  p = p.replace(/(^|\/)index\.md$/, '$1')
  p = p.replace(/\.md$/, '')
  return p || '/'
}

function normalizeTargetPath(rawPath) {
  if (!rawPath) return '/'
  let p = rawPath.split('#')[0].split('?')[0]
  try { p = decodeURIComponent(p) } catch {}
  p = p.replace(/(^|\/)index\.html$/, '$1')
  p = p.replace(/\.html$/, '')
  if (!p) return '/'
  const trimmed = p.replace(/^\/|\/$/g, '')
  if (SECTION_DIRS.has(trimmed)) return `/${trimmed}/`
  return p
}

function decodeHtmlEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
}

function stripTags(s) {
  return decodeHtmlEntities(s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim())
}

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
  while (guard++ < 80) {
    const m = re.exec(out)
    if (!m) break
    const sub = extractBalancedElement(out.slice(m.index), /^<div\b[^>]*>/i)
    if (!sub) break
    out = out.slice(0, m.index) + out.slice(m.index + sub.length)
  }
  return out
}

function countHan(str) {
  return (str.match(/\p{Script=Han}/gu) || []).length
}

function extractProseStats(html) {
  const markerBlocks = []
  let scanFrom = 0
  const markerScanRe = /<div\b[^>]*\bdata-(pillar-body|topic-content|content-body)\b[^>]*>/gi
  let mm
  while ((mm = markerScanRe.exec(html)) !== null) {
    if (mm.index < scanFrom) continue
    const block = extractBalancedElement(html.slice(mm.index), /^<div\b[^>]*>/i)
    if (block) {
      markerBlocks.push(block)
      scanFrom = mm.index + block.length
    }
  }
  let container = markerBlocks.length > 0 ? markerBlocks.join('\n') : null
  let rootType = markerBlocks.length > 0 ? 'marked' : 'missing'
  if (!container) {
    container = extractBalancedElement(html, /<div\b[^>]*class="[^"]*\bvp-doc\b[^"]*"[^>]*>/i)
    rootType = container ? 'vp-doc' : 'missing'
  }
  if (!container) {
    return { rootType: 'missing', h2Count: 0, effectiveHan: 0, rawHan: 0, text: '', grams: new Set() }
  }

  const h2Count = (container.match(/<h2\b/gi) || []).length
  let clean = container
  clean = clean.replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
  clean = clean.replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
  clean = clean.replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
  clean = clean.replace(/<table\b[\s\S]*?<\/table>/gi, ' ')
  clean = clean.replace(/<pre\b[\s\S]*?<\/pre>/gi, ' ')
  clean = clean.replace(/<code\b[\s\S]*?<\/code>/gi, ' ')
  clean = clean.replace(/<button\b[\s\S]*?<\/button>/gi, ' ')
  clean = clean.replace(/<h[1-6]\b[\s\S]*?<\/h[1-6]>/gi, ' ')

  for (const cls of [
    'gy-related-hub', 'gy-doc-footer-notice', 'gy-doc-header', 'gy-breadcrumbs',
    'gy-card', 'gy-cta-box', 'gy-brand-meta', 'gy-tool-card', 'gy-hero'
  ]) {
    clean = stripBalancedTagByClass(clean, cls)
  }

  const plainText = stripTags(clean)
  const rawHan = countHan(plainText)
  const hanOnly = (plainText.match(/\p{Script=Han}/gu) || []).join('')
  const grams = new Set()
  for (let i = 0; i <= hanOnly.length - 4; i += 4) {
    grams.add(hanOnly.slice(i, i + 4))
  }
  return { rootType, h2Count, effectiveHan: rawHan, rawHan, text: plainText, grams }
}

function getRegions(html) {
  const markers = [
    { name: 'nav', re: /<header\b[^>]*class="[^"]*\bVPNav\b[^"]*"/i },
    { name: 'nav-mobile', re: /<div\b[^>]*class="[^"]*\bVPNavScreen\b[^"]*"/i },
    { name: 'sidebar', re: /<aside\b[^>]*class="[^"]*\bVPSidebar\b[^"]*"/i },
    { name: 'breadcrumb', re: /<nav\b[^>]*class="[^"]*\bgy-breadcrumbs\b[^"]*"/i },
    { name: 'related', re: /<section\b[^>]*class="[^"]*\bgy-related-hub\b[^"]*"|<div\b[^>]*data-related-links\b/i },
    { name: 'footer-notice', re: /<div\b[^>]*class="[^"]*\bgy-doc-footer-notice\b[^"]*"/i },
    { name: 'doc-footer', re: /<footer\b[^>]*class="[^"]*\bVPDocFooter\b[^"]*"/i },
    { name: 'footer', re: /<footer\b[^>]*class="[^"]*\bVPFooter\b[^"]*"/i },
    { name: 'content', re: /<div\b[^>]*class="[^"]*\bvp-doc\b[^"]*"|<div\b[^>]*class="[^"]*\bVPPage\b[^"]*"/i }
  ]

  const ranges = []
  for (const m of markers) {
    const found = extractBalancedElement(html, m.re)
    if (found) {
      const idx = html.indexOf(found)
      if (idx !== -1) ranges.push({ name: m.name, start: idx, end: idx + found.length })
    }
  }
  ranges.sort((a, b) => (a.end - a.start) - (b.end - b.start))
  return ranges
}

function classifyPlacement(index, ranges) {
  for (const r of ranges) {
    if (index >= r.start && index <= r.end) {
      if (r.name === 'nav-mobile') return 'nav'
      return r.name
    }
  }
  return 'layout'
}

function parseFrontmatterKeywords() {
  const map = new Map()
  const mdFiles = walkFiles(docsDir, '.md')
  for (const f of mdFiles) {
    const rel = path.relative(docsDir, f).replace(/\\/g, '/')
    if (rel === '404.md') continue
    const canon = mdRelToCanonical(rel)
    const raw = fs.readFileSync(f, 'utf8')
    let keywords = ''
    let primaryKeyword = ''
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    if (fmMatch) {
      const kwMatch = fmMatch[1].match(/^keywords:\s*(.+)$/m)
      if (kwMatch) keywords = kwMatch[1].replace(/^["']|["']$/g, '').trim()
      const pkMatch = fmMatch[1].match(/^primaryKeyword:\s*(.+)$/m)
      if (pkMatch) primaryKeyword = pkMatch[1].replace(/^["']|["']$/g, '').trim()
    }
    map.set(canon, { sourcePath: 'docs/' + rel, keywords, primaryKeyword })
  }
  return map
}

function loadDepthPolicies() {
  const policyMap = new Map()
  const p1 = readJsonSafe(path.join(root, 'reports/pillar-upgrade-progress.json'))
  if (p1?.pillars) {
    for (const [k, v] of Object.entries(p1.pillars)) {
      const url = normalizeTargetPath(v.url || `/${k}`)
      if (v.depthApplicable === false) {
        policyMap.set(url, { policy: 'exempt', minHan: 0, reason: v.exceptionReason || 'L1 exempt' })
      } else {
        policyMap.set(url, { policy: 'V5-L1-Pillar', minHan: v.minHanChars || 10000, reason: '' })
      }
    }
  }
  const p2 = readJsonSafe(path.join(root, 'reports/secondary-upgrade-progress.json'))
  if (p2?.topics) {
    for (const [, v] of Object.entries(p2.topics)) {
      const url = normalizeTargetPath(v.url)
      if (v.depthApplicable === false) {
        policyMap.set(url, { policy: 'exempt', minHan: 0, reason: v.exceptionReason || 'L2 exempt' })
      } else if (v.priority === 'S' || v.status === 'accepted') {
        policyMap.set(url, { policy: 'V5-L2-PriorityS', minHan: v.minHanChars || 10000, reason: '' })
      } else {
        policyMap.set(url, { policy: 'V5-L2-BacklogDebt', minHan: v.minHanChars || 10000, reason: `Priority ${v.priority} L2 backlog` })
      }
    }
  }
  const p3 = readJsonSafe(path.join(root, 'reports/third-level-upgrade-progress.json'))
  if (p3?.items) {
    for (const [, v] of Object.entries(p3.items)) {
      const url = normalizeTargetPath(v.url)
      policyMap.set(url, { policy: `V5-L3-${v.contentType}`, minHan: v.minHanChars || 10000, reason: '' })
    }
  }
  return policyMap
}

function determinePageType(canon) {
  if (canon === '/') return 'Home'
  const seg = canon.split('/').filter(Boolean)
  if (seg.length === 1) {
    if (PILLAR_SLUGS.has(seg[0])) return 'PillarPage'
    if (seg[0] === 'tools' || seg[0] === 'reviews' || seg[0] === 'about' || seg[0] === 'articles') return 'SectionIndex'
  }
  if (seg[0] === 'tools') return 'Tool'
  if (seg[0] === 'about') return 'InfoPage'
  if (seg[0] === 'reviews') return 'BrandReview'
  if (seg[0] === 'articles') return 'LongTailArticle'
  if (canon === '/brands/guangsuyun-vs-competitors') return 'Comparison'
  if (seg[0] === 'brands' && seg[1]?.startsWith('guangsuyun-')) return 'BrandDeepDive'
  if (seg[0] === 'brands') return 'BrandProfile'
  return 'TopicHub'
}

function hanBigrams(str) {
  const chars = (str.match(/\p{Script=Han}/gu) || []).join('')
  const s = new Set()
  for (let i = 0; i < chars.length - 1; i++) s.add(chars.slice(i, i + 2))
  return s
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0
  let inter = 0
  for (const x of a) if (b.has(x)) inter++
  return inter / (a.size + b.size - inter)
}

function csvEscape(v) {
  const s = v === null || v === undefined ? '' : String(v)
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

// 1. Collect HTML pages
const htmlFiles = walkFiles(distDir, '.html').filter((f) => path.basename(f) !== '404.html')
const mdMeta = parseFrontmatterKeywords()
const depthPolicies = loadDepthPolicies()
const pages = new Map()

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/')
  const canonPath = htmlRelToCanonical(rel)
  const html = fs.readFileSync(file, 'utf8')
  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i)
  const descM = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  const h1M = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)
  const canonM = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)

  const idSet = new Set()
  for (const m of html.matchAll(/\bid="([^"]+)"/g)) idSet.add(m[1])

  const meta = mdMeta.get(canonPath) || { sourcePath: `unknown:${rel}`, keywords: '', primaryKeyword: '' }
  const prose = extractProseStats(html)
  const pageType = determinePageType(canonPath)

  let policy = depthPolicies.get(canonPath)
  if (!policy) {
    if (['Home', 'SectionIndex', 'Tool', 'InfoPage', 'BrandProfile', 'BrandDeepDive'].includes(pageType)) {
      policy = { policy: 'exempt', minHan: 0, reason: `${pageType} exempted archive/tool/index` }
    } else {
      policy = { policy: 'V5-L2-BacklogDebt', minHan: 10000, reason: 'Unassigned subpage' }
    }
  }

  const seg = canonPath.split('/').filter(Boolean)
  const parentPillarId = seg.length >= 1 && canonPath !== '/' ? `/${seg[0]}/` : '/'

  pages.set(canonPath, {
    pageId: canonPath === '/' ? 'home' : canonPath.slice(1).replace(/\//g, '--'),
    sourcePath: meta.sourcePath,
    actualUrl: canonPath,
    canonicalUrl: canonM ? canonM[1] : '',
    pageType,
    title: titleM ? stripTags(titleM[1]).replace(/｜公益机场 gongyijichang\.biz$/, '') : '',
    h1: h1M ? stripTags(h1M[1]) : '',
    primaryKeyword: meta.primaryKeyword || (meta.keywords ? meta.keywords.split(/[,，]/)[0].trim() : ''),
    parentPillarId,
    ids: idSet,
    html,
    prose,
    policy,
    inboundFull: new Set(),
    inboundContent: new Set(),
    outboundFull: new Set(),
    outboundContent: new Set(),
    bfsDepthFull: null,
    bfsDepthContent: null
  })
}

// 2. Build edges
const edges = []
const brokenLinks = []
const brokenFragments = []
const nonCanonicalLinks = []
const affiliateIssues = []
let externalCount = 0
let internalOccurrenceCount = 0
let contentInternalOccurrenceCount = 0

for (const [sourceUrl, page] of pages.entries()) {
  const ranges = getRegions(page.html)
  const anchorRe = /<a\b([^>]*)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/gi
  let m
  while ((m = anchorRe.exec(page.html)) !== null) {
    const attrs = `${m[1]} ${m[3]}`
    const rawHref = decodeHtmlEntities(m[2])
    const anchorText = stripTags(m[4])
    const placement = classifyPlacement(m.index, ranges)

    if (
      rawHref.startsWith('mailto:') ||
      rawHref.startsWith('tel:') ||
      rawHref.startsWith('javascript:') ||
      rawHref.startsWith('/assets/') ||
      rawHref.startsWith('/pagefind/')
    ) {
      continue
    }

    if (/^https?:\/\//i.test(rawHref) && !rawHref.startsWith('https://gongyijichang.biz')) {
      externalCount++
      const isAff = AFFILIATE_HOSTS.some((h) => rawHref.includes(h))
      let status = 'ok'
      if (isAff) {
        const hasBlank = /target="_blank"/i.test(attrs)
        const relM = attrs.match(/rel="([^"]*)"/i)
        const rel = relM ? relM[1].toLowerCase() : ''
        if (!hasBlank || !rel.includes('nofollow') || !rel.includes('sponsored') || !rel.includes('noopener')) {
          status = 'affiliate-attr-issue'
          affiliateIssues.push({ sourceUrl, rawHref, attrs: rel })
        }
      }
      edges.push({
        sourcePageId: page.pageId,
        sourceUrl,
        targetPageId: 'external',
        rawHref,
        resolvedUrl: rawHref,
        fragment: '',
        anchorText: anchorText.slice(0, 80),
        linkType: isAff ? 'affiliate' : 'external',
        placement,
        status
      })
      continue
    }

    // Internal link
    let hrefWithoutHost = rawHref.replace(/^https:\/\/gongyijichang\.biz/i, '') || '/'
    if (hrefWithoutHost.startsWith('#')) {
      const frag = hrefWithoutHost.slice(1)
      let decodedFrag = frag
      try { decodedFrag = decodeURIComponent(frag) } catch {}
      const fragOk = !frag || page.ids.has(frag) || page.ids.has(decodedFrag)
      if (!fragOk) {
        brokenFragments.push({ sourceUrl, targetUrl: sourceUrl, rawHref, fragment: decodedFrag, placement, anchorText })
      }
      edges.push({
        sourcePageId: page.pageId,
        sourceUrl,
        targetPageId: page.pageId,
        rawHref,
        resolvedUrl: sourceUrl,
        fragment: decodedFrag,
        anchorText: anchorText.slice(0, 80),
        linkType: 'anchor',
        placement,
        status: fragOk ? 'ok' : 'broken-fragment'
      })
      continue
    }

    const [pathPart, fragPart = ''] = hrefWithoutHost.split('#')
    const cleanPathPart = pathPart.split('?')[0]
    let resolvedUrl = normalizeTargetPath(cleanPathPart)
    const targetPage = pages.get(resolvedUrl)

    let status = 'ok'
    if (!targetPage) {
      status = 'broken'
      brokenLinks.push({ sourceUrl, rawHref, resolvedUrl, placement, anchorText })
    } else {
      if (fragPart) {
        let decodedFrag = fragPart
        try { decodedFrag = decodeURIComponent(fragPart) } catch {}
        if (!targetPage.ids.has(fragPart) && !targetPage.ids.has(decodedFrag)) {
          status = 'broken-fragment'
          brokenFragments.push({ sourceUrl, targetUrl: resolvedUrl, rawHref, fragment: decodedFrag, placement, anchorText })
        }
      }
      if (status === 'ok' && cleanPathPart !== resolvedUrl && !(cleanPathPart === '' && resolvedUrl === '/')) {
        status = 'non-canonical'
        nonCanonicalLinks.push({ sourceUrl, rawHref, resolvedUrl, placement, anchorText })
      }
    }

    if (targetPage && resolvedUrl !== sourceUrl) {
      internalOccurrenceCount++
      page.outboundFull.add(resolvedUrl)
      targetPage.inboundFull.add(sourceUrl)
      if (['content', 'related', 'doc-footer'].includes(placement)) {
        contentInternalOccurrenceCount++
        page.outboundContent.add(resolvedUrl)
        targetPage.inboundContent.add(sourceUrl)
      }
    }

    edges.push({
      sourcePageId: page.pageId,
      sourceUrl,
      targetPageId: targetPage ? targetPage.pageId : 'missing',
      rawHref,
      resolvedUrl,
      fragment: fragPart,
      anchorText: anchorText.slice(0, 80),
      linkType: 'internal',
      placement,
      status
    })
  }
}

// 3. BFS shortest click depth from "/"
function runBfs(useContentOnly) {
  const queue = ['/']
  const visited = new Map([['/', 0]])
  let head = 0
  while (head < queue.length) {
    const curr = queue[head++]
    const d = visited.get(curr)
    const p = pages.get(curr)
    if (!p) continue
    const neighbors = useContentOnly ? p.outboundContent : p.outboundFull
    for (const nxt of neighbors) {
      if (!visited.has(nxt)) {
        visited.set(nxt, d + 1)
        queue.push(nxt)
      }
    }
  }
  for (const [u, p] of pages.entries()) {
    const depth = visited.has(u) ? visited.get(u) : null
    if (useContentOnly) p.bfsDepthContent = depth
    else p.bfsDepthFull = depth
  }
}

runBfs(false)
runBfs(true)

// 4. Keyword / Title / Prose Cannibalization Candidates
const pageArr = [...pages.values()]
const cannibalizationCandidates = []
for (let i = 0; i < pageArr.length; i++) {
  for (let j = i + 1; j < pageArr.length; j++) {
    const a = pageArr[i]
    const b = pageArr[j]
    const titleSim = jaccard(hanBigrams(a.title), hanBigrams(b.title))
    const bodySim = jaccard(a.prose.grams, b.prose.grams)
    if (titleSim >= 0.45 || bodySim >= 0.22) {
      cannibalizationCandidates.push({
        urlA: a.actualUrl,
        titleA: a.title,
        urlB: b.actualUrl,
        titleB: b.title,
        titleBigramJaccard: Number(titleSim.toFixed(3)),
        body4GramJaccard: Number(bodySim.toFixed(3))
      })
    }
  }
}
cannibalizationCandidates.sort((x, y) => Math.max(y.body4GramJaccard, y.titleBigramJaccard) - Math.max(x.body4GramJaccard, x.titleBigramJaccard))

// 4.5 Bidirectional Parent-Child Topic Coverage Check
const contentEdgeSet = new Set(
  edges.filter((e) => e.linkType === 'internal' && ['content', 'related', 'doc-footer'].includes(e.placement))
    .map((e) => `${e.sourceUrl}->${e.resolvedUrl}`)
)
const missingParentBacklinks = []
const missingParentOutlinks = []
const topicRelations = {}

for (const p of pageArr) {
  topicRelations[p.actualUrl] = {
    pageType: p.pageType,
    parentPillarId: p.parentPillarId,
    outboundContent: [...p.outboundContent],
    inboundContentCount: p.inboundContent.size,
    bfsDepthContent: p.bfsDepthContent
  }
  if (p.actualUrl === '/' || p.actualUrl === p.parentPillarId || p.parentPillarId === '/') continue
  if (!contentEdgeSet.has(`${p.actualUrl}->${p.parentPillarId}`)) {
    missingParentBacklinks.push(`${p.actualUrl} -> ${p.parentPillarId}`)
  }
  if (!contentEdgeSet.has(`${p.parentPillarId}->${p.actualUrl}`)) {
    missingParentOutlinks.push(`${p.parentPillarId} -> ${p.actualUrl}`)
  }
}
fs.writeFileSync(path.join(root, 'reports/topic-entity-relations.json'), JSON.stringify(topicRelations, null, 2), 'utf8')

// 5. Write CSVs & Summary JSON
fs.mkdirSync(path.join(root, 'reports'), { recursive: true })

const invHeader = [
  'pageId', 'sourcePath', 'actualUrl', 'canonicalUrl', 'pageType', 'title', 'h1',
  'primaryKeyword', 'parentPillarId', 'inboundFull', 'outboundFull',
  'inboundContent', 'outboundContent', 'bfsDepthFull', 'bfsDepthContent',
  'effectiveHan', 'minimumHan', 'hanDeficit', 'depthPolicy'
].join(',')

const invRows = pageArr.map((p) => {
  const def = Math.max(0, p.policy.minHan - p.prose.effectiveHan)
  return [
    p.pageId, p.sourcePath, p.actualUrl, p.canonicalUrl, p.pageType, p.title, p.h1,
    p.primaryKeyword, p.parentPillarId, p.inboundFull.size, p.outboundFull.size,
    p.inboundContent.size, p.outboundContent.size,
    p.bfsDepthFull === null ? 'unreachable' : p.bfsDepthFull,
    p.bfsDepthContent === null ? 'unreachable' : p.bfsDepthContent,
    p.prose.effectiveHan, p.policy.minHan, def, p.policy.policy
  ].map(csvEscape).join(',')
})
fs.writeFileSync(path.join(root, 'reports/site-url-inventory.csv'), '\uFEFF' + [invHeader, ...invRows].join('\n'), 'utf8')

const edgeHeader = 'sourcePageId,sourceUrl,targetPageId,rawHref,resolvedUrl,fragment,anchorText,linkType,placement,status'
const edgeRows = edges.map((e) => [
  e.sourcePageId, e.sourceUrl, e.targetPageId, e.rawHref, e.resolvedUrl,
  e.fragment, e.anchorText, e.linkType, e.placement, e.status
].map(csvEscape).join(','))
fs.writeFileSync(path.join(root, 'reports/internal-link-edges.csv'), '\uFEFF' + [edgeHeader, ...edgeRows].join('\n'), 'utf8')

const depthHeader = 'actualUrl,pageType,rootType,h2Count,effectiveHan,minimumHan,hanDeficit,depthPolicy,exceptionReason,depthStatus'
const depthRows = pageArr.map((p) => {
  const def = Math.max(0, p.policy.minHan - p.prose.effectiveHan)
  let status = 'PASS'
  if (p.policy.policy === 'exempt') status = 'EXEMPT'
  else if (def > 0) status = p.policy.policy === 'V5-L2-BacklogDebt' ? 'BACKLOG_DEBT' : 'FAIL'
  return [
    p.actualUrl, p.pageType, p.prose.rootType, p.prose.h2Count,
    p.prose.effectiveHan, p.policy.minHan, def, p.policy.policy, p.policy.reason, status
  ].map(csvEscape).join(',')
})
fs.writeFileSync(path.join(root, 'reports/site-content-depth-audit.csv'), '\uFEFF' + [depthHeader, ...depthRows].join('\n'), 'utf8')

const fullOrphans = pageArr.filter((p) => p.actualUrl !== '/' && p.inboundFull.size === 0).map((p) => p.actualUrl)
const contentOrphans = pageArr.filter((p) => p.actualUrl !== '/' && p.inboundContent.size === 0).map((p) => p.actualUrl)
const fullUnreachable = pageArr.filter((p) => p.bfsDepthFull === null).map((p) => p.actualUrl)
const contentUnreachable = pageArr.filter((p) => p.bfsDepthContent === null).map((p) => p.actualUrl)
const contentDepthGt3 = pageArr.filter((p) => p.bfsDepthContent !== null && p.bfsDepthContent > 3).map((p) => ({ url: p.actualUrl, depth: p.bfsDepthContent }))

const v5Certified = pageArr.filter((p) => ['V5-L1-Pillar', 'V5-L2-PriorityS', 'V5-L3-BrandReview', 'V5-L3-Comparison', 'V5-L3-LongTailArticle'].includes(p.policy.policy))
const v5PassCount = v5Certified.filter((p) => p.prose.effectiveHan >= p.policy.minHan).length
const l2DebtCount = pageArr.filter((p) => p.policy.policy === 'V5-L2-BacklogDebt' && p.prose.effectiveHan < p.policy.minHan).length
const exemptCount = pageArr.filter((p) => p.policy.policy === 'exempt').length

const summary = {
  auditedAt: new Date().toISOString(),
  totalPages: pageArr.length,
  totalEdges: edges.length,
  internalOccurrences: internalOccurrenceCount,
  contentInternalOccurrences: contentInternalOccurrenceCount,
  externalEdges: externalCount,
  brokenLinksCount: brokenLinks.length,
  brokenLinks,
  brokenFragmentsCount: brokenFragments.length,
  brokenFragments: brokenFragments.slice(0, 60),
  nonCanonicalLinksCount: nonCanonicalLinks.length,
  nonCanonicalUniqueTargets: [...new Set(nonCanonicalLinks.map((x) => `${x.rawHref} -> ${x.resolvedUrl}`))],
  affiliateIssuesCount: affiliateIssues.length,
  affiliateIssues,
  fullOrphansCount: fullOrphans.length,
  fullOrphans,
  contentOrphansCount: contentOrphans.length,
  contentOrphans,
  fullUnreachableCount: fullUnreachable.length,
  fullUnreachable,
  contentUnreachableCount: contentUnreachable.length,
  contentUnreachable,
  contentDepthGt3Count: contentDepthGt3.length,
  contentDepthGt3,
  cannibalizationCandidatesCount: cannibalizationCandidates.length,
  cannibalizationCandidates: cannibalizationCandidates.slice(0, 40),
  v5CertifiedPages: v5Certified.length,
  v5CertifiedPass: v5PassCount,
  l2BacklogDebtCount: l2DebtCount,
  exemptCount,
  missingParentBacklinksCount: missingParentBacklinks.length,
  missingParentBacklinks: missingParentBacklinks.slice(0, 30),
  missingParentOutlinksCount: missingParentOutlinks.length,
  missingParentOutlinks: missingParentOutlinks.slice(0, 30)
}

fs.writeFileSync(path.join(root, 'reports/site-audit-summary.json'), JSON.stringify(summary, null, 2), 'utf8')
if (saveBaseline) {
  fs.writeFileSync(path.join(root, 'reports/site-baseline-snapshot.json'), JSON.stringify(summary, null, 2), 'utf8')
}

console.log('=== 全站内容与内链联合审计摘要 ===')
console.log(`正式页面总数: ${summary.totalPages}`)
console.log(`总链接边数: ${summary.totalEdges} (站外: ${summary.externalEdges}, 站内去重边跨页出现: ${summary.internalOccurrences}, 正文/相关边: ${summary.contentInternalOccurrences})`)
console.log(`V5.0 已认证万字页面: ${summary.v5CertifiedPass} / ${summary.v5CertifiedPages} PASS | 历史L2待补欠账: ${summary.l2BacklogDebtCount} | 例外豁免: ${summary.exemptCount}`)
console.log(`断链数: ${summary.brokenLinksCount} | 无效锚点(#fragment): ${summary.brokenFragmentsCount} | 非规范化站内链接: ${summary.nonCanonicalLinksCount} (${summary.nonCanonicalUniqueTargets.length} 类目标)`)
console.log(`双向归属缺口: 子页缺父级回链=${summary.missingParentBacklinksCount} | 父页缺子页直达=${summary.missingParentOutlinksCount}`)
console.log(`全图孤立页: ${summary.fullOrphansCount} | 全图不可达: ${summary.fullUnreachableCount}`)
console.log(`正文/专题子图无入链(仅靠导航/页脚): ${summary.contentOrphansCount} | 正文子图不可达: ${summary.contentUnreachableCount} | 正文深度>3: ${summary.contentDepthGt3Count}`)
console.log(`联盟推广链接属性异常: ${summary.affiliateIssuesCount} | 关键词/正文高度相似候选对: ${summary.cannibalizationCandidatesCount}`)

if (strictMode && (summary.brokenLinksCount > 0 || summary.brokenFragmentsCount > 0 || summary.affiliateIssuesCount > 0 || summary.v5CertifiedPass < summary.v5CertifiedPages || summary.fullUnreachableCount > 0)) {
  process.exit(1)
}
