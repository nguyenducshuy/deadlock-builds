/** Kiểu + hằng dùng chung server / trình duyệt cho bảng thứ tự nâng tối đa kỹ năng (abilityMax.ts chỉ chạy ở server) */

/** Một thứ tự nâng tối đa 4 kỹ năng (vd 1 → 3 → 4 → 2) */
export type AbilityMaxRow = { order: number[]; matches: number; wins: number };
export type AbilityMaxMode = "unranked" | "ranked" | "phantom";
export const ABILITY_MAX_MODES: AbilityMaxMode[] = ["unranked", "ranked", "phantom"];
export type AbilityMaxBoard = {
  /** Các thứ tự nhiều trận nhất */
  rows: AbilityMaxRow[];
  /** Tổng số trận có thứ tự rõ ràng (mọi thứ tự, kể cả không hiện) → mẫu số của tỉ lệ chọn */
  total: number;
};

/** Số thứ tự hiện ở mỗi bảng */
export const TOP_ORDERS = 5;
