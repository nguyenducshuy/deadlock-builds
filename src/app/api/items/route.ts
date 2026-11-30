import { getShopItems } from "@/lib/deadlock";

// Danh sách trang bị shop (kèm tooltip) — tạo sẵn khi build, làm mới mỗi giờ.
// Màn chọn tướng tải file này khi người dùng cuộn tới phần "Trang bị với …".
export const revalidate = 3600;

export async function GET() {
  return Response.json(await getShopItems());
}
