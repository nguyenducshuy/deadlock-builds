import { getCompTiers } from "@/lib/compTiers";
import { slim } from "@/lib/slim";
import { parseStatsMode } from "@/lib/statsMode";

/** Tier đội hình 6 tướng: /api/comp-tiers?co=1,2&mode=ranked (co: tướng phải có trong đội, tối đa 5) */
export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const include = [...new Set((sp.get("co") ?? "").split(",").map(Number).filter((x) => Number.isInteger(x) && x > 0))].slice(0, 5).sort((a, b) => a - b);
  const res = await getCompTiers(include, parseStatsMode(sp.get("mode")));
  if (!res) return Response.json({ error: "Không tải được số liệu từ deadlock-api" }, { status: 502 });
  return Response.json(slim(res), { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=21600" } });
}
