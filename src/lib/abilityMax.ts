import { getAnalytics, getHero, getHeroAbilities } from "./deadlock";

/** Một thứ tự nâng tối đa 4 kỹ năng (vd 1 → 3 → 4 → 2) */
export type AbilityMaxRow = { order: number[]; matches: number; wins: number };
export type AbilityMax = { unranked: AbilityMaxRow[]; ranked: AbilityMaxRow[] };

/** Mỗi kỹ năng có 4 lần nâng (mở khoá + 3 bậc): lần thứ 4 là lúc nâng tối đa */
const MAX_POINTS = 4;

async function load(heroId: number, mode: "unranked" | "ranked", basic: number[]): Promise<AbilityMaxRow[]> {
  const raw = await getAnalytics(`/ability-order-stats?hero_id=${heroId}&match_mode=${mode}`);
  if (!Array.isArray(raw) || basic.length < 4) return [];
  const groups = new Map<string, AbilityMaxRow>();
  for (const r of raw as Record<string, unknown>[]) {
    const seq = Array.isArray(r.abilities) ? (r.abilities as number[]) : [];
    const count = new Map<number, number>();
    const maxed: number[] = [];
    for (const id of seq) {
      if (!basic.includes(id)) continue;
      const n = (count.get(id) ?? 0) + 1;
      count.set(id, n);
      if (n === MAX_POINTS) maxed.push(id);
    }
    // Cần nâng tối đa ít nhất 3 kỹ năng thì thứ tự mới rõ (kỹ năng còn lại đứng cuối)
    if (maxed.length < 3) continue;
    const order = [...maxed, ...basic.filter((id) => !maxed.includes(id))].slice(0, 4);
    const key = order.join(">");
    const g = groups.get(key) ?? { order, matches: 0, wins: 0 };
    g.matches += Number(r.matches) || 0;
    g.wins += Number(r.wins) || 0;
    groups.set(key, g);
  }
  return [...groups.values()].filter((g) => g.matches > 0).sort((a, b) => b.matches - a.matches);
}

/** Thứ tự nâng tối đa kỹ năng: đánh thường và đánh rank */
export async function getAbilityMax(heroId: number): Promise<AbilityMax> {
  const hero = await getHero(heroId);
  // Cả 4 kỹ năng: có tướng nâng tối đa chiêu cuối trước
  const basic = hero ? (await getHeroAbilities(hero)).slice(0, 4).map((a) => a.id) : [];
  const [unranked, ranked] = await Promise.all([load(heroId, "unranked", basic), load(heroId, "ranked", basic)]);
  return { unranked, ranked };
}
