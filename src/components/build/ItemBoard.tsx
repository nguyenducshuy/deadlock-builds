"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import { BOARD_COLS, BOARD_ROW, type Item, type ItemGroup, type Slot } from "@/lib/types";
import { Hover } from "../Hover";
import { SLOT_STYLE } from "../ItemIcon";
import { ItemTooltipCard, SoulIcon } from "../tooltips";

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
    times: g.times ?? {},
    sell: g.sell ?? [],
    itemNotes: g.itemNotes ?? {},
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
      className="mb-1.5 flex items-center gap-2 rounded-lg border border-[#8d7dd8]/60 bg-[#221c3a] px-3 py-2 text-sm shadow-lg"
      style={heroColor ? ({ "--hero": heroColor } as React.CSSProperties) : undefined}
    >
      <span className="shrink-0 font-bold text-[#c9b8ff]">Phù phép cho:</span>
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

/**
 * Chữ thời gian admin nhập → nhãn dễ đọc:
 * "8" → "~8 phút" · "1-2" → "~1–2 phút" · "-3" → "≤3 phút" · "20+" → "20+ phút" · "8:30" → "~8:30 phút"
 */
export function formatBuyTime(raw: string): { short: string; long: string } {
  const s = raw.trim().replace(/^~\s*/, "").replace(/\s*(phút|ph|p|min|m)\.?$/i, "");
  const t = String.raw`(\d{1,2}(?::\d{2})?)`;
  let m;
  if ((m = new RegExp(`^${t}\\s*[-–~]\\s*${t}$`).exec(s))) return { short: `${m[1]}–${m[2]} phút`, long: `Mua trong khoảng phút ${m[1]} đến phút ${m[2]} của trận` };
  if ((m = new RegExp(`^(?:[-–<≤]|trước)\\s*${t}$`, "i").exec(s))) return { short: `≤${m[1]} phút`, long: `Mua trước phút ${m[1]} của trận` };
  if ((m = new RegExp(`^(?:${t}\\s*\\+|(?:[>≥]|sau)\\s*${t})$`, "i").exec(s))) {
    const v = m[1] ?? m[2];
    return { short: `${v}+ phút`, long: `Mua sau phút ${v} của trận` };
  }
  if ((m = new RegExp(`^${t}$`).exec(s))) return { short: `${m[1]} phút`, long: `Mua vào khoảng phút ${m[1]} của trận` };
  return { short: raw.trim(), long: `Thời gian mua: ${raw.trim()}` };
}

/** Admin nhập phút: đang gõ thì là ô chữ, gõ xong (rời ô) tự hiện thành nhãn "⏱ ~8 phút"; bấm nhãn để sửa */
function TimeInput({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  const [editing, setEditing] = useState(false);
  if (value.trim() && !editing)
    return (
      <button
        type="button"
        onClick={(e) => {
          stop(e);
          setEditing(true);
        }}
        onPointerDown={stop}
        aria-label={`Sửa thời gian mua ${label}`}
        className="cursor-text rounded-full hover:ring-1 hover:ring-gold/60"
      >
        <BuyTime raw={value} />
      </button>
    );
  return (
    <input
      autoFocus={editing}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onFocus={() => setEditing(true)}
      onBlur={() => setEditing(false)}
      onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
      onClick={stop}
      onPointerDown={stop}
      maxLength={8}
      placeholder="⏱ phút"
      title="Phút mua: 8 · 1-2 (khoảng) · -3 (trước phút 3) · 20+ (sau phút 20)"
      aria-label={`Thời gian mua ${label}`}
      className="w-[64px] rounded-full bg-black/40 px-1 text-center text-[10.5px] font-bold text-[#8ff5d2] outline-none ring-1 ring-inset ring-[#8ff5d2]/30 placeholder:font-normal placeholder:text-text/35 focus:bg-black/70"
    />
  );
}

function BuyTime({ raw }: { raw: string }) {
  const { short, long } = formatBuyTime(raw);
  return (
    <span
      title={long}
      className="flex items-center gap-1 whitespace-nowrap rounded-full bg-[#8ff5d2]/12 px-1.5 py-px text-[10.5px] font-bold leading-[15px] text-[#8ff5d2] ring-1 ring-inset ring-[#8ff5d2]/30"
    >
      <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
      {short}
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
  onTime,
  onToggleSell,
  onNote,
  dnd,
}: {
  /** Admin: kéo icon để đổi thứ tự / chuyển khung; thả lên ô này = chèn trước nó */
  dnd?: { onStart: () => void; onEnd: () => void; onDrop: () => void; over: boolean; onOver: (on: boolean) => void };
  item: Item;
  /** Ô kỹ năng được phù phép (chỉ với trang bị phù phép) */
  imbueSlot?: number;
  abilities: Item[];
  heroColor: string | null;
  /** Thời gian mua gợi ý ("8:00") */
  time?: string;
  /** Bán khi hết ô trang bị */
  sell?: boolean;
  /** Chú thích của người làm build cho món này */
  note?: string;
  onRemove?: () => void;
  onNote?: (v: string) => void;
  onTime?: (v: string) => void;
  onToggleSell?: () => void;
}) {
  const style = item.slot ? SLOT_STYLE[item.slot] : null;
  const ability = imbueSlot == null ? undefined : abilities[imbueSlot];
  const tile = (
    <div
      className={`group/tile relative flex w-[60px] shrink-0 snap-start sm:w-[76px] flex-col items-center gap-0.5 rounded-md ${
        dnd?.over ? "shadow-[-5px_0_0_-2px_var(--color-gold)]" : ""
      }`}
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
        title={dnd ? "Kéo để đổi thứ tự / chuyển sang khung khác" : undefined}
        className={`relative grid h-12 w-12 place-items-center rounded-md border ${style?.border ?? "border-line"} ${style?.bg ?? "bg-panel-2"} ${
          dnd ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        {item.image && <img src={img(item.image, 96)} alt="" loading="lazy" className="h-9 w-9 object-contain" />}
        {/* Góc dưới phải: bậc */}
        {item.tier && (
          <span className={`absolute bottom-0 right-0 rounded-tl rounded-br-md bg-black/75 px-1 text-[9px] font-black leading-[13px] ${style?.text ?? "text-white"}`}>
            {["I", "II", "III", "IV"][item.tier - 1]}
          </span>
        )}
        {/* Góc trên trái: kỹ năng được phù phép + số chiêu */}
        {isImbue(item) && imbueSlot != null && (
          <span className="absolute -left-2 -top-2" title={`Phù phép cho chiêu ${imbueSlot + 1}${ability ? `: ${ability.name}` : ""}`}>
            <AbilityDot ability={ability} slot={imbueSlot} className="h-6 w-6" big />
          </span>
        )}
        {isImbue(item) && imbueSlot == null && onRemove && (
          <span
            className="absolute -left-1.5 -top-1.5 grid h-5 w-5 animate-pulse place-items-center rounded-full bg-[#8d7dd8] text-[11px] font-black text-white ring-1 ring-black/60"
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
            className={`absolute -bottom-1 -left-1.5 grid h-[18px] w-[18px] place-items-center rounded-full ring-2 ring-black/70 ${
              sell
                ? "bg-[#d8392b] text-white shadow-[0_0_6px_rgba(216,57,43,0.7)]"
                : "hidden bg-black/75 text-text/50 hover:text-white group-hover/tile:grid"
            } ${onToggleSell ? "cursor-pointer" : "cursor-default"}`}
          >
            <CartIcon />
          </button>
        )}
        {/* Admin: nút sửa chú thích, chỉ hiện khi rê chuột vào ô */}
        {onNote && (
          <button
            type="button"
            disabled={!onNote}
            onClick={(e) => {
              stop(e);
              if (!onNote) return;
              const v = window.prompt(`Chú thích cho ${item.name} (để trống = xoá):`, note ?? "");
              if (v != null) onNote(v.trim());
            }}
            onPointerDown={stop}
            title={note ? "Có chú thích — di chuột để xem" : "Thêm chú thích cho món này"}
            aria-label={note ? `Chú thích: ${note}` : `Thêm chú thích cho ${item.name}`}
            className={`absolute -top-2.5 left-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 cursor-pointer place-items-center rounded-full text-[11px] ring-2 ring-black/70 group-hover/tile:grid ${
              note ? "bg-gold text-[#17130b]" : "bg-black/85 text-text/70 hover:text-white"
            }`}
          >
            ✎
          </button>
        )}
      </div>
      <span className="-mx-1 line-clamp-2 min-h-[2.5em] w-[calc(100%+8px)] text-center text-[10.5px] leading-tight text-text/80 [overflow-wrap:break-word] sm:text-[11px]">{item.name}</span>
      {/* Thời gian mua: admin nhập, người xem chỉ thấy khi có */}
      {onTime ? (
        <TimeInput value={time ?? ""} onChange={onTime} label={item.name} />
      ) : (
        time && <BuyTime raw={time} />
      )}
      {onRemove && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label={`Bỏ ${item.name}`}
          className="absolute -right-1 -top-1 hidden h-5 w-5 place-items-center rounded-full bg-danger text-xs font-bold text-white group-hover/tile:grid"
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
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#d8392b] text-white">
                    <CartIcon />
                  </span>
                  Bán khi hết ô trang bị
                </span>
              </div>
            )}
            <ItemTooltipCard item={item} />
          </div>
        ) : (
          <ItemTooltipCard item={item} />
        )
      }
      tapToOpen={!onRemove}
    >
      {tile}
    </Hover>
  );
}

/**
 * Tiền từng khung theo thứ tự mua (trên → dưới, trái → phải). Món nâng từ mảnh đã mua trước đó
 * chỉ trả phần chênh, mảnh đó bị dùng hết. phase = tiền mua đủ khung, total = cộng dồn tới hết khung.
 */
function phaseCosts(groups: ItemGroup[], itemMap: Map<number, Item>) {
  const byName = new Map([...itemMap.values()].map((i) => [i.name, i]));
  const owned = new Set<number>();
  const out = new Map<string, { phase: number; total: number }>();
  let total = 0;
  for (const g of [...groups].sort((a, b) => a.y - b.y || a.x - b.x)) {
    let phase = 0;
    for (const id of g.items) {
      const it = itemMap.get(id);
      if (!it) continue;
      let c = it.cost ?? 0;
      for (const comp of it.tooltip?.components ?? []) {
        const part = byName.get(comp.name);
        if (part && owned.delete(part.id)) c -= part.cost ?? 0;
      }
      owned.add(id);
      phase += Math.max(0, c);
    }
    total += phase;
    out.set(g.id, { phase, total });
  }
  return out;
}

/** Khung tuỳ chọn / khắc chế: không tính vào tiền của lối build */
const OPTIONAL_BOX = new Set(["alt", "antiheal", "spiritres", "bulletres", "cleanse", "opt"]);
const SPLIT_MAX = 30000;
const SPLIT: { slot: Slot; label: string; color: string }[] = [
  { slot: "weapon", label: "Súng", color: "#f0a55a" },
  { slot: "vitality", label: "Trâu", color: "#8fd35f" },
  { slot: "spirit", label: "Phép", color: "#c79bff" },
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
        <span className="flex items-center gap-1 text-xs font-bold text-[#8ff5d2]">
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

const overlap = (a: ItemGroup, b: ItemGroup) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/**
 * Xếp lại bảng như trình soạn build trong game: khung `fixedId` (đang kéo) giữ chỗ, khung bị lấn
 * bị đẩy xuống dưới (dây chuyền), rồi mọi khung khác trôi lên lấp chỗ trống.
 */
export function arrange(groups: ItemGroup[], fixedId?: string): ItemGroup[] {
  const fixed = groups.find((g) => g.id === fixedId);
  const rest = groups.filter((g) => g !== fixed).sort((a, b) => a.y - b.y || a.x - b.x);
  // Đẩy xuống
  const pushed: ItemGroup[] = fixed ? [fixed] : [];
  for (const g of rest) {
    const n = { ...g };
    for (let hit; (hit = pushed.find((o) => overlap(n, o))); ) n.y = hit.y + hit.h;
    pushed.push(n);
  }
  // Trôi lên
  const placed: ItemGroup[] = fixed ? [fixed] : [];
  for (const g of pushed.filter((g) => g !== fixed).sort((a, b) => a.y - b.y || a.x - b.x)) {
    const n = { ...g };
    while (n.y > 0 && !placed.some((o) => overlap({ ...n, y: n.y - 1 }, o))) n.y--;
    placed.push(n);
  }
  return groups.map((g) => placed.find((p) => p.id === g.id)!);
}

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
// Khung đề xuất: lane, farm, mid-*, late, late-surv, alt, khắc chế
const accentOf = (g: ItemGroup) => ACCENT[g.id] ?? ACCENT[g.id.split("-")[0]] ?? "rgb(255 255 255 / 0.12)";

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
  onChange,
}: {
  groups: ItemGroup[];
  items: Item[] | null;
  /** 4 kỹ năng của tướng — để chọn/hiện kỹ năng được phù phép */
  abilities: Item[];
  heroColor: string | null;
  onChange?: (groups: ItemGroup[]) => void;
}) {
  const edit = Boolean(onChange);
  const boardRef = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  // Vừa kéo xong thì cú "click" khi thả chuột không mở bảng chọn trang bị
  const dragged = useRef(false);
  const [selected, setSelected] = useState<string | null>(null);
  const itemMap = useMemo(() => new Map((items ?? []).map((i) => [i.id, i])), [items]);
  const costs = useMemo(() => phaseCosts(groups, itemMap), [groups, itemMap]);
  const rows = Math.max(0, ...groups.map((g) => g.y + g.h)) + (edit ? 3 : 0);

  const update = (id: string, patch: Partial<ItemGroup>) =>
    onChange?.(groups.map((g) => (g.id === id ? { ...g, ...patch } : g)));

  const addBox = () => {
    const id = `g${Date.now().toString(36)}`;
    const y = Math.max(0, ...groups.map((g) => g.y + g.h));
    onChange?.([...groups, { id, name: "Khung mới", note: "", items: [], x: 0, y, w: 4, h: 4 }]);
    setSelected(id);
  };

  const start = (e: React.PointerEvent, g: ItemGroup, mode: Drag["mode"]) => {
    // Điện thoại: khung xếp dọc, không kéo thả (để còn cuộn trang)
    if (!edit || !boardRef.current || !matchMedia("(min-width: 768px)").matches) return;
    e.preventDefault();
    e.stopPropagation();
    dragged.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { id: g.id, mode, sx: e.clientX, sy: e.clientY, g, base: groups, colW: boardRef.current.clientWidth / BOARD_COLS };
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
    onChange?.(
      groups.map((g) =>
        g.id === from.id
          ? {
              ...g,
              items: g.items.filter((x) => x !== d.id),
              times: omit(g.times),
              imbue: omit(g.imbue),
              itemNotes: omit(g.itemNotes),
              sell: g.sell?.filter((x) => x !== d.id),
            }
          : g.id === to.id
            ? {
                ...g,
                items: insert(g.items),
                times: carry(from.times, g.times),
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
  // Người xem: khung tuỳ trận (khắc chế, thay thế, tuỳ chọn) thu gọn, bấm mới hiện
  const [showOpt, setShowOpt] = useState(false);
  const optCount = groups.filter((g) => OPTIONAL_BOX.has(g.id)).length;
  const shown = edit || showOpt ? groups : groups.filter((g) => !OPTIONAL_BOX.has(g.id));
  const rowOf = useMemo(() => {
    const ys = [...new Set(shown.map((g) => g.y))].sort((a, b) => a - b);
    return new Map(ys.map((y, i) => [y, i + 1]));
  }, [shown]);

  return (
    <div>
      {edit && (
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <button type="button" className="btn" onClick={addBox}>
            + Thêm khung
          </button>
          <span className="text-xs text-text/50">
            <span className="hidden md:inline">Kéo tiêu đề để dời · kéo góc ◢ để đổi cỡ · kéo món (cả từ bảng chọn) thả vào khung bất kỳ · </span>Bấm khung để lắp trang bị
            <span className="md:hidden"> · sắp xếp khung trên máy tính</span>
          </span>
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
                onClick={() => {
                  if (dragged.current) dragged.current = false;
                  else if (edit) setSelected(g.id);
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
                  className={`flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-3 py-1.5 ${edit ? "md:cursor-move md:touch-none" : ""}`}
                >
                  {edit ? (
                    <>
                      <span className="hidden select-none text-text/40 md:inline" aria-hidden>
                        ⠿
                      </span>
                      <input
                        value={g.name}
                        onChange={(e) => update(g.id, { name: e.target.value })}
                        onPointerDown={(e) => e.stopPropagation()}
                        className="min-w-0 flex-1 cursor-text rounded bg-transparent px-1 text-sm font-bold text-white outline-none focus:bg-black/40 md:field-sizing-content md:max-w-[60%] md:flex-none"
                        aria-label="Tên khung"
                      />
                      <span className="hidden flex-1 md:block" />
                    </>
                  ) : (
                    <h4 className="min-w-0 flex-1 text-sm font-bold leading-tight text-white">{g.name}</h4>
                  )}
                  {cost && cost.total > 0 && (
                    <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-bold">
                      <span className="flex items-center gap-1 text-[#8ff5d2]" title="Tiền mua đủ khung này (đã trừ mảnh mua từ trước)">
                        <SoulIcon className="h-3 w-3" />
                        {cost.phase.toLocaleString("vi-VN")}
                      </span>
                      <span className="hidden text-text/50 @[19rem]:inline" title="Tổng tiền tính đến hết khung này">
                        Σ {cost.total.toLocaleString("vi-VN")}
                      </span>
                    </span>
                  )}
                  {edit && (
                    <button
                      type="button"
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Xoá khung "${g.name}"?`)) onChange?.(arrange(groups.filter((x) => x.id !== g.id)));
                      }}
                      className="text-text/40 hover:text-danger"
                      aria-label={`Xoá khung ${g.name}`}
                    >
                      ✕
                    </button>
                  )}
                </header>
                {edit ? (
                  <textarea
                    value={g.note ?? ""}
                    onChange={(e) => update(g.id, { note: e.target.value })}
                    onClick={(e) => e.stopPropagation()}
                    placeholder="Chú thích khung…"
                    rows={2}
                    className="field-sizing-content max-h-24 min-h-[2.2rem] resize-none border-b border-white/5 bg-transparent px-3 py-1 text-xs leading-snug [overflow-wrap:anywhere] text-text/70 outline-none placeholder:text-text/30"
                  />
                ) : (
                  g.note && <p className="whitespace-pre-line px-3 pt-2 text-[12.5px] leading-snug text-text/65 [overflow-wrap:anywhere]">{g.note}</p>
                )}
                <div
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
                      time={g.times?.[item.id]}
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
                      onRemove={edit ? () => update(g.id, { items: g.items.filter((id) => id !== item.id) }) : undefined}
                      note={g.itemNotes?.[item.id]}
                      onNote={edit ? (v) => update(g.id, { itemNotes: { ...g.itemNotes, [item.id]: v } }) : undefined}
                      onTime={edit ? (v) => update(g.id, { times: { ...g.times, [item.id]: v } }) : undefined}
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

      {!edit && optCount > 0 && (
        <button
          type="button"
          onClick={() => setShowOpt((v) => !v)}
          aria-expanded={showOpt}
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-4 py-2.5 text-left text-sm hover:border-gold/50 hover:bg-white/[0.04]"
        >
          <span>
            <span className="font-bold text-white">Đồ tuỳ trận</span>
            <span className="text-text/60"> · khắc chế, thay thế, tuỳ chọn ({optCount} khung). Đủ đồ chính rồi hãy xem.</span>
          </span>
          <span className="shrink-0 text-gold">{showOpt ? "Thu gọn ▴" : "Xem thêm ▾"}</span>
        </button>
      )}

      {edit && sel && (
        <ItemPicker
          items={items}
          itemMap={itemMap}
          abilities={abilities}
          group={sel}
          onClose={() => setSelected(null)}
          onToggle={(id) =>
            update(sel.id, { items: sel.items.includes(id) ? sel.items.filter((x) => x !== id) : [...sel.items, id] })
          }
          onImbue={(id, slot) => update(sel.id, { imbue: { ...sel.imbue, [id]: slot } })}
          onDragItem={(id) => {
            itemDrag.current = id == null ? null : { from: PICKER, id };
            if (id == null) setDropAt(null);
          }}
        />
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
  onToggle,
  onImbue,
  onClose,
  onDragItem,
}: {
  items: Item[] | null;
  itemMap: Map<number, Item>;
  abilities: Item[];
  group: ItemGroup;
  onToggle: (id: number) => void;
  onImbue: (itemId: number, slot: number) => void;
  onClose: () => void;
  /** Bắt đầu (id) / kết thúc (null) kéo một món từ bảng sang khung bất kỳ */
  onDragItem: (id: number | null) => void;
}) {
  const imbued = group.items.map((id) => itemMap.get(id)).filter((i): i is Item => Boolean(i && isImbue(i)));
  const [slot, setSlot] = useState<Slot | "all">("all");
  const [q, setQ] = useState("");
  const f = fold(q.trim());

  // Đẩy trang sang trái bằng bề rộng bảng (màn rộng) để khung bên phải không bị che
  useEffect(() => {
    document.body.classList.add("item-picker-open");
    return () => document.body.classList.remove("item-picker-open");
  }, []);
  const shown = (items ?? []).filter(
    (i) => (slot === "all" || i.slot === slot) && (!f || fold(`${i.name} ${i.nameAlt}`).includes(f)),
  );
  const tiers = [1, 2, 3, 4].map((t) => shown.filter((i) => i.tier === t));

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
      <div className="space-y-2 border-b border-white/10 p-3">
        <input className="input" placeholder="Tìm trang bị…" value={q} onChange={(e) => setQ(e.target.value)} autoFocus={matchMedia("(pointer: fine)").matches} />
        <div className="flex gap-1">
          {SLOTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSlot(s)}
              className={`flex-1 rounded px-2 py-1 text-xs font-semibold ${
                slot === s ? "bg-gold text-[#17130b]" : `bg-white/5 ${s === "all" ? "text-text/80" : SLOT_STYLE[s].text}`
              }`}
            >
              {s === "all" ? "Tất cả" : SLOT_STYLE[s].label}
            </button>
          ))}
        </div>
      </div>
      {imbued.length > 0 && (
        <div className="space-y-1.5 border-b border-white/10 bg-[#3a3560]/25 p-3">
          <p className="text-xs font-bold text-[#c9b8ff]">Phù phép cho kỹ năng nào?</p>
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
                  return (
                    <Hover key={i.id} content={<ItemTooltipCard item={i} />} className="block" tapToOpen={false}>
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
                        title="Bấm để lắp vào khung đang chọn · kéo thả vào khung bất kỳ"
                        className={`relative grid aspect-square w-full place-items-center rounded-md border ${st?.border ?? "border-line"} ${st?.bg ?? ""} ${
                          on ? "ring-2 ring-gold" : "opacity-85 hover:opacity-100"
                        }`}
                      >
                        {i.image && <img src={img(i.image, 96)} alt={i.name} loading="lazy" className="h-[70%] w-[70%] object-contain" />}
                        {on && <span className="absolute right-0.5 top-0 text-xs font-black text-gold">✓</span>}
                      </button>
                      {/* Tên dưới icon: điện thoại không rê chuột xem tooltip được */}
                      <span className="mt-0.5 line-clamp-2 break-words text-center text-[10px] leading-tight text-text/60">{i.name}</span>
                    </Hover>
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
