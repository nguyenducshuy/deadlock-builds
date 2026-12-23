/** Số ghi ở vạch trục phần trăm: 0,5 → "50%", 0,525 → "52,5%" (vạch lẻ mà làm tròn thì ghi sai chỗ) */
export const tickPct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 2 })}%`;
