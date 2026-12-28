import type { NextConfig } from "next"

const wantsMarkdown = [
  {
    type: "header" as const,
    key: "accept",
    value: "(.*)text/markdown(.*)",
  },
]

const nextConfig: NextConfig = {
  // 开发服务器绑定 0.0.0.0 时，Next 16 会把 127.0.0.1 / localhost 视为跨源
  // 并对 /_next 下的开发资源返回 403，导致客户端 JS 完全加载不出来。
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async rewrites() {
    // Content negotiation: Accept: text/markdown → internal /md routes.
    // beforeFiles keeps HTML Vary tokens intact for normal browser traffic;
    // fallback covers unknown paths with a Markdown 404.
    return {
      beforeFiles: [
        {
          source: "/",
          has: wantsMarkdown,
          destination: "/md",
        },
        {
          source: "/friends",
          has: wantsMarkdown,
          destination: "/md/friends",
        },
        {
          source: "/c/:slug",
          has: wantsMarkdown,
          destination: "/md/c/:slug",
        },
      ],
      afterFiles: [],
      fallback: [
        {
          source: "/:path*",
          has: wantsMarkdown,
          destination: "/md/missing",
        },
      ],
    }
  },
}

export default nextConfig
