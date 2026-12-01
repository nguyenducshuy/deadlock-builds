"use client";

import { img } from "@/lib/img";
import { ABILITY_COUNT, MAX_STEPS_PER_ABILITY, normalizeOrder, type Item } from "@/lib/types";
import { Hover } from "../Hover";
import { AbilityTooltipCard, ItemTooltipCard } from "../tooltips";

const COLS = ABILITY_COUNT * MAX_STEPS_PER_ABILITY;
const DEFAULT_COST = [1, 2, 5];

function Unlock() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M12 2 22 12 12 22 2 12Z" opacity=".35" />
      <path d="M13 5 7 13h4l-1 6 6-8h-4l1-6Z" />
    </svg>
  );
}

/**
 * Bảng nâng kỹ năng như trang build của game: hàng = kỹ năng, cột = lượt nâng.
 * Admin bấm ô trống để đặt lượt nâng ở cột đó, bấm ô đã có để bỏ.
 */
export function SkillPath({
  abilities,
  imbued,
  order,
  onChange,
}: {
  abilities: Item[];
  /** Trang bị phù phép cho từng kỹ năng (theo ô 0–3), hiện icon cạnh tên kỹ năng */
  imbued?: Item[][];
  order: number[];
  onChange?: (order: number[]) => void;
}) {
  const seen = [0, 0, 0, 0];
  const steps = order.map((slot) => ({ slot, level: seen[slot]++ }));

  const click = (slot: number, col: number) => {
    if (!onChange) return;
    const next = [...order];
    if (next[col] === slot) next.splice(col, 1);
    else if (col <= next.length) next[col] = slot;
    else return;
    onChange(normalizeOrder(next));
  };

  return (
    <div className="overflow-x-auto pb-1">
      <table className="border-separate border-spacing-1">
        <tbody>
          {[0, 1, 2, 3].map((slot) => {
            const a = abilities[slot];
            const costs = a?.abilityTooltip?.tiers?.map((t) => t.cost) ?? DEFAULT_COST;
            const label = (
              <div className="flex items-center gap-2 whitespace-nowrap pr-2">
                <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full ability-dot">
                  {a?.image && <img src={img(a.image, 64)} alt="" className="h-5 w-5 object-contain" />}
                  <span className="absolute -bottom-1 -right-1 rounded bg-black/80 px-1 text-[10px] font-bold text-white">{slot + 1}</span>
                </span>
                <span className="hidden w-36 truncate text-sm text-text/85 sm:inline">{a?.name ?? `Kỹ năng ${slot + 1}`}</span>
              </div>
            );
            return (
              <tr key={slot}>
                {/* Cột kỹ năng dính bên trái khi cuộn ngang trên điện thoại */}
                <td className="sticky left-0 z-10 bg-[#1b1f1e]">
                  <div className="flex items-center">
                    {a ? <Hover content={<AbilityTooltipCard ability={a} />}>{label}</Hover> : label}
                    {/* Kỹ năng dạng thứ hai (Silver dạng sói), dùng chung lượt nâng */}
                    {a?.sub && (
                      <Hover className="-ml-1 mr-1.5 inline-flex" content={<AbilityTooltipCard ability={a.sub} altOf={a.name} />}>
                        <span
                          tabIndex={0}
                          aria-label={`Dạng biến hình: ${a.sub.name}`}
                          className="grid h-6 w-6 shrink-0 cursor-help place-items-center rounded-full ability-dot ring-1 ring-black/60"
                        >
                          {a.sub.image && <img src={img(a.sub.image, 64)} alt="" className="h-4 w-4 object-contain" />}
                        </span>
                      </Hover>
                    )}
                    {/* Trang bị phù phép cho kỹ năng này */}
                    {imbued?.[slot]?.map((it) => (
                      <Hover key={it.id} className="-ml-1 mr-1.5 inline-flex" content={<ItemTooltipCard item={it} />}>
                        <span
                          tabIndex={0}
                          aria-label={`Phù phép: ${it.name}`}
                          className="grid h-6 w-6 shrink-0 cursor-help place-items-center rounded-md bg-[#2c2550] ring-1 ring-[#8d7dd8]"
                        >
                          {it.image && <img src={img(it.image, 64)} alt="" className="h-4 w-4 object-contain" />}
                        </span>
                      </Hover>
                    ))}
                  </div>
                </td>
                {Array.from({ length: COLS }, (_, col) => {
                  const s = steps[col];
                  const filled = s?.slot === slot;
                  const clickable = onChange && (filled || col <= order.length);
                  return (
                    <td key={col} className="p-0">
                      <button
                        type="button"
                        disabled={!clickable}
                        onClick={() => click(slot, col)}
                        aria-label={`Lượt ${col + 1}, kỹ năng ${slot + 1}`}
                        className={`grid h-9 w-9 place-items-center rounded-md text-sm font-bold sm:h-10 sm:w-11 ${
                          filled
                            ? s.level === 0
                              ? "bg-[#3a3560] text-[#c9b8ff] ring-1 ring-[#8d7dd8]/60"
                              : s.level === 3
                                ? "bg-[#1f3a6b] text-white ring-1 ring-[#4d84e8]"
                                : "bg-[#2a3045] text-white ring-1 ring-white/20"
                            : "bg-white/[0.04]"
                        } ${clickable ? "cursor-pointer hover:ring-1 hover:ring-gold/70" : "cursor-default"}`}
                      >
                        {filled && (s.level === 0 ? <Unlock /> : costs[s.level - 1])}
                      </button>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      {onChange && (
        <p className="mt-2 text-xs text-text/50">
          Bấm ô ở cột kế tiếp để thêm lượt nâng · bấm ô đã có để bỏ (các lượt sau dồn lên) · đổi kỹ năng của một lượt: bấm ô khác cùng cột.
        </p>
      )}
    </div>
  );
}
