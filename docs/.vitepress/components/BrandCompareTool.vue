<script setup lang="ts">
import { ref, computed } from 'vue'
import { brands } from '../../../data/brands'

const slotA = ref('guangsuyun')
const slotB = ref('muguang')
const slotC = ref('feimaoyun')
const slotD = ref('weifeng')

const selectedBrands = computed(() => {
  return [slotA.value, slotB.value, slotC.value, slotD.value]
    .filter((s, i, arr) => s && s !== 'none' && arr.indexOf(s) === i)
    .map((s) => brands.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
})
</script>

<template>
  <div class="gy-tool-card">
    <h3 style="margin-top:0;">多品牌参数横向对比工具（33 家统一数据源）</h3>
    <div class="gy-pk-selectors">
      <select v-model="slotA" aria-label="对比品牌 A">
        <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
      <select v-model="slotB" aria-label="对比品牌 B">
        <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
      <select v-model="slotC" aria-label="对比品牌 C">
        <option value="none">（不选第 3 家）</option>
        <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
      <select v-model="slotD" aria-label="对比品牌 D">
        <option value="none">（不选第 4 家）</option>
        <option v-for="b in brands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
    </div>

    <div style="overflow-x:auto;">
      <table>
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.slug">
              <a :href="`/brands/${b.slug}`">{{ b.name }}</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>档案状态 / 完整度</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.archiveStatusLabel }}（{{ b.completeness }}）</td>
          </tr>
          <tr>
            <td><strong>运营时间(资料)</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.establishedYear }}</td>
          </tr>
          <tr>
            <td><strong>月付入门</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.monthlyEntryPrice ? `¥${b.monthlyEntryPrice}/月起` : '未提供完整表' }}</td>
          </tr>
          <tr>
            <td><strong>年付总价与折算</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">
              {{ b.annualEntryPrice ? `¥${b.annualEntryPrice}/年 (约 ¥${b.annualEntryMonthlyEq}/月)` : b.annualEntryMonthlyEq ? `折约 ¥${b.annualEntryMonthlyEq}/月(总价待补)` : '暂无' }}
            </td>
          </tr>
          <tr>
            <td><strong>一次性不限时</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.oneTimeEntryPrice ? `¥${b.oneTimeEntryPrice} 起` : '无记录' }}</td>
          </tr>
          <tr>
            <td><strong>线路与协议</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.lineType }} ｜ {{ b.protocols.join('/') }}</td>
          </tr>
          <tr>
            <td><strong>客户端支持</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">{{ b.clientModeLabel }}</td>
          </tr>
          <tr>
            <td><strong>优惠码</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug"><code>{{ b.promoCode }}</code></td>
          </tr>
          <tr>
            <td><strong>历史测速记录</strong></td>
            <td v-for="b in selectedBrands" :key="b.slug">
              <span v-if="b.speedTests.hasData && b.speedTests.records[0]">
                香港 {{ b.speedTests.records[0].latencyMs }}ms / {{ b.speedTests.records[0].downloadMbps }}Mbps (非晚高峰文字记录)
              </span>
              <span v-else>暂无逐地区测速记录</span>
            </td>
          </tr>
        </tbody>
      </table>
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

.gy-pk-selectors {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.gy-pk-selectors select {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #0f2942;
  background: #f8fafc;
  color: #0f2942;
  font-weight: 600;
}
</style>
