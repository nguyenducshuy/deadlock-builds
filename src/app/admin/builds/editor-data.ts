import { getHeroAbilities, getHeroes, getShopItems } from "@/lib/deadlock";
import type { Item } from "@/lib/types";

/** Dữ liệu cần cho trình soạn build (tướng, trang bị shop, kỹ năng từng tướng) */
export async function getEditorData() {
  const [heroes, shopItems] = await Promise.all([getHeroes(), getShopItems()]);
  // Mỗi tướng một request nhỏ (~70KB), được cache 1 giờ
  const abilityLists = await Promise.all(heroes.map((h) => getHeroAbilities(h)));
  const abilitiesByHero: Record<number, Item[]> = {};
  heroes.forEach((h, i) => (abilitiesByHero[h.id] = abilityLists[i]));
  return { heroes, shopItems, abilitiesByHero };
}
