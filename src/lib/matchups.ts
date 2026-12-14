import { memo } from "./memo";
import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";
import { getDuos, LANE_ALL, LANE_DRAW_SOULS, normCdf, type Duo } from "./meta";

/** Một dòng trong bảng counter / duo: tướng kia + tỉ lệ thắng hoặc chênh souls phút 15 */
export type MatchupRow = {
  id: number;
  /** Tỉ lệ thắng 0-1 (của tướng kia khi gặp, hoặc của cặp khi đi chung) */
  win: number;
  /** Chênh souls ở phút 15 (chỉ bảng đi đường) */
  souls?: number;
  /** Tỉ lệ thắng đường 0-1 của tướng kia (bỏ hoà, theo chênh souls phút 15) */
  lane?: number;
  /** Chênh sát thương lên tướng ở phút 15 */
  dmg?: number;
  games: number;
};

export type Matchups = {
  /** Tướng địch thắng nhiều nhất khi gặp tướng này (cả trận) */
  counters: MatchupRow[];
  /** Tướng địch thắng đường tướng này nhiều nhất (phút 15), kèm chênh souls */
  laneWins: MatchupRow[];
  /** Tướng địch gây sát thương lên tướng hơn nhiều nhất ở phút 15 */
  laneDamage: MatchupRow[];
  /** Đồng đội cùng đường thắng nhiều nhất */
  bestDuos: MatchupRow[];
  /** Đồng đội cùng đường thắng đường nhiều nhất (phút 15), kèm chênh souls */
  laneWinDuos: MatchupRow[];
  /** Cặp gây sát thương lên tướng địch hơn nhiều nhất ở phút 15 */
  damageDuos: MatchupRow[];
  /** Các cặp đi đường có tướng này (biểu đồ đường so với cả trận) */
  chart: Duo[];
};

type Num = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is number => typeof x === "number") : []);
const rows = (v: unknown) => (Array.isArray(v) ? (v as Num[]) : []);

/** Bỏ cặp ít trận (tỉ lệ dễ lệch) */
const MIN_GAMES = 500;

const byWin = (a: MatchupRow, b: MatchupRow) => b.win - a.win;
const byLane = (a: MatchupRow, b: MatchupRow) => (b.lane ?? 0) - (a.lane ?? 0) || (b.souls ?? 0) - (a.souls ?? 0);
const byDmg = (a: MatchupRow, b: MatchupRow) => (b.dmg ?? 0) - (a.dmg ?? 0);
const stat = (r: Num, k: string) => (r.stats as Num | undefined)?.[k] as Num | undefined;

/**
 * Số liệu counter / duo của một tướng từ deadlock-api (từ mốc số liệu bản 26-11; mọi rank, cả đánh thường).
 * Trong Deadlock mỗi đường có 2 người mỗi bên, nên số liệu đi đường là của cả cặp.
 */
async function computeMatchups(heroId: number, mode: StatsMode = "all"): Promise<Matchups | null> {
  // Biểu đồ cặp (bảng đi đường của mọi cặp, gọi lâu nhất) chạy song song với các bảng dưới thay vì đợi chúng xong
  const duosP = getDuos(mode).catch((): Duo[] => []);
  const [heroes, counter, synergy, laneVsEnemy, laneDuo] = await Promise.all([
    getHeroes(),
    // Cả trận, không cần chung đường: giống "Best / Worst Picks" của u.gg
    getAnalytics("/hero-counter-stats?same_lane_filter=false", mode),
    // Đồng đội cùng đường (mặc định same_lane_filter=true)
    getAnalytics("/hero-synergy-stats", mode),
    // Cặp có tướng này đấu từng cặp địch, chênh souls phút 15 theo phía cặp có tướng này
    getAnalytics(`/lane-matchup-stats?hero_ids=${heroId}&group_by=enemy_hero_ids&stats=net_worth,player_damage`, mode),
    // Từng cặp có tướng này, gộp mọi đối thủ: lọc từ bảng đi đường mọi cặp (đã có cache, dùng chung với trang chủ / Meta)
    // thay vì gọi riêng cho từng tướng — số liệu y hệt
    getAnalytics(LANE_ALL, mode),
  ]);
  if (!Array.isArray(counter) && !Array.isArray(synergy)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const ok = (r: MatchupRow) => active.has(r.id) && r.id !== heroId && r.games >= MIN_GAMES;

  // ----- Counter: tỉ lệ thắng của tướng địch = 1 − tỉ lệ thắng của tướng này -----
  const vs = rows(counter)
    .filter((r) => n(r.hero_id) === heroId)
    .map((r) => ({ id: n(r.enemy_hero_id), games: n(r.matches_played), win: 1 - n(r.wins) / Math.max(1, n(r.matches_played)) }))
    .filter(ok);
  // Hiện toàn bộ (bảng có thanh cuộn), mạnh nhất trước
  const counters = [...vs].sort(byWin);

  // ----- Khắc chế đi đường: chia mỗi cặp địch cho cả hai tướng, trung bình theo số trận -----
  const lane = new Map<number, { w: number; souls: number; dmg: number; dw: number; wins: number; games: number; lw: number; ll: number }>();
  for (const r of rows(laneVsEnemy)) {
    const sample = n(r.sample_matches);
    const games = n(r.matches_played);
    // Kết quả đường của phía địch: chênh souls ~ phân phối chuẩn (giống trang Meta), hoà khi lệch dưới LANE_DRAW_SOULS
    const nw = stat(r, "net_worth");
    const pd = stat(r, "player_damage");
    const diff = nw ? n(nw.diff) : n(r.net_worth_diff);
    const sd = Math.max(1, nw ? n(nw.diff_std) : 0);
    const eWin = nw ? normCdf((-LANE_DRAW_SOULS - diff) / sd) : 0;
    const eLoss = nw ? 1 - normCdf((LANE_DRAW_SOULS - diff) / sd) : 0;
    for (const e of ids(r.enemy_hero_ids)) {
      const a = lane.get(e) ?? { w: 0, souls: 0, dmg: 0, dw: 0, wins: 0, games: 0, lw: 0, ll: 0 };
      if (pd) {
        a.dmg += -n(pd.diff) * sample; // đổi sang phía địch
        a.dw += sample;
      }
      a.lw += eWin * sample;
      a.ll += eLoss * sample;
      a.w += sample;
      a.souls += -n(r.net_worth_diff) * sample; // đổi sang phía địch
      a.wins += games - n(r.wins);
      a.games += games;
      lane.set(e, a);
    }
  }
  const laneAll = [...lane]
    .map(([id, a]) => ({
      id,
      games: a.games,
      win: a.wins / Math.max(1, a.games),
      souls: a.w ? a.souls / a.w : 0,
      lane: a.lw + a.ll > 0 ? a.lw / (a.lw + a.ll) : undefined,
      dmg: a.dw ? a.dmg / a.dw : undefined,
    }))
    .filter(ok);
  const laneWins = laneAll.filter((r) => r.lane != null).sort(byLane);
  const laneDamage = laneAll.filter((r) => r.dmg != null).sort(byDmg);

  // ----- Duo cùng đường -----
  const duo = rows(synergy)
    .filter((r) => n(r.hero_id1) === heroId || n(r.hero_id2) === heroId)
    .map((r) => ({
      id: n(r.hero_id1) === heroId ? n(r.hero_id2) : n(r.hero_id1),
      games: n(r.matches_played),
      win: n(r.wins) / Math.max(1, n(r.matches_played)),
    }))
    .filter(ok);
  const bestDuos = [...duo].sort(byWin);

  const laneDuoAll = rows(laneDuo)
    .filter((r) => ids(r.hero_ids).includes(heroId))
    .map((r) => {
      // Thắng đường của cặp: chênh souls ~ phân phối chuẩn, bỏ hoà (giống bảng Counter)
      const nw = stat(r, "net_worth");
      const pd = stat(r, "player_damage");
      const diff = nw ? n(nw.diff) : n(r.net_worth_diff);
      const sd = Math.max(1, nw ? n(nw.diff_std) : 0);
      const w = nw ? 1 - normCdf((LANE_DRAW_SOULS - diff) / sd) : 0;
      const l = nw ? normCdf((-LANE_DRAW_SOULS - diff) / sd) : 0;
      return {
        id: ids(r.hero_ids).find((h) => h !== heroId) ?? 0,
        games: n(r.matches_played),
        win: n(r.wins) / Math.max(1, n(r.matches_played)),
        souls: n(r.net_worth_diff),
        lane: w + l > 0 ? w / (w + l) : undefined,
        dmg: pd ? n(pd.diff) : undefined,
      };
    })
    .filter(ok);
  const laneWinDuos = laneDuoAll.filter((r) => r.lane != null).sort(byLane);
  const damageDuos = laneDuoAll.filter((r) => r.dmg != null).sort(byDmg);

  const chart = (await duosP).filter((d) => d.a === heroId || d.b === heroId);
  return { counters, laneWins, laneDamage, bestDuos, laneWinDuos, damageDuos, chart };
}

/** Counter / Duo của một tướng, giữ 1 phút trong bộ nhớ (chỉ khi đủ bảng counter và đi đường) */
export const getMatchups = memo(computeMatchups, 60_000, (r) => !!r && r.counters.length > 0 && r.laneWins.length > 0);
