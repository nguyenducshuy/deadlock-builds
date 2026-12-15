/**
 * Danh sách KHỞI ĐẦU các tướng có build đã được chủ trang xem qua và chỉnh sửa.
 * Giờ duyệt bằng nút "Đã duyệt" trên thẻ lối build (admin), lưu ở site_settings (key "reviewed_builds").
 * Danh sách này chỉ dùng khi chưa bấm nút lần nào: lần bấm đầu tiên chép mọi build của các tướng này
 * thành "đã duyệt" rồi từ đó trở đi chỉ đọc theo nút.
 */
export const BUILD_DA_DUYET = new Set<string>([
  "Abrams",
  "Apollo",
  "Baba",
  "Bebop",
  "Billy",
  "Calico",
  "Celeste",
  "Deadman Danny",
  "The Doorman",
  "Drifter",
  "Graves",
  "Grey Talon",
  "Haze",
  "Infernus",
  "McGinnis",
  "Paige",
  "Rat King",
  "Shiv",
  "Silver",
  "Sinclair",
  "Solomon",
  "Venator",
  "Victor",
  "Vyper",
  "Yamato",
]);

/** Khoá trong bảng site_settings: value = { ids: string[] } (id các build đã duyệt) */
export const REVIEWED_KEY = "reviewed_builds";

export function cleanReviewed(value: unknown): string[] | null {
  const ids = (value as { ids?: unknown } | null)?.ids;
  return Array.isArray(ids) ? ids.filter((x): x is string => typeof x === "string") : null;
}
