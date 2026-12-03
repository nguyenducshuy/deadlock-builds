import type { Tier } from "@/lib/meta";

export const TIER_COLOR: Record<Tier, string> = {
  S: "#ff9a1f",
  A: "#2563eb",
  B: "#7cc8ff",
  C: "#a7afb8",
  D: "#e5392d",
};

/** Màu chữ trên nền tier: nền đậm (A, D) dùng chữ trắng cho dễ đọc */
const TIER_TEXT: Record<Tier, string> = {
  S: "#17130b",
  A: "#ffffff",
  B: "#0b1a2b",
  C: "#14171a",
  D: "#ffffff",
};

/** Ô chữ tier (S/A/B/C/D) màu theo hạng */
export function TierBadge({ tier, className = "h-5 w-5 text-[11px]", round = false }: { tier: Tier; className?: string; round?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center font-black leading-none ${round ? "rounded-full" : "rounded-sm"} ${className}`}
      style={{ background: TIER_COLOR[tier], color: TIER_TEXT[tier] }}
      title={`Tier ${tier} (theo tỉ lệ thắng)`}
    >
      {tier}
    </span>
  );
}
