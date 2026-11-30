import { notFound } from "next/navigation";
import { BuildEditor } from "@/components/admin/BuildEditor";
import { createClient } from "@/lib/supabase/server";
import type { Build } from "@/lib/types";
import { getEditorData } from "../editor-data";

export default async function EditBuildPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const [{ data: build }, data] = await Promise.all([
    supabase.from("builds").select("*").eq("id", id).maybeSingle(),
    getEditorData(),
  ]);
  if (!build) notFound();
  return <BuildEditor {...data} initial={build as Build} />;
}
