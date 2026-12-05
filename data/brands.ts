import type { Brand } from './types'
import { coreBrands } from './brands-core'
import { extendedBrands } from './brands-extended'

export const brands: Brand[] = [...coreBrands, ...extendedBrands]

export const brandBySlug = (slug: string): Brand | undefined =>
  brands.find((b) => b.slug === slug)

export const commercialRecommendedBrands: Brand[] = brands
  .filter((b) => b.isCommercialRecommended)
  .sort((a, b) => (a.commercialOrder ?? 999) - (b.commercialOrder ?? 999))

export const activeReferenceBrands: Brand[] = brands.filter(
  (b) => b.archiveStatus !== 'historical'
)

export const historicalBrands: Brand[] = brands.filter(
  (b) => b.archiveStatus === 'historical'
)
