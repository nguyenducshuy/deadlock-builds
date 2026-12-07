import { createClient as createSupabase } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import { cleanPalette } from "./palette";
import { SUPABASE_KEY, SUPABASE_URL, hasSupabase } from "./supabase/env";

export const PALETTE_TAG = "palette";

/**
 * Màu admin đã chọn (chỉ các màu khác mặc định). Cache tới khi admin lưu (revalidateTag),
 * nên trang public vẫn tĩnh / ISR. Chưa có bảng site_settings hay lỗi mạng → bảng mặc định.
 */
export const getPaletteOverrides = unstable_cache(
  async (): Promise<Record<string, string>> => {
    if (!hasSupabase) return {};
    try {
      const db = createSupabase(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
      const { data, error } = await db.from("site_settings").select("value").eq("key", "palette").maybeSingle();
      if (error) {
        console.error("[supabase] palette:", error.message);
        return {};
      }
      return cleanPalette(data?.value);
    } catch (e) {
      console.error("[supabase] palette:", (e as Error).message);
      return {};
    }
  },
  ["palette-v1"],
  { tags: [PALETTE_TAG], revalidate: 3600 },
);
