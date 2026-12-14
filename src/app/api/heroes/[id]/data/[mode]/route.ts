import { getHeroPayload } from "@/lib/heroPayload";
import { parseStatsMode } from "@/lib/statsMode";

// Dữ liệu tướng theo chế độ trận (all / unranked / ranked).
// Không dùng ISR / tạo sẵn khi build: ISR giữ cả bản thiếu số liệu trang bị (deadlock-api chậm) → tab Trang bị trống;
// tạo sẵn 43 tướng × 3 chế độ mỗi lần deploy thì dồn hàng trăm lệnh gọi deadlock-api cùng lúc.
// Số liệu deadlock-api vẫn nằm trong cache fetch 6 giờ; phản hồi đủ số liệu thì CDN giữ 1 phút (build vừa sửa hiện nhanh), thiếu thì không giữ.
export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (parseStatsMode(mode) !== mode) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const payload = await getHeroPayload(Number(id), parseStatsMode(mode));
  if (!payload) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  const full = Object.keys(payload.usage).length > 0;
  return Response.json(payload, {
    headers: { "Cache-Control": full ? "public, s-maxage=60, stale-while-revalidate=300" : "no-store" },
  });
}
