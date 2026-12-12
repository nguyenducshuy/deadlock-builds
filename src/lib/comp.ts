import type { StatsMode } from "./statsMode";
import { getAnalytics } from "./deadlock";
import { LANES } from "./lanes";

/** Thắng / số trận (thắng tính theo phía tướng / đội đứng đầu) */
export type WL = { matches: number; wins: number };
/** Hai tướng: đi chung một đội (pairs) hoặc a đấu b (versus, thắng theo phía a) */
export type PairWL = WL & { a: number; b: number };

/** Một cặp đi chung đường ở một đường: thắng cả trận, chênh souls với cặp địch ở phút 15 */
export type LaneWL = WL & { lane: number; souls: number };
/** Một cặp trong cách chia đường đề xuất: đường được xếp + số liệu của cặp ở cả 3 đường */
export type LanePair = { a: number; b: number; lane: number; byLane: LaneWL[] };

export type Comp = {
  /** Chia đội (4 hoặc 6 tướng) thành các cặp đi đường và xếp đường sao cho tổng tỉ lệ thắng cao nhất; null khi không đủ tướng */
  allyLanes: LanePair[] | null;
  enemyLanes: LanePair[] | null;
  /** Đúng các tướng đội bạn cùng một đội (gặp mọi đối thủ); null khi chưa chọn */
  ally: WL | null;
  /** Đúng các tướng đội địch cùng một đội; null khi chưa chọn */
  enemy: WL | null;
  /** Đội bạn gặp đội địch (thắng theo đội bạn); null khi thiếu một bên */
  versus: WL | null;
  /** Từng cặp trong đội bạn / đội địch khi đi chung một đội (cả trận, không cần chung đường) */
  allyPairs: PairWL[];
  enemyPairs: PairWL[];
  /** Từng tướng đội bạn gặp từng tướng đội địch (cả trận), thắng theo tướng đội bạn */
  matchups: PairWL[];
};

type Raw = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const rows = (v: unknown) => (Array.isArray(v) ? (v as Raw[]) : []);

/**
 * Thắng / thua của đội có đủ các tướng `team` (có thể thêm `enemy` = đội địch có đủ các tướng đó).
 * hero-comb-stats trả mọi tổ hợp comb_size tướng trong các đội thoả điều kiện → lấy đúng tổ hợp là `team`.
 */
async function comb(team: number[], enemy: number[], mode: StatsMode): Promise<WL | null> {
  if (!team.length) return null;
  const q = new URLSearchParams({ comb_size: String(team.length), include_hero_ids: team.join(","), min_matches: "1" });
  if (enemy.length) q.set("include_enemy_hero_ids", enemy.join(","));
  const data = await getAnalytics(`/hero-comb-stats?${q.toString().replace(/%2C/g, ",")}`, mode);
  if (!Array.isArray(data)) throw new Error("hero-comb-stats lỗi");
  const key = [...team].sort((a, b) => a - b).join(",");
  const r = rows(data).find((x) => Array.isArray(x.hero_ids) && [...(x.hero_ids as number[])].sort((a, b) => a - b).join(",") === key);
  return { matches: n(r?.matches), wins: n(r?.wins) };
}

/** Kéo tỉ lệ thắng của mẫu ít trận về 50% (như thêm PRIOR trận hoà) để cặp vài trận thắng hết không lấn cặp nhiều trận */
const PRIOR = 200;
const score = (w: WL) => (w.wins + PRIOR / 2) / (w.matches + PRIOR);

/** Mọi cách chia danh sách (số chẵn) thành các cặp */
function matchings(ids: number[]): [number, number][][] {
  if (!ids.length) return [[]];
  const [a, ...rest] = ids;
  return rest.flatMap((b, i) => matchings(rest.filter((_, j) => j !== i)).map((m) => [[a, b] as [number, number], ...m]));
}
/** Mọi hoán vị */
const perms = <T,>(xs: T[]): T[][] => (xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));

/**
 * Đội 4 hoặc 6 tướng: số liệu từng cặp ở từng đường (một lần gọi lane-matchup-stats, cặp lấy từ các tướng đã chọn,
 * gặp mọi cặp địch), rồi thử mọi cách chia cặp × xếp đường, chọn cách có tổng tỉ lệ thắng (đã kéo về 50% khi ít trận) cao nhất.
 */
async function lanePlan(team: number[], mode: StatsMode): Promise<LanePair[] | null> {
  if (team.length !== 4 && team.length !== 6) return null;
  const q = new URLSearchParams({ hero_ids: team.join(","), group_by: "hero_ids,assigned_lane", min_matches: "1" });
  const data = await getAnalytics(`/lane-matchup-stats?${q.toString().replace(/%2C/g, ",")}`, mode);
  if (!Array.isArray(data)) throw new Error("lane-matchup-stats lỗi");
  const cell = new Map<string, LaneWL>();
  for (const r of rows(data)) {
    const ids = Array.isArray(r.hero_ids) ? [...(r.hero_ids as number[])].sort((x, y) => x - y) : [];
    if (ids.length !== 2) continue;
    const lane = n(r.assigned_lane);
    cell.set(`${ids[0]}-${ids[1]}@${lane}`, { lane, matches: n(r.matches_played), wins: n(r.wins), souls: n(r.net_worth_diff) });
  }
  const get = (a: number, b: number, lane: number) => cell.get(`${Math.min(a, b)}-${Math.max(a, b)}@${lane}`) ?? { lane, matches: 0, wins: 0, souls: 0 };
  const laneIds: number[] = LANES.map((l) => l.id);
  let best: { total: number; plan: LanePair[] } | null = null;
  for (const m of matchings(team)) {
    // 2 cặp (đội 4 tướng): chọn 2 trong 3 đường; 3 cặp: hoán vị cả 3 đường
    for (const order of perms(laneIds)) {
      const lanes = order.slice(0, m.length);
      const total = m.reduce((s, [a, b], i) => s + score(get(a, b, lanes[i])), 0);
      if (!best || total > best.total)
        best = { total, plan: m.map(([a, b], i) => ({ a, b, lane: lanes[i], byLane: laneIds.map((l) => get(a, b, l)) })) };
    }
  }
  // Xếp theo thứ tự đường Green → Blue → Yellow cho dễ đọc
  return best ? best.plan.sort((x, y) => laneIds.indexOf(x.lane) - laneIds.indexOf(y.lane)) : null;
}

const pairsOf = (ids: number[]) => ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b] as const));

/**
 * Đội hình đấu đội hình (tối đa 6 tướng mỗi bên), từ mốc số liệu và theo chế độ trận đang chọn.
 * null khi deadlock-api lỗi.
 */
export async function getComp(ally: number[], enemy: number[], mode: StatsMode = "all"): Promise<Comp | null> {
  try {
    const [allyWL, enemyWL, versus, synergy, counter, allyLanes, enemyLanes] = await Promise.all([
      comb(ally, [], mode),
      comb(enemy, [], mode),
      ally.length && enemy.length ? comb(ally, enemy, mode) : null,
      // Đi chung một đội, không cần chung đường
      ally.length > 1 || enemy.length > 1 ? getAnalytics("/hero-synergy-stats?same_lane_filter=false", mode) : null,
      // Cả trận, không cần chung đường (cùng truy vấn với bảng Counter của trang tướng)
      ally.length && enemy.length ? getAnalytics("/hero-counter-stats?same_lane_filter=false", mode) : null,
      lanePlan(ally, mode),
      lanePlan(enemy, mode),
    ]);

    const syn = new Map<string, WL>();
    for (const r of rows(synergy)) {
      const [a, b] = [n(r.hero_id1), n(r.hero_id2)].sort((x, y) => x - y);
      syn.set(`${a}-${b}`, { matches: n(r.matches_played), wins: n(r.wins) });
    }
    const pairWL = (ids: number[]) =>
      pairsOf(ids).map(([a, b]) => ({ a, b, ...(syn.get(`${Math.min(a, b)}-${Math.max(a, b)}`) ?? { matches: 0, wins: 0 }) }));

    const vs = new Map<string, WL>();
    for (const r of rows(counter)) vs.set(`${n(r.hero_id)}>${n(r.enemy_hero_id)}`, { matches: n(r.matches_played), wins: n(r.wins) });
    const matchups = counter ? ally.flatMap((a) => enemy.map((b) => ({ a, b, ...(vs.get(`${a}>${b}`) ?? { matches: 0, wins: 0 }) }))) : [];

    return { allyLanes, enemyLanes, ally: allyWL, enemy: enemyWL, versus, allyPairs: pairWL(ally), enemyPairs: pairWL(enemy), matchups };
  } catch (err) {
    console.error("[comp]", err);
    return null;
  }
}
