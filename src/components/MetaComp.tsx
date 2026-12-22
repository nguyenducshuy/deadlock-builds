"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { statsModeDesc } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import { DotLayer, type Dot } from "./DotLayer";
import { useKeptState } from "./keptState";
import { LongBody } from "./LongBody";
import { useStatsMode } from "./StatsMode";
import type { Comp, LanePair, PairWL, WL } from "@/lib/comp";
import { LANES } from "@/lib/lanes";
import type { CompRow } from "@/lib/compTiers";
import { compTierOf, teamTierOf, type Tier } from "@/lib/tiers";
import { TIER_COLOR, TierBadge } from "./TierBadge";
import type { MetaHero } from "@/lib/meta";
import { AT, CORNER, Face, niceAxis, tint } from "./MetaDuos";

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

/** Ô tỉ lệ thắng lớn; wl = null: chưa lấy được số liệu */
function Big({ title, wl, color }: { title: string; wl: WL | null; color?: string }) {
  const w = wl ? rate(wl) : 0;
  return (
    <div className="flex-1 rounded-xl bg-black/25 px-4 py-3 ring-1 ring-white/[0.07]" style={color ? { borderTop: `3px solid ${color}` } : undefined}>
      <p className="text-[11px] font-bold uppercase tracking-wider text-text/55">{title}</p>
      {wl?.matches ? (
        <>
          <p className="font-display text-3xl tabular-nums" style={{ color: winColor(w) }}>
            {pct(w)}
          </p>
          <p className="text-xs tabular-nums text-text/50">
            {num(wl.wins)} thắng / {num(wl.matches)} trận
          </p>
        </>
      ) : (
        <p className="mt-1 text-sm text-text/50">{wl ? "Chưa có trận nào" : "Chưa có số liệu"}</p>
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

/** HUD một đội (như bảng Winrate / Laning / Pick / Ban của trang tướng); partial: câu trả lời có ô chưa lấy được số liệu */
function TeamHud({ title, ids, wl, partial, by, color }: { title: string; ids: number[]; wl: WL | null; partial?: boolean; by: Map<number, MetaHero>; color: string }) {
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
          tier={w == null ? null : compTierOf(w)}
          fill={w == null ? 0 : (w - 0.4) / 0.3}
          sub={wl ? (wl.matches ? `${num(wl.wins)} / ${num(wl.matches)} trận` : "chưa có trận") : partial ? "chưa có số liệu" : undefined}
          title="Tỉ lệ thắng của đúng các tướng này cùng một đội"
        />
        <HudCell label="Winrate TB" value={a.win} tier={a.win == null ? null : teamTierOf(a.win)} fill={a.win == null ? 0 : (a.win - 0.4) / 0.15} sub="trung bình từng tướng" title="Trung bình tỉ lệ thắng của từng tướng (mọi trận)" />
        <HudCell label="Laning TB" value={a.lane} tier={a.lane == null ? null : teamTierOf(a.lane)} fill={a.lane == null ? 0 : (a.lane - 0.3) / 0.3} sub="thắng đường phút 15" title="Trung bình tỉ lệ thắng đường phút 15 (bỏ hoà) của từng tướng" />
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
    <div className="table-box rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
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

type CompData = { rows: CompRow[]; min: number };
const MIN_OPTIONS = [100, 200, 300, 500];

type CompPoint = CompRow & { win: number };

const COMP_QUADS = [
  { title: "Mạnh cuối game", sub: "Thua đường · vẫn thắng trận", color: "var(--color-q-late)" },
  { title: "Mạnh cả trận", sub: "Thắng đường · thắng trận", color: "var(--color-q-good)" },
  { title: "Yếu", sub: "Thua đường · thua trận", color: "var(--color-q-bad)" },
  { title: "Mạnh đầu game", sub: "Thắng đường · hụt hơi về sau", color: "var(--color-q-early)" },
];

/** Thẻ đội hình khi rê chuột trên sơ đồ: số trận rõ ràng, mỗi chỉ số kèm một câu giải thích cho người mới */
function CompCard({ r, by }: { r: CompPoint; by: Map<number, MetaHero> }) {
  const p1 = (v: number) => v.toLocaleString("vi-VN", { maximumFractionDigits: 1 });
  const row = (label: string, value: React.ReactNode, explain: React.ReactNode, color?: string) => (
    <div className="border-t border-white/[0.07] pt-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold text-text/80">{label}</span>
        <span className={`font-display text-lg tabular-nums ${color ?? "text-white"}`}>{value}</span>
      </div>
      <p className="text-[11.5px] leading-snug text-text/55">{explain}</p>
    </div>
  );
  return (
    <div className="w-[320px] rounded-xl border border-white/15 bg-[#151817]/95 p-3.5 text-sm shadow-2xl backdrop-blur">
      <div className="flex gap-1">
        {r.ids.map((id) => (
          <Face key={id} h={by.get(id)} size="h-9 w-9" />
        ))}
      </div>
      <p className="mt-1.5 text-[11.5px] leading-snug text-text/65">{r.ids.map((id) => by.get(id)?.name).join(" · ")}</p>

      {/* Hai số chính: thắng bao nhiêu, trên bao nhiêu trận */}
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <div className="rounded-lg bg-white/[0.05] px-2.5 py-1.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text/50">Tỉ lệ thắng</p>
          <p className="font-display text-2xl tabular-nums" style={{ color: TIER_COLOR[compTierOf(r.win)] }}>
            {pct(r.win)}
          </p>
        </div>
        <div className="rounded-lg bg-white/[0.05] px-2.5 py-1.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text/50">Số trận</p>
          <p className="font-display text-2xl tabular-nums text-white">{num(r.matches)}</p>
        </div>
      </div>

      <div className="mt-2.5 space-y-1.5">
        {r.lane != null &&
          row(
            "Tỉ lệ thắng đường",
            pct(r.lane),
            `Trung bình ${r.lanePairs}/15 cặp trong đội khi đi chung đường: ${
              r.lane >= 0.52 ? "thường thắng đường" : r.lane <= 0.48 ? "thường thua đường" : "đi đường ngang ngửa"
            } ở phút 15.`,
          )}
        {r.pairWin != null &&
          row(
            "Tỉ lệ thắng kỳ vọng",
            pct(r.pairWin),
            "Trung bình tỉ lệ thắng của 15 cặp tướng trong đội khi chung một đội: đội hình này đáng lẽ thắng khoảng chừng này.",
            r.pairWin >= 0.52 ? "text-win-hi" : r.pairWin < 0.48 ? "text-win-lo" : undefined,
          )}
        {r.pairWin != null &&
          (() => {
            // Tỉ lệ thắng thật của đội hình trừ tỉ lệ thắng kỳ vọng (điểm %)
            const diff = (r.win - r.pairWin) * 100;
            return row(
              "So với kỳ vọng",
              `${diff >= 0 ? "+" : "−"}${p1(Math.abs(diff))}%`,
              diff >= 1
                ? `Đội này thắng nhiều hơn kỳ vọng ${p1(diff)} điểm % (${pct(r.win)} so với ${pct(r.pairWin)}).`
                : diff <= -1
                  ? `Đội này thắng ít hơn kỳ vọng ${p1(-diff)} điểm % (${pct(r.win)} so với ${pct(r.pairWin)}).`
                  : "Đội này thắng đúng như kỳ vọng.",
              diff >= 1 ? "text-win-hi" : diff <= -1 ? "text-win-lo" : undefined,
            );
          })()}
      </div>
      <p className="mt-2 text-[11px] text-gold/80">Bấm để so với đội địch ở trang Tool</p>
    </div>
  );
}

type CompCol = "win" | "matches" | "lane" | "expect" | "diff";
const COMP_TABLE_COLS: { key: CompCol; label: string; title: string; get: (r: CompPoint) => number }[] = [
  { key: "win", label: "Tỉ lệ thắng", title: "Tỉ lệ thắng của đúng đội hình này", get: (r) => r.win },
  { key: "matches", label: "Số trận", title: "Số trận có đủ 6 tướng này cùng một đội", get: (r) => r.matches },
  { key: "lane", label: "Tỉ lệ thắng đường", title: "Trung bình thắng đường phút 15 (bỏ hoà) của 15 cặp trong đội khi đi chung đường", get: (r) => r.lane ?? -1 },
  { key: "expect", label: "Tỉ lệ thắng kỳ vọng", title: "Trung bình tỉ lệ thắng của 15 cặp tướng trong đội khi chung một đội", get: (r) => r.pairWin ?? -1 },
  { key: "diff", label: "So với kỳ vọng", title: "Tỉ lệ thắng trừ tỉ lệ thắng kỳ vọng (điểm %)", get: (r) => (r.pairWin == null ? -999 : r.win - r.pairWin) },
];

/** Bảng 5 chỉ số như thẻ của sơ đồ (dưới sơ đồ đội hình): sắp xếp theo cột, bấm dòng để mở trang Tool */
function CompTable({ list, by, onPick }: { list: CompPoint[]; by: Map<number, MetaHero>; onPick: (ids: number[]) => void }) {
  const [sort, setSort] = useKeptState<{ key: CompCol; dir: 1 | -1 }>("doihinh-xep", { key: "win", dir: -1 });
  const col = COMP_TABLE_COLS.find((c) => c.key === sort.key)!;
  const rows = useMemo(() => [...list].sort((a, b) => (col.get(a) - col.get(b)) * sort.dir), [list, col, sort.dir]);
  const p1 = (v: number) => v.toLocaleString("vi-VN", { maximumFractionDigits: 1 });
  const rate = (v: number | null, tier: Tier | null, basis?: string) =>
    v == null || !tier ? (
      <span className="text-text/35">—</span>
    ) : (
      <span className="flex items-center gap-1.5">
        <b className="tabular-nums" style={{ color: TIER_COLOR[tier] }}>
          {pct(v)}
        </b>
        <TierBadge tier={tier} basis={basis} className="h-5 w-5 text-[10px]" />
      </span>
    );
  return (
    <div className="table-box mt-4 rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <table className="w-full min-w-[820px] text-sm">
        <thead>
          <tr className="border-b border-white/10 text-left text-[11px] font-bold uppercase tracking-wider text-text/55">
            <th className="px-3 py-3">Đội hình</th>
            {COMP_TABLE_COLS.map((c) => (
              <th key={c.key} className="px-3 py-3" aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                <button
                  type="button"
                  title={c.title}
                  onClick={() => setSort((x) => ({ key: c.key, dir: x.key === c.key ? (-x.dir as 1 | -1) : -1 }))}
                  className={`flex items-center gap-1 text-left uppercase hover:text-white ${sort.key === c.key ? "text-white" : ""}`}
                >
                  {c.label}
                  <span className="text-[9px]">{sort.key === c.key ? (sort.dir === -1 ? "▼" : "▲") : ""}</span>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        {/* Một dòng: ảnh 32 + đệm 16 + viền 1 */}
        <LongBody
          rows={rows}
          cols={COMP_TABLE_COLS.length + 1}
          rowH={49}
          row={(r, i) => {
            const diff = r.pairWin == null ? null : (r.win - r.pairWin) * 100;
            return (
              <tr
                key={r.ids.join("-")}
                onClick={() => onPick(r.ids)}
                title={`${r.ids.map((id) => by.get(id)?.name).join(" · ")} — bấm để so với đội địch ở trang Tool`}
                className={`cursor-pointer border-b border-white/5 ${i % 2 ? "bg-white/[0.015]" : ""}`}
              >
                <td className="px-3 py-2">
                  <span className="flex gap-1">
                    {r.ids.map((id) => (
                      <span key={id} title={by.get(id)?.name}>
                        <Face h={by.get(id)} size="h-8 w-8" />
                      </span>
                    ))}
                  </span>
                </td>
                <td className="px-3 py-2">{rate(r.win, compTierOf(r.win))}</td>
                <td className="px-3 py-2 tabular-nums text-text/80">{num(r.matches)}</td>
                <td className="px-3 py-2">{rate(r.lane, r.lane == null ? null : teamTierOf(r.lane), "theo thắng đường")}</td>
                <td className="px-3 py-2">{rate(r.pairWin, r.pairWin == null ? null : teamTierOf(r.pairWin))}</td>
                <td className="px-3 py-2">
                  {diff == null ? (
                    <span className="text-text/35">—</span>
                  ) : (
                    <b className={`tabular-nums ${diff >= 1 ? "text-win-hi" : diff <= -1 ? "text-win-lo" : "text-text/70"}`}>
                      {diff >= 0 ? "+" : "−"}
                      {p1(Math.abs(diff))}
                    </b>
                  )}
                </td>
              </tr>
            );
          }}
        />
      </table>
    </div>
  );
}

/**
 * Sơ đồ đội hình như biểu đồ cặp "Đầu game hay cuối game": ngang = Laning TB (thắng đường phút 15 trung bình của 6 tướng),
 * dọc = tỉ lệ thắng của đội hình; chia ở mốc 50%. Diện tích chấm tỉ lệ số trận. Rê vào chấm hiện thẻ, bấm để mở Tool.
 */
function CompScatter({ list, by, onPick }: { list: CompPoint[]; by: Map<number, MetaHero>; onPick: (ids: number[]) => void }) {
  const [focus, setFocus] = useState<CompPoint | null>(null);
  // Tính một lần cho mỗi bộ số liệu / bộ lọc, rê chuột không tính lại
  const { ax, ay, X, Y, dots } = useMemo(() => {
    const pts = list.filter((r) => r.lane != null);
    const ax = niceAxis(Math.min(...pts.map((r) => r.lane!)), Math.max(...pts.map((r) => r.lane!)), 0.5);
    const ay = niceAxis(Math.min(...pts.map((r) => r.win)), Math.max(...pts.map((r) => r.win)), 0.5);
    const X = (v: number) => ((v - ax.a) / (ax.b - ax.a)) * 100;
    const Y = (v: number) => 100 - ((v - ay.a) / (ay.b - ay.a)) * 100;
    const maxM = Math.max(...pts.map((r) => r.matches), 1);
    // Diện tích chấm tỉ lệ đúng với số trận (đường kính ∝ √trận): gấp 4 lần số trận = to gấp đôi đường kính
    const MAX_D = 22;
    const dots = pts.map(
      (r): Dot<CompPoint> => ({
        item: r,
        x: X(r.lane!),
        y: Y(r.win),
        d: Math.sqrt(r.matches / maxM) * MAX_D,
        color: COMP_QUADS[(r.win >= 0.5 ? 0 : 2) + (r.lane! >= 0.5 ? 1 : 0)].color,
        opacity: 0.7,
      }),
    );
    return { ax, ay, X, Y, dots };
  }, [list]);
  const cur = focus && dots.find((p) => p.item === focus);
  const fx = (v: number) => `${Math.round(v * 100)}%`;
  return (
    <div className="flex gap-2">
      <div className="hidden w-12 shrink-0 pb-9 sm:block">
        <div className="relative h-full">
          <span className="absolute left-0 top-1/2 -translate-x-[38%] -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Thắng của đội hình
          </span>
          {ay.ticks.map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {fx(v)}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative isolate h-[460px] overflow-hidden rounded-xl border border-white/10 [--k:0.6] sm:h-[640px] sm:[--k:1]"
          style={{ background: `${COMP_QUADS.map((q, i) => `radial-gradient(circle at ${AT[i]}, ${tint(q.color)}, transparent 58%)`).join(", ")}, #121514` }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setFocus(null)}
        >
          {ay.ticks.map((v) => (
            <span key={`gy${v}`} className="pointer-events-none absolute inset-x-0 border-t border-white/[0.04]" style={{ top: `${Y(v)}%` }}>
              <span className="absolute left-1 -translate-y-full text-[9px] tabular-nums text-text/40 sm:hidden">{fx(v)}</span>
            </span>
          ))}
          {ax.ticks.map((v) => (
            <span key={`gx${v}`} className="pointer-events-none absolute inset-y-0 border-l border-white/[0.04]" style={{ left: `${X(v)}%` }} />
          ))}
          {/* Tên 4 góc: chỉ chữ màu */}
          {COMP_QUADS.map((q, i) => (
            <p
              key={q.title}
              className={`pointer-events-none absolute z-30 text-xs font-black uppercase tracking-wider [text-shadow:0_1px_3px_#000] sm:text-sm ${CORNER[i]}`}
              style={{ color: q.color }}
            >
              {q.title}
            </p>
          ))}
          <span className="absolute inset-y-0 border-l border-dashed border-white/25" style={{ left: `${X(0.5)}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/25" style={{ top: `${Y(0.5)}%` }} />
          <DotLayer
            dots={dots}
            label={`Tỉ lệ thắng theo thắng đường phút 15 của ${num(dots.length)} đội hình`}
            onHover={setFocus}
            // Chuột: thẻ đã hiện khi rê nên bấm là mở; màn cảm ứng: chạm lần đầu hiện thẻ, chạm lại chấm đó mới mở
            onPick={(r, touch) => (touch && r !== focus ? setFocus(r) : onPick(r.ids))}
          />
          {/* Chấm đang rê: chỉ viền trắng, không phóng to (giữ đúng tỉ lệ số trận) */}
          {cur && (
            <span
              className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                left: `${cur.x}%`,
                top: `${cur.y}%`,
                width: `calc(${cur.d}px * var(--k))`,
                height: `calc(${cur.d}px * var(--k))`,
                background: cur.color,
                boxShadow: "0 0 0 2px #fff, 0 0 10px rgba(255,255,255,0.6)",
              }}
            />
          )}
          {cur && (
            <div
              className="pointer-events-none absolute z-40 hidden sm:block"
              style={{
                left: cur.x > 55 ? undefined : `calc(${cur.x}% + 20px)`,
                right: cur.x > 55 ? `calc(${100 - cur.x}% + 20px)` : undefined,
                top: `clamp(8px, calc(${cur.y}% - 140px), calc(100% - 560px))`,
              }}
            >
              <CompCard r={cur.item} by={by} />
            </div>
          )}
        </div>
        <div className="relative mt-1 h-8">
          {ax.ticks.map((v) => (
            <span key={v} className="absolute -translate-x-1/2 text-[10px] tabular-nums text-text/45" style={{ left: `${X(v)}%` }}>
              {fx(v)}
            </span>
          ))}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Thắng đường của các cặp trong đội (phút 15) →
          </span>
        </div>
        {cur && (
          <div className="mt-2 space-y-2 sm:hidden">
            <CompCard r={cur.item} by={by} />
            <button type="button" className="btn btn-primary w-[300px]" onClick={() => onPick(cur.item.ids)}>
              So với đội địch ở trang Tool →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Bảng mọi đội hình đủ 6 tướng: độ tin cậy (trận, thắng ± sai số, thắng tối thiểu), độ hợp (hơn kỳ vọng, hợp cặp TB),
 * nhịp trận (laning TB, kiểu đội). Lọc có / không có tướng, số trận tối thiểu. Bấm một đội hình để đưa vào đội bạn.
 */
function CompTiers({ heroes, by, onPick }: { heroes: MetaHero[]; by: Map<number, MetaHero>; onPick: (ids: number[]) => void }) {
  const statsMode = useStatsMode();
  const [data, setData] = useState<{ mode: string; v: CompData } | null>(null);
  const [error, setError] = useState(false);
  const [inc, setInc] = useKeptState<number[]>("doihinh-co", []);
  const [exc, setExc] = useKeptState<number[]>("doihinh-khong", []);
  const [minM, setMinM] = useKeptState("doihinh-tran", 100);
  const cache = useRef(new Map<string, CompData>());
  useEffect(() => {
    const hit = cache.current.get(statsMode);
    if (hit) return setData({ mode: statsMode, v: hit });
    setError(false);
    const ctl = new AbortController();
    fetch(`/api/comp-tiers/${statsMode}`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((v: CompData) => {
        cache.current.set(statsMode, v);
        setData({ mode: statsMode, v });
      })
      .catch((e) => e.name !== "AbortError" && setError(true));
    return () => ctl.abort();
  }, [statsMode]);
  const d = data?.mode === statsMode ? data.v : null;

  const all = useMemo(() => (d?.rows ?? []).map((r): CompPoint => ({ ...r, win: r.wins / r.matches })), [d]);
  const list = useMemo(
    () => all.filter((r) => r.matches >= minM && inc.every((id) => r.ids.includes(id)) && !exc.some((id) => r.ids.includes(id))),
    [all, minM, inc, exc],
  );

  // Bấm ảnh tướng: chưa chọn → có tướng (vàng) → không có tướng (đỏ) → bỏ
  const cycle = (id: number) => {
    if (inc.includes(id)) {
      setInc(inc.filter((x) => x !== id));
      setExc([...exc, id]);
    } else if (exc.includes(id)) setExc(exc.filter((x) => x !== id));
    else if (inc.length < 5) setInc([...inc, id]);
  };

  return (
    <section className="paper space-y-3 rounded-2xl p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 className="font-display text-2xl text-white">Đội hình 6 tướng</h2>
        <span className="text-xs text-text/50">{d ? `${num(list.length)} / ${num(all.length)} đội hình` : ""}</span>
      </div>
      <p className="text-sm text-text/60">
        Ngang: thắng đường phút 15 trung bình của các cặp trong đội khi đi chung đường · dọc: tỉ lệ thắng của đúng đội hình · chia ở mốc 50%. Chấm càng to càng
        nhiều trận; rê chuột vào chấm để xem đội hình, bấm để so với đội địch ở trang Tool.
      </p>

      {/* Bộ lọc */}
      <div className="space-y-2 rounded-xl bg-black/25 p-3 ring-1 ring-white/[0.07]">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-text/55">Số trận từ</span>
          {MIN_OPTIONS.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={minM === m}
              onClick={() => setMinM(m)}
              className={`rounded-md px-2.5 py-1 font-bold tabular-nums ${minM === m ? "bg-gold text-on-gold" : "bg-white/5 text-text/70 hover:text-white"}`}
            >
              {m}
            </button>
          ))}
          <span className="ml-auto text-text/50">
            Bấm ảnh tướng: <b className="text-gold">có</b> → <b className="text-win-lo">không có</b> → bỏ
          </span>
          {(inc.length > 0 || exc.length > 0) && (
            <button
              type="button"
              onClick={() => {
                setInc([]);
                setExc([]);
              }}
              className="rounded-md bg-white/5 px-2.5 py-1 font-bold text-text/70 hover:text-white"
            >
              Bỏ lọc tướng
            </button>
          )}
        </div>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
          {heroes.map((h) => {
            const on = inc.includes(h.id);
            const off = exc.includes(h.id);
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => cycle(h.id)}
                title={on ? `Có ${h.name} — bấm để đổi thành không có` : off ? `Không có ${h.name} — bấm để bỏ` : `Lọc đội hình có ${h.name}`}
                aria-label={`Lọc theo ${h.name}`}
                className={`relative shrink-0 rounded-full transition ${on ? "scale-110" : off ? "opacity-70" : inc.length || exc.length ? "opacity-50 hover:opacity-100" : "opacity-85 hover:opacity-100"}`}
              >
                <Face h={h} size="h-8 w-8" ring={on ? "#d6aa54" : off ? "var(--color-win-lo)" : "rgba(0,0,0,0.6)"} />
                {off && <span className="absolute inset-0 grid place-items-center text-lg font-black text-win-lo">✕</span>}
              </button>
            );
          })}
        </div>
      </div>

      {error ? (
        <p className="text-sm text-win-lo">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>
      ) : !d ? (
        <div className="h-40 animate-pulse rounded-xl bg-white/[0.03]" aria-busy />
      ) : !list.length ? (
        <p className="text-sm text-text/50">{all.length ? "Không có đội hình nào khớp bộ lọc." : `Chưa có đội hình 6 tướng nào đủ ${d?.min ?? 100} trận ở chế độ này.`}</p>
      ) : (
        <>
          <CompScatter list={list} by={by} onPick={onPick} />
          <CompTable list={list} by={by} onPick={onPick} />
        </>
      )}
    </section>
  );
}

/** Chọn tối đa 6 tướng mỗi đội: tỉ lệ thắng của đúng đội hình, các cặp đi chung, đối đầu từng tướng, chỉ số cả đội */
/**
 * Bảng đội hình 6 tướng (tab Đội hình của Meta). Bấm một đội hình → mở trang Tool với đội hình đó ở đội bạn.
 */
export function MetaCompTable({ heroes }: { heroes: MetaHero[] }) {
  const by = useMemo(() => new Map(heroes.map((h) => [h.id, h])), [heroes]);
  const sorted = useMemo(() => [...heroes].sort((a, b) => a.name.localeCompare(b.name)), [heroes]);
  const router = useRouter();
  return <CompTiers heroes={sorted} by={by} onPick={(ids) => router.push(`/tool?doi=${ids.join(",")}#doihinh`)} />;
}

/** Đội hình đấu đội hình (trang Tool). Mở link /tool?doi=1,2,3 → đội bạn có sẵn các tướng đó */
export function MetaComp({ heroes }: { heroes: MetaHero[] }) {
  const by = useMemo(() => new Map(heroes.map((h) => [h.id, h])), [heroes]);
  const sorted = useMemo(() => [...heroes].sort((a, b) => a.name.localeCompare(b.name)), [heroes]);
  const [sel, setSel] = useKeptState<Record<Side, number[]>>("tool-doi", { ta: [], dich: [] });
  const [active, setActive] = useKeptState<Side>("tool-doi-ben", "ta");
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
          // Thiếu ô nào đó thì chọn lại sẽ hỏi lại
          if (!j.partial) cacheRef.current.set(query, j);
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

  // Mở từ bảng đội hình (Meta) hoặc link: /tool?doi=1,2,3 → đội bạn có sẵn các tướng đó, chuyển sang chọn đội địch
  useEffect(() => {
    // Vừa đổi chế độ trận: giữ đội hình đang chọn dở
    if (selRef.current.ta.length || selRef.current.dich.length) return;
    const ids = [...new Set((new URLSearchParams(window.location.search).get("doi") ?? "").split(",").map(Number))]
      .filter((id) => by.has(id))
      .slice(0, SIZE);
    if (!ids.length) return;
    const next = { ta: ids, dich: [] };
    selRef.current = next;
    setSel(next);
    activeRef.current = "dich";
    setActive("dich");
  }, [by, setSel, setActive]);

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
            <TeamHud title={`Đội bạn (${ally.length} tướng)`} ids={ally} wl={d.ally} partial={d.partial} by={by} color={SIDE.ta.color} />
            <TeamHud title={`Đội địch (${enemy.length} tướng)`} ids={enemy} wl={d.enemy} partial={d.partial} by={by} color={SIDE.dich.color} />
          </div>
          {(d.versus || (d.partial && ally.length > 0 && enemy.length > 0)) && <Big title="Đội bạn gặp đội địch (đúng hai đội hình)" wl={d.versus} />}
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
    </div>
  );
}
