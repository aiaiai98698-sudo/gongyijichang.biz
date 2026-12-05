# 搜索引擎平台接入、验证与上线提交清单（人工操作指南）

- **正式主域**：`https://gongyijichang.biz`
- **XML Sitemap 唯一入口**：`https://gongyijichang.biz/sitemap.xml`（共 `147` 条规范网址）
- **HTML 网站地图**：`https://gongyijichang.biz/about/sitemap`
- **Robots 文件**：`https://gongyijichang.biz/robots.txt`
- **当前状态**：本地技术底座与预留验证钩子已就绪；因未持有生产部署权限及站长平台登录凭证，**所有外部验证、提交与收录状态均待用户上线后执行（not-run）**。

---

## 一、环境变量 Meta 验证支持（不写假验证码）

已在 [docs/.vitepress/config.ts](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/docs/.vitepress/config.ts) 接入按需环境变量注入：仅当对应环境变量为非空值时，构建才会输出对应 `<meta>` 验证标签；未配置时不会向生产 HTML 写入空标签或占位符：

| 搜索平台 | 支持环境变量 | 生成 HTML Meta 标签 | 备选免改代码验证方式 |
|---|---|---|---|
| Google Search Console | `GOOGLE_SITE_VERIFICATION` | `<meta name="google-site-verification" content="...">` | DNS TXT 记录（域资源推荐，无需构建期注入）或 `docs/public/google*.html` |
| Bing Webmaster Tools | `BING_SITE_VERIFICATION` | `<meta name="msvalidate.01" content="...">` | DNS CNAME/TXT，或下载 `BingSiteAuth.xml` 放至 `docs/public/` |
| 百度搜索资源平台 | `BAIDU_SITE_VERIFICATION` | `<meta name="baidu-site-verification" content="...">` | 上传百度验证文件至 `docs/public/`，或 DNS TXT |
| 神马站长平台 | `SHENMA_SITE_VERIFICATION` | `<meta name="shenma-site-verification" content="...">` | 仅当平台明确提供 `shenma-site-verification` 时填写；以平台当前支持的文件/Meta 为准 |

若使用环境变量方式重编，可在本地或 CI 构建前注入后执行 `npm run build:all`（例如 PowerShell：`$env:GOOGLE_SITE_VERIFICATION="真实Token"; npm run build:all`）。

---

## 二、生产上线前 HTTP/HTTPS 与路由验证

正式提交 Sitemap 前，先在线上验证真实 HTTP 响应（不得用本地构建替代线上校验）：

```bash
curl -I https://gongyijichang.biz/
curl -I http://gongyijichang.biz/
curl -I https://www.gongyijichang.biz/
curl -I https://gongyijichang.biz/robots.txt
curl -I https://gongyijichang.biz/sitemap.xml
curl -I https://gongyijichang.biz/non-existent-check-404
```

- **预期结果**：
  - `https://gongyijichang.biz/` → `HTTP/2 200`
  - `http://gongyijichang.biz/` 与 `https://www.gongyijichang.biz/` → `301` 永久重定向至 `https://gongyijichang.biz/...`（注意保留路径与查询参数；如部署在 Apache，请取消 [.htaccess](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/.htaccess#L15-L17) 第 15–17 行注释；如托管在 Cloudflare Pages，请启用 Always Use HTTPS 并配置 `www` → 根域 Redirect Rule）
  - `/robots.txt` → `200 text/plain`，含 `Sitemap: https://gongyijichang.biz/sitemap.xml`
  - `/sitemap.xml` → `200 application/xml` 或 `text/xml`
  - `/non-existent-check-404` → 真实 **`404`**，不得回退首页返回 `200`

---

## 三、分平台人工接入与提交流程

### 1. Google Search Console（GSC）
- **官方入口**：https://search.google.com/search-console
- **操作步骤**：
  1. 添加资源：优先选择 **「网域 (Domain)」** 填写 `gongyijichang.biz`（通过 DNS TXT 一次验证全协议），或使用「网址前缀」`https://gongyijichang.biz/`（支持 Meta / HTML 文件）。
  2. 提交 Sitemap：左侧菜单 **索引编制 → 站点地图 (Sitemaps)**，输入 `sitemap.xml` 提交。
  3. 富媒体与抓检查验：使用顶部 **网址检查 (URL Inspection)** 测试 `/`、`/brands/`、`/clients/windows`、`/reviews/guangsuyun`、`/articles/guangsuyun-plan-comparison`，确认已通过实测读取 Canonical 及 `FAQPage` / `Article` / `BreadcrumbList` 富结果。
- **注意**：Google 不支持 IndexNow，也不使用面向特殊内容类型的 Indexing API 批量提交普通内容页。

### 2. Bing Webmaster Tools（含可选 IndexNow）
- **官方入口**：https://www.bing.com/webmasters
- **操作步骤**：
  1. 添加站点 `https://gongyijichang.biz`（如已验证 GSC，可直接选择 **Import from Google Search Console** 快速同步）。
  2. 在 **Sitemaps** 提交 `https://gongyijichang.biz/sitemap.xml`。
  3. **IndexNow（可选按需）**：若后续频繁新增或修订文章，可在 Bing 后台生成专属 IndexNow Key，将 `<key>.txt` 放置于 `docs/public/<key>.txt` 后重新构建，仅对实际新增/改动的规范 URL 发送增量通知，切勿每次构建重复全站推送。

### 3. 百度搜索资源平台
- **官方入口**：https://ziyuan.baidu.com
- **操作步骤**：
  1. 站点管理添加 `https://gongyijichang.biz`（协议选择 `https://`），通过 DNS 解析、文件上传（放至 `docs/public/`）或 Meta 验证所有权。
  2. 在「普通收录」中按当前账号权限使用 **Sitemap 提交**（填写 `https://gongyijichang.biz/sitemap.xml`）或「手动提交」；当前账号实际可用配额以平台后台显示为准，不在本地预先假设权限等级。

### 4. 神马站长平台 / UC / 夸克发现渠道
- **现状说明**：神马与 UC/夸克体系对外部提交入口、验证方式及配额时有调整，在未登录核实账号当期菜单前，**具体入口状态与支持程度标记为待核实（unknown）**，不编造平台后台链接或保证 UC/夸克必然收录。
- **技术准备**：本站 `robots.txt` 默认对全平台爬虫（包含 `yisouspider`、`Baiduspider`、`Googlebot`、`bingbot`）开放，页面核心正文、Canonical、面包屑与可见 `<details>/<summary>` FAQ 均通过 SSR 静态直出，不依赖客户端 JS 渲染。

---

## 四、状态推进区分原则（严禁混淆）

每次在平台操作后，应按真实反馈逐级更新状态，不可越级标注完成：
`all-local-checks pass` → `已部署上线` → `线上 HTTP 200/404 核验通过` → `平台所有权验证成功` → `Sitemap 已受理` → `发现与抓取` → `实际索引编制确认` → `搜索曝光与 AI 引用观察`。
