<script setup lang="ts">
import { computed } from 'vue'
import { brandBySlug } from '../../../data/brands'
import type { BillingCycle } from '../../../data/types'
import BrandMonogram from './BrandMonogram.vue'
import AffiliateCta from './AffiliateCta.vue'
import SpeedObservatory from './SpeedObservatory.vue'
import UnlockMatrix from './UnlockMatrix.vue'
import NetworkTopology from './NetworkTopology.vue'

const props = defineProps<{
  slug: string
}>()

const brand = computed(() => brandBySlug(props.slug))

const cycleOrder: Record<BillingCycle, number> = {
  '月付': 1,
  '季付': 2,
  '半年付': 3,
  '年付': 4,
  '1年': 5,
  '两年付': 6,
  '三年付': 7,
  '一次性付费': 8
}

const sortedPackages = computed(() => {
  if (!brand.value) return []
  return [...brand.value.packages].sort(
    (a, b) => (cycleOrder[a.billingCycle] ?? 99) - (cycleOrder[b.billingCycle] ?? 99) || a.priceCny - b.priceCny
  )
})
</script>

<template>
  <div v-if="brand" class="gy-brand-profile">
    <!-- Summary Header Card -->
    <div class="gy-profile-hero">
      <div class="gy-profile-title-row">
        <BrandMonogram :name="brand.name" :color="brand.accentColor" :size="56" />
        <div>
          <div class="gy-badge-row">
            <span v-if="brand.isPrimaryFeatured" class="gy-chip gy-chip-teal">第一主推品牌</span>
            <span v-else-if="brand.isCommercialRecommended" class="gy-chip gy-chip-navy">
              商业展示第 {{ brand.commercialOrder }} 位
            </span>
            <span v-if="brand.archiveStatus === 'historical'" class="gy-chip gy-chip-danger">历史档案 (historical)</span>
            <span v-else-if="brand.archiveStatus === 'pending-verification'" class="gy-chip gy-chip-warn">部分字段待核实</span>
            <span class="gy-chip gy-chip-muted">档案编号 #{{ brand.archiveId }}</span>
            <span class="gy-chip gy-chip-muted">完整度：{{ brand.completeness }}</span>
          </div>
          <h2 style="margin: 8px 0 4px; border: none; padding: 0;">{{ brand.name }} 核心档案与参数看板</h2>
          <p style="margin: 0; font-size: 0.9rem; color: #475569;">{{ brand.archiveStatusLabel }}</p>
        </div>
      </div>

      <div class="gy-kv-grid">
        <div class="gy-kv"><span class="k">运营时间(资料)</span><span class="v">{{ brand.establishedYear }}</span></div>
        <div class="gy-kv"><span class="k">线路类型</span><span class="v">{{ brand.lineType }}</span></div>
        <div class="gy-kv"><span class="k">支持协议</span><span class="v">{{ brand.protocols.join(' / ') }}</span></div>
        <div class="gy-kv"><span class="k">客户端模式</span><span class="v">{{ brand.clientModeLabel }}</span></div>
        <div class="gy-kv"><span class="k">设备限制</span><span class="v">{{ brand.deviceLimit }}</span></div>
        <div class="gy-kv"><span class="k">流量倍率</span><span class="v">{{ brand.trafficMultiplier }}</span></div>
        <div class="gy-kv"><span class="k">节点覆盖</span><span class="v">{{ brand.nodeCountText }}</span></div>
        <div class="gy-kv"><span class="k">支付方式</span><span class="v">{{ brand.paymentMethods.join(' / ') }}</span></div>
      </div>
    </div>

    <AffiliateCta
      :brand-name="brand.name"
      :affiliate-url="brand.affiliateUrl"
      :promo-code="brand.promoCode"
      :promo-note="brand.promoNote"
      :is-primary="brand.isPrimaryFeatured"
      :is-historical="brand.archiveStatus === 'historical'"
    />

    <!-- Package Table (Sorted Monthly -> Annual -> One-time) -->
    <h3>套餐价格表（按 月付 → 年付 → 一次性付费 顺序）</h3>
    <div v-if="sortedPackages.length">
      <table>
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>实际价格 (CNY)</th>
            <th>流量额度</th>
            <th>重置周期</th>
            <th>折算参考 / 备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pkg in sortedPackages" :key="pkg.name + pkg.billingCycle + pkg.priceCny">
            <td><strong>{{ pkg.name }}</strong></td>
            <td><span class="gy-chip gy-chip-muted">{{ pkg.billingCycle }}</span></td>
            <td><strong>¥{{ pkg.priceCny }}</strong></td>
            <td>{{ pkg.trafficText }}</td>
            <td>{{ pkg.resetCycle }}</td>
            <td>
              <span v-if="pkg.monthlyEquivalentCny">约 ¥{{ pkg.monthlyEquivalentCny }}/月（需按{{ pkg.billingCycle }}实付 ¥{{ pkg.priceCny }}）；</span>
              {{ pkg.lineNote || pkg.note || '—' }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="gy-warn-box">
      当前档案未提供完整套餐列表（入门规格说明：{{ brand.entrySummary }}），严禁自行推算其他未公布的月付或年付金额。
    </div>

    <div v-if="brand.historicalPackages && brand.historicalPackages.length" style="margin-top: 16px;">
      <h4>历史补充套餐记录（2026-08-09，不作为当前默认在售承诺）</h4>
      <table>
        <thead>
          <tr>
            <th>历史套餐名</th>
            <th>周期</th>
            <th>历史价格</th>
            <th>流量</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="hp in brand.historicalPackages" :key="hp.name + hp.billingCycle">
            <td>{{ hp.name }}</td>
            <td>{{ hp.billingCycle }}</td>
            <td>¥{{ hp.priceCny }}</td>
            <td>{{ hp.trafficText }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Observatory Visualizations -->
    <h3>网络性能与历史测速记录</h3>
    <SpeedObservatory :brand="brand" />

    <h3>AI 与流媒体可用性矩阵</h3>
    <UnlockMatrix :brand="brand" />

    <h3>网络线路架构示意</h3>
    <NetworkTopology :brand="brand" />

    <!-- Pros / Limitations / Clues / Data Sources -->
    <div class="gy-two-col">
      <div class="gy-card">
        <h4 style="margin-top:0; color:#0f766e;">已知优势与资料特征</h4>
        <ul>
          <li v-for="p in brand.pros" :key="p">{{ p }}</li>
        </ul>
      </div>
      <div class="gy-card">
        <h4 style="margin-top:0; color:#c2410c;">限制与待核实事项</h4>
        <ul>
          <li v-for="l in brand.limitations" :key="l">{{ l }}</li>
        </ul>
      </div>
    </div>

    <div class="gy-two-col" style="margin-top:14px;">
      <div class="gy-card">
        <h4 style="margin-top:0; color:#0f2942;">适合人群</h4>
        <ul>
          <li v-for="s in brand.suitableFor" :key="s">{{ s }}</li>
        </ul>
      </div>
      <div class="gy-card">
        <h4 style="margin-top:0; color:#b91c1c;">不适合人群 / 风险提示</h4>
        <ul>
          <li v-for="n in brand.notSuitableFor" :key="n">{{ n }}</li>
          <li v-for="w in brand.riskWarnings" :key="w">{{ w }}</li>
        </ul>
      </div>
    </div>

    <div class="gy-provenance-card">
      <div><strong>同类对比线索：</strong>{{ brand.comparisonClues.join('；') }}</div>
      <div><strong>信息来源：</strong>{{ brand.dataSources.join('、') }}</div>
      <div><strong>复核备注：</strong>{{ brand.reviewNotes.join('；') }}</div>
      <div><strong>最后核实日期：</strong>{{ brand.verifiedDate }} ｜ <strong>最近更新：</strong>{{ brand.updatedDate }}</div>
    </div>
  </div>
</template>

<style scoped>
.gy-profile-hero {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 18px 20px;
  margin-bottom: 16px;
}

.gy-profile-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.gy-badge-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.gy-kv-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 10px;
}

.gy-kv {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.gy-kv .k {
  font-size: 0.76rem;
  color: #64748b;
}

.gy-kv .v {
  font-size: 0.86rem;
  font-weight: 600;
  color: #0f2942;
}

.gy-warn-box {
  padding: 14px 16px;
  border-radius: 10px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #9a3412;
  font-size: 0.9rem;
}

.gy-two-col {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-top: 16px;
}

@media (max-width: 720px) {
  .gy-two-col {
    grid-template-columns: 1fr;
  }
}

.gy-provenance-card {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 12px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  font-size: 0.84rem;
  color: #334155;
  display: grid;
  gap: 6px;
}
</style>
