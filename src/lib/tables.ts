import { STATS_BASE } from "./analytics";
import type { StatsMode } from "./statsMode";

/**
 * Bảng số liệu chung của web. Mỗi bảng là một file JSON tĩnh /api/tables/<tên>/<chế độ trận>, dựng ở src/lib/tableData.ts.
 *
 * Vì sao cần: cache fetch và unstable_cache của Vercel chỉ là bộ nhớ tạm (đầy là xoá, mọi dự án trong tài khoản dùng chung).
 * Bị xoá thì trang phải chờ deadlock-api 10–45 giây mỗi bảng. File tĩnh (ISR) thì được giữ bền: luôn trả ngay bản gần nhất
 * rồi mới làm mới ở nền, làm mới lỗi thì bản cũ vẫn còn.
 */

export type Row = Record<string, unknown>;

/**
 * Nội dung file: cột + dòng (nhẹ bằng khoảng 1/3 danh sách object). `at` = giây Unix lúc lấy số liệu, 0 = chưa lấy được;
 * `since` = mốc bắt đầu tính số liệu (đổi mốc thì file cũ không dùng được nữa)
 */
export type Table = { v: number; since: number; at: number; cols: string[]; rows: unknown[][] };

/** Đổi danh sách cột hay cách tính của bảng nào đó thì tăng số này, để bản web mới không dùng nhầm file của bản cũ */
export const TABLE_VERSION = 1;

/**
 * Bảng đi đường cộng dồn theo ngày (src/lib/laneDays.ts):
 * - late: ngày đã qua chừng này ngày thì coi như đủ trận (trận về nguồn muộn), không đổi nữa
 * - window: số ngày lấy trong một lệnh gọi
 * - fresh: có gọi thêm phần từ ngày đủ trận gần nhất tới lúc này không
 */
export type Daily = { late: number; window: number; fresh: boolean };

/** path: truy vấn deadlock-api · cols: chỉ những trường web có dùng (trường lồng nhau ghi bằng dấu chấm) · canBeEmpty: bảng rỗng vẫn là đúng */
export type TableDef = { path: string; cols: string[]; canBeEmpty?: boolean; daily?: Daily };

/** Mọi cặp đi đường, đủ mọi chỉ số: dùng cho số liệu đi đường của tướng, biểu đồ cặp và tab Counter / Duo */
export const LANE_ALL = "/lane-matchup-stats?group_by=hero_ids&stats=net_worth,player_damage,kills,deaths,creep_kills,denies";
/** Như trên nhưng tách từng đường (Green / Blue / Yellow): trang Tool, phần chỉ cần biết một bên */
export const LANE_BY_LANE = "/lane-matchup-stats?group_by=hero_ids,assigned_lane&stats=net_worth,player_damage,kills,deaths,creep_kills,denies";
/** Cặp đấu cặp của mọi tướng; file chỉ giữ bản đã gộp thành từng tướng gặp từng tướng địch (hero_ids, enemy_hero_ids có một tướng) */
export const LANE_ENEMIES = "/lane-matchup-stats?group_by=hero_ids,enemy_hero_ids&stats=net_worth,player_damage";

/** Đội hình đủ 6 tướng: chỉ lấy từ chừng này trận (ít hơn thì tỉ lệ thắng quá dao động) */
export const COMP_MIN_MATCHES = 100;
export const COMP_ALL = `/hero-comb-stats?comb_size=6&min_matches=${COMP_MIN_MATCHES}`;

const COUNTER_COLS = ["hero_id", "enemy_hero_id", "matches_played", "wins"];
const DUO_COLS = ["hero_id1", "hero_id2", "matches_played", "wins"];
const ITEM_COLS = ["item_id", "matches", "wins", "sold", "avg_buy_time_s", "avg_sell_time_s"];
/** Các cột avg_… của game-stats mà web dùng */
export const GAME_STATS = "duration_s accuracy player_damage player_damage_taken player_healing boss_damage net_worth crit_rate ending_level".split(" ");
const each = (prefix: string, names: string) => names.split(" ").map((k) => prefix + k);

/** Cần thêm trường nào thì thêm vào cols và tăng TABLE_VERSION */
export const TABLES: Record<string, TableDef> = {
  heroes: {
    path: "/hero-stats",
    cols: [
      "hero_id",
      "matches",
      "wins",
      ...each("total_", "kills deaths assists player_damage player_damage_taken boss_damage net_worth last_hits denies max_health shots_hit shots_missed"),
    ],
  },
  bans: { path: "/hero-ban-stats", cols: ["hero_id", "matches", "bans"] },
  games: {
    path: "/game-stats?bucket=hero",
    // Trung bình mỗi lượt chơi của từng tướng, xếp như dòng đi đường (gameRows ở tableData.ts). Hỏi cả giai đoạn một lần thì nguồn hay bỏ dở (504)
    cols: ["hero_ids", "sample_matches", ...GAME_STATS.map((k) => `stats.${k}.value`)],
    daily: { late: 2, window: 1, fresh: true },
  },
  items: { path: "/item-stats", cols: ITEM_COLS },
  "items-by-hero": { path: "/item-stats?bucket=hero", cols: ["bucket", ...ITEM_COLS] },
  // Cả trận (không cần chung đường) và chỉ khi chung đường
  counters: { path: "/hero-counter-stats?same_lane_filter=false", cols: COUNTER_COLS },
  "counters-lane": { path: "/hero-counter-stats", cols: COUNTER_COLS },
  duos: { path: "/hero-synergy-stats?same_lane_filter=false", cols: DUO_COLS },
  "duos-lane": { path: "/hero-synergy-stats", cols: DUO_COLS },
  comps: { path: COMP_ALL, cols: ["hero_ids", "matches", "wins"], canBeEmpty: true },
  lanes: {
    path: LANE_ALL,
    cols: [
      "hero_ids",
      "sample_matches",
      "matches_played",
      "wins",
      "net_worth_diff",
      ...each("stats.", "net_worth.value net_worth.diff net_worth.diff_std player_damage.value player_damage.diff kills.value deaths.value creep_kills.value denies.value"),
    ],
    daily: { late: 2, window: 3, fresh: true },
  },
  "lanes-by-lane": {
    path: LANE_BY_LANE,
    cols: [
      "hero_ids",
      "assigned_lane",
      "sample_matches",
      "matches_played",
      "wins",
      "stats.net_worth.diff_std",
      ...["net_worth", "player_damage", "kills", "deaths", "creep_kills", "denies"].flatMap((k) => each(`stats.${k}.`, "value diff")),
    ],
    daily: { late: 2, window: 3, fresh: true },
  },
  "lane-enemies": {
    path: LANE_ENEMIES,
    cols: ["hero_ids", "enemy_hero_ids", "sample_matches", "matches_played", "wins", ...each("stats.", "net_worth.diff net_worth.diff_std player_damage.diff")],
    // Mỗi ngày đánh thường là ~170MB JSON nên lấy từng ngày, và không gọi thêm phần chưa đủ ngày
    daily: { late: 1, window: 1, fresh: false },
  },
};

const NAME_BY_PATH = new Map(Object.entries(TABLES).map(([name, t]) => [t.path, name]));
/** Truy vấn này có file tĩnh không: trả tên bảng, hoặc undefined */
export const tableOf = (path: string) => NAME_BY_PATH.get(path);

const pick = (r: Row, keys: string[]) => keys.reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Row)[k] : undefined), r);
/** Số thực giữ 8 chữ số có nghĩa: thừa chính xác để hiển thị mà file nhẹ hẳn */
const short = (v: unknown) => (typeof v === "number" && !Number.isInteger(v) ? Number(v.toPrecision(8)) : (v ?? null));

export function toTable(name: string, rows: Row[], at = Math.floor(Date.now() / 1000)): Table {
  const cols = TABLES[name].cols;
  const paths = cols.map((c) => c.split("."));
  return { v: TABLE_VERSION, since: STATS_BASE, at, cols, rows: rows.map((r) => paths.map((p) => short(pick(r, p)))) };
}

export function rowsOf(t: Table): Row[] {
  const paths = t.cols.map((c) => c.split("."));
  return t.rows.map((row) => {
    const out: Row = {};
    paths.forEach((p, i) => {
      let o = out;
      for (const k of p.slice(0, -1)) o = (o[k] ??= {}) as Row;
      o[p[p.length - 1]] = row[i];
    });
    return out;
  });
}

/** Bản web đang chạy, nơi đọc các file tĩnh (chạy thử trên máy có thể trỏ sang chỗ khác bằng biến TABLES_URL) */
const SITE = process.env.TABLES_URL ?? process.env.NEXT_PUBLIC_SITE_URL ?? "https://buildlock.vercel.app";

/**
 * Đọc một JSON tĩnh trên bản web đang chạy; null khi chưa có hoặc lỗi mạng.
 * no-store: khỏi chép thêm một bản vào cache fetch và không rút ngắn hạn của trang đang dựng
 * (trang / API tĩnh nào gọi tới đây phải đặt dynamic = "force-static", nếu không Next coi là trang động).
 */
export async function readSite(path: string, waitMs = 8_000): Promise<{ headers: Headers; data: unknown } | null> {
  try {
    const res = await fetch(`${SITE}${path}`, { cache: "no-store", signal: AbortSignal.timeout(waitMs) });
    return res.ok ? { headers: res.headers, data: await res.json() } : null;
  } catch {
    return null;
  }
}

/** Đọc file bảng; null khi chưa có, chưa có số liệu, hoặc là file của bản web khác (cột / mốc số liệu khác) */
export async function readTable(path: string, waitMs?: number): Promise<Table | null> {
  const t = (await readSite(path, waitMs))?.data as Table | undefined;
  // Nguồn làm tròn mốc xuống đầu giờ nên hai mốc trong cùng một giờ là cùng số liệu. Bảng cộng dồn theo ngày thì mốc còn là chỗ chia ngày: phải y hệt
  const start = (s: number) => (TABLES[path.split("/")[3]]?.daily ? s : Math.floor(s / 3600));
  return t?.v === TABLE_VERSION && start(t.since) === start(STATS_BASE) && t.at ? t : null;
}

export const tableUrl = (name: string, mode: StatsMode) => `/api/tables/${name}/${mode}`;
