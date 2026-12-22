import type { StatsMode } from "./statsMode";
import { getAnalytics } from "./deadlock";
import { LANES } from "./lanes";
import { getHeroRates, LANE_DRAW_SOULS, normCdf } from "./meta";
import { LANE_BY_LANE } from "./tables";

/** Một cặp ở một đường, gặp mọi cặp địch: thắng cả trận, đi đường ở phút 15 (chênh với cặp địch) */
export type DuoLane = {
  lane: number;
  matches: number;
  wins: number;
  /** Sai số 95% của tỉ lệ thắng (0-1) */
  pm: number;
  /** Số trận có số liệu phút 15 */
  sample: number;
  souls: number;
  /** Tỉ lệ thắng đường phút 15 (bỏ hoà: hơn / kém từ LANE_DRAW_SOULS souls) */
  laneWin: number;
};

/** Hai cặp đã gặp nhau thật (gộp cả 3 đường vì gặp nhau đúng một đường thì quá ít trận); chênh tính theo cặp bạn ở phút 15 */
export type Direct = { matches: number; wins: number; sample: number; souls: number; kills: number; deaths: number; damage: number };

/** Cặp bạn đấu cặp địch ở cùng đường */
export type Head = {
  enemy: [number, number];
  /** Tỉ lệ thắng cả trận dự kiến (0-1) và sai số 95% */
  win: number;
  pm: number;
  /** Souls hơn / kém ở phút 15 dự kiến và kết quả đường (0-1) */
  souls: number;
  laneWin: number;
  laneDraw: number;
  laneLoss: number;
  /** Số trận hai cặp đã gặp nhau (null nếu chưa) */
  direct: Direct | null;
};

/** Một cặp trong cách chia đường đề xuất */
export type LanePair = {
  a: number;
  b: number;
  lane: number;
  /** Cặp ở cả 3 đường, gặp mọi đối thủ */
  byLane: DuoLane[];
  /** Độ hợp: tỉ lệ thắng thật của cặp (cả 3 đường) trừ mức kỳ vọng từ tỉ lệ thắng riêng của hai tướng, điểm % */
  synergy: number;
  /** Gặp cặp địch cùng đường (chỉ khi đã chọn đủ đội địch) */
  head: Head | null;
};

export type LanePlans = { ally: LanePair[] | null; enemy: LanePair[] | null };

type Raw = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const rows = (v: unknown) => (Array.isArray(v) ? (v as Raw[]) : []);
const stat = (r: Raw, k: string) => ((r.stats as Record<string, Raw> | undefined)?.[k] ?? {}) as Raw;
const key = (a: number, b: number) => `${Math.min(a, b)}-${Math.max(a, b)}`;

const clamp = (p: number) => Math.min(0.999, Math.max(0.001, p));
const logit = (p: number) => Math.log(clamp(p) / (1 - clamp(p)));
const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
/** Kéo tỉ lệ của mẫu ít trận về 50% (như thêm PRIOR trận hoà) */
const PRIOR = 200;
const shrink = (wins: number, m: number, to = 0.5, k = PRIOR) => (wins + k * to) / (m + k);
/** Số trận "ảo" của ước lượng gián tiếp khi gộp với số trận hai cặp gặp nhau thật */
const HEAD_PRIOR = 100;
const pm95 = (p: number, m: number) => (m > 0 ? 1.96 * Math.sqrt((p * (1 - p)) / m) : 0.5);

/** Chênh souls ~ phân phối chuẩn → tỉ lệ thắng / hoà / thua đường */
function laneResult(diff: number, sd: number) {
  const s = Math.max(1, sd);
  const win = 1 - normCdf((LANE_DRAW_SOULS - diff) / s);
  const loss = normCdf((-LANE_DRAW_SOULS - diff) / s);
  return { win, loss, draw: Math.max(0, 1 - win - loss) };
}

function matchings(ids: number[]): [number, number][][] {
  if (!ids.length) return [[]];
  const [a, ...rest] = ids;
  return rest.flatMap((b, i) => matchings(rest.filter((_, j) => j !== i)).map((m) => [[a, b] as [number, number], ...m]));
}
const perms = <T,>(xs: T[]): T[][] => (xs.length <= 1 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((p) => [x, ...p])));
const LANE_IDS: number[] = LANES.map((l) => l.id);

type Cell = DuoLane & { sd: number };

/** Mọi cặp lấy từ `team` ở từng đường, gặp mọi đối thủ (đọc bảng tính sẵn của mọi cặp) */
async function duoLanes(team: number[], mode: StatsMode) {
  const data = await getAnalytics(LANE_BY_LANE, mode);
  if (!Array.isArray(data)) throw new Error("bảng lanes-by-lane lỗi");
  const cell = new Map<string, Cell>();
  for (const r of rows(data)) {
    const ids = r.hero_ids as number[];
    if (!ids.every((id) => team.includes(id))) continue;
    const lane = n(r.assigned_lane);
    const nw = stat(r, "net_worth");
    const souls = n(nw.diff);
    const sd = n(nw.diff_std);
    const sample = n(r.sample_matches);
    const lr = laneResult(souls, sd);
    const matches = n(r.matches_played);
    const wins = n(r.wins);
    cell.set(`${key(ids[0], ids[1])}@${lane}`, {
      lane,
      matches,
      wins,
      pm: pm95(matches ? wins / matches : 0.5, matches),
      sample,
      souls,
      sd,
      laneWin: sample && lr.win + lr.loss > 0 ? lr.win / (lr.win + lr.loss) : 0.5,
    });
  }
  return (a: number, b: number, lane: number): Cell =>
    cell.get(`${key(a, b)}@${lane}`) ?? { lane, matches: 0, wins: 0, pm: 0.5, sample: 0, souls: 0, sd: 0, laneWin: 0.5 };
}

/** Chia cặp + xếp đường có tổng điểm cao nhất; score(cặp, đường) */
function bestPlan(team: number[], score: (a: number, b: number, lane: number) => number) {
  let best: { total: number; plan: { a: number; b: number; lane: number }[] } | null = null;
  for (const m of matchings(team))
    for (const order of perms(LANE_IDS)) {
      const total = m.reduce((s, [a, b], i) => s + score(a, b, order[i]), 0);
      if (!best || total > best.total) best = { total, plan: m.map(([a, b], i) => ({ a, b, lane: order[i] })) };
    }
  return best?.plan ?? [];
}

/**
 * Chia đường cho hai đội (mỗi đội 4 hoặc 6 tướng).
 * - Đội địch (và đội bạn khi chưa có đội địch): cách chia có tổng tỉ lệ thắng cả trận (gặp mọi đối thủ) cao nhất.
 * - Đội bạn khi đã có đội địch: coi như đội địch chia theo cách trên, chọn cách chia của đội bạn có tổng tỉ lệ thắng
 *   dự kiến cao nhất khi từng cặp gặp đúng cặp địch cùng đường. Tỉ lệ dự kiến = số trận hai cặp gặp nhau thật, gộp với
 *   ước lượng gián tiếp (HEAD_PRIOR trận ảo): sức mỗi cặp ở đường đó (gặp mọi đối thủ) + 4 cặp 1 đấu 1 cùng đường.
 */
export async function getLanePlans(ally: number[], enemy: number[], mode: StatsMode): Promise<LanePlans> {
  const okA = ally.length === 4 || ally.length === 6;
  const okE = enemy.length === 4 || enemy.length === 6;
  if (!okA && !okE) return { ally: null, enemy: null };
  const both = okA && okE;
  const [ga, ge, counter, rates] = await Promise.all([
    okA ? duoLanes(ally, mode) : null,
    okE ? duoLanes(enemy, mode) : null,
    // 1 đấu 1 cùng đường (mặc định same_lane_filter=true)
    both ? getAnalytics("/hero-counter-stats", mode) : null,
    getHeroRates(mode),
  ]);
  const winOf = (id: number) => rates.get(id)?.win ?? 0.5;

  // Độ hợp: thắng thật của cặp (gộp 3 đường) so với kỳ vọng cộng log-odds của hai tướng
  const synergyOf = (g: NonNullable<typeof ga>, a: number, b: number) => {
    const all = LANE_IDS.map((l) => g(a, b, l));
    const m = all.reduce((s, x) => s + x.matches, 0);
    const w = all.reduce((s, x) => s + x.wins, 0);
    if (!m) return 0;
    const expect = sigmoid(logit(winOf(a)) + logit(winOf(b)));
    return (w / m - expect) * 100;
  };

  const plain = (g: NonNullable<typeof ga>, team: number[]) =>
    bestPlan(team, (a, b, l) => {
      const c = g(a, b, l);
      return shrink(c.wins, c.matches);
    });

  const enemyPlan = ge ? plain(ge, enemy) : null;

  // ----- Cặp đấu cặp -----
  // Đã gặp nhau thật, gộp 3 đường: chỉ hỏi các cặp địch đã chia ở trên, mỗi cặp một câu (hỏi 6 × 6 tướng một lần thì nguồn mất 14 giây).
  // Hỏi từ phía cặp địch vì nguồn trả lời nhanh hơn, rồi đổi dấu về phía đội bạn
  const directBy = new Map<string, Direct>();
  await Promise.all(
    (both ? (enemyPlan ?? []) : []).map(async (e) => {
      const pair = [e.a, e.b].sort((x, y) => x - y).join(",");
      const data = await getAnalytics(
        `/lane-matchup-stats?hero_ids=${pair}&enemy_hero_ids=${ally.join(",")}&group_by=enemy_hero_ids&stats=net_worth,kills,deaths,player_damage&min_matches=1`,
        mode,
      );
      for (const r of rows(data)) {
        const h = Array.isArray(r.enemy_hero_ids) ? (r.enemy_hero_ids as number[]) : [];
        if (h.length !== 2) continue;
        directBy.set(`${key(h[0], h[1])}|${key(e.a, e.b)}`, {
          matches: n(r.matches_played),
          wins: n(r.matches_played) - n(r.wins),
          sample: n(r.sample_matches),
          souls: -n(stat(r, "net_worth").diff ?? r.net_worth_diff),
          kills: -n(stat(r, "kills").diff),
          deaths: -n(stat(r, "deaths").diff),
          damage: -n(stat(r, "player_damage").diff),
        });
      }
    }),
  );
  const oneVsOne = new Map<string, { m: number; w: number }>();
  for (const r of rows(counter)) oneVsOne.set(`${n(r.hero_id)}>${n(r.enemy_hero_id)}`, { m: n(r.matches_played), w: n(r.wins) });

  const head = (a: number, b: number, lane: number, ea: number, eb: number): Head | null => {
    if (!ga || !ge) return null;
    const A = ga(a, b, lane);
    const E = ge(ea, eb, lane);
    // Bradley–Terry: log-odds cặp bạn − log-odds cặp địch (mỗi cặp so với mọi đối thủ ở đường này)
    let x = logit(shrink(A.wins, A.matches)) - logit(shrink(E.wins, E.matches));
    // Điều chỉnh khắc chế 1 đấu 1 cùng đường: thắng thật so với kỳ vọng từ sức chung của hai tướng
    let adj = 0;
    for (const h of [a, b])
      for (const e of [ea, eb]) {
        const c = oneVsOne.get(`${h}>${e}`);
        const base = logit(winOf(h)) - logit(winOf(e));
        adj += c ? logit(shrink(c.w, c.m, sigmoid(base))) - base : 0;
      }
    x += adj / 4;
    const prior = sigmoid(x);
    const d = directBy.get(`${key(a, b)}|${key(ea, eb)}`) ?? null;
    const m = d?.matches ?? 0;
    const win = (prior * HEAD_PRIOR + (d?.wins ?? 0)) / (HEAD_PRIOR + m);
    // Sai số: ước lượng gián tiếp (theo số trận của hai cặp) gộp với số trận gặp nhau thật
    const vPrior = prior * (1 - prior) * (1 / Math.max(1, A.matches) + 1 / Math.max(1, E.matches) + 1 / HEAD_PRIOR);
    const vDirect = m ? (win * (1 - win)) / m : Infinity;
    const pm = 1.96 * Math.sqrt(1 / (1 / vPrior + 1 / vDirect));
    // Souls phút 15: chênh của cặp bạn − chênh của cặp địch (mỗi bên so với mọi đối thủ), gộp số trận gặp nhau thật
    const sPrior = A.souls - E.souls;
    const ds = d?.sample ?? 0;
    const souls = (sPrior * HEAD_PRIOR + (d?.souls ?? 0) * ds) / (HEAD_PRIOR + ds);
    const lr = laneResult(souls, Math.sqrt((A.sd * A.sd + E.sd * E.sd) / 2));
    return { enemy: [ea, eb], win, pm, souls, laneWin: lr.win, laneDraw: lr.draw, laneLoss: lr.loss, direct: d && d.matches ? d : null };
  };

  const enemyAt = (lane: number) => enemyPlan?.find((p) => p.lane === lane);
  const allyPlan = ga
    ? enemyPlan
      ? bestPlan(ally, (a, b, l) => {
          const e = enemyAt(l);
          return e ? head(a, b, l, e.a, e.b)!.win : shrink(ga(a, b, l).wins, ga(a, b, l).matches);
        })
      : plain(ga, ally)
    : null;

  const strip = (c: Cell): DuoLane => ({ lane: c.lane, matches: c.matches, wins: c.wins, pm: c.pm, sample: c.sample, souls: c.souls, laneWin: c.laneWin });
  const sortLanes = (p: LanePair[]) => p.sort((x, y) => LANE_IDS.indexOf(x.lane) - LANE_IDS.indexOf(y.lane));
  return {
    ally:
      ga && allyPlan
        ? sortLanes(
            allyPlan.map(({ a, b, lane }) => {
              const e = enemyAt(lane);
              return { a, b, lane, byLane: LANE_IDS.map((l) => strip(ga(a, b, l))), synergy: synergyOf(ga, a, b), head: e ? head(a, b, lane, e.a, e.b) : null };
            }),
          )
        : null,
    enemy:
      ge && enemyPlan
        ? sortLanes(enemyPlan.map(({ a, b, lane }) => ({ a, b, lane, byLane: LANE_IDS.map((l) => strip(ge(a, b, l))), synergy: synergyOf(ge, a, b), head: null })))
        : null,
  };
}
