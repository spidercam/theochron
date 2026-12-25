import { availableParallelism } from "node:os";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
export default function nextConfig(phase) {
  return {
    output: "export",
    trailingSlash: true,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next" : "dist",
    // Limit concurrent static generation on larger hosts. Keep Next's
    // default worker count on small runners and in development.
    ...(phase !== PHASE_DEVELOPMENT_SERVER && availableParallelism() > 4
      ? { experimental: { cpus: 3 } }
      : {}),
    devIndicators: false,
  };
}
