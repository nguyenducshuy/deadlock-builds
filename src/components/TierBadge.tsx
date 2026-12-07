import type { Tier } from "@/lib/meta";

/** Màu tier (sáng để nổi trên nền tối: viền, chữ, vòng quanh ảnh tướng ở biểu đồ) */
export const TIER_COLOR: Record<Tier, string> = {
  // Vàng kim (như Legendary) trên tím (như Epic)
  "S+": "#ffd23d",
  S: "#e47bff",
  A: "#4d8dff",
  B: "#8fd3ff",
  C: "#b9c1ca",
  D: "#ff5546",
};

/** Ô tier kiểu khung + chữ: viền và chữ cùng màu hạng, nền tối mờ để đọc rõ trên mọi ảnh */
export function TierBadge({
  tier,
  className = "h-5 w-5 text-[12px]",
  round = false,
  basis = "theo tỉ lệ thắng",
}: {
  tier: Tier;
  className?: string;
  round?: boolean;
  /** Tier tính theo gì (hiện trong chú thích khi rê chuột) */
  basis?: string;
}) {
  const c = TIER_COLOR[tier];
  return (
    <span
      className={`grid shrink-0 place-items-center border-2 bg-black/60 font-black leading-none backdrop-blur-[2px] ${round ? "rounded-full" : "rounded-md"} ${className}`}
      style={{ borderColor: c, color: c, textShadow: "0 1px 2px rgba(0,0,0,0.8)" }}
      title={`Tier ${tier} (${basis})`}
    >
      {tier === "S+" ? (
        // Dấu + nhỏ, nhô lên như số mũ để vừa ô vuông
        <span className="inline-flex items-start">
          S<span className="-ml-[0.05em] -mt-[0.2em] text-[0.62em]">+</span>
        </span>
      ) : (
        tier
      )}
    </span>
  );
}
