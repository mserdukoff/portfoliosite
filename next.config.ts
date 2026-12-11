import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // 2026-12 site map: journal → writing, linguistics → language,
      // projects folded into /work, contact lives in every page's footer.
      { source: "/journal", destination: "/writing", permanent: true },
      { source: "/journal/:slug", destination: "/writing/:slug", permanent: true },
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/linguistics", destination: "/language", permanent: true },
      { source: "/projects", destination: "/work#projects", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/grammario", destination: "/work/grammario", permanent: true },
    ];
  },
};

export default nextConfig;
