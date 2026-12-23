"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setPublished } from "@/app/admin/actions";

/** Nhãn trạng thái build ở trang admin: bấm để chuyển Công khai ⇄ Bản nháp */
export function PublishToggle({ id, published }: { id: string; published: boolean }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      title={published ? "Bấm để chuyển về bản nháp" : "Bấm để công khai"}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const res = await setPublished(id, !published);
          if (!res.ok) alert(res.error);
          router.refresh();
        })
      }
      className={`rounded px-2.5 py-1 text-xs font-semibold transition hover:opacity-80 disabled:opacity-50 ${
        published ? "bg-vitality/15 text-vitality" : "bg-panel-2 text-muted"
      }`}
    >
      {pending ? "…" : published ? "Công khai" : "Bản nháp"}
    </button>
  );
}
