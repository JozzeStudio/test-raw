import type { NextConfig } from "next";

// GitHub Pages preview: set PAGES_BASE_PATH (e.g. "/test-raw") to build a static export served under that path.
// Unset, the app builds as a normal server app and nothing below changes it.
const pagesBasePath = process.env.PAGES_BASE_PATH;
const staticPreview = pagesBasePath !== undefined;

const nextConfig: NextConfig = {
  transpilePackages: ["@raw/ui"],
  // The Next.js dev badge (the "N" circle, only shown while developing) sits top-right, away from the page's buttons.
  devIndicators: { position: "top-right" },
  images: {
    // 90 is for photos that fill large areas (the v8 opener and product photos); 75 stays the default.
    qualities: [75, 90],
    // Pages has no image server: serve the files as they are, under the base path.
    ...(staticPreview && { loader: "custom" as const, loaderFile: "./lib/image-loader.ts" }),
  },
  ...(staticPreview && {
    output: "export" as const,
    basePath: pagesBasePath,
    trailingSlash: true,
    env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath, NEXT_PUBLIC_STATIC_PREVIEW: "1" },
    // Server actions can't run on Pages; forms get a stand-in that says so.
    turbopack: { resolveAlias: { "@/lib/actions": "./lib/actions.preview.ts" } },
  }),
};

export default nextConfig;
