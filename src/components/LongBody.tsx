"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** Số dòng dựng thêm phía trên và phía dưới phần đang thấy; cũng là số dòng cuộn qua thì mới dựng lại một lần */
const SPARE = 20;

/**
 * <tbody> của bảng dài cuộn trong khung .table-box: chỉ dựng các dòng đang thấy và vài dòng quanh đó, phần còn lại là một
 * dòng trống cao đúng bằng các dòng chưa dựng nên thanh cuộn vẫn như bảng đủ. Dựng hết thì bảng đội hình (hơn 12 nghìn dòng)
 * có gần nửa triệu phần tử, mỗi lần đổi chế độ trận hay sắp xếp là trình duyệt đứng nhiều giây.
 * Các dòng phải cao gần bằng nhau; `rowH` chỉ là chiều cao đoán trước, vào trang sẽ đo lại theo dòng đầu.
 */
export function LongBody<T>({ rows, cols, rowH, row }: { rows: T[]; cols: number; rowH: number; row: (r: T, i: number) => ReactNode }) {
  const ref = useRef<HTMLTableSectionElement>(null);
  const [h, setH] = useState(rowH);
  const [range, setRange] = useState({ from: 0, to: 2 * SPARE });
  const count = rows.length;

  useLayoutEffect(() => {
    const first = ref.current?.querySelector("tr:not([aria-hidden])");
    // Bỏ phần lẻ: dòng có tên dài xuống hai hàng chỉ cao hơn nửa px
    if (first) setH(Math.floor(first.getBoundingClientRect().height) || rowH);
  }, [rowH]);

  useLayoutEffect(() => {
    const box = ref.current?.closest(".table-box");
    if (!box) return setRange({ from: 0, to: Infinity });
    const sync = () => {
      const top = Math.floor(box.scrollTop / h / SPARE) * SPARE;
      const from = Math.max(0, top - SPARE);
      const to = top + Math.ceil(box.clientHeight / h) + 2 * SPARE;
      setRange((r) => (r.from === from && r.to === to ? r : { from, to }));
    };
    sync();
    box.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(box);
    return () => {
      box.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [count, h]);

  const to = Math.min(count, range.to);
  const from = Math.min(range.from, to);
  // overflowAnchor: không thì trình duyệt neo khung cuộn theo dòng trống, dòng trống dời chỗ là bảng tự cuộn chạy mãi
  const blank = (n: number) =>
    n > 0 && (
      <tr aria-hidden="true" style={{ overflowAnchor: "none" }}>
        <td colSpan={cols} style={{ height: n * h, padding: 0 }} />
      </tr>
    );
  return (
    <tbody ref={ref}>
      {blank(from)}
      {rows.slice(from, to).map((r, i) => row(r, from + i))}
      {blank(count - to)}
    </tbody>
  );
}
