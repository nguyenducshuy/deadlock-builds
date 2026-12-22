import { getHeroes } from "@/lib/deadlock";
import { getHeroPatches } from "@/lib/patches";
import { slowJson } from "@/lib/staticBuild";

// Cùng nhịp với trang Cập nhật: bản mới lên trong vòng 5 phút. Lúc build thì chép từ bản web trước (đã có phần AI dịch, xem slowJson)
export const dynamic = "force-static";
export const revalidate = 300;
// Lần đầu có thể phải dịch bản mới (Gemini)
export const maxDuration = 60;

export async function generateStaticParams() {
  return (await getHeroes()).map((h) => ({ id: String(h.id) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isFinite(id)) return Response.json({ error: "Sai mã tướng" }, { status: 400 });
  return slowJson(`/api/heroes/${id}/patches`, revalidate, () => getHeroPatches(id));
}
