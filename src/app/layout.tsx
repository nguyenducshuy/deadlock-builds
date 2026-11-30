import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { NavLinks } from "@/components/NavLinks";
import "./globals.css";

// Radiance: phông chữ thân + tiêu đề của Deadlock khi chạy tiếng Việt (xem src/fonts/VALVE-FONTS.txt)
const radiance = localFont({
  src: [
    { path: "../fonts/Radiance-regular.otf", weight: "400", style: "normal" },
    { path: "../fonts/Radiance-regularitalic.otf", weight: "400", style: "italic" },
    { path: "../fonts/Radiance-semibold.otf", weight: "500 600", style: "normal" },
    { path: "../fonts/Radiance-semibolditalic.otf", weight: "500 600", style: "italic" },
    { path: "../fonts/Radiance-bold.otf", weight: "700 900", style: "normal" },
  ],
  variable: "--font-radiance",
  display: "swap",
});

// VALVE Pulp bổ sung dấu tiếng Việt (gói Deadlock VN) — chỉ dùng cho logo
const pulp = localFont({
  src: [{ path: "../fonts/DeadlockVN-Pulp-Bold.ttf", weight: "700" }],
  variable: "--font-pulp",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Deadlock Builds", template: "%s · Deadlock Builds" },
  description: "Build đồ, thứ tự nâng kỹ năng và thông số trang bị cho các tướng Deadlock.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${radiance.variable} ${pulp.variable}`}>
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Bỏ qua đến nội dung
        </a>
        <header className="sticky top-0 z-30 border-b border-white/5 bg-ink/75 backdrop-blur-xl">
          <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-4 sm:px-4">
            <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="Deadlock Builds — trang chủ">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-gold to-gold-dim text-[#17130b] shadow-[0_0_20px_-4px_rgba(216,179,106,0.6)]">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                  <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 4.2 5 2.8v6l-5 2.8-5-2.8V9l5-2.8Z" fill="currentColor" />
                </svg>
              </span>
              <span className="hidden font-logo text-lg leading-none text-white min-[420px]:inline">
                Deadlock <span className="text-gold">Builds</span>
              </span>
            </Link>
            <NavLinks />
          </div>
        </header>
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
          </div>
        </footer>
      </body>
    </html>
  );
}
