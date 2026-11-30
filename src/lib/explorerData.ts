import type { HeroTile } from "@/components/HeroExplorer";
import { getBuildCountsByHero } from "./builds";
import { getHeroes, getShopItems } from "./deadlock";
import { getHeroPayload } from "./heroPayload";

/** Dữ liệu cho màn chọn tướng (trang chủ và /heroes/[id]) */
export async function getExplorerData(heroId?: number) {
  const [heroes, counts, items] = await Promise.all([getHeroes(), getBuildCountsByHero(), getShopItems()]);
  if (!heroes.length) return null;
  const id = heroId && heroes.some((h) => h.id === heroId) ? heroId : heroes[0].id;
  const initial = await getHeroPayload(id);
  if (!initial) return null;
  const tiles: HeroTile[] = heroes.map((h) => ({
    id: h.id,
    name: h.name,
    card: h.card,
    role: h.role,
    tags: h.tags,
    complexity: h.complexity,
    builds: counts.get(h.id) ?? 0,
  }));
  return { tiles, items, initial };
}
