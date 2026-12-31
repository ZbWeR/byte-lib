<div align="center">

<img src="public/iuestc-byte-lib.png" alt="UESTC Byte Lib" width="440" />

**电子科技大学开源课程复习知识库门户 — 基于飞书知识空间与 Next.js 构建的静态检索站**

**[www.iuestc.com](https://www.iuestc.com/)**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

</div>

---

## 项目简介

UESTC Byte Lib 将协作编辑与公开检索解耦：正文与修订留在 [飞书知识空间](https://my.feishu.cn/wiki/AatBwiDa7ig7RJkzdlocLm1cnTh)，本仓库提供部署于 Vercel 的静态门户，负责学院导航、文档着陆页、构建期全文索引与 SEO / Agentic 发现层。

当前收录 **12 个学院 / 分类、90+ 篇文档**。Wiki 目录由 `pnpm sync:wiki` 写入 `lib/data/catalog.json`；站外投稿维护于 `lib/data/contributions.json`，构建时由 `lib/data/catalog.ts` 合并。

## 核心特性

- **学院卡片舞台与键盘导航** — 首页横向学院舞台；滚轮 / 方向键 / `1`–`9` / `Home` `End` 切换，`Enter` 进入学院列表，`Esc` 返回首页。
- **独立文档着陆页** — `/d/<id>` 提供自适应相对层级考点大纲；完整图文正文仍在飞书阅读。
- **纯前端 ⌘K 全文知识点检索** — `⌘K` / `Ctrl+K` / `/`；构建期生成静态索引，客户端按需懒加载，零后端依赖。
- **SEO 与 Agentic 友好** — `/llms.txt`、`/llms-full.txt`；`Accept: text/markdown` 内容协商；页面级 JSON-LD。

## 数据流架构

```mermaid
flowchart LR
  A[Feishu Wiki] -->|sync:wiki| B[catalog.json]
  A -->|backup:docs / docs_ai| C[backups/docs]
  B --> D[Next.js SSG]
  C --> D
  C -->|build:search-index| E[public/search-index.json]
  E --> D
  D --> F[Vercel]
```

`backups/docs/` 为构建期输入：供 `/d/[id]` 大纲抽取、`/llms-full.txt`、`Accept: text/markdown` 与 `⌘K` 全文索引使用，**不应**在 Vercel Ignore Build Step 中排除。

## 路由概览

| 路径 | 说明 |
| --- | --- |
| `/` | 首页学院舞台 |
| `/c/all` | 全部文档列表 |
| `/c/<slug>` | 学院文档列表（`?focus=` 高亮指定文档） |
| `/d/<id>` | 文档着陆页（考点大纲） |
| `/friends` | 友情链接 |
| `/llms.txt` | 面向 AI / 爬虫的精简索引 |
| `/llms-full.txt` | 含章节大纲的完整索引 |

`<slug>` 示例：`cs`、`medicine`、`software`、`general`。

## 快速开始

要求：**Node.js 22**、**pnpm**。

```bash
pnpm install
pnpm dev
```

本地访问 http://localhost:3000。未配置飞书凭证时复用仓库内已提交的 `catalog.json` 与 `backups/docs/`。

### 常用命令

```bash
pnpm sync:wiki            # 刷新 catalog.json
pnpm backup:docs          # docs_ai → backups/docs/<college>/<id>.md
pnpm build:search-index   # 生成 public/search-index.json
pnpm test
pnpm build                # sync:wiki → build:search-index → next build
pnpm typecheck
pnpm lint
```

## 飞书自动化与权限配置

**Repository Secrets**

- `FEISHU_APP_ID`
- `FEISHU_APP_SECRET`
- （可选）`FEISHU_TENANT_ACCESS_TOKEN`

**应用身份权限（tenant）**

- `wiki:wiki:readonly`
- `wiki:node:read`
- `drive:drive.metadata:readonly`
- `docx:document:readonly`

**定时备份** — [Backup Feishu Docs](.github/workflows/backup-feishu-docs.yml) 每周一 **04:00 UTC+8** 全量同步；亦可在 Actions 手动触发（支持 `limit` / `doc`）。

## 参与贡献

- **文档共建** — [飞书联系 zbwer](https://www.feishu.cn/invitation/page/add_contact/?token=23bm5ca7-2bb6-4c0b-be1e-2dd880f67acd&unique_id=yPMWiWxCNxL21cBbGL_W0g==)；知识空间新增页面将在后续同步进入站点目录。
- **站点开发** — 欢迎 Issue / Pull Request；数据约定与备份规范见 [`AGENTS.md`](./AGENTS.md)。
- **友链申请** — 见 [`/friends`](https://www.iuestc.com/friends)。

**Tech Stack：** Next.js 16 App Router · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui（Base UI）· Vercel

<div align="center">

© 2023 UESTC Byte Lib · Maintained by UESTC students

</div>
