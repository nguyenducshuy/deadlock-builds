/** Chế độ trận để tính số liệu: dùng chung server + trình duyệt */
export type StatsMode = "all" | "unranked" | "ranked";

export const STATS_MODES: { id: StatsMode; label: string; desc: string }[] = [
  { id: "all", label: "Tất cả", desc: "trận rank và đánh thường" },
  { id: "unranked", label: "Thường", desc: "trận đánh thường" },
  { id: "ranked", label: "Rank", desc: "trận rank" },
];

/** Cookie lưu lựa chọn (trang do server dựng đọc cookie này) */
export const STATS_MODE_COOKIE = "stats_mode";

export const parseStatsMode = (v: unknown): StatsMode => (v === "ranked" || v === "unranked" ? v : "all");

/** Giá trị match_mode gửi deadlock-api */
export const matchModeOf = (m: StatsMode) => (m === "all" ? "ranked,unranked" : m);

/** "trận rank và đánh thường" / "trận đánh thường" / "trận rank" */
export const statsModeDesc = (m: StatsMode) => STATS_MODES.find((x) => x.id === m)!.desc;
