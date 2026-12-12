"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import { statsModeDesc, type StatsMode } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import type { Duo, MetaHero } from "@/lib/meta";
import { DuoVsDuo } from "./DuoVsDuo";
import { MetaComp } from "./MetaComp";
import { MetaDuos } from "./MetaDuos";
import { MetaPositions } from "./MetaPositions";
import { TIER_COLOR, TierBadge } from "./TierBadge";

const k = compact;
const pct = (v: number, d = 1) => `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d })}%`;
const num = (v: number, d = 1) =>
  v.toLocaleString("vi-VN", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
const kda = (h: MetaHero) => (h.kills + h.assists) / Math.max(1, h.deaths);
const face = (h: MetaHero) => img(h.icon ?? h.card, 96, 75);

// ---------------- Thẻ chỉ số khi rê chuột ----------------

/** Ô số lớn: nhãn nhỏ trên, số to dưới */
function Big({ label, value, color = "#fff", sub }: { label: string; value: string; color?: string; sub?: string }) {
  return (
    <div className="min-w-0 rounded-md bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/[0.06]">
      <p className="truncate text-[10px] font-bold uppercase tracking-wider text-text/50">{label}</p>
      <p className="font-display text-xl leading-tight tabular-nums" style={{ color }}>
        {value}
      </p>
      {sub && <p className="truncate text-[10.5px] text-text/45">{sub}</p>}
    </div>
  );
}

/** Tiêu đề nhóm trong thẻ */
const Head = ({ children, note }: { children: React.ReactNode; note?: string }) => (
  <p className="mb-1.5 mt-3 flex items-baseline justify-between text-[10.5px] font-bold uppercase tracking-wider text-gold/80">
    {children}
    {note && <span className="font-semibold normal-case tracking-normal text-text/40">{note}</span>}
  </p>
);

export function HeroStatCard({ h }: { h: MetaHero }) {
  const lane = h.lane;
  return (
    <div className="w-[320px] rounded-xl border border-white/15 bg-[#151817]/95 p-3.5 text-sm shadow-2xl backdrop-blur">
      {/* Tướng + tier + số trận */}
      <div className="flex items-center gap-2.5">
        <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-white/5" style={{ boxShadow: `0 0 0 2px ${TIER_COLOR[h.tier]}` }}>
          {face(h) && <img src={face(h)!} alt="" className="h-full w-full object-cover object-top" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg uppercase leading-tight tracking-wide text-white">{h.name}</p>
        </div>
        <TierBadge tier={h.tier} className="h-7 w-7 text-sm" />
      </div>

      {/* Tỉ lệ */}
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        <Big label="Thắng" value={pct(h.win)} color={TIER_COLOR[h.tier]} />
        <Big label="Chọn" value={pct(h.pick)} color="var(--color-win-hi)" sub={`${k(h.matches)} trận`} />
        <Big label="Cấm" value={h.ban == null ? "—" : pct(h.ban)} color="var(--color-q-early)" />
      </div>

      {/* Đi đường */}
      {lane && (
        <>
          <Head note={`${k(lane.games)} trận`}>Đi đường · đến phút 15</Head>
          <div className="grid grid-cols-2 gap-1.5">
            <Big label="Souls kiếm được" value={k(lane.souls)} color="var(--color-souls)" />
            <Big label="ST lên tướng địch" value={k(lane.damage)} color="var(--color-bar-dmg)" />
          </div>
          {/* Kết quả đường: một thanh xếp chồng thắng / hoà / thua */}
          <div className="mt-2 flex h-2.5 overflow-hidden rounded-full" aria-hidden>
            <span style={{ width: `${lane.win * 100}%`, background: "var(--color-lane-win)" }} />
            <span style={{ width: `${lane.draw * 100}%`, background: "var(--color-lane-draw)" }} />
            <span style={{ width: `${lane.loss * 100}%`, background: "var(--color-lane-loss)" }} />
          </div>
          <div className="mt-1.5 grid grid-cols-3 text-[11.5px]">
            {(
              [
                ["Thắng đường", lane.win, "var(--color-lane-win)", "text-left"],
                ["Hoà", lane.draw, "var(--color-lane-draw)", "text-center"],
                ["Thua đường", lane.loss, "var(--color-lane-loss)", "text-right"],
              ] as const
            ).map(([label, v, c, align]) => (
              <span key={label} className={align}>
                <b className="tabular-nums" style={{ color: c }}>
                  {pct(v)}
                </b>
                <span className="block text-[10px] text-text/50">{label}</span>
              </span>
            ))}
          </div>
        </>
      )}

      {/* Cả trận */}
      <Head>Trung bình mỗi trận</Head>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-[13px]">
        <div className="flex justify-between">
          <dt className="text-text/60">KDA</dt>
          <dd className="font-bold tabular-nums text-white">{num(kda(h), 2)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text/60">ST nhận</dt>
          <dd className="font-bold tabular-nums text-white">{k(h.damageTaken)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text/60">Last hit</dt>
          <dd className="font-bold tabular-nums text-white">{num(h.lastHits)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-text/60">Deny</dt>
          <dd className="font-bold tabular-nums text-white">{num(h.denies)}</dd>
        </div>
      </dl>
      <p className="mt-1 text-[11px] tabular-nums text-text/45">
        Hạ / chết / hỗ trợ: {num(h.kills)} / {num(h.deaths)} / {num(h.assists)}
      </p>
      <p className="mt-2 border-t border-white/10 pt-2 text-[10.5px] text-text/40">Bấm để xem build {h.name}</p>
    </div>
  );
}

// ---------------- Biểu đồ tán xạ tướng (đi đường, đầu / cuối game) ----------------

type Quad = { title: string; sub: string; color: string };
type Lane = NonNullable<MetaHero["lane"]>;
type LaneHero = MetaHero & { lane: Lane };

const CORNER = ["left-3 top-2.5", "right-3 top-2.5 text-right", "left-3 bottom-2.5", "right-3 bottom-2.5 text-right"];
const AT = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"];

/**
 * Mỗi tướng một chấm. quads theo thứ tự: trên trái, trên phải, dưới trái, dưới phải.
 * midX / midY: đường chia 4 vùng (mặc định là trung bình).
 */
function HeroScatter({
  heroes,
  x,
  y,
  fx,
  fy,
  xLabel,
  yLabel,
  quads,
  midX,
  midY,
  aria,
}: {
  heroes: LaneHero[];
  x: (h: LaneHero) => number;
  y: (h: LaneHero) => number;
  fx: (v: number) => string;
  fy: (v: number) => string;
  xLabel: string;
  yLabel: string;
  quads: [Quad, Quad, Quad, Quad];
  midX?: number;
  midY?: number;
  aria: (h: LaneHero) => string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  // Màn cảm ứng: chạm lần đầu hiện thẻ chỉ số, chạm lần nữa mới mở build
  const touch = useRef(false);
  const xs = heroes.map(x);
  const ys = heroes.map(y);
  const pad = (lo: number, hi: number) => [lo - (hi - lo) * 0.06, hi + (hi - lo) * 0.06];
  const [x0, x1] = pad(Math.min(...xs), Math.max(...xs));
  const [y0, y1] = pad(Math.min(...ys), Math.max(...ys));
  const X = (v: number) => ((v - x0) / (x1 - x0)) * 100;
  const Y = (v: number) => 100 - ((v - y0) / (y1 - y0)) * 100;
  const mx = midX ?? xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = midY ?? ys.reduce((a, b) => a + b, 0) / ys.length;
  const ticks = (lo: number, hi: number) => [0, 0.25, 0.5, 0.75, 1].map((t) => lo + (hi - lo) * t);
  const cur = heroes.find((h) => h.id === hover);
  const tint = (c: string) => `color-mix(in srgb, ${c} 26%, transparent)`;

  return (
    <div className="flex gap-2">
      {/* Trục dọc */}
      <div className="hidden w-12 shrink-0 pb-9 sm:block">
        <div className="relative h-full">
          <span className="absolute left-0 top-1/2 -translate-x-[38%] -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            {yLabel}
          </span>
          {ticks(y0, y1).map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {fy(v)}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative h-[420px] rounded-xl border border-white/10 sm:h-[560px]"
          style={{
            // Mỗi góc nhuộm theo màu vùng
            background: `${quads.map((q, i) => `radial-gradient(circle at ${AT[i]}, ${tint(q.color)}, transparent 58%)`).join(", ")}, #121514`,
          }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
        >
          {quads.map((q, i) => (
            <div key={q.title} className={`pointer-events-none absolute ${CORNER[i]}`}>
              <p className="text-xs font-black uppercase tracking-wider sm:text-sm" style={{ color: q.color }}>
                {q.title}
              </p>
              <p className="hidden text-[10px] uppercase tracking-wide text-text/40 sm:block">{q.sub}</p>
            </div>
          ))}
          {/* Đường chia vùng */}
          <span className="absolute inset-y-0 border-l border-dashed border-white/25" style={{ left: `${X(mx)}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/25" style={{ top: `${Y(my)}%` }} />
          {heroes.map((h) => (
            <Link
              key={h.id}
              href={h.href}
              onPointerDown={(e) => (touch.current = e.pointerType !== "mouse")}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(h.id)}
              onClick={(e) => {
                if (touch.current && hover !== h.id) {
                  e.preventDefault();
                  setHover(h.id);
                }
              }}
              onFocus={() => setHover(h.id)}
              aria-label={aria(h)}
              className={`absolute block -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform ${hover === h.id ? "z-20 scale-125" : "z-10 hover:z-20"}`}
              style={{ left: `${X(x(h))}%`, top: `${Y(y(h))}%` }}
            >
              <span
                className="block h-7 w-7 overflow-hidden rounded-full bg-[#2b2f2f] sm:h-10 sm:w-10"
                style={{ boxShadow: `0 0 0 2px ${TIER_COLOR[h.tier]}, 0 3px 8px rgba(0,0,0,0.7)` }}
              >
                {face(h) && <img src={face(h)!} alt="" className="h-full w-full object-cover object-top" />}
              </span>
            </Link>
          ))}
          {cur && (
            <div
              className="pointer-events-none absolute z-30 hidden sm:block"
              style={{
                left: X(x(cur)) > 55 ? undefined : `calc(${X(x(cur))}% + 28px)`,
                right: X(x(cur)) > 55 ? `calc(${100 - X(x(cur))}% + 28px)` : undefined,
                top: `clamp(8px, calc(${Y(y(cur))}% - 160px), calc(100% - 470px))`,
              }}
            >
              <HeroStatCard h={cur} />
            </div>
          )}
        </div>
        {/* Trục ngang */}
        <div className="relative mt-1 h-8">
          {ticks(x0, x1).map((v) => (
            <span key={v} className="absolute -translate-x-1/2 text-[10px] tabular-nums text-text/45" style={{ left: `${X(v)}%` }}>
              {fx(v)}
            </span>
          ))}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">{xLabel}</span>
        </div>
        {/* Điện thoại: không rê chuột được → hiện thẻ của tướng vừa chạm dưới biểu đồ */}
        {cur && (
          <div className="mt-2 space-y-2 sm:hidden">
            <HeroStatCard h={cur} />
            <Link href={cur.href} className="btn btn-primary block w-[320px] text-center">
              Xem build {cur.name} →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

const withLane = (heroes: MetaHero[]) => heroes.filter((h): h is LaneHero => Boolean(h.lane?.damage));
const noData = <p className="paper rounded-2xl p-5 text-sm text-text/70">Chưa tải được số liệu đi đường từ deadlock-api. Hãy thử lại sau.</p>;

/** Tỉ lệ thắng đường, bỏ trận hoà */
const laneWin = (l: Lane) => l.win / Math.max(1e-9, l.win + l.loss);

/** Đầu game / cuối game: thắng đường (ngang) so với thắng cả trận (dọc) */
function PhaseChart({ heroes }: { heroes: MetaHero[] }) {
  const pts = withLane(heroes);
  if (pts.length < 5) return noData;
  return (
    <HeroScatter
      heroes={pts}
      x={(h) => laneWin(h.lane)}
      y={(h) => h.win}
      fx={(v) => pct(v, 0)}
      fy={(v) => pct(v, 0)}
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
      aria={(h) => `${h.name}: thắng đường ${pct(laneWin(h.lane))}, thắng cả trận ${pct(h.win)}`}
    />
  );
}

/** Đi đường: sát thương lên tướng (ngang) và souls (dọc) ở phút 15 */
function LaneChart({ heroes }: { heroes: MetaHero[] }) {
  const pts = withLane(heroes);
  if (pts.length < 5) return noData;
  return (
    <HeroScatter
      heroes={pts}
      x={(h) => h.lane.damage}
      y={(h) => h.lane.souls}
      fx={k}
      fy={k}
      xLabel="Sát thương lên tướng ở phút 15"
      yLabel="Souls ở phút 15"
      quads={[
        { title: "Chuyên farm", sub: "Nhiều souls · ít sát thương", color: "var(--color-q-late)" },
        { title: "Áp đảo", sub: "Nhiều souls · nhiều sát thương", color: "var(--color-q-good)" },
        { title: "Chật vật", sub: "Ít souls · ít sát thương", color: "var(--color-q-bad)" },
        { title: "Hổ báo", sub: "Ít souls · nhiều sát thương", color: "var(--color-q-early)" },
      ]}
      aria={(h) => `${h.name}: ${k(h.lane.souls)} souls, ${k(h.lane.damage)} sát thương ở phút 15`}
    />
  );
}

// ---------------- Bảng tướng ----------------

type Col = {
  key: string;
  label: string;
  get: (h: MetaHero) => number;
  show: (h: MetaHero) => React.ReactNode;
  bar?: string;
  title?: string;
};

const COLS: Col[] = [
  {
    key: "tier",
    label: "Tier",
    get: (h) => h.win,
    show: (h) => <TierBadge tier={h.tier} className="h-6 w-6 text-xs" />,
    title: "Xếp theo tỉ lệ thắng",
  },
  {
    key: "win",
    label: "Thắng",
    get: (h) => h.win,
    show: (h) => <b style={{ color: TIER_COLOR[h.tier] }}>{pct(h.win)}</b>,
  },
  {
    key: "pick",
    label: "Chọn",
    get: (h) => h.pick,
    show: (h) => (
      <span className="block leading-tight">
        {pct(h.pick)}
        <span className="block whitespace-nowrap text-xs text-text/50">{k(h.matches)} trận</span>
      </span>
    ),
    title: "Tỉ lệ trận có tướng này (số dưới: số trận)",
  },
  {
    key: "ban",
    label: "Cấm",
    get: (h) => h.ban ?? -1,
    show: (h) => (h.ban == null ? <span className="text-text/35">—</span> : pct(h.ban)),
    title: "Tỉ lệ trận tướng này bị cấm (chế độ có cấm tướng)",
  },
  {
    key: "kda",
    label: "KDA",
    get: kda,
    show: (h) => (
      <span className="flex items-baseline gap-2 whitespace-nowrap">
        <b className="text-white">{num(kda(h), 2)}</b>
        <span className="text-[11px] text-text/45">
          {num(h.kills)} / {num(h.deaths)} / {num(h.assists)}
        </span>
      </span>
    ),
  },
  {
    key: "dmg",
    label: "ST lên tướng",
    get: (h) => h.playerDamage,
    show: (h) => k(h.playerDamage),
    bar: "var(--color-bar-dmg)",
  },
  {
    key: "taken",
    label: "ST nhận",
    get: (h) => h.damageTaken,
    show: (h) => k(h.damageTaken),
    bar: "var(--color-bar-taken)",
  },
  {
    key: "tower",
    label: "ST công trình",
    get: (h) => h.towerDamage,
    show: (h) => k(h.towerDamage),
    bar: "var(--color-bar-tower)",
    title: "Sát thương lên công trình và boss",
  },
  {
    key: "nw",
    label: "Souls",
    get: (h) => h.netWorth,
    show: (h) => k(h.netWorth),
    bar: "var(--color-souls)",
    title: "Souls cuối trận",
  },
];

function HeroTable({ heroes }: { heroes: MetaHero[] }) {
  const router = useRouter();
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 }>({
    key: "tier",
    dir: -1,
  });
  const col = COLS.find((c) => c.key === sort.key) ?? COLS[0];
  const list = useMemo(() => [...heroes].sort((a, b) => (col.get(a) - col.get(b)) * sort.dir), [heroes, col, sort.dir]);
  const max = useMemo(() => Object.fromEntries(COLS.map((c) => [c.key, Math.max(...heroes.map(c.get))])), [heroes]);
  const [hover, setHover] = useState<{ id: number; y: number } | null>(null);
  const cur = heroes.find((h) => h.id === hover?.id);

  return (
    <div className="paper relative overflow-x-auto rounded-2xl" onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}>
      <table className="w-full min-w-[920px] text-sm">
        <thead>
          <tr className="border-b border-white/10 text-left text-[11px] font-bold uppercase tracking-wider text-text/55">
            <th className="px-4 py-3">Tướng</th>
            {COLS.map((c) => (
              <th key={c.key} className="px-3 py-3" aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                <button
                  type="button"
                  title={c.title}
                  onClick={() =>
                    setSort((s) => ({
                      key: c.key,
                      dir: s.key === c.key ? (-s.dir as 1 | -1) : -1,
                    }))
                  }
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
          {list.map((h, i) => (
            <tr
              key={h.id}
              onClick={() => router.push(h.href)}
              onPointerEnter={(e) =>
                setHover({
                  id: h.id,
                  y: (e.currentTarget as HTMLElement).offsetTop,
                })
              }
              className={`cursor-pointer border-b border-white/5 transition hover:bg-white/[0.05] ${i % 2 ? "bg-white/[0.015]" : ""}`}
            >
              <td className="px-4 py-2">
                <Link href={h.href} className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10">
                    {face(h) && <img src={face(h)!} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
                  </span>
                  <span className="font-bold text-white">{h.name}</span>
                </Link>
              </td>
              {COLS.map((c) => (
                <td key={c.key} className="px-3 py-2 tabular-nums text-text/85">
                  {c.bar ? (
                    <span className="flex items-center gap-2.5">
                      <b className="w-10 text-white">{c.show(h)}</b>
                      <span className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: `${(c.get(h) / max[c.key]) * 100}%`,
                            background: c.bar,
                          }}
                        />
                      </span>
                    </span>
                  ) : (
                    c.show(h)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {cur && hover && (
        <div className="pointer-events-none absolute left-[240px] z-30 hidden lg:block" style={{ top: hover.y + 56 }}>
          <HeroStatCard h={cur} />
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: "tuong", label: "Tướng", hint: "Tier, đi đường, chỉ số" },
  { id: "cap", label: "Cặp đi đường", hint: "Đường so với cả trận" },
  { id: "doihinh", label: "Đội hình", hint: "6 tướng đấu 6 tướng" },
  { id: "vitri", label: "Vị trí", hint: "Vai trò chính và linh hoạt" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function MetaView({ heroes, duos, since, mode = "all" }: { heroes: MetaHero[]; duos: Duo[]; since: string; mode?: StatsMode }) {
  const [tab, setTab] = useState<TabId>("tuong");
  // Mở đúng tab theo #cap / #vitri khi vào trang / chia sẻ link
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      setTab(TABS.some((t) => t.id === h) ? (h as TabId) : "tuong");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const open = (id: TabId) => {
    setTab(id);
    window.history.replaceState(null, "", `${window.location.pathname}${id === "cap" ? window.location.search : ""}${id === "tuong" ? "" : `#${id}`}`);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
        <h1 className="font-display text-3xl text-white sm:text-4xl">Meta</h1>
        <p className="text-sm text-text/60">
          Số liệu từ <b className="text-white">{since}</b> (bản Minor Update 26-11) tới nay · {statsModeDesc(mode)}
        </p>
      </header>

      <div role="tablist" aria-label="Mục Meta" className="sticky top-14 z-30 -mx-3 flex gap-1 overflow-x-auto border-b border-white/10 bg-ink/85 px-3 backdrop-blur-xl [scrollbar-width:none] sm:top-16 sm:-mx-4 sm:px-4">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => open(t.id)}
            className={`border-b-2 px-3 py-3 text-left transition sm:px-4 ${tab === t.id ? "border-gold text-white" : "border-transparent text-white/55 hover:text-white"}`}
          >
            <span className="block text-sm font-bold sm:text-base">{t.label}</span>
            <span className="hidden text-[11px] text-text/45 sm:block">{t.hint}</span>
          </button>
        ))}
      </div>

      <div id="panel-tuong" role="tabpanel" aria-labelledby="tab-tuong" hidden={tab !== "tuong"} className="space-y-8">
        <section>
          <h2 className="mb-1 font-display text-2xl text-white">Đầu game hay cuối game</h2>
          <PhaseChart heroes={heroes} />
        </section>
        <section>
          <h2 className="mb-1 font-display text-2xl text-white">Đi đường</h2>
          <LaneChart heroes={heroes} />
        </section>
        <section>
          <h2 className="mb-3 font-display text-2xl text-white">Chỉ số tướng</h2>
          <HeroTable heroes={heroes} />
        </section>
      </div>

      <div id="panel-cap" role="tabpanel" aria-labelledby="tab-cap" hidden={tab !== "cap"} className="space-y-8">
        {tab === "cap" && <DuoVsDuo heroes={heroes} />}
        <div>
          <h2 className="mb-1 font-display text-2xl text-white">Đường so với cả trận</h2>
          {tab === "cap" && <MetaDuos duos={duos} heroes={heroes} />}
        </div>
      </div>

      <div id="panel-doihinh" role="tabpanel" aria-labelledby="tab-doihinh" hidden={tab !== "doihinh"}>
        {tab === "doihinh" && <MetaComp heroes={heroes} />}
      </div>

      <div id="panel-vitri" role="tabpanel" aria-labelledby="tab-vitri" hidden={tab !== "vitri"}>
        <h2 className="mb-1 font-display text-2xl text-white">Vị trí tướng</h2>
        <MetaPositions heroes={heroes} />
      </div>
    </div>
  );
}
