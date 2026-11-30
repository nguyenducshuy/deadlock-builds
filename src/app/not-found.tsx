import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-display text-3xl font-bold uppercase">Không tìm thấy</h1>
      <p className="mt-2 text-muted">Trang này không tồn tại hoặc build chưa được công khai.</p>
      <Link href="/" className="btn mt-6">
        Về trang chủ
      </Link>
    </div>
  );
}
