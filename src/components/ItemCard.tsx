import type { Item, Slot } from "@/lib/types";
import { Hover } from "./Hover";
import { ItemTooltipCard } from "./tooltips";

/** Ô trang bị kiểu "giấy" như shop trong game, rê chuột hiện tooltip đầy đủ */

const CARD: Record<Slot, string> = {
  weapon: "bg-gradient-to-b from-[#f3e7d2] to-[#e3d2b4] text-[#2b1d10] hover:ring-weapon",
  spirit: "bg-gradient-to-b from-[#e8e1f3] to-[#d3c8e6] text-[#221833] hover:ring-spirit",
  vitality: "bg-gradient-to-b from-[#e4ecd8] to-[#cfdcbe] text-[#182412] hover:ring-vitality",
};

const STRIP: Record<Slot, string> = {
  weapon: "bg-weapon",
  spirit: "bg-spirit",
  vitality: "bg-vitality",
};

export function ItemCard({
  item,
  dim = false,
  size = "md",
}: {
  item: Item;
  dim?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const slot = item.slot ?? "weapon";
  const img = size === "lg" ? "h-16 w-16" : size === "sm" ? "h-10 w-10" : "h-12 w-12";
  return (
    <Hover content={<ItemTooltipCard item={item} />} className="block h-full">
      <div
        tabIndex={0}
        className={`relative flex h-full cursor-help flex-col items-center gap-1 overflow-hidden rounded-lg px-1.5 pb-2 pt-2.5 text-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)] ring-2 ring-transparent transition duration-150 hover:-translate-y-0.5 ${CARD[slot]} ${
          dim ? "opacity-20" : ""
        }`}
      >
        <span className={`absolute inset-x-0 top-0 h-1 ${STRIP[slot]}`} />
        {item.tooltip?.imbue && (
          // Ruy băng "PHÙ PHÉP" như trong shop của game
          <span className="absolute left-1/2 top-[42%] z-10 -translate-x-1/2 -rotate-6 whitespace-nowrap rounded-sm bg-[#3b2a5c] px-1.5 py-px text-[9px] font-black uppercase tracking-wide text-white shadow">
            Phù phép
          </span>
        )}
        {item.image ? (
          <img src={item.image} alt="" loading="lazy" className={`${img} object-contain drop-shadow`} />
        ) : (
          <div className={img} />
        )}
        <span className={`font-bold leading-tight ${size === "lg" ? "text-[13px]" : "text-[11.5px]"}`}>{item.name}</span>
      </div>
    </Hover>
  );
}
