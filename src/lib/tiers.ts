/** Mốc tier dùng chung server / trình duyệt (meta.ts chỉ chạy ở server) */

export type Tier = "S+" | "S" | "A" | "B" | "C" | "D";
export const TIERS: Tier[] = ["S+", "S", "A", "B", "C", "D"];

/**
 * Chia tier theo mốc tỉ lệ thắng thật (không làm tròn), đơn vị phần vạn để tránh lỗi số thực:
 * S+ ≥ 54% · S ≥ 52% · A ≥ 50% · B ≥ 48% · C ≥ 46% · D còn lại (mốc cứng: 53,99% vẫn là S).
 */
const TIER_CUTS: [Tier, number][] = [
  ["S+", 5400],
  ["S", 5200],
  ["A", 5000],
  ["B", 4800],
  ["C", 4600],
];
export const tierOf = (win: number): Tier => TIER_CUTS.find(([, min]) => win * 10000 >= min)?.[0] ?? "D";

/**
 * Tier đi đường theo tỉ lệ thắng đường thật (bỏ hoà, không làm tròn):
 * S+ ≥ 60% · S ≥ 55% · A ≥ 50% · B ≥ 45% · C ≥ 40% · D còn lại.
 */
const LANE_TIER_CUTS: [Tier, number][] = [
  ["S+", 6000],
  ["S", 5500],
  ["A", 5000],
  ["B", 4500],
  ["C", 4000],
];
export const laneTierOf = (win: number): Tier => LANE_TIER_CUTS.find(([, min]) => win * 10000 >= min)?.[0] ?? "D";
