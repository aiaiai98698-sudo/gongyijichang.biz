<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  brandName: string
  affiliateUrl: string
  promoCode?: string
  promoNote?: string
  isPrimary?: boolean
  isHistorical?: boolean
  compact?: boolean
}>()

const copied = ref(false)

const copyCode = async () => {
  if (!props.promoCode || props.promoCode.includes('未提供')) return
  const cleanCode = props.promoCode.split('/')[0].replace(/（.*?）/g, '').trim()
  try {
    await navigator.clipboard.writeText(cleanCode)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="gy-cta-box" :class="{ compact, historical: isHistorical }">
    <div class="gy-cta-top">
      <div>
        <div class="gy-cta-title">
          <span v-if="isPrimary" class="gy-chip gy-chip-teal">第一主推品牌</span>
          <span v-else-if="isHistorical" class="gy-chip gy-chip-warn">历史档案入口</span>
          <span v-else class="gy-chip gy-chip-navy">推广注册参考入口</span>
          <strong>{{ brandName }}</strong>
        </div>
        <p v-if="promoNote && !compact" class="gy-cta-note">{{ promoNote }}</p>
      </div>
      <div class="gy-cta-actions">
        <button
          v-if="promoCode && !promoCode.includes('未提供')"
          type="button"
          class="gy-btn gy-btn-outline"
          @click="copyCode"
        >
          <span>优惠码：<code>{{ promoCode }}</code></span>
          <span class="gy-copy-tag">{{ copied ? '已复制' : '复制' }}</span>
        </button>
        <a
          :href="affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="gy-btn"
          :class="isPrimary ? 'gy-btn-teal' : 'gy-btn-primary'"
        >
          {{ isHistorical ? '查看历史入口（不保证当前有效）' : `前往 ${brandName} 官网注册` }} ↗
        </a>
      </div>
    </div>
    <p class="gy-cta-disclosure">
      本站部分链接含推广关系。用户通过这些链接注册或购买，可能为本站带来佣金。商业合作不代表本站独立实测排名。
    </p>
  </div>
</template>

<style scoped>
.gy-cta-box {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-left: 4px solid #0f2942;
  border-radius: 12px;
  padding: 16px 18px;
  margin: 16px 0;
}

.gy-cta-box.historical {
  border-left-color: #c2410c;
  background: #fff7ed;
}

.gy-cta-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.gy-cta-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  color: #0f2942;
}

.gy-cta-note {
  margin: 6px 0 0;
  font-size: 0.85rem;
  color: #475569;
}

.gy-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gy-copy-tag {
  font-size: 0.75rem;
  color: #0d9488;
  font-weight: 700;
}

.gy-cta-disclosure {
  margin: 10px 0 0;
  padding-top: 8px;
  border-top: 1px dashed #cbd5e1;
  font-size: 0.78rem;
  color: #64748b;
}
</style>
