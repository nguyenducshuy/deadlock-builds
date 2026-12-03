import { getPublishedBuilds } from "@/lib/builds";
import { getPatch, getPatchList } from "@/lib/patches";

/**
 * Vercel Cron gọi mỗi ngày (vercel.json):
 * - Đọc thử Supabase → dự án gói miễn phí không bị tạm dừng vì không có truy cập.
 * - Lấy danh sách bản cập nhật + dịch sẵn 5 bản gần nhất, kể cả khi không ai vào web.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function GET(req: Request) {
  // Có CRON_SECRET thì Vercel gửi kèm "Bearer <secret>"; người ngoài gọi không được
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  const [builds, patches] = await Promise.all([
    getPublishedBuilds({ limit: 1 }).catch(() => null),
    getPatchList().catch(() => []),
  ]);
  // Dịch dần các bản gần đây (phần đã dịch nằm sẵn trong cache nên lần sau rất nhanh)
  const recent = patches.filter((p) => p.hasPage).slice(0, 5);
  for (const p of recent) await getPatch(p.slug).catch(() => null);
  const latest = recent[0];
  return Response.json({ ok: true, supabase: builds !== null && builds.length > 0, latestPatch: latest?.slug ?? null });
}
