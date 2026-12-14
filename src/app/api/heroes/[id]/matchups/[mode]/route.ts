import { getMatchups } from "@/lib/matchups";
import { parseStatsMode } from "@/lib/statsMode";

// Không dùng ISR: ISR giữ cả phản hồi lỗi / thiếu số liệu suốt thời gian revalidate (6 giờ).
// Số liệu deadlock-api vẫn nằm trong cache fetch 6 giờ; phản hồi đủ số liệu thì CDN giữ 6 giờ, thiếu thì không giữ.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const FULL = "public, s-maxage=21600, stale-while-revalidate=86400";
// Thiếu phần nào (deadlock-api lỗi / chậm): giữ rất ngắn để lượt sau lấy bản đủ khi cache đã được điền ở nền
const PARTIAL = "public, s-maxage=60";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (parseStatsMode(mode) !== mode) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const data = await getMatchups(Number(id), parseStatsMode(mode));
  if (!data) return Response.json({ error: "Không tải được số liệu" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  const full = data.counters.length > 0 && data.laneWins.length > 0 && data.bestDuos.length > 0 && data.chart.length > 0;
  return Response.json(data, { headers: { "Cache-Control": full ? FULL : PARTIAL } });
}
