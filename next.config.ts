import type { NextConfig } from "next";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserSite = repository === "akhilshashroot.github.io";

const basePath =
  isGitHubActions && repository && !isUserSite ? `/${repository}` : "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,

  // GitHub Pages configuration
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;