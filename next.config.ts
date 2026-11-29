import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML to out/, which Cloudflare Pages serves as-is.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    // Pin the root to this project (a lockfile in the home folder otherwise confuses detection).
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
