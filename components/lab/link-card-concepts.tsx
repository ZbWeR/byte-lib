"use client"

import type { CardSample, CardVariant } from "@/components/lab/card-shell"
import { LinkCard } from "@/components/link-card"

/** A · 分类页现在这张卡。 */
export function ConceptCurrent({ sample }: { sample: CardSample }) {
  return <LinkCard link={sample.link} accent={sample.accent} />
}

export const LINK_CARD_CONCEPTS: CardVariant[] = [
  {
    id: "current",
    letter: "A",
    name: "文档卡",
    layout: "grid",
    summary:
      "纯白底。整卡可点进 /d 着陆页，悬停任意处标题变粉；右上外链箭头 z-10 直达飞书并有即时 tooltip；左下字数/阅读/点赞，右下相对更新时间。",
    note: "不再展示标签、「考点导览」或学院色。",
    Card: ConceptCurrent,
  },
]
