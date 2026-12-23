"use client";

import Link from "next/link";
import { useState } from "react";
import { DeleteBuildButton } from "./DeleteBuildButton";
import { PublishToggle } from "./PublishToggle";

type Row = { id: string; title: string; published: boolean; updated: string; hero: string; icon: string | null; href: string };

const fold = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[đĐ]/g, "d").toLowerCase();

const STATUS = [
  { id: "all", label: "Tất cả", ok: () => true },
  { id: "public", label: "Công khai", ok: (b: Row) => b.published },
  { id: "draft", label: "Bản nháp", ok: (b: Row) => !b.published },
] as const;

/** Danh sách build ở trang admin: tìm theo tướng / tên build, lọc theo trạng thái. Mới sửa nằm trên */
export function BuildList({ builds }: { builds: Row[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<(typeof STATUS)[number]["id"]>("all");
  const q = fold(query.trim());
  const found = q ? builds.filter((b) => fold(`${b.hero} ${b.title}`).includes(q)) : builds;
  const shown = found.filter(STATUS.find((s) => s.id === status)!.ok);

  if (!builds.length) return <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">Chưa có build nào.</p>;
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <input
          className="input sm:!w-72"
          type="search"
          placeholder="Tìm theo tướng hoặc tên build…"
          aria-label="Tìm build"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div role="group" aria-label="Lọc theo trạng thái" className="flex gap-1">
          {STATUS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={status === s.id}
              onClick={() => setStatus(s.id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-semibold transition ${status === s.id ? "bg-gold text-on-gold" : "bg-white/5 text-muted hover:text-text"}`}
            >
              {s.label} <span className="opacity-60">{found.filter(s.ok).length}</span>
            </button>
          ))}
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">Không có build nào khớp.</p>
      ) : (
        <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
          {shown.map((b) => (
            <div key={b.id} className="flex flex-wrap items-center gap-3 px-4 py-2.5 hover:bg-white/[0.02]">
              {/* Điện thoại: tên build chiếm cả hàng, trạng thái + nút xuống hàng dưới */}
              <Link href={b.href} className="group flex min-w-0 flex-1 basis-full items-center gap-3 sm:basis-0">
                {b.icon ? <img src={b.icon} alt="" loading="lazy" className="h-10 w-10 shrink-0 rounded bg-panel-2" /> : <span className="h-10 w-10 shrink-0 rounded bg-panel-2" />}
                <span className="min-w-0">
                  <span className="block truncate font-medium group-hover:text-gold">{b.title}</span>
                  <span className="block text-xs text-muted">
                    {b.hero} · sửa lúc {b.updated}
                  </span>
                </span>
              </Link>
              <PublishToggle id={b.id} published={b.published} />
              <div className="ml-auto flex gap-2 sm:ml-0">
                <Link href={b.href} className="btn">
                  Sửa
                </Link>
                <DeleteBuildButton id={b.id} title={b.title} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
