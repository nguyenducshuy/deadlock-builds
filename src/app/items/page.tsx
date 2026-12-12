import type { Metadata } from "next";
import { ItemShop } from "@/components/ItemShop";
import { StatsModeSync } from "@/components/StatsMode";
import { getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";
import { liteItem } from "@/lib/usage";
import { og } from "@/lib/seo";
import { getStatsMode } from "@/lib/statsModeServer";

// Số liệu theo chế độ trận người xem chọn (cookie) → dựng mỗi lần mở; số liệu deadlock-api vẫn cache 6 giờ
const DESC = "Toàn bộ trang bị trong shop Deadlock kèm thông số.";
export const metadata: Metadata = { title: "Trang bị", description: DESC, openGraph: og("/items", "Trang bị · Deadlock Builds", DESC) };

export default async function ItemsPage() {
  const mode = await getStatsMode();
  const [items, usage] = await Promise.all([getShopItems(), getItemUsage(undefined, mode)]);
  return (
    <div className="space-y-6">
      <StatsModeSync mode={mode} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Cửa hàng</p>
          <h1 className="font-display text-4xl text-white">Trang bị</h1>
        </div>
      </div>
      {items.length === 0 ? (
        <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">
          Không tải được danh sách trang bị từ deadlock-api. Hãy thử lại sau ít phút.
        </p>
      ) : (
        <ItemShop items={withUsage(items, usage, "").map(liteItem)} />
      )}
    </div>
  );
}
