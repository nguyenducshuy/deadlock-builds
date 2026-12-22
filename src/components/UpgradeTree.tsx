"use client";

import { useMemo } from "react";
import { buildUpgradeTree } from "@/lib/upgradeTree";
import { itemPath } from "@/lib/slug";
import type { Item } from "@/lib/types";
import { HoverLink } from "./HoverLink";
import { ItemTile } from "./ItemCard";
import { ItemHover } from "./ItemTooltip";

/** Kích thước một nút (px): ô kiểu trang tướng */
const W = 72; // bề ngang ô
const H = 116; // ô: ảnh vuông + phần tên ~55% bề ngang
const GAP_X = 14; // giữa hai ô cùng tầng
const GAP_Y = 28; // giữa hai tầng, chỗ vẽ đường nối

/**
 * Cây nâng cấp kiểu cây đồ trong game, nằm trong tooltip (thay phần "Cần có / Nâng cấp thành"):
 * từ trên xuống — các đời cần có (bậc thấp) → món đang xem (vòng sáng) → các đời nâng cấp thành.
 * Ô khác món đang xem: bấm mở trang riêng của món, rê vào có tooltip theo cùng quy tắc (ItemHover) —
 * ở tooltip rê chuột thì chỉ dùng được khi tooltip cha đã ghim (lúc đó tooltip mới nhận chuột).
 */
export function UpgradeTree({ item, index }: { item: Item; index: Map<string, Item> | Item[] }) {
  const tree = useMemo(() => buildUpgradeTree(item, index instanceof Map ? index : new Map(index.map((i) => [i.name, i]))), [item, index]);
  if (!tree) return null;

  const width = tree.width * (W + GAP_X) - GAP_X;
  const height = tree.layers * (H + GAP_Y) - GAP_Y;
  const top = (layer: number) => layer * (H + GAP_Y); // tầng thấp (món gốc) ở trên cùng
  const left = (x: number) => x * (W + GAP_X);
  const at = new Map(tree.nodes.map((n) => [n.item.name, n]));

  // Đường nối: mỗi món thành phần (ở trên) có một thanh ngang nối xuống mọi món dùng nó (ở dưới)
  const lines: string[] = [];
  for (const d of new Set(tree.edges.map((e) => e.down))) {
    const comp = at.get(d)!;
    const users = tree.edges.filter((e) => e.down === d).map((e) => at.get(e.up)!);
    const cx = left(comp.x) + W / 2;
    const bottom = top(comp.layer) + H;
    const midY = bottom + GAP_Y / 2;
    const xs = [cx, ...users.map((u) => left(u.x) + W / 2)];
    lines.push(`M${cx} ${bottom}V${midY}`);
    if (Math.max(...xs) - Math.min(...xs) > 0.5) lines.push(`M${Math.min(...xs)} ${midY}H${Math.max(...xs)}`);
    for (const u of users) lines.push(`M${left(u.x) + W / 2} ${midY}V${top(u.layer)}`);
  }

  return (
    <div className="overflow-x-auto py-1 [scrollbar-width:thin]">
      <div className="relative mx-auto" style={{ width, height }}>
        <svg className="pointer-events-none absolute inset-0 overflow-visible" width={width} height={height} aria-hidden>
          <path d={lines.join("")} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.5} strokeLinecap="square" />
        </svg>
        {tree.nodes.map((n) => {
          const style = { left: left(n.x), top: top(n.layer), width: W, height: H };
          const tile = <ItemTile item={n.item} showTier glow={n.item.name === item.name} />;
          return n.item.name !== item.name ? (
            <div key={n.item.id} className="absolute" style={style}>
              {/* Điện thoại: chạm = mở trang của món (không chồng thêm khung tooltip) */}
              <ItemHover item={n.item} className="@container block h-full" tapToOpen={false}>
                <HoverLink href={itemPath(n.item.name)} className="block h-full transition hover:-translate-y-0.5" aria-label={n.item.name}>
                  {tile}
                </HoverLink>
              </ItemHover>
            </div>
          ) : (
            // Ô gốc (món đang xem): cũng bấm được để vào trang của nó; không mở thêm tooltip của chính nó
            <HoverLink key={n.item.id} href={itemPath(n.item.name)} className="@container absolute block transition hover:-translate-y-0.5" style={style} aria-label={n.item.name}>
              {tile}
            </HoverLink>
          );
        })}
      </div>
    </div>
  );
}
