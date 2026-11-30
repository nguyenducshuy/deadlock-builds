import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";

// Deadlock VN Catalog: Jost bổ sung dấu tiếng Việt (SIL OFL 1.1, xem src/fonts/OFL.txt)
const catalog = localFont({
  src: [
    { path: "../fonts/DeadlockVN-Catalog-Regular.ttf", weight: "400" },
    { path: "../fonts/DeadlockVN-Catalog-Medium.ttf", weight: "500" },
    { path: "../fonts/DeadlockVN-Catalog-SemiBold.ttf", weight: "600" },
    { path: "../fonts/DeadlockVN-Catalog-Bold.ttf", weight: "700" },
    { path: "../fonts/DeadlockVN-Catalog-Black.ttf", weight: "900" },
  ],
  variable: "--font-catalog",
  display: "swap",
  preload: false, // chỉ là phông dự phòng
});

// VALVE Pulp / VALVE Oracle bổ sung dấu tiếng Việt — nội dung game của Valve, xem src/fonts/VALVE-FONTS.txt
const pulp = localFont({
  src: [{ path: "../fonts/DeadlockVN-Pulp-Bold.ttf", weight: "700" }],
  variable: "--font-pulp",
  display: "swap",
});

const oracle = localFont({
  src: [
    { path: "../fonts/DeadlockVN-Oracle-Medium.ttf", weight: "400 500", style: "normal" },
    { path: "../fonts/DeadlockVN-Oracle-MediumItalic.ttf", weight: "400 500", style: "italic" },
    { path: "../fonts/DeadlockVN-Oracle-SemiBold.ttf", weight: "600 900", style: "normal" },
  ],
  variable: "--font-oracle",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Deadlock Builds", template: "%s · Deadlock Builds" },
  description: "Build đồ và thứ tự nâng kỹ năng cho các tướng Deadlock.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${catalog.variable} ${pulp.variable} ${oracle.variable}`}>
      <body className="antialiased">
        <header className="border-b border-line/70 bg-ink/80 backdrop-blur sticky top-0 z-20">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
            <Link href="/" className="font-display text-lg font-bold uppercase text-gold">
              Deadlock<span className="text-text"> Builds</span>
            </Link>
            <nav className="flex items-center gap-5 text-sm text-muted">
              <Link href="/" className="hover:text-text">
                Tướng
              </Link>
              <Link href="/items" className="hover:text-text">
                Trang bị
              </Link>
              <Link href="/admin" className="hover:text-text">
                Admin
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-6xl px-4 pb-10 pt-6 text-xs text-muted">
          Trang fan, không liên kết với Valve. Dữ liệu game từ{" "}
          <a href="https://deadlock-api.com" className="underline hover:text-text" target="_blank" rel="noreferrer">
            deadlock-api.com
          </a>
          .
        </footer>
      </body>
    </html>
  );
}
