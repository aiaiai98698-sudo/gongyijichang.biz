import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')
const outPath = path.join(root, 'reports/prelaunch-seo-validation.json')
const OFFICIAL_DOMAIN = 'https://gongyijichang.biz'
const FORBIDDEN_DOMAINS = ['jichangvpn.club', 'localhost', '127.0.0.1', 'pages.dev', 'vercel.app', 'netlify.app']
const AFF_HOST_RE =
  /code=|aff\.|gsyvipaff|twilightaff|flycataff|breezenetaff|dalaoyunaff|xingdaomeng|speedworldaff|invisibleaff|vipaff|v2yunvipaff|gntaff|kuailicloud|2maoyunaff|xiaomingtg|worryfreeaff|fireflyaff|yuzoucloud|civetnet|jlyvipaff|1flyunaff|sogoyunaff|kosingaff|flashleapaff|quanqiuyun|shandianshu|yunjiexianaff|liulianyunaff|shenxingaff|huanqiutiaff|ladderaff|lingdongaff|wavenetaff|edgenovaaff/i

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue
      walkHtml(full, list)
    } else if (entry.name.endsWith('.html')) {
      list.push(full)
    }
  }
  return list
}

function fileToCanonicalUrl(filePath) {
  const rel = path.relative(distDir, filePath).replace(/\\/g, '/')
  if (rel === 'index.html') return `${OFFICIAL_DOMAIN}/`
  if (rel.endsWith('/index.html')) return `${OFFICIAL_DOMAIN}/${rel.slice(0, -'index.html'.length)}`
  return `${OFFICIAL_DOMAIN}/${rel.replace(/\.html$/, '')}`
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
}

const blockers = []
const warnings = []

if (!fs.existsSync(distDir)) {
  console.error('Missing build directory:', distDir)
  process.exit(1)
}

const htmlFiles = walkHtml(distDir).sort()
const sitemapPath = path.join(distDir, 'sitemap.xml')
const robotsPath = path.join(distDir, 'robots.txt')
const htaccessPath = path.join(root, '.htaccess')
const pagefindJsPath = path.join(distDir, 'pagefind/pagefind.js')
const htmlSitemapPath = path.join(distDir, 'about/sitemap.html')

const hasSitemap = fs.existsSync(sitemapPath)
const hasRobots = fs.existsSync(robotsPath)
const hasHtaccess = fs.existsSync(htaccessPath)
const hasPagefind = fs.existsSync(pagefindJsPath)
const hasHtmlSitemap = fs.existsSync(htmlSitemapPath)

if (!hasSitemap) blockers.push({ level: 'S', code: 'MISSING_SITEMAP', detail: 'docs/.vitepress/dist/sitemap.xml not found' })
if (!hasRobots) blockers.push({ level: 'S', code: 'MISSING_ROBOTS', detail: 'docs/.vitepress/dist/robots.txt not found' })
if (!hasPagefind) blockers.push({ level: 'A', code: 'MISSING_PAGEFIND', detail: 'docs/.vitepress/dist/pagefind/pagefind.js not found' })
if (!hasHtmlSitemap) blockers.push({ level: 'A', code: 'MISSING_HTML_SITEMAP', detail: 'docs/.vitepress/dist/about/sitemap.html not found' })

const sitemapXml = hasSitemap ? fs.readFileSync(sitemapPath, 'utf8') : ''
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
const sitemapSet = new Set(sitemapUrls)
if (sitemapUrls.length !== sitemapSet.size) {
  blockers.push({ level: 'S', code: 'DUPLICATE_SITEMAP_URL', detail: `sitemapUrls=${sitemapUrls.length}, unique=${sitemapSet.size}` })
}
for (const u of sitemapUrls) {
  if (!u.startsWith(`${OFFICIAL_DOMAIN}/`)) {
    blockers.push({ level: 'S', code: 'NON_OFFICIAL_SITEMAP_DOMAIN', url: u })
  }
  if (FORBIDDEN_DOMAINS.some((d) => u.includes(d))) {
    blockers.push({ level: 'S', code: 'FORBIDDEN_DOMAIN_IN_SITEMAP', url: u })
  }
}

const robotsTxt = hasRobots ? fs.readFileSync(robotsPath, 'utf8') : ''
if (/User-agent:\s*\*\s*[\r\n]+Disallow:\s*\/\s*$/im.test(robotsTxt)) {
  blockers.push({ level: 'S', code: 'ROBOTS_BLOCKS_ALL', detail: 'robots.txt disallows entire site' })
}
if (!robotsTxt.includes(`Sitemap: ${OFFICIAL_DOMAIN}/sitemap.xml`)) {
  blockers.push({ level: 'A', code: 'ROBOTS_SITEMAP_MISMATCH', detail: robotsTxt.trim() })
}

const htaccessTxt = hasHtaccess ? fs.readFileSync(htaccessPath, 'utf8') : ''
const htaccessHttpsCommented = /#\s*RewriteCond\s+%\{HTTPS\}\s*!=\s*on/i.test(htaccessTxt)
if (htaccessHttpsCommented) {
  warnings.push({ level: 'B', code: 'HTACCESS_HTTPS_COMMENTED', detail: '.htaccess HTTPS/www 301 rule is commented out (must be enabled on Apache production or handled via CDN edge)' })
}

const titleSet = new Set()
const descSet = new Set()
const contentUrlSet = new Set()

let canonicalPassCount = 0
let schemaCount = 0
let faqSchemaPages = 0
let faqQuestionCount = 0
let faqDetailsPages = 0
let faqEmptyFieldCount = 0
let faqHiddenCount = 0
let imgNoAltCount = 0
let emptyAnchorCount = 0
let trackingScriptCount = 0
let affLinksChecked = 0
let affMissingRelCount = 0
let longTitleCount = 0
let thinPageCount = 0
const thinPages = []
const longTitles = []

for (const f of htmlFiles) {
  const rel = path.relative(distDir, f).replace(/\\/g, '/')
  const html = fs.readFileSync(f, 'utf8')

  if (rel === '404.html') {
    if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
      blockers.push({ level: 'A', code: '404_MISSING_NOINDEX', url: '/404.html' })
    }
    if (html.includes('data-pagefind-body')) {
      blockers.push({ level: 'B', code: '404_IN_PAGEFIND', url: '/404.html' })
    }
    continue
  }

  const expectedUrl = fileToCanonicalUrl(f)
  contentUrlSet.add(expectedUrl)

  if (!sitemapSet.has(expectedUrl)) {
    blockers.push({ level: 'A', code: 'PAGE_MISSING_FROM_SITEMAP', url: expectedUrl })
  }

  if (/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(html)) {
    if (sitemapSet.has(expectedUrl)) {
      blockers.push({ level: 'S', code: 'NOINDEX_IN_SITEMAP', url: expectedUrl })
    }
  }

  const canonMatches = [...html.matchAll(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/gi)]
  if (canonMatches.length !== 1 || canonMatches[0][1] !== expectedUrl) {
    blockers.push({
      level: 'S',
      code: 'CANONICAL_MISMATCH',
      url: expectedUrl,
      actual: canonMatches.map((m) => m[1])
    })
  } else {
    canonicalPassCount++
  }

  const ogUrl = html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i)
  if (!ogUrl || ogUrl[1] !== expectedUrl) {
    blockers.push({ level: 'A', code: 'OG_URL_MISMATCH', url: expectedUrl, actual: ogUrl ? ogUrl[1] : null })
  }

  for (const dom of FORBIDDEN_DOMAINS) {
    if (canonMatches[0]?.[1]?.includes(dom) || ogUrl?.[1]?.includes(dom)) {
      blockers.push({ level: 'S', code: 'FORBIDDEN_DOMAIN_META', url: expectedUrl, dom })
    }
  }

  const titleMatches = [...html.matchAll(/<title>([\s\S]*?)<\/title>/gi)]
  const title = titleMatches[0]?.[1]?.trim() || ''
  if (titleMatches.length !== 1 || !title) {
    blockers.push({ level: 'A', code: 'TITLE_INVALID', url: expectedUrl })
  } else {
    if (titleSet.has(title)) blockers.push({ level: 'A', code: 'DUPLICATE_TITLE', url: expectedUrl, title })
    titleSet.add(title)
    if (decodeHtml(title).length > 65) {
      longTitleCount++
      longTitles.push({ url: expectedUrl, len: decodeHtml(title).length, title: decodeHtml(title) })
    }
  }

  const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() || ''
  if (!desc) {
    blockers.push({ level: 'A', code: 'DESCRIPTION_MISSING', url: expectedUrl })
  } else {
    if (descSet.has(desc)) blockers.push({ level: 'A', code: 'DUPLICATE_DESCRIPTION', url: expectedUrl })
    descSet.add(desc)
  }

  if (!/<h1[\s>]/i.test(html)) {
    blockers.push({ level: 'A', code: 'H1_MISSING', url: expectedUrl })
  }

  if (!html.includes('data-pagefind-body')) {
    blockers.push({ level: 'A', code: 'MISSING_PAGEFIND_BODY', url: expectedUrl })
  }

  if (/<details\b/i.test(html)) {
    faqDetailsPages++
  }

  const visibleText = decodeHtml(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim()
  const visibleCompact = visibleText.replace(/\s+/g, '')

  // Extract main vp-doc body Han count (excluding nav/footer/related)
  const vpIdx = html.indexOf('data-pagefind-body')
  let docSnippet = vpIdx !== -1 ? html.slice(vpIdx) : html
  const mainEnd = docSnippet.indexOf('</main>')
  if (mainEnd !== -1) docSnippet = docSnippet.slice(0, mainEnd)
  const docVisible = decodeHtml(docSnippet.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))
  const hanCount = (docVisible.match(/[\u4e00-\u9fff]/g) || []).length
  if (hanCount < 2000) {
    thinPageCount++
    thinPages.push({ url: expectedUrl, hanCount })
  }

  // JSON-LD & FAQ checks
  const ldMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  for (const m of ldMatches) {
    let obj
    try {
      obj = JSON.parse(m[1])
      schemaCount++
    } catch (e) {
      blockers.push({ level: 'A', code: 'INVALID_JSON_LD', url: expectedUrl, error: e.message })
      continue
    }
    if (obj['@type'] === 'FAQPage') {
      faqSchemaPages++
      const entities = Array.isArray(obj.mainEntity) ? obj.mainEntity : []
      for (let i = 0; i < entities.length; i++) {
        faqQuestionCount++
        const qName = String(entities[i]?.name || '').trim()
        const aText = String(entities[i]?.acceptedAnswer?.text || '').trim()
        if (!qName || !aText) {
          faqEmptyFieldCount++
          blockers.push({ level: 'A', code: 'FAQ_EMPTY_FIELD', url: expectedUrl, idx: i })
        } else {
          const probe = qName.replace(/\s+/g, '').slice(0, Math.min(14, qName.replace(/\s+/g, '').length))
          if (probe.length >= 6 && !visibleCompact.includes(probe)) {
            faqHiddenCount++
            blockers.push({ level: 'A', code: 'FAQ_HIDDEN_SCHEMA', url: expectedUrl, question: qName.slice(0, 40) })
          }
        }
      }
    }
  }

  // Empty anchors & external links
  for (const am of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attrs = am[1]
    const hm = attrs.match(/\bhref=["']([^"']*)["']/i)
    const href = hm ? hm[1].trim() : ''
    if (!href || href === '#' || /^javascript:/i.test(href)) {
      if (!/^#.+/.test(href)) {
        emptyAnchorCount++
        blockers.push({ level: 'A', code: 'EMPTY_ANCHOR', url: expectedUrl })
      }
    }
    if (/^https?:\/\//i.test(href) && !href.startsWith(OFFICIAL_DOMAIN)) {
      const relAttr = (attrs.match(/\brel=["']([^"']*)["']/i)?.[1] || '').toLowerCase().split(/\s+/).filter(Boolean)
      const relSet = new Set(relAttr)
      if (AFF_HOST_RE.test(href)) {
        affLinksChecked++
        if (!relSet.has('nofollow') || !relSet.has('sponsored') || !relSet.has('noopener')) {
          affMissingRelCount++
          blockers.push({ level: 'S', code: 'AFFILIATE_MISSING_REL', url: expectedUrl, href })
        }
      }
    }
  }

  // Images alt
  for (const im of html.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = im[1]
    if (/\baria-hidden=["']true["']/i.test(attrs) || /\brole=["']presentation["']/i.test(attrs)) continue
    if (!/\balt=["'][^"']+["']/i.test(attrs)) {
      imgNoAltCount++
      warnings.push({ level: 'C', code: 'IMG_MISSING_ALT', url: expectedUrl, tag: im[0].slice(0, 100) })
    }
  }

  // Tracking script check
  if (/(googletagmanager|google-analytics|gtag\(|hm\.baidu\.com|adsbygoogle|ca-pub-)/i.test(html)) {
    trackingScriptCount++
    warnings.push({ level: 'B', code: 'TRACKING_SCRIPT_DETECTED', url: expectedUrl })
  }
}

for (const u of sitemapUrls) {
  if (!contentUrlSet.has(u)) {
    blockers.push({ level: 'S', code: 'SITEMAP_URL_NO_HTML', url: u })
  }
}

// Integrate keyword-ownership.csv & site-audit-summary.json
let csvParityOk = false
const csvPath = path.join(root, 'reports/keyword-ownership.csv')
if (fs.existsSync(csvPath)) {
  const rows = fs.readFileSync(csvPath, 'utf8').trim().split(/\r?\n/).slice(1)
  const owned = new Set(rows.map((r) => (r.match(/https:\/\/gongyijichang\.biz[^,]*/) || [''])[0]))
  csvParityOk = sitemapUrls.every((u) => owned.has(u)) && owned.size === sitemapSet.size
  if (!csvParityOk) {
    blockers.push({ level: 'B', code: 'KEYWORD_CSV_MISMATCH', sitemap: sitemapSet.size, owned: owned.size })
  }
}

const siteSummaryPath = path.join(root, 'reports/site-audit-summary.json')
const siteSummary = fs.existsSync(siteSummaryPath) ? JSON.parse(fs.readFileSync(siteSummaryPath, 'utf8')) : null

const report = {
  auditedAt: new Date().toISOString(),
  site: OFFICIAL_DOMAIN,
  status: blockers.length === 0 ? 'LOCAL_PASS' : 'LOCAL_FAIL',
  counts: {
    htmlFilesIncl404: htmlFiles.length,
    contentPages: contentUrlSet.size,
    sitemapUrls: sitemapSet.size,
    canonicalPassCount,
    uniqueTitles: titleSet.size,
    uniqueDescriptions: descSet.size,
    longTitleCount,
    schemaCount,
    faqSchemaPages,
    faqQuestionCount,
    faqDetailsPages,
    faqEmptyFieldCount,
    faqHiddenCount,
    imgNoAltCount,
    emptyAnchorCount,
    trackingScriptCount,
    affLinksChecked,
    affMissingRelCount,
    thinPageCount
  },
  infrastructure: {
    hasSitemap,
    hasRobots,
    hasHtaccess,
    htaccessHttpsCommented,
    hasPagefind,
    hasHtmlSitemap,
    csvParityOk
  },
  siteLinkAudit: siteSummary
    ? {
        auditedAt: siteSummary.auditedAt,
        totalEdges: siteSummary.totalEdges,
        brokenLinksCount: siteSummary.brokenLinksCount,
        brokenFragmentsCount: siteSummary.brokenFragmentsCount,
        nonCanonicalLinksCount: siteSummary.nonCanonicalLinksCount,
        fullOrphansCount: siteSummary.fullOrphansCount,
        contentOrphansCount: siteSummary.contentOrphansCount,
        cannibalizationCandidatesCount: siteSummary.cannibalizationCandidatesCount,
        l2BacklogDebtCount: siteSummary.l2BacklogDebtCount
      }
    : null,
  blockers,
  warningsCount: warnings.length,
  warningsSample: warnings.slice(0, 20),
  thinPagesSmallest10: thinPages.sort((a, b) => a.hanCount - b.hanCount).slice(0, 10),
  longTitles
}

fs.writeFileSync(outPath, JSON.stringify(report, null, 2) + '\n', 'utf8')
console.log(`Prelaunch SEO validation: ${report.status}`)
console.log(JSON.stringify(report.counts, null, 2))
console.log(`Blockers: ${blockers.length}, Warnings: ${warnings.length}`)
if (blockers.length > 0) {
  console.log('First 10 blockers:', blockers.slice(0, 10))
  process.exit(1)
}
