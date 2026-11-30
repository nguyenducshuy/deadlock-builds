"use client";

import { useMemo, useState } from "react";
import type { Item, Slot } from "@/lib/types";
import { Hover } from "./Hover";
import { ItemTooltipCard } from "./tooltips";

const COLUMNS: { slot: Slot; title: string; vi: string; head: string; card: string; ring: string }[] = [
  {
    slot: "weapon",
    title: "Weapon",
    vi: "Vũ Khí",
    head: "bg-gradient-to-r from-[#b8651f] to-[#7b4116]",
    card: "bg-[#efe3cf] text-[#2b1d10]",
    ring: "hover:ring-weapon",
  },
  {
    slot: "spirit",
    title: "Spirit",
    vi: "Phép",
    head: "bg-gradient-to-r from-[#7651b5] to-[#45306f]",
    card: "bg-[#e3dcef] text-[#221833]",
    ring: "hover:ring-spirit",
  },
  {
    slot: "vitality",
    title: "Vitality",
    vi: "Phòng Thủ",
    head: "bg-gradient-to-r from-[#5c9a35] to-[#335a21]",
    card: "bg-[#dfe8d3] text-[#182412]",
    ring: "hover:ring-vitality",
  },
];

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

export function ItemShop({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [mobileSlot, setMobileSlot] = useState<Slot>("weapon");

  const costs = useMemo(
    () => Array.from(new Set(items.map((i) => i.cost ?? 0))).sort((a, b) => a - b),
    [items],
  );
  const q = fold(query.trim());
  const matches = (i: Item) => !q || fold(i.name).includes(q) || fold(i.nameAlt).includes(q);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          className="input max-w-sm"
          placeholder="Tìm trang bị (English / Việt)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex gap-1 lg:hidden">
          {COLUMNS.map((c) => (
            <button
              key={c.slot}
              type="button"
              onClick={() => setMobileSlot(c.slot)}
              className={`rounded px-3 py-1.5 text-sm font-semibold ${mobileSlot === c.slot ? `${c.head} text-white` : "bg-panel-2 text-muted"}`}
            >
              {c.vi}
            </button>
          ))}
        </div>
        <span className="text-xs text-muted">Rê chuột vào trang bị để xem chi tiết.</span>
      </div>

      <div className="overflow-hidden rounded-lg border border-line bg-[#d9cdb6]/[0.06]">
        {/* Tiêu đề cột */}
        <div className="grid grid-cols-[56px_1fr] lg:grid-cols-[56px_1fr_1fr_1fr]">
          <div />
          {COLUMNS.map((c) => (
            <div
              key={c.slot}
              className={`${c.head} ${c.slot === mobileSlot ? "block" : "hidden"} px-4 py-2 lg:block`}
            >
              <span className="font-display text-2xl text-white">{c.title}</span>
              <span className="ml-2 text-sm text-white/75">{c.vi}</span>
            </div>
          ))}
        </div>

        {/* Hàng theo mức giá */}
        {costs.map((cost) => (
          <div key={cost} className="grid grid-cols-[56px_1fr] border-t border-line/60 lg:grid-cols-[56px_1fr_1fr_1fr]">
            <div className="flex items-start justify-center pt-3 font-display text-sm text-gold">
              {cost.toLocaleString("vi-VN")}
            </div>
            {COLUMNS.map((c) => (
              <div
                key={c.slot}
                className={`${c.slot === mobileSlot ? "grid" : "hidden"} grid-cols-[repeat(auto-fill,minmax(76px,1fr))] content-start gap-2 p-3 lg:grid lg:border-l lg:border-line/40`}
              >
                {items
                  .filter((i) => i.slot === c.slot && (i.cost ?? 0) === cost)
                  .map((item) => (
                    <Hover key={item.id} content={<ItemTooltipCard item={item} />} className="block">
                      <div
                        tabIndex={0}
                        className={`flex h-full cursor-help flex-col items-center gap-1 rounded-md p-1.5 text-center ring-2 ring-transparent transition ${c.card} ${c.ring} ${
                          matches(item) ? "" : "opacity-20"
                        }`}
                      >
                        {item.image ? (
                          <img src={item.image} alt="" loading="lazy" className="h-12 w-12 object-contain" />
                        ) : (
                          <div className="h-12 w-12" />
                        )}
                        <span className="text-[11px] font-semibold leading-tight">{item.name}</span>
                      </div>
                    </Hover>
                  ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
