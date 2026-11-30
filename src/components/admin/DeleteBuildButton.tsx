"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deleteBuild } from "@/app/admin/actions";

export function DeleteBuildButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      className="btn btn-danger"
      disabled={pending}
      onClick={() => {
        if (!confirm(`Xoá vĩnh viễn build "${title}"? Không thể hoàn tác.`)) return;
        startTransition(async () => {
          const res = await deleteBuild(id);
          if (!res.ok) alert(res.error);
          router.refresh();
        });
      }}
    >
      {pending ? "Đang xoá…" : "Xoá"}
    </button>
  );
}
