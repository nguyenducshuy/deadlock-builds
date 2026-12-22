import type { Metadata } from "next";
import { ItemShop } from "@/components/ItemShop";
import { LoadFailed } from "@/components/LoadFailed";
import { getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";
import { liteItem } from "@/lib/usage";
import { og } from "@/lib/seo";
import { requireData } from "@/lib/staticBuild";
import { parseStatsMode } from "@/lib/statsMode";

// Trang tĩnh: mở là có ngay, quá 12 giờ (nhịp của các bảng số liệu) thì lượt mở kế tiếp làm mới ở nền
export const dynamic = "force-static";
export const revalidate = 43200;
export const maxDuration = 60;

const DESC = "Toàn bộ trang bị trong shop Deadlock kèm thông số.";
export const metadata: Metadata = { title: "Trang bị", description: DESC, openGraph: og("/items", "Trang bị · Deadlock Builds", DESC) };

export default async function ItemsPage({ params }: { params: Promise<{ mode: string }> }) {
  const mode = parseStatsMode((await params).mode);
  const [items, usage] = await Promise.all([getShopItems(), getItemUsage(undefined, mode)]);
  await requireData({ "danh sách trang bị": items.length, "số liệu trang bị": usage.size });
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Cửa hàng</p>
          <h1 className="font-display text-4xl text-white">Trang bị</h1>
        </div>
      </div>
      {items.length ? <ItemShop items={withUsage(items, usage, "").map(liteItem)} /> : <LoadFailed what="danh sách trang bị" />}
    </div>
  );
}
