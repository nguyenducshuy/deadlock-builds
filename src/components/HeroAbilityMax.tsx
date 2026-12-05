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

function Board({ title, rows, abilities }: { title: string; rows: AbilityMaxRow[]; abilities: Item[] }) {
  const total = rows.reduce((s, r) => s + r.matches, 0);
  const list = rows
    .map((r) => ({ r, i: abilities.findIndex((a) => a.id === r.id) }))
    .filter((x) => x.i >= 0);
  return (
    <div className="rounded-xl bg-black/25 p-3 ring-1 ring-white/[0.07] sm:p-4">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h3 className="font-bold text-white">{title}</h3>
        <span className="text-xs text-text/45">{total.toLocaleString("vi-VN")} trận</span>
      </div>
      {list.length ? (
        <ul className="space-y-1.5">
          {list.map(({ r, i }) => {
            const a = abilities[i];
            const share = total ? r.matches / total : 0;
            const win = r.wins / r.matches;
            return (
              <li key={r.id} className="grid grid-cols-[40px_minmax(0,1fr)_minmax(56px,90px)_40px_64px] items-center gap-2.5">
                <span className="ability-orb grid h-10 w-10 place-items-center rounded-full ring-2 ring-[#0b0d0d]/60">
                  {a.image && <img src={img(a.image, 64)} alt="" className="h-6 w-6 object-contain" loading="lazy" />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-white">{a.name}</span>
                  <span className="block text-xs text-text/50">{i === 3 ? "Chiêu cuối" : `Kỹ năng ${i + 1}`}</span>
                </span>
                <span className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <span className="block h-full rounded-full bg-gold/85" style={{ width: `${Math.max(2, share * 100)}%` }} />
                </span>
                <span className="text-right text-sm font-bold tabular-nums text-white/85">{pct(share)}</span>
                <span className="text-right text-sm font-bold tabular-nums" style={{ color: winColor(win) }}>
                  {pct(win, 1)}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="text-sm text-text/50">Chưa đủ số trận.</p>
      )}
    </div>
  );
}

/** "Kỹ năng nâng tối đa đầu tiên": tỉ lệ chọn và tỉ lệ thắng, đánh thường / đánh rank */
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
      <h3 className="mb-1 font-display text-lg uppercase tracking-wide text-gold">Kỹ năng nâng tối đa đầu tiên</h3>
      <p className="mb-3 text-xs text-text/50">Kỹ năng được nâng đủ cấp trước tiên: tỉ lệ người chơi chọn (thanh vàng) và tỉ lệ thắng trận (từ 52% xanh dương, dưới 48% đỏ).</p>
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
