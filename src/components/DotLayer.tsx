"use client";

import { useLayoutEffect, useRef } from "react";

/** Một chấm của biểu đồ. x, y: vị trí theo % khung, gốc ở góc trên trái; d: đường kính px, chưa nhân --k của khung */
export type Dot<T> = { item: T; x: number; y: number; d: number; color: string; opacity: number };

/** Màn cảm ứng: chạm lệch chừng này px vẫn tính là trúng chấm gần nhất */
const FINGER = 14;

/**
 * Mọi chấm của một biểu đồ, vẽ chung trên một canvas phủ kín khung (khung cha phải `relative`), chấm sau đè lên chấm trước.
 * Mỗi chấm một phần tử thì biểu đồ đội hình (hơn 12 nghìn chấm) làm trình duyệt đứng nhiều giây mỗi lần đổi chế độ trận, và rê
 * chuột qua một chấm cũng phải dựng lại tất cả. Chấm đang rê do biểu đồ tự vẽ đè lên (một phần tử, `pointer-events-none`).
 */
export function DotLayer<T>({
  dots,
  label,
  onHover,
  onPick,
}: {
  dots: Dot<T>[];
  label: string;
  /** Chuột đang ở trên chấm nào (null: không chấm nào) */
  onHover: (item: T | null) => void;
  /** Bấm chuột (touch = false) hoặc chạm (touch = true) vào một chấm */
  onPick: (item: T, touch: boolean) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const touch = useRef(false);

  useLayoutEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    let drawn = "";
    const draw = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      const now = `${w}x${h}@${dpr}`;
      const g = w && h && now !== drawn ? cv.getContext("2d") : null;
      if (!g) return;
      drawn = now;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      g.setTransform(cv.width / w, 0, 0, cv.height / h, 0, 0);
      const css = getComputedStyle(cv);
      const k = scaleOf(css);
      // Canvas không hiểu var(--…): đổi ra màu thật, mỗi màu tra một lần
      const real = new Map<string, string>();
      const colorOf = (c: string) => {
        if (!real.has(c)) real.set(c, c.startsWith("var(") ? css.getPropertyValue(c.slice(4, -1)).trim() : c);
        return real.get(c)!;
      };
      // Viền tối 1px quanh chấm
      g.strokeStyle = "rgba(0,0,0,0.5)";
      g.lineWidth = 1;
      for (const p of dots) {
        const x = (p.x / 100) * w;
        const y = (p.y / 100) * h;
        const r = (p.d * k) / 2;
        g.globalAlpha = p.opacity;
        g.beginPath();
        g.arc(x, y, r + 0.5, 0, 2 * Math.PI);
        g.stroke();
        g.fillStyle = colorOf(p.color);
        g.beginPath();
        g.arc(x, y, r, 0, 2 * Math.PI);
        g.fill();
      }
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    // Phóng to / thu nhỏ trang có thể đổi độ nét mà không đổi cỡ khung
    window.addEventListener("resize", draw);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, [dots]);

  /** Chấm nằm trên cùng tại điểm này; không trúng chấm nào thì lấy chấm gần nhất trong vòng `near` px */
  const at = (e: MouseEvent, near = 0) => {
    const cv = ref.current!;
    const k = scaleOf(getComputedStyle(cv));
    let best: T | null = null;
    let gap = near;
    for (let i = dots.length - 1; i >= 0; i--) {
      const p = dots[i];
      const out = Math.hypot((p.x / 100) * cv.clientWidth - e.offsetX, (p.y / 100) * cv.clientHeight - e.offsetY) - (p.d * k) / 2;
      if (out <= 0) return p.item;
      if (out < gap) {
        gap = out;
        best = p.item;
      }
    }
    return best;
  };
  const hover = (item: T | null) => {
    ref.current!.style.cursor = item ? "pointer" : "";
    onHover(item);
  };

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      className="absolute inset-0 z-10 h-full w-full"
      onPointerDown={(e) => {
        touch.current = e.pointerType !== "mouse";
      }}
      onPointerMove={(e) => e.pointerType === "mouse" && hover(at(e.nativeEvent))}
      onPointerLeave={(e) => e.pointerType === "mouse" && hover(null)}
      onClick={(e) => {
        const item = at(e.nativeEvent, touch.current ? FINGER : 0);
        if (item) onPick(item, touch.current);
      }}
    />
  );
}

/** Tỉ lệ cỡ chấm của khung (--k): màn hẹp vẽ chấm nhỏ hơn */
const scaleOf = (css: CSSStyleDeclaration) => parseFloat(css.getPropertyValue("--k")) || 1;
