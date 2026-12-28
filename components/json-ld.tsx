type JsonLdProps = {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

/** Structured data for crawlers / AI — native script, not next/script. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
