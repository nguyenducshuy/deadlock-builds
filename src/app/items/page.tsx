import type { Metadata } from "next";
import { ItemShop } from "@/components/ItemShop";
import { getShopItems } from "@/lib/deadlock";

export const revalidate = 3600;
export const metadata: Metadata = { title: "Trang bị", description: "Toàn bộ trang bị trong shop Deadlock kèm thông số." };

export default async function ItemsPage() {
  const items = await getShopItems();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase">Trang bị</h1>
        <p className="mt-1 text-sm text-muted">{items.length} trang bị trong shop, thông số theo bản cập nhật mới nhất.</p>
      </div>
      {items.length === 0 ? (
        <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">
          Không tải được danh sách trang bị từ deadlock-api. Hãy thử lại sau ít phút.
        </p>
      ) : (
        <ItemShop items={items} />
      )}
    </div>
  );
}
