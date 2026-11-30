import Link from "next/link";
import { BuildCard } from "@/components/BuildCard";
import { getBuildCountsByHero, getPublishedBuilds } from "@/lib/builds";
import { getHeroes } from "@/lib/deadlock";

export const revalidate = 300;

export default async function HomePage() {
  const [heroes, counts, latest] = await Promise.all([
    getHeroes(),
    getBuildCountsByHero(),
    getPublishedBuilds({ limit: 6 }),
  ]);
  const heroById = new Map(heroes.map((h) => [h.id, h]));

  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-3xl font-bold uppercase">Chọn tướng</h1>
        <p className="mt-1 text-sm text-muted">Build đồ và thứ tự nâng kỹ năng cho từng tướng Deadlock.</p>

        {heroes.length === 0 ? (
          <p className="mt-6 rounded-lg border border-line bg-panel p-4 text-sm text-muted">
            Không tải được danh sách tướng từ deadlock-api. Hãy thử lại sau ít phút.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
            {heroes.map((hero) => {
              const count = counts.get(hero.id) ?? 0;
              return (
                <Link
                  key={hero.id}
                  href={`/heroes/${hero.id}`}
                  className="group relative overflow-hidden rounded-lg border border-line bg-panel transition-colors hover:border-gold"
                >
                  <div className="aspect-[3/4] w-full bg-panel-2">
                    {hero.card && (
                      <img
                        src={hero.card}
                        alt={hero.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-2 pb-1.5 pt-6">
                    <div className="truncate text-sm font-semibold">{hero.name}</div>
                    <div className={`text-[11px] ${count ? "text-gold" : "text-muted"}`}>{count} build</div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {latest.length > 0 && (
        <section>
          <h2 className="font-display mb-4 text-xl font-bold uppercase">Build mới cập nhật</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {latest.map((b) => (
              <BuildCard key={b.id} build={b} hero={heroById.get(b.hero_id)} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
