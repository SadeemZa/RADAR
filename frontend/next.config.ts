import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  ...(process.env.GITHUB_PAGES === "true" ? { basePath: "/RADAR" } : {}),
  images: { unoptimized: true },
};

export default nextConfig;
