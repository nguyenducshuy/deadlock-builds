"use client";

import { useMemo, useState } from "react";
import { img } from "@/lib/img";
import type { PatchSummary } from "@/lib/patches";
import { HoverLink } from "../HoverLink";
import { KIND, ago } from "./style";

const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];

const KIND_TAG: Record<PatchSummary["kind"], { label: string; cls: string } | null> = {
  big: { label: "Bản lớn", cls: "bg-gold text-on-gold" },
  minor: null,
  news: { label: "Thông báo", cls: "bg-patch-fix/20 text-[#a9c4e6]" },
  old: { label: "Bản cũ", cls: "bg-white/10 text-text/60" },
};

/** Màu viền trái: nghiêng về giảm / tăng / cân bằng */
function accent(p: PatchSummary) {
  if (p.kind === "news") return KIND.fix.color;
  if (p.kind === "old") return "#3a4440";
  if (p.nerf > p.buff) return KIND.nerf.color;
  if (p.buff > p.nerf) return KIND.buff.color;
  return KIND.adjust.color;
}

function Card({ p, maxCount }: { p: PatchSummary; maxCount: number }) {
  const [y, m, d] = p.date.split("-").map(Number);
  const total = p.nerf + p.adjust + p.buff;
  const tag = KIND_TAG[p.kind];
  const inner = (
    <>
      <div className="w-14 shrink-0 text-center sm:w-16">
        <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: accent(p) }}>
          Th {m}
        </div>
        <div className="font-display text-3xl leading-none text-white sm:text-4xl">{d}</div>
        <div className="mt-0.5 text-[10px] text-text/40">{y}</div>
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h3 className="truncate font-display text-base text-white sm:text-lg">{p.title}</h3>
          {tag && <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${tag.cls}`}>{tag.label}</span>}
        </div>
        {total > 0 ? (
          <div className="mt-2 flex items-center gap-2">
            <div
              className="flex h-1.5 overflow-hidden rounded-full bg-white/5"
              style={{ width: `${Math.max(18, (total / maxCount) * 100)}%` }}
              aria-hidden
            >
              {(["nerf", "adjust", "buff"] as const).map((k) =>
                p[k] ? <span key={k} style={{ width: `${(p[k] / total) * 100}%`, background: KIND[k].color }} /> : null,
              )}
            </div>
          </div>
        ) : (
          p.snippet && <p className="mt-1 line-clamp-2 text-xs text-text/55">{p.snippet}</p>
        )}
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {(["nerf", "adjust", "buff"] as const).map((k) =>
            p[k] ? (
              <span key={k} className="font-bold tabular-nums" style={{ color: KIND[k].color }} title={KIND[k].label}>
                {KIND[k].sym} {p[k]} <span className="font-normal text-text/50">{KIND[k].short.toLowerCase()}</span>
              </span>
            ) : null,
          )}
          {p.general > 0 && <span className="text-text/50">{p.general} thay đổi chung</span>}
          <span className="text-text/35" suppressHydrationWarning>{ago(p.date)}</span>
        </div>
      </div>
      {p.top && (
        <div className="hidden shrink-0 items-center gap-2 rounded-lg bg-black/25 px-2.5 py-1.5 ring-1 ring-white/5 md:flex">
          {p.top.image && <img src={img(p.top.image, 96)} alt="" className="h-8 w-8 rounded-md object-cover" loading="lazy" />}
          <div className="leading-tight">
            <div className="text-[10px] uppercase tracking-wide text-text/45">Đổi nhiều nhất</div>
            <div className="text-sm font-semibold text-white">{p.top.name}</div>
          </div>
        </div>
      )}
      <span className="shrink-0 text-lg text-text/30 transition group-hover:translate-x-0.5 group-hover:text-gold" aria-hidden>
        {p.hasPage ? "›" : "↗"}
      </span>
    </>
  );
  const cls =
    "group flex items-center gap-3 rounded-xl border border-white/[0.07] border-l-[3px] bg-panel/80 px-3 py-3 transition hover:border-white/15 hover:bg-panel-2 sm:gap-4 sm:px-4";
  return p.hasPage ? (
    <HoverLink href={`/patches/${p.slug}`} className={cls} style={{ borderLeftColor: accent(p) }}>
      {inner}
    </HoverLink>
  ) : (
    <a href={p.link} target="_blank" rel="noreferrer" className={cls} style={{ borderLeftColor: accent(p) }}>
      {inner}
    </a>
  );
}

export function PatchList({ patches, heroes }: { patches: PatchSummary[]; heroes: { key: string; name: string }[] }) {
  const [hero, setHero] = useState("");
  const shown = useMemo(() => (hero ? patches.filter((p) => p.heroKeys.includes(hero)) : patches), [patches, hero]);
  const maxCount = Math.max(1, ...patches.map((p) => p.nerf + p.adjust + p.buff));
  const months = useMemo(() => {
    const out: { key: string; label: string; list: PatchSummary[] }[] = [];
    for (const p of shown) {
      const [y, m] = p.date.split("-").map(Number);
      const key = `${y}-${m}`;
      let g = out.find((x) => x.key === key);
      if (!g) out.push((g = { key, label: `${MONTHS[m - 1]} ${y}`, list: [] }));
      g.list.push(p);
    }
    return out;
  }, [shown]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-white sm:text-4xl">Cập nhật</h1>
          <p className="mt-1 text-sm text-text/60">Ghi chú cập nhật của Deadlock: tướng và trang bị được tăng, giảm sức mạnh ra sao.</p>
        </div>
        <label className="flex items-center gap-2 text-sm text-text/60">
          Lọc theo tướng
          <select
            value={hero}
            onChange={(e) => setHero(e.target.value)}
            className="h-9 rounded-lg border border-line bg-panel px-2 text-sm text-text outline-none focus:border-gold"
          >
            <option value="">Mọi tướng</option>
            {heroes.map((h) => (
              <option key={h.key} value={h.key}>
                {h.name}
              </option>
            ))}
          </select>
        </label>
      </header>

      {months.length === 0 && <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Chưa có bản cập nhật nào thay đổi tướng này.</p>}

      {months.map((g) => (
        <section key={g.key} className="space-y-2.5">
          <div className="flex items-center gap-3">
            <h2 className="rounded bg-white/[0.06] px-2 py-1 text-xs font-bold uppercase tracking-wider text-text/80">{g.label}</h2>
            <span className="h-px flex-1 bg-white/[0.07]" />
            <span className="text-xs tabular-nums text-text/40">{g.list.length}</span>
          </div>
          {g.list.map((p) => (
            <Card key={p.slug} p={p} maxCount={maxCount} />
          ))}
        </section>
      ))}
    </div>
  );
}
