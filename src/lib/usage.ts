import type { Item } from "./types";

/** Dùng chung server + trình duyệt (không phụ thuộc vi.json) */

const pct = (n: number) => `${(n * 100).toLocaleString("vi-VN", { maximumFractionDigits: n < 0.1 ? 1 : 0 })}%`;

type UsageMap = Map<number, { pick: number; win: number }> | Record<number, { pick: number; win: number }>;

/** Gắn "Được mua trong X% số trận" vào trang bị */
export function withUsage(items: Item[], usage: UsageMap, scope: string): Item[] {
  const get = (id: number) => (usage instanceof Map ? usage.get(id) : usage[id]);
  return items.map((i) => {
    const u = get(i.id);
    return u ? { ...i, usage: { pick: pct(u.pick), win: pct(u.win), scope, pickN: u.pick, winN: u.win } } : { ...i, usage: undefined };
  });
}
