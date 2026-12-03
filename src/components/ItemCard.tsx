"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { img } from "@/lib/img";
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

/** Màu tỉ lệ thắng: xanh ≥ 52%, đỏ < 48% */
export function winColor(win: number) {
  return win >= 0.52 ? "text-[#2f8a2a]" : win < 0.48 ? "text-[#b3362a]" : "text-current opacity-75";
}

/**
 * Hình khung theo kiểu kích hoạt, như shop trong game:
 * - Nội Tại: chữ nhật bo nhẹ.
 * - Kích Hoạt: đỉnh là mái vòm tròn (bo theo nửa chiều rộng ô), icon nằm trong khung tròn.
 * - Dùng Ngay / Bật-Tắt: chỉ góc trên phải bo vòm, icon nằm trong khung tròn.
 */
function shapeOf(item: Item): { card: string; round: boolean } {
  switch (item.tooltip?.activation) {
    case "Kích Hoạt":
      return {
        card: "rounded-b-lg [border-top-left-radius:50%_46px] [border-top-right-radius:50%_46px]",
        round: true,
      };
    case "Dùng Ngay":
    case "Bật / Tắt":
      return { card: "rounded-b-lg rounded-tl-lg [border-top-right-radius:60%_52px]", round: true };
    default:
      return { card: "rounded-md", round: false };
  }
}

export function ItemCard({
  item,
  dim = false,
  size = "md",
  showUsage = false,
  related = false,
  onHoverChange,
  href,
}: {
  item: Item;
  /** Trang riêng của trang bị: máy tính bấm vào ô để mở; điện thoại có nút trong khung tooltip */
  href?: string;
  dim?: boolean;
  size?: "sm" | "md" | "lg";
  /** Hiện tỉ lệ mua / thắng dưới tên */
  showUsage?: boolean;
  /** Đang được làm sáng vì là trang bị cha / con của trang bị đang rê chuột */
  related?: boolean;
  /** Báo cho shop biết đang rê chuột vào trang bị nào (để làm mờ / làm sáng) */
  onHoverChange?: (on: boolean) => void;
}) {
  const router = useRouter();
  const slot = item.slot ?? "weapon";
  // Icon to gần kín ô như shop trong game
  const iconSize = size === "lg" ? "h-[68px] w-[68px]" : size === "sm" ? "h-11 w-11" : "h-[58px] w-[58px]";
  const u = item.usage;
  const active = item.tooltip?.activation && item.tooltip.activation !== "Nội Tại";
  const shape = shapeOf(item);
  return (
    <Hover
      content={<ItemTooltipCard item={item} />}
      className="block h-full"
      footer={
        href && (
          <Link href={href} className="block rounded-lg bg-gold py-2.5 text-center text-sm font-bold text-[#17130b]">
            Xem chi tiết {item.name} →
          </Link>
        )
      }
    >
      <div
        onClick={
          href
            ? (e) => {
                // Điện thoại: chạm chỉ mở tooltip; máy tính: bấm mở trang riêng
                if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
                if (e.ctrlKey || e.metaKey) window.open(href, "_blank");
                else router.push(href);
              }
            : undefined
        }
        tabIndex={0}
        role="button"
        aria-label={`${item.name}${item.nameAlt ? ` (${item.nameAlt})` : ""}${active ? `, ${item.tooltip!.activation}` : ""}${
          item.cost ? `, ${item.cost} linh hồn` : ""
        }${u ? `, mua ${u.pick}, thắng ${u.win}` : ""}`}
        onMouseEnter={onHoverChange ? () => onHoverChange(true) : undefined}
        onMouseLeave={onHoverChange ? () => onHoverChange(false) : undefined}
        onFocus={onHoverChange ? () => onHoverChange(true) : undefined}
        onBlur={onHoverChange ? () => onHoverChange(false) : undefined}
        className={`relative flex h-full cursor-help flex-col items-center gap-1 overflow-hidden px-1.5 pb-2 text-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)] ring-2 transition duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${shape.card} ${shape.round ? "pt-1.5" : "pt-2.5"} ${
          related ? "z-10 scale-[1.04] !bg-white !bg-none text-[#1a1a1a] shadow-[0_0_24px_rgba(255,255,255,0.45)] ring-white" : `ring-transparent ${CARD[slot]}`
        } ${dim ? "opacity-25 saturate-50" : ""}`}
      >
        {!shape.round && <span className={`absolute inset-x-0 top-0 h-1 ${STRIP[slot]}`} />}
        {item.tooltip?.imbue && (
          // Ruy băng "PHÙ PHÉP" như trong shop của game
          <span className="absolute left-1/2 top-[42%] z-10 -translate-x-1/2 -rotate-6 whitespace-nowrap rounded-sm bg-[#3b2a5c] px-1.5 py-px text-[9px] font-black uppercase tracking-wide text-white shadow">
            Phù phép
          </span>
        )}
        {shape.round ? (
          // Trang bị kích hoạt: icon nằm trong khung tròn sáng như trong game
          <span
            className={`grid shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.95),rgba(255,255,255,0.55)_70%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.12),0_2px_4px_rgba(0,0,0,0.15)] ring-1 ring-black/10 ${
              size === "lg" ? "h-[78px] w-[78px]" : size === "sm" ? "h-12 w-12" : "h-[66px] w-[66px]"
            }`}
          >
            {item.image && <img src={img(item.image, 128)} alt="" loading="lazy" className={`${iconSize} rounded-full object-contain drop-shadow`} />}
          </span>
        ) : item.image ? (
          <img src={img(item.image, 128)} alt="" loading="lazy" className={`${iconSize} object-contain drop-shadow`} />
        ) : (
          <div className={iconSize} />
        )}
        <span className={`font-bold leading-tight ${size === "lg" ? "text-[13px]" : "text-[11.5px]"}`}>{item.name}</span>
        {showUsage && u && (
          <span className="mt-auto w-full space-y-0.5 border-t border-black/10 pt-1 text-[11px] font-bold leading-none">
            <span className="block opacity-75">Mua {u.pick}</span>
            <span className={`block ${winColor(u.winN)}`}>Thắng {u.win}</span>
          </span>
        )}
      </div>
    </Hover>
  );
}
