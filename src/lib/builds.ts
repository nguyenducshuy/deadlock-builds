import { createClient as createSupabase } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";
import type { Build } from "./types";

/** Client công khai, không cookie → trang public có thể cache (ISR) */
function publicClient() {
  if (!hasSupabase) return null;
  return createSupabase(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
}

/** Đọc thẳng Supabase (không cache): cron keepalive dùng để giữ dự án không bị tạm dừng */
export async function fetchPublishedBuilds(opts: { heroId?: number; limit?: number } = {}): Promise<Build[]> {
  const db = publicClient();
  if (!db) return [];
  let q = db.from("builds").select("*").eq("is_published", true).order("updated_at", { ascending: false });
  if (opts.heroId) q = q.eq("hero_id", opts.heroId);
  if (opts.limit) q = q.limit(opts.limit);
  const { data, error } = await q;
  if (error) {
    // Ném lỗi để unstable_cache không giữ danh sách rỗng
    console.error("[supabase] getPublishedBuilds:", error.message);
    throw new Error(error.message);
  }
  return (data as Build[]) ?? [];
}

/** Thẻ cache build: admin lưu / xoá / khôi phục build thì revalidateTag(BUILDS_TAG) */
export const BUILDS_TAG = "builds";

const cachedBuilds = unstable_cache(
  (heroId: number | null, limit: number | null) => fetchPublishedBuilds({ heroId: heroId ?? undefined, limit: limit ?? undefined }),
  ["published-builds-v1"],
  { tags: [BUILDS_TAG], revalidate: 86400 },
);

/**
 * Build đã đăng, cache tới khi admin sửa (trước đây mỗi lần mở trang chủ / trang tướng đều gọi Supabase).
 * Lỗi Supabase thì trả rỗng như trước, không cache.
 */
export const getPublishedBuilds = (opts: { heroId?: number; limit?: number } = {}): Promise<Build[]> =>
  cachedBuilds(opts.heroId ?? null, opts.limit ?? null).catch(() => []);

