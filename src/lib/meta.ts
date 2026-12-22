import { cache } from "react";
import { getAnalytics, getHeroes } from "./deadlock";
import type { StatsMode } from "./statsMode";
import { heroPath } from "./slug";
import { memo } from "./memo";
import { LANE_ALL } from "./tables";

import { duoLaneTierOf, duoTierOf, laneTierOf, tierOf, type Tier } from "./tiers";
export { laneTierOf, tierOf, type Tier } from "./tiers";

export type LaneStats = {
  /** Souls của riêng tướng ở phút 15 (đã tách khỏi đồng đội cùng đường) */
  souls: number;
  /** Sát thương lên tướng địch tới phút 15 */
  damage: number;
  /** Hạ gục / bị hạ / last hit / chặn lính tới phút 15 (của riêng tướng, tách từ số liệu cặp; null khi chưa có) */
  kills: number | null;
  deaths: number | null;
  lastHits: number | null;
  denies: number | null;
  /** Tỉ lệ kết quả đi đường (0-1): thắng / hoà / thua */
  win: number;
  draw: number;
  loss: number;
  /** Số trận có số liệu phút 15 */
  games: number;
};

export type MetaHero = {
  id: number;
  name: string;
  href: string;
  card: string | null;
  icon: string | null;
  tier: Tier;
  matches: number;
  /** Tỉ lệ thắng 0-1 */
  win: number;
  /** Tỉ lệ được chọn 0-1 (trên số trận) */
  pick: number;
  /** Tỉ lệ bị cấm 0-1 (trên số trận có dữ liệu cấm tướng); null nếu chưa có */
  ban: number | null;
  // Trung bình mỗi trận
  kills: number;
  deaths: number;
  assists: number;
  playerDamage: number;
  damageTaken: number;
  towerDamage: number;
  netWorth: number;
  lastHits: number;
  denies: number;
  /** Tỉ lệ bắn trúng 0-1 (null khi chưa có số liệu) */
  accuracy: number | null;
  /** Máu tối đa cuối trận (trung bình) */
  maxHealth: number;
  /** Tỉ lệ thắng đường phút 15, bỏ hoà (null khi chưa có số liệu đường) */
  laneWin: number | null;
  /** Theo phút (chia thời lượng trận trung bình của tướng; null khi chưa có số liệu game-stats) */
  duration: number | null;
  dpm: number | null;
  takenPm: number | null;
  healPm: number | null;
  objPm: number | null;
  spm: number | null;
  /** Tỉ lệ chí mạng 0-1, cấp cuối trận */
  crit: number | null;
  level: number | null;
  lane: LaneStats | null;
};

type Raw = Record<string, unknown>;
const n = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const rows = (v: unknown) => (Array.isArray(v) ? (v as Raw[]) : []);

/** Tỉ lệ thắng đường, bỏ trận hoà (giống biểu đồ "Đầu game hay cuối game") */
const laneWinOf = (l: LaneStats) => l.win / Math.max(1e-9, l.win + l.loss);

/** Tier của mọi tướng đang mở, theo tỉ lệ thắng từ mốc số liệu (bản 26-11) */
export const getHeroTiers = cache(async (mode: StatsMode = "all"): Promise<Map<number, Tier>> => {
  const [heroes, stats] = await Promise.all([getHeroes(), getAnalytics("/hero-stats", mode)]);
  const active = new Set(heroes.map((h) => h.id));
  const out = new Map<number, Tier>();
  for (const r of rows(stats)) {
    if (active.has(n(r.hero_id)) && n(r.matches) > 0) out.set(n(r.hero_id), tierOf(n(r.wins) / n(r.matches)));
  }
  return out;
});

export type HeroRates = {
  tier: Tier;
  /** Tier đi đường theo tỉ lệ thắng đường (null khi chưa có số liệu đường) */
  laneTier: Tier | null;
  /** Tỉ lệ thắng đường 0-1, bỏ hoà */
  laneWin: number | null;
  /** Tỉ lệ thắng / được chọn / bị cấm (0-1) */
  win: number;
  pick: number;
  /** Số lượt chơi tướng này (người-trận) */
  matches: number;
  ban: number | null;
  /** Hạng theo tỉ lệ thắng (1 = cao nhất) trên tổng số tướng */
  rank: number;
  total: number;
};

/** Tỉ lệ thắng / chọn / cấm từng tướng (màn chọn tướng) */
// Giữ 1 phút trong bộ nhớ (memo.ts): dựng nhiều trang tướng liền nhau không phải tính lại
export const getHeroRates = cache(memo(async (mode: StatsMode = "all"): Promise<Map<number, HeroRates>> => {
  const [heroes, stats, bans, tiers, lane] = await Promise.all([
    getHeroes(),
    getAnalytics("/hero-stats", mode),
    getAnalytics("/hero-ban-stats", mode),
    getHeroTiers(mode),
    getLaneStats(mode).catch(() => new Map<number, LaneStats>()),
  ]);
  const active = new Set(heroes.map((h) => h.id));
  const list = rows(stats).filter((r) => active.has(n(r.hero_id)) && n(r.matches) > 0);
  const banBy = new Map(rows(bans).filter((r) => n(r.matches) > 0).map((r) => [n(r.hero_id), n(r.bans) / n(r.matches)]));
  // Mỗi trận 12 người → tổng lượt chọn / 12 = số trận
  const totalMatches = list.reduce((s, r) => s + n(r.matches), 0) / 12;
  const sorted = list.map((r) => ({ id: n(r.hero_id), m: n(r.matches), win: n(r.wins) / n(r.matches) })).sort((a, b) => b.win - a.win);
  const out = new Map<number, HeroRates>();
  sorted.forEach((h, i) => {
    const l = lane.get(h.id);
    const laneWin = l && l.win + l.loss > 0 ? laneWinOf(l) : null;
    out.set(h.id, {
      tier: tiers.get(h.id) ?? "B",
      laneTier: laneWin == null ? null : laneTierOf(laneWin),
      laneWin,
      win: h.win,
      pick: totalMatches ? h.m / totalMatches : 0,
      matches: h.m,
      ban: banBy.get(h.id) ?? null,
      rank: i + 1,
      total: sorted.length,
    });
  });
  return out;
}, 60_000, (r) => r.size > 0));

/** Hàm phân phối chuẩn (xấp xỉ erf của Abramowitz–Stegun) */
export function normCdf(x: number) {
  const t = 1 / (1 + 0.3275911 * (Math.abs(x) / Math.SQRT2));
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(x * x) / 2);
  return x >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

/** Chênh souls cả cặp ở phút 15 trong khoảng ±mức này = hoà đường */
export const LANE_DRAW_SOULS = 2000;

/**
 * deadlock-api chỉ cho số liệu đi đường theo cặp (2 người chung đường). Tách phần của từng tướng bằng
 * bình phương tối thiểu có trọng số: giá trị cặp ≈ phần tướng A + phần tướng B (lặp Gauss–Seidel).
 */
function splitDuo(list: { a: number; b: number; v: number; w: number }[]) {
  const h = new Map<number, number>();
  const mean =
    list.reduce((s, r) => s + r.v * r.w, 0) /
    Math.max(
      1,
      list.reduce((s, r) => s + r.w, 0),
    );
  for (const r of list) {
    h.set(r.a, mean / 2);
    h.set(r.b, mean / 2);
  }
  const by = new Map<number, typeof list>();
  for (const r of list) for (const id of [r.a, r.b]) by.set(id, [...(by.get(id) ?? []), r]);
  for (let it = 0; it < 60; it++)
    for (const [id, rs] of by) {
      let num = 0;
      let den = 0;
      for (const r of rs) {
        const other = r.a === id ? r.b : r.a;
        num += (r.v - h.get(other)!) * r.w;
        den += r.w;
      }
      if (den) h.set(id, num / den);
    }
  return h;
}

type DuoRow = {
  a: number;
  b: number;
  w: number;
  value: number;
  diff: number;
  std: number;
};
function duoRows(data: unknown, stat: string): DuoRow[] {
  return rows(data)
    .map((r) => {
      const ids = Array.isArray(r.hero_ids) ? (r.hero_ids as number[]) : [];
      const s = (r.stats as Record<string, Raw> | undefined)?.[stat];
      return {
        a: ids[0],
        b: ids[1],
        w: n(r.sample_matches),
        value: n(s?.value),
        diff: n(s?.diff),
        std: n(s?.diff_std),
      };
    })
    .filter((r) => r.a && r.b && r.w > 0 && r.a !== r.b);
}

/** Số liệu đi đường (phút 15) theo tướng; cache trong một lượt render (trang Meta và màn chọn tướng dùng chung) */
const getLaneStats = cache(async (mode: StatsMode): Promise<Map<number, LaneStats>> => {
  const all = await getAnalytics(LANE_ALL, mode);
  const sRows = duoRows(all, "net_worth");
  const dRows = duoRows(all, "player_damage");
  const out = new Map<number, LaneStats>();
  if (!sRows.length) return out;
  const soulsBy = splitDuo(sRows.map((r) => ({ a: r.a, b: r.b, v: r.value, w: r.w })));
  const dmgBy = dRows.length ? splitDuo(dRows.map((r) => ({ a: r.a, b: r.b, v: r.value, w: r.w }))) : new Map<number, number>();
  const split15 = (stat: string) => {
    const rs = duoRows(all, stat);
    return rs.length ? splitDuo(rs.map((r) => ({ a: r.a, b: r.b, v: r.value, w: r.w }))) : new Map<number, number>();
  };
  const killsBy = split15("kills");
  const deathsBy = split15("deaths");
  const lhBy = split15("creep_kills");
  const denyBy = split15("denies");
  // Kết quả đường: coi chênh souls của mỗi cặp ~ phân phối chuẩn (trung bình, độ lệch chuẩn từ API)
  const acc = new Map<number, { win: number; draw: number; loss: number; w: number }>();
  for (const r of sRows) {
    const sd = Math.max(1, r.std);
    const loss = normCdf((-LANE_DRAW_SOULS - r.diff) / sd);
    const win = 1 - normCdf((LANE_DRAW_SOULS - r.diff) / sd);
    for (const id of [r.a, r.b]) {
      const x = acc.get(id) ?? { win: 0, draw: 0, loss: 0, w: 0 };
      x.win += win * r.w;
      x.loss += loss * r.w;
      x.draw += (1 - win - loss) * r.w;
      x.w += r.w;
      acc.set(id, x);
    }
  }
  for (const [id, x] of acc)
    out.set(id, {
      souls: soulsBy.get(id) ?? 0,
      damage: dmgBy.get(id) ?? 0,
      kills: killsBy.get(id) ?? null,
      deaths: deathsBy.get(id) ?? null,
      lastHits: lhBy.get(id) ?? null,
      denies: denyBy.get(id) ?? null,
      win: x.win / x.w,
      draw: x.draw / x.w,
      loss: x.loss / x.w,
      games: Math.round(x.w),
    });
  return out;
});

/** Toàn bộ số liệu trang Meta */
async function computeMeta(mode: StatsMode = "all"): Promise<MetaHero[] | null> {
  const [heroes, stats, bans, tiers, lane, game] = await Promise.all([
    getHeroes(),
    getAnalytics("/hero-stats", mode),
    getAnalytics("/hero-ban-stats", mode),
    getHeroTiers(mode),
    getLaneStats(mode).catch(() => new Map<number, LaneStats>()),
    // Trung bình mỗi người chơi theo tướng, kèm thời lượng trận → tính chỉ số mỗi phút
    getAnalytics("/game-stats?bucket=hero", mode),
  ]);
  const list = rows(stats);
  if (!heroes.length || !list.length) return null;
  const gameBy: Map<number, Raw> = new Map(
    rows(game).map((r) => [(r.hero_ids as number[])[0], Object.fromEntries(Object.entries(r.stats as Record<string, Raw>).map(([k, s]) => [`avg_${k}`, s.value]))]),
  );
  const byId = new Map(list.map((r) => [n(r.hero_id), r]));
  const banBy = new Map(rows(bans).filter((r) => n(r.matches) > 0).map((r) => [n(r.hero_id), n(r.bans) / n(r.matches)]));
  // Mỗi trận 12 người → tổng lượt chọn / 12 = số trận
  const totalMatches = heroes.reduce((s, h) => s + n(byId.get(h.id)?.matches), 0) / 12;
  return heroes
    .filter((h) => n(byId.get(h.id)?.matches) > 0)
    .map((h) => {
      const r = byId.get(h.id)!;
      const m = n(r.matches);
      const per = (k: string) => n(r[k]) / m;
      const g = gameBy.get(h.id);
      const mins = g && n(g.avg_duration_s) > 0 ? n(g.avg_duration_s) / 60 : null;
      const pm = (k: string) => (g && mins ? n(g[k]) / mins : null);
      return {
        id: h.id,
        name: h.name,
        href: heroPath(h.name),
        card: h.card,
        icon: h.icon,
        tier: tiers.get(h.id) ?? "B",
        matches: m,
        win: n(r.wins) / m,
        pick: totalMatches ? m / totalMatches : 0,
        ban: banBy.get(h.id) ?? null,
        kills: per("total_kills"),
        deaths: per("total_deaths"),
        assists: per("total_assists"),
        playerDamage: per("total_player_damage"),
        damageTaken: per("total_player_damage_taken"),
        towerDamage: per("total_boss_damage"),
        netWorth: per("total_net_worth"),
        lastHits: per("total_last_hits"),
        denies: per("total_denies"),
        accuracy:
          g && n(g.avg_accuracy) > 0
            ? n(g.avg_accuracy)
            : n(r.total_shots_hit) + n(r.total_shots_missed) > 0
              ? n(r.total_shots_hit) / (n(r.total_shots_hit) + n(r.total_shots_missed))
              : null,
        duration: g ? n(g.avg_duration_s) || null : null,
        dpm: pm("avg_player_damage"),
        takenPm: pm("avg_player_damage_taken"),
        healPm: pm("avg_player_healing"),
        objPm: pm("avg_boss_damage"),
        spm: pm("avg_net_worth"),
        crit: g ? n(g.avg_crit_rate) : null,
        level: g ? n(g.avg_ending_level) || null : null,
        maxHealth: per("total_max_health"),
        laneWin: (() => {
          const l = lane.get(h.id);
          return l && l.win + l.loss > 0 ? laneWinOf(l) : null;
        })(),
        lane: lane.get(h.id) ?? null,
      };
    });
}

// ---------------- Cặp đi đường: đi đường so với cả trận ----------------

export type DuoKind = "snowball" | "scales" | "bully" | "struggles" | "even";

export type Duo = {
  a: number;
  b: number;
  matches: number;
  /** Tỉ lệ thắng cả trận 0-1 */
  win: number;
  /** Souls cả cặp hơn cặp địch ở phút 15 */
  souls: number;
  /** Thắng hơn mức kỳ vọng từ lợi thế đường (điểm %) */
  extra: number;
  kind: DuoKind;
  /** Tỉ lệ thắng đường phút 15 (bỏ hoà, hơn / kém từ LANE_DRAW_SOULS souls) */
  laneWin: number;
  /** Tier theo tỉ lệ thắng cả trận / theo thắng đường (cùng mốc với tier tướng) */
  tier: Tier;
  laneTier: Tier;
  /** Souls và sát thương lên tướng của cả cặp ở phút 15 (tổng hai người) */
  soulsValue: number;
  damage: number;
  /** Sát thương lên tướng của cả cặp hơn cặp địch tới phút 15 */
  damageDiff: number;
};

import { DUO_EXTRA, DUO_MIN_MATCHES, DUO_SOULS } from "./duoConst";
export { DUO_EXTRA, DUO_MIN_MATCHES, DUO_SOULS } from "./duoConst";

export function duoKind(souls: number, extra: number): DuoKind {
  if (extra >= DUO_EXTRA) return souls >= DUO_SOULS ? "snowball" : "scales";
  if (extra <= -DUO_EXTRA) {
    if (souls >= DUO_SOULS) return "bully";
    if (souls <= -DUO_SOULS) return "struggles";
  }
  return "even";
}

/**
 * Mỗi cặp: chênh souls với cặp địch ở phút 15 và tỉ lệ thắng cả trận. "Thắng hơn kỳ vọng" = tỉ lệ thắng
 * trừ đi tỉ lệ thắng mà lợi thế souls đó thường mang lại (hồi quy tuyến tính trên mọi cặp, trọng số số trận).
 */
async function computeDuos(mode: StatsMode = "all"): Promise<Duo[]> {
  const [heroes, data] = await Promise.all([
    getHeroes(),
    // Cùng truy vấn với số liệu đi đường của tướng → dùng chung cache
    getAnalytics(LANE_ALL, mode),
  ]);
  const dmg = duoRows(data, "player_damage");
  const dmgBy = new Map(dmg.map((r) => [`${Math.min(r.a, r.b)}-${Math.max(r.a, r.b)}`, r]));
  const active = new Set(heroes.map((h) => h.id));
  const list = rows(data)
    .map((r) => {
      const ids = Array.isArray(r.hero_ids) ? (r.hero_ids as number[]) : [];
      return {
        a: ids[0],
        b: ids[1],
        m: n(r.matches_played),
        w: n(r.wins),
        d: n(r.net_worth_diff),
        sd: n(((r.stats as Raw | undefined)?.net_worth as Raw | undefined)?.diff_std),
        sv: n(((r.stats as Raw | undefined)?.net_worth as Raw | undefined)?.value),
      };
    })
    .filter((r) => active.has(r.a) && active.has(r.b) && r.a !== r.b && r.m > 0);
  if (!list.length) return [];
  let W = 0,
    Sx = 0,
    Sy = 0,
    Sxx = 0,
    Sxy = 0;
  for (const r of list) {
    const y = r.w / r.m;
    W += r.m;
    Sx += r.m * r.d;
    Sy += r.m * y;
    Sxx += r.m * r.d * r.d;
    Sxy += r.m * r.d * y;
  }
  const den = W * Sxx - Sx * Sx;
  const slope = den ? (W * Sxy - Sx * Sy) / den : 0;
  const base = (Sy - slope * Sx) / W;
  return list
    .filter((r) => r.m >= DUO_MIN_MATCHES)
    .map((r) => {
      const win = r.w / r.m;
      const extra = (win - (base + slope * r.d)) * 100;
      // Chênh souls ~ phân phối chuẩn → thắng / thua đường, bỏ hoà
      const sd = Math.max(1, r.sd);
      const lw = 1 - normCdf((LANE_DRAW_SOULS - r.d) / sd);
      const ll = normCdf((-LANE_DRAW_SOULS - r.d) / sd);
      const laneWin = lw + ll > 0 ? lw / (lw + ll) : 0.5;
      return {
        laneWin,
        tier: duoTierOf(win),
        laneTier: duoLaneTierOf(laneWin),
        a: r.a,
        b: r.b,
        matches: r.m,
        win,
        souls: r.d,
        extra,
        kind: duoKind(r.d, extra),
        soulsValue: r.sv,
        damage: dmgBy.get(`${Math.min(r.a, r.b)}-${Math.max(r.a, r.b)}`)?.value ?? 0,
        damageDiff: dmgBy.get(`${Math.min(r.a, r.b)}-${Math.max(r.a, r.b)}`)?.diff ?? 0,
      };
    });
}

/** Toàn bộ số liệu trang Meta, giữ 1 phút trong bộ nhớ */
export const getMeta = memo(computeMeta, 60_000, (r) => !!r?.length);
/** Các phần của getMeta mà trang tĩnh cần có đủ (requireData ở staticBuild.ts) */
export const metaParts = (heroes: MetaHero[] | null) => ({
  "số liệu tướng": heroes?.length,
  "tỉ lệ cấm": heroes?.some((h) => h.ban != null),
  "số liệu đi đường": heroes?.some((h) => h.lane),
  "chỉ số mỗi phút": heroes?.some((h) => h.duration),
});
/** Các cặp đi đường, giữ 1 phút trong bộ nhớ */
export const getDuos = memo(computeDuos, 60_000, (r) => r.length > 0);
