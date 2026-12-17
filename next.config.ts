import type { NextConfig } from "next";
import { REDIRECT_MAP } from "./src/data/redirects";

const nextConfig: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return REDIRECT_MAP.map((r) => ({
      source: r.source,
      destination: r.destination,
      permanent: true,
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "myesatherapist.com",
        pathname: "/wp-content/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
