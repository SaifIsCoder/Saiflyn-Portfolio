import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      new URL("https://avatars.githubusercontent.com/u/152363562?v=4&s=96"),
    ],
  },
};

export default nextConfig;
