import type { Metadata } from "next";
import { MetaView } from "@/components/MetaView";
import { StatsModeSync } from "@/components/StatsMode";
import { getStatsSince } from "@/lib/deadlock";
import { getDuos, getMeta } from "@/lib/meta";
import { slim } from "@/lib/slim";
import { getStatsMode } from "@/lib/statsModeServer";

// Số liệu theo chế độ trận người xem chọn (cookie) → dựng mỗi lần mở; số liệu deadlock-api vẫn cache 6 giờ

export const metadata: Metadata = {
  title: "Meta",
  description: "Tier tướng, souls và sát thương đi đường, chỉ số trung bình mỗi trận của mọi tướng Deadlock (từ bản 26-11-2026, chọn xem trận rank, đánh thường hoặc tất cả).",
};

export default async function MetaPage() {
  const mode = await getStatsMode();
  const [heroes, duos, since] = await Promise.all([getMeta(mode), getDuos(mode), getStatsSince()]);
  if (!heroes) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>;
  }
  const label = new Date(since * 1000).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  return (
    <>
      <StatsModeSync mode={mode} />
      <MetaView heroes={slim(heroes)} duos={slim(duos)} since={label} mode={mode} />
    </>
  );
}
