import type { Metadata } from "next";
import { LoadFailed } from "@/components/LoadFailed";
import { MetaView } from "@/components/MetaView";
import { STATS_BASE } from "@/lib/analytics";
import { getDuos, getMeta, metaParts } from "@/lib/meta";
import { slim } from "@/lib/slim";
import { requireData } from "@/lib/staticBuild";
import { parseStatsMode } from "@/lib/statsMode";

// Trang tĩnh: mở là có ngay, quá 12 giờ (nhịp của các bảng số liệu) thì lượt mở kế tiếp làm mới ở nền
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

export const metadata: Metadata = {
  title: "Meta",
  description: "Tier tướng, souls và sát thương đi đường, chỉ số trung bình mỗi trận của mọi tướng Deadlock (từ bản 26-11-2026, chọn xem trận rank, đánh thường hoặc tất cả).",
};

export default async function MetaPage({ params }: { params: Promise<{ mode: string }> }) {
  const mode = parseStatsMode((await params).mode);
  const [heroes, duos] = await Promise.all([getMeta(mode), getDuos(mode)]);
  await requireData({ ...metaParts(heroes), "cặp đi đường": duos.length });
  if (!heroes) return <LoadFailed what="số liệu" />;
  const label = new Date(STATS_BASE * 1000).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  return <MetaView heroes={slim(heroes)} duos={slim(duos)} since={label} mode={mode} />;
}
