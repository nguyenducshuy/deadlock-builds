"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { publicPath } from "@/lib/statsMode";
import { useModePending } from "./StatsMode";

const LINKS = [
  { href: "/", label: "Tướng", match: (p: string) => p === "/" || p.startsWith("/heroes") },
  { href: "/items", label: "Trang bị", match: (p: string) => p.startsWith("/items") },
  { href: "/meta", label: "Meta", match: (p: string) => p.startsWith("/meta") },
  { href: "/tool", label: "Tool", match: (p: string) => p.startsWith("/tool") },
  { href: "/patches", label: "Cập nhật", match: (p: string) => p.startsWith("/patches") },
];

export function NavLinks() {
  const pathname = publicPath(usePathname());
  const router = useRouter();
  const pending = useModePending();
  const switching = useRef(false);
  // Đổi chế độ trận xong: các trang đã tải trước là của chế độ cũ nên bị bỏ → tải trước lại, bấm mục nào là có ngay
  useEffect(() => {
    if (switching.current && !pending) for (const l of LINKS) router.prefetch(l.href);
    switching.current = pending;
  }, [pending, router]);
  return (
    <nav className="flex items-center gap-0.5 rounded-xl sm:gap-1 bg-white/[0.03] p-1 ring-1 ring-inset ring-white/5">
      {LINKS.map((l) => {
        const active = l.match(pathname);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[12.5px] font-semibold transition sm:px-3.5 sm:text-sm ${
              active ? "bg-gold text-on-gold shadow" : "text-muted hover:bg-white/5 hover:text-text"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
