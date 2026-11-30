import { STEP_LABELS, type Item } from "@/lib/types";
import { Hover } from "./Hover";
import { AbilityTooltipCard } from "./tooltips";

function label(ability: Item | undefined, slot: number) {
  return (
    <div className="flex cursor-help items-center gap-2 whitespace-nowrap">
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-panel-2">
        {ability?.image ? (
          <img src={ability.image} alt="" className="h-6 w-6 object-contain" />
        ) : (
          <span className="text-muted">{slot + 1}</span>
        )}
      </span>
      <span className="max-w-36 truncate text-sm">{ability?.name ?? `Kỹ năng ${slot + 1}`}</span>
    </div>
  );
}

/** Bảng thứ tự nâng kỹ năng: hàng = skill, cột = lượt nâng */
export function AbilityOrder({ abilities, order }: { abilities: Item[]; order: number[] }) {
  if (!order.length) return <p className="text-sm text-muted">Chưa có thứ tự nâng kỹ năng.</p>;

  // Lượt thứ i nâng kỹ năng nào, và là lần thứ mấy của skill đó
  const seen = [0, 0, 0, 0];
  const steps = order.map((slot) => ({ slot, level: seen[slot]++ }));

  return (
    <div className="overflow-x-auto">
      <table className="border-separate border-spacing-1 text-xs">
        <thead>
          <tr>
            <th />
            {steps.map((_, i) => (
              <th key={i} className="w-9 font-normal text-muted">
                {i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2, 3].map((slot) => {
            const ability = abilities[slot];
            return (
              <tr key={slot}>
                <td className="pr-2">
                  {ability ? (
                    <Hover content={<AbilityTooltipCard ability={ability} />}>{label(ability, slot)}</Hover>
                  ) : (
                    label(undefined, slot)
                  )}
                </td>
                {steps.map((s, i) => (
                  <td key={i} className="h-9 w-9">
                    {s.slot === slot ? (
                      <div className="flex h-9 w-9 items-center justify-center rounded bg-gold font-semibold text-[#17130b]">
                        {STEP_LABELS[s.level] ?? "+"}
                      </div>
                    ) : (
                      <div className="h-9 w-9 rounded bg-panel-2/60" />
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
