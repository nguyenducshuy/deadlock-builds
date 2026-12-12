"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { fitBuildLayouts, importSuggestedBuilds, publishSuggestedDrafts, titleCaseBuilds } from "@/app/admin/actions";

/** Nhập các lối build đề xuất theo số liệu (bản nháp) cho các tướng chưa có build */
export function ImportSuggestedButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Nhập build đề xuất (bản nháp) cho mọi tướng (không đụng build bạn tự làm), và thay các bản nháp đề xuất cũ chưa ai sửa bằng bản mới?")) return;
          startTransition(async () => {
            const res = await importSuggestedBuilds();
            setMsg(
              res.ok
                ? `Đã tạo ${res.created} build nháp cho ${res.heroes} tướng${res.replaced ? ` (thay ${res.replaced} bản nháp cũ)` : ""}${res.skipped.length ? ` · bỏ qua ${res.skipped.length} tướng có build đề xuất đã sửa` : ""}.`
                : `Lỗi: ${res.error}`,
            );
            router.refresh();
          });
        }}
      >
        {pending ? "Đang nhập…" : "Nhập / cập nhật build đề xuất"}
      </button>
      <button
        type="button"
        className="btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Công khai mọi bản nháp build đề xuất? (build bạn tự làm không đụng)")) return;
          startTransition(async () => {
            const res = await publishSuggestedDrafts();
            setMsg(res.ok ? `Đã công khai ${res.published} build đề xuất.` : `Lỗi: ${res.error}`);
            router.refresh();
          });
        }}
      >
        Công khai build đề xuất
      </button>
      <button
        type="button"
        className="btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Viết hoa chữ cái đầu mỗi từ trong tên của mọi build?")) return;
          startTransition(async () => {
            const res = await titleCaseBuilds();
            setMsg(res.ok ? `Đã viết hoa tên ${res.changed} build.` : `Lỗi: ${res.error}`);
            router.refresh();
          });
        }}
      >
        Viết hoa tên build
      </button>
      <button
        type="button"
        className="btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Chỉnh chiều cao khung trang bị của mọi build cho vừa thẻ trang bị rồi dồn bảng lại? (nên sao lưu trước; bản nháp chưa ai sửa được bỏ qua)")) return;
          startTransition(async () => {
            const res = await fitBuildLayouts();
            setMsg(res.ok ? `Đã xếp lại khung cho ${res.changed} build${res.skipped ? ` · bỏ qua ${res.skipped} bản nháp chưa sửa` : ""}.` : `Lỗi: ${res.error}`);
            router.refresh();
          });
        }}
      >
        Xếp lại khung mọi build
      </button>
      <button
        type="button"
        className="btn"
        disabled={pending}
        onClick={() => {
          if (!confirm("Xếp gọn đẹp bảng trang bị của mọi build (giữ thứ tự khung, tự chia hàng và bề ngang, khung trong hàng cao bằng nhau)? Nên sao lưu trước; bản nháp chưa ai sửa được bỏ qua.")) return;
          startTransition(async () => {
            const res = await fitBuildLayouts("pretty");
            setMsg(res.ok ? `Đã xếp gọn đẹp ${res.changed} build${res.skipped ? ` · bỏ qua ${res.skipped} bản nháp chưa sửa` : ""}.` : `Lỗi: ${res.error}`);
            router.refresh();
          });
        }}
      >
        ✦ Xếp gọn đẹp mọi build
      </button>
      {msg && <span className="text-sm text-muted">{msg}</span>}
    </div>
  );
}
