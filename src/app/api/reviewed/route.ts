import { getHeroes } from "@/lib/deadlock";
import { getReviewedHeroIds } from "@/lib/reviewed";
import { requireData } from "@/lib/staticBuild";

// Mã các tướng có dấu V ở màn chọn tướng. Để riêng khỏi trang: admin bấm "Đã duyệt" hay công khai một build thì chỉ file nhỏ này phải làm lại.
// Nằm trong trang thì cả trăm trang tướng phải dựng lại theo, trang nào người mở kế tiếp cũng phải chờ 1–2 giây.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  const ids = await getReviewedHeroIds(await getHeroes()).catch(() => null);
  await requireData({ "danh sách build đã duyệt": ids });
  return Response.json([...(ids ?? [])]);
}
