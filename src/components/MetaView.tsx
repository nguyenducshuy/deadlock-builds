"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import { statsModeDesc, type StatsMode } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import type { Duo, MetaHero } from "@/lib/meta";
import { tickPct } from "@/lib/tickPct";
import { laneTierOf } from "@/lib/tiers";
import { HoverLink, useHoverPrefetch } from "./HoverLink";
import { useKeptState } from "./keptState";
import { MetaCompTable } from "./MetaComp";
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
  const ax = niceAxis(Math.min(...xs), Math.max(...xs), midX);
  const ay = niceAxis(Math.min(...ys), Math.max(...ys), midY);
  const [x0, x1] = [ax.a, ax.b];
  const [y0, y1] = [ay.a, ay.b];
  const X = (v: number) => ((v - x0) / (x1 - x0)) * 100;
  const Y = (v: number) => 100 - ((v - y0) / (y1 - y0)) * 100;
  const mx = midX ?? xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = midY ?? ys.reduce((a, b) => a + b, 0) / ys.length;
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
          {ay.ticks.map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {fy(v)}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative isolate h-[460px] overflow-hidden rounded-xl border border-white/10 sm:h-[640px]"
          style={{
            // Mỗi góc nhuộm theo màu vùng
            background: `${quads.map((q, i) => `radial-gradient(circle at ${AT[i]}, ${tint(q.color)}, transparent 58%)`).join(", ")}, #121514`,
          }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
        >
          {/* Lưới mờ theo vạch trục */}
          {ay.ticks.map((v) => (
            <span key={`gy${v}`} className="pointer-events-none absolute inset-x-0 border-t border-white/[0.04]" style={{ top: `${Y(v)}%` }}>
              {/* Điện thoại: không có cột trục dọc → ghi số ngay trên vạch */}
              <span className="absolute left-1 -translate-y-full text-[9px] tabular-nums text-text/40 sm:hidden">{fy(v)}</span>
            </span>
          ))}
          {ax.ticks.map((v) => (
            <span key={`gx${v}`} className="pointer-events-none absolute inset-y-0 border-l border-white/[0.04]" style={{ left: `${X(v)}%` }} />
          ))}
          {/* Tên 4 góc: chỉ chữ màu */}
          {quads.map((q, i) => (
            <p
              key={q.title}
              className={`pointer-events-none absolute z-30 text-xs font-black uppercase tracking-wider [text-shadow:0_1px_3px_#000] sm:text-sm ${CORNER[i]}`}
              style={{ color: q.color }}
            >
              {q.title}
            </p>
          ))}
          {/* Đường chia vùng */}
          <span className="absolute inset-y-0 border-l border-dashed border-white/25" style={{ left: `${X(mx)}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/25" style={{ top: `${Y(my)}%` }} />
          {heroes.map((h) => (
            <HoverLink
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
            </HoverLink>
          ))}
          {cur && (
            <div
              className="pointer-events-none absolute z-40 hidden sm:block"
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
          {ax.ticks.map((v) => (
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
      fx={tickPct}
      fy={tickPct}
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

type Group = "Tổng quan" | "Phút 15" | "Cả trận";
type Col = {
  key: string;
  label: string;
  group: Group;
  get: (h: MetaHero) => number;
  show: (h: MetaHero) => React.ReactNode;
  title?: string;
};

const dash = <span className="text-text/35">—</span>;
/** Số chính (đậm) + dòng phụ nhỏ bên dưới */
const two = (main: React.ReactNode, sub?: React.ReactNode) => (
  <span className="block leading-tight">
    <b className="whitespace-nowrap text-white">{main}</b>
    {sub != null && <span className="block whitespace-nowrap text-[11px] font-normal text-text/50">{sub}</span>}
  </span>
);

const COLS: Col[] = [
  // ----- Tổng quan -----
  {
    key: "win",
    label: "Thắng",
    group: "Tổng quan",
    get: (h) => h.win,
    show: (h) => (
      <span className="flex items-center gap-1.5">
        <b style={{ color: TIER_COLOR[h.tier] }}>{pct(h.win)}</b>
        <TierBadge tier={h.tier} className="h-5 w-5 text-[10px]" />
      </span>
    ),
    title: "Tỉ lệ thắng cả trận và tier (S+ ≥ 54% · S ≥ 52% · A ≥ 50% · B ≥ 48% · C ≥ 46%)",
  },
  {
    key: "lane",
    label: "Laning",
    group: "Tổng quan",
    get: (h) => h.laneWin ?? -1,
    show: (h) =>
      h.laneWin == null ? (
        dash
      ) : (
        <span className="flex items-center gap-1.5">
          <b style={{ color: TIER_COLOR[laneTierOf(h.laneWin)] }}>{pct(h.laneWin)}</b>
          <TierBadge tier={laneTierOf(h.laneWin)} basis="theo thắng đường" className="h-5 w-5 text-[10px]" />
        </span>
      ),
    title: "Tỉ lệ thắng đường phút 15 (bỏ hoà, lệch dưới 2.000 souls là hoà) và tier đường (S+ ≥ 55% · S ≥ 52,5% · A ≥ 50% · B ≥ 47,5% · C ≥ 45%)",
  },
  {
    key: "pick",
    label: "Chọn",
    group: "Tổng quan",
    get: (h) => h.pick,
    show: (h) => two(pct(h.pick), `${k(h.matches)} trận`),
    title: "Tỉ lệ trận có tướng này (số dưới: số trận)",
  },
  {
    key: "ban",
    label: "Cấm",
    group: "Tổng quan",
    get: (h) => h.ban ?? -1,
    show: (h) => (h.ban == null ? dash : two(pct(h.ban))),
    title: "Tỉ lệ trận tướng này bị cấm (chế độ có cấm tướng)",
  },
  // ----- Phút 15 (đi đường; của riêng tướng, tách từ số liệu cặp cùng đường) -----
  {
    key: "s15",
    label: "Souls",
    group: "Phút 15",
    get: (h) => h.lane?.souls ?? -1,
    show: (h) => (h.lane?.souls ? two(k(h.lane.souls)) : dash),
    title: "Souls của riêng tướng ở phút 15",
  },
  {
    key: "dpm15",
    label: "DPM",
    group: "Phút 15",
    get: (h) => h.lane?.damage ?? -1,
    show: (h) => (h.lane?.damage ? two(num(h.lane.damage / 15, 0), `${k(h.lane.damage)} tổng`) : dash),
    title: "Sát thương lên tướng mỗi phút trong 15 phút đầu (số dưới: tổng tới phút 15)",
  },
  {
    key: "kd15",
    label: "Hạ / bị hạ",
    group: "Phút 15",
    get: (h) => (h.lane?.kills ?? 0) - (h.lane?.deaths ?? 0),
    show: (h) =>
      h.lane?.kills == null || h.lane.deaths == null ? (
        dash
      ) : (
        <span className="block leading-tight">
          <b className="whitespace-nowrap text-white">
            {num(h.lane.kills)} / {num(h.lane.deaths)}
          </b>
          <span className={`block whitespace-nowrap text-[11px] ${h.lane.kills >= h.lane.deaths ? "text-lane-win" : "text-win-lo"}`}>
            {h.lane.kills - h.lane.deaths >= 0 ? "+" : "−"}
            {num(Math.abs(h.lane.kills - h.lane.deaths))}
          </span>
        </span>
      ),
    title: "Hạ gục / bị hạ tới phút 15 (số dưới: chênh lệch; sắp xếp theo chênh lệch)",
  },
  {
    key: "lh15",
    label: "Last hit",
    group: "Phút 15",
    get: (h) => h.lane?.lastHits ?? -1,
    show: (h) => (h.lane?.lastHits == null ? dash : two(num(h.lane.lastHits, 0))),
    title: "Last hit (lính) tới phút 15",
  },
  {
    key: "deny15",
    label: "Chặn lính",
    group: "Phút 15",
    get: (h) => h.lane?.denies ?? -1,
    show: (h) => (h.lane?.denies == null ? dash : two(num(h.lane.denies, 1))),
    title: "Số lính chặn (deny) tới phút 15",
  },
  // ----- Cả trận (mỗi trận hoặc mỗi phút, ghi ở tên cột) -----
  {
    key: "kda",
    label: "KDA",
    group: "Cả trận",
    get: kda,
    show: (h) => two(num(kda(h), 2), `${num(h.kills)} / ${num(h.deaths)} / ${num(h.assists)}`),
    title: "(Hạ gục + hỗ trợ) / bị hạ (số dưới: hạ gục / bị hạ / hỗ trợ mỗi trận)",
  },
  {
    key: "dpm",
    label: "DPM",
    group: "Cả trận",
    get: (h) => h.dpm ?? -1,
    show: (h) => (h.dpm == null ? dash : two(num(h.dpm, 0), `${k(h.playerDamage)} / trận`)),
    title: "Sát thương lên tướng địch mỗi phút (số dưới: mỗi trận)",
  },
  {
    key: "taken",
    label: "ST nhận/ph",
    group: "Cả trận",
    get: (h) => h.takenPm ?? h.damageTaken,
    show: (h) => two(h.takenPm == null ? k(h.damageTaken) : num(h.takenPm, 0), `${k(h.damageTaken)} / trận`),
    title: "Sát thương nhận mỗi phút (số dưới: mỗi trận)",
  },
  {
    key: "ratio",
    label: "Gây / nhận",
    group: "Cả trận",
    get: (h) => h.playerDamage / Math.max(1, h.damageTaken),
    show: (h) => {
      const r = h.playerDamage / Math.max(1, h.damageTaken);
      return (
        <span className="block leading-tight">
          <b className={`whitespace-nowrap ${r >= 1.05 ? "text-lane-win" : r <= 0.95 ? "text-win-lo" : "text-white"}`}>×{num(r, 2)}</b>
          <span className="block whitespace-nowrap text-[11px] text-text/50">{r >= 1.05 ? "gây nhiều hơn nhận" : r <= 0.95 ? "nhận nhiều hơn gây" : "gây ≈ nhận"}</span>
        </span>
      );
    },
    title: "Sát thương gây lên tướng địch chia sát thương nhận vào: trên 1 là gây nhiều hơn nhận (đổi máu có lời), dưới 1 là chịu đòn nhiều hơn (thường là tướng đỡ đòn)",
  },
  {
    key: "heal",
    label: "Hồi máu/ph",
    group: "Cả trận",
    get: (h) => h.healPm ?? -1,
    show: (h) => (h.healPm == null ? dash : two(num(h.healPm, 0))),
    title: "Lượng máu hồi mỗi phút (cho mình và đồng đội)",
  },
  {
    key: "obj",
    label: "ST công trình/ph",
    group: "Cả trận",
    get: (h) => h.objPm ?? h.towerDamage,
    show: (h) => two(h.objPm == null ? k(h.towerDamage) : num(h.objPm, 0), `${k(h.towerDamage)} / trận`),
    title: "Sát thương lên công trình và boss mỗi phút (số dưới: mỗi trận)",
  },
  // ----- Kinh tế -----
  {
    key: "spm",
    label: "Souls/ph",
    group: "Cả trận",
    get: (h) => h.spm ?? h.netWorth,
    show: (h) => two(h.spm == null ? k(h.netWorth) : num(h.spm, 0), `${k(h.netWorth)} cuối trận`),
    title: "Souls mỗi phút (số dưới: souls cuối trận)",
  },
  {
    key: "lh",
    label: "Last hit",
    group: "Cả trận",
    get: (h) => h.lastHits,
    show: (h) => two(num(h.lastHits, 0)),
    title: "Last hit (lính, quái) mỗi trận",
  },
];

const GROUPS: { g: Group; n: number }[] = COLS.reduce<{ g: Group; n: number }[]>((out, c) => {
  const last = out[out.length - 1];
  if (last?.g === c.group) last.n++;
  else out.push({ g: c.group, n: 1 });
  return out;
}, []);

function HeroTable({ heroes }: { heroes: MetaHero[] }) {
  const router = useRouter();
  const prefetch = useHoverPrefetch();
  const [sort, setSort] = useKeptState<{ key: string; dir: 1 | -1 }>("meta-xep", { key: "win", dir: -1 });
  const col = COLS.find((c) => c.key === sort.key) ?? COLS[0];
  const list = useMemo(() => [...heroes].sort((a, b) => (col.get(a) - col.get(b)) * sort.dir), [heroes, col, sort.dir]);
  const [hover, setHover] = useState<{ id: number; y: number } | null>(null);
  const cur = heroes.find((h) => h.id === hover?.id);

  return (
    <div
      // Khung cuộn riêng cao vừa màn hình: thanh cuộn ngang luôn ở đáy khung, hàng tiêu đề và cột tên đứng yên
      className="paper table-box rounded-2xl"
      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
    >
      <table className="w-full min-w-[1240px] text-[13px]">
        <thead>
          {/* Hàng nhóm cột */}
          <tr className="text-left text-[10px] font-black uppercase tracking-[0.14em] text-gold/80">
            <th />
            {GROUPS.map(({ g, n }) => (
              <th key={g} colSpan={n} className="border-l border-white/10 px-2 pt-3 pb-1">
                {g}
              </th>
            ))}
          </tr>
          <tr className="border-b border-white/10 text-left text-[11px] font-bold uppercase tracking-wider text-text/55">
            <th className="px-3 py-3">Tướng</th>
            {COLS.map((c, i) => (
              <th key={c.key} className={`px-2 py-3 ${i && COLS[i - 1].group !== c.group ? "border-l border-white/10" : ""}`} aria-sort={sort.key === c.key ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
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
              onPointerEnter={(e) => {
                setHover({ id: h.id, y: e.currentTarget.offsetTop });
                prefetch.enter(h.href);
              }}
              onPointerLeave={prefetch.leave}
              className={`cursor-pointer border-b border-white/5 transition hover:bg-white/[0.05] ${i % 2 ? "bg-white/[0.015]" : ""}`}
            >
              <td className="px-3 py-2">
                <HoverLink href={h.href} className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <span className="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10">
                    {face(h) && <img src={face(h)!} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
                  </span>
                  <span className="whitespace-nowrap font-bold text-white">{h.name}</span>
                </HoverLink>
              </td>
              {COLS.map((c, i) => (
                <td key={c.key} className={`px-2 py-2 tabular-nums text-text/85 ${i && COLS[i - 1].group !== c.group ? "border-l border-white/10" : ""}`}>
                  {c.show(h)}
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
  { id: "cap", label: "Cặp đi đường", hint: "Đầu / cuối game, đi đường" },
  { id: "doihinh", label: "Đội hình", hint: "Đội hình 6 tướng" },
  { id: "vitri", label: "Vị trí", hint: "Vai trò chính và linh hoạt" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function MetaView({ heroes, duos, since, mode = "all" }: { heroes: MetaHero[]; duos: Duo[]; since: string; mode?: StatsMode }) {
  const [tab, setTab] = useKeptState<TabId>("meta-tab", "tuong");
  // Mở đúng tab theo #cap / #vitri khi vào trang / chia sẻ link
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      setTab(TABS.some((t) => t.id === h) ? (h as TabId) : "tuong");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [setTab]);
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

      <div role="tablist" aria-label="Mục Meta" className="sticky top-14 z-20 -mx-3 flex gap-1 overflow-x-auto border-b border-white/10 bg-ink/85 px-3 backdrop-blur-xl [scrollbar-width:none] sm:top-16 sm:-mx-4 sm:px-4">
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
          <p className="mb-3 text-sm text-text/60">Ngang: tỉ lệ thắng đường ở phút 15 (bỏ hoà) · dọc: tỉ lệ thắng cả trận · chia ở mốc 50%. Góc trên trái mạnh về sau, góc dưới phải mạnh đầu game.</p>
          <PhaseChart heroes={heroes} />
        </section>
        <section>
          <h2 className="mb-1 font-display text-2xl text-white">Đi đường</h2>
          <p className="mb-3 text-sm text-text/60">Ngang: sát thương lên tướng tới phút 15 · dọc: souls ở phút 15 (của riêng tướng, đã tách khỏi đồng đội cùng đường) · chia ở mức trung bình.</p>
          <LaneChart heroes={heroes} />
        </section>
        <section>
          <h2 className="mb-1 font-display text-2xl text-white">Chỉ số tướng</h2>
          <p className="mb-3 text-sm text-text/60">Phút 15: của riêng tướng, tới phút 15 · Cả trận: mỗi trận, hoặc mỗi phút nếu tên cột có “/ph” (DPM = sát thương lên tướng mỗi phút) · bấm tiêu đề cột để sắp xếp · bấm một tướng để xem build · bảng cuộn trong khung (Shift + lăn chuột để cuộn ngang).</p>
          <HeroTable heroes={heroes} />
        </section>
      </div>

      <div id="panel-cap" role="tabpanel" aria-labelledby="tab-cap" hidden={tab !== "cap"} className="space-y-8">
        <div>
          <h2 className="mb-1 font-display text-2xl text-white">Biểu đồ cặp đi đường</h2>
          {tab === "cap" && <MetaDuos duos={duos} heroes={heroes} />}
        </div>
      </div>

      <div id="panel-doihinh" role="tabpanel" aria-labelledby="tab-doihinh" hidden={tab !== "doihinh"}>
        {tab === "doihinh" && <MetaCompTable heroes={heroes} />}
      </div>

      <div id="panel-vitri" role="tabpanel" aria-labelledby="tab-vitri" hidden={tab !== "vitri"}>
        <h2 className="mb-1 font-display text-2xl text-white">Vị trí tướng</h2>
        <MetaPositions heroes={heroes} />
      </div>
    </div>
  );
}
