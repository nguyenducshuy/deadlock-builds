import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroExplorer } from "@/components/HeroExplorer";
import { getHero } from "@/lib/deadlock";
import { getExplorerData } from "@/lib/explorerData";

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

/** Trang tướng = màn chọn tướng với tướng này được chọn sẵn */
export default async function HeroPage({ params }: Props) {
  const heroId = Number((await params).id);
  const hero = await getHero(heroId);
  if (!hero) notFound();
  const data = await getExplorerData(heroId);
  if (!data) notFound();
  return <HeroExplorer heroes={data.tiles} items={data.items} initial={data.initial} />;
}
