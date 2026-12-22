/** Thay cho cả trang khi lúc build không tải được dữ liệu (web đang chạy thì giữ bản cũ, xem requireData ở src/lib/staticBuild.ts) */
export function LoadFailed({ what }: { what: string }) {
  return <p className="rounded-xl border border-line bg-panel p-4 text-sm text-muted">Không tải được {what} từ deadlock-api. Hãy thử lại sau ít phút.</p>;
}
