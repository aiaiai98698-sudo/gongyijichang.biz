<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

interface RawFaq {
  q?: string
  question?: string
  a?: string
  answer?: string
}

const { frontmatter } = useData()

const items = computed(() => {
  const raw = frontmatter.value?.faqs
  if (!Array.isArray(raw)) return []
  return raw
    .map((f: RawFaq) => ({
      q: String(f?.q || f?.question || '').trim(),
      a: String(f?.a || f?.answer || '').trim()
    }))
    .filter((f) => Boolean(f.q && f.a))
})
</script>

<template>
  <section v-if="items.length > 0" class="gy-faq-section" aria-label="本页常见问题快速解答">
    <h2 class="gy-faq-heading">本页常见问题快速解答（FAQ）</h2>
    <div class="gy-faq-list">
      <details v-for="(item, idx) in items" :key="idx" class="gy-faq-item" open>
        <summary class="gy-faq-q">{{ item.q }}</summary>
        <p class="gy-faq-a">{{ item.a }}</p>
      </details>
    </div>
  </section>
</template>

<style scoped>
.gy-faq-section {
  margin-top: 28px;
  padding: 20px 22px;
  border-radius: 14px;
  background: var(--gy-surface);
  border: 1px solid var(--gy-border);
}

.gy-faq-heading {
  margin: 0 0 14px;
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--gy-navy);
}

.gy-faq-list {
  display: grid;
  gap: 10px;
}

.gy-faq-item {
  border: 1px solid var(--gy-border);
  border-radius: 10px;
  background: var(--gy-bg);
  padding: 10px 14px;
}

.gy-faq-item[open] {
  border-color: var(--gy-teal-border);
  background: #ffffff;
}

.gy-faq-q {
  cursor: pointer;
  font-weight: 600;
  font-size: 0.94rem;
  line-height: 1.5;
  color: var(--gy-navy);
  list-style: none;
}

.gy-faq-q::-webkit-details-marker {
  display: none;
}

.gy-faq-q::before {
  content: 'Q：';
  color: var(--gy-teal);
  font-weight: 700;
}

.gy-faq-a {
  margin: 8px 0 2px;
  padding-top: 8px;
  border-top: 1px dashed var(--gy-border);
  font-size: 0.9rem;
  line-height: 1.72;
  color: var(--gy-ink-soft);
}
</style>
