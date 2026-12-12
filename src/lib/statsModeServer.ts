import { cookies } from "next/headers";
import { STATS_MODE_COOKIE, parseStatsMode, type StatsMode } from "./statsMode";

/** Chế độ trận người xem đã chọn (cookie); mặc định Tất cả */
export async function getStatsMode(): Promise<StatsMode> {
  return parseStatsMode((await cookies()).get(STATS_MODE_COOKIE)?.value);
}
