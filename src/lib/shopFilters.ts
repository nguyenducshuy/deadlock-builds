/**
 * Menu bộ lọc shop, đúng cấu trúc và tên trong game
 * (panorama/layout/citadel_ui_shop_filters.xml + bản dịch EShopFilter* / CitadelShopFilterCategory_*).
 * Mục lá có id trùng mã công dụng (traits) suy ra ở lib/tooltip.ts.
 * Dùng chung server + trình duyệt (ô tìm kiếm tra được theo tên bộ lọc).
 */
export type FilterNode = { id: string; label: string; hint?: string; children?: FilterNode[] };
export type FilterMenu = { id: string; label: string; bg: string; ink: string; nodes: FilterNode[] };

export const SHOP_MENUS: FilterMenu[] = [
  {
    id: "physical",
    label: "Vật Lý",
    bg: "#c2622b",
    ink: "#fff",
    nodes: [
      {
        id: "g-gun",
        label: "Cải Thiện Súng",
        children: [
          { id: "weapon_damage", label: "Sát Thương Vũ Khí" },
          { id: "weapon_ammo", label: "Đạn" },
          { id: "weapon_fire_rate", label: "Tốc Độ Bắn" },
          { id: "weapon_bullet_speed", label: "Tốc Độ Đạn" },
          { id: "weapon_range", label: "Tầm" },
        ],
      },
      { id: "melee", label: "Cận Chiến" },
      { id: "physical_additional", label: "Sát Thương Vật Lý Cộng Thêm" },
    ],
  },
  {
    id: "spirit",
    label: "Phép",
    bg: "#8a55c9",
    ink: "#fff",
    nodes: [
      {
        id: "g-ability",
        label: "Cải Thiện Kỹ Năng",
        children: [
          { id: "spirit_power", label: "Sức Mạnh Phép" },
          { id: "spirit_cooldown", label: "Hồi Chiêu & Lượt Dùng" },
          { id: "spirit_duration", label: "Thời Gian" },
          { id: "spirit_range", label: "Tầm" },
        ],
      },
      {
        id: "g-spirit-dmg",
        label: "Sát Thương Cộng Thêm",
        children: [
          { id: "spirit_damage", label: "Sát Thương Phép" },
          { id: "spirit_pct", label: "Sát Thương Theo % Máu" },
        ],
      },
    ],
  },
  {
    id: "defense",
    label: "Phòng Thủ",
    bg: "#2c9149",
    ink: "#fff",
    nodes: [
      {
        id: "g-health",
        label: "Máu",
        children: [
          { id: "hp", label: "Máu" },
          { id: "regen", label: "Hồi Phục" },
          { id: "out_of_combat_regen", label: "Hồi Máu Ngoài Giao Tranh" },
          { id: "barrier", label: "Lá Chắn" },
          { id: "healing", label: "Hồi Máu" },
          { id: "lifesteal", label: "Hút Máu" },
        ],
      },
      {
        id: "g-resist",
        label: "Kháng",
        children: [
          { id: "bullet_def", label: "Kháng Vật Lý" },
          { id: "spirit_def", label: "Kháng Phép" },
          { id: "melee_def", label: "Kháng Cận Chiến" },
          { id: "debuff_resist", label: "Kháng Hiệu Ứng Bất Lợi" },
          { id: "slow_resist", label: "Kháng Làm Chậm" },
        ],
      },
      { id: "anti_cc", label: "Chống Khống Chế" },
      { id: "invulnerability", label: "Miễn Nhiễm Sát Thương" },
    ],
  },
  {
    id: "mobility",
    label: "Cơ Động",
    bg: "#2b88c9",
    ink: "#fff",
    nodes: [
      {
        id: "g-move",
        label: "Di Chuyển",
        children: [
          { id: "move_speed", label: "Tốc Độ Di Chuyển" },
          { id: "sprint", label: "Chạy Nước Rút" },
          { id: "stamina", label: "Thể Lực" },
          { id: "jump_and_dash", label: "Nhảy/Lướt/Trượt" },
        ],
      },
      { id: "teleport", label: "Dịch Chuyển" },
      { id: "stealth", label: "Tàng Hình" },
    ],
  },
  {
    id: "disrupt",
    label: "Phá Rối",
    bg: "#d9a21c",
    ink: "#1d1606",
    nodes: [
      { id: "anti_heal", label: "Chống Hồi Máu", hint: "Giảm hồi máu của địch" },
      { id: "bullet_vuln", label: "Điểm Yếu Vật Lý", hint: "Giảm kháng vật lý của địch" },
      { id: "spirit_vuln", label: "Điểm Yếu Phép", hint: "Giảm kháng phép của địch" },
      {
        id: "g-reduce",
        label: "Giảm Trừ",
        children: [
          {
            id: "g-gun-reduce",
            label: "Giảm Sức Súng",
            children: [
              { id: "bullet_damage_reduction", label: "Giảm Sát Thương Đạn" },
              { id: "fire_rate_reduction", label: "Giảm Tốc Độ Bắn" },
            ],
          },
          { id: "spirit_damage_reduction", label: "Giảm Sát Thương Phép" },
          { id: "slow", label: "Làm Chậm" },
        ],
      },
      {
        id: "g-status",
        label: "Hiệu Ứng Trạng Thái",
        children: [
          { id: "status_stun", label: "Choáng" },
          { id: "status_disarm", label: "Tước Vũ Khí" },
          { id: "status_silence", label: "Câm Lặng" },
          { id: "status_curse", label: "Nguyền Rủa" },
          { id: "status_immobilize", label: "Bất Động" },
        ],
      },
    ],
  },
  {
    id: "other",
    label: "Khác",
    bg: "#9c6b4a",
    ink: "#fff",
    nodes: [
      { id: "active", label: "Trang Bị Kích Hoạt" },
      { id: "imbue", label: "Trang Bị Phù Phép" },
    ],
  },
];

export const filterLeaves = (n: FilterNode): string[] => (n.children ? n.children.flatMap(filterLeaves) : [n.id]);
export const menuLeaves = (m: FilterMenu) => m.nodes.flatMap(filterLeaves);

/** Mã công dụng → tên bộ lọc trong game, vd bullet_def → "Kháng Vật Lý" */
export const TRAIT_LABEL: Record<string, string> = {};
const walk = (nodes: FilterNode[]) => nodes.forEach((n) => (n.children ? walk(n.children) : (TRAIT_LABEL[n.id] = n.label)));
SHOP_MENUS.forEach((m) => walk(m.nodes));
