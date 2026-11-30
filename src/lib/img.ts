/**
 * Đường dẫn ảnh đã tối ưu qua bộ xử lý ảnh của Next/Vercel (/_next/image):
 * thu nhỏ đúng cỡ hiển thị + AVIF/WebP, cache 31 ngày (xem next.config.ts).
 * Dùng với <img> thường để không đổi bố cục. SVG và ảnh ngoài deadlock-api giữ nguyên.
 *
 * `w` phải nằm trong imageSizes / deviceSizes của next.config.ts.
 */
export type ImgWidth = 64 | 96 | 128 | 256 | 384 | 640 | 1080 | 1920;

export function img(url: string | null | undefined, w: ImgWidth, q: 60 | 75 = 75): string | undefined {
  if (!url) return undefined;
  if (!url.startsWith("https://assets-bucket.deadlock-api.com/") || url.endsWith(".svg")) return url;
  return `/_next/image?url=${encodeURIComponent(url)}&w=${w}&q=${q}`;
}
