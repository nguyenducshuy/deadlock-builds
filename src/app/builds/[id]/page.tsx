import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminLink } from "@/components/AdminLink";
import { BuildView } from "@/components/BuildView";
import { HeroHeader } from "@/components/HeroHeader";
import { SoulIcon } from "@/components/tooltips";
import { getPublishedBuild } from "@/lib/builds";
import { getHero, getHeroAbilities, getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";

export const revalidate = 300;

// Render theo yêu cầu rồi cache (ISR)
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const build = await getPublishedBuild((await params).id);
  return { title: build?.title ?? "Build", description: build?.summary ?? undefined };
}

export default async function BuildPage({ params }: Props) {
  const build = await getPublishedBuild((await params).id);
  if (!build) notFound();

  const [hero, items, usage] = await Promise.all([
    getHero(build.hero_id),
    getShopItems(),
    getItemUsage(build.hero_id),
  ]);
  const abilities = hero ? await getHeroAbilities(hero) : [];
  // Tooltip hiện "Được mua trong X% số trận với <tướng>" như trong game
  const itemMap = new Map(withUsage(items, usage, hero ? `với ${hero.name}` : "").map((i) => [i.id, i]));

  const allIds = build.item_groups.flatMap((g) => g.items);
  const totalCost = Array.from(new Set(allIds)).reduce((s, id) => s + (itemMap.get(id)?.cost ?? 0), 0);

  const info = (
    <div className="max-w-3xl space-y-2 rounded-xl bg-black/35 p-4 ring-1 ring-inset ring-white/10 backdrop-blur-sm">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">Build</p>
      <h2 className="font-display text-3xl leading-tight text-white">{build.title}</h2>
      {build.summary && <p className="text-text/80">{build.summary}</p>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text/70">
        <span className="flex items-center gap-1 font-bold text-[#8ff5d2]">
          <SoulIcon />
          {totalCost.toLocaleString("vi-VN")}
        </span>
        <span>{new Set(allIds).size} trang bị</span>
        <span>Cập nhật {new Date(build.updated_at).toLocaleDateString("vi-VN")}</span>
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        <AdminLink href={`/admin/builds/${build.id}`}>Sửa build</AdminLink>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {hero ? (
        <HeroHeader hero={hero} abilities={abilities} link>
          {info}
        </HeroHeader>
      ) : (
        info
      )}
      <BuildView build={build} itemMap={itemMap} abilities={abilities} />
    </div>
  );
}
