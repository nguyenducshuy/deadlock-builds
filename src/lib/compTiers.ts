import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";

/** Một đội hình 6 tướng */
export type CompRow = { ids: number[]; matches: number; wins: number };

/** Chỉ lấy đội hình từ 100 trận (ít hơn thì tỉ lệ thắng quá dao động) */
const MIN_MATCHES = 100;

/**
 * Mọi đội hình đủ 6 tướng từ MIN_MATCHES trận (hero-comb-stats, comb_size=6), có thể lọc đội hình phải có các tướng
 * `include`. Bảng ở trình duyệt tự sắp xếp. null khi API lỗi.
 */
export async function getCompTiers(include: number[], mode: StatsMode = "all"): Promise<{ rows: CompRow[]; min: number } | null> {
  const q = new URLSearchParams({ comb_size: "6", min_matches: String(MIN_MATCHES) });
  if (include.length) q.set("include_hero_ids", include.join(","));
  const [heroes, data] = await Promise.all([getHeroes(), getAnalytics(`/hero-comb-stats?${q.toString().replace(/%2C/g, ",")}`, mode)]);
  if (!Array.isArray(data)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const rows = (data as Record<string, unknown>[])
    .map((r) => ({
      ids: Array.isArray(r.hero_ids) ? [...(r.hero_ids as number[])].sort((a, b) => a - b) : [],
      matches: Number(r.matches) || 0,
      wins: Number(r.wins) || 0,
    }))
    .filter((r) => r.ids.length === 6 && r.ids.every((id) => active.has(id)) && r.matches > 0)
    .sort((a, b) => b.matches - a.matches);
  return { rows, min: MIN_MATCHES };
}
