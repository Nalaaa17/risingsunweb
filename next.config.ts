import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "production" ? ".next-build" : ".next",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
