"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { BOARD_COLS, normalizeOrder, type BuildInput, type ItemGroup } from "@/lib/types";

type Result = { ok: true; id: string } | { ok: false; error: string };

function sanitize(input: BuildInput) {
  const hero_id = Number(input.hero_id);
  if (!Number.isInteger(hero_id) || hero_id <= 0) throw new Error("Chưa chọn tướng.");
  const title = String(input.title ?? "").trim().slice(0, 120);
  if (!title) throw new Error("Tên build không được để trống.");

  const int = (v: unknown, min: number, max: number, def: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
  };
  const item_groups: ItemGroup[] = (Array.isArray(input.item_groups) ? input.item_groups : [])
    .slice(0, 30)
    .map((g, i) => {
      const w = int(g.w, 2, BOARD_COLS, 4);
      const items = Array.from(
        new Set((Array.isArray(g.items) ? g.items : []).map(Number).filter((n) => Number.isInteger(n) && n > 0)),
      ).slice(0, 40);
      const imbue = Object.fromEntries(
        Object.entries(g.imbue && typeof g.imbue === "object" ? g.imbue : {})
          .map(([k, v]) => [k, Number(v)] as const)
          .filter(([k, v]) => items.includes(Number(k)) && Number.isInteger(v) && v >= 0 && v < 4),
      );
      // Thời gian mua: chữ ngắn tự do ("8:00", "10p"), chỉ giữ cho trang bị còn trong khung
      const times = Object.fromEntries(
        Object.entries(g.times && typeof g.times === "object" ? g.times : {})
          .map(([k, v]) => [k, String(v ?? "").trim().slice(0, 8)] as const)
          .filter(([k, v]) => items.includes(Number(k)) && v),
      );
      const sell = (Array.isArray(g.sell) ? g.sell : []).map(Number).filter((n) => items.includes(n));
      return {
        id: String(g.id || `g${i}`).slice(0, 32),
        name: String(g.name ?? "").trim().slice(0, 60) || `Khung ${i + 1}`,
        note: String(g.note ?? "").trim().slice(0, 500),
        items,
        imbue,
        times,
        sell: Array.from(new Set(sell)),
        x: int(g.x, 0, BOARD_COLS - w, 0),
        y: int(g.y, 0, 200, 0),
        w,
        h: int(g.h, 2, 40, 4),
      };
    });

  const ability_order = normalizeOrder(input.ability_order);

  return {
    hero_id,
    title,
    summary: String(input.summary ?? "").trim().slice(0, 500) || null,
    notes: String(input.notes ?? "").trim().slice(0, 10000) || null,
    item_groups,
    ability_order,
    is_published: Boolean(input.is_published),
  };
}

function revalidateBuild(id: string, heroId: number) {
  revalidatePath("/");
  // Trang tướng dùng đường dẫn chữ (/heroes/lady-geist): làm mới cả nhóm trang tướng
  revalidatePath("/heroes/[id]", "page");
  revalidatePath(`/api/heroes/${heroId}`);
  revalidatePath("/admin");
}

export async function saveBuild(input: BuildInput): Promise<Result> {
  let row;
  try {
    row = sanitize(input);
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };

  // Nếu đổi tướng, trang tướng cũ cũng cần làm mới
  let previousHeroId: number | null = null;
  if (input.id) {
    const { data: prev } = await supabase.from("builds").select("hero_id").eq("id", input.id).maybeSingle();
    previousHeroId = (prev?.hero_id as number | undefined) ?? null;
  }

  const { data, error } = input.id
    ? await supabase.from("builds").update(row).eq("id", input.id).select("id").single()
    : await supabase.from("builds").insert(row).select("id").single();
  if (error || !data) {
    return { ok: false, error: error?.message ?? "Không lưu được (kiểm tra quyền admin trong bảng admins)." };
  }

  revalidateBuild(data.id, row.hero_id);
  if (previousHeroId && previousHeroId !== row.hero_id) revalidatePath(`/api/heroes/${previousHeroId}`);
  return { ok: true, id: data.id };
}

export async function deleteBuild(id: string): Promise<Result> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("builds").delete().eq("id", id).select("id, hero_id").maybeSingle();
  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: false, error: "Không tìm thấy build hoặc không có quyền xoá." };
  revalidateBuild(id, data.hero_id);
  return { ok: true, id };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
