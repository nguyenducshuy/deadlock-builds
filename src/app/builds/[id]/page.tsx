import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BuildView } from "@/components/BuildView";
import { getPublishedBuild } from "@/lib/builds";
import { abilitiesForHero, getAllItems, getHero } from "@/lib/deadlock";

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

  const [hero, items] = await Promise.all([getHero(build.hero_id), getAllItems()]);
  const itemMap = new Map(items.map((i) => [i.id, i]));
  const abilities = hero ? abilitiesForHero(hero, items) : [];

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        {hero?.icon && <img src={hero.icon} alt="" className="h-16 w-16 rounded-lg border border-line bg-panel-2" />}
        <div className="min-w-0">
          {hero && (
            <Link href={`/heroes/${hero.id}`} className="text-sm text-gold hover:underline">
              {hero.name}
            </Link>
          )}
          <h1 className="font-display text-3xl font-bold">{build.title}</h1>
          <div className="text-xs text-muted">Cập nhật {new Date(build.updated_at).toLocaleDateString("vi-VN")}</div>
        </div>
      </div>
      {build.summary && <p className="max-w-3xl text-muted">{build.summary}</p>}
      <BuildView build={build} itemMap={itemMap} abilities={abilities} />
    </div>
  );
}
