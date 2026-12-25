import type { NextConfig } from "next";

const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserOrOrganizationSite = repository?.endsWith(".github.io") ?? false;
const basePath = process.env.GITHUB_ACTIONS === "true" && repository && !isUserOrOrganizationSite
  ? `/${repository}`
  : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
};

export default nextConfig;
