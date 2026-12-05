import type { Item } from "./types";

/** Bỏ dấu, đổi đ → d, chữ thường: "Giảm Hồi Máu" → "giam hoi mau" */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

/** Chữ trong tooltip trang bị (mô tả, tên thông số, thẻ phân loại), đã bỏ dấu, để tìm theo công dụng */
export function itemSearchText(item: Item): string {
  const t = item.tooltip;
  if (!t) return "";
  const parts: string[] = [...t.tags];
  for (const b of t.blocks) {
    parts.push(b.html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " "));
    for (const s of [...b.important, ...b.basic]) parts.push(s.label);
  }
  for (const s of t.extras) parts.push(s.label);
  return fold(parts.join(" ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ")).trim();
}

/**
 * Mọi từ trong câu tìm (đã bỏ dấu) đều có trong đoạn chữ và đứng gần nhau
 * (trong khoảng số từ + 1): "giam hoi mau" khớp "giảm lượng hồi máu" nhưng không khớp
 * "giảm hồi chiêu … máu" ở hai câu khác nhau.
 */
export function hasAllWords(text: string, q: string): boolean {
  const ws = q.split(/\s+/).filter(Boolean);
  if (!ws.length) return true;
  if (ws.length === 1) return text.includes(ws[0]);
  const tokens = text.split(/[^a-z0-9%]+/).filter(Boolean);
  const span = ws.length + 1;
  for (let i = 0; i < tokens.length; i++) {
    if (!ws.some((w) => tokens[i].startsWith(w))) continue;
    const win = tokens.slice(i, i + span);
    if (ws.every((w) => win.some((t) => t.startsWith(w)))) return true;
  }
  return false;
}
