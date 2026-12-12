"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, useTransition } from "react";
import { STATS_MODE_COOKIE, STATS_MODES, parseStatsMode, type StatsMode } from "@/lib/statsMode";

const Ctx = createContext<{ mode: StatsMode; pending: boolean; setMode: (m: StatsMode) => void; resync: () => void }>({
  mode: "all",
  pending: false,
  setMode: () => {},
  resync: () => {},
});

/** Chế độ trận đang chọn (Tất cả / Thường / Rank) cho các phần tải số liệu từ trình duyệt */
export const useStatsMode = () => useContext(Ctx).mode;

/**
 * Giữ chế độ trận cho cả trang. Đổi chế độ: ghi cookie (trang do server dựng đọc cookie này) rồi làm mới
 * trang để lấy số liệu mới; các phần tải từ trình duyệt đổi theo ngay.
 */
export function StatsModeProvider({ initial, children }: { initial: StatsMode; children: React.ReactNode }) {
  const router = useRouter();
  const [mode, setModeState] = useState(initial);
  const [pending, start] = useTransition();
  // Trang dựng tĩnh sẵn (vd ghi chú cập nhật) không đọc được cookie lúc dựng → đọc lại trên trình duyệt
  useEffect(() => {
    const v = document.cookie.match(new RegExp(`(?:^|; )${STATS_MODE_COOKIE}=([^;]*)`))?.[1];
    const m = parseStatsMode(v);
    setModeState((cur) => (cur === m ? cur : m));
  }, []);
  const setMode = (m: StatsMode) => {
    if (m === mode) return;
    document.cookie = `${STATS_MODE_COOKIE}=${m}; path=/; max-age=31536000; samesite=lax`;
    setModeState(m);
    start(() => router.refresh());
  };
  const resync = () => start(() => router.refresh());
  return <Ctx.Provider value={{ mode, pending, setMode, resync }}>{children}</Ctx.Provider>;
}

/**
 * Đặt trong trang có số liệu do server dựng: số liệu đang hiện (mode) khác chế độ đang chọn — vd lần làm mới bị
 * ngắt giữa chừng, hay bấm lùi về trang cũ — thì làm mới lại để lấy đúng số liệu (tối đa 2 lần, tránh lặp).
 */
export function StatsModeSync({ mode }: { mode: StatsMode }) {
  const ctx = useContext(Ctx);
  const tries = useRef(0);
  useEffect(() => {
    if (ctx.pending) return;
    if (mode === ctx.mode) {
      tries.current = 0;
      return;
    }
    if (tries.current >= 2) return;
    tries.current++;
    ctx.resync();
  }, [mode, ctx]);
  return null;
}

/**
 * Nút chọn chế độ trận: một nút ghi chế độ đang chọn kèm tam giác ▾, bấm mở danh sách 3 lựa chọn.
 * Máy tính / tablet: trên thanh đầu trang, bên phải ô tìm kiếm; điện thoại (thanh đầu trang hết chỗ): dòng
 * mảnh ngay dưới thanh đầu trang.
 */
export function StatsModeSwitch({ className = "" }: { className?: string }) {
  const { mode, pending, setMode } = useContext(Ctx);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const cur = STATS_MODES.find((m) => m.id === mode)!;
  // Bấm ra ngoài / Esc: đóng danh sách
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div ref={ref} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Số liệu theo chế độ trận: ${cur.label}${pending ? ", đang tải" : ""}`}
        aria-busy={pending}
        title={pending ? "Đang tải số liệu mới…" : `Số liệu từ ${cur.desc} · bấm để đổi`}
        className={`flex items-center gap-1.5 rounded-lg py-1.5 pl-2.5 pr-2 text-xs font-bold leading-5 ring-1 ring-inset transition ${
          open ? "bg-white/[0.07] text-white ring-gold/50" : "text-text ring-white/10 hover:bg-white/5"
        }`}
      >
        {/* Đang tải số liệu chế độ mới: vòng xoay; xoay xong (mất đi) là trang đã có số liệu mới */}
        {pending && (
          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 animate-spin text-gold motion-reduce:animate-none" aria-hidden>
            <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
            <path d="M8 2a6 6 0 0 1 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
        {cur.label}
        {/* Tam giác: nút mở danh sách (xoay ngược khi đang mở) */}
        <svg viewBox="0 0 10 6" className={`h-1.5 w-2.5 text-muted transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="M0 0h10L5 6z" fill="currentColor" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label="Số liệu theo chế độ trận"
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-max min-w-[8.5rem] overflow-hidden rounded-xl bg-[#151817] p-1 shadow-2xl ring-1 ring-white/12"
        >
          {STATS_MODES.map((m) => {
            const on = m.id === mode;
            return (
              <li key={m.id} role="option" aria-selected={on}>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setMode(m.id);
                  }}
                  className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left ${on ? "bg-gold/12" : "hover:bg-white/[0.06]"}`}
                >
                  <span className={`min-w-0 flex-1 text-sm font-bold ${on ? "text-gold" : "text-white"}`}>{m.label}</span>
                  {on && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-gold" aria-hidden>
                      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
