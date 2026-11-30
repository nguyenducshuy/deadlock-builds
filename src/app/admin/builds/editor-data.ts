import { abilitiesForHero, getAllItems, getHeroes, getShopItems } from "@/lib/deadlock";
import type { Item } from "@/lib/types";

/** Dữ liệu cần cho trình soạn build (tướng, item shop, skill từng tướng) */
export async function getEditorData() {
  const [heroes, allItems, shopItems] = await Promise.all([getHeroes(), getAllItems(), getShopItems()]);
  const abilitiesByHero: Record<number, Item[]> = {};
  for (const hero of heroes) abilitiesByHero[hero.id] = abilitiesForHero(hero, allItems);
  return { heroes, shopItems, abilitiesByHero };
}
