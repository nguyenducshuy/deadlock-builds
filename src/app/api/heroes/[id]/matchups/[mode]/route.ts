import { getHeroes } from "@/lib/deadlock";
import { getMatchups } from "@/lib/matchups";
import { requireData } from "@/lib/staticBuild";
import { STATS_MODES, isStatsMode } from "@/lib/statsMode";

// Tab Counter / Duo của một tướng: file tĩnh, thiếu số liệu thì giữ bản cũ (requireData)
export const dynamic = "force-static";
export const revalidate = 10800;
export const maxDuration = 60;

export async function generateStaticParams() {
  return (await getHeroes()).flatMap((h) => STATS_MODES.map((m) => ({ id: String(h.id), mode: m.id })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (!isStatsMode(mode)) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const hero = (await getHeroes()).find((h) => h.id === Number(id));
  if (!hero) return Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
  const data = await getMatchups(hero.id, mode);
  await requireData({
    [`counter của ${hero.name}`]: data?.counters.length,
    [`đi đường của ${hero.name}`]: data?.laneWins.length,
    [`cặp đi chung của ${hero.name}`]: data?.bestDuos.length,
    [`biểu đồ cặp của ${hero.name}`]: data?.chart.length,
  });
  return data ? Response.json(data) : Response.json({ error: "Không tải được số liệu" }, { status: 502 });
}
