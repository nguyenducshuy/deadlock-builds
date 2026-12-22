"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LANES } from "@/lib/lanes";
import { statsModeDesc } from "@/lib/statsMode";
import { compact } from "@/lib/usage";
import { useKeptState } from "./keptState";
import { useStatsMode } from "./StatsMode";
import type { LaneVs, VsStat } from "@/lib/laneVs";
import type { MetaHero } from "@/lib/meta";
import { Face } from "./MetaDuos";

type Side = "ta" | "dich";
const SIDE = {
  ta: { label: "Cặp của bạn", color: "var(--color-gold)" },
  dich: { label: "Cặp địch", color: "var(--color-q-bad)" },
} as const;

/** Dưới mức này số liệu phút 15 còn dao động nhiều */
const FEW = 30;

const fmt = (v: number, d = 0) => Math.abs(v).toLocaleString("vi-VN", { maximumFractionDigits: d });
const signed = (v: number, d = 0) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${fmt(v, d)}`;
const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
const k = compact;

/** Đọc / ghi lựa chọn trên URL (?ta=1,2&dich=3,4) để gửi link cho bạn */
const readIds = (v: string | null) =>
  (v ?? "")
    .split(",")
    .map(Number)
    .filter((x) => Number.isInteger(x) && x > 0)
    .slice(0, 2);

function Slots({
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
    // Bấm vào khung = chọn tướng cho bên này; bàn phím dùng nút tiêu đề
    <div
      onClick={onActivate}
      className={`flex-1 cursor-pointer rounded-xl border-2 p-3 transition ${active ? "bg-white/[0.05]" : "border-white/10 hover:border-white/25"}`}
      style={active ? { borderColor: c } : undefined}
    >
      <button type="button" aria-pressed={active} className="mb-2 block text-left text-xs font-black uppercase tracking-wider" style={{ color: c }}>
        {SIDE[side].label}
        {active && <span className="ml-1.5 font-semibold normal-case tracking-normal text-text/50">· đang chọn</span>}
      </button>
      <div className="flex gap-3">
        {[0, 1].map((i) => {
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
              className="group flex min-w-0 flex-1 items-center gap-2 rounded-lg text-left"
            >
              <Face h={h} size="h-11 w-11" ring={c} />
              <span className="min-w-0 truncate text-sm font-bold text-white group-hover:line-through">{h.name}</span>
            </button>
          ) : (
            <span key={i} className="flex min-w-0 flex-1 items-center gap-2 text-sm text-text/40">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-dashed border-white/20 text-lg">+</span>
              {i === 1 && ids.length === 1 ? "Mọi đồng đội" : "Trống"}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Dải Thắng / Hoà / Thua đường */
function ResultBar({ l }: { l: LaneVs }) {
  const parts = [
    { v: l.laneWin, c: "var(--color-lane-win)", t: "Thắng" },
    { v: l.laneDraw, c: "var(--color-lane-draw)", t: "Hoà" },
    { v: l.laneLoss, c: "var(--color-lane-loss)", t: "Thua" },
  ];
  return (
    <div>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-white/5">
        {parts.map((p) => (
          <span key={p.t} style={{ width: `${p.v * 100}%`, background: p.c }} />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] font-bold tabular-nums">
        {parts.map((p) => (
          <span key={p.t} style={{ color: p.c }}>
            {p.t} {pct(p.v)}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Một dòng chỉ số: chênh lệch với cặp địch (to), giá trị của cặp ta (nhỏ); lowerBetter = ít hơn là tốt (bị hạ) */
function Row({ label, s, d = 0, lowerBetter = false }: { label: string; s: VsStat; d?: number; lowerBetter?: boolean }) {
  const good = lowerBetter ? s.diff < 0 : s.diff > 0;
  const color = Math.abs(s.diff) < (d ? 0.05 : 0.5) ? "text-text/60" : good ? "text-win-hi" : "text-win-lo";
  return (
    <div className="flex items-baseline justify-between gap-2 py-1">
      <dt className="text-text/65">{label}</dt>
      <dd className="text-right tabular-nums">
        <span className={`font-bold ${color}`}>{signed(s.diff, d)}</span>
        <span className="ml-1.5 text-[11px] text-text/40">({fmt(s.value, d)})</span>
      </dd>
    </div>
  );
}

function LaneCard({ l, title, sub, color }: { l: LaneVs; title: string; sub?: string; color: string }) {
  return (
    <section className="paper overflow-hidden rounded-xl" style={{ borderTop: `3px solid ${color}` }}>
      <div className="flex items-baseline justify-between gap-2 px-3.5 pt-3">
        <h3 className="font-display text-xl" style={{ color }}>
          {title}
          {sub && <span className="ml-1.5 font-sans text-xs font-semibold text-text/45">{sub}</span>}
        </h3>
        <span className="text-xs text-text/55">{l.matches ? `${k(l.matches)} trận` : ""}</span>
      </div>
      {!l.matches ? (
        <p className="px-3.5 pb-4 pt-2 text-sm text-text/45">Chưa có trận nào hai cặp gặp nhau ở đường này.</p>
      ) : (
        <div className="space-y-3 px-3.5 pb-3.5 pt-2">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text/50">Souls phút 15</p>
              <p className={`font-display text-3xl tabular-nums ${l.souls >= 0 ? "text-lane-win" : "text-win-lo"}`}>{signed(l.souls)}</p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-wider text-text/50">Thắng cả trận</p>
              <p className={`font-display text-3xl tabular-nums ${l.win >= 0.5 ? "text-win-hi" : "text-win-lo"}`}>{pct(l.win)}</p>
            </div>
          </div>
          {l.sample > 0 && <ResultBar l={l} />}
          {l.sample > 0 && (
            <dl className="divide-y divide-white/5 text-[13px]">
              <Row label="Sát thương lên tướng" s={l.damage} />
              <Row label="Hạ gục" s={l.kills} d={1} />
              <Row label="Bị hạ" s={l.deaths} d={1} lowerBetter />
              <Row label="Last hit" s={l.creeps} d={1} />
              <Row label="Chặn lính" s={l.denies} d={1} />
            </dl>
          )}
          {l.sample < FEW && (
            <p className="rounded-md bg-[color-mix(in_srgb,var(--color-q-early)_12%,transparent)] px-2 py-1 text-[11px] text-text/70">
              Mới có {l.sample} trận tới phút 15 — số liệu còn dao động nhiều.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

/** Chọn cặp của bạn và cặp địch, xem đi đường ở cả 3 đường Green / Blue / Yellow */
export function DuoVsDuo({ heroes }: { heroes: MetaHero[] }) {
  const by = useMemo(() => new Map(heroes.map((h) => [h.id, h])), [heroes]);
  const sorted = useMemo(() => [...heroes].sort((a, b) => a.name.localeCompare(b.name)), [heroes]);
  const [sel, setSel] = useKeptState<Record<Side, number[]>>("tool-cap", { ta: [], dich: [] });
  const [active, setActive] = useKeptState<Side>("tool-cap-ben", "ta");
  const [data, setData] = useState<LaneVs[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const cacheRef = useRef(new Map<string, LaneVs[]>());
  // Chế độ trận chọn trên thanh đầu trang: gửi kèm khi tải, không ghi lên link (link chỉ giữ cặp tướng)
  const statsMode = useStatsMode();

  // Mở link có sẵn lựa chọn
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const ta = readIds(sp.get("ta")).filter((id) => by.has(id));
    const dich = readIds(sp.get("dich")).filter((id) => by.has(id) && !ta.includes(id));
    if (ta.length || dich.length) setSel({ ta, dich });
  }, [by, setSel]);

  const query = useMemo(() => {
    if (!sel.ta.length && !sel.dich.length) return "";
    const q = new URLSearchParams();
    if (sel.ta.length) q.set("ta", [...sel.ta].sort((a, b) => a - b).join(","));
    if (sel.dich.length) q.set("dich", [...sel.dich].sort((a, b) => a - b).join(","));
    return q.toString().replace(/%2C/g, ",");
  }, [sel]);

  // Ghi cặp tướng lên link (?ta=&dich=) khi cặp đổi; đường dẫn đã đúng thì thôi — viết lại đường dẫn lúc trang đang
  // làm mới vì đổi chế độ trận khiến Next.js bỏ lần làm mới đó (trang kẹt ở số liệu chế độ cũ)
  useEffect(() => {
    // Chỉ đổi ta / dich, giữ tham số khác trên link (vd ?doi= của Đội hình đấu đội hình cùng trang Tool)
    const sp = new URLSearchParams(window.location.search);
    sp.delete("ta");
    sp.delete("dich");
    for (const [k, v] of new URLSearchParams(query)) sp.set(k, v);
    const qs = sp.toString().replace(/%2C/g, ",");
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    if (url !== window.location.pathname + window.location.search + window.location.hash) window.history.replaceState(null, "", url);
  }, [query]);

  // Hỏi ngay khi mới chọn một bên (số liệu đã tính sẵn) hoặc đủ 4 tướng (hết chỗ chọn thêm); còn lại chờ chút xem có bấm tiếp không
  const wait = !sel.ta.length || !sel.dich.length || sel.ta.length + sel.dich.length === 4 ? 0 : 350;
  useEffect(() => {
    if (!query) {
      setData(null);
      setState("idle");
      return;
    }
    const key = `${query}&mode=${statsMode}`;
    const hit = cacheRef.current.get(key);
    if (hit) {
      setData(hit);
      setState("idle");
      return;
    }
    setState("loading");
    const ctl = new AbortController();
    const t = setTimeout(() => {
      fetch(`/api/lane-vs?${key}`, { signal: ctl.signal })
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
        .then((j: { lanes: LaneVs[] }) => {
          cacheRef.current.set(key, j.lanes);
          setData(j.lanes);
          setState("idle");
        })
        .catch((e) => {
          if (e.name !== "AbortError") setState("error");
        });
    }, wait);
    return () => {
      clearTimeout(t);
      ctl.abort();
    };
  }, [query, statsMode, wait]);

  const pick = (id: number) => {
    const other: Side = active === "ta" ? "dich" : "ta";
    if (sel[other].includes(id)) return;
    const cur = sel[active];
    if (cur.includes(id)) {
      setSel({ ...sel, [active]: cur.filter((x) => x !== id) });
      return;
    }
    if (cur.length >= 2) return;
    const next = { ...sel, [active]: [...cur, id] };
    setSel(next);
    // Đủ 2 tướng bên này thì chuyển sang chọn bên kia (nếu bên kia còn trống chỗ)
    if (next[active].length === 2 && next[other].length < 2) setActive(other);
  };

  const all = data?.find((l) => l.lane === 0);
  const full = sel[active].length >= 2;

  return (
    <section className="paper space-y-4 rounded-2xl p-4">
      <div>
        <h2 className="font-display text-2xl text-white">Cặp đấu cặp</h2>
        <p className="text-sm text-text/60">
          Chọn cặp của bạn và cặp địch để xem đi đường ở từng đường ({statsModeDesc(statsMode)}, đọc ở phút 15). Chỉ chọn 1 tướng một bên = gộp mọi đồng đội của tướng đó.
        </p>
      </div>

      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <Slots side="ta" ids={sel.ta} by={by} active={active === "ta"} onActivate={() => setActive("ta")} onRemove={(id) => setSel({ ...sel, ta: sel.ta.filter((x) => x !== id) })} />
        <button
          type="button"
          onClick={() => setSel({ ta: sel.dich, dich: sel.ta })}
          title="Đổi bên"
          aria-label="Đổi cặp của bạn và cặp địch"
          className="mx-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 font-display text-sm text-text/70 hover:bg-white/10 hover:text-white"
        >
          ⇄
        </button>
        <Slots side="dich" ids={sel.dich} by={by} active={active === "dich"} onActivate={() => setActive("dich")} onRemove={(id) => setSel({ ...sel, dich: sel.dich.filter((x) => x !== id) })} />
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
              title={theirs ? `${h.name} — đã ở bên kia` : full && !mine ? `${h.name} — bên này đã đủ 2 tướng` : h.name}
              aria-label={`Chọn ${h.name} cho ${SIDE[active].label.toLowerCase()}`}
              className={`shrink-0 rounded-full transition ${mine ? "scale-110" : theirs ? "cursor-not-allowed opacity-60" : locked ? "cursor-not-allowed opacity-20" : "opacity-85 hover:opacity-100"}`}
            >
              <Face h={h} size="h-9 w-9" ring={ring} />
            </button>
          );
        })}
      </div>

      {/* Kết quả */}
      {!query ? (
        <p className="rounded-lg border border-dashed border-white/15 px-4 py-6 text-center text-sm text-text/50">Chọn tướng cho hai bên để xem số liệu.</p>
      ) : state === "error" ? (
        <p className="rounded-lg border border-white/10 px-4 py-6 text-center text-sm text-win-lo">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>
      ) : (
        <div className={`space-y-3 transition-opacity ${state === "loading" ? "opacity-50" : ""}`} aria-busy={state === "loading"}>
          {all && (
            <p className="text-sm text-text/60">
              {all.matches ? (
                <>
                  Cả 3 đường: <b className="text-white">{all.matches.toLocaleString("vi-VN")}</b> trận · souls phút 15{" "}
                  <b className={all.souls >= 0 ? "text-lane-win" : "text-win-lo"}>{signed(all.souls)}</b> · thắng cả trận{" "}
                  <b className={all.win >= 0.5 ? "text-win-hi" : "text-win-lo"}>{pct(all.win)}</b>
                </>
              ) : (
                "Chưa có trận nào hai bên gặp nhau ở đường, từ mốc số liệu hiện tại."
              )}
            </p>
          )}
          {state === "loading" && !data && <p className="text-sm text-text/50">Đang tải…</p>}
          {data && (
            <div className="grid gap-3 md:grid-cols-3">
              {LANES.map((ln) => {
                const l = data.find((x) => x.lane === ln.id);
                return l ? <LaneCard key={ln.id} l={l} title={ln.name} sub={ln.alt} color={ln.color} /> : null;
              })}
            </div>
          )}
          {data && <p className="text-[11px] text-text/40">Số to: hơn / kém cặp địch ở phút 15 · số trong ngoặc: của cả cặp bạn. Thắng / thua đường: hơn / kém từ 2.000 souls.</p>}
        </div>
      )}
    </section>
  );
}
