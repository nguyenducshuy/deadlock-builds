/** Chỉ giữ phần gốc (https://xxx.supabase.co), phòng khi dán nhầm URL có đuôi /rest/v1/ */
function toOrigin(raw: string) {
  try {
    return raw ? new URL(raw.trim()).origin : "";
  } catch {
    return raw.trim();
  }
}

export const SUPABASE_URL = toOrigin(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
export const SUPABASE_KEY = (
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  ""
).trim();
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY);
