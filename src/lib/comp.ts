import type { StatsMode } from "./statsMode";
import { getAnalytics } from "./deadlock";
import { getLanePlans, type LanePair } from "./compLanes";

/** Thắng / số trận (thắng tính theo phía tướng / đội đứng đầu) */
export type WL = { matches: number; wins: number };
/** Hai tướng: đi chung một đội (pairs) hoặc a đấu b (versus, thắng theo phía a) */
export type PairWL = WL & { a: number; b: number };

export type { LanePair } from "./compLanes";

export type Comp = {
  /** Chia đội (4 hoặc 6 tướng) thành các cặp đi đường (xem compLanes.ts); null khi không đủ tướng */
  allyLanes: LanePair[] | null;
  enemyLanes: LanePair[] | null;
  /** Đúng các tướng đội bạn cùng một đội (gặp mọi đối thủ); null khi chưa chọn hoặc chưa có số liệu */
  ally: WL | null;
  /** Đúng các tướng đội địch cùng một đội; null khi chưa chọn hoặc chưa có số liệu */
  enemy: WL | null;
  /** Đội bạn gặp đội địch (thắng theo đội bạn); null khi thiếu một bên hoặc chưa có số liệu */
  versus: WL | null;
  /** Từng cặp trong đội bạn / đội địch khi đi chung một đội (cả trận, không cần chung đường) */
  allyPairs: PairWL[];
  enemyPairs: PairWL[];
  /** Từng tướng đội bạn gặp từng tướng đội địch (cả trận), thắng theo tướng đội bạn */
  matchups: PairWL[];
  /** Có ô chưa lấy được số liệu (ally / enemy / versus là null dù đã chọn tướng): đừng lưu lâu, lần sau hỏi lại */
  partial?: true;
};

type Raw = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const rows = (v: unknown) => (Array.isArray(v) ? (v as Raw[]) : []);

/**
 * Thắng / thua của đội có đủ các tướng `team` (có thể thêm `enemy` = đội địch có đủ các tướng đó).
 * hero-comb-stats trả mọi tổ hợp comb_size tướng trong các đội thoả điều kiện → lấy đúng tổ hợp là `team`.
 * Nguồn chỉ nhận comb_size 2–6: đội 1 tướng thì dùng record / versusOf bên dưới.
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

/** Đúng các tướng `team` cùng một đội, gặp mọi đối thủ. Đội 1 tướng = số liệu chung của tướng đó (null khi chưa có số liệu) */
async function record(team: number[], mode: StatsMode): Promise<WL | null> {
  if (team.length !== 1) return comb(team, [], mode);
  const data = await getAnalytics("/hero-stats", mode);
  if (!Array.isArray(data)) return null;
  const r = rows(data).find((x) => n(x.hero_id) === team[0]);
  return { matches: n(r?.matches), wins: n(r?.wins) };
}

/**
 * Đội bạn gặp đội địch, ít nhất một bên từ 2 tướng. Đội bạn có 1 tướng thì hỏi từ phía đội địch rồi đổi bên (trận nào cũng có một bên thắng).
 * Có bên 1 tướng mà nguồn lỗi thì chỉ phần này là null, các phần khác vẫn hiện.
 */
async function versusOf(ally: number[], enemy: number[], mode: StatsMode): Promise<WL | null> {
  if (ally.length > 1 && enemy.length > 1) return comb(ally, enemy, mode);
  try {
    if (ally.length > 1) return await comb(ally, enemy, mode);
    const r = await comb(enemy, ally, mode);
    return r && { matches: r.matches, wins: r.matches - r.wins };
  } catch (err) {
    console.error("[comp]", err);
    return null;
  }
}

const pairsOf = (ids: number[]) => ids.flatMap((a, i) => ids.slice(i + 1).map((b) => [a, b] as const));

/**
 * Đội hình đấu đội hình (tối đa 6 tướng mỗi bên), từ mốc số liệu và theo chế độ trận đang chọn.
 * null khi deadlock-api lỗi.
 */
export async function getComp(ally: number[], enemy: number[], mode: StatsMode = "all"): Promise<Comp | null> {
  try {
    const both = ally.length > 0 && enemy.length > 0;
    const oneVsOne = ally.length === 1 && enemy.length === 1;
    const [allyWL, enemyWL, teamVersus, synergy, counter, lanes] = await Promise.all([
      record(ally, mode),
      record(enemy, mode),
      both && !oneVsOne ? versusOf(ally, enemy, mode) : null,
      // Đi chung một đội, không cần chung đường
      ally.length > 1 || enemy.length > 1 ? getAnalytics("/hero-synergy-stats?same_lane_filter=false", mode) : null,
      // Cả trận, không cần chung đường (cùng truy vấn với bảng Counter của trang tướng)
      both ? getAnalytics("/hero-counter-stats?same_lane_filter=false", mode) : null,
      getLanePlans(ally, enemy, mode),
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

    // 1 gặp 1: có sẵn trong bảng counter
    const versus = !oneVsOne ? teamVersus : matchups.length ? { matches: matchups[0].matches, wins: matchups[0].wins } : null;
    const partial = (ally.length > 0 && !allyWL) || (enemy.length > 0 && !enemyWL) || (both && !versus);

    return {
      allyLanes: lanes.ally,
      enemyLanes: lanes.enemy,
      ally: allyWL,
      enemy: enemyWL,
      versus,
      allyPairs: pairWL(ally),
      enemyPairs: pairWL(enemy),
      matchups,
      ...(partial && { partial: true as const }),
    };
  } catch (err) {
    console.error("[comp]", err);
    return null;
  }
}
