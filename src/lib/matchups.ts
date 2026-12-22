import { memo } from "./memo";
import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";
import { getDuos, LANE_DRAW_SOULS, normCdf, type Duo } from "./meta";
import { LANE_ALL, LANE_ENEMIES } from "./tables";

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

/** Bỏ cặp ít trận (tỉ lệ dễ lệch); Phantom+ ít trận hơn hẳn nên ngưỡng thấp hơn */
const minGames = (mode: StatsMode) => (mode === "phantom" ? 100 : 500);

const byWin = (a: MatchupRow, b: MatchupRow) => b.win - a.win;
const byLane = (a: MatchupRow, b: MatchupRow) => (b.lane ?? 0) - (a.lane ?? 0) || (b.souls ?? 0) - (a.souls ?? 0);
const byDmg = (a: MatchupRow, b: MatchupRow) => (b.dmg ?? 0) - (a.dmg ?? 0);
const stat = (r: Num, k: string) => (r.stats as Num | undefined)?.[k] as Num | undefined;

/**
 * Số liệu counter / duo của một tướng từ deadlock-api (từ mốc số liệu bản 26-11; mọi rank, cả đánh thường).
 * Trong Deadlock mỗi đường có 2 người mỗi bên, nên số liệu đi đường là của cả cặp.
 */
async function computeMatchups(heroId: number, mode: StatsMode = "all"): Promise<Matchups | null> {
  // Đều là bảng dùng chung cho mọi tướng (file tĩnh, xem tables.ts), chỉ lọc ra phần của tướng này
  const [heroes, duos, counter, synergy, laneVsEnemy, laneDuo] = await Promise.all([
    getHeroes(),
    getDuos(mode).catch((): Duo[] => []),
    // Cả trận, không cần chung đường: giống "Best / Worst Picks" của u.gg
    getAnalytics("/hero-counter-stats?same_lane_filter=false", mode),
    // Đồng đội cùng đường (mặc định same_lane_filter=true)
    getAnalytics("/hero-synergy-stats", mode),
    // Từng tướng gặp từng tướng địch ở cùng đường, chênh souls phút 15 theo phía cặp có tướng này
    getAnalytics(LANE_ENEMIES, mode),
    // Từng cặp đi đường, gộp mọi đối thủ
    getAnalytics(LANE_ALL, mode),
  ]);
  if (!Array.isArray(counter) && !Array.isArray(synergy)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const ok = (r: MatchupRow) => active.has(r.id) && r.id !== heroId && r.games >= minGames(mode);

  // ----- Counter: tỉ lệ thắng của tướng địch = 1 − tỉ lệ thắng của tướng này -----
  const vs = rows(counter)
    .filter((r) => n(r.hero_id) === heroId)
    .map((r) => ({ id: n(r.enemy_hero_id), games: n(r.matches_played), win: 1 - n(r.wins) / Math.max(1, n(r.matches_played)) }))
    .filter(ok);
  // Hiện toàn bộ (bảng có thanh cuộn), mạnh nhất trước
  const counters = [...vs].sort(byWin);

  // ----- Khắc chế đi đường (số liệu theo phía địch nên đổi dấu các mức chênh) -----
  const laneAll = rows(laneVsEnemy)
    .filter((r) => ids(r.hero_ids)[0] === heroId)
    .map((r) => {
      const games = n(r.matches_played);
      const souls = -n(stat(r, "net_worth")?.diff);
      // Kết quả đường: chênh souls ~ phân phối chuẩn (giống trang Meta), hoà khi lệch dưới LANE_DRAW_SOULS
      const sd = Math.max(1, n(stat(r, "net_worth")?.diff_std));
      const w = 1 - normCdf((LANE_DRAW_SOULS - souls) / sd);
      const l = normCdf((-LANE_DRAW_SOULS - souls) / sd);
      const sampled = n(r.sample_matches) > 0;
      return {
        id: ids(r.enemy_hero_ids)[0] ?? 0,
        games,
        win: 1 - n(r.wins) / Math.max(1, games),
        souls,
        lane: sampled && w + l > 0 ? w / (w + l) : undefined,
        dmg: sampled ? -n(stat(r, "player_damage")?.diff) : undefined,
      };
    })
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

  const chart = duos.filter((d) => d.a === heroId || d.b === heroId);
  return { counters, laneWins, laneDamage, bestDuos, laneWinDuos, damageDuos, chart };
}

/** Counter / Duo của một tướng, giữ 1 phút trong bộ nhớ (chỉ khi đủ bảng counter và đi đường) */
export const getMatchups = memo(computeMatchups, 60_000, (r) => !!r && r.counters.length > 0 && r.laneWins.length > 0);
