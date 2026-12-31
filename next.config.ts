import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a production test build use its own folder (NEXT_DIST_DIR=.next-prod)
  // without clashing with a running `npm run dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Hide the dev-only "N" badge so it does not cover the floating Call button.
  devIndicators: false,
};

export default nextConfig;
