import { createClient as createSupabase } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { cleanPalette } from "./palette";
import { expireIn } from "./staticBuild";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";

export const PALETTE_TAG = "palette";

const loadPalette = unstable_cache(
  async (): Promise<Record<string, string>> => {
    if (!hasSupabase) return {};
    const db = createSupabase(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
    const { data, error } = await db.from("site_settings").select("value").eq("key", "palette").maybeSingle();
    // Ném lỗi để unstable_cache không giữ bảng rỗng
    if (error) throw new Error(error.message);
    return cleanPalette(data?.value);
  },
  ["palette-v1"],
  { tags: [PALETTE_TAG], revalidate: 86400 },
);

/**
 * Màu admin đã chọn (chỉ các màu khác mặc định), giữ tới khi admin lưu (revalidateTag).
 * Chưa có bảng site_settings hay lỗi mạng → bảng mặc định, trang dùng tạm chỉ sống khoảng 1 phút.
 */
export async function getPaletteOverrides(): Promise<Record<string, string>> {
  try {
    return await loadPalette();
  } catch (e) {
    console.error("[supabase] palette:", (e as Error).message);
    await expireIn(60);
    return {};
  }
}
