import vi from "@/data/vi.json";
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

function labelOf(props: Raw, key: string) {
  return VI_LABELS[key] ?? str(obj(props[key]).label);
}

function stat(props: Raw, key: string, override?: { value: unknown; forceSign?: boolean }): Stat | null {
  const p = obj(props[key]);
  const raw = override ? override.value : p.value;
  if (parseVal(raw).n === -1 && !override) return null; // -1 = giá trị "không dùng" trong dữ liệu game
  const value = formatProp(p, raw, override?.forceSign);
  const label = labelOf(props, key);
  if (!value || !label) return null;
  return {
    key,
    value,
    label,
    icon: str(p.icon).startsWith("http") ? str(p.icon) : null,
    tone: toneOf(p),
    scale: override ? null : scaleOf(p),
  };
}

const stats = (props: Raw, keys: unknown[]) =>
  keys.map((k) => stat(props, str(k))).filter((s): s is Stat => s !== null);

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

/** Điền {s:Prop} và {g:citadel_inline_attribute:'X'} trong chuỗi bản địa hoá */
function fill(template: string, value: (key: string) => string | null): string {
  return template
    .replace(
      /\{g:citadel_inline_attribute:'([^']+)'\}/g,
      (_, a: string) => `<span class="inline-attribute-label ${a}">${VI_INLINE[a] ?? a}</span>`,
    )
    .replace(/\{s:([A-Za-z0-9_]+)\}/g, (_, k: string) => value(k) ?? "?");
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

  const blocks: TooltipBlock[] = [];
  for (const section of arr(r.tooltip_sections)) {
    const s = obj(section);
    const kind = str(s.section_type);
    if (kind !== "innate" && kind !== "active" && kind !== "passive") continue;
    const block: TooltipBlock = { kind, cooldown: null, html: "", important: [], basic: [] };
    for (const attr of arr(s.section_attributes)) {
      const a = obj(attr);
      const loc = str(a.loc_string);
      if (loc) {
        const text = !usedViDesc && viDesc ? fill(viDesc, propValue) : loc;
        usedViDesc ||= Boolean(viDesc);
        block.html += (block.html ? "<br>" : "") + sanitize(text);
      }
      block.important.push(...stats(props, arr(a.important_properties)), ...stats(props, arr(a.elevated_properties)));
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
    const text = viDesc ? fill(viDesc, propValue) : str(obj(r.description).desc);
    if (text) blocks.push({ kind: "passive", cooldown: null, html: sanitize(text), important: [], basic: [] });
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
    extras: extraStats(props, shown),
    enhanced: arr(r.upgrades).flatMap((u) => bonusStats(props, arr(obj(u).property_upgrades))),
    corrupted: bonusStats(props, arr(obj(r.corrupted_info).property_upgrades)),
    grounded: arr(r.shop_filters).includes("status_grounded"),
    disables: [],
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
    const important = arr(s.properties_block).flatMap((b) =>
      stats(
        props,
        arr(obj(b).properties).map((p) => obj(p).important_property),
      ),
    );
    const basic = stats(props, arr(s.basic_properties));
    [...important, ...basic].forEach((st) => shown.add(st.key));
    const loc = i === 0 && viDesc.desc ? fill(viDesc.desc, propValue) : str(s.loc_string);
    sections.push({ html: sanitize(loc), important, basic });
  });
  if (!sections.length) {
    const loc = viDesc.desc ? fill(viDesc.desc, propValue) : str(description.desc);
    sections.push({ html: sanitize(loc), important: [], basic: [] });
  }

  const tiers = arr(r.upgrades)
    .slice(0, 3)
    .map((u, i) => {
      const list = arr(obj(u).property_upgrades);
      const bonus = new Map(list.map((p) => [str(obj(p).name), rawNumber(obj(p).bonus)] as const));
      const key = (["t1_desc", "t2_desc", "t3_desc"] as const)[i];
      const template = viDesc[key] ?? str(description[key]);
      return {
        cost: TIER_COSTS[i],
        html: sanitize(fill(template, (k) => bonus.get(k) ?? propValue(k))),
        changes: bonusStats(props, list),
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
