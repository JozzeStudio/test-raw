import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@raw/ui"],
  // The Next.js dev badge (the "N" circle, only shown while developing) sits top-right, away from the page's buttons.
  devIndicators: { position: "top-right" },
  images: {
    // 90 is for photos that fill large areas (the v8 opener and product photos); 75 stays the default.
    qualities: [75, 90],
  },
};

export default nextConfig;
