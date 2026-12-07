import type { HeroTile } from "@/components/HeroExplorer";
import { getHeroes } from "./deadlock";
import { getHeroPayload } from "./heroPayload";
import { getHeroRates, type HeroRates } from "./meta";

/** Dữ liệu cho màn chọn tướng (trang chủ và /heroes/[id]) */
export async function getExplorerData(heroId?: number) {
  const [heroes, rates] = await Promise.all([getHeroes(), getHeroRates().catch(() => new Map<number, HeroRates>())]);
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
    tier: rates.get(h.id)?.tier ?? null,
    laneTier: rates.get(h.id)?.laneTier ?? null,
    rates: rates.get(h.id) ?? null,
  }));
  return { tiles, initial };
}
