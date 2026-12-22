import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { HeroExplorer } from "@/components/HeroExplorer";
import { getHeroes } from "@/lib/deadlock";
import { getExplorerData } from "@/lib/explorerData";
import { og } from "@/lib/seo";
import { heroPath, heroSlug } from "@/lib/slug";
import { requireData } from "@/lib/staticBuild";
import { parseStatsMode } from "@/lib/statsMode";

// Trang tĩnh: mở là có ngay, quá 12 giờ (nhịp của các bảng số liệu) thì lượt mở kế tiếp làm mới ở nền
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

type Props = { params: Promise<{ mode: string; id: string }> };

export async function generateStaticParams() {
  return (await getHeroes()).map((h) => ({ id: heroSlug(h.name) }));
}

/** /heroes/lady-geist (chính) hoặc /heroes/4 (link số cũ → chuyển hướng sang link chữ) */
async function findHero(param: string) {
  const heroes = await getHeroes();
  await requireData({ "danh sách tướng": heroes.length });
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
  const mode = parseStatsMode((await params).mode);
  const data = await getExplorerData(hero.id, mode);
  if (!data) notFound();
  return <HeroExplorer heroes={data.tiles} initial={data.initial} mode={mode} />;
}
