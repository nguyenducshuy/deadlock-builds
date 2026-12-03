import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroPatches } from "@/components/HeroPatches";
import { ItemTooltipCard, SoulIcon } from "@/components/tooltips";
import { getItemUsage, getShopItems, withUsage } from "@/lib/deadlock";
import { img } from "@/lib/img";
import { findItem, getItemHeroes, itemPath } from "@/lib/itemPage";
import type { Item } from "@/lib/types";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await findItem((await params).slug);
  return { title: item ? `${item.name} · Trang bị` : "Trang bị" };
}

const SLOT_VI = { weapon: "Vũ Khí", spirit: "Phép", vitality: "Phòng Thủ" } as const;
const SLOT_BG = { weapon: "from-[#d17a26] to-[#7b4116]", spirit: "from-[#8b64cf] to-[#45306f]", vitality: "from-[#74b545] to-[#335a21]" } as const;

const pct = (n: number) => `${(n * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}%`;
/** Cùng ngưỡng màu với Counter / Duo: từ 52% xanh dương, dưới 48% đỏ */
const winColor = (w: number) => (w >= 0.52 ? "#6ea0ff" : w < 0.48 ? "#ef7a6c" : "#d6e4fb");

/** Ô nhỏ dẫn sang trang của trang bị khác (cây nâng cấp) */
function ItemLink({ item }: { item: Item }) {
  const slot = item.slot ?? "weapon";
  return (
    <Link
      href={itemPath(item.name)}
      className="flex items-center gap-2.5 rounded-lg bg-white/[0.04] p-2 pr-3 ring-1 ring-white/10 transition hover:bg-white/[0.08] hover:ring-gold/50"
    >
      <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-md bg-gradient-to-b ${SLOT_BG[slot]}`}>
        {item.image && <img src={img(item.image, 96)} alt="" className="h-9 w-9 object-contain" loading="lazy" />}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-white">{item.name}</span>
        <span className="flex items-center gap-1 text-xs font-semibold text-[#8ff5d2]">
          <SoulIcon className="h-3 w-3" />
          {item.cost?.toLocaleString("vi-VN")}
        </span>
      </span>
    </Link>
  );
}

function Stat({ label, value, color, sub }: { label: string; value: string; color?: string; sub?: string }) {
  return (
    <div className="rounded-xl bg-black/25 p-3 ring-1 ring-white/[0.06]">
      <div className="text-[11px] font-bold uppercase tracking-wider text-text/50">{label}</div>
      <div className="mt-0.5 font-display text-2xl leading-none" style={{ color: color ?? "#fff" }}>
        {value}
      </div>
      {sub && <div className="mt-1 text-xs text-text/50">{sub}</div>}
    </div>
  );
}

export default async function ItemPage({ params }: Props) {
  const base = await findItem((await params).slug);
  if (!base) notFound();
  const [all, usage, heroes] = await Promise.all([getShopItems(), getItemUsage(), getItemHeroes(base.id)]);
  const [item] = withUsage([base], usage, "");
  const byName = new Map(all.map((i) => [i.name, i]));
  const pick = (names: { name: string }[]) => names.map((r) => byName.get(r.name)).filter((x): x is Item => Boolean(x));
  const components = pick(item.tooltip?.components ?? []);
  const upgrades = pick(item.tooltip?.upgradesTo ?? []);
  const u = usage.get(item.id);
  const slot = item.slot ?? "weapon";

  return (
    <div className="space-y-6">
      <div>
        <Link href="/items" className="text-sm font-semibold text-gold hover:underline">
          ← Trang bị
        </Link>
        <div className="mt-2 flex items-center gap-4">
          <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-gradient-to-b shadow-lg ${SLOT_BG[slot]}`}>
            {item.image && <img src={img(item.image, 128)} alt="" className="h-12 w-12 object-contain drop-shadow" />}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {SLOT_VI[slot]} · Bậc {item.tier ?? "?"}
            </p>
            <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl">{item.name}</h1>
            {item.nameAlt && <p className="text-sm font-semibold text-text/60">{item.nameAlt}</p>}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[460px_minmax(0,1fr)]">
        {/* Tooltip đầy đủ như trong game */}
        <div className="[&>*]:!w-full [&>*]:!max-w-none lg:sticky lg:top-[84px] lg:self-start">
          <ItemTooltipCard item={item} />
        </div>

        <div className="min-w-0 space-y-6">
          {u && (
            <section className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Stat label="Tỉ lệ mua" value={pct(u.pick)} sub="số trận có mua" />
              <Stat label="Thắng khi mua" value={pct(u.win)} color={winColor(u.win)} />
              <Stat label="Mua lúc" value={item.usage?.buy ? `${item.usage.buy}` : "—"} sub="phút, trung bình" />
              <Stat label="Bán lại" value={item.usage?.sold ?? "—"} sub={item.usage?.sell ? `trung bình phút ${item.usage.sell}` : "số trận"} />
            </section>
          )}

          {(components.length > 0 || upgrades.length > 0) && (
            <section className="paper rounded-2xl p-4">
              <h2 className="mb-3 font-display text-xl text-white">Cây nâng cấp</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {components.length > 0 && (
                  <div>
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-text/50">Cần có</div>
                    <div className="grid gap-2">
                      {components.map((c) => (
                        <ItemLink key={c.id} item={c} />
                      ))}
                    </div>
                  </div>
                )}
                {upgrades.length > 0 && (
                  <div>
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-text/50">Nâng cấp thành</div>
                    <div className="grid gap-2">
                      {upgrades.map((c) => (
                        <ItemLink key={c.id} item={c} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}

          <section className="paper rounded-2xl p-4">
            <h2 className="font-display text-xl text-white">Tướng hay mua</h2>
            <p className="mb-3 text-xs text-text/50">Tỉ lệ trận có mua {item.name} trong các trận của tướng đó, và tỉ lệ thắng các trận ấy.</p>
            {heroes.length ? (
              <ol className="scroll-thin space-y-1 lg:max-h-[480px] lg:overflow-y-auto lg:pr-1">
                {heroes.map((h, i) => (
                  <li key={h.id}>
                    <Link href={h.href} className="grid grid-cols-[20px_32px_minmax(0,1fr)_88px_56px] items-center gap-2 rounded-lg px-1.5 py-1 hover:bg-white/[0.05]">
                      <span className="text-right text-xs font-bold text-text/40">{i + 1}</span>
                      {h.image ? <img src={img(h.image, 64)} alt="" className="h-8 w-8 rounded-md object-cover" loading="lazy" /> : <span />}
                      <span className="truncate text-sm font-semibold text-white">{h.name}</span>
                      <span className="flex items-center gap-1.5">
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <span className="block h-full rounded-full bg-gold/80" style={{ width: `${Math.round(h.pick * 100)}%` }} />
                        </span>
                        <span className="w-9 text-right text-xs font-bold text-text/80">{Math.round(h.pick * 100)}%</span>
                      </span>
                      <span className="text-right text-sm font-bold" style={{ color: winColor(h.win) }}>
                        {pct(h.win)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-text/60">Chưa có số liệu.</p>
            )}
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-white">Lịch sử thay đổi</h2>
            <HeroPatches heroId={item.id} heroName={item.name} url={`/api/items/${item.id}/patches`} />
          </section>
        </div>
      </div>
    </div>
  );
}
