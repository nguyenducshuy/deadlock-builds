import { unstable_cache } from "next/cache";
import { getAnalytics, getHeroes, getShopItems } from "./deadlock";
import { heroPath, itemPath, itemSlug } from "./slug";
import type { StatsMode } from "./statsMode";

export { itemPath };

export async function findItem(slug: string) {
  return (await getShopItems()).find((i) => itemSlug(i.name) === slug) ?? null;
}

/** Số trận có mua / thắng của mỗi trang bị theo từng tướng: { itemId: [[heroId, trận, thắng], …] } */
type Raw = Record<string, unknown>;
const loadByHero = unstable_cache(
  // Tham số mode là một phần khoá cache (mỗi chế độ trận một bản)
  async (mode: StatsMode): Promise<Record<number, [number, number, number][]>> => {
    // Kết quả gốc ~1,7MB (quá giới hạn cache 2MB khi cộng thêm) → chỉ cache bản đã rút gọn
    const raw = await getAnalytics("/item-stats?bucket=hero", mode);
    // Lỗi thì ném ra: unstable_cache không giữ lỗi, còn trả {} thì trang trang bị mất bảng tướng suốt 6 giờ
    if (!Array.isArray(raw)) throw new Error("item-stats?bucket=hero lỗi");
    const out: Record<number, [number, number, number][]> = {};
    for (const r of raw as Raw[]) {
      const id = Number(r.item_id);
      const hero = Number(r.bucket);
      const m = Number(r.matches) || 0;
      if (!id || !hero || !m) continue;
      (out[id] ??= []).push([hero, m, Number(r.wins) || 0]);
    }
    return out;
  },
  // v2: số liệu chỉ tính trận rank · v3: mốc từ bản 26-11 · v4: mốc bản 31-10, cả rank lẫn đánh thường · v5: mốc bản 26-11, cả rank lẫn đánh thường
  ["item-by-hero-v5"],
  { revalidate: 6 * 3600 },
);

export type ItemHeroRow = { id: number; name: string; image: string | null; href: string; pick: number; win: number; matches: number };

/** Tướng mua trang bị này nhiều nhất (tỉ lệ trận có mua trong các trận của tướng đó) */
export async function getItemHeroes(itemId: number, mode: StatsMode = "all"): Promise<ItemHeroRow[]> {
  const [byHero, heroStats, heroes] = await Promise.all([
    loadByHero(mode).catch(() => ({}) as Record<number, never>),
    getAnalytics("/hero-stats", mode),
    getHeroes(),
  ]);
  const rows = (byHero as Record<number, [number, number, number][]>)[itemId] ?? [];
  const total = new Map<number, number>();
  if (Array.isArray(heroStats)) for (const h of heroStats as Raw[]) total.set(Number(h.hero_id), Number(h.matches) || 0);
  const info = new Map(heroes.map((h) => [h.id, h]));
  return rows
    .map(([id, m, w]) => {
      const h = info.get(id);
      const t = total.get(id);
      // Mẫu quá nhỏ thì bỏ (tỉ lệ thắng nhiễu)
      if (!h || !t || m < 200) return null;
      return { id, name: h.name, image: h.icon ?? h.card ?? null, href: heroPath(h.name), pick: Math.min(1, m / t), win: w / m, matches: m };
    })
    .filter((x): x is ItemHeroRow => x !== null)
    .sort((a, b) => b.pick - a.pick);
}
