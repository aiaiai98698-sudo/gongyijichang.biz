<script setup lang="ts">
import type { Brand } from '../../../data/types'

defineProps<{
  brand: Brand
}>()
</script>

<template>
  <section class="gy-observatory">
    <div class="gy-obs-head">
      <div class="gy-obs-title">
        <span class="gy-dot" :style="{ background: brand.accentColor }"></span>
        <span>{{ brand.name }} · Network Path Observatory（资料架构示意）</span>
      </div>
      <span class="gy-obs-tag">{{ brand.protocols.join(' / ') }}</span>
    </div>

    <div class="gy-topo-svg-wrap">
      <svg viewBox="0 0 820 190" class="gy-topo-svg" role="img" :aria-label="`${brand.name} 线路架构示意图`">
        <defs>
          <marker id="gy-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
          </marker>
        </defs>

        <!-- Node 1: User Device -->
        <rect x="14" y="42" width="165" height="96" rx="12" fill="#102033" stroke="#334155" stroke-width="1.5" />
        <text x="96" y="70" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="monospace">01 · USER CLIENT</text>
        <text x="96" y="96" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">用户设备与客户端</text>
        <text x="96" y="118" text-anchor="middle" fill="#38bdf8" font-size="11">{{ brand.clientMode === 'proprietary-only' ? '专属客户端' : brand.clientMode === 'dual' ? '自研 / 第三方订阅' : '客户端待核实' }}</text>

        <!-- Link 1 -->
        <line x1="179" y1="90" x2="232" y2="90" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#gy-arrow)" />
        <text x="205" y="78" text-anchor="middle" fill="#94a3b8" font-size="10">加密接入</text>

        <!-- Node 2: Transit -->
        <rect x="236" y="34" width="210" height="112" rx="12" fill="#0f2942" :stroke="brand.accentColor" stroke-width="2" />
        <text x="341" y="64" text-anchor="middle" fill="#bae6fd" font-size="11" font-family="monospace">02 · TRANSIT / LINE</text>
        <text x="341" y="92" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="700">国内入口与中转专线</text>
        <text x="341" y="116" text-anchor="middle" fill="#2dd4bf" font-size="11">{{ brand.lineType.slice(0, 22) }}</text>

        <!-- Link 2 (Dedicated line thick bar) -->
        <line x1="446" y1="90" x2="508" y2="90" stroke="#14b8a6" stroke-width="4" marker-end="url(#gy-arrow)" />
        <text x="477" y="76" text-anchor="middle" fill="#5eead4" font-size="10" font-weight="700">跨境通道</text>

        <!-- Node 3: Exit & Services -->
        <rect x="512" y="34" width="292" height="112" rx="12" fill="#102033" stroke="#334155" stroke-width="1.5" />
        <text x="658" y="64" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="monospace">03 · EXIT REGIONS &amp; DEST</text>
        <text x="658" y="92" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">海外落地节点与目标服务</text>
        <text x="658" y="116" text-anchor="middle" fill="#cbd5e1" font-size="11">{{ brand.lineRegions.slice(0, 5).join(' · ') }}</text>
      </svg>
    </div>

    <div class="gy-topo-details">
      <div><strong>入口端：</strong>{{ brand.topology.entryDescription }}</div>
      <div><strong>传输描述：</strong>{{ brand.topology.transitDescription }}</div>
      <div><strong>落地节点：</strong>{{ brand.topology.exitDescription }}</div>
    </div>

    <div class="gy-obs-disclaimer">
      <strong>架构示意说明：</strong>{{ brand.topology.architectureNote }}（本图严格依据品牌公开资料绘制，不代表已经过底层物理路由抓包核实的真实机房结构。）
    </div>
  </section>
</template>

<style scoped>
.gy-dot { width: 9px; height: 9px; border-radius: 50%; display: inline-block; }

.gy-topo-svg-wrap {
  width: 100%;
  overflow-x: auto;
}

.gy-topo-svg {
  width: 100%;
  min-width: 620px;
  height: auto;
  display: block;
}

.gy-topo-details {
  display: grid;
  gap: 6px;
  margin-top: 12px;
  padding: 12px;
  background: rgba(16, 32, 51, 0.72);
  border-radius: 10px;
  font-size: 0.82rem;
  color: #cbd5e1;
}

.gy-topo-details strong {
  color: #f8fafc;
}
</style>
