import { getMatchups } from "@/lib/matchups";
import { parseStatsMode } from "@/lib/statsMode";

// Số liệu trận đổi chậm: cache 6 giờ như thống kê trang bị
export const revalidate = 21600;

// Không tạo sẵn khi build (gọi API chậm); tướng + chế độ trận nào được mở lần đầu thì tạo rồi giữ trong cache
export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (parseStatsMode(mode) !== mode) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const data = await getMatchups(Number(id), parseStatsMode(mode));
  if (!data) return Response.json({ error: "Không tải được số liệu" }, { status: 502 });
  return Response.json(data);
}
