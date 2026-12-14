import { getHeroPayload } from "@/lib/heroPayload";

// Như /api/heroes/[id]/data/[mode] (chế độ Tất cả): không ISR, CDN chỉ giữ khi đủ số liệu trang bị
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const payload = await getHeroPayload(Number((await params).id));
  if (!payload) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  const full = Object.keys(payload.usage).length > 0;
  return Response.json(payload, {
    headers: { "Cache-Control": full ? "public, s-maxage=60, stale-while-revalidate=300" : "no-store" },
  });
}
