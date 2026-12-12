/**
 * Hằng số cặp đi đường dùng chung server / trình duyệt. Để riêng file nhẹ: component client lấy từ meta.ts
 * sẽ kéo cả deadlock.ts và gói Việt hoá (~700KB) vào bundle trình duyệt.
 */
/** Ngưỡng phân nhóm: hơn/kém từ 400 souls ở phút 15, thắng hơn/kém kỳ vọng từ 4 điểm % */
export const DUO_SOULS = 400;
export const DUO_EXTRA = 4;
export const DUO_MIN_MATCHES = 1000;
