import type { Metadata } from "next";
import { PatchList } from "@/components/patches/PatchList";
import { getHeroes } from "@/lib/deadlock";
import { getPatchList } from "@/lib/patches";
import { og } from "@/lib/seo";

export const revalidate = 3600;

const DESC = "Ghi chú cập nhật Deadlock: tướng, trang bị được tăng / giảm sức mạnh và các thay đổi chung.";
export const metadata: Metadata = { title: "Cập nhật", description: DESC, openGraph: og("/patches", "Cập nhật · Deadlock Builds", DESC) };

export default async function PatchesPage() {
  const [patches, heroes] = await Promise.all([getPatchList(), getHeroes()]);
  if (!patches.length) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được ghi chú cập nhật từ deadlock-api. Hãy thử lại sau ít phút.</p>;
  }
  // Chỉ liệt kê tướng có xuất hiện trong ghi chú
  const used = new Set(patches.flatMap((p) => p.heroKeys));
  const list = heroes.filter((h) => used.has(`h${h.id}`)).map((h) => ({ key: `h${h.id}`, name: h.name }));
  return <PatchList patches={patches} heroes={list} />;
}
