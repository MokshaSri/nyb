import type { NextConfig } from "next";

// GitHub Pages build: static export served from /nyb. (Static export doesn't support
// Cache Components or Partial Prefetching, so neither is enabled.)
const pages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(pages ? { output: "export", basePath: "/nyb", trailingSlash: true } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
