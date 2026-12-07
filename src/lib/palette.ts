/**
 * Bảng màu của trang: mỗi màu là một biến CSS `--color-<key>` (Tailwind: `text-<key>`, `bg-<key>/20`…).
 * Đây là nguồn gốc của giá trị mặc định; layout luôn in toàn bộ bảng (mặc định + màu admin đã chọn,
 * lưu ở bảng site_settings của Supabase) vào :root, nên @theme trong globals.css chỉ là dự phòng.
 * Thêm màu mới: thêm ở đây VÀ trong @theme của globals.css (để Tailwind sinh class).
 */
export type PaletteItem = { key: string; label: string; def: string; note?: string };
export type PaletteGroup = { id: string; title: string; note?: string; items: PaletteItem[] };

export const PALETTE: PaletteGroup[] = [
  {
    id: "theme",
    title: "Nền & chữ",
    note: "Màu nền, khung, viền, chữ và màu nhấn vàng dùng khắp trang",
    items: [
      { key: "ink", label: "Nền trang", def: "#0c0e0d" },
      { key: "panel", label: "Khung", def: "#151917" },
      { key: "panel-2", label: "Khung lồng / nút", def: "#1c211f" },
      { key: "line", label: "Viền", def: "#2b3330" },
      { key: "text", label: "Chữ chính", def: "#e9e4d8" },
      { key: "muted", label: "Chữ phụ", def: "#8e9993" },
      { key: "gold", label: "Vàng nhấn", def: "#d8b36a", note: "Nút chính, tab đang chọn, logo" },
      { key: "gold-dim", label: "Vàng tối", def: "#9c7f45", note: "Viền khi rê / focus" },
      { key: "gold-hover", label: "Vàng khi rê", def: "#e6c47f", note: "Nút chính khi rê chuột" },
      { key: "on-gold", label: "Chữ trên nền vàng", def: "#17130b" },
      { key: "danger", label: "Nguy hiểm / xoá", def: "#e0604f" },
    ],
  },
  {
    id: "tier",
    title: "Tier",
    note: "Viền + chữ ô tier, thanh Winrate / Laning, vòng quanh ảnh tướng ở trang Meta",
    items: [
      { key: "tier-sp", label: "S+", def: "#ffd23d" },
      { key: "tier-s", label: "S", def: "#e47bff" },
      { key: "tier-a", label: "A", def: "#4d8dff" },
      { key: "tier-b", label: "B", def: "#8fd3ff" },
      { key: "tier-c", label: "C", def: "#b9c1ca" },
      { key: "tier-d", label: "D", def: "#ff5546" },
    ],
  },
  {
    id: "pick",
    title: "Pick & Ban (thẻ tỉ lệ)",
    note: "Pick theo phần sáu (1/6 = được chọn đều như mọi tướng)",
    items: [
      { key: "pick-25", label: "Pick ≥ 2,5/6", def: "#ffd23d" },
      { key: "pick-20", label: "Pick ≥ 2/6", def: "#e47bff" },
      { key: "pick-15", label: "Pick ≥ 1,5/6", def: "#4d8dff" },
      { key: "pick-10", label: "Pick ≥ 1/6", def: "#8fd3ff" },
      { key: "pick-05", label: "Pick ≥ 0,5/6", def: "#e9e4d8" },
      { key: "pick-low", label: "Pick dưới 0,5/6", def: "#ff5546" },
      { key: "ban-15", label: "Ban ≥ 15%", def: "#ff5546" },
      { key: "ban-10", label: "Ban ≥ 10%", def: "#4d8dff" },
      { key: "ban-05", label: "Ban ≥ 5%", def: "#8fd3ff" },
      { key: "ban-low", label: "Ban dưới 5%", def: "#e9e4d8" },
    ],
  },
  {
    id: "win",
    title: "Tỉ lệ thắng (Counter / Duo, kỹ năng, trang bị)",
    items: [
      { key: "win-hi", label: "≥ 52% (chữ + thanh)", def: "#6ea0ff" },
      { key: "win-mid", label: "48–52% (chữ)", def: "#d6e4fb" },
      { key: "win-mid-bar", label: "48–52% (thanh)", def: "#b9cdee" },
      { key: "win-lo", label: "< 48% (chữ)", def: "#ef7a6c" },
      { key: "win-lo-bar", label: "< 48% (thanh)", def: "#ef5a4c" },
      { key: "acc-blue", label: "Nhấn cột: Khắc chế tốt", def: "#6ea0ff" },
      { key: "acc-red", label: "Nhấn cột: Bị khắc chế", def: "#ef5a4c" },
      { key: "acc-green", label: "Nhấn cột: Đi cùng", def: "#5fd07a" },
      { key: "gain-lo", label: "Chênh dương: nhạt", def: "#aae6b9", note: "Chênh souls / sát thương nhỏ" },
      { key: "gain-hi", label: "Chênh dương: đậm", def: "#1cb24c", note: "+1.000 souls · +3.600 sát thương" },
      { key: "loss-lo", label: "Chênh âm: nhạt", def: "#f5afa5" },
      { key: "loss-hi", label: "Chênh âm: đậm", def: "#de3428", note: "−1.000 souls · −3.600 sát thương" },
    ],
  },
  {
    id: "meta",
    title: "Trang Meta",
    note: "Bốn góc biểu đồ và nhóm cặp Duo",
    items: [
      { key: "q-good", label: "Mạnh cả trận / Áp đảo", def: "#5fd07a" },
      { key: "q-late", label: "Mạnh cuối game / Chuyên farm", def: "#6ea0ff" },
      { key: "q-early", label: "Mạnh đầu game / Hổ báo", def: "#f0b232" },
      { key: "q-bad", label: "Yếu / Chật vật", def: "#ef5a4c" },
      { key: "q-even", label: "Duo bình thường", def: "#c9c3b6" },
      { key: "lane-win", label: "Thắng đường", def: "#5fd07a" },
      { key: "lane-draw", label: "Hoà đường", def: "#f2c23a" },
      { key: "lane-loss", label: "Thua đường", def: "#ef5a4c" },
      { key: "bar-dmg", label: "Thanh ST lên tướng", def: "#e5574a" },
      { key: "bar-taken", label: "Thanh ST nhận", def: "#5fd07a" },
      { key: "bar-tower", label: "Thanh ST công trình", def: "#f0b232" },
    ],
  },
  {
    id: "patch",
    title: "Cập nhật",
    items: [
      { key: "patch-nerf", label: "Giảm sức mạnh ▼", def: "#ef5a4c" },
      { key: "patch-adjust", label: "Điều chỉnh ●", def: "#d8b36a" },
      { key: "patch-buff", label: "Tăng sức mạnh ▲", def: "#5fd07a" },
      { key: "patch-fix", label: "Sửa lỗi / thông báo ✓", def: "#7fa7d9" },
      { key: "patch-buff-bg", label: "Nền số tăng (+3)", def: "#2f9e4f" },
      { key: "patch-nerf-bg", label: "Nền số giảm (−2)", def: "#d6453a" },
    ],
  },
  {
    id: "slot",
    title: "Súng · Trâu · Phép",
    note: "Màu loại trang bị; nền shop, thẻ trang bị và tooltip giữ tông như trong game",
    items: [
      { key: "weapon", label: "Súng", def: "#e3913b" },
      { key: "vitality", label: "Trâu", def: "#78b84a" },
      { key: "spirit", label: "Phép", def: "#b47fe6" },
      { key: "weapon-text", label: "Chữ Súng", def: "#f0a55a", note: "Nhãn trong mô tả, thanh chia đồ" },
      { key: "vitality-text", label: "Chữ Trâu", def: "#8fd35f" },
      { key: "spirit-text", label: "Chữ Phép", def: "#c79bff" },
    ],
  },
  {
    id: "misc",
    title: "Màu khác",
    items: [
      { key: "souls", label: "Souls / giá tiền", def: "#8ff5d2" },
      { key: "pin", label: "Đang ghim / đang chọn", def: "#6fe3f2" },
      { key: "imbue", label: "Phù phép (viền)", def: "#8d7dd8" },
      { key: "imbue-text", label: "Phù phép (chữ)", def: "#c9b8ff" },
      { key: "sell", label: "Bán trang bị", def: "#d8392b" },
      { key: "diff-1", label: "Độ khó: Dễ", def: "#3fa34d" },
      { key: "diff-2", label: "Độ khó: Bình thường", def: "#2f7fd6" },
      { key: "diff-3", label: "Độ khó: Thử thách", def: "#ef8a1c" },
      { key: "diff-4", label: "Độ khó: Khó", def: "#d63a3a" },
      { key: "search-hero", label: "Tìm kiếm: Tướng", def: "#d8b36a" },
      { key: "search-item", label: "Tìm kiếm: Trang bị", def: "#e08a3c" },
      { key: "search-ability", label: "Tìm kiếm: Kỹ năng", def: "#9d7be0" },
      { key: "search-patch", label: "Tìm kiếm: Cập nhật", def: "#5fb8d0" },
    ],
  },
];

export const PALETTE_ITEMS = PALETTE.flatMap((g) => g.items);
export const PALETTE_DEFAULTS: Record<string, string> = Object.fromEntries(PALETTE_ITEMS.map((i) => [i.key, i.def]));

/** Giá trị CSS của một màu, vd cv("tier-s") → var(--color-tier-s) */
export const cv = (key: string) => `var(--color-${key})`;
/** Màu pha trong suốt, vd alpha("q-good", 12) ≈ #5fd07a1f */
export const alpha = (key: string, pct: number) => `color-mix(in srgb, ${cv(key)} ${pct}%, transparent)`;
/** Pha hai màu theo t (0–1): t = 0 → a, t = 1 → b */
export const blend = (a: string, b: string, t: number) =>
  `color-mix(in srgb, ${cv(b)} ${Math.round(Math.min(1, Math.max(0, t)) * 100)}%, ${cv(a)})`;

const HEX = /^#[0-9a-f]{6}$/;

/** Chỉ giữ khoá có trong bảng và mã #rrggbb khác mặc định */
export function cleanPalette(input: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "object") return out;
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    const hex = String(v ?? "").trim().toLowerCase();
    if (k in PALETTE_DEFAULTS && HEX.test(hex) && hex !== PALETTE_DEFAULTS[k]) out[k] = hex;
  }
  return out;
}

/** Khối :root đầy đủ (mặc định + màu đã chọn) để in vào <head> */
export function paletteCss(overrides: Record<string, string>) {
  return `:root{${PALETTE_ITEMS.map((i) => `--color-${i.key}:${overrides[i.key] ?? i.def}`).join(";")}}`;
}
