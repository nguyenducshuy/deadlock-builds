"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { deleteHiddenBuilds, exportBuilds, restoreBuilds } from "@/app/admin/actions";
import type { BuildInput } from "@/lib/types";

/** Tải toàn bộ build (cả bản nháp) về thành file JSON, và khôi phục lại từ file đó */
export function BackupButtons() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  /** Tải toàn bộ build về máy; trả về danh sách build đã tải (null nếu lỗi) */
  const saveBackup = async () => {
    const res = await exportBuilds();
    if (!res.ok) {
      setMsg(`Lỗi: ${res.error}`);
      return null;
    }
    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}-${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}`;
    const blob = new Blob([JSON.stringify({ taken_at: now.toISOString(), count: res.builds.length, builds: res.builds }, null, 1)], {
      type: "application/json",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `sao-luu-build-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    return res.builds;
  };

  const download = () =>
    startTransition(async () => {
      const builds = await saveBackup();
      if (builds) setMsg(`Đã tải bản sao lưu ${builds.length} build.`);
    });

  /** Dọn build thừa: tải sao lưu trước, rồi xoá hẳn mọi build đang ẩn */
  const purgeHidden = () =>
    startTransition(async () => {
      const builds = await saveBackup();
      if (!builds) return;
      const hidden = builds.filter((b) => !b.is_published);
      if (!hidden.length) return setMsg("Không có build nào đang ẩn.");
      if (
        !confirm(
          `Xoá hẳn ${hidden.length} build đang ẩn?\n\nĐã tải bản sao lưu toàn bộ build về máy. Muốn lấy lại thì dùng "Khôi phục từ file…" với file đó. Build đang công khai không bị đụng.`,
        )
      )
        return setMsg("Đã huỷ, chưa xoá gì.");
      const res = await deleteHiddenBuilds();
      setMsg(res.ok ? `Đã xoá ${res.deleted} build ẩn.` : `Lỗi: ${res.error}`);
      router.refresh();
    });

  const restore = async (file: File) => {
    let rows: (BuildInput & { id?: string })[];
    let takenAt = "";
    try {
      const j = JSON.parse(await file.text());
      rows = Array.isArray(j) ? j : j.builds;
      takenAt = j.taken_at ? new Date(j.taken_at).toLocaleString("vi-VN") : "";
      if (!Array.isArray(rows)) throw new Error();
    } catch {
      return setMsg("Lỗi: file không phải bản sao lưu build.");
    }
    if (
      !confirm(
        `Khôi phục ${rows.length} build từ "${file.name}"${takenAt ? ` (sao lưu lúc ${takenAt})` : ""}?\n\nMọi build có trong file sẽ trở về đúng nội dung trong file (kể cả trạng thái công khai); build đã xoá sẽ được tạo lại. Build tạo sau lần sao lưu không bị đụng.`,
      )
    )
      return;
    startTransition(async () => {
      const res = await restoreBuilds(rows);
      setMsg(res.ok ? `Đã khôi phục ${res.restored} build.` : `Lỗi: ${res.error}`);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn" disabled={pending} onClick={download}>
        {pending ? "Đang xử lý…" : "Tải bản sao lưu"}
      </button>
      <button type="button" className="btn" disabled={pending} onClick={() => fileRef.current?.click()}>
        Khôi phục từ file…
      </button>
      <button type="button" className="btn btn-danger" disabled={pending} onClick={purgeHidden}>
        Xoá build đang ẩn…
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f) restore(f);
        }}
      />
      {msg && <span className="basis-full text-sm text-muted">{msg}</span>}
    </div>
  );
}
