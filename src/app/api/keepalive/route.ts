import { fetchPublishedBuilds } from "@/lib/builds";
import { getPatch, getPatchList } from "@/lib/patches";

/**
 * Vercel Cron gọi mỗi ngày (vercel.json):
 * - Đọc thử Supabase → dự án gói miễn phí không bị tạm dừng vì không có truy cập.
 * - Lấy danh sách bản cập nhật + dịch dần mọi bản từ mới nhất đổ về, kể cả khi không ai vào web.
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
    fetchPublishedBuilds({ limit: 1 }).catch(() => null),
    getPatchList().catch(() => []),
  ]);
  // Dịch dần mọi bản, từ mới nhất đổ về; phần đã dịch nằm sẵn trong cache nên lượt sau đi tiếp được xa hơn.
  // Dừng trước giới hạn thời gian của hàm, phần dở dang tiếp tục ở nền / lượt sau.
  const start = Date.now();
  const pages = patches.filter((p) => p.hasPage);
  let visited = 0;
  for (const p of pages) {
    if (Date.now() - start > 35_000) break;
    await getPatch(p.slug).catch(() => null);
    visited++;
  }
  const latest = pages[0];
  return Response.json({ ok: true, supabase: builds !== null && builds.length > 0, latestPatch: latest?.slug ?? null, visited, total: pages.length });
}
