"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { syncSuggestedBuilds } from "@/app/admin/actions";

/**
 * Đẩy bản sửa trong dữ liệu đề xuất (de-xuat-build.json) vào build đề xuất đã nhập, kể cả đã công khai.
 * Chọn một tướng để chỉ đụng tướng đó.
 */
export function SyncSuggestedButton({ heroes }: { heroes: { id: number; name: string }[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [heroId, setHeroId] = useState(0);
  const [msg, setMsg] = useState("");

  const run = () => {
    const who = heroId ? heroes.find((h) => h.id === heroId)?.name : "MỌI tướng";
    if (
      !confirm(
        `Cập nhật build đề xuất của ${who} theo dữ liệu mới nhất?\n\nGhi đè mô tả, hướng dẫn, khung đồ và thứ tự nâng kỹ năng (kể cả build đã công khai). Giữ tên, ★ và trạng thái công khai. Chỗ bạn tự sửa trong các phần đó sẽ mất. Build bạn tự làm không đụng.`,
      )
    )
      return;
    startTransition(async () => {
      const res = await syncSuggestedBuilds(heroId || undefined);
      if (!res.ok) setMsg(`Lỗi: ${res.error}`);
      else {
        const parts = [`Đã cập nhật ${res.updated.length} build`, `${res.unchanged} build đã khớp sẵn`];
        if (res.unmatched.length) parts.push(`không tìm thấy trong dữ liệu: ${res.unmatched.join(", ")}`);
        setMsg(parts.join(" · ") + ".");
      }
      router.refresh();
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        value={heroId}
        onChange={(e) => setHeroId(Number(e.target.value))}
        disabled={pending}
        aria-label="Tướng cần cập nhật build đề xuất"
        className="rounded-md border border-line bg-panel-2 px-2 py-1.5 text-sm"
      >
        <option value={0}>Mọi tướng</option>
        {heroes.map((h) => (
          <option key={h.id} value={h.id}>
            {h.name}
          </option>
        ))}
      </select>
      <button type="button" className="btn" disabled={pending} onClick={run}>
        {pending ? "Đang cập nhật…" : "Cập nhật build đã nhập"}
      </button>
      {msg && <span className="basis-full text-sm text-muted">{msg}</span>}
    </div>
  );
}
