import { cache } from "react";
import { getHeroAbilities, getHeroes, getShopItems } from "./deadlock";
import vi from "@/data/vi.json";
import viExtra from "@/data/vi-extra.json";
import { img } from "./img";
import { memo } from "./memo";
import { aiTranslate, type AiLine } from "./patchAi";
import { englishRatio, hasShortEnglish, makeTranslator, type Translator } from "./patchVi";
import type { Item } from "./types";
import { heroPath } from "./slug";
import { requireData } from "./staticBuild";

/**
 * Ghi chú cập nhật của game (Steam / forum qua deadlock-api /v2/patches).
 * Mỗi dòng "- Tên: thay đổi" được gán cho tướng / trang bị / thay đổi chung và tự phân loại tăng / giảm sức mạnh.
 */

export type ChangeKind = "buff" | "nerf" | "adjust" | "fix";

export type Change = {
  /** Câu đã dịch các mẫu phổ biến (tăng/giảm từ A lên B…) */
  vi: string;
  /** Câu gốc tiếng Anh */
  en: string;
  kind: ChangeKind;
  /** "A → B" nếu câu có số trước / sau */
  from?: string;
  to?: string;
  /** Mức tăng giảm (%) của số liệu */
  pct?: number;
  /** Icon chỉ số (đạn, thể lực, hồi chiêu…) */
  icon?: string;
  /** Nâng cấp kỹ năng T1/T2/T3 */
  tier?: string;
  /** Dòng ghi chú "-- Note" đi kèm */
  notes: string[];
  /** Ghi chú gốc tiếng Anh */
  notesEn: string[];
};

/** Nhóm thay đổi của tướng theo kỹ năng; slot = kỹ năng thứ mấy (1-4) */
export type ChangeGroup = { label: string | null; icon: string | null; slot?: number; changes: Change[] };

export type Entity = {
  type: "hero" | "item";
  key: string;
  name: string;
  /** Tên phụ (tiếng Việt của trang bị) */
  sub: string;
  image: string | null;
  href: string;
  /** Viền màu theo nhóm trang bị */
  slot: "weapon" | "vitality" | "spirit" | null;
  verdict: ChangeKind;
  buffs: number;
  nerfs: number;
  groups: ChangeGroup[];
  /** Trang bị đầy đủ (tooltip khi rê chuột) — chỉ có ở trang chi tiết */
  item?: Item;
};

export type GeneralTopic = { key: string; label: string; changes: Change[] };

export type PatchKind = "big" | "minor" | "news" | "old";

export type PatchSummary = {
  slug: string;
  title: string;
  /** Ngày ra bản (yyyy-mm-dd) */
  date: string;
  time: number;
  kind: PatchKind;
  link: string;
  /** Có trang chi tiết trên site */
  hasPage: boolean;
  /** Số tướng / trang bị theo kết quả */
  nerf: number;
  adjust: number;
  buff: number;
  general: number;
  /** Tướng / trang bị đổi nhiều dòng nhất */
  top: { name: string; image: string | null; type: "hero" | "item" } | null;
  /** Đoạn mở đầu (bài thông báo / bản cũ) */
  snippet: string;
  cover: string | null;
  /** Tướng có thay đổi (lọc theo tướng) */
  heroKeys: string[];
  /** Trang bị có thay đổi */
  itemKeys: string[];
};

export type Patch = PatchSummary & {
  entities: Entity[];
  generalTopics: GeneralTopic[];
  /** Bài viết (thông báo, sự kiện) */
  article: Block[];
};

/** en: câu gốc, chỉ có khi text đã là bản dịch */
export type Block = { t: "p" | "h" | "li"; text: string; en?: string } | { t: "img"; src: string };

type Raw = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : "");

/** Ghi chú dài cỡ này trở lên = bản lớn */
const BIG_PATCH_CHARS = 15000;

// ---------------- HTML → các dòng ----------------

/** Cắt ở ranh giới từ, thêm "…" */
function clip(s: string, max: number) {
  return s.length <= max ? s : `${s.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

function decode(s: string) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;|&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&");
}

/** Chỉ lấy chữ, tiêu đề và ảnh của Steam; không bao giờ đưa HTML gốc ra trang */
function toBlocks(html: string): Block[] {
  const s = html
    .replace(/<img[^>]*?\ssrc="([^"]+)"[^>]*>/gi, (_, src) => `\n[[IMG ${src}]]\n`)
    .replace(/<div class="bb_h\d">([\s\S]*?)<\/div>/gi, (_, t) => `\n[[H]]${t}\n`)
    .replace(/<h\d[^>]*>([\s\S]*?)<\/h\d>/gi, (_, t) => `\n[[H]]${t}\n`)
    // Đoạn chỉ có chữ đậm ("Items:", "[ General ]") = tiêu đề mục
    .replace(/(^|<p[^>]*>|<br\s*\/?>)\s*<b>([^<]{1,80})<\/b>\s*(?=<br|<\/p>)/gi, (_, a, t) => `${a}\n[[H]]${t}\n`)
    .replace(/<li[^>]*>/gi, "\n[[LI]]")
    .replace(/<br\s*\/?>|<\/p>|<\/li>|<\/div>|<p[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  const out: Block[] = [];
  for (const rawLine of s.split("\n")) {
    const line = decode(rawLine).replace(/\s+/g, " ").trim();
    if (!line) continue;
    const im = line.match(/^\[\[IMG (https:\/\/[^\]\s]+)\]\]$/);
    if (im) {
      // ".../<mã>/english.png" là bản ảnh theo ngôn ngữ, Steam không còn file (404); ảnh gốc nằm ở ".../<mã>.png"
      if (/steamstatic\.com|steamusercontent\.com/.test(im[1])) out.push({ t: "img", src: im[1].replace(/\/([0-9a-f]{40})\/[a-z]+\.(\w+)$/, "/$1.$2") });
      continue;
    }
    if (line.startsWith("[[H]]")) {
      const t = line.slice(5).replace(/^\\?\[\s*|\s*\]$/g, "").replace(/:$/, "").trim();
      if (t) out.push({ t: "h", text: t });
    } else if (line.startsWith("[[LI]]")) out.push({ t: "li", text: line.slice(6).trim() });
    else out.push({ t: "p", text: line });
  }
  return out;
}

// ---------------- Icon chỉ số (bộ icon thuộc tính của game) ----------------

const PROP_ICON = "https://assets-bucket.deadlock-api.com/assets-api-res/icons/icons/properties/";
/** Từ khoá trong câu gốc → icon; cụ thể trước, chung chung sau. null: deadlock-api không có icon hợp nghĩa → hiện dấu tăng / giảm */
const STAT_ICONS: [RegExp, string | null][] = [
  [/stamina/i, "move_stamina_recharge.svg"],
  [/reload/i, "ammo_reload.svg"],
  [/\b(ammo|magazine|clip size|bullets per (clip|mag))\b/i, "ammo_clip_size.svg"],
  [/fire rate|attack speed|multishot|rate of fire/i, "fire_rate.svg"],
  [/lifesteal|\bheal|regen|healing/i, "heal.svg"],
  [/bullet resist|bullet armor/i, "armor_bullet_color.svg"],
  [/spirit resist|spirit armor/i, "armor_spirit_color.svg"],
  [/melee resist/i, "armor_melee_color.svg"],
  [/barrier|\bshield/i, "armor_alt.svg"],
  [/spirit (power|scaling|amp)|\bspirit\b.*\bscaling\b/i, "spirit.svg"],
  [/melee|uppercut|parry/i, "melee.svg"],
  [/(bullet|weapon|headshot|head shot|gun) damage|bullet (velocity|speed)|falloff|\bspread\b|\bbullets?\b/i, "damage_bullet_color.svg"],
  [/\bsouls?\b|bounty|net worth/i, null],
  [/health|\bhp\b/i, "health.svg"],
  [/cooldown|charge delay|recast|time between/i, "cooldown.svg"],
  [/\bslow/i, "condition_slow.svg"],
  [/move ?speed|sprint|dash|jump|movement/i, "move_speed.svg"],
  [/radius|range|distance|width|length|angle|\barea\b/i, "range.svg"],
  [/charges?\b|stacks?\b|cast (time|delay)|channel/i, null],
  [/damage|\bdps\b/i, "damage_magic_color.svg"],
  [/duration|lasts|\btime\b/i, "duration.svg"],
];

/** Icon cho một dòng thay đổi: chỉ xét chủ ngữ (trước "increased / reduced…") để câu mô tả dài không bị gán icon sai */
function statIcon(text: string): string | undefined {
  const subject = text.split(
    /\b(increased|reduced|decreased|lowered|raised|changed|now|no longer|from|is|are|added|removed|can|will|has|have|when|while|instead|that|which|for|to|on|in|of)\b/i,
  )[0];
  const hit = STAT_ICONS.find(([re]) => re.test(subject));
  return hit?.[1] ? PROP_ICON + hit[1] : undefined;
}

// ---------------- Phân loại một dòng thay đổi ----------------

/** Số liệu càng thấp càng có lợi */
const LOWER_BETTER =
  /cooldown|\bcost\b|price|cast (time|delay)|windup|wind-up|\bdelay\b|reload time|charge time|\bspread\b|penalty|self[- ]damage|lockout|recovery time|stamina cooldown|time between|time to max|cycle (rate|time)|downtime/i;
const UP = /\b(increased|raised|buffed|extended|improved)\b/i;
const DOWN = /\b(reduced|decreased|lowered|nerfed|shortened)\b/i;
const NUM = String.raw`[+\-−~]?\d[\d.,]*\s*(?:%|s|m|x|°)?`;
// Số có thể kèm đơn vị chữ ("from +18 DPS to +22")
const UNIT = String.raw`(?:\s+(?:DPS|HP|souls?|health|damage|meters?|seconds?|stacks?))?`;
const FROM_TO = new RegExp(String.raw`from\s+(${NUM})${UNIT}\s+to\s+(${NUM})`, "i");
const BY = new RegExp(String.raw`\b(increased|reduced|decreased|lowered|raised)\s+by\s+(~?${NUM})`, "i");

/** "ramps from 25% to 100%", "ranging from…", "(instead of 15% to 30%)": khoảng giá trị, không phải số trước / sau */
const rangeLike = (t: string) => /\b(ramp(s|ing)?( up)?|ranging|instead of|scales?|between)\s+(up\s+)?from\b/i.test(t);

const toNum = (s: string) => Number(s.replace(/[^\d.\-−]/g, "").replace("−", "-"));

function classify(text: string): Omit<Change, "en" | "vi" | "notes" | "notesEn" | "tier"> {
  if (/^fix(ed|es)?\b/i.test(text)) return { kind: "fix" };
  // Chỉ đổi hiển thị (tooltip, biểu tượng, âm thanh…) → xếp cùng sửa lỗi
  if (!/\d/.test(text) && /tooltip|\bUI\b|\bHUD\b|\bicon\b|indicator|now shows|\bsees\b|colou?red|visual|\bVFX\b|\bsound|\baudio|animation/i.test(text))
    return { kind: "fix" };
  const ft = rangeLike(text) ? null : text.match(FROM_TO);
  let from: string | undefined;
  let to: string | undefined;
  let pct: number | undefined;
  let dir = 0;
  if (ft) {
    from = ft[1].replace(/\s+/g, "");
    to = ft[2].replace(/\s+/g, "");
    const a = toNum(from);
    const b = toNum(to);
    if (Number.isFinite(a) && Number.isFinite(b) && a !== b) {
      // Cả hai âm (vd. -35% → -40% giảm hồi máu): xét độ lớn
      const neg = a < 0 && b < 0;
      dir = (neg ? Math.abs(b) > Math.abs(a) : b > a) ? 1 : -1;
      if (a !== 0) pct = ((Math.abs(b) - Math.abs(a)) / Math.abs(a)) * 100;
    }
  }
  const verbAt = text.search(new RegExp(`${UP.source}|${DOWN.source}`, "i"));
  if (verbAt >= 0) dir = UP.test(text.slice(verbAt, verbAt + 12)) ? 1 : -1;
  const by = text.match(BY);
  if (by && !ft) {
    const sign = UP.test(by[1]) ? "+" : "−";
    to = `${sign}${by[2].replace(/^~/, "").replace(/\s+/g, "")}`;
  }
  // "Ghouls now do 25% less damage…": chủ ngữ là phần sau more / less
  const ml = verbAt < 0 && !ft ? text.match(/(\d[\d.]*%?)\s+(more|less|fewer|faster|slower)\s+(\w+(?:\s+\w+)?)/i) : null;
  if (ml) {
    dir = /more|faster/i.test(ml[2]) ? 1 : -1;
    to = `${dir > 0 ? "+" : "−"}${ml[1]}`;
  }
  if (dir) {
    // Chủ ngữ = phần trước động từ / "from"
    const cut = verbAt >= 0 ? verbAt : text.search(/\bfrom\b/i);
    const subject = ml ? ml[3] : cut > 0 ? text.slice(0, cut) : text;
    let good = dir > 0;
    if (LOWER_BETTER.test(subject)) {
      good = !good;
      // "Cooldown reduction reduced from -1.75s to -1.25s": giảm hồi chiêu ít đi = yếu đi
      if (ft && toNum(ft[1]) < 0 && toNum(ft[2]) < 0) good = !good;
    }
    if (/\b(enemy|enemies)\b.*\b(damage|heal|regen)\b/i.test(subject) && !/slow|reduction|amp/i.test(subject)) good = !good;
    return { kind: good ? "buff" : "nerf", from, to, pct };
  }
  if (/\bno longer\b|\bremoved\b|\bcan't\b|\bcannot\b/i.test(text)) return { kind: "nerf", from, to };
  if (/\b(now also|now has|can now|now grants|now gives|now provides|now applies|now deals|now heals|now ignores|now scales|now also)\b|\badded\b/i.test(text))
    return { kind: "buff", from, to };
  return { kind: "adjust", from, to, pct };
}

/** Dịch các mẫu câu hay gặp; phần tên chỉ số giữ tiếng Anh như trong game */
function toVi(text: string): string {
  // Số trước / sau đã hiện trong ô "A → B" bên cạnh → câu chỉ giữ tên chỉ số và chiều tăng / giảm
  const range = rangeLike(text);
  let m = range ? null : text.match(new RegExp(String.raw`^(.*?)\s*\b(increased|raised|reduced|decreased|lowered)\s+from\s+(${NUM})\s+to\s+(${NUM})(.*)$`, "i"));
  if (m) return `${m[1]} ${UP.test(m[2]) ? "tăng" : "giảm"}${m[5]}`.trim();
  m = text.match(new RegExp(String.raw`^(.*?)\s*\b(increased|raised|reduced|decreased|lowered)\s+by\s+(~?${NUM})(.*)$`, "i"));
  if (m && !FROM_TO.test(text)) return `${m[1]} ${UP.test(m[2]) ? "tăng" : "giảm"}${m[4]}`.trim();
  m = range ? null : text.match(new RegExp(String.raw`^(.*?)\s*\bfrom\s+(${NUM})\s+to\s+(${NUM})(.*)$`, "i"));
  if (m && m[1]) return `${m[1].replace(/\s+(changed|rescaled)$/i, "")}${m[4]}`.trim();
  m = text.match(/^fixed\s+(.*)$/i);
  if (m) return `Sửa lỗi: ${m[1]}`;
  return text;
}

/** Bộ dịch theo từ điển gói Việt hoá; gán lại khi tải danh sách (cần tên tướng / trang bị để giữ nguyên) */
let tr: Translator = (s) => s;

function makeChange(text: string): Change {
  let t = text.replace(/\.$/, "").trim();
  let tier: string | undefined;
  const tm = t.match(/^\(?(T[123])\)?\s*[:\-–]?\s+/) ?? t.match(/^(T[123])\s+(?=\w)/);
  if (tm) {
    tier = tm[1];
    t = t.slice(tm[0].length);
  } else {
    const inner = t.match(/\b(T[123])\b/);
    if (inner && /^(\w+\s+){0,2}T[123]\b/.test(t)) tier = inner[1];
  }
  t = t.charAt(0).toUpperCase() + t.slice(1);
  const c = classify(t);
  return { en: t, vi: tr(toVi(t)), notes: [], notesEn: [], tier, icon: c.kind === "fix" ? undefined : statIcon(t), ...c };
}

// ---------------- Thay đổi chung: chia chủ đề ----------------

const TOPICS: { key: string; label: string; re: RegExp }[] = [
  { key: "rank", label: "Xếp hạng & ghép trận", re: /ranked|matchmaking|\bban(s|ned)?\b|unlock a hero|calibrat|\bmmr\b/i },
  { key: "mode", label: "Chế độ chơi", re: /street brawl|hero labs|\bmode\b/i },
  { key: "boss", label: "Mid-Boss & Rejuv", re: /mid-?boss|rejuv/i },
  { key: "haunt", label: "Haunts", re: /haunt|sinner/i },
  { key: "obj", label: "Công trình & lính", re: /walker|guardian|patron|shrine|trooper|objective|unstable rift/i },
  { key: "map", label: "Bản đồ", re: /crate|snack|zipline|vent|tunnel|\bmap\b|idol|urn|statue|powerup|permanent buff|rope|teleport/i },
  { key: "souls", label: "Souls & lật kèo", re: /soul|bounty|comeback|net worth|\bgold\b|respawn/i },
  { key: "combat", label: "Chiến đấu & chỉ số chung", re: /damage|health|melee|jump|stamina|move ?speed|dash|slide|boon|resist|heal|parry|bullet|amp/i },
];
const OTHER_TOPIC = { key: "other", label: "Khác" };

// ---------------- Ghép dòng với tướng / trang bị ----------------

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/^the\s+/, "")
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .trim();

type Lookup = {
  heroes: Map<string, { key: string; name: string; image: string | null; href: string; id: number }>;
  items: Map<string, { key: string; name: string; sub: string; image: string | null; slot: Entity["slot"] }>;
};

const getLookup = cache(async (): Promise<Lookup> => {
  const [heroes, items] = await Promise.all([getHeroes(), getShopItems()]);
  const h: Lookup["heroes"] = new Map();
  for (const x of heroes) {
    const v = { key: `h${x.id}`, name: x.name, image: x.icon ?? x.card, href: heroPath(x.name), id: x.id };
    h.set(norm(x.name), v);
    // "Mo & Krill" ↔ "Mo and Krill"
    if (x.name.includes("&")) h.set(norm(x.name.replace("&", "and")), v);
  }
  const it: Lookup["items"] = new Map();
  for (const x of items) it.set(norm(x.name), { key: `i${x.id}`, name: x.name, sub: x.nameAlt, image: x.image, slot: x.slot });
  return { heroes: h, items: it };
});

type Line = { owner: string | null; rest: string; notes: string[] };

/** Tách "- Tên: nội dung" ; "-- ghi chú" gắn vào dòng trước */
function changeLines(blocks: Block[]): { lines: Line[]; prose: Block[] } {
  const lines: Line[] = [];
  const prose: Block[] = [];
  // Dòng "- …" đứng trước tiêu đề mục đầu tiên ("[ General ]") là lời dẫn, không phải thay đổi
  const firstHeading = blocks.findIndex((b) => b.t === "h");
  for (const [i, b] of blocks.entries()) {
    if (firstHeading > 0 && i < firstHeading && b.t === "p") {
      prose.push({ t: "p", text: b.text.replace(/^-+\s*/, "") });
      continue;
    }
    if (b.t !== "p" && b.t !== "li") {
      if (b.t === "img" || !lines.length) prose.push(b);
      continue;
    }
    const sub = b.text.match(/^--+\s*(.*)$/);
    if (sub && lines.length) {
      lines[lines.length - 1].notes.push(sub[1].replace(/^note:\s*/i, ""));
      continue;
    }
    const m = b.text.match(/^-\s+(.*)$/);
    if (!m) {
      if (!lines.length) prose.push(b);
      continue;
    }
    const body = m[1];
    const c = body.match(/^([^:]{2,40}):\s+(.*)$/);
    lines.push(c ? { owner: c[1].trim(), rest: c[2], notes: [] } : { owner: null, rest: body, notes: [] });
  }
  return { lines, prose };
}

function verdictOf(buffs: number, nerfs: number, total: number): ChangeKind {
  if (!buffs && !nerfs) return total ? "fix" : "adjust";
  if (!nerfs) return "buff";
  if (!buffs) return "nerf";
  if (nerfs >= buffs * 2) return "nerf";
  if (buffs >= nerfs * 2) return "buff";
  return "adjust";
}

const cleanTitle = (t: string) => t.replace(/\s+/g, " ").trim();
export const patchSlug = (title: string) =>
  cleanTitle(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Ngày của bản: ưu tiên ngày ghi trong tên (MM-DD-YYYY), không có thì theo giờ Việt Nam lúc đăng */
function patchDate(title: string, pub: string) {
  const m = title.match(/(\d{2})-(\d{2})-(\d{4})/);
  if (m) return `${m[3]}-${m[1]}-${m[2]}`;
  const d = new Date(Date.parse(pub) + 7 * 3600 * 1000);
  return d.toISOString().slice(0, 10);
}

type Parsed = Patch & { _lines: Line[] };

async function parse(r: Raw, look: Lookup): Promise<Parsed> {
  const title = cleanTitle(str(r.title));
  const content = str(r.content);
  const time = Date.parse(str(r.pub_date)) / 1000;
  const base = {
    slug: patchSlug(title),
    title,
    date: patchDate(title, str(r.pub_date)),
    time,
    link: str(r.link),
  };
  if (str(r.source) !== "steam") {
    // Bài forum chỉ có khung dẫn sang Steam với đoạn trích ngắn
    const url = content.match(/data-url="([^"]+)"/)?.[1];
    const snip = decode(content.match(/js-unfurl-desc">([\s\S]*?)<\/div>/)?.[1] ?? "").replace(/\s+/g, " ").trim();
    return {
      ...base,
      link: url ?? base.link,
      kind: "old",
      hasPage: false,
      nerf: 0,
      adjust: 0,
      buff: 0,
      general: 0,
      top: null,
      snippet: snip,
      cover: null,
      heroKeys: [],
      itemKeys: [],
      entities: [],
      generalTopics: [],
      article: [],
      _lines: [],
    };
  }

  const blocks = toBlocks(content);
  const { lines, prose } = changeLines(blocks);
  const entities = new Map<string, Entity>();
  const general = new Map<string, GeneralTopic>();

  for (const l of lines) {
    const owner = l.owner ? norm(l.owner) : null;
    const hero = owner ? look.heroes.get(owner) : undefined;
    const item = !hero && owner ? look.items.get(owner) : undefined;
    if (hero || item) {
      const key = hero ? hero.key : item!.key;
      let e = entities.get(key);
      if (!e) {
        e = hero
          ? { type: "hero", key, name: hero.name, sub: "", image: hero.image, href: hero.href, slot: null, verdict: "adjust", buffs: 0, nerfs: 0, groups: [] }
          : {
              type: "item",
              key,
              name: item!.name,
              sub: item!.sub,
              image: item!.image,
              href: "/items",
              slot: item!.slot,
              verdict: "adjust",
              buffs: 0,
              nerfs: 0,
              groups: [],
            };
        entities.set(key, e);
      }
      // Tướng: "Kỹ năng - thay đổi" → nhóm theo kỹ năng
      let label: string | null = null;
      let text = l.rest;
      if (hero) {
        const dash = text.match(/^([^-–:]{2,40}?)\s+[-–]\s+(.*)$/);
        if (dash && !/\d/.test(dash[1])) {
          label = dash[1].trim();
          text = dash[2];
        }
      }
      const ch = makeChange(text);
      ch.notesEn = l.notes;
      ch.notes = l.notes.map(tr);
      let g = e.groups.find((x) => x.label === label);
      if (!g) {
        g = { label, icon: null, changes: [] };
        // Thay đổi chung của tướng lên đầu
        if (label === null) e.groups.unshift(g);
        else e.groups.push(g);
      }
      g.changes.push(ch);
      continue;
    }
    // Thay đổi chung
    const full = l.owner ? `${l.owner}: ${l.rest}` : l.rest;
    const topic = TOPICS.find((t) => t.re.test(full)) ?? OTHER_TOPIC;
    let g = general.get(topic.key);
    if (!g) general.set(topic.key, (g = { key: topic.key, label: topic.label, changes: [] }));
    const ch = makeChange(l.rest);
    if (l.owner) {
      ch.en = `${l.owner}: ${ch.en}`;
      ch.vi = `${l.owner}: ${ch.vi}`;
    }
    ch.notesEn = l.notes;
    ch.notes = l.notes.map(tr);
    // Thay đổi chung không chia tăng / giảm sức mạnh (trừ sửa lỗi)
    if (ch.kind !== "fix") ch.kind = "adjust";
    g.changes.push(ch);
  }

  for (const e of entities.values()) {
    const all = e.groups.flatMap((g) => g.changes);
    e.buffs = all.filter((c) => c.kind === "buff").length;
    e.nerfs = all.filter((c) => c.kind === "nerf").length;
    e.verdict = verdictOf(e.buffs, e.nerfs, all.length);
  }
  const list = [...entities.values()];
  const count = (v: ChangeKind) => list.filter((e) => e.verdict === v).length;
  const topE = [...list].sort((a, b) => b.groups.flatMap((g) => g.changes).length - a.groups.flatMap((g) => g.changes).length)[0];
  const generalTopics = [...TOPICS, OTHER_TOPIC].map((t) => general.get(t.key)).filter((g): g is GeneralTopic => Boolean(g));
  const generalCount = generalTopics.reduce((s, g) => s + g.changes.length, 0);
  const isNews = !lines.length;
  const firstText = prose.find((b): b is { t: "p"; text: string } => b.t === "p");
  const cover = prose.find((b): b is { t: "img"; src: string } => b.t === "img")?.src ?? null;

  return {
    ...base,
    // "Minor Update" luôn là bản nhỏ dù dài (vd. bản sửa lỗi nhiều dòng); còn lại bản dài là bản lớn
    kind: isNews ? "news" : /\bminor\b/i.test(title) ? "minor" : content.length >= BIG_PATCH_CHARS ? "big" : "minor",
    hasPage: true,
    nerf: count("nerf"),
    adjust: count("adjust"),
    buff: count("buff"),
    general: generalCount,
    top: topE ? { name: topE.name, image: topE.image, type: topE.type } : null,
    snippet: clip(firstText?.text ?? "", 220),
    cover: cover ? (img(cover, 640) ?? cover) : null,
    heroKeys: list.filter((e) => e.type === "hero").map((e) => e.key),
    itemKeys: list.filter((e) => e.type === "item").map((e) => e.key),
    entities: list,
    generalTopics,
    article: isNews ? blocks : prose.filter((b) => b.t !== "h"),
    _lines: lines,
  };
}

/** Tải và phân tích mọi bản (vài trăm KB chữ), giữ 1 phút trong bộ nhớ cho các trang dựng liền nhau. Rỗng khi lỗi */
const loadAll = memo(async (): Promise<Parsed[]> => {
  try {
    const res = await fetch("https://api.deadlock-api.com/v2/patches", { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) return [];
    const look = await getLookup();
    const names = new Map<string, string>();
    for (const h of look.heroes.values()) names.set(h.name, h.name);
    for (const it of look.items.values()) names.set(it.name, it.name);
    tr = makeTranslator({ ...vi.labelsEn, ...viExtra.labels }, names);
    // deadlock-api chỉ có nội dung ~10 bản gần nhất (còn lại là link forum) → bổ sung bản cũ từ Steam News
    const steam = await steamNews();
    const list = await Promise.all([...data, ...steam].map((r) => parse(r as Raw, look)));
    // Trùng tên (deadlock-api + Steam News, hoặc Steam + forum cùng bản) → giữ bản đầu tiên có nội dung
    const seen = new Set<string>();
    const full = list
      .sort((a, b) => Number(b.hasPage) - Number(a.hasPage) || b.time - a.time)
      .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)));
    // Bài forum cũ (chỉ có link) trùng ngày với một bản đã có nội dung → bỏ
    const days = new Set(full.filter((p) => p.hasPage).map((p) => p.date));
    return full.filter((p) => p.hasPage || !days.has(p.date)).sort((a, b) => b.time - a.time);
  } catch (err) {
    console.error("[deadlock-api] patches lỗi:", err);
    return [];
  }
}, 60_000, (r) => r.length > 0);

/** Như loadAll, nhưng không tải được thì trang tĩnh giữ bản cũ (requireData) */
async function allPatches() {
  const all = await loadAll();
  await requireData({ "ghi chú cập nhật": all.length });
  return all;
}

/** Danh sách mọi bản cập nhật (mới nhất trước) */
export async function getPatchList(): Promise<PatchSummary[]> {
  return (await allPatches()).map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    time: p.time,
    kind: p.kind,
    link: p.link,
    hasPage: p.hasPage,
    nerf: p.nerf,
    adjust: p.adjust,
    buff: p.buff,
    general: p.general,
    top: p.top,
    snippet: p.snippet,
    cover: p.cover,
    heroKeys: p.heroKeys,
    itemKeys: p.itemKeys,
  }));
}

/**
 * Câu mà từ điển còn để lẫn nhiều tiếng Anh → nhờ Gemini dịch lại (miễn phí, mỗi bản một lần, có cache).
 * Không có key / lỗi → giữ bản dịch từ điển. Trả về các câu AI đã dịch.
 */
async function translateWithAi(patch: Patch, abilityVi: Map<string, string>, waitMs?: number, withArticle = true) {
  const changes = [...patch.entities.flatMap((e) => e.groups.flatMap((g) => g.changes)), ...patch.generalTopics.flatMap((t) => t.changes)];
  const lines = new Map<string, AiLine>();
  for (const c of changes) {
    if (englishRatio(c.vi) > 0) lines.set(c.en, { text: c.en, dropNumbers: Boolean(c.to) });
    c.notesEn.forEach((n, i) => englishRatio(c.notes[i] ?? n) > 0 && lines.set(n, { text: n, dropNumbers: false }));
  }
  // Gọi riêng, đừng gộp vào `lines`: bản dịch được lưu theo từng phần 40 câu của `lines`, chen thêm câu là mọi phần đã dịch thành không khớp
  const more = new Map<string, AiLine>();
  const article = withArticle ? patch.article.filter((b) => b.t !== "img" && /[a-z]{3}/i.test(b.text.replace(/https?:\/\/\S+/g, ""))) : [];
  for (const b of article) if (b.t !== "img") more.set(b.text, { text: b.text, dropNumbers: false });
  for (const c of changes) {
    if (!lines.has(c.en) && hasShortEnglish(c.vi)) more.set(c.en, { text: c.en, dropNumbers: Boolean(c.to) });
    c.notesEn.forEach((n, i) => !lines.has(n) && hasShortEnglish(c.notes[i] ?? n) && more.set(n, { text: n, dropNumbers: false }));
  }
  if (!lines.size && !more.size) return null;
  const look = await getLookup();
  const ctx = {
    glossary: { ...vi.labelsEn, ...viExtra.labels },
    abilities: Object.fromEntries(abilityVi),
    keep: [...[...look.heroes.values()].map((h) => h.name), ...[...look.items.values()].map((i) => i.name)],
  };
  const parts = await Promise.all([lines, more].map((m) => aiTranslate(patch.slug, [...m.values()], ctx, waitMs)));
  const ai = new Map(parts.flatMap((m) => [...(m ?? [])]));
  if (!ai.size) return null;
  for (const b of article) {
    const v = b.t !== "img" && ai.get(b.text);
    if (v) Object.assign(b, { text: v, en: b.text });
  }
  for (const c of changes) {
    const v = ai.get(c.en);
    // Số trước / sau đã có trong ô "A → B": bỏ cụm "từ A lên B" nếu AI vẫn viết
    if (v) c.vi = c.from && c.to ? v.replace(` từ ${c.from} lên ${c.to}`, "").replace(` từ ${c.from} xuống ${c.to}`, "").replace(` từ ${c.from} đến ${c.to}`, "") : v;
    c.notes = c.notesEn.map((n, i) => ai.get(n) ?? c.notes[i]);
  }
  return ai;
}

/** Một bản cập nhật kèm bản trước / sau (để chuyển trang). Giữ 1 phút trong bộ nhớ: lịch sử của mỗi tướng / trang bị cần tới cả chục bản */
export const getPatch = memo(async (slug: string, opts: { aiWaitMs?: number; article?: boolean } = {}): Promise<{ patch: Patch; newer: PatchSummary | null; older: PatchSummary | null; ai: Record<string, string> } | null> => {
  const all = await allPatches();
  const i = all.findIndex((p) => p.slug === slug && p.hasPage);
  if (i < 0) return null;
  // Chép riêng ra vì phần dưới sửa trực tiếp vào từng thay đổi
  const { _lines, ...patch } = structuredClone(all[i]);
  void _lines;
  // Gắn icon kỹ năng (tên tiếng Việt) cho nhóm thay đổi của tướng
  const heroes = await getHeroes();
  const abilityVi = new Map<string, string>();
  await Promise.all(
    patch.entities
      .filter((e) => e.type === "hero")
      .map(async (e) => {
        const hero = heroes.find((h) => `h${h.id}` === e.key);
        if (!hero) return;
        const abilities = await getHeroAbilities(hero).catch((): Awaited<ReturnType<typeof getHeroAbilities>> => []);
        for (const a of abilities) if (a.nameAlt && a.nameAlt !== a.name) abilityVi.set(a.nameAlt, a.name);
        for (const g of e.groups) {
          if (!g.label) continue;
          const a = abilities.find((x) => norm(x.nameAlt || x.name) === norm(g.label!) || norm(x.name) === norm(g.label!));
          if (a) {
            g.label = a.name;
            g.icon = a.image;
            g.slot = abilities.indexOf(a) + 1;
          }
        }
      }),
  );
  // Tên kỹ năng tiếng Anh trong câu → tên Việt (như nhãn nhóm)
  if (abilityVi.size) {
    const keys = [...abilityVi.keys()].sort((a, b) => b.length - a.length).map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = new RegExp(`\\b(${keys.join("|")})\\b`, "g");
    const swap = (c: Change) => {
      c.vi = c.vi.replace(re, (m) => abilityVi.get(m) ?? m);
      c.notes = c.notes.map((n) => n.replace(re, (m) => abilityVi.get(m) ?? m));
    };
    for (const e of patch.entities) for (const g of e.groups) g.changes.forEach(swap);
    for (const t of patch.generalTopics) t.changes.forEach(swap);
  }
  const ai = await translateWithAi(patch, abilityVi, opts.aiWaitMs, opts.article);
  const items = await getShopItems();
  for (const e of patch.entities) if (e.type === "item") e.item = items.find((x) => `i${x.id}` === e.key);
  const list = await getPatchList();
  const pick = (p: Parsed | undefined) => (p ? (list.find((x) => x.slug === p.slug) ?? null) : null);
  return {
    patch,
    newer: pick(all.slice(0, i).reverse().find((x) => x.hasPage)),
    older: pick(all.slice(i + 1).find((x) => x.hasPage)),
    ai: Object.fromEntries(ai ?? []),
  };
}, 60_000);

/** Đoạn mở đầu của bài thông báo bằng tiếng Việt (trang danh sách): chỉ lấy bản đã dịch sẵn, chưa có thì giữ câu gốc */
export const withViSnippets = (list: PatchSummary[]) =>
  Promise.all(
    list.map(async (p) => {
      if (!p.hasPage || p.kind !== "news") return p;
      const found = await getPatch(p.slug, { aiWaitMs: 0 }).catch(() => null);
      const first = found?.patch.article.find((b): b is Extract<Block, { text: string }> => b.t === "p");
      return first ? { ...p, snippet: first.text.slice(0, 220) } : p;
    }),
  );

/** Một bản cập nhật có đổi tướng này: thông tin bản + các thay đổi của tướng */
export type HeroPatch = Pick<PatchSummary, "slug" | "title" | "date" | "kind"> & { entity: Entity };

/** Các thay đổi của một tướng qua từng bản cập nhật (mới nhất trước) */
export const getHeroPatches = (heroId: number, limit = 40) => getEntityPatches(`h${heroId}`, limit);
/** Các thay đổi của một trang bị qua từng bản cập nhật (mới nhất trước) */
export const getItemPatches = (itemId: number, limit = 40) => getEntityPatches(`i${itemId}`, limit);

async function getEntityPatches(key: string, limit: number): Promise<HeroPatch[]> {
  const list = (await getPatchList()).filter((p) => p.hasPage && (p.heroKeys.includes(key) || p.itemKeys.includes(key))).slice(0, limit);
  const out = await Promise.all(
    list.map(async (s) => {
      // Nhiều bản cùng lúc: chỉ chờ dịch AI ngắn (bản đã dịch lấy từ cache), phần chưa dịch chạy tiếp ở nền
      const r = await getPatch(s.slug, { aiWaitMs: 2500, article: false }).catch(() => null);
      const entity = r?.patch.entities.find((e) => e.key === key);
      return entity ? { slug: s.slug, title: s.title, date: s.date, kind: s.kind, entity } : null;
    }),
  );
  return out.filter((x): x is HeroPatch => x !== null);
}

/** Thông báo trên Steam (có đủ nội dung các bản cũ), đổi BBCode → HTML giống deadlock-api */
async function steamNews(): Promise<Raw[]> {
  try {
    const res = await fetch(
      "https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1422450&count=100&maxlength=0&feeds=steam_community_announcements",
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { appnews?: { newsitems?: Raw[] } };
    const items = json.appnews?.newsitems ?? [];
    return items.map((n) => ({
      source: "steam",
      title: str(n.title),
      pub_date: new Date(Number(n.date) * 1000).toISOString(),
      link: str(n.url),
      content: bbToHtml(str(n.contents)),
    }));
  } catch (err) {
    console.error("[steam] news lỗi:", err);
    return [];
  }
}

/** BBCode của Steam → HTML (chỉ các thẻ bộ đọc patch dùng: p, b, h, ul/li, img) */
function bbToHtml(bb: string) {
  return bb
    .replace(/\{STEAM_CLAN_IMAGE\}/g, "https://clan.akamai.steamstatic.com/images")
    .replace(/\\\[/g, "[")
    .replace(/\[img(?:\s+src="([^"]+)")?[^\]]*\]([^[]*)(?:\[\/img\])?/gi, (_, src: string | undefined, inner: string) => `<img src="${src || inner.trim()}">`)
    .replace(/\[url=[^\]]*\]([\s\S]*?)\[\/url\]/gi, "$1")
    .replace(/\[p\]/gi, '<p class="bb_paragraph">')
    .replace(/\[\/p\]/gi, "</p>")
    .replace(/\[(\/?)(b|i|u|h1|h2|h3|ul|ol|li)\]/gi, "<$1$2>")
    .replace(/\[list\]/gi, "<ul>")
    .replace(/\[\/list\]/gi, "</ul>")
    .replace(/\[\*\]/g, "<li>")
    .replace(/\[\/?(previewyoutube|video|table|tr|td|th|hr|quote|spoiler|strike|olist|url)[^\]]*\]/gi, "")
    .replace(/\n/g, "<br>");
}

