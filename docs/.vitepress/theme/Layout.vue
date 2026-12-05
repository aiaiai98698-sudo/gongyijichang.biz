<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'

const { Layout } = DefaultTheme
const { frontmatter, page } = useData()
const route = useRoute()

const progress = ref(0)
const showBackToTop = ref(false)
const readingMinutes = ref(0)

const updateProgress = () => {
  if (typeof window === 'undefined') return
  showBackToTop.value = window.scrollY > 480
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  if (docHeight <= 0) {
    progress.value = 0
    return
  }
  const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100))
  progress.value = Math.round(pct)
}

const updateReadingMinutes = () => {
  if (typeof document === 'undefined') return
  const el = document.querySelector('.vp-doc')
  if (!el) {
    readingMinutes.value = 0
    return
  }
  const text = (el.textContent || '').replace(/\s+/g, '')
  if (!text) {
    readingMinutes.value = 0
    return
  }
  readingMinutes.value = Math.max(1, Math.round(text.length / 450))
}

const scrollToTop = () => {
  if (typeof window === 'undefined') return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

watch(
  () => route.path,
  async () => {
    await nextTick()
    updateProgress()
    updateReadingMinutes()
  }
)

onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true })
  updateProgress()
  updateReadingMinutes()
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateProgress)
  }
})

const sectionNameMap: Record<string, string> = {
  recommend: '机场推荐',
  free: '公益与免费',
  brands: '机场品牌库',
  reviews: '深度评测',
  pricing: '价格与套餐',
  nodes: '节点与线路',
  protocols: '代理协议',
  benchmarks: '测评与数据',
  clients: '客户端与教程',
  troubleshooting: '故障排查',
  risk: '风险情报',
  tools: '工具中心',
  articles: '深度实战文章',
  about: '关于与声明'
}

const breadcrumbs = computed(() => {
  const path = route.path.replace(/\.html$/, '')
  const segments = path.split('/').filter(Boolean)
  const items = [{ label: '首页', link: '/' }]
  if (segments.length > 0) {
    const first = segments[0]
    items.push({
      label: sectionNameMap[first] || first,
      link: `/${first}/`
    })
  }
  if (segments.length > 1) {
    items.push({
      label: frontmatter.value.shortTitle || frontmatter.value.title || page.value.title || segments[segments.length - 1],
      link: ''
    })
  }
  return items
})

const formatMetaDate = (val: unknown): string => {
  if (!val) return '2026-12-04'
  if (val instanceof Date) return val.toISOString().slice(0, 10)
  const str = String(val)
  return /^\d{4}-\d{2}-\d{2}/.test(str) ? str.slice(0, 10) : str
}

const isHome = computed(() => frontmatter.value.layout === 'page' || route.path === '/' || route.path === '/index.html')
</script>

<template>
  <div class="gy-progress-bar" :style="{ width: `${progress}%` }" aria-hidden="true"></div>
  <Layout>
    <template #doc-before>
      <div v-if="!isHome" class="gy-doc-header" data-pagefind-ignore>
        <nav class="gy-breadcrumbs" aria-label="面包屑导航">
          <template v-for="(item, idx) in breadcrumbs" :key="idx">
            <span v-if="idx > 0" aria-hidden="true">/</span>
            <a v-if="item.link && idx < breadcrumbs.length - 1" :href="item.link">{{ item.label }}</a>
            <span v-else>{{ item.label }}</span>
          </template>
        </nav>
        <div class="gy-meta-strip">
          <span class="gy-meta-badge">{{ frontmatter.sectionBadge || '开放知识观察站' }}</span>
          <span v-if="frontmatter.provenance" class="gy-meta-badge teal">{{ frontmatter.provenance }}</span>
          <span class="gy-meta-pill">核实日期：{{ formatMetaDate(frontmatter.verifiedDate) }}</span>
          <span class="gy-meta-pill">最近更新：{{ formatMetaDate(frontmatter.updatedDate) }}</span>
          <span v-if="readingMinutes > 0" class="gy-meta-pill">预计阅读：约 {{ readingMinutes }} 分钟</span>
        </div>
      </div>
    </template>

    <template #doc-after>
      <FaqSection v-if="!isHome" />
      <div v-if="!isHome" data-pagefind-ignore>
        <RelatedKnowledgeHub />
      </div>
      <div v-if="!isHome" class="gy-doc-footer-notice" data-pagefind-ignore>
        <div>
          <strong>网站独立性与商业披露声明：</strong>
          公益机场（gongyijichang.biz）是独立的中文网络知识与品牌资料整理平台，<strong>不等于机场服务商</strong>，不代表任何政府或公益机构，也不直接提供免费代理节点或订阅链接。本站部分页面包含商业推广链接（含第一主推品牌光速云），通过这些链接注册或购买可能为本站带来佣金。<strong>商业展示顺序与推广合作不代表独立测速或性能第一。</strong>
        </div>
        <div style="margin-top: 8px;">
          勘误与商务联系 Telegram：<a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">@XXFF555333</a> ·
          <a href="/about/disclaimer">查看完整免责与声明</a> ·
          <a href="/about/sitemap">HTML 网站地图</a>
        </div>
      </div>
    </template>
  </Layout>
  <button
    v-show="showBackToTop"
    type="button"
    class="gy-back-to-top"
    data-pagefind-ignore
    aria-label="返回顶部"
    @click="scrollToTop"
  >
    ↑ 返回顶部
  </button>
</template>
