"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { statsModeDesc } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import { useStatsMode } from "./StatsMode";
import type { Comp, LanePair, PairWL, WL } from "@/lib/comp";
import { LANES } from "@/lib/lanes";
import type { CompRow } from "@/lib/compTiers";
import { laneTierOf, tierOf, type Tier } from "@/lib/tiers";
import { TIER_COLOR, TierBadge } from "./TierBadge";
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

/** Trung bình chỉ số từng tướng của một đội (bảng Meta: mọi trận của tướng, không riêng đội hình này) */
function teamAvg(ids: number[], by: Map<number, MetaHero>) {
  const hs = ids.map((id) => by.get(id)).filter((h): h is MetaHero => Boolean(h));
  const avg = (f: (h: MetaHero) => number | null) => {
    const v = hs.map(f).filter((x): x is number => x != null);
    return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null;
  };
  return {
    win: avg((h) => h.win),
    lane: avg((h) => (h.lane && h.lane.win + h.lane.loss > 0 ? h.lane.win / (h.lane.win + h.lane.loss) : null)),
    pick: avg((h) => h.pick),
    ban: avg((h) => h.ban),
  };
}

/** Một ô HUD: nhãn, số to màu theo tier (nếu có), thanh, chú thích nhỏ */
function HudCell({ label, value, tier, fill, sub, title }: { label: string; value: number | null; tier?: Tier | null; fill: number; sub?: string; title?: string }) {
  const c = tier ? TIER_COLOR[tier] : "rgba(255,255,255,0.85)";
  return (
    <div className="min-w-0" title={title}>
      <div className="flex items-center justify-between gap-1">
        <span className="truncate text-[10px] font-bold uppercase tracking-[0.1em] text-white/55">{label}</span>
        {tier && <TierBadge tier={tier} className="h-4 w-4 text-[10px]" />}
      </div>
      <p className="font-display text-xl leading-tight tabular-nums sm:text-2xl" style={{ color: c }}>
        {value == null ? "—" : pct(value)}
      </p>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${Math.max(3, Math.min(100, fill * 100))}%`, background: c }} />
      </div>
      {sub && <p className="mt-0.5 truncate text-[10px] tabular-nums text-text/45">{sub}</p>}
    </div>
  );
}

/** HUD một đội (như bảng Winrate / Laning / Pick / Ban của trang tướng) */
function TeamHud({ title, ids, wl, by, color }: { title: string; ids: number[]; wl: WL | null; by: Map<number, MetaHero>; color: string }) {
  if (!ids.length) return null;
  const a = teamAvg(ids, by);
  const w = wl && wl.matches ? rate(wl) : null;
  return (
    <div className="flex-1 rounded-xl bg-black/40 px-3.5 py-3 ring-1 ring-white/10" style={{ borderTop: `3px solid ${color}` }}>
      <p className="mb-2 text-[11px] font-black uppercase tracking-wider" style={{ color }}>
        {title}
      </p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-5">
        <HudCell
          label="Đội hình"
          value={w}
          tier={w == null ? null : tierOf(w)}
          fill={w == null ? 0 : (w - 0.4) / 0.3}
          sub={wl ? (wl.matches ? `${num(wl.wins)} / ${num(wl.matches)} trận` : "chưa có trận") : undefined}
          title="Tỉ lệ thắng của đúng các tướng này cùng một đội"
        />
        <HudCell label="Winrate TB" value={a.win} tier={a.win == null ? null : tierOf(a.win)} fill={a.win == null ? 0 : (a.win - 0.4) / 0.15} sub="trung bình từng tướng" title="Trung bình tỉ lệ thắng của từng tướng (mọi trận)" />
        <HudCell label="Laning TB" value={a.lane} tier={a.lane == null ? null : laneTierOf(a.lane)} fill={a.lane == null ? 0 : (a.lane - 0.3) / 0.3} sub="thắng đường phút 15" title="Trung bình tỉ lệ thắng đường phút 15 (bỏ hoà) của từng tướng" />
        <HudCell label="Pick TB" value={a.pick} fill={(a.pick ?? 0) / 0.5} sub="tỉ lệ chọn" />
        <HudCell label="Ban TB" value={a.ban} fill={(a.ban ?? 0) / 0.25} sub="tỉ lệ cấm" />
      </div>
    </div>
  );
}

const laneOf = (id: number) => LANES.find((l) => l.id === id);
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("vi-VN", { maximumFractionDigits: 0 })}`;

/** Cách chia cặp + xếp đường đề xuất cho một đội (4 hoặc 6 tướng) */
const pp = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}`;
const pmTxt = (v: number) => `±${(v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 0 })}`;

/** Dải Thắng / Hoà / Thua đường ở phút 15 */
function LaneBar({ w, d, l }: { w: number; d: number; l: number }) {
  const parts = [
    { v: w, c: "var(--color-lane-win)", t: "Thắng" },
    { v: d, c: "var(--color-lane-draw)", t: "Hoà" },
    { v: l, c: "var(--color-lane-loss)", t: "Thua" },
  ];
  return (
    <div>
      <div className="flex h-2 overflow-hidden rounded-full bg-white/5">
        {parts.map((p) => (
          <span key={p.t} style={{ width: `${p.v * 100}%`, background: p.c }} />
        ))}
      </div>
      <div className="mt-0.5 flex justify-between text-[10px] font-bold tabular-nums">
        {parts.map((p) => (
          <span key={p.t} style={{ color: p.c }}>
            {p.t} {pct(p.v)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Một con số có nhãn nhỏ phía trên */
function Stat({ label, children, sub }: { label: string; children: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wider text-text/50">{label}</p>
      <p className="font-display text-xl leading-tight tabular-nums">{children}</p>
      {sub && <p className="text-[10px] tabular-nums text-text/45">{sub}</p>}
    </div>
  );
}

/** Cách chia cặp + xếp đường đề xuất cho một đội (4 hoặc 6 tướng); có đội địch thì mỗi đường là cặp đấu cặp */
function LanePlan({ title, hint, plan, by, color }: { title: string; hint: string; plan: LanePair[] | null; by: Map<number, MetaHero>; color: string }) {
  if (!plan) return null;
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <div className="border-b border-white/[0.07] px-3.5 py-2.5">
        <h3 className="text-sm font-bold" style={{ color }}>
          {title}
        </h3>
        <p className="text-[11px] text-text/50">{hint}</p>
      </div>
      <ul className="divide-y divide-white/[0.05]">
        {plan.map((p) => {
          const ln = laneOf(p.lane)!;
          const h = p.head;
          return (
            <li key={`${p.a}-${p.b}`} className="space-y-2.5 px-3.5 py-3" style={{ boxShadow: `inset 3px 0 0 ${ln.color}` }}>
              {/* Cặp (bên trái) — đường — cặp địch cùng đường (bên phải); hẹp thì xuống hai dòng */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                <span className="flex min-w-[12rem] flex-1 items-center gap-2.5">
                <span className="flex shrink-0 -space-x-1.5">
                  <Face h={by.get(p.a)} size="h-9 w-9" ring={ln.color} />
                  <Face h={by.get(p.b)} size="h-9 w-9" ring={ln.color} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-white">
                    {by.get(p.a)?.name} + {by.get(p.b)?.name}
                  </span>
                  <span className="text-[11px] text-text/55" title="Tỉ lệ thắng thật của cặp (cả 3 đường) trừ mức kỳ vọng từ tỉ lệ thắng riêng của hai tướng">
                    Độ hợp <b className={`whitespace-nowrap ${p.synergy >= 1 ? "text-win-hi" : p.synergy <= -1 ? "text-win-lo" : "text-text/80"}`}>{pp(p.synergy)} điểm %</b>
                  </span>
                </span>
                </span>
                <span className="ml-auto flex items-center gap-2">
                <span className="shrink-0 rounded-md px-2 py-0.5 text-xs font-black uppercase tracking-wider text-[#0b0d0d]" style={{ background: ln.color }}>
                  {ln.name}
                </span>
                {h && (
                  <>
                    <span className="text-xs font-bold text-text/45">gặp</span>
                    <span className="min-w-0 text-right">
                      <span className="block truncate text-sm font-bold text-white">
                        {by.get(h.enemy[0])?.name} + {by.get(h.enemy[1])?.name}
                      </span>
                    </span>
                    <span className="flex shrink-0 -space-x-1.5">
                      <Face h={by.get(h.enemy[0])} size="h-9 w-9" ring="var(--color-q-bad)" />
                      <Face h={by.get(h.enemy[1])} size="h-9 w-9" ring="var(--color-q-bad)" />
                    </span>
                  </>
                )}
                </span>
              </div>

              {h && (
                <div className="space-y-2 rounded-lg bg-white/[0.03] px-3 py-2.5">
                  <div className="grid grid-cols-2 gap-3">
                    <Stat label="Thắng cả trận dự kiến" sub={`${pmTxt(h.pm)} điểm % (95%)`}>
                      <span style={{ color: winColor(h.win) }}>{pct(h.win)}</span>
                    </Stat>
                    <Stat label="Souls phút 15 dự kiến">
                      <span className={h.souls >= 0 ? "text-lane-win" : "text-win-lo"}>{signed(h.souls)}</span>
                    </Stat>
                  </div>
                  <LaneBar w={h.laneWin} d={h.laneDraw} l={h.laneLoss} />
                  <p className="text-[11px] leading-snug text-text/60">
                    {h.direct ? (
                      <>
                        Đã gặp nhau <b className="text-white">{num(h.direct.matches)}</b> trận (mọi đường), thắng{" "}
                        <b style={{ color: winColor(rate(h.direct)) }}>{pct(rate(h.direct))}</b>
                        {h.direct.sample > 0 && (
                          <>
                            {" "}· phút 15: souls <b className="text-white">{signed(h.direct.souls)}</b>, hạ gục <b className="text-white">{pp(h.direct.kills)}</b>, bị hạ{" "}
                            <b className="text-white">{pp(h.direct.deaths)}</b>, sát thương <b className="text-white">{signed(h.direct.damage)}</b>
                          </>
                        )}
                      </>
                    ) : (
                      "Hai cặp chưa gặp nhau trận nào — dự kiến từ sức từng cặp và 4 cặp 1 đấu 1 cùng đường."
                    )}
                  </p>
                </div>
              )}

              {/* Cặp này ở cả 3 đường, gặp mọi đối thủ; đường được xếp có viền */}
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
                      title={`${o.name}, gặp mọi đối thủ: thắng cả trận ${pct(w)} ${pmTxt(l.pm)} · thắng đường phút 15 (bỏ hoà) ${pct(l.laneWin)} · souls ${signed(l.souls)}`}
                    >
                      <p className="text-[10px] font-black uppercase tracking-wider" style={{ color: o.color }}>
                        {o.name}
                        {on && " ✓"}
                      </p>
                      <p className="font-display text-lg tabular-nums" style={{ color: l.matches ? winColor(w) : undefined }}>
                        {l.matches ? pct(w) : "—"}
                        {l.matches > 0 && <span className="ml-0.5 font-sans text-[10px] text-text/45">{pmTxt(l.pm)}</span>}
                      </p>
                      <p className="text-[10px] tabular-nums text-text/50">{l.matches ? `${compact(l.matches)} trận` : "chưa có trận"}</p>
                      {l.sample > 0 && (
                        <p className="text-[10px] tabular-nums text-text/60">
                          đường <b style={{ color: winColor(l.laneWin) }}>{pct(l.laneWin)}</b> ·{" "}
                          <span className={l.souls >= 0 ? "text-lane-win" : "text-win-lo"}>{signed(l.souls)}</span>
                        </p>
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
    { label: "Thắng đường phút 15 (bỏ hoà)", f: (hs) => avg(hs, (h) => (h.lane && h.lane.win + h.lane.loss > 0 ? h.lane.win / (h.lane.win + h.lane.loss) : 0.5)), fmt: pct },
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

type TierData = { tiers: { tier: Tier; count: number; rows: CompRow[] }[]; total: number; min: number };

/**
 * Bảng tier đội hình đủ 6 tướng. Lọc theo tướng đội bạn đang chọn (1–5 tướng = đội hình có các tướng đó).
 * Bấm một đội hình để đưa vào đội bạn.
 */
function CompTiers({ filter, by, onPick }: { filter: number[]; by: Map<number, MetaHero>; onPick: (ids: number[]) => void }) {
  const statsMode = useStatsMode();
  const co = filter.length >= 1 && filter.length <= 5 ? [...filter].sort((a, b) => a - b) : [];
  const q = `${co.length ? `co=${co.join(",")}&` : ""}mode=${statsMode}`;
  const [data, setData] = useState<{ q: string; v: TierData } | null>(null);
  const [error, setError] = useState(false);
  const [tier, setTier] = useState<Tier>("S+");
  const [more, setMore] = useState(false);
  const cache = useRef(new Map<string, TierData>());
  useEffect(() => {
    const hit = cache.current.get(q);
    if (hit) return setData({ q, v: hit });
    setError(false);
    const ctl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/comp-tiers?${q}`, { signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((v: TierData) => {
          cache.current.set(q, v);
          setData({ q, v });
        })
        .catch((e) => e.name !== "AbortError" && setError(true));
    }, 300);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [q]);
  const d = data?.v ?? null;
  const cur = d?.tiers.find((t) => t.tier === tier);
  const rows = cur ? (more ? cur.rows : cur.rows.slice(0, 10)) : [];
  return (
    <section className="paper space-y-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="font-display text-2xl text-white">
          Tier đội hình 6 tướng
          {co.length > 0 && (
            <span className="ml-2 font-sans text-sm font-semibold text-text/60">có {co.map((id) => by.get(id)?.name).join(", ")}</span>
          )}
        </h2>
        <span className="text-xs text-text/50">
          {d ? `${num(d.total)} đội hình từ ${d.min} trận` : ""} · tier theo tỉ lệ thắng đã kéo về 50% khi ít trận (S+ ≥ 54% · S ≥ 52% · A ≥ 50% · B ≥ 48% · C ≥ 46%)
        </span>
      </div>
      <p className="text-xs text-text/55">Chọn 1–5 tướng ở đội bạn để xem đội hình có các tướng đó · bấm một đội hình để đưa vào đội bạn. Mỗi tier xếp đội hình nhiều trận nhất trước.</p>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chọn tier">
        {(d?.tiers ?? (["S+", "S", "A", "B", "C", "D"] as Tier[]).map((t) => ({ tier: t, count: 0, rows: [] }))).map((t) => (
          <button
            key={t.tier}
            type="button"
            role="tab"
            aria-selected={tier === t.tier}
            onClick={() => {
              setTier(t.tier);
              setMore(false);
            }}
            className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm font-bold transition ${tier === t.tier ? "bg-white/12 ring-1" : "bg-white/[0.04] hover:bg-white/[0.08]"}`}
            style={tier === t.tier ? { boxShadow: `inset 0 0 0 1.5px ${TIER_COLOR[t.tier]}` } : undefined}
          >
            <TierBadge tier={t.tier} basis="theo tỉ lệ thắng của đội hình" />
            <span className="tabular-nums text-text/70">{d ? num(t.count) : "…"}</span>
          </button>
        ))}
      </div>

      {error ? (
        <p className="text-sm text-win-lo">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>
      ) : !d || data?.q !== q ? (
        <div className="h-40 animate-pulse rounded-xl bg-white/[0.03]" aria-busy />
      ) : !rows.length ? (
        <p className="text-sm text-text/50">Không có đội hình nào ở tier này.</p>
      ) : (
        <>
          <ul className="divide-y divide-white/[0.05] overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
            {rows.map((r) => {
              const w = r.wins / r.matches;
              return (
                <li key={r.ids.join("-")}>
                  <button
                    type="button"
                    onClick={() => onPick(r.ids)}
                    title="Đưa đội hình này vào đội bạn"
                    className="flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2 text-left hover:bg-white/[0.04]"
                  >
                    <TierBadge tier={r.tier} basis="theo tỉ lệ thắng của đội hình" />
                    <span className="flex gap-1">
                      {r.ids.map((id) => (
                        <span key={id} title={by.get(id)?.name}>
                          <Face h={by.get(id)} size="h-8 w-8 sm:h-9 sm:w-9" ring={co.includes(id) ? SIDE.ta.color : undefined} />
                        </span>
                      ))}
                    </span>
                    <span className="hidden min-w-0 flex-1 truncate text-xs text-text/60 lg:block">{r.ids.map((id) => by.get(id)?.name).join(" · ")}</span>
                    {(() => {
                      const t = teamAvg(r.ids, by);
                      return (
                        <span className="ml-auto grid grid-cols-2 gap-3 text-right leading-tight">
                          <span title="Trung bình tỉ lệ thắng đường phút 15 (bỏ hoà) của từng tướng">
                            <span className="block text-[9px] font-bold uppercase tracking-wider text-text/45">Laning TB</span>
                            <span className="text-xs font-bold tabular-nums" style={{ color: t.lane == null ? undefined : TIER_COLOR[laneTierOf(t.lane)] }}>
                              {t.lane == null ? "—" : pct(t.lane)}
                            </span>
                          </span>
                          <span title="Trung bình tỉ lệ thắng của từng tướng (mọi trận)">
                            <span className="block text-[9px] font-bold uppercase tracking-wider text-text/45">Winrate TB</span>
                            <span className="text-xs font-bold tabular-nums" style={{ color: t.win == null ? undefined : TIER_COLOR[tierOf(t.win)] }}>
                              {t.win == null ? "—" : pct(t.win)}
                            </span>
                          </span>
                        </span>
                      );
                    })()}
                    <span className="text-right leading-tight">
                      <span className="block text-[9px] font-bold uppercase tracking-wider text-text/45">Winrate đội hình</span>
                      <span className="block text-sm font-bold tabular-nums" style={{ color: TIER_COLOR[r.tier] }}>
                        {pct(w)} <span className="text-[10px] font-normal text-text/45">{pmTxt(pm95(w, r.matches))}</span>
                      </span>
                      <span className="block text-[11px] tabular-nums text-text/45">
                        {num(r.wins)} / {num(r.matches)} trận
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {cur && cur.rows.length > 10 && (
            <button type="button" className="btn w-full" onClick={() => setMore((v) => !v)}>
              {more ? "Thu gọn" : `Xem thêm (${cur.rows.length - 10} đội hình nhiều trận nhất tiếp theo)`}
            </button>
          )}
        </>
      )}
    </section>
  );
}

const pm95 = (p: number, m: number) => (m > 0 ? 1.96 * Math.sqrt((p * (1 - p)) / m) : 0.5);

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
    <div className="space-y-6">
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
          <div className="grid gap-3 xl:grid-cols-2">
            <TeamHud title={`Đội bạn (${ally.length} tướng)`} ids={ally} wl={d.ally} by={by} color={SIDE.ta.color} />
            <TeamHud title={`Đội địch (${enemy.length} tướng)`} ids={enemy} wl={d.enemy} by={by} color={SIDE.dich.color} />
          </div>
          {d.versus && <Big title="Đội bạn gặp đội địch (đúng hai đội hình)" wl={d.versus} />}
          {(d.allyLanes || d.enemyLanes) && (
            <div className={`grid gap-3 ${d.allyLanes?.some((p) => p.head) ? "xl:grid-cols-[3fr_2fr]" : "lg:grid-cols-2"}`}>
              <LanePlan
                title="Chia đường đề xuất · đội bạn"
                hint={
                  d.allyLanes?.some((p) => p.head)
                    ? "Chọn cách chia có tổng tỉ lệ thắng cả trận dự kiến cao nhất khi từng cặp gặp đúng cặp địch cùng đường"
                    : "Chọn cách chia cặp + đường có tổng tỉ lệ thắng cả trận cao nhất (gặp mọi đối thủ)"
                }
                plan={d.allyLanes}
                by={by}
                color={SIDE.ta.color}
              />
              <LanePlan
                title="Đội địch có thể chia"
                hint="Cách chia cặp + đường có tổng tỉ lệ thắng cả trận cao nhất (gặp mọi đối thủ)"
                plan={d.enemyLanes}
                by={by}
                color={SIDE.dich.color}
              />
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
    <CompTiers
      filter={sel.ta}
      by={by}
      onPick={(ids) => {
        const next = { ta: ids, dich: selRef.current.dich.filter((x) => !ids.includes(x)) };
        selRef.current = next;
        setSel(next);
        if (next.dich.length < SIZE) {
          activeRef.current = "dich";
          setActive("dich");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    />
    </div>
  );
}
