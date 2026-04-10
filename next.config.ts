import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2400, 3200],
    formats: ["image/avif", "image/webp"],
    imageSizes: [48, 64, 96, 128, 256, 384, 512],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default withPayload(nextConfig);
