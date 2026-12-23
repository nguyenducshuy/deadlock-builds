"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { SearchEntry } from "@/app/api/search/route";
import { img } from "@/lib/img";
import { SEP, fold, hasAllWords } from "@/lib/searchText";
import type { Item } from "@/lib/types";
import { SLOT_STYLE } from "./ItemIcon";
import { AbilityTooltipCard, SoulIcon } from "./tooltips";
import { ItemTooltip } from "./ItemTooltip";
import { loadItems } from "@/lib/itemsClient";

const KIND: Record<SearchEntry["kind"], { label: string; color: string }> = {
  hero: { label: "Tướng", color: "var(--color-search-hero)" },
  item: { label: "Trang bị", color: "var(--color-search-item)" },
  ability: { label: "Kỹ năng", color: "var(--color-search-ability)" },
  patch: { label: "Cập nhật", color: "var(--color-search-patch)" },
};

// Tooltip xem trước: trang bị đầy đủ (một lần), kỹ năng theo từng tướng
let itemsP: Promise<Map<number, Item>> | null = null;
const heroP = new Map<number, Promise<Item[]>>();
function loadPreview(e: SearchEntry): Promise<Item | null> {
  if (e.kind === "item" && e.id != null) {
    itemsP ??= loadItems()
      .then((all) => new Map(all.map((i) => [i.id, i])))
      .catch((err) => {
        itemsP = null;
        throw err;
      });
    return itemsP.then((m) => m.get(e.id!) ?? null);
  }
  if (e.kind === "ability" && e.heroId != null && e.id != null) {
    let p = heroP.get(e.heroId);
    if (!p) {
      p = fetch(`/api/heroes/${e.heroId}/data/all`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d: { detail: { abilities: Item[] } }) => d.detail.abilities);
      p.catch(() => heroP.delete(e.heroId!));
      heroP.set(e.heroId, p);
    }
    return p.then((list) => list.find((a) => a.id === e.id) ?? null);
  }
  return Promise.resolve(null);
}

/** Khung tooltip bên cạnh danh sách (máy tính): của dòng đang chọn */
function Preview({ entry }: { entry: SearchEntry | undefined }) {
  const [shown, setShown] = useState<{ key: string; item: Item } | null>(null);
  const key = entry ? `${entry.kind}-${entry.id}` : "";
  useEffect(() => {
    if (!entry || entry.id == null) return;
    let alive = true;
    // Đợi một chút khi lướt nhanh qua nhiều dòng
    const t = setTimeout(() => {
      loadPreview(entry)
        .then((item) => alive && item && setShown({ key, item }))
        .catch(() => {});
    }, 60);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [entry, key]);
  // Dòng không có tooltip (tướng, bản cập nhật): để trống
  if (!entry || entry.id == null || !shown) return null;
  // Chưa tải xong tooltip mới thì giữ tooltip cũ (khỏi nháy / nhảy)
  return shown.item.abilityTooltip ? <AbilityTooltipCard ability={shown.item} /> : <ItemTooltip item={shown.item} />;
}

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
  if (hasAllWords(e.n + SEP + e.s, q)) return 4;
  if (e.t && hasAllWords(e.t, q)) return 5;
  return -1;
}

/** Ô tìm kiếm chung trên thanh menu: tướng, trang bị, kỹ năng, bản cập nhật. Phím tắt "/" hoặc Ctrl+K. */
export function GlobalSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  // Chuyển trang (vd: bấm ô trong cây nâng cấp ở khung xem trước) → đóng ô tìm kiếm
  const pathname = usePathname();
  useEffect(() => {
    setOpen(false);
    setQ("");
  }, [pathname]);
  const [q, setQ] = useState("");
  const [data, setData] = useState<SearchEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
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
    const opener = document.activeElement as HTMLElement | null;
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Esc đóng được dù đang đứng ở đâu; Tab chỉ đi vòng trong ô tìm kiếm, không lọt xuống trang bên dưới
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === "Escape") {
        setOpen(false);
        setQ("");
      }
      if (e.key !== "Tab" || !dialog.current) return;
      const stops = [...dialog.current.querySelectorAll<HTMLElement>("input, button:not([tabindex='-1']), a[href], [tabindex='0']")].filter((x) => x.getClientRects().length);
      const at = stops.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? stops.length - 1 : -1) : at < 0 || at === stops.length - 1 ? 0 : -1;
      if (next < 0) return;
      e.preventDefault();
      stops[next]?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      // Trả con trỏ bàn phím về chỗ cũ
      opener?.focus({ preventScroll: true });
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
    // Đang sửa build chưa lưu (HeroBuilds) thì được quyền giữ lại trang
    if (!window.dispatchEvent(new Event("app:leave", { cancelable: true }))) return;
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
            ref={dialog}
            className="fixed inset-0 z-[60] flex items-start justify-center gap-4 px-3 pt-[8vh]"
            role="dialog"
            aria-modal="true"
            aria-label="Tìm kiếm"
          >
            <button
              type="button"
              tabIndex={-1}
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
                    // Đang gõ dở bằng bộ gõ (IME): Enter / mũi tên thuộc về bộ gõ
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setSel((i) => Math.max(0, Math.min(i + 1, results.length - 1)));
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
                  const st = e.kind === "item" && e.slot ? SLOT_STYLE[e.slot] : null;
                  return (
                    <li key={`${e.kind}-${e.href}-${e.name}`}>
                      <button
                        type="button"
                        data-i={i}
                        onClick={() => go(e)}
                        onMouseMove={() => setSel(i)}
                        className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left ${i === sel ? "bg-white/[0.08]" : ""}`}
                      >
                        <span
                          className={
                            st
                              ? // Trang bị: y hệt ô trang bị ở trang build (viền + nền theo loại, bậc góc dưới phải)
                                `relative grid h-12 w-12 shrink-0 place-items-center rounded-md border ${st.border} ${st.bg}`
                              : "grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-md bg-black/40 ring-1 ring-white/10"
                          }
                        >
                          {e.image ? (
                            <img
                              src={img(e.image, st ? 96 : 64)}
                              alt=""
                              className={st ? "h-9 w-9 object-contain" : "h-full w-full object-contain"}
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
                          {st && e.tier ? (
                            <span className={`absolute bottom-0 right-0 rounded-tl rounded-br-md bg-black/75 px-1 text-[9px] font-black leading-[13px] ${st.text}`}>
                              {["I", "II", "III", "IV", "V"][e.tier - 1]}
                            </span>
                          ) : null}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-white">
                            {e.name}
                          </span>
                          <span className="block truncate text-xs text-text/50">
                            {e.sub}
                          </span>
                        </span>
                        {st ? (
                          // Trang bị: giá, bậc, loại như trong shop
                          <span className="flex shrink-0 flex-col items-end gap-0.5 leading-none">
                            {e.cost != null && (
                              <span className="flex items-center gap-1 text-[13px] font-bold text-souls">
                                <SoulIcon className="h-3 w-3" />
                                {e.cost.toLocaleString("vi-VN")}
                              </span>
                            )}
                            <span className={`text-[11px] font-bold uppercase tracking-wide ${st.text}`}>
                              {st.label}
                            </span>
                          </span>
                        ) : (
                          <span
                            className="shrink-0 text-[11px] font-bold uppercase tracking-wide"
                            style={{ color: k.color }}
                          >
                            {k.label}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            {/* Tooltip của dòng đang chọn (màn rộng) */}
            {/* Cột cố định 600px: danh sách không bị xô khi tooltip đổi / ẩn */}
            <div className="scroll-thin relative hidden max-h-[84vh] w-[600px] shrink-0 overflow-y-auto xl:block">
              <Preview entry={results[sel]} />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
