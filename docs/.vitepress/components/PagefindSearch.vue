<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { brands } from '../../../data/brands'
import { proxyClients } from '../../../data/clients'

interface SearchHit {
  url: string
  title: string
  excerpt: string
  tag: string
}

const props = defineProps<{
  placeholder?: string
  compact?: boolean
}>()

const query = ref('')
const loading = ref(false)
const engineMode = ref<'idle' | 'pagefind' | 'fallback'>('idle')
const results = ref<SearchHit[]>([])

const quickSuggestions = ['光速云', '公益机场', '免费机场', 'Clash Verge Rev', 'Shadowrocket', '香港节点', 'IEPL', '订阅失败']

const staticTopics: SearchHit[] = [
  { url: '/recommend/', title: '机场推荐与机场VPN综合指南', excerpt: '如何理性挑选机场服务、商业推荐与实测差异说明', tag: '专题' },
  { url: '/free/what-is-gongyi', title: '公益机场是什么？公益性质与商业推广边界', excerpt: '解释公益机场概念、公开节点与消费误区', tag: '科普' },
  { url: '/free/free-airports', title: '免费机场与免费节点风险分析', excerpt: '免费试用机制、隐私隐患与低预算替代方案', tag: '科普' },
  { url: '/nodes/', title: '机场节点知识百科：地区、倍率与专线', excerpt: '香港/日本/台湾/新加坡/美国节点与倍率含义', tag: '节点' },
  { url: '/nodes/iepl', title: 'IEPL 线路与 IPLC 专线技术解析', excerpt: '跨境内网专线抗 QoS 原理与常见套餐口径', tag: '线路' },
  { url: '/protocols/vless', title: 'VLESS 与 Reality 协议技术说明', excerpt: '2026 主流轻量代理协议对比与客户端支持', tag: '协议' },
  { url: '/benchmarks/', title: '机场测评方法论与历史测速说明', excerpt: '晚高峰测试、延迟丢包与非晚高峰历史数据界限', tag: '测评' },
  { url: '/clients/subscription-guide', title: '机场订阅导入与通用转换教程', excerpt: 'Clash YAML / Base64 / sing-box 订阅导入步骤', tag: '教程' },
  { url: '/troubleshooting/subscription-failed', title: '机场订阅失败与节点超时排查指南', excerpt: '拉取失败、DNS 污染与 Fake-IP 冲突排查清单', tag: '排错' },
  { url: '/risk/exit-scam', title: '机场跑路风险预防与月付对冲指南', excerpt: '识别跑路前兆、退款条款现实与安全习惯', tag: '风控' },
  { url: '/tools/price-compare', title: '机场套餐价格比较器', excerpt: '横向比较月付、年付总价与折算单价、一次性流量', tag: '工具' },
  { url: '/tools/budget-calculator', title: '套餐预算与流量计算器', excerpt: '根据每日使用量与月预算匹配已收录套餐', tag: '工具' }
]

const fallbackSearch = (q: string): SearchHit[] => {
  const term = q.trim().toLowerCase()
  if (!term) return []
  const hits: SearchHit[] = []

  for (const b of brands) {
    const haystack = `${b.name} ${b.englishName || ''} ${b.slug} ${b.lineType} ${b.protocols.join(' ')} ${b.lineRegions.join(' ')} ${b.promoCode} ${b.summary}`.toLowerCase()
    if (haystack.includes(term)) {
      hits.push({
        url: `/brands/${b.slug}`,
        title: `${b.name} 品牌档案与套餐详情`,
        excerpt: b.entrySummary,
        tag: b.isPrimaryFeatured ? '第一主推' : b.archiveStatus === 'historical' ? '历史档案' : '品牌'
      })
    }
  }

  for (const c of proxyClients) {
    const haystack = `${c.name} ${c.alias || ''} ${c.platforms.join(' ')} ${c.cores.join(' ')} ${c.protocols.join(' ')} ${c.positioning}`.toLowerCase()
    if (haystack.includes(term)) {
      hits.push({
        url: c.hasDedicatedPage ? `/clients/${c.slug}` : `/clients/${c.platforms[0]}`,
        title: `${c.name}（${c.platformLabels.join(' / ')}）`,
        excerpt: c.positioning,
        tag: '客户端'
      })
    }
  }

  for (const t of staticTopics) {
    if (`${t.title} ${t.excerpt} ${t.tag}`.toLowerCase().includes(term)) {
      hits.push(t)
    }
  }

  return hits.slice(0, 14)
}

let pagefindModule: any = null

const runSearch = async (q: string) => {
  const trimmed = q.trim()
  if (!trimmed) {
    results.value = []
    engineMode.value = 'idle'
    return
  }

  loading.value = true
  try {
    if (!pagefindModule && typeof window !== 'undefined') {
      const pfPath = '/pagefind/pagefind.js'
      pagefindModule = await import(/* @vite-ignore */ pfPath)
      await pagefindModule.init()
    }
    if (pagefindModule) {
      const res = await pagefindModule.search(trimmed)
      const items = await Promise.all(
        res.results.slice(0, 12).map(async (r: any) => {
          const data = await r.data()
          return {
            url: data.url,
            title: data.meta?.title || data.url,
            excerpt: data.excerpt?.replace(/<[^>]+>/g, '') || '',
            tag: '全文索引'
          } as SearchHit
        })
      )
      results.value = items
      engineMode.value = 'pagefind'
      loading.value = false
      return
    }
  } catch {
    // Dev server or pre-index fallback
  }

  results.value = fallbackSearch(trimmed)
  engineMode.value = 'fallback'
  loading.value = false
}

let timer: ReturnType<typeof setTimeout> | null = null
watch(query, (val) => {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => runSearch(val), 180)
})

const applySuggestion = (word: string) => {
  query.value = word
}

const hasQuery = computed(() => query.value.trim().length > 0)
</script>

<template>
  <div class="gy-search-wrap" :class="{ compact }">
    <div class="gy-search-input-row">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
      <input
        v-model="query"
        type="search"
        class="gy-search-input"
        :placeholder="placeholder || '搜索品牌（如 光速云）、客户端（Clash Verge Rev）、节点（香港/IEPL）或报错...'"
        aria-label="全站搜索"
      />
      <button v-if="hasQuery" type="button" class="gy-clear-btn" @click="query = ''">清空</button>
    </div>

    <div class="gy-suggestions">
      <span class="gy-sug-label">高频检索：</span>
      <button
        v-for="word in quickSuggestions"
        :key="word"
        type="button"
        class="gy-sug-btn"
        @click="applySuggestion(word)"
      >
        {{ word }}
      </button>
    </div>

    <div v-if="hasQuery" class="gy-search-results">
      <div class="gy-results-bar">
        <span v-if="loading">正在检索全站索引...</span>
        <span v-else>
          找到 <strong>{{ results.length }}</strong> 条匹配结果
          <span class="gy-engine-badge">
            {{ engineMode === 'pagefind' ? 'Pagefind 全文引擎' : '结构化实时索引' }}
          </span>
        </span>
      </div>

      <div v-if="!loading && results.length === 0" class="gy-empty-search">
        未找到与“<strong>{{ query }}</strong>”匹配的内容。建议尝试：品牌名称（如 光速云、暮光加速）、协议（VLESS / Trojan）、系统（iOS / OpenWrt）或前往
        <a href="/brands/">全部 33 家品牌库</a> / <a href="/about/sitemap">HTML 网站地图</a>。
      </div>

      <ul v-else class="gy-hit-list">
        <li v-for="hit in results" :key="hit.url + hit.title" class="gy-hit-item">
          <a :href="hit.url" class="gy-hit-link">
            <div class="gy-hit-head">
              <span class="gy-chip gy-chip-navy">{{ hit.tag }}</span>
              <span class="gy-hit-title">{{ hit.title }}</span>
            </div>
            <p class="gy-hit-excerpt">{{ hit.excerpt }}</p>
            <span class="gy-hit-url">{{ hit.url }}</span>
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.gy-search-wrap {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: 0 6px 24px rgba(15, 41, 66, 0.06);
}

.gy-search-input-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  color: #475569;
}

.gy-search-input-row:focus-within {
  border-color: #0d9488;
  background: #ffffff;
  box-shadow: 0 0 0 3px rgba(13, 148, 136, 0.14);
}

.gy-search-input {
  flex: 1;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.96rem;
  color: #0f2942;
  min-width: 0;
}

.gy-clear-btn {
  border: none;
  background: #e2e8f0;
  color: #334155;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.78rem;
  cursor: pointer;
}

.gy-suggestions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
}

.gy-sug-label {
  font-size: 0.8rem;
  color: #64748b;
}

.gy-sug-btn {
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  color: #334155;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 0.78rem;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;
}

.gy-sug-btn:hover {
  border-color: #0d9488;
  color: #0f766e;
}

.gy-search-results {
  margin-top: 14px;
  border-top: 1px solid #e2e8f0;
  padding-top: 12px;
}

.gy-results-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.82rem;
  color: #475569;
  margin-bottom: 10px;
}

.gy-engine-badge {
  margin-left: 8px;
  font-family: var(--gy-mono);
  font-size: 0.72rem;
  background: #f1f5f9;
  padding: 2px 7px;
  border-radius: 6px;
  color: #0f2942;
}

.gy-empty-search {
  padding: 14px;
  background: #f8fafc;
  border-radius: 10px;
  font-size: 0.88rem;
  color: #475569;
}

.gy-hit-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
  max-height: 420px;
  overflow-y: auto;
}

.gy-hit-item {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  transition: border-color 0.15s;
}

.gy-hit-item:hover {
  border-color: #0d9488;
}

.gy-hit-link {
  display: block;
  padding: 10px 12px;
  text-decoration: none !important;
}

.gy-hit-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gy-hit-title {
  font-weight: 700;
  color: #0f2942;
  font-size: 0.94rem;
}

.gy-hit-excerpt {
  margin: 4px 0;
  font-size: 0.82rem;
  color: #475569;
  line-height: 1.5;
}

.gy-hit-url {
  font-family: var(--gy-mono);
  font-size: 0.74rem;
  color: #0d9488;
}
</style>
