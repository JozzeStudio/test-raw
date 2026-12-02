import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@raw/ui"],
  // 90 for RAW Idea's own workshop photographs, 75 for everything else.
  images: { qualities: [75, 90] },
  experimental: {
    // The quotation form uploads CAD files (STL, STEP, 3MF...). Keep in step with MAX_FILE_MB in content/quote.ts.
    serverActions: { bodySizeLimit: "25mb" },
  },
  async redirects() {
    return [
      { source: "/start-a-project", destination: "/quote", permanent: true },
      { source: "/projects", destination: "/discover", permanent: true },
      { source: "/projects/:slug", destination: "/discover/:slug", permanent: true },
      { source: "/how-it-works", destination: "/#process", permanent: true },
      // Contact details live in the footer of every page.
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
