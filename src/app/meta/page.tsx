import type { Metadata } from "next";
import { MetaView } from "@/components/MetaView";
import { getStatsSince } from "@/lib/deadlock";
import { getDuos, getMeta } from "@/lib/meta";

// Số liệu deadlock-api đổi chậm; gọi bảng đi đường mất ~10–15 giây nên cache lâu
export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Meta",
  description: "Tier tướng, souls và sát thương đi đường, chỉ số trung bình mỗi trận của mọi tướng Deadlock (trận rank và đánh thường từ bản 31-10-2026).",
};

export default async function MetaPage() {
  const [heroes, duos, since] = await Promise.all([getMeta(), getDuos(), getStatsSince()]);
  if (!heroes) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được số liệu từ deadlock-api. Hãy thử lại sau ít phút.</p>;
  }
  const label = new Date(since * 1000).toLocaleDateString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  return <MetaView heroes={heroes} duos={duos} since={label} />;
}
