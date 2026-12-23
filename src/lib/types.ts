export type Slot = "weapon" | "vitality" | "spirit";

export type Hero = {
  id: number;
  name: string;
  className: string;
  role: string;
  /** Ảnh thẻ tướng (dọc) */
  card: string | null;
  /** Icon nhỏ */
  icon: string | null;
  /** class_name của 4 skill (signature1..4) */
  abilityClassNames: string[];
  /** Tên tướng dạng chữ nghệ thuật (SVG) như màn chọn tướng */
  nameImage: string | null;
  /** Ảnh nền của tướng */
  background: string | null;
  /** Thẻ như trong màn chọn tướng: "Tốt Bụng", "Người Bảo Vệ", … */
  tags: string[];
  playstyle: string;
  lore: string;
  /** Độ khó 1-3 */
  complexity: number | null;
  /** Màu chủ đạo của tướng trong game (colors.style_hex), tô vòng tròn kỹ năng */
  color: string | null;
  /** class_name vũ khí chính */
  weaponClass: string | null;
};

/** Kỹ năng bị trang bị vô hiệu (vd: kỹ năng di chuyển bị Slowing Hex chặn) */
export type AbilityRef = { name: string; image: string | null; hero: string };

/** Thống kê mua trang bị từ deadlock-api (analytics) */
export type ItemUsage = {
  pick: string;
  win: string;
  scope: string;
  /** Giá trị 0-1 để sắp xếp / tô màu */
  pickN: number;
  winN: number;
  /** Số trận có mua, rút gọn ("12,3k trận") */
  games?: string;
  /** Thời gian mua trung bình ("2:22") */
  buy?: string;
  /** Thời gian bán trung bình, chỉ tính trận có bán ("8:48") */
  sell?: string;
  /** Tỉ lệ trận bán lại món này ("85%") */
  sold?: string;
  /** Tỉ lệ thắng khi không mua ("57%"), chỉ trong build của tướng */
  winNo?: string;
};

/** Số liệu thô từ deadlock-api cho một trang bị (tỉ lệ 0-1, thời gian theo giây) */
export type UsageStat = {
  pick: number;
  /** Số trận có mua */
  matches: number;
  win: number;
  buy: number | null;
  sell: number | null;
  sold: number | null;
  /** Tỉ lệ thắng các trận KHÔNG mua (chỉ có khi thống kê theo một tướng) */
  winNo?: number | null;
};

export type ItemGroupKey = "base" | "brawl" | "broker";

export type Item = {
  id: number;
  /** Tên hiển thị: trang bị dùng tiếng Anh (dễ tìm trong game), kỹ năng dùng tiếng Việt */
  name: string;
  /** Tên ở ngôn ngữ còn lại (tooltip + tìm kiếm) */
  nameAlt: string;
  className: string;
  type: string; // "upgrade" | "ability" | "weapon" | ...
  slot: Slot | null;
  tier: number | null;
  cost: number | null;
  image: string | null;
  heroId: number | null;
  description: string;
  shopable: boolean;
  /** Nhóm trong trang Trang bị: món mua trong shop · món Huyền Thoại của Street Brawl · món The Broker tặng */
  group?: ItemGroupKey;
  /** Tooltip đầy đủ như trong game (trang bị) */
  tooltip?: ItemTooltip;
  /** Tooltip với chỉ số riêng của Street Brawl (chỉ những món game cho số khác) */
  brawlTooltip?: ItemTooltip;
  /** Tooltip đầy đủ như trong game (kỹ năng) */
  abilityTooltip?: AbilityTooltip;
  /** Kỹ năng dạng thứ hai cùng ô (vd: Silver dạng sói), dùng chung điểm nâng cấp với kỹ năng chính */
  sub?: Item;
  /** "Được mua trong X% số trận" */
  usage?: ItemUsage;
};

/** Màu của thông số, theo css_class trong game */
export type StatTone = "spirit" | "weapon" | "vitality" | "default";

export type Stat = {
  key: string;
  /** Đã định dạng, ví dụ "-16%", "+0,5m", "33s" */
  value: string;
  label: string;
  icon: string | null;
  tone: StatTone;
  /** Hệ số nhân theo Phép / Vũ Khí, ví dụ ×1,3 */
  scale: { factor: string; kind: "spirit" | "weapon" } | null;
  /** Ghi chú nhỏ cạnh thông số (vd chỉ số game nhân theo vũ khí của tướng) */
  note?: string;
};

export type TooltipBlock = {
  kind: "innate" | "active" | "passive";
  cooldown: string | null;
  /** HTML đã lọc: chỉ còn <span class> và <br> */
  html: string;
  important: Stat[];
  basic: Stat[];
};

export type ItemTooltip = {
  blocks: TooltipBlock[];
  /** Trang bị cần có để nâng cấp lên trang bị này */
  components: { name: string; image: string | null }[];
  /** Trang bị này nâng cấp thành */
  upgradesTo: { name: string; image: string | null }[];
  /** Kiểu kích hoạt: "Nội Tại", "Kích Hoạt", "Dùng Ngay", "Bật/Tắt" */
  activation: string | null;
  /** Thẻ phân loại trong shop (Choáng, Hồi Máu, …) */
  tags: string[];
  /** Mọi thông số còn lại API trả về */
  extras: Stat[];
  /** Chỉ số cộng thêm khi nâng cấp trang bị (trường `upgrades`) */
  enhanced: Stat[];
  /** Biến thể Corrupted (trường `corrupted_info`) */
  corrupted: Stat[];
  /** Trang bị "Kéo Xuống Đất": vô hiệu kỹ năng di chuyển */
  grounded: boolean;
  /** Phù phép: gắn vào một kỹ năng để cường hoá (trường `imbue`) */
  imbue: boolean;
  /** Mã phân loại shop gốc (status_stun, hp, …) để lọc theo danh mục */
  filters: string[];
  /** Các kỹ năng di chuyển bị vô hiệu */
  disables: AbilityRef[];
  /** Công dụng suy từ thông số (bullet_def, anti_heal, …) để lọc trong shop */
  traits: string[];
};

export type AbilityTooltip = {
  cooldown: string | null;
  charges: string | null;
  chargeCooldown: string | null;
  /** Thông số nhỏ ở đầu (tầm, bán kính, thời gian) */
  chips: Stat[];
  /** Mỗi đoạn: mô tả + các nhóm ô thông số (có tiêu đề như "Khi Đập Vào Tường:") + dòng thông số phụ */
  sections: { html: string; groups: { title: string | null; stats: Stat[] }[]; basic: Stat[] }[];
  /** 3 bậc nâng cấp: giá điểm kỹ năng + mô tả + thông số thay đổi */
  tiers: { cost: number; html: string; changes: Stat[] }[];
  /** "Kỹ năng" / "Tuyệt chiêu" */
  kind: string | null;
  /** Hệ số sát thương lên boss/công trình */
  bossScale: string | null;
  /** Mọi thông số còn lại API trả về */
  extras: Stat[];
};

/** Khung trang bị trong build: vị trí/kích thước theo lưới BOARD_COLS cột × hàng cao BOARD_ROW px */
export type ItemGroup = {
  id: string;
  name: string;
  note?: string;
  items: number[];
  /** Trang bị phù phép → kỹ năng được phù phép (id trang bị → ô kỹ năng 0-3) */
  imbue?: Record<string, number>;
  /** Trang bị nên bán khi hết ô trang bị */
  sell?: number[];
  /** Chú thích riêng cho từng trang bị (id → lý do mua, khi nào mua, khắc chế gì…) */
  itemNotes?: Record<string, string>;
  /** Màu viền khung admin chọn (mã trong BOX_COLORS); không có thì màu theo id khung đề xuất */
  color?: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export const BOARD_COLS = 12;
export const BOARD_ROW = 40;

export type Build = {
  id: string;
  hero_id: number;
  title: string;
  summary: string | null;
  notes: string | null;
  item_groups: ItemGroup[];
  ability_order: number[];
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type BuildInput = {
  id?: string;
  hero_id: number;
  title: string;
  summary: string;
  notes: string;
  item_groups: ItemGroup[];
  ability_order: number[];
  is_published: boolean;
};

/** Mỗi skill: mở khoá + 3 bậc nâng cấp */
export const MAX_STEPS_PER_ABILITY = 4;
export const ABILITY_COUNT = 4;

/** Bỏ các lượt nâng vượt quá 4 lần / kỹ năng hoặc sai ô (dùng cả ở client và server) */
export function normalizeOrder(order: unknown): number[] {
  const counts = new Array(ABILITY_COUNT).fill(0);
  return (Array.isArray(order) ? order : [])
    .map(Number)
    .filter((s) => Number.isInteger(s) && s >= 0 && s < ABILITY_COUNT && counts[s]++ < MAX_STEPS_PER_ABILITY);
}

// ---------- Màn chọn tướng (trang chủ) ----------

export type StatCell = { label: string; value: string; scale?: string };

/** Toàn bộ dữ liệu cho màn chọn tướng kiểu game */
export type HeroDetail = {
  hero: Hero;
  abilities: Item[];
  /** Ảnh tướng tách nền cỡ lớn (đặt trên ảnh nền) */
  art: string | null;
  weapon: {
    name: string;
    image: string | null;
    attributes: string[];
    dps: string | null;
    falloff: [string, string] | null;
    stats: StatCell[];
    melee: StatCell[];
  } | null;
  vitality: { stats: StatCell[]; movement: StatCell[] };
  spirit: { stats: StatCell[]; scaling: { icon: string | null; label: string; value: string }[] };
  boons: {
    max: number;
    unlockAt: number[];
    perBoon: StatCell[];
  };
};

/** Gói gửi về khi bấm chọn một tướng */
export type HeroPayload = {
  detail: HeroDetail;
  builds: Build[];
  usage: Record<number, UsageStat>;
};
