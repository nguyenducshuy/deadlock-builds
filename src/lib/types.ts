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
};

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
  /** Tooltip đầy đủ như trong game (trang bị) */
  tooltip?: ItemTooltip;
  /** Tooltip đầy đủ như trong game (kỹ năng) */
  abilityTooltip?: AbilityTooltip;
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
};

export type AbilityTooltip = {
  cooldown: string | null;
  charges: string | null;
  chargeCooldown: string | null;
  /** Thông số nhỏ ở đầu (tầm, bán kính, thời gian) */
  chips: Stat[];
  sections: { html: string; important: Stat[]; basic: Stat[] }[];
  /** 3 bậc nâng cấp: giá điểm kỹ năng + mô tả + thông số thay đổi */
  tiers: { cost: number; html: string; changes: Stat[] }[];
  /** "Kỹ năng" / "Tuyệt chiêu" */
  kind: string | null;
  /** Hệ số sát thương lên boss/công trình */
  bossScale: string | null;
  /** Mọi thông số còn lại API trả về */
  extras: Stat[];
};

export type ItemGroup = {
  id: string;
  name: string;
  note?: string;
  items: number[];
};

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
export const STEP_LABELS = ["Mở", "T1", "T2", "T3"];
