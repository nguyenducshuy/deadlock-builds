import { PHANTOM_BADGE, matchModeOf, type StatsMode } from "./statsMode";
import type { Row } from "./tables";

/** Gọi phần số liệu trận của deadlock-api: xếp hàng, thử lại, chia khoảng thời gian, cộng kết quả các khoảng */

const ANALYTICS = "https://api.deadlock-api.com/v1/analytics";

/**
 * Mốc bắt đầu tính số liệu: 0 giờ ngày 27-11 giờ Việt Nam, giờ ra bản Minor Update 26-11-2026 (đăng trên Steam lúc 00:21). Cố định, không tự dời theo bản mới.
 * Phải đúng đầu giờ: deadlock-api làm tròn mốc bắt đầu xuống và mốc kết thúc lên tròn giờ, nên chia giai đoạn thành nhiều khoảng ở phút lẻ
 * thì mọi trận trong giờ giáp ranh bị đếm hai lần.
 */
export const STATS_BASE = Date.parse("2026-11-26T17:00:00Z") / 1000;
/** Chỗ chia đôi khoảng [from, to] (giây cuối của nửa đầu), cũng đúng tròn giờ */
export const halfway = (from: number, to: number) => from + Math.round((to - from) / 7200) * 3600 - 1;

/** Các bảng có ngưỡng số trận tối thiểu (mặc định 10–20 trận) → hạ về 1 để không bỏ sót */
const MIN_MATCHES = ["/item-stats", "/hero-counter-stats", "/hero-synergy-stats", "/lane-matchup-stats"];

/**
 * Lỗi tạm đáng thử lại: database bận (503, trả về nhanh) / cổng lỗi (502).
 * Không thử lại 504: mỗi lần 504 là database đã chạy ~25 giây rồi bỏ, gọi lại ngay chỉ làm quá tải thêm.
 */
const TRANSIENT = new Set([502, 503]);
/** Chỉ thử lại trong chừng này, để cả trang không vượt giới hạn 60 giây của Vercel. Lúc build không ai ngồi chờ, thiếu số liệu mới là dở nên chờ được lâu */
const RETRY_BUDGET_MS = process.env.NEXT_PHASE === "phase-production-build" ? 10 * 60_000 : 25_000;

/**
 * Gọi analytics và trả nguyên Response, ném lỗi nếu hỏng. Tự thêm mốc số liệu, chế độ chính (bỏ Street Brawl, phòng riêng, đấu bot,
 * hướng dẫn, Hero Labs…) và chế độ trận, trừ khi path tự ghi (vd thứ tự nâng kỹ năng có tab đánh thường / đánh rank riêng).
 * deadlock-api: tối đa 16 yêu cầu cùng lúc, quá thì trả 429 + Retry-After → tự xếp hàng và thử lại. Mỗi IP còn chỉ được đọc 65 GB / giờ:
 * hết lượt thì cũng là 429 nhưng phải chờ nhiều phút → báo lỗi ngay, đừng bắt người xem ngồi chờ vô ích.
 */
export async function fetchAnalytics(
  path: string,
  mode: StatsMode = "all",
  init?: RequestInit,
  /** Tự thử lại khi gặp 502/503 (abilityMax tự xử lý nên tắt) */
  retryTransient = true,
): Promise<Response> {
  const q = new URLSearchParams({ game_mode: "normal" });
  if (!path.includes("min_unix_timestamp=")) q.set("min_unix_timestamp", String(STATS_BASE));
  if (!path.includes("match_mode=")) q.set("match_mode", matchModeOf(mode));
  if (mode === "phantom") q.set("min_average_badge", String(PHANTOM_BADGE));
  if (!path.includes("min_matches=") && MIN_MATCHES.some((e) => path.startsWith(e))) q.set("min_matches", "1");
  const url = `${ANALYTICS}${path}${path.includes("?") ? "&" : "?"}${q.toString().replace(/%2C/g, ",")}`;
  const started = Date.now();
  let busy = 0;
  for (let attempt = 0; ; attempt++) {
    const res = await (ASKED.test(path) ? askedQueue : HEAVY.test(path) ? heavyQueue : lightQueue)(() => fetch(url, init));
    if (res.status === 429 && attempt < 5) {
      const wait = (Number(res.headers.get("retry-after")) || 1) * 1000 * (attempt + 1);
      if (Date.now() - started + wait < RETRY_BUDGET_MS) {
        await new Promise((r) => setTimeout(r, wait));
        continue;
      }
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

/** Hàng đợi: tối đa `limit` yêu cầu chạy cùng lúc (vd khi build tạo sẵn hàng trăm trang). newestFirst: có chỗ trống thì câu mới nhất đi trước */
function makeQueue(limit: number, newestFirst = false) {
  let running = 0;
  const queue: (() => void)[] = [];
  return async function limited<T>(fn: () => Promise<T>): Promise<T> {
    if (running >= limit) await new Promise<void>((r) => queue.push(r));
    running++;
    try {
      return await fn();
    } finally {
      running--;
      (newestFirst ? queue.pop() : queue.shift())?.();
    }
  };
}

/**
 * Bảng nặng (mỗi lệnh 10–40 giây ở deadlock-api): đi đường, thứ tự nâng kỹ năng, counter / synergy / đội hình mọi tướng, trang bị theo mọi tướng.
 * Đi hàng riêng để không chiếm hết chỗ của truy vấn nhẹ.
 */
const HEAVY = /^\/(lane-matchup-stats|ability-order-stats|hero-counter-stats|hero-synergy-stats|hero-comb-stats)|bucket=hero/;
const heavyQueue = makeQueue(4);
const lightQueue = makeQueue(6);
/**
 * Truy vấn theo các tướng người xem đang chọn (trang Tool): có người ngồi chờ nên đi hàng riêng, không xếp sau bảng nặng.
 * Câu mới nhất trước: chọn thêm tướng là câu cũ bị bỏ dở, đừng bắt câu đang cần phải chờ nó.
 */
const ASKED = /[?&](include_)?hero_ids=/;
const askedQueue = makeQueue(6, true);

/** Đọc theo luồng một mảng JSON rất lớn (cả trăm MB), gọi `each` cho từng dòng thay vì giữ hết trong bộ nhớ */
export async function eachRow(res: Response, each: (row: Row) => void) {
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buf = "";
  let depth = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (value) {
      let cut = -1;
      const from = buf.length;
      buf += value;
      for (let i = from; i < buf.length; i++) {
        const c = buf.charCodeAt(i);
        if (c === 123) depth++;
        else if (c === 125 && --depth === 0) cut = i + 1;
      }
      if (cut > 0) {
        for (const row of JSON.parse(`[${buf.slice(buf.indexOf("{"), cut)}]`) as Row[]) each(row);
        buf = buf.slice(cut);
      }
    }
    if (done) break;
  }
  if (depth || !buf.trimEnd().endsWith("]")) throw new Error("deadlock-api: phản hồi bị đứt giữa chừng");
}

/** Gộp trung bình / độ lệch chuẩn của nhiều phần (trọng số w) thành một */
export function pool(parts: { w: number; mean: number; std: number }[]) {
  const W = parts.reduce((s, p) => s + p.w, 0);
  if (!W) return { mean: 0, std: 0 };
  const mean = parts.reduce((s, p) => s + p.w * p.mean, 0) / W;
  const ex2 = parts.reduce((s, p) => s + p.w * (p.std * p.std + p.mean * p.mean), 0) / W;
  return { mean, std: Math.sqrt(Math.max(0, ex2 - mean * mean)) };
}

type LaneStat = { value?: number; value_std?: number; diff?: number; diff_std?: number };
/** Một dòng của lane-matchup-stats (cặp tướng, cặp địch hoặc từng đường) */
export type LaneRow = Row & { stats?: Record<string, LaneStat> };

const n = (v: unknown) => (typeof v === "number" ? v : 0);

/** Cộng các dòng đi đường của cùng một cặp (từ nhiều khoảng ngày, nhiều chế độ trận): cộng số trận / thắng, trung bình và độ lệch chuẩn gộp theo sample_matches */
export function mergeLaneRows(rows: LaneRow[]): LaneRow[] {
  const groups = new Map<string, LaneRow[]>();
  for (const r of rows) {
    // Không chia theo đường / cặp địch thì nguồn trả assigned_lane = 0, enemy_hero_ids = [], còn dòng đọc từ file bảng không có hai cột đó
    const key = JSON.stringify([r.assigned_lane || 0, r.hero_ids ?? [], r.enemy_hero_ids ?? []]);
    const g = groups.get(key);
    if (g) g.push(r);
    else groups.set(key, [r]);
  }
  return [...groups.values()].map((g) => {
    if (g.length === 1) return g[0];
    const w = (r: LaneRow) => n(r.sample_matches);
    const out: LaneRow = { ...g[0] };
    for (const k of ["wins", "matches_played", "sample_matches"]) out[k] = g.reduce((s, r) => s + n(r[k]), 0);
    out.net_worth_diff = pool(g.map((r) => ({ w: w(r), mean: n(r.net_worth_diff), std: 0 }))).mean;
    const keys = new Set(g.flatMap((r) => Object.keys(r.stats ?? {})));
    out.stats = Object.fromEntries(
      [...keys].map((k) => {
        const has = g.flatMap((r) => (r.stats?.[k] ? [{ w: w(r), s: r.stats[k] }] : []));
        const v = pool(has.map(({ w, s }) => ({ w, mean: n(s.value), std: n(s.value_std) })));
        const d = pool(has.map(({ w, s }) => ({ w, mean: n(s.diff), std: n(s.diff_std) })));
        return [k, { value: v.mean, value_std: v.std, diff: d.mean, diff_std: d.std }];
      }),
    );
    return out;
  });
}

/** Khoảng ngắn nhất còn chia đôi khi 504 */
const LANE_MIN_SPLIT = 12 * 3600;

/**
 * Đi đường trong khoảng [from, to] giây (tính cả hai đầu), quá giờ (504) thì chia đôi khoảng rồi gọi lại.
 * `read` đọc phản hồi thành các dòng (mặc định đọc cả JSON).
 */
export async function laneRows(
  path: string,
  mode: StatsMode,
  from: number,
  to: number,
  init: RequestInit,
  read: (res: Response) => Promise<LaneRow[]> = async (res) => (await res.json()) as LaneRow[],
): Promise<LaneRow[]> {
  try {
    const rows = await read(await fetchAnalytics(`${path}&min_unix_timestamp=${from}&max_unix_timestamp=${to}`, mode, init));
    return Array.isArray(rows) ? rows : [];
  } catch (e) {
    if ((e as { status?: number }).status !== 504 || to - from < LANE_MIN_SPLIT) throw e;
    const mid = halfway(from, to);
    return [...(await laneRows(path, mode, from, mid, init, read)), ...(await laneRows(path, mode, mid + 1, to, init, read))];
  }
}
