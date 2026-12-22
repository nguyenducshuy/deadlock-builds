"use client";

import { useEffect, useState } from "react";
import type { HeroPatch } from "@/lib/patches";
import { HoverLink } from "./HoverLink";
import { EntityGroups } from "./patches/PatchView";
import { KIND, ago, viDate } from "./patches/style";

/** Bộ nhớ đệm theo đường dẫn: đổi tab qua lại không tải lại */
const cache = new Map<string, Promise<HeroPatch[]>>();
function loadPatches(url: string) {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<HeroPatch[]>;
    });
    p.catch(() => cache.delete(url));
    cache.set(url, p);
  }
  return p;
}

const STEP = 5;

/** Tab "Cập nhật" của trang tướng (và trang trang bị): thay đổi qua từng phiên bản, mới nhất trước */
export function HeroPatches({ heroId, heroName, url: src }: { heroId: number; heroName: string; url?: string }) {
  const url = src ?? `/api/heroes/${heroId}/patches`;
  const [data, setData] = useState<{ id: string; list: HeroPatch[] } | null>(null);
  const [error, setError] = useState(false);
  const [show, setShow] = useState(STEP);
  const [en, setEn] = useState(false);

  useEffect(() => {
    let alive = true;
    setError(false);
    setShow(STEP);
    loadPatches(url)
      .then((list) => alive && setData({ id: url, list }))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, [url]);

  if (error) return <p className="paper rounded-2xl p-5 text-sm text-text/70">Chưa tải được lịch sử cập nhật. Hãy thử lại sau.</p>;
  if (!data || data.id !== url)
    return (
      <div className="space-y-3" aria-busy>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/[0.03]" />
        ))}
      </div>
    );
  const list = data.list;
  if (!list.length) return <p className="paper rounded-2xl p-5 text-sm text-text/70">{heroName} chưa có thay đổi nào trong các bản cập nhật gần đây.</p>;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text/60">
          {heroName} có thay đổi trong <b className="text-text/90">{list.length}</b> bản cập nhật gần đây · mới nhất trước
        </p>
        <button type="button" onClick={() => setEn((v) => !v)} className="rounded-md px-2.5 py-1 text-xs font-semibold text-text/60 ring-1 ring-white/10 hover:text-white">
          {en ? "Xem tiếng Việt" : "Xem bản gốc (EN)"}
        </button>
      </div>

      {/* Dòng thời gian: mỗi phiên bản một thẻ, chấm màu theo kết luận tăng / giảm */}
      <ol className="relative space-y-4 border-l border-white/10 pl-5 sm:pl-7">
        {list.slice(0, show).map((p) => {
          const k = KIND[p.entity.verdict];
          return (
            <li key={p.slug} className="relative">
              <span
                className="absolute -left-[27px] top-4 h-3 w-3 rounded-full ring-4 ring-[#0b0d0d] sm:-left-[35px]"
                style={{ background: k.color }}
                aria-hidden
              />
              <article className="rounded-xl border border-white/[0.07] bg-black/20 p-3 sm:p-4">
                <header className="mb-3 flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-text/50">
                      {viDate(p.date)} · <span suppressHydrationWarning>{ago(p.date)}</span>
                      {p.kind === "big" && <span className="ml-2 rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold text-on-gold">Bản lớn</span>}
                    </p>
                    <HoverLink href={`/patches/${p.slug}`} className="mt-0.5 block font-display text-lg leading-tight text-white hover:text-gold">
                      {p.title}
                    </HoverLink>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-xs">
                    <span
                      className="rounded-md px-2 py-1 font-bold ring-1 ring-inset"
                      style={{ color: k.color, background: `color-mix(in srgb, ${k.color} 8%, transparent)`, ["--tw-ring-color" as string]: `color-mix(in srgb, ${k.color} 25%, transparent)` }}
                    >
                      {k.sym} {k.short}
                    </span>
                    {p.entity.buffs > 0 && <span className="font-bold text-patch-buff">▲ {p.entity.buffs}</span>}
                    {p.entity.nerfs > 0 && <span className="font-bold text-patch-nerf">▼ {p.entity.nerfs}</span>}
                  </div>
                </header>
                <EntityGroups e={p.entity} en={en} />
                <HoverLink href={`/patches/${p.slug}`} className="mt-3 inline-block text-xs font-semibold text-gold hover:underline">
                  Xem toàn bộ bản cập nhật →
                </HoverLink>
              </article>
            </li>
          );
        })}
      </ol>

      {show < list.length && (
        <button type="button" onClick={() => setShow((n) => n + STEP)} className="btn block w-full text-center">
          Xem thêm bản cũ hơn ({list.length - show})
        </button>
      )}
    </div>
  );
}
