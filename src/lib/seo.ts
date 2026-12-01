import type { Metadata } from "next";

/**
 * Thẻ Open Graph (Facebook/Zalo/Discord) cho một trang. Phải ghi ảnh card (src/app/opengraph-image.jpg)
 * ở đây: openGraph của trang con thay hẳn openGraph của layout, kể cả ảnh tự sinh từ file.
 */
export const og = (url: string, title?: string, description?: string): Metadata["openGraph"] => ({
  type: "website",
  siteName: "Deadlock Builds",
  locale: "vi_VN",
  url,
  title,
  description,
  images: [{ url: "/opengraph-image.jpg", width: 616, height: 353, alt: "Deadlock Builds" }],
});
