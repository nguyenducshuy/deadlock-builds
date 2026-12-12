import { getHeroes } from "@/lib/deadlock";
import { getHeroPayload } from "@/lib/heroPayload";
import { STATS_MODES, parseStatsMode } from "@/lib/statsMode";

// Dữ liệu tướng theo chế độ trận (all / unranked / ranked), làm mới mỗi 5 phút như trang tướng
export const revalidate = 300;

// Tạo sẵn mọi tướng × 3 chế độ khi build → bấm đổi tướng / đổi chế độ trả về ngay, không chờ server
export async function generateStaticParams() {
  const heroes = await getHeroes();
  return heroes.flatMap((h) => STATS_MODES.map((m) => ({ id: String(h.id), mode: m.id })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (parseStatsMode(mode) !== mode) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const payload = await getHeroPayload(Number(id), parseStatsMode(mode));
  if (!payload) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  return Response.json(payload);
}
