import type { Item } from "./types";

/**
 * Danh sách trang bị đầy đủ (kèm tooltip, ~350KB) cho phía trình duyệt: tải một lần, dùng chung cho tooltip,
 * ô tìm kiếm, cửa hàng và trang tướng; chuyển trang trong web không tải lại. Lỗi thì lần sau thử lại.
 */
let itemsP: Promise<Item[]> | null = null;
export const loadItems = (): Promise<Item[]> =>
  (itemsP ??= fetch("/api/items")
    .then((r) => (r.ok ? (r.json() as Promise<Item[]>) : Promise.reject(r.status)))
    .catch((err) => {
      itemsP = null;
      throw err;
    }));
