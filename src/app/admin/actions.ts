"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { fitBoard, layoutBoard } from "@/lib/boardFit";
import { cleanPalette } from "@/lib/palette";
import { BUILDS_TAG } from "@/lib/builds";
import { PALETTE_TAG } from "@/lib/paletteServer";
import { createClient } from "@/lib/supabase/server";
import { BOARD_COLS, normalizeOrder, type BuildInput, type ItemGroup } from "@/lib/types";
import { isBoxColor } from "@/lib/boxColors";
import { BUILD_DA_DUYET, REVIEWED_KEY, cleanReviewed } from "@/data/build-da-duyet";
import { getHeroes } from "@/lib/deadlock";
import { REVIEWED_TAG } from "@/lib/reviewed";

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
      const itemNotes = Object.fromEntries(
        Object.entries(g.itemNotes && typeof g.itemNotes === "object" ? g.itemNotes : {})
          .map(([k, v]) => [k, String(v ?? "").trim().slice(0, 400)] as const)
          .filter(([k, v]) => items.includes(Number(k)) && v),
      );
      const sell = (Array.isArray(g.sell) ? g.sell : []).map(Number).filter((n) => items.includes(n));
      return {
        id: String(g.id || `g${i}`).slice(0, 32),
        name: String(g.name ?? "").trim().slice(0, 60) || `Khung ${i + 1}`,
        note: String(g.note ?? "").trim().slice(0, 500),
        items,
        imbue,
        sell: Array.from(new Set(sell)),
        itemNotes,
        ...(isBoxColor(g.color) ? { color: g.color } : {}),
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
  revalidateTag(BUILDS_TAG);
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

/** Dòng số liệu do bộ sinh build thêm vào ghi chú (bản cũ: "Số liệu 30 ngày", từ 12/2026: "Số liệu từ bản 26/11") */
const SUGGESTED_STATS = /Số liệu (30 ngày|từ bản)/;

/** Tên lối build đề xuất (Build Gun · …, Gun-AP · …, AP Burst · …) */
const SUGGESTED_TITLE = new RegExp("^(Build (Gun|AP|Tank|Melee) · |Gun-AP · |Lối |(Gun|AP|Gun/AP|Melee|Tank|Hỗ trợ|Kích hoạt)( Burst| Trâu)? · )");

/**
 * Nhập các lối build đề xuất (src/data/de-xuat-build.json, sinh từ số liệu deadlock-api) dưới dạng bản nháp.
 * Thêm cả cho tướng đã có build do admin tự làm. Bản nháp đề xuất cũ CHƯA ai sửa thì được thay bằng bản mới;
 * build đề xuất đã công khai hoặc đã sửa tay giữ nguyên, tướng còn build như vậy thì bỏ qua (không tạo trùng).
 */
export async function importSuggestedBuilds(): Promise<
  { ok: true; created: number; replaced: number; heroes: number; skipped: string[] } | { ok: false; error: string }
> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };

  const data = (await import("@/data/de-xuat-build.json")).default as unknown as Record<
    string,
    { hero: string; builds: (Omit<BuildInput, "hero_id" | "is_published" | "notes"> & { notes?: string })[] }
  >;
  const { data: existing, error: readErr } = await supabase.from("builds").select("id, hero_id, title, notes, is_published, created_at, updated_at");
  // Build đề xuất: tên theo mẫu cũ, hoặc ghi chú có dòng số liệu do bộ sinh build thêm
  const isSuggested = (r: { title?: unknown; notes?: unknown }) =>
    SUGGESTED_TITLE.test(String(r.title)) || SUGGESTED_STATS.test(String(r.notes ?? ""));
  if (readErr) return { ok: false, error: readErr.message };
  // Bản nháp đề xuất chưa sửa (updated_at gần như bằng created_at) → thay được
  const stale = (existing ?? []).filter(
    (r) =>
      !r.is_published &&
      isSuggested(r) &&
      String(r.hero_id) in data &&
      Math.abs(new Date(r.updated_at as string).getTime() - new Date(r.created_at as string).getTime()) < 5000,
  );
  const staleIds = new Set(stale.map((r) => r.id as string));
  // Chỉ bỏ qua lối trùng tên với build ĐỀ XUẤT đã sửa / công khai (tránh trùng); build admin tự làm không tính
  const baseTitle = (t: unknown) => String(t).replace(/^★\s*/, "").split(" · ")[0].trim().toLowerCase();
  const has = new Set(
    (existing ?? [])
      .filter((r) => !staleIds.has(r.id as string) && isSuggested(r))
      .map((r) => `${r.hero_id}|${baseTitle(r.title)}`),
  );
  if (stale.length) {
    const { error } = await supabase.from("builds").delete().in("id", [...staleIds]);
    if (error) return { ok: false, error: `Không xoá được bản nháp cũ: ${error.message}` };
  }

  const rows = [];
  const skipped: string[] = [];
  for (const [heroId, h] of Object.entries(data)) {
    let skip = 0;
    for (const b of h.builds) {
      if (has.has(`${heroId}|${baseTitle(b.title)}`)) {
        skip++;
        continue;
      }
      rows.push(sanitize({ notes: "", ...b, hero_id: Number(heroId), is_published: false }));
    }
    if (skip === h.builds.length) skipped.push(h.hero);
  }
  if (rows.length) {
    const { error } = await supabase.from("builds").insert(rows);
    if (error) return { ok: false, error: `${error.message} (kiểm tra quyền admin trong bảng admins)` };
  }
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, created: rows.length, replaced: stale.length, heroes: Object.keys(data).length - skipped.length, skipped };
}

/** JSON so sánh được: khoá sắp xếp (jsonb của Postgres không giữ thứ tự khoá) */
const canon = (v: unknown): string =>
  Array.isArray(v)
    ? `[${v.map(canon).join(",")}]`
    : v && typeof v === "object"
      ? `{${Object.keys(v)
          .sort()
          .map((k) => `${JSON.stringify(k)}:${canon((v as Record<string, unknown>)[k])}`)
          .join(",")}}`
      : JSON.stringify(v ?? null);

/**
 * Cập nhật build đề xuất ĐÃ NHẬP (kể cả đã công khai) theo src/data/de-xuat-build.json:
 * ghép theo tướng + tên lối (bỏ ★ và phần " · loại"), ghi đè mô tả, hướng dẫn, khung đồ và thứ tự nâng.
 * Giữ nguyên tên, ★ Khuyên dùng và trạng thái công khai. Build admin tự làm không đụng.
 */
export async function syncSuggestedBuilds(
  heroId?: number,
): Promise<{ ok: true; updated: string[]; unchanged: number; unmatched: string[] } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };

  const data = (await import("@/data/de-xuat-build.json")).default as unknown as Record<
    string,
    { hero: string; builds: (Omit<BuildInput, "hero_id" | "is_published" | "notes"> & { notes?: string })[] }
  >;
  let query = supabase.from("builds").select("id, hero_id, title, summary, notes, item_groups, ability_order");
  if (heroId) query = query.eq("hero_id", heroId);
  const { data: rows, error } = await query;
  if (error) return { ok: false, error: error.message };

  const baseTitle = (t: unknown) => String(t).replace(/^★\s*/, "").split(" · ")[0].trim().toLowerCase();
  const isSuggested = (r: { title?: unknown; notes?: unknown }) =>
    SUGGESTED_TITLE.test(String(r.title)) || SUGGESTED_STATS.test(String(r.notes ?? ""));

  const updated: string[] = [];
  const heroIds = new Set<number>();
  const unmatched: string[] = [];
  let unchanged = 0;
  for (const r of (rows ?? []).filter(isSuggested)) {
    const src = data[String(r.hero_id)]?.builds.find((b) => baseTitle(b.title) === baseTitle(r.title));
    if (!src) {
      unmatched.push(String(r.title));
      continue;
    }
    const s = sanitize({ notes: "", ...src, title: String(r.title), hero_id: Number(r.hero_id), is_published: false });
    const patch = { summary: s.summary, notes: s.notes, item_groups: s.item_groups, ability_order: s.ability_order };
    if (canon(patch) === canon({ summary: r.summary, notes: r.notes, item_groups: r.item_groups, ability_order: r.ability_order })) {
      unchanged++;
      continue;
    }
    const { error: e } = await supabase.from("builds").update(patch).eq("id", r.id);
    if (e) return { ok: false, error: `${r.title}: ${e.message}` };
    updated.push(String(r.title));
    heroIds.add(Number(r.hero_id));
  }
  if (updated.length) {
    revalidatePath("/");
    revalidatePath("/heroes/[id]", "page");
    for (const id of heroIds) revalidatePath(`/api/heroes/${id}`);
    revalidatePath("/admin");
    revalidateTag(BUILDS_TAG);
  }
  return { ok: true, updated, unchanged, unmatched };
}

/** Công khai mọi bản nháp đề xuất (ghi chú có dòng số liệu của bộ sinh build); build admin tự làm không đụng */
export async function publishSuggestedDrafts(): Promise<{ ok: true; published: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("builds")
    .update({ is_published: true })
    .eq("is_published", false)
    .or("notes.ilike.%Số liệu 30 ngày%,notes.ilike.%Số liệu từ bản%")
    .select("id");
  if (error) return { ok: false, error: error.message };
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, published: data?.length ?? 0 };
}

/** Bật / tắt công khai một build (bấm nhãn trạng thái ở trang admin) */
export async function setPublished(id: string, published: boolean): Promise<Result> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("builds")
    .update({ is_published: published })
    .eq("id", id)
    .select("id, hero_id")
    .maybeSingle();
  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: false, error: "Không tìm thấy build hoặc không có quyền sửa." };
  revalidateBuild(id, data.hero_id);
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, id };
}

/** Đặt (hoặc bỏ) lối Khuyên dùng của một tướng: chỉ đổi dấu ★ ở đầu tên, mỗi tướng tối đa một lối */
export async function setRecommended(heroId: number, id: string, on: boolean): Promise<Result> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("builds").select("id, title").eq("hero_id", heroId);
  if (error) return { ok: false, error: error.message };
  const strip = (t: string) => t.replace(/^★\s*/, "");
  for (const b of data ?? []) {
    const want = on && b.id === id ? `★ ${strip(b.title)}` : strip(b.title);
    if (want === b.title) continue;
    const { error: e } = await supabase.from("builds").update({ title: want }).eq("id", b.id);
    if (e) return { ok: false, error: e.message };
  }
  revalidateBuild(id, heroId);
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, id };
}

/** Viết hoa chữ cái đầu mỗi từ trong tên build (giữ nguyên chữ đã viết hoa sẵn) */
// Chỉ viết hoa phần tên, giữ nguyên loại lối sau " · " (vd "Hỗ trợ" để khớp chú giải thuật ngữ)
const titleCase = (t: string) => {
  const i = t.lastIndexOf(" · ");
  const name = i < 0 ? t : t.slice(0, i);
  return name.replace(/(^|[\s("“/\-])(\p{Ll})/gu, (_, p: string, c: string) => p + c.toUpperCase()) + (i < 0 ? "" : t.slice(i));
};

export async function titleCaseBuilds(): Promise<{ ok: true; changed: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("builds").select("id, title");
  if (error) return { ok: false, error: error.message };
  let changed = 0;
  for (const b of data ?? []) {
    const want = titleCase(b.title);
    if (want === b.title) continue;
    const { error: e } = await supabase.from("builds").update({ title: want }).eq("id", b.id);
    if (e) return { ok: false, error: e.message };
    changed++;
  }
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, changed };
}

/**
 * Mọi build: chỉnh chiều cao từng khung trang bị cho vừa thẻ trang bị (theo số món, bề ngang khung, chú thích)
 * rồi dồn bảng lại. Bỏ qua bản nháp chưa ai sửa (updated_at ≈ created_at) để nút nhập build đề xuất vẫn nhận ra
 * và thay được chúng (ghi vào build là trigger đặt lại updated_at).
 */
/** how: "fit" = chỉ chỉnh chiều cao cho vừa món · "pretty" = xếp lại cả bảng (chia hàng + bề ngang, khung trong hàng cao bằng nhau) */
export async function fitBuildLayouts(how: "fit" | "pretty" = "fit"): Promise<{ ok: true; changed: number; skipped: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };
  const { data, error } = await supabase.from("builds").select("id, hero_id, item_groups, is_published, created_at, updated_at");
  if (error) return { ok: false, error: error.message };
  let changed = 0;
  let skipped = 0;
  const heroes = new Set<number>();
  for (const b of data ?? []) {
    const raw = (Array.isArray(b.item_groups) ? b.item_groups : []) as Partial<ItemGroup>[];
    if (!raw.length) continue;
    // Build cũ chưa có vị trí khung: xếp 3 khung một hàng như khi hiện trên trang
    const groups = raw.map((g, i) => ({
      ...g,
      id: g.id ?? `g${i}`,
      name: g.name ?? `Khung ${i + 1}`,
      note: g.note ?? "",
      items: g.items ?? [],
      x: g.x ?? (i % 3) * 4,
      y: g.y ?? Math.floor(i / 3) * 5,
      w: g.w ?? 4,
      h: g.h ?? 5,
    })) as ItemGroup[];
    const next = how === "pretty" ? layoutBoard(groups) : fitBoard(groups);
    if (next.every((g, i) => g.h === raw[i].h && g.y === raw[i].y && g.x === raw[i].x && g.w === raw[i].w)) continue;
    const untouchedDraft =
      !b.is_published && Math.abs(new Date(b.updated_at as string).getTime() - new Date(b.created_at as string).getTime()) < 5000;
    if (untouchedDraft) {
      skipped++;
      continue;
    }
    const { error: e } = await supabase.from("builds").update({ item_groups: next }).eq("id", b.id);
    if (e) return { ok: false, error: `${e.message} (kiểm tra quyền admin trong bảng admins)` };
    changed++;
    heroes.add(b.hero_id as number);
  }
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  for (const id of heroes) revalidatePath(`/api/heroes/${id}`);
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, changed, skipped };
}

/** Sao lưu: toàn bộ build (cả bản nháp) để admin tải về thành file JSON */
export async function exportBuilds(): Promise<{ ok: true; builds: Record<string, unknown>[] } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };
  const { data, error } = await supabase.from("builds").select("*").order("hero_id").order("created_at");
  if (error) return { ok: false, error: error.message };
  return { ok: true, builds: data ?? [] };
}

/**
 * Khôi phục từ file sao lưu: ghi lại từng build theo id (build có trong file → về đúng nội dung trong file,
 * build bị xoá → tạo lại cùng id). Build tạo sau lần sao lưu không có trong file thì giữ nguyên.
 */
export async function restoreBuilds(
  rows: (BuildInput & { id?: string })[],
): Promise<{ ok: true; restored: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };
  if (!Array.isArray(rows) || !rows.length) return { ok: false, error: "File không có build nào." };
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  let clean;
  try {
    clean = rows.map((r) => {
      if (!uuid.test(String(r.id))) throw new Error(`Build "${r.title}" thiếu id hợp lệ.`);
      return { id: String(r.id), ...sanitize(r) };
    });
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
  const { error } = await supabase.from("builds").upsert(clean, { onConflict: "id" });
  if (error) return { ok: false, error: `${error.message} (kiểm tra quyền admin trong bảng admins)` };
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  for (const id of new Set(clean.map((r) => r.hero_id))) revalidatePath(`/api/heroes/${id}`);
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, restored: clean.length };
}

/** Xoá hẳn mọi build đang ẩn (is_published = false). Nút gọi hàm này tải bản sao lưu trước khi xoá. */
export async function deleteHiddenBuilds(): Promise<{ ok: true; deleted: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };
  const { data, error } = await supabase.from("builds").delete().eq("is_published", false).select("id, hero_id");
  if (error) return { ok: false, error: `${error.message} (kiểm tra quyền admin trong bảng admins)` };
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  for (const id of new Set((data ?? []).map((r) => r.hero_id))) revalidatePath(`/api/heroes/${id}`);
  revalidatePath("/admin");
  revalidateTag(BUILDS_TAG);
  return { ok: true, deleted: data?.length ?? 0 };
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

/** Lưu bảng màu (chỉ giữ màu khác mặc định); rỗng = về toàn bộ màu mặc định */
export async function savePalette(
  values: Record<string, string>,
): Promise<{ ok: true; changed: number } | { ok: false; error: string }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Phiên đăng nhập đã hết hạn, hãy đăng nhập lại." };
  const value = cleanPalette(values);
  const { error } = await supabase.from("site_settings").upsert({ key: "palette", value }, { onConflict: "key" });
  if (error) {
    const missing = /site_settings/.test(error.message) && /(does not exist|schema cache|not find)/i.test(error.message);
    return {
      ok: false,
      error: missing
        ? "Chưa có bảng site_settings: chạy lại supabase/schema.sql trong Supabase SQL Editor."
        : `${error.message} (kiểm tra quyền admin trong bảng admins)`,
    };
  }
  revalidateTag(PALETTE_TAG);
  revalidatePath("/", "layout");
  return { ok: true, changed: Object.keys(value).length };
}

/**
 * Đánh dấu / bỏ đánh dấu một build "Đã duyệt" (nút trên thẻ lối build). Tướng có build công khai đã duyệt
 * thì hiện dấu V ở màn chọn tướng. Lần bấm đầu tiên: chép mọi build của các tướng trong danh sách khởi đầu.
 */
export async function setReviewed(id: string, on: boolean): Promise<{ ok: true; ids: string[] } | { ok: false; error: string }> {
  const supabase = await createClient();
  const { data: row, error } = await supabase.from("site_settings").select("value").eq("key", REVIEWED_KEY).maybeSingle();
  if (error) return { ok: false, error: error.message };
  let ids = cleanReviewed(row?.value);
  if (!ids) {
    const [heroes, all] = await Promise.all([getHeroes(), supabase.from("builds").select("id, hero_id")]);
    if (all.error) return { ok: false, error: all.error.message };
    const seedHeroes = new Set(heroes.filter((h) => BUILD_DA_DUYET.has(h.name)).map((h) => h.id));
    ids = (all.data ?? []).filter((b) => seedHeroes.has(b.hero_id)).map((b) => b.id as string);
  }
  const next = new Set(ids);
  if (on) next.add(id);
  else next.delete(id);
  const value = { ids: [...next] };
  const { error: e } = await supabase.from("site_settings").upsert({ key: REVIEWED_KEY, value }, { onConflict: "key" });
  if (e) return { ok: false, error: `${e.message} (kiểm tra quyền admin trong bảng admins)` };
  revalidateTag(REVIEWED_TAG);
  revalidatePath("/");
  revalidatePath("/heroes/[id]", "page");
  return { ok: true, ids: value.ids };
}
