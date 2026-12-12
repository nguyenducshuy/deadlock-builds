import type { StatsMode } from "./statsMode";
import { getAnalytics } from "./deadlock";
import { LANES } from "./lanes";
import { LANE_DRAW_SOULS, normCdf } from "./meta";


/** Chỉ số đọc ở phút 15: giá trị của cả cặp và chênh lệch với cặp địch */
export type VsStat = { value: number; diff: number };

export type LaneVs = {
  /** Mã đường; 0 = gộp cả 3 đường */
  lane: number;
  /** Số lần hai cặp gặp nhau ở đường này */
  matches: number;
  /** Số trận kéo tới phút 15 đủ 4 người (mọi số liệu phút 15 dựa trên chừng này trận) */
  sample: number;
  /** Tỉ lệ thắng cả trận của cặp ta 0-1 */
  win: number;
  /** Souls cả cặp hơn cặp địch ở phút 15 */
  souls: number;
  /** Kết quả đường ở phút 15 (0-1): hơn / kém quá ±LANE_DRAW_SOULS souls là thắng / thua, còn lại hoà */
  laneWin: number;
  laneDraw: number;
  laneLoss: number;
  damage: VsStat;
  kills: VsStat;
  deaths: VsStat;
  creeps: VsStat;
  denies: VsStat;
};

type Raw = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
type RawStat = { value: number; value_std: number; diff: number; diff_std: number };
const STATS = ["net_worth", "player_damage", "kills", "deaths", "creep_kills", "denies"] as const;

function statOf(r: Raw, k: string): RawStat {
  const s = ((r.stats as Record<string, Raw> | undefined)?.[k] ?? {}) as Raw;
  return { value: n(s.value), value_std: n(s.value_std), diff: n(s.diff), diff_std: n(s.diff_std) };
}

/** Gộp các đường: trung bình có trọng số; độ lệch chuẩn gộp cả độ lệch giữa các đường */
function pool(parts: { w: number; mean: number; std: number }[]) {
  const W = parts.reduce((s, p) => s + p.w, 0);
  if (!W) return { mean: 0, std: 0 };
  const mean = parts.reduce((s, p) => s + p.w * p.mean, 0) / W;
  const ex2 = parts.reduce((s, p) => s + p.w * (p.std * p.std + p.mean * p.mean), 0) / W;
  return { mean, std: Math.sqrt(Math.max(0, ex2 - mean * mean)) };
}

type Acc = { lane: number; matches: number; wins: number; sample: number; stats: Record<string, RawStat> };

function finish(a: Acc): LaneVs {
  const nw = a.stats.net_worth;
  // Chênh souls của các trận ~ phân phối chuẩn (trung bình, độ lệch chuẩn từ API), giống số liệu đi đường của tướng
  const sd = Math.max(1, nw.diff_std);
  const laneLoss = a.sample ? normCdf((-LANE_DRAW_SOULS - nw.diff) / sd) : 0;
  const laneWin = a.sample ? 1 - normCdf((LANE_DRAW_SOULS - nw.diff) / sd) : 0;
  const vs = (k: string): VsStat => ({ value: a.stats[k].value, diff: a.stats[k].diff });
  return {
    lane: a.lane,
    matches: a.matches,
    sample: a.sample,
    win: a.matches ? a.wins / a.matches : 0,
    souls: nw.diff,
    laneWin,
    laneDraw: a.sample ? 1 - laneWin - laneLoss : 0,
    laneLoss,
    damage: vs("player_damage"),
    kills: vs("kills"),
    deaths: vs("deaths"),
    creeps: vs("creep_kills"),
    denies: vs("denies"),
  };
}

/**
 * Cặp ta đấu cặp địch ở từng đường (trận rank và đánh thường từ mốc số liệu). Mỗi bên 1–2 tướng: 2 tướng = đúng cặp đó,
 * 1 tướng = mọi cặp có tướng đó, bỏ trống = mọi cặp. Trả về 3 đường (Green, Blue, Yellow) và dòng gộp (lane 0).
 * null khi API lỗi.
 */
export async function getLaneVs(ally: number[], enemy: number[], mode: StatsMode = "all"): Promise<LaneVs[] | null> {
  const q = new URLSearchParams({ group_by: "assigned_lane", stats: STATS.join(","), min_matches: "1" });
  if (ally.length) q.set("hero_ids", ally.join(","));
  if (enemy.length) q.set("enemy_hero_ids", enemy.join(","));
  const data = await getAnalytics(`/lane-matchup-stats?${q}`, mode);
  if (!Array.isArray(data)) return null;
  const by = new Map<number, Acc>();
  for (const r of data as Raw[]) {
    const lane = n(r.assigned_lane);
    if (!LANES.some((l) => l.id === lane)) continue;
    by.set(lane, {
      lane,
      matches: n(r.matches_played),
      wins: n(r.wins),
      sample: n(r.sample_matches),
      stats: Object.fromEntries(STATS.map((k) => [k, statOf(r, k)])),
    });
  }
  const lanes = LANES.map((l) => by.get(l.id) ?? { lane: l.id, matches: 0, wins: 0, sample: 0, stats: Object.fromEntries(STATS.map((k) => [k, statOf({}, k)])) });
  // Gộp cả 3 đường
  const all: Acc = {
    lane: 0,
    matches: lanes.reduce((s, a) => s + a.matches, 0),
    wins: lanes.reduce((s, a) => s + a.wins, 0),
    sample: lanes.reduce((s, a) => s + a.sample, 0),
    stats: Object.fromEntries(
      STATS.map((k) => {
        const v = pool(lanes.map((a) => ({ w: a.sample, mean: a.stats[k].value, std: a.stats[k].value_std })));
        const d = pool(lanes.map((a) => ({ w: a.sample, mean: a.stats[k].diff, std: a.stats[k].diff_std })));
        return [k, { value: v.mean, value_std: v.std, diff: d.mean, diff_std: d.std }];
      }),
    ),
  };
  return [...lanes.map(finish), finish(all)];
}
