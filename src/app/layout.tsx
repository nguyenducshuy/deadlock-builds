import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { GlobalSearch } from "@/components/GlobalSearch";
import { NavLinks } from "@/components/NavLinks";
import { MODE_SCRIPT, StatsModeProvider, StatsModeSwitch } from "@/components/StatsMode";
import { paletteCss } from "@/lib/palette";
import { getPaletteOverrides } from "@/lib/paletteServer";
import { og } from "@/lib/seo";
import "./globals.css";

// Radiance: phông chữ thân + tiêu đề của Deadlock khi chạy tiếng Việt (xem src/fonts/VALVE-FONTS.txt).
// WOFF2, chỉ 3 độ đậm (~126KB); chữ nghiêng (ít dùng) để trình duyệt tự nghiêng.
const radiance = localFont({
  src: [
    { path: "../fonts/Radiance-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Radiance-semibold.woff2", weight: "500 600", style: "normal" },
    { path: "../fonts/Radiance-bold.woff2", weight: "700 900", style: "normal" },
  ],
  variable: "--font-radiance",
  display: "swap",
});

export const metadata: Metadata = {
  // Domain chính: ảnh card (og:image) cần đường dẫn tuyệt đối đúng domain này
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://buildlock.vercel.app"),
  title:{ default: "Deadlock Builds", template: "%s · Deadlock Builds" },
  description: "Build đồ, thứ tự nâng kỹ năng và thông số trang bị cho các tướng Deadlock.",
  openGraph: og("/", "Deadlock Builds", "Build đồ, thứ tự nâng kỹ năng và thông số trang bị cho các tướng Deadlock."),
};

// Không đọc cookie ở đây: chỉ cần một chỗ đọc là mọi trang thành trang động, máy chủ phải dựng lại từ đầu mỗi lần mở
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: MODE_SCRIPT đổi data-mode trước khi React chạy
    <html lang="vi" className={radiance.variable} data-mode="all" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MODE_SCRIPT }} />
        {/* Bảng màu (mặc định + màu chọn ở /admin/mau), đè lên @theme của globals.css */}
        <style id="palette" dangerouslySetInnerHTML={{ __html: paletteCss(await getPaletteOverrides()) }} />
      </head>
      <body className="antialiased">
        <StatsModeProvider>
          <a href="#main" className="skip-link">
            Bỏ qua đến nội dung
          </a>
          <header className="sticky top-0 z-30 border-b border-white/5 bg-ink/75 backdrop-blur-xl">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-4">
              <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Deadlock Builds — trang chủ">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-gold to-gold-dim text-on-gold shadow-[0_0_20px_-4px_rgba(216,179,106,0.6)]">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                    <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 4.2 5 2.8v6l-5 2.8-5-2.8V9l5-2.8Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="hidden font-logo text-lg leading-none text-white min-[420px]:inline">
                  Deadlock <span className="text-gold">Builds</span>
                </span>
              </Link>
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                <NavLinks />
                <GlobalSearch />
                <StatsModeSwitch className="hidden sm:grid" />
              </div>
            </div>
          </header>
          {/* Điện thoại: thanh đầu trang hết chỗ → nút chọn chế độ trận ở dòng riêng, căn phải dưới ô tìm kiếm */}
          <div className="mx-auto flex max-w-7xl justify-end px-3 pt-2 sm:hidden">
            <StatsModeSwitch />
          </div>
          <main id="main" className="mx-auto max-w-7xl px-3 py-5 sm:px-4 sm:py-8">
            {children}
          </main>
          <footer className="border-t border-white/5">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs text-muted">
              <span>Trang fan, không liên kết với Valve.</span>
              <span>
                Dữ liệu game từ{" "}
                <a href="https://deadlock-api.com" className="underline hover:text-text" target="_blank" rel="noreferrer">
                  deadlock-api.com
                </a>{" "}
                · Việt hoá theo gói Deadlock VN
              </span>
              {/* Quản trị để riêng dưới chân trang, tách khỏi menu chính cho người xem khỏi nhầm */}
              <Link href="/admin" prefetch={false} className="basis-full text-text/40 underline-offset-2 hover:text-text hover:underline sm:basis-auto">
                Quản trị
              </Link>
            </div>
          </footer>
        </StatsModeProvider>
      </body>
    </html>
  );
}
