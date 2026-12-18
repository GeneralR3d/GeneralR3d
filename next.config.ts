import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep production verification builds from replacing the live dev server's chunks.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    reactStrictMode: true,
    output: "export",
    images: { unoptimized: true },
    basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  };
}
