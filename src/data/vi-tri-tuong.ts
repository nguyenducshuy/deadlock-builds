/**
 * Bảng vị trí tướng (Hero Position Cheatsheet), chép tay từ ảnh trong thư mục "ảnh game".
 * Số vị trí = độ ưu tiên farm: 1 cao nhất, 6 thấp nhất.
 * core: vị trí mặc định; flex: vị trí thay thế khả dụng (theo thứ tự trong ảnh).
 */

export type Pos = 1 | 2 | 3 | 4 | 5 | 6;

export const POSITIONS: { pos: Pos; name: string; en: string; color: string; desc: string }[] = [
  { pos: 1, name: "Carry chính", en: "Hard carry", color: "#f0957a", desc: "Farm an toàn, về sau gánh sát thương chính. Vào các pha giao tranh quan trọng, để tuyến đầu dẫn trước." },
  { pos: 2, name: "Carry phụ / nhịp độ", en: "Off-carry / Tempo", color: "#f2c95a", desc: "Thắng đường, không cho carry địch farm. Tận dụng sức mạnh giữa trận, ép walker." },
  { pos: 3, name: "Tuyến đầu / đường khó", en: "Frontliner / Offlaner", color: "#7fd6a0", desc: "Chịu sát thương, hút sự chú ý của địch. Mở giao tranh hoặc bảo vệ tuyến sau." },
  { pos: 4, name: "Đi rừng / gank", en: "Roamer / Ganker", color: "#7fb4f5", desc: "Ẩn mình, đi các đường để hạ gục nhanh. Xâm nhập, biến pha hạ gục thành mục tiêu." },
  { pos: 5, name: "Hỗ trợ mềm", en: "Soft support", color: "#c9a0f5", desc: "Tạo pha bắt lẻ, khống chế vị trí địch. Lên đồ theo thứ đội cần." },
  { pos: 6, name: "Hỗ trợ cứng", en: "Hard support", color: "#7fdbe0", desc: "Bảo vệ carry với rất ít farm. Canh thời điểm hồi máu, khiên và khống chế." },
];

/**
 * Chế độ xem thứ hai: ảnh "Position & Roles" (chia vị trí khác bảng trên:
 * 3 = tempo carry, 4 = playmaker, 5 = tuyến đầu, 6 = hỗ trợ). Ảnh chỉ có 36 tướng; 8 tướng còn lại (added) tự xếp theo bảng ưu tiên farm.
 */
export const ROLE_GROUPS: {
  pos: string;
  name: string;
  en: string;
  desc: string;
  rows: { label?: string; groups: { label?: string; heroes: string[]; added?: true }[] }[];
}[] = [
  {
    pos: "1 & 2",
    name: "Carry",
    en: "Main carry · Secondary carry",
    desc: "Carry farm nhanh và về sau gây sát thương tốt hơn. Carry được nuôi tốt sẽ thắng cuối game. Carry chính hay carry phụ tuỳ ai được farm; carry chính thường đẩy lẻ nhiều hơn và bỏ qua giao tranh sớm.",
    rows: [
      { label: "Carry chính", groups: [{ heroes: ["Infernus", "Lady Geist", "Mirage", "Seven"] }, { added: true, heroes: ["Venator"] }] },
      { label: "Carry phụ", groups: [{ heroes: ["Victor", "Warden", "Wraith", "Vyper"] }] },
    ],
  },
  {
    pos: "3",
    name: "Tempo carry",
    en: "Tempo carry",
    desc: "Gây sát thương đầu – giữa trận và giữ các khu vực quan trọng. Đi gank, xâm nhập, cầm nhịp trận. Có thể hụt hơi cuối game nhưng tạo không gian cho carry.",
    rows: [
      {
        groups: [
          { label: "Sát thủ", heroes: ["Calico", "Haze", "Mina", "Apollo", "Pocket"] },
          { label: "Sinclair", heroes: ["Sinclair"] },
        ],
      },
      {
        groups: [
          { label: "Farm hoặc đói", heroes: ["Drifter"] },
          { label: "Bắn tỉa", heroes: ["Vindicta", "Grey Talon"] },
          { label: "Khống vùng", heroes: ["Graves", "McGinnis"] },
          { added: true, heroes: ["Celeste", "Deadman Danny"] },
        ],
      },
    ],
  },
  {
    pos: "4",
    name: "Playmaker",
    en: "Playmaker",
    desc: "Dùng khống chế mạnh và khả năng bắt lẻ để loại tướng địch giá trị cao trước mục tiêu, lật giao tranh bằng những pha hạ gục quyết định.",
    rows: [{ groups: [{ heroes: ["Bebop", "Holliday", "Lash", "Mo & Krill", "Paradox", "The Doorman"] }, { added: true, heroes: ["Violet"] }] }],
  },
  {
    pos: "5",
    name: "Tuyến đầu",
    en: "Frontliner",
    desc: "Chịu sát thương và đánh tầm gần, dùng máu trâu và khống chế để phá đội hình địch, bảo vệ carry.",
    rows: [{ groups: [{ heroes: ["Abrams", "Billy", "Shiv", "Silver", "Yamato"] }, { added: true, heroes: ["Rat King"] }] }],
  },
  {
    pos: "6",
    name: "Hỗ trợ",
    en: "Support",
    desc: "Dùng khống chế phòng thủ và trang bị tiện ích để che chắn đồng đội, sống với rất ít tài nguyên mà vẫn tối đa hiệu quả của cả đội.",
    rows: [{ groups: [{ heroes: ["Dynamo", "Ivy", "Kelvin", "Paige", "Rem", "Viscous"] }, { added: true, heroes: ["Baba", "Nurse Harrow", "Solomon"] }] }],
  },
];

export const HERO_POSITIONS:{ name: string; core: Pos; flex: Pos[] }[] = [
  { name: "Abrams", core: 3, flex: [4] },
  { name: "Apollo", core: 4, flex: [2] },
  { name: "Baba", core: 5, flex: [4, 3] },
  { name: "Bebop", core: 5, flex: [3, 4] },
  { name: "Billy", core: 3, flex: [4, 2] },
  { name: "Calico", core: 4, flex: [2, 3] },
  { name: "Celeste", core: 2, flex: [3] },
  { name: "Deadman Danny", core: 2, flex: [4] },
  { name: "Drifter", core: 2, flex: [4, 1] },
  { name: "Dynamo", core: 6, flex: [5, 3] },
  { name: "Graves", core: 5, flex: [2, 3] },
  { name: "Grey Talon", core: 2, flex: [4, 1] },
  { name: "Haze", core: 1, flex: [2, 4] },
  { name: "Holliday", core: 4, flex: [2, 5] },
  { name: "Infernus", core: 1, flex: [2, 3] },
  { name: "Ivy", core: 5, flex: [6, 2] },
  { name: "Kelvin", core: 6, flex: [5, 3] },
  { name: "Lady Geist", core: 1, flex: [2, 3] },
  { name: "Lash", core: 4, flex: [3, 2] },
  { name: "McGinnis", core: 5, flex: [2, 1] },
  { name: "Mina", core: 2, flex: [4, 1] },
  { name: "Mirage", core: 1, flex: [2, 4] },
  { name: "Mo & Krill", core: 3, flex: [4, 5] },
  { name: "Nurse Harrow", core: 6, flex: [5] },
  { name: "Paige", core: 6, flex: [5] },
  { name: "Paradox", core: 4, flex: [5, 2] },
  { name: "Pocket", core: 2, flex: [4, 3] },
  { name: "Rat King", core: 3, flex: [4, 5] },
  { name: "Rem", core: 6, flex: [5] },
  { name: "Seven", core: 1, flex: [2, 3] },
  { name: "Shiv", core: 4, flex: [3, 2] },
  { name: "Silver", core: 4, flex: [3, 2] },
  { name: "Sinclair", core: 5, flex: [3, 4] },
  { name: "Solomon", core: 5, flex: [3, 4] },
  { name: "The Doorman", core: 5, flex: [4, 3] },
  { name: "Venator", core: 1, flex: [2, 4] },
  { name: "Victor", core: 1, flex: [3, 2] },
  { name: "Vindicta", core: 2, flex: [1, 4] },
  { name: "Violet", core: 5, flex: [4, 2] },
  { name: "Viscous", core: 5, flex: [3, 4] },
  { name: "Vyper", core: 2, flex: [1, 4] },
  { name: "Warden", core: 3, flex: [2, 1] },
  { name: "Wraith", core: 1, flex: [2, 4] },
  { name: "Yamato", core: 2, flex: [4, 3] },
];
