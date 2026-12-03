import type { Tier } from "@/lib/meta";

export const TIER_COLOR: Record<Tier, string> = {
  S: "#ff5a4e",
  A: "#ff9d3d",
  B: "#f2cf5b",
  C: "#8fd06b",
  D: "#8a93a0",
};

/** Ô chữ tier (S/A/B/C/D) màu theo hạng */
export function TierBadge({ tier, className = "h-5 w-5 text-[11px]", round = false }: { tier: Tier; className?: string; round?: boolean }) {
  return (
    <span
      className={`grid shrink-0 place-items-center font-black leading-none text-[#17130b] ${round ? "rounded-full" : "rounded-sm"} ${className}`}
      style={{ background: TIER_COLOR[tier] }}
      title={`Tier ${tier} (theo tỉ lệ thắng)`}
    >
      {tier}
    </span>
  );
}
