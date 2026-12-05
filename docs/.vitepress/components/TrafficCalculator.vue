<script setup lang="ts">
import { ref, computed } from 'vue'

const webMinutesPerDay = ref(60)
const hdVideoMinutesPerDay = ref(30)
const uhdVideoMinutesPerDay = ref(0)
const aiRequestsPerDay = ref(40)
const daysPerMonth = ref(30)
const multiplier = ref(1)

// Conservative realistic MB/min & MB/req estimates
const dailyGb = computed(() => {
  const webGb = (webMinutesPerDay.value * 2.5) / 1024
  const hdGb = (hdVideoMinutesPerDay.value * 22) / 1024
  const uhdGb = (uhdVideoMinutesPerDay.value * 95) / 1024
  const aiGb = (aiRequestsPerDay.value * 0.4) / 1024
  return webGb + hdGb + uhdGb + aiGb
})

const monthlyRawGb = computed(() => Math.round(dailyGb.value * daysPerMonth.value * 10) / 10)
const monthlyBilledGb = computed(() => Math.round(monthlyRawGb.value * multiplier.value * 10) / 10)

const recommendationTier = computed(() => {
  const gb = monthlyBilledGb.value
  if (gb <= 30) return '极轻度备用（≤ 30GB/月）：适合 100GB 一次性不限时包或 ¥79–¥99 年付轻量小包。'
  if (gb <= 70) return '轻中度日常（31–70GB/月）：适合年付轻量版（如 60GB–70GB/月）或入门月付套餐。'
  if (gb <= 200) return '常规主力（71–200GB/月）：推荐 ¥20–¥30/月 120GB–200GB 月付套餐。'
  if (gb <= 600) return '高频影音/办公（201–600GB/月）：建议 300GB–600GB 进阶月付档位。'
  return '重度大流量（> 600GB/月）：需要 700GB–1500GB 大流量月付套餐，并留意 1 倍率节点消耗。'
})
</script>

<template>
  <div class="gy-tool-card">
    <h3 style="margin-top:0;">月度流量需求估算器</h3>
    <div class="gy-calc-grid">
      <label class="gy-calc-field">
        <span>每日网页浏览 / 资料查阅（分钟）</span>
        <input v-model.number="webMinutesPerDay" type="number" min="0" max="720" />
      </label>
      <label class="gy-calc-field">
        <span>每日 1080P 高清视频（分钟）</span>
        <input v-model.number="hdVideoMinutesPerDay" type="number" min="0" max="720" />
      </label>
      <label class="gy-calc-field">
        <span>每日 4K 超清视频（分钟）</span>
        <input v-model.number="uhdVideoMinutesPerDay" type="number" min="0" max="720" />
      </label>
      <label class="gy-calc-field">
        <span>每日 AI 对话 / 文档检索（次数）</span>
        <input v-model.number="aiRequestsPerDay" type="number" min="0" max="2000" />
      </label>
      <label class="gy-calc-field">
        <span>每月活跃使用天数（天）</span>
        <input v-model.number="daysPerMonth" type="number" min="1" max="31" />
      </label>
      <label class="gy-calc-field">
        <span>节点平均流量倍率</span>
        <select v-model.number="multiplier">
          <option :value="1">1.0x（常见标准专线倍率）</option>
          <option :value="1.5">1.5x（部分高成本节点）</option>
          <option :value="2">2.0x（部分原生/高倍率节点）</option>
          <option :value="0.5">0.5x（低倍率下载节点）</option>
        </select>
      </label>
    </div>

    <div class="gy-calc-result">
      <div class="gy-res-nums">
        <div>
          <span class="lbl">实际传输估算</span>
          <strong class="val">{{ monthlyRawGb }} GB/月</strong>
        </div>
        <div>
          <span class="lbl">计入倍率后所需套餐额度</span>
          <strong class="val teal">{{ monthlyBilledGb }} GB/月</strong>
        </div>
      </div>
      <p class="gy-res-advice">{{ recommendationTier }}</p>
      <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">
        <a href="/tools/budget-calculator" class="gy-btn gy-btn-primary" style="font-size:0.82rem; padding:6px 12px;">去匹配对应预算套餐</a>
        <a href="/pricing/value" class="gy-btn gy-btn-outline" style="font-size:0.82rem; padding:6px 12px;">了解流量倍率规则</a>
      </div>
    </div>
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

.gy-calc-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.gy-calc-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 0.83rem;
  color: #334155;
}

.gy-calc-field input,
.gy-calc-field select {
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.9rem;
  color: #0f2942;
}

.gy-calc-result {
  margin-top: 16px;
  padding: 16px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
}

.gy-res-nums {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.gy-res-nums .lbl {
  display: block;
  font-size: 0.78rem;
  color: #64748b;
}

.gy-res-nums .val {
  font-size: 1.4rem;
  font-family: var(--gy-mono);
  color: #0f2942;
}

.gy-res-nums .val.teal {
  color: #0d9488;
}

.gy-res-advice {
  margin: 10px 0 4px;
  font-size: 0.88rem;
  color: #1e293b;
}
</style>
