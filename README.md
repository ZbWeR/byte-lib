<div align="center">

<img src="public/iuestc-byte-lib.png" alt="UESTC Byte Lib" width="440" />

### 成电人的电子图书馆

期末周要找的不是教材，是学长学姐已经整理过的那份复习提纲。

**[www.iuestc.com](https://www.iuestc.com/)**

</div>

---

## 这是什么

UESTC Byte Lib 是同学自己维护的期末复习文档库。

复习资料一直散在群文件和网盘里，找的时候全靠运气。我们把材料写进开源的[飞书知识空间](https://my.feishu.cn/wiki/AatBwiDa7ig7RJkzdlocLm1cnTh)，再用这个站点当门面：**按学院翻，翻到就能读。**

文档本体仍在飞书（协同编辑、评论、修订）；站点负责分类、简介、大纲预览与检索。

## 馆藏

**12 个学院 / 分类、90+ 篇文档**（约 160 万字），构建时由飞书同步刷新目录与统计；站外投稿写在 `lib/data/contributions.json`，与 wiki 目录在 `lib/data/catalog.ts` 合并。

## 功能

- **学院卡片浏览** — 首页横移舞台；学院页列出文档（篇幅 / 阅读 / 点赞；占位页会标明）
- **文档详情** — `/d/<id>`：自适应章节考点大纲 + 纯文本预览，正文仍回飞书阅读
- **全文搜索** — `⌘K` / `Ctrl+K` / `/`：纯前端知识点搜索，按需加载构建期静态索引（课名 / 章节 / 正文）
- **SEO & AI** — `/llms.txt`、`/llms-full.txt`；页面支持 `Accept: text/markdown`；JSON-LD
- **友链** — [`/friends`](https://www.iuestc.com/friends)

首页还可用滚轮 / 方向键 / `1`–`9` / `Home` `End` 切换学院，`Enter` 进入，`Esc` 从学院页回首页。

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | 首页学院舞台 |
| `/c/all` | 全部馆藏 |
| `/c/<slug>` | 学院文档列表（`?focus=` 高亮某篇） |
| `/d/<id>` | 单篇文档着陆页（大纲 + 预览） |
| `/friends` | 友情链接 |
| `/llms.txt` | AI / 爬虫精简索引 |
| `/llms-full.txt` | 含章节大纲的完整索引 |

`<slug>` 如 `cs`、`medicine`、`software`、`general`。

## 一起来建这个图书馆

- **写文档** — 最需要人。有笔记或愿意补提纲，[飞书联系 zbwer](https://www.feishu.cn/invitation/page/add_contact/?token=23bm5ca7-2bb6-4c0b-be1e-2dd880f67acd&unique_id=yPMWiWxCNxL21cBbGL_W0g==) 加入；知识库新建页会在下次同步进站。
- **顺手改** — 在飞书里评论、补段、订正公式都算。
- **交换友链** — 见 [`/friends`](https://www.iuestc.com/friends)。
- **改站点** — 欢迎 issue / PR。

## 本地开发

需要 Node.js 22 与 pnpm。

```bash
pnpm install
pnpm dev          # 会先生成搜索索引，再启动
```

打开 http://localhost:3000。无飞书凭证时沿用仓库已提交的 `catalog.json` 与备份，构建不会卡住。

```bash
pnpm sync:wiki            # 刷新 catalog.json（需凭证才真正拉新）
pnpm backup:docs          # docs_ai → backups/docs/<college>/<id>.md
pnpm build:search-index   # 从备份生成 public/search-index.json
pnpm test
pnpm build                # sync:wiki → build:search-index → next build
pnpm typecheck
pnpm lint
```

`backups/docs/` 不只是归档：它给 `/d/[id]` 大纲、`/llms-full.txt` 和 `⌘K` 全文索引供数。备份变更会触发重新构建，不要用 Ignore Build Step 跳过 `backups/`。

## 飞书自动化

仓库 Secrets：`FEISHU_APP_ID`、`FEISHU_APP_SECRET`（或临时的 `FEISHU_TENANT_ACCESS_TOKEN`）。

应用身份建议开通：

- `wiki:wiki:readonly`
- `wiki:node:read`
- `drive:drive.metadata:readonly`
- `docx:document:readonly`

[Backup Feishu Docs](.github/workflows/backup-feishu-docs.yml) 每周一 04:00（UTC+8）全量备份，也可在 Actions 手动触发（可填 `limit` / `doc`）。

## Tech Stack

Next.js 16 App Router · React 19 · Tailwind CSS v4 · shadcn/ui（Base UI）· Vercel

数据约定与备份说明见 [`AGENTS.md`](./AGENTS.md)。

<div align="center">

© 2023 UESTC Byte Lib · 由成电同学自己维护

</div>
