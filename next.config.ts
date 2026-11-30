import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ảnh game từ deadlock-api: Vercel thu nhỏ đúng cỡ hiển thị và đổi sang AVIF/WebP
    remotePatterns: [{ protocol: "https", hostname: "assets-bucket.deadlock-api.com", pathname: "/assets-api-res/**" }],
    formats: ["image/avif", "image/webp"],
    // Ảnh game hầu như không đổi → cache lâu (31 ngày)
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 1080, 1920],
    imageSizes: [64, 96, 128, 256, 384, 640],
    qualities: [60, 75],
  },
  compress: true,
};

export default nextConfig;
