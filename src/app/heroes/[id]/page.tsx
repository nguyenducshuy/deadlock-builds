import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HeroExplorer } from "@/components/HeroExplorer";
import { getHeroes } from "@/lib/deadlock";
import { getExplorerData } from "@/lib/explorerData";
import { og } from "@/lib/seo";
import { heroPath, heroSlug } from "@/lib/slug";

export const revalidate = 300;

// Tạo sẵn cho mọi tướng khi build → lần mở / bấm đầu tiên không phải chờ server
export async function generateStaticParams() {
  return (await getHeroes()).map((h) => ({ id: heroSlug(h.name) }));
}

type Props = { params: Promise<{ id: string }> };

/** /heroes/lady-geist (chính) hoặc /heroes/4 (link số cũ → chuyển hướng sang link chữ) */
async function findHero(param: string) {
  const heroes = await getHeroes();
  if (/^\d+$/.test(param)) {
    const hero = heroes.find((h) => h.id === Number(param));
    if (hero) permanentRedirect(heroPath(hero.name));
    return null;
  }
  return heroes.find((h) => heroSlug(h.name) === param) ?? null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hero = await findHero((await params).id);
  const title = hero ? `Build ${hero.name}` : "Tướng";
  return {
    title,
    description: hero?.role,
    openGraph: hero ? og(heroPath(hero.name), `${title} · Deadlock Builds`, hero.role) : undefined,
  };
}

/** Trang tướng = màn chọn tướng với tướng này được chọn sẵn */
export default async function HeroPage({ params }: Props) {
  const hero = await findHero((await params).id);
  if (!hero) notFound();
  const data = await getExplorerData(hero.id);
  if (!data) notFound();
  return <HeroExplorer heroes={data.tiles} initial={data.initial} />;
}
