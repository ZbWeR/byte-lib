import type { Metadata } from "next"

import { FriendsView } from "@/components/friends/friends-view"
import { JsonLd } from "@/components/json-ld"
import { friendsJsonLd } from "@/lib/json-ld"
import { FRIENDS_PATH } from "@/lib/paths"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  title: "友情链接",
  description:
    "UESTC Byte Lib 的友情链接。目前收录 Ac-Wiki，也欢迎互相挂链的高校知识站来交换。",
  path: FRIENDS_PATH,
})

export default function FriendsPage() {
  return (
    <>
      <JsonLd data={friendsJsonLd()} />
      <FriendsView />
    </>
  )
}
