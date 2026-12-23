import vi from "@/data/vi.json";
import viExtra from "@/data/vi-extra.json";
import shopFilters from "@/data/shop-filters.json";
import type { AbilityTooltip, ItemTooltip, Stat, StatTone, TooltipBlock } from "./types";

/**
 * Dựng dữ liệu tooltip giống trong game từ JSON của deadlock-api,
 * dùng chữ tiếng Việt từ gói Deadlock VN (src/data/vi.json) khi có.
 * Mọi thông số có nhãn mà API trả về đều được đưa ra (phần "extras").
 */

type Raw = Record<string, unknown>;
type Descs = Record<string, { desc?: string; t1_desc?: string; t2_desc?: string; t3_desc?: string }>;

const VI_DESCS = vi.descs as Descs;
const VI_LABELS = vi.labels as Record<string, string>;
const VI_INLINE = vi.inline as Record<string, string>;
const VI_FILTERS = vi.filters as Record<string, string>;
/** Nhãn tiếng Anh của API → tiếng Việt (học từ dữ liệu, xem scripts/build-vi.mjs) */
const VI_LABELS_EN = vi.labelsEn as Record<string, string>;
const VI_HEADERS_EN = vi.headersEn as Record<string, string>;
/** Câu mô tả tiếng Anh (đã chuẩn hoá) → câu trong gói Việt hoá, ghép theo cùng khoá (scripts/build-vi.mjs) */
const VI_SENTENCES = (vi as { sentences?: Record<string, string> }).sentences ?? {};
/** Tên hiệu ứng: Petrify → "Hóa Đá" */
const VI_STATUS = (vi as { status?: Record<string, string> }).status ?? {};
/** Dịch bổ sung (tay) cho câu / nhãn / tiêu đề mà gói Việt hoá chưa có hoặc đã cũ */
const VI_EXTRA = viExtra as { texts: Record<string, string>; labels: Record<string, string>; headers: Record<string, string>; names: Record<string, string> };

const str = (v: unknown) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const obj = (v: unknown): Raw => (v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Chi phí điểm kỹ năng của 3 bậc nâng cấp */
const TIER_COSTS = [1, 2, 5];

/** Các thông số hiển thị dạng "chip" ở đầu tooltip kỹ năng */
const CHIP_KEYS = ["AbilityCastRange", "Radius", "AbilityDuration", "AbilityChannelTime"];

/** Hiển thị ở phần đầu, không lặp lại trong "extras" */
const HEADER_KEYS = ["AbilityCooldown", "AbilityCharges", "AbilityCooldownBetweenCharge"];

const ACTIVATION: Record<string, string> = {
  passive: "Nội Tại",
  press: "Kích Hoạt",
  instant_cast: "Dùng Ngay",
  instant_cast_toggle: "Bật / Tắt",
};

/** Tiêu đề nhóm thông số chưa có trong gói Việt hoá (dịch tay) */
const HEADER_VI: Record<string, string> = {
  "Passive:": "Nội Tại:",
  "On Hit:": "Khi Trúng Đòn:",
  "On hit": "Khi Trúng Đòn",
  "On Hero Hit:": "Khi Trúng Tướng:",
  "On Landing:": "Khi Tiếp Đất:",
  "On Attach:": "Khi Bám Vào:",
  "On Hero Kill:": "Khi Hạ Gục Tướng:",
  "On Kill:": "Khi Hạ Gục:",
  "Effect Per Stack:": "Hiệu Ứng Mỗi Cộng Dồn:",
  "Napalm Effects:": "Hiệu Ứng Napalm:",
  "On Activate": "Khi Kích Hoạt",
  "Barrier:": "Lá Chắn:",
  Spade: "Bích",
  Diamond: "Rô",
  Club: "Chuồn",
  Heart: "Cơ",
  "Upon reaching target:": "Khi Tới Mục Tiêu:",
  "On Slide:": "Khi Trượt:",
  "On Stack:": "Khi Cộng Dồn:",
  "On Cast:": "Khi Thi Triển:",
  "On Proc:": "Khi Kích Phát:",
  "#ability_header_on_channel_complete": "Khi Vận Xong:",
  "On Buff:": "Khi Tăng Cường:",
  "On Enemy Hit:": "Khi Trúng Địch:",
  "On Revive:": "Khi Hồi Sinh:",
  "On Friendly Hit:": "Khi Trúng Đồng Minh:",
  "On Hit Friendly:": "Khi Trúng Đồng Minh:",
  "On Wall Hit": "Khi Đập Vào Tường",
  "On Impact": "Khi Va Chạm",
  Explosion: "Vụ Nổ",
  "Cost of Stay": "Phí Lưu Trú",
  "Failure to Check-Out": "Không Trả Phòng",
  "While a Guest": "Khi Là Khách",
  "While Blasted:": "Khi Bị Thổi Bay:",
  "On Close Range": "Ở Tầm Gần",
  "After ambushing:": "Sau Khi Phục Kích:",
  "On Isolated Hero Death:": "Khi Tướng Bị Cô Lập Chết:",
  "While Blessed:": "Khi Được Ban Phước:",
  "On Debuff:": "Khi Gây Hiệu Ứng Bất Lợi:",
  "Following Hero:": "Khi Theo Tướng:",
  "Following Trooper:": "Khi Theo Lính:",
  "On Pommel Hit:": "Khi Trúng Chuôi Kiếm:",
  "On Perfect Hold:": "Khi Giữ Hoàn Hảo:",
  "On Bullet Hit": "Khi Đạn Trúng",
  "On Explode": "Khi Phát Nổ",
  "Soothing Brew:": "Thuốc Xoa Dịu:",
  "Silencing Brew:": "Thuốc Câm Lặng:",
  "Scalding Brew:": "Thuốc Bỏng Rát:",
  "On Square:": "Ô Vuông:",
  "Banner Aura": "Hào Quang Cờ Hiệu",
  "Banner Slam": "Cắm Cờ Hiệu",
};

/** Tên hiệu ứng trạng thái không có trong InlineAttribute_* */
const STATUS_VI: Record<string, string> = {
  Displacement: "Hất Văng",
  Knockdown: "Hạ Gục",
  Stun: "Choáng",
  Silence: "Câm Lặng",
  Immobilize: "Bất Động",
  Sleep: "Ngủ",
  Disarm: "Tước Vũ Khí",
  Curse: "Nguyền Rủa",
  Slow: "Làm Chậm",
  Root: "Trói Chân",
  Unstoppable: "Không Thể Cản Phá",
  EMP: "Vô Hiệu Trang Bị",
  Silenced: "Câm Lặng",
  Invulnerable: "Bất Tử",
  Invisible: "Tàng Hình",
  Tethered: "Bị Trói",
};

/** Phím mặc định cho {g:citadel_binding:'…'} (hiện thành ô phím như trong game) */
const KEYS_VI: Record<string, string> = {
  Attack: "Chuột Trái",
  ADS: "Chuột Phải",
  AltCast: "Chuột Giữa",
  Reload: "R",
  Crouch: "Ctrl",
  Roll: "Shift",
  Mantle: "Space",
  "Default.Mantle": "Space",
  MoveForward: "W",
  Ability1: "1",
  Ability2: "2",
  Ability3: "3",
  Ability4: "4",
  "Default.Scoreboard": "Tab",
  OpenHeroSheet: "Bảng Tướng",
};

/** Nhãn thông số không có trong gói Việt hoá (dịch tay) */
const LABEL_VI: Record<string, string> = {
  "Buildup Per Shot": "Tích Tụ Mỗi Phát",
  "Buildup Decay Time": "Thời Gian Tích Tụ Phai",
  "Buildup Duration": "Thời Gian Tích Tụ",
  "Bonus Radius": "Bán Kính Cộng Thêm",
  "Secondary Fire Weapon Damage": "Sát Thương Vũ Khí (Bắn Phụ)",
  "Spirit Power Steal": "Cướp Sức Mạnh Phép",
  "Bonus Fly Speed": "Tốc Độ Bay Cộng Thêm",
  EMP: "EMP",
  "Death Required": "Số Lần Chết Cần",
  "Collection Range": "Tầm Thu Thập",
  "Ghouls Raised": "Xác Sống Được Gọi Dậy",
  "Dance Movespeed": "Tốc Độ Khi Nhảy Múa",
  "Base Burn Duration": "Thời Gian Cháy Gốc",
  "Extend Per Bullet": "Kéo Dài Mỗi Viên Đạn",
  Silenced: "Câm Lặng",
  "Fear Buildup Time": "Thời Gian Tích Tụ Sợ Hãi",
  "Fear Buildup Decay Time": "Thời Gian Sợ Hãi Phai",
  "Look Angle": "Góc Nhìn",
  "Bell Lifetime": "Thời Gian Tồn Tại Của Chuông",
  Petrify: "Hoá Đá",
  DPS: "Sát Thương Mỗi Giây",
};

const ABILITY_KIND: Record<string, string> = { signature: "Kỹ năng", ultimate: "Tuyệt chiêu", melee: "Cận chiến" };

// ---------- Số ----------

function parseVal(v: unknown): { n: number | null; unit: string } {
  const s = str(v).trim();
  const m = /^([+-]?\d*\.?\d+)\s*([a-z%]*)$/i.exec(s);
  return m ? { n: parseFloat(m[1]), unit: m[2] } : { n: null, unit: "" };
}

const fmt = (n: number) => n.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

/** `forceSign`: luôn hiện + / - (dùng cho chỉ số cộng thêm) */
function formatProp(p: Raw, value: unknown = p.value, forceSign = false): string | null {
  const { n, unit } = parseVal(value);
  if (n == null || n === 0) return null;
  let prefix = str(p.prefix);
  const postfix = str(p.postfix) || unit;
  // Thông số hiển thị dạng âm (vd: làm chậm "-16%"): phần cộng thêm cũng mang dấu âm
  if (forceSign) prefix = (n < 0) !== (prefix === "-") ? "-" : "+";
  else if (prefix === "{s:sign}") prefix = n < 0 ? "-" : "+";
  else if (prefix.includes("{")) prefix = "";
  const shown = prefix === "-" || prefix === "+" ? Math.abs(n) : n;
  return `${prefix}${fmt(shown)}${postfix}`;
}

function toneOf(p: Raw): StatTone {
  const c = str(p.css_class).toLowerCase();
  if (/tech|spirit/.test(c)) return "spirit";
  if (/weapon|bullet|ammo|clip|fire_rate/.test(c)) return "weapon";
  if (/health|heal|regen|armor|resist/.test(c)) return "vitality";
  return "default";
}

function scaleOf(p: Raw): Stat["scale"] {
  const sf = obj(p.scale_function);
  const factor = typeof sf.stat_scale === "number" ? sf.stat_scale : null;
  if (!factor) return null;
  const type = str(sf.specific_stat_scale_type);
  const cls = str(sf.class_name);
  if (type === "ETechPower" || /tech_damage|tech_dps/.test(cls)) return { factor: fmt(factor), kind: "spirit" };
  if (/Weapon/.test(type) || /weapon/.test(cls)) return { factor: fmt(factor), kind: "weapon" };
  return null;
}

/** Thông số API không ghi nhãn nhưng game có hiện (Bullet / Spirit Resilience: "50% Ngưỡng Máu") */
const KEY_LABEL_VI: Record<string, string> = { HealthThreshold: "Ngưỡng Máu" };

function labelOf(props: Raw, key: string) {
  const en = str(obj(props[key]).label).trim();
  // labelVi: nhãn dịch riêng của trang bị The Broker (src/lib/broker.ts)
  return (str(obj(props[key]).labelVi) || undefined) ?? VI_LABELS[key] ?? VI_LABELS_EN[en] ?? LABEL_VI[en] ?? VI_EXTRA.labels[en] ?? (en || KEY_LABEL_VI[key] || "");
}

/** Tiêu đề nhóm thông số ("On Wall Hit:") → tiếng Việt */
const headerVi = (en: string) =>
  VI_HEADERS_EN[en] ?? HEADER_VI[en] ?? VI_EXTRA.headers[en] ?? (en.startsWith("#") ? "" : en);

/** Ảnh có tên trong dữ liệu game nhưng deadlock-api không có file (404) → coi như không có icon */
const MISSING_ICON = /\/icon_petrify\.png$/;
const iconUrl = (v: unknown) => (str(v).startsWith("http") && !MISSING_ICON.test(str(v)) ? str(v) : null);

function stat(props: Raw, key: string, override?: { value: unknown; forceSign?: boolean }): Stat | null {
  const p = obj(props[key]);
  const raw = override ? override.value : p.value;
  if (parseVal(raw).n === -1 && !override) return null; // -1 = giá trị "không dùng" trong dữ liệu game
  // Ngưỡng máu API không ghi đơn vị, game hiện "50%"
  const value = formatProp(key === "HealthThreshold" && !str(p.postfix) ? { ...p, postfix: "%" } : p, raw, override?.forceSign);
  const label = labelOf(props, key);
  if (!value || !label) return null;
  return {
    key,
    value,
    label,
    icon: iconUrl(p.icon),
    tone: toneOf(p),
    scale: override ? null : scaleOf(p),
    // Tích dần mỗi phát: game đổi theo vũ khí của từng tướng (vd Silencer: Ivy 6,6%, Seven 14,1%, Paige 32,1% mỗi viên)
    ...(str(obj(p.scale_function).specific_stat_scale_type) === "EBuildUpRate" ? { note: "tuỳ vũ khí của tướng" } : {}),
  };
}

/**
 * Ô hiệu ứng trạng thái của trang bị (StatusEffectEMP → "Bị Câm Lặng 2,5s"). API không ghi thông số thời gian đi kèm:
 * lấy thông số thời gian riêng của hiệu ứng, không có thì thời gian chung của trang bị.
 */
const ITEM_STATUS: Record<string, { label: string; keys: string[] }> = {
  StatusEffectEMP: { label: "Bị Câm Lặng", keys: ["SilenceDuration", "EMPDuration", "AbilityDuration"] },
  StatusEffectDisarmed: { label: "Bị Tước Vũ Khí", keys: ["DisarmDuration", "AbilityDuration"] },
  StatusEffectStun: { label: "Choáng", keys: ["StunDuration", "AbilityDuration"] },
  StatusEffectImmobilize: { label: "Bất Động", keys: ["TetherDuration", "ImmobilizeDuration", "AbilityDuration"] },
  StatusEffectInvisible: { label: "Tàng Hình", keys: ["InvisDuration", "AbilityDuration"] },
  StatusEffectInfiniteClip: { label: "Đạn Vô Hạn", keys: ["AbilityDuration"] },
};
function itemStatusStat(props: Raw, key: string, withIcon: unknown[], shownHere: string[] = []): Stat | null {
  const def = ITEM_STATUS[key];
  const ic = obj(withIcon.find((w) => str(obj(w).name) === key));
  if (!def && !str(ic.localized_name)) return null;
  // Thông số thời gian đã có ô / dòng riêng trong cùng đoạn (vd Shadow Weave "13s Thời Gian Tàng Hình") → ô hiệu ứng chỉ ghi tên
  const found = def?.keys.find((k) => (parseVal(obj(props[k]).value).n ?? 0) > 0);
  const valueKey = found && !shownHere.includes(found) ? found : undefined;
  const name = str(ic.localized_name);
  return {
    key,
    value: valueKey ? (formatProp(obj(props[valueKey])) ?? "") : "",
    label: def?.label ?? STATUS_VI[name] ?? name,
    icon: iconUrl(ic.icon),
    tone: "default",
    scale: null,
  };
}

const stats = (props: Raw, keys: unknown[]) =>
  keys.map((k) => stat(props, str(k))).filter((s): s is Stat => s !== null);

/**
 * Ô thông số quan trọng của kỹ năng. Ngoài thông số thường còn có "hiệu ứng trạng thái"
 * (StatusEffectStun…) không nằm trong properties: hiện tên hiệu ứng + thời gian nếu có.
 */
function importantStat(props: Raw, p: Raw): Stat | null {
  const key = str(p.important_property);
  const iconOverride = str(p.important_property_icon);
  const normal = stat(props, key);
  if (normal) return iconUrl(iconOverride) ? { ...normal, icon: iconUrl(iconOverride) } : normal;
  // Thông số thường có giá trị 0 ở bậc gốc (chỉ có khi nâng cấp) → ẩn như trong game
  if (!key.startsWith("StatusEffect") && !str(p.status_effect_name)) return null;
  const name = str(p.status_effect_name) || key.replace(/^StatusEffect/, "");
  if (!name) return null;
  const label = VI_INLINE[name] ? VI_INLINE[name].replace(/^./, (c) => c.toUpperCase()) : (STATUS_VI[name] ?? VI_STATUS[name] ?? name);
  const valueKey = str(p.status_effect_value);
  const value = valueKey ? formatProp(obj(props[valueKey])) : null;
  return {
    // Dùng key của thông số thời gian để không lặp lại ở "Thông số khác"
    key: value ? valueKey : key,
    value: value ?? "",
    label,
    icon: iconUrl(iconOverride),
    tone: "default",
    scale: null,
  };
}

/** Dòng nâng cấp tăng hệ số theo Sức Mạnh Phép / Vũ Khí (không phải giá trị cộng thẳng) */
const isScaleUpgrade = (u: unknown) => str(obj(u).upgrade_type) === "EAddToScale" || Boolean(str(obj(u).scale_stat_filter));

/** Chỉ số cộng thêm dạng [{name, bonus}] */
const bonusStats = (props: Raw, list: unknown[]) =>
  list
    .map((u) => stat(props, str(obj(u).name), { value: obj(u).bonus, forceSign: true }))
    .filter((s): s is Stat => s !== null);

/** Mọi thông số có nhãn chưa được hiển thị ở chỗ khác */
const extraStats = (props: Raw, shown: Set<string>) =>
  Object.keys(props)
    .filter((k) => !shown.has(k))
    .map((k) => stat(props, k))
    .filter((s): s is Stat => s !== null);

// ---------- HTML ----------

/** Chỉ giữ <span class="..."> và <br>, mọi thứ khác bị bỏ / escape */
function sanitize(html: string): string {
  return html
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .split(/(<[^>]*>)/g)
    .map((part) => {
      if (!part.startsWith("<")) return part.replace(/</g, "&lt;").replace(/>/g, "&gt;");
      if (/^<br\s*\/?>$/i.test(part)) return "<br>";
      const open = /^<span(?:\s+class\s*=\s*"([^"]*)")?[^>]*>$/i.exec(part);
      if (open) return `<span class="${(open[1] ?? "").replace(/[^\w -]/g, "")}">`;
      if (/^<\/span>$/i.test(part)) return "</span>";
      return "";
    })
    .join("")
    .replace(/^(\s|<br>)+|(\s|<br>)+$/g, "")
    .trim();
}

/**
 * Chỉnh câu sau khi dịch: thêm dấu cách sau dấu chấm câu dính liền chữ (API nối câu không cách: "vĩnh viễn.Giữ"),
 * viết hoa chữ cái đầu đoạn (câu tách từ mô tả chung có thể bắt đầu bằng chữ thường).
 */
function tidy(html: string): string {
  const L = "A-Za-zÀ-ỹĐđ";
  const spaced = html.replace(new RegExp(`([.!?])((?:<[^>]+>)*)([${L}])`, "g"), "$1 $2$3");
  return spaced.replace(new RegExp(`^((?:\\s|<[^>]+>)*)([a-zà-ỹđ])`), (_, pre: string, c: string) => pre + c.toUpperCase());
}

/** Các con số trong bản tiếng Anh (API đã điền sẵn số), theo thứ tự xuất hiện */
function numbersIn(english: string): string[] {
  const text = english.replace(/<svg[\s\S]*?<\/svg>/gi, "").replace(/<[^>]+>/g, " ");
  return [...text.matchAll(/\d+(?:\.\d+)?/g)].map((m) => fmt(parseFloat(m[0])));
}

/**
 * Điền {s:Prop} và {g:citadel_inline_attribute:'X'} trong chuỗi bản địa hoá.
 * Bản Việt hoá đôi khi đặt tên biến khác API (vd ImmobilizeTrap_CurseDuration ↔ TetherDuration):
 * khi không tìm được, lấy con số cùng vị trí trong bản tiếng Anh.
 */
function fill(template: string, value: (key: string) => string | null, english = ""): string {
  const fallback = numbersIn(english);
  let index = 0;
  let sentenceStart = true;
  return template
    .replace(
      /\{g:citadel_inline_attribute:'([^']+)'\}/g,
      // Thuộc tính dạng biểu tượng (SpiritIcon): game vẽ icon nhỏ, không có chữ
      (_, a: string) =>
        /Icon$/.test(a) && !VI_INLINE[a]
          ? `<span class="inline-icon ${a}"></span>`
          : `<span class="inline-attribute-label ${a}">${VI_INLINE[a] ?? a}</span>`,
    )
    .replace(/\{g:citadel_binding:'([^']+)'\}/g, (_, k: string) => `<span class="keycap">${KEYS_VI[k] ?? k}</span>`)
    .replace(/\{i:[A-Za-z0-9_]+\}/g, "N")
    .replace(/\{s:([A-Za-z0-9_]+)\}/g, (m, k: string, offset: number, whole: string) => {
      // Tên tướng (game tự chèn) → "bạn", viết hoa nếu đứng đầu câu; không chiếm số thứ tự trong bản tiếng Anh
      if (k === "hero_name") {
        sentenceStart = !whole.slice(0, offset).replace(/<[^>]+>/g, "").trim() || /[.!?:]\s*(<[^>]+>\s*)*$/.test(whole.slice(0, offset));
        return sentenceStart ? "Bạn" : "bạn";
      }
      const i = index++;
      // Giá trị 0 = thông số chỉ có khi nâng cấp / tên biến trỏ nhầm → lấy số cùng vị trí trong bản tiếng Anh
      const v = value(k);
      return (v && v !== "0" ? v : null) ?? fallback[i] ?? "?";
    });
}

/**
 * Bản Việt hoá đã cũ so với game (game đổi chỉ số, gói dịch chưa cập nhật): số biến {s:…} trong bản dịch
 * khác số con số trong bản tiếng Anh hiện tại mà lại có biến không tìm được giá trị → không dùng bản dịch đó.
 */
function staleVi(template: string, value: (key: string) => string | null, english: string): boolean {
  const keys = [...template.matchAll(/\{s:([A-Za-z0-9_]+)\}/g)].map((m) => m[1]).filter((k) => k !== "hero_name");
  if (!keys.length) return false;
  const missing = keys.some((k) => value(k) == null);
  return missing && keys.length !== numbersIn(english).length;
}

/**
 * Câu tiếng Anh chưa có trong gói Việt hoá → bản dịch bổ sung (src/data/vi-extra.json), khớp theo câu đã bỏ
 * thẻ HTML và thay mọi con số bằng "#"; số thật lấy lại từ bản tiếng Anh theo thứ tự.
 */
export const normEn = (html: string) =>
  html
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\d+(?:\.\d+)?/g, "#")
    .replace(/\s+([.,:;!?)%])/g, "$1")
    .replace(/\(\s+/g, "(")
    .replace(/\s+/g, " ")
    .trim();

function extraVi(english: string): string | null {
  const vi = VI_EXTRA.texts[normEn(english)];
  if (!vi) return null;
  const nums = numbersIn(english);
  let i = 0;
  return vi.replace(/#/g, () => `<span class="highlight">${nums[i++] ?? "#"}</span>`);
}

/** Câu tiếng Anh có trong gói Việt hoá dưới khoá phụ (_part1_desc, _desc2…): tra theo nội dung câu */
function sentenceVi(english: string): string | undefined {
  return VI_SENTENCES[normEn(english).toLowerCase()];
}

/** Bản dịch gói Việt hoá nếu còn khớp game, không thì bản dịch bổ sung, cuối cùng giữ tiếng Anh */
/** Bộ số trong câu (bỏ thẻ; số kiểu Việt 1.234,5 hoặc kiểu Anh 1234.5), bỏ số của phím "Ability 1" */
function numberBag(html: string, vi: boolean): string {
  const t = html
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<span class="keycap">[^<]*<\/span>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/Ability\s*\d/gi, " ");
  const re = vi ? /\d+(?:\.\d{3})*(?:,\d+)?/g : /\d+(?:\.\d+)?/g;
  return [...t.matchAll(re)]
    .map((m) => Math.round(parseFloat(vi ? m[0].replace(/\./g, "").replace(",", ".") : m[0]) * 100) / 100)
    .sort((a, b) => a - b)
    .join(",");
}

function translate(viTemplate: string | undefined, value: (key: string) => string | null, englishRaw: string): string {
  // API chưa có câu tiếng Anh (chỉ trả mã chuỗi "#ability_…_desc") → coi như trống, dùng bản dịch
  const english = /^\s*#[a-z0-9_]+\s*$/i.test(englishRaw) ? "" : englishRaw;
  // Bản dịch của gói Việt hoá có thể đã cũ (game đổi hiệu ứng, thêm / bớt chỉ số; bảng câu đôi khi ghép nhầm câu
  // Anh mới với câu Việt cũ): số trong câu dịch khác số trong câu gốc → bỏ, thử bản kế tiếp, cuối cùng giữ tiếng Anh
  // (rồi bổ sung bản dịch ở vi-extra.json). Câu gốc trống (API thiếu mô tả bậc) thì tin bản dịch.
  const ok = (t: string | undefined) =>
    Boolean(t) && (!english.trim() || numberBag(fill(t!, value, english), true) === numberBag(english, false));
  const first = viTemplate && !staleVi(viTemplate, value, english) ? viTemplate : undefined;
  const second = sentenceVi(english);
  const tpl = ok(first) ? first : ok(second) ? second : !english.trim() ? first : undefined;
  const out = tpl ? fill(tpl, value, english) : fill(english, value, english);
  // Bản dịch bổ sung áp lên câu đang hiện (kể cả câu trong gói Việt hoá còn sót tiếng Anh)
  return extraVi(out) ?? out;
}

const rawNumber = (v: unknown) => {
  const { n } = parseVal(v);
  return n == null ? null : fmt(n);
};

// ---------- Trang bị ----------

export function buildItemTooltip(r: Raw): ItemTooltip {
  const props = obj(r.properties);
  const className = str(r.class_name);
  const viDesc = VI_DESCS[className]?.desc;
  const propValue = (k: string) => rawNumber(obj(props[k]).value);
  const shown = new Set<string>(HEADER_KEYS);
  let usedViDesc = false;

  // Mô tả của gói Việt hoá là một đoạn cho cả trang bị: chỉ dùng khi trang bị có đúng một câu mô tả. Trang bị nhiều câu
  // (Crushing Fists, Silencer…) dịch từng câu theo nội dung, tránh gán đoạn mô tả chung vào sai câu.
  const locCount = arr(r.tooltip_sections).reduce<number>((n, sec) => n + arr(obj(sec).section_attributes).filter((a) => str(obj(a).loc_string)).length, 0);
  const blocks: TooltipBlock[] = [];
  for (const section of arr(r.tooltip_sections)) {
    const s = obj(section);
    // API bỏ trống section_type ở phần nội tại của một số trang bị (Mystic Shot, Toxic Bullets…): game hiện là "Nội tại"
    const kind = str(s.section_type) || "passive";
    if (kind !== "innate" && kind !== "active" && kind !== "passive") continue;
    const block: TooltipBlock = { kind, cooldown: null, html: "", important: [], basic: [] };
    for (const attr of arr(s.section_attributes)) {
      const a = obj(attr);
      const loc = str(a.loc_string);
      if (loc) {
        const useDesc = !usedViDesc && viDesc && locCount === 1;
        const text = useDesc ? translate(viDesc, propValue, loc) : translate(undefined, propValue, loc);
        usedViDesc ||= Boolean(viDesc);
        block.html += (block.html ? "<br>" : "") + tidy(sanitize(text));
      }
      // Ô quan trọng: thông số thường, hoặc hiệu ứng trạng thái (không nằm trong properties)
      for (const k of [...arr(a.important_properties), ...arr(a.elevated_properties)].map(str)) {
        const here = [...arr(a.important_properties), ...arr(a.elevated_properties), ...arr(a.properties)].map(str);
        const st = props[k] ? stat(props, k) : k.startsWith("StatusEffect") ? itemStatusStat(props, k, arr(a.important_properties_with_icon), here) : null;
        if (st && !block.important.some((x) => x.key === st.key)) block.important.push(st);
      }
      for (const key of arr(a.properties)) {
        if (str(key) === "AbilityCooldown") {
          block.cooldown = formatProp(obj(props.AbilityCooldown));
          continue;
        }
        const st = stat(props, str(key));
        if (st) block.basic.push(st);
      }
    }
    [...block.important, ...block.basic].forEach((st) => shown.add(st.key));
    if (block.html || block.important.length || block.basic.length) blocks.push(block);
  }

  // Trang bị không có tooltip_sections: dùng mô tả chung
  if (!blocks.length) {
    const en = str(obj(r.description).desc);
    const text = translate(viDesc, propValue, en);
    if (text) blocks.push({ kind: "passive", cooldown: null, html: tidy(sanitize(text)), important: [], basic: [] });
  }
  // Hồi chiêu của trang bị nội tại không nằm trong section "active"
  const cooldown = formatProp(obj(props.AbilityCooldown));
  if (cooldown && !blocks.some((b) => b.cooldown)) {
    const target = blocks.find((b) => b.kind !== "innate");
    if (target) target.cooldown = cooldown;
  }

  const tags = arr(r.shop_filters)
    .map((f) => VI_FILTERS[str(f).replace(/_/g, "").toLowerCase()])
    .filter((t): t is string => Boolean(t));

  return {
    blocks,
    components: [],
    upgradesTo: [],
    activation: ACTIVATION[str(r.activation)] ?? null,
    tags: Array.from(new Set(tags)),
    // Game chỉ hiện thông số nằm trong tooltip_sections. Phần còn lại API trả về có thể là số cũ không còn tác dụng
    // (vd. Improved Spirit còn ghi +75 Máu, +1m Chạy nhanh) → không hiện để khớp với game.
    extras: [],
    // Không hiển thị chỉ số khi nâng cấp / Corrupted (tooltip quá dài), chỉ giữ "Nâng cấp thành"
    enhanced: [],
    corrupted: [],
    grounded: arr(r.shop_filters).includes("status_grounded"),
    imbue: Boolean(r.imbue),
    filters: arr(r.shop_filters).map(str).filter(Boolean),
    disables: [],
    traits: itemTraits(r, visibleProps(r, props), blocks.some((b) => b.kind === "active")),
  };
}

// ---------- Kỹ năng ----------

export function buildAbilityTooltip(r: Raw): AbilityTooltip {
  const props = obj(r.properties);
  const className = str(r.class_name);
  const viDesc = VI_DESCS[className] ?? {};
  const description = obj(r.description);
  const propValue = (k: string) => rawNumber(obj(props[k]).value);

  const shown = new Set<string>(HEADER_KEYS);
  const sections: AbilityTooltip["sections"] = [];
  arr(obj(r.tooltip_details).info_sections).forEach((section, i) => {
    const s = obj(section);
    // Mỗi properties_block là một nhóm, có thể có tiêu đề ("Khi Đập Vào Tường:")
    const groups = arr(s.properties_block)
      .map((b) => ({
        title: headerVi(str(obj(b).loc_string).trim()) || null,
        stats: arr(obj(b).properties)
          .map((p) => importantStat(props, obj(p)))
          .filter((st): st is Stat => st !== null),
      }))
      .filter((g) => g.stats.length || g.title);
    const basic = stats(props, arr(s.basic_properties));
    [...groups.flatMap((g) => g.stats), ...basic].forEach((st) => shown.add(st.key));
    const en = str(s.loc_string);
    const loc = i === 0 ? translate(viDesc.desc, propValue, en) : translate(undefined, propValue, en);
    sections.push({ html: tidy(sanitize(loc)), groups, basic });
  });
  if (!sections.length) {
    const en = str(description.desc);
    const loc = translate(viDesc.desc, propValue, en);
    sections.push({ html: tidy(sanitize(loc)), groups: [], basic: [] });
  }

  const tiers = arr(r.upgrades)
    .slice(0, 3)
    .map((u, i) => {
      const list = arr(obj(u).property_upgrades);
      // Một bậc có thể ghi 2 dòng cùng tên: giá trị (+14) và hệ số Phép/Vũ Khí (+0,16 × Phép).
      // Trước đây dòng hệ số đè lên giá trị → hiện sai "+0,16%".
      const plain = list.filter((p) => !isScaleUpgrade(p));
      const bonus = new Map(plain.map((p) => [str(obj(p).name), rawNumber(obj(p).bonus)] as const));
      const key = (["t1_desc", "t2_desc", "t3_desc"] as const)[i];
      const en = str(description[key]);
      const scaleNotes = list.filter(isScaleUpgrade).map((p) => {
        const o = obj(p);
        const kind = /Tech/.test(str(o.scale_stat_filter)) ? "Phép" : "Vũ Khí";
        const label = labelOf(props, str(o.name));
        return `<br><span class="inline-attribute-label ${kind === "Phép" ? "TechPower" : "WeaponPower"}">${label ? `${label}: ` : ""}+${rawNumber(o.bonus)} × Sức Mạnh ${kind}</span>`;
      });
      return {
        cost: TIER_COSTS[i],
        html: tidy(sanitize(translate(viDesc[key], (k) => bonus.get(k) ?? null, en) + scaleNotes.join(""))),
        changes: bonusStats(props, plain),
      };
    });

  const chargesN = parseVal(obj(props.AbilityCharges).value).n ?? 0;
  const between = formatProp(obj(props.AbilityCooldownBetweenCharge));
  const hasCharges = chargesN > 1 || (chargesN >= 1 && Boolean(between) && parseVal(obj(props.AbilityCooldownBetweenCharge).value).n !== -1);

  const chips = CHIP_KEYS.filter((k) => !shown.has(k))
    .map((k) => stat(props, k))
    .filter((s): s is Stat => s !== null);
  chips.forEach((s) => shown.add(s.key));

  const boss = typeof r.boss_damage_scale === "number" && r.boss_damage_scale !== 1 ? `×${fmt(r.boss_damage_scale)}` : null;

  return {
    cooldown: formatProp(obj(props.AbilityCooldown)),
    charges: hasCharges ? fmt(chargesN) : null,
    chargeCooldown: hasCharges ? between : null,
    chips,
    sections,
    tiers,
    kind: ABILITY_KIND[str(r.ability_type)] ?? null,
    bossScale: boss,
    extras: extraStats(props, shown),
  };
}

/**
 * Bộ lọc shop như trong game. Game tự sinh bộ lọc (m_eGeneratedShopFilters) từ loại thông số trang bị cho
 * (provided_property_type) rồi cộng thêm m_eAdditionalShopFilters (= shop_filters của API, rất thưa).
 * Ở đây suy lại theo tên thông số; chỉ tính đúng chỉ số của mục đó như game, không gộp hiệu ứng "cùng mục đích"
 * (vd. Kháng Vật Lý chỉ là kháng đạn, không gồm phản đạn / né đạn / làm chậm tốc bắn của địch).
 * keys: tên thông số khác 0; neg / pos: chỉ tính khi giá trị âm / dương;
 * filters: mã shop_filters của game; name: tên tiếng Anh; skip: bỏ nếu trang bị có thông số này.
 */
type TraitRule = { keys?: RegExp; neg?: RegExp; pos?: RegExp; filters?: RegExp; name?: RegExp; skip?: RegExp };

const TRAIT_RULES: Record<string, TraitRule> = {
  // ----- Vật Lý -----
  weapon_damage: {
    keys: /^(BaseAttackDamagePercent\w*|CloseRangeBonusWeaponPower|LongRangeBonusWeaponPower|HeadShotBonusDamage|CritDamagePercent|WeaponDamagePerStack|WeaponPowerPerStack|AmbushBonusWeaponDamage|NonPlayerBonusWeaponPower)$/,
    filters: /^weapon_damage$/,
  },
  weapon_ammo: { keys: /^(BonusClipSize\w*|AmmoReloadPercent|ReloadSpeedMultipler|BonusClipPerKill|ActiveReloadPercent|BonusShotsDuration)$/, filters: /^weapon_ammo$/ },
  weapon_fire_rate: { keys: /^(BonusFireRate|FireRateBonus|FireRatePerKill|ActivatedFireRate|ActiveBonusFireRate|FervorFireRate|FireRateWhileSliding)$/, filters: /^weapon_fire_rate$/ },
  weapon_bullet_speed: { keys: /^(BonusBulletSpeedPercent|ProcBulletVelocity)$/, filters: /^weapon_bullet_speed$/ },
  weapon_range: { keys: /^(BonusAttackRangePercent|BonusZoomPercent)$/, filters: /^weapon_range$/ },
  melee: { keys: /^(BonusMeleeDamagePercent|BonusHeavyMeleeDamage|HeavyMeleeMultiplier|LightMeleeCooldownMult|MeleeDistanceScale)$/, filters: /^melee$/ },
  physical_additional: { keys: /^(ProcBaseAttackDamagePercent\w*|RicochetDamagePercent|BulletSplitShot)$/, filters: /^physical_additional/ },
  // ----- Phép -----
  spirit_power: {
    keys: /^(TechPower|SpiritPower|SpiritPowerInnate|BonusSpirit|ImbuedTechPower|TechPowerPercent|AmbushBonusTechPower|TechPowerGain|BonusSpiritForChargedAbilities)$/,
    filters: /^spirit_power/,
  },
  spirit_cooldown: {
    keys: /^(CooldownReduction|CooldownReductionOnChargedAbilities|CooldownReductionOnHit\w*|CooldownReductionPerHit|CooldownReductionOnProc|CooldownBetweenChargeReduction|ItemCooldownReduction|UltimateCooldownReduction|ImbuedCooldownReduction|BonusAbilityCharges\w*|EnableAbilityCharges)$/,
    filters: /^spirit_cooldown/,
  },
  spirit_duration: { keys: /^BonusAbilityDurationPercent$/, filters: /^spirit_duration/ },
  spirit_range: { keys: /^(TechRangeMultiplier\w*|TechRadiusMultiplier\w*|StackingTechRa\w+)$/, filters: /^spirit_range/ },
  spirit_damage: {
    keys: /^(SpiritDamage|ProcBonusMagicDamage|BulletsBonusMagicDamage|DamagePerChain|ExplosionDamage|ImpactDamage|DamagePulseAmount|DPS|TechDamagePercent|MagicIncreasePerStack)$/,
    filters: /^spirit_(damage$|additional_damage$)/,
  },
  spirit_pct: {
    keys: /^(CurrentHealthDamage|MaxHealthDamage|MaxHPDamage|DotHealthPercent|MaxHealthPercentAsDPS|HealthPctDamage)$/,
    filters: /^spirit_additional_damage_pct$/,
  },
  // ----- Phòng Thủ -----
  hp: { pos: /^(BonusHealth|BonusBaseHealth)$/, filters: /^hp$/ },
  regen: { keys: /^(BonusHealthRegen|Regeneration|TotalHealthRegen)$/, filters: /^regen$/ },
  out_of_combat_regen: { keys: /^(OutOfCombatHealthRegen|HealLifePercentOutOfCombat)$/, filters: /^out_of_combat_regen$/ },
  barrier: { keys: /^(\w*CombatBarrier|BarrierDuration)$/, filters: /^barrier$/ },
  healing: {
    keys: /^(HealAmount|HealPercentAmount|HealOnActivate|HealOnKill|HealOnSuccess|HealOnVeil|HealPerStack|HealFromHero|HealAmpCastPercent|HealAmpRegenPercent|HealingPerCast|MinHeal|HealPercentPerHeadshot|LifestrikeHeal|ParrySuccessHealPercentage)$/,
    filters: /^healing$/,
  },
  lifesteal: { keys: /^(\w*Lifesteal\w*|HealthStealPctHero)$/, filters: /^lifesteal$/ },
  bullet_def: {
    keys: /^(BulletResist|BuffBulletResist|BulletResistBelowThreshold|BulletResistPerStack|NonPlayerBulletResist)$/,
    filters: /^physical_resist$/,
  },
  spirit_def: {
    keys: /^(TechResist|BuffTechResist|TechResistBelowThreshold|TechArmorGain)$/,
    filters: /^spirit_resist$/,
  },
  melee_def: { keys: /^(MeleeResistPercent|ParryCooldownReduction|LightMeleeReduction)$/, filters: /^melee_resist$/ },
  debuff_resist: { keys: /^(StatusResistancePercent|FervorStatusResistancePercent|InnateStatusResistancePercent)$/, filters: /^debuff_resist$/ },
  slow_resist: { keys: /^SlowResistancePercent$/, filters: /^slow_resist$/ },
  anti_cc: { keys: /^StatusImmuneDuration$/, filters: /^anti_cc$/ },
  invulnerability: { keys: /^DeathImmunityDuration$/, filters: /^invulnerability$/ },
  // ----- Cơ Động -----
  move_speed: { keys: /^(BonusMoveSpeed|ActiveBonusMoveSpeed|BuffMoveSpeedBonus|FervorMovespeed|MoveWhileShooting\w*|FlyMoveSpeed)$/, filters: /^move_speed$/ },
  sprint: { keys: /^(BonusSprintSpeed|StackingBonusSprintSpeed)$/, filters: /^sprint$/ },
  stamina: { keys: /^(Stamina|MaxStaminaRestore)$/, pos: /^StaminaCooldownReduction$/, filters: /^stamina$/ },
  jump_and_dash: { keys: /^(AirControl\w*|SlideScale|JumpVelocityHidden)$/, filters: /^jump_and_dash$/ },
  teleport: { filters: /^teleport$/ },
  stealth: { keys: /^(InvisDuration|InvisFadeToDuration)$/, filters: /^stealth$/ },
  // ----- Phá Rối -----
  anti_heal: { keys: /^(HealAmpReceivePenaltyPercent|HealAmpRegenPenaltyPercent)$/, filters: /^anti_heal$/, skip: /^DeathImmunityDuration$/ },
  bullet_vuln: { keys: /^(BulletArmorReduction|BulletResistReduction|ResistStealAmount)$/, filters: /^bullet_vuln$/ },
  spirit_vuln: { keys: /^(TechArmorDamageReduction|MagicResistReduction|ResistStealAmount)$/, filters: /^spirit_vuln$/ },
  bullet_damage_reduction: { neg: /^OutgoingDamagePenaltyPercent$/, filters: /^bullet_damage_reduction$/, skip: /^StartingGold$/ },
  fire_rate_reduction: { keys: /^FireRateSlow$/, filters: /^fire_rate_reduction$/ },
  spirit_damage_reduction: { keys: /^(TechDamageReduction|TechPowerReduction)$/, neg: /^OutgoingDamagePenaltyPercent$/, filters: /^spirit_damage_reduction$/, skip: /^StartingGold$/ },
  slow: { keys: /^(SlowPercent|MovementSpeedSlow|MaxSlowPercent|DazeMoveSpeed)$/, neg: /^GroundDashReductionPercent$/, filters: /^mobility_reduction$/ },
  status_stun: { keys: /^(StunDuration|FreezeDuration)$/, filters: /^status_stun$/ },
  status_disarm: { keys: /^DisarmDuration$/, filters: /^status_disarm$/, name: /Disarm/ },
  status_silence: { keys: /^SilenceDuration$/, filters: /^status_silence$/, name: /Silence/ },
  status_curse: { filters: /^status_curse$/ },
  status_immobilize: { keys: /^TetherDuration$/, filters: /^status_immobilize$/ },
};

/** Tên bộ lọc của game (EShopFilter…, bỏ tiền tố) → mã công dụng dùng trong menu bộ lọc (lib/shopFilters.ts) */
const GAME_FILTER: Record<string, string> = {
  WeaponDamage: "weapon_damage",
  WeaponAmmo: "weapon_ammo",
  WeaponFireRate: "weapon_fire_rate",
  WeaponBulletVelocity: "weapon_bullet_speed",
  WeaponRange: "weapon_range",
  Melee: "melee",
  PhysicalAdditionalDamage: "physical_additional",
  SpiritDamage: "spirit_power",
  SpiritCooldownAndCharges: "spirit_cooldown",
  SpiritDuration: "spirit_duration",
  SpiritRange: "spirit_range",
  SpiritAdditionalDamage: "spirit_damage",
  SpiritAdditionalDamagePct: "spirit_pct",
  HP: "hp",
  Regen: "regen",
  OutOfCombatRegen: "out_of_combat_regen",
  Barrier: "barrier",
  Healing: "healing",
  Lifesteal: "lifesteal",
  PhysicalResist: "bullet_def",
  SpiritResist: "spirit_def",
  MeleeResist: "melee_def",
  DebuffResist: "debuff_resist",
  SlowResist: "slow_resist",
  AntiCC: "anti_cc",
  Invulnerability: "invulnerability",
  MoveSpeed: "move_speed",
  Sprint: "sprint",
  Stamina: "stamina",
  JumpAndDash: "jump_and_dash",
  Teleport: "teleport",
  Stealth: "stealth",
  BulletVuln: "bullet_vuln",
  SpiritVuln: "spirit_vuln",
  AntiHeal: "anti_heal",
  BulletDamageReduction: "bullet_damage_reduction",
  FireRateReduction: "fire_rate_reduction",
  SpiritDamageReduction: "spirit_damage_reduction",
  MobilityReduction: "slow",
  Status_Stun: "status_stun",
  Status_Disarm: "status_disarm",
  Status_Silence: "status_silence",
  Status_Curse: "status_curse",
  Status_Immobilize: "status_immobilize",
  Status_Grounded: "status_grounded",
};
const GAME_FILTERS = shopFilters.items as Record<string, string[]>;

function itemTraits(r: Raw, props: Record<string, unknown>, hasActive: boolean): string[] {
  // Có trong dữ liệu dựng lại từ game (scripts/build-shop-filters.mjs) → dùng y như game
  const game = GAME_FILTERS[str(r.class_name)];
  if (game) {
    const out = game.map((f) => GAME_FILTER[f]).filter(Boolean);
    if (hasActive) out.push("active");
    if (r.imbue) out.push("imbue");
    return out;
  }
  // Món chưa có trong dữ liệu (vừa ra mắt sau lần chạy script): suy theo thông số như trước
  const vals = Object.entries(props)
    .map(([k, p]) => [k, parseFloat(str(obj(p).value))] as const)
    .filter(([, v]) => Number.isFinite(v) && v !== 0);
  const keys = vals.map(([k]) => k);
  const filters = arr(r.shop_filters).map(str);
  const name = str(r.name);
  const out = Object.entries(TRAIT_RULES)
    .filter(([, t]) => {
      if (t.skip && keys.some((k) => t.skip!.test(k))) return false;
      return (
        (t.keys && keys.some((k) => t.keys!.test(k))) ||
        (t.pos && vals.some(([k, v]) => v > 0 && t.pos!.test(k))) ||
        (t.neg && vals.some(([k, v]) => v < 0 && t.neg!.test(k))) ||
        (t.filters && filters.some((f) => t.filters!.test(f))) ||
        (t.name && t.name.test(name))
      );
    })
    .map(([id]) => id);
  if (hasActive) out.push("active");
  if (r.imbue) out.push("imbue");
  return out;
}

/** Thông số game thực sự hiển thị: nằm trong tooltip_sections hoặc được nhắc trong mô tả. Trang bị không có section → giữ hết */
function visibleProps(r: Raw, props: Raw): Raw {
  if (!arr(r.tooltip_sections).length) return props;
  const text = JSON.stringify([r.tooltip_sections, r.description]);
  // Tên thông số xuất hiện như một từ riêng (trong danh sách section hoặc token {s:Key} / {g:Key} của mô tả)
  return Object.fromEntries(Object.entries(props).filter(([k]) => new RegExp(`\\b${k}\\b`).test(text)));
}
