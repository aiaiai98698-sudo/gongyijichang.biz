<script setup lang="ts">
import { ref, computed } from 'vue'
import { proxyClients } from '../../../data/clients'
import type { PlatformId } from '../../../data/types'

const platform = ref<'all' | PlatformId>('all')
const protocol = ref<'all' | 'VLESS' | 'Trojan' | 'Shadowsocks' | 'Hysteria 2'>('all')
const subFormat = ref<'all' | 'Clash YAML' | 'Base64' | 'sing-box JSON'>('all')

const filteredClients = computed(() => {
  return proxyClients.filter((c) => {
    if (platform.value !== 'all' && !c.platforms.includes(platform.value)) return false
    if (protocol.value !== 'all' && !c.protocols.includes(protocol.value)) return false
    if (subFormat.value !== 'all' && !c.subscriptionFormats.some((f) => f.includes(subFormat.value))) return false
    return true
  })
})
</script>

<template>
  <div class="gy-tool-card">
    <h3 style="margin-top:0;">客户端、系统与协议兼容性查询</h3>
    <div class="gy-cc-filters">
      <select v-model="platform" aria-label="操作系统">
        <option value="all">全部操作系统</option>
        <option value="windows">Windows</option>
        <option value="android">Android</option>
        <option value="ios">iPhone / iPad (iOS)</option>
        <option value="macos">macOS</option>
        <option value="linux">Linux</option>
        <option value="openwrt">OpenWrt 软路由</option>
      </select>
      <select v-model="protocol" aria-label="机场协议">
        <option value="all">全部协议</option>
        <option value="VLESS">VLESS</option>
        <option value="Trojan">Trojan</option>
        <option value="Shadowsocks">Shadowsocks</option>
        <option value="Hysteria 2">Hysteria 2</option>
      </select>
      <select v-model="subFormat" aria-label="订阅格式">
        <option value="all">全部订阅格式</option>
        <option value="Clash YAML">Clash / Mihomo YAML</option>
        <option value="Base64">Base64 通用订阅</option>
        <option value="sing-box JSON">sing-box JSON</option>
      </select>
    </div>

    <div class="gy-cc-list">
      <div v-for="c in filteredClients" :key="c.id" class="gy-cc-item">
        <div class="gy-cc-top">
          <div>
            <a v-if="c.hasDedicatedPage" :href="`/clients/${c.slug}`" class="gy-cc-name">{{ c.name }}</a>
            <strong v-else class="gy-cc-name">{{ c.name }}</strong>
            <span class="gy-cc-cores">内核：{{ c.cores.join(' / ') }}</span>
          </div>
          <span
            class="gy-chip"
            :class="c.maintenanceStatus === 'caution' ? 'gy-chip-warn' : 'gy-chip-teal'"
          >
            {{ c.maintenanceStatus === 'caution' ? '需核实/注意风险' : '资料可核实' }}
          </span>
        </div>
        <p class="gy-cc-pos">{{ c.positioning }}</p>
        <div class="gy-cc-tags">
          <span><strong>支持平台：</strong>{{ c.platformLabels.join(' · ') }}</span>
          <span><strong>协议：</strong>{{ c.protocols.join(' / ') }}</span>
          <span><strong>订阅：</strong>{{ c.subscriptionFormats.join(' / ') }}</span>
          <span><strong>条件与限制：</strong>{{ c.requirements }}</span>
        </div>
        <div v-if="c.maintenanceStatus === 'caution'" class="gy-cc-caution">
          {{ c.maintenanceNote }}
        </div>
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

.gy-cc-filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.gy-cc-filters select {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #f8fafc;
}

.gy-cc-list {
  display: grid;
  gap: 12px;
}

.gy-cc-item {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px;
  background: #f8fafc;
}

.gy-cc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.gy-cc-name {
  font-size: 1rem;
  font-weight: 700;
  color: #0f2942;
  margin-right: 10px;
}

.gy-cc-cores {
  font-size: 0.78rem;
  color: #64748b;
  font-family: var(--gy-mono);
}

.gy-cc-pos {
  margin: 6px 0;
  font-size: 0.86rem;
  color: #334155;
}

.gy-cc-tags {
  display: grid;
  gap: 3px;
  font-size: 0.8rem;
  color: #475569;
}

.gy-cc-caution {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #9a3412;
  font-size: 0.8rem;
}
</style>
