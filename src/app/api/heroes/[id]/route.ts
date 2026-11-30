import { getHeroes } from "@/lib/deadlock";
import { getHeroPayload } from "@/lib/heroPayload";

// Cache 5 phút như các trang công khai
export const revalidate = 300;

// Tạo sẵn cho mọi tướng khi build → bấm chọn tướng trả về ngay
export async function generateStaticParams() {
  return (await getHeroes()).map((h) => ({ id: String(h.id) }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const payload = await getHeroPayload(Number((await params).id));
  if (!payload) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  return Response.json(payload);
}
