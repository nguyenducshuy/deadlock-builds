import { notFound } from "next/navigation";
import { PageMode } from "@/components/StatsMode";
import { STATS_MODES, isStatsMode } from "@/lib/statsMode";

/**
 * Các trang có số liệu, dựng tĩnh sẵn cho từng chế độ trận. Người xem mở /, /meta, /heroes/haze…: next.config.ts chọn bản theo
 * cookie, đường dẫn /m/… không hiện ra. Trong thư mục này không được đọc cookie / header, nếu không mọi trang lại thành trang động.
 */
export const generateStaticParams = () => STATS_MODES.map(({ id }) => ({ mode: id }));

export default async function ModeLayout({ children, params }: { children: React.ReactNode; params: Promise<{ mode: string }> }) {
  const { mode } = await params;
  if (!isStatsMode(mode)) notFound();
  return <PageMode mode={mode}>{children}</PageMode>;
}
