import type { StatsMode } from "./statsMode";
import { getAnalytics, getHeroes } from "./deadlock";
import { tierOf, type Tier } from "./meta";

/** Một đội hình 6 tướng trong bảng tier */
export type CompRow = { ids: number[]; matches: number; wins: number; /** tỉ lệ thắng đã kéo về 50% theo số trận, dùng để xếp tier */ score: number; tier: Tier };

/** Đội hình ít trận dễ lệch: kéo tỉ lệ thắng về 50% như thêm PRIOR trận hoà, rồi mới xếp tier */
const PRIOR = 100;
/** Không lọc tướng: chỉ lấy đội hình từ MIN_ALL trận (phản hồi ~1MB); có lọc tướng: từ MIN_FILTERED trận */
const MIN_ALL = 50;
const MIN_FILTERED = 20;
/** Mỗi tier gửi về tối đa chừng này đội hình (nhiều trận nhất trong tier) */
const PER_TIER = 40;
const TIERS: Tier[] = ["S+", "S", "A", "B", "C", "D"];

/**
 * Tier đội hình đủ 6 tướng (hero-comb-stats, comb_size=6), có thể lọc đội hình phải có các tướng `include`.
 * Tier theo cùng mốc với tier tướng (S+ ≥ 54% …) trên tỉ lệ thắng đã kéo về 50%; mỗi tier trả các đội hình nhiều trận nhất.
 * null khi API lỗi.
 */
export async function getCompTiers(include: number[], mode: StatsMode = "all"): Promise<{ tiers: { tier: Tier; count: number; rows: CompRow[] }[]; total: number; min: number } | null> {
  const min = include.length ? MIN_FILTERED : MIN_ALL;
  const q = new URLSearchParams({ comb_size: "6", min_matches: String(min) });
  if (include.length) q.set("include_hero_ids", include.join(","));
  const [heroes, data] = await Promise.all([getHeroes(), getAnalytics(`/hero-comb-stats?${q.toString().replace(/%2C/g, ",")}`, mode)]);
  if (!Array.isArray(data)) return null;
  const active = new Set(heroes.map((h) => h.id));
  const all = (data as Record<string, unknown>[])
    .map((r) => {
      const ids = Array.isArray(r.hero_ids) ? [...(r.hero_ids as number[])].sort((a, b) => a - b) : [];
      const matches = Number(r.matches) || 0;
      const wins = Number(r.wins) || 0;
      const score = (wins + PRIOR / 2) / (matches + PRIOR);
      return { ids, matches, wins, score, tier: tierOf(score) };
    })
    .filter((r) => r.ids.length === 6 && r.ids.every((id) => active.has(id)) && r.matches > 0)
    // Trong mỗi tier: đội hình nhiều trận nhất trước (hay gặp nhất, số liệu chắc nhất)
    .sort((a, b) => b.matches - a.matches || b.score - a.score);
  const tiers = TIERS.map((tier) => {
    const inTier = all.filter((r) => r.tier === tier);
    return { tier, count: inTier.length, rows: inTier.slice(0, PER_TIER) };
  });
  return { tiers, total: all.length, min };
}
