"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { HTMLAttributes } from "react";
import { img } from "@/lib/img";
import type { Item, Slot } from "@/lib/types";
import { useHoverPrefetch } from "./HoverLink";
import { ItemHover } from "./ItemTooltip";

// Danh sách trang bị cho cây nâng cấp: nay ở ItemTooltip (giữ export cũ)
export { ItemIndex } from "./ItemTooltip";

/**
 * Ô trang bị y như shop trong game (đo từ ảnh chụp shop, ô rộng ~76px):
 * - Ảnh sát mép trên và hai bên, dưới ảnh một vạch tối 2px; phần tên cao ~55% bề ngang ô.
 * - Viền 1px, góc bo rất nhẹ, đổ bóng cứng lệch xuống dưới phải.
 * - Nền ô đậm dần theo bậc (800 nhạt → 6.400 rất đậm).
 * - Trang bị kích hoạt: ảnh cắt tròn sát mép, đỉnh ô là mái vòm trùng mép ảnh.
 * Mọi cỡ tính theo bề ngang ô (cqw; khung ngoài là @container) nên ô to nhỏ vẫn đúng tỉ lệ.
 */


/** Màu nền ô theo loại × bậc, lấy mẫu từ ảnh shop trong game (bậc V dùng màu bậc IV) */
const TIER_CARD: Record<Slot, string[]> = {
  weapon: ["#e0c48d", "#bd9a65", "#a67b4c", "#3b322b"],
  spirit: ["#e3d1eb", "#a29bb9", "#827da8", "#463f3f"],
  vitality: ["#d7dd99", "#a4ae7b", "#8b9663", "#3b3b2d"],
};
const tierIndex = (tier: number | null | undefined) => Math.min(Math.max(tier ?? 1, 1), 4) - 1;
/** Chữ sáng trên nền tối: bậc IV, và cột Phép bậc III (như trong game) */
const lightText = (slot: Slot, tier: number | null | undefined) => tierIndex(tier) >= 3 || (slot === "spirit" && tierIndex(tier) === 2);

const HOVER_RING: Record<Slot, string> = { weapon: "hover:ring-weapon", spirit: "hover:ring-spirit", vitality: "hover:ring-vitality" };

/** Màu tỉ lệ thắng: xanh ≥ 52%, đỏ < 48% */
export function winColor(win: number, light = false) {
  if (light) return win >= 0.52 ? "text-[#8fe07a]" : win < 0.48 ? "text-[#ff8a7a]" : "opacity-75";
  return win >= 0.52 ? "text-[#2f7a26]" : win < 0.48 ? "text-[#a8301f]" : "opacity-75";
}

/** Từ dài nhất trong tên (một từ không xuống dòng được nên phải thu nhỏ chữ) */
const longestWord = (s: string) => Math.max(...s.split(/[\s-]+/).map((w) => w.length));

/** Màu dải bậc theo loại, như bảng build trong game */
const TIER_BG: Record<Slot, string> = { weapon: "bg-[#f0a24a]", spirit: "bg-[#c79bf2]", vitality: "bg-[#8fcf55]" };
const ROMAN = ["I", "II", "III", "IV", "V"];

/** Góc ô: thường bo rất nhẹ; kích hoạt là mái vòm (50cqw = nửa bề ngang ô, trùng mép ảnh tròn) */
const SQUARE = "rounded-[3px]";
const DOME = "rounded-b-[3px] [border-top-left-radius:50%_50cqw] [border-top-right-radius:50%_50cqw]";
/** Bảng build trong game: trang bị kích hoạt chỉ bo vòm góc trên trái, góc trên phải vuông cho dải bậc */
const DOME_TIER = "rounded-b-[3px] rounded-tr-[3px] [border-top-left-radius:50%_50cqw]";

/**
 * Phần hình của ô trang bị (không có tooltip). Phải nằm trong một khung @container
 * (cỡ chữ, góc vòm tính theo bề ngang khung).
 */
export function ItemTile({
  item,
  showUsage = false,
  showTier = false,
  dim = false,
  glow = false,
  className = "",
  ...rest
}: {
  item: Item;
  /** Hiện tỉ lệ mua / thắng dưới tên */
  showUsage?: boolean;
  /** Dải bậc tam giác ở góc trên phải như ô trang bị trong bảng build của game */
  showTier?: boolean;
  dim?: boolean;
  /** Vòng sáng: món đang rê chuột, trong cây nâng cấp */
  glow?: boolean;
} & HTMLAttributes<HTMLDivElement>) {
  const slot = item.slot ?? "weapon";
  const u = item.usage;
  const active = item.tooltip?.activation && item.tooltip.activation !== "Nội Tại";
  const tiered = showTier && Boolean(item.tier);
  const light = lightText(slot, item.tier);
  const longName = longestWord(item.name) > 10 || item.name.length > 18;
  return (
    <div
      {...rest}
      className={`relative flex h-full flex-col items-stretch border border-b-2 border-black/25 border-b-black/35 text-center ring-2 ${
        active ? (tiered ? DOME_TIER : DOME) : SQUARE
      } ${
        glow
          ? "z-10 ring-pin shadow-[0_0_0_1px_var(--color-pin),0_0_22px_6px_color-mix(in_srgb,var(--color-pin)_55%,transparent)]"
          : `shadow-[4px_5px_0_rgba(0,0,0,0.35)] ring-transparent ${HOVER_RING[slot]}`
      } ${light ? "text-[#f1e9dc]" : "text-[#2a2015]"} ${dim ? "opacity-25 saturate-50" : ""} ${className}`}
      style={{ backgroundColor: TIER_CARD[slot][tierIndex(item.tier)] }}
    >
      {tiered ? (
        // Góc trên phải: tam giác vuông màu theo loại + số La Mã của bậc, như bảng build trong game. Tam giác ≈ 32% bề ngang ô;
        // số căn giữa tam giác: tâm nội tiếp (cách đều 3 cạnh) nằm ở 70,7% ngang · 29,3% dọc
        <span
          className={`pointer-events-none absolute -right-px -top-px z-10 aspect-square w-[32%] rounded-tr-[3px] [clip-path:polygon(0_0,100%_0,100%_100%)] ${TIER_BG[slot]}`}
          aria-hidden
        >
          <span className="absolute left-[70.7%] top-[29.3%] -translate-x-1/2 translate-y-[-46%] text-[11cqw] font-black leading-none text-[#1d1a14]">
            {ROMAN[item.tier! - 1]}
          </span>
        </span>
      ) : null}
      {/* Ảnh shop của game (có sẵn nền) sát mép ô; trang bị thường có vạch tối dưới ảnh, trang bị kích hoạt cắt tròn */}
      <span
        className={`relative block aspect-square w-full shrink-0 overflow-hidden ${
          active ? "rounded-full shadow-[0_0_0_1px_rgba(0,0,0,0.25)]" : "rounded-t-[2px] border-b-2 border-black/30"
        }`}
      >
        {item.image && (
          <img
            src={img(item.image, 256)}
            alt=""
            loading="lazy"
            // Ảnh Huyền Thoại (items/brawl) vẽ sẵn khung vuông: cắt tròn thì phóng lên cho khung nằm ngoài vòng tròn
            className={`h-full w-full object-cover ${active && item.image.includes("/items/brawl/") ? "scale-[1.16]" : ""}`}
          />
        )}
      </span>
      {item.tooltip?.imbue && (
        // Ruy băng "PHÙ PHÉP" vắt ngang phần dưới ảnh như trong shop của game
        <span className="pointer-events-none absolute left-1/2 top-[66cqw] z-10 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-sm bg-[#3b2a5c] px-[5%] py-px text-[11cqw] font-black uppercase leading-tight tracking-wide text-white shadow">
          Phù phép
        </span>
      )}
      {/* Tên: phần tên cao ~55% bề ngang ô, chữ cỡ như game (dòng "Quarters" ≈ 70% bề ngang ô, cách dòng ≈ 20%);
          tên dài chữ nhỏ lại như trong game (High-Velocity Rounds, Mystic Regeneration…) */}
      <span
        className={`flex min-h-[55cqw] items-center justify-center px-[5%] py-[4%] font-bold leading-[1.18] ${
          longName ? "text-[13.2cqw]" : "text-[16.7cqw]"
        }`}
      >
        {item.name}
      </span>
      {showUsage && u && (
        <span className={`mt-auto space-y-0.5 border-t px-1 pb-1.5 pt-1 text-[11px] font-bold leading-none ${light ? "border-white/15" : "border-black/15"}`}>
          <span className="block opacity-75">Mua {u.pick}</span>
          {u.games && <span className="block text-[9px] font-semibold opacity-55">{u.games}</span>}
          <span className={`block ${winColor(u.winN, light)}`}>Thắng {u.win}</span>
        </span>
      )}
    </div>
  );
}

/** Ô trang bị có tooltip: rê chuột hiện cây nâng cấp cả dòng họ + tooltip đầy đủ */
export function ItemCard({
  item,
  dim = false,
  showUsage = false,
  showTier = false,
  href,
}: {
  item: Item;
  /** Trang riêng của trang bị: máy tính bấm vào ô để mở; điện thoại có nút trong khung tooltip */
  href?: string;
  dim?: boolean;
  showUsage?: boolean;
  showTier?: boolean;
}) {
  const router = useRouter();
  const hover = useHoverPrefetch();
  const u = item.usage;
  const active = item.tooltip?.activation && item.tooltip.activation !== "Nội Tại";
  // Đang sửa build chưa lưu (HeroBuilds) thì được quyền giữ lại trang
  const open = (to: string) => {
    if (window.dispatchEvent(new Event("app:leave", { cancelable: true }))) router.push(to);
  };
  return (
    // Tooltip chung của trang bị (cây nâng cấp, nút ghim góc trên phải)
    <ItemHover
      item={item}
      className="@container block h-full"
      footer={
        href && (
          <Link href={href} className="block rounded-lg bg-gold py-2.5 text-center text-sm font-bold text-on-gold">
            Xem chi tiết {item.name} →
          </Link>
        )
      }
    >
      <ItemTile
        item={item}
        showUsage={showUsage}
        showTier={showTier}
        dim={dim}
        // Rê chuột tới là tải trước trang riêng, bấm là có ngay
        onPointerEnter={href ? (e) => e.pointerType === "mouse" && hover.enter(href) : undefined}
        onPointerLeave={hover.leave}
        onClick={
          href
            ? (e) => {
                // Điện thoại: chạm chỉ mở tooltip; máy tính: bấm mở trang riêng
                if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
                if (e.ctrlKey || e.metaKey) window.open(href, "_blank");
                else open(href);
              }
            : undefined
        }
        // Bàn phím: Enter mở trang riêng như bấm chuột
        onKeyDown={href ? (e) => e.key === "Enter" && open(href) : undefined}
        tabIndex={0}
        role={href ? "link" : "button"}
        aria-label={`${item.name}${item.nameAlt ? ` (${item.nameAlt})` : ""}${active ? `, ${item.tooltip!.activation}` : ""}${
          item.cost ? `, ${item.cost} linh hồn` : ""
        }${u ? `, mua ${u.pick}${u.games ? ` (${u.games})` : ""}, thắng ${u.win}` : ""}`}
        className="cursor-help transition duration-150 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      />
    </ItemHover>
  );
}
