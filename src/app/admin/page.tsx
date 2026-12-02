import { img } from "@/lib/img";
import Link from "next/link";
import { BackupButtons } from "@/components/admin/BackupButtons";
import { DeleteBuildButton } from "@/components/admin/DeleteBuildButton";
import { ImportSuggestedButton } from "@/components/admin/ImportSuggestedButton";
import { PublishToggle } from "@/components/admin/PublishToggle";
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
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold uppercase">Tất cả build ({builds.length})</h1>
        <div className="flex flex-wrap items-center gap-2">
          <ImportSuggestedButton />
          <Link href="/" className="btn btn-primary">
            + Tạo build (chọn tướng)
          </Link>
        </div>
      </div>

      <div className="mb-4 rounded-lg border border-line bg-panel p-3">
        <p className="mb-2 text-sm text-muted">
          Dữ liệu đề xuất vừa được sửa (hướng dẫn, khung đồ…)? Đẩy bản mới vào build đề xuất đã nhập, kể cả build đã công khai.
        </p>
        <SyncSuggestedButton heroes={builtHeroes} />
      </div>

      <div className="mb-4 rounded-lg border border-line bg-panel p-3">
        <p className="mb-2 text-sm text-muted">
          Sao lưu toàn bộ build (cả bản nháp) thành file JSON trước khi cập nhật hàng loạt; cần thì khôi phục lại từ file đó.
        </p>
        <BackupButtons />
      </div>

      {error && <p className="mb-4 text-sm text-danger">Lỗi đọc database: {error.message}</p>}

      {builds.length === 0 ? (
        <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">Chưa có build nào.</p>
      ) : (
        <div className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
          {builds.map((b) => {
            const hero = heroById.get(b.hero_id);
            return (
              <div key={b.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                {hero?.icon ? (
                  <img src={img(hero.icon, 128)} alt="" className="h-10 w-10 rounded bg-panel-2" />
                ) : (
                  <div className="h-10 w-10 rounded bg-panel-2" />
                )}
                {/* Điện thoại: tên build chiếm cả hàng, trạng thái + nút xuống hàng dưới */}
                <div className="min-w-0 flex-1 basis-[calc(100%-52px)] sm:basis-auto">
                  <div className="truncate font-medium">{b.title}</div>
                  <div className="text-xs text-muted">
                    {hero?.name ?? `Hero #${b.hero_id}`} · {new Date(b.updated_at).toLocaleString("vi-VN")}
                  </div>
                </div>
                <PublishToggle id={b.id} published={b.is_published} />
                <div className="flex gap-2">
                  <Link href={`${hero ? heroPath(hero.name) : `/heroes/${b.hero_id}`}#hero-builds`} className="btn">
                    Sửa
                  </Link>
                  <DeleteBuildButton id={b.id} title={b.title} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
