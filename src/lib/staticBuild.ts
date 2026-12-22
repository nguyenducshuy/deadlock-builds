import { unstable_cache } from "next/cache";
import { readSite, readTable, tableUrl } from "./tables";

/** Đang chạy `next build` (dựng sẵn trang và JSON tĩnh) */
export const building = process.env.NEXT_PHASE === "phase-production-build";

/** Trang / JSON đang dựng chỉ sống chừng này giây rồi được làm mới (Next lấy hạn ngắn nhất trong những gì trang có dùng làm hạn của trang) */
export const expireIn = (seconds: number) => unstable_cache(async () => true, ["expire-in", String(seconds)], { revalidate: seconds })();

/**
 * Bản chép từ web đang chạy lúc build: chỉ sống nốt phần hạn còn lại của bản gốc (`at`: giây Unix lúc lấy số liệu; làm tròn 5 phút),
 * nếu không thì cứ deploy liên tục là số liệu không bao giờ được làm mới. Đã quá hạn thì lượt mở đầu tiên sau deploy làm mới.
 */
export const keepAge = (at: number, maxAge: number) => {
  const left = maxAge - (Date.now() / 1000 - at);
  return expireIn(left > 300 ? Math.floor(left / 300) * 300 : 60);
};

/**
 * Trang / JSON tĩnh đang dựng cần đủ các phần này (`{ tên phần: có hay không }`). Thiếu phần nào:
 * - Web đang chạy: ném lỗi → Vercel giữ nguyên bản tốt gần nhất cho người xem và lần sau dựng lại, không thay bằng bản thiếu.
 * - Lúc build chưa có bản nào để giữ → vẫn dựng bản thiếu nhưng chỉ sống 1 phút.
 */
export async function requireData(parts: Record<string, unknown>) {
  const missing = Object.keys(parts).filter((k) => !parts[k]);
  if (!missing.length) return;
  console.warn(`Thiếu số liệu: ${missing.join(", ")}`);
  if (!building) throw new Error(`Thiếu số liệu: ${missing.join(", ")}`);
  await expireIn(60);
}

// ---------- JSON tính lâu, chỉ tính khi có người mở (tab Kỹ năng, tab Cập nhật) ----------
//
// File tĩnh mất theo mỗi lần deploy, người mở đầu tiên sau đó lại phải chờ → lúc build chép từ bản web đang chạy sang.

/** Bản web đang chạy đã có các file tĩnh kiểu này chưa (lần deploy đầu tiên thì chưa) */
let siteReady: Promise<boolean> | undefined;

/** Đọc bản đang có trên web; web chưa có thì nó bắt đầu tính, mình chỉ chờ vài giây rồi coi như chưa có */
async function liveCopy(path: string, version: number) {
  siteReady ??= readTable(tableUrl("heroes", "all")).then(Boolean);
  const live = (await siteReady) ? await readSite(path, 4_000) : null;
  return live?.headers.get("x-data-version") === String(version) ? { data: live.data, at: Number(live.headers.get("x-data-at")) } : null;
}

/**
 * Dùng trong generateStaticParams của route tính quá lâu để làm lúc build: chỉ dựng những đường dẫn chép được từ web đang chạy,
 * còn lại chờ có người mở. Thiếu nhiều (vd vừa đổi version) thì thôi, khỏi kéo dài lần build.
 */
export async function onLiveSite<T>(list: T[], pathOf: (x: T) => string, version = 1): Promise<T[]> {
  if (!building) return [];
  const found: T[] = [];
  let next = 0;
  let missing = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (next < list.length && missing < 16) {
        const x = list[next++];
        if (await liveCopy(pathOf(x), version)) found.push(x);
        else missing++;
      }
    }),
  );
  return found;
}

/**
 * Nội dung route JSON kiểu này. `path`: đường dẫn của chính nó; `maxAge`: đúng bằng revalidate của route; `version`: đổi cấu trúc JSON thì tăng.
 * Lúc build không chép được thì tính tại chỗ, nhưng chỉ sống 1 phút (tab Cập nhật: lúc build không nhờ AI dịch).
 * Đừng trả mã lỗi lúc build: chỉ cần một đường dẫn lỗi là Next không coi cả route là file tĩnh nữa, lần mở nào cũng phải tính lại.
 */
export async function slowJson(path: string, maxAge: number, make: () => Promise<unknown>, version = 1): Promise<Response> {
  // Giờ tính chỉ ghi cho JSON giữ lâu: JSON làm mới liên tục mà ghi giờ thì nội dung y nguyên vẫn bị Vercel tính là một lần ghi mới
  const reply = (data: unknown, at: number) =>
    Response.json(data, { headers: { "x-data-version": String(version), ...(maxAge > 3600 && { "x-data-at": String(at) }) } });
  const live = building ? await liveCopy(path, version) : null;
  if (live) {
    await keepAge(live.at, maxAge);
    return reply(live.data, live.at);
  }
  const data = await make();
  if (building) await expireIn(60);
  return reply(data, Math.floor(Date.now() / 1000));
}
