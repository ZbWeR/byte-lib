import type { Metadata } from "next"

import { JsonLd } from "@/components/json-ld"
import { CategoryStage } from "@/components/stage/category-stage"
import { homeJsonLd } from "@/lib/json-ld"
import { buildPageMetadata } from "@/lib/seo"

export const metadata: Metadata = buildPageMetadata({
  path: "/",
})

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <CategoryStage />
    </>
  )
}
