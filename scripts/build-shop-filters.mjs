// Sinh src/data/shop-filters.json: bộ lọc shop của từng trang bị, dựng lại đúng logic của game.
//
// Game tính bộ lọc lúc chạy (m_eGeneratedShopFilters), rồi cộng m_eAdditionalShopFilters và trừ m_eDisableShopFilters
// khai báo trong abilities.vdata. Logic sinh dò ngược từ dữ liệu gốc (SteamDatabase/GameTracking-Deadlock), kiểm bằng
// ảnh shop trong game: khớp cả 44 bộ lọc (scripts/shop-filters-truth.mjs, chạy với --check). Với mỗi chỉ số:
//   - Chỉ tính chỉ số HIỆN trong tooltip, giá trị khác 0; bỏ chỉ số phạt chính người dùng (m_bIsNegativeAttribute).
//   - Có loại chỉ số (m_eProvidedPropertyType) → theo bảng PROVIDED (dương / âm khác nhau). Kiểu hiển thị lúc đó bị bỏ qua.
//   - Không có loại chỉ số → theo kiểu hiển thị m_eDisplayType (Spirit Shielding: "ngưỡng sát thương" mang kiểu kháng đạn
//     → Kháng Vật Lý); không có cả kiểu hiển thị (hoặc kiểu "đếm") → theo lớp hiển thị m_strCSSClass ("healing" → Hồi Máu,
//     "tech_damage" → Sát Thương Phép / theo máu thì "Theo % Máu", "bullet_damage" → Sát Thương Vật Lý Cộng Thêm…).
//   - Hiệu ứng trạng thái theo modifier món gây ra lên mục tiêu (m_nEnabledStateMask; modifier dùng chung *_silenced,
//     *_stun, *_containment_victim), bỏ modifier nằm trong hiệu ứng tăng sức mạnh của chính món (m_BuffModifier).
//
// Chạy lại sau mỗi bản cập nhật game: npm run filters:build (thêm --check để so với ảnh game)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const VDATA = "https://raw.githubusercontent.com/SteamDatabase/GameTracking-Deadlock/master/game/citadel/pak01_dir/scripts/abilities.vdata";
const ITEMS = "https://api.deadlock-api.com/v1/assets/items/by-type/upgrade?language=english";

const get = async (url, as) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return as === "json" ? res.json() : res.text();
};

// ---------- Đọc abilities.vdata (KV3 dạng chữ, mỗi mục cấp 1 là một kỹ năng / trang bị) ----------
function parseVdata(text) {
  const out = {};
  let cur = null;
  let inProps = false;
  let prop = null;
  let topMod = null; // modifier cấp 2 của món đang đọc (m_BuffModifier, m_DebuffModifier…)
  for (const line of text.split(/\r?\n/)) {
    const top = /^\t(\w+) = ?$/.exec(line);
    if (top) {
      cur = out[top[1]] = { props: {}, add: [], disable: [], states: new Set(), modifiers: [] };
      inProps = false;
      topMod = null;
      continue;
    }
    if (!cur) continue;
    if (/^\t\tm_mapAbilityProperties = ?$/.test(line)) {
      inProps = true;
      continue;
    }
    if (inProps && /^\t\t[}\]]/.test(line)) {
      inProps = false;
      prop = null;
      continue;
    }
    if (inProps) {
      const p = /^\t\t\t(\w+) = ?$/.exec(line);
      if (p) {
        prop = cur.props[p[1]] = {};
        continue;
      }
      const kv = /^\t\t\t\t(m_strValue|m_eDisplayType|m_eProvidedPropertyType|m_strCSSClass) = "?([^"]*)"?/.exec(line);
      if (prop && kv) prop[kv[1]] = kv[2];
      if (prop && /^\t{4}m_bIsNegativeAttribute = true/.test(line)) prop.negative = true;
      continue;
    }
    const f = /^\t\t(m_eAdditionalShopFilters|m_eDisableShopFilters) = "([^"]*)"/.exec(line);
    if (f) {
      const list = f[2].split("|").map((s) => s.trim().replace(/^EShopFilter/, "")).filter(Boolean);
      cur[f[1] === "m_eAdditionalShopFilters" ? "add" : "disable"].push(...list);
    }
    // Chỉ trạng thái món GÂY RA (m_nEnabledStateMask); bỏ trạng thái được miễn (m_nDisabledStateMask) / gián đoạn
    if (/^\t+m_nEnabledStateMask = /.test(line)) for (const s of line.match(/MODIFIER_STATE_[A-Z_]+/g) ?? []) cur.states.add(s);
    const top2 = /^\t\t(m_\w+) = subclass:/.exec(line);
    if (top2) topMod = top2[1];
    const m = /_my_subclass_name = "(modifier_[a-z0-9_]+)"/.exec(line);
    if (m) cur.modifiers.push({ name: m[1], under: topMod });
  }
  return out;
}

// ---------- Bảng quy tắc (tên bộ lọc theo game, bỏ tiền tố EShopFilter) ----------
const DISPLAY = {
  EMaxHealth: "HP",
  EBaseWeaponDamageIncrease: "WeaponDamage",
  EOOCHealthRegen: "OutOfCombatRegen",
  ETechArmorDamageReduction: "SpiritResist",
  EBulletArmorDamageReduction: "PhysicalResist",
  EFireRate: "WeaponFireRate",
  ESprintSpeed: "Sprint",
  ETechRange: "SpiritRange",
  ETechRadius: "SpiritRange",
  EMaxMoveSpeed: "MoveSpeed",
  // EClipSizeIncrease / EClipSize không sinh "Đạn" (Crushing Fists có "đạn cận chiến" kiểu này, game không xếp vào Đạn)
  EBulletLifesteal: "Lifesteal",
  ETechLifesteal: "Lifesteal",
  ETechCooldown: "SpiritCooldownAndCharges",
  EItemCooldown: "SpiritCooldownAndCharges",
  EMaxChargesIncrease: "SpiritCooldownAndCharges",
  ETechCooldownBetweenChargeUses: "SpiritCooldownAndCharges",
  EDebuffResist: "DebuffResist",
  EBaseMeleeDamageIncrease: "Melee",
  EStaminaRegenPercent: "Stamina",
  EStamina: "Stamina",
  EBulletSpeedIncrease: "WeaponBulletVelocity",
  EMeleeResist: "MeleeResist",
  ETechDuration: "SpiritDuration",
  EBaseHealthRegen: "Regen",
  ESlowResistance: "SlowResist",
};
// Loại chỉ số: [bộ lọc khi giá trị dương, bộ lọc khi giá trị âm]
const PROVIDED = {
  HEALTH_MAX: ["HP"],
  HEALTH_MAX_PERCENT: ["HP"],
  BASE_HEALTH_PERCENT: ["HP"],
  WEAPON_DAMAGE_INCREASE: ["WeaponDamage"],
  CLOSE_RANGE_WEAPON_DAMAGE_INCREASE: ["WeaponDamage"],
  LONG_RANGE_BULLET_DAMAGE_INCREASE: ["WeaponDamage"],
  WEAPON_DAMAGE_TO_NPC_INCREASE: ["WeaponDamage"],
  TECH_POWER: ["SpiritDamage", "SpiritDamageReduction"], // âm = giảm sức mạnh phép của địch (Spirit Sap, Focus Lens)
  TECH_POWER_PERCENT: ["SpiritDamage"],
  MOVEMENT_SPEED_MAX: ["MoveSpeed"],
  OUT_OF_COMBAT_HEALTH_REGEN: ["OutOfCombatRegen"],
  HEALTH_REGEN_PER_SECOND: ["Regen"],
  TECH_RESIST: ["SpiritResist"],
  BULLET_ARMOR_DAMAGE_RESIST: ["PhysicalResist"],
  BULLET_RESIST_NON_HERO: ["PhysicalResist"],
  MELEE_RESIST: ["MeleeResist"],
  STATUS_RESISTANCE: ["DebuffResist"],
  MOVEMENT_SLOW_RESISTANCE: ["SlowResist"],
  FIRE_RATE: ["WeaponFireRate"],
  SPRINT_SPEED_BONUS: ["Sprint"],
  TECH_RANGE_PERCENT: ["SpiritRange"],
  TECH_RADIUS_PERCENT: ["SpiritRange"],
  BARRIER_HEALTH: ["Barrier"],
  COOLDOWN_REDUCTION_PERCENTAGE: ["SpiritCooldownAndCharges"],
  BONUS_ABILITY_CHARGES: ["SpiritCooldownAndCharges"],
  COOLDOWN_BETWEEN_CHARGE_REDUCTION_PERCENTAGE: ["SpiritCooldownAndCharges"],
  ENABLE_CHARGES: ["SpiritCooldownAndCharges"],
  ULTIMATE_COOLDOWN_REDUCTION_PERCENTAGE: ["SpiritCooldownAndCharges"],
  ITEM_COOLDOWN_REDUCTION_PERCENTAGE: ["SpiritCooldownAndCharges"],
  BONUS_ABILITY_DURATION_PERCENTAGE: ["SpiritDuration"],
  AMMO_CLIP_SIZE: ["WeaponAmmo"],
  AMMO_CLIP_SIZE_PERCENT: ["WeaponAmmo"],
  RELOAD_SPEED: ["WeaponAmmo", "WeaponAmmo"], // âm = nạp nhanh hơn (Spellslinger)
  BONUS_BULLET_SPEED_PERCENT: ["WeaponBulletVelocity"],
  BONUS_ATTACK_RANGE_PERCENT: ["WeaponRange"],
  // Cự ly của sát thương gần / xa (Point Blank vào "Tầm" trong game)
  BONUS_WEAPON_DAMAGE_CLOSE_RANGE_MAX_RANGE: ["WeaponRange"],
  BONUS_BULLET_DAMAGE_LONG_RANGE_MIN_RANGE: ["WeaponRange"],
  ZOOM_INCREASE_PERCENT: ["WeaponRange"],
  MELEE_DAMAGE_INCREASE: ["Melee"],
  MELEE_TRAVEL_DISTANCE_PERCENTAGE: ["Melee"],
  STAMINA: ["Stamina"],
  STAMINA_REGEN_PER_SECOND_PERCENTAGE: ["Stamina"],
  AIR_CONTROL_PERCENT: ["JumpAndDash"],
  AIR_CONTROL_ACCEL_PERCENT: ["JumpAndDash"],
  AIR_MOVE_DISTANCE_INCREASE_PERCENT: ["JumpAndDash"],
  MOVEMENT_SLIDE_DISTANCE_SCALE: ["JumpAndDash"],
  MOVEMENT_SLIDE_TURN_SCALE: ["JumpAndDash"],
  BULLET_LIFESTEAL: ["Lifesteal"],
  TECH_LIFESTEAL: ["Lifesteal"],
  TECH_DAMAGE_TAKEN_HEALS_ATTACKER: ["Lifesteal"],
  HEAL_AMP_REGEN_PERCENT: ["Healing", "AntiHeal"],
  HEAL_AMP_CAST_PERCENT: ["Healing", "AntiHeal"],
  HEAL_AMP_RECEIVE_PERCENT: ["Healing", "AntiHeal"],
  // Rebuttal (tăng mọi sát thương) bị game loại Sát Thương Vũ Khí + Sức Mạnh Phép → dương sinh cả hai
  ALL_DAMAGE_MULTIPLIER: [["WeaponDamage", "SpiritDamage"], ["BulletDamageReduction", "SpiritDamageReduction"]],
  TECH_DAMAGE_MULTIPLIER: ["SpiritAdditionalDamage", "SpiritDamageReduction"], // Mystic Reverb / Silencer
  BULLET_AND_MELEE_RESIST_REDUCTION: [null, "BulletVuln"],
  TECH_RESIST_REDUCTION: [null, "SpiritVuln"],
  FIRE_RATE_SLOW: ["FireRateReduction"],
  MOVEMENT_SPEED_SLOW_PERCENT: ["MobilityReduction"],
  MOVEMENT_GROUND_DASH_REDUCTION_PERCENT: [null, "MobilityReduction"],
};
// Kiểu hiển thị dạng "đếm", không chặn lớp hiển thị (Spellbreaker: ngưỡng sát thương EStatsCount + lớp tech_damage → Sát Thương Phép)
const NEUTRAL_DISPLAY = new Set(["EStatsCount", "EBuildUpRate", "ETechPower"]);
// Lớp hiển thị (m_strCSSClass) → bộ lọc
const CSS = {
  healing: "Healing",
  bullet_damage: "PhysicalAdditionalDamage",
  tech_damage: "SpiritAdditionalDamage",
  slow: "MobilityReduction",
  bullet_armor_down: "BulletVuln",
  tech_armor_down: "SpiritVuln",
  fire_rate: "PhysicalAdditionalDamage", // Split Shot: số viên đạn tách → Sát Thương Vật Lý Cộng Thêm, không vào Tốc Độ Bắn
  melee_damage: "Melee",
  combat_barrier: "Barrier",
  clipsize: "WeaponAmmo",
  reload_speed: "WeaponAmmo",
  health: "HP",
  movement_speed: "MoveSpeed",
};
const STATES = {
  MODIFIER_STATE_STUNNED: "Status_Stun",
  MODIFIER_STATE_SILENCED: "Status_Silence",
  MODIFIER_STATE_DISARMED: "Status_Disarm",
  MODIFIER_STATE_IMMOBILIZED: "Status_Immobilize",
  // Khoá kỹ năng di chuyển = "Kéo Xuống Đất" (Vortex Web có trạng thái này và bị game loại bỏ bộ lọc → được sinh từ đây)
  MODIFIER_STATE_SILENCE_MOVEMENT_ABILITES: "Status_Grounded",
};

const num = (v) => parseFloat(String(v ?? "").replace(/[^\d.\-]/g, ""));
const arr = (v) => (Array.isArray(v) ? v : []);

function filtersOf(api, vd) {
  const out = new Set();
  const text = JSON.stringify([api.tooltip_sections, api.description]);
  const hasSections = arr(api.tooltip_sections).length > 0;
  const visible = (k) => !hasSections || new RegExp(`\\b${k}\\b`).test(text);
  for (const [k, p] of Object.entries(vd.props)) {
    const v = num(p.m_strValue);
    // Chỉ số phạt chính người dùng (m_bIsNegativeAttribute) không sinh bộ lọc: Cheat Death, Cursed Relic, Golden Goose Egg…
    if (!v || !visible(k) || p.negative) continue;
    const type = p.m_eProvidedPropertyType?.replace("MODIFIER_VALUE_", "");
    const rule = type && PROVIDED[type];
    if (rule) {
      const hit = v > 0 ? rule[0] : rule.length > 1 ? rule[1] : null;
      for (const f of [hit].flat()) if (f) out.add(f);
    }
    // Kiểu hiển thị chỉ dùng khi chỉ số không có loại chỉ số
    // (Radiant Regeneration: tốc độ di chuyển gắn kiểu "chạy nước rút" nhưng game chỉ tính Tốc Độ Di Chuyển)
    const disp = !type && DISPLAY[p.m_eDisplayType];
    if (disp && v > 0) out.add(disp);
    // Lớp hiển thị chỉ dùng khi chỉ số không có loại chỉ số và không có kiểu hiển thị riêng
    // (Melee Lifesteal có lớp "healing" nhưng kiểu "hút máu" → không vào Hồi Máu)
    if (!type && !(p.m_eDisplayType && !NEUTRAL_DISPLAY.has(p.m_eDisplayType)) && v > 0) {
      if (p.m_strCSSClass === "tech_damage") {
        // Sát thương phép theo máu (DotHealthPercent, MaxHealthPercentAsDPS…) chỉ vào "Theo % Máu"
        out.add(/health|hp/i.test(k) ? "SpiritAdditionalDamagePct" : "SpiritAdditionalDamage");
      } else if (CSS[p.m_strCSSClass]) out.add(CSS[p.m_strCSSClass]);
    }
  }
  for (const s of vd.states) if (STATES[s]) out.add(STATES[s]);
  for (const { name: m, under } of vd.modifiers) {
    // Modifier nằm trong hiệu ứng tăng sức mạnh của chính món (m_BuffModifier) là tác dụng lên bản thân (Fury Trance tự câm lặng)
    if (under === "m_BuffModifier") continue;
    if (/_silenced$/.test(m)) out.add("Status_Silence");
    if (/_stun(ned)?$/.test(m)) out.add("Status_Stun");
    // Vortex Web: giữ chân mục tiêu
    if (/_containment_victim$/.test(m)) out.add("Status_Immobilize");
  }
  for (const f of vd.add) out.add(f);
  for (const f of vd.disable) out.delete(f);
  return [...out].sort();
}

const [vtext, items] = await Promise.all([get(VDATA), get(ITEMS, "json")]);
const vdata = parseVdata(vtext);
const result = {};
let missing = 0;
for (const api of items) {
  if (api.shopable === false || api.disabled) continue;
  const vd = vdata[api.class_name];
  if (!vd) {
    missing++;
    continue;
  }
  result[api.class_name] = filtersOf(api, vd);
}
const file = path.join(root, "src/data/shop-filters.json");
fs.writeFileSync(file, JSON.stringify({ source: VDATA, builtAt: new Date().toISOString().slice(0, 10), items: result }, null, 1) + "\n");
console.log(`Đã ghi ${Object.keys(result).length} trang bị vào ${path.relative(root, file)}${missing ? ` (${missing} món không có trong vdata)` : ""}`);

// --check: so với đáp án chụp từ game (scripts/shop-filters-truth.mjs), chỉ món bậc ≤ 6.400 có bán trong shop
if (process.argv.includes("--check")) {
  const { TRUTH } = await import("./shop-filters-truth.mjs");
  let bad = 0;
  for (const [filter, game] of Object.entries(TRUTH)) {
    const ours = items
      .filter((i) => result[i.class_name]?.includes(filter) && (i.cost ?? 0) <= 6400)
      .map((i) => i.name);
    const extra = ours.filter((n) => !game.includes(n));
    const miss = game.filter((n) => !ours.includes(n));
    if (extra.length || miss.length) {
      bad++;
      console.log(`✗ ${filter}: thừa [${extra.join(", ")}] | thiếu [${miss.join(", ")}]`);
    }
  }
  console.log(bad ? `${bad}/${Object.keys(TRUTH).length} bộ lọc còn lệch` : `Khớp cả ${Object.keys(TRUTH).length} bộ lọc`);
}

// --debug "Tên món" ...: in các chỉ số hiện trong tooltip (giá trị | kiểu hiển thị | loại chỉ số | lớp) + trạng thái + khai báo tay
const dbg = process.argv.indexOf("--debug");
if (dbg > 0) {
  for (const name of process.argv.slice(dbg + 1)) {
    const api = items.find((i) => i.name === name);
    const vd = api && vdata[api.class_name];
    if (!vd) { console.log("không thấy", name); continue; }
    const text = JSON.stringify([api.tooltip_sections, api.description]);
    const hasSections = arr(api.tooltip_sections).length > 0;
    console.log(`## ${name} → ${result[api.class_name].join(", ")}`);
    console.log(`   +[${vd.add.join(",")}] −[${vd.disable.join(",")}] states[${[...vd.states].join(",")}] mods[${vd.modifiers.map((m) => m.name + "@" + m.under).join(",")}]`);
    for (const [k, p] of Object.entries(vd.props)) {
      const v = num(p.m_strValue);
      if (!v) continue;
      const vis = !hasSections || new RegExp(`\\b${k}\\b`).test(text);
      console.log(`   ${vis ? " " : "ẩn"} ${k} = ${p.m_strValue}${api.properties?.[k]?.postfix ?? ""} | ${p.m_eDisplayType ?? "-"} | ${(p.m_eProvidedPropertyType ?? "-").replace("MODIFIER_VALUE_", "")} | ${p.m_strCSSClass ?? "-"}`);
    }
  }
}
