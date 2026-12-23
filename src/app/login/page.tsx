"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { hasSupabase } from "@/lib/supabase/env";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!hasSupabase) {
    return (
      <p className="mx-auto max-w-md rounded-lg border border-line bg-panel p-4 text-sm text-muted">
        Chưa cấu hình Supabase. Thêm NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY vào biến môi
        trường rồi chạy lại.
      </p>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await createClient().auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) {
      const messages: Record<string, string> = {
        invalid_credentials: "Sai email hoặc mật khẩu.",
        email_not_confirmed: "Tài khoản chưa được xác nhận email. Vào Supabase → Authentication → Users để xác nhận.",
        user_banned: "Tài khoản đang bị khoá.",
        over_request_rate_limit: "Thử quá nhiều lần, đợi vài phút rồi thử lại.",
      };
      setError(messages[error.code ?? ""] ?? `Lỗi đăng nhập: ${error.message}${error.code ? ` (${error.code})` : ""}`);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4 rounded-lg border border-line bg-panel p-6">
      <h1 className="font-display text-2xl font-bold uppercase">Đăng nhập admin</h1>
      <label className="block space-y-1 text-sm">
        <span className="text-muted">Email</span>
        <input className="input" type="email" required autoFocus autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="block space-y-1 text-sm">
        <span className="text-muted">Mật khẩu</span>
        <input
          className="input"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      {error && <p role="alert" className="text-sm text-danger">{error}</p>}
      <button className="btn btn-primary w-full" disabled={loading}>
        {loading ? "Đang đăng nhập…" : "Đăng nhập"}
      </button>
    </form>
  );
}
