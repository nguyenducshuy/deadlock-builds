import { HeroExplorer } from "@/components/HeroExplorer";
import { getExplorerData } from "@/lib/explorerData";

export const revalidate = 300;

/** Trang chủ: màn chọn tướng như trong game */
export default async function HomePage() {
  const data = await getExplorerData();
  if (!data) {
    return (
      <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">
        Không tải được danh sách tướng từ deadlock-api. Hãy thử lại sau ít phút.
      </p>
    );
  }
  return <HeroExplorer heroes={data.tiles} items={data.items} initial={data.initial} />;
}
