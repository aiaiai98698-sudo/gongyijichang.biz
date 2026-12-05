<script setup lang="ts">
import { ref, computed } from 'vue'
import { activeReferenceBrands } from '../../../data/brands'

const cycle = ref<'月付' | '年付' | '一次性付费'>('月付')
const maxBudget = ref(35)
const minTrafficGb = ref(100)
const clientNeed = ref<'any' | 'third-party' | 'proprietary'>('any')

const matchedPackages = computed(() => {
  const results: Array<{
    brandName: string
    slug: string
    pkgName: string
    priceCny: number
    trafficGb: number
    trafficText: string
    monthlyEq?: number
    clientLabel: string
    lineType: string
    promoCode: string
  }> = []

  for (const b of activeReferenceBrands) {
    if (clientNeed.value === 'third-party' && b.clientMode === 'proprietary-only') continue
    if (clientNeed.value === 'proprietary' && b.clientMode === 'third-party-limited') continue

    for (const p of b.packages) {
      if (p.billingCycle !== cycle.value) continue
      const gb = p.trafficGb || 0
      if (p.priceCny <= maxBudget.value && gb >= minTrafficGb.value) {
        results.push({
          brandName: b.name,
          slug: b.slug,
          pkgName: p.name,
          priceCny: p.priceCny,
          trafficGb: gb,
          trafficText: p.trafficText,
          monthlyEq: p.monthlyEquivalentCny,
          clientLabel: b.clientModeLabel,
          lineType: b.lineType,
          promoCode: b.promoCode
        })
      }
    }
  }

  // Strictly sort by price asc, then traffic desc — NOT commercial order
  return results.sort((a, b) => a.priceCny - b.priceCny || b.trafficGb - a.trafficGb)
})
</script>

<template>
  <div class="gy-tool-card">
    <h3 style="margin-top:0;">套餐预算匹配器（严格按价格与流量计算，非商业顺位推荐）</h3>
    <div class="gy-match-controls">
      <label>
        <span>期望付款周期</span>
        <select v-model="cycle">
          <option value="月付">月付</option>
          <option value="年付">年付（输入年付总预算）</option>
          <option value="一次性付费">一次性不限时流量包</option>
        </select>
      </label>
      <label>
        <span>{{ cycle === '月付' ? '单月预算上限 (CNY)' : '总付款预算上限 (CNY)' }}：¥{{ maxBudget }}</span>
        <input v-model.number="maxBudget" type="range" :min="cycle === '月付' ? 5 : 40" :max="cycle === '月付' ? 200 : 800" step="5" />
      </label>
      <label>
        <span>最低流量需求：{{ minTrafficGb }} GB</span>
        <input v-model.number="minTrafficGb" type="range" min="30" max="1000" step="10" />
      </label>
      <label>
        <span>客户端偏好</span>
        <select v-model="clientNeed">
          <option value="any">不限（自研或第三方均可）</option>
          <option value="third-party">优先可导入 Clash / Shadowrocket</option>
          <option value="proprietary">接受专属客户端登录</option>
        </select>
      </label>
    </div>

    <div v-if="matchedPackages.length === 0" class="gy-empty">
      当前条件（{{ cycle }} ≤ ¥{{ maxBudget }}，流量 ≥ {{ minTrafficGb }}GB）暂无完全匹配的在售参考套餐，请适当提高预算上限或降低单期流量要求。
    </div>

    <div v-else style="overflow-x:auto; margin-top: 14px;">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>匹配套餐</th>
            <th>实付金额</th>
            <th>流量规格</th>
            <th>客户端模式</th>
            <th>优惠码</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in matchedPackages" :key="m.slug + m.pkgName + m.priceCny">
            <td><a :href="`/brands/${m.slug}`"><strong>{{ m.brandName }}</strong></a></td>
            <td>{{ m.pkgName }}</td>
            <td>
              <strong>¥{{ m.priceCny }}</strong>
              <span v-if="m.monthlyEq" style="font-size:0.78rem; color:#64748b;"> (折 ¥{{ m.monthlyEq }}/月)</span>
            </td>
            <td>{{ m.trafficText }}</td>
            <td style="font-size:0.82rem;">{{ m.clientLabel }}</td>
            <td><code>{{ m.promoCode }}</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="gy-note">说明：匹配结果严格按照“实付金额升序、流量降序”客观计算，不把商业推广顺序当成自动计算结果；“待核实完整套餐表”的入门品牌如未公布完整套餐价格不在此自动推算。</p>
  </div>
</template>

<style scoped>
.gy-tool-card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 20px;
  margin: 16px 0;
}

.gy-match-controls {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
  padding: 14px;
  background: #f8fafc;
  border-radius: 10px;
}

.gy-match-controls label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.83rem;
  color: #334155;
}

.gy-match-controls select {
  padding: 7px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
}

.gy-empty {
  margin-top: 14px;
  padding: 14px;
  border-radius: 10px;
  background: #fff7ed;
  color: #9a3412;
  font-size: 0.88rem;
}

.gy-note {
  margin: 10px 0 0;
  font-size: 0.78rem;
  color: #64748b;
}
</style>
