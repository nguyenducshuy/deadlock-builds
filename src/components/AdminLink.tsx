"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";

/**
 * Nút chỉ hiện với admin đã đăng nhập (trang công khai được cache tĩnh nên kiểm tra phía trình duyệt).
 * Quyền ghi vẫn do RLS của Supabase chặn ở database.
 */
export function AdminLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!hasSupabase) return;
    let alive = true;
    const supabase = createClient();
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) return;
      const { data: ok } = await supabase.rpc("is_admin");
      if (alive) setIsAdmin(Boolean(ok));
    });
    return () => {
      alive = false;
    };
  }, []);

  if (!isAdmin) return null;
  return (
    <Link href={href} className="btn btn-primary">
      {children}
    </Link>
  );
}
