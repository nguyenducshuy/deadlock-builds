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

/** Màu dải bậc theo loại, như trong game */
const TIER_BG: Record<Slot, string> = { weapon: "bg-[#f0a24a]", spirit: "bg-[#c79bf2]", vitality: "bg-[#8fcf55]" };
const ROMAN = ["I", "II", "III", "IV", "V"];

/**
 * Bảng build trong game: nền ô đậm dần theo bậc (I nhạt → IV rất đậm), bậc III trở lên chữ trắng.
 * (Shop thì mọi bậc cùng nền nhạt — CARD ở trên.)
 */
const TIER_CARD: Record<Slot, string[]> = {
  weapon: ["#ead2a8", "#cf9d61", "#8f5d38", "#4a3427"],
  spirit: ["#e2d6f1", "#b6a3d8", "#6c5f8c", "#332d40"],
  vitality: ["#dce8c4", "#a6c678", "#5f7c4b", "#2f3a2c"],
};
const tierCard = (slot: Slot, tier: number) => TIER_CARD[slot][Math.min(Math.max(tier, 1), 4) - 1];

const DOME = "rounded-b-md [border-top-left-radius:50%_50cqw] [border-top-right-radius:50%_50cqw]";
/** Bảng build trong game: trang bị kích hoạt chỉ bo vòm góc trên trái, góc trên phải vuông cho dải bậc */
const DOME_TIER = "rounded-b-md rounded-tr-md [border-top-left-radius:50%_50cqw]";

export function ItemCard({
  item,
  dim = false,
  showUsage = false,
  showTier = false,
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
  /** Dải bậc tam giác ở góc trên phải như ô trang bị trong bảng build của game */
  showTier?: boolean;
  /** Đang được làm sáng vì là trang bị cha / con của trang bị đang rê chuột */
  related?: boolean;
  /** Báo cho shop biết đang rê chuột vào trang bị nào (để làm mờ / làm sáng) */
  onHoverChange?: (on: boolean) => void;
}) {
  const router = useRouter();
  const slot = item.slot ?? "weapon";
  const u = item.usage;
  const active = item.tooltip?.activation && item.tooltip.activation !== "Nội Tại";
  // Dải bậc + nền theo bậc như bảng build trong game
  const tiered = showTier && Boolean(item.tier) && !related;
  const dark = tiered && (item.tier ?? 0) >= 3;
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
        className={`relative flex h-full cursor-help flex-col items-center pb-2 text-center shadow-[0_4px_12px_-4px_rgba(0,0,0,0.6)] ring-2 transition duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
          `px-[4%] pt-[4%] ${active ? (tiered ? DOME_TIER : DOME) : "rounded-md"}`
        } ${related ? "z-10 scale-[1.04] !bg-white !bg-none text-[#1a1a1a] shadow-[0_0_24px_rgba(255,255,255,0.45)] ring-white" : `ring-transparent ${CARD[slot]}`} ${
          tiered ? `!bg-none ${dark ? "!text-[#f4efe6]" : ""}` : ""
        } ${dim ? "opacity-25 saturate-50" : ""}`}
        style={tiered ? { backgroundColor: tierCard(slot, item.tier!) } : undefined}
      >
        {tiered ? (
          // Góc trên phải: tam giác vuông màu theo loại + số La Mã của bậc, như bảng build trong game. Cỡ theo bề ngang ô (cqw): tam giác ≈ 32% bề ngang ô; số căn giữa tam giác: tâm nội tiếp (cách đều 3 cạnh) nằm ở 70,7% ngang · 29,3% dọc
          <span
            className={`pointer-events-none absolute right-0 top-0 z-10 aspect-square w-[32%] rounded-tr-md [clip-path:polygon(0_0,100%_0,100%_100%)] ${TIER_BG[slot]}`}
            aria-hidden
          >
            <span className="absolute left-[70.7%] top-[29.3%] -translate-x-1/2 translate-y-[-46%] text-[11cqw] font-black leading-none text-[#1d1a14]">
              {ROMAN[item.tier! - 1]}
            </span>
          </span>
        ) : null}
        {/* Ảnh shop của game có sẵn nền vuông: cùng cỡ ở mọi ô; trang bị thường bo nhẹ, trang bị kích hoạt cắt tròn (đồng tâm với đỉnh vòm của ô) */}
        <span
          className="relative grid aspect-square w-full shrink-0 place-items-center"
        >
          {item.image && (
            <img src={img(item.image, 128)} alt="" loading="lazy" className={`aspect-square w-full object-cover ${active ? "rounded-full" : "rounded-[3px]"}`} />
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
          className={`mt-1 flex min-h-[30px] px-1 items-center justify-center font-bold leading-[1.15] ${
            longestWord(item.name) > 10 || item.name.length > 18 ? "text-[10.5px]" : "text-[13px]"
          }`}
        >
          {item.name}
        </span>
        {showUsage && u && (
          <span className={`mt-auto w-full space-y-0.5 border-t pt-1 text-[11px] font-bold leading-none ${dark ? "border-white/15" : "border-black/10"}`}>
            <span className="block opacity-75">Mua {u.pick}</span>
            <span
              className={`block ${
                dark ? (u.winN >= 0.52 ? "text-[#8fe07a]" : u.winN < 0.48 ? "text-[#ff8a7a]" : "opacity-75") : winColor(u.winN)
              }`}
            >
              Thắng {u.win}
            </span>
          </span>
        )}
      </div>
    </Hover>
  );
}
