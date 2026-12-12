/**
 * Mốc tier dùng chung server / trình duyệt (meta.ts chỉ chạy ở server). Mỗi loại số liệu một thang riêng vì độ chênh
 * giữa các mục khác nhau (đo từ bản 26-11, độ lệch chuẩn): tướng thắng ~3,4 · tướng thắng đường ~4,2 · cặp thắng ~4,9 ·
 * cặp thắng đường ~6,3 · đội hình 6 tướng thắng ~10,7 (trung bình ~54%: nhiều nhóm chơi cùng nhau) · trung bình đội ~3.
 * Mốc cứng, không làm tròn (đơn vị phần vạn để tránh lỗi số thực): 53,99% vẫn là S nếu mốc S+ là 54%.
 */

export type Tier = "S+" | "S" | "A" | "B" | "C" | "D";
export const TIERS: Tier[] = ["S+", "S", "A", "B", "C", "D"];

type Cuts = [number, number, number, number, number];
const make = (cuts: Cuts) => (v: number): Tier => {
  const x = v * 10000;
  return x >= cuts[0] ? "S+" : x >= cuts[1] ? "S" : x >= cuts[2] ? "A" : x >= cuts[3] ? "B" : x >= cuts[4] ? "C" : "D";
};

/** Tướng, tỉ lệ thắng: S+ ≥ 54% · S ≥ 52% · A ≥ 50% · B ≥ 48% · C ≥ 46% */
export const tierOf = make([5400, 5200, 5000, 4800, 4600]);
/** Tướng, thắng đường phút 15 (bỏ hoà): S+ ≥ 55% · S ≥ 52,5% · A ≥ 50% · B ≥ 47,5% · C ≥ 45% */
export const laneTierOf = make([5500, 5250, 5000, 4750, 4500]);
/** Cặp, tỉ lệ thắng: S+ ≥ 55% · S ≥ 52,5% · A ≥ 50% · B ≥ 47,5% · C ≥ 45% */
export const duoTierOf = make([5500, 5250, 5000, 4750, 4500]);
/** Cặp, thắng đường phút 15 (bỏ hoà): S+ ≥ 60% · S ≥ 55% · A ≥ 50% · B ≥ 45% · C ≥ 40% */
export const duoLaneTierOf = make([6000, 5500, 5000, 4500, 4000]);
/** Đội hình đủ 6 tướng, tỉ lệ thắng: S+ ≥ 70% · S ≥ 60% · A ≥ 50% · B ≥ 45% · C ≥ 40% */
export const compTierOf = make([7000, 6000, 5000, 4500, 4000]);
/** Trung bình của đội (Winrate TB, Laning TB, tỉ lệ thắng kỳ vọng / thắng đường của 15 cặp): S+ ≥ 55% · S ≥ 52,5% · A ≥ 50% · B ≥ 47,5% · C ≥ 45% */
export const teamTierOf = make([5500, 5250, 5000, 4750, 4500]);
