import { building, expireIn } from "@/lib/staticBuild";
import { LANE_MODES, LANE_TABLES, laneDaysFile, laneRanges } from "@/lib/tableData";
import { toTable } from "@/lib/tables";

// Số liệu đi đường của một ngày / một tuần đã qua: không đổi nữa nên giữ mãi (xem src/lib/tableData.ts)
export const dynamic = "force-static";
export const revalidate = false;
export const maxDuration = 60;

export function generateStaticParams() {
  return LANE_TABLES.flatMap((name) => LANE_MODES.flatMap((mode) => laneRanges(name).map((range) => ({ name, mode, range }))));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string; mode: string; range: string }> }) {
  const { name, mode, range } = await params;
  const table = await laneDaysFile(name, mode, range).catch(async (e) => {
    if (!building) throw e;
    // Lúc build mà nguồn lỗi: ghi file trống sống 1 phút, web chạy rồi tính lại. Đừng trả mã lỗi: chỉ cần một đường dẫn lỗi
    // là Next không coi cả nhóm này là file tĩnh nữa, lần nào gọi cũng phải tính lại
    console.error(`[ngày ${name}/${mode}/${range}]`, e);
    await expireIn(60);
    return toTable(name, [], 0);
  });
  // Ngày chưa xong / sai tham số: ném lỗi, đừng để Vercel giữ mãi câu trả lời này
  if (!table) throw new Error(`Chưa có số liệu ${name}/${mode}/${range}`);
  return Response.json(table);
}
