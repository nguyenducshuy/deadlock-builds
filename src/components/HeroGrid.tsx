"use client";

import Link from "next/link";
import { useState } from "react";

export type HeroCard = {
  id: number;
  name: string;
  card: string | null;
  role: string;
  tags: string[];
  builds: number;
  /** Độ khó 1-3 */
  complexity: number | null;
};

/** 3 vạch độ khó như màn chọn tướng */
export function Difficulty({
  value,
  className = "",
  size = "md",
}: {
  value: number | null;
  className?: string;
  /** sm: vạch nhỏ trên ô chọn tướng */
  size?: "sm" | "md";
}) {
  if (value == null) return null;
  const label = ["Dễ", "Trung bình", "Khó"][value - 1] ?? "";
  const bar = size === "sm" ? "h-[3px] w-2" : "h-1.5 w-3";
  return (
    <span
      className={`inline-flex items-center ${size === "sm" ? "gap-0.5" : "gap-1"} ${className}`}
      title={`Độ khó: ${label}`}
      aria-label={`Độ khó: ${label}`}
    >
      {[1, 2, 3].map((n) => (
        <span key={n} className={`${bar} rounded-full ${n <= value ? "bg-gold" : "bg-white/25"}`} />
      ))}
    </span>
  );
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

/** Lưới chọn tướng có tìm kiếm (tên, vai trò, thẻ) */
export function HeroGrid({ heroes }: { heroes: HeroCard[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<number | null>(null);
  const q = fold(query.trim());
  const shown = heroes.filter(
    (h) => (!q || fold([h.name, h.role, ...h.tags].join(" ")).includes(q)) && (!level || h.complexity === level),
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
      <div className="relative w-full max-w-md sm:w-auto sm:flex-1">
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          className="input !rounded-lg !py-2.5 !pl-9"
          placeholder="Tìm tướng theo tên, vai trò (vd: Người Bảo Vệ)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Tìm tướng"
        />
      </div>
      <div className="flex flex-wrap gap-1" role="group" aria-label="Lọc theo độ khó">
        {[
          [null, "Mọi độ khó"],
          [1, "Dễ"],
          [2, "Trung bình"],
          [3, "Khó"],
        ].map(([v, label]) => (
          <button
            key={String(v)}
            type="button"
            aria-pressed={level === v}
            onClick={() => setLevel(v as number | null)}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${
              level === v ? "bg-gold text-[#17130b]" : "bg-white/5 text-text/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            {v ? <Difficulty value={v as number} /> : null}
            {label as string}
          </button>
        ))}
      </div>
      </div>

      {shown.length === 0 ? (
        <p className="text-sm text-muted">Không có tướng phù hợp.</p>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {shown.map((hero) => (
            <Link
              key={hero.id}
              href={`/heroes/${hero.id}`}
              className="group relative overflow-hidden rounded-xl bg-[#141918] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/10 transition duration-200 hover:-translate-y-1 hover:ring-2 hover:ring-gold"
            >
              <div className="aspect-[3/4] w-full">
                {hero.card && (
                  <img
                    src={hero.card}
                    alt={hero.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                )}
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-2.5 pb-2 pt-10">
                <div className="truncate font-display text-[15px] text-white">{hero.name}</div>
                <div className="line-clamp-2 max-h-0 overflow-hidden text-[11px] leading-tight text-[#9fe9cf] opacity-0 transition-all duration-200 group-hover:max-h-10 group-hover:opacity-100">
                  {hero.role}
                </div>
                <div className="mt-1 flex items-center justify-between gap-1">
                  <Difficulty value={hero.complexity} />
                  <span className={`text-[11px] font-semibold ${hero.builds ? "text-gold" : "text-white/40"}`}>
                    {hero.builds} build
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
