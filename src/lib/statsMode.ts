/** Chế độ trận để tính số liệu: dùng chung server + trình duyệt */
export type StatsMode = "all" | "unranked" | "ranked" | "phantom";

export const STATS_MODES: { id: StatsMode; label: string; desc: string }[] = [
  { id: "all", label: "Tất cả", desc: "trận rank và đánh thường" },
  { id: "unranked", label: "Thường", desc: "trận đánh thường" },
  { id: "ranked", label: "Rank", desc: "trận rank" },
  { id: "phantom", label: "Phantom+", desc: "trận rank từ bậc Phantom trở lên" },
];

/** Cookie lưu lựa chọn: next.config.ts đọc cookie này để chọn bản trang đúng chế độ, trình duyệt đọc để hiện nút chọn */
export const STATS_MODE_COOKIE = "stats_mode";

export const isStatsMode = (v: unknown): v is StatsMode => STATS_MODES.some((m) => m.id === v);
export const parseStatsMode = (v: unknown): StatsMode => (isStatsMode(v) ? v : "all");

/**
 * Trang có số liệu được dựng tĩnh sẵn, mỗi chế độ một bản: /m/ranked/meta… (src/app/m/[mode]). Người xem vẫn chỉ thấy /meta:
 * next.config.ts chọn bản theo cookie. Lúc dựng sẵn thì usePathname() trả đường dẫn thật (/m/ranked/meta) → đổi về đường dẫn người xem thấy.
 */
export const publicPath = (pathname: string) => pathname.replace(/^\/m\/[^/]+/, "") || "/";

/** Giá trị match_mode gửi deadlock-api */
export const matchModeOf = (m: StatsMode) => (m === "all" ? "ranked,unranked" : m === "phantom" ? "ranked" : m);

/** Phantom+: bậc trung bình của cả hai đội từ Phantom 1 (91 = bậc 9, nấc 1) */
export const PHANTOM_BADGE = 91;

/** "trận rank và đánh thường" / "trận đánh thường" / "trận rank" / "trận rank từ bậc Phantom trở lên" */
export const statsModeDesc = (m: StatsMode) => STATS_MODES.find((x) => x.id === m)!.desc;
