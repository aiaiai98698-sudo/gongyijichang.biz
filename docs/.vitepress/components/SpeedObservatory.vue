<script setup lang="ts">
import { computed } from 'vue'
import type { Brand } from '../../../data/types'

const props = defineProps<{
  brand: Brand
}>()

const maxMbps = computed(() => {
  const vals = props.brand.speedTests.records
    .map((r) => r.downloadMbps || 0)
  return Math.max(600, ...vals)
})

const latencyColor = (ms: number | null) => {
  if (ms === null) return '#94a3b8'
  if (ms <= 50) return '#2dd4bf'
  if (ms <= 90) return '#38bdf8'
  return '#fbbf24'
}

const barWidth = (mbps: number | null) => {
  if (!mbps) return '0%'
  return `${Math.min(100, Math.max(4, Math.round((mbps / maxMbps.value) * 100)))}%`
}
</script>

<template>
  <section class="gy-observatory" :style="{ '--brand-accent': brand.accentColor }">
    <div class="gy-obs-head">
      <div class="gy-obs-title">
        <span class="gy-dot" :style="{ background: brand.speedTests.hasData ? '#f59e0b' : '#64748b' }"></span>
        <span>{{ brand.name }} · Performance Monitoring Record</span>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px;">
        <span class="gy-obs-tag">{{ brand.speedTests.hasData ? 'Historical Record' : 'Not Tested' }}</span>
        <span class="gy-obs-tag">{{ brand.speedTests.testDate }}</span>
      </div>
    </div>

    <div class="gy-obs-meta-grid">
      <div><span class="k">数据来源：</span><span class="v">{{ brand.speedTests.sourceLabel }}</span></div>
      <div><span class="k">测试时段：</span><span class="v">{{ brand.speedTests.timeWindow }}</span></div>
      <div><span class="k">测速工具 / 客户端：</span><span class="v">未附工具与原始截图（非本站实测）</span></div>
      <div><span class="k">丢包 / 上传：</span><span class="v">资料未提供（不显示虚假数值）</span></div>
    </div>

    <div v-if="brand.speedTests.hasData && brand.speedTests.records.length" class="gy-speed-rows">
      <div v-for="rec in brand.speedTests.records" :key="rec.region" class="gy-speed-row">
        <div class="gy-speed-top">
          <span class="gy-region">{{ rec.region }}节点</span>
          <div class="gy-metrics">
            <span class="gy-metric" :style="{ color: latencyColor(rec.latencyMs) }">
              延迟 {{ rec.latencyMs !== null ? `${rec.latencyMs} ms` : '—' }}
            </span>
            <span class="gy-metric">
              下载 {{ rec.downloadMbps !== null ? `${rec.downloadMbps} Mbps` : '—' }}
            </span>
          </div>
        </div>
        <div class="gy-bar-track">
          <div
            class="gy-bar-fill"
            :style="{
              width: barWidth(rec.downloadMbps),
              background: `linear-gradient(90deg, ${brand.accentColor}, #14b8a6)`
            }"
          ></div>
        </div>
      </div>
    </div>

    <div v-else-if="brand.speedTests.textSummary" class="gy-speed-text-summary">
      <strong>历史测试文字摘要：</strong>{{ brand.speedTests.textSummary }}
    </div>

    <div v-else class="gy-speed-empty">
      暂无可靠测速记录：原档案未提供逐地区延迟、下载速度或有效测试截图，本站严禁生成示例或虚假测速数据。
    </div>

    <div class="gy-obs-disclaimer">
      <strong>数据口径警示：</strong>{{ brand.speedTests.disclaimer }}
    </div>
  </section>
</template>

<style scoped>
.gy-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  display: inline-block;
}

.gy-obs-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 8px 16px;
  font-size: 0.8rem;
  margin-bottom: 16px;
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(16, 32, 51, 0.72);
  border: 1px solid #1e3a5f;
}

.gy-obs-meta-grid .k { color: #94a3b8; }
.gy-obs-meta-grid .v { color: #e2e8f0; font-family: var(--gy-mono); }

.gy-speed-rows {
  display: grid;
  gap: 12px;
}

.gy-speed-row {
  padding: 10px 12px;
  border-radius: 10px;
  background: rgba(16, 32, 51, 0.6);
  border: 1px solid rgba(51, 65, 85, 0.7);
}

.gy-speed-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 7px;
}

.gy-region {
  font-weight: 700;
  color: #f8fafc;
  font-size: 0.9rem;
}

.gy-metrics {
  display: flex;
  gap: 14px;
  font-family: var(--gy-mono);
  font-size: 0.84rem;
  color: #e2e8f0;
}

.gy-bar-track {
  height: 7px;
  border-radius: 999px;
  background: #1e293b;
  overflow: hidden;
}

.gy-bar-fill {
  height: 100%;
  border-radius: 999px;
}

.gy-speed-empty, .gy-speed-text-summary {
  padding: 16px;
  border-radius: 10px;
  background: rgba(16, 32, 51, 0.75);
  border: 1px dashed #334155;
  color: #cbd5e1;
  font-size: 0.86rem;
  line-height: 1.6;
}
</style>
