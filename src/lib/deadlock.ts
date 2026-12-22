import { unstable_cache } from "next/cache";
import { after } from "next/server";
import { LANE_WINDOW, STATS_BASE, fetchAnalytics, laneRows, mergeLaneRows } from "./analytics";
import { memo } from "./memo";
import { building } from "./staticBuild";
import type { StatsMode } from "./statsMode";
import { tableRows } from "./tableData";
import { tableOf } from "./tables";
import { cache } from "react";
import vi from "@/data/vi.json";
import viExtra from "@/data/vi-extra.json";
import { buildAbilityTooltip, buildItemTooltip } from "./tooltip";
import type { AbilityRef, Hero, Item, Slot, UsageStat } from "./types";

/** Bản Việt hoá (sinh bởi scripts/build-vi.mjs). Tên tướng giữ tiếng Anh giống trong game. */
/** Tên trong gói Việt hoá + tên kỹ năng tướng mới gói chưa có (src/data/vi-extra.json) */
const VI_NAMES = { ...(viExtra.abilities as Record<string, string>), ...(vi.names as Record<string, string>) };
const VI_QUIPS = vi.quips as Record<string, string>;
const VI_ROLES = vi.roles as Record<string, string>;
const VI_HEROES = vi.heroes as Record<string, { tags?: string[]; playstyle?: string; lore?: string }>;

/**
 * Dữ liệu tướng / item / skill lấy từ API công khai deadlock-api (phần assets).
 * Mọi trường đều được đọc phòng thủ, vì API có thể đổi tên trường giữa các patch.
 *
 * Mỗi response phải < 2MB để Next.js cache được, nên không gọi /items (6,5MB):
 * trang bị lấy qua /items/by-type/upgrade, kỹ năng lấy theo từng tướng.
 */
const BASE = (process.env.DEADLOCK_ASSETS_URL || "https://api.deadlock-api.com/v1/assets").replace(/\/$/, "");
/** Bằng nhịp làm mới của trang: đặt ngắn hơn thì mọi trang có dùng cũng phải dựng lại dày theo */
const REVALIDATE_SECONDS = 10800;

type Raw = Record<string, unknown>;

const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const obj = (v: unknown): Raw => (v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {});

function pickImage(source: Raw, preferred: string[]): string | null {
  for (const key of preferred) {
    const v = str(source[key]);
    if (v.startsWith("http")) return v;
  }
  for (const v of Object.values(source)) {
    if (typeof v === "string" && v.startsWith("http") && /\.(png|webp|jpe?g|svg)$/i.test(v)) return v;
  }
  return null;
}

function stripHtml(s: string) {
  return s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/\n{3,}/g, "\n\n").trim();
}

/** `cacheRaw: false` khi response > 2MB: khi đó cache kết quả đã xử lý bằng unstable_cache */
async function getJson(path: string, { cacheRaw = true } = {}): Promise<unknown> {
  try {
    const res = await fetch(
      `${BASE}${path}`,
      cacheRaw ? { next: { revalidate: REVALIDATE_SECONDS } } : { cache: "no-store" },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(`[deadlock-api] ${path} lỗi:`, err);
    return null;
  }
}

const sortName = (n: string) => n.replace(/^The\s+/i, "");

/** Độ khó 4 mức theo bảng phân loại trong game (API chỉ có 3 mức): 1 Dễ · 2 Bình thường · 3 Thử thách · 4 Khó */
const DIFFICULTY: Record<string, number> = Object.fromEntries(
  (
    [
      [4, "Sinclair"],
      [3, "The Doorman,Holliday,Solomon,Pocket,Viscous,Shiv,Paradox,Silver,Celeste,Mina,Lash"],
      [2, "Baba,Yamato,Apollo,Violet,Calico,Deadman Danny,Vyper,Vindicta,Billy,Mirage,Bebop,Grey Talon,Nurse Harrow,Venator,Ivy,Drifter,Lady Geist,Rem,Dynamo,Kelvin,Victor,Abrams,Paige"],
      [1, "Wraith,Haze,McGinnis,Infernus,Warden,Mo & Krill,Graves,Seven,Rat King"],
    ] as const
  ).flatMap(([lv, names]) => names.split(",").map((n) => [n, lv])),
);

function toHero(r: Raw): Hero | null {
  const id = num(r.id);
  const name = str(r.name);
  if (id == null || !name) return null;
  // Baba, Violet: in_development=true nhưng development_state="release" và chọn được trong game
  if (r.disabled === true || r.player_selectable === false) return null;
  if (r.in_development === true && str(r.development_state) !== "release") return null;

  const images = obj(r.images);
  const heroItems = obj(r.items);
  const abilityClassNames = Object.keys(heroItems)
    .filter((k) => /^signature\d+$/.test(k))
    .sort()
    .map((k) => str(heroItems[k]))
    .filter(Boolean);

  const className = str(r.class_name);
  const info = VI_HEROES[className] ?? {};
  const desc = obj(r.description);

  return {
    id,
    name,
    className,
    role: VI_ROLES[className] ?? stripHtml(str(desc.role)),
    nameImage: str(images.name_image).startsWith("http") ? str(images.name_image) : null,
    background: pickImage(images, ["background_image_webp", "background_image"]),
    tags: info.tags ?? (Array.isArray(r.tags) ? r.tags.map(str).filter(Boolean) : []),
    playstyle: stripHtml(info.playstyle ?? str(desc.playstyle)),
    lore: stripHtml(info.lore ?? str(desc.lore)),
    // Tướng mới chưa có trong bảng: quy 3 mức của API sang 4 mức (3 → Thử thách)
    complexity: DIFFICULTY[name] ?? num(r.complexity),
    color: /^#[0-9a-f]{6}$/i.test(str(obj(r.colors).style_hex)) ? str(obj(r.colors).style_hex) : null,
    weaponClass: str(heroItems.weapon_primary) || null,
    card: pickImage(images, [
      "icon_hero_card_webp",
      "icon_hero_card",
      "selection_image_webp",
      "selection_image",
      "icon_image_small_webp",
      "icon_image_small",
    ]),
    icon: pickImage(images, [
      "icon_image_small_webp",
      "icon_image_small",
      "minimap_image_webp",
      "minimap_image",
      "icon_hero_card_webp",
      "icon_hero_card",
    ]),
    abilityClassNames,
  };
}

function toSlot(v: unknown): Slot | null {
  const s = str(v).toLowerCase();
  if (s.includes("weapon")) return "weapon";
  if (s.includes("vital") || s.includes("armor")) return "vitality";
  if (s.includes("spirit") || s.includes("tech")) return "spirit";
  return null;
}

function toItem(r: Raw): Item | null {
  const id = num(r.id);
  const name = str(r.name);
  if (id == null || !name) return null;
  const description = r.description;
  const descText =
    typeof description === "string" ? description : str(obj(description).desc) || str(obj(description).quip);

  const className = str(r.class_name);
  const type = str(r.type);
  const viName = VI_NAMES[className];
  // Trang bị giữ tên tiếng Anh để dễ gõ tìm trong shop của game; kỹ năng dùng tên Việt
  const englishFirst = type === "upgrade";
  const abilityTooltip = type === "ability" ? buildAbilityTooltip(r) : undefined;
  // Mô tả ngắn: quip tiếng Việt → mô tả tiếng Việt đầy đủ (đã điền số) → tiếng Anh
  const viFull = abilityTooltip?.sections[0]?.html ? stripHtml(abilityTooltip.sections[0].html) : "";
  return {
    id,
    name: englishFirst ? name : (viName ?? name),
    nameAlt: englishFirst ? (viName ?? "") : viName ? name : "",
    className,
    type,
    slot: toSlot(r.item_slot_type),
    tier: num(r.item_tier),
    cost: num(r.cost),
    image: pickImage(r, ["shop_image_webp", "shop_image", "image_webp", "image"]),
    heroId: num(r.hero) ?? (Array.isArray(r.heroes) ? num(r.heroes[0]) : null),
    description: VI_QUIPS[className] ?? (viFull || stripHtml(descText)),
    shopable: r.shopable !== false && r.disabled !== true,
    tooltip: type === "upgrade" ? buildItemTooltip(r) : undefined,
    abilityTooltip,
  };
}

const toItems = (data: unknown): Item[] =>
  Array.isArray(data) ? data.map((r) => toItem(obj(r))).filter((i): i is Item => i !== null) : [];

export const getHeroes = cache(async (): Promise<Hero[]> => {
  const data = (await getJson("/heroes?only_active=true")) ?? (await getJson("/heroes"));
  if (!Array.isArray(data)) return [];
  return data
    .map((r) => toHero(obj(r)))
    .filter((h): h is Hero => h !== null)
    // Như màn chọn tướng trong game: theo chữ cái, bỏ chữ "The" (The Doorman nằm ở D)
    .sort((a, b) => sortName(a.name).localeCompare(sortName(b.name)));
});

export const getHero = cache(async (id: number) => (await getHeroes()).find((h) => h.id === id) ?? null);

const SLOT_ORDER: Record<Slot, number> = { weapon: 0, vitality: 1, spirit: 2 };

/** Trang bị mua được trong shop */
// Response gốc ~2,7MB (vượt giới hạn 2MB của fetch cache) → cache kết quả đã rút gọn
const loadShopItems = unstable_cache(
  async (): Promise<Item[]> => {
    const [raw, movement] = await Promise.all([
      getJson("/items/by-type/upgrade", { cacheRaw: false }),
      loadMovementAbilities(),
    ]);
    const items = buildShopItems(raw);
    // Lỗi mạng → ném lỗi để không lưu danh sách rỗng vào cache
    if (!items.length) throw new Error("deadlock-api: không có trang bị");
    for (const item of items) if (item.tooltip?.grounded) item.tooltip.disables = movement;
    return items;
  },
  ["shop-items-v27"],
  { revalidate: REVALIDATE_SECONDS },
);

/** Kỹ năng di chuyển của các tướng (bị trang bị "Kéo Xuống Đất" vô hiệu). Response gốc ~3,9MB. */
async function loadMovementAbilities(): Promise<AbilityRef[]> {
  const [raw, heroes] = await Promise.all([getJson("/items/by-type/ability", { cacheRaw: false }), getHeroes()]);
  const heroById = new Map(heroes.map((h) => [h.id, h]));
  const list: AbilityRef[] = [];
  for (const r of Array.isArray(raw) ? raw : []) {
    const a = obj(r);
    const hero = heroById.get(num(a.hero) ?? -1);
    const behaviours = Array.isArray(a.behaviours) ? a.behaviours : [];
    if (!hero || !["signature", "ultimate"].includes(str(a.ability_type))) continue;
    if (!behaviours.includes("CITADEL_ABILITY_BEHAVIOR_MOVEMENT")) continue;
    if (!hero.abilityClassNames.includes(str(a.class_name))) continue;
    list.push({
      name: VI_NAMES[str(a.class_name)] ?? str(a.name),
      image: pickImage(a, ["image_webp", "image"]),
      hero: hero.name,
    });
  }
  return list.sort((x, y) => x.hero.localeCompare(y.hero));
}

export const getShopItems = cache(async (): Promise<Item[]> => {
  try {
    return await loadShopItems();
  } catch (err) {
    console.error("[deadlock-api] getShopItems:", err);
    return [];
  }
});

function buildShopItems(raw: unknown): Item[] {
  const items = toItems(raw).filter((i) => i.type === "upgrade" && i.shopable && i.slot);

  // Quan hệ nâng cấp: component_items = trang bị cần có trước
  const byClass = new Map(items.map((i) => [i.className, i]));
  const ref = (i: Item) => ({ name: i.name, image: i.image });
  for (const r of Array.isArray(raw) ? raw : []) {
    const item = byClass.get(str(obj(r).class_name));
    if (!item?.tooltip) continue;
    for (const c of Array.isArray(obj(r).component_items) ? (obj(r).component_items as unknown[]) : []) {
      const component = byClass.get(str(c));
      if (!component?.tooltip) continue;
      item.tooltip.components.push(ref(component));
      component.tooltip.upgradesTo.push(ref(item));
    }
  }

  return items
    .sort(
      (a, b) =>
        SLOT_ORDER[a.slot!] - SLOT_ORDER[b.slot!] ||
        (a.tier ?? 0) - (b.tier ?? 0) ||
        (a.cost ?? 0) - (b.cost ?? 0) ||
        a.name.localeCompare(b.name),
    );
}

// ---------- Số liệu trận (deadlock-api analytics) ----------

/**
 * Số liệu trận theo chế độ người xem chọn (mặc định cả trận rank lẫn đánh thường). Bảng dùng chung thì đọc file tĩnh của web
 * (src/lib/tables.ts), truy vấn theo lựa chọn của người xem (trang Tool) thì gọi thẳng deadlock-api. null khi lỗi.
 */
export async function getAnalytics(path: string, mode: StatsMode = "all"): Promise<unknown> {
  const key = `${mode}|${path}`;
  const hit = memory.get(key);
  if (hit && Date.now() - hit.at < MEMO_MS) return hit.data;
  // Vừa lỗi thì chưa gọi lại ngay: deadlock-api đang quá tải, gọi dồn chỉ làm nặng thêm (mỗi lần 504 giữ database ~25 giây)
  if ((failedAt.get(key) ?? 0) > Date.now() - FAIL_COOLDOWN_MS) return hit?.data ?? null;
  const job = refreshAnalytics(key, path, mode);
  // Lúc build không ai phải ngồi chờ, còn thiếu số liệu thì cả bản deploy thiếu theo
  if (building) return job;

  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<typeof TIMEOUT>((r) => (timer = setTimeout(() => r(TIMEOUT), WAIT_MS)));
  const first = await Promise.race([job, late]);
  clearTimeout(timer);
  if (first !== TIMEOUT) return first;
  // Quá lâu: trả số liệu cũ (hoặc null), lệnh gọi vẫn chạy tiếp ở nền để lượt sau có sẵn
  try {
    after(job);
  } catch {
    // ngoài phạm vi request (vd trong unstable_cache): lệnh gọi vẫn chạy trong bộ nhớ máy chủ
  }
  console.warn(`[deadlock-api] analytics ${path} chậm quá ${WAIT_MS / 1000}s`);
  return hit?.data ?? null;
}

/** Tải (hoặc dùng chung lệnh đang chạy) một truy vấn, cập nhật bản trong bộ nhớ; lỗi thì trả bản cũ hoặc null */
function refreshAnalytics(key: string, path: string, mode: StatsMode): Promise<unknown> {
  let job = inflight.get(key);
  if (job) return job;
  job = (async () => {
    try {
      const table = tableOf(path);
      const data = table
        ? await tableRows(table, mode)
        : splitLane(path)
          ? await laneBySpans(path, mode)
          : await (await fetchAnalytics(path, mode, { next: { revalidate: 6 * 3600 } })).json();
      memory.set(key, { at: Date.now(), data });
      failedAt.delete(key);
      return data;
    } catch (err) {
      failedAt.set(key, Date.now());
      console.error(`[deadlock-api] analytics ${path} lỗi:`, err);
      return memory.get(key)?.data ?? null;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, job);
  return job;
}

const TIMEOUT = Symbol("timeout");
/** Chờ tối đa chừng này mỗi truy vấn (nguồn chưa có sẵn thì hay mất 10–20 giây; giới hạn của Vercel là 60 giây cho cả yêu cầu) */
const WAIT_MS = 30_000;
/** Lỗi rồi thì 5 phút sau mới thử lại */
const FAIL_COOLDOWN_MS = 5 * 60_000;
/** Số liệu trong bộ nhớ máy chủ coi là mới trong chừng này */
const MEMO_MS = 10 * 60_000;
const inflight = new Map<string, Promise<unknown>>();
const failedAt = new Map<string, number>();
const memory = new Map<string, { at: number; data: unknown }>();

/**
 * Trang Tool lọc theo một tướng (gặp mọi cặp địch): cả giai đoạn thì nặng nên chia khoảng 3 ngày rồi cộng lại.
 * Truy vấn hẹp hơn (lọc 2+ tướng, hoặc lọc cả phe địch) nhẹ sẵn: chia ra chỉ nhân số lệnh gọi.
 */
const splitLane = (path: string) =>
  path.startsWith("/lane-matchup-stats") && !/[?&]enemy_hero_ids=/.test(path) && !/[?&]hero_ids=\d+,\d+/.test(path);
/** Khoảng đã kết thúc quá chừng này (trận về muộn đã đủ) thì không đổi nữa → cache lâu */
const SETTLED = 2 * 24 * 3600;

async function laneBySpans(path: string, mode: StatsMode) {
  const now = Math.floor(Date.now() / 1000);
  const spans: number[] = [];
  for (let from = STATS_BASE; from <= now; from += LANE_WINDOW) spans.push(from);
  const parts = await Promise.all(
    spans.map((from) => {
      // Mốc mỗi khoảng cố định nên URL không đổi, cache riêng từng khoảng
      const to = from + LANE_WINDOW - 1;
      return laneRows(path, mode, from, to, { next: { revalidate: to < now - SETTLED ? 7 * 24 * 3600 : 6 * 3600 } });
    }),
  );
  return mergeLaneRows(parts.flat());
}

/** Một dòng trang bị đã rút gọn: [item_id, trận có mua, thắng, lần bán, giờ mua TB, giờ bán TB] */
export type ItemRow = [number, number, number, number | null, number | null, number | null];

/** Số liệu trang bị của MỌI tướng (một bảng dùng chung thay cho 43 lệnh gọi riêng), xếp theo tướng. Rỗng khi chưa có số liệu */
export const getItemStatsByHero = memo(
  async (mode: StatsMode): Promise<Record<number, ItemRow[]>> => {
    const out: Record<number, ItemRow[]> = {};
    for (const o of ((await getAnalytics("/item-stats?bucket=hero", mode)) ?? []) as Raw[]) {
      const hero = num(o.bucket);
      const id = num(o.item_id);
      const m = num(o.matches) ?? 0;
      if (!hero || !id || !m) continue;
      (out[hero] ??= []).push([id, m, num(o.wins) ?? 0, num(o.sold), num(o.avg_buy_time_s), num(o.avg_sell_time_s)]);
    }
    return out;
  },
  60_000,
  (r) => Object.keys(r).length > 0,
);

/** Dòng trang bị của một tướng, cùng dạng với bảng /item-stats */
async function heroItemRows(heroId: number, mode: StatsMode): Promise<Raw[]> {
  const rows = (await getItemStatsByHero(mode))[heroId] ?? [];
  return rows.map(([item_id, matches, wins, sold, avg_buy_time_s, avg_sell_time_s]) => ({ item_id, matches, wins, sold, avg_buy_time_s, avg_sell_time_s }));
}

/** Tỉ lệ mua / thắng của từng trang bị, toàn bộ hoặc theo tướng. Giữ 1 phút trong bộ nhớ (memo.ts), chỉ khi có số liệu */
export const getItemUsage = cache(memo(async (heroId?: number, mode: StatsMode = "all"): Promise<Map<number, UsageStat>> => {
  const [items, heroStats, shop] = await Promise.all([
    heroId ? heroItemRows(heroId, mode) : getAnalytics("/item-stats", mode),
    getAnalytics("/hero-stats", mode),
    getShopItems(),
  ]);
  const usage = new Map<number, UsageStat>();
  if (!Array.isArray(items) || !Array.isArray(heroStats)) return usage;
  // API đếm cả lần ghép lên món cha là "bán": trừ số lượt mua các món cha để còn số lần bán thật
  const idByName = new Map(shop.map((i) => [i.name, i.id]));
  const parents = new Map<number, number[]>();
  for (const it of shop)
    for (const c of it.tooltip?.components ?? []) {
      const cid = idByName.get(c.name);
      if (cid != null) parents.set(cid, [...(parents.get(cid) ?? []), it.id]);
    }
  const bought = new Map(items.map((it) => [num(obj(it).item_id), num(obj(it).matches) ?? 0]));
  // Mẫu số: số lượt chơi (người-trận) của tướng đó, hoặc của mọi tướng
  const pool = heroStats.filter((h) => !heroId || num(obj(h).hero_id) === heroId);
  const total = pool.reduce((s, h) => s + (num(obj(h).matches) ?? 0), 0);
  // Số trận thắng của tướng: để tính tỉ lệ thắng khi KHÔNG mua (chỉ khi xem theo một tướng)
  const totalWins = pool.reduce((s, h) => s + (num(obj(h).wins) ?? 0), 0);
  if (!total) return usage;
  for (const it of items) {
    const o = obj(it);
    const id = num(o.item_id);
    const matches = num(o.matches) ?? 0;
    if (id == null || !matches) continue;
    const soldRaw = num(o.sold);
    const upgraded = (parents.get(id) ?? []).reduce((s, p) => s + (bought.get(p) ?? 0), 0);
    const sold = soldRaw != null ? Math.max(0, soldRaw - upgraded) : null;
    usage.set(id, {
      pick: matches / total,
      matches,
      win: (num(o.wins) ?? 0) / matches,
      // Thời gian mua / bán trung bình (giây) và tỉ lệ trận bán lại.
      // Giờ bán trung bình lẫn cả giờ ghép đồ: chỉ tin khi phần lớn "bán" là bán thật
      buy: num(o.avg_buy_time_s),
      sell: sold && soldRaw && sold / soldRaw >= 0.5 ? num(o.avg_sell_time_s) : null,
      sold: sold != null ? sold / matches : null,
      // (thắng của tướng − thắng khi mua) ÷ (trận của tướng − trận có mua); bỏ qua khi mẫu "không mua" quá nhỏ
      winNo: heroId && total - matches >= 100 ? (totalWins - (num(o.wins) ?? 0)) / (total - matches) : null,
    });
  }
  return usage;
}, 60_000, (r) => r.size > 0));

export { withUsage } from "./usage";

/** 4 kỹ năng của tướng theo thứ tự ô 1-4 */
export const getHeroAbilities = cache(async (hero: Hero): Promise<Item[]> => {
  const raw = await getJson(`/items/by-hero-id/${hero.id}`);
  const items = toItems(raw);
  const byClass = new Map(items.map((i) => [i.className, i]));
  const fromSignatures = hero.abilityClassNames
    .map((c) => byClass.get(c))
    .filter((i): i is Item => Boolean(i));
  const list = fromSignatures.length
    ? fromSignatures.slice(0, 4)
    : items.filter((i) => i.type === "ability" && !i.className.includes("melee")).slice(0, 4);

  // Kỹ năng dạng thứ hai cùng ô (Silver: dạng sói) — dependent_abilities có cờ DisplayAsSubAbility
  const rawByClass = new Map((Array.isArray(raw) ? raw : []).map((r) => [str(obj(r).class_name), obj(r)]));
  return Promise.all(
    list.map(async (a) => {
      const deps = obj(rawByClass.get(a.className)?.dependent_abilities);
      const subClass = Object.keys(deps).find((k) => {
        const flags = obj(deps[k]).flags;
        return Array.isArray(flags) && flags.includes("DisplayAsSubAbility");
      });
      if (!subClass) return a;
      const sub = toItem(obj(await getJson(`/items/${subClass}`)));
      return sub ? { ...a, sub } : a;
    }),
  );
});

// ---------- Dữ liệu thô cho màn chọn tướng (src/lib/heroDetail.ts) ----------

/** JSON gốc của một tướng (starting_stats, shop_stat_display, level_info, …) */
export const getHeroRaw = cache(async (id: number): Promise<Raw | null> => {
  const data = (await getJson("/heroes?only_active=true")) ?? (await getJson("/heroes"));
  if (!Array.isArray(data)) return null;
  const found = data.find((h) => num(obj(h).id) === id);
  return found ? obj(found) : null;
});

/** JSON gốc của một item theo class_name (vd: vũ khí của tướng) */
export const getItemRaw = cache(async (className: string): Promise<Raw | null> => {
  const data = await getJson(`/items/${className}`);
  return data && typeof data === "object" ? obj(data) : null;
});

export { VI_NAMES };
