import { getHeroBuilds } from "./builds";
import { getHeroes, getItemUsage } from "./deadlock";
import { getHeroDetail } from "./heroDetail";
import { requireData } from "./staticBuild";
import type { StatsMode } from "./statsMode";
import type { HeroPayload } from "./types";

/** Toàn bộ dữ liệu khi chọn một tướng: chi tiết + build + tỉ lệ mua/thắng trang bị. null khi không có tướng này */
export async function getHeroPayload(heroId: number, mode: StatsMode): Promise<HeroPayload | null> {
  const [detail, builds, usage] = await Promise.all([getHeroDetail(heroId), getHeroBuilds(heroId).catch(() => null), getItemUsage(heroId, mode)]);
  if (!detail) {
    // Có tướng này mà không dựng được chi tiết là do nguồn lỗi, không phải sai mã tướng
    const heroes = await getHeroes();
    await requireData({ "danh sách tướng": heroes.length, "chi tiết tướng": !heroes.some((h) => h.id === heroId) });
    return null;
  }
  await requireData({
    [`kỹ năng của ${detail.hero.name}`]: detail.abilities.length,
    [`build của ${detail.hero.name}`]: builds,
    [`trang bị của ${detail.hero.name}`]: usage.size,
  });
  return { detail, builds: builds ?? [], usage: Object.fromEntries(usage) };
}
