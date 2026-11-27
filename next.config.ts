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
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.alnibras.pk",
          },
        ],
        destination: "https://alnibras.pk/:path*",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
