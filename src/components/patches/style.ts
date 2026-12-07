import type { ChangeKind } from "@/lib/patches";

/** Màu tăng / giảm / điều chỉnh dùng chung cho trang Cập nhật (khớp màu nhóm cặp ở trang Meta) */
export const KIND: Record<ChangeKind, { color: string; label: string; short: string; sym: string }> = {
  nerf: { color: "var(--color-patch-nerf)", label: "Giảm sức mạnh", short: "Giảm", sym: "▼" },
  adjust: { color: "var(--color-patch-adjust)", label: "Điều chỉnh", short: "Điều chỉnh", sym: "●" },
  buff: { color: "var(--color-patch-buff)", label: "Tăng sức mạnh", short: "Tăng", sym: "▲" },
  fix: { color: "var(--color-patch-fix)", label: "Sửa lỗi / hiển thị", short: "sửa lỗi", sym: "✓" },
};

/** 2026-11-29 → 29/11/2026 */
export const viDate = (d: string) => d.split("-").reverse().join("/");

export function ago(date: string) {
  const days = Math.floor((Date.now() - Date.parse(`${date}T12:00:00+07:00`)) / 86400000);
  if (days <= 0) return "hôm nay";
  if (days === 1) return "hôm qua";
  if (days < 30) return `${days} ngày trước`;
  if (days < 365) return `${Math.floor(days / 30)} tháng trước`;
  return `${Math.floor(days / 365)} năm trước`;
}
