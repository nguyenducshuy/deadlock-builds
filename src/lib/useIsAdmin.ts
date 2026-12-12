"use client";

import { useEffect, useState } from "react";
import { hasSupabase } from "./supabase/env";

/** Có cookie phiên Supabase (sb-…-auth-token) không: chưa đăng nhập thì khỏi tải thư viện Supabase (~130KB) */
const hasAuthCookie = () => typeof document !== "undefined" && /(?:^|;\s*)sb-[^=]*-auth-token/.test(document.cookie);

/**
 * Admin đã đăng nhập? (trang công khai cache tĩnh nên kiểm tra phía trình duyệt).
 * Chỉ để ẩn/hiện nút sửa — quyền ghi thật vẫn do RLS của Supabase chặn.
 * Thư viện Supabase chỉ tải khi có cookie đăng nhập, người xem thường không phải tải.
 */
export function useIsAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    if (!hasSupabase || !hasAuthCookie()) return;
    let alive = true;
    import("./supabase/client").then(async ({ createClient }) => {
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      if (!data.session) return;
      const { data: ok } = await supabase.rpc("is_admin");
      if (alive) setIsAdmin(Boolean(ok));
    });
    return () => {
      alive = false;
    };
  }, []);
  return isAdmin;
}
