"use client";

import { useEffect, useState } from "react";
import { createClient } from "./supabase/client";
import { hasSupabase } from "./supabase/env";

/**
 * Admin đã đăng nhập? (trang công khai cache tĩnh nên kiểm tra phía trình duyệt).
 * Chỉ để ẩn/hiện nút sửa — quyền ghi thật vẫn do RLS của Supabase chặn.
 */
export function useIsAdmin() {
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
  return isAdmin;
}
