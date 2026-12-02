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
  // Khôi phục bản sao lưu gửi cả bộ build (~2–3MB) qua server action (mặc định chỉ 1MB; Vercel cho tối đa 4,5MB)
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
};

export default nextConfig;
