import { unstable_cache } from "next/cache";
import { after } from "next/server";
import { AsyncLocalStorage } from "node:async_hooks";
import { memo } from "./memo";
import { matchModeOf, type StatsMode } from "./statsMode";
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
const REVALIDATE_SECONDS = 3600;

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



// ---------- Thống kê mua trang bị (deadlock-api analytics) ----------

const ANALYTICS = "https://api.deadlock-api.com/v1/analytics";
/** Mốc cố định: lúc ra bản Minor Update 26-11-2026 (00:21 ngày 27-11 giờ Việt Nam, giờ đăng trên Steam) */
export const STATS_BASE = Math.floor(Date.parse("2026-11-26T17:21:48Z") / 1000);

/** Mốc bắt đầu tính số liệu trận: cố định từ bản 26-11-2026 tới nay, không giới hạn số ngày, không tự dời theo bản mới */
export const getStatsSince = cache(async (): Promise<number> => STATS_BASE);

/** Các bảng có ngưỡng số trận tối thiểu (mặc định 10–20 trận) → hạ về 1 để không bỏ sót */
const MIN_MATCHES = ["/item-stats", "/hero-counter-stats", "/hero-synergy-stats", "/lane-matchup-stats"];

/**
 * Số liệu trận theo chế độ người xem chọn (mặc định cả trận rank lẫn đánh thường), chỉ chế độ chính (bỏ Street Brawl, phòng riêng, đấu bot,
 * hướng dẫn, Hero Labs…), trừ khi path tự ghi match_mode (vd thứ tự nâng kỹ năng có tab đánh thường / đánh rank riêng).
 * Không giới hạn số trận mỗi dòng (thứ tự nâng kỹ năng tự ghi min_matches và đọc phản hồi theo luồng: xem abilityMax.ts).
 */
export async function getAnalytics(path: string, mode: StatsMode = "all"): Promise<unknown> {
  const key = `${mode}|${path}`;
  const warming = waitScope.getStore() !== undefined;
  const cooling = (failedAt.get(key) ?? 0) > Date.now() - FAIL_COOLDOWN_MS;
  // Đã có trong bộ nhớ: trả ngay, không đọc lại cache fetch (mỗi lần đọc là tải + parse lại hàng trăm KB → hàng MB mỗi trang).
  // Cũ hơn MEMO_MS thì vẫn trả bản đang có và làm mới ở nền (kiểu stale-while-revalidate); /api/warm thì chờ làm mới xong
  const good = lastGood.get(key);
  if (good !== undefined) {
    const stale = Date.now() - (goodAt.get(key) ?? 0) > MEMO_MS;
    if (!stale || cooling) return good;
    if (!warming) {
      const bg = refreshAnalytics(key, path, mode);
      try {
        after(bg);
      } catch {
        // ngoài phạm vi request: vẫn chạy trong bộ nhớ máy chủ
      }
      return good;
    }
  }
  // Vừa lỗi thì chưa gọi lại ngay: deadlock-api đang quá tải, gọi dồn chỉ làm nặng thêm (mỗi lần 504 giữ database ~25 giây)
  if (cooling) return null;
  const job = refreshAnalytics(key, path, mode);

  // Cache trống (lần đầu sau khi hết hạn / deploy) mà deadlock-api chậm: không bắt người xem chờ quá WAIT_MS.
  // Trả số liệu cũ (hoặc null) ngay, lệnh gọi vẫn chạy tiếp sau khi trả trang để điền cache cho lượt sau.
  const waitMs = waitScope.getStore() ?? WAIT_MS;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<typeof TIMEOUT>((r) => (timer = setTimeout(() => r(TIMEOUT), waitMs)));
  const first = await Promise.race([job, late]);
  clearTimeout(timer);
  if (first !== TIMEOUT) return first;
  try {
    after(job);
  } catch {
    // ngoài phạm vi request (vd trong unstable_cache): lệnh gọi vẫn chạy trong bộ nhớ máy chủ
  }
  console.warn(`[deadlock-api] analytics ${path} chậm quá ${waitMs / 1000}s, trả số liệu cũ, tải tiếp ở nền`);
  return lastGood.get(key) ?? null;
}

/** Tải (hoặc dùng chung lệnh đang chạy) một truy vấn analytics, cập nhật bản trong bộ nhớ */
function refreshAnalytics(key: string, path: string, mode: StatsMode): Promise<unknown> {
  // Nhiều lượt xem cùng lúc cần cùng số liệu → chỉ một lệnh gọi
  let job = inflight.get(key);
  if (job) return job;
  job = (async () => {
    try {
      const data = splitLane(path)
        ? await getLaneMatchupSplit(path, mode)
        : await (await fetchAnalytics(path, mode, { next: { revalidate: 6 * 3600 } })).json();
      lastGood.set(key, data);
      goodAt.set(key, Date.now());
      failedAt.delete(key);
      return data;
    } catch (err) {
      failedAt.set(key, Date.now());
      // Bảng đi đường thiếu vài khoảng thời gian vẫn hơn không có gì
      const old = lastGood.get(key) ?? (err as { partial?: unknown }).partial;
      console.error(`[deadlock-api] analytics ${path} lỗi${old !== undefined ? " (dùng số liệu lần trước)" : ""}:`, err);
      return old ?? null;
    } finally {
      inflight.delete(key);
    }
  })();
  inflight.set(key, job);
  return job;
}

const TIMEOUT = Symbol("timeout");

/** Thời gian chờ riêng cho một đoạn code (vd /api/warm chờ lâu hơn để tải xong bảng nặng, không ai phải ngồi đợi) */
const waitScope = new AsyncLocalStorage<number>();
export const withAnalyticsWait = <T>(ms: number, fn: () => Promise<T>) => waitScope.run(ms, fn);
/** Chờ tối đa chừng này mỗi truy vấn khi dựng trang (giới hạn của Vercel là 60 giây cho cả trang) */
const WAIT_MS = 12_000;
/** Lỗi rồi thì 5 phút sau mới thử lại */
const FAIL_COOLDOWN_MS = 5 * 60_000;
const inflight = new Map<string, Promise<unknown>>();
const failedAt = new Map<string, number>();

/**
 * Bản lấy được gần nhất của mỗi truy vấn (trong bộ nhớ máy chủ): cache fetch của Next chỉ giữ phản hồi 200 dưới 2MB,
 * nên khi cache trống hoặc phản hồi quá lớn mà deadlock-api lỗi thì vẫn còn số liệu cũ để hiện.
 */
const lastGood = new Map<string, unknown>();
const goodAt = new Map<string, number>();
/** Số liệu trong bộ nhớ coi là mới trong chừng này; cũ hơn thì vẫn dùng, làm mới ở nền */
const MEMO_MS = 10 * 60_000;

/** Gộp trung bình / độ lệch chuẩn của nhiều phần (trọng số w) thành một */
export function pool(parts: { w: number; mean: number; std: number }[]) {
  const W = parts.reduce((s, p) => s + p.w, 0);
  if (!W) return { mean: 0, std: 0 };
  const mean = parts.reduce((s, p) => s + p.w * p.mean, 0) / W;
  const ex2 = parts.reduce((s, p) => s + p.w * (p.std * p.std + p.mean * p.mean), 0) / W;
  return { mean, std: Math.sqrt(Math.max(0, ex2 - mean * mean)) };
}

/**
 * Chỉ chia truy vấn đi đường rộng (mọi cặp, hoặc một tướng đấu mọi cặp địch).
 * Truy vấn hẹp của Tool (lọc 2+ tướng, hoặc lọc cả phe địch) nhẹ sẵn: chia ra chỉ nhân số lệnh gọi.
 */
const splitLane = (path: string) =>
  path.startsWith("/lane-matchup-stats") && !/[?&]enemy_hero_ids=/.test(path) && !/[?&]hero_ids=\d+,\d+/.test(path);

/** lane-matchup-stats gọi cả giai đoạn thì deadlock-api hay trả 504 (vd Infernus, tuần đầu sau bản 26-11) → chia khoảng 3 ngày */
const LANE_WINDOW = 3 * 24 * 3600;
const LANE_PARALLEL = 2;
/** Khoảng ngắn nhất còn chia đôi khi 504 */
const LANE_MIN_SPLIT = 12 * 3600;
/** Khoảng đã kết thúc quá chừng này (trận về muộn đã đủ) thì không đổi nữa → cache lâu */
const SETTLED = 2 * 24 * 3600;

type LaneStat = { value: number; value_std: number; diff: number; diff_std: number };
type LaneRow = Record<string, unknown> & { stats?: Record<string, LaneStat> };

/**
 * lane-matchup-stats theo từng khoảng 3 ngày (mốc cố định từ STATS_BASE nên URL mỗi khoảng không đổi, cache riêng),
 * rồi gộp: cộng số trận / thắng, trung bình và độ lệch chuẩn gộp theo sample_matches.
 * Khoảng đã xong cache 7 ngày, chỉ khoảng đang chạy làm mới mỗi 6 giờ → deadlock-api đỡ tải hẳn.
 */
async function getLaneMatchupSplit(path: string, mode: StatsMode): Promise<LaneRow[]> {
  const now = Math.floor(Date.now() / 1000);
  const sep = path.includes("?") ? "&" : "?";
  const windows: [number, number][] = [];
  for (let from = STATS_BASE; from <= now; from += LANE_WINDOW) windows.push([from, from + LANE_WINDOW - 1]);
  // Khoảng lỗi 504 (quá giờ) thì chia đôi; khoảng nào xong là vào cache fetch ngay, lần sau chỉ tải lại khoảng còn lỗi
  const loadRange = async (from: number, to: number): Promise<LaneRow[]> => {
    try {
      const res = await fetchAnalytics(`${path}${sep}min_unix_timestamp=${from}&max_unix_timestamp=${to}`, mode, {
        next: { revalidate: to < now - SETTLED ? 7 * 24 * 3600 : 6 * 3600 },
      });
      const rows = await res.json();
      return Array.isArray(rows) ? (rows as LaneRow[]) : [];
    } catch (e) {
      if ((e as { status?: number }).status !== 504 || to - from < LANE_MIN_SPLIT) throw e;
      const mid = from + Math.floor((to - from) / 2);
      return [...(await loadRange(from, mid)), ...(await loadRange(mid + 1, to))];
    }
  };
  // Tối đa LANE_PARALLEL khoảng cùng lúc: gọi dồn cả 7 khoảng bảng lớn là deadlock-api trả 504 / 503
  const parts: LaneRow[][] = [];
  let failed: unknown = null;
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(LANE_PARALLEL, windows.length) }, async () => {
      while (next < windows.length) {
        const [from, to] = windows[next++];
        try {
          parts.push(await loadRange(from, to));
        } catch (e) {
          failed = e;
        }
      }
    }),
  );
  if (failed && !parts.length) throw failed;

  const n = (v: unknown) => (typeof v === "number" ? v : 0);
  const groups = new Map<string, LaneRow[]>();
  for (const r of parts.flat()) {
    const key = JSON.stringify([r.assigned_lane, r.hero_ids, r.enemy_hero_ids, r.hero_id, r.enemy_hero_id]);
    const g = groups.get(key);
    if (g) g.push(r);
    else groups.set(key, [r]);
  }
  const merged = [...groups.values()].map((g) => {
    if (g.length === 1) return g[0];
    const w = (r: LaneRow) => n(r.sample_matches);
    const sampleSum = g.reduce((s, r) => s + w(r), 0);
    const avg = (f: (r: LaneRow) => number) => (sampleSum ? g.reduce((s, r) => s + w(r) * f(r), 0) / sampleSum : 0);
    const out: LaneRow = { ...g[0] };
    for (const k of ["wins", "matches_played", "sample_matches"]) out[k] = g.reduce((s, r) => s + n(r[k]), 0);
    out.net_worth_diff = avg((r) => n(r.net_worth_diff));
    const statKeys = new Set(g.flatMap((r) => Object.keys(r.stats ?? {})));
    out.stats = Object.fromEntries(
      [...statKeys].map((k) => {
        const has = g.filter((r) => r.stats?.[k]);
        const v = pool(has.map((r) => ({ w: w(r), mean: r.stats![k].value, std: r.stats![k].value_std })));
        const d = pool(has.map((r) => ({ w: w(r), mean: r.stats![k].diff, std: r.stats![k].diff_std })));
        return [k, { value: v.mean, value_std: v.std, diff: d.mean, diff_std: d.std }];
      }),
    );
    return out;
  });
  // Thiếu vài khoảng (deadlock-api lỗi): vẫn dùng được (trung bình trên ít trận hơn), nhưng báo lỗi để 5 phút sau tải lại khoảng thiếu
  if (failed) throw Object.assign(new Error("lane-matchup-stats thiếu khoảng"), { cause: failed, partial: merged });
  return merged;
}

/**
 * Lỗi tạm đáng thử lại: database bận (503, trả về nhanh) / cổng lỗi (502).
 * Không thử lại 504: mỗi lần 504 là database đã chạy ~25 giây rồi bỏ, gọi lại ngay chỉ làm quá tải thêm.
 */
const TRANSIENT = new Set([502, 503]);
/** Chỉ thử lại khi lần gọi đầu chưa quá chừng này, để cả trang không vượt giới hạn 60 giây của Vercel */
const RETRY_BUDGET_MS = 25_000;

/**
 * Gọi analytics (mốc số liệu, chế độ chính, chế độ trận) và trả nguyên Response, ném lỗi nếu hỏng.
 * deadlock-api: tối đa 16 yêu cầu cùng lúc, quá thì trả 429 + Retry-After → tự xếp hàng và thử lại.
 */
export async function fetchAnalytics(
  path: string,
  mode: StatsMode = "all",
  init?: RequestInit,
  /** Tự thử lại khi gặp 502/503/504 (abilityMax tự xử lý nên tắt) */
  retryTransient = true,
): Promise<Response> {
  const since = await getStatsSince();
  const q = new URLSearchParams({ game_mode: "normal" });
  // Path tự ghi mốc thời gian (vd thứ tự nâng kỹ năng chia nhiều khoảng) thì giữ nguyên
  if (!path.includes("min_unix_timestamp=")) q.set("min_unix_timestamp", String(since));
  if (!path.includes("match_mode=")) q.set("match_mode", matchModeOf(mode));
  if (!path.includes("min_matches=") && MIN_MATCHES.some((e) => path.startsWith(e))) q.set("min_matches", "1");
  const url = `${ANALYTICS}${path}${path.includes("?") ? "&" : "?"}${q.toString().replace(/%2C/g, ",")}`;
  const started = Date.now();
  let busy = 0;
  for (let attempt = 0; ; attempt++) {
    const res = await (HEAVY.test(path) ? heavyQueue : lightQueue)(() => fetch(url, init));
    if (res.status === 429 && attempt < 5) {
      const wait = Number(res.headers.get("retry-after")) || 1;
      await new Promise((r) => setTimeout(r, wait * 1000 * (attempt + 1)));
      continue;
    }
    // deadlock-api bận thì hay lỗi chập chờn: lần sau thường qua → thử lại tối đa 2 lần nếu còn thời gian
    if (retryTransient && TRANSIENT.has(res.status) && busy < 2 && Date.now() - started < RETRY_BUDGET_MS) {
      busy++;
      await new Promise((r) => setTimeout(r, 2000 * busy));
      continue;
    }
    if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
    return res;
  }
}

/** Hàng đợi: tối đa `limit` yêu cầu chạy cùng lúc (vd khi build tạo sẵn hàng trăm trang) */
function makeQueue(limit: number) {
  let running = 0;
  const queue: (() => void)[] = [];
  return async function limited<T>(fn: () => Promise<T>): Promise<T> {
    if (running >= limit) await new Promise<void>((r) => queue.push(r));
    running++;
    try {
      return await fn();
    } finally {
      running--;
      queue.shift()?.();
    }
  };
}

/**
 * Bảng nặng (mỗi lệnh 10–40 giây ở deadlock-api): đi đường, thứ tự nâng kỹ năng, counter / synergy / đội hình mọi tướng, trang bị theo mọi tướng.
 * Đi hàng riêng: trước dùng chung một hàng 8 chỗ, bảng nặng chiếm hết chỗ nên truy vấn nhẹ (trang bị của một tướng, ~0,4 giây)
 * phải xếp hàng quá thời gian chờ → tab Trang bị trống.
 */
const HEAVY = /^\/(lane-matchup-stats|ability-order-stats|hero-counter-stats|hero-synergy-stats|hero-comb-stats)|bucket=hero/;
const heavyQueue = makeQueue(4);
const lightQueue = makeQueue(8);

/** Một dòng trang bị đã rút gọn: [item_id, trận có mua, thắng, lần bán, giờ mua TB, giờ bán TB] */
export type ItemRow = [number, number, number, number | null, number | null, number | null];

/**
 * Số liệu trang bị của MỌI tướng trong một lệnh gọi (item-stats?bucket=hero), rút gọn theo tướng rồi cache 6 giờ.
 * Thay cho 43 tướng × 3 chế độ = 129 lệnh item-stats?hero_id riêng (mỗi lệnh lúc deadlock-api bận cũng mất >12 giây).
 * Phản hồi gốc ~1,7MB (sát giới hạn cache 2MB) nên chỉ cache bản rút gọn (~270KB). Lỗi thì ném ra để không cache bản rỗng.
 */
export const getItemStatsByHero = unstable_cache(
  async (mode: StatsMode): Promise<Record<number, ItemRow[]>> => {
    const raw = await getAnalytics("/item-stats?bucket=hero", mode);
    if (!Array.isArray(raw)) throw new Error("item-stats?bucket=hero lỗi");
    const out: Record<number, ItemRow[]> = {};
    for (const r of raw) {
      const o = obj(r);
      const hero = num(o.bucket);
      const id = num(o.item_id);
      const m = num(o.matches) ?? 0;
      if (!hero || !id || !m) continue;
      (out[hero] ??= []).push([id, m, num(o.wins) ?? 0, num(o.sold), num(o.avg_buy_time_s), num(o.avg_sell_time_s)]);
    }
    if (!Object.keys(out).length) throw new Error("item-stats?bucket=hero rỗng");
    return out;
  },
  ["item-stats-by-hero-v1"],
  { revalidate: 6 * 3600 },
);

/** Dòng trang bị của một tướng: lấy từ bảng mọi tướng, chưa có (deadlock-api lỗi) thì gọi riêng tướng đó */
async function heroItemRows(heroId: number, mode: StatsMode): Promise<unknown[] | null> {
  const all = await getItemStatsByHero(mode).catch(() => null);
  const rows = all?.[heroId];
  if (rows?.length)
    return rows.map(([item_id, matches, wins, sold, avg_buy_time_s, avg_sell_time_s]) => ({
      item_id,
      matches,
      wins,
      sold,
      avg_buy_time_s,
      avg_sell_time_s,
    }));
  const one = await getAnalytics(`/item-stats?hero_id=${heroId}`, mode);
  return Array.isArray(one) ? one : null;
}

/** Tỉ lệ mua / thắng của từng trang bị, toàn bộ hoặc theo tướng */
/** Giữ 1 phút trong bộ nhớ (memo.ts), chỉ khi có số liệu */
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
