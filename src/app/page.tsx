import { HeroExplorer } from "@/components/HeroExplorer";
import { StatsModeSync } from "@/components/StatsMode";
import { getExplorerData } from "@/lib/explorerData";
import { getStatsMode } from "@/lib/statsModeServer";

// Số liệu theo chế độ trận người xem chọn (cookie) → dựng mỗi lần mở; số liệu deadlock-api vẫn cache 6 giờ

/** Trang chủ: màn chọn tướng như trong game */
export default async function HomePage() {
  const mode = await getStatsMode();
  const data = await getExplorerData(undefined, mode);
  if (!data) {
    return (
      <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">
        Không tải được danh sách tướng từ deadlock-api. Hãy thử lại sau ít phút.
      </p>
    );
  }
  // key: đổi chế độ thì dựng lại màn chọn tướng với số liệu mới
  return (
    <>
      <StatsModeSync mode={mode} />
      <HeroExplorer key={mode} heroes={data.tiles} initial={data.initial} mode={mode} />
    </>
  );
}
