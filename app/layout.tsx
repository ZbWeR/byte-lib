import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import Script from "next/script"

import "./globals.css"
import { AppShell } from "@/components/app-shell"
import { rootMetadata } from "@/lib/seo"
import { cn } from "@/lib/utils"

const UMAMI_WEBSITE_ID = "fad4a8b8-81a4-43be-9404-98fb17992674"

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = rootMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="zh-CN"
      className={cn("overflow-x-hidden font-sans", fontMono.variable)}
    >
      <body className="overflow-x-hidden">
        <AppShell>{children}</AppShell>
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
