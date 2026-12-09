import path from "node:path";
import { createMDX } from "fumadocs-mdx/next";

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  turbopack: { root: path.resolve(import.meta.dirname, "../..") },
  // TypeScript 7 has no JavaScript API for Next's build-time check. `pnpm typecheck` runs tsc instead.
  typescript: { ignoreBuildErrors: true },
};

export default withMDX(config);
