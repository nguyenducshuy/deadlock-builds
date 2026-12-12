import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";
import { getHeroRates } from "./meta";

/** Một đội hình 6 tướng */
export type CompRow = {
  ids: number[];
  matches: number;
  wins: number;
  /** Hợp cặp TB: trung bình 15 cặp trong đội của (tỉ lệ thắng khi chung đội − trung bình tỉ lệ thắng riêng hai tướng), điểm %; null khi thiếu số liệu cặp */
  syn: number | null;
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
  const [heroes, data, synergy, rates] = await Promise.all([
    getHeroes(),
    getAnalytics(`/hero-comb-stats?${q.toString().replace(/%2C/g, ",")}`, mode),
    // Chung đội, không cần chung đường (cùng truy vấn với tab Đội hình)
    getAnalytics("/hero-synergy-stats?same_lane_filter=false", mode),
    getHeroRates(mode),
  ]);
  if (!Array.isArray(data)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const win = (id: number) => rates.get(id)?.win ?? 0.5;
  const pair = new Map<string, number>();
  for (const r of Array.isArray(synergy) ? (synergy as Record<string, unknown>[]) : []) {
    const a = Number(r.hero_id1);
    const b = Number(r.hero_id2);
    const m = Number(r.matches_played) || 0;
    if (!m) continue;
    pair.set(`${Math.min(a, b)}-${Math.max(a, b)}`, (Number(r.wins) || 0) / m - (win(a) + win(b)) / 2);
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
  const rows = (data as Record<string, unknown>[])
    .map((r) => {
      const ids = Array.isArray(r.hero_ids) ? [...(r.hero_ids as number[])].sort((a, b) => a - b) : [];
      return { ids, matches: Number(r.matches) || 0, wins: Number(r.wins) || 0, syn: synOf(ids) };
    })
    .filter((r) => r.ids.length === 6 && r.ids.every((id) => active.has(id)) && r.matches > 0)
    .sort((a, b) => b.matches - a.matches);
  return { rows, min: MIN_MATCHES };
}
