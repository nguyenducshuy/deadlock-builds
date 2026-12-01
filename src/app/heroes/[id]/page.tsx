import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroExplorer } from "@/components/HeroExplorer";
import { getHero, getHeroes } from "@/lib/deadlock";
import { getExplorerData } from "@/lib/explorerData";
import { og } from "@/lib/seo";

export const revalidate = 300;

// Tạo sẵn cho mọi tướng khi build → lần mở / bấm đầu tiên không phải chờ server
export async function generateStaticParams() {
  return (await getHeroes()).map((h) => ({ id: String(h.id) }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hero = await getHero(Number((await params).id));
  const title = hero ? `Build ${hero.name}` : "Tướng";
  return {
    title,
    description: hero?.role,
    openGraph: og(`/heroes/${(await params).id}`, `${title} · Deadlock Builds`, hero?.role),
  };
}

/** Trang tướng = màn chọn tướng với tướng này được chọn sẵn */
export default async function HeroPage({ params }: Props) {
  const heroId = Number((await params).id);
  const hero = await getHero(heroId);
  if (!hero) notFound();
  const data = await getExplorerData(heroId);
  if (!data) notFound();
  return <HeroExplorer heroes={data.tiles} initial={data.initial} />;
}
