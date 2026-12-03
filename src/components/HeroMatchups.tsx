"use client";

import { useEffect, useState } from "react";
import { img } from "@/lib/img";
import type { MatchupRow, Matchups } from "@/lib/matchups";
import type { HeroTile } from "./HeroExplorer";
import { HeroDuoChart } from "./MetaDuos";

/** Bộ nhớ đệm theo tướng: tab Counter và Duo dùng chung một lần tải */
const cache = new Map<number, Promise<Matchups>>();
function loadMatchups(heroId: number) {
  let p = cache.get(heroId);
  if (!p) {
    p = fetch(`/api/heroes/${heroId}/matchups`).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<Matchups>;
    });
    p.catch(() => cache.delete(heroId));
    cache.set(heroId, p);
  }
  return p;
}

const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
const games = (v: number) => `${v.toLocaleString("vi-VN")} trận`;
const souls = (v: number) => `${v >= 0 ? "+" : "−"}${Math.round(Math.abs(v)).toLocaleString("vi-VN")}`;

type Tone = "blue" | "red" | "green";
const ACCENT: Record<Tone, string> = { blue: "#6ea0ff", red: "#ef5a4c", green: "#5fd07a" };

/** Màu tỉ lệ thắng: từ 52% xanh dương, 48–52% trắng xanh, dưới 48% đỏ */
const winColor = (v: number) => (v >= 0.52 ? { text: "#6ea0ff", bar: "#6ea0ff" } : v >= 0.48 ? { text: "#d6e4fb", bar: "#b9cdee" } : { text: "#ef7a6c", bar: "#ef5a4c" });

/** Pha màu a → b theo t (0-1) */
const mix = (a: [number, number, number], b: [number, number, number], t: number) =>
  `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * Math.min(1, Math.max(0, t)))).join(",")})`;
/** Souls: dương xanh lá đậm dần, âm đỏ đậm dần theo độ lớn */
const soulsColor = (v: number, max: number) =>
  v >= 0 ? mix([170, 230, 185], [28, 178, 76], Math.abs(v) / max) : mix([245, 175, 165], [222, 52, 40], Math.abs(v) / max);

type Column = { title: string; note: string; tone: Tone; rows: MatchupRow[]; metric: "win" | "lane" | "souls" };

function MatchupColumn({ col, heroes, onSelect }: { col: Column; heroes: Map<number, HeroTile>; onSelect: (id: number) => void }) {
  const maxSouls = Math.max(1, ...col.rows.map((r) => Math.abs(r.souls ?? 0)));
  return (
    <section className="paper flex min-w-0 flex-col overflow-hidden rounded-2xl">
      <div className="px-4 pb-3 pt-4">
        <h3 className="flex items-center gap-2.5 font-bold text-white">
          <span className="h-5 w-1 rounded-full" style={{ background: ACCENT[col.tone] }} aria-hidden />
          {col.title}
          {col.rows.length > 0 && <span className="ml-auto text-xs font-semibold text-text/40">{col.rows.length} tướng</span>}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-text/55">{col.note}</p>
      </div>
      {col.rows.length ? (
        // Hiện toàn bộ, cuộn trong khung
        <ol className="scroll-thin max-h-[620px] divide-y divide-white/5 overflow-y-auto overscroll-contain border-t border-white/5">
          {col.rows.map((r) => {
            const h = heroes.get(r.id);
            const v = col.metric === "lane" ? (r.lane ?? 0.5) : r.win;
            const s = r.souls ?? 0;
            const c = col.metric === "souls" ? { text: soulsColor(s, maxSouls), bar: soulsColor(s, maxSouls) } : winColor(v);
            // Tỉ lệ: 40–60% trải hết thanh. Souls: mốc 0 ở giữa, thanh chạy sang phải (dương) hoặc trái (âm)
            const fill = Math.min(1, Math.max(0.04, (v - 0.4) / 0.2));
            const half = Math.max(0.03, Math.abs(s) / maxSouls) * 50;
            const strong = col.metric !== "souls" && v >= 0.52;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => onSelect(r.id)}
                  title={`Xem ${h?.name ?? "tướng"}`}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/[0.06]"
                  style={strong ? { background: "rgba(110,160,255,0.08)" } : undefined}
                >
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10">
                    {h?.card && <img src={img(h.card, 96, 60)} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-bold leading-tight text-white">{h?.name ?? `#${r.id}`}</span>
                    {col.metric === "souls" ? (
                      <span className="relative mt-1.5 block h-1.5 w-full max-w-[140px] rounded-full bg-white/10">
                        <span className="absolute inset-y-[-2px] left-1/2 w-px bg-white/35" aria-hidden />
                        <span
                          className="absolute inset-y-0 rounded-full"
                          style={{ background: c.bar, width: `${half}%`, ...(s >= 0 ? { left: "50%" } : { right: "50%" }) }}
                        />
                      </span>
                    ) : (
                      <span className="mt-1.5 block h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-white/10">
                        <span className="block h-full rounded-full" style={{ background: c.bar, width: `${fill * 100}%` }} />
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-sm font-bold tabular-nums" style={{ color: c.text }}>
                      {col.metric === "win" ? `${pct(r.win)} thắng` : col.metric === "lane" ? `${pct(v)} thắng đường` : `${souls(s)} souls`}
                    </span>
                    <span className="block text-xs tabular-nums text-text/55">
                      {col.metric === "souls" ? `${pct(r.win)} thắng · ` : col.metric === "lane" ? `${souls(s)} souls · ` : ""}
                      {games(r.games)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="border-t border-white/5 px-4 py-6 text-sm text-text/50">Chưa đủ số trận.</p>
      )}
    </section>
  );
}

/** Tab Counter / Duo của trang tướng, kiểu u.gg: 3 cột xếp hạng tướng */
export function HeroMatchups({
  mode,
  heroId,
  heroName,
  heroes,
  onSelect,
}: {
  mode: "counter" | "duo";
  heroId: number;
  heroName: string;
  heroes: HeroTile[];
  onSelect: (id: number) => void;
}) {
  const [state, setState] = useState<{ id: number; data: Matchups | null; error: boolean } | null>(null);

  useEffect(() => {
    let alive = true;
    loadMatchups(heroId)
      .then((data) => alive && setState({ id: heroId, data, error: false }))
      .catch(() => alive && setState({ id: heroId, data: null, error: true }));
    return () => {
      alive = false;
    };
  }, [heroId]);

  const byId = new Map(heroes.map((h) => [h.id, h]));
  const current = state?.id === heroId ? state : null;
  const d = current?.data;

  const cols: Column[] = !d
    ? []
    : mode === "counter"
      ? [
          {
            title: `Khắc chế ${heroName}`,
            note: `Tỉ lệ thắng cả trận của tướng địch khi gặp ${heroName}, cao nhất trước. Từ 52% là khắc chế (xanh dương), dưới 48% là bị ${heroName} khắc chế (đỏ).`,
            tone: "blue",
            rows: d.counters,
            metric: "win",
          },
          {
            title: `Thắng đường ${heroName}`,
            note: `Tỉ lệ thắng đường của tướng địch khi chung đường với ${heroName} (phút 15, lệch dưới 2.000 souls coi là hoà, không tính hoà). Đường đi theo cặp nên tính cho cả cặp.`,
            tone: "blue",
            rows: d.laneWins ?? [],
            metric: "lane",
          },
          {
            title: `Đè đường ${heroName}`,
            note: `Chênh souls của tướng địch ở phút 15 khi chung đường với ${heroName}: lệch phải là hơn, lệch trái là thua. Đường đi theo cặp nên souls tính cho cả cặp.`,
            tone: "green",
            rows: d.laneCounters,
            metric: "souls",
          },
        ]
      : [
          {
            title: `Đồng đội hợp ${heroName}`,
            note: `Tỉ lệ thắng cả trận khi đi chung đường với ${heroName}, cao nhất trước. Từ 52% là hợp (xanh dương), dưới 48% là kém hợp (đỏ).`,
            tone: "blue",
            rows: d.bestDuos,
            metric: "win",
          },
          {
            title: "Cặp thắng đường",
            note: `Tỉ lệ thắng đường của cặp với ${heroName} (phút 15, lệch dưới 2.000 souls coi là hoà, không tính hoà), gộp mọi đối thủ.`,
            tone: "blue",
            rows: d.laneWinDuos ?? [],
            metric: "lane",
          },
          {
            title: "Souls cặp đi đường",
            note: `Chênh souls của cặp với ${heroName} ở phút 15, gộp mọi đối thủ: lệch phải là hơn, lệch trái là thua.`,
            tone: "green",
            rows: d.laneDuos,
            metric: "souls",
          },
        ];

  return (
    <div>
      {current?.error ? (
        <p className="paper rounded-2xl p-5 text-sm text-text/70">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>
      ) : !d ? (
        <div className="grid gap-4 lg:grid-cols-3" aria-busy="true" aria-label="Đang tải số liệu">
          {[0, 1, 2].map((i) => (
            <div key={i} className="paper h-[480px] animate-pulse rounded-2xl" />
          ))}
        </div>
      ) : (
        <>
        {mode === "duo" && d.chart?.length > 0 && <HeroDuoChart heroId={heroId} heroName={heroName} duos={d.chart} heroes={byId} />}
        <div className="grid gap-4 lg:grid-cols-3">
          {cols.map((c) => (
            <MatchupColumn key={c.title} col={c} heroes={byId} onSelect={onSelect} />
          ))}
        </div>
        </>
      )}
      <p className="mt-3 text-xs text-text/45">
        Số liệu deadlock-api tính từ bản cập nhật lớn gần nhất (tối đa 30 ngày), mọi rank, chỉ tính cặp có từ 500 trận. Bấm vào tướng để xem tướng đó.
      </p>
    </div>
  );
}
