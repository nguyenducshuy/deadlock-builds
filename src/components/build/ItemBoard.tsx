"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import { BOARD_COLS, BOARD_ROW, type Item, type ItemGroup, type Slot, type UsageStat } from "@/lib/types";
import { Hover } from "../Hover";
import { SLOT_STYLE } from "../ItemIcon";
import { ItemTile as ItemCardTile, winColor } from "../ItemCard";
import { ItemHover, ItemTooltip } from "../ItemTooltip";
import { SoulIcon } from "../tooltips";
import { games } from "@/lib/usage";
import { arrange, layoutBoard } from "@/lib/boardFit";
import { statsModeDesc } from "@/lib/statsMode";
import { useStatsMode } from "../StatsMode";
import { BOX_COLORS, boxColorHex } from "@/lib/boxColors";

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase();

/** Build cũ chưa có vị trí khung → xếp 3 khung một hàng */
export function withLayout(groups: Partial<ItemGroup>[]): ItemGroup[] {
  return groups.map((g, i) => ({
    id: g.id ?? `g${i}`,
    name: g.name ?? `Khung ${i + 1}`,
    note: g.note ?? "",
    items: g.items ?? [],
    imbue: g.imbue ?? {},
    sell: g.sell ?? [],
    itemNotes: g.itemNotes ?? {},
    ...(g.color ? { color: g.color } : {}),
    x: g.x ?? (i % 3) * 4,
    y: g.y ?? Math.floor(i / 3) * 5,
    w: g.w ?? 4,
    h: g.h ?? 5,
  }));
}

/** Icon kỹ năng tròn (giống bảng nâng kỹ năng), có số chiêu 1–4 ở góc như phím trong game */
function AbilityDot({ ability, slot, className = "h-5 w-5", big = false }: { ability?: Item; slot: number; className?: string; big?: boolean }) {
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full ability-dot ring-1 ring-black/60 ${className}`}>
      {ability?.image && <img src={img(ability.image, 64)} alt="" className="h-[65%] w-[65%] object-contain" />}
      <span
        className={`absolute rounded bg-black/85 font-black text-white ${
          big ? "-bottom-1 -right-1.5 px-1 text-[11px] leading-[15px]" : "-bottom-1 -right-1.5 px-[3px] text-[9px] leading-[12px]"
        }`}
      >
        {slot + 1}
      </span>
    </span>
  );
}

/** Dòng "Phù phép cho: [icon] Tên (English) · Chiêu N" đặt trên tooltip trang bị */
function ImbueBanner({ ability, slot, heroColor }: { ability?: Item; slot: number; heroColor: string | null }) {
  return (
    <div
      className="mb-1.5 flex items-center gap-2 rounded-lg border border-imbue/60 bg-[#221c3a] px-3 py-2 text-sm shadow-lg"
      style={heroColor ? ({ "--hero": heroColor } as React.CSSProperties) : undefined}
    >
      <span className="shrink-0 font-bold text-imbue-text">Phù phép cho:</span>
      <AbilityDot ability={ability} slot={slot} className="h-7 w-7" big />
      <span className="min-w-0 truncate">
        <b className="text-white">{ability?.name ?? `Chiêu ${slot + 1}`}</b>
        {ability?.nameAlt && <span className="text-text/60"> ({ability.nameAlt})</span>}
      </span>
      <span className="ml-auto shrink-0 rounded bg-black/40 px-1.5 text-xs font-bold text-white">Chiêu {slot + 1}</span>
    </div>
  );
}

const isImbue = (i: Item) => Boolean(i.tooltip?.imbue);

/** Giỏ hàng trắng trong vòng đỏ: bán khi hết ô trang bị (như trong game) */
function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2.5 3.5h3l2.2 11h10.6l2.2-8H7" />
      <circle cx="9.5" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19.5" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Đồng hồ giờ mua đề xuất: giờ mua trung bình của tướng theo chế độ trận đang chọn */
function BuyTime({ min }: { min: string }) {
  const statsMode = useStatsMode();
  return (
    <span
      title={`Mua vào khoảng phút ${min} của trận\nGiờ mua trung bình của tướng (${statsModeDesc(statsMode)})`}
      className="flex items-center gap-1 whitespace-nowrap rounded-full bg-souls/12 px-1.5 py-px text-[10.5px] font-bold leading-[15px] text-souls ring-1 ring-inset ring-souls/30"
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
      {min} phút
    </span>
  );
}

/** Ngăn cú bấm trong ô (nhập giờ, bật/tắt bán) mở bảng chọn trang bị của khung */
const stop = (e: React.SyntheticEvent) => e.stopPropagation();

function ItemTile({
  item,
  imbueSlot,
  abilities,
  heroColor,
  time,
  sell,
  note,
  onRemove,
  onToggleSell,
  picked,
  onPick,
  dnd,
}: {
  /** Admin: món đang chọn để sửa ở bảng bên phải */
  picked?: boolean;
  onPick?: () => void;
  /** Admin: kéo icon để đổi thứ tự / chuyển khung; thả lên ô này = chèn trước nó */
  dnd?: { onStart: () => void; onEnd: () => void; onDrop: () => void; over: boolean; onOver: (on: boolean) => void };
  item: Item;
  /** Ô kỹ năng được phù phép (chỉ với trang bị phù phép) */
  imbueSlot?: number;
  abilities: Item[];
  heroColor: string | null;
  /** Giờ mua đề xuất (phút, giờ mua trung bình của tướng theo chế độ trận đang chọn) */
  time?: string | null;
  /** Bán khi hết ô trang bị */
  sell?: boolean;
  /** Chú thích của người làm build cho món này */
  note?: string;
  onRemove?: () => void;
  onToggleSell?: () => void;
}) {
  const ability = imbueSlot == null ? undefined : abilities[imbueSlot];
  const tile = (
    <div
      onClick={
        onPick &&
        ((e) => {
          stop(e);
          onPick();
        })
      }
      className={`group/tile relative flex w-[60px] shrink-0 snap-start sm:w-[76px] flex-col items-center gap-1.5 rounded-md ${
        dnd?.over ? "shadow-[-5px_0_0_-2px_var(--color-gold)]" : ""
      } ${picked ? "bg-gold/15 outline-2 outline-offset-2 outline-gold" : ""}`}
      onDragOver={
        dnd &&
        ((e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onOver(true);
        })
      }
      onDragLeave={dnd && (() => dnd.onOver(false))}
      onDrop={
        dnd &&
        ((e) => {
          e.preventDefault();
          e.stopPropagation();
          dnd.onDrop();
        })
      }
    >
      <div
        draggable={Boolean(dnd)}
        onDragStart={
          dnd &&
          ((e) => {
            e.stopPropagation();
            e.dataTransfer.effectAllowed = "move";
            e.dataTransfer.setData("text/plain", String(item.id));
            dnd.onStart();
          })
        }
        onDragEnd={dnd && (() => dnd.onEnd())}
        title={dnd ? "Bấm để sửa món · kéo để đổi thứ tự / chuyển sang khung khác" : undefined}
        className={`@container relative w-full ${dnd ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {/* Thẻ trang bị dùng chung (ảnh + tên + dải bậc góc trên phải) như ở Meta / trang tướng; số liệu xem trong tooltip */}
        <ItemCardTile item={item} showTier draggable={false} />

        {/* Góc trên trái: kỹ năng được phù phép + số chiêu */}
        {isImbue(item) && imbueSlot != null && (
          <span className="absolute -left-2 -top-2 z-20" title={`Phù phép cho chiêu ${imbueSlot + 1}${ability ? `: ${ability.name}` : ""}`}>
            <AbilityDot ability={ability} slot={imbueSlot} className="h-6 w-6" big />
          </span>
        )}
        {isImbue(item) && imbueSlot == null && onRemove && (
          <span
            className="absolute -left-1.5 -top-1.5 z-20 grid h-5 w-5 animate-pulse place-items-center rounded-full bg-imbue text-[11px] font-black text-white ring-1 ring-black/60"
            title="Chưa chọn kỹ năng phù phép — bấm khung để chọn"
          >
            ?
          </span>
        )}
        {/* Góc dưới trái: bán khi hết ô (admin bấm để bật/tắt) */}
        {(sell || onToggleSell) && (
          <button
            type="button"
            disabled={!onToggleSell}
            onClick={(e) => {
              stop(e);
              onToggleSell?.();
            }}
            onPointerDown={stop}
            title={sell ? "Bán khi hết ô trang bị" : "Đánh dấu: bán khi hết ô trang bị"}
            aria-label={sell ? `Bỏ đánh dấu bán ${item.name}` : `Đánh dấu bán ${item.name}`}
            aria-pressed={Boolean(sell)}
            className={`absolute -bottom-1 -left-1.5 z-20 grid h-[18px] w-[18px] place-items-center rounded-full ring-2 ring-black/70 ${
              sell
                ? "bg-sell text-white shadow-[0_0_6px_rgba(216,57,43,0.7)]"
                : "hidden bg-black/75 text-text/50 hover:text-white group-hover/tile:grid"
            } ${onToggleSell ? "cursor-pointer" : "cursor-default"}`}
          >
            <CartIcon />
          </button>
        )}
      </div>
      {/* Giờ mua đề xuất: giờ TB của tướng theo chế độ trận đang chọn, không có số liệu thì không hiện */}
      {time && <BuyTime min={time} />}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Bỏ ${item.name}`}
          className="absolute -right-1 -top-1 z-20 hidden h-5 w-5 place-items-center rounded-full bg-danger text-xs font-bold text-white group-hover/tile:grid"
        >
          ×
        </button>
      )}
    </div>
  );
  const imbueBanner = isImbue(item) && imbueSlot != null;
  return (
    <Hover
      content={
        imbueBanner || sell || note ? (
          <div className="w-[460px] max-w-[calc(100vw-16px)]">
            {imbueBanner && <ImbueBanner ability={ability} slot={imbueSlot} heroColor={heroColor} />}
            {note && (
              <div className="mb-1.5 rounded-lg border border-gold/35 bg-[#1d1a12] px-3 py-2 text-sm leading-snug whitespace-pre-line text-text shadow-lg [overflow-wrap:anywhere]">{note}</div>
            )}
            {sell && (
              <div className="mb-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-white/15 bg-[#171b1a] px-3 py-2 text-sm font-semibold shadow-lg">
                <span className="flex items-center gap-1.5 text-[#ff8a7a]">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-sell text-white">
                    <CartIcon />
                  </span>
                  Bán khi hết ô trang bị
                </span>
              </div>
            )}
            <ItemTooltip item={item} />
          </div>
        ) : (
          <ItemTooltip item={item} />
        )
      }
      tapToOpen={!onRemove}
      // Tooltip chung của trang bị: nút ghim góc trên phải khi rê chuột; khi sửa, góc đó là nút × bỏ món → ghim xuống dưới nút ×
      pinnable
      pinClassName={onRemove ? "-right-1 top-5" : undefined}
    >
      {tile}
    </Hover>
  );
}

/** Khung tuỳ chọn / khắc chế (Trận dài, các khung Chống, Tuỳ chọn): không tính vào tiền của lối build */
const OPTIONAL_BOX = new Set(["alt", "antiheal", "spiritres", "bulletres", "cleanse", "opt"]);

/**
 * Tiền từng khung theo thứ tự mua (trên → dưới, trái → phải). Món nâng từ mảnh đã mua trước đó
 * chỉ trả phần chênh, mảnh đó bị dùng hết. phase = tiền mua đủ khung, total = cộng dồn tới hết khung.
 * Chỉ khung chính (Đầu / Giữa / Cuối trận) được cộng dồn; khung phụ chỉ có tiền riêng của khung
 * (trừ mảnh đã mua ở khung chính) và total = null.
 */
function phaseCosts(groups: ItemGroup[], itemMap: Map<number, Item>) {
  const byName = new Map([...itemMap.values()].map((i) => [i.name, i]));
  const owned = new Set<number>();
  const out = new Map<string, { phase: number; total: number | null }>();
  const buy = (g: ItemGroup, have: Set<number>) => {
    let phase = 0;
    for (const id of g.items) {
      const it = itemMap.get(id);
      if (!it) continue;
      let c = it.cost ?? 0;
      for (const comp of it.tooltip?.components ?? []) {
        const part = byName.get(comp.name);
        if (part && have.delete(part.id)) c -= part.cost ?? 0;
      }
      have.add(id);
      phase += Math.max(0, c);
    }
    return phase;
  };
  const sorted = [...groups].sort((a, b) => a.y - b.y || a.x - b.x);
  let total = 0;
  for (const g of sorted) {
    if (OPTIONAL_BOX.has(g.id)) continue;
    const phase = buy(g, owned);
    total += phase;
    out.set(g.id, { phase, total });
  }
  for (const g of sorted) if (OPTIONAL_BOX.has(g.id)) out.set(g.id, { phase: buy(g, new Set(owned)), total: null });
  return out;
}
const SPLIT_MAX = 30000;
const SPLIT: { slot: Slot; label: string; color: string }[] = [
  { slot: "weapon", label: "Súng", color: "var(--color-weapon-text)" },
  { slot: "vitality", label: "Trâu", color: "var(--color-vitality-text)" },
  { slot: "spirit", label: "Phép", color: "var(--color-spirit-text)" },
];

/** Tiền đổ vào từng loại đồ (món ghép từ mảnh chỉ tính phần chênh, mảnh đã tính khi mua) */
function spendBySlot(groups: ItemGroup[], itemMap: Map<number, Item>) {
  const byName = new Map([...itemMap.values()].map((i) => [i.name, i]));
  const owned = new Set<number>();
  const sum: Record<Slot, number> = { weapon: 0, vitality: 0, spirit: 0 };
  for (const g of [...groups].sort((a, b) => a.y - b.y || a.x - b.x)) {
    if (OPTIONAL_BOX.has(g.id)) continue;
    for (const id of g.items) {
      const it = itemMap.get(id);
      if (!it?.slot) continue;
      let c = it.cost ?? 0;
      for (const comp of it.tooltip?.components ?? []) {
        const part = byName.get(comp.name);
        if (part && owned.delete(part.id)) c -= part.cost ?? 0;
      }
      owned.add(id);
      sum[it.slot] += Math.max(0, c);
    }
  }
  return sum;
}

/** Thanh chi tiêu theo loại đồ của build (giống "Damage Split" trong game), tối đa 30k mỗi thanh */
function SpendSplit({ groups, itemMap }: { groups: ItemGroup[]; itemMap: Map<number, Item> }) {
  const sum = spendBySlot(groups, itemMap);
  const total = sum.weapon + sum.vitality + sum.spirit;
  if (!total) return null;
  return (
    <div
      className="mb-3 w-full max-w-sm rounded-lg border border-white/10 bg-[#141716] px-3 py-2.5"
      title="Tiền đổ vào từng loại đồ của lối build (không tính khung tuỳ chọn và khắc chế). Thanh đầy = 30.000"
    >
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-bold text-text/80">Chi tiêu theo loại đồ</span>
        <span className="flex items-center gap-1 text-xs font-bold text-souls">
          <SoulIcon className="h-3 w-3" />
          {total.toLocaleString("vi-VN")}
        </span>
      </div>
      <div className="space-y-1.5">
        {SPLIT.map((s) => (
          <div key={s.slot} className="flex items-center gap-2 text-xs">
            <span className="w-9 shrink-0 font-semibold" style={{ color: s.color }}>
              {s.label}
            </span>
            <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#2a2550]">
              <span
                className="block h-full rounded-full"
                style={{ width: `${Math.min(100, (sum[s.slot] / SPLIT_MAX) * 100)}%`, background: s.color }}
              />
            </span>
            <span className="w-12 shrink-0 text-right tabular-nums text-text/70">{sum[s.slot] ? `${(sum[s.slot] / 1000).toFixed(1).replace(".", ",")}k` : "0"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { arrange };

/** Màu viền trên của khung theo mục đích (khung đề xuất), khung khác viền trung tính */
const ACCENT: Record<string, string> = {
  lane: "#78b84a",
  farm: "#4fb3a0",
  mid: "#d8b36a",
  late: "#e3913b",
  alt: "#b47fe6",
  antiheal: "#e0604f",
  spiritres: "#9d8cff",
  bulletres: "#f0a55a",
  cleanse: "#7fd1ff",
};
// Màu admin chọn; chưa chọn thì theo id khung đề xuất: lane, farm, mid-*, late, late-surv, alt, khắc chế
const accentOf = (g: ItemGroup) => boxColorHex(g.color) ?? ACCENT[g.id] ?? ACCENT[g.id.split("-")[0]] ?? "rgb(255 255 255 / 0.12)";

/** Hàng chọn màu viền khung (hiện dưới đầu khung khi bấm chấm màu) */
function ColorRow({ value, onPick }: { value?: string; onPick: (c: string | undefined) => void }) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5 border-b border-white/5 bg-black/30 px-2 py-1.5"
      onClick={stop}
      onPointerDown={stop}
      role="radiogroup"
      aria-label="Màu viền khung"
    >
      {BOX_COLORS.map((c) => (
        <button
          key={c.id}
          type="button"
          role="radio"
          aria-checked={value === c.id}
          title={c.label}
          aria-label={c.label}
          onClick={() => onPick(c.id)}
          className={`h-4 w-4 rounded-full ring-1 ring-inset ring-white/25 ${value === c.id ? "outline-2 outline-offset-1 outline-white" : "hover:scale-110"}`}
          style={{ background: c.id === "none" ? "repeating-linear-gradient(45deg,#444 0 3px,#222 3px 6px)" : c.hex }}
        />
      ))}
      <button
        type="button"
        role="radio"
        aria-checked={value == null}
        onClick={() => onPick(undefined)}
        title="Theo loại khung đề xuất (đi lane xanh lá, cuối trận cam…), khung tự tạo không màu"
        className={`rounded px-1 text-[11px] ${value == null ? "bg-white/15 text-white" : "text-text/50 hover:text-white"}`}
      >
        Tự động
      </button>
    </div>
  );
}

/** base: bảng lúc bắt đầu kéo — mỗi lần chuột di chuyển xếp lại từ đây nên khung bị đẩy sẽ về chỗ cũ khi kéo lui */
/** Nguồn kéo: bảng chọn trang bị bên phải (không phải một khung) */
const PICKER = "__picker__";

type Drag = { id: string; mode: "move" | "resize"; sx: number; sy: number; g: ItemGroup; base: ItemGroup[]; colW: number };

/**
 * Bảng khung trang bị. Người xem: chỉ xem. Admin: kéo tiêu đề để dời khung, kéo góc phải dưới để đổi
 * kích thước, bấm khung để mở bảng chọn trang bị bên phải.
 */
export function ItemBoard({
  groups,
  items,
  abilities,
  heroColor,
  usage,
  onChange,
}: {
  groups: ItemGroup[];
  items: Item[] | null;
  /** 4 kỹ năng của tướng — để chọn/hiện kỹ năng được phù phép */
  abilities: Item[];
  heroColor: string | null;
  /** Số liệu mua trang bị của tướng (tỉ lệ mua, giờ mua trung bình) — admin dùng để điền giờ, chọn món */
  usage?: Record<number, UsageStat>;
  onChange?: (groups: ItemGroup[]) => void;
}) {
  const edit = Boolean(onChange);
  const boardRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  // Vừa kéo xong thì cú "click" khi thả chuột không mở bảng chọn trang bị
  const dragged = useRef(false);
  const [selected, setSelected] = useState<string | null>(null);
  /** Khung đang mở hàng chọn màu viền */
  const [coloring, setColoring] = useState<string | null>(null);
  /** Món đang chọn để sửa (giờ, bán, phù phép, chú thích, chuyển khung) */
  const [picked, setPicked] = useState<number | null>(null);
  const itemMap = useMemo(() => new Map((items ?? []).map((i) => [i.id, i])), [items]);
  const costs = useMemo(() => phaseCosts(groups, itemMap), [groups, itemMap]);
  /**
   * Số hàng lưới mỗi khung cần để hiện hết món ở bề ngang hiện tại (đo trên trang, chỉ khi sửa trên máy tính).
   * Khung thấp hơn số này thì được giãn ra khi hiện (không lưu), để món không bị che / phải cuộn —
   * kể cả khi bảng chọn đồ mở làm bảng hẹp lại, món xuống dòng.
   */
  const [need, setNeed] = useState<Record<string, number>>({});
  const view = useMemo(() => {
    if (!edit) return groups;
    const grown = groups.map((g) => (need[g.id] > g.h ? { ...g, h: need[g.id] } : g));
    // Không giữ cố định khung đang kéo: khung giãn ra phải đẩy khung bên dưới, không bị đẩy xuống dưới khung đó
    return grown.some((g, i) => g !== groups[i]) ? arrange(grown) : groups;
  }, [edit, groups, need]);
  const rows = Math.max(0, ...view.map((g) => g.y + g.h)) + (edit ? 3 : 0);

  // ----- Hoàn tác / làm lại: lưu các bảng trước đó; gõ chữ liên tục trong một ô chỉ tính một bước -----
  const past = useRef<ItemGroup[][]>([]);
  const future = useRef<ItemGroup[][]>([]);
  const lastKey = useRef<{ key: string; at: number } | null>(null);
  const [, bump] = useState(0);
  const groupsRef = useRef(groups);
  groupsRef.current = groups;
  const commit = (next: ItemGroup[], key?: string) => {
    const now = Date.now();
    const merge = key && lastKey.current?.key === key && now - lastKey.current.at < 1500;
    lastKey.current = key ? { key, at: now } : null;
    if (!merge) {
      past.current.push(groupsRef.current);
      if (past.current.length > 100) past.current.shift();
      future.current = [];
      bump((x) => x + 1);
    }
    onChange?.(next);
  };
  const undo = () => {
    const prev = past.current.pop();
    if (!prev) return;
    future.current.push(groupsRef.current);
    lastKey.current = null;
    bump((x) => x + 1);
    onChange?.(prev);
  };
  const redo = () => {
    const next = future.current.pop();
    if (!next) return;
    past.current.push(groupsRef.current);
    lastKey.current = null;
    bump((x) => x + 1);
    onChange?.(next);
  };

  const update = (id: string, patch: Partial<ItemGroup>, key?: string) =>
    commit(
      groups.map((g) => (g.id === id ? { ...g, ...patch } : g)),
      key,
    );

  /** Giờ mua trung bình của tướng (phút nguyên, tối thiểu 1) — giống build đề xuất */
  const avgMin = (id: number) => {
    const s = usage?.[id]?.buy;
    return s == null ? null : String(Math.max(1, Math.round(s / 60)));
  };

  /** Xếp món trong từng khung theo giờ mua (món chưa có giờ giữ thứ tự, đứng sau) */
  const sortByTime = () => {
    const num = (id: number) => usage?.[id]?.buy ?? Infinity;
    const next = groups.map((g) => ({
      ...g,
      items: g.items
        .map((id, i) => ({ id, i, t: num(id) }))
        .sort((a, b) => a.t - b.t || a.i - b.i)
        .map((x) => x.id),
    }));
    if (next.some((g, i) => g.items.join() !== groups[i].items.join())) commit(next);
  };

  /** Số hàng lưới khung cần: từ đỉnh khung tới đáy món thấp nhất + lề dưới vùng món + viền + 8px khe giữa các khung */
  const needRows = (box: HTMLElement) => {
    const body = box.querySelector<HTMLElement>("[data-box-body]");
    if (!body) return null;
    const top = box.getBoundingClientRect().top;
    const kids = [...body.children].map((c) => c.getBoundingClientRect().bottom + body.scrollTop);
    // Khung trống giữ chỗ cho một hàng món
    const bottom = kids.length ? Math.max(...kids) : body.getBoundingClientRect().top + 60;
    const px = bottom - top + parseFloat(getComputedStyle(body).paddingBottom) + 2 + 8;
    return Math.max(2, Math.ceil(px / BOARD_ROW));
  };

  const measure = useRef(() => {});
  measure.current = () => {
    const board = boardRef.current;
    if (!edit || !board || !matchMedia("(min-width: 768px)").matches) return;
    const next: Record<string, number> = {};
    for (const box of board.querySelectorAll<HTMLElement>("[data-box]")) {
      const n = needRows(box);
      if (n) next[box.dataset.box!] = n;
    }
    setNeed((old) => {
      const ka = Object.keys(old);
      const kb = Object.keys(next);
      return ka.length === kb.length && kb.every((k) => old[k] === next[k]) ? old : next;
    });
  };
  // Đo lại sau mỗi lần vẽ (thêm / bớt món, sửa chú thích) và khi bảng đổi bề ngang
  useLayoutEffect(() => measure.current());
  useEffect(() => {
    const board = boardRef.current;
    if (!edit || !board) return;
    const ro = new ResizeObserver(() => measure.current());
    ro.observe(board);
    return () => ro.disconnect();
  }, [edit]);

  /**
   * Chỉnh chiều cao từng khung cho vừa khít các món bên trong (đo trên bảng đang hiện, giữ bề ngang),
   * rồi dồn bảng lại cho hết chỗ trống / chồng lấn. Trả về số khung đổi cỡ.
   */
  const fitBoxes = () => {
    const board = boardRef.current;
    if (!board) return 0;
    let changed = 0;
    const next = groups.map((g) => {
      const box = board.querySelector<HTMLElement>(`[data-box="${CSS.escape(g.id)}"]`);
      const h = box && needRows(box);
      if (!h || h === g.h) return g;
      changed++;
      return { ...g, h };
    });
    const arranged = arrange(next);
    if (changed || arranged.some((g, i) => g.y !== groups[i].y)) commit(arranged);
    return changed;
  };

  const pickedGroup = picked == null ? null : groups.find((g) => g.id === selected && g.items.includes(picked)) ?? groups.find((g) => g.items.includes(picked)) ?? null;
  const removeItem = (g: ItemGroup, id: number) => {
    const key = String(id);
    const omit = <T,>(r: Record<string, T> | undefined) => Object.fromEntries(Object.entries(r ?? {}).filter(([k]) => k !== key));
    update(g.id, { items: g.items.filter((x) => x !== id), imbue: omit(g.imbue), itemNotes: omit(g.itemNotes), sell: g.sell?.filter((x) => x !== id) });
    if (picked === id) setPicked(null);
  };
  /** Đổi chỗ món đang chọn sang trái / phải trong khung */
  const shift = (g: ItemGroup, id: number, dir: -1 | 1) => {
    const i = g.items.indexOf(id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= g.items.length) return;
    const list = [...g.items];
    [list[i], list[j]] = [list[j], list[i]];
    update(g.id, { items: list });
  };

  // Phím tắt khi sửa: Ctrl+Z / Ctrl+Shift+Z (Ctrl+Y) · món đang chọn: ← → đổi chỗ, Delete bỏ, Esc thôi chọn
  const keys = useRef<(e: KeyboardEvent) => void>(() => {});
  keys.current = (e) => {
    const t = e.target as HTMLElement | null;
    const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
    const mod = e.ctrlKey || e.metaKey;
    if (mod && !typing && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
      return;
    }
    if (mod && !typing && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
      return;
    }
    if (typing || mod || picked == null || !pickedGroup) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      shift(pickedGroup, picked, e.key === "ArrowLeft" ? -1 : 1);
    } else if (e.key === "Delete" || e.key === "Backspace") {
      e.preventDefault();
      removeItem(pickedGroup, picked);
    } else if (e.key === "Escape") setPicked(null);
  };
  useEffect(() => {
    if (!edit) return;
    const on = (e: KeyboardEvent) => keys.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [edit]);

  const addBox = () => {
    const id = `g${Date.now().toString(36)}`;
    const y = Math.max(0, ...groups.map((g) => g.y + g.h));
    commit([...groups, { id, name: "Khung mới", note: "", items: [], x: 0, y, w: 4, h: 4 }]);
    setSelected(id);
    setPicked(null);
  };

  const [notice, setNotice] = useState("");
  const noticeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const flash = (m: string) => {
    setNotice(m);
    clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 3000);
  };

  const start = (e: React.PointerEvent, g: ItemGroup, mode: Drag["mode"]) => {
    // Điện thoại: khung xếp dọc, không kéo thả (để còn cuộn trang)
    if (!edit || !boardRef.current || !matchMedia("(min-width: 768px)").matches) return;
    e.preventDefault();
    e.stopPropagation();
    dragged.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    // Kéo từ bảng đang hiện (khung đã giãn vừa món), không phải chiều cao đã lưu — nếu không, khung giãn sẽ chồng lên khung đang kéo
    const vg = view.find((x) => x.id === g.id) ?? g;
    drag.current = { id: g.id, mode, sx: e.clientX, sy: e.clientY, g: vg, base: view, colW: boardRef.current.clientWidth / BOARD_COLS };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const dx = Math.round((e.clientX - d.sx) / d.colW);
    const dy = Math.round((e.clientY - d.sy) / BOARD_ROW);
    const g = d.g;
    const patch =
      d.mode === "move"
        ? { x: Math.min(BOARD_COLS - g.w, Math.max(0, g.x + dx)), y: Math.max(0, g.y + dy) }
        : { w: Math.min(BOARD_COLS - g.x, Math.max(2, g.w + dx)), h: Math.max(2, g.h + dy) };
    const next = arrange(
      d.base.map((x) => (x.id === d.id ? { ...x, ...patch } : x)),
      d.id,
    );
    if (next.every((n, i) => (["x", "y", "w", "h"] as const).every((k) => n[k] === groups[i]?.[k]))) return;
    // Cả lần kéo là một bước hoàn tác
    if (!dragged.current) {
      past.current.push(d.base);
      future.current = [];
      lastKey.current = null;
      bump((x) => x + 1);
    }
    dragged.current = true;
    onChange?.(next.map((n, i) => ({ ...groups[i], x: n.x, y: n.y, w: n.w, h: n.h })));
  };
  const end = () => (drag.current = null);

  // Kéo thả trang bị: đổi thứ tự trong khung hoặc chuyển sang khung khác (kèm giờ mua, phù phép, đánh dấu bán)
  const itemDrag = useRef<{ from: string; id: number } | null>(null);
  const [dropAt, setDropAt] = useState<string | null>(null);
  const moveItem = (toId: string, beforeId?: number) => {
    const d = itemDrag.current;
    itemDrag.current = null;
    setDropAt(null);
    if (!d || d.id === beforeId) return;
    const to = groups.find((g) => g.id === toId);
    if (!to) return;
    // Kéo từ bảng chọn đồ: thêm món mới vào khung (khung có sẵn món đó thì chỉ đổi chỗ)
    const from = d.from === PICKER ? (to.items.includes(d.id) ? to : null) : groups.find((g) => g.id === d.from);
    if (!from) {
      const rest = to.items;
      const at = beforeId == null ? -1 : rest.indexOf(beforeId);
      return update(to.id, { items: at < 0 ? [...rest, d.id] : [...rest.slice(0, at), d.id, ...rest.slice(at)] });
    }
    if (from !== to && to.items.includes(d.id)) return;
    const insert = (list: number[]) => {
      const rest = list.filter((x) => x !== d.id);
      const at = beforeId == null ? -1 : rest.indexOf(beforeId);
      return at < 0 ? [...rest, d.id] : [...rest.slice(0, at), d.id, ...rest.slice(at)];
    };
    if (from === to) return update(to.id, { items: insert(to.items) });
    const key = String(d.id);
    const omit = <T,>(r: Record<string, T> | undefined) => Object.fromEntries(Object.entries(r ?? {}).filter(([k]) => k !== key));
    const carry = <T,>(r: Record<string, T> | undefined, into: Record<string, T> | undefined) =>
      r?.[key] === undefined ? (into ?? {}) : { ...into, [key]: r[key] };
    const sold = from.sell?.includes(d.id);
    commit(
      groups.map((g) =>
        g.id === from.id
          ? {
              ...g,
              items: g.items.filter((x) => x !== d.id),
              imbue: omit(g.imbue),
              itemNotes: omit(g.itemNotes),
              sell: g.sell?.filter((x) => x !== d.id),
            }
          : g.id === to.id
            ? {
                ...g,
                items: insert(g.items),
                imbue: carry(from.imbue, g.imbue),
                itemNotes: carry(from.itemNotes, g.itemNotes),
                sell: sold ? [...(g.sell ?? []), d.id] : g.sell,
              }
            : g,
      ),
    );
  };

  const sel = groups.find((g) => g.id === selected) ?? null;
  // Người xem: mỗi giá trị y là một hàng lưới, chiều cao tự giãn theo nội dung
  // Khung tuỳ trận (khắc chế, thay thế, tuỳ chọn) hiện luôn, không thu gọn
  const shown = view;
  const rowOf = useMemo(() => {
    const ys = [...new Set(shown.map((g) => g.y))].sort((a, b) => a - b);
    return new Map(ys.map((y, i) => [y, i + 1]));
  }, [shown]);

  return (
    <div className="item-board">
      {edit && (
        <div className="mb-2 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn" onClick={addBox}>
              + Thêm khung
            </button>
            <button type="button" className="btn" onClick={undo} disabled={!past.current.length} title="Hoàn tác (Ctrl+Z)">
              ↶ Hoàn tác
            </button>
            <button type="button" className="btn" onClick={redo} disabled={!future.current.length} title="Làm lại (Ctrl+Shift+Z)">
              ↷ Làm lại
            </button>
            <button
              type="button"
              className="btn hidden md:inline-flex"
              onClick={() => {
                const n = fitBoxes();
                flash(n ? `Đã chỉnh cỡ ${n} khung cho vừa món (Ctrl+Z để hoàn tác).` : "Các khung đã vừa món.");
              }}
              title="Chỉnh chiều cao mỗi khung cho vừa khít các món bên trong rồi dồn bảng lại"
            >
              ⤓ Xếp lại khung
            </button>
            <button
              type="button"
              className="btn hidden md:inline-flex"
              onClick={() => {
                const next = layoutBoard(groups);
                const same = next.every((g, i) => (["x", "y", "w", "h"] as const).every((k) => g[k] === groups[i][k]));
                if (same) return flash("Bảng đã gọn đẹp.");
                commit(next);
                flash("Đã xếp lại bảng: chia hàng, chia bề ngang theo số món, khung trong hàng cao bằng nhau (Ctrl+Z để hoàn tác).");
              }}
              title="Giữ thứ tự khung, tự chia hàng (1–6 khung, khung 1–2 món chỉ rộng 2 cột) và bề ngang theo số món sao cho khung trong hàng cao bằng nhau, ít chỗ trống nhất"
            >
              ✦ Xếp gọn đẹp
            </button>
            <button type="button" className="btn" onClick={sortByTime} title="Xếp món trong mỗi khung theo giờ mua đề xuất (chế độ trận đang chọn), sớm trước">
              ⇅ Xếp theo giờ
            </button>
          </div>
          <p className="text-xs text-text/50">
            Bấm khung để lắp trang bị · bấm một món để sửa bán, phù phép, chú thích, chuyển khung
            <span className="hidden md:inline"> · kéo tiêu đề để dời khung, kéo góc ◢ để đổi cỡ · kéo món (cả từ bảng chọn) thả vào khung bất kỳ · món đang chọn: ← → đổi chỗ, Delete bỏ</span>
            <span className="md:hidden"> · sắp xếp khung trên máy tính</span>
          </p>
          {notice && <p className="text-xs text-gold">{notice}</p>}
        </div>
      )}

      {groups.length === 0 && !edit && <p className="text-sm text-muted">Chưa có trang bị.</p>}
      {items && <SpendSplit groups={groups} itemMap={itemMap} />}

      <div
        ref={boardRef}
        className={
          edit
            ? "flex flex-col gap-3 md:relative md:block md:h-[calc(var(--rows)*var(--row))]"
            : "flex flex-col gap-3 md:grid md:grid-cols-12 md:gap-2"
        }
        style={{ "--rows": rows, "--row": `${BOARD_ROW}px` } as React.CSSProperties}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        {[...shown]
          .sort((a, b) => a.y - b.y || a.x - b.x)
          .map((g) => {
            const list = g.items.map((id) => itemMap.get(id)).filter((i): i is Item => Boolean(i));
            const cost = costs.get(g.id);
            const active = selected === g.id;
            return (
              <section
                key={g.id}
                data-box={g.id}
                onClick={() => {
                  if (dragged.current) dragged.current = false;
                  else if (edit) {
                    setSelected(g.id);
                    setPicked(null);
                  }
                }}
                // Thả trang bị ở bất kỳ đâu trong khung (tiêu đề, chú thích, chỗ trống) = thêm vào cuối khung
                onDragOver={
                  edit
                    ? (e) => {
                        if (!itemDrag.current) return;
                        e.preventDefault();
                        setDropAt(`${g.id}:end`);
                      }
                    : undefined
                }
                onDragLeave={
                  edit
                    ? (e) => {
                        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
                        setDropAt((v) => (v === `${g.id}:end` ? null : v));
                      }
                    : undefined
                }
                onDrop={
                  edit
                    ? (e) => {
                        e.preventDefault();
                        moveItem(g.id);
                      }
                    : undefined
                }
                className={`@container flex min-w-0 flex-col overflow-hidden rounded-lg border border-t-2 bg-[#141716] ${
                  edit
                    ? "md:absolute md:left-[calc(var(--x)*100%/12)] md:top-[calc(var(--y)*var(--row))] md:h-[calc(var(--h)*var(--row)-8px)] md:w-[calc(var(--w)*100%/12-8px)]"
                    : "md:[grid-column:var(--col)] md:[grid-row:var(--row-i)]"
                } ${active ? "border-gold shadow-[0_0_0_1px_var(--color-gold)]" : "border-white/10"} ${edit ? "cursor-pointer" : ""} ${
                  dropAt === `${g.id}:end` ? "outline-2 -outline-offset-2 outline-dashed outline-gold/70" : ""
                }`}
                style={
                  {
                    "--x": g.x,
                    "--y": g.y,
                    "--w": g.w,
                    "--h": g.h,
                    "--col": `${g.x + 1} / span ${g.w}`,
                    "--row-i": rowOf.get(g.y) ?? "auto",
                    borderTopColor: active ? undefined : accentOf(g),
                  } as React.CSSProperties
                }
              >
                <header
                  onPointerDown={(e) => start(e, g, "move")}
                  className={`flex items-center gap-1.5 border-b border-white/5 bg-white/[0.03] px-2 py-1.5 @[14rem]:gap-2 @[14rem]:px-3 ${edit ? "md:cursor-move md:touch-none" : ""}`}
                >
                  {edit ? (
                    <>
                      <span className="hidden select-none text-text/40 md:@[14rem]:inline" aria-hidden>
                        ⠿
                      </span>
                      <button
                        type="button"
                        onPointerDown={stop}
                        onClick={(e) => {
                          stop(e);
                          setColoring((v) => (v === g.id ? null : g.id));
                        }}
                        className="h-3.5 w-3.5 shrink-0 rounded-full ring-1 ring-inset ring-white/30 hover:scale-110"
                        style={{ background: accentOf(g) }}
                        title="Đổi màu viền khung"
                        aria-label={`Đổi màu viền khung ${g.name}`}
                        aria-expanded={coloring === g.id}
                      />
                      <input
                        value={g.name}
                        onChange={(e) => update(g.id, { name: e.target.value }, `name:${g.id}`)}
                        onPointerDown={(e) => e.stopPropagation()}
                        className="w-0 min-w-0 flex-1 cursor-text truncate rounded bg-transparent px-1 text-sm font-bold text-white outline-none focus:bg-black/40"
                        aria-label="Tên khung"
                        title={g.name}
                      />
                    </>
                  ) : (
                    <h4 className="min-w-0 flex-1 truncate text-sm font-bold leading-tight text-white" title={g.name}>
                      {g.name}
                    </h4>
                  )}
                  {cost && cost.phase > 0 && (
                    <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-bold">
                      <span className="flex items-center gap-1 text-souls" title="Tiền mua đủ khung này (đã trừ mảnh mua từ trước)">
                        <SoulIcon className="h-3 w-3" />
                        <span className="hidden @[14rem]:inline">{cost.phase.toLocaleString("vi-VN")}</span>
                        {/* Khung hẹp: tiền rút gọn "6,4k" để tên khung đủ chỗ */}
                        <span className="@[14rem]:hidden">{(cost.phase / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}k</span>
                      </span>
                      {cost.total != null && (
                        <span className="hidden text-text/50 @[19rem]:inline" title="Tổng tiền 3 khung Đầu, Giữa, Cuối trận tính đến hết khung này">
                          Σ {cost.total.toLocaleString("vi-VN")}
                        </span>
                      )}
                    </span>
                  )}
                  {edit && (
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        commit(arrange(groups.filter((x) => x.id !== g.id)));
                        if (selected === g.id) setSelected(null);
                        flash(`Đã xoá khung “${g.name}” (Ctrl+Z để hoàn tác).`);
                      }}
                      className="shrink-0 text-text/40 hover:text-danger"
                      aria-label={`Xoá khung ${g.name}`}
                      title="Xoá khung (hoàn tác được)"
                    >
                      ✕
                    </button>
                  )}
                </header>
                {edit && coloring === g.id && (
                  <ColorRow
                    value={g.color}
                    onPick={(c) => {
                      const { color: _old, ...rest } = g;
                      void _old;
                      commit(groups.map((x) => (x.id === g.id ? (c ? { ...rest, color: c } : rest) : x)));
                    }}
                  />
                )}
                {edit ? (
                  <textarea
                    value={g.note ?? ""}
                    onChange={(e) => update(g.id, { note: e.target.value }, `note:${g.id}`)}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Chú thích khung…"
                    rows={2}
                    className="field-sizing-content max-h-24 min-h-[2.2rem] resize-none border-b border-white/5 bg-transparent px-3 py-1 text-xs leading-snug [overflow-wrap:anywhere] text-text/70 outline-none placeholder:text-text/30"
                  />
                ) : (
                  g.note && <p className="whitespace-pre-line px-3 pt-2 text-[12.5px] leading-snug text-text/65 [overflow-wrap:anywhere]">{g.note}</p>
                )}
                <div
                  data-box-body
                  className={`flex flex-1 content-start gap-2 p-2.5 ${
                    edit ? "flex-wrap overflow-auto" : "flex-wrap"
                  } ${dropAt === `${g.id}:end` ? "bg-gold/10" : ""}`}
                >
                  {list.map((item) => (
                    <ItemTile
                      key={item.id}
                      item={item}
                      imbueSlot={g.imbue?.[item.id]}
                      abilities={abilities}
                      heroColor={heroColor}
                      time={avgMin(item.id)}
                      sell={g.sell?.includes(item.id)}
                      dnd={
                        edit
                          ? {
                              onStart: () => (itemDrag.current = { from: g.id, id: item.id }),
                              onEnd: () => {
                                itemDrag.current = null;
                                setDropAt(null);
                              },
                              onDrop: () => moveItem(g.id, item.id),
                              over: dropAt === `${g.id}:${item.id}`,
                              onOver: (on) =>
                                setDropAt((v) => (on ? `${g.id}:${item.id}` : v === `${g.id}:${item.id}` ? null : v)),
                            }
                          : undefined
                      }
                      onRemove={edit ? () => removeItem(g, item.id) : undefined}
                      note={g.itemNotes?.[item.id]}
                      picked={edit && picked === item.id && pickedGroup?.id === g.id}
                      onPick={
                        edit
                          ? () => {
                              setSelected(g.id);
                              setPicked(item.id);
                            }
                          : undefined
                      }
                      onToggleSell={
                        edit
                          ? () =>
                              update(g.id, {
                                sell: g.sell?.includes(item.id)
                                  ? g.sell.filter((x) => x !== item.id)
                                  : [...(g.sell ?? []), item.id],
                              })
                          : undefined
                      }
                    />
                  ))}
                  {!items && g.items.length > 0 && <span className="text-xs text-muted">Đang tải trang bị…</span>}
                  {edit && list.length === 0 && <span className="text-xs text-text/35">Bấm để chọn trang bị</span>}
                </div>
                {edit && (
                  <span
                    onPointerDown={(e) => start(e, g, "resize")}
                    className="absolute bottom-0 right-0 hidden h-4 w-4 cursor-se-resize touch-none text-[10px] leading-4 text-text/40 md:block"
                    aria-hidden
                  >
                    ◢
                  </span>
                )}
              </section>
            );
          })}
      </div>


      {edit && sel && (
        <ItemPicker
          items={items}
          itemMap={itemMap}
          abilities={abilities}
          group={sel}
          groups={groups}
          usage={usage}
          onClose={() => {
            setSelected(null);
            setPicked(null);
          }}
          onToggle={(id) => {
            if (sel.items.includes(id)) removeItem(sel, id);
            else {
              update(sel.id, { items: [...sel.items, id] });
              setPicked(id);
            }
          }}
          onImbue={(id, slot) => update(sel.id, { imbue: { ...sel.imbue, [id]: slot } })}
          onDragItem={(id) => {
            itemDrag.current = id == null ? null : { from: PICKER, id };
            if (id == null) setDropAt(null);
          }}
        >
          {picked != null && pickedGroup && itemMap.get(picked) && (
            <ItemInspector
              key={`${pickedGroup.id}:${picked}`}
              item={itemMap.get(picked)!}
              group={pickedGroup}
              groups={groups}
              abilities={abilities}
              stat={usage?.[picked]}
              avg={avgMin(picked)}
              onPatch={(p, key) => update(pickedGroup.id, p, key)}
              onShift={(dir) => shift(pickedGroup, picked, dir)}
              onMove={(toId) => {
                itemDrag.current = { from: pickedGroup.id, id: picked };
                moveItem(toId);
                setSelected(toId);
              }}
              onRemove={() => removeItem(pickedGroup, picked)}
              onClose={() => setPicked(null)}
            />
          )}
        </ItemPicker>
      )}
    </div>
  );
}

const SLOTS: (Slot | "all")[] = ["all", "weapon", "vitality", "spirit"];

/** Bảng chọn trang bị bên phải (như shop trong game) */
function ItemPicker({
  items,
  itemMap,
  abilities,
  group,
  groups,
  usage,
  onToggle,
  onImbue,
  onClose,
  onDragItem,
  children,
}: {
  items: Item[] | null;
  itemMap: Map<number, Item>;
  abilities: Item[];
  group: ItemGroup;
  groups: ItemGroup[];
  usage?: Record<number, UsageStat>;
  onToggle: (id: number) => void;
  onImbue: (itemId: number, slot: number) => void;
  onClose: () => void;
  /** Bắt đầu (id) / kết thúc (null) kéo một món từ bảng sang khung bất kỳ */
  onDragItem: (id: number | null) => void;
  /** Bảng sửa món đang chọn (đặt trên cùng) */
  children?: React.ReactNode;
}) {
  const imbued = group.items.map((id) => itemMap.get(id)).filter((i): i is Item => Boolean(i && isImbue(i)));
  const [slot, setSlot] = useState<Slot | "all">("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"tier" | "pick">(usage ? "pick" : "tier");
  const f = fold(q.trim());
  // Món đã nằm ở khung khác → hiện tên khung (tránh lắp trùng)
  const elsewhere = new Map<number, string[]>();
  for (const g of groups) if (g.id !== group.id) for (const id of g.items) elsewhere.set(id, [...(elsewhere.get(id) ?? []), g.name]);
  const pickPct = (id: number) => {
    const p = usage?.[id]?.pick;
    return p == null ? null : `${Math.round(p * 100)}%`;
  };
  /** Chênh lệch tỉ lệ thắng khi mua so với khi không mua (điểm %), vd "+2,3" / "−1,5" */
  const deltaOf = (u: UsageStat) => {
    if (u.winNo == null) return null;
    const d = (u.win - u.winNo) * 100;
    const s = Math.abs(d).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return { text: `${d >= 0 ? "+" : "−"}${s}`, cls: d >= 1 ? "text-[#8fe07a]" : d <= -1 ? "text-[#ff8a7a]" : "text-text/70" };
  };

  // Đẩy trang sang trái bằng bề rộng bảng (màn rộng) để khung bên phải không bị che
  useEffect(() => {
    document.body.classList.add("item-picker-open");
    return () => document.body.classList.remove("item-picker-open");
  }, []);
  const shown = (items ?? []).filter(
    (i) => (slot === "all" || i.slot === slot) && (!f || fold(`${i.name} ${i.nameAlt}`).includes(f)),
  );
  const tiers =
    sort === "pick"
      ? [1, 2, 3, 4].map((t) => shown.filter((i) => i.tier === t).sort((a, b) => (usage?.[b.id]?.pick ?? 0) - (usage?.[a.id]?.pick ?? 0)))
      : [1, 2, 3, 4].map((t) => shown.filter((i) => i.tier === t));

  return (
    <aside className="fixed inset-y-0 right-0 z-50 flex w-[min(380px,100vw)] flex-col border-l border-white/10 bg-[#111413] shadow-2xl">
      <header className="flex items-center gap-2 border-b border-white/10 p-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-text/50">Lắp trang bị vào khung</p>
          <p className="truncate font-bold text-gold">{group.name}</p>
        </div>
        <button type="button" className="btn" onClick={onClose}>
          Xong
        </button>
      </header>
      {children}
      <div className="space-y-2 border-b border-white/10 p-3">
        <input className="input" placeholder="Tìm trang bị…" value={q} onChange={(e) => setQ(e.target.value)} autoFocus={!children && matchMedia("(pointer: fine)").matches} />
        <div className="flex gap-1">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              className={`flex-1 rounded px-2 py-1 text-xs font-semibold ${
                slot === s ? "bg-gold text-on-gold" : `bg-white/5 ${s === "all" ? "text-text/80" : SLOT_STYLE[s].text}`
              }`}
            >
              {s === "all" ? "Tất cả" : SLOT_STYLE[s].label}
            </button>
          ))}
        </div>
        {usage && (
          <div className="flex items-center gap-1.5 text-xs text-text/55">
            <span>Xếp:</span>
            {(
              [
                ["pick", "Tướng này hay mua"],
                ["tier", "Như shop"],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSort(k)}
                aria-pressed={sort === k}
                className={`rounded px-2 py-0.5 font-semibold ${sort === k ? "bg-white/15 text-white" : "hover:text-white"}`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
      {imbued.length > 0 && (
        <div className="space-y-1.5 border-b border-white/10 bg-[#3a3560]/25 p-3">
          <p className="text-xs font-bold text-imbue-text">Phù phép cho kỹ năng nào?</p>
          {imbued.map((i) => {
            const cur = group.imbue?.[i.id];
            return (
              <div key={i.id} className="flex items-center gap-2">
                {i.image && <img src={img(i.image, 64)} alt="" className="h-7 w-7 shrink-0 object-contain" />}
                <span className="min-w-0 flex-1 truncate text-sm">{i.name}</span>
                {[0, 1, 2, 3].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onImbue(i.id, s)}
                    title={abilities[s]?.name ?? `Kỹ năng ${s + 1}`}
                    aria-label={`Phù phép ${i.name} cho ${abilities[s]?.name ?? `kỹ năng ${s + 1}`}`}
                    aria-pressed={cur === s}
                    className={`rounded-full ${cur === s ? "ring-2 ring-gold" : "opacity-50 hover:opacity-100"}`}
                  >
                    <AbilityDot ability={abilities[s]} slot={s} className="h-7 w-7" />
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      )}
      <div className="flex-1 space-y-4 overflow-y-auto p-3">
        {!items && <p className="text-sm text-muted">Đang tải trang bị…</p>}
        {tiers.map((list, t) =>
          list.length ? (
            <div key={t}>
              <p className="mb-1.5 text-xs font-bold text-text/50">Bậc {["I", "II", "III", "IV"][t]}</p>
              <div className="grid grid-cols-5 gap-x-1.5 gap-y-2">
                {list.map((i) => {
                  const on = group.items.includes(i.id);
                  const st = i.slot ? SLOT_STYLE[i.slot] : null;
                  const other = elsewhere.get(i.id);
                  const pct = pickPct(i.id);
                  const u = usage?.[i.id];
                  const delta = u && deltaOf(u);
                  return (
                    <ItemHover key={i.id} item={i} className="block" tapToOpen={false}>
                      <button
                        type="button"
                        onClick={() => onToggle(i.id)}
                        draggable
                        onDragStart={(e) => {
                          e.dataTransfer.effectAllowed = "copyMove";
                          e.dataTransfer.setData("text/plain", String(i.id));
                          onDragItem(i.id);
                        }}
                        onDragEnd={() => onDragItem(null)}
                        title={`${on ? "Bấm để bỏ khỏi khung" : "Bấm để lắp vào khung đang chọn"} · kéo thả vào khung bất kỳ${
                          other ? `\nĐã có ở: ${other.join(", ")}` : ""
                        }${pct ? `\n${pct} số trận của tướng mua món này (${games(u!.matches)})` : ""}${
                          u ? `\nThắng ${Math.round(u.win * 100)}% khi mua${delta ? ` (${delta.text} điểm so với khi không mua)` : ""}` : ""
                        }`}
                        className={`relative grid aspect-square w-full place-items-center rounded-md border ${st?.border ?? "border-line"} ${st?.bg ?? ""} ${
                          on ? "ring-2 ring-gold" : other ? "opacity-45 hover:opacity-100" : "opacity-85 hover:opacity-100"
                        }`}
                      >
                        {i.image && <img src={img(i.image, 96)} alt={i.name} loading="lazy" className="h-[70%] w-[70%] object-contain" />}
                        {on && <span className="absolute right-0.5 top-0 text-xs font-black text-gold">✓</span>}
                        {!on && other && <span className="absolute right-0.5 top-0 text-[10px] font-black text-text/70">✓</span>}
                        {/* Trên trái: chênh lệch thắng khi mua / không mua; dưới trái: % mua; dưới phải: % thắng */}
                        {delta && (
                          <span className={`absolute left-0 top-0 rounded-br rounded-tl-md bg-black/75 px-0.5 text-[9px] font-bold leading-[12px] ${delta.cls}`}>
                            {delta.text}
                          </span>
                        )}
                        {pct && (
                          <span className="absolute bottom-0 left-0 rounded-tr rounded-bl-md bg-black/75 px-0.5 text-[9px] font-bold leading-[12px] text-souls">
                            {pct}
                          </span>
                        )}
                        {u && (
                          <span className={`absolute bottom-0 right-0 rounded-tl rounded-br-md bg-black/75 px-0.5 text-[9px] font-bold leading-[12px] ${winColor(u.win, true)}`}>
                            {Math.round(u.win * 100)}%
                          </span>
                        )}
                      </button>
                      {/* Tên dưới icon: điện thoại không rê chuột xem tooltip được */}
                      <span className="mt-0.5 line-clamp-2 break-words text-center text-[10px] leading-tight text-text/60">{i.name}</span>
                    </ItemHover>
                  );
                })}
              </div>
            </div>
          ) : null,
        )}
      </div>
    </aside>
  );
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

/** Bảng sửa món đang chọn: giờ mua, bán khi hết ô, phù phép, chú thích, đổi chỗ, chuyển khung, bỏ */
function ItemInspector({
  item,
  group,
  groups,
  abilities,
  stat,
  avg,
  onPatch,
  onShift,
  onMove,
  onRemove,
  onClose,
}: {
  item: Item;
  group: ItemGroup;
  groups: ItemGroup[];
  abilities: Item[];
  stat?: UsageStat;
  /** Giờ mua đề xuất (phút) */
  avg: string | null;
  onPatch: (p: Partial<ItemGroup>, key?: string) => void;
  onShift: (dir: -1 | 1) => void;
  onMove: (toId: string) => void;
  onRemove: () => void;
  onClose: () => void;
}) {
  const key = String(item.id);
  const note = group.itemNotes?.[key] ?? "";
  const sold = group.sell?.includes(item.id) ?? false;
  const idx = group.items.indexOf(item.id);
  const st = item.slot ? SLOT_STYLE[item.slot] : null;
  const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;

  return (
    <section className="max-h-[55vh] space-y-3 overflow-y-auto border-b border-gold/30 bg-gold/[0.06] p-3" aria-label={`Sửa ${item.name}`}>
      <div className="flex items-center gap-2.5">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md border ${st?.border ?? "border-line"} ${st?.bg ?? "bg-panel-2"}`}>
          {item.image && <img src={img(item.image, 96)} alt="" className="h-8 w-8 object-contain" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-white">{item.name}</p>
          <p className="text-xs text-text/55">
            {stat ? `Mua ${pct(stat.pick)} trận (${games(stat.matches)}) · thắng ${pct(stat.win)}${stat.buy != null ? ` · mua TB ${mmss(stat.buy)}` : ""}` : "Chưa có số liệu"}
          </p>
        </div>
        <button type="button" onClick={onClose} className="text-text/50 hover:text-white" aria-label="Thôi chọn món" title="Thôi chọn (Esc)">
          ✕
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 shrink-0 text-xs font-semibold text-text/60">Vị trí</span>
        <button type="button" className="btn !px-2 !py-1 text-xs" onClick={() => onShift(-1)} disabled={idx <= 0} title="Đổi chỗ sang trái (←)">
          ◀
        </button>
        <span className="text-xs tabular-nums text-text/60">
          {idx + 1}/{group.items.length}
        </span>
        <button type="button" className="btn !px-2 !py-1 text-xs" onClick={() => onShift(1)} disabled={idx >= group.items.length - 1} title="Đổi chỗ sang phải (→)">
          ▶
        </button>
        <select
          className="input !w-auto min-w-0 flex-1 !py-1 text-xs"
          value={group.id}
          onChange={(e) => onMove(e.target.value)}
          aria-label="Chuyển sang khung"
          title="Chuyển sang khung khác (giữ bán, phù phép, chú thích)"
        >
          {[...groups]
            .sort((a, b) => a.y - b.y || a.x - b.x)
            .map((g) => (
              <option key={g.id} value={g.id} disabled={g.id !== group.id && g.items.includes(item.id)}>
                {g.id === group.id ? `Khung: ${g.name}` : `→ ${g.name}${g.items.includes(item.id) ? " (đã có)" : ""}`}
              </option>
            ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="w-16 shrink-0 text-xs font-semibold text-text/60">Giờ mua</span>
        {avg ? <BuyTime min={avg} /> : <span className="text-xs text-text/45">Chưa có số liệu</span>}
        <span className="text-[11px] text-text/45">tự lấy giờ mua TB, đổi theo chế độ trận người xem chọn</span>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <span className="w-16 shrink-0 text-xs font-semibold text-text/60">Bán</span>
        <input
          type="checkbox"
          checked={sold}
          onChange={() => onPatch({ sell: sold ? group.sell?.filter((x) => x !== item.id) : [...(group.sell ?? []), item.id] })}
        />
        <span className={sold ? "text-[#ff8a7a]" : "text-text/70"}>Bán khi hết ô trang bị</span>
      </label>

      {isImbue(item) && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="w-16 shrink-0 text-xs font-semibold text-imbue-text">Phù phép</span>
          {[0, 1, 2, 3].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onPatch({ imbue: { ...group.imbue, [key]: s } })}
              title={abilities[s]?.name ?? `Kỹ năng ${s + 1}`}
              aria-label={`Phù phép cho ${abilities[s]?.name ?? `kỹ năng ${s + 1}`}`}
              aria-pressed={group.imbue?.[key] === s}
              className={`rounded-full ${group.imbue?.[key] === s ? "ring-2 ring-gold" : "opacity-50 hover:opacity-100"}`}
            >
              <AbilityDot ability={abilities[s]} slot={s} className="h-7 w-7" />
            </button>
          ))}
        </div>
      )}

      <label className="block">
        <span className="mb-1 block text-xs font-semibold text-text/60">Chú thích (hiện khi rê chuột vào món)</span>
        <textarea
          className="input field-sizing-content min-h-[3.5rem] text-sm"
          value={note}
          rows={2}
          placeholder="Vì sao mua, khi nào mua, khắc chế gì…"
          onChange={(e) => onPatch({ itemNotes: { ...group.itemNotes, [key]: e.target.value } }, `inote:${group.id}:${key}`)}
        />
      </label>

      <button type="button" className="btn btn-danger w-full !py-1.5 text-sm" onClick={onRemove} title="Bỏ khỏi khung (Delete) · hoàn tác được">
        Bỏ {item.name} khỏi khung
      </button>
    </section>
  );
}
