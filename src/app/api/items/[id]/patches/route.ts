import { getItemPatches } from "@/lib/patches";

// Cùng nhịp với trang Cập nhật: bản mới lên trong vòng 5 phút
export const revalidate = 300;
// Lần đầu có thể phải dịch bản mới (Gemini)
export const maxDuration = 60;

export async function generateStaticParams() {
  return [];
}

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isFinite(id)) return Response.json({ error: "Sai mã trang bị" }, { status: 400 });
  return Response.json(await getItemPatches(id));
}
