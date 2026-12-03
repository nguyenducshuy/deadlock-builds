import type { Metadata } from "next";
import { ItemShop } from "@/components/ItemShop";
import { getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";
import { liteItem } from "@/lib/usage";
import { og } from "@/lib/seo";

export const revalidate = 3600;
const DESC = "Toàn bộ trang bị trong shop Deadlock kèm thông số.";
export const metadata: Metadata = { title: "Trang bị", description: DESC, openGraph: og("/items", "Trang bị · Deadlock Builds", DESC) };

export default async function ItemsPage() {
  const [items, usage] = await Promise.all([getShopItems(), getItemUsage()]);
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Cửa hàng</p>
          <h1 className="font-display text-4xl text-white">Trang bị</h1>
          <p className="mt-1 text-sm text-muted">
            {items.length} trang bị · thông số và tỉ lệ mua theo bản cập nhật mới nhất. Rê chuột (hoặc chạm) để xem nhanh, bấm vào ô để mở trang riêng của trang bị.
          </p>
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
