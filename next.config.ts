import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/prompts", destination: "/", permanent: false },
      { source: "/prompts/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
