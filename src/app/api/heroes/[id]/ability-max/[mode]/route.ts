import { ABILITY_MAX_MODES, getAbilityMax, type AbilityMaxMode } from "@/lib/abilityMax";
import { getHeroes } from "@/lib/deadlock";
import { onLiveSite, slowJson } from "@/lib/staticBuild";

// Mỗi lần làm mới phải đọc 15–50MB từ deadlock-api (1–2 giây CPU) → giữ 2 ngày, lần build nào cũng chép từ bản web trước (slowJson)
export const dynamic = "force-static";
export const revalidate = 172800;
// Tải + gộp phản hồi lớn có thể mất chục giây ở lần đầu
export const maxDuration = 60;

const pathOf = (p: { id: string | number; mode: string }) => `/api/heroes/${p.id}/ability-max/${p.mode}`;

export async function generateStaticParams() {
  const all = (await getHeroes()).flatMap((h) => ABILITY_MAX_MODES.map((mode) => ({ id: String(h.id), mode: mode as string })));
  return onLiveSite(all, pathOf);
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const p = await params;
  const id = Number(p.id);
  const mode = p.mode as AbilityMaxMode;
  if (!Number.isFinite(id) || !ABILITY_MAX_MODES.includes(mode)) return Response.json({ error: "Sai tham số" }, { status: 400 });
  // Lỗi thì ném ra (500) để Next không giữ kết quả hỏng; lần sau thử lại
  return slowJson(pathOf({ id, mode }), revalidate, () => getAbilityMax(id, mode));
}
