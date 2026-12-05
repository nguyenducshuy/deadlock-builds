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

/** Giữ chuột bao lâu thì ghim tooltip (ms) */
const PIN_MS = 2000;

/** Vòng tròn chạy dần trong PIN_MS: chạy hết là tooltip được ghim */
function PinRing() {
  return (
    <span className="pointer-events-none absolute right-1.5 top-1.5 z-20 grid h-7 w-7 place-items-center rounded-full bg-black/70 ring-1 ring-white/20" aria-hidden>
      <svg viewBox="0 0 24 24" className="h-5 w-5 -rotate-90">
        <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="#6fe3f2"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="56.55"
          style={{ animation: `pin-ring ${PIN_MS}ms linear forwards` }}
        />
      </svg>
    </span>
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
}: {
  content: ReactNode;
  children: ReactNode;
  className?: string;
  /** false: trên điện thoại chạm không mở tooltip (vd: ô chọn trang bị trong trình soạn) */
  tapToOpen?: boolean;
  /** Chỉ hiện ở khung trượt trên điện thoại (vd: nút "Xem chi tiết") */
  footer?: ReactNode;
  /**
   * Máy tính: rê chuột vẫn lướt qua như thường; giữ chuột trên phần tử đủ 2 giây (vòng xoay chạy hết)
   * thì tooltip được ghim — đứng yên, bấm được thứ bên trong (vd: ô trong cây nâng cấp) — đến khi bấm X.
   */
  pinnable?: boolean;
}) {
  const anchor = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const touch = useTouch();
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  // Tooltip dài hơn màn hình (phải cuộn bên trong) mới cho rê chuột vào; còn lại chuột đi xuyên qua
  const scrollable = useRef(false);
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
    scrollable.current = tip.current.scrollHeight > tip.current.clientHeight + 1;
    setPos({ x: Math.max(m, x), y: Math.max(m, y) });
  }, [open, touch]);

  // Rời phần tử là tắt ngay; chỉ tooltip phải cuộn mới ẩn trễ một chút để kịp rê chuột sang
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pinTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Đang bấm giữ chuột (có thể sắp kéo thả): không hiện tooltip cho tới khi nhả
  const held = useRef(false);
  const self = useRef<() => void>(() => {});
  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    if (held.current || pinnedRef.current) return;
    // Chỉ một tooltip (chưa ghim) mở một lúc
    if (openTip && openTip !== self) openTip.current();
    openTip = self;
    setOpen(true);
    // Giữ chuột đủ lâu → ghim
    if (pinnable && !touch && !pinTimer.current) {
      pinTimer.current = setTimeout(() => {
        pinTimer.current = null;
        pinnedRef.current = true;
        setPinned(true);
        // Đã ghim thì không bị tooltip khác tắt nữa
        if (openTip === self) openTip = null;
      }, PIN_MS);
    }
  };
  const hideNow = () => {
    if (timer.current) clearTimeout(timer.current);
    if (pinTimer.current) clearTimeout(pinTimer.current);
    pinTimer.current = null;
    if (openTip === self) openTip = null;
    pinnedRef.current = false;
    setPinned(false);
    setOpen(false);
    setPos(null);
  };
  self.current = hideNow;
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    if (pinnedRef.current) return;
    // Rời phần tử trước khi vòng xoay chạy hết: huỷ ghim
    if (pinTimer.current) clearTimeout(pinTimer.current);
    pinTimer.current = null;
    if (!scrollable.current) return hideNow();
    timer.current = setTimeout(hideNow, 120);
  };
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      if (pinTimer.current) clearTimeout(pinTimer.current);
    },
    [],
  );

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
          // Bấm bên trong tooltip (sự kiện từ portal dội lên đây): giữ tooltip để thứ bên trong chạy được
          if (tip.current && e.target instanceof Node && tip.current.contains(e.target)) return;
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
              role={pinned ? "dialog" : "tooltip"}
              onMouseEnter={() => scrollable.current && show()}
              onMouseLeave={hide}
              className="fixed z-[70] max-h-[calc(100vh-16px)] max-w-[calc(100vw-16px)] overflow-y-auto overscroll-contain [scrollbar-width:thin]"
              style={{
                left: pos?.x ?? -9999,
                top: pos?.y ?? 0,
                visibility: pos ? "visible" : "hidden",
                pointerEvents: scrollable.current || pinned ? "auto" : "none",
              }}
            >
              {pinnable &&
                (pinned ? (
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
                ) : (
                  <PinRing />
                ))}
              {content}
            </div>
          ),
          document.body,
        )}
    </span>
  );
}
