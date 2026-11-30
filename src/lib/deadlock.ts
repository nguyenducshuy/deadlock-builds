import { unstable_cache } from "next/cache";
import { cache } from "react";
import vi from "@/data/vi.json";
import { buildAbilityTooltip, buildItemTooltip } from "./tooltip";
import type { Hero, Item, Slot } from "./types";

/** Bản Việt hoá (sinh bởi scripts/build-vi.mjs). Tên tướng giữ tiếng Anh giống trong game. */
const VI_NAMES = vi.names as Record<string, string>;
const VI_QUIPS = vi.quips as Record<string, string>;
const VI_ROLES = vi.roles as Record<string, string>;

/**
 * Dữ liệu tướng / item / skill lấy từ API công khai deadlock-api (phần assets).
 * Mọi trường đều được đọc phòng thủ, vì API có thể đổi tên trường giữa các patch.
 *
 * Mỗi response phải < 2MB để Next.js cache được, nên không gọi /items (6,5MB):
 * trang bị lấy qua /items/by-type/upgrade, kỹ năng lấy theo từng tướng.
 */
const BASE = (process.env.DEADLOCK_ASSETS_URL || "https://api.deadlock-api.com/v1/assets").replace(/\/$/, "");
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

/** `cacheRaw: false` khi response > 2MB: khi đó cache kết quả đã xử lý bằng unstable_cache */
async function getJson(path: string, { cacheRaw = true } = {}): Promise<unknown> {
  try {
    const res = await fetch(
      `${BASE}${path}`,
      cacheRaw ? { next: { revalidate: REVALIDATE_SECONDS } } : { cache: "no-store" },
    );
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
  const abilityTooltip = type === "ability" ? buildAbilityTooltip(r) : undefined;
  // Mô tả ngắn: quip tiếng Việt → mô tả tiếng Việt đầy đủ (đã điền số) → tiếng Anh
  const viFull = abilityTooltip?.sections[0]?.html ? stripHtml(abilityTooltip.sections[0].html) : "";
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
    heroId: num(r.hero) ?? (Array.isArray(r.heroes) ? num(r.heroes[0]) : null),
    description: VI_QUIPS[className] ?? (viFull || stripHtml(descText)),
    shopable: r.shopable !== false && r.disabled !== true,
    tooltip: type === "upgrade" ? buildItemTooltip(r) : undefined,
    abilityTooltip,
  };
}

const toItems = (data: unknown): Item[] =>
  Array.isArray(data) ? data.map((r) => toItem(obj(r))).filter((i): i is Item => i !== null) : [];

export const getHeroes = cache(async (): Promise<Hero[]> => {
  const data = (await getJson("/heroes?only_active=true")) ?? (await getJson("/heroes"));
  if (!Array.isArray(data)) return [];
  return data
    .map((r) => toHero(obj(r)))
    .filter((h): h is Hero => h !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
});

export const getHero = cache(async (id: number) => (await getHeroes()).find((h) => h.id === id) ?? null);

const SLOT_ORDER: Record<Slot, number> = { weapon: 0, vitality: 1, spirit: 2 };

/** Trang bị mua được trong shop */
// Response gốc ~2,7MB (vượt giới hạn 2MB của fetch cache) → cache kết quả đã rút gọn
const loadShopItems = unstable_cache(
  async (): Promise<Item[]> => {
    const items = buildShopItems(await getJson("/items/by-type/upgrade", { cacheRaw: false }));
    // Lỗi mạng → ném lỗi để không lưu danh sách rỗng vào cache
    if (!items.length) throw new Error("deadlock-api: không có trang bị");
    return items;
  },
  ["shop-items-v1"],
  { revalidate: REVALIDATE_SECONDS },
);

export const getShopItems = cache(async (): Promise<Item[]> => {
  try {
    return await loadShopItems();
  } catch (err) {
    console.error("[deadlock-api] getShopItems:", err);
    return [];
  }
});

function buildShopItems(raw: unknown): Item[] {
  const items = toItems(raw).filter((i) => i.type === "upgrade" && i.shopable && i.slot);

  // Quan hệ nâng cấp: component_items = trang bị cần có trước
  const byClass = new Map(items.map((i) => [i.className, i]));
  const ref = (i: Item) => ({ name: i.name, image: i.image });
  for (const r of Array.isArray(raw) ? raw : []) {
    const item = byClass.get(str(obj(r).class_name));
    if (!item?.tooltip) continue;
    for (const c of Array.isArray(obj(r).component_items) ? (obj(r).component_items as unknown[]) : []) {
      const component = byClass.get(str(c));
      if (!component?.tooltip) continue;
      item.tooltip.components.push(ref(component));
      component.tooltip.upgradesTo.push(ref(item));
    }
  }

  return items
    .sort(
      (a, b) =>
        SLOT_ORDER[a.slot!] - SLOT_ORDER[b.slot!] ||
        (a.tier ?? 0) - (b.tier ?? 0) ||
        (a.cost ?? 0) - (b.cost ?? 0) ||
        a.name.localeCompare(b.name),
    );
}

/** Map id → trang bị (build chỉ chứa trang bị shop) */
export const getItemMap = cache(async (): Promise<Map<number, Item>> => {
  const items = await getShopItems();
  return new Map(items.map((i) => [i.id, i]));
});

/** 4 kỹ năng của tướng theo thứ tự ô 1-4 */
export const getHeroAbilities = cache(async (hero: Hero): Promise<Item[]> => {
  const items = toItems(await getJson(`/items/by-hero-id/${hero.id}`));
  const byClass = new Map(items.map((i) => [i.className, i]));
  const fromSignatures = hero.abilityClassNames
    .map((c) => byClass.get(c))
    .filter((i): i is Item => Boolean(i));
  if (fromSignatures.length) return fromSignatures.slice(0, 4);
  return items.filter((i) => i.type === "ability" && !i.className.includes("melee")).slice(0, 4);
});
