import type { Item, UsageStat } from "./types";

/** Dùng chung server + trình duyệt (không phụ thuộc vi.json) */

const pct = (n: number) => `${(n * 100).toLocaleString("vi-VN", { maximumFractionDigits: n < 0.1 ? 1 : 0 })}%`;

/** Số rút gọn: 950 → "950", 12345 → "12,3k", 213456 → "213k", 1123456 → "1,1m" (giữ dấu âm) */
export const compact = (v: number) => {
  const f = (x: number, d: number) => x.toLocaleString("vi-VN", { maximumFractionDigits: d });
  const a = Math.abs(v);
  const s = a >= 1e6 ? `${f(a / 1e6, a >= 1e8 ? 0 : 1)}m` : a >= 1000 ? `${f(a / 1000, a >= 100000 ? 0 : 1)}k` : f(Math.round(a), 0);
  return v < 0 && s !== "0" ? `−${s}` : s;
};

/** Số trận rút gọn: 950 → "950 trận", 12345 → "12,3k trận", 1123456 → "1,1m trận" */
export const games = (v: number) => `${compact(v)} trận`;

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
        games: u.matches ? games(u.matches) : undefined,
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
  const lite = (t: Item["tooltip"]) =>
    t && {
      ...t,
      blocks: [],
      extras: [],
      enhanced: [],
      corrupted: [],
      disables: [],
      filters: [],
      components: t.components.map((c) => ({ name: c.name, image: null })),
      upgradesTo: t.upgradesTo.map((c) => ({ name: c.name, image: null })),
    };
  return { ...i, description: "", tooltip: lite(i.tooltip), brawlTooltip: lite(i.brawlTooltip) };
}
