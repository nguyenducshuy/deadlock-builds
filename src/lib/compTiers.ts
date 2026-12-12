import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";
import { getDuos, getHeroRates } from "./meta";

/** Một đội hình 6 tướng */
export type CompRow = {
  ids: number[];
  matches: number;
  wins: number;
  /** Hợp cặp TB: trung bình 15 cặp trong đội của (tỉ lệ thắng khi chung đội − trung bình tỉ lệ thắng riêng hai tướng), điểm %; null khi thiếu số liệu cặp */
  syn: number | null;
  /** Thắng cặp TB: trung bình tỉ lệ thắng của 15 cặp tướng trong đội khi chung đội (0-1); syn = pairWin − Winrate TB của 6 tướng */
  pairWin: number | null;
  /** Đi đường: trung bình tỉ lệ thắng đường phút 15 (bỏ hoà) của các cặp trong đội khi đi chung đường; null khi không cặp nào có số liệu */
  lane: number | null;
  /** Số cặp (trên 15) có số liệu đi chung đường */
  lanePairs: number;
};

/** Chỉ lấy đội hình từ 100 trận (ít hơn thì tỉ lệ thắng quá dao động) */
const MIN_MATCHES = 100;

/**
 * Mọi đội hình đủ 6 tướng từ MIN_MATCHES trận (hero-comb-stats, comb_size=6), kèm độ hợp cặp trung bình.
 * Có thể lọc đội hình phải có các tướng `include`. Bảng ở trình duyệt tự lọc / sắp xếp. null khi API lỗi.
 */
export async function getCompTiers(include: number[], mode: StatsMode = "all"): Promise<{ rows: CompRow[]; min: number } | null> {
  const q = new URLSearchParams({ comb_size: "6", min_matches: String(MIN_MATCHES) });
  if (include.length) q.set("include_hero_ids", include.join(","));
  const [heroes, data, synergy, rates, duos] = await Promise.all([
    getHeroes(),
    getAnalytics(`/hero-comb-stats?${q.toString().replace(/%2C/g, ",")}`, mode),
    // Chung đội, không cần chung đường (cùng truy vấn với tab Đội hình)
    getAnalytics("/hero-synergy-stats?same_lane_filter=false", mode),
    getHeroRates(mode),
    // Cặp đi chung đường (từ 1.000 trận), có tỉ lệ thắng đường phút 15
    getDuos(mode).catch(() => []),
  ]);
  const laneOf = new Map(duos.map((d) => [`${Math.min(d.a, d.b)}-${Math.max(d.a, d.b)}`, d.laneWin]));
  const laneAvg = (ids: number[]) => {
    const v: number[] = [];
    for (let i = 0; i < ids.length; i++)
      for (let j = i + 1; j < ids.length; j++) {
        const l = laneOf.get(`${ids[i]}-${ids[j]}`);
        if (l != null) v.push(l);
      }
    return { lane: v.length ? v.reduce((s2, x) => s2 + x, 0) / v.length : null, lanePairs: v.length };
  };
  if (!Array.isArray(data)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const win = (id: number) => rates.get(id)?.win ?? 0.5;
  const pair = new Map<string, number>();
  const pairRate = new Map<string, number>();
  for (const r of Array.isArray(synergy) ? (synergy as Record<string, unknown>[]) : []) {
    const a = Number(r.hero_id1);
    const b = Number(r.hero_id2);
    const m = Number(r.matches_played) || 0;
    if (!m) continue;
    pair.set(`${Math.min(a, b)}-${Math.max(a, b)}`, (Number(r.wins) || 0) / m - (win(a) + win(b)) / 2);
    pairRate.set(`${Math.min(a, b)}-${Math.max(a, b)}`, (Number(r.wins) || 0) / m);
  }
  const synOf = (ids: number[]) => {
    const v: number[] = [];
    for (let i = 0; i < ids.length; i++)
      for (let j = i + 1; j < ids.length; j++) {
        const d = pair.get(`${ids[i]}-${ids[j]}`);
        if (d != null) v.push(d);
      }
    return v.length ? (v.reduce((s, x) => s + x, 0) / v.length) * 100 : null;
  };
  const pairWinOf = (ids: number[]) => {
    const v: number[] = [];
    for (let i = 0; i < ids.length; i++)
      for (let j = i + 1; j < ids.length; j++) {
        const w = pairRate.get(`${ids[i]}-${ids[j]}`);
        if (w != null) v.push(w);
      }
    return v.length ? v.reduce((s, x) => s + x, 0) / v.length : null;
  };
  const rows = (data as Record<string, unknown>[])
    .map((r) => {
      const ids = Array.isArray(r.hero_ids) ? [...(r.hero_ids as number[])].sort((a, b) => a - b) : [];
      return { ids, matches: Number(r.matches) || 0, wins: Number(r.wins) || 0, syn: synOf(ids), pairWin: pairWinOf(ids), ...laneAvg(ids) };
    })
    .filter((r) => r.ids.length === 6 && r.ids.every((id) => active.has(id)) && r.matches > 0)
    .sort((a, b) => b.matches - a.matches);
  return { rows, min: MIN_MATCHES };
}
