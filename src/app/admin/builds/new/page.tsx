import { BuildEditor } from "@/components/admin/BuildEditor";
import { getEditorData } from "../editor-data";

export default async function NewBuildPage({ searchParams }: { searchParams: Promise<{ hero?: string }> }) {
  const { hero } = await searchParams;
  const data = await getEditorData();
  return <BuildEditor {...data} defaultHeroId={hero ? Number(hero) : undefined} />;
}
