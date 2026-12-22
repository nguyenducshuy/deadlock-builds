import type { StatsMode } from "./statsMode";

/**
 * Hằng số cặp đi đường dùng chung server / trình duyệt. Để riêng file nhẹ: component client lấy từ meta.ts
 * sẽ kéo cả deadlock.ts và gói Việt hoá (~700KB) vào bundle trình duyệt.
 */
/** Ngưỡng phân nhóm: hơn/kém từ 400 souls ở phút 15, thắng hơn/kém kỳ vọng từ 4 điểm % */
export const DUO_SOULS = 400;
export const DUO_EXTRA = 4;
/** Cặp ít trận hơn mức này thì bỏ (tỉ lệ dễ lệch). Phantom+ chỉ có khoảng 1/12 số trận Rank nên lấy ngưỡng thấp hơn */
export const duoMinMatches = (mode: StatsMode) => (mode === "phantom" ? 100 : 1000);
