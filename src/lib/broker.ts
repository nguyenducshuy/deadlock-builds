import broker from "@/data/broker.json";
import type { ItemGroupKey } from "./types";

/**
 * Trang bị The Broker (sự kiện Giáng Sinh) và chỉ số riêng của Street Brawl.
 * deadlock-api chưa có tên, mô tả, nhãn của các món The Broker nên lấy từ src/data/broker.json (dịch tay),
 * chèn vào JSON gốc rồi dựng tooltip như mọi món khác. Số liệu vẫn lấy từ API nên luôn theo bản game mới.
 */
type Raw = Record<string, unknown>;
type PropText = { label: string; prefix?: string; postfix?: string };
type BrokerItem = { name: string; vi: string; desc: string[]; props?: Record<string, PropText> };

const ITEMS = broker.items as Record<string, BrokerItem>;
const PROPS = broker.props as Record<string, PropText>;

/** class_name → tên tiếng Việt */
export const BROKER_NAMES = Object.fromEntries(Object.entries(ITEMS).map(([k, v]) => [k, v.vi]));

export function itemGroup(r: Raw): ItemGroupKey {
  if (String(r.class_name) in ITEMS || /\/seasonal\/christmas\//.test(String(r.shop_image))) return "broker";
  return r.item_tier === 5 ? "brawl" : "base";
}

/** Chèn tên, mô tả, nhãn tiếng Việt vào JSON của món The Broker; món khác trả nguyên */
export function withBrokerVi(r: Raw): Raw {
  const b = ITEMS[String(r.class_name)];
  if (!b) return r;
  const properties = Object.fromEntries(
    Object.entries((r.properties ?? {}) as Record<string, Raw>).map(([k, p]) => {
      const t = b.props?.[k] ?? PROPS[k];
      return [k, t ? { ...p, ...t, labelVi: t.label } : p];
    }),
  );
  // Đoạn mô tả nằm lần lượt ở các phần Kích Hoạt / Nội Tại (phần "innate" chỉ có chỉ số)
  let n = 0;
  const tooltip_sections = ((r.tooltip_sections ?? []) as Raw[]).map((s) =>
    s.section_type === "innate"
      ? s
      : { ...s, section_attributes: ((s.section_attributes ?? []) as Raw[]).map((a) => ({ ...a, loc_string: b.desc[n++] ?? "" })) },
  );
  return { ...r, name: b.name, properties, tooltip_sections };
}

/** JSON của món với chỉ số Street Brawl; null nếu món không có số riêng */
export function brawlRaw(r: Raw): Raw | null {
  let changed = false;
  const properties = Object.fromEntries(
    Object.entries((r.properties ?? {}) as Record<string, Raw>).map(([k, p]) => {
      const sf = p.scale_function as Raw | undefined;
      const value = p.street_brawl_value ?? p.value;
      const scale = sf?.street_brawl_stat_scale ?? sf?.stat_scale;
      if (value === p.value && scale === sf?.stat_scale) return [k, p];
      changed = true;
      return [k, { ...p, value, ...(sf ? { scale_function: { ...sf, stat_scale: scale } } : {}) }];
    }),
  );
  return changed ? { ...r, properties } : null;
}
