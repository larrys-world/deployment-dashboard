import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/deployment-dashboard',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;