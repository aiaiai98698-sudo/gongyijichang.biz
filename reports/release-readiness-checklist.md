# 上线前检查与交付清单（Release Readiness Checklist）

- **目标站点**：`https://gongyijichang.biz`
- **检查时间**：`2026-12-05T12:09:24+08:00`
- **构建产物目录**：`docs/.vitepress/dist`

---

## 1. 本轮优化与回归验证汇总

| 检查项 | 优化前基线 | 本轮验证实测 | 状态 |
|---|---|---|---|
| `validate-brands.mjs` | 33 品牌、1–14 商业序、光速云 `AMM` | 33 品牌通过、唯一 slug、1–14 顺序及光速云 URL/AMM 验证通过 | PASS |
| `vitepress build docs` | 7.60s / 0 报错 | `7.87s` / 0 报错（修复 `/brands/` `ItemList` schema 名称与注入 `data-pagefind-body`） | PASS |
| Pagefind 站内搜索索引 | 整页 `<body>` 索引，147 页 / 165,910 词 | **识别 `data-pagefind-body`**（排除 `404.html`、导航、面包屑、关联推荐及页脚免责），索引 **147 页 / 165,876 词** | PASS |
| `sitemap.xml` 与 `keyword-ownership.csv` | `147` URL vs CSV `141` 行 | `147` 规范 URL，CSV 补全 `KW-142`–`KW-147`，差异 `0` | PASS |
| `seo-audit.mjs` | 147 页 / 397 JSON-LD / 0 错误 | `147` 正式页、`147` 唯一 Title、`147` 唯一 Description、`397` 合法 JSON-LD、`0` 错误 | PASS |
| `audit:site:strict` | 5 组相似候选对 | `147` 页、`21,036` 条边、`0` 断链/缺口/孤立/推广异常、**相似候选对 `0`** | PASS |
| 内容万字门槛审计 | L1 `10/10`、L2 `78/78`（台账 68/78 英文混写）、L3 `15/15` | L1 `10/10` PASS、L2 `78/78` PASS（台账同步 `78/78` / `remaining=0`）、L3 `15/15` PASS | PASS |
| 本地预览实测 (`http://localhost:4173`) | HTTP 200 | `/`, `/clients/windows`, `/brands/dalaoyun`, `/brands/huanqiuti` 均返回 `HTTP 200` 且含 `data-pagefind-body` | PASS |

---

## 2. 静态产物与载荷实测 (`docs/.vitepress/dist`)

- **HTML 页面文件数**：148 个（含 `404.html`，147 个正式收录页面）
- **正式页 HTML 平均体积**：`104,354` bytes（gzip 后 `29,696` bytes，约 `29.0 KB`）
- **正式页 HTML 最大体积**：`201,046` bytes（`docs/.vitepress/dist/brands/index.html`，gzip 后 `42,879` bytes）
- **JS 资源**：297 个分包，合计 `6,854,265` bytes，单文件最大 `90,673` bytes
- **CSS 资源**：1 个主样式表，`136,806` bytes
- **关键静态根目录文件**：
  - `docs/.vitepress/dist/robots.txt`（已存在，指向 `https://gongyijichang.biz/sitemap.xml`）
  - `docs/.vitepress/dist/sitemap.xml`（已存在，147 条 `<loc>`）
  - `docs/.vitepress/dist/404.html`（已存在，含 `noindex, nofollow`，且无 `data-pagefind-body`）
  - 仓库根目录 `.htaccess`（已存在）

---

## 3. 上线部署与搜索引擎提交指引（需由用户授权执行）

### A. 代码提交与托管构建参数
- **Git 状态**：本轮所有改动均保存在本地工作区，尚未执行 `git commit` / `git push`。提交前可先运行 `git status` 与 `git diff` 复核。
- **静态托管平台构建命令**（Cloudflare Pages / Vercel / Netlify / 自建 CI）：
  - **Build command**：`npm run build:all`（或 `npm run build`）
  - **Build output directory**：`docs/.vitepress/dist`
  - **Node.js 版本**：建议 Node 20+（当前本地验证环境 `Node v24.19.0`）

### B. Apache 虚拟主机 / `.htaccess` HTTPS 跳转提醒
- 若部署至 Apache 服务器，请将项目根目录 [`.htaccess`](file:///c:/Users/Pro%20User/Desktop/gongyijichang.biz/.htaccess) 一并拷贝到静态输出目录，并取消第 `15–17` 行的注释，启用生产环境 HTTPS 与 `www` → 主域 `301` 重定向：
  ```apache
  RewriteCond %{HTTPS} !=on [OR]
  RewriteCond %{HTTP_HOST} ^www\.gongyijichang\.biz$ [NC]
  RewriteRule ^ https://gongyijichang.biz%{REQUEST_URI} [R=301,L]
  ```
- 若托管在 Cloudflare Pages / Nginx 等支持 Clean URLs 的平台，注意不要将未知路径回退重写为 `index.html`（应保留 `404.html` 返回 404 状态码）。

### C. Google Search Console & Bing Webmaster Tools 提交步骤
1. 上线后先验证线上 `https://gongyijichang.biz/robots.txt` 与 `https://gongyijichang.biz/sitemap.xml` 返回 `HTTP 200`，且任意不存在路径（如 `/non-existent-check`）返回 `404` 状态码与 `<meta name="robots" content="noindex, nofollow">`。
2. 登录 **Google Search Console**：验证域资源 `gongyijichang.biz` 后，在「索引编制 → Sitemap」提交 `https://gongyijichang.biz/sitemap.xml`，并使用网址检查工具优先请求抓取首页 `/`、`/recommend/`、`/brands/`、`/brands/guangsuyun` 与 `/reviews/guangsuyun`。
3. 登录 **Bing Webmaster Tools**：导入 GSC 资源或独立验证站点后，同样提交 `https://gongyijichang.biz/sitemap.xml`。
4. 后续内容巡检：定期核对品牌 `verifiedDate` / `updatedDate`、官方推广入口状态以及优惠码适用条款，保持公开档案时效性。
