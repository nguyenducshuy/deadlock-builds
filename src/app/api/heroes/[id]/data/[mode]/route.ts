import { getHeroPayload } from "@/lib/heroPayload";
import { parseStatsMode } from "@/lib/statsMode";

// Dữ liệu tướng theo chế độ trận (all / unranked / ranked): mở lần đầu thì tạo rồi giữ cache 5 phút như trang tướng
export const revalidate = 300;

export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (parseStatsMode(mode) !== mode) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const payload = await getHeroPayload(Number(id), parseStatsMode(mode));
  if (!payload) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  return Response.json(payload);
}
