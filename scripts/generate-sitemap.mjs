import fs from 'node:fs'
import path from 'node:path'

const distDir = path.join(process.cwd(), 'docs/.vitepress/dist')
const SITE_URL = 'https://gongyijichang.biz'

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

const files = walkHtml(distDir)
const urls = []

for (const file of files) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/')
  if (rel === '404.html') continue
  let urlPath = '/' + rel
  urlPath = urlPath.replace(/(^|\/)index\.html$/, '$1')
  urlPath = urlPath.replace(/\.html$/, '')
  if (!urlPath) urlPath = '/'
  const loc = `${SITE_URL}${urlPath}`
  urls.push(loc)
}

urls.sort((a, b) => (a === `${SITE_URL}/` ? -1 : b === `${SITE_URL}/` ? 1 : a.localeCompare(b)))

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((loc) => `  <url>\n    <loc>${loc}</loc>\n    <lastmod>2026-12-04</lastmod>\n  </url>`),
  '</urlset>',
  ''
].join('\n')

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8')
console.log(`Generated sitemap.xml with ${urls.length} canonical URLs.`)
