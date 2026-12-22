import { unstable_cache } from "next/cache";
import vi from "@/data/vi.json";
import viExtra from "@/data/vi-extra.json";
import { getHero, getHeroAbilities, getHeroRaw, getItemRaw, VI_NAMES } from "./deadlock";
import type { HeroDetail, Item, StatCell } from "./types";

/**
 * Dựng dữ liệu cho màn chọn tướng giống game: ảnh lớn, bảng Chỉ Số Vũ Khí / Phòng Thủ / Phép,
 * Phần Thưởng Ân Huệ. Nhãn lấy từ StatDesc_* của gói Deadlock VN.
 */

type Raw = Record<string, unknown>;
const obj = (v: unknown): Raw => (v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : {});
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : null);
const str = (v: unknown) => (typeof v === "string" ? v : "");

const VI_STAT = vi.statDesc as Record<string, string>;
const VI_ATTR = vi.weaponAttrs as Record<string, string>;
/** Tên súng gói Việt hoá chưa có (tướng mới) */
const VI_EXTRA_NAMES = viExtra.names as Record<string, string>;

/** Nhãn không có trong gói Việt hoá */
const STAT_FALLBACK: Record<string, string> = {
  BaseWeaponDamageIncrease: "Sát Thương Vũ Khí",
  ClipSize: "Đạn",
  OOCHealthRegen: "Hồi Máu Ngoài Giao Tranh",
  HeroSpiritLifestealEffectiveness: "Hiệu Quả Hút Máu",
  MaxMoveSpeed: "Tốc Độ Di Chuyển",
  TechCooldownBetweenChargeUses: "Hồi Lượt Dùng",
};

const fmt = (n: number, digits = 2) => n.toLocaleString("vi-VN", { maximumFractionDigits: digits });
const label = (e: string) => VI_STAT[e.replace(/^E/, "")] ?? STAT_FALLBACK[e.replace(/^E/, "")] ?? e.replace(/^E/, "");

/** Chỉ số dạng % (tăng thêm, kháng, hút máu…) */
const PERCENT =
  /(?<!MaxCharges)Increase$|Resist$|Reduction$|Lifesteal$|Output$|BonusScale$|ReceivedScale$|^EFireRate$|^EReloadSpeed$|Effectiveness$|^ETechCooldown$|^ETechDuration$|^ETechRange$|BetweenChargeUses$|^EStaminaRegenIncrease$/;

const UNIT: Record<string, string> = {
  EMaxMoveSpeed: "m",
  ESprintSpeed: "m",
  EStaminaCooldown: "s",
  EDashSpeedInMeters: "m/s",
  EReloadTime: "s",
  EBulletSpeed: "m/s",
};

/** Giá trị gốc của một chỉ số hiển thị (đa số là 0 / 0% lúc chưa mua trang bị, giống game) */
function statValue(e: string, starting: Raw, weapon: Raw): string {
  const fromStart = (() => {
    for (const s of Object.values(starting)) if (str(obj(s).display_stat_name) === e) return num(obj(s).value);
    return null;
  })();
  const m = (u: unknown) => (num(u) ?? 0) / 39.37; // đơn vị game → mét
  switch (e) {
    case "EBulletDamage":
      return fmt(Math.round(num(weapon.bullet_damage) ?? 0));
    case "ERoundsPerSecond":
      return fmt(num(weapon.shots_per_second) ?? 0);
    case "EClipSize":
      return fmt(num(weapon.clip_size) ?? 0);
    case "EReloadTime":
      return `${fmt(num(weapon.reload_duration) ?? 0)}s`;
    case "EBulletSpeed":
      return `${fmt(Math.round(m(weapon.bullet_speed)))}m/s`;
    case "ECritDamageReceivedScale":
      return `${fmt(Math.round((1 - (fromStart ?? 1)) * 100))}%`;
    case "EHeroSpiritLifestealEffectiveness":
      return `${fmt((fromStart ?? 1) * 100)}%`;
    case "EStaminaCooldown": {
      const regen = (() => {
        for (const s of Object.values(starting))
          if (str(obj(s).display_stat_name) === "EStaminaRegenPerSecond") return num(obj(s).value);
        return null;
      })();
      return `${fmt(regen ? 1 / regen : 0, 1)}s`;
    }
  }
  if (PERCENT.test(e)) {
    // tech_duration / tech_range = hệ số 1 → +0%
    const v = fromStart == null ? 0 : /^(ETech(Duration|Range|Cooldown)|EReloadSpeed)$/.test(e) ? (fromStart - 1) * 100 : fromStart;
    return `${fmt(v)}%`;
  }
  return `${fmt(fromStart ?? 0)}${UNIT[e] ?? ""}`;
}

const cells = (list: unknown[], starting: Raw, weapon: Raw, scaling: Raw = {}): StatCell[] =>
  list.map((e) => {
    const key = str(e);
    const sc = obj(scaling[key]);
    return {
      label: label(key),
      value: statValue(key, starting, weapon),
      scale: num(sc.scale) && str(sc.scaling_stat) === "ETechPower" ? `×${fmt(num(sc.scale)!)}` : undefined,
    };
  });

/** Có ảnh này không. Nhớ cả câu trả lời "không có" (cache fetch chỉ nhớ khi có), nếu không lần dựng trang nào cũng phải hỏi lại */
const imageExists = unstable_cache(async (url: string) => (await fetch(url, { method: "HEAD", cache: "no-store" })).ok, ["image-exists-v1"], {
  revalidate: 86400,
});

/** Ảnh tướng tách nền cỡ lớn: images/heroes/<tên>.webp (31/42 tướng có), không thì ảnh "gloat" */
async function bigArt(images: Raw): Promise<string | null> {
  const card = str(images.icon_hero_card_webp) || str(images.icon_hero_card);
  const big = card.replace(/_card\.(webp|png)$/, ".$1");
  if (big && big !== card) {
    try {
      if (await imageExists(big)) return big;
    } catch {
      // dùng ảnh dự phòng
    }
  }
  return str(images.hero_card_gloat_webp) || str(images.hero_card_gloat) || card || null;
}

/** Các chỉ số kỹ năng nhân theo Sức Mạnh Phép (bảng "Ảnh hưởng của Sức Mạnh Phép") */
function spiritScaling(abilities: Item[]) {
  const out: { icon: string | null; label: string; value: string }[] = [];
  for (const a of abilities.flatMap((x) => (x.sub ? [x, x.sub] : [x]))) {
    const t = a.abilityTooltip;
    if (!t) continue;
    const all = [
      ...t.chips,
      ...t.extras,
      ...t.sections.flatMap((s) => [...s.groups.flatMap((g) => g.stats), ...s.basic]),
    ];
    for (const s of all) if (s.scale?.kind === "spirit") out.push({ icon: a.image, label: s.label, value: s.value });
  }
  return out;
}

const BOON_STATS: [string, string, number][] = [
  ["MODIFIER_VALUE_BASE_BULLET_DAMAGE_FROM_LEVEL", "Sát Thương Đạn Cơ Bản", 2],
  ["MODIFIER_VALUE_BASE_MELEE_DAMAGE_FROM_LEVEL", "Sát Thương Cận Chiến Cơ Bản", 2],
  ["MODIFIER_VALUE_TECH_POWER", "Sức Mạnh Phép", 2],
  ["MODIFIER_VALUE_BASE_HEALTH_FROM_LEVEL", "Máu Cơ Bản", 0],
  ["MODIFIER_VALUE_BULLET_ARMOR_DAMAGE_RESIST", "Kháng Đạn", 2],
  ["MODIFIER_VALUE_TECH_RESIST", "Kháng Phép", 2],
];

export async function getHeroDetail(heroId: number): Promise<HeroDetail | null> {
  const [hero, raw] = await Promise.all([getHero(heroId), getHeroRaw(heroId)]);
  if (!hero || !raw) return null;

  const starting = obj(raw.starting_stats);
  const display = obj(raw.shop_stat_display);
  const wDisplay = obj(display.weapon_stats_display);
  const vDisplay = obj(display.vitality_stats_display);
  const sDisplay = obj(display.spirit_stats_display);
  const scaling = obj(raw.scaling_stats);

  const [abilities, weaponRaw, art] = await Promise.all([
    getHeroAbilities(hero),
    hero.weaponClass ? getItemRaw(hero.weaponClass) : Promise.resolve(null),
    bigArt(obj(raw.images)),
  ]);
  const wi = obj(weaponRaw?.weapon_info);
  const m = (u: unknown) => Math.round((num(u) ?? 0) / 39.37);

  // Ân huệ: level N có EAbilityUnlocks → mở khoá kỹ năng ở Ân Huệ N-1
  const levels = obj(raw.level_info);
  const unlockAt = Object.entries(levels)
    .filter(([, v]) => arr(obj(v).bonus_currencies).includes("EAbilityUnlocks"))
    .map(([k]) => Number(k) - 1)
    .filter((n) => n >= 0)
    .sort((a, b) => a - b);
  const perLevel = obj(raw.standard_level_up_upgrades);

  return {
    hero,
    abilities,
    art,
    weapon: weaponRaw
      ? {
          name:
            VI_NAMES[hero.weaponClass!] ??
            VI_NAMES[hero.weaponClass!.replace(/\d+$/, "")] ??
            VI_EXTRA_NAMES[str(weaponRaw.name)] ??
            str(weaponRaw.name),
          image: str(wDisplay.weapon_image_webp) || str(wDisplay.weapon_image) || null,
          attributes: arr(wDisplay.weapon_attributes).map((a) => VI_ATTR[str(a)] ?? str(a).replace("EWeaponAttribute_", "")),
          dps: num(wi.damage_per_second) ? fmt(Math.floor(num(wi.damage_per_second)!)) : null,
          falloff:
            num(wi.damage_falloff_start_range) && num(wi.damage_falloff_end_range)
              ? [`${m(wi.damage_falloff_start_range)}m`, `${m(wi.damage_falloff_end_range)}m`]
              : null,
          stats: cells(arr(wDisplay.display_stats), starting, wi),
          melee: cells(arr(wDisplay.other_display_stats), starting, wi, scaling),
        }
      : null,
    vitality: {
      stats: cells(arr(vDisplay.display_stats), starting, wi),
      movement: cells(arr(vDisplay.other_display_stats), starting, wi),
    },
    spirit: {
      stats: cells(arr(sDisplay.display_stats), starting, wi),
      scaling: [
        ...Object.entries(scaling)
          .filter(([, v]) => str(obj(v).scaling_stat) === "ETechPower")
          .map(([k]) => ({ icon: null, label: label(k), value: statValue(k, starting, wi) })),
        ...spiritScaling(abilities),
      ],
    },
    boons: {
      max: Math.max(0, Object.keys(levels).length - 1),
      unlockAt,
      perBoon: BOON_STATS.flatMap(([key, lab, digits]) => {
        const v = num(perLevel[key]);
        return v ? [{ label: lab, value: `+${fmt(v, digits)}` }] : [];
      }),
    },
  };
}
