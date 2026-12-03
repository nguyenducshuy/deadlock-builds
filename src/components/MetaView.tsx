"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { img } from "@/lib/img";
import type { Duo, MetaHero } from "@/lib/meta";
import { MetaDuos } from "./MetaDuos";
import { TIER_COLOR, TierBadge } from "./TierBadge";

const k = (v: number) => (v >= 1000 ? `${(v / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}k` : Math.round(v).toLocaleString("vi-VN"));
const pct = (v: number, d = 1) => `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: d, maximumFractionDigits: d })}%`;
const num = (v: number, d = 1) =>
  v.toLocaleString("vi-VN", {
    minimumFractionDigits: d,
    maximumFractionDigits: d,
  });
const kda = (h: MetaHero) => (h.kills + h.assists) / Math.max(1, h.deaths);
const face = (h: MetaHero) => img(h.icon ?? h.card, 96, 75);

// ---------------- Thẻ chỉ số khi rê chuột ----------------

function Pie({ win, draw }: { win: number; draw: number }) {
  const a = win * 360;
  const b = a + draw * 360;
  return (
    <span
      className="block h-16 w-16 shrink-0 rounded-full"
      style={{
        background: `conic-gradient(#3fbf5f 0 ${a}deg, #f2c23a ${a}deg ${b}deg, #e5483b ${b}deg 360deg)`,
      }}
      aria-hidden
    />
  );
}

export function HeroStatCard({ h }: { h: MetaHero }) {
  return (
    <div className="w-[300px] rounded-lg border border-white/15 bg-[#151817]/95 p-3.5 text-sm shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2.5">
        <TierBadge tier={h.tier} round className="h-8 w-8 text-sm" />
        <span className="font-display text-xl uppercase tracking-wide text-white">{h.name}</span>
      </div>
      <div className="mt-2 flex text-xs text-text/60">
        <span>
          Thắng <b className="text-white">{pct(h.win)}</b>
        </span>
        <span className="ml-auto">
          Chọn <b className="text-white">{pct(h.pick)}</b>
          {h.ban != null && (
            <>
              {" "}
              · Cấm <b className="text-white">{pct(h.ban)}</b>
            </>
          )}{" "}
          · {k(h.matches)} trận
        </span>
      </div>
      {h.lane && (
        <>
          <div className="mt-3 grid grid-cols-2 divide-x divide-white/10 border-y border-white/10 py-2">
            <div className="flex items-baseline justify-between pr-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text/55">Souls</span>
              <b className="text-lg text-white">{k(h.lane.souls)}</b>
            </div>
            <div className="flex items-baseline justify-between pl-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-text/55">Sát thương</span>
              <b className="text-lg text-white">{k(h.lane.damage)}</b>
            </div>
          </div>
          <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-text/55">Kết quả đi đường · {k(h.lane.games)} trận</p>
          <div className="mt-1.5 flex items-center gap-4">
            <Pie win={h.lane.win} draw={h.lane.draw} />
            <div className="flex-1 space-y-1">
              {(
                [
                  ["Thắng", h.lane.win, "#3fbf5f"],
                  ["Hoà", h.lane.draw, "#f2c23a"],
                  ["Thua", h.lane.loss, "#e5483b"],
                ] as const
              ).map(([label, v, c]) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c }} />
                  <span className="text-text/80">{label}</span>
                  <b className="ml-auto tabular-nums text-white">{pct(v)}</b>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      <div className="mt-3 grid grid-cols-2 gap-x-4 border-t border-white/10 pt-2.5">
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-text/55">Giao tranh</p>
          <div className="flex justify-between">
            <span className="text-text/70">ST nhận</span>
            <b className="text-white">{k(h.damageTaken)}</b>
          </div>
          <div className="flex justify-between">
            <span className="text-text/70">KDA</span>
            <b className="text-white">{num(kda(h), 2)}</b>
          </div>
          <p className="text-right text-[11px] text-text/50">
            {num(h.kills)}/{num(h.deaths)}/{num(h.assists)}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-text/55">Kinh tế</p>
          <div className="flex justify-between">
            <span className="text-text/70">Last hit</span>
            <b className="text-white">{num(h.lastHits)}</b>
          </div>
          <div className="flex justify-between">
            <span className="text-text/70">Deny</span>
            <b className="text-white">{num(h.denies)}</b>
          </div>
        </div>
      </div>
      <p className="mt-2 text-[10.5px] leading-snug text-text/40">
        {h.lane ? "Souls, sát thương, kết quả đường: phút 15. " : ""}Giao tranh, kinh tế: trung bình cả trận. Bấm để xem build.
      </p>
    </div>
  );
}

// ---------------- Biểu đồ đi đường ----------------

const QUADS = [
  { pos: "left-3 top-2.5", title: "Chuyên farm", sub: "Nhiều souls · ít sát thương", color: "#6ea0ff" },
  { pos: "right-3 top-2.5 text-right", title: "Áp đảo", sub: "Nhiều souls · nhiều sát thương", color: "#5fd07a" },
  { pos: "left-3 bottom-2.5", title: "Chật vật", sub: "Ít souls · ít sát thương", color: "#ef5a4c" },
  { pos: "right-3 bottom-2.5 text-right", title: "Hổ báo", sub: "Ít souls · nhiều sát thương", color: "#f0b232" },
];

function LaneChart({ heroes }: { heroes: MetaHero[] }) {
  const pts = heroes.filter((h): h is MetaHero & { lane: NonNullable<MetaHero["lane"]> } => Boolean(h.lane?.damage));
  const [hover, setHover] = useState<number | null>(null);
  // Màn cảm ứng: chạm lần đầu hiện thẻ chỉ số, chạm lần nữa mới mở build
  const touch = useRef(false);
  if (pts.length < 5) return <p className="paper rounded-2xl p-5 text-sm text-text/70">Chưa tải được số liệu đi đường từ deadlock-api. Hãy thử lại sau.</p>;
  // Trục ngang: sát thương lên tướng · trục dọc: souls (phút 15)
  const xs = pts.map((h) => h.lane.damage);
  const ys = pts.map((h) => h.lane.souls);
  const pad = (lo: number, hi: number) => [lo - (hi - lo) * 0.06, hi + (hi - lo) * 0.06];
  const [x0, x1] = pad(Math.min(...xs), Math.max(...xs));
  const [y0, y1] = pad(Math.min(...ys), Math.max(...ys));
  const X = (v: number) => ((v - x0) / (x1 - x0)) * 100;
  const Y = (v: number) => 100 - ((v - y0) / (y1 - y0)) * 100;
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const my = ys.reduce((a, b) => a + b, 0) / ys.length;
  const ticks = (lo: number, hi: number) => [0, 0.25, 0.5, 0.75, 1].map((t) => lo + (hi - lo) * t);
  const cur = pts.find((h) => h.id === hover);

  return (
    <div className="flex gap-2">
      {/* Trục dọc */}
      <div className="hidden w-12 shrink-0 pb-9 sm:block">
        <div className="relative h-full">
          <span className="absolute left-0 top-1/2 -translate-x-[38%] -translate-y-1/2 -rotate-90 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Souls ở phút 15
          </span>
          {ticks(y0, y1).map((v) => (
            <span key={v} className="absolute right-1 -translate-y-1/2 text-[10px] tabular-nums text-text/45" style={{ top: `${Y(v)}%` }}>
              {k(v)}
            </span>
          ))}
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <div
          className="relative h-[420px] rounded-xl border border-white/10 sm:h-[560px]"
          style={{
            // Mỗi góc một màu: chuyên farm xanh dương, áp đảo xanh lá, chật vật đỏ, hổ báo vàng
            background: `radial-gradient(circle at 0% 0%, rgba(110,160,255,0.26), transparent 58%), radial-gradient(circle at 100% 0%, rgba(95,208,122,0.26), transparent 58%), radial-gradient(circle at 0% 100%, rgba(239,90,76,0.26), transparent 58%), radial-gradient(circle at 100% 100%, rgba(240,178,50,0.26), transparent 58%), #121514`,
          }}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
        >
          {QUADS.map((q) => (
            <div key={q.title} className={`pointer-events-none absolute ${q.pos}`}>
              <p className="text-xs font-black uppercase tracking-wider sm:text-sm" style={{ color: q.color }}>
                {q.title}
              </p>
              <p className="hidden text-[10px] uppercase tracking-wide text-text/40 sm:block">{q.sub}</p>
            </div>
          ))}
          {/* Đường trung bình */}
          <span className="absolute inset-y-0 border-l border-dashed border-white/25" style={{ left: `${X(mx)}%` }} />
          <span className="absolute inset-x-0 border-t border-dashed border-white/25" style={{ top: `${Y(my)}%` }} />
          {pts.map((h) => (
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
              aria-label={`${h.name}: ${k(h.lane.souls)} souls, ${k(h.lane.damage)} sát thương ở phút 15`}
              className={`absolute block -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform ${hover === h.id ? "z-20 scale-125" : "z-10 hover:z-20"}`}
              style={{
                left: `${X(h.lane.damage)}%`,
                top: `${Y(h.lane.souls)}%`,
              }}
            >
              <span
                className="block h-7 w-7 overflow-hidden rounded-full bg-[#2b2f2f] sm:h-10 sm:w-10"
                style={{
                  boxShadow: `0 0 0 2px ${TIER_COLOR[h.tier]}, 0 3px 8px rgba(0,0,0,0.7)`,
                }}
              >
                {face(h) && <img src={face(h)!} alt="" className="h-full w-full object-cover object-top" />}
              </span>
            </Link>
          ))}
          {cur && (
            <div
              className="pointer-events-none absolute z-30 hidden sm:block"
              style={{
                left: X(cur.lane.damage) > 55 ? undefined : `calc(${X(cur.lane.damage)}% + 28px)`,
                right: X(cur.lane.damage) > 55 ? `calc(${100 - X(cur.lane.damage)}% + 28px)` : undefined,
                top: `clamp(8px, calc(${Y(cur.lane.souls)}% - 140px), calc(100% - 420px))`,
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
              {k(v)}
            </span>
          ))}
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-text/50">
            Sát thương lên tướng ở phút 15
          </span>
        </div>
        {/* Điện thoại: không rê chuột được → hiện thẻ của tướng vừa chạm dưới biểu đồ */}
        {cur && (
          <div className="mt-2 space-y-2 sm:hidden">
            <HeroStatCard h={cur} />
            <Link href={cur.href} className="btn btn-primary block w-[300px] text-center">
              Xem build {cur.name} →
            </Link>
          </div>
        )}
      </div>
    </div>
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
    show: (h) => <b className={h.win >= 0.5 ? "text-[#5fd07a]" : "text-[#ef7a6c]"}>{pct(h.win)}</b>,
  },
  {
    key: "pick",
    label: "Chọn",
    get: (h) => h.pick,
    show: (h) => pct(h.pick),
    title: "Tỉ lệ trận có tướng này",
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
    bar: "#e5574a",
  },
  {
    key: "taken",
    label: "ST nhận",
    get: (h) => h.damageTaken,
    show: (h) => k(h.damageTaken),
    bar: "#5fd07a",
  },
  {
    key: "tower",
    label: "ST công trình",
    get: (h) => h.towerDamage,
    show: (h) => k(h.towerDamage),
    bar: "#f0b232",
    title: "Sát thương lên công trình và boss",
  },
  {
    key: "nw",
    label: "Souls",
    get: (h) => h.netWorth,
    show: (h) => k(h.netWorth),
    bar: "#8ff5d2",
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
                  <span>
                    <span className="block font-bold text-white">{h.name}</span>
                    <span className="block text-xs text-text/50">{k(h.matches)} trận</span>
                  </span>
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
] as const;
type TabId = (typeof TABS)[number]["id"];

export function MetaView({ heroes, duos, since }: { heroes: MetaHero[]; duos: Duo[]; since: string }) {
  const [tab, setTab] = useState<TabId>("tuong");
  // Mở đúng tab theo #cap khi vào trang / chia sẻ link
  useEffect(() => {
    const sync = () => setTab(window.location.hash === "#cap" ? "cap" : "tuong");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const open = (id: TabId) => {
    setTab(id);
    window.history.replaceState(null, "", `${window.location.pathname}${id === "tuong" ? "" : `#${id}`}`);
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl text-white sm:text-4xl">Meta</h1>
        <p className="mt-1 max-w-4xl text-sm text-text/60">
          Số liệu deadlock-api từ {since} (bản cập nhật lớn gần nhất, tối đa 30 ngày), mọi rank. Tier xếp theo tỉ lệ thắng: S 15% cao nhất, A 25%, B 30%, C 20%, D
          10% thấp nhất. Bấm vào tướng để xem build.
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
          <h2 className="mb-1 font-display text-2xl text-white">Đi đường</h2>
          <p className="mb-3 text-sm text-text/60">
            Souls và sát thương lên tướng của riêng mỗi tướng ở phút 15 (đã tách khỏi đồng đội cùng đường). Kết quả đường: cặp hơn hoặc kém từ 2.000 souls ở phút 15
            là thắng hoặc thua, còn lại là hoà.
          </p>
          <LaneChart heroes={heroes} />
        </section>
        <section>
          <h2 className="mb-3 font-display text-2xl text-white">Chỉ số tướng</h2>
          <HeroTable heroes={heroes} />
          <p className="mt-2 text-xs text-text/45">Trung bình mỗi trận. Bấm tên cột để sắp xếp, bấm tướng để xem build.</p>
        </section>
      </div>

      <div id="panel-cap" role="tabpanel" aria-labelledby="tab-cap" hidden={tab !== "cap"}>
        <h2 className="mb-1 font-display text-2xl text-white">Đường so với cả trận</h2>
        <p className="mb-4 text-sm text-text/60">Cặp nào thắng đường có giữ được thắng cả trận không, cặp nào thua đường mà vẫn lật được.</p>
        {tab === "cap" && <MetaDuos duos={duos} heroes={heroes} />}
      </div>
    </div>
  );
}
