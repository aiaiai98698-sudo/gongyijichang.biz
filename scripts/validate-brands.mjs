import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const coreText = fs.readFileSync(path.join(root, 'data/brands-core.ts'), 'utf8')
const extText = fs.readFileSync(path.join(root, 'data/brands-extended.ts'), 'utf8')
const fullText = coreText + '\n' + extText

const slugs = [...fullText.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1])
const names = [...fullText.matchAll(/\n\s{4}name:\s*'([^']+)'/g)].map((m) => m[1])
const uniqueSlugs = new Set(slugs)

console.log(`Total brands found: ${slugs.length} (unique slugs: ${uniqueSlugs.size})`)
if (slugs.length !== 33) {
  console.error(`ERROR: Expected 33 brands, found ${slugs.length}`)
  process.exit(1)
}
if (uniqueSlugs.size !== 33) {
  console.error('ERROR: Duplicate brand slugs detected!')
  process.exit(1)
}

const gsyUrl = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y'
if (!coreText.includes(gsyUrl)) {
  console.error('ERROR: 光速云 exact affiliate URL missing or altered!')
  process.exit(1)
}
if (!coreText.includes("promoCode: 'AMM'")) {
  console.error('ERROR: 光速云 promoCode AMM missing!')
  process.exit(1)
}
if (fullText.includes('https://https://')) {
  console.error('ERROR: Double https:// prefix found in brands data!')
  process.exit(1)
}

const commercialOrders = [...coreText.matchAll(/commercialOrder:\s*(\d+)/g)].map((m) => Number(m[1]))
const expectedOrders = Array.from({ length: 14 }, (_, i) => i + 1)
if (JSON.stringify(commercialOrders) !== JSON.stringify(expectedOrders)) {
  console.error('ERROR: Commercial orders 1..14 mismatch:', commercialOrders)
  process.exit(1)
}

console.log('Brand names verified:', names.join(', '))
console.log('VALIDATION PASSED: 33 brands, unique slugs, exact commercial order 1-14, exact 光速云 URL & AMM.')
