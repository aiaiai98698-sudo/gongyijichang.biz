<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  color?: string
  size?: number
}>()

const monogram = computed(() => {
  const clean = props.name.replace(/[（）()·\s]/g, '')
  return clean.slice(0, 2).toUpperCase()
})

const bgColor = computed(() => props.color || '#0f2942')
const px = computed(() => props.size || 44)
</script>

<template>
  <svg
    :width="px"
    :height="px"
    viewBox="0 0 48 48"
    role="img"
    :aria-label="`${name} 品牌标识`"
    style="flex-shrink: 0; border-radius: 12px;"
  >
    <rect width="48" height="48" rx="12" :fill="bgColor" />
    <circle cx="38" cy="10" r="10" fill="#ffffff" fill-opacity="0.1" />
    <rect x="2" y="2" width="44" height="44" rx="10" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1" fill="none" />
    <text
      x="24"
      y="29"
      text-anchor="middle"
      fill="#ffffff"
      font-family="system-ui, -apple-system, 'PingFang SC', sans-serif"
      font-size="16"
      font-weight="700"
    >
      {{ monogram }}
    </text>
  </svg>
</template>
