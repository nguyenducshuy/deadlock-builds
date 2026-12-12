"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { statsModeDesc } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import { useStatsMode } from "./StatsMode";
import type { Comp, LanePair, PairWL, WL } from "@/lib/comp";
import { LANES } from "@/lib/lanes";
import type { MetaHero } from "@/lib/meta";
import { Face } from "./MetaDuos";

type Side = "ta" | "dich";
const SIDE = {
  ta: { label: "Đội bạn", color: "var(--color-gold)" },
  dich: { label: "Đội địch", color: "var(--color-q-bad)" },
} as const;
const SIZE = 6;

const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
const rate = (w: WL) => (w.matches ? w.wins / w.matches : 0);
/** Cùng ngưỡng màu với Counter / Duo: từ 52% xanh dương, dưới 48% đỏ */
const winColor = (w: number) => (w >= 0.52 ? "var(--color-win-hi)" : w < 0.48 ? "var(--color-win-lo)" : "var(--color-win-mid)");
const num = (v: number, d = 0) => v.toLocaleString("vi-VN", { maximumFractionDigits: d });

function Team({
  side,
  ids,
  by,
  active,
  onActivate,
  onRemove,
}: {
  side: Side;
  ids: number[];
  by: Map<number, MetaHero>;
  active: boolean;
  onActivate: () => void;
  onRemove: (id: number) => void;
}) {
  const c = SIDE[side].color;
  return (
    <div
      onClick={onActivate}
      className={`flex-1 cursor-pointer rounded-xl border-2 p-3 transition ${active ? "bg-white/[0.05]" : "border-white/10 hover:border-white/25"}`}
      style={active ? { borderColor: c } : undefined}
    >
      <button type="button" aria-pressed={active} className="mb-2 block text-left text-xs font-black uppercase tracking-wider" style={{ color: c }}>
        {SIDE[side].label}
        {active && <span className="ml-1.5 font-semibold normal-case tracking-normal text-text/50">· đang chọn</span>}
      </button>
      <div className="grid grid-cols-6 gap-1.5">
        {Array.from({ length: SIZE }, (_, i) => {
          const id = ids[i];
          const h = id ? by.get(id) : undefined;
          return h ? (
            <button
              key={i}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRemove(id);
              }}
              title={`Bỏ ${h.name}`}
              aria-label={`Bỏ ${h.name} khỏi ${SIDE[side].label.toLowerCase()}`}
              className="group flex min-w-0 flex-col items-center gap-1"
            >
              <Face h={h} size="h-10 w-10 sm:h-12 sm:w-12" ring={c} />
              <span className="w-full truncate text-center text-[11px] font-bold text-white group-hover:line-through">{h.name}</span>
            </button>
          ) : (
            <span key={i} className="flex flex-col items-center gap-1">
              <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-dashed border-white/20 text-lg text-text/40 sm:h-12 sm:w-12">+</span>
              <span className="text-[11px] text-transparent">.</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Ô tỉ lệ thắng lớn */
function Big({ title, wl, color }: { title: string; wl: WL | null; color?: string }) {
  if (!wl) return null;
  const w = rate(wl);
  return (
    <div className="flex-1 rounded-xl bg-black/25 px-4 py-3 ring-1 ring-white/[0.07]" style={color ? { borderTop: `3px solid ${color}` } : undefined}>
      <p className="text-[11px] font-bold uppercase tracking-wider text-text/55">{title}</p>
      {wl.matches ? (
        <>
          <p className="font-display text-3xl tabular-nums" style={{ color: winColor(w) }}>
            {pct(w)}
          </p>
          <p className="text-xs tabular-nums text-text/50">
            {num(wl.wins)} thắng / {num(wl.matches)} trận
          </p>
        </>
      ) : (
        <p className="mt-1 text-sm text-text/50">Chưa có trận nào</p>
      )}
    </div>
  );
}

const laneOf = (id: number) => LANES.find((l) => l.id === id);
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("vi-VN", { maximumFractionDigits: 0 })}`;

/** Cách chia cặp + xếp đường đề xuất cho một đội (4 hoặc 6 tướng) */
function LanePlan({ title, plan, by, color }: { title: string; plan: LanePair[] | null; by: Map<number, MetaHero>; color: string }) {
  if (!plan) return null;
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <div className="border-b border-white/[0.07] px-3.5 py-2.5">
        <h3 className="text-sm font-bold" style={{ color }}>
          {title}
        </h3>
        <p className="text-[11px] text-text/50">Chọn cách chia cặp + đường có tổng tỉ lệ thắng cả trận cao nhất cho cả đội</p>
      </div>
      <ul className="divide-y divide-white/[0.05]">
        {plan.map((p) => {
          const ln = laneOf(p.lane)!;
          return (
            <li key={`${p.a}-${p.b}`} className="space-y-2 px-3.5 py-3" style={{ boxShadow: `inset 3px 0 0 ${ln.color}` }}>
              <div className="flex items-center gap-2.5">
                <span className="flex shrink-0 -space-x-1.5">
                  <Face h={by.get(p.a)} size="h-9 w-9" ring={ln.color} />
                  <Face h={by.get(p.b)} size="h-9 w-9" ring={ln.color} />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-bold text-white">
                  {by.get(p.a)?.name} + {by.get(p.b)?.name}
                </span>
                <span className="shrink-0 rounded-md px-2 py-0.5 text-xs font-black uppercase tracking-wider text-[#0b0d0d]" style={{ background: ln.color }}>
                  Đi {ln.name}
                </span>
              </div>
              {/* Cặp này ở cả 3 đường: thắng cả trận, số trận, souls hơn / kém cặp địch ở phút 15; đường đề xuất có viền */}
              <div className="grid grid-cols-3 gap-1.5">
                {p.byLane.map((l) => {
                  const o = laneOf(l.lane)!;
                  const on = l.lane === p.lane;
                  const w = rate(l);
                  return (
                    <div
                      key={l.lane}
                      className={`rounded-lg px-2 py-1.5 text-center leading-tight ${on ? "" : "opacity-60"}`}
                      style={{
                        background: `color-mix(in srgb, ${o.color} ${on ? 16 : 7}%, transparent)`,
                        boxShadow: on ? `inset 0 0 0 1.5px ${o.color}` : undefined,
                      }}
                    >
                      <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: o.color }}>
                        {o.name}
                        {on && " ✓"}
                      </p>
                      <p className="font-display text-lg tabular-nums" style={{ color: l.matches ? winColor(w) : undefined }}>
                        {l.matches ? pct(w) : "—"}
                      </p>
                      <p className="text-[10px] tabular-nums text-text/50">{l.matches ? `${compact(l.matches)} trận` : "chưa có trận"}</p>
                      {l.matches > 0 && (
                        <p className={`text-[10px] tabular-nums ${l.souls >= 0 ? "text-lane-win" : "text-win-lo"}`}>{signed(l.souls)} souls ph.15</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Bảng các cặp đi chung trong một đội, thắng nhiều trước */
function Pairs({ title, pairs, by, color }: { title: string; pairs: PairWL[]; by: Map<number, MetaHero>; color: string }) {
  if (!pairs.length) return null;
  const list = [...pairs].sort((x, y) => rate(y) - rate(x));
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <h3 className="border-b border-white/[0.07] px-3.5 py-2.5 text-sm font-bold" style={{ color }}>
        {title}
      </h3>
      <ul className="divide-y divide-white/[0.05]">
        {list.map((p) => {
          const a = by.get(p.a);
          const b = by.get(p.b);
          const w = rate(p);
          return (
            <li key={`${p.a}-${p.b}`} className="flex items-center gap-2.5 px-3.5 py-2">
              <span className="flex shrink-0 -space-x-1.5">
                <Face h={a} size="h-8 w-8" />
                <Face h={b} size="h-8 w-8" />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-white">
                {a?.name} + {b?.name}
              </span>
              <span className="text-right leading-tight">
                <span className="block text-sm font-bold tabular-nums" style={{ color: p.matches ? winColor(w) : undefined }}>
                  {p.matches ? pct(w) : "—"}
                </span>
                <span className="block text-[11px] tabular-nums text-text/45">{compact(p.matches)} trận</span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Lưới tướng đội bạn (hàng) gặp tướng đội địch (cột): tỉ lệ thắng của tướng đội bạn */
function Matchups({ comp, ally, enemy, by }: { comp: Comp; ally: number[]; enemy: number[]; by: Map<number, MetaHero> }) {
  if (!comp.matchups.length) return null;
  const cell = new Map(comp.matchups.map((m) => [`${m.a}>${m.b}`, m]));
  return (
    <div className="overflow-x-auto rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <table className="w-full min-w-[480px] text-sm">
        <caption className="border-b border-white/[0.07] px-3.5 py-2.5 text-left text-sm font-bold text-white">
          Đối đầu từng tướng <span className="font-normal text-text/50">· tỉ lệ thắng của tướng đội bạn</span>
        </caption>
        <thead>
          <tr>
            <th className="w-36" />
            {enemy.map((id) => (
              <th key={id} className="px-1 py-2" title={by.get(id)?.name}>
                <span className="flex flex-col items-center gap-1">
                  <Face h={by.get(id)} size="h-8 w-8" ring={SIDE.dich.color} />
                  <span className="max-w-16 truncate text-[10px] font-semibold text-text/60">{by.get(id)?.name}</span>
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {ally.map((a) => (
            <tr key={a}>
              <th className="px-3 py-1.5 text-left">
                <span className="flex items-center gap-2">
                  <Face h={by.get(a)} size="h-8 w-8" ring={SIDE.ta.color} />
                  <span className="truncate text-xs font-semibold text-white">{by.get(a)?.name}</span>
                </span>
              </th>
              {enemy.map((b) => {
                const m = cell.get(`${a}>${b}`);
                const w = m ? rate(m) : 0;
                return (
                  <td key={b} className="px-1 py-1.5 text-center" title={m ? `${by.get(a)?.name} gặp ${by.get(b)?.name}: ${num(m.matches)} trận` : undefined}>
                    {m?.matches ? (
                      <>
                        <span className="block font-bold tabular-nums" style={{ color: winColor(w) }}>
                          {pct(w)}
                        </span>
                        <span className="block text-[10px] tabular-nums text-text/40">{compact(m.matches)}</span>
                      </>
                    ) : (
                      <span className="text-text/30">—</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** So chỉ số trung bình mỗi trận của các tướng hai đội (trung bình một tướng, để hai đội khác số tướng vẫn so được), từ bảng chỉ số tướng */
function TeamStats({ ally, enemy, by }: { ally: number[]; enemy: number[]; by: Map<number, MetaHero> }) {
  if (!ally.length && !enemy.length) return null;
  const team = (ids: number[]) => ids.map((id) => by.get(id)).filter((h): h is MetaHero => Boolean(h));
  const A = team(ally);
  const E = team(enemy);
  const avg = (hs: MetaHero[], f: (h: MetaHero) => number) => (hs.length ? hs.reduce((s, h) => s + f(h), 0) / hs.length : 0);
  const rowsDef: { label: string; f: (hs: MetaHero[]) => number; fmt: (v: number) => string; lower?: boolean }[] = [
    { label: "Tỉ lệ thắng", f: (hs) => avg(hs, (h) => h.win), fmt: pct },
    { label: "Sát thương lên tướng", f: (hs) => avg(hs, (h) => h.playerDamage), fmt: (v) => compact(v) },
    { label: "Sát thương nhận", f: (hs) => avg(hs, (h) => h.damageTaken), fmt: (v) => compact(v), lower: true },
    { label: "Hạ gục", f: (hs) => avg(hs, (h) => h.kills), fmt: (v) => num(v, 1) },
    { label: "Bị hạ", f: (hs) => avg(hs, (h) => h.deaths), fmt: (v) => num(v, 1), lower: true },
    { label: "Hỗ trợ", f: (hs) => avg(hs, (h) => h.assists), fmt: (v) => num(v, 1) },
    { label: "Tiền (souls)", f: (hs) => avg(hs, (h) => h.netWorth), fmt: (v) => compact(v) },
    { label: "Sát thương công trình", f: (hs) => avg(hs, (h) => h.towerDamage), fmt: (v) => compact(v) },
    { label: "Last hit", f: (hs) => avg(hs, (h) => h.lastHits), fmt: (v) => num(v, 1) },
  ];
  const both = A.length > 0 && E.length > 0;
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <h3 className="border-b border-white/[0.07] px-3.5 py-2.5 text-sm font-bold text-white">
        Chỉ số hai đội <span className="font-normal text-text/50">· trung bình một tướng mỗi trận</span>
      </h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs text-text/55">
            <th />
            {A.length > 0 && <th className="px-3.5 py-2 text-right font-bold" style={{ color: SIDE.ta.color }}>Đội bạn</th>}
            {E.length > 0 && <th className="px-3.5 py-2 text-right font-bold" style={{ color: SIDE.dich.color }}>Đội địch</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.05]">
          {rowsDef.map((r) => {
            const a = r.f(A);
            const e = r.f(E);
            // Bên hơn in đậm trắng (chỉ khi có cả hai đội)
            const aBetter = both && (r.lower ? a < e : a > e);
            const eBetter = both && (r.lower ? e < a : e > a);
            return (
              <tr key={r.label}>
                <td className="px-3.5 py-1.5 text-text/65">{r.label}</td>
                {A.length > 0 && <td className={`px-3.5 py-1.5 text-right tabular-nums ${aBetter ? "font-bold text-white" : "text-text/70"}`}>{r.fmt(a)}</td>}
                {E.length > 0 && <td className={`px-3.5 py-1.5 text-right tabular-nums ${eBetter ? "font-bold text-white" : "text-text/70"}`}>{r.fmt(e)}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Chọn tối đa 6 tướng mỗi đội: tỉ lệ thắng của đúng đội hình, các cặp đi chung, đối đầu từng tướng, chỉ số cả đội */
export function MetaComp({ heroes }: { heroes: MetaHero[] }) {
  const by = useMemo(() => new Map(heroes.map((h) => [h.id, h])), [heroes]);
  const sorted = useMemo(() => [...heroes].sort((a, b) => a.name.localeCompare(b.name)), [heroes]);
  const [sel, setSel] = useState<Record<Side, number[]>>({ ta: [], dich: [] });
  const [active, setActive] = useState<Side>("ta");
  const [data, setData] = useState<Comp | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const cacheRef = useRef(new Map<string, Comp>());
  const statsMode = useStatsMode();

  const ally = useMemo(() => [...sel.ta].sort((a, b) => a - b), [sel.ta]);
  const enemy = useMemo(() => [...sel.dich].sort((a, b) => a - b), [sel.dich]);
  const query = useMemo(() => {
    if (!ally.length && !enemy.length) return "";
    const q = new URLSearchParams();
    if (ally.length) q.set("ta", ally.join(","));
    if (enemy.length) q.set("dich", enemy.join(","));
    q.set("mode", statsMode);
    return q.toString().replace(/%2C/g, ",");
  }, [ally, enemy, statsMode]);

  useEffect(() => {
    if (!query) {
      setData(null);
      setState("idle");
      return;
    }
    const hit = cacheRef.current.get(query);
    if (hit) {
      setData(hit);
      setState("idle");
      return;
    }
    setState("loading");
    const ctl = new AbortController();
    // Chờ chút để chọn liền nhiều tướng chỉ gọi một lần
    const t = setTimeout(() => {
      fetch(`/api/comp?${query}`, { signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j: Comp) => {
          cacheRef.current.set(query, j);
          setData(j);
          setState("idle");
        })
        .catch((e) => {
          if (e.name !== "AbortError") setState("error");
        });
    }, 450);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [query]);

  // Đọc lựa chọn mới nhất (bấm nhanh liên tiếp không ghi đè nhau)
  const selRef = useRef(sel);
  selRef.current = sel;
  const activeRef = useRef(active);
  activeRef.current = active;
  const pick = (id: number) => {
    const cur = selRef.current;
    const side = activeRef.current;
    const other: Side = side === "ta" ? "dich" : "ta";
    if (cur[other].includes(id)) return;
    let next: Record<Side, number[]>;
    if (cur[side].includes(id)) next = { ...cur, [side]: cur[side].filter((x) => x !== id) };
    else if (cur[side].length >= SIZE) return;
    else next = { ...cur, [side]: [...cur[side], id] };
    selRef.current = next;
    setSel(next);
    // Đủ 6 tướng bên này thì chuyển sang chọn bên kia (nếu bên kia còn trống chỗ)
    if (next[side].length === SIZE && next[other].length < SIZE) {
      activeRef.current = other;
      setActive(other);
    }
  };
  const full = sel[active].length >= SIZE;
  // Số liệu đang hiện có khớp lựa chọn hiện tại không (đang tải lựa chọn mới thì làm mờ)
  const d = data;

  return (
    <section className="paper space-y-4 rounded-2xl p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="font-display text-2xl text-white">Đội hình đấu đội hình</h2>
        <span className="text-xs text-text/50">{statsModeDesc(statsMode)}</span>
      </div>

      <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
        <Team side="ta" ids={sel.ta} by={by} active={active === "ta"} onActivate={() => setActive("ta")} onRemove={(id) => setSel({ ...sel, ta: sel.ta.filter((x) => x !== id) })} />
        <div className="flex justify-center gap-2 lg:flex-col">
          <button
            type="button"
            onClick={() => setSel({ ta: sel.dich, dich: sel.ta })}
            title="Đổi bên"
            aria-label="Đổi đội bạn và đội địch"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 font-display text-sm text-text/70 hover:bg-white/10 hover:text-white"
          >
            ⇄
          </button>
          <button
            type="button"
            onClick={() => {
              setSel({ ta: [], dich: [] });
              setActive("ta");
            }}
            title="Bỏ chọn hết"
            aria-label="Bỏ chọn hết hai đội"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 text-sm text-text/70 hover:bg-white/10 hover:text-white"
          >
            ✕
          </button>
        </div>
        <Team side="dich" ids={sel.dich} by={by} active={active === "dich"} onActivate={() => setActive("dich")} onRemove={(id) => setSel({ ...sel, dich: sel.dich.filter((x) => x !== id) })} />
      </div>

      {/* Bảng tướng: chọn vào bên đang chọn */}
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
        {sorted.map((h) => {
          const mine = sel[active].includes(h.id);
          const theirs = sel[active === "ta" ? "dich" : "ta"].includes(h.id);
          const locked = theirs || (full && !mine);
          const ring = sel.ta.includes(h.id) ? SIDE.ta.color : sel.dich.includes(h.id) ? SIDE.dich.color : "rgba(0,0,0,0.6)";
          return (
            <button
              key={h.id}
              type="button"
              disabled={locked}
              onClick={() => pick(h.id)}
              aria-pressed={mine}
              title={theirs ? `${h.name} — đã ở bên kia` : full && !mine ? `${h.name} — bên này đã đủ 6 tướng` : h.name}
              aria-label={`Chọn ${h.name} cho ${SIDE[active].label.toLowerCase()}`}
              className={`shrink-0 rounded-full transition ${mine ? "scale-110" : theirs ? "cursor-not-allowed opacity-60" : locked ? "cursor-not-allowed opacity-20" : "opacity-85 hover:opacity-100"}`}
            >
              <Face h={h} size="h-9 w-9" ring={ring} />
            </button>
          );
        })}
      </div>

      {!query ? (
        <p className="rounded-lg border border-dashed border-white/15 px-4 py-6 text-center text-sm text-text/50">Chọn tướng cho hai đội để xem số liệu.</p>
      ) : state === "error" ? (
        <p className="rounded-lg border border-white/10 px-4 py-6 text-center text-sm text-win-lo">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>
      ) : !d ? (
        <p className="text-sm text-text/50">Đang tải…</p>
      ) : (
        <div className={`space-y-3 transition-opacity ${state === "loading" ? "opacity-50" : ""}`} aria-busy={state === "loading"}>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Big title={`Đội bạn (${ally.length} tướng)`} wl={d.ally} color={SIDE.ta.color} />
            <Big title="Đội bạn gặp đội địch" wl={d.versus} />
            <Big title={`Đội địch (${enemy.length} tướng)`} wl={d.enemy} color={SIDE.dich.color} />
          </div>
          {(d.allyLanes || d.enemyLanes) && (
            <div className="grid gap-3 lg:grid-cols-2">
              <LanePlan title="Chia đường đề xuất · đội bạn" plan={d.allyLanes} by={by} color={SIDE.ta.color} />
              <LanePlan title="Chia đường đề xuất · đội địch" plan={d.enemyLanes} by={by} color={SIDE.dich.color} />
            </div>
          )}
          <div className="grid gap-3 lg:grid-cols-2">
            <Pairs title="Đi chung trong đội bạn" pairs={d.allyPairs} by={by} color={SIDE.ta.color} />
            <Pairs title="Đi chung trong đội địch" pairs={d.enemyPairs} by={by} color={SIDE.dich.color} />
          </div>
          <Matchups comp={d} ally={ally} enemy={enemy} by={by} />
          <TeamStats ally={ally} enemy={enemy} by={by} />
        </div>
      )}
    </section>
  );
}
