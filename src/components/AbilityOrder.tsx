import { img } from "@/lib/img";
import { STEP_LABELS, type Item } from "@/lib/types";
import { Hover } from "./Hover";
import { AbilityTooltipCard } from "./tooltips";

/** Màu ô theo bậc: mở khoá (xanh ngọc) → T1 → T2 → T3 (vàng đậm dần) */
const STEP_STYLE = [
  "bg-gradient-to-b from-[#3a8c74] to-[#1d4d41] text-white ring-[#7ff0c8]/50",
  "bg-gradient-to-b from-[#e6c98a] to-[#b8924d] text-[#1d150a] ring-[#f3dca8]/50",
  "bg-gradient-to-b from-[#e8b558] to-[#b07c2a] text-[#1d150a] ring-[#f6cf86]/60",
  "bg-gradient-to-b from-[#f19a3e] to-[#b5561c] text-white ring-[#ffbe7a]/70",
];

function Label({ ability, slot }: { ability: Item | undefined; slot: number }) {
  return (
    <div className="flex cursor-help items-center gap-2.5 whitespace-nowrap">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#3a8c74] to-[#1d4d41] ring-2 ring-[#7ff0c8]/25">
        {ability?.image ? (
          <img src={img(ability.image, 96)} alt="" className="h-6 w-6 object-contain" />
        ) : (
          <span className="text-white/70">{slot + 1}</span>
        )}
      </span>
      <span className="hidden max-w-40 truncate text-sm font-semibold text-white sm:inline">{ability?.name ?? `Kỹ năng ${slot + 1}`}</span>
    </div>
  );
}

/** Bảng thứ tự nâng kỹ năng: hàng = kỹ năng, cột = lượt nâng */
export function AbilityOrder({ abilities, order }: { abilities: Item[]; order: number[] }) {
  if (!order.length) return <p className="text-sm text-muted">Chưa có thứ tự nâng kỹ năng.</p>;

  // Lượt thứ i nâng kỹ năng nào, và là lần thứ mấy của kỹ năng đó
  const seen = [0, 0, 0, 0];
  const steps = order.map((slot) => ({ slot, level: seen[slot]++ }));

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-1">
        <table className="border-separate border-spacing-1.5">
          <thead>
            <tr>
              <th />
              {steps.map((_, i) => (
                <th key={i} className="w-10 text-[11px] font-semibold text-text/40">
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
                  <td className="pr-3">
                    {ability ? (
                      <Hover content={<AbilityTooltipCard ability={ability} />}>
                        <Label ability={ability} slot={slot} />
                      </Hover>
                    ) : (
                      <Label ability={undefined} slot={slot} />
                    )}
                  </td>
                  {steps.map((s, i) => (
                    <td key={i} className="h-10 w-10">
                      {s.slot === slot ? (
                        <div
                          className={`grid h-10 w-10 place-items-center rounded-lg text-xs font-bold shadow ring-1 ring-inset ${
                            STEP_STYLE[s.level] ?? STEP_STYLE[3]
                          }`}
                        >
                          {STEP_LABELS[s.level] ?? "+"}
                        </div>
                      ) : (
                        <div className="h-10 w-10 rounded-lg bg-white/[0.03]" />
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-3 text-xs text-text/60">
        {STEP_LABELS.map((l, i) => (
          <span key={l} className="flex items-center gap-1.5">
            <span className={`inline-block h-3 w-3 rounded ring-1 ring-inset ${STEP_STYLE[i]}`} />
            {i === 0 ? "Mở khoá" : `Bậc ${i} (${[1, 2, 5][i - 1]} điểm)`}
          </span>
        ))}
      </div>
    </div>
  );
}
