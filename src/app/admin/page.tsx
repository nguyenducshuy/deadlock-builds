import { img } from "@/lib/img";
import Link from "next/link";
import { BackupButtons } from "@/components/admin/BackupButtons";
import { BuildList } from "@/components/admin/BuildList";
import { ImportSuggestedButton } from "@/components/admin/ImportSuggestedButton";
import { SyncSuggestedButton } from "@/components/admin/SyncSuggestedButton";
import { getHeroes } from "@/lib/deadlock";
import { heroPath } from "@/lib/slug";
import { createClient } from "@/lib/supabase/server";
import type { Build } from "@/lib/types";

export default async function AdminPage() {
  const supabase = await createClient();
  const [{ data, error }, heroes] = await Promise.all([
    supabase.from("builds").select("*").order("updated_at", { ascending: false }),
    getHeroes(),
  ]);
  const builds = (data as Build[]) ?? [];
  const heroById = new Map(heroes.map((h) => [h.id, h]));
  // Tướng đang có build (để chọn khi cập nhật build đề xuất)
  const builtHeroes = [...new Set(builds.map((b) => b.hero_id))]
    .map((id) => ({ id, name: heroById.get(id)?.name ?? `Hero #${id}` }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold uppercase">Quản lý build</h1>
          <p className="text-sm text-muted">Tạo và sửa build ngay trên trang của từng tướng.</p>
        </div>
        <Link href="/" className="btn btn-primary">
          + Tạo build (chọn tướng)
        </Link>
      </div>

      {error && <p role="alert" className="text-sm text-danger">Lỗi đọc database: {error.message}</p>}

      {/* Việc hàng loạt đụng tới nhiều build một lúc: gập lại, tách khỏi việc sửa hằng ngày */}
      <details className="rounded-lg border border-line bg-panel">
        <summary className="cursor-pointer px-4 py-3 font-semibold">
          Công cụ hàng loạt <span className="font-normal text-muted">· sao lưu, build đề xuất, xếp khung</span>
        </summary>
        <div className="divide-y divide-line border-t border-line">
          <section className="p-4">
            <h2 className="font-semibold">1. Sao lưu</h2>
            <p className="mb-2 text-sm text-muted">Nên tải bản sao lưu (gồm cả bản nháp) trước khi dùng các nút bên dưới; cần thì khôi phục lại từ file đó.</p>
            <BackupButtons />
          </section>
          <section className="p-4">
            <h2 className="font-semibold">2. Đẩy dữ liệu đề xuất mới</h2>
            <p className="mb-2 text-sm text-muted">Ghi bản mới (hướng dẫn, khung đồ…) vào build đề xuất đã nhập, kể cả build đã công khai.</p>
            <SyncSuggestedButton heroes={builtHeroes} />
          </section>
          <section className="p-4">
            <h2 className="mb-2 font-semibold">3. Áp dụng cho mọi build</h2>
            <ImportSuggestedButton />
          </section>
        </div>
      </details>

      <BuildList
        builds={builds.map((b) => {
          const hero = heroById.get(b.hero_id);
          return {
            id: b.id,
            title: b.title,
            published: b.is_published,
            updated: new Date(b.updated_at).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" }),
            hero: hero?.name ?? `Hero #${b.hero_id}`,
            icon: hero?.icon ? (img(hero.icon, 128) ?? null) : null,
            href: `${hero ? heroPath(hero.name) : `/heroes/${b.hero_id}`}?build=${b.id}#hero-builds`,
          };
        })}
      />
    </div>
  );
}
