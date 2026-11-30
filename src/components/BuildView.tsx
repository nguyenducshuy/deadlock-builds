import type { Build, Item } from "@/lib/types";
import { AbilityOrder } from "./AbilityOrder";
import { ItemIcon } from "./ItemIcon";

export function BuildView({
  build,
  itemMap,
  abilities,
}: {
  build: Build;
  itemMap: Map<number, Item>;
  abilities: Item[];
}) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display mb-3 text-sm font-bold uppercase text-gold">Lối lên đồ</h2>
        <div className="space-y-3">
          {build.item_groups.length === 0 && <p className="text-sm text-muted">Chưa có trang bị.</p>}
          {build.item_groups.map((group) => {
            const items = group.items.map((id) => itemMap.get(id));
            const total = items.reduce((sum, i) => sum + (i?.cost ?? 0), 0);
            return (
              <div key={group.id} className="rounded-lg border border-line bg-panel p-4">
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h3 className="font-semibold">{group.name}</h3>
                  {total > 0 && <span className="text-xs text-muted">{total.toLocaleString("vi-VN")} Linh Hồn</span>}
                </div>
                {group.note && <p className="mb-3 whitespace-pre-wrap text-sm text-muted">{group.note}</p>}
                <div className="flex flex-wrap gap-3">
                  {items.map((item, idx) => (
                    <div key={`${group.items[idx]}-${idx}`} className="flex w-16 flex-col items-center gap-1 text-center">
                      <ItemIcon item={item} size={56} />
                      <span className="line-clamp-2 text-[11px] leading-tight text-muted">{item?.name ?? "?"}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="font-display mb-3 text-sm font-bold uppercase text-gold">Thứ tự nâng kỹ năng</h2>
        <div className="rounded-lg border border-line bg-panel p-4">
          <AbilityOrder abilities={abilities} order={build.ability_order} />
        </div>
      </section>

      {build.notes && (
        <section>
          <h2 className="font-display mb-3 text-sm font-bold uppercase text-gold">Hướng dẫn</h2>
          <div className="whitespace-pre-wrap rounded-lg border border-line bg-panel p-4 text-sm leading-relaxed">
            {build.notes}
          </div>
        </section>
      )}
    </div>
  );
}
