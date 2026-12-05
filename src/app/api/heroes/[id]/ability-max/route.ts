import { getAbilityMax } from "@/lib/abilityMax";

// Số liệu trận đổi chậm: cache 6 giờ như thống kê trang bị
export const revalidate = 21600;

export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isFinite(id)) return Response.json({ error: "Sai mã tướng" }, { status: 400 });
  return Response.json(await getAbilityMax(id));
}
