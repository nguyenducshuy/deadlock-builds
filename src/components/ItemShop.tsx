"use client";

import { useMemo, useState } from "react";
import type { Item, Slot } from "@/lib/types";
import { ItemCard } from "./ItemCard";
import { SoulIcon } from "./tooltips";

const COLUMNS: { slot: Slot; title: string; vi: string; tagline: string; head: string; tab: string }[] = [
  {
    slot: "weapon",
    title: "Weapon",
    vi: "Vũ Khí",
    tagline: "Stock up!",
    head: "from-[#d17a26] via-[#a85a1c] to-[#7b4116]",
    tab: "bg-[#c06a22]",
  },
  {
    slot: "spirit",
    title: "Spirit",
    vi: "Phép",
    tagline: "Big deal!",
    head: "from-[#8b64cf] via-[#6a49a8] to-[#45306f]",
    tab: "bg-[#7651b5]",
  },
  {
    slot: "vitality",
    title: "Vitality",
    vi: "Phòng Thủ",
    tagline: "Feel good!",
    head: "from-[#74b545] via-[#548f31] to-[#335a21]",
    tab: "bg-[#5c9a35]",
  },
];

/** Danh mục ở đầu shop trong game, gom từ mã phân loại (shop_filters) */
const CATEGORIES: { id: string; label: string; test: (f: string) => boolean }[] = [
  { id: "physical", label: "Vật Lý", test: (f) => /^weapon_|^melee$|^physical_additional/.test(f) },
  { id: "spirit", label: "Phép", test: (f) => /^spirit_(damage$|cooldown|duration|range|additional)/.test(f) },
  {
    id: "defense",
    label: "Phòng Thủ",
    test: (f) => /^(hp|regen|out_of_combat_regen|barrier|healing|lifesteal|physical_resist|spirit_resist|melee_resist|debuff_resist|slow_resist|anti_cc|invulnerability)$/.test(f),
  },
  { id: "mobility", label: "Cơ Động", test: (f) => /^(move_speed|sprint|stamina|jump_and_dash|teleport|stealth)$/.test(f) },
  {
    id: "disrupt",
    label: "Phá Rối",
    test: (f) => /^(bullet_vuln|spirit_vuln|anti_heal|bullet_damage_reduction|fire_rate_reduction|spirit_damage_reduction|mobility_reduction)$|^status_/.test(f),
  },
  { id: "active", label: "Kích Hoạt", test: () => false },
  { id: "imbue", label: "Phù Phép", test: () => false },
];

function inCategory(item: Item, id: string) {
  const t = item.tooltip;
  if (!t) return false;
  if (id === "active") return t.blocks.some((b) => b.kind === "active");
  if (id === "imbue") return t.imbue;
  const cat = CATEGORIES.find((c) => c.id === id)!;
  return t.filters.some(cat.test);
}

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

export function ItemShop({ items }: { items: Item[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [mobileSlot, setMobileSlot] = useState<Slot>("weapon");

  const costs = useMemo(() => Array.from(new Set(items.map((i) => i.cost ?? 0))).sort((a, b) => a - b), [items]);
  const q = fold(query.trim());
  const matches = (i: Item) =>
    (!category || inCategory(i, category)) &&
    (!q || fold(i.name).includes(q) || fold(i.nameAlt).includes(q) || (i.tooltip?.tags ?? []).some((t) => fold(t).includes(q)));
  const filtering = Boolean(q || category);

  // Rê chuột vào một trang bị: trang bị cha (Cần có) và con (Nâng cấp thành) sáng lên, còn lại mờ đi
  const [hovered, setHovered] = useState<Item | null>(null);
  const related = useMemo(() => {
    if (!hovered?.tooltip) return null;
    const names = [...hovered.tooltip.components, ...hovered.tooltip.upgradesTo].map((r) => r.name);
    return names.length ? new Set(names) : null;
  }, [hovered]);
  const found = filtering ? items.filter(matches).length : items.length;

  return (
    <div className="space-y-4">
      <div className="paper z-20 flex lg:sticky lg:top-[72px] flex-wrap items-center gap-3 rounded-xl p-2.5 backdrop-blur-xl">
        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            className="input !rounded-lg !py-2.5 !pl-9"
            placeholder="Tìm trang bị: tên Anh / Việt, hoặc công dụng (Choáng, Hồi Máu…)"
            aria-label="Tìm trang bị"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(category === c.id ? null : c.id)}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                category === c.id ? "bg-gold text-[#17130b] shadow" : "bg-white/5 text-text/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
        {filtering && (
          <span className="flex items-center gap-2 text-sm text-text/70">
            {found} kết quả
            <button
              type="button"
              className="text-gold hover:underline"
              onClick={() => {
                setQuery("");
                setCategory(null);
              }}
            >
              Xoá lọc
            </button>
          </span>
        )}
        <div className="flex gap-1 lg:hidden">
          {COLUMNS.map((c) => (
            <button
              key={c.slot}
              type="button"
              onClick={() => setMobileSlot(c.slot)}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                mobileSlot === c.slot ? `${c.tab} text-white shadow` : "bg-white/5 text-muted"
              }`}
            >
              {c.vi}
            </button>
          ))}
        </div>
      </div>

      <div className="paper overflow-hidden rounded-2xl">
        {/* Tiêu đề cột như shop trong game */}
        <div className="grid grid-cols-[64px_1fr] lg:grid-cols-[64px_1fr_1fr_1fr]">
          <div className="bg-black/20" />
          {COLUMNS.map((c) => (
            <div
              key={c.slot}
              className={`relative overflow-hidden bg-gradient-to-br ${c.head} ${c.slot === mobileSlot ? "block" : "hidden"} px-5 py-3 lg:block`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(255,255,255,0.2),transparent_60%)]" />
              <div className="relative flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl italic text-white drop-shadow">{c.title}</span>
                <span className="text-sm font-semibold italic text-white/70">{c.tagline}</span>
              </div>
              <span className="relative text-xs font-semibold uppercase tracking-widest text-white/70">{c.vi}</span>
            </div>
          ))}
        </div>

        {/* Hàng theo mức giá */}
        {costs.map((cost) => (
          <div key={cost} className="grid grid-cols-[64px_1fr] border-t border-white/5 lg:grid-cols-[64px_1fr_1fr_1fr]">
            <div className="flex flex-col items-center gap-0.5 bg-black/20 pt-4 text-[#8ff5d2]">
              <SoulIcon className="h-3.5 w-3.5" />
              <span className="text-sm font-bold">{cost.toLocaleString("vi-VN")}</span>
            </div>
            {COLUMNS.map((c) => (
              <div
                key={c.slot}
                className={`${c.slot === mobileSlot ? "grid" : "hidden"} grid-cols-[repeat(auto-fill,minmax(84px,1fr))] content-start gap-2 p-3 lg:grid lg:border-l lg:border-white/5`}
              >
                {items
                  .filter((i) => i.slot === c.slot && (i.cost ?? 0) === cost)
                  .map((item) => (
                    <ItemCard
                      key={item.id}
                      item={item}
                      related={Boolean(related?.has(item.name))}
                      dim={!matches(item) || Boolean(related && item.id !== hovered?.id && !related.has(item.name))}
                      onHoverChange={(on) => setHovered((cur) => (on ? item : cur?.id === item.id ? null : cur))}
                    />
                  ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
