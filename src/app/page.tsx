import Link from "next/link";
import { BuildCard } from "@/components/BuildCard";
import { HeroGrid } from "@/components/HeroGrid";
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
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#16302a] via-[#101816] to-[#1d1710] p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#7ff0c8]/10 blur-3xl" />
        <div className="relative max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Deadlock · Tiếng Việt</p>
          <h1 className="font-display text-4xl leading-tight text-white sm:text-5xl">
            Build đồ & kỹ năng cho từng tướng
          </h1>
          <p className="text-text/75">
            Lối lên đồ, thứ tự nâng kỹ năng và thông số đầy đủ như trong game, cập nhật theo bản mới nhất.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <a href="#heroes" className="btn btn-primary">
              Chọn tướng
            </a>
            <Link href="/items" className="btn">
              Xem trang bị
            </Link>
          </div>
        </div>
      </section>

      <section id="heroes" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{heroes.length} tướng</p>
          <h2 className="font-display text-3xl text-white">Chọn tướng</h2>
        </div>
        {heroes.length === 0 ? (
          <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">
            Không tải được danh sách tướng từ deadlock-api. Hãy thử lại sau ít phút.
          </p>
        ) : (
          <HeroGrid
            heroes={heroes.map((h) => ({
              id: h.id,
              name: h.name,
              card: h.card,
              role: h.role,
              tags: h.tags,
              builds: counts.get(h.id) ?? 0,
              complexity: h.complexity,
            }))}
          />
        )}
      </section>

      {latest.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-3xl text-white">Build mới cập nhật</h2>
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
