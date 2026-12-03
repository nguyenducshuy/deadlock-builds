"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Tướng", match: (p: string) => p === "/" || p.startsWith("/heroes") },
  { href: "/items", label: "Trang bị", match: (p: string) => p.startsWith("/items") },
  { href: "/meta", label: "Meta", match: (p: string) => p.startsWith("/meta") },
  { href: "/patches", label: "Cập nhật", match: (p: string) => p.startsWith("/patches") },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1 rounded-xl bg-white/[0.03] p-1 ring-1 ring-inset ring-white/5">
      {LINKS.map((l) => {
        const active = l.match(pathname);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition sm:px-3.5 ${
              active ? "bg-gold text-[#17130b] shadow" : "text-muted hover:bg-white/5 hover:text-text"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
