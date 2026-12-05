import { TRAIT_LABEL } from "./shopFilters";
import type { Item } from "./types";

/** Bỏ dấu, đổi đ → d, chữ thường: "Giảm Hồi Máu" → "giam hoi mau" */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

/** Chữ trong tooltip trang bị (mô tả, tên thông số, thẻ phân loại, tên bộ lọc shop), đã bỏ dấu, để tìm theo công dụng */
export function itemSearchText(item: Item): string {
  const t = item.tooltip;
  if (!t) return "";
  // Tên bộ lọc của trang bị (vd "Kháng Vật Lý", "Chống Hồi Máu"): gõ tên bộ lọc ra đúng các món của bộ lọc đó
  const parts: string[] = [...t.tags, ...t.traits.map((id) => TRAIT_LABEL[id] ?? "")];
  for (const b of t.blocks) {
    parts.push(b.html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, " "));
    for (const s of [...b.important, ...b.basic]) parts.push(s.label);
  }
  for (const s of t.extras) parts.push(s.label);
  // Mỗi phần cách nhau bằng SEP: tìm nhiều từ không ghép từ cuối phần này với đầu phần kia
  return parts
    .map((p) => fold(p.replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ")).trim())
    .filter(Boolean)
    .join(SEP);
}

/** Ranh giới giữa các phần chữ (tên, mô tả, tên thông số…) */
export const SEP = " | ";

const tokenize = (s: string) => s.split(/[^a-z0-9%]+/).filter(Boolean);

/** Mỗi từ tìm khớp (đầu) một từ khác nhau trong cửa sổ: "mau mau" cần hai chữ "máu" */
function assign(ws: string[], win: string[], used = new Set<number>()): boolean {
  if (!ws.length) return true;
  const [w, ...rest] = ws;
  for (let j = 0; j < win.length; j++) {
    if (used.has(j) || !win[j].startsWith(w)) continue;
    used.add(j);
    if (assign(rest, win, used)) return true;
    used.delete(j);
  }
  return false;
}

/**
 * Mọi từ trong câu tìm (đã bỏ dấu) đều có trong đoạn chữ và đứng gần nhau trong cùng một phần
 * (trong khoảng số từ + 1): "giam hoi mau" khớp "giảm lượng hồi máu" nhưng không khớp
 * "giảm hồi chiêu … máu" ở hai câu khác nhau. Câu tìm tách từ y như đoạn chữ, nên
 * "nhay/luot" và "nhay / luot" cho cùng kết quả.
 */
export function hasAllWords(text: string, q: string): boolean {
  if (!q.trim()) return true;
  // Một cụm liền (kể cả có dấu câu, vd "nhay/luot", "100%"): tìm thẳng trong chữ
  if (!/\s/.test(q.trim()) && text.includes(q.trim())) return true;
  const ws = tokenize(q);
  if (!ws.length) return false;
  if (ws.length === 1) return text.includes(ws[0]);
  const span = ws.length + 1;
  for (const part of text.split(SEP)) {
    const tokens = tokenize(part);
    for (let i = 0; i < tokens.length; i++) {
      if (!ws.some((w) => tokens[i].startsWith(w))) continue;
      if (assign(ws, tokens.slice(i, i + span))) return true;
    }
  }
  return false;
}
