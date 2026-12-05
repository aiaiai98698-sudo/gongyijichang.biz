import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'docs/.vitepress/dist')
const reportPath = path.join(root, 'reports/seo-audit/seo-audit-report.md')
fs.mkdirSync(path.dirname(reportPath), { recursive: true })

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

const htmlFiles = walkHtml(distDir)
const titles = new Map()
const descriptions = new Map()
const issues = []
const brokenLinks = []
let schemaCount = 0

function targetExists(hrefPath) {
  const clean = hrefPath.split('#')[0].split('?')[0]
  if (!clean || clean === '/') return fs.existsSync(path.join(distDir, 'index.html'))
  const rel = clean.replace(/^\//, '').replace(/\/$/, '')
  const candidates = [
    path.join(distDir, rel),
    path.join(distDir, `${rel}.html`),
    path.join(distDir, rel, 'index.html')
  ]
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile())
}

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/')
  const html = fs.readFileSync(file, 'utf8')
  if (rel === '404.html') continue

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i)
  const title = titleMatch ? titleMatch[1].trim() : ''
  if (!title) issues.push(`Missing <title> in ${rel}`)
  else {
    if (titles.has(title)) issues.push(`Duplicate <title> "${title}" in ${rel} and ${titles.get(title)}`)
    else titles.set(title, rel)
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)
  const desc = descMatch ? descMatch[1].trim() : ''
  if (!desc) issues.push(`Missing meta description in ${rel}`)
  else {
    if (descriptions.has(desc)) issues.push(`Duplicate description in ${rel} and ${descriptions.get(desc)}`)
    else descriptions.set(desc, rel)
  }

  if (!/<h1[\s>]/i.test(html)) {
    issues.push(`Missing <h1> in ${rel}`)
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)
  if (!canonMatch || !canonMatch[1].startsWith('https://gongyijichang.biz')) {
    issues.push(`Invalid canonical in ${rel}: ${canonMatch ? canonMatch[1] : 'missing'}`)
  }

  const htmlNoScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, '')

  const ldMatches = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)]
  for (const m of ldMatches) {
    try {
      const parsed = JSON.parse(m[1])
      schemaCount++
      if (JSON.stringify(parsed).includes('AggregateRating')) {
        issues.push(`Forbidden AggregateRating found in ${rel}`)
      }
      if (parsed && parsed['@type'] === 'FAQPage') {
        const entities = Array.isArray(parsed.mainEntity) ? parsed.mainEntity : []
        if (entities.length === 0) {
          issues.push(`Empty FAQPage.mainEntity in ${rel}`)
        }
        for (let i = 0; i < entities.length; i++) {
          const item = entities[i]
          const qName = String(item?.name || '').trim()
          const aText = String(item?.acceptedAnswer?.text || '').trim()
          if (!qName || !aText) {
            issues.push(`Malformed FAQPage item #${i + 1} (missing name or acceptedAnswer.text) in ${rel}`)
          } else {
            const probe = qName.replace(/\s+/g, '').slice(0, Math.min(14, qName.replace(/\s+/g, '').length))
            if (probe.length >= 6 && !htmlNoScripts.includes(probe)) {
              issues.push(`Hidden FAQPage schema (question not visible in DOM) in ${rel}: "${qName.slice(0, 32)}..."`)
            }
          }
        }
      }
    } catch (e) {
      issues.push(`Invalid JSON-LD in ${rel}: ${e.message}`)
    }
  }

  const imgTags = [...html.matchAll(/<img\b([^>]*)>/gi)]
  for (const im of imgTags) {
    const attrs = im[1]
    if (/\baria-hidden=["']true["']/i.test(attrs) || /\brole=["']presentation["']/i.test(attrs)) continue
    if (!/\balt=["'][^"']+["']/i.test(attrs)) {
      issues.push(`Image missing non-empty alt attribute in ${rel}: ${im[0].slice(0, 100)}`)
    }
  }

  const hrefMatches = [...html.matchAll(/href="(\/[^"]*)"/g)]
  for (const m of hrefMatches) {
    const href = m[1]
    if (href.startsWith('//') || href.startsWith('/assets/') || href.startsWith('/pagefind/')) continue
    if (!targetExists(href)) {
      brokenLinks.push(`${rel} -> ${href}`)
    }
  }
}

const hasPagefind = fs.existsSync(path.join(distDir, 'pagefind/pagefind.js'))
const hasSitemap = fs.existsSync(path.join(distDir, 'sitemap.xml'))
const hasRobots = fs.existsSync(path.join(distDir, 'robots.txt'))

if (!hasPagefind) issues.push('Missing Pagefind index at dist/pagefind/pagefind.js')
if (!hasSitemap) issues.push('Missing dist/sitemap.xml')
if (!hasRobots) issues.push('Missing dist/robots.txt')

const uniqueBroken = [...new Set(brokenLinks)]
for (const bl of uniqueBroken) {
  issues.push(`Broken internal link: ${bl}`)
}

const report = [
  '# SEO 与静态产物自动化审计报告',
  '',
  `- **审计时间**：${new Date().toISOString().slice(0, 10)}`,
  `- **正式索引 HTML 页面数（不含 404）**：${htmlFiles.length - 1}`,
  `- **唯一 Title 数**：${titles.size}`,
  `- **唯一 Description 数**：${descriptions.size}`,
  `- **合法 JSON-LD 块数**：${schemaCount}`,
  `- **Pagefind 索引就绪**：${hasPagefind ? '是' : '否'}`,
  `- **Sitemap.xml 就绪**：${hasSitemap ? '是' : '否'}`,
  `- **Robots.txt 就绪**：${hasRobots ? '是' : '否'}`,
  `- **发现问题总数**：${issues.length}`,
  '',
  '## 问题明细',
  '',
  ...(issues.length === 0 ? ['- 全部检查通过，0 个报错或断链。'] : issues.map((i) => `- ${i}`)),
  ''
].join('\n')

fs.writeFileSync(reportPath, report, 'utf8')
console.log(report)

if (issues.length > 0) {
  process.exit(1)
}
