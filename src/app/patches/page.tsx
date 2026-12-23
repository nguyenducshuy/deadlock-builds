import type { Metadata } from "next";
import { after } from "next/server";
import { PatchList } from "@/components/patches/PatchList";
import { getHeroes } from "@/lib/deadlock";
import { getPatch, getPatchList, withViSnippets } from "@/lib/patches";
import { og } from "@/lib/seo";

// Lúc build có đọc web đang chạy (câu AI đã dịch) nên phải ép tĩnh
export const dynamic = "force-static";
export const revalidate = 3600;
// Đủ thời gian cho việc dịch AI chạy tiếp ở nền sau khi trả trang
export const maxDuration = 60;

const DESC = "Ghi chú cập nhật Deadlock: tướng, trang bị được tăng / giảm sức mạnh và các thay đổi chung.";
export const metadata: Metadata = { title: "Cập nhật", description: DESC, openGraph: og("/patches", "Cập nhật · Deadlock Builds", DESC) };

export default async function PatchesPage() {
  const [patches, heroes] = await Promise.all([getPatchList(), getHeroes()]);
  if (!patches.length) {
    return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được ghi chú cập nhật từ deadlock-api. Hãy thử lại sau ít phút.</p>;
  }
  // Bản mới nhất: dịch sẵn bằng AI ở nền (lưu cache), người mở trang bản đó không phải chờ
  const latest = patches.find((p) => p.hasPage);
  if (latest) after(() => getPatch(latest.slug).catch(() => null));
  // Chỉ liệt kê tướng có xuất hiện trong ghi chú
  const used = new Set(patches.flatMap((p) => p.heroKeys));
  const list = heroes.filter((h) => used.has(`h${h.id}`)).map((h) => ({ key: `h${h.id}`, name: h.name }));
  return <PatchList patches={await withViSnippets(patches)} heroes={list} />;
}
