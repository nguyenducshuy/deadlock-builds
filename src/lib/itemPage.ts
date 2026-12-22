import { getAnalytics, getHeroes, getItemStatsByHero, getShopItems } from "./deadlock";
import { heroPath, itemPath, itemSlug } from "./slug";
import { requireData } from "./staticBuild";
import type { StatsMode } from "./statsMode";

export { itemPath };

type Raw = Record<string, unknown>;

export async function findItem(slug: string) {
  const items = await getShopItems();
  await requireData({ "danh sách trang bị": items.length });
  return items.find((i) => itemSlug(i.name) === slug) ?? null;
}

/** Số trận có mua / thắng của mỗi trang bị theo từng tướng: { itemId: [[heroId, trận, thắng], …] } — từ bảng trang bị mọi tướng dùng chung với tab Trang bị */
async function loadByHero(mode: StatsMode): Promise<Record<number, [number, number, number][]>> {
  const byHero = await getItemStatsByHero(mode);
  const out: Record<number, [number, number, number][]> = {};
  for (const [hero, rows] of Object.entries(byHero)) for (const [id, m, w] of rows) (out[id] ??= []).push([Number(hero), m, w]);
  return out;
}

export type ItemHeroRow = { id: number; name: string; image: string | null; href: string; pick: number; win: number; matches: number };

/** Tướng mua trang bị này nhiều nhất (tỉ lệ trận có mua trong các trận của tướng đó) */
export async function getItemHeroes(itemId: number, mode: StatsMode = "all"): Promise<ItemHeroRow[]> {
  const [byHero, heroStats, heroes] = await Promise.all([
    loadByHero(mode),
    getAnalytics("/hero-stats", mode),
    getHeroes(),
  ]);
  const rows = byHero[itemId] ?? [];
  const total = new Map<number, number>();
  if (Array.isArray(heroStats)) for (const h of heroStats as Raw[]) total.set(Number(h.hero_id), Number(h.matches) || 0);
  await requireData({ "trang bị theo tướng": Object.keys(byHero).length, "số trận của tướng": total.size });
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
