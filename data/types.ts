export type BillingCycle =
  | '月付'
  | '季付'
  | '半年付'
  | '年付'
  | '两年付'
  | '三年付'
  | '1年'
  | '一次性付费'

export type DataCompleteness = '高' | '中高' | '中' | '中低' | '低'

export type ArchiveStatus = 'active-reference' | 'pending-verification' | 'historical'

export type ServiceUnlockStatus =
  | 'Available'
  | 'Partial'
  | 'Unavailable'
  | 'Not Tested'
  | 'Vendor Data'
  | 'Historical Record'

export interface BrandPackage {
  name: string
  billingCycle: BillingCycle
  priceCny: number
  trafficText: string
  trafficGb?: number
  resetCycle: string
  monthlyEquivalentCny?: number
  lineNote?: string
  note?: string
}

export interface SpeedRecord {
  region: string
  latencyMs: number | null
  downloadMbps: number | null
  note?: string
}

export interface ServiceUnlockItem {
  service: 'ChatGPT' | 'Claude' | 'Gemini' | 'Netflix' | 'Disney+' | 'YouTube' | 'HBO Max' | 'TikTok' | 'Spotify'
  category: 'AI' | 'Streaming'
  status: ServiceUnlockStatus
  detail: string
}

export interface Brand {
  slug: string
  name: string
  englishName?: string
  commercialOrder?: number
  isPrimaryFeatured?: boolean
  isCommercialRecommended: boolean
  archiveId: string
  archiveStatus: ArchiveStatus
  archiveStatusLabel: string
  completeness: DataCompleteness
  accentColor: string
  establishedYear: string
  officialUrlStatus: string
  affiliateUrl: string
  affiliateUrlNote?: string
  promoCode: string
  promoNote: string
  discountRules: string[]
  entrySummary: string
  monthlyEntryPrice?: number
  annualEntryPrice?: number
  annualEntryMonthlyEq?: number
  oneTimeEntryPrice?: number
  lineType: string
  lineRegions: string[]
  nodeCountText: string
  protocols: string[]
  clientMode: 'dual' | 'proprietary-only' | 'third-party-limited' | 'unverified'
  clientModeLabel: string
  thirdPartyClients: string[]
  deviceLimit: string
  trafficMultiplier: string
  paymentMethods: string[]
  summary: string
  features: string[]
  packages: BrandPackage[]
  historicalPackages?: BrandPackage[]
  speedTests: {
    hasData: boolean
    testDate: string
    timeWindow: string
    sourceLabel: string
    disclaimer: string
    records: SpeedRecord[]
    textSummary?: string
  }
  unlockMatrix: {
    hasDetailedData: boolean
    sourceLabel: string
    disclaimer: string
    items: ServiceUnlockItem[]
  }
  topology: {
    entryDescription: string
    transitDescription: string
    exitDescription: string
    architectureNote: string
  }
  pros: string[]
  limitations: string[]
  suitableFor: string[]
  notSuitableFor: string[]
  riskWarnings: string[]
  comparisonClues: string[]
  dataSources: string[]
  reviewNotes: string[]
  verifiedDate: string
  updatedDate: string
}

export type PlatformId = 'windows' | 'android' | 'ios' | 'macos' | 'linux' | 'openwrt'

export interface ProxyClient {
  id: string
  slug: string
  name: string
  alias?: string
  platforms: PlatformId[]
  platformLabels: string[]
  cores: string[]
  protocols: string[]
  subscriptionFormats: string[]
  positioning: string
  features: string[]
  requirements: string
  downloadSourceType: 'GitHub' | 'App Store' | '官方网站' | '官方文档'
  officialLinks: { label: string; url: string }[]
  pricingNote: string
  maintenanceStatus: 'active' | 'caution' | 'historical'
  maintenanceNote: string
  suitableFor: string
  limitations: string
  hasDedicatedPage: boolean
}

export interface KeywordImpression {
  keyword: string
  impression: string
  targetUrl: string
  cluster: string
  intent: string
}
