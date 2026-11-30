import { img } from "@/lib/img";
import type { Item, Slot } from "@/lib/types";
import { Hover } from "./Hover";
import { ItemTooltipCard } from "./tooltips";

export const SLOT_STYLE: Record<Slot, { border: string; bg: string; text: string; label: string }> = {
  weapon: { border: "border-weapon/70", bg: "bg-weapon/15", text: "text-weapon", label: "Vũ Khí" },
  vitality: { border: "border-vitality/70", bg: "bg-vitality/15", text: "text-vitality", label: "Phòng Thủ" },
  spirit: { border: "border-spirit/70", bg: "bg-spirit/15", text: "text-spirit", label: "Phép" },
};

export function ItemIcon({
  item,
  size = 48,
  tooltip = true,
}: {
  item?: Item | null;
  size?: number;
  /** Rê chuột hiện tooltip đầy đủ như trong game */
  tooltip?: boolean;
}) {
  const style = item?.slot ? SLOT_STYLE[item.slot] : { border: "border-line", bg: "bg-panel-2" };
  const icon = (
    <div
      className={`flex shrink-0 items-center justify-center rounded-md border ${style.border} ${style.bg}`}
      style={{ width: size, height: size }}
    >
      {item?.image ? (
        <img src={img(item.image, 128)} alt={item.name} loading="lazy" className="h-[78%] w-[78%] object-contain" />
      ) : (
        <span className="text-xs text-muted">?</span>
      )}
    </div>
  );
  if (!item || !tooltip) return icon;
  // Dùng trong trình soạn build: chạm = thêm/xoá trang bị, nên trên điện thoại không mở tooltip
  return (
    <Hover content={<ItemTooltipCard item={item} />} tapToOpen={false}>
      {icon}
    </Hover>
  );
}
