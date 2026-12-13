import { BOARD_COLS, BOARD_ROW, type ItemGroup } from "./types";

const overlap = (a: ItemGroup, b: ItemGroup) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/**
 * Xếp lại bảng như trình soạn build trong game: khung `fixedId` (đang kéo) giữ chỗ, khung bị lấn
 * bị đẩy xuống dưới (dây chuyền), rồi mọi khung khác trôi lên lấp chỗ trống.
 */
export function arrange(groups: ItemGroup[], fixedId?: string): ItemGroup[] {
  const fixed = groups.find((g) => g.id === fixedId);
  const rest = groups.filter((g) => g !== fixed).sort((a, b) => a.y - b.y || a.x - b.x);
  // Đẩy xuống
  const pushed: ItemGroup[] = fixed ? [fixed] : [];
  for (const g of rest) {
    const n = { ...g };
    for (let hit; (hit = pushed.find((o) => overlap(n, o))); ) n.y = hit.y + hit.h;
    pushed.push(n);
  }
  // Trôi lên
  const placed: ItemGroup[] = fixed ? [fixed] : [];
  for (const g of pushed.filter((g) => g !== fixed).sort((a, b) => a.y - b.y || a.x - b.x)) {
    const n = { ...g };
    while (n.y > 0 && !placed.some((o) => overlap({ ...n, y: n.y - 1 }, o))) n.y--;
    placed.push(n);
  }
  return groups.map((g) => placed.find((p) => p.id === g.id)!);
}

/**
 * Cỡ bảng sửa build trên máy tính (đo trên trang, bảng rộng hết khung max-w-7xl): thẻ trang bị kèm ô giờ mua
 * 76×142px, khe giữa các thẻ 8px, vùng món lề 10px; đầu khung (viền trên 2px + tiêu đề 36px) và ô chú thích
 * (tối thiểu 35px, mỗi dòng ~16,5px); khe giữa các khung 8px.
 */
const BOARD_W = 1206;
const TILE_W = 76;
const TILE_H = 142;
const GAP = 8;
const PAD = 10;
const HEAD = 2 + 36;
const NOTE_LINE = 16.5;
/** Bề ngang trung bình một ký tự ở chú thích (chữ 12px, đo trên trang ~4–5,5px), lấy cận trên */
const CHAR_W = 5.5;

/** Số dòng ô chú thích (xuống dòng theo bề ngang khung), tối đa như max-h-24 */
function noteLines(note: string, textW: number) {
  const perLine = Math.max(1, Math.floor(textW / CHAR_W));
  const lines = (note || "").split("\n").reduce((s, l) => s + Math.max(1, Math.ceil(l.length / perLine)), 0);
  return Math.min(lines, 5);
}

/** Số hàng lưới (BOARD_ROW px) khung cần để hiện hết món, không phải cuộn */
export function fitHeight(g: ItemGroup): number {
  const boxW = (g.w * BOARD_W) / BOARD_COLS - 8;
  const perRow = Math.max(1, Math.floor((boxW - 2 - PAD * 2 + GAP) / (TILE_W + GAP)));
  const rows = Math.max(1, Math.ceil(g.items.length / perRow));
  const note = Math.max(35, 9 + NOTE_LINE * noteLines(g.note ?? "", boxW - 2 - 24));
  const need = HEAD + note + PAD * 2 + rows * TILE_H + (rows - 1) * GAP + 1 + 8;
  return Math.max(2, Math.ceil(need / BOARD_ROW));
}

/** Mọi khung về đúng chiều cao vừa món rồi dồn bảng lại */
export function fitBoard(groups: ItemGroup[]): ItemGroup[] {
  return arrange(groups.map((g) => ({ ...g, h: fitHeight(g) })));
}

/**
 * Bề ngang tối thiểu một khung (cột lưới): khung 1–2 món chỉ cần 2 cột (đủ tên khung ngắn + tiền, 2 món một hàng),
 * khung nhiều món cần 3 cột (ít nhất 3 món một hàng)
 */
const minW = (g: ItemGroup) => (g.items.length <= 2 ? 2 : 3);
/** Chỗ trống (ô lưới) bị phạt nặng hơn chiều cao bảng bao nhiêu lần: bảng đều đẹp hơn bảng thấp mà lởm chởm */
export const WASTE_PENALTY = 2;
/** Tối đa số khung một hàng (6 khung 2 cột = đủ 12 cột) */
const MAX_PER_ROW = 6;

/** Mọi cách chia BOARD_COLS cột cho các khung theo thứ tự, mỗi khung ≥ bề ngang tối thiểu của nó */
function widths(mins: number[], total = BOARD_COLS): number[][] {
  const [m, ...rest] = mins;
  if (!rest.length) return total >= m ? [[total]] : [];
  const need = rest.reduce((a, b) => a + b, 0);
  const out: number[][] = [];
  for (let w = m; w <= total - need; w++) for (const r of widths(rest, total - w)) out.push([w, ...r]);
  return out;
}

/** Điểm (càng thấp càng tốt): diện tích hàng + phạt chỗ trống trong khung (khung thấp hơn hàng) */
const cost = (h: number, waste: number) => h * BOARD_COLS + WASTE_PENALTY * waste;

/** Cách đặt một hàng tốt nhất: điểm thấp nhất, rồi bề ngang đều nhất */
function bestRow(row: ItemGroup[]) {
  let best: { ws: number[]; h: number; waste: number; spread: number } | null = null;
  for (const ws of widths(row.map(minW))) {
    const hs = row.map((g, i) => fitHeight({ ...g, w: ws[i] }));
    const h = Math.max(...hs);
    const waste = hs.reduce((s, x, i) => s + (h - x) * ws[i], 0);
    const spread = Math.max(...ws) - Math.min(...ws);
    const c = cost(h, waste);
    const bc = best && cost(best.h, best.waste);
    if (!best || c < bc! || (c === bc && spread < best.spread)) best = { ws, h, waste, spread };
  }
  return best;
}

/**
 * Xếp bảng gọn và đều nhất, giữ thứ tự khung (trên → dưới, trái → phải):
 * chia các khung thành từng hàng 1–6 khung liền nhau, mỗi hàng chia đủ 12 cột theo số món của từng khung
 * (khung nhiều món rộng hơn), mọi khung trong hàng cao bằng nhau. Chọn cách chia hàng (quy hoạch động) có điểm thấp nhất:
 * diện tích cả bảng + WASTE_PENALTY × chỗ trống trong khung (để khung ít món không bị kéo dài theo khung nhiều món).
 */
export function layoutBoard(groups: ItemGroup[]): ItemGroup[] {
  const list = [...groups].sort((a, b) => a.y - b.y || a.x - b.x);
  const N = list.length;
  type Best = { h: number; waste: number; rows: { from: number; ws: number[]; h: number }[] };
  const dp: (Best | null)[] = Array(N + 1).fill(null);
  dp[0] = { h: 0, waste: 0, rows: [] };
  for (let i = 1; i <= N; i++) {
    for (let k = 1; k <= Math.min(MAX_PER_ROW, i); k++) {
      const prev = dp[i - k];
      const row = bestRow(list.slice(i - k, i));
      if (!prev || !row) continue;
      const h = prev.h + row.h;
      const waste = prev.waste + row.waste;
      const cur = dp[i];
      if (!cur || cost(h, waste) < cost(cur.h, cur.waste)) dp[i] = { h, waste, rows: [...prev.rows, { from: i - k, ws: row.ws, h: row.h }] };
    }
  }
  const plan = dp[N];
  if (!plan) return groups;
  const placed = new Map<string, ItemGroup>();
  let y = 0;
  for (const r of plan.rows) {
    let x = 0;
    r.ws.forEach((w, j) => {
      const g = list[r.from + j];
      placed.set(g.id, { ...g, x, y, w, h: r.h });
      x += w;
    });
    y += r.h;
  }
  return groups.map((g) => placed.get(g.id) ?? g);
}
