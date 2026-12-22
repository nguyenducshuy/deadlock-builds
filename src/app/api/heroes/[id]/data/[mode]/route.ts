import { getHeroes } from "@/lib/deadlock";
import { getHeroPayload } from "@/lib/heroPayload";
import { STATS_MODES, isStatsMode } from "@/lib/statsMode";

// Dữ liệu một tướng theo chế độ trận cho màn chọn tướng: file tĩnh như trang tướng, thiếu số liệu thì giữ bản cũ (requireData)
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

export async function generateStaticParams() {
  return (await getHeroes()).flatMap((h) => STATS_MODES.map((m) => ({ id: String(h.id), mode: m.id })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string; mode: string }> }) {
  const { id, mode } = await params;
  if (!isStatsMode(mode)) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const payload = await getHeroPayload(Number(id), mode);
  return payload ? Response.json(payload) : Response.json({ error: "Không tìm thấy tướng" }, { status: 404 });
}
