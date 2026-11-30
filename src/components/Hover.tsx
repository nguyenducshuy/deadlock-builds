"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Hiện `content` cạnh phần tử khi rê chuột (hoặc chạm trên điện thoại),
 * tự lật trái/phải và giữ trong khung nhìn.
 */
export function Hover({
  content,
  children,
  className = "inline-flex",
}: {
  content: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useLayoutEffect(() => {
    if (!open || !anchor.current || !tip.current) return;
    const a = anchor.current.getBoundingClientRect();
    const t = tip.current.getBoundingClientRect();
    const m = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let x = a.right + m;
    if (x + t.width > vw - m) x = a.left - m - t.width;
    if (x < m) x = Math.min(Math.max(m, a.left + a.width / 2 - t.width / 2), vw - t.width - m);
    let y = a.top;
    if (y + t.height > vh - m) y = vh - t.height - m;
    setPos({ x: Math.max(m, x), y: Math.max(m, y) });
  }, [open]);

  const show = () => setOpen(true);
  const hide = () => {
    setOpen(false);
    setPos(null);
  };

  // Cuộn trang làm phần tử trôi khỏi chỗ cũ → ẩn tooltip
  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      setPos(null);
    };
    window.addEventListener("scroll", close, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", close, { capture: true });
  }, [open]);

  return (
    <span ref={anchor} className={className} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      {open &&
        createPortal(
          <div
            ref={tip}
            role="tooltip"
            className="pointer-events-none fixed z-50"
            style={{ left: pos?.x ?? -9999, top: pos?.y ?? 0, visibility: pos ? "visible" : "hidden" }}
          >
            {content}
          </div>,
          document.body,
        )}
    </span>
  );
}
