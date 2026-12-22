import { unstable_cache } from "next/cache";
import { fetchAnalytics, STATS_BASE } from "./analytics";
import { getHero, getHeroAbilities } from "./deadlock";

import { TOP_ORDERS, type AbilityMaxBoard, type AbilityMaxMode, type AbilityMaxRow } from "./abilityMaxTypes";

export { ABILITY_MAX_MODES, type AbilityMaxMode } from "./abilityMaxTypes";

/** Mỗi kỹ năng có 4 lần nâng (mở khoá + 3 bậc): lần thứ 4 là lúc nâng tối đa */
const MAX_POINTS = 4;
/** Chia giai đoạn thành từng khoảng 3 ngày: gọi cả giai đoạn một lần thì deadlock-api trả 504 với tướng nhiều trận (vd Infernus đánh thường) */
const WINDOW = 3 * 24 * 3600;
/** Khoảng ngắn nhất còn chia đôi được khi deadlock-api vẫn báo lỗi */
const MIN_WINDOW = 6 * 3600;
/** Số khoảng tải cùng lúc: nhiều hơn thì deadlock-api hay báo "database is busy" (503) */
const PARALLEL = 4;

type Groups = Map<string, AbilityMaxRow>;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const statusOf = (e: unknown) => (e as { status?: number })?.status ?? 0;

/** Gộp một dòng {…} của ability-order-stats vào bảng theo thứ tự nâng tối đa */
function addRow(groups: Groups, basic: number[], row: string) {
  const seq = row.match(/"abilities":\[([^\]]*)\]/)?.[1];
  if (!seq) return;
  const count = new Map<number, number>();
  const maxed: number[] = [];
  for (const s of seq.split(",")) {
    const id = Number(s);
    if (!basic.includes(id)) continue;
    const n = (count.get(id) ?? 0) + 1;
    count.set(id, n);
    if (n === MAX_POINTS) maxed.push(id);
  }
  // Cần nâng tối đa ít nhất 3 kỹ năng thì thứ tự mới rõ (kỹ năng còn lại đứng cuối)
  if (maxed.length < 3) return;
  const matches = Number(row.match(/"matches":(\d+)/)?.[1]) || 0;
  if (!matches) return;
  const order = [...maxed, ...basic.filter((id) => !maxed.includes(id))].slice(0, 4);
  const key = order.join(">");
  const g = groups.get(key) ?? { order, matches: 0, wins: 0 };
  g.matches += matches;
  g.wins += Number(row.match(/"wins":(\d+)/)?.[1]) || 0;
  groups.set(key, g);
}

/**
 * Một khoảng [from, to] (giây, tính cả hai đầu). Phản hồi rất lớn (vd Abrams cả giai đoạn: ~75MB đánh thường,
 * phần lớn là mảng giờ nâng) nên đọc theo luồng: cắt từng dòng {…} ngay khi về, chỉ giữ bảng gộp vài chục dòng,
 * không đưa vào cache fetch (giới hạn 2MB).
 */
async function loadWindow(heroId: number, mode: AbilityMaxMode, basic: number[], from: number, to: number): Promise<Groups> {
  const path = `/ability-order-stats?hero_id=${heroId}&match_mode=${mode}&min_matches=1&min_unix_timestamp=${from}&max_unix_timestamp=${to}`;
  const res = await fetchAnalytics(path, "all", { cache: "no-store" }, false);
  const groups: Groups = new Map();
  // Mỗi dòng là một object phẳng (chỉ chứa mảng, không lồng object) → cắt theo cặp { }
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (value) buf += value;
    let start = buf.indexOf("{");
    while (start >= 0) {
      const end = buf.indexOf("}", start);
      if (end < 0) break;
      addRow(groups, basic, buf.slice(start, end + 1));
      start = buf.indexOf("{", end);
    }
    buf = start >= 0 ? buf.slice(start) : "";
    if (done) break;
  }
  return groups;
}

/** Như loadWindow, nhưng bận (503) thì chờ rồi thử lại; quá giờ (504) hay vẫn lỗi 5xx thì chia đôi khoảng */
async function loadWindowSafe(heroId: number, mode: AbilityMaxMode, basic: number[], from: number, to: number): Promise<Groups[]> {
  for (let attempt = 0; ; attempt++) {
    try {
      return [await loadWindow(heroId, mode, basic, from, to)];
    } catch (e) {
      const s = statusOf(e);
      if (s < 500) throw e;
      if (s === 503 && attempt < 2) {
        await sleep(3000 * (attempt + 1));
        continue;
      }
      if (to - from + 1 <= MIN_WINDOW) throw e;
      const mid = from + Math.floor((to - from) / 2);
      return [...(await loadWindowSafe(heroId, mode, basic, from, mid)), ...(await loadWindowSafe(heroId, mode, basic, mid + 1, to))];
    }
  }
}

/** Một khoảng 3 ngày đã gộp thành bảng nhỏ (vài chục dòng) để cache được */
async function windowRows(heroId: number, mode: AbilityMaxMode, basic: number[], from: number, to: number): Promise<AbilityMaxRow[]> {
  const merged: Groups = new Map();
  for (const part of await loadWindowSafe(heroId, mode, basic, from, to))
    for (const [key, r] of part) {
      const g = merged.get(key) ?? { order: r.order, matches: 0, wins: 0 };
      g.matches += r.matches;
      g.wins += r.wins;
      merged.set(key, g);
    }
  return [...merged.values()];
}

/** Khoảng đã kết thúc quá 2 ngày (trận về muộn đã đủ) thì số liệu không đổi → cache 7 ngày, lần làm mới sau chỉ tải khoảng đang chạy */
const SETTLED = 2 * 24 * 3600;
const settledWindow = unstable_cache(
  (heroId: number, mode: AbilityMaxMode, basic: number[], from: number, to: number) => windowRows(heroId, mode, basic, from, to),
  ["ability-max-window-v1"],
  { revalidate: 7 * 24 * 3600 },
);

/**
 * Lấy MỌI chuỗi nâng điểm (min_matches=1, không bỏ chuỗi hiếm) rồi gộp theo thứ tự nâng tối đa.
 * Tải từng khoảng 3 ngày (mỗi trận nằm đúng một khoảng, mốc cố định từ STATS_BASE) rồi cộng dồn.
 */
async function load(heroId: number, mode: AbilityMaxMode, basic: number[]): Promise<AbilityMaxBoard> {
  if (basic.length < 4) return { rows: [], total: 0 };
  const now = Math.floor(Date.now() / 1000);
  const windows: [number, number][] = [];
  for (let from = STATS_BASE; from <= now; from += WINDOW) windows.push([from, from + WINDOW - 1]);

  const parts: AbilityMaxRow[][] = [];
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(PARALLEL, windows.length) }, async () => {
      while (next < windows.length) {
        const [from, to] = windows[next++];
        parts.push(await (to < now - SETTLED ? settledWindow : windowRows)(heroId, mode, basic, from, to));
      }
    }),
  );

  const groups: Groups = new Map();
  for (const part of parts)
    for (const r of part) {
      const key = r.order.join(">");
      const g = groups.get(key) ?? { order: r.order, matches: 0, wins: 0 };
      g.matches += r.matches;
      g.wins += r.wins;
      groups.set(key, g);
    }
  const all = [...groups.values()];
  return {
    rows: all.sort((a, b) => b.matches - a.matches).slice(0, TOP_ORDERS),
    total: all.reduce((s, g) => s + g.matches, 0),
  };
}

/**
 * Thứ tự nâng tối đa kỹ năng của một chế độ (đánh thường / đánh rank), tách riêng để chỉ tải bảng đang xem.
 * Cùng hạn với file tĩnh /api/heroes/[id]/ability-max/[mode] (cache này nằm ngoài các lần deploy, phòng khi file chưa kịp chép sang).
 */
export const getAbilityMax = unstable_cache(
  async (heroId: number, mode: AbilityMaxMode): Promise<AbilityMaxBoard> => {
    const hero = await getHero(heroId);
    // Cả 4 kỹ năng: có tướng nâng tối đa chiêu cuối trước
    const basic = hero ? (await getHeroAbilities(hero)).slice(0, 4).map((a) => a.id) : [];
    return load(heroId, mode, basic);
  },
  ["ability-max-v4"],
  { revalidate: 2 * 24 * 3600 },
);
