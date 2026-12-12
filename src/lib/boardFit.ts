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
