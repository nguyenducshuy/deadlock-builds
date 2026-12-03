"use client";

import { useMemo, useState } from "react";
import type { Item, Slot } from "@/lib/types";
import { ItemCard } from "./ItemCard";
import { itemPath } from "@/lib/slug";

type Sort = "pick" | "win";

const SLOTS: { id: Slot | "all"; label: string }[] = [
  { id: "all", label: "Tất cả" },
  { id: "weapon", label: "Vũ Khí" },
  { id: "spirit", label: "Phép" },
  { id: "vitality", label: "Phòng Thủ" },
];

/** Trang bị kèm tỉ lệ mua / thắng của riêng một tướng (deadlock-api analytics) */
export function HeroItems({ items, heroName }: { items: Item[]; heroName: string }) {
  const [sort, setSort] = useState<Sort>("pick");
  const [slot, setSlot] = useState<Slot | "all">("all");
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(() => {
    const withUsage = items.filter((i) => i.usage && (slot === "all" || i.slot === slot));
    // Tỉ lệ thắng chỉ đáng tin khi trang bị được mua đủ nhiều
    const pool = sort === "win" ? withUsage.filter((i) => i.usage!.pickN >= 0.02) : withUsage;
    return pool.sort((a, b) =>
      sort === "pick" ? b.usage!.pickN - a.usage!.pickN : b.usage!.winN - a.usage!.winN,
    );
  }, [items, sort, slot]);

  if (!items.some((i) => i.usage)) {
    return <p className="text-sm text-muted">Chưa tải được thống kê trang bị cho {heroName}.</p>;
  }

  const shown = showAll ? list : list.slice(0, 18);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg bg-black/30 p-1" role="group" aria-label="Sắp xếp">
          {(
            [
              ["pick", "Mua nhiều nhất"],
              ["win", "Thắng nhiều nhất"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={sort === id}
              onClick={() => setSort(id)}
              className={`rounded-md px-3 py-1.5 text-sm font-bold transition ${
                sort === id ? "bg-gold text-[#17130b]" : "text-text/70 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Nhóm trang bị">
          {SLOTS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={slot === s.id}
              onClick={() => setSlot(s.id)}
              className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
                slot === s.id ? "bg-white/15 text-white" : "bg-white/5 text-text/65 hover:text-white"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-2.5">
        {shown.map((item, i) => (
          <div key={item.id} className="relative">
            <span className="absolute -left-1.5 -top-1.5 z-10 grid h-6 w-6 place-items-center rounded-full bg-[#0b0f0e] text-[11px] font-bold text-gold ring-1 ring-gold/40">
              {i + 1}
            </span>
            <ItemCard item={item} showUsage href={itemPath(item.name)} />
          </div>
        ))}
      </div>

      {list.length > 18 && (
        <button type="button" className="btn w-full" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Thu gọn" : `Xem tất cả ${list.length} trang bị`}
        </button>
      )}
      <p className="text-xs text-muted">
        Số liệu deadlock-api từ bản cập nhật lớn gần nhất (tối đa 30 ngày): “Mua” = tỉ lệ trận {heroName} mua trang bị này, “Thắng” = tỉ lệ thắng của những trận đó.
        {sort === "win" && " Chỉ tính trang bị được mua từ 2% số trận trở lên."}
      </p>
    </div>
  );
}
