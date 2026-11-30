import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuildCard } from "@/components/BuildCard";
import { Hover } from "@/components/Hover";
import { AbilityTooltipCard } from "@/components/tooltips";
import { getPublishedBuilds } from "@/lib/builds";
import { getHero, getHeroAbilities } from "@/lib/deadlock";

export const revalidate = 300;

// Render theo yêu cầu rồi cache (ISR)
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hero = await getHero(Number((await params).id));
  return { title: hero ? `Build ${hero.name}` : "Tướng" };
}

export default async function HeroPage({ params }: Props) {
  const heroId = Number((await params).id);
  const hero = await getHero(heroId);
  if (!hero) notFound();

  const [abilities, builds] = await Promise.all([getHeroAbilities(hero), getPublishedBuilds({ heroId })]);

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-[#2f5d52]/60 bg-gradient-to-br from-[#16302a] via-[#0f1b18] to-[#0b0f0e]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_10%,rgba(127,240,200,0.12),transparent_70%)]" />
        <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:p-7">
          {hero.card && (
            <img
              src={hero.card}
              alt={hero.name}
              className="w-36 shrink-0 self-start rounded-xl shadow-[0_10px_40px_-5px_rgba(0,0,0,0.8)] ring-1 ring-white/10 sm:w-44"
            />
          )}
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-5xl leading-none text-white drop-shadow sm:text-6xl">{hero.name}</h1>
            {hero.role && <p className="mt-2 text-base text-[#9fe9cf]">{hero.role}</p>}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {abilities.map((a, i) => (
                <Hover key={a.id} content={<AbilityTooltipCard ability={a} />} className="block">
                  <div
                    tabIndex={0}
                    className="group flex cursor-help items-center gap-3 rounded-xl bg-black/30 p-3 ring-1 ring-inset ring-white/5 transition hover:bg-black/45 hover:ring-[#7ff0c8]/40"
                  >
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#2f7a66] to-[#1d4d41] shadow-lg ring-2 ring-[#7ff0c8]/30 transition group-hover:ring-[#7ff0c8]/70">
                      {a.image ? <img src={a.image} alt="" className="h-9 w-9 object-contain" /> : i + 1}
                      <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#0b0f0e] text-[11px] font-bold text-[#7ff0c8] ring-1 ring-[#7ff0c8]/40">
                        {i + 1}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-white">{a.name}</div>
                      {a.description && <p className="mt-0.5 line-clamp-2 text-xs text-white/55">{a.description}</p>}
                    </div>
                  </div>
                </Hover>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display mb-4 text-xl font-bold uppercase">Build ({builds.length})</h2>
        {builds.length === 0 ? (
          <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">Chưa có build nào cho tướng này.</p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {builds.map((b) => (
              <BuildCard key={b.id} build={b} hero={hero} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
