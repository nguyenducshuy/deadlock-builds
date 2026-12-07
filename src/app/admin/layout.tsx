import Link from "next/link";
import { redirect } from "next/navigation";
import { hasSupabase } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!hasSupabase) {
    return (
      <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">
        Chưa cấu hình Supabase. Xem README.md, mục &quot;Cài đặt Supabase&quot;.
      </p>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: isAdmin } = await supabase.rpc("is_admin");

  const bar = (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-panel px-4 py-2 text-sm">
      <div className="flex items-center gap-4">
        <Link href="/admin" className="font-semibold text-gold">
          Quản lý build
        </Link>
        <Link href="/admin/mau" className="font-semibold text-gold">
          Bảng màu
        </Link>
        <span className="hidden text-muted sm:inline">Tạo và sửa build ngay trên màn tướng</span>
      </div>
      <div className="flex items-center gap-3 text-muted">
        <span>{user.email}</span>
        <form action={signOut}>
          <button className="btn">Đăng xuất</button>
        </form>
      </div>
    </div>
  );

  if (!isAdmin) {
    return (
      <div>
        {bar}
        <p className="rounded-lg border border-line bg-panel p-4 text-sm text-muted">
          Tài khoản này chưa có quyền admin. Trong Supabase SQL Editor, chạy:
          <code className="mt-2 block rounded bg-ink p-2 text-xs text-text">
            insert into public.admins (user_id) values (&apos;{user.id}&apos;);
          </code>
        </p>
      </div>
    );
  }

  return (
    <div>
      {bar}
      {children}
    </div>
  );
}
