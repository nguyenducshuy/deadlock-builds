"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { SearchEntry } from "@/app/api/search/route";
import { img } from "@/lib/img";
import { fold, hasAllWords } from "@/lib/searchText";

const KIND: Record<SearchEntry["kind"], { label: string; color: string }> = {
  hero: { label: "Tướng", color: "#d8b36a" },
  item: { label: "Trang bị", color: "#e08a3c" },
  ability: { label: "Kỹ năng", color: "#9d7be0" },
  patch: { label: "Cập nhật", color: "#5fb8d0" },
};

let index: Promise<SearchEntry[]> | null = null;
const loadIndex = () =>
  (index ??= fetch("/api/search")
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .catch((e) => {
      index = null;
      throw e;
    }));

/** Điểm khớp: đầu tên > đầu một từ > chứa trong tên > chứa ở dòng phụ > đủ các từ > nội dung trang bị */
function score(e: { n: string; s: string; t: string }, q: string) {
  if (e.n.startsWith(q)) return 0;
  if (e.n.includes(` ${q}`)) return 1;
  if (e.n.includes(q)) return 2;
  if (e.s.includes(q)) return 3;
  if (hasAllWords(`${e.n} ${e.s}`, q)) return 4;
  if (e.t && hasAllWords(e.t, q)) return 5;
  return -1;
}

/** Ô tìm kiếm chung trên thanh menu: tướng, trang bị, kỹ năng, bản cập nhật. Phím tắt "/" hoặc Ctrl+K. */
export function GlobalSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [data, setData] = useState<SearchEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing =
        t &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable);
      if (
        (e.key === "/" && !typing) ||
        (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))
      ) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    setError(false);
    loadIndex()
      .then(setData)
      .catch(() => setError(true));
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const folded = useMemo(
    () => data?.map((e) => ({ e, n: fold(e.name), s: fold(e.sub), t: e.text ?? "" })) ?? [],
    [data],
  );
  const results = useMemo(() => {
    const query = fold(q.trim());
    if (!query) return [];
    return folded
      .map((x) => ({ x, sc: score(x, query) }))
      .filter((r) => r.sc >= 0)
      .sort((a, b) => a.sc - b.sc || a.x.n.length - b.x.n.length)
      .slice(0, 30)
      .map((r) => r.x.e);
  }, [folded, q]);

  useEffect(() => setSel(0), [q]);
  useEffect(() => {
    list.current
      ?.querySelector<HTMLElement>(`[data-i="${sel}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [sel]);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const go = (e: SearchEntry) => {
    close();
    router.push(e.href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Tìm kiếm (phím /)"
        className="flex shrink-0 items-center gap-2 rounded-lg p-2 text-muted ring-1 ring-inset ring-white/10 transition hover:bg-white/5 hover:text-text md:min-w-[180px] md:px-3 md:py-1.5"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="hidden text-sm md:inline">Tìm kiếm…</span>
        <kbd className="ml-auto hidden rounded bg-white/10 px-1.5 text-[11px] font-bold md:inline">
          /
        </kbd>
      </button>

      {open &&
        // Ra ngoài header: backdrop-blur của header làm "fixed" bị giới hạn trong thanh menu
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-start justify-center px-3 pt-[8vh]"
            role="dialog"
            aria-modal="true"
            aria-label="Tìm kiếm"
          >
            <button
              type="button"
              aria-label="Đóng"
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={close}
            />
            <div className="relative flex max-h-[80vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-[#141716] shadow-2xl ring-1 ring-white/15">
              <div className="flex items-center gap-2 border-b border-white/10 px-4">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0 text-muted"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  aria-hidden
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" strokeLinecap="round" />
                </svg>
                <input
                  ref={input}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") close();
                    else if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSel((i) => Math.min(i + 1, results.length - 1));
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setSel((i) => Math.max(i - 1, 0));
                    } else if (e.key === "Enter" && results[sel])
                      go(results[sel]);
                  }}
                  placeholder="Tướng, trang bị, kỹ năng, bản cập nhật…"
                  aria-label="Từ khoá"
                  className="h-14 min-w-0 flex-1 bg-transparent text-base text-white !outline-none placeholder:text-muted"
                />
                <button
                  type="button"
                  onClick={close}
                  className="rounded-md px-2 py-1 text-xs font-bold text-muted ring-1 ring-white/10 hover:text-white"
                >
                  Esc
                </button>
              </div>

              <ul ref={list} className="scroll-thin overflow-y-auto p-2">
                {error && (
                  <li className="p-4 text-sm text-text/60">
                    Chưa tải được dữ liệu tìm kiếm. Hãy thử lại.
                  </li>
                )}
                {!error && !data && (
                  <li className="p-4 text-sm text-text/60">Đang tải…</li>
                )}
                {data && !q.trim() && (
                  <li className="p-4 text-sm text-text/60">
                    Gõ tên tiếng Anh hoặc tiếng Việt (không dấu cũng được). Mũi
                    tên để chọn, Enter để mở.
                  </li>
                )}
                {data && q.trim() && !results.length && (
                  <li className="p-4 text-sm text-text/60">
                    Không thấy kết quả nào cho “{q.trim()}”.
                  </li>
                )}
                {results.map((e, i) => {
                  const k = KIND[e.kind];
                  return (
                    <li key={`${e.kind}-${e.href}-${e.name}`}>
                      <button
                        type="button"
                        data-i={i}
                        onClick={() => go(e)}
                        onMouseMove={() => setSel(i)}
                        className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left ${i === sel ? "bg-white/[0.08]" : ""}`}
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-md bg-black/40 ring-1 ring-white/10">
                          {e.image ? (
                            <img
                              src={img(e.image, 64)}
                              alt=""
                              className="h-full w-full object-contain"
                              loading="lazy"
                            />
                          ) : (
                            <span
                              className="text-[10px] font-bold"
                              style={{ color: k.color }}
                            >
                              {e.sub.slice(5, 10)}
                            </span>
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-white">
                            {e.name}
                          </span>
                          <span className="block truncate text-xs text-text/50">
                            {e.sub}
                          </span>
                        </span>
                        <span
                          className="shrink-0 text-[11px] font-bold uppercase tracking-wide"
                          style={{ color: k.color }}
                        >
                          {k.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
