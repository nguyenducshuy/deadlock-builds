"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

const pct = (v: number) =>
  `${(v * 100).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
const games = (v: number) => `${v.toLocaleString("vi-VN")} trận`;
const souls = (v: number) =>
  `${v >= 0 ? "+" : "−"}${Math.round(Math.abs(v)).toLocaleString("vi-VN")}`;

type Tone = "blue" | "red" | "green";
const ACCENT: Record<Tone, string> = {
  blue: "#6ea0ff",
  red: "#ef5a4c",
  green: "#5fd07a",
};

/** Màu tỉ lệ thắng: từ 52% xanh dương, 48–52% trắng xanh, dưới 48% đỏ */
const winColor = (v: number) =>
  v >= 0.52
    ? { text: "#6ea0ff", bar: "#6ea0ff" }
    : v >= 0.48
      ? { text: "#d6e4fb", bar: "#b9cdee" }
      : { text: "#ef7a6c", bar: "#ef5a4c" };

/** Pha màu a → b theo t (0-1) */
const mix = (
  a: [number, number, number],
  b: [number, number, number],
  t: number,
) =>
  `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * Math.min(1, Math.max(0, t)))).join(",")})`;
/** Souls: dương xanh lá đậm dần, âm đỏ đậm dần theo độ lớn */
const soulsColor = (v: number, max: number) =>
  v >= 0
    ? mix([170, 230, 185], [28, 178, 76], Math.abs(v) / max)
    : mix([245, 175, 165], [222, 52, 40], Math.abs(v) / max);

type Column = {
  title: string;
  short: string;
  note: string;
  tone: Tone;
  rows: MatchupRow[];
  metric: "win" | "lane" | "dmg";
};

/** Thanh có mốc 0 ở giữa: dương chạy sang phải, âm sang trái */
function CenterBar({ v, max }: { v: number; max: number }) {
  const half = Math.max(0.03, Math.abs(v) / max) * 50;
  return (
    <span className="relative mt-1.5 block h-1.5 w-full max-w-[140px] rounded-full bg-white/10">
      <span
        className="absolute inset-y-[-2px] left-1/2 w-px bg-white/35"
        aria-hidden
      />
      <span
        className="absolute inset-y-0 rounded-full"
        style={{
          background: soulsColor(v, max),
          width: `${half}%`,
          ...(v >= 0 ? { left: "50%" } : { right: "50%" }),
        }}
      />
    </span>
  );
}

function MatchupColumn({
  col,
  heroes,
  onSelect,
  hidden,
}: {
  col: Column;
  heroes: Map<number, HeroTile>;
  onSelect: (id: number) => void;
  hidden?: boolean;
}) {
  const maxSouls = Math.max(1, ...col.rows.map((r) => Math.abs(r.souls ?? 0)));
  const maxDmg = Math.max(1, ...col.rows.map((r) => Math.abs(r.dmg ?? 0)));
  return (
    <section
      className={`paper min-w-0 flex-col overflow-hidden rounded-2xl ${hidden ? "hidden lg:flex" : "flex"}`}
    >
      <div className="px-4 pb-3 pt-4">
        <h3 className="flex items-center gap-2.5 font-bold text-white">
          <span
            className="h-5 w-1 rounded-full"
            style={{ background: ACCENT[col.tone] }}
            aria-hidden
          />
          {col.title}
          {col.rows.length > 0 && (
            <span className="ml-auto text-xs font-semibold text-text/40">
              {col.rows.length} tướng
            </span>
          )}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-text/55">{col.note}</p>
      </div>
      {col.rows.length ? (
        // Hiện toàn bộ, cuộn trong khung
        // Điện thoại / tablet: không cuộn trong khung (vuốt trang tự nhiên); PC: cuộn trong khung
        <ol className="scroll-thin divide-y divide-white/5 border-t border-white/5 lg:max-h-[620px] lg:overflow-y-auto lg:overscroll-contain">
          {col.rows.map((r) => {
            const h = heroes.get(r.id);
            const s = r.souls ?? 0;
            const dm = r.dmg ?? 0;
            const v = col.metric === "lane" ? (r.lane ?? 0.5) : r.win;
            // Màu chữ: tỉ lệ theo ngưỡng 52% / 48%; sát thương xanh lá / đỏ đậm dần
            const text =
              col.metric === "dmg" ? soulsColor(dm, maxDmg) : winColor(v).text;
            const fill = Math.min(1, Math.max(0.04, (v - 0.4) / 0.2));
            const strong = col.metric !== "dmg" && v >= 0.52;
            return (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => onSelect(r.id)}
                  title={`Xem ${h?.name ?? "tướng"}`}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-white/[0.06]"
                  style={
                    strong
                      ? { background: "rgba(110,160,255,0.08)" }
                      : undefined
                  }
                >
                  <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-white/5 ring-1 ring-white/10">
                    {h?.card && (
                      <img
                        src={img(h.card, 96, 60)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block break-words font-bold leading-tight text-white">
                      {h?.name ?? `#${r.id}`}
                    </span>
                    {col.metric === "win" ? (
                      <span className="mt-1.5 block h-1.5 w-full max-w-[140px] overflow-hidden rounded-full bg-white/10">
                        <span
                          className="block h-full rounded-full"
                          style={{
                            background: winColor(v).bar,
                            width: `${fill * 100}%`,
                          }}
                        />
                      </span>
                    ) : (
                      // Đi đường: thanh là chênh souls; sát thương: thanh là chênh sát thương (mốc 0 ở giữa)
                      <CenterBar
                        v={col.metric === "lane" ? s : dm}
                        max={col.metric === "lane" ? maxSouls : maxDmg}
                      />
                    )}
                  </span>
                  <span className="shrink-0 text-right">
                    <span
                      className="block text-sm font-bold tabular-nums"
                      style={{ color: text }}
                    >
                      {col.metric === "win"
                        ? `${pct(r.win)} thắng`
                        : col.metric === "lane"
                          ? `${pct(v)} thắng đường`
                          : `${souls(dm)} ST`}
                    </span>
                    <span className="block text-xs tabular-nums text-text/55">
                      {col.metric === "lane" ? (
                        <b
                          className="font-semibold"
                          style={{ color: soulsColor(s, maxSouls) }}
                        >
                          {souls(s)} souls ·{" "}
                        </b>
                      ) : col.metric === "dmg" ? (
                        `${pct(r.win)} thắng · `
                      ) : (
                        ""
                      )}
                      {games(r.games)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      ) : (
        <p className="border-t border-white/5 px-4 py-6 text-sm text-text/50">
          Chưa đủ số trận.
        </p>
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
  const [state, setState] = useState<{
    id: number;
    data: Matchups | null;
    error: boolean;
  } | null>(null);
  // Điện thoại / tablet: xem từng bảng bằng tab con
  const [sub, setSub] = useState(0);
  const tables = useRef<HTMLDivElement>(null);
  const jump = useRef<number | null>(null);
  const pickSub = (i: number) => {
    // Đang cuộn giữa bảng dài: về đầu bảng mới (ngay dưới thanh tab con)
    const el = tables.current;
    if (el && el.getBoundingClientRect().top < 160) jump.current = el.getBoundingClientRect().top + window.scrollY - 160;
    setSub(i);
  };
  useLayoutEffect(() => {
    if (jump.current == null) return;
    window.scrollTo({ top: jump.current });
    jump.current = null;
  }, [sub]);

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
            short: "Khắc chế",
            note: `Tỉ lệ thắng cả trận của tướng địch khi gặp ${heroName}, cao nhất trước. Từ 52% là khắc chế (xanh dương), dưới 48% là bị ${heroName} khắc chế (đỏ).`,
            tone: "blue",
            rows: d.counters,
            metric: "win",
          },
          {
            title: `Đi đường với ${heroName}`,
            short: "Đi đường",
            note: `Tỉ lệ thắng đường của tướng địch khi chung đường với ${heroName} (phút 15, lệch dưới 2.000 souls coi là hoà). Thanh và số xanh / đỏ là chênh souls: lệch phải là địch hơn souls. Đường đi theo cặp nên tính cho cả cặp.`,
            tone: "green",
            rows: d.laneWins ?? [],
            metric: "lane",
          },
          {
            title: "Sát thương đi đường",
            short: "Sát thương",
            note: `Chênh sát thương lên tướng của tướng địch ở phút 15 khi chung đường với ${heroName}: lệch phải là địch gây nhiều hơn. Cho biết ai ép máu ${heroName} trên đường.`,
            tone: "red",
            rows: d.laneDamage ?? [],
            metric: "dmg",
          },
        ]
      : [
          {
            title: `Đồng đội hợp ${heroName}`,
            short: "Đồng đội",
            note: `Tỉ lệ thắng cả trận khi đi chung đường với ${heroName}, cao nhất trước. Từ 52% là hợp (xanh dương), dưới 48% là kém hợp (đỏ).`,
            tone: "blue",
            rows: d.bestDuos,
            metric: "win",
          },
          {
            title: "Cặp đi đường",
            short: "Cặp đi đường",
            note: `Tỉ lệ thắng đường của cặp với ${heroName} (phút 15, lệch dưới 2.000 souls coi là hoà), gộp mọi đối thủ. Thanh và số xanh / đỏ là chênh souls của cặp.`,
            tone: "green",
            rows: d.laneWinDuos ?? [],
            metric: "lane",
          },
          {
            title: "Sát thương của cặp",
            short: "Sát thương",
            note: `Chênh sát thương lên tướng địch của cặp với ${heroName} ở phút 15, gộp mọi đối thủ: lệch phải là cặp gây nhiều hơn.`,
            tone: "red",
            rows: d.damageDuos ?? [],
            metric: "dmg",
          },
        ];

  return (
    <div>
      {current?.error ? (
        <p className="paper rounded-2xl p-5 text-sm text-text/70">
          Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.
        </p>
      ) : !d ? (
        <div
          className="grid gap-4 lg:grid-cols-3"
          aria-busy="true"
          aria-label="Đang tải số liệu"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="paper h-[480px] animate-pulse rounded-2xl"
            />
          ))}
        </div>
      ) : (
        <>
          {mode === "duo" && d.chart?.length > 0 && (
            <HeroDuoChart
              heroId={heroId}
              heroName={heroName}
              duos={d.chart}
              heroes={byId}
            />
          )}
          <div
            role="tablist"
            aria-label="Chọn bảng"
            className="sticky top-[104px] z-10 mb-3 grid grid-cols-3 sm:top-[112px] gap-1 rounded-xl bg-[#101312]/95 p-1 ring-1 ring-white/10 backdrop-blur lg:hidden"
          >
            {cols.map((c, i) => (
              <button
                key={c.title}
                type="button"
                role="tab"
                aria-selected={sub === i}
                onClick={() => pickSub(i)}
                className={`rounded-lg px-2 py-2 text-[13px] font-bold transition ${sub === i ? "bg-white/10 text-white" : "text-text/55"}`}
                style={
                  sub === i
                    ? { boxShadow: `inset 0 -2px 0 ${ACCENT[c.tone]}` }
                    : undefined
                }
              >
                {c.short}
              </button>
            ))}
          </div>
          <div ref={tables} className="grid gap-4 [overflow-anchor:none] lg:grid-cols-3">
            {cols.map((c, i) => (
              <MatchupColumn
                key={c.title}
                col={c}
                heroes={byId}
                onSelect={onSelect}
                hidden={i !== sub}
              />
            ))}
          </div>
        </>
      )}
      <p className="mt-3 text-xs text-text/45">
        Số liệu deadlock-api tính từ bản cập nhật lớn gần nhất (tối đa 30 ngày),
        mọi rank, chỉ tính cặp có từ 500 trận. Bấm vào tướng để xem tướng đó.
      </p>
    </div>
  );
}
