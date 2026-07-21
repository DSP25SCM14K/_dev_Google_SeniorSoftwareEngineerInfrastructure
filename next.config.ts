import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.GITHUB_ACTIONS ? "export" : undefined,
  basePath: process.env.GITHUB_ACTIONS ? "/_dev_Google_SeniorSoftwareEngineerInfrastructure" : "",
  images: { unoptimized: true },
};

export default nextConfig;
