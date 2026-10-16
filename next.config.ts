import type { NextConfig } from "next";

// Keep old WordPress URLs working (SEO + existing inbound links).
const legacy: [string, string][] = [
  ["/deluxe-room", "/rooms/deluxe-room"],
  ["/premiere-deluxe", "/rooms/premiere-deluxe"],
  ["/suite-room", "/rooms/suite-room"],
  ["/photo", "/gallery/photo"],
  ["/video", "/gallery/video"],
  ["/gallery", "/gallery/photo"],
  ["/cooking-class", "/experiences/cooking-class"],
];

const nextConfig: NextConfig = {
  // Source photos are capped at 1920px, so larger variants are never needed. Fewer sizes/formats
  // means fewer Vercel image transformations and a smaller optimization cache.
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [96, 256, 384],
    qualities: [75],
    minimumCacheTTL: 2678400,
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
