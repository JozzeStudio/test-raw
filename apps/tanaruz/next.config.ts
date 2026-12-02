import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@raw/ui"],
  // Old routes from before the Classes / Get aboard / Collaborate menu.
  async redirects() {
    return [
      { source: "/boat", destination: "/classes/rivier", permanent: true },
      { source: "/made", destination: "/story#building", permanent: true },
      { source: "/shipyards", destination: "/collaborate", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
    ];
  },
};

export default nextConfig;
