import type { HeroTile } from "@/components/HeroExplorer";
import { getHeroes } from "./deadlock";
import { getHeroPayload } from "./heroPayload";
import { getHeroRates } from "./meta";
import { getReviewedHeroIds } from "./reviewed";
import { requireData } from "./staticBuild";
import type { StatsMode } from "./statsMode";

/** Dữ liệu cho màn chọn tướng (trang chủ và /heroes/[id]); null khi không tải được danh sách tướng */
export async function getExplorerData(heroId: number | undefined, mode: StatsMode) {
  const [heroes, rates] = await Promise.all([getHeroes(), getHeroRates(mode)]);
  await requireData({ "danh sách tướng": heroes.length });
  if (!heroes.length) return null;
  const id = heroId && heroes.some((h) => h.id === heroId) ? heroId : heroes[0].id;
  const [initial, reviewed] = await Promise.all([getHeroPayload(id, mode), getReviewedHeroIds(heroes).catch(() => null)]);
  if (!initial) return null;
  await requireData({
    "tỉ lệ thắng các tướng": rates.size,
    "thắng đường các tướng": [...rates.values()].some((r) => r.laneWin != null),
    "danh sách build đã duyệt": reviewed,
  });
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
    reviewed: reviewed?.has(h.id) ?? false,
  }));
  return { tiles, initial };
}
