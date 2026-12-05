<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands } from '../../../data/brands'
import BrandMonogram from './BrandMonogram.vue'

const search = ref('')
const cycleFilter = ref<'all' | '月付' | '年付' | '一次性付费'>('all')
const maxPrice = ref<'all' | '15' | '25' | '100'>('all')
const lineFilter = ref<'all' | 'IEPL' | 'IPLC' | 'BGP'>('all')
const protocolFilter = ref<'all' | 'VLESS' | 'Trojan' | 'Shadowsocks' | 'Hysteria 2'>('all')
const clientFilter = ref<'all' | 'dual' | 'proprietary-only' | 'third-party-limited'>('all')
const regionFilter = ref<'all' | '香港' | '日本' | '台湾' | '新加坡' | '美国'>('all')
const completenessFilter = ref<'all' | '高' | '中高' | '中' | '中低' | '低'>('all')
const recommendedOnly = ref(false)
const hideHistorical = ref(false)
const sortBy = ref<'commercial' | 'monthly-asc' | 'annual-asc' | 'completeness'>('commercial')

const compWeight: Record<string, number> = { '高': 5, '中高': 4, '中': 3, '中低': 2, '低': 1 }

const filteredBrands = computed(() => {
  const q = search.value.trim().toLowerCase()
  const list = brands.filter((b) => {
    if (hideHistorical.value && b.archiveStatus === 'historical') return false
    if (recommendedOnly.value && !b.isCommercialRecommended) return false
    if (q) {
      const text = `${b.name} ${b.englishName || ''} ${b.slug} ${b.lineType} ${b.promoCode} ${b.summary}`.toLowerCase()
      if (!text.includes(q)) return false
    }
    if (cycleFilter.value !== 'all') {
      const hasCycle = b.packages.some((p) => p.billingCycle === cycleFilter.value)
      if (!hasCycle) return false
    }
    if (maxPrice.value !== 'all') {
      const limit = Number(maxPrice.value)
      const p = b.monthlyEntryPrice ?? b.annualEntryMonthlyEq ?? 9999
      if (p > limit) return false
    }
    if (lineFilter.value !== 'all' && !b.lineType.toUpperCase().includes(lineFilter.value)) return false
    if (protocolFilter.value !== 'all' && !b.protocols.some((p) => p.includes(protocolFilter.value))) return false
    if (clientFilter.value !== 'all' && b.clientMode !== clientFilter.value) return false
    if (regionFilter.value !== 'all' && !b.lineRegions.includes(regionFilter.value)) return false
    if (completenessFilter.value !== 'all' && b.completeness !== completenessFilter.value) return false
    return true
  })

  return [...list].sort((a, b) => {
    if (sortBy.value === 'monthly-asc') {
      return (a.monthlyEntryPrice ?? 9999) - (b.monthlyEntryPrice ?? 9999)
    }
    if (sortBy.value === 'annual-asc') {
      return (a.annualEntryPrice ?? 9999) - (b.annualEntryPrice ?? 9999)
    }
    if (sortBy.value === 'completeness') {
      return (compWeight[b.completeness] || 0) - (compWeight[a.completeness] || 0)
    }
    const oa = a.commercialOrder ?? 900 + Number(a.archiveId.replace(/\D/g, '') || 99)
    const ob = b.commercialOrder ?? 900 + Number(b.archiveId.replace(/\D/g, '') || 99)
    return oa - ob
  })
})

const resetFilters = () => {
  search.value = ''
  cycleFilter.value = 'all'
  maxPrice.value = 'all'
  lineFilter.value = 'all'
  protocolFilter.value = 'all'
  clientFilter.value = 'all'
  regionFilter.value = 'all'
  completenessFilter.value = 'all'
  recommendedOnly.value = false
  hideHistorical.value = false
  sortBy.value = 'commercial'
}
</script>

<template>
  <div class="gy-dir-wrap">
    <div class="gy-filter-panel">
      <div class="gy-filter-grid">
        <input v-model="search" type="search" class="gy-ctrl" placeholder="筛选品牌名称 / 优惠码 / 线路..." aria-label="筛选品牌" />

        <select v-model="cycleFilter" class="gy-ctrl" aria-label="计费周期">
          <option value="all">全部计费周期</option>
          <option value="月付">含月付套餐</option>
          <option value="年付">含年付套餐</option>
          <option value="一次性付费">含一次性不限时</option>
        </select>

        <select v-model="maxPrice" class="gy-ctrl" aria-label="价格范围">
          <option value="all">全部价格区间</option>
          <option value="15">入门/折算 ≤ ¥15</option>
          <option value="25">入门/月付 ≤ ¥25</option>
          <option value="100">全部百元内档</option>
        </select>

        <select v-model="lineFilter" class="gy-ctrl" aria-label="线路类型">
          <option value="all">全部线路类型</option>
          <option value="IEPL">IEPL 专线</option>
          <option value="IPLC">IPLC 专线</option>
          <option value="BGP">BGP 智能调度</option>
        </select>

        <select v-model="protocolFilter" class="gy-ctrl" aria-label="支持协议">
          <option value="all">全部协议</option>
          <option value="VLESS">VLESS</option>
          <option value="Trojan">Trojan</option>
          <option value="Shadowsocks">Shadowsocks</option>
          <option value="Hysteria 2">Hysteria 2</option>
        </select>

        <select v-model="clientFilter" class="gy-ctrl" aria-label="客户端类型">
          <option value="all">全部客户端模式</option>
          <option value="dual">自研 + 第三方订阅双支持</option>
          <option value="proprietary-only">专属客户端（不给订阅）</option>
          <option value="third-party-limited">支持第三方（含条件限制）</option>
        </select>

        <select v-model="regionFilter" class="gy-ctrl" aria-label="节点地区">
          <option value="all">全部节点地区</option>
          <option value="香港">香港节点</option>
          <option value="日本">日本节点</option>
          <option value="台湾">台湾节点</option>
          <option value="新加坡">新加坡节点</option>
          <option value="美国">美国节点</option>
        </select>

        <select v-model="completenessFilter" class="gy-ctrl" aria-label="数据完整度">
          <option value="all">全部完整度</option>
          <option value="高">完整度：高</option>
          <option value="中高">完整度：中高</option>
          <option value="中">完整度：中</option>
          <option value="中低">完整度：中低</option>
          <option value="低">完整度：低</option>
        </select>

        <select v-model="sortBy" class="gy-ctrl" aria-label="排序方式">
          <option value="commercial">按商业展示与档案序列</option>
          <option value="monthly-asc">按月付入门价从低到高</option>
          <option value="annual-asc">按年付总价从低到高</option>
          <option value="completeness">按资料完整度优先</option>
        </select>
      </div>

      <div class="gy-filter-toggles">
        <label class="gy-check">
          <input v-model="recommendedOnly" type="checkbox" />
          仅看重点商业推荐（1–14位）
        </label>
        <label class="gy-check">
          <input v-model="hideHistorical" type="checkbox" />
          隐藏历史档案（historical）
        </label>
        <button type="button" class="gy-reset-btn" @click="resetFilters">重置条件</button>
        <span class="gy-count-text">当前匹配 <strong>{{ filteredBrands.length }}</strong> / {{ brands.length }} 家品牌</span>
      </div>
    </div>

    <div v-if="filteredBrands.length === 0" class="gy-empty-box">
      未筛选到符合条件的品牌档案。请放宽价格、协议或线路筛选条件，或点击 <button type="button" class="gy-inline-reset" @click="resetFilters">重置筛选</button>。
    </div>

    <div v-else class="gy-brand-grid">
      <article v-for="b in filteredBrands" :key="b.slug" class="gy-card gy-brand-card">
        <div class="gy-b-head">
          <BrandMonogram :name="b.name" :color="b.accentColor" :size="44" />
          <div style="min-width:0; flex:1;">
            <div class="gy-b-tags">
              <span v-if="b.isPrimaryFeatured" class="gy-chip gy-chip-teal">第一主推</span>
              <span v-else-if="b.isCommercialRecommended" class="gy-chip gy-chip-navy">重点推荐 #{{ b.commercialOrder }}</span>
              <span v-if="b.archiveStatus === 'historical'" class="gy-chip gy-chip-danger">历史档案</span>
              <span class="gy-chip gy-chip-muted">完整度:{{ b.completeness }}</span>
            </div>
            <h3 class="gy-b-title">
              <a :href="`/brands/${b.slug}`">{{ b.name }}</a>
            </h3>
          </div>
        </div>

        <p class="gy-b-summary">{{ b.entrySummary }}</p>

        <div class="gy-b-meta">
          <div><span>线路：</span>{{ b.lineType.slice(0, 24) }}</div>
          <div><span>协议：</span>{{ b.protocols.join(' / ') }}</div>
          <div><span>客户端：</span>{{ b.clientModeLabel.slice(0, 26) }}</div>
          <div><span>测速状态：</span>{{ b.speedTests.hasData ? '2026-10-19 文字记录' : '暂无测速数据' }}</div>
        </div>

        <div class="gy-b-foot">
          <a :href="`/brands/${b.slug}`" class="gy-btn gy-btn-outline" style="padding: 6px 12px; font-size:0.82rem;">查看档案详情</a>
          <a
            :href="b.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="gy-b-ext"
          >
            {{ b.archiveStatus === 'historical' ? '历史入口' : '推广入口' }} ↗
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.gy-filter-panel {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 16px;
  margin-bottom: 20px;
}

.gy-filter-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
  gap: 10px;
}

.gy-ctrl {
  width: 100%;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f2942;
  font-size: 0.84rem;
}

.gy-filter-toggles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid #e2e8f0;
  font-size: 0.84rem;
  color: #334155;
}

.gy-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
}

.gy-reset-btn {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f2942;
  font-size: 0.8rem;
  cursor: pointer;
}

.gy-count-text {
  margin-left: auto;
  color: #475569;
}

.gy-empty-box {
  padding: 24px;
  border-radius: 12px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #9a3412;
}

.gy-inline-reset {
  background: none;
  border: none;
  color: #0d9488;
  text-decoration: underline;
  cursor: pointer;
  font-weight: 700;
}

.gy-brand-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 14px;
}

.gy-brand-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.gy-b-head {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.gy-b-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 4px;
}

.gy-b-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.06rem !important;
}

.gy-b-title a {
  color: #0f2942;
  text-decoration: none;
}

.gy-b-title a:hover {
  color: #0d9488;
}

.gy-b-summary {
  margin: 0;
  font-size: 0.83rem;
  color: #334155;
  line-height: 1.5;
}

.gy-b-meta {
  font-size: 0.78rem;
  color: #475569;
  background: #f8fafc;
  padding: 8px 10px;
  border-radius: 8px;
  display: grid;
  gap: 3px;
}

.gy-b-meta span {
  color: #64748b;
}

.gy-b-foot {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid #f1f5f9;
}

.gy-b-ext {
  font-size: 0.8rem;
  color: #0d9488;
  font-weight: 600;
  text-decoration: none;
}
</style>
