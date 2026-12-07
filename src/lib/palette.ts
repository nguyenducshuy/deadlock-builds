/**
 * Bảng màu của trang. Hai lớp:
 * - PALETTE: ~27 màu gốc theo Ý NGHĨA (Tốt, Xấu, tier…), chọn được ở /admin/mau.
 * - DERIVED: màu theo CHỖ DÙNG (pick-25, lane-win, diff-1…) trỏ về màu gốc hoặc pha từ màu gốc,
 *   nên đổi một màu gốc là mọi chỗ cùng ý nghĩa đổi theo.
 * Mỗi màu là biến CSS `--color-<key>` (Tailwind: `text-<key>`, `bg-<key>/20`…). Layout in cả hai lớp
 * (màu gốc = mặc định + màu admin đã lưu ở bảng site_settings) vào :root; @theme trong globals.css chỉ để
 * Tailwind sinh class và làm dự phòng. Thêm tên màu mới: thêm ở đây VÀ trong @theme của globals.css.
 */
export type PaletteItem = { key: string; label: string; def: string; note?: string };
export type PaletteGroup = { id: string; title: string; note?: string; items: PaletteItem[] };

export const PALETTE: PaletteGroup[] = [
  {
    id: "theme",
    title: "Nền & chữ",
    note: "Vàng tối (viền khi rê) và vàng khi rê tự pha từ Vàng nhấn",
    items: [
      { key: "ink", label: "Nền trang", def: "#0c0e0d" },
      { key: "panel", label: "Khung", def: "#151917" },
      { key: "panel-2", label: "Khung lồng / nút", def: "#1c211f" },
      { key: "line", label: "Viền", def: "#2b3330" },
      { key: "text", label: "Chữ chính", def: "#e9e4d8", note: "Cũng là Pick ≥ 0,5/6 và Ban dưới 5%" },
      { key: "muted", label: "Chữ phụ", def: "#8e9993" },
      { key: "gold", label: "Vàng nhấn", def: "#d8b36a", note: "Nút chính, tab đang chọn, Điều chỉnh, tìm Tướng" },
      { key: "on-gold", label: "Chữ trên nền vàng", def: "#17130b" },
      { key: "danger", label: "Nguy hiểm / xoá", def: "#e0604f" },
    ],
  },
  {
    id: "tier",
    title: "Tier",
    note: "Ô tier, thanh Winrate / Laning; Pick và Ban dùng lại các màu này",
    items: [
      { key: "tier-sp", label: "S+", def: "#ffd23d", note: "Pick ≥ 2,5/6" },
      { key: "tier-s", label: "S", def: "#e47bff", note: "Pick ≥ 2/6" },
      { key: "tier-a", label: "A", def: "#4d8dff", note: "Pick ≥ 1,5/6 · Ban ≥ 10%" },
      { key: "tier-b", label: "B", def: "#8fd3ff", note: "Pick ≥ 1/6 · Ban ≥ 5%" },
      { key: "tier-c", label: "C", def: "#b9c1ca" },
      { key: "tier-d", label: "D", def: "#ff5546", note: "Pick dưới 0,5/6 · Ban ≥ 15%" },
    ],
  },
  {
    id: "meaning",
    title: "Màu theo ý nghĩa",
    note: "Dùng chung cho Counter / Duo, trang Meta, Cập nhật, độ khó…; bản nhạt / đậm tự pha",
    items: [
      { key: "good", label: "Tốt", def: "#5fd07a", note: "Mạnh cả trận, thắng đường, Tăng ▲, Đi cùng, ST nhận, độ khó Dễ" },
      { key: "bad", label: "Xấu", def: "#ef5a4c", note: "Yếu, thua, Giảm ▼, Bị khắc chế, ST lên tướng, bán đồ, độ khó Khó" },
      { key: "late", label: "Mạnh về sau", def: "#6ea0ff", note: "Tỉ lệ thắng ≥ 52%, Mạnh cuối game, Khắc chế tốt, độ khó Bình thường" },
      { key: "early", label: "Mạnh đầu game", def: "#f0b232", note: "Hổ báo, hoà đường, ST công trình, độ khó Thử thách" },
      { key: "neutral", label: "Trung tính", def: "#c9c3b6", note: "Duo bình thường" },
      { key: "fix", label: "Sửa lỗi / thông báo", def: "#7fa7d9", note: "Cập nhật ✓, tìm Cập nhật" },
    ],
  },
  {
    id: "slot",
    title: "Súng · Trâu · Phép",
    note: "Chữ nhãn tự sáng hơn; nền shop, thẻ trang bị và tooltip giữ tông như trong game",
    items: [
      { key: "weapon", label: "Súng", def: "#e3913b", note: "Cũng là tìm Trang bị" },
      { key: "vitality", label: "Trâu", def: "#78b84a" },
      { key: "spirit", label: "Phép", def: "#b47fe6", note: "Cũng là tìm Kỹ năng" },
    ],
  },
  {
    id: "misc",
    title: "Màu khác",
    items: [
      { key: "souls", label: "Souls / giá tiền", def: "#8ff5d2" },
      { key: "pin", label: "Đang ghim / đang chọn", def: "#6fe3f2" },
      { key: "imbue", label: "Phù phép", def: "#8d7dd8", note: "Chữ phù phép tự sáng hơn" },
    ],
  },
];

const v = (k: string) => `var(--color-${k})`;
const mix = (k: string, pct: number, other: "white" | "black") => `color-mix(in srgb, ${v(k)} ${pct}%, ${other})`;

/** Màu theo chỗ dùng → màu gốc (hoặc pha từ màu gốc) */
export const DERIVED: Record<string, string> = {
  "gold-dim": mix("gold", 72, "black"),
  "gold-hover": mix("gold", 75, "white"),

  "pick-25": v("tier-sp"),
  "pick-20": v("tier-s"),
  "pick-15": v("tier-a"),
  "pick-10": v("tier-b"),
  "pick-05": v("text"),
  "pick-low": v("tier-d"),
  "ban-15": v("tier-d"),
  "ban-10": v("tier-a"),
  "ban-05": v("tier-b"),
  "ban-low": v("text"),

  "win-hi": v("late"),
  "win-mid": mix("late", 25, "white"),
  "win-mid-bar": mix("late", 50, "white"),
  "win-lo": mix("bad", 85, "white"),
  "win-lo-bar": v("bad"),
  "acc-blue": v("late"),
  "acc-red": v("bad"),
  "acc-green": v("good"),
  "gain-lo": mix("good", 50, "white"),
  "gain-hi": mix("good", 85, "black"),
  "loss-lo": mix("bad", 50, "white"),
  "loss-hi": mix("bad", 90, "black"),

  "q-good": v("good"),
  "q-late": v("late"),
  "q-early": v("early"),
  "q-bad": v("bad"),
  "q-even": v("neutral"),
  "lane-win": v("good"),
  "lane-draw": v("early"),
  "lane-loss": v("bad"),
  "bar-dmg": v("bad"),
  "bar-taken": v("good"),
  "bar-tower": v("early"),

  "patch-nerf": v("bad"),
  "patch-adjust": v("gold"),
  "patch-buff": v("good"),
  "patch-fix": v("fix"),
  "patch-buff-bg": mix("good", 75, "black"),
  "patch-nerf-bg": mix("bad", 88, "black"),

  "weapon-text": mix("weapon", 80, "white"),
  "vitality-text": mix("vitality", 80, "white"),
  "spirit-text": mix("spirit", 80, "white"),

  "imbue-text": mix("imbue", 55, "white"),
  sell: v("bad"),
  "diff-1": v("good"),
  "diff-2": v("late"),
  "diff-3": v("early"),
  "diff-4": v("bad"),
  "search-hero": v("gold"),
  "search-item": v("weapon"),
  "search-ability": v("spirit"),
  "search-patch": v("fix"),
};

export const PALETTE_ITEMS = PALETTE.flatMap((g) => g.items);
export const PALETTE_DEFAULTS: Record<string, string> = Object.fromEntries(PALETTE_ITEMS.map((i) => [i.key, i.def]));

/** Giá trị CSS của một màu, vd cv("tier-s") → var(--color-tier-s) */
export const cv = v;
/** Màu pha trong suốt, vd alpha("q-good", 12) ≈ #5fd07a1f */
export const alpha = (key: string, pct: number) => `color-mix(in srgb, ${v(key)} ${pct}%, transparent)`;
/** Pha hai màu theo t (0–1): t = 0 → a, t = 1 → b */
export const blend = (a: string, b: string, t: number) =>
  `color-mix(in srgb, ${v(b)} ${Math.round(Math.min(1, Math.max(0, t)) * 100)}%, ${v(a)})`;

const HEX = /^#[0-9a-f]{6}$/;

/** Chỉ giữ màu gốc có trong bảng và mã #rrggbb khác mặc định (màu đã lưu theo tên cũ tự bị bỏ) */
export function cleanPalette(input: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!input || typeof input !== "object") return out;
  for (const [k, val] of Object.entries(input as Record<string, unknown>)) {
    const hex = String(val ?? "").trim().toLowerCase();
    if (k in PALETTE_DEFAULTS && HEX.test(hex) && hex !== PALETTE_DEFAULTS[k]) out[k] = hex;
  }
  return out;
}

/** Khối :root đầy đủ (màu gốc: mặc định + màu đã chọn; rồi màu suy ra) để in vào <head> */
export function paletteCss(overrides: Record<string, string>) {
  const base = PALETTE_ITEMS.map((i) => `--color-${i.key}:${overrides[i.key] ?? i.def}`);
  const derived = Object.entries(DERIVED).map(([k, val]) => `--color-${k}:${val}`);
  return `:root{${[...base, ...derived].join(";")}}`;
}
