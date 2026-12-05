<script setup lang="ts">
import { computed } from 'vue'
import type { Brand, ServiceUnlockStatus } from '../../../data/types'

const props = defineProps<{
  brand: Brand
}>()

const aiItems = computed(() => props.brand.unlockMatrix.items.filter((i) => i.category === 'AI'))
const streamItems = computed(() => props.brand.unlockMatrix.items.filter((i) => i.category === 'Streaming'))

const statusBadge = (status: ServiceUnlockStatus) => {
  switch (status) {
    case 'Available':
      return { text: 'Available', dot: '#10b981', cls: 'st-ok' }
    case 'Vendor Data':
      return { text: 'Vendor Data', dot: '#38bdf8', cls: 'st-vendor' }
    case 'Partial':
      return { text: 'Partial (视节点)', dot: '#f59e0b', cls: 'st-partial' }
    case 'Historical Record':
      return { text: 'Historical Record', dot: '#a78bfa', cls: 'st-hist' }
    case 'Unavailable':
      return { text: 'Unavailable', dot: '#ef4444', cls: 'st-fail' }
    default:
      return { text: 'Not Tested', dot: '#64748b', cls: 'st-none' }
  }
}
</script>

<template>
  <section class="gy-observatory">
    <div class="gy-obs-head">
      <div class="gy-obs-title">
        <span class="gy-dot" :style="{ background: brand.accentColor }"></span>
        <span>{{ brand.name }} · Service Availability Matrix (AI &amp; 流媒体)</span>
      </div>
      <span class="gy-obs-tag">{{ brand.unlockMatrix.sourceLabel }}</span>
    </div>

    <div class="gy-matrix-section">
      <div class="gy-matrix-label">AI 生产力工具（ChatGPT / Claude / Gemini）</div>
      <div class="gy-matrix-grid">
        <div v-for="item in aiItems" :key="item.service" class="gy-matrix-cell">
          <div class="gy-cell-top">
            <span class="gy-service-name">{{ item.service }}</span>
            <span class="gy-st-pill" :class="statusBadge(item.status).cls">
              <span class="gy-st-dot" :style="{ background: statusBadge(item.status).dot }"></span>
              {{ statusBadge(item.status).text }}
            </span>
          </div>
          <div class="gy-cell-detail">{{ item.detail }}</div>
        </div>
      </div>
    </div>

    <div class="gy-matrix-section" style="margin-top: 16px;">
      <div class="gy-matrix-label">主流流媒体与社交平台（Netflix / Disney+ / YouTube / HBO Max / TikTok / Spotify）</div>
      <div class="gy-matrix-grid">
        <div v-for="item in streamItems" :key="item.service" class="gy-matrix-cell">
          <div class="gy-cell-top">
            <span class="gy-service-name">{{ item.service }}</span>
            <span class="gy-st-pill" :class="statusBadge(item.status).cls">
              <span class="gy-st-dot" :style="{ background: statusBadge(item.status).dot }"></span>
              {{ statusBadge(item.status).text }}
            </span>
          </div>
          <div class="gy-cell-detail">{{ item.detail }}</div>
        </div>
      </div>
    </div>

    <div class="gy-obs-disclaimer">
      <strong>状态说明：</strong>{{ brand.unlockMatrix.disclaimer }}
      （<code>Vendor Data</code> 仅表示品牌或已有文档记载，<code>Not Tested</code> 表示缺少逐项测试记录，均不冒充本站独立实时解锁证明。）
    </div>
  </section>
</template>

<style scoped>
.gy-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }

.gy-matrix-label {
  font-size: 0.78rem;
  font-family: var(--gy-mono);
  color: #94a3b8;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.gy-matrix-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

@media (max-width: 720px) {
  .gy-matrix-grid {
    grid-template-columns: 1fr;
  }
}

.gy-matrix-cell {
  background: rgba(16, 32, 51, 0.75);
  border: 1px solid #1e3a5f;
  border-radius: 10px;
  padding: 11px 12px;
}

.gy-cell-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
}

.gy-service-name {
  font-weight: 700;
  color: #f8fafc;
  font-size: 0.9rem;
}

.gy-st-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--gy-mono);
  font-size: 0.7rem;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.8);
  color: #e2e8f0;
  border: 1px solid #334155;
}

.gy-st-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.st-vendor { border-color: rgba(56, 189, 248, 0.45); color: #bae6fd; }
.st-partial { border-color: rgba(245, 158, 11, 0.45); color: #fde68a; }
.st-hist { border-color: rgba(167, 139, 250, 0.45); color: #ddd6fe; }
.st-fail { border-color: rgba(239, 68, 68, 0.45); color: #fecaca; }
.st-none { border-color: rgba(100, 116, 139, 0.45); color: #94a3b8; }

.gy-cell-detail {
  margin-top: 6px;
  font-size: 0.77rem;
  color: #94a3b8;
  line-height: 1.45;
}
</style>
