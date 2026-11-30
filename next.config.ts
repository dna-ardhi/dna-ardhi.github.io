import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // a static page: the design kit in public/assets is checked on the built out/index.html.
  // cacheComponents and partialPrefetching are off: PPR cannot run in export mode.
  output: "export",
  experimental: {
    agentFeedback: true,
  },
};

export default nextConfig;
