"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

/** Chuột phải dừng trên ô chừng này mới tải trước: lướt ngang cả bảng 40 tướng thì không tải 40 trang */
const STAY_MS = 80;

/** Tải trước trang của một ô bấm không phải <a>, vd dòng trong bảng: `enter(đường dẫn)` khi chuột vào, `leave()` khi chuột ra */
export function useHoverPrefetch() {
  const router = useRouter();
  const hover = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const leave = () => clearTimeout(timer);
    const enter = (href: string) => {
      leave();
      timer = setTimeout(() => router.prefetch(href), STAY_MS);
    };
    return { enter, leave };
  }, [router]);
  useEffect(() => hover.leave, [hover]);
  return hover;
}

/**
 * Link trong danh sách dài (vd 43 tướng): chỉ tải trước trang khi chuột dừng trên link / chạm / Tab tới. <Link> thường thì tải trước mọi
 * link vừa hiện trên màn hình, một bảng tướng là cả chục trang.
 */
export function HoverLink({ onMouseEnter, onMouseLeave, onTouchStart, onFocus, ...props }: React.ComponentProps<typeof Link>) {
  const [over, setOver] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!over || near) return;
    const t = setTimeout(() => setNear(true), STAY_MS);
    return () => clearTimeout(t);
  }, [over, near]);
  return (
    <Link
      {...props}
      prefetch={near ? null : false}
      onMouseEnter={(e) => {
        setOver(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setOver(false);
        onMouseLeave?.(e);
      }}
      onTouchStart={(e) => {
        setNear(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setNear(true);
        onFocus?.(e);
      }}
    />
  );
}
