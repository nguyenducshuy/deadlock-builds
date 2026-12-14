import { getAnalytics, getHeroes, getItemStatsByHero, getItemUsage, withAnalyticsWait } from "@/lib/deadlock";
import { getMatchups } from "@/lib/matchups";
import { getCompTiers } from "@/lib/compTiers";
import { getLaneVs } from "@/lib/laneVs";
import { getDuos, getMeta, LANE_ALL } from "@/lib/meta";
import { parseStatsMode, type StatsMode } from "@/lib/statsMode";

/**
 * Tải trước các bảng nặng của deadlock-api để người xem không phải là người kích hoạt lần tải chậm (cache trống sau deploy,
 * sang khoảng 3 ngày mới của bảng đi đường, máy chủ mới…). GitHub Actions gọi định kỳ và ngay sau mỗi lần deploy
 * (.github/workflows/warm-cache.yml): /api/warm?part=core|matchups|tool&mode=all|unranked|ranked,
 * và /api/warm?part=heroes&mode=…&from=N: tab Counter / Duo từng tướng, làm từng tướng tới gần hết giờ rồi trả `next` để gọi tiếp.
 * Bảng đã có cache thì trả ngay, không gọi deadlock-api → gọi nhiều lần cũng không tốn thêm.
 */
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Chờ tối đa chừng này mỗi bảng (thay vì 12 giây khi dựng trang); quá thì bảng vẫn tải tiếp ở nền, lượt sau đi tiếp */
const WAIT = 45_000;

const nonEmpty = (v: unknown) => (Array.isArray(v) ? v.length > 0 : v instanceof Map ? v.size > 0 : v != null && typeof v === "object" ? Object.keys(v).length > 0 : v != null);

const PARTS: Record<string, (mode: StatsMode) => Record<string, () => Promise<unknown>>> = {
  // Trang chủ, trang tướng, Meta, tab Trang bị, trang trang bị
  core: (mode) => ({
    // Bảng đi đường mọi cặp tải trước, riêng một mục để biết đã xong chưa (getMeta vẫn chạy được khi thiếu nó)
    lane: () => getAnalytics(LANE_ALL, mode),
    meta: () => getMeta(mode),
    itemsByHero: () => getItemStatsByHero(mode),
    itemsAll: () => getItemUsage(undefined, mode),
  }),
  // Tab Counter / Duo của mọi tướng (bảng chung; bảng đi đường mọi cặp đã nằm trong core)
  matchups: (mode) => ({
    counter: () => getAnalytics("/hero-counter-stats?same_lane_filter=false", mode),
    synergyLane: () => getAnalytics("/hero-synergy-stats", mode),
    synergy: () => getAnalytics("/hero-synergy-stats?same_lane_filter=false", mode),
    duos: () => getDuos(mode),
  }),
  // Trang Tool: tier đội hình, đi đường theo từng đường
  tool: (mode) => ({
    compTiers: () => getCompTiers([], mode),
    laneVs: () => getLaneVs([], [], mode),
  }),
};

/** Phần "heroes" dừng nhận tướng mới sau chừng này (giới hạn hàm 60 giây) */
const HERO_BUDGET = 35_000;

async function warmHeroes(mode: StatsMode, from: number) {
  const heroes = await getHeroes();
  const started = Date.now();
  const done: Record<number, boolean> = {};
  let i = Math.max(0, from);
  for (; i < heroes.length && Date.now() - started < HERO_BUDGET; i++) {
    const m = await getMatchups(heroes[i].id, mode).catch(() => null);
    done[heroes[i].id] = !!m && m.laneWins.length > 0;
  }
  return { ok: Object.values(done).every(Boolean), part: "heroes", mode, ms: Date.now() - started, next: i < heroes.length ? i : null, done };
}

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const part = sp.get("part") ?? "";
  const mode = parseStatsMode(sp.get("mode"));
  if (part === "heroes") {
    const res = await withAnalyticsWait(WAIT, () => warmHeroes(mode, Number(sp.get("from")) || 0));
    return Response.json(res, { headers: { "Cache-Control": "no-store" } });
  }
  const tasks = PARTS[part]?.(mode);
  if (!tasks) return Response.json({ error: `part phải là ${[...Object.keys(PARTS), "heroes"].join(" | ")}` }, { status: 400 });

  const started = Date.now();
  const result = await withAnalyticsWait(WAIT, async () =>
    Object.fromEntries(
      await Promise.all(
        Object.entries(tasks).map(async ([name, run]) => {
          const t = Date.now();
          const ok = await run().then(nonEmpty, () => false);
          return [name, { ok, ms: Date.now() - t }] as const;
        }),
      ),
    ),
  );
  const ok = Object.values(result).every((r) => r.ok);
  return Response.json({ ok, part, mode, ms: Date.now() - started, result }, { headers: { "Cache-Control": "no-store" } });
}
