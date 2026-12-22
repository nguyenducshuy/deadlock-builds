import { getHeroAbilities, getHeroes, getShopItems } from "@/lib/deadlock";
import { getPatchList } from "@/lib/patches";
import { itemSearchText } from "@/lib/searchText";
import { heroPath, itemPath } from "@/lib/slug";
import { requireData } from "@/lib/staticBuild";
import type { Slot } from "@/lib/types";

// Chỉ mục cho ô tìm kiếm chung trên thanh menu — tải khi mở ô tìm kiếm lần đầu
export const revalidate = 10800;

export type SearchEntry = {
  kind: "hero" | "item" | "ability" | "patch";
  name: string;
  /** Tên ở ngôn ngữ còn lại / tên tướng của kỹ năng / ngày của bản cập nhật */
  sub: string;
  image: string | null;
  href: string;
  /** Trang bị: chữ trong tooltip (đã bỏ dấu) để tìm theo công dụng, vd "giam hoi mau" */
  text?: string;
  /** Mã trang bị / kỹ năng (để tải tooltip khi xem trước) */
  id?: number;
  /** Kỹ năng: mã tướng sở hữu */
  heroId?: number;
  /** Trang bị: loại (cam / tím / xanh), giá, bậc */
  slot?: Slot | null;
  cost?: number | null;
  tier?: number | null;
};

export async function GET() {
  const [heroes, items, patches] = await Promise.all([getHeroes(), getShopItems(), getPatchList()]);
  const abilities = await Promise.all(heroes.map((h) => getHeroAbilities(h).then((list) => list.map((a) => ({ a, h })))));
  await requireData({ "danh sách tướng": heroes.length, "danh sách trang bị": items.length, "kỹ năng": abilities.every((a) => a.length) });
  const out: SearchEntry[] = [
    ...heroes.map((h) => ({ kind: "hero" as const, name: h.name, sub: h.role, image: h.icon ?? h.card, href: heroPath(h.name) })),
    ...items.map((i) => ({ kind: "item" as const, name: i.name, sub: i.nameAlt, image: i.image, href: itemPath(i.name), text: itemSearchText(i), id: i.id, slot: i.slot, cost: i.cost, tier: i.tier })),
    ...abilities.flat().map(({ a, h }) => ({
      kind: "ability" as const,
      name: a.name,
      sub: `${h.name}${a.nameAlt ? ` · ${a.nameAlt}` : ""}`,
      image: a.image,
      href: heroPath(h.name),
      id: a.id,
      heroId: h.id,
    })),
    ...patches
      .filter((p) => p.hasPage)
      .map((p) => ({ kind: "patch" as const, name: p.title, sub: p.date, image: null, href: `/patches/${p.slug}` })),
  ];
  return Response.json(out);
}
