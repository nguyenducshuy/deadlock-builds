"use client";

import { useEffect, useState } from "react";
import type { AbilityMax, AbilityMaxRow } from "@/lib/abilityMax";
import { img } from "@/lib/img";
import type { Item } from "@/lib/types";
import { useStatsMode } from "./StatsMode";

const cache = new Map<number, Promise<AbilityMax>>();
export function loadAbilityMax(heroId: number) {
  let p = cache.get(heroId);
  if (!p) {
    p = fetch(`/api/heroes/${heroId}/ability-max`).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));
    p.catch(() => cache.delete(heroId));
    cache.set(heroId, p);
  }
  return p;
}

const pct = (n: number, d = 0) => `${(n * 100).toLocaleString("vi-VN", { maximumFractionDigits: d })}%`;
/** Cùng ngưỡng màu với Counter / Duo: từ 52% xanh dương, dưới 48% đỏ */
const winColor = (w: number) => (w >= 0.52 ? "var(--color-win-hi)" : w < 0.48 ? "var(--color-win-lo)" : "var(--color-win-mid)");

const SHOW = 6;

function Orb({ a, slot }: { a: Item; slot: number }) {
  return (
    <span className="relative shrink-0" title={`${slot === 4 ? "Chiêu cuối" : `Kỹ năng ${slot}`}: ${a.name}`}>
      <span className="ability-orb grid h-8 w-8 place-items-center rounded-full ring-2 ring-[#0b0d0d]/60 sm:h-10 sm:w-10">
        {a.image && <img src={img(a.image, 64)} alt={a.name} className="h-[18px] w-[18px] object-contain sm:h-6 sm:w-6" loading="lazy" />}
      </span>
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/85 px-1 text-[10px] font-bold leading-[14px] text-white ring-1 ring-white/15">
        {slot}
      </span>
    </span>
  );
}

function Board({ title, rows, total: allTotal, abilities }: { title: string; rows: AbilityMaxRow[]; total?: number; abilities: Item[] }) {
  // Mẫu số: mọi trận có thứ tự rõ ràng, kể cả các thứ tự bị ẩn vì dưới 1.000 trận
  const total = allTotal || rows.reduce((s, r) => s + r.matches, 0);
  const all = rows.filter((r) => r.order.every((id) => abilities.some((a) => a.id === id)));
  // Có tới 24 thứ tự: hiện 6 dòng phổ biến nhất, còn lại bấm "Xem thêm"
  const [more, setMore] = useState(false);
  const list = more ? all : all.slice(0, SHOW);
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <div className="grid grid-cols-[minmax(0,1fr)_50px_76px] items-end gap-2 sm:grid-cols-[minmax(0,1fr)_60px_96px] border-b border-white/[0.07] px-3 py-2.5 sm:px-4">
        <h3 className="font-bold text-white">{title}</h3>
        <span className="text-right text-xs font-semibold text-text/55">Thắng</span>
        <span className="text-right text-xs font-semibold text-text/55">Tỉ lệ chọn</span>
      </div>
      {list.length ? (
        <ul className="divide-y divide-white/[0.05]">
          {list.map((r) => {
            const share = total ? r.matches / total : 0;
            const win = r.wins / r.matches;
            return (
              <li key={r.order.join("-")} className="grid grid-cols-[minmax(0,1fr)_50px_76px] items-center gap-2 px-3 py-2.5 sm:grid-cols-[minmax(0,1fr)_60px_96px] sm:px-4">
                <span className="flex min-w-0 items-center gap-1 sm:gap-1.5">
                  {r.order.map((id, k) => {
                    const i = abilities.findIndex((a) => a.id === id);
                    return (
                      <span key={id} className="flex items-center gap-1 sm:gap-1.5">
                        {k > 0 && <span className="hidden text-sm text-text/40 sm:inline">→</span>}
                        <Orb a={abilities[i]} slot={i + 1} />
                      </span>
                    );
                  })}
                </span>
                <span className="text-right text-sm font-semibold tabular-nums" style={{ color: winColor(win) }}>
                  {pct(win, 1)}
                </span>
                <span className="text-right leading-tight">
                  <span className="block text-[15px] font-bold tabular-nums text-white">{pct(share, 1)}</span>
                  {/* Thanh tỉ lệ chọn */}
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/10">
                    <span className="block h-full rounded-full bg-gold/85" style={{ width: `${Math.max(1.5, share * 100)}%` }} />
                  </span>
                  <span className="mt-0.5 block text-[11px] tabular-nums text-text/45">{r.matches.toLocaleString("vi-VN")} trận</span>
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="px-4 py-3 text-sm text-text/50">Chưa có thứ tự nào đủ 1.000 trận.</p>
      )}
      {all.length > SHOW && (
        <button
          type="button"
          onClick={() => setMore((v) => !v)}
          className="block w-full border-t border-white/[0.07] py-2 text-center text-xs font-semibold text-gold hover:bg-white/[0.04]"
        >
          {more ? "Thu gọn" : `Xem thêm ${all.length - SHOW} thứ tự ít gặp`}
        </button>
      )}
    </div>
  );
}

/** "Thứ tự nâng tối đa kỹ năng": tỉ lệ chọn và tỉ lệ thắng, đánh thường / đánh rank */
export function HeroAbilityMax({ heroId, abilities }: { heroId: number; abilities: Item[] }) {
  const [data, setData] = useState<{ id: number; v: AbilityMax } | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    setError(false);
    loadAbilityMax(heroId)
      .then((v) => alive && setData({ id: heroId, v }))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [heroId]);

  const d = data?.id === heroId ? data.v : null;
  // Chế độ trận trên thanh đầu trang: Tất cả = cả hai bảng, Thường / Rank = một bảng
  const statsMode = useStatsMode();
  const boards = statsMode === "all" ? (["unranked", "ranked"] as const) : ([statsMode] as const);
  return (
    <div className="mb-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="font-display text-lg uppercase tracking-wide text-gold">Thứ tự nâng tối đa kỹ năng</h3>
        <span className="text-[11px] text-text/45">Ẩn thứ tự dưới 1.000 trận · tỉ lệ chọn tính trên mọi trận</span>
      </div>
      {error ? (
        <p className="text-sm text-text/60">Không tải được số liệu. Hãy thử lại sau.</p>
      ) : !d ? (
        <div className={`grid gap-3 ${boards.length > 1 ? "md:grid-cols-2" : ""}`} aria-busy>
          {boards.map((i) => (
            <div key={i} className="h-[230px] animate-pulse rounded-xl bg-white/[0.03]" />
          ))}
        </div>
      ) : (
        <div className={`grid gap-3 ${boards.length > 1 ? "md:grid-cols-2" : ""}`}>
          {boards.map((b) => (
            <Board key={b} title={b === "ranked" ? "Đánh rank" : "Đánh thường"} rows={d[b]} total={d.totals?.[b]} abilities={abilities} />
          ))}
        </div>
      )}
    </div>
  );
}
