"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import { compact } from "@/lib/usage";
import { DUO_EXTRA, DUO_MIN_MATCHES, DUO_SOULS, type Duo, type DuoKind, type MetaHero } from "@/lib/meta";

const KIND: Record<DuoKind, { label: string; desc: string; color: string; zone?: string }> = {
  snowball: { label: "Mạnh cả trận", desc: "Thắng đường, thắng luôn cả trận", color: "var(--color-q-good)", zone: "color-mix(in srgb, var(--color-q-good) 9%, transparent)" },
  scales: { label: "Ôm farm", desc: "Cuối game sẽ win", color: "var(--color-q-late)", zone: "color-mix(in srgb, var(--color-q-late) 8%, transparent)" },
  bully: { label: "Chỉ đi đường", desc: "Thắng đường rồi hụt hơi", color: "var(--color-q-early)", zone: "color-mix(in srgb, var(--color-q-early) 9%, transparent)" },
  struggles: { label: "Tan nát", desc: "Thua đường, không gỡ lại được", color: "var(--color-q-bad)", zone: "color-mix(in srgb, var(--color-q-bad) 9%, transparent)" },
  even: { label: "Bình thường", desc: "Kết quả đúng như đường", color: "rgba(255,255,255,0.3)" },
};
/** Tỉ lệ thắng của cặp tô theo kiểu cặp; "Bình thường" dùng chữ xám sáng cho dễ đọc */
const winColor = (kind: DuoKind) => (kind === "even" ? "var(--color-q-even)" : KIND[kind].color);
const ORDER: DuoKind[] = ["snowball", "scales", "bully", "struggles"];

const k = compact;
const signed = (v: number, unit = "") =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("vi-VN", { maximumFractionDigits: unit ? 1 : 0 })}${unit}`;
const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
const key = (d: Duo) => `${d.a}-${d.b}`;
/** Lọc theo tướng đã chọn: không chọn = tất cả, 1 tướng = cặp có tướng đó, 2 tướng = đúng cặp đó */
const matchSel = (d: Duo, sel: number[]) => sel.every((id) => d.a === id || d.b === id);

/** Thông tin tướng tối thiểu để vẽ (trang Meta dùng MetaHero, trang tướng dùng ô tướng) */
export type DuoHero = { name: string; card: string | null; icon?: string | null };

export function Face({ h, size = "h-7 w-7", ring }: { h?: DuoHero; size?: string; ring?: string }) {
  const src = h ? img(h.icon ?? h.card, 96, 75) : null;
  return (
    <span className={`block shrink-0 overflow-hidden rounded-full bg-[#2b2f2f] ${size}`} style={{ boxShadow: `0 0 0 2px ${ring ?? "rgba(0,0,0,0.6)"}` }}>
      {src && <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
    </span>
  );
}

/** Ảnh hai tướng của cặp; self = tướng đang xem → chỉ hiện đồng đội */
function Pair({ d, by, size = "h-7 w-7", self }: { d: Duo; by: Map<number, DuoHero>; size?: string; self?: number }) {
  const c = KIND[d.kind].color;
  return (
    <span className="flex -space-x-2">
      {[d.a, d.b]
        .filter((id) => id !== self)
        .map((id) => (
          <Face key={id} h={by.get(id)} size={size} ring={c} />
        ))}
    </span>
  );
}

function DuoCard({ d, by }: { d: Duo; by: Map<number, DuoHero> }) {
  const t = KIND[d.kind];
  const c = t.color === KIND.even.color ? "var(--color-q-even)" : t.color;
  const lane = d.souls >= 0 ? "var(--color-lane-win)" : "var(--color-win-lo)";
  return (
    <div className="w-[290px] rounded-xl border border-white/15 bg-[#151817]/95 p-3.5 text-sm shadow-2xl backdrop-blur">
      {/* Cặp tướng + số trận */}
      <div className="flex items-center gap-2.5">
        <Pair d={d} by={by} size="h-10 w-10" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold leading-tight text-white">
            {by.get(d.a)?.name} <span className="text-text/40">+</span> {by.get(d.b)?.name}
          </p>
          <p className="text-[11px] text-text/50">{k(d.matches)} trận đi chung đường</p>
        </div>
      </div>

      {/* Kiểu cặp */}
      <div className="mt-2.5 rounded-md px-2.5 py-1.5" style={{ background: `color-mix(in oklab, ${c} 14%, transparent)` }}>
        <p className="text-xs font-black uppercase tracking-wider" style={{ color: c }}>
          {t.label}
        </p>
        <p className="text-[11.5px] text-text/70">{t.desc}</p>
      </div>

      {/* 3 chỉ số chính */}
      <dl className="mt-2.5 space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-text/70">Tỉ lệ thắng cả trận</dt>
          <dd className="font-display text-xl tabular-nums" style={{ color: winColor(d.kind) }}>{pct(d.win)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-text/70">
            Souls so với cặp địch
            <span className="block text-[10.5px] text-text/40">ở phút 15 (cả cặp)</span>
          </dt>
          <dd className="font-display text-xl tabular-nums" style={{ color: lane }}>
            {signed(d.souls)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="text-text/70">
            Thắng hơn dự đoán
            <span className="block text-[10.5px] text-text/40">so với các cặp có cùng mức souls</span>
          </dt>
          <dd className={`font-display text-xl tabular-nums ${d.extra >= 0 ? "text-win-hi" : "text-win-lo"}`}>{signed(d.extra, "%")}</dd>
        </div>
      </dl>
    </div>
  );
}

// ---------------- Biểu đồ ----------------

/** Vạch trục đối xứng quanh 0, bước tròn (1, 2, 2,5, 5 × 10ⁿ), khoảng 3 vạch mỗi bên */
function niceTicks(max: number) {
  const raw = max / 4;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((x) => x >= raw) ?? 10 * p;
  const out: number[] = [];
  for (let v = -Math.floor(max / step) * step; v <= max; v += step) out.push(Math.round(v * 100) / 100);
  return out;
}

function DuoChart({
  duos,
  by,
  sel,
  marked,
  focus,
  setFocus,
  self,
}: {
  duos: Duo[];
  by: Map<number, DuoHero>;
  /** Biểu đồ của riêng một tướng: ảnh trên biểu đồ chỉ hiện đồng đội */
  self?: number;
  /** Tướng đang lọc (tối đa 2) */
  sel: number[];
  /** Cặp hiện ảnh tướng thay cho chấm */
  marked: Set<string>;
  focus: Duo | null;
  setFocus: (d: Duo | null) => void;
}) {
  const xm = Math.max(DUO_SOULS * 2, ...duos.map((d) => Math.abs(d.souls))) * 1.08;
  const ym = Math.max(DUO_EXTRA * 2, ...duos.map((d) => Math.abs(d.extra))) * 1.08;
  const X = (v: number) => 50 + (v / xm) * 50;
  const Y = (v: number) => 50 - (v / ym) * 50;
  const maxM = Math.max(...duos.map((d) => d.matches));
  const size = (m: number) => 5 + Math.sqrt(m / maxM) * 11;
  const xTicks = niceTicks(xm);
  const yTicks = niceTicks(ym);
  const hit = (d: Duo) => matchSel(d, sel);
  // Vẽ cặp nổi bật sau cùng để nằm trên
  const list = [...duos].sort((a, b) => Number(hit(a)) - Number(hit(b)) || Number(marked.has(key(a))) - Number(marked.has(key(b))));

  const zones: { kind: DuoKind; l: number; r: number; t: number; b: number; pos: string }[] = [
    { kind: "scales", l: 0, r: X(DUO_SOULS), t: 0, b: Y(DUO_EXTRA), pos: "left-2 top-2" },
    { kind: "snowball", l: X(DUO_SOULS), r: 100, t: 0, b: Y(DUO_EXTRA), pos: "right-2 top-2" },
    { kind: "struggles", l: 0, r: X(-DUO_SOULS), t: Y(-DUO_EXTRA), b: 100, pos: "left-2 bottom-2" },
    { kind: "bully", l: X(DUO_SOULS), r: 100, t: Y(-DUO_EXTRA), b: 100, pos: "right-2 bottom-2" },
  ];

  return (
    <div className="flex gap-2">
      <div className="hidden w-11 shrink-0 pb-9 sm:block">
        <div className="relative h-full">
          <span className="absolute left-0 top-1/2 -translate-x-[40%] -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Thắng hơn dự đoán ↑
          </span>
          {yTicks.map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {signed(v, "%")}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative h-[380px] rounded-xl border border-white/10 bg-[#111413] [--k:0.55] sm:h-[540px] sm:[--k:1]"
          onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
        >
          {zones.map((z) => (
            <div
              key={z.kind}
              className="pointer-events-none absolute"
              style={{ left: `${z.l}%`, width: `${z.r - z.l}%`, top: `${z.t}%`, height: `${z.b - z.t}%`, background: KIND[z.kind].zone }}
            >
              <span
                className={`absolute ${z.pos} rounded border px-1.5 py-0.5 text-[9.5px] font-black uppercase tracking-wider sm:text-[11px]`}
                style={{ color: KIND[z.kind].color, borderColor: `color-mix(in srgb, ${KIND[z.kind].color} 40%, transparent)`, background: "rgba(10,12,12,0.6)" }}
              >
                {KIND[z.kind].label}
              </span>
            </div>
          ))}
          <span className="absolute inset-y-0 border-l border-dashed border-white/20" style={{ left: "50%" }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/20" style={{ top: "50%" }} />
          {list.map((d) => {
            const on = hit(d);
            const pic = on && marked.has(key(d));
            const s = size(d.matches);
            const f = focus && key(focus) === key(d);
            return (
              <button
                key={key(d)}
                type="button"
                onPointerEnter={() => setFocus(d)}
                onFocus={() => setFocus(d)}
                onClick={() => setFocus(d)}
                aria-label={`${by.get(d.a)?.name} + ${by.get(d.b)?.name}: ${signed(d.souls)} souls, thắng ${pct(d.win)}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition ${f ? "z-30 scale-125" : pic ? "z-20" : on ? "z-10" : "z-0"}`}
                // Cặp "Bình thường" mờ hơn để bốn nhóm nổi lên
                style={{ left: `${X(d.souls)}%`, top: `${Y(d.extra)}%`, opacity: !on ? 0.12 : d.kind === "even" && !pic && !f ? 0.4 : 1 }}
              >
                {pic ? (
                  <Pair d={d} by={by} size="h-6 w-6 sm:h-8 sm:w-8" self={self} />
                ) : (
                  <span
                    className="block rounded-full"
                    style={{
                      width: `calc(${s}px * var(--k))`,
                      height: `calc(${s}px * var(--k))`,
                      background: KIND[d.kind].color,
                      boxShadow: f ? "0 0 0 2px #fff" : "0 0 0 1px rgba(0,0,0,0.5)",
                    }}
                  />
                )}
              </button>
            );
          })}
          {focus && (
            <div
              className="pointer-events-none absolute z-40 hidden sm:block"
              style={{
                left: X(focus.souls) > 55 ? undefined : `calc(${X(focus.souls)}% + 20px)`,
                right: X(focus.souls) > 55 ? `calc(${100 - X(focus.souls)}% + 20px)` : undefined,
                top: `clamp(8px, calc(${Y(focus.extra)}% - 90px), calc(100% - 290px))`,
              }}
            >
              <DuoCard d={focus} by={by} />
            </div>
          )}
        </div>
        <div className="relative mt-1 h-8">
          {xTicks.map((v) => (
            <span key={v} className="absolute -translate-x-1/2 text-[10px] tabular-nums text-text/45" style={{ left: `${X(v)}%` }}>
              {v === 0 ? "Hoà" : signed(v)}
            </span>
          ))}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Souls hơn cặp địch ở phút 15 →
          </span>
        </div>
        {focus && (
          <div className="mt-2 sm:hidden">
            <DuoCard d={focus} by={by} />
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------- Bảng cặp ----------------

type Col = { key: string; label: string; get: (d: Duo) => number; title?: string };
const COLS: Col[] = [
  { key: "matches", label: "Trận", get: (d) => d.matches },
  { key: "win", label: "Thắng", get: (d) => d.win },
  { key: "souls", label: "Souls phút 15", get: (d) => d.souls, title: "Souls cả cặp hơn cặp địch ở phút 15" },
  { key: "extra", label: "Hơn dự đoán", get: (d) => d.extra, title: "Tỉ lệ thắng hơn các cặp có cùng mức souls ở phút 15 (điểm %)" },
];
const PAGE = 25;

function DuoTable({ duos: all, by, heroes, onPick }: { duos: Duo[]; by: Map<number, MetaHero>; heroes: MetaHero[]; onPick: (d: Duo) => void }) {
  // Bộ lọc tướng riêng của bảng (không dính bộ lọc biểu đồ phía trên)
  const [sel, setSel] = useState<number[]>([]);
  const duos = useMemo(() => all.filter((d) => matchSel(d, sel)), [all, sel]);
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 }>({ key: "win", dir: -1 });
  const [kind, setKind] = useState<DuoKind | "all">("all");
  const [shown, setShown] = useState(PAGE);
  const col = COLS.find((c) => c.key === sort.key)!;
  const list = useMemo(
    () => duos.filter((d) => kind === "all" || d.kind === kind).sort((a, b) => (col.get(a) - col.get(b)) * sort.dir),
    [duos, kind, col, sort.dir],
  );
  const winMax = Math.max(...duos.map((d) => Math.abs(d.win - 0.5)), 0.01);

  return (
    <div>
      <div className="mb-3">
        <HeroFilter
          heroes={heroes}
          value={sel}
          onChange={(v) => {
            setSel(v);
            setShown(PAGE);
          }}
        />
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(["all", ...ORDER, "even"] as const).map((x) => {
          const on = kind === x;
          const c = x === "all" ? "#d6aa54" : KIND[x].color;
          return (
            <button
              key={x}
              type="button"
              onClick={() => {
                setKind(x);
                setShown(PAGE);
              }}
              aria-pressed={on}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition ${on ? "text-[#121514]" : "text-text/75 hover:text-white"}`}
              style={{ borderColor: on ? c : "rgba(255,255,255,0.12)", background: on ? c : "transparent" }}
            >
              {x === "all" ? "Tất cả" : KIND[x].label} <span className="opacity-70">{x === "all" ? duos.length : duos.filter((d) => d.kind === x).length}</span>
            </button>
          );
        })}
      </div>
      <div className="paper overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-[11px] font-bold uppercase tracking-wider text-text/55">
              <th className="px-4 py-3">Cặp</th>
              <th className="px-3 py-3">Kiểu</th>
              {COLS.map((c) => (
                <th key={c.key} className="px-3 py-3" aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                  <button
                    type="button"
                    title={c.title}
                    onClick={() => setSort((s) => ({ key: c.key, dir: s.key === c.key ? (-s.dir as 1 | -1) : -1 }))}
                    className={`flex items-center gap-1 uppercase hover:text-white ${sort.key === c.key ? "text-white" : ""}`}
                  >
                    {c.label}
                    <span className="text-[9px]">{sort.key === c.key ? (sort.dir === -1 ? "▼" : "▲") : ""}</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.slice(0, shown).map((d, i) => {
              const t = KIND[d.kind];
              const A = by.get(d.a);
              const B = by.get(d.b);
              return (
                <tr
                  key={key(d)}
                  onClick={() => onPick(d)}
                  className={`cursor-pointer border-b border-white/5 hover:bg-white/[0.05] ${i % 2 ? "bg-white/[0.015]" : ""}`}
                >
                  <td className="px-4 py-2">
                    <span className="flex items-center gap-3">
                      <Pair d={d} by={by} size="h-8 w-8" />
                      <span className="text-[13px] leading-tight">
                        <Link href={A?.href ?? "#"} onClick={(e) => e.stopPropagation()} className="font-bold text-white hover:text-gold">
                          {A?.name}
                        </Link>
                        <span className="text-text/40"> + </span>
                        <Link href={B?.href ?? "#"} onClick={(e) => e.stopPropagation()} className="font-bold text-white hover:text-gold">
                          {B?.name}
                        </Link>
                      </span>
                    </span>
                  </td>
                  <td className="px-3 py-2">
                    <span
                      className="whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-bold"
                      style={{ color: d.kind === "even" ? "var(--color-q-even)" : t.color, background: d.kind === "even" ? "rgba(255,255,255,0.06)" : `color-mix(in srgb, ${t.color} 12%, transparent)` }}
                    >
                      {t.label}
                    </span>
                  </td>
                  <td className="px-3 py-2 tabular-nums text-text/75">{k(d.matches)}</td>
                  <td className="px-3 py-2">
                    <span className="flex items-center gap-2 tabular-nums">
                      <b className="w-12" style={{ color: winColor(d.kind) }}>{pct(d.win)}</b>
                      <span className="relative h-1.5 w-16 rounded-full bg-white/10">
                        <span
                          className="absolute top-0 h-full rounded-full"
                          style={{
                            left: d.win >= 0.5 ? "50%" : `${50 - (Math.abs(d.win - 0.5) / winMax) * 50}%`,
                            width: `${(Math.abs(d.win - 0.5) / winMax) * 50}%`,
                            background: d.win >= 0.5 ? "var(--color-lane-win)" : "var(--color-lane-loss)",
                          }}
                        />
                      </span>
                    </span>
                  </td>
                  <td className={`px-3 py-2 font-bold tabular-nums ${d.souls >= 0 ? "text-lane-win" : "text-win-lo"}`}>{signed(d.souls)}</td>
                  <td className={`px-3 py-2 font-bold tabular-nums ${d.extra >= 0 ? "text-win-hi" : "text-win-lo"}`}>{signed(d.extra, "%")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {!list.length && <p className="px-4 py-6 text-sm text-text/50">Không có cặp nào.</p>}
      </div>
      {shown < list.length && (
        <button type="button" onClick={() => setShown((s) => s + PAGE * 2)} className="btn mt-3 w-full">
          Xem thêm ({list.length - shown} cặp)
        </button>
      )}
    </div>
  );
}

// ---------------- Bộ lọc tướng ----------------

/** Chọn tối đa 2 tướng: 1 tướng = mọi cặp có tướng đó, 2 tướng = đúng cặp đó. Đủ 2 thì phải bỏ chọn một tướng mới chọn tướng khác. */
function HeroFilter({ heroes, value, onChange }: { heroes: MetaHero[]; value: number[]; onChange: (v: number[]) => void }) {
  const full = value.length >= 2;
  return (
    <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
      <button
        type="button"
        onClick={() => onChange([])}
        aria-pressed={!value.length}
        className={`h-9 shrink-0 rounded-lg px-3 text-xs font-black uppercase tracking-wider ${!value.length ? "bg-gold text-on-gold" : "bg-white/5 text-text/70 hover:text-white"}`}
      >
        {value.length ? "Bỏ chọn" : "Tất cả"}
      </button>
      {heroes.map((h) => {
        const on = value.includes(h.id);
        const locked = full && !on;
        return (
          <button
            key={h.id}
            type="button"
            disabled={locked}
            onClick={() => onChange(on ? value.filter((id) => id !== h.id) : [...value, h.id])}
            aria-pressed={on}
            title={locked ? `${h.name} — đã chọn đủ 2 tướng, bỏ chọn một tướng để đổi` : h.name}
            aria-label={`Lọc cặp có ${h.name}`}
            className={`shrink-0 rounded-full transition ${on ? "scale-110" : locked ? "cursor-not-allowed opacity-20" : value.length ? "opacity-50 hover:opacity-100" : "opacity-85 hover:opacity-100"}`}
          >
            <Face h={h} size="h-9 w-9" ring={on ? "#d6aa54" : "rgba(0,0,0,0.6)"} />
          </button>
        );
      })}
      <span className="self-center whitespace-nowrap pl-1 text-[11px] text-text/45">
        {value.length === 0 ? "Chọn 1 tướng để xem mọi cặp, 2 tướng để xem đúng cặp đó" : value.length === 1 ? "Chọn thêm 1 tướng để xem đúng cặp" : "Bỏ chọn một tướng để đổi"}
      </span>
    </div>
  );
}

// ---------------- Tab Cặp đi đường ----------------

/**
 * Khoảng trục sát dữ liệu: biên = giá trị nhỏ / lớn nhất ± 6% (không làm tròn ra xa), vạch tròn số theo bước
 * 1 / 2 / 2,5 / 5 × 10ⁿ nằm trong khoảng đó (khoảng 5–7 vạch). center: giữ đường chia vùng nằm trong khung.
 */
function niceAxis(lo: number, hi: number, center?: number) {
  if (center != null) {
    lo = Math.min(lo, center);
    hi = Math.max(hi, center);
  }
  const span = hi - lo || Math.abs(hi) || 1;
  const a = lo - span * 0.06;
  const b = hi + span * 0.06;
  const raw = (b - a) / 6;
  const p = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? 10 * p;
  const ticks: number[] = [];
  for (let v = Math.ceil(a / step) * step; v <= b + step / 1000; v += step) ticks.push(Math.round(v / step) * step);
  return { a, b, ticks };
}
type Quad = { title: string; sub: string; color: string };
const CORNER = ["left-3 top-2.5", "right-3 top-2.5 text-right", "left-3 bottom-2.5", "right-3 bottom-2.5 text-right"];
const AT = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];
const tint = (c: string) => `color-mix(in srgb, ${c} 26%, transparent)`;

/** Thẻ chỉ số của một cặp khi rê chuột trên biểu đồ */
function ScatterCard({ d, by }: { d: Duo; by: Map<number, DuoHero> }) {
  const rowsDef: [string, string, string?][] = [
    ["Tỉ lệ thắng cả trận", pct(d.win)],
    ["Thắng đường phút 15", pct(d.laneWin), "bỏ hoà, lệch dưới 2.000 souls"],
    ["Souls hơn cặp địch", signed(d.souls), "ở phút 15"],
    ["Souls cả cặp", k(d.soulsValue), "ở phút 15"],
    ["Sát thương lên tướng", k(d.damage), "cả cặp, tới phút 15"],
  ];
  return (
    <div className="w-[280px] rounded-xl border border-white/15 bg-[#151817]/95 p-3.5 text-sm shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2.5">
        <span className="flex -space-x-2">
          <Face h={by.get(d.a)} size="h-10 w-10" />
          <Face h={by.get(d.b)} size="h-10 w-10" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold leading-tight text-white">
            {by.get(d.a)?.name} <span className="text-text/40">+</span> {by.get(d.b)?.name}
          </p>
          <p className="text-[11px] text-text/50">{k(d.matches)} trận đi chung đường</p>
        </div>
      </div>
      <dl className="mt-2.5 space-y-1.5">
        {rowsDef.map(([l, v, sub]) => (
          <div key={l} className="flex items-baseline justify-between gap-3">
            <dt className="text-text/70">
              {l}
              {sub && <span className="block text-[10.5px] text-text/40">{sub}</span>}
            </dt>
            <dd className="font-display text-lg tabular-nums text-white">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * Biểu đồ tán xạ các cặp, cùng kiểu với biểu đồ tướng của tab Tướng: mỗi cặp một chấm màu theo góc,
 * cặp nổi bật (hoặc cặp của tướng đang lọc) hiện ảnh. quads: trên trái, trên phải, dưới trái, dưới phải.
 */
function DuoScatter({
  duos,
  by,
  sel,
  x,
  y,
  fx,
  fy,
  xLabel,
  yLabel,
  midX,
  midY,
  quads,
}: {
  duos: Duo[];
  by: Map<number, DuoHero>;
  sel: number[];
  x: (d: Duo) => number;
  y: (d: Duo) => number;
  fx: (v: number) => string;
  fy: (v: number) => string;
  xLabel: string;
  yLabel: string;
  midX: number;
  midY: number;
  quads: [Quad, Quad, Quad, Quad];
}) {
  const [focus, setFocus] = useState<Duo | null>(null);
  const xs = duos.map(x);
  const ys = duos.map(y);
  const ax = niceAxis(Math.min(...xs), Math.max(...xs), midX);
  const ay = niceAxis(Math.min(...ys), Math.max(...ys), midY);
  const [x0, x1] = [ax.a, ax.b];
  const [y0, y1] = [ay.a, ay.b];
  const X = (v: number) => ((v - x0) / (x1 - x0)) * 100;
  const Y = (v: number) => 100 - ((v - y0) / (y1 - y0)) * 100;
  const quadOf = (d: Duo) => (y(d) >= midY ? 0 : 2) + (x(d) >= midX ? 1 : 0);
  const hit = (d: Duo) => matchSel(d, sel);
  // Ảnh: lọc theo tướng → 10 cặp nhiều trận nhất; không lọc → mỗi góc 2 cặp xa tâm nhất (từ 3.000 trận)
  const marked = useMemo(() => {
    const sx = x1 - x0 || 1;
    const sy = y1 - y0 || 1;
    const far = (d: Duo) => Math.hypot((x(d) - midX) / sx, (y(d) - midY) / sy);
    if (sel.length)
      return new Set(
        duos
          .filter(hit)
          .sort((a, b) => b.matches - a.matches)
          .slice(0, 10)
          .map(key),
      );
    return new Set(
      [0, 1, 2, 3].flatMap((q) =>
        duos
          .filter((d) => quadOf(d) === q && d.matches >= 3 * DUO_MIN_MATCHES)
          .sort((a, b) => far(b) - far(a))
          .slice(0, 2)
          .map(key),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duos, sel, midX, midY, x0, x1, y0, y1]);
  const maxM = Math.max(...duos.map((d) => d.matches));
  const size = (m: number) => 4 + Math.sqrt(m / maxM) * 9;
  const list = [...duos].sort((a, b) => Number(hit(a)) - Number(hit(b)) || Number(marked.has(key(a))) - Number(marked.has(key(b))));

  return (
    <div className="flex gap-2">
      <div className="hidden w-12 shrink-0 pb-9 sm:block">
        <div className="relative h-full">
          <span className="absolute left-0 top-1/2 -translate-x-[38%] -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            {yLabel}
          </span>
          {ay.ticks.map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {fy(v)}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative isolate h-[460px] overflow-hidden rounded-xl border border-white/10 [--k:0.6] sm:h-[640px] sm:[--k:1]"
          style={{ background: `${quads.map((q, i) => `radial-gradient(circle at ${AT[i]}, ${tint(q.color)}, transparent 58%)`).join(", ")}, #121514` }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
        >
          {ay.ticks.map((v) => (
            <span key={`gy${v}`} className="pointer-events-none absolute inset-x-0 border-t border-white/[0.04]" style={{ top: `${Y(v)}%` }}>
              <span className="absolute left-1 -translate-y-full text-[9px] tabular-nums text-text/40 sm:hidden">{fy(v)}</span>
            </span>
          ))}
          {ax.ticks.map((v) => (
            <span key={`gx${v}`} className="pointer-events-none absolute inset-y-0 border-l border-white/[0.04]" style={{ left: `${X(v)}%` }} />
          ))}
          {quads.map((q, i) => (
            <div key={q.title} className={`pointer-events-none absolute z-30 rounded-md bg-[#0d0f0f]/70 px-1.5 py-0.5 backdrop-blur-[2px] ${CORNER[i]}`}>
              <p className="text-xs font-black uppercase tracking-wider sm:text-sm" style={{ color: q.color }}>
                {q.title}
              </p>
              <p className="hidden text-[10px] uppercase tracking-wide text-text/40 sm:block">{q.sub}</p>
            </div>
          ))}
          <span className="absolute inset-y-0 border-l border-dashed border-white/25" style={{ left: `${X(midX)}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/25" style={{ top: `${Y(midY)}%` }} />
          {list.map((d) => {
            const on = hit(d);
            const pic = on && marked.has(key(d));
            const f = focus && key(focus) === key(d);
            const c = quads[quadOf(d)].color;
            const s = size(d.matches);
            return (
              <button
                key={key(d)}
                type="button"
                onPointerEnter={() => setFocus(d)}
                onFocus={() => setFocus(d)}
                onClick={() => setFocus(d)}
                aria-label={`${by.get(d.a)?.name} + ${by.get(d.b)?.name}`}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition ${f ? "z-30 scale-125" : pic ? "z-20" : on ? "z-10" : "z-0"}`}
                style={{ left: `${X(x(d))}%`, top: `${Y(y(d))}%`, opacity: on ? 1 : 0.1 }}
              >
                {pic ? (
                  <span className="flex -space-x-2">
                    <Face h={by.get(d.a)} size="h-6 w-6 sm:h-8 sm:w-8" ring={c} />
                    <Face h={by.get(d.b)} size="h-6 w-6 sm:h-8 sm:w-8" ring={c} />
                  </span>
                ) : (
                  <span
                    className="block rounded-full"
                    style={{
                      width: `calc(${s}px * var(--k))`,
                      height: `calc(${s}px * var(--k))`,
                      background: c,
                      opacity: 0.75,
                      boxShadow: f ? "0 0 0 2px #fff" : "0 0 0 1px rgba(0,0,0,0.5)",
                    }}
                  />
                )}
              </button>
            );
          })}
          {focus && (
            <div
              className="pointer-events-none absolute z-40 hidden sm:block"
              style={{
                left: X(x(focus)) > 55 ? undefined : `calc(${X(x(focus))}% + 20px)`,
                right: X(x(focus)) > 55 ? `calc(${100 - X(x(focus))}% + 20px)` : undefined,
                top: `clamp(8px, calc(${Y(y(focus))}% - 90px), calc(100% - 260px))`,
              }}
            >
              <ScatterCard d={focus} by={by} />
            </div>
          )}
        </div>
        <div className="relative mt-1 h-8">
          {ax.ticks.map((v) => (
            <span key={v} className="absolute -translate-x-1/2 text-[10px] tabular-nums text-text/45" style={{ left: `${X(v)}%` }}>
              {fx(v)}
            </span>
          ))}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">{xLabel}</span>
        </div>
        {focus && (
          <div className="mt-2 sm:hidden">
            <ScatterCard d={focus} by={by} />
          </div>
        )}
      </div>
    </div>
  );
}

export function MetaDuos({ duos, heroes }: { duos: Duo[]; heroes: MetaHero[] }) {
  const by = useMemo(() => new Map(heroes.map((h) => [h.id, h])), [heroes]);
  const [sel, setSel] = useState<number[]>([]);
  const chartRef = useRef<HTMLDivElement>(null);
  const sorted = useMemo(() => [...heroes].sort((a, b) => a.name.localeCompare(b.name)), [heroes]);

  if (!duos.length) return <p className="paper rounded-2xl p-5 text-sm text-text/70">Chưa tải được số liệu cặp đi đường từ deadlock-api. Hãy thử lại sau.</p>;

  return (
    <div className="space-y-6">
      {/* Chọn tướng để lọc biểu đồ */}
      <HeroFilter
        heroes={sorted}
        value={sel}
        onChange={setSel}
      />

      <div ref={chartRef} className="min-w-0 scroll-mt-32 space-y-8">
        <section>
          <h3 className="mb-1 font-display text-2xl text-white">Đầu game hay cuối game</h3>
          <p className="mb-3 text-sm text-text/60">Ngang: tỉ lệ thắng đường của cặp ở phút 15 (bỏ hoà) · dọc: tỉ lệ thắng cả trận · chia ở mốc 50%. Ảnh: các cặp nổi bật nhất mỗi góc (từ 3.000 trận).</p>
          <DuoScatter
            duos={duos}
            by={by}
            sel={sel}
            x={(d) => d.laneWin}
            y={(d) => d.win}
            fx={(v) => `${Math.round(v * 100)}%`}
            fy={(v) => `${Math.round(v * 100)}%`}
            xLabel="Tỉ lệ thắng đường (phút 15) →"
            yLabel="Tỉ lệ thắng cả trận"
            midX={0.5}
            midY={0.5}
            quads={[
              { title: "Mạnh cuối game", sub: "Thua đường · vẫn thắng trận", color: "var(--color-q-late)" },
              { title: "Mạnh cả trận", sub: "Thắng đường · thắng trận", color: "var(--color-q-good)" },
              { title: "Yếu", sub: "Thua đường · thua trận", color: "var(--color-q-bad)" },
              { title: "Mạnh đầu game", sub: "Thắng đường · hụt hơi về sau", color: "var(--color-q-early)" },
            ]}
          />
        </section>
        <section>
          <h3 className="mb-1 font-display text-2xl text-white">Đi đường</h3>
          <p className="mb-3 text-sm text-text/60">Ngang: sát thương lên tướng tới phút 15 · dọc: souls ở phút 15 (cả hai người của cặp) · chia ở mức trung bình.</p>
          <DuoScatter
            duos={duos}
            by={by}
            sel={sel}
            x={(d) => d.damage}
            y={(d) => d.soulsValue}
            fx={k}
            fy={k}
            xLabel="Sát thương lên tướng ở phút 15 (cả cặp)"
            yLabel="Souls ở phút 15 (cả cặp)"
            midX={duos.reduce((s2, d) => s2 + d.damage, 0) / duos.length}
            midY={duos.reduce((s2, d) => s2 + d.soulsValue, 0) / duos.length}
            quads={[
              { title: "Chuyên farm", sub: "Nhiều souls · ít sát thương", color: "var(--color-q-late)" },
              { title: "Áp đảo", sub: "Nhiều souls · nhiều sát thương", color: "var(--color-q-good)" },
              { title: "Chật vật", sub: "Ít souls · ít sát thương", color: "var(--color-q-bad)" },
              { title: "Hổ báo", sub: "Ít souls · nhiều sát thương", color: "var(--color-q-early)" },
            ]}
          />
        </section>
      </div>

      <section>
        <h2 className="mb-3 font-display text-2xl text-white">Bảng cặp đi đường</h2>
        <DuoTable
          duos={duos}
          by={by}
          heroes={sorted}
          onPick={(d) => {
            // Lọc biểu đồ đúng cặp này (hiện ảnh cặp trên cả hai biểu đồ)
            setSel([d.a, d.b]);
            chartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      </section>
    </div>
  );
}

// ---------------- Biểu đồ cho một tướng (tab Duo của trang tướng) ----------------

export function HeroDuoChart({ heroId, heroName, duos, heroes }: { heroId: number; heroName: string; duos: Duo[]; heroes: Map<number, DuoHero> }) {
  const [focus, setFocus] = useState<Duo | null>(null);
  // Hiện ảnh đồng đội cho các cặp nhiều trận nhất và các cặp lệch nhiều nhất mỗi nhóm
  const marked = useMemo(() => {
    const big = [...duos].sort((a, b) => b.matches - a.matches).slice(0, 8);
    const odd = ORDER.flatMap((kd) =>
      duos
        .filter((d) => d.kind === kd)
        .sort((a, b) => Math.abs(b.extra) - Math.abs(a.extra))
        .slice(0, 2),
    );
    return new Set([...big, ...odd].map(key));
  }, [duos]);
  if (duos.length < 3) return null;
  return (
    <section className="paper mb-4 rounded-2xl p-4">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl text-white">Đường so với cả trận</h3>
        <span className="text-xs text-text/50">
          {duos.length} đồng đội cùng đường của {heroName}
        </span>
      </div>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {ORDER.map((kd) => (
          <span key={kd} className="rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ color: KIND[kd].color, background: `color-mix(in srgb, ${KIND[kd].color} 12%, transparent)` }}>
            {KIND[kd].label} · {duos.filter((d) => d.kind === kd).length}
            <span className="font-normal text-text/55"> — {KIND[kd].desc}</span>
          </span>
        ))}
      </div>
      <DuoChart duos={duos} by={heroes} sel={[heroId]} marked={marked} focus={focus} setFocus={setFocus} self={heroId} />
    </section>
  );
}
