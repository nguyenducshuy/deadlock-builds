"use client";

import { useEffect, useState } from "react";

const live = new Map<string, unknown>();
let keep = false;

/** Đang đổi chế độ trận (StatsMode.tsx): giữ lại lựa chọn của các ô lọc, sắp xếp cho bản trang mới */
export const keepStateWhile = (on: boolean) => {
  keep = on;
};

/**
 * Như useState, nhưng đổi chế độ trận thì không mất: mỗi chế độ là một bản trang riêng nên component bị dựng lại từ đầu.
 * Sang trang khác rồi quay lại thì vẫn về mặc định như useState. `key`: tên riêng của ô này trong trang.
 */
export function useKeptState<T>(key: string, init: T) {
  const [value, set] = useState<T>(() => (live.has(key) ? (live.get(key) as T) : init));
  useEffect(() => {
    live.set(key, value);
  }, [key, value]);
  useEffect(
    () => () => {
      if (!keep) live.delete(key);
    },
    [key],
  );
  return [value, set] as const;
}
