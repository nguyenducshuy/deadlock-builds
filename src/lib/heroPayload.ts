import { getPublishedBuilds } from "./builds";
import { getItemUsage } from "./deadlock";
import { getHeroDetail } from "./heroDetail";
import type { HeroPayload } from "./types";

/** Toàn bộ dữ liệu khi chọn một tướng: chi tiết + build + tỉ lệ mua/thắng trang bị */
export async function getHeroPayload(heroId: number): Promise<HeroPayload | null> {
  const [detail, builds, usage] = await Promise.all([
    getHeroDetail(heroId),
    getPublishedBuilds({ heroId }),
    getItemUsage(heroId),
  ]);
  if (!detail) return null;
  return { detail, builds, usage: Object.fromEntries(usage) };
}
