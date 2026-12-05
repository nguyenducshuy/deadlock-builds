import { getAnalytics } from "./deadlock";

export type AbilityMaxRow = { id: number; matches: number; wins: number };
export type AbilityMax = { unranked: AbilityMaxRow[]; ranked: AbilityMaxRow[] };

async function load(heroId: number, mode: "unranked" | "ranked"): Promise<AbilityMaxRow[]> {
  const raw = await getAnalytics(`/ability-max-first-stats?hero_id=${heroId}&match_mode=${mode}`);
  if (!Array.isArray(raw)) return [];
  return (raw as Record<string, unknown>[])
    // ability_id rỗng = trận chưa nâng tối đa kỹ năng nào (thường là bỏ cuộc sớm): bỏ qua
    .filter((r) => r.ability_id != null && Number(r.matches) > 0)
    .map((r) => ({ id: Number(r.ability_id), matches: Number(r.matches), wins: Number(r.wins) || 0 }))
    .sort((a, b) => b.matches - a.matches);
}

/** Kỹ năng được nâng tối đa đầu tiên: đánh thường và đánh rank */
export async function getAbilityMax(heroId: number): Promise<AbilityMax> {
  const [unranked, ranked] = await Promise.all([load(heroId, "unranked"), load(heroId, "ranked")]);
  return { unranked, ranked };
}
