import { getComp } from "@/lib/comp";
import { parseStatsMode } from "@/lib/statsMode";

/** "1,2,3" → [1, 2, 3] (sắp xếp, tối đa 6 tướng mỗi bên) */
const ids = (v: string | null) =>
  [...new Set((v ?? "").split(",").map(Number).filter((x) => Number.isInteger(x) && x > 0))].slice(0, 6).sort((a, b) => a - b);

/** Đội hình đấu đội hình: /api/comp?ta=1,2,3&dich=4,5&mode=ranked (mode: all · unranked · ranked) */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const ally = ids(sp.get("ta"));
  const enemy = ids(sp.get("dich"));
  if (!ally.length && !enemy.length) return Response.json({ error: "Chọn ít nhất 1 tướng" }, { status: 400 });
  if (ally.some((id) => enemy.includes(id))) return Response.json({ error: "Một tướng không thể ở cả hai bên" }, { status: 400 });
  const comp = await getComp(ally, enemy, parseStatsMode(sp.get("mode")));
  if (!comp) return Response.json({ error: "Không tải được số liệu từ deadlock-api" }, { status: 502 });
  // Thiếu số liệu ở ô nào đó (nguồn lỗi tạm): không giữ, lần sau hỏi lại
  if (comp.partial) return Response.json(comp, { headers: { "Cache-Control": "no-store" } });
  // Số liệu đổi chậm: cache ở CDN 1 giờ (deadlock-api cũng cache 1 giờ)
  return Response.json(comp, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=21600" } });
}
