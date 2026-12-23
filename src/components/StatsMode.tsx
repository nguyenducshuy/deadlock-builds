"use client";

import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, useTransition } from "react";
import { STATS_MODE_COOKIE, STATS_MODES, parseStatsMode, publicPath, type StatsMode } from "@/lib/statsMode";
import { keepStateWhile } from "./keptState";

const Ctx = createContext<{ mode: StatsMode; pending: boolean; setMode: (m: StatsMode) => void; showing: (m: StatsMode | null) => void }>({
  mode: "all",
  pending: false,
  setMode: () => {},
  showing: () => {},
});
const PageCtx = createContext<StatsMode | null>(null);

/** Chế độ trận của số liệu đang hiện: trang có số liệu thì theo bản trang (PageMode), còn lại theo lựa chọn của người xem */
export function useStatsMode() {
  const page = useContext(PageCtx);
  const { mode } = useContext(Ctx);
  return page ?? mode;
}

const readCookie = () => parseStatsMode(document.cookie.match(new RegExp(`(?:^|; )${STATS_MODE_COOKIE}=([^;]*)`))?.[1]);

/**
 * Chạy ngay ở đầu trang, trước khi hiện: trang dựng tĩnh chưa biết người xem chọn chế độ nào nên ghi lựa chọn (cookie) vào
 * <html data-mode>, globals.css theo đó hiện đúng nhãn trên nút chọn, không nháy.
 */
export const MODE_SCRIPT = `document.documentElement.dataset.mode=(document.cookie.match(/(?:^|; )${STATS_MODE_COOKIE}=(ranked|unranked|phantom)/)||[])[1]||"all"`;

/**
 * Giữ chế độ trận cho cả web. Mỗi trang có số liệu được dựng tĩnh sẵn mỗi chế độ một bản (src/app/m/[mode]), cookie quyết định nhận bản nào
 * (next.config.ts) → đổi chế độ chỉ cần ghi cookie rồi tải bản kia, máy chủ không phải tính gì.
 */
export function StatsModeProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [mode, setModeState] = useState<StatsMode>("all");
  const [pending, start] = useTransition();
  /** Bản trang đang hiện là của chế độ nào (null: trang không có số liệu) */
  const page = useRef<StatsMode | null>(null);
  const tries = useRef(0);

  const show = useCallback((m: StatsMode) => {
    document.documentElement.dataset.mode = m;
    setModeState(m);
  }, []);
  const reload = useCallback(() => {
    keepStateWhile(true);
    start(() => router.refresh());
  }, [router]);

  // Cookie là chuẩn. Trang đang hiện là bản của chế độ khác (đổi ở tab khác, bấm lùi, lần tải trước bị ngắt giữa chừng) thì tải lại,
  // tối đa 2 lần để không lặp mãi
  const check = useCallback(() => {
    const want = readCookie();
    show(want);
    if (!page.current || page.current === want) tries.current = 0;
    else if (tries.current++ < 2) reload();
  }, [show, reload]);
  const showing = useCallback(
    (m: StatsMode | null) => {
      page.current = m;
      if (m) check();
    },
    [check],
  );

  useEffect(() => {
    if (pending) return;
    keepStateWhile(false);
    check();
  }, [pending, check]);
  // Bấm lùi / tiến mà trình duyệt lấy nguyên trang cũ trong bộ nhớ ra
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => e.persisted && check();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [check]);

  const setMode = (m: StatsMode) => {
    if (m === mode) return;
    document.cookie = `${STATS_MODE_COOKIE}=${m}; path=/; max-age=31536000; samesite=lax`;
    show(m);
    reload();
  };
  return <Ctx.Provider value={{ mode, pending, setMode, showing }}>{children}</Ctx.Provider>;
}

/** Bọc trang có số liệu (src/app/m/[mode]/layout.tsx): báo bản trang này là của chế độ nào */
export function PageMode({ mode, children }: { mode: StatsMode; children: React.ReactNode }) {
  const { showing } = useContext(Ctx);
  useEffect(() => {
    showing(mode);
    return () => showing(null);
  }, [mode, showing]);
  return <PageCtx.Provider value={mode}>{children}</PageCtx.Provider>;
}

/** Đang đổi chế độ trận (chờ tải bản trang mới) */
export const useModePending = () => useContext(Ctx).pending;

/** Điện thoại: nút chọn chế độ nổi ở góc trên phải nội dung (đè lên ảnh tướng / cạnh tiêu đề trang), không chiếm dòng nào. Trên thanh tab dính (z-20), dưới thanh đầu trang (z-30). Trang không có số liệu theo chế độ thì ẩn */
export function StatsModeRow() {
  const path = publicPath(usePathname());
  if (/^\/(patches|admin|login)(\/|$)/.test(path)) return null;
  return (
    <div className="relative z-[25] h-0 sm:hidden">
      <StatsModeSwitch className="!absolute right-3 top-3 rounded-lg bg-black/55 backdrop-blur-md" />
    </div>
  );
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
        {/* Mọi nhãn, globals.css chỉ hiện nhãn đúng với <html data-mode> (xem MODE_SCRIPT) */}
        {STATS_MODES.map((m) => (
          <span key={m.id} data-mode-label={m.id}>
            {m.label}
          </span>
        ))}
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
