"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { upgradeLine } from "@/lib/upgradeTree";
import type { Item } from "@/lib/types";
import { Hover } from "./Hover";
import { ItemTooltipCard } from "./tooltips";
import { UpgradeTree } from "./UpgradeTree";

/**
 * Một bộ quy tắc tooltip trang bị cho mọi trang (shop, trang tướng, trang build, đường kỹ năng, icon,
 * tìm kiếm, trang chi tiết, kể cả ô trong cây nâng cấp):
 * - Tooltip đầy đủ + cây nâng cấp (mọi đời cần có / nâng cấp thành) trong khung như ô chỉ số chính.
 * - Rê chuột lướt qua như thường; bấm nút ghim (góc trên phải ô, hiện khi rê vào) để ghim đến khi bấm ✕ (Hover pinnable).
 * - Ô trong cây bấm được để mở món đó, rê vào có tooltip theo đúng quy tắc này.
 */

/** Tướng đang xem (trang tướng, bảng build): tooltip trang bị hiện chỉ số theo đúng tướng đó (vd tích dần mỗi viên) */
export const TooltipHero = createContext<string | null>(null);

/** Danh sách trang bị theo tên do trang có sẵn cung cấp (ItemShop / HeroItems); không có thì tự tải */
export const ItemIndex = createContext<Map<string, Item> | null>(null);

let cache: Map<string, Item> | null = null;
let loading: Promise<Map<string, Item>> | null = null;
const loadIndex = () =>
  (loading ??= fetch("/api/items")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((all: Item[]) => (cache = new Map(all.map((i) => [i.name, i]))))
    .catch((err) => {
      loading = null;
      throw err;
    }));

/** Danh sách trang bị để dựng cây: lấy từ trang nếu có, không thì tải /api/items một lần (khi mở tooltip đầu tiên) */
function useItemIndex(given?: Map<string, Item> | Item[]) {
  const provided = useContext(ItemIndex);
  const [loaded, setLoaded] = useState(cache);
  const need = !given && !provided;
  useEffect(() => {
    if (!need || cache) return;
    let alive = true;
    loadIndex()
      .then((m) => alive && setLoaded(m))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [need]);
  if (given) return given instanceof Map ? given : new Map(given.map((i) => [i.name, i]));
  return provided ?? loaded;
}

/** Thay cho ItemTooltipCard: tooltip đầy đủ + cây nâng cấp */
export function ItemTooltip({ item, index }: { item: Item; index?: Map<string, Item> | Item[] }) {
  const map = useItemIndex(index);
  const hero = useContext(TooltipHero);
  const tree = map && upgradeLine(item, map).size > 1 ? <UpgradeTree item={item} index={map} /> : undefined;
  return <ItemTooltipCard item={item} tree={tree} hero={hero} />;
}

/** Hover của trang bị: tooltip ItemTooltip, có nút ghim */
export function ItemHover({
  item,
  children,
  content,
  className,
  tapToOpen,
  footer,
}: {
  item: Item;
  children: ReactNode;
  /** Nội dung tooltip khác (vd: có thêm dòng ghi chú phía trên); mặc định là ItemTooltip */
  content?: ReactNode;
  className?: string;
  tapToOpen?: boolean;
  footer?: ReactNode;
}) {
  return (
    <Hover content={content ?? <ItemTooltip item={item} />} className={className} tapToOpen={tapToOpen} footer={footer} pinnable>
      {children}
    </Hover>
  );
}
