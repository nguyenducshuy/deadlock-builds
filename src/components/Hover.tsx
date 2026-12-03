"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Thiết bị cảm ứng (không rê chuột được) → tooltip mở dạng khung trượt từ dưới lên */
function useTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: none), (pointer: coarse)");
    // Dự phòng: có cảm ứng + màn hình hẹp (một số trình duyệt / giả lập không báo hover:none)
    const update = () => setTouch(mq.matches || (navigator.maxTouchPoints > 0 && window.innerWidth < 768));
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return touch;
}

/**
 * Hiện `content` khi rê chuột / focus bằng bàn phím (máy tính),
 * hoặc khi chạm (điện thoại: khung trượt từ dưới, có nút đóng).
 */
export function Hover({
  content,
  children,
  className = "inline-flex",
  tapToOpen = true,
  footer,
}: {
  content: ReactNode;
  children: ReactNode;
  className?: string;
  /** false: trên điện thoại chạm không mở tooltip (vd: ô chọn trang bị trong trình soạn) */
  tapToOpen?: boolean;
  /** Chỉ hiện ở khung trượt trên điện thoại (vd: nút "Xem chi tiết") */
  footer?: ReactNode;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const touch = useTouch();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  // Tooltip dài hơn màn hình (phải cuộn bên trong) mới cho rê chuột vào; còn lại chuột đi xuyên qua
  const scrollable = useRef(false);

  useLayoutEffect(() => {
    if (!open || touch || !anchor.current || !tip.current) return;
    const a = anchor.current.getBoundingClientRect();
    const t = tip.current.getBoundingClientRect();
    const m = 8;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let x = a.right + m;
    if (x + t.width > vw - m) x = a.left - m - t.width;
    if (x < m) x = Math.min(Math.max(m, a.left + a.width / 2 - t.width / 2), vw - t.width - m);
    // Tooltip cao hơn màn hình đã bị giới hạn max-height (cuộn bên trong), nên luôn vừa khung nhìn
    const th = Math.min(t.height, vh - 2 * m);
    let y = a.top;
    if (y + th > vh - m) y = vh - th - m;
    scrollable.current = tip.current.scrollHeight > tip.current.clientHeight + 1;
    setPos({ x: Math.max(m, x), y: Math.max(m, y) });
  }, [open, touch]);

  // Rời phần tử là tắt ngay; chỉ tooltip phải cuộn mới ẩn trễ một chút để kịp rê chuột sang
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Đang bấm giữ chuột (có thể sắp kéo thả): không hiện tooltip cho tới khi nhả
  const held = useRef(false);
  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    if (held.current) return;
    setOpen(true);
  };
  const hideNow = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(false);
    setPos(null);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    if (!scrollable.current) return hideNow();
    timer.current = setTimeout(hideNow, 120);
  };
  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  // Máy tính: cuộn trang làm phần tử trôi đi → ẩn. Điện thoại: Esc / nút đóng.
  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpen(false);
      setPos(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    // Cuộn bên trong tooltip thì không đóng
    const onScroll = (e: Event) => {
      if (tip.current && e.target instanceof Node && tip.current.contains(e.target)) return;
      close();
    };
    window.addEventListener("keydown", onKey);
    // Bắt đầu kéo thả ở bất kỳ đâu → tắt tooltip để không che chỗ thả
    window.addEventListener("dragstart", close, true);
    if (!touch) window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("dragstart", close, true);
      window.removeEventListener("scroll", onScroll, { capture: true });
    };
  }, [open, touch]);

  const handlers = touch
    ? {
        onClick: () => {
          if (tapToOpen) setOpen(true);
        },
      }
    : {
        onMouseEnter: show,
        onMouseLeave: hide,
        onFocus: show,
        onBlur: hide,
        // Bấm vào phần tử (để kéo, bấm nút…) → tắt tooltip ngay, nhả chuột mới cho hiện lại
        onPointerDown: (e: React.PointerEvent) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          held.current = true;
          hideNow();
          const release = () => {
            held.current = false;
            window.removeEventListener("pointerup", release, true);
            window.removeEventListener("dragend", release, true);
            window.removeEventListener("pointercancel", release, true);
          };
          window.addEventListener("pointerup", release, true);
          window.addEventListener("dragend", release, true);
          window.addEventListener("pointercancel", release, true);
        },
      };

  return (
    <span ref={anchor} className={className} {...handlers}>
      {children}
      {open &&
        createPortal(
          touch ? (
            <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
              <button
                type="button"
                aria-label="Đóng"
                className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
                onClick={(e) => {
                  e.stopPropagation();
                  hide();
                }}
              />
              <div className="relative max-h-[88vh] w-full overflow-y-auto overscroll-contain px-2 pb-3 pt-12">
                <button
                  type="button"
                  autoFocus
                  onClick={(e) => {
                    e.stopPropagation();
                    hide();
                  }}
                  className="absolute right-3 top-1.5 z-10 rounded-full bg-black/75 px-4 py-1.5 text-sm font-bold text-white ring-1 ring-white/25"
                >
                  Đóng ✕
                </button>
                {/* Thẻ tooltip giãn hết chiều ngang điện thoại */}
                <div className="mx-auto w-full max-w-[600px] [&>*]:!w-full [&>*]:!max-w-none">{content}</div>
                {footer && <div className="mx-auto mt-2 w-full max-w-[600px]">{footer}</div>}
              </div>
            </div>
          ) : (
            <div
              ref={tip}
              role="tooltip"
              onMouseEnter={() => scrollable.current && show()}
              onMouseLeave={hide}
              className="fixed z-50 max-h-[calc(100vh-16px)] max-w-[calc(100vw-16px)] overflow-y-auto overscroll-contain [scrollbar-width:thin]"
              style={{
                left: pos?.x ?? -9999,
                top: pos?.y ?? 0,
                visibility: pos ? "visible" : "hidden",
                pointerEvents: scrollable.current ? "auto" : "none",
              }}
            >
              {content}
            </div>
          ),
          document.body,
        )}
    </span>
  );
}
