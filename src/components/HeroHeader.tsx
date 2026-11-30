import { img } from "@/lib/img";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Hero, Item } from "@/lib/types";
import { Hover } from "./Hover";
import { AbilityTooltipCard } from "./tooltips";

/** Phần đầu kiểu màn chọn tướng trong game: ảnh nền, tên nghệ thuật, thẻ, 4 kỹ năng */
export function HeroHeader({
  hero,
  abilities,
  children,
  link = false,
}: {
  hero: Hero;
  abilities: Item[];
  /** Nội dung thêm bên dưới tên (vd: tiêu đề build) */
  children?: ReactNode;
  /** Tên tướng là link về trang tướng */
  link?: boolean;
}) {
  const name = hero.nameImage ? (
    <img src={hero.nameImage} alt={hero.name} className="h-14 w-auto max-w-full object-contain object-left drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] sm:h-20" />
  ) : (
    <span className="font-display text-5xl text-white sm:text-6xl">{hero.name}</span>
  );

  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d1513]">
      {hero.background && (
        <img src={img(hero.background, 1920, 60)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f0e] via-[#0b0f0e]/70 to-[#0b0f0e]/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f0e] via-transparent to-transparent" />

      <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-end sm:p-8">
        {hero.card && (
          <img
            src={img(hero.card, 384)}
            alt={hero.name}
            className="w-32 shrink-0 self-start rounded-xl shadow-[0_16px_40px_-8px_rgba(0,0,0,0.9)] ring-1 ring-white/15 sm:w-44 sm:self-auto"
          />
        )}
        <div className="min-w-0 flex-1 space-y-4">
          <div>
            {link ? (
              <Link href={`/heroes/${hero.id}`} className="inline-block transition hover:brightness-125">
                {name}
              </Link>
            ) : (
              <h1>{name}</h1>
            )}
            {hero.role && <p className="mt-1 text-lg font-semibold text-[#9fe9cf]">{hero.role}</p>}
          </div>

          {hero.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {hero.tags.map((t, i) => (
                <span
                  key={t}
                  className={`inline-block bg-gradient-to-b from-[#3f8f73] to-[#2b6a55] px-3 py-1 text-sm font-bold uppercase tracking-wide text-white shadow-md ${
                    i % 2 ? "rotate-1" : "-rotate-1"
                  }`}
                >
                  {t}
                </span>
              ))}
              {hero.complexity != null && (
                <span className="inline-flex items-center gap-1 rounded bg-black/40 px-2.5 py-1 text-xs font-semibold text-white/80">
                  Độ khó
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={`h-2 w-2 rounded-full ${n <= hero.complexity! ? "bg-gold" : "bg-white/20"}`} />
                  ))}
                </span>
              )}
            </div>
          )}

          {children}

          {abilities.length > 0 && (
            <div className="grid grid-cols-4 gap-2 pt-1 sm:flex sm:flex-wrap sm:gap-3">
              {abilities.map((a, i) => (
                <Hover key={a.id} content={<AbilityTooltipCard ability={a} />}>
                  <span
                    tabIndex={0}
                    className="group flex cursor-help flex-col items-center gap-1.5"
                    aria-label={a.name}
                  >
                    <span className="relative grid h-14 w-14 place-items-center rounded-full sm:h-16 sm:w-16 bg-gradient-to-b from-[#3a8c74] to-[#1d4d41] shadow-[0_6px_18px_-4px_rgba(0,0,0,0.8)] ring-2 ring-[#7ff0c8]/25 transition group-hover:scale-105 group-hover:ring-[#7ff0c8]/80">
                      {a.image && <img src={img(a.image, 96)} alt="" className="h-10 w-10 object-contain" />}
                      <span className="absolute -bottom-1 grid h-5 w-5 place-items-center rounded-full bg-[#0b0f0e] text-[11px] font-bold text-[#7ff0c8] ring-1 ring-[#7ff0c8]/40">
                        {i + 1}
                      </span>
                    </span>
                    <span className="max-w-24 text-center text-[11px] font-semibold sm:text-xs leading-tight text-white/85">{a.name}</span>
                  </span>
                </Hover>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
