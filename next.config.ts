import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "*.run.app",
    "*.asia-southeast1.run.app",
    "ais-dev-jt27kwsmirv53uthizsx5r-200611695533.asia-southeast1.run.app",
    "ais-pre-jt27kwsmirv53uthizsx5r-200611695533.asia-southeast1.run.app",
    "localhost",
    "127.0.0.1",
  ],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  trailingSlash: true,
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
