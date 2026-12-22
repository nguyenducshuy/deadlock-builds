"use client";

import { useEffect, useMemo, useState } from "react";
import type { Item, Slot } from "@/lib/types";
import { useKeptState } from "./keptState";
import { ItemCard, ItemIndex } from "./ItemCard";
import { AndOrSwitch, ShopFilter, selectedGroups } from "./ShopFilter";
import { SoulIcon } from "./tooltips";
import { itemSlug } from "@/lib/slug";
import { SEP, fold, hasAllWords, itemSearchText } from "@/lib/searchText";
import { loadItems } from "@/lib/itemsClient";

const COLUMNS: { slot: Slot; title: string; vi: string; tagline: string; head: string; tab: string }[] = [
  {
    slot: "weapon",
    title: "Weapon",
    vi: "Vũ Khí",
    tagline: "Stock up!",
    head: "from-[#d17a26] via-[#a85a1c] to-[#7b4116]",
    tab: "bg-[#c06a22]",
  },
  {
    slot: "spirit",
    title: "Spirit",
    vi: "Phép",
    tagline: "Big deal!",
    head: "from-[#8b64cf] via-[#6a49a8] to-[#45306f]",
    tab: "bg-[#7651b5]",
  },
  {
    slot: "vitality",
    title: "Vitality",
    vi: "Phòng Thủ",
    tagline: "Feel good!",
    head: "from-[#74b545] via-[#548f31] to-[#335a21]",
    tab: "bg-[#5c9a35]",
  },
];

export function ItemShop({ items: lite }: { items: Item[] }) {
  // Trang chỉ gửi bản gọn; tooltip đầy đủ tải nền ngay sau khi trang hiện ra
  const [full, setFull] = useState<Map<number, Item> | null>(null);
  useEffect(() => {
    let off = false;
    loadItems()
      .then((all) => !off && setFull(new Map(all.map((i) => [i.id, i]))))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  const items = useMemo(
    () =>
      full
        ? lite.map((i) => {
            const f = full.get(i.id);
            return f ? { ...f, usage: i.usage } : i;
          })
        : lite,
    [lite, full],
  );
  const [query, setQuery] = useKeptState("shop-tim", "");
  const [sel, setSel] = useKeptState<Set<string>>("shop-loc", new Set());
  // Như công tắc VÀ / HOẶC trong shop của game; mặc định HOẶC
  const [andMode, setAndMode] = useKeptState("shop-va", false);
  const groups = useMemo(() => selectedGroups(sel), [sel]);
  const [mobileSlot, setMobileSlot] = useKeptState<Slot>("shop-cot", "weapon");

  const costs = useMemo(() => Array.from(new Set(items.map((i) => i.cost ?? 0))).sort((a, b) => a - b), [items]);
  const q = fold(query.trim());
  // Tên + chữ trong tooltip (bỏ dấu): tìm được theo công dụng, vd "giảm hồi máu"
  const texts = useMemo(() => new Map(items.map((i) => [i.id, [fold(i.name), fold(i.nameAlt), itemSearchText(i)].join(SEP)])), [items]);
  const hasGroup = (i: Item, g: { ids: string[] }) => (i.tooltip?.traits ?? []).some((t) => g.ids.includes(t));
  const matches = (i: Item) =>
    // Nhiều bộ lọc: HOẶC = khớp ít nhất một, VÀ = khớp tất cả (cả một nhóm được chọn tính là một bộ lọc)
    (!groups.length || (andMode ? groups.every((g) => hasGroup(i, g)) : groups.some((g) => hasGroup(i, g)))) &&
    (!q || hasAllWords(texts.get(i.id) ?? "", q));
  const filtering = Boolean(q || sel.size);

  // Rê chuột vào một trang bị: tooltip hiện cây nâng cấp cả dòng họ (cần danh sách theo tên)
  const index = useMemo(() => new Map(items.map((i) => [i.name, i])), [items]);
  const found = filtering ? items.filter(matches).length : items.length;

  return (
    <ItemIndex.Provider value={index}>
    <div className="space-y-4">
      <div className="paper relative z-20 flex lg:sticky lg:top-[72px] flex-wrap items-center gap-3 rounded-xl p-2.5 backdrop-blur-xl">
        <div className="relative min-w-0 flex-1 sm:max-w-md">
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            className="input !rounded-lg !py-2.5 !pl-9"
            placeholder="Tìm trang bị: tên Anh / Việt, hoặc công dụng (Choáng, Hồi Máu…)"
            aria-label="Tìm trang bị"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <ShopFilter value={sel} onChange={setSel} />
        {groups.length > 1 && <AndOrSwitch and={andMode} onChange={setAndMode} />}
        {filtering && (
          <span className="flex items-center gap-2 text-sm text-text/70">
            {found} kết quả
            {sel.size > 0 && <span className="hidden max-w-[260px] truncate text-text/50 xl:inline">· {groups.map((g) => g.label).join(andMode ? " + " : ", ")}</span>}
            <button
              type="button"
              className="text-gold hover:underline"
              onClick={() => {
                setQuery("");
                setSel(new Set());
              }}
            >
              Xoá lọc
            </button>
          </span>
        )}
        <div className="flex gap-1 lg:hidden">
          {COLUMNS.map((c) => (
            <button
              key={c.slot}
              type="button"
              onClick={() => setMobileSlot(c.slot)}
              className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
                mobileSlot === c.slot ? `${c.tab} text-white shadow` : "bg-white/5 text-muted"
              }`}
            >
              {c.vi}
            </button>
          ))}
        </div>
      </div>

      <div className="paper overflow-hidden rounded-2xl">
        {/* Tiêu đề cột như shop trong game */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {COLUMNS.map((c) => (
            <div
              key={c.slot}
              className={`relative overflow-hidden bg-gradient-to-br ${c.head} ${c.slot === mobileSlot ? "block" : "hidden"} px-5 py-3 lg:block`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(255,255,255,0.2),transparent_60%)]" />
              <div className="relative flex items-baseline justify-between gap-2">
                <span className="font-display text-3xl italic text-white drop-shadow">{c.title}</span>
                <span className="text-sm font-semibold italic text-white/70">{c.tagline}</span>
              </div>
              <span className="relative text-xs font-semibold uppercase tracking-widest text-white/70">{c.vi}</span>
            </div>
          ))}
        </div>

        {/* Từng bậc giá tách riêng như shop trong game: dòng tiêu đề "Bậc I · 800" kẻ ngang hết bảng */}
        {/* Đang lọc / tìm: như shop trong game, chỉ hiện đúng món khớp, hàng bậc không còn món nào thì ẩn luôn (khung thu gọn) */}
        {filtering && found === 0 && <p className="px-4 py-10 text-center text-sm text-text/60">Không có trang bị nào khớp bộ lọc.</p>}
        {costs.map((cost, ti) => {
          const lists = Object.fromEntries(
            COLUMNS.map((c) => [c.slot, items.filter((i) => i.slot === c.slot && (i.cost ?? 0) === cost && (!filtering || matches(i)))]),
          ) as Record<Slot, Item[]>;
          if (!COLUMNS.some((c) => lists[c.slot].length)) return null;
          // Điện thoại chỉ hiện một cột: cột đó trống thì ẩn cả hàng (màn rộng vẫn hiện vì cột khác có món)
          const mobileEmpty = !lists[mobileSlot].length;
          return (
          <section key={cost} className={`pb-2 pt-1 ${ti % 2 ? "bg-black/[0.12]" : ""} ${mobileEmpty ? "hidden lg:block" : ""}`}>
            <div className="flex items-center gap-3 px-4 pb-1 pt-4">
              <span className="font-display text-sm uppercase tracking-widest text-text/55">Bậc {["I", "II", "III", "IV", "V"][ti] ?? ti + 1}</span>
              <span className="flex items-center gap-1.5 font-display text-2xl leading-none text-souls">
                <SoulIcon className="h-4 w-4" />
                {cost.toLocaleString("vi-VN")}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-white/25 to-white/[0.04]" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3">
            {COLUMNS.map((c) => (
              <div
                key={c.slot}
                className={`${c.slot === mobileSlot ? "grid" : "hidden"} grid-cols-4 content-start gap-x-2.5 gap-y-3 p-3 pr-4 sm:grid-cols-6 lg:grid-cols-4 lg:grid lg:border-l lg:border-white/5`}
              >
                {lists[c.slot].map((item) => (
                  <ItemCard key={item.id} item={item} href={`/items/${itemSlug(item.name)}`} />
                ))}
              </div>
            ))}
            </div>
          </section>
          );
        })}
      </div>
    </div>
    </ItemIndex.Provider>
  );
}
