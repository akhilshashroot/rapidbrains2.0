import type { NextConfig } from "next";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const isUserSite = repository === "akhilshashroot.github.io";

const basePath =
  isGitHubActions && repository && !isUserSite ? `/${repository}` : "";

const nextConfig: NextConfig = {
  // GitHub Pages can only host static files. Everywhere else the site runs as a Node server
  // (`next start`), which receives the files uploaded in the CRM: src/app/api/media.
  ...(isGitHubActions
    ? { output: "export" as const }
    : {
        // Files named *.server.ts are routes only when there is a server.
        pageExtensions: ["tsx", "ts", "jsx", "js", "server.ts"],
        rewrites: async () => ({
          beforeFiles: [],
          afterFiles: [],
          fallback: [
            {
              source: "/assets/:folder(insights-media|case-studies|whitepapers)/:file",
              destination: "/api/media/:folder/:file",
            },
          ],
        }),
      }),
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