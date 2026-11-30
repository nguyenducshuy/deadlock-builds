import { createClient as createSupabase } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";
import type { Build } from "./types";

/** Client công khai, không cookie → trang public có thể cache (ISR) */
function publicClient() {
  if (!hasSupabase) return null;
  return createSupabase(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
}

export async function getPublishedBuilds(opts: { heroId?: number; limit?: number } = {}): Promise<Build[]> {
  const db = publicClient();
  if (!db) return [];
  let q = db.from("builds").select("*").eq("is_published", true).order("updated_at", { ascending: false });
  if (opts.heroId) q = q.eq("hero_id", opts.heroId);
  if (opts.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) console.error("[supabase] getPublishedBuilds:", error.message);
  return (data as Build[]) ?? [];
}

export async function getPublishedBuild(id: string): Promise<Build | null> {
  const db = publicClient();
  if (!db || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const { data, error } = await db.from("builds").select("*").eq("id", id).eq("is_published", true).maybeSingle();
  if (error) console.error("[supabase] getPublishedBuild:", error.message);
  return (data as Build) ?? null;
}

export async function getBuildCountsByHero(): Promise<Map<number, number>> {
  const db = publicClient();
  const counts = new Map<number, number>();
  if (!db) return counts;
  const { data } = await db.from("builds").select("hero_id").eq("is_published", true);
  for (const row of data ?? []) counts.set(row.hero_id, (counts.get(row.hero_id) ?? 0) + 1);
  return counts;
}
