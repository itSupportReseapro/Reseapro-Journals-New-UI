import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dev.upload.reseapro.com",
      },
      {
        protocol: "https",
        hostname: "upload.reseapro.com",
      },
    ],
  },
};

export default nextConfig;
