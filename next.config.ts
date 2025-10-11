import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Ensure the workspace root is the project folder to avoid lockfile confusion
    root: "./",
  },
};

export default nextConfig;
