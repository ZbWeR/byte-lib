# Feishu docs 纯文本备份

本目录由 `pnpm backup:docs`（`scripts/backup-docs.mjs`）生成。

- 来源：飞书 `docs_ai` `format=markdown`（纯文本，不下载图片 / 附件）
- 路径：`<college-slug>/<docId>.md`
- frontmatter 为确定性字段（无 `syncedAt`），内容不变则 git 无 diff
- 稳定媒体链接保留为 `https://feishu.cn/file/<token>`
- 清单：`index.json`（含 `imageCount` / `headingCount`，无时间戳）
- 清洗：去掉 Word/PPT 误缩进导致的伪代码块，收紧列表空行；保留飞书 `file/` 链接

本地或 CI 刷新：

```bash
pnpm backup:docs
pnpm backup:docs -- --limit 3
pnpm backup:docs -- --doc <wikiNodeToken>
pnpm backup:docs -- --renormalize   # 不调 API，就地重跑清洗器
```
