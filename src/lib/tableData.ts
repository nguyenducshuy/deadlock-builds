import { STATS_BASE, eachRow, fetchAnalytics, laneRows, mergeLaneRows, type LaneRow } from "./analytics";
import { building } from "./staticBuild";
import type { StatsMode } from "./statsMode";
import { GAME_STATS, TABLES, readTable, rowsOf, tableUrl, toTable, type Row, type Table } from "./tables";

/** Dựng nội dung các file bảng (/api/tables, /api/lane-days) và đọc bảng khi dựng trang */

const DAY = 86400;
const now = () => Math.floor(Date.now() / 1000);

/** Bảng cộng dồn có file cho các chế độ này; "Tất cả" = cộng Thường và Rank lại (Phantom+ đã nằm trong Rank) */
export const LANE_MODES = ["unranked", "ranked", "phantom"] as const satisfies readonly StatsMode[];
const ALL_PARTS = ["unranked", "ranked"] as const satisfies readonly StatsMode[];
export const LANE_TABLES = Object.keys(TABLES).filter((name) => TABLES[name].daily);

// ---------- Đi đường: cộng dồn theo ngày ----------
//
// deadlock-api tính lại từ đầu mỗi lần hỏi, mà hỏi cả giai đoạn thì chậm hoặc quá giờ (504). Ngày đã qua thì số liệu không đổi nữa
// → mỗi ngày, rồi mỗi tuần, thành một file tĩnh /api/lane-days/<bảng>/<chế độ>/<khoảng>; bảng đầy đủ chỉ việc cộng các file đó.

/** Số ngày đã đủ trận, tính từ mốc số liệu */
const settledDays = (name: string) => Math.max(0, Math.floor((now() - STATS_BASE) / DAY) - TABLES[name].daily!.late);

/** Các khoảng đã xong của một bảng: "w0" = 7 ngày đầu, "w1" = 7 ngày kế…, rồi những ngày lẻ còn lại "d14", "d15"… */
export function laneRanges(name: string): string[] {
  const days = settledDays(name);
  const weeks = Math.floor(days / 7);
  return [...Array.from({ length: weeks }, (_, i) => `w${i}`), ...Array.from({ length: days % 7 }, (_, i) => `d${weeks * 7 + i}`)];
}

/** "w1" → [7, 14] (ngày đầu, ngày sau cùng + 1); null khi sai tên hoặc khoảng chưa xong */
function daysOf(name: string, range: string): [number, number] | null {
  const m = /^([dw])(\d{1,4})$/.exec(range);
  if (!m) return null;
  const size = m[1] === "w" ? 7 : 1;
  const from = Number(m[2]) * size;
  return from + size <= settledDays(name) ? [from, from + size] : null;
}

/**
 * Cặp đấu cặp (cả trăm nghìn dòng mỗi ngày) → từng tướng gặp từng tướng địch, cộng ngay khi đọc nên không tốn bộ nhớ.
 * Một lệnh cho mọi tướng, số liệu y hệt khi hỏi riêng từng tướng (`hero_ids=X&group_by=enemy_hero_ids`) mà nhẹ cho nguồn hơn 43 lần.
 */
async function enemyRows(res: Response): Promise<LaneRow[]> {
  const n = (v: unknown) => (typeof v === "number" ? v : 0);
  // Số trận có phút 15, rồi các tổng nhân theo số trận đó: chênh souls, bình phương chênh souls, chênh sát thương; cuối là số trận, số thắng
  const cells = new Map<number, [number, number, number, number, number, number]>();
  await eachRow(res, (r: LaneRow) => {
    const w = n(r.sample_matches);
    const souls = n(r.stats?.net_worth?.diff);
    const sd = n(r.stats?.net_worth?.diff_std);
    const damage = n(r.stats?.player_damage?.diff);
    for (const hero of r.hero_ids as number[])
      for (const enemy of r.enemy_hero_ids as number[]) {
        const key = hero * 1000 + enemy;
        let c = cells.get(key);
        if (!c) cells.set(key, (c = [0, 0, 0, 0, 0, 0]));
        c[0] += w;
        c[1] += w * souls;
        c[2] += w * (sd * sd + souls * souls);
        c[3] += w * damage;
        c[4] += n(r.matches_played);
        c[5] += n(r.wins);
      }
  });
  return [...cells].map(([key, [w, souls, squares, damage, matches, wins]]) => {
    const mean = w ? souls / w : 0;
    return {
      hero_ids: [Math.floor(key / 1000)],
      enemy_hero_ids: [key % 1000],
      sample_matches: w,
      matches_played: matches,
      wins,
      stats: {
        net_worth: { diff: mean, diff_std: Math.sqrt(Math.max(0, (w ? squares / w : 0) - mean * mean)) },
        player_damage: { diff: w ? damage / w : 0 },
      },
    };
  });
}

/** game-stats → dạng dòng đi đường để cộng dồn chung một cách. Trọng số là total_matches (số lượt chơi); total_players là số người khác nhau, không cộng được */
async function gameRows(res: Response): Promise<LaneRow[]> {
  return ((await res.json()) as Row[]).map((r) => ({
    hero_ids: [r.bucket],
    sample_matches: r.total_matches,
    stats: Object.fromEntries(GAME_STATS.map((k) => [k, { value: Number(r[`avg_${k}`]) || 0 }])),
  }));
}

const READERS: Record<string, (res: Response) => Promise<LaneRow[]>> = { "lane-enemies": enemyRows, games: gameRows };

/** Lấy từ nguồn các ngày [from, to), to = null: tới lúc này. Khoảng rỗng coi là lỗi (nguồn trục trặc), khỏi lưu lại một ngày trống */
async function laneFromSource(name: string, mode: StatsMode, from: number, to: number | null): Promise<LaneRow[]> {
  const { path, daily } = TABLES[name];
  const end = to == null ? now() : STATS_BASE + to * DAY - 1;
  const starts: number[] = [];
  for (let t = STATS_BASE + from * DAY; t < end; t += daily!.window * DAY) starts.push(t);
  const read = READERS[name];
  const parts = await Promise.all(
    starts.map(async (t) => {
      const until = Math.min(t + daily!.window * DAY - 1, end);
      const rows = await retry(() => laneRows(path, mode, t, until, { cache: "no-store" }, read));
      if (!rows.length && to != null) throw new Error(`${name}/${mode}: không có trận nào từ ${new Date(t * 1000).toISOString()}`);
      return rows;
    }),
  );
  return mergeLaneRows(parts.flat());
}

/** Lúc build không vướng giới hạn 60 giây: nguồn chập chờn thì thử lại */
async function retry<T>(fn: () => Promise<T>): Promise<T> {
  for (let left = building ? 2 : 0; ; left--) {
    try {
      return await fn();
    } catch (e) {
      if (!left) throw e;
      await new Promise((r) => setTimeout(r, 5_000));
    }
  }
}

/** File của một khoảng đã xong. Web đang chạy: tuần thì cộng 7 file ngày, ngày thì lấy từ nguồn. Lúc build: lấy thẳng từ nguồn */
async function makeLaneDays(name: string, mode: StatsMode, range: string): Promise<Table> {
  const [from, to] = daysOf(name, range)!;
  const rows =
    building || to - from === 1
      ? await laneFromSource(name, mode, from, to)
      : mergeLaneRows((await Promise.all(Array.from({ length: to - from }, (_, i) => laneDays(name, mode, `d${from + i}`)))).flatMap(rowsOf));
  return toTable(name, rows);
}

/** Đọc file của một khoảng đã xong trên web (chưa có thì web tự tính, chờ được tới 45 giây), không đọc được thì tính tại chỗ */
const laneDays = (name: string, mode: StatsMode, range: string): Promise<Table> => {
  const url = `/api/lane-days/${name}/${mode}/${range}`;
  return once(url, async () => (await readTable(url, building ? 8_000 : 45_000)) ?? (await makeLaneDays(name, mode, range)));
};

/** Nội dung route /api/lane-days; null khi sai tham số hoặc ngày chưa đủ trận */
export async function laneDaysFile(name: string, mode: string, range: string): Promise<Table | null> {
  if (!LANE_TABLES.includes(name) || !LANE_MODES.some((m) => m === mode) || !daysOf(name, range)) return null;
  return building ? laneDays(name, mode as StatsMode, range) : makeLaneDays(name, mode as StatsMode, range);
}

async function laneTable(name: string, mode: StatsMode): Promise<LaneRow[]> {
  const parts = await Promise.all(laneRanges(name).map((r) => laneDays(name, mode, r)));
  const fresh = TABLES[name].daily!.fresh ? await laneFromSource(name, mode, settledDays(name), null) : [];
  return mergeLaneRows([...parts.flatMap(rowsOf), ...fresh]);
}

// ---------- Mọi bảng ----------

/** Lúc build, nhiều trang và file cùng cần một bảng: chỉ lấy một lần. Web đang chạy thì không giữ, để lần làm mới nào cũng lấy số mới */
const kept = new Map<string, Promise<Table>>();
function once(key: string, make: () => Promise<Table>): Promise<Table> {
  if (!building) return make();
  let p = kept.get(key);
  if (!p) kept.set(key, (p = make()));
  return p;
}

/** Lấy số liệu mới của một bảng từ nguồn */
async function loadTable(name: string, mode: StatsMode): Promise<Table> {
  const def = TABLES[name];
  const rows = def.daily ? await laneTable(name, mode) : ((await (await retry(() => fetchAnalytics(def.path, mode, { cache: "no-store" }))).json()) as Row[]);
  if (!Array.isArray(rows) || (!rows.length && !def.canBeEmpty)) throw new Error(`Bảng ${name}/${mode} rỗng`);
  return toTable(name, rows);
}

/** Nội dung route /api/tables. Lúc build thì chép từ bản web đang chạy (nhanh, không phụ thuộc nguồn), chưa có mới lấy từ nguồn */
export const makeTable = (name: string, mode: StatsMode): Promise<Table> =>
  once(tableUrl(name, mode), async () => (building && (await readTable(tableUrl(name, mode)))) || (await loadTable(name, mode)));

/** Các dòng của một bảng để dựng trang */
export async function tableRows(name: string, mode: StatsMode): Promise<Row[]> {
  if (TABLES[name].daily && mode === "all") return mergeLaneRows((await Promise.all(ALL_PARTS.map((m) => tableRows(name, m)))).flat());
  return rowsOf(building ? await makeTable(name, mode) : ((await readTable(tableUrl(name, mode))) ?? (await loadTable(name, mode))));
}
