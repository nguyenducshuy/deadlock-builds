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
