import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuildCard } from "@/components/BuildCard";
import { getPublishedBuilds } from "@/lib/builds";
import { abilitiesForHero, getAllItems, getHero } from "@/lib/deadlock";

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

  const [items, builds] = await Promise.all([getAllItems(), getPublishedBuilds({ heroId })]);
  const abilities = abilitiesForHero(hero, items);

  return (
    <div className="space-y-10">
      <section className="flex flex-col gap-6 sm:flex-row">
        {hero.card && (
          <img src={hero.card} alt={hero.name} className="w-40 shrink-0 self-start rounded-lg border border-line" />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-4xl font-bold uppercase">{hero.name}</h1>
          {hero.role && <p className="mt-1 text-muted">{hero.role}</p>}

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {abilities.map((a, i) => (
              <div key={a.id} className="flex gap-3 rounded-lg border border-line bg-panel p-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-panel-2">
                  {a.image ? <img src={a.image} alt="" className="h-8 w-8 object-contain" /> : i + 1}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold">
                    <span className="text-muted">{i + 1}.</span> {a.name}
                  </div>
                  {a.description && <p className="mt-0.5 line-clamp-3 text-xs text-muted">{a.description}</p>}
                </div>
              </div>
            ))}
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
