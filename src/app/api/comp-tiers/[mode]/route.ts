import { getCompTiers } from "@/lib/compTiers";
import { slim } from "@/lib/slim";
import { STATS_MODES, isStatsMode } from "@/lib/statsMode";

// Mọi đội hình 6 tướng đủ trận (trang Meta, tab Đội hình): file tĩnh, lỗi thì giữ bản cũ (requireData)
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

export const generateStaticParams = () => STATS_MODES.map(({ id }) => ({ mode: id }));

export async function GET(_req: Request, { params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (!isStatsMode(mode)) return Response.json({ error: "Sai chế độ trận" }, { status: 404 });
  const res = await getCompTiers(mode);
  return res ? Response.json(slim(res)) : Response.json({ error: "Không tải được số liệu từ deadlock-api" }, { status: 502 });
}
