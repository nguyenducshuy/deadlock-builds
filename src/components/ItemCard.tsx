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

/** Màu tỉ lệ thắng: xanh ≥ 52%, đỏ < 48% */
export function winColor(win: number) {
  return win >= 0.52 ? "text-[#2f8a2a]" : win < 0.48 ? "text-[#b3362a]" : "text-current opacity-75";
}

/**
 * Hình khung như shop trong game:
 * - Nội Tại: chữ nhật bo nhẹ.
 * - Kích Hoạt / Dùng Ngay / Bật-Tắt: đỉnh là mái vòm tròn (bo cả hai góc trên theo nửa chiều rộng ô),
 *   icon nằm trong khung tròn. 50cqw = nửa chiều rộng ô (khung ngoài là @container).
 */
/** Từ dài nhất trong tên (một từ không xuống dòng được nên phải thu nhỏ chữ) */
const longestWord = (s: string) => Math.max(...s.split(/[\s-]+/).map((w) => w.length));

const DOME = "rounded-b-md [border-top-left-radius:50%_50cqw] [border-top-right-radius:50%_50cqw]";

export function ItemCard({
  item,
  dim = false,
  showUsage = false,
  related = false,
  onHoverChange,
  href,
}: {
  item: Item;
  /** Trang riêng của trang bị: máy tính bấm vào ô để mở; điện thoại có nút trong khung tooltip */
  href?: string;
  dim?: boolean;
  /** Hiện tỉ lệ mua / thắng dưới tên */
  showUsage?: boolean;
  /** Đang được làm sáng vì là trang bị cha / con của trang bị đang rê chuột */
  related?: boolean;
  /** Báo cho shop biết đang rê chuột vào trang bị nào (để làm mờ / làm sáng) */
  onHoverChange?: (on: boolean) => void;
}) {
  const router = useRouter();
  const slot = item.slot ?? "weapon";
  const u = item.usage;
  const active = item.tooltip?.activation && item.tooltip.activation !== "Nội Tại";
  return (
    <Hover
      content={<ItemTooltipCard item={item} />}
      className="@container block h-full"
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
        className={`relative flex h-full cursor-help flex-col items-center px-[7%] pb-2 text-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)] ring-2 transition duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
          active ? `${DOME} pt-[7%]` : "rounded-md pt-[7%]"
        } ${related ? "z-10 scale-[1.04] !bg-white !bg-none text-[#1a1a1a] shadow-[0_0_24px_rgba(255,255,255,0.45)] ring-white" : `ring-transparent ${CARD[slot]}`} ${
          dim ? "opacity-25 saturate-50" : ""
        }`}
      >
        {/* Icon to kín bề ngang ô như shop trong game; trang bị kích hoạt có khung tròn sáng */}
        <span
          className={`relative grid aspect-square w-full shrink-0 place-items-center ${
            active ? "rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.9),rgba(255,255,255,0.45)_72%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.12)] ring-1 ring-black/10" : ""
          }`}
        >
          {item.image && (
            <img src={img(item.image, 128)} alt="" loading="lazy" className={`${active ? "w-[82%]" : "w-[94%]"} aspect-square object-contain drop-shadow`} />
          )}
          {item.tooltip?.imbue && (
            // Ruy băng "PHÙ PHÉP" vắt ngang icon như trong shop của game
            <span className="absolute bottom-[14%] left-1/2 z-10 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-sm bg-[#3b2a5c] px-1.5 py-px text-[10px] font-black uppercase tracking-wide text-white shadow">
              Phù phép
            </span>
          )}
        </span>
        {/* Tên 2 dòng, căn giữa theo chiều dọc; tên dài chữ nhỏ lại như trong game (High-Velocity Rounds, Mystic Regeneration…) */}
        <span
          className={`mt-1 flex min-h-[30px] items-center justify-center font-bold leading-[1.15] ${
            longestWord(item.name) > 10 || item.name.length > 18 ? "text-[10.5px]" : "text-[13px]"
          }`}
        >
          {item.name}
        </span>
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
