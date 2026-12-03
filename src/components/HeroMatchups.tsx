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

const pct = (v: number) => `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
const games = (v: number) => `${v.toLocaleString("vi-VN")} trận`;
const souls = (v: number) => `${v >= 0 ? "+" : "−"}${Math.round(Math.abs(v)).toLocaleString("vi-VN")}`;

type Tone = "blue" | "red" | "green";
const TONE: Record<Tone, { text: string; bar: string; row: string; accent: string }> = {
  blue: { text: "text-[#6ea0ff]", bar: "bg-[#6ea0ff]", row: "bg-[#6ea0ff]/[0.09]", accent: "bg-[#6ea0ff]" },
  red: { text: "text-[#ff6b6b]", bar: "bg-[#ff6b6b]", row: "bg-[#ff6b6b]/[0.09]", accent: "bg-[#ff6b6b]" },
  green: { text: "text-[#3ddc97]", bar: "bg-[#3ddc97]", row: "bg-[#3ddc97]/[0.09]", accent: "bg-[#3ddc97]" },
};

type Column = { title: string; note: string; tone: Tone; rows: MatchupRow[]; metric: "win" | "souls" };

function MatchupColumn({ col, heroes, onSelect }: { col: Column; heroes: Map<number, HeroTile>; onSelect: (id: number) => void }) {
  const t = TONE[col.tone];
  const maxSouls = Math.max(1, ...col.rows.map((r) => Math.abs(r.souls ?? 0)));
  return (
    <section className="paper min-w-0 overflow-hidden rounded-2xl">
      <div className="px-4 pb-3 pt-4">
        <h3 className="flex items-center gap-2.5 font-bold text-white">
          <span className={`h-5 w-1 rounded-full ${t.accent}`} aria-hidden />
          {col.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-text/55">{col.note}</p>
      </div>
      {col.rows.length ? (
        <ol className="divide-y divide-white/5 border-t border-white/5">
          {col.rows.map((r, i) => {
            const h = heroes.get(r.id);
            // Thanh: tỉ lệ thắng 40–60% trải hết chiều dài; souls so với dòng lớn nhất trong cột
            const fill =
              col.metric === "win" ? Math.min(1, Math.max(0.04, (r.win - 0.4) / 0.2)) : Math.max(0.04, Math.abs(r.souls ?? 0) / maxSouls);
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => onSelect(r.id)}
                  title={`Xem ${h?.name ?? "tướng"}`}
                  className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/[0.06] ${i < 3 ? t.row : ""}`}
                >
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10">
                    {h?.card && <img src={img(h.card, 96, 60)} alt="" loading="lazy" className="h-full w-full object-cover object-top" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-bold leading-tight text-white">{h?.name ?? `#${r.id}`}</span>
                    <span className="mt-1.5 block h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-white/10">
                      <span className={`block h-full rounded-full ${t.bar}`} style={{ width: `${fill * 100}%` }} />
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className={`block text-sm font-bold tabular-nums ${t.text}`}>
                      {col.metric === "win" ? `${pct(r.win)} thắng` : `${souls(r.souls ?? 0)} souls`}
                    </span>
                    <span className="block text-xs tabular-nums text-text/55">
                      {col.metric === "souls" ? `${pct(r.win)} thắng · ` : ""}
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
            note: `Tướng địch thắng ${heroName} nhiều nhất, tính cả trận. Xếp theo tỉ lệ thắng của tướng đó khi gặp ${heroName}.`,
            tone: "blue",
            rows: d.counters,
            metric: "win",
          },
          {
            title: `Nên tránh khi gặp ${heroName}`,
            note: `Tướng thua ${heroName} nhiều nhất. Xếp theo tỉ lệ thắng thấp nhất khi gặp ${heroName}.`,
            tone: "red",
            rows: d.victims,
            metric: "win",
          },
          {
            title: `Đè đường ${heroName}`,
            note: `Tướng địch hơn souls nhiều nhất ở phút 15 khi chung đường với ${heroName}. Đường đi theo cặp nên souls tính cho cả cặp.`,
            tone: "green",
            rows: d.laneCounters,
            metric: "souls",
          },
        ]
      : [
          {
            title: `Đồng đội hợp ${heroName}`,
            note: `Đồng đội cùng đường có tỉ lệ thắng cao nhất khi đi chung với ${heroName}.`,
            tone: "blue",
            rows: d.bestDuos,
            metric: "win",
          },
          {
            title: "Cặp kém hợp",
            note: `Đồng đội cùng đường có tỉ lệ thắng thấp nhất khi đi chung với ${heroName}.`,
            tone: "red",
            rows: d.worstDuos,
            metric: "win",
          },
          {
            title: "Cặp đi đường mạnh nhất",
            note: `Cặp với ${heroName} dẫn souls nhiều nhất ở phút 15, gộp mọi đối thủ.`,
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
