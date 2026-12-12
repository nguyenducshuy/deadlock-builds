import { unstable_cache } from "next/cache";
import { fetchAnalytics, getHero, getHeroAbilities } from "./deadlock";

import { TOP_ORDERS, type AbilityMaxBoard, type AbilityMaxMode, type AbilityMaxRow } from "./abilityMaxTypes";

export { ABILITY_MAX_MODES, type AbilityMaxMode } from "./abilityMaxTypes";

/** Mỗi kỹ năng có 4 lần nâng (mở khoá + 3 bậc): lần thứ 4 là lúc nâng tối đa */
const MAX_POINTS = 4;

/**
 * Lấy MỌI chuỗi nâng điểm (min_matches=1, không bỏ chuỗi hiếm) rồi gộp theo thứ tự nâng tối đa.
 * Phản hồi rất lớn (vd Abrams: ~75MB đánh thường, ~16MB rank, phần lớn là mảng giờ nâng) nên đọc theo luồng:
 * cắt từng dòng {…} ngay khi về, chỉ giữ bảng gộp vài chục dòng — không giữ cả phản hồi trong bộ nhớ,
 * không đưa vào cache fetch (giới hạn 2MB). Chỉ bảng đã gộp được cache.
 */
async function load(heroId: number, mode: AbilityMaxMode, basic: number[]): Promise<AbilityMaxBoard> {
  if (basic.length < 4) return { rows: [], total: 0 };
  const res = await fetchAnalytics(`/ability-order-stats?hero_id=${heroId}&match_mode=${mode}&min_matches=1`, "all", { cache: "no-store" });
  const groups = new Map<string, AbilityMaxRow>();
  const add = (row: string) => {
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
  };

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
      add(buf.slice(start, end + 1));
      start = buf.indexOf("{", end);
    }
    buf = start >= 0 ? buf.slice(start) : "";
    if (done) break;
  }

  const all = [...groups.values()];
  return {
    rows: all.sort((a, b) => b.matches - a.matches).slice(0, TOP_ORDERS),
    total: all.reduce((s, g) => s + g.matches, 0),
  };
}

/**
 * Thứ tự nâng tối đa kỹ năng của một chế độ (đánh thường / đánh rank), tách riêng để chỉ tải bảng đang xem.
 * Cache 12 giờ: mỗi lần làm mới phải tải lại cả chục MB từ deadlock-api.
 */
export const getAbilityMax = unstable_cache(
  async (heroId: number, mode: AbilityMaxMode): Promise<AbilityMaxBoard> => {
    const hero = await getHero(heroId);
    // Cả 4 kỹ năng: có tướng nâng tối đa chiêu cuối trước
    const basic = hero ? (await getHeroAbilities(hero)).slice(0, 4).map((a) => a.id) : [];
    return load(heroId, mode, basic);
  },
  ["ability-max-v3"],
  { revalidate: 12 * 3600 },
);
