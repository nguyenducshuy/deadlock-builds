import { getLaneVs } from "@/lib/laneVs";
import { parseStatsMode } from "@/lib/statsMode";

/** "1,2" → [1, 2]; tối đa 2 tướng mỗi bên */
const ids = (v: string | null) =>
  [...new Set((v ?? "").split(",").map(Number).filter((x) => Number.isInteger(x) && x > 0))].slice(0, 2);

/** Cặp đấu cặp theo từng đường: /api/lane-vs?ta=1,2&dich=3,4&mode=ranked (mode: all · unranked · ranked) */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const ally = ids(sp.get("ta"));
  const enemy = ids(sp.get("dich"));
  if (!ally.length && !enemy.length) return Response.json({ error: "Chọn ít nhất 1 tướng" }, { status: 400 });
  if (ally.some((id) => enemy.includes(id))) return Response.json({ error: "Một tướng không thể ở cả hai bên" }, { status: 400 });
  const lanes = await getLaneVs(ally.sort((a, b) => a - b), enemy.sort((a, b) => a - b), parseStatsMode(sp.get("mode")));
  if (!lanes) return Response.json({ error: "Không tải được số liệu từ deadlock-api" }, { status: 502 });
  // Số liệu đổi chậm: cache ở CDN 1 giờ (deadlock-api cũng cache 1 giờ)
  return Response.json({ lanes }, { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=21600" } });
}
