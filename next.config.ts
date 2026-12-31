import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // 开发服务器绑定 0.0.0.0 时，Next 16 会把 127.0.0.1 / localhost 视为跨源
  // 并对 /_next 下的开发资源返回 403，导致客户端 JS 完全加载不出来。
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  async headers() {
    // Belt-and-suspenders for direct /md and /llms* hits.
    // Accept negotiation for public URLs is handled in proxy.ts.
    const markdownHeaders = [
      { key: "Vary", value: "Accept" },
      { key: "Content-Type", value: "text/markdown; charset=utf-8" },
    ]
    return [
      { source: "/md", headers: markdownHeaders },
      { source: "/md/:path*", headers: markdownHeaders },
      { source: "/llms.txt", headers: markdownHeaders },
      { source: "/llms-full.txt", headers: markdownHeaders },
      {
        // Lazy-fetched by ⌘K; long cache is fine — content hashes with each deploy.
        source: "/search-index.json",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ]
  },
}

export default nextConfig
