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

/** Tooltip đang mở (chưa ghim, máy tính): mở cái mới thì tắt cái cũ */
let openTip: { current: () => void } | null = null;

/** Biểu tượng đinh ghim */
function PinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M15.5 2.5a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4l-1.3 1.3a1 1 0 0 1-1.1.2l-.9-.4-3.4 3.4.4 3.3a1 1 0 0 1-.3.8l-1.2 1.2a1 1 0 0 1-1.4 0L9 15.4 4.7 19.7a1 1 0 0 1-1.4-1.4L7.6 14l-2.9-2.9a1 1 0 0 1 0-1.4l1.2-1.2a1 1 0 0 1 .8-.3l3.3.4 3.4-3.4-.4-.9a1 1 0 0 1 .2-1.1z" />
    </svg>
  );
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
  pinnable = false,
  pinClassName = "right-0.5 top-0.5",
}: {
  content: ReactNode;
  children: ReactNode;
  className?: string;
  /** false: trên điện thoại chạm không mở tooltip (vd: ô chọn trang bị trong trình soạn) */
  tapToOpen?: boolean;
  /** Chỉ hiện ở khung trượt trên điện thoại (vd: nút "Xem chi tiết") */
  footer?: ReactNode;
  /**
   * Máy tính: rê chuột lướt qua như thường (tooltip không nhận chuột, rời phần tử là tắt). Rê vào phần tử thì hiện
   * nút ghim ở góc trên phải; bấm nút → tooltip được ghim: đứng yên, bấm được thứ bên trong (vd: ô trong cây nâng cấp),
   * đến khi bấm ✕ trong tooltip, bấm lại nút ghim hoặc Esc.
   */
  pinnable?: boolean;
  /** Vị trí nút ghim trong phần tử (mặc định góc trên phải) */
  pinClassName?: string;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const touch = useTouch();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  // Đã ghim: tooltip đứng yên, nhận chuột, chỉ tắt khi bấm X / Esc
  const [pinned, setPinned] = useState(false);
  const pinnedRef = useRef(false);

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
    setPos({ x: Math.max(m, x), y: Math.max(m, y) });
  }, [open, touch]);

  // Rời phần tử là tắt ngay (kể cả tooltip dài phải cuộn): chỉ tooltip đã ghim mới ở lại
  // Đang bấm giữ chuột (có thể sắp kéo thả): không hiện tooltip cho tới khi nhả
  const held = useRef(false);
  const self = useRef<() => void>(() => {});
  const show = () => {
    if (held.current || pinnedRef.current) return;
    // Chỉ một tooltip (chưa ghim) mở một lúc
    if (openTip && openTip !== self) openTip.current();
    openTip = self;
    setOpen(true);
  };
  const pin = () => {
    pinnedRef.current = true;
    setPinned(true);
    setOpen(true);
    // Đã ghim thì không bị tooltip khác tắt nữa
    if (openTip === self) openTip = null;
  };
  const hideNow = () => {
    if (openTip === self) openTip = null;
    pinnedRef.current = false;
    setPinned(false);
    setOpen(false);
    setPos(null);
  };
  self.current = hideNow;
  const hide = () => {
    if (!pinnedRef.current) hideNow();
  };

  // Máy tính: cuộn trang làm phần tử trôi đi → ẩn (trừ khi đã ghim). Esc luôn đóng.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hideNow();
    // Cuộn bên trong tooltip thì không đóng
    const onScroll = (e: Event) => {
      if (pinnedRef.current) return;
      if (tip.current && e.target instanceof Node && tip.current.contains(e.target)) return;
      hideNow();
    };
    const onDrag = () => !pinnedRef.current && hideNow();
    window.addEventListener("keydown", onKey);
    // Bắt đầu kéo thả ở bất kỳ đâu → tắt tooltip để không che chỗ thả
    window.addEventListener("dragstart", onDrag, true);
    if (!touch) window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("dragstart", onDrag, true);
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
          // Bấm bên trong tooltip (sự kiện từ portal dội lên đây) hoặc nút ghim: giữ tooltip
          if (tip.current && e.target instanceof Node && tip.current.contains(e.target)) return;
          if (e.target instanceof Element && e.target.closest("[data-pin]")) return;
          if (pinnedRef.current) return;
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
    <span ref={anchor} className={pinnable && !/(absolute|fixed|relative|sticky)/.test(className) ? `${className} relative` : className} {...handlers}>
      {children}
      {pinnable && !touch && open && (
        // Nút ghim góc trên phải, chỉ hiện khi đang rê vào phần tử (hoặc đã ghim)
        <button
          type="button"
          data-pin
          aria-label={pinned ? "Bỏ ghim tooltip" : "Ghim tooltip"}
          aria-pressed={pinned}
          title={pinned ? "Bỏ ghim" : "Ghim tooltip"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (pinnedRef.current) hideNow();
            else pin();
          }}
          className={`absolute ${pinClassName} z-30 grid h-6 w-6 place-items-center rounded-full shadow ring-1 transition ${
            pinned ? "bg-[#6fe3f2] text-[#06282c] ring-white/70" : "bg-black/80 text-white ring-white/30 hover:bg-black hover:text-[#6fe3f2]"
          }`}
        >
          <PinIcon className="h-3.5 w-3.5" />
        </button>
      )}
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
              role={pinned ? "dialog" : "tooltip"}
              className="fixed z-[70] max-h-[calc(100vh-16px)] max-w-[calc(100vw-16px)] overflow-y-auto overscroll-contain [scrollbar-width:thin]"
              style={{
                left: pos?.x ?? -9999,
                top: pos?.y ?? 0,
                visibility: pos ? "visible" : "hidden",
                pointerEvents: pinned ? "auto" : "none",
              }}
            >
              {pinned && (
                  <button
                    type="button"
                    aria-label="Đóng"
                    title="Đóng (Esc)"
                    onClick={(e) => {
                      e.stopPropagation();
                      hideNow();
                    }}
                    className="absolute right-1.5 top-1.5 z-20 grid h-7 w-7 place-items-center rounded-full bg-black/75 text-sm font-black text-white ring-1 ring-white/30 transition hover:bg-black hover:ring-white/60"
                  >
                    ✕
                  </button>
                )}
              {content}
            </div>
          ),
          document.body,
        )}
    </span>
  );
}
