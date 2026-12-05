<script setup lang="ts">
import { ref, computed } from 'vue'
import { activeReferenceBrands } from '../../../data/brands'
import type { BillingCycle } from '../../../data/types'

const selectedSlugs = ref<string[]>(['guangsuyun', 'muguang', 'feimaoyun', 'weifeng', 'xingdaomeng'])
const cycleFilter = ref<'all' | BillingCycle>('all')

const toggleBrand = (slug: string) => {
  if (selectedSlugs.value.includes(slug)) {
    if (selectedSlugs.value.length > 1) {
      selectedSlugs.value = selectedSlugs.value.filter((s) => s !== slug)
    }
  } else {
    selectedSlugs.value = [...selectedSlugs.value, slug]
  }
}

const rows = computed(() => {
  const out: Array<{
    brandName: string
    slug: string
    pkgName: string
    billingCycle: BillingCycle
    priceCny: number
    trafficText: string
    resetCycle: string
    monthlyEq: string
    unitPricePerGb: string
    lineType: string
    suitableNote: string
  }> = []

  for (const b of activeReferenceBrands) {
    if (!selectedSlugs.value.includes(b.slug)) continue
    for (const p of b.packages) {
      if (cycleFilter.value !== 'all' && p.billingCycle !== cycleFilter.value) continue
      const monthlyEq =
        p.billingCycle === '月付'
          ? `¥${p.priceCny}/月（实付）`
          : p.monthlyEquivalentCny
            ? `约 ¥${p.monthlyEquivalentCny}/月（需${p.billingCycle}实付 ¥${p.priceCny}）`
            : '按一次性/周期计费'
      const unitGb = p.trafficGb && p.trafficGb > 0
        ? `¥${((p.billingCycle === '年付' && p.monthlyEquivalentCny ? p.monthlyEquivalentCny : p.priceCny) / p.trafficGb).toFixed(2)}/GB`
        : '待核实'
      out.push({
        brandName: b.name,
        slug: b.slug,
        pkgName: p.name,
        billingCycle: p.billingCycle,
        priceCny: p.priceCny,
        trafficText: p.trafficText,
        resetCycle: p.resetCycle,
        monthlyEq,
        unitPricePerGb: unitGb,
        lineType: p.lineNote || b.lineType,
        suitableNote: b.suitableFor[0] || '综合对比参考'
      })
    }
  }
  return out
})
</script>

<template>
  <div class="gy-tool-card">
    <div class="gy-tool-head">
      <strong>套餐横向比较器（读取统一数据库 · 区分真实月付与年付折算）</strong>
      <select v-model="cycleFilter" class="gy-select" aria-label="过滤计费周期">
        <option value="all">全部周期（月付/年付/一次性）</option>
        <option value="月付">仅月付套餐</option>
        <option value="年付">仅年付套餐</option>
        <option value="一次性付费">仅一次性不限时</option>
      </select>
    </div>

    <div class="gy-pill-selector">
      <button
        v-for="b in activeReferenceBrands.filter((x) => x.packages.length > 0)"
        :key="b.slug"
        type="button"
        class="gy-sel-pill"
        :class="{ active: selectedSlugs.includes(b.slug) }"
        @click="toggleBrand(b.slug)"
      >
        {{ b.name }}
      </button>
    </div>

    <div style="overflow-x: auto;">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>实付价格</th>
            <th>流量与重置</th>
            <th>月均成本说明</th>
            <th>每 GB 参考</th>
            <th>线路资料</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows" :key="r.slug + r.pkgName + r.priceCny">
            <td><a :href="`/brands/${r.slug}`"><strong>{{ r.brandName }}</strong></a></td>
            <td>{{ r.pkgName }}</td>
            <td><span class="gy-chip gy-chip-muted">{{ r.billingCycle }}</span></td>
            <td><strong>¥{{ r.priceCny }}</strong></td>
            <td>{{ r.trafficText }}（{{ r.resetCycle }}）</td>
            <td>{{ r.monthlyEq }}</td>
            <td>{{ r.unitPricePerGb }}</td>
            <td>{{ r.lineType }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="gy-tool-foot">注：已自动排除 4 家 <code>historical</code> 历史档案，所有年付折算均同步展示真实年付扣款总额；不把年付折算假装成单月价格。</p>
  </div>
</template>

<style scoped>
.gy-tool-card {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 14px;
  padding: 18px;
  margin: 16px 0;
}

.gy-tool-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
}

.gy-select {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-size: 0.84rem;
}

.gy-pill-selector {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.gy-sel-pill {
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #334155;
  font-size: 0.78rem;
  cursor: pointer;
}

.gy-sel-pill.active {
  background: #0f2942;
  color: #ffffff;
  border-color: #0f2942;
}

.gy-tool-foot {
  margin: 10px 0 0;
  font-size: 0.78rem;
  color: #64748b;
}
</style>
