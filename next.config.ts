import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/styles", destination: "/interior-design-styles", permanent: true },
      { source: "/styles/:slug", destination: "/interior-design-styles/:slug", permanent: true },
      { source: "/guides", destination: "/blog", permanent: true },
      { source: "/guides/:slug", destination: "/blog/:slug", permanent: true },
      { source: "/decor", destination: "/home-decor", permanent: true },
      { source: "/authors", destination: "/authors/home-decor-editorial-team", permanent: false },
    ];
  },
};

export default nextConfig;
