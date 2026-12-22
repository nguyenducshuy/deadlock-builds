import { getPatch } from "@/lib/patches";

// Các câu AI đã dịch của một bản cập nhật (câu gốc → câu Việt). Chỉ lần build sau đọc: lúc build không với tới cache chứa bản dịch (xem patchAi.ts)
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const found = await getPatch((await params).slug, { aiWaitMs: 0 });
  return Response.json(found?.ai ?? {}, { headers: { "Cache-Control": "public, s-maxage=60" } });
}
