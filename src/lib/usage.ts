import type { Item, UsageStat } from "./types";

/** Dùng chung server + trình duyệt (không phụ thuộc vi.json) */

const pct = (n: number) => `${(n * 100).toLocaleString("vi-VN", { maximumFractionDigits: n < 0.1 ? 1 : 0 })}%`;

type UsageMap = Map<number, UsageStat> | Record<number, UsageStat>;

/** Giây → "2:22" */
const clock = (s: number | null | undefined) =>
  s == null || !(s > 0) ? undefined : `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** Gắn "Được mua trong X% số trận" vào trang bị */
export function withUsage(items: Item[], usage: UsageMap, scope: string): Item[] {
  const get = (id: number) => (usage instanceof Map ? usage.get(id) : usage[id]);
  return items.map((i) => {
    const u = get(i.id);
    if (!u) return { ...i, usage: undefined };
    return {
      ...i,
      usage: {
        pick: pct(u.pick),
        win: pct(u.win),
        scope,
        pickN: u.pick,
        winN: u.win,
        buy: clock(u.buy),
        sell: u.sold ? clock(u.sell) : undefined,
        // Dưới 1% coi như không ai bán (lần ghép lên đồ lớn đã được trừ ra)
        sold: u.sold != null && u.sold >= 0.01 ? pct(u.sold) : undefined,
        winNo: u.winNo != null ? pct(u.winNo) : undefined,
      },
    };
  });
}

/**
 * Bản gọn cho lưới shop: chỉ giữ những gì ô trang bị và bộ lọc cần
 * (tooltip đầy đủ tải sau qua /api/items để trang nhẹ hơn).
 */
export function liteItem(i: Item): Item {
  const t = i.tooltip;
  return {
    ...i,
    description: "",
    tooltip: t && {
      ...t,
      blocks: [],
      extras: [],
      enhanced: [],
      corrupted: [],
      disables: [],
      filters: [],
      components: t.components.map((c) => ({ name: c.name, image: null })),
      upgradesTo: t.upgradesTo.map((c) => ({ name: c.name, image: null })),
    },
  };
}
