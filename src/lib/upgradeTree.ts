import type { Item } from "./types";

/**
 * Cây nâng cấp của một trang bị theo dòng thẳng: mọi đời "Cần có" phía trên (cha, ông…) và mọi đời
 * "Nâng cấp thành" phía dưới (con, cháu…), không lấy nhánh anh em
 * (Improved Spirit: Extra Spirit → Improved Spirit → Boundless Spirit, không có Surge of Power).
 * Tầng 0 = món gốc rẻ nhất, vẽ từ trên xuống: bậc thấp ở trên.
 */
export type TreeNode = { item: Item; layer: number; x: number };
export type TreeEdge = { up: string; down: string };
export type UpgradeTree = { nodes: TreeNode[]; edges: TreeEdge[]; layers: number; width: number };

/** Món đang xem + mọi đời phía trên (theo "Cần có") + mọi đời phía dưới (theo "Nâng cấp thành") */
export function upgradeLine(item: Item, byName: Map<string, Item>): Map<string, Item> {
  const family = new Map<string, Item>([[item.name, item]]);
  const walk = (start: Item, next: (i: Item) => { name: string }[]) => {
    const stack = [start];
    while (stack.length) {
      for (const r of next(stack.pop()!)) {
        const n = byName.get(r.name);
        if (n && !family.has(n.name)) {
          family.set(n.name, n);
          stack.push(n);
        }
      }
    }
  };
  walk(item, (i) => i.tooltip?.components ?? []);
  walk(item, (i) => i.tooltip?.upgradesTo ?? []);
  return family;
}

export function buildUpgradeTree(item: Item, byName: Map<string, Item>): UpgradeTree | null {
  // 1. Dòng thẳng của món đang xem
  const family = upgradeLine(item, byName);
  if (family.size < 2) return null;

  // 2. Cạnh: món dùng (up) → món thành phần (down), chỉ giữa các món trong cây
  const comps = (i: Item) => (i.tooltip?.components ?? []).map((c) => c.name).filter((n) => family.has(n));
  const edges: TreeEdge[] = [];
  for (const i of family.values()) for (const c of comps(i)) edges.push({ up: i.name, down: c });

  // 3. Tầng = đường dài nhất xuống món gốc (món không cần gì nằm tầng 0, dưới cùng)
  const layerOf = new Map<string, number>();
  const depth = (name: string, seen = new Set<string>()): number => {
    if (layerOf.has(name)) return layerOf.get(name)!;
    if (seen.has(name)) return 0;
    seen.add(name);
    const cs = comps(family.get(name)!);
    const d = cs.length ? 1 + Math.max(...cs.map((c) => depth(c, seen))) : 0;
    layerOf.set(name, d);
    return d;
  };
  for (const n of family.keys()) depth(n);
  const layers = Math.max(...layerOf.values()) + 1;
  const rows: string[][] = Array.from({ length: layers }, () => []);
  for (const [n, l] of layerOf) rows[l].push(n);

  const neighbors = (n: string) => edges.filter((e) => e.up === n || e.down === n).map((e) => (e.up === n ? e.down : e.up));
  const cost = (n: string) => family.get(n)!.cost ?? 0;

  // 4. Thứ tự trong tầng: từ dưới lên theo trọng tâm các món thành phần (ít đường chéo), hoà thì rẻ trước
  const order = new Map<string, number>();
  rows[0].sort((a, b) => cost(a) - cost(b) || a.localeCompare(b)).forEach((n, i) => order.set(n, i));
  for (let l = 1; l < layers; l++) {
    const key = (n: string) => {
      const cs = comps(family.get(n)!).filter((c) => order.has(c));
      return cs.length ? cs.reduce((s, c) => s + order.get(c)!, 0) / cs.length : 0;
    };
    rows[l].sort((a, b) => key(a) - key(b) || cost(a) - cost(b) || a.localeCompare(b)).forEach((n, i) => order.set(n, i));
  }

  // 5. Toạ độ ngang: tầng đông nhất trải đều, các tầng khác đặt ở trọng tâm món nối với nó rồi đẩy cho khỏi chồng nhau
  const x = new Map<string, number>();
  const anchor = rows.reduce((best, r, l) => (r.length > rows[best].length ? l : best), 0);
  rows[anchor].forEach((n, i) => x.set(n, i));
  const placeLayer = (l: number) => {
    const want = rows[l].map((n) => {
      const ns = neighbors(n).filter((m) => x.has(m));
      return { n, w: ns.length ? ns.reduce((s, m) => s + x.get(m)!, 0) / ns.length : order.get(n)! };
    });
    want.sort((a, b) => a.w - b.w);
    const pos: number[] = [];
    want.forEach((v, i) => (pos[i] = i ? Math.max(v.w, pos[i - 1] + 1) : v.w));
    // Giữ trọng tâm cả tầng như mong muốn
    const shift = want.reduce((s, v) => s + v.w, 0) / want.length - pos.reduce((s, p) => s + p, 0) / pos.length;
    want.forEach((v, i) => x.set(v.n, pos[i] + shift));
  };
  for (let d = 1; d < layers; d++) {
    if (anchor + d < layers) placeLayer(anchor + d);
    if (anchor - d >= 0) placeLayer(anchor - d);
  }
  const minX = Math.min(...x.values());
  const nodes: TreeNode[] = [...family.values()].map((i) => ({ item: i, layer: layerOf.get(i.name)!, x: x.get(i.name)! - minX }));
  const width = Math.max(...nodes.map((n) => n.x)) + 1;
  return { nodes, edges, layers, width };
}
