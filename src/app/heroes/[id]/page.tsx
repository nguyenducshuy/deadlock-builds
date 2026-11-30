import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuildCard } from "@/components/BuildCard";
import { HeroHeader } from "@/components/HeroHeader";
import { getPublishedBuilds } from "@/lib/builds";
import { AdminLink } from "@/components/AdminLink";
import { HeroItems } from "@/components/HeroItems";
import { getHero, getHeroAbilities, getHeroWeapon, getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";

export const revalidate = 300;

// Render theo yêu cầu rồi cache (ISR)
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hero = await getHero(Number((await params).id));
  return { title: hero ? `Build ${hero.name}` : "Tướng", description: hero?.role };
}

function Panel({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="paper rounded-2xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export default async function HeroPage({ params }: Props) {
  const heroId = Number((await params).id);
  const hero = await getHero(heroId);
  if (!hero) notFound();

  const [abilities, builds, weapon, items, usage] = await Promise.all([
    getHeroAbilities(hero),
    getPublishedBuilds({ heroId }),
    getHeroWeapon(hero),
    getShopItems(),
    getItemUsage(heroId),
  ]);
  const heroItems = withUsage(items, usage, `với ${hero.name}`);

  return (
    <div className="space-y-6">
      <HeroHeader hero={hero} abilities={abilities} />

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-6">
          <Panel
            title={`Build (${builds.length})`}
            action={<AdminLink href={`/admin/builds/new?hero=${hero.id}`}>+ Tạo build cho {hero.name}</AdminLink>}
          >
            {builds.length === 0 ? (
              <p className="text-sm text-muted">Chưa có build nào cho tướng này.</p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {builds.map((b) => (
                  <BuildCard key={b.id} build={b} hero={hero} />
                ))}
              </div>
            )}
          </Panel>

          <Panel title={`Trang bị với ${hero.name}`}>
            <HeroItems items={heroItems} heroName={hero.name} />
          </Panel>

          {hero.playstyle && (
            <Panel title="Lối chơi">
              <p className="whitespace-pre-line leading-relaxed text-text/90">{hero.playstyle}</p>
            </Panel>
          )}

          {hero.lore && (
            <Panel title="Tiểu sử">
              <details className="group">
                <summary className="cursor-pointer list-none">
                  <p className="line-clamp-3 whitespace-pre-line leading-relaxed text-text/80 group-open:line-clamp-none">
                    {hero.lore}
                  </p>
                  <span className="mt-2 inline-block text-sm font-semibold text-gold group-open:hidden">Đọc tiếp ▾</span>
                </summary>
              </details>
            </Panel>
          )}
        </div>

        <aside className="space-y-6">
          {hero.stats.length > 0 && (
            <Panel title="Chỉ số khởi đầu">
              <dl className="divide-y divide-white/5">
                {hero.stats.map((s) => (
                  <div key={s.key} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <dt className="text-text/70">{s.label}</dt>
                    <dd className="font-bold text-white">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          )}

          {weapon && (
            <Panel title="Vũ khí">
              <div className="mb-3 flex items-center gap-3">
                {weapon.image && (
                  <img src={weapon.image} alt="" className="h-12 w-12 rounded-lg bg-weapon/15 object-contain p-1 ring-1 ring-weapon/40" />
                )}
                <span className="font-display text-xl text-white">{weapon.name}</span>
              </div>
              <dl className="divide-y divide-white/5">
                {weapon.stats.map((s) => (
                  <div key={s.label} className="flex items-center justify-between gap-3 py-2 text-sm">
                    <dt className="text-text/70">{s.label}</dt>
                    <dd className="font-bold text-[#ffc58a]">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          )}
        </aside>
      </div>
    </div>
  );
}
