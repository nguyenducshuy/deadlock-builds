import { createClient as createSupabase } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { BUILD_DA_DUYET, REVIEWED_KEY, cleanReviewed } from "@/data/build-da-duyet";
import { getPublishedIds } from "./builds";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";

/** Thẻ cache danh sách build đã duyệt: admin bấm nút "Đã duyệt" thì revalidateTag(REVIEWED_TAG) */
export const REVIEWED_TAG = "reviewed";

/** Id các build đã duyệt; null = chưa bấm nút lần nào (dùng danh sách tướng khởi đầu) */
const getReviewedIds = unstable_cache(
  async (): Promise<string[] | null> => {
    if (!hasSupabase) return null;
    const db = createSupabase(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
    const { data, error } = await db.from("site_settings").select("value").eq("key", REVIEWED_KEY).maybeSingle();
    if (error) throw new Error(error.message);
    return cleanReviewed(data?.value);
  },
  ["reviewed-builds-v1"],
  { tags: [REVIEWED_TAG], revalidate: 86400 },
);

/** Tướng có dấu V ở màn chọn tướng: có ít nhất một build công khai đã duyệt. Lỗi Supabase thì ném ra */
export async function getReviewedHeroIds(heroes: { id: number; name: string }[]): Promise<Set<number>> {
  const ids = await getReviewedIds();
  if (!ids) return new Set(heroes.filter((h) => BUILD_DA_DUYET.has(h.name)).map((h) => h.id));
  const set = new Set(ids);
  const builds = await getPublishedIds();
  return new Set(builds.filter((b) => set.has(b.id)).map((b) => b.hero_id));
}
