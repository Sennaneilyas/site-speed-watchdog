import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

const nextConfig: NextConfig = {
  // The repo's own documents guide the agents, so "next dev" must not write AGENTS.md.
  // Two settings write to that file, and both are on by default.
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  outputFileTracingRoot: repoRoot,
  turbopack: { root: repoRoot },
  // Only the Docker image needs it, and it creates links that Windows can refuse
  ...(process.env["NEXT_STANDALONE"] === "1" && { output: "standalone" }),
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
