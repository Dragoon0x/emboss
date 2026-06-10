import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  typedRoutes: true,
  turbopack: { root: process.cwd() },
};

export default nextConfig;
