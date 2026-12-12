import { ABILITY_MAX_MODES, getAbilityMax, type AbilityMaxMode } from "@/lib/abilityMax";

// Mỗi lần làm mới phải tải lại cả chục MB từ deadlock-api → cache 12 giờ, chỉ tạo khi có người mở tab Kỹ năng
export const revalidate = 43200;
// Tải + gộp phản hồi lớn có thể mất chục giây ở lần đầu
export const maxDuration = 60;

export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const p = await params;
  const id = Number(p.id);
  const mode = p.mode as AbilityMaxMode;
  if (!Number.isFinite(id) || !ABILITY_MAX_MODES.includes(mode)) return Response.json({ error: "Sai tham số" }, { status: 400 });
  // Lỗi thì ném ra (500) để Next không cache kết quả hỏng; lần sau thử lại
  return Response.json(await getAbilityMax(id, mode));
}
