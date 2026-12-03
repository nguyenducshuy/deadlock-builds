import type { HeroTile } from "@/components/HeroExplorer";
import { getHeroes } from "./deadlock";
import { getHeroPayload } from "./heroPayload";
import { getHeroTiers } from "./meta";

/** Dữ liệu cho màn chọn tướng (trang chủ và /heroes/[id]) */
export async function getExplorerData(heroId?: number) {
  const [heroes, tiers] = await Promise.all([getHeroes(), getHeroTiers()]);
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
    tier: tiers.get(h.id) ?? null,
  }));
  return { tiles, initial };
}
