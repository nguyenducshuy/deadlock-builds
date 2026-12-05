"use client";

import { useEffect, useState } from "react";
import type { AbilityMax, AbilityMaxRow } from "@/lib/abilityMax";
import { img } from "@/lib/img";
import type { Item } from "@/lib/types";

const cache = new Map<number, Promise<AbilityMax>>();
function load(heroId: number) {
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
const winColor = (w: number) => (w >= 0.52 ? "#6ea0ff" : w < 0.48 ? "#ef7a6c" : "#d6e4fb");

function Orb({ a, slot }: { a: Item; slot: number }) {
  return (
    <span className="relative shrink-0" title={`Kỹ năng ${slot}: ${a.name}`}>
      <span className="ability-orb grid h-9 w-9 place-items-center rounded-full ring-2 ring-[#0b0d0d]/60 sm:h-10 sm:w-10">
        {a.image && <img src={img(a.image, 64)} alt={a.name} className="h-5 w-5 object-contain sm:h-6 sm:w-6" loading="lazy" />}
      </span>
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-black/85 px-1 text-[10px] font-bold leading-[14px] text-white ring-1 ring-white/15">
        {slot}
      </span>
    </span>
  );
}

function Board({ title, rows, abilities }: { title: string; rows: AbilityMaxRow[]; abilities: Item[] }) {
  const total = rows.reduce((s, r) => s + r.matches, 0);
  const list = rows.filter((r) => r.order.every((id) => abilities.some((a) => a.id === id)));
  return (
    <div className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/[0.07]">
      <div className="grid grid-cols-[minmax(0,1fr)_64px_84px] items-end gap-2 border-b border-white/[0.07] px-3 py-2.5 sm:px-4">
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
              <li key={r.order.join("-")} className="grid grid-cols-[minmax(0,1fr)_64px_84px] items-center gap-2 px-3 py-2.5 sm:px-4">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  {r.order.map((id, k) => {
                    const i = abilities.findIndex((a) => a.id === id);
                    return (
                      <span key={id} className="flex items-center gap-1.5 sm:gap-2">
                        {k > 0 && <span className="text-sm text-text/40">→</span>}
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
                  <span className="block text-[11px] tabular-nums text-text/45">{r.matches.toLocaleString("vi-VN")} trận</span>
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="px-4 py-3 text-sm text-text/50">Chưa đủ số trận.</p>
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
    load(heroId)
      .then((v) => alive && setData({ id: heroId, v }))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [heroId]);

  const d = data?.id === heroId ? data.v : null;
  return (
    <div className="mb-5">
      <h3 className="mb-1 font-display text-lg uppercase tracking-wide text-gold">Thứ tự nâng tối đa kỹ năng</h3>
      <p className="mb-3 text-xs text-text/50">Thứ tự nâng đủ cấp 3 kỹ năng thường (số là ô kỹ năng 1–3, không tính chiêu cuối). Tỉ lệ thắng từ 52% xanh dương, dưới 48% đỏ.</p>
      {error ? (
        <p className="text-sm text-text/60">Không tải được số liệu. Hãy thử lại sau.</p>
      ) : !d ? (
        <div className="grid gap-3 md:grid-cols-2" aria-busy>
          {[0, 1].map((i) => (
            <div key={i} className="h-[230px] animate-pulse rounded-xl bg-white/[0.03]" />
          ))}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          <Board title="Đánh thường" rows={d.unranked} abilities={abilities} />
          <Board title="Đánh rank" rows={d.ranked} abilities={abilities} />
        </div>
      )}
    </div>
  );
}
