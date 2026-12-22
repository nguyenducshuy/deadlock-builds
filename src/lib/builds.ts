import { createClient as createSupabase } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";
import type { Build } from "./types";

/** Client công khai, không cookie → trang public dựng tĩnh được */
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
    console.error("[supabase] builds:", error.message);
    throw new Error(error.message);
  }
  return (data as Build[]) ?? [];
}

/**
 * Thẻ cache build. Trang tĩnh nào có dùng build thì mang thẻ này; admin sửa xong gọi revalidateTag là các trang đó được dựng lại:
 * - BUILDS_TAG: mọi build (thao tác hàng loạt)
 * - heroBuildsTag: build của một tướng (sửa một build thì chỉ trang tướng đó phải dựng lại)
 * - PUBLISHED_TAG: có build nào được thêm / xoá / công khai / ẩn (dấu V trên ảnh tướng, nằm ở mọi trang tướng)
 */
export const BUILDS_TAG = "builds";
export const PUBLISHED_TAG = "builds-published";
export const heroBuildsTag = (heroId: number) => `builds-hero-${heroId}`;

/** Build đã đăng của một tướng, giữ tới khi admin sửa. Lỗi Supabase thì ném ra */
export const getHeroBuilds = (heroId: number): Promise<Build[]> =>
  unstable_cache(() => fetchPublishedBuilds({ heroId }), ["hero-builds-v1", String(heroId)], {
    tags: [BUILDS_TAG, heroBuildsTag(heroId)],
    revalidate: 86400,
  })();

/** Mọi build đang công khai, chỉ mã build và mã tướng */
export const getPublishedIds = unstable_cache(
  async (): Promise<{ id: string; hero_id: number }[]> => {
    const db = publicClient();
    if (!db) return [];
    const { data, error } = await db.from("builds").select("id, hero_id").eq("is_published", true);
    if (error) throw new Error(error.message);
    return data ?? [];
  },
  ["published-ids-v1"],
  { tags: [BUILDS_TAG, PUBLISHED_TAG], revalidate: 86400 },
);
