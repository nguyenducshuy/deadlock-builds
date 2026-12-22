import { ABILITY_MAX_MODES, getAbilityMax, type AbilityMaxMode } from "@/lib/abilityMax";
import { getHeroes } from "@/lib/deadlock";
import { onLiveSite, slowJson } from "@/lib/staticBuild";

// Mỗi lần làm mới phải đọc 15–50MB từ deadlock-api (1–2 giây CPU) → giữ 7 ngày, lần build nào cũng chép từ bản web trước (slowJson)
export const dynamic = "force-static";
export const revalidate = 604800;
// Tải + gộp phản hồi lớn có thể mất chục giây ở lần đầu
export const maxDuration = 60;

const pathOf = (p: { id: string | number; mode: string }) => `/api/heroes/${p.id}/ability-max/${p.mode}`;

export async function generateStaticParams() {
  const heroes = await getHeroes();
  // Chép riêng từng chế độ: chế độ mới thêm chưa có trên web thì không làm các chế độ kia bị bỏ theo
  const found = await Promise.all(ABILITY_MAX_MODES.map((mode) => onLiveSite(heroes.map((h) => ({ id: String(h.id), mode: mode as string })), pathOf)));
  return found.flat();
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const p = await params;
  const id = Number(p.id);
  const mode = p.mode as AbilityMaxMode;
  if (!Number.isFinite(id) || !ABILITY_MAX_MODES.includes(mode)) return Response.json({ error: "Sai tham số" }, { status: 400 });
  // Lỗi thì ném ra (500) để Next không giữ kết quả hỏng; lần sau thử lại
  return slowJson(pathOf({ id, mode }), revalidate, () => getAbilityMax(id, mode));
}
