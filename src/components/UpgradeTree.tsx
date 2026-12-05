"use client";

import { useMemo } from "react";
import { buildUpgradeTree } from "@/lib/upgradeTree";
import type { Item } from "@/lib/types";
import { ItemTile } from "./ItemCard";

/** Kích thước một nút (px): ô kiểu trang tướng */
const W = 72; // bề ngang ô
const GAP_X = 14;
const NODE_H = 116; // ô: ảnh vuông + phần tên ~55% bề ngang
const GAP_Y = 30; // khoảng giữa hai tầng, chỗ vẽ đường nối
const PAD = 14;

/**
 * Cây nâng cấp kiểu cây đồ trong game, đặt bên phải tooltip: món cần có ở trên (bậc thấp),
 * món đang rê chuột ở giữa (có vòng sáng), món nâng cấp thành ở dưới.
 */
export function UpgradeTree({ item, index }: { item: Item; index: Map<string, Item> }) {
  const tree = useMemo(() => buildUpgradeTree(item, index), [item, index]);
  if (!tree) return null;

  const width = tree.width * (W + GAP_X) - GAP_X;
  const height = tree.layers * (NODE_H + GAP_Y) - GAP_Y;
  // Tầng thấp (món thành phần) ở trên cùng
  const top = (layer: number) => layer * (NODE_H + GAP_Y);
  const left = (x: number) => x * (W + GAP_X);
  const at = new Map(tree.nodes.map((n) => [n.item.name, n]));

  // Đường nối: mỗi món thành phần (ở trên) có một thanh ngang nối xuống mọi món dùng nó (ở dưới)
  const lines: string[] = [];
  for (const d of new Set(tree.edges.map((e) => e.down))) {
    const comp = at.get(d)!;
    const users = tree.edges.filter((e) => e.down === d).map((e) => at.get(e.up)!);
    const cx = left(comp.x) + W / 2;
    const bottom = top(comp.layer) + NODE_H;
    const midY = bottom + GAP_Y / 2;
    const xs = [cx, ...users.map((u) => left(u.x) + W / 2)];
    lines.push(`M${cx} ${bottom}V${midY}`);
    if (Math.max(...xs) - Math.min(...xs) > 0.5) lines.push(`M${Math.min(...xs)} ${midY}H${Math.max(...xs)}`);
    for (const u of users) lines.push(`M${left(u.x) + W / 2} ${midY}V${top(u.layer)}`);
  }

  return (
    <div className="w-fit max-w-full self-start overflow-hidden rounded-lg border border-[#2f5257] bg-[radial-gradient(120%_100%_at_50%_0%,#163236,#0b1718)] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85)]">
      <p className="border-b border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9fd8de]">Cây nâng cấp</p>
      <div className="overflow-x-auto [scrollbar-width:thin]" style={{ padding: PAD }}>
        <div className="relative mx-auto" style={{ width, height }}>
          <svg className="pointer-events-none absolute inset-0 overflow-visible" width={width} height={height} aria-hidden>
            <path d={lines.join("")} fill="none" stroke="#8aa3a2" strokeWidth={1.5} strokeLinecap="square" />
          </svg>
          {tree.nodes.map((n) => (
            <div key={n.item.id} className="@container absolute" style={{ left: left(n.x), top: top(n.layer), width: W, height: NODE_H }}>
              <ItemTile item={n.item} showTier glow={n.item.name === item.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
