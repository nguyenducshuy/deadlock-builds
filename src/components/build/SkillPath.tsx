"use client";

import { img } from "@/lib/img";
import { ABILITY_COUNT, MAX_STEPS_PER_ABILITY, normalizeOrder, type Item } from "@/lib/types";
import { Hover } from "../Hover";
import { AbilityTooltipCard } from "../tooltips";
import { ItemHover } from "../ItemTooltip";

const COLS = ABILITY_COUNT * MAX_STEPS_PER_ABILITY;
const DEFAULT_COST = [1, 2, 5];
/** Ân Huệ có lượt mở chiêu (cấp 1, 3, 5, 8 trong game); các Ân Huệ khác cho 1 điểm nâng */
const DEFAULT_UNLOCK_AT = [0, 2, 4, 7];

/**
 * Mốc Ân Huệ sớm nhất đủ điểm cho từng lượt nâng: mở chiêu tốn 1 lượt mở,
 * nâng tốn điểm theo bậc (1/2/5). Số lượt vì thế luôn ít hơn số Ân Huệ.
 */
function boonSchedule(order: number[], costs: number[][], unlockAt: number[]): number[] {
  const unlocks = new Set(unlockAt.length ? unlockAt : DEFAULT_UNLOCK_AT);
  const seen = [0, 0, 0, 0];
  let boon = -1;
  let u = 0;
  let p = 0;
  return order.map((slot) => {
    const tier = seen[slot]++;
    const cost = tier === 0 ? 0 : (costs[slot]?.[tier - 1] ?? DEFAULT_COST[tier - 1] ?? 1);
    while ((tier === 0 ? u < 1 : p < cost) && boon < 99) {
      boon++;
      if (unlocks.has(boon)) u++;
      else p++;
    }
    if (tier === 0) u--;
    else p -= cost;
    return boon;
  });
}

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
  unlockAt = DEFAULT_UNLOCK_AT,
  order,
  onChange,
}: {
  abilities: Item[];
  /** Trang bị phù phép cho từng kỹ năng (theo ô 0–3), hiện icon cạnh tên kỹ năng */
  imbued?: Item[][];
  /** Các mốc Ân Huệ có lượt mở chiêu của tướng */
  unlockAt?: number[];
  order: number[];
  onChange?: (order: number[]) => void;
}) {
  const seen = [0, 0, 0, 0];
  const costsOf = (slot: number) => abilities[slot]?.abilityTooltip?.tiers?.map((t) => t.cost) ?? DEFAULT_COST;
  const boons = boonSchedule(order, [0, 1, 2, 3].map(costsOf), unlockAt);
  const steps = order.map((slot, i) => ({ slot, level: seen[slot]++, boon: boons[i] }));

  const click = (slot: number, col: number) => {
    if (!onChange) return;
    const next = [...order];
    if (next[col] === slot) next.splice(col, 1);
    else if (col <= next.length) next[col] = slot;
    else return;
    onChange(normalizeOrder(next));
  };

  // Thứ tự max: kỹ năng nào lên cấp cuối (lượt thứ 4) trước
  const maxOrder = steps.filter((x) => x.level === MAX_STEPS_PER_ABILITY - 1).map((x) => x.slot);
  const icon = (slot: number, cls: string) => {
    const a = abilities[slot];
    return (
      <span className={`relative grid shrink-0 place-items-center rounded-full ability-dot ${cls}`}>
        {a?.image && <img src={img(a.image, 64)} alt="" className="h-[62%] w-[62%] object-contain" />}
      </span>
    );
  };

  // Thứ tự ưu tiên max (hiện trên bảng, mọi cỡ màn hình)
  const priority = maxOrder.length > 0 && (
    <p className="mb-2 flex flex-wrap items-center gap-1.5 text-[13px] text-text/80">
      <span className="font-semibold text-gold">Ưu tiên max:</span>
      {maxOrder.map((slot, i) => (
        <span key={slot} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-text/40">›</span>}
          {icon(slot, "h-6 w-6")}
          <span className="text-text/60">{slot + 1}</span>
        </span>
      ))}
    </p>
  );

  return (
    <>
    {priority}
    {/* Điện thoại: bảng giữ nguyên như PC, kéo ngang; cột kỹ năng dính bên trái */}
    <p className="mb-1 text-[11px] text-text/45 sm:hidden">Kéo ngang để xem hết các lượt nâng →</p>
    <div className="relative">
    <div className="overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:thin]">
      <table className="border-separate border-spacing-1">
        <tbody>
          {[0, 1, 2, 3].map((slot) => {
            const a = abilities[slot];
            const costs = costsOf(slot);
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
                      <ItemHover key={it.id} item={it} className="-ml-1 mr-1.5 inline-flex">
                        <span
                          tabIndex={0}
                          aria-label={`Phù phép: ${it.name}`}
                          className="grid h-6 w-6 shrink-0 cursor-help place-items-center rounded-md bg-[#2c2550] ring-1 ring-[#8d7dd8]"
                        >
                          {it.image && <img src={img(it.image, 64)} alt="" className="h-4 w-4 object-contain" />}
                        </span>
                      </ItemHover>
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
          {/* Mốc Ân Huệ: lượt nâng ≠ cấp, vì nâng bậc 2/3 phải chờ đủ 2/5 điểm */}
          <tr>
            <td className="sticky left-0 z-10 bg-[#1b1f1e] pr-2 text-right text-xs font-semibold text-gold/80" title="Ân Huệ sớm nhất đủ điểm cho lượt nâng này">
              Ân Huệ
            </td>
            {Array.from({ length: COLS }, (_, col) => (
              <td key={col} className="p-0 text-center text-xs leading-none text-gold/80">
                {steps[col]?.boon ?? ""}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs text-text/50">
        Hàng Ân Huệ: mốc sớm nhất đủ điểm cho lượt nâng đó (nâng bậc tốn 1/2/5 điểm, nên số lượt luôn ít hơn số Ân Huệ).
        {onChange && " Bấm ô ở cột kế tiếp để thêm lượt nâng · bấm ô đã có để bỏ (các lượt sau dồn lên) · đổi kỹ năng của một lượt: bấm ô khác cùng cột."}
      </p>
    </div>
    {/* Mép phải mờ dần: báo còn nội dung khi kéo */}
    <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#1b1f1e] to-transparent sm:hidden" />
    </div>
    </>
  );
}
