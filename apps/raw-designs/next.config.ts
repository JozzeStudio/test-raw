import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@raw/ui"],
  // The Next.js dev badge (the "N" circle, only shown while developing) sits top-right, away from the page's buttons.
  devIndicators: { position: "top-right" },
  images: {
    // 90 is for photos that fill large areas (the v8 opener and product photos); 75 stays the default.
    qualities: [75, 90],
  },
  // Old addresses: the v8 preview moved to the root, and the v7 contact and section pages are gone.
  async redirects() {
    return [
      { source: "/v8", destination: "/", permanent: true },
      { source: "/v8/:path*", destination: "/:path*", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/collections/:slug", destination: "/shop?section=:slug#all", permanent: true },
    ];
  },
};

export default nextConfig;
