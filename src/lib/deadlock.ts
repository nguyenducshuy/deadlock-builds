import { cache } from "react";
import vi from "@/data/vi.json";
import type { Hero, Item, Slot } from "./types";

/** Bản Việt hoá (sinh bởi scripts/build-vi.mjs). Tên tướng giữ tiếng Anh giống trong game. */
const VI_NAMES = vi.names as Record<string, string>;
const VI_QUIPS = vi.quips as Record<string, string>;
const VI_ROLES = vi.roles as Record<string, string>;

/**
 * Dữ liệu tướng / item / skill lấy từ API công khai deadlock-api (assets).
 * Mọi trường đều được đọc phòng thủ, vì API có thể đổi tên trường giữa các patch.
 */
const BASE = (process.env.DEADLOCK_ASSETS_URL || "https://assets.deadlock-api.com").replace(/\/$/, "");
const REVALIDATE_SECONDS = 3600;

type Raw = Record<string, unknown>;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const obj = (v: unknown): Raw => (v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {});

function pickImage(source: Raw, preferred: string[]): string | null {
  for (const key of preferred) {
    const v = str(source[key]);
    if (v.startsWith("http")) return v;
  }
  for (const v of Object.values(source)) {
    if (typeof v === "string" && v.startsWith("http") && /\.(png|webp|jpe?g|svg)$/i.test(v)) return v;
  }
  return null;
}

function stripHtml(s: string) {
  return s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, "\n\n").trim();
}

async function getJson(path: string): Promise<unknown> {
  try {
    const res = await fetch(`${BASE}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`[deadlock-api] ${path} lỗi:`, err);
    return null;
  }
}

function toHero(r: Raw): Hero | null {
  const id = num(r.id);
  const name = str(r.name);
  if (id == null || !name) return null;
  if (r.disabled === true || r.in_development === true || r.player_selectable === false) return null;

  const images = obj(r.images);
  const heroItems = obj(r.items);
  const abilityClassNames = Object.keys(heroItems)
    .filter((k) => /^signature\d+$/.test(k))
    .sort()
    .map((k) => str(heroItems[k]))
    .filter(Boolean);

  const className = str(r.class_name);
  return {
    id,
    name,
    className,
    role: VI_ROLES[className] ?? stripHtml(str(obj(r.description).role)),
    card: pickImage(images, [
      "icon_hero_card_webp",
      "icon_hero_card",
      "selection_image_webp",
      "selection_image",
      "icon_image_small_webp",
      "icon_image_small",
    ]),
    icon: pickImage(images, [
      "icon_image_small_webp",
      "icon_image_small",
      "minimap_image_webp",
      "minimap_image",
      "icon_hero_card_webp",
      "icon_hero_card",
    ]),
    abilityClassNames,
  };
}

function toSlot(v: unknown): Slot | null {
  const s = str(v).toLowerCase();
  if (s.includes("weapon")) return "weapon";
  if (s.includes("vital") || s.includes("armor")) return "vitality";
  if (s.includes("spirit") || s.includes("tech")) return "spirit";
  return null;
}

function toItem(r: Raw): Item | null {
  const id = num(r.id);
  const name = str(r.name);
  if (id == null || !name) return null;
  const description = r.description;
  const descText =
    typeof description === "string" ? description : str(obj(description).desc) || str(obj(description).quip);

  const className = str(r.class_name);
  const type = str(r.type);
  const viName = VI_NAMES[className];
  // Trang bị giữ tên tiếng Anh để dễ gõ tìm trong shop của game; kỹ năng dùng tên Việt
  const englishFirst = type === "upgrade";
  return {
    id,
    name: englishFirst ? name : (viName ?? name),
    nameAlt: englishFirst ? (viName ?? "") : viName ? name : "",
    className,
    type,
    slot: toSlot(r.item_slot_type),
    tier: num(r.item_tier),
    cost: num(r.cost),
    image: pickImage(r, ["shop_image_webp", "shop_image", "image_webp", "image"]),
    heroId: num(r.hero),
    description: VI_QUIPS[className] ?? stripHtml(descText),
    shopable: r.shopable !== false && r.disabled !== true,
  };
}

export const getHeroes = cache(async (): Promise<Hero[]> => {
  const data = (await getJson("/v2/heroes?only_active=true")) ?? (await getJson("/v2/heroes"));
  if (!Array.isArray(data)) return [];
  return data
    .map((r) => toHero(obj(r)))
    .filter((h): h is Hero => h !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
});

export const getHero = cache(async (id: number) => (await getHeroes()).find((h) => h.id === id) ?? null);

export const getAllItems = cache(async (): Promise<Item[]> => {
  const data = await getJson("/v2/items");
  if (!Array.isArray(data)) return [];
  return data.map((r) => toItem(obj(r))).filter((i): i is Item => i !== null);
});

const SLOT_ORDER: Record<Slot, number> = { weapon: 0, vitality: 1, spirit: 2 };

/** Item mua được trong shop (upgrade) */
export const getShopItems = cache(async (): Promise<Item[]> => {
  const items = await getAllItems();
  return items
    .filter((i) => i.type === "upgrade" && i.shopable && i.slot)
    .sort(
      (a, b) =>
        SLOT_ORDER[a.slot!] - SLOT_ORDER[b.slot!] ||
        (a.tier ?? 0) - (b.tier ?? 0) ||
        (a.cost ?? 0) - (b.cost ?? 0) ||
        a.name.localeCompare(b.name),
    );
});

export const getItemMap = cache(async (): Promise<Map<number, Item>> => {
  const items = await getAllItems();
  return new Map(items.map((i) => [i.id, i]));
});

/** 4 skill của tướng theo thứ tự ô 1-4 */
export function abilitiesForHero(hero: Hero, items: Item[]): Item[] {
  const byClass = new Map(items.map((i) => [i.className, i]));
  const fromSignatures = hero.abilityClassNames
    .map((c) => byClass.get(c))
    .filter((i): i is Item => Boolean(i));
  if (fromSignatures.length) return fromSignatures.slice(0, 4);
  return items.filter((i) => i.type === "ability" && i.heroId === hero.id).slice(0, 4);
}
