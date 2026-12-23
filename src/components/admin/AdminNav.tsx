"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Quản lý build" },
  { href: "/admin/mau", label: "Bảng màu" },
];

/** Menu trang quản trị, tô mục đang mở */
export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Quản trị" className="-ml-2 flex gap-1">
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          aria-current={path === l.href ? "page" : undefined}
          className={`rounded-md px-3 py-1.5 font-semibold transition ${path === l.href ? "bg-gold/15 text-gold" : "text-muted hover:bg-white/5 hover:text-text"}`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
