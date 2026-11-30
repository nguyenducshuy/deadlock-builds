import type { Build, Item } from "@/lib/types";
import { AbilityOrder } from "./AbilityOrder";
import { ItemCard } from "./ItemCard";
import { SoulIcon } from "./tooltips";

/** Nội dung build, bố cục như bảng build / shop trong game */
export function BuildView({
  build,
  itemMap,
  abilities,
}: {
  build: Build;
  itemMap: Map<number, Item>;
  abilities: Item[];
}) {
  let running = 0;
  return (
    <div className="space-y-6">
      <section className="paper overflow-hidden rounded-2xl">
        <header className="flex items-center justify-between border-b border-white/5 bg-gradient-to-r from-[#b8651f]/25 via-[#7651b5]/20 to-[#5c9a35]/25 px-5 py-3">
          <h2 className="font-display text-2xl text-white">Lối lên đồ</h2>
          <span className="text-xs text-text/60">Rê chuột hoặc chạm vào trang bị để xem chi tiết</span>
        </header>

        <div className="divide-y divide-white/5">
          {build.item_groups.length === 0 && <p className="p-5 text-sm text-muted">Chưa có trang bị.</p>}
          {build.item_groups.map((group, gi) => {
            const items = group.items.map((id) => itemMap.get(id)).filter((i): i is Item => Boolean(i));
            const cost = items.reduce((s, i) => s + (i.cost ?? 0), 0);
            running += cost;
            return (
              <div key={group.id} className="grid gap-4 p-5 md:grid-cols-[180px_1fr]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-xs font-bold text-[#17130b]">
                      {gi + 1}
                    </span>
                    <h3 className="font-display text-lg text-white">{group.name}</h3>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-sm font-bold text-[#8ff5d2]">
                    <SoulIcon className="h-3.5 w-3.5" />
                    {cost.toLocaleString("vi-VN")}
                    <span className="ml-1 font-normal text-text/40">· tổng {running.toLocaleString("vi-VN")}</span>
                  </div>
                  {group.note && <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-text/65">{group.note}</p>}
                </div>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2.5">
                  {items.map((item, idx) => (
                    <ItemCard key={`${item.id}-${idx}`} item={item} showUsage />
                  ))}
                  {items.length === 0 && <p className="text-sm text-muted">Trống</p>}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="paper overflow-hidden rounded-2xl">
        <header className="border-b border-white/5 bg-gradient-to-r from-[#2f7a66]/30 to-transparent px-5 py-3">
          <h2 className="font-display text-2xl text-white">Thứ tự nâng kỹ năng</h2>
        </header>
        <div className="p-5">
          <AbilityOrder abilities={abilities} order={build.ability_order} />
        </div>
      </section>

      {build.notes && (
        <section className="paper overflow-hidden rounded-2xl">
          <header className="border-b border-white/5 px-5 py-3">
            <h2 className="font-display text-2xl text-white">Hướng dẫn</h2>
          </header>
          <div className="whitespace-pre-wrap p-5 leading-relaxed text-text/90">{build.notes}</div>
        </section>
      )}
    </div>
  );
}
