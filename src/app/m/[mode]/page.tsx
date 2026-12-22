import { HeroExplorer } from "@/components/HeroExplorer";
import { LoadFailed } from "@/components/LoadFailed";
import { getExplorerData } from "@/lib/explorerData";
import { parseStatsMode } from "@/lib/statsMode";

// Trang tĩnh: mở là có ngay, quá 12 giờ (nhịp của các bảng số liệu) thì lượt mở kế tiếp làm mới ở nền
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

/** Trang chủ: màn chọn tướng như trong game */
export default async function HomePage({ params }: { params: Promise<{ mode: string }> }) {
  const mode = parseStatsMode((await params).mode);
  const data = await getExplorerData(undefined, mode);
  if (!data) return <LoadFailed what="danh sách tướng" />;
  return <HeroExplorer heroes={data.tiles} initial={data.initial} mode={mode} />;
}
