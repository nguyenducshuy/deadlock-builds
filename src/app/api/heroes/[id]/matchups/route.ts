import { getMatchups } from "@/lib/matchups";

// Số liệu trận đổi chậm: cache 6 giờ như thống kê trang bị
export const revalidate = 21600;

// Không tạo sẵn khi build (gọi API chậm); tướng nào được mở lần đầu thì tạo rồi giữ trong cache
export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const data = await getMatchups(Number((await params).id));
  if (!data) return Response.json({ error: "Không tải được số liệu" }, { status: 502 });
  return Response.json(data);
}
