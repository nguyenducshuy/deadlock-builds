/**
 * Bớt chữ số thập phân trước khi gửi số liệu xuống trình duyệt (số thực đủ 17 chữ số làm phình payload).
 * Tỉ lệ (|v| ≤ 1) cắt xuống 6 chữ số: mốc tier là bội của 0,0001 nên v ≥ mốc ⇔ số đã cắt ≥ mốc, tier không đổi.
 * Số khác (souls, sát thương, điểm %) làm tròn 3 chữ số.
 */
export const slimNum = (v: number) =>
  Number.isInteger(v) || !Number.isFinite(v) ? v : Math.abs(v) <= 1 ? Math.floor(v * 1e6 + 1e-7) / 1e6 : Math.round(v * 1000) / 1000;

export const slim = <T,>(x: T): T => JSON.parse(JSON.stringify(x, (_k, v) => (typeof v === "number" ? slimNum(v) : v)));
