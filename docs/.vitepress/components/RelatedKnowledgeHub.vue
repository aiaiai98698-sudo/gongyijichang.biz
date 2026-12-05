<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { getRelatedHubData } from '../../../data/topic-entity-relations'

const route = useRoute()

const hubData = computed(() => getRelatedHubData(route.path))
</script>

<template>
  <section
    v-if="hubData"
    class="gy-related-hub"
    data-related-links
    aria-label="所属专题与知识延伸导航"
  >
    <div v-if="hubData.parents.length > 0" class="gy-related-parents">
      <span class="gy-related-eyebrow">主题层级归属</span>
      <div class="gy-related-parent-links">
        <a
          v-for="p in hubData.parents"
          :key="p.url"
          :href="p.url"
          class="gy-parent-pill"
          :title="p.hint"
        >
          <span class="gy-pill-tag">{{ p.reason }}</span>
          <span class="gy-pill-title">{{ p.title }}</span>
        </a>
      </div>
    </div>

    <div v-if="hubData.recommendations.length > 0" class="gy-related-grid-wrap">
      <div class="gy-related-head">
        <h3>关联主题延伸与下一步决策</h3>
        <span class="gy-related-sub">基于本站知识图谱与实体关系自动生成（排除同页循环）</span>
      </div>
      <div class="gy-related-grid">
        <a
          v-for="item in hubData.recommendations"
          :key="item.url"
          :href="item.url"
          class="gy-related-card"
        >
          <div class="gy-related-card-top">
            <span class="gy-related-reason">{{ item.reason }}</span>
          </div>
          <div class="gy-related-card-title">{{ item.title }}</div>
          <p class="gy-related-card-hint">{{ item.hint }}</p>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gy-related-hub {
  margin-top: 32px;
  padding: 20px 22px;
  border-radius: 14px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.gy-related-parents {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding-bottom: 16px;
  margin-bottom: 16px;
  border-bottom: 1px solid #e2e8f0;
}

.gy-related-eyebrow {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #0f2942;
  background: #e0f2fe;
  padding: 3px 10px;
  border-radius: 999px;
}

.gy-related-parent-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gy-parent-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  text-decoration: none;
  font-size: 0.85rem;
  color: #0f2942;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.gy-parent-pill:hover {
  border-color: #0d9488;
  box-shadow: 0 2px 8px rgba(15, 41, 66, 0.08);
}

.gy-pill-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: #0f766e;
  background: #f0fdfa;
  padding: 1px 6px;
  border-radius: 4px;
}

.gy-pill-title {
  font-weight: 600;
}

.gy-related-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
}

.gy-related-head h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #0f2942;
}

.gy-related-sub {
  font-size: 0.78rem;
  color: #64748b;
}

.gy-related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 12px;
}

.gy-related-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 13px 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  text-decoration: none;
  color: inherit;
  transition: transform 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.gy-related-card:hover {
  transform: translateY(-2px);
  border-color: #0d9488;
  box-shadow: 0 4px 12px rgba(15, 41, 66, 0.07);
}

.gy-related-reason {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 600;
  color: #0c4a6e;
  background: #e0f2fe;
  padding: 2px 7px;
  border-radius: 4px;
}

.gy-related-card-title {
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.4;
  color: #0f2942;
}

.gy-related-card-hint {
  margin: 0;
  font-size: 0.79rem;
  line-height: 1.5;
  color: #475569;
}

@media (prefers-reduced-motion: reduce) {
  .gy-parent-pill,
  .gy-related-card {
    transition: none;
  }
  .gy-related-card:hover {
    transform: none;
  }
}
</style>
