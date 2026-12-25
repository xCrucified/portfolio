import type { NextConfig } from "next";
import { BLOB_ORIGIN } from "./lib/assets";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      new URL(`${BLOB_ORIGIN}/images/**`),
      new URL("https://raw.githubusercontent.com/xCrucified/**"),
    ],
  },
};

export default nextConfig;
