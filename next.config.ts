import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev-only "N" badge sat on top of the dashboard sidebar's footer controls
  // and the phone tab bar. Errors still show their overlay.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
