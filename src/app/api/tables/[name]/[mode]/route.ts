import { building, keepAge } from "@/lib/staticBuild";
import { STATS_MODES, parseStatsMode } from "@/lib/statsMode";
import { LANE_MODES, makeTable } from "@/lib/tableData";
import { TABLES, toTable } from "@/lib/tables";

// File tĩnh của từng bảng số liệu (xem src/lib/tables.ts), làm mới mỗi 12 giờ ở nền. Lấy số mới bị lỗi thì ném ra: Vercel giữ bản cũ
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(TABLES).flatMap((name) => (TABLES[name].daily ? LANE_MODES : STATS_MODES.map((m) => m.id)).map((mode) => ({ name, mode })));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string; mode: string }> }) {
  const { name, mode } = await params;
  const table = await makeTable(name, parseStatsMode(mode)).catch((e) => {
    if (!building) throw e;
    console.error(`[bảng ${name}/${mode}]`, e);
    return toTable(name, [], 0);
  });
  // Bản chép từ lần deploy trước: sống nốt phần hạn còn lại; chưa lấy được số liệu (at = 0): lượt gọi kế tiếp lấy lại
  if (building) await keepAge(table.at, revalidate);
  return Response.json(table);
}
