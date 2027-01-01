import type { NextConfig } from "next";

const projectRoot = process.cwd();

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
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
