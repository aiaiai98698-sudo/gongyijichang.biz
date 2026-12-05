<script setup lang="ts">
import { computed } from 'vue'
import { brands, brandBySlug, commercialRecommendedBrands } from '../../../data/brands'
import { proxyClients } from '../../../data/clients'
import PagefindSearch from './PagefindSearch.vue'
import BrandMonogram from './BrandMonogram.vue'
import AffiliateCta from './AffiliateCta.vue'
import SpeedObservatory from './SpeedObservatory.vue'
import NetworkTopology from './NetworkTopology.vue'

const guangsuyun = computed(() => brandBySlug('guangsuyun')!)
const topCommercial = computed(() => commercialRecommendedBrands.slice(0, 6))
const featuredClients = computed(() => proxyClients.slice(0, 7))
</script>

<template>
  <div class="gy-home">
    <!-- 1 & 2. Editorial Hero + Identity Banner -->
    <section class="gy-hero gy-reveal">
      <div class="gy-hero-inner">
        <div class="gy-hero-copy">
          <div class="gy-eyebrow">OPEN NETWORK KNOWLEDGE OBSERVATORY · 开放网络知识观察站</div>
          <h1 class="gy-hero-h1">公益机场｜中文机场服务开放资料库与消费决策平台</h1>
          <p class="gy-hero-lead">
            面向中文用户的独立信息整理与评测观察站：系统收录 <strong>33 家机场品牌档案</strong>、真实计费周期对比、<strong>24 款全平台代理客户端</strong>教程、免费与公益资源风险科普及节点线路百科。
          </p>
          <div class="gy-hero-disclosure">
            <strong>独立定位声明：</strong>本站是信息资料与评测平台，<strong>不等于机场服务商</strong>，不代表政府或公益机构，也不直接发放免费代理节点；商业推广位与客观资料展示严格区分。
          </div>
          <div class="gy-hero-cta-row">
            <a href="/brands/" class="gy-btn gy-btn-primary">检索 33 家品牌数据库</a>
            <a href="/free/what-is-gongyi" class="gy-btn gy-btn-teal">公益机场与免费风险指南</a>
            <a href="/tools/price-compare" class="gy-btn gy-btn-outline">套餐比价与预算工具</a>
          </div>
        </div>

        <aside class="gy-hero-stats gy-reveal gy-reveal-delay-1">
          <div class="gy-stat-box">
            <span class="num">33</span>
            <span class="lbl">已审计机场品牌档案</span>
          </div>
          <div class="gy-stat-box">
            <span class="num">24</span>
            <span class="lbl">全平台客户端资料</span>
          </div>
          <div class="gy-stat-box">
            <span class="num">6</span>
            <span class="lbl">覆盖系统及软路由生态</span>
          </div>
          <div class="gy-stat-box">
            <span class="num">100%</span>
            <span class="lbl">区分品牌宣传与独立实测</span>
          </div>
        </aside>
      </div>
    </section>

    <!-- 3. Core Full-site Search Section -->
    <section class="gy-sec gy-reveal gy-reveal-delay-2">
      <div class="gy-sec-head">
        <h2>全站资料检索</h2>
        <span>支持品牌名称、套餐优惠码、代理客户端、地区节点与故障错误检索</span>
      </div>
      <PagefindSearch />
    </section>

    <!-- 4. Primary Commercial Featured: 光速云 -->
    <section class="gy-sec gy-reveal gy-reveal-delay-3">
      <div class="gy-sec-head">
        <h2>第一主推商业品牌｜光速云（透明披露）</h2>
        <a href="/brands/guangsuyun">查看完整档案与 6 篇深度子专题 →</a>
      </div>
      <div class="gy-featured-gsy">
        <div class="gy-gsy-main">
          <div style="display:flex; align-items:center; gap:14px;">
            <BrandMonogram :name="guangsuyun.name" :color="guangsuyun.accentColor" :size="54" />
            <div>
              <span class="gy-chip gy-chip-teal">商业第 1 主推 · 2020 年运营(资料记载)</span>
              <h3 style="margin:6px 0 0; font-size:1.3rem; color:#0f2942;">光速云（IEPL / 部分套餐 IPLC · VLESS · 双端支持）</h3>
            </div>
          </div>
          <p class="gy-gsy-desc">{{ guangsuyun.summary }}</p>
          <div class="gy-gsy-pkgs">
            <div class="gy-mini-pkg">
              <span class="t">轻量版（年付）</span>
              <strong>¥99 / 年</strong>
              <span>69GB/月 · 折 ¥8.25/月</span>
            </div>
            <div class="gy-mini-pkg">
              <span class="t">极速版（月付）</span>
              <strong>¥25 / 月</strong>
              <span>168GB/月 · 全球 IPLC</span>
            </div>
            <div class="gy-mini-pkg">
              <span class="t">斯诺克147（一次性）</span>
              <strong>¥147</strong>
              <span>247GB · 一次性不过期条款</span>
            </div>
          </div>
          <AffiliateCta
            :brand-name="guangsuyun.name"
            :affiliate-url="guangsuyun.affiliateUrl"
            :promo-code="guangsuyun.promoCode"
            :promo-note="guangsuyun.promoNote"
            :is-primary="true"
          />
        </div>
      </div>
    </section>

    <!-- 5. 商业重点推荐精选（非性能排名） -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>机场推荐与重点品牌精选</h2>
        <a href="/recommend/">进入机场推荐专题 →</a>
      </div>
      <p class="gy-subnote">提示：以下按资料提供的商业展示序呈现前 6 家参考品牌；<strong>商业顺序不代表客观独立测速第一</strong>，点击可查看完整优缺点与未核实字段。</p>
      <div class="gy-grid-3">
        <article v-for="b in topCommercial" :key="b.slug" class="gy-card">
          <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
            <BrandMonogram :name="b.name" :color="b.accentColor" :size="40" />
            <div>
              <span class="gy-chip gy-chip-navy">#{{ b.commercialOrder }} {{ b.isPrimaryFeatured ? '主推' : '重点推荐' }}</span>
              <h3 style="margin:4px 0 0; font-size:1.05rem;"><a :href="`/brands/${b.slug}`">{{ b.name }}</a></h3>
            </div>
          </div>
          <p style="font-size:0.84rem; color:#334155; margin:0 0 10px;">{{ b.entrySummary }}</p>
          <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
            <a :href="`/brands/${b.slug}`">档案详情 →</a>
            <a :href="b.affiliateUrl" target="_blank" rel="nofollow sponsored noopener" style="color:#0d9488;">推广入口 ↗</a>
          </div>
        </article>
      </div>
    </section>

    <!-- 6. 公益机场与免费资源科普入口 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>公益机场与免费节点知识专题</h2>
        <a href="/free/">进入公益与免费专区 →</a>
      </div>
      <div class="gy-grid-3">
        <a href="/free/what-is-gongyi" class="gy-card gy-link-card">
          <span class="gy-chip gy-chip-teal">概念澄清</span>
          <h3>公益机场是什么？</h3>
          <p>拆解公益节点的真实含义、站名识别与如何辨别伪装成“公益”的引流广告。</p>
        </a>
        <a href="/free/free-airports" class="gy-card gy-link-card">
          <span class="gy-chip gy-chip-warn">机制分析</span>
          <h3>免费机场与免费节点能长期用吗？</h3>
          <p>解析免费试用、限时节点失效原因与流量限额背后的带宽成本现实。</p>
        </a>
        <a href="/free/free-vs-paid" class="gy-card gy-link-card">
          <span class="gy-chip gy-chip-navy">理性对比</span>
          <h3>免费机场 vs 付费专线机场</h3>
          <p>从隐私记录、晚高峰稳定性、DNS 劫持风险与低价月付替代方案全面对照。</p>
        </a>
      </div>
    </section>

    <!-- 7. 节点、线路与协议百科 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>机场节点、专线架构与协议百科</h2>
        <a href="/nodes/">探索全部节点与协议 →</a>
      </div>
      <div class="gy-node-strip">
        <a href="/nodes/hong-kong" class="gy-node-pill">香港节点（低延迟主力）</a>
        <a href="/nodes/japan" class="gy-node-pill">日本节点（亚太备份/流媒体）</a>
        <a href="/nodes/singapore" class="gy-node-pill">新加坡节点（AI/东南亚）</a>
        <a href="/nodes/taiwan" class="gy-node-pill">台湾节点（特定流媒体）</a>
        <a href="/nodes/usa" class="gy-node-pill">美国节点（AI/TikTok原生）</a>
        <a href="/nodes/iepl" class="gy-node-pill">IEPL 内网专线</a>
        <a href="/nodes/iplc" class="gy-node-pill">IPLC 跨境专线</a>
        <a href="/protocols/vless" class="gy-node-pill">VLESS / Reality</a>
        <a href="/protocols/trojan" class="gy-node-pill">Trojan 伪装协议</a>
        <a href="/protocols/hysteria2" class="gy-node-pill">Hysteria 2 (QUIC)</a>
      </div>
    </section>

    <!-- 8. Dark Network Observatory 预览 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>网络性能观测站与架构示意预览</h2>
        <a href="/benchmarks/">了解测评标准与历史数据口径 →</a>
      </div>
      <SpeedObservatory :brand="guangsuyun" />
      <NetworkTopology :brand="guangsuyun" />
    </section>

    <!-- 9. 价格与消费决策工具 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>套餐价格与交互决策工具中心</h2>
        <a href="/tools/">打开全部 7 项在线工具 →</a>
      </div>
      <div class="gy-grid-4">
        <a href="/tools/price-compare" class="gy-card gy-link-card">
          <h3>套餐比较器</h3>
          <p>同步核对实付总价、年付折算与每 GB 成本。</p>
        </a>
        <a href="/tools/budget-calculator" class="gy-card gy-link-card">
          <h3>预算匹配器</h3>
          <p>按月付/年付/一次性预算客观筛选在售档位。</p>
        </a>
        <a href="/tools/traffic-calculator" class="gy-card gy-link-card">
          <h3>流量计算器</h3>
          <p>根据视频、AI、网页日均时长估算月度 GB。</p>
        </a>
        <a href="/tools/brand-compare" class="gy-card gy-link-card">
          <h3>品牌对比 PK</h3>
          <p>最多 4 家品牌并排对比线路、协议与优惠码。</p>
        </a>
      </div>
    </section>

    <!-- 10. 客户端与教程入口 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>全平台代理客户端知识库</h2>
        <a href="/clients/">查看 6 大系统全部 24 款客户端 →</a>
      </div>
      <div class="gy-client-chips">
        <a href="/clients/windows" class="gy-btn gy-btn-outline">Windows 客户端</a>
        <a href="/clients/android" class="gy-btn gy-btn-outline">Android 安卓端</a>
        <a href="/clients/ios" class="gy-btn gy-btn-outline">iPhone / iPad</a>
        <a href="/clients/macos" class="gy-btn gy-btn-outline">macOS (Intel/M芯片)</a>
        <a href="/clients/linux" class="gy-btn gy-btn-outline">Linux 桌面/终端</a>
        <a href="/clients/openwrt" class="gy-btn gy-btn-outline">OpenWrt 软路由</a>
      </div>
      <div class="gy-grid-3" style="margin-top:14px;">
        <a v-for="c in featuredClients" :key="c.id" :href="`/clients/${c.slug}`" class="gy-card gy-link-card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="color:#0f2942;">{{ c.name }}</strong>
            <span class="gy-chip gy-chip-muted">{{ c.downloadSourceType }}</span>
          </div>
          <p style="margin:6px 0 0; font-size:0.82rem; color:#475569;">{{ c.positioning }}</p>
        </a>
      </div>
    </section>

    <!-- 11. 故障排查与风险情报 -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>故障排查与消费风控情报</h2>
        <a href="/risk/">查看全部风控与排错指南 →</a>
      </div>
      <div class="gy-grid-2">
        <div class="gy-card">
          <h3 style="margin-top:0;">常见连接故障排查</h3>
          <ul class="gy-clean-list">
            <li><a href="/troubleshooting/subscription-failed">机场订阅链接导入失败 / 拉取超时怎么处理？</a></li>
            <li><a href="/troubleshooting/node-timeout">节点全红 Timeout / 系统时间未同步排查</a></li>
            <li><a href="/troubleshooting/cannot-connect">已连接节点却无法打开网页（TUN / 代理端口冲突）</a></li>
            <li><a href="/troubleshooting/dns-issues">Fake-IP 与 DNS 泄露导致国内站打不开怎么办？</a></li>
          </ul>
        </div>
        <div class="gy-card">
          <h3 style="margin-top:0;">跑路预防与安全常识</h3>
          <ul class="gy-clean-list">
            <li><a href="/risk/exit-scam">机场跑路征兆识别与月付试错对冲原则</a></li>
            <li><a href="/risk/refund-support">机场退款规则真相：购前必核查哪些服务条款？</a></li>
            <li><a href="/risk/privacy-security">使用机场节点时服务商能看到哪些网络行为？</a></li>
            <li><a href="/about/contact">反馈数据勘误或联系本站（Telegram：@XXFF555333）</a></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 12 & 13. Full 33 Brand Index + Footer Statement -->
    <section class="gy-sec">
      <div class="gy-sec-head">
        <h2>33 家机场品牌数据库索引</h2>
        <a href="/brands/">打开高级多维筛选器 →</a>
      </div>
      <div class="gy-brand-pills">
        <a v-for="b in brands" :key="b.slug" :href="`/brands/${b.slug}`" class="gy-bpill">
          <span>{{ b.name }}</span>
          <small v-if="b.archiveStatus === 'historical'">历史</small>
        </a>
      </div>
    </section>

    <footer class="gy-home-footer">
      <div>
        <strong>公益机场（gongyijichang.biz · Gongyi Airport）独立声明：</strong>
        本站是面向中文用户的公开网络知识库与品牌资料平台，与任何机场运营方无隶属关系，亦不提供免费订阅节点。本站商业推广链接（含第一主推品牌光速云）均清晰标明 <code>rel="nofollow sponsored noopener"</code> 与合作披露，商业顺位不等于客观实测排名。
      </div>
      <div style="margin-top:8px;">
        <a href="/about/">关于观察站</a> ·
        <a href="/about/editorial-policy">编辑与核实标准</a> ·
        <a href="/about/disclaimer">免责声明</a> ·
        <a href="/about/contact">联系我们 (@XXFF555333)</a> ·
        <a href="/about/sitemap">HTML 网站地图</a>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.gy-home {
  max-width: 1180px;
  margin: 0 auto;
  padding: 24px 20px 48px;
}

.gy-hero {
  background: linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%);
  border: 1px solid #cbd5e1;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(15, 41, 66, 0.05);
}

.gy-hero-inner {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 28px;
  align-items: center;
}

@media (max-width: 900px) {
  .gy-hero { padding: 20px; }
  .gy-hero-inner { grid-template-columns: 1fr; }
}

.gy-eyebrow {
  font-family: var(--gy-mono);
  font-size: 0.76rem;
  font-weight: 700;
  color: #0d9488;
  letter-spacing: 0.06em;
  margin-bottom: 10px;
}

.gy-hero-h1 {
  margin: 0 0 12px;
  font-size: clamp(1.6rem, 3vw, 2.25rem);
  line-height: 1.25;
  color: #0f2942;
  font-weight: 800;
}

.gy-hero-lead {
  margin: 0 0 14px;
  font-size: 0.98rem;
  line-height: 1.68;
  color: #334155;
}

.gy-hero-disclosure {
  padding: 10px 14px;
  border-radius: 10px;
  background: #ffffff;
  border-left: 3px solid #0d9488;
  font-size: 0.83rem;
  color: #475569;
  margin-bottom: 18px;
}

.gy-hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.gy-hero-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.gy-stat-box {
  background: #0b1622;
  color: #f8fafc;
  border: 1px solid #1e3a5f;
  border-radius: 14px;
  padding: 18px 16px;
}

.gy-stat-box .num {
  display: block;
  font-family: var(--gy-mono);
  font-size: 1.75rem;
  font-weight: 800;
  color: #2dd4bf;
}

.gy-stat-box .lbl {
  display: block;
  margin-top: 4px;
  font-size: 0.8rem;
  color: #cbd5e1;
}

.gy-sec {
  margin-top: 38px;
}

.gy-sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 14px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 8px;
}

.gy-sec-head h2 {
  margin: 0;
  font-size: 1.32rem;
  font-weight: 800;
  color: #0f2942;
}

.gy-sec-head a, .gy-sec-head span {
  font-size: 0.85rem;
  color: #0d9488;
  text-decoration: none;
  font-weight: 600;
}

.gy-subnote {
  margin: 0 0 14px;
  font-size: 0.86rem;
  color: #475569;
}

.gy-featured-gsy {
  background: #ffffff;
  border: 1px solid #99f6e4;
  border-radius: 16px;
  padding: 22px;
  box-shadow: 0 6px 20px rgba(13, 148, 136, 0.06);
}

.gy-gsy-desc {
  margin: 12px 0;
  font-size: 0.92rem;
  line-height: 1.65;
  color: #334155;
}

.gy-gsy-pkgs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 10px;
  margin: 12px 0;
}

.gy-mini-pkg {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.gy-mini-pkg .t { font-size: 0.78rem; color: #64748b; }
.gy-mini-pkg strong { font-size: 1.15rem; color: #0f2942; font-family: var(--gy-mono); }
.gy-mini-pkg span:last-child { font-size: 0.78rem; color: #0d9488; }

.gy-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.gy-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.gy-grid-4 {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 900px) {
  .gy-grid-3, .gy-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 640px) {
  .gy-grid-2, .gy-grid-3, .gy-grid-4 { grid-template-columns: 1fr; }
}

.gy-link-card {
  text-decoration: none !important;
  color: inherit;
  display: block;
}

.gy-link-card h3 {
  margin: 8px 0 6px;
  font-size: 1.02rem;
  color: #0f2942;
}

.gy-link-card p {
  margin: 0;
  font-size: 0.84rem;
  color: #475569;
  line-height: 1.55;
}

.gy-node-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gy-node-pill {
  padding: 8px 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f2942;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s, color 0.15s;
}

.gy-node-pill:hover {
  border-color: #0d9488;
  color: #0d9488;
}

.gy-client-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gy-clean-list {
  margin: 8px 0 0;
  padding-left: 18px;
  display: grid;
  gap: 8px;
  font-size: 0.88rem;
}

.gy-brand-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.gy-bpill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f2942;
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
}

.gy-bpill:hover {
  border-color: #0d9488;
  color: #0d9488;
}

.gy-bpill small {
  font-size: 0.7rem;
  color: #b91c1c;
  background: #fef2f2;
  padding: 1px 5px;
  border-radius: 4px;
}

.gy-home-footer {
  margin-top: 40px;
  padding: 20px;
  border-radius: 14px;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  font-size: 0.83rem;
  color: #475569;
  line-height: 1.65;
}
</style>
